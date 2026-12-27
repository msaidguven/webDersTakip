import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { QuestionWorkerProfile } from '@/app/src/lib/questionWorkerProfiles';
import type { BatchStepResult } from '@/app/src/lib/topicQuestionBatch';
import { loadLessonSource } from './generate';
import { produceLessonV3 } from './generateV3';
import { runVideoV2LessonGeneration } from './generateVideoV2';
import type { LessonDefinitionV3 } from './typesV3';
import { voiceLesson } from './voice';
import { expireTag } from '@/app/src/lib/cacheInvalidation';
import { revalidateTopicPage } from '@/app/src/lib/topicPageRevalidation';
import { interactiveLessonTag } from './hydrate';
import { VOICE_BUCKET, voiceManifestPath } from './guide';
import { getPublicStorageUrl } from '@/app/src/lib/r2PublicUrl';

// Etkileşimli ders worker adımı (v4 üretim şablonu; mevcut v3 oynatıcısıyla uyumlu).
// Her çalışmada TEK iş:
//   1) dersi hazır ama Atom sesleri eksik konu varsa Azure seslerini üretir (süre bitince kalanı sonraki çalışmaya),
//   2) yoksa sıradaki konunun v3 dersini üretir (her alt konu tek başına veya topluca üretilip doğrulanır).
// v4 sırası claim_next_interactive_lesson_topic fonksiyonunda hafta önceliğiyle belirlenir.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supabase = SupabaseClient<any, any, any>;
type StoredLessonV3 = Omit<LessonDefinitionV3, 'topicId'>;

const STEP_BUDGET_MS = 250 * 1000;
const REQUEST_TIMEOUT_MS = 220 * 1000;
const SECTIONS_PER_V3_CALL = 2;
const TRANSIENT_ERROR = /\b(429|500|502|503|504)\b|fetch failed|ECONNRESET|ETIMEDOUT|timed? ?out|zaman aşımı|boş cevap/i;

async function update(supabase: Supabase, topicId: number, fields: Record<string, unknown>) {
  const msg = typeof fields.last_message === 'string' ? fields.last_message.slice(0, 2000) : undefined;
  await supabase
    .from('interactive_lessons')
    .update({ ...fields, ...(msg !== undefined ? { last_message: msg } : {}), updated_at: new Date().toISOString() })
    .eq('topic_id', topicId);
}

export async function runInteractiveLessonStep(supabase: Supabase, baseProfile: QuestionWorkerProfile): Promise<BatchStepResult | null> {
  // 2026-12-26: Eski v3 üretimi yerine yalnızca videolu (v2) konular için video-etkileşimli ders üretilir.
  // Sıra boşsa null döner ve workerRuns.ts otomatik olarak soru üretimine devam eder.
  return runVideoV2LessonGeneration(supabase, baseProfile);
}

// 1) Ses borcu: hazır ders, sesleri eksik. Gemini kullanmaz — Gemini kotası doluyken de çalışır.
export async function runInteractiveVoiceStep(
  supabase: Supabase,
  deadlineAt = Date.now() + STEP_BUDGET_MS,
): Promise<(BatchStepResult & { failed?: boolean }) | null> {
  // Referans v3.3 ders (#577) kodda elle yazılı olduğu için interactive_lessons tablosunda
  // pending voice kaydı bulunmaz. Yine de öğrenciye açılmadan önce Azure ses manifestini tamamla.
  if (process.env.AZURE_SPEECH_KEY) {
    const referenceTopicId = 577;
    const manifestUrl = getPublicStorageUrl(VOICE_BUCKET, voiceManifestPath(referenceTopicId));
    const manifestExists = await fetch(manifestUrl, { method: 'HEAD' }).then((r) => r.ok).catch(() => false);
    if (!manifestExists) {
      const label = `Etkileşimli ders · Konu ${referenceTopicId} (referans robot sesi)`;
      try {
        const r = await voiceLesson(supabase, referenceTopicId, { deadlineAt });
        return {
          generated: r.made > 0,
          reason: `${label}: ${r.made} yeni ses${r.done ? `, tamam (${r.lines} cümle)` : ', devamı sonraki çalışmada'}`,
        };
      } catch (e) {
        return { generated: false, failed: true, reason: `${label}: ${e instanceof Error ? e.message : String(e)}` };
      }
    }
  }
  const { data: pendingVoice } = await supabase
    .from('interactive_lessons')
    .select('topic_id, voice_profile')
    .eq('status', 'ready')
    .eq('voice_done', false)
    .eq('lesson->>schemaVersion', '4.0')
    .order('updated_at')
    .limit(1)
    .maybeSingle();
  if (pendingVoice && process.env.AZURE_SPEECH_KEY) {
    const row = pendingVoice as { topic_id: number; voice_profile?: string | null };
    const topicId = row.topic_id;
    const label = `Etkileşimli ders · Konu ${topicId} (robot sesi)`;
    try {
      const r = await voiceLesson(supabase, topicId, { deadlineAt, profile: row.voice_profile });
      if (r.done) {
        await update(supabase, topicId, { voice_done: true, voice_profile: r.profile });
        expireTag(interactiveLessonTag(topicId));
        await revalidateTopicPage(supabase, topicId).catch(() => {});
      }
      return {
        generated: r.made > 0,
        reason: `${label}: ${r.made} yeni ses${r.done ? `, tamam (${r.lines} cümle)` : ', devamı sonraki çalışmada'}`,
      };
    } catch (e) {
      return { generated: false, failed: true, reason: `${label}: ${e instanceof Error ? e.message : String(e)}` };
    }
  }
  return null;
}

