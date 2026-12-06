// Konu sayfasındaki kazanımların haftaları (outcome_weeks). Hem sunucu hem istemci kullanır.
import type { SupabaseClient } from '@supabase/supabase-js';
import { slugifyHeading } from '@/app/src/lib/site';

// Kazanımın işleneceği öğretim haftası aralığı (start_week–end_week).
export type WeekRange = { start: number; end: number };

export type LearningOutcomeModule = {
  id: number;
  topicId: number;
  code: string | null;
  title: string;
  orderNo: number;
  weekSpan: WeekRange | null;
  sectionAnchor: string | null;
};

// Konunun güncel kazanımlarının haftaları (kazanım kimliğine göre).
export async function fetchTopicOutcomeSchedule(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  topicId: number
): Promise<Record<number, WeekRange[]>> {
  const { data, error } = await supabase
    .from('outcomes')
    .select('id, outcome_weeks(start_week, end_week)')
    .eq('topic_id', topicId)
    .eq('is_current', true);
  if (error) throw error;
  const result: Record<number, WeekRange[]> = {};
  for (const row of (data as unknown as { id: number; outcome_weeks: { start_week: number; end_week: number }[] }[] | null) ?? []) {
    result[row.id] = row.outcome_weeks.map((w) => ({ start: w.start_week, end: w.end_week }));
  }
  return result;
}

// Birden çok konunun haftası tek sorguda (İlerlemem ders sayfası). Konunun tüm güncel kazanımlarının
// en erken başlangıcı–en geç bitişi. Haftası olmayan konu null: etiket gösterilmez, tahmin edilmez.
export async function fetchTopicWeekSpans(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  topicIds: number[]
): Promise<Record<number, WeekRange | null>> {
  const result: Record<number, WeekRange | null> = Object.fromEntries(topicIds.map((id) => [id, null]));
  if (topicIds.length === 0) return result;
  const { data, error } = await supabase
    .from('outcomes')
    .select('topic_id, outcome_weeks(start_week, end_week)')
    .in('topic_id', topicIds)
    .eq('is_current', true);
  if (error) throw error;
  for (const row of (data as unknown as { topic_id: number; outcome_weeks: { start_week: number; end_week: number }[] }[] | null) ?? []) {
    for (const w of row.outcome_weeks) {
      const current = result[row.topic_id];
      result[row.topic_id] = current
        ? { start: Math.min(current.start, w.start_week), end: Math.max(current.end, w.end_week) }
        : { start: w.start_week, end: w.end_week };
    }
  }
  return result;
}

// "3. hafta" ya da "1–3. hafta". Birleşik aralıklar için kullanılır.
export function weekLabel(range: WeekRange): string {
  return range.start === range.end ? `${range.start}. hafta` : `${range.start}–${range.end}. hafta`;
}

// Birden çok konunun haftalarını birleştirir (ünite etiketi). Hiçbirinde hafta yoksa null.
export function mergeWeekSpans(spans: (WeekRange | null | undefined)[]): WeekRange | null {
  const known = spans.filter((s): s is WeekRange => !!s);
  if (known.length === 0) return null;
  return { start: Math.min(...known.map((s) => s.start)), end: Math.max(...known.map((s) => s.end)) };
}

