import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { VideoInteractiveStep } from '@/app/src/components/interactive/v2-video/basitOlaylarV2Data';
import { expireTag } from '@/app/src/lib/cacheInvalidation';
import { generateGeminiJson } from '@/app/src/lib/geminiJsonGen';
import type { QuestionWorkerProfile } from '@/app/src/lib/questionWorkerProfiles';
import type { BatchStepResult } from '@/app/src/lib/topicQuestionBatch';
import { revalidateTopicPage } from '@/app/src/lib/topicPageRevalidation';
import { TOPIC_VIDEO_PREVIEW_REGISTRY, type TopicVideoPreviewMeta } from '@/app/src/video-preview/topicVideoRegistry';
import type { PreviewLessonProject } from '@/app/src/video-preview/types';
import { interactiveLessonTag } from './hydrate';
import type { LessonDefinitionV4Video } from './typesV4Video';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supabase = SupabaseClient<any, any, any>;

const MAX_FAILED_RUNS = 3;

interface RawAiVideoV2Output {
  introSummary?: unknown;
  introOutcomes?: unknown;
  blocks?: Array<{
    badge?: unknown;
    title?: unknown;
    subtitle?: unknown;
    sceneIds?: unknown;
    question?: {
      badge?: unknown;
      title?: unknown;
      prompt?: unknown;
      hint?: unknown;
      options?: unknown;
      correctIndex?: unknown;
      explanation?: unknown;
    };
  }>;
  finalQuestions?: Array<{
    title?: unknown;
    prompt?: unknown;
    hint?: unknown;
    options?: unknown;
    correctIndex?: unknown;
    explanation?: unknown;
  }>;
}

function normalizeRoute(route: string): string {
  return '/' + route.replace(/^\/+|\/+$/g, '');
}

async function resolveVideoTopics(
  supabase: Supabase,
  videos: TopicVideoPreviewMeta[]
): Promise<Array<{ meta: TopicVideoPreviewMeta; topicId: number; topicTitle: string }>> {
  const topicSlugs = Array.from(
    new Set(
      videos
        .map((v) => normalizeRoute(v.topicRoute).split('/').pop() ?? '')
        .filter(Boolean)
    )
  );
  if (topicSlugs.length === 0) return [];

  const { data: topics } = await supabase
    .from('topics')
    .select('id, title, slug, unit_id, is_archived')
    .in('slug', topicSlugs);
  const topicRows = (topics as Array<{
    id: number;
    title: string;
    slug: string | null;
    unit_id: number | null;
    is_archived?: boolean | null;
  }> | null) ?? [];
  if (topicRows.length === 0) return [];

  const unitIds = Array.from(
    new Set(topicRows.map((t) => t.unit_id).filter((id): id is number => id != null))
  );
  if (unitIds.length === 0) return [];

  const { data: units } = await supabase
    .from('units')
    .select('id, slug, lesson_id, grade_id')
    .in('id', unitIds);
  const unitRows = (units as Array<{
    id: number;
    slug: string | null;
    lesson_id: number | null;
    grade_id: number | null;
  }> | null) ?? [];
  const unitById = new Map(unitRows.map((u) => [u.id, u]));

  const lessonIds = Array.from(
    new Set(unitRows.map((u) => u.lesson_id).filter((id): id is number => id != null))
  );
  const gradeIds = Array.from(
    new Set(unitRows.map((u) => u.grade_id).filter((id): id is number => id != null))
  );

  const [{ data: lessons }, { data: grades }] = await Promise.all([
    lessonIds.length ? supabase.from('lessons').select('id, slug').in('id', lessonIds) : Promise.resolve({ data: [] }),
    gradeIds.length ? supabase.from('grades').select('id, slug').in('id', gradeIds) : Promise.resolve({ data: [] }),
  ]);

  const lessonSlugById = new Map(
    ((lessons as Array<{ id: number; slug: string | null }> | null) ?? []).map((l) => [l.id, l.slug])
  );
  const gradeSlugById = new Map(
    ((grades as Array<{ id: number; slug: string | null }> | null) ?? []).map((g) => [g.id, g.slug])
  );

  const byRoute = new Map<string, { topicId: number; topicTitle: string }>();
  for (const t of topicRows) {
    if (t.is_archived || !t.slug || t.unit_id == null) continue;
    const unit = unitById.get(t.unit_id);
    if (!unit?.slug || unit.lesson_id == null || unit.grade_id == null) continue;
    const lSlug = lessonSlugById.get(unit.lesson_id);
    const gSlug = gradeSlugById.get(unit.grade_id);
    if (!lSlug || !gSlug) continue;
    byRoute.set(`/${gSlug}/${lSlug}/${unit.slug}/${t.slug}`, {
      topicId: t.id,
      topicTitle: t.title,
    });
  }

  const matched: Array<{ meta: TopicVideoPreviewMeta; topicId: number; topicTitle: string }> = [];
  for (const meta of videos) {
    const hit = byRoute.get(normalizeRoute(meta.topicRoute));
    if (hit) matched.push({ meta, ...hit });
  }
  return matched;
}

