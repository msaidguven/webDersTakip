import { NextRequest, NextResponse } from 'next/server';
import { createHash, randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { recalculateProjectTimelineFromAudio } from '@/app/studio/tts/timelineSync';
import type { StudioProject, WordTiming } from '@/app/studio/types/scenePlan';
import { uploadToR2, getR2PublicUrl } from '@/app/src/lib/r2Storage';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

const execFileAsync = promisify(execFile);

function findFfprobe() {
  const executable = process.platform === 'win32' ? 'ffprobe.exe' : 'ffprobe';
  const root = path.resolve(process.cwd(), 'node_modules', '@remotion');
  try { for (const entry of fsSync.readdirSync(root)) { if (!entry.startsWith('compositor-')) continue; const candidate = path.join(root, entry, executable); if (fsSync.existsSync(candidate)) return candidate; } } catch { /* use PATH */ }
  return 'ffprobe';
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'studio-tts-'));
  try {
    const body = await request.json() as { projectId?: string; sceneId?: string; narration?: string; audioBase64?: string; mimeType?: string; provider?: 'azure' | 'gemini'; voice?: string; wordTimings?: WordTiming[]; sentenceTimings?: Array<{ index: number; text: string; startSec: number; endSec: number; timingMode: 'estimated' | 'measured' }>; textHash?: string };
    if (!body.projectId || !body.sceneId || !body.narration || !body.audioBase64) return NextResponse.json({ error: 'projectId, sceneId, narration ve ses verisi gerekli.' }, { status: 400 });
    const supabase = createServiceClient();
    const { data: row, error } = await supabase.from('studio_video_projects').select('id,topic_id,project_json').eq('id', body.projectId).maybeSingle();
    if (error || !row?.project_json) return NextResponse.json({ error: 'Studio projesi bulunamadı.' }, { status: 404 });
    const project = normalizeStudioProject(row.project_json as StudioProject);
    const scene = project.scenes.find(item => item.id === body.sceneId);
    if (!scene || String(scene.narrationText ?? '') !== body.narration) return NextResponse.json({ error: 'Sahne bulunamadı veya anlatım metni değişmiş.' }, { status: 409 });
    const bytes = Buffer.from(body.audioBase64, 'base64');
    if (bytes.length > 20 * 1024 * 1024) return NextResponse.json({ error: 'Ses dosyası sınırı aşıldı.' }, { status: 413 });
    const isMp3 = body.mimeType === 'audio/mpeg' || body.mimeType === 'audio/mp3'
      || (bytes.length >= 3 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) // ID3
      || (bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0); // MPEG sync
    const ext = isMp3 ? 'mp3' : 'wav';
    const contentType = isMp3 ? 'audio/mpeg' : 'audio/wav';
    const audioPath = path.join(tempDir, `scene.${ext}`);
    await fs.writeFile(audioPath, bytes);
    const probe = await execFileAsync(findFfprobe(), ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', audioPath], { timeout: 15_000 });
    const durationSec = Number(probe.stdout.trim());
    if (!Number.isFinite(durationSec) || durationSec <= 0) return NextResponse.json({ error: 'ffprobe geçerli bir ses süresi ölçemedi.' }, { status: 422 });
    const narrationHash = createHash('sha256').update(body.narration).digest('hex');
    const storageKey = `studio/audio/projects/${body.projectId}/${body.sceneId}-${narrationHash.slice(0, 16)}-${randomUUID().slice(0, 8)}.${ext}`;
    await uploadToR2(storageKey, bytes, contentType);
    const resolvedProvider = body.provider === 'azure' ? 'azure' : 'gemini';
    const resolvedVoice = body.voice || (resolvedProvider === 'azure' ? 'tr-TR-AhmetNeural' : 'Kore');
    scene.sceneAudio = { url: getR2PublicUrl(storageKey), durationSec, provider: resolvedProvider, voice: resolvedVoice, textHash: body.textHash,
      narrationHash, timingSource: 'measured', sentenceTimings: body.sentenceTimings?.map(t => ({ ...t, endSec: Math.min(durationSec, t.endSec) })),
      wordTimings: Array.isArray(body.wordTimings) ? body.wordTimings : [], storageMode: 'public-static', generatedAt: new Date().toISOString() };
    scene.duration = durationSec;
    const updated = recalculateProjectTimelineFromAudio(project);
    updated.project.updatedAt = new Date().toISOString();
    const { error: saveError } = await supabase.from('studio_video_projects').update({ project_json: updated, updated_at: updated.project.updatedAt }).eq('id', body.projectId);
    if (saveError) return NextResponse.json({ error: `Ses yüklendi ancak proje güncellenemedi: ${saveError.message}` }, { status: 500 });
    return NextResponse.json({ project: updated, durationSec });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Ses kaydedilemedi.' }, { status: 500 });
  } finally { await fs.rm(tempDir, { recursive: true, force: true }).catch(() => undefined); }
}