// display_title tanımlı öğrenme çıktıları için alt-konu/modül listesi döndürür (hafta aralığı +
// ilgili anlatım bölümünün URL anchor'ı ile). display_title yoksa konu listede tek satır kalır.
export async function fetchLearningOutcomeModules(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  topicIds: number[]
): Promise<Record<number, LearningOutcomeModule[]>> {
  const result: Record<number, LearningOutcomeModule[]> = {};
  if (topicIds.length === 0) return result;

  const { data: loRows, error: loErr } = await supabase
    .from('topic_learning_outcomes')
    .select('id, topic_id, code, display_title, order_no')
    .in('topic_id', topicIds)
    .not('display_title', 'is', null)
    .order('order_no', { ascending: true })
    .order('id', { ascending: true });
  if (loErr) throw loErr;

  const rows = ((loRows as { id: number; topic_id: number; code: string | null; display_title: string | null; order_no: number }[] | null) ?? [])
    .filter((r) => !!r.display_title?.trim());
  if (rows.length === 0) return result;

  const loIds = rows.map((r) => r.id);
  const { data: outcomeRows, error: outErr } = await supabase
    .from('outcomes')
    .select('id, learning_outcome_id, outcome_weeks(start_week, end_week)')
    .in('learning_outcome_id', loIds)
    .eq('is_current', true);
  if (outErr) throw outErr;

  const weekByLo = new Map<number, WeekRange>();
  const outcomeToLo = new Map<number, number>();
  for (const o of (outcomeRows as unknown as { id: number; learning_outcome_id: number | null; outcome_weeks: { start_week: number; end_week: number }[] }[] | null) ?? []) {
    if (o.learning_outcome_id == null) continue;
    outcomeToLo.set(o.id, o.learning_outcome_id);
    for (const w of o.outcome_weeks ?? []) {
      const cur = weekByLo.get(o.learning_outcome_id);
      weekByLo.set(
        o.learning_outcome_id,
        cur ? { start: Math.min(cur.start, w.start_week), end: Math.max(cur.end, w.end_week) } : { start: w.start_week, end: w.end_week }
      );
    }
  }

  // Öğrenme çıktısını yayındaki konu anlatımının ilk eşleşen bölümüne bağla (anchor).
  const anchorByLo = new Map<number, string>();
  const outcomeIds = [...outcomeToLo.keys()];
  if (outcomeIds.length > 0) {
    const { data: secLinks } = await supabase
      .from('topic_content_section_outcomes')
      .select('outcome_id, topic_content_sections!inner(order_no, heading, topic_contents!inner(is_published))')
      .in('outcome_id', outcomeIds);
    const bestOrderByLo = new Map<number, number>();
    for (const link of (secLinks as unknown as {
      outcome_id: number;
      topic_content_sections: { order_no: number; heading: string; topic_contents: { is_published: boolean } } | null;
    }[] | null) ?? []) {
      const loId = outcomeToLo.get(link.outcome_id);
      const sec = link.topic_content_sections;
      if (loId == null || !sec || !sec.topic_contents?.is_published) continue;
      const slug = slugifyHeading(sec.heading);
      if (!slug) continue;
      const prevOrder = bestOrderByLo.get(loId);
      if (prevOrder == null || sec.order_no < prevOrder) {
        bestOrderByLo.set(loId, sec.order_no);
        anchorByLo.set(loId, slug);
      }
    }
  }

  for (const r of rows) {
    if (!result[r.topic_id]) result[r.topic_id] = [];
    result[r.topic_id].push({
      id: r.id,
      topicId: r.topic_id,
      code: r.code,
      title: r.display_title!.trim(),
      orderNo: r.order_no,
      weekSpan: weekByLo.get(r.id) ?? null,
      sectionAnchor: anchorByLo.get(r.id) ?? null,
    });
  }
  return result;
}

export type TopicLoFilterOption = {
  id: number;
  title: string;
  questionIds: number[];
};

// Soru bankası sayfasında konunun öğrenme çıktılarına göre filtre çipleri oluşturur.
export async function fetchTopicLoQuestionFilters(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  topicId: number,
  questionIds: number[]
): Promise<TopicLoFilterOption[]> {
  if (questionIds.length === 0) return [];
  const { data: loRows } = await supabase
    .from('topic_learning_outcomes')
    .select('id, display_title, title, order_no')
    .eq('topic_id', topicId)
    .order('order_no', { ascending: true })
    .order('id', { ascending: true });
  const los = (loRows as { id: number; display_title: string | null; title: string; order_no: number }[] | null) ?? [];
  if (los.length < 2) return [];

  const { data: outcomeRows } = await supabase
    .from('outcomes')
    .select('id, learning_outcome_id')
    .eq('topic_id', topicId)
    .in('learning_outcome_id', los.map((l) => l.id));
  const outcomeToLo = new Map<number, number>();
  for (const o of (outcomeRows as { id: number; learning_outcome_id: number | null }[] | null) ?? []) {
    if (o.learning_outcome_id != null) outcomeToLo.set(o.id, o.learning_outcome_id);
  }
  if (outcomeToLo.size === 0) return [];

  const qSet = new Set(questionIds);
  const { data: qoRows } = await supabase
    .from('question_outcomes')
    .select('question_id, outcome_id')
    .in('outcome_id', [...outcomeToLo.keys()])
    .in('question_id', questionIds);

  const qIdsByLo = new Map<number, Set<number>>();
  for (const r of (qoRows as { question_id: number; outcome_id: number }[] | null) ?? []) {
    if (!qSet.has(r.question_id)) continue;
    const loId = outcomeToLo.get(r.outcome_id);
    if (loId == null) continue;
    if (!qIdsByLo.has(loId)) qIdsByLo.set(loId, new Set());
    qIdsByLo.get(loId)!.add(r.question_id);
  }

  return los
    .map((l) => ({
      id: l.id,
      title: l.display_title?.trim() || l.title.trim(),
      questionIds: [...(qIdsByLo.get(l.id) ?? [])],
    }))
    .filter((item) => item.questionIds.length > 0);
}