function buildVideoV2Prompt(
  project: PreviewLessonProject,
  topicTitle: string,
  previousErrors?: string[]
): string {
  const scenesSummary = project.scenes.map((sc, i) => ({
    index: i + 1,
    id: sc.id,
    title: sc.title,
    subtitle: sc.subtitle ?? '',
    narration: sc.narrationScript.slice(0, 320),
  }));

  const chaptersSummary = (project.chapters ?? []).map((ch) => ({
    title: ch.title,
    subtitle: ch.subtitle ?? '',
    sceneIds: ch.sceneIds,
  }));

  return `Sen MEB müfredatına hakim kıdemli bir eğitim tasarımcısı ve öğretmenisin.
Aşağıdaki video ders sahnelerini kullanarak **"İzle → Çöz → İlerle"** mantığında bir **Etkileşimli Ders (v2)** JSON'u üret.

KONU: ${topicTitle} (${project.gradeLabel} · ${project.subjectLabel})

BÖLÜMLER:
${JSON.stringify(chaptersSummary, null, 2)}

SAHNELER (sırasıyla):
${JSON.stringify(scenesSummary, null, 2)}

${previousErrors?.length ? `ÖNCEKİ DENEMEDE BULUNAN HATALAR (MUTLAKA DÜZELT):\n- ${previousErrors.join('\n- ')}\n` : ''}

KURALLAR:
1. "introSummary": Öğrenciye ne öğreneceğini ve nasıl ilerleyeceğini anlatan 1-2 sade cümle.
2. "introOutcomes": Öğrencinin kazanacağı tam 4 kısa madde (her biri max 75 karakter).
3. "blocks": Sahneleri baştan sona sırayla 6 ila 10 mantıksal kavram bloğuna böl:
   - Her bloğun "sceneIds" dizisinde yalnızca yukarıdaki SAHNELER listesinden geçerli ve ardışık 1 ila 5 sahne "id"si olmalı.
   - Tüm sahneler en az bir kez kapsanmalı (hiçbir sahne atlanmamalı).
   - Her bloğun hemen arkasından o bloktaki sahnelerde anlatılan kavramı ölçen 1 adet özgün 4 şıklı "question" üret (sahne içinde çözülen örneği birebir kopyalama, benzer mantıkta yeni/uygulamalı soru sor).
4. "finalQuestions": Dersin sonunda konunun tamamını pekiştiren 2 veya 3 adet 4 şıklı soru.
5. Tüm soruların "options" dizisi tam 4 kısa ve net şık içermeli, "correctIndex" 0..3 arasında olmalı, "explanation" 1-2 cümlede doğru cevabı öğretmeli, "hint" ise cevabı doğrudan söylemeden düşündürücü 1 kısa ipucu vermeli.
6. Dil: Sade, akıcı Türkçe; sınıf seviyesine (${project.gradeLabel}) uygun.

YALNIZCA geçerli JSON döndür (markdown/açıklama yazma):
{
  "introSummary": "...",
  "introOutcomes": ["...", "...", "...", "..."],
  "blocks": [
    {
      "badge": "1. Bölüm · ...",
      "title": "...",
      "subtitle": "...",
      "sceneIds": ["..."],
      "question": {
        "badge": "1. Ara Kontrol",
        "title": "...",
        "prompt": "...",
        "hint": "...",
        "options": ["...", "...", "...", "..."],
        "correctIndex": 0,
        "explanation": "..."
      }
    }
  ],
  "finalQuestions": [
    {
      "title": "...",
      "prompt": "...",
      "hint": "...",
      "options": ["...", "...", "...", "..."],
      "correctIndex": 1,
      "explanation": "..."
    }
  ]
}`;
}