// Eski v3/v4 dersi (geriye dönük referans için korunuyor; aktif worker artık runVideoV2LessonGeneration kullanır).
export async function runLessonGeneration(
  supabase: Supabase,
  baseProfile: QuestionWorkerProfile,
  deadlineAt: number,
): Promise<BatchStepResult | null> {
  const { data: topicId } = await supabase.rpc('claim_next_interactive_lesson_topic', { p_exclude: [] });
  if (topicId == null) return null;
  const label = `Etkileşimli ders v4 · Konu ${topicId}`;

  const { data: row } = await supabase
    .from('interactive_lessons')
    .select('runs, last_message, lesson')
    .eq('topic_id', topicId)
    .single();
  const { runs, lesson: rawPartial } = row as {
    runs: number;
    last_message: string | null;
    lesson: Partial<StoredLessonV3> | null;
  };
  const partial: StoredLessonV3 | null =
    rawPartial && rawPartial.version === 3 && Array.isArray(rawPartial.sections)
      ? (rawPartial as StoredLessonV3)
      : null;

  const source = await loadLessonSource(supabase, topicId);
  if ('error' in source) {
    await update(supabase, topicId, { status: 'failed', runs: 3, last_message: source.error });
    return { generated: false, reason: `${label}: ${source.error}` };
  }

  const doneIds = new Set((partial?.sections ?? []).map((sec) => sec.sectionId));
  const chunk = source.sections.filter((sec) => !doneIds.has(sec.id)).slice(0, SECTIONS_PER_V3_CALL);
  const profile: QuestionWorkerProfile = { ...baseProfile, requestTimeoutMs: REQUEST_TIMEOUT_MS, deadlineAt };

  try {
    const out = await produceLessonV3({ ...source, sections: chunk }, profile);
    if (out.errors.length) {
      const message = `Denetim (v3): ${out.errors.slice(0, 20).join('\n')}`;
      await update(supabase, topicId, { status: 'failed', model: out.model, last_message: message });
      return {
        generated: false,
        reason: `${label} "${source.title}": ${out.errors.length} denetim hatası (deneme ${runs}/3)`,
      };
    }

    const order = new Map(source.sections.map((sec, i) => [sec.id, i]));
    const sections = [...(partial?.sections ?? []), ...out.lesson.sections].sort(
      (a, b) => (order.get(a.sectionId) ?? 0) - (order.get(b.sectionId) ?? 0),
    );
    // v3.4 Tema Motoru: öğretim görselleri doğrudan GenericVisualScene CSS bileşenleriyle çizilir;
    // ekstra Gemini SVG çağrısı yapılmaz (kota ve mobil uyum korunur).
    const stored: StoredLessonV3 = {
      version: 3,
      schemaVersion: '4.0',
      courseLabel: out.lesson.courseLabel,
      sceneId: 'generic',
      guide: partial?.guide ?? out.lesson.guide,
      sections,
    };
    const finished = sections.length >= source.sections.length;
    const totalBeats = sections.reduce((sum, sec) => sum + sec.beats.length, 0);
    const summary = `v4: ${sections.length}/${source.sections.length} bölüm, ${totalBeats} sahne`;

    await update(supabase, topicId, {
      status: finished ? 'ready' : 'partial',
      lesson: stored,
      model: out.model,
      runs: 0,
      voice_done: false,
      voice_profile: null,
      last_message: summary,
    });

    return {
      generated: true,
      reason: `${label} "${source.title}": ${
        finished ? `hazır (${summary}), robot sesleri sonraki çalışmada` : `${summary}, devamı sonraki çalışmada`
      } · ${out.calls} AI çağrısı`,
    };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    const transient = TRANSIENT_ERROR.test(message);
    await update(supabase, topicId, {
      status: 'failed',
      last_message: message,
      ...(transient ? { runs: Math.max(0, runs - 1) } : {}),
    });
    return { generated: false, reason: `${label}: ${message}` };
  }
}
