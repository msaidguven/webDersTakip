import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  TOPIC_VIDEO_PREVIEW_REGISTRY,
  findTopicVideoPreview,
  type TopicVideoPreviewMeta,
} from '../app/src/video-preview/topicVideoRegistry';
import type { PreviewNarrationSegment } from '../app/src/video-preview/types';

const DEFAULT_AZURE_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
const DEFAULT_TTS_RATE = '-12%';
const R2_TTS_PREFIX = 'video-preview-tts';

function loadEnvLocal(): void {
  for (const filename of ['.env', '.env.local']) {
    const full = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(full)) continue;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function buildPreviewTtsHash(params: {
  voice: string;
  rate: string;
  style?: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): string {
  const normalizedSegments = (params.segments || []).map((s) => ({
    text: s.text.trim(),
    pauseAfterSec: Number(s.pauseAfterSec || 0),
  }));
  const payload = JSON.stringify({
    v: 1,
    voice: params.voice,
    rate: params.rate,
    ...(params.style ? { style: params.style } : {}),
    text: normalizedSegments.length > 0 ? '' : params.text,
    segments: normalizedSegments,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 24);
}

async function checkR2Cached(
  r2BaseUrl: string,
  hash: string
): Promise<{ cached: boolean; durationSec?: number }> {
  if (!r2BaseUrl) return { cached: false };
  try {
    const res = await fetch(`${r2BaseUrl}/${R2_TTS_PREFIX}/${hash}.json`, {
      method: 'GET',
    });
    if (!res.ok) return { cached: false };
    const meta = (await res.json()) as { durationSec?: unknown };
    if (typeof meta.durationSec === 'number' && meta.durationSec > 0) {
      return { cached: true, durationSec: meta.durationSec };
    }
    return { cached: false };
  } catch {
    return { cached: false };
  }
}

async function synthesizeSceneViaApi(params: {
  baseUrl: string;
  sceneId: string;
  voice: string;
  rate: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<{ ok: boolean; durationSec?: number; fromCache?: boolean; error?: string }> {
  const endpoint = `${params.baseUrl}/api/video-preview/tts`;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneId: params.sceneId,
          voice: params.voice,
          rate: params.rate,
          text: params.text,
          segments: params.segments,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        durationSec?: number;
        fromCache?: boolean;
        error?: string;
      };
      if (res.ok && data.ok && typeof data.durationSec === 'number' && data.durationSec > 0) {
        return {
          ok: true,
          durationSec: data.durationSec,
          fromCache: Boolean(data.fromCache),
        };
      }
      if (attempt === 1 && res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
      return { ok: false, error: data.error || `HTTP ${res.status}` };
    } catch (err) {
      if (attempt === 1) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
      return {
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
  return { ok: false, error: 'Bilinmeyen hata' };
}

function resolveTargets(args: string[]): {
  targets: TopicVideoPreviewMeta[];
  checkOnly: boolean;
  baseUrl: string;
  overrideVoice: string | null;
} {
  let slugArg: string | null = null;
  let urlArg: string | null = null;
  let all = false;
  let checkOnly = false;
  let baseUrl = 'http://localhost:3000';
  let overrideVoice: string | null = null;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--slug' && args[i + 1]) slugArg = args[++i];
    else if (a === '--url' && args[i + 1]) urlArg = args[++i];
    else if (a === '--base' && args[i + 1]) baseUrl = args[++i].replace(/\/+$/, '');
    else if (a === '--voice' && args[i + 1]) overrideVoice = args[++i];
    else if (a === '--all') all = true;
    else if (a === '--check') checkOnly = true;
    else if (!a.startsWith('--') && !slugArg) slugArg = a;
  }

  if (all || (checkOnly && !slugArg && !urlArg)) {
    return { targets: TOPIC_VIDEO_PREVIEW_REGISTRY, checkOnly, baseUrl, overrideVoice };
  }

  if (!slugArg && urlArg) {
    const previewMatch = urlArg.match(/\/video-onizleme\/([^/?#]+)/i);
    if (previewMatch?.[1]) {
      slugArg = previewMatch[1];
    } else {
      const byTopic = findTopicVideoPreview(urlArg);
      if (byTopic) slugArg = byTopic.slug;
      else slugArg = urlArg.trim();
    }
  }

  if (!slugArg) {
    throw new Error(
      'Kullanım: npm run tts:video -- <slug> | --url <url> | --all | --check'
    );
  }

  const found = TOPIC_VIDEO_PREVIEW_REGISTRY.find((item) => item.slug === slugArg);
  if (!found) {
    throw new Error(`Kayıtlı video bulunamadı: ${slugArg}`);
  }
  return { targets: [found], checkOnly, baseUrl, overrideVoice };
}

async function main() {
  loadEnvLocal();
  const r2BaseUrl = (
    process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL ||
    process.env.R2_PUBLIC_BASE_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const { targets, checkOnly, baseUrl, overrideVoice } = resolveTargets(process.argv.slice(2));

  console.log(
    `\nVideo Seslendirme Kontrolü (${targets.length} video, mod=${checkOnly ? 'CHECK' : 'SYNTHESIZE'}, R2=${r2BaseUrl ? 'aktif' : 'yok'})\n`
  );

  let totalMissing = 0;
  let totalSynthesized = 0;
  let totalFailed = 0;

  for (const entry of targets) {
    const loaded = await entry.load();
    const voice = overrideVoice || loaded.defaultVoice || DEFAULT_AZURE_VOICE;
    const rate = DEFAULT_TTS_RATE;
    const scenes = loaded.project.scenes;

    let cachedCount = 0;
    const missingScenes: typeof scenes = [];

    for (const scene of scenes) {
      const text = (scene.narrationScript || '').trim();
      const segments = scene.narrationSegments;
      if (!text && (!segments || segments.length === 0)) {
        cachedCount++;
        continue;
      }
      const hash = buildPreviewTtsHash({ voice, rate, text, segments });
      const r2 = await checkR2Cached(r2BaseUrl, hash);
      if (r2.cached) {
        cachedCount++;
      } else {
        missingScenes.push(scene);
      }
    }

    totalMissing += missingScenes.length;
    console.log(
      `[${missingScenes.length === 0 ? 'OK' : 'EKSIK'}] ${entry.slug} (${voice}): ${cachedCount}/${scenes.length} sahne sesli, ${missingScenes.length} eksik`
    );

    if (checkOnly || missingScenes.length === 0) continue;

    for (const scene of missingScenes) {
      const res = await synthesizeSceneViaApi({
        baseUrl,
        sceneId: scene.id,
        voice,
        rate,
        text: scene.narrationScript,
        segments: scene.narrationSegments,
      });
      if (res.ok) {
        totalSynthesized++;
        console.log(
          `  + ${scene.id} seslendirildi (${res.durationSec?.toFixed(2)} sn${res.fromCache ? ', cache' : ''})`
        );
      } else {
        totalFailed++;
        console.error(`  ! ${scene.id} HATA: ${res.error}`);
      }
    }
  }

  console.log(
    `\nÖzet: ${totalMissing} eksik sahne bulundu, ${totalSynthesized} sahne seslendirildi, ${totalFailed} hata.\n`
  );

  if (totalFailed > 0 || (checkOnly && totalMissing > 0)) {
    process.exitCode = 1;
  }
}

void main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
