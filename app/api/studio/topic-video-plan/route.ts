import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { auditProjectWithSceneRegistry, getSceneRegistryEntry, inferSubjectDomain } from '@/app/studio/registry/sceneRegistry';
import { DEFAULT_COMPAT_SCENE_PARAMS, normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { validateScenePlan } from '@/app/studio/schema/scenePlanSchema';
import type { StudioProject } from '@/app/studio/types/scenePlan';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

type Plan = { title: string; subject: string; grade: string | number; scenes: Array<Record<string, unknown>> };

function extractJson(text: string): unknown {
  const unfenced = text.replace(/```(?:json)?\s*/gi, '').replace(/```/g, '').trim();
  for (let start = unfenced.indexOf('{'); start >= 0; start = unfenced.indexOf('{', start + 1)) {
    let depth = 0; let quoted = false; let escaped = false;
    for (let i = start; i < unfenced.length; i++) {
      const c = unfenced[i];
      if (quoted) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === '"') quoted = false; continue; }
      if (c === '"') quoted = true;
      else if (c === '{') depth++;
      else if (c === '}' && --depth === 0) {
        try { return JSON.parse(unfenced.slice(start, i + 1)); } catch { break; }
      }
    }
  }
  throw new Error('JSON planı bulunamadı veya geçersiz.');
}

function makeProject(plan: Plan, topicId: number, unit: string, sourceUrl: string): StudioProject {
  const grade = Number(String(plan.grade).match(/\d+/)?.[0]);
  const scenes = plan.scenes.map((s, index) => {
    const id = String(s.id ?? '');
    const title = String(s.title ?? '');
    const componentId = String(s.componentId ?? '');
    return {
      id, title, section: title, animationType: 'dynamic-lesson-scene' as const,
      startTime: 0, duration: Math.max(1, Math.min(120, Number(s.durationSec) || 8)),
      narrationText: String(s.narration ?? ''), params: DEFAULT_COMPAT_SCENE_PARAMS,
      overlays: { titleText: title, explanationText: String(s.narration ?? title) },
      elements: [], visualPayload: {}, componentId, componentConfig: s.componentConfig,
      subjectDomain: inferSubjectDomain(plan.subject), volume: 1,
      ...(index ? {} : { transitionIn: 'crossfade' as const }),
    };
  });
  let cursor = 0;
  for (const scene of scenes) { scene.startTime = cursor; cursor += scene.duration; }
  return normalizeStudioProject({
    project: { id: randomUUID(), schemaVersion: 2, subjectDomain: inferSubjectDomain(plan.subject), title: plan.title,
      grade, subject: plan.subject, unit, topic: plan.title, aspectRatio: '16:9', fps: 30, width: 1920, height: 1080,
      outcomes: [], sourceUrl, status: 'draft', topicId, updatedAt: new Date().toISOString() },
    audio: { mode: 'none', volume: 0.95, ssmlText: '', bookmarks: [] }, scenes,
  } as StudioProject);
}

function validatePlan(raw: unknown, topicId: number, unit: string, sourceUrl: string) {
  const plan = raw as Plan;
  const errors: string[] = [];
  if (!plan || typeof plan !== 'object' || !plan.title || !plan.subject || !plan.grade || !Array.isArray(plan.scenes) || !plan.scenes.length) {
    return { errors: ['title, subject, grade ve boş olmayan scenes zorunludur.'] };
  }
  const ids = new Set<string>();
  plan.scenes.forEach((scene, index) => {
    const label = `scene-${index + 1}`;
    if (typeof scene.id !== 'string' || !scene.id.trim()) errors.push(`${label} → id: zorunludur.`);
    else if (ids.has(scene.id)) errors.push(`${label} → id: benzersiz değil (${scene.id}).`);
    else ids.add(scene.id);
    const componentId = String(scene.componentId ?? '');
    const registry = getSceneRegistryEntry(componentId);
    if (!registry) errors.push(`${label} → componentId: SceneRegistry içinde bulunamadı (${componentId || 'boş'}).`);
    else if (!registry.configSchema) errors.push(`${label} → componentConfig: bu sahne için doğrulanabilir Zod şeması yok.`);
    else {
      const parsed = registry.configSchema.safeParse(scene.componentConfig);
      if (!parsed.success) parsed.error.issues.forEach(issue => errors.push(`${label} → componentConfig.${issue.path.join('.') || '(kök)'}: ${issue.message}`));
    }
    if (typeof scene.narration !== 'string' || !scene.narration.trim()) errors.push(`${label} → narration: zorunludur.`);
  });
  if (errors.length) return { errors };
  const project = makeProject(plan, topicId, unit, sourceUrl);
  const checked = validateScenePlan(project);
  if (!checked.success) checked.error.issues.forEach(issue => {
    const sceneIndex = typeof issue.path[1] === 'number' ? issue.path[1] : -1;
    errors.push(sceneIndex >= 0 ? `scene-${sceneIndex + 1} → ${issue.path.slice(2).join('.')}: ${issue.message}` : `${issue.path.join('.')}: ${issue.message}`);
  });
  const audit = auditProjectWithSceneRegistry(project, { requireReadyImplementation: true });
  audit.errors.forEach(issue => errors.push(`${issue.sceneId} → ${issue.code}: ${issue.message}`));
  return errors.length ? { errors } : { errors, project };
}