function validateAndNormalizeVideoV2(
  raw: RawAiVideoV2Output,
  project: PreviewLessonProject,
  topicId: number,
  meta: TopicVideoPreviewMeta
): { ok: true; lesson: Omit<LessonDefinitionV4Video, 'topicId'> } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const validSceneIds = new Set(project.scenes.map((s) => s.id));

  const introSummary =
    typeof raw.introSummary === 'string' && raw.introSummary.trim().length >= 15
      ? raw.introSummary.trim()
      : `${project.topicTitle} dersinde kısa sahneleri izleyip örnek sorularla konuyu adım adım pekiştireceksin.`;

  const rawOutcomes = Array.isArray(raw.introOutcomes)
    ? raw.introOutcomes.filter((x): x is string => typeof x === 'string' && x.trim().length > 3).map((x) => x.trim())
    : [];
  const introOutcomes = rawOutcomes.slice(0, 4);
  if (introOutcomes.length < 3) {
    errors.push('introOutcomes en az 3 madde içermeli.');
  }

  const blocks = Array.isArray(raw.blocks) ? raw.blocks : [];
  if (blocks.length < 3) {
    errors.push('blocks en az 3 video-soru bloğu içermeli.');
  }

  const steps: VideoInteractiveStep[] = [];
  const coveredScenes = new Set<string>();

  const validateQuestion = (
    q: NonNullable<RawAiVideoV2Output['blocks']>[number]['question'] | undefined,
    ctx: string
  ) => {
    if (!q || typeof q.prompt !== 'string' || q.prompt.trim().length < 8) {
      errors.push(`${ctx}: soru metni eksik.`);
      return null;
    }
    const opts = Array.isArray(q.options)
      ? q.options.filter((o): o is string => typeof o === 'string' && o.trim().length > 0).map((o) => o.trim())
      : [];
    if (opts.length !== 4) {
      errors.push(`${ctx}: options tam 4 şık olmalı.`);
      return null;
    }
    const ci = typeof q.correctIndex === 'number' && Number.isInteger(q.correctIndex) ? q.correctIndex : -1;
    if (ci < 0 || ci > 3) {
      errors.push(`${ctx}: correctIndex 0..3 arasında olmalı.`);
      return null;
    }
    const exp = typeof q.explanation === 'string' && q.explanation.trim().length >= 5 ? q.explanation.trim() : '';
    if (!exp) {
      errors.push(`${ctx}: explanation eksik.`);
      return null;
    }
    return {
      prompt: q.prompt.trim(),
      hint: typeof q.hint === 'string' && q.hint.trim() ? q.hint.trim() : undefined,
      options: opts as [string, string, string, string],
      correctIndex: ci,
      explanation: exp,
    };
  };

  blocks.forEach((b, idx) => {
    const rawIds = Array.isArray(b.sceneIds)
      ? b.sceneIds.filter((id): id is string => typeof id === 'string' && validSceneIds.has(id))
      : [];
    if (rawIds.length === 0) {
      errors.push(`Blok ${idx + 1}: geçerli sceneIds bulunamadı.`);
      return;
    }
    rawIds.forEach((id) => coveredScenes.add(id));

    steps.push({
      kind: 'video',
      id: `step-v-${idx + 1}`,
      badge: typeof b.badge === 'string' && b.badge.trim() ? b.badge.trim() : `${idx + 1}. Bölüm`,
      title: typeof b.title === 'string' && b.title.trim() ? b.title.trim() : `Sahne ${idx + 1}`,
      subtitle: typeof b.subtitle === 'string' ? b.subtitle.trim() : '',
      sceneIds: rawIds,
    });

    const q = validateQuestion(b.question, `Blok ${idx + 1} sorusu`);
    if (q) {
      steps.push({
        kind: 'question',
        id: `step-q-${idx + 1}`,
        badge:
          typeof b.question?.badge === 'string' && b.question.badge.trim()
            ? b.question.badge.trim()
            : `${idx + 1}. Ara Kontrol`,
        title:
          typeof b.question?.title === 'string' && b.question.title.trim()
            ? b.question.title.trim()
            : 'Kendini Dene',
        question: { id: `q-${topicId}-${idx + 1}`, ...q },
      });
    }
  });

  if (coveredScenes.size < Math.min(project.scenes.length, 3)) {
    errors.push('Sahnelerin çoğu kapsanmadı.');
  }

  const finals = Array.isArray(raw.finalQuestions) ? raw.finalQuestions : [];
  finals.slice(0, 3).forEach((fq, idx) => {
    const q = validateQuestion(fq, `Final sorusu ${idx + 1}`);
    if (q) {
      steps.push({
        kind: 'question',
        id: `step-final-${idx + 1}`,
        badge: `Final Pekiştirme · ${idx + 1} / ${Math.min(3, finals.length)}`,
        title: typeof fq.title === 'string' && fq.title.trim() ? fq.title.trim() : 'Pekiştirme Sorusu',
        question: { id: `q-${topicId}-final-${idx + 1}`, ...q },
      });
    }
  });

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    lesson: {
      version: 4,
      schemaVersion: 'video-v2',
      videoSlug: meta.slug,
      topicRoute: normalizeRoute(meta.topicRoute),
      introSummary,
      introOutcomes,
      steps,
    },
  };
}

