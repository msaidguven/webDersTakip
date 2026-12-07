import { getLessonDefinition } from '@/app/src/lib/interactiveLesson/registry';
import { isLessonV3 } from '@/app/src/lib/interactiveLesson/typesV3';

export type RawInteractiveActivityRow = {
  user_id?: string;
  full_name?: string | null;
  username?: string | null;
  topic_id: number;
  topic_title: string;
  topic_slug: string | null;
  grade_name: string;
  lesson_name: string;
  lesson_slug: string | null;
  open_count: number;
  finish_count: number;
  last_opened_at: string | null;
  v3_completed_sections: number | null;
  v3_total_sections: number | null;
  v3_has_active_step: boolean;
  v3_last_section_idx: number | null;
  v3_completion_count: number;
  v3_last_completed_at?: string | null;
  v1_step_index: number | null;
  v1_step_count: number | null;
  v1_finished: boolean;
  last_activity_at: string;
};

export type EnrichedInteractiveActivity = {
  user_id?: string;
  full_name?: string | null;
  username?: string | null;
  topic_id: number;
  topic_title: string;
  topic_slug: string | null;
  grade_name: string;
  lesson_name: string;
  lesson_slug: string | null;
  open_count: number;
  finish_count: number;
  last_opened_at: string | null;
  last_activity_at: string;
  /** 0..100 arası ilerleme yüzdesi; null ise yalnızca açılış kaydı var (detaylı adım kaydı yok). */
  progress_percent: number | null;
  /** Örn. "3/4 bölüm", "12/60 adım", "Tamamlandı", "Başladı" */
  progress_label: string;
  completion_count: number;
  is_completed: boolean;
};

/**
 * SQL RPC'sinden dönen etkileşimli ders aktivite satırını elle yazılmış derslerin
 * bölüm sayısıyla zenginleştirir ve tek kaynaklı yüzde/etiket hesaplar.
 */
export function enrichInteractiveActivityRow(row: RawInteractiveActivityRow): EnrichedInteractiveActivity {
  let totalSections = row.v3_total_sections;
  if (totalSections === null) {
    const def = getLessonDefinition(Number(row.topic_id));
    if (def && isLessonV3(def)) {
      totalSections = def.sections.length;
    }
  }

  let progressPercent: number | null = null;
  let progressLabel = 'Açıldı';
  let completionCount = row.v3_completion_count ?? 0;
  let isCompleted = false;

  if (row.v3_completed_sections !== null) {
    const done = row.v3_completed_sections;
    const total = totalSections && totalSections > 0 ? totalSections : null;

    if (total !== null) {
      const pct = Math.min(100, Math.round((done / total) * 100));
      if (done >= total) {
        progressPercent = 100;
        progressLabel = `${done}/${total} bölüm · Tamamlandı`;
        isCompleted = true;
      } else if (done > 0) {
        progressPercent = pct;
        progressLabel = `${done}/${total} bölüm`;
      } else if (completionCount > 0) {
        // Önceki turu bitirip yeni tur başlatmış olabilir
        progressPercent = row.v3_has_active_step ? Math.max(5, pct) : 100;
        progressLabel = row.v3_has_active_step
          ? `${done}/${total} bölüm (${(row.v3_last_section_idx ?? 0) + 1}. bölümde)`
          : 'Tamamlandı';
        isCompleted = true;
      } else if (row.v3_has_active_step || (row.v3_last_section_idx ?? 0) > 0) {
        progressPercent = 5;
        progressLabel = `0/${total} bölüm (${(row.v3_last_section_idx ?? 0) + 1}. bölümde)`;
      } else {
        progressPercent = 0;
        progressLabel = `0/${total} bölüm`;
      }
    } else {
      progressLabel = done > 0 ? `${done} bölüm tamamlandı` : 'Başladı';
      if (completionCount > 0) isCompleted = true;
    }
  } else if (row.v1_step_count !== null && row.v1_step_count > 0) {
    const stepIdx = row.v1_step_index ?? 0;
    const stepCount = row.v1_step_count;
    if (row.v1_finished || row.finish_count > 0) {
      progressPercent = 100;
      progressLabel = 'Tamamlandı';
      isCompleted = true;
      completionCount = Math.max(completionCount, row.finish_count > 0 ? row.finish_count : 1);
    } else {
      progressPercent = Math.min(99, Math.round((stepIdx / stepCount) * 100));
      progressLabel = `${stepIdx}/${stepCount} adım`;
    }
  } else if (row.finish_count > 0) {
    progressPercent = 100;
    progressLabel = 'Tamamlandı';
    isCompleted = true;
    completionCount = Math.max(completionCount, row.finish_count);
  }

  return {
    ...(row.user_id !== undefined ? { user_id: row.user_id } : {}),
    ...(row.full_name !== undefined ? { full_name: row.full_name } : {}),
    ...(row.username !== undefined ? { username: row.username } : {}),
    topic_id: Number(row.topic_id),
    topic_title: row.topic_title,
    topic_slug: row.topic_slug,
    grade_name: row.grade_name,
    lesson_name: row.lesson_name,
    lesson_slug: row.lesson_slug,
    open_count: row.open_count ?? 0,
    finish_count: row.finish_count ?? 0,
    last_opened_at: row.last_opened_at,
    last_activity_at: row.last_activity_at,
    progress_percent: progressPercent,
    progress_label: progressLabel,
    completion_count: completionCount,
    is_completed: isCompleted,
  };
}