export async function GET(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;
  const topicIdParam = Number(request.nextUrl.searchParams.get('topicId'));
  if (!Number.isInteger(topicIdParam) || topicIdParam <= 0) {
    return NextResponse.json({ error: 'Geçerli topicId gerekli.' }, { status: 400 });
  }
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from('studio_video_projects')
    .select('id, title, status, project_json, updated_at')
    .eq('topic_id', topicIdParam)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data?.project_json) {
    return NextResponse.json({ id: null, project: null });
  }
  return NextResponse.json({
    id: data.id,
    title: data.title,
    status: data.status,
    project: normalizeStudioProject(data.project_json as StudioProject),
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;
  try {
    const body = await request.json() as { text?: string; topicId?: number; action?: 'validate' | 'save'; replaceConfirmed?: boolean };
    if (!Number.isInteger(body.topicId) || !body.text) return NextResponse.json({ error: 'topicId ve plan metni gerekli.' }, { status: 400 });
    const supabase = createServiceClient();
    const { data: topic, error: topicError } = await supabase.from('topics').select('id,title,slug,units(title,slug,lessons(slug),grades(slug))').eq('id', body.topicId!).maybeSingle();
    if (topicError || !topic) return NextResponse.json({ error: 'Konu kaydı bulunamadı.' }, { status: 404 });
    const rel = topic.units as unknown as { title?: string; slug?: string; lessons?: { slug?: string } | null; grades?: { slug?: string } | null } | null;
    const sourceUrl = `https://www.derstakip.net/${rel?.grades?.slug ?? ''}/${rel?.lessons?.slug ?? ''}/${rel?.slug ?? ''}/${topic.slug ?? ''}`;
    let parsed: unknown;
    try { parsed = extractJson(body.text); } catch (e) { return NextResponse.json({ errors: [e instanceof Error ? e.message : 'JSON geçersiz.'] }, { status: 400 }); }
    const result = validatePlan(parsed, body.topicId!, rel?.title || '', sourceUrl);
    if (result.errors.length || !result.project) return NextResponse.json({ errors: result.errors }, { status: 400 });
    if (body.action !== 'save') return NextResponse.json({ valid: true, sceneCount: result.project.scenes.length });

    const { data: existing, error } = await supabase.from('studio_video_projects').select('id,title,project_json').eq('topic_id', body.topicId!).maybeSingle();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (existing && !body.replaceConfirmed) return NextResponse.json({ requiresConfirmation: true, existingTitle: existing.title }, { status: 409 });
    const project = result.project;
    const id = existing?.id ?? project.project.id!;
    project.project.id = id;
    if (existing) {
      const backupId = `${id}-backup-${Date.now()}`;
      const backup = await supabase.from('studio_video_projects').insert({ id: backupId, title: `${existing.title} (yedek)`, grade: project.project.grade, subject: project.project.subject, unit: project.project.unit, topic: project.project.topic, topic_id: null, status: 'draft', project_json: existing.project_json, rendered_video_url: null });
      if (backup.error) return NextResponse.json({ error: `Yedek alınamadı; eski proje korunuyor: ${backup.error.message}` }, { status: 500 });
    }
    const { error: saveError } = await supabase.from('studio_video_projects').upsert({ id, title: project.project.title, grade: project.project.grade, subject: project.project.subject, unit: project.project.unit, topic: project.project.topic, topic_id: body.topicId, status: 'draft', project_json: project, rendered_video_url: null, updated_at: new Date().toISOString() }, { onConflict: 'id' });
    if (saveError) return NextResponse.json({ error: saveError.message }, { status: 500 });
    return NextResponse.json({ saved: true, id, project });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Plan işlenemedi.' }, { status: 500 });
  }
}