export async function runVideoV2LessonGeneration(
  supabase: Supabase,
  profile: QuestionWorkerProfile
): Promise<BatchStepResult | null> {
  const fullVideos = TOPIC_VIDEO_PREVIEW_REGISTRY.filter((item) => item.kind !== 'short');
  const resolved = await resolveVideoTopics(supabase, fullVideos);
  if (resolved.length === 0) return null;

  const topicIds = resolved.map((r) => r.topicId);
  const { data: existingRows } = await supabase
    .from('interactive_lessons')
    .select('topic_id, status, runs')
    .in('topic_id', topicIds);

  const existingByTopic = new Map(
    ((existingRows as Array<{ topic_id: number; status: string; runs: number }> | null) ?? []).map((r) => [
      r.topic_id,
      r,
    ])
  );

  const candidate = resolved.find((r) => {
    const ex = existingByTopic.get(r.topicId);
    if (!ex) return true;
    if (ex.status === 'ready') return false;
    return (ex.runs ?? 0) < MAX_FAILED_RUNS;
  });

  if (!candidate) {
    return null;
  }

  const { meta, topicId, topicTitle } = candidate;
  const label = `Etkileşimli ders v2 (Video) · ${topicTitle} (#${topicId})`;
  const prevRuns = existingByTopic.get(topicId)?.runs ?? 0;

  try {
    const loaded = await meta.load();
    let parsed = (await generateGeminiJson(
      buildVideoV2Prompt(loaded.project, topicTitle),
      profile
    )) as unknown as RawAiVideoV2Output;
    let validation = validateAndNormalizeVideoV2(parsed, loaded.project, topicId, meta);

    if (!validation.ok) {
      parsed = (await generateGeminiJson(
        buildVideoV2Prompt(loaded.project, topicTitle, validation.errors),
        profile
      )) as unknown as RawAiVideoV2Output;
      validation = validateAndNormalizeVideoV2(parsed, loaded.project, topicId, meta);
    }

    if (!validation.ok) {
      const errMsg = validation.errors.join('; ').slice(0, 1800);
      await supabase.from('interactive_lessons').upsert(
        {
          topic_id: topicId,
          status: 'failed',
          voice_done: false,
          runs: prevRuns + 1,
          last_message: errMsg,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'topic_id' }
      );
      return { generated: false, reason: `${label}: doğrulama hatası (${errMsg})` };
    }

    const { error: upsertError } = await supabase.from('interactive_lessons').upsert(
      {
        topic_id: topicId,
        status: 'ready',
        voice_done: true,
        runs: prevRuns + 1,
        last_message: `Video sahneli v2 dersi üretildi (${validation.lesson.steps.length} adım).`,
        lesson: validation.lesson,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'topic_id' }
    );

    if (upsertError) {
      return { generated: false, reason: `${label}: DB kayıt hatası (${upsertError.message})` };
    }

    expireTag(interactiveLessonTag(topicId));
    await revalidateTopicPage(supabase, topicId).catch(() => {});

    return {
      generated: true,
      reason: `${label}: ${validation.lesson.steps.length} adımlı video-etkileşimli ders üretildi`,
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    try {
      await supabase.from('interactive_lessons').upsert(
        {
          topic_id: topicId,
          status: 'failed',
          voice_done: false,
          runs: prevRuns + 1,
          last_message: errMsg.slice(0, 1800),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'topic_id' }
      );
    } catch {
      // ignore
    }
    return { generated: false, reason: `${label}: ${errMsg}` };
  }
}
