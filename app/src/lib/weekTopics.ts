// Haftaya göre müfredat konuları (sunucu ve tarayıcı uyumlu ortak yardımcı).
// Admin anasayfasında hafta değiştirirken Cloud Run CPU harcamamak için doğrudan tarayıcıdan
// Supabase anon/authenticated client ile çağrılır; anasayfa ISR çıktısı değişmez.
import type { SupabaseClient } from '@supabase/supabase-js';
import { getPublishedLessonGradeKeys, lessonGradeKey } from '@/app/src/lib/publicGradeLesson';
import { findNewVideoEntryByTopicRoute } from '@/app/src/videos/registry';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySupabaseClient = SupabaseClient<any, any, any>;

type Rel<T> = T | T[] | null;
const one = <T,>(r: Rel<T>): T | null => (Array.isArray(r) ? r[0] ?? null : r);

function topicHref(
  gradeSlug: string | null | undefined,
  lessonSlug: string | null | undefined,
  unitSlug: string | null | undefined,
  topicSlug: string | null | undefined,
) {
  return gradeSlug && lessonSlug && unitSlug && topicSlug
    ? `/${gradeSlug}/${lessonSlug}/${unitSlug}/${topicSlug}`
    : null;
}

export interface ThisWeekTopicItem {
  id: number;
  title: string;
  lessonId: number;
  lessonName: string;
  href: string | null;
  // Konu kapak görseli (topic_contents.hero_image_url); varsa kartta ikon yerine o.
  imageUrl: string | null;
  // Kısa konu özeti/alt başlığı (topic_contents.subtitle).
  subtitle?: string | null;
  // Ünite başlığı (kartta bağlam göstermek için).
  unitTitle?: string | null;
  // Konu bölümlerinden en az birinde video_url var mı.
  hasVideo?: boolean;
  // Yerel olarak hazırlanmış (henüz push edilmemiş) animasyonlu video var mı (yalnız admin rozeti).
  hasLocalVideo?: boolean;
}

export const ADMIN_WEEK_CACHE_STORAGE_KEY = 'dt:admin:week-topics:v4';

export function clearAdminWeekCache(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ADMIN_WEEK_CACHE_STORAGE_KEY);
    window.localStorage.removeItem('dt:admin:week-topics:v3');
    window.localStorage.removeItem('dt:admin:week-topics:v2');
    window.localStorage.removeItem('dt:admin:week-topics:v1');
  } catch {
    // Sessizce geç.
  }
}

function normalizeVideoRoute(route: string | null | undefined): string {
  if (!route) return '';
  const clean = route.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0] || '';
  return clean.replace(/\/+$/, '');
}

type NewVideoRouteStatuses = {
  published: Set<string>;
  draft: Set<string>;
};

// `serverLookup.ts` / VIDEO_KURALLARI.md §13 ile aynı kural:
// `NEW_VIDEO_REGISTRY` içindeki videolar varsayılan olarak yayındadır;
// yalnızca `video_lessons` tablosunda açıkça `status = 'draft'` ise gizlidir.
async function getNewVideoRouteStatuses(supabase: AnySupabaseClient): Promise<NewVideoRouteStatuses> {
  const published = new Set<string>();
  const draft = new Set<string>();
  try {
    const { data, error } = await supabase
      .from('video_lessons')
      .select('topic_route, status');
    if (error || !Array.isArray(data)) return { published, draft };
    for (const row of data as { topic_route?: string | null; status?: string | null }[]) {
      const normalized = normalizeVideoRoute(row?.topic_route);
      if (!normalized) continue;
      if (row.status === 'published') published.add(normalized);
      else if (row.status === 'draft') draft.add(normalized);
    }
    return { published, draft };
  } catch {
    return { published, draft };
  }
}

function hasLiveNewVideo(href: string | null, statuses: NewVideoRouteStatuses): boolean {
  const normalized = normalizeVideoRoute(href);
  if (!normalized) return false;
  if (statuses.published.has(normalized)) return true;
  if (statuses.draft.has(normalized)) return false;
  return Boolean(findNewVideoEntryByTopicRoute(normalized));
}

export async function getTopicsForWeekByGrade(
  supabase: AnySupabaseClient,
  week: number,
  cachedPublishedKeys?: Set<string> | null,
): Promise<{ byGradeId: Record<string, ThisWeekTopicItem[]>; publishedKeys: Set<string> }> {
  const [{ data }, publishedKeys, newVideoStatuses] = await Promise.all([
    supabase
      .from('outcome_weeks')
      .select(
        'start_week, end_week, outcomes!inner(is_current, topics!inner(id, title, slug, is_active, is_archived, topic_contents!inner(is_published, hero_image_url, subtitle, has_local_video, topic_content_sections(video_url)), units!inner(title, lesson_id, grade_id, slug, is_active, grades(slug), lessons!inner(name, slug, is_active))))',
      )
      .lte('start_week', week)
      .eq('outcomes.is_current', true)
      .eq('outcomes.topics.is_active', true)
      .eq('outcomes.topics.is_archived', false)
      .eq('outcomes.topics.topic_contents.is_published', true)
      .eq('outcomes.topics.units.is_active', true)
      .eq('outcomes.topics.units.lessons.is_active', true),
    cachedPublishedKeys ? Promise.resolve(cachedPublishedKeys) : getPublishedLessonGradeKeys(supabase),
    getNewVideoRouteStatuses(supabase),
  ]);

  type Row = {
    start_week: number;
    end_week: number | null;
    outcomes: Rel<{
      topics: Rel<{
        id: number;
        title: string;
        slug: string | null;
        topic_contents: Rel<{
          hero_image_url: string | null;
          subtitle: string | null;
          has_local_video?: boolean | null;
          topic_content_sections: Rel<{ video_url: string | null }>;
        }>;
        units: Rel<{
          title: string | null;
          lesson_id: number;
          grade_id: number;
          slug: string | null;
          grades: Rel<{ slug: string | null }>;
          lessons: Rel<{ name: string; slug: string | null }>;
        }>;
      }>;
    }>;
  };

  const byGradeId: Record<string, ThisWeekTopicItem[]> = {};
  const seen = new Set<number>();
  for (const row of (data as Row[] | null) || []) {
    if ((row.end_week ?? row.start_week) < week) continue;
    const topic = one(one(row.outcomes)?.topics ?? null);
    const unit = one(topic?.units ?? null);
    if (!topic || !unit || seen.has(topic.id)) continue;
    if (!publishedKeys.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;
    seen.add(topic.id);
    const lesson = one(unit.lessons);
    const grade = one(unit.grades);
    const content = one(topic.topic_contents);
    const contentSections = Array.isArray(content?.topic_content_sections)
      ? content.topic_content_sections
      : content?.topic_content_sections
        ? [content.topic_content_sections]
        : [];
    const href = topicHref(grade?.slug, lesson?.slug, unit.slug, topic.slug);
    const hasVideo =
      contentSections.some((s) => Boolean(s?.video_url)) ||
      hasLiveNewVideo(href, newVideoStatuses);
    (byGradeId[String(unit.grade_id)] ||= []).push({
      id: topic.id,
      title: topic.title,
      lessonId: unit.lesson_id,
      lessonName: lesson?.name ?? '',
      href,
      imageUrl: content?.hero_image_url ?? null,
      subtitle: content?.subtitle ?? null,
      unitTitle: unit.title ?? null,
      hasVideo,
      hasLocalVideo: Boolean(content?.has_local_video),
    });
  }
  for (const list of Object.values(byGradeId)) {
    list.sort((a, b) => a.lessonName.localeCompare(b.lessonName, 'tr'));
  }
  return { byGradeId, publishedKeys };
}

/**
 * Tek Supabase sorgusuyla `[startWeek, endWeek]` aralığındaki tüm haftaların konularını getirir.
 * Öğretmen anasayfasında ileri/geri hafta geçişlerinde istek sayısını azaltıp anlık geçiş sağlar.
 */
export async function getTopicsForWeekRangeByGrade(
  supabase: AnySupabaseClient,
  startWeek: number,
  endWeek: number,
  cachedPublishedKeys?: Set<string> | null,
): Promise<{
  byWeek: Record<number, Record<string, ThisWeekTopicItem[]>>;
  publishedKeys: Set<string>;
}> {
  const from = Math.max(1, Math.min(startWeek, endWeek));
  const to = Math.max(from, Math.max(startWeek, endWeek));

  const [{ data }, publishedKeys, newVideoStatuses] = await Promise.all([
    supabase
      .from('outcome_weeks')
      .select(
        'start_week, end_week, outcomes!inner(is_current, topics!inner(id, title, slug, is_active, is_archived, topic_contents!inner(is_published, hero_image_url, subtitle, has_local_video, topic_content_sections(video_url)), units!inner(title, lesson_id, grade_id, slug, is_active, grades(slug), lessons!inner(name, slug, is_active))))',
      )
      .lte('start_week', to)
      .or(`end_week.gte.${from},and(end_week.is.null,start_week.gte.${from})`)
      .eq('outcomes.is_current', true)
      .eq('outcomes.topics.is_active', true)
      .eq('outcomes.topics.is_archived', false)
      .eq('outcomes.topics.topic_contents.is_published', true)
      .eq('outcomes.topics.units.is_active', true)
      .eq('outcomes.topics.units.lessons.is_active', true),
    cachedPublishedKeys ? Promise.resolve(cachedPublishedKeys) : getPublishedLessonGradeKeys(supabase),
    getNewVideoRouteStatuses(supabase),
  ]);

  type Row = {
    start_week: number;
    end_week: number | null;
    outcomes: Rel<{
      topics: Rel<{
        id: number;
        title: string;
        slug: string | null;
        topic_contents: Rel<{
          hero_image_url: string | null;
          subtitle: string | null;
          has_local_video?: boolean | null;
          topic_content_sections: Rel<{ video_url: string | null }>;
        }>;
        units: Rel<{
          title: string | null;
          lesson_id: number;
          grade_id: number;
          slug: string | null;
          grades: Rel<{ slug: string | null }>;
          lessons: Rel<{ name: string; slug: string | null }>;
        }>;
      }>;
    }>;
  };

  const byWeek: Record<number, Record<string, ThisWeekTopicItem[]>> = {};
  const seenByWeek = new Map<number, Set<number>>();
  for (let w = from; w <= to; w++) {
    byWeek[w] = {};
    seenByWeek.set(w, new Set<number>());
  }

  for (const row of (data as Row[] | null) || []) {
    const rowEnd = row.end_week ?? row.start_week;
    const wStart = Math.max(from, row.start_week);
    const wEnd = Math.min(to, rowEnd);
    if (wStart > wEnd) continue;

    const topic = one(one(row.outcomes)?.topics ?? null);
    const unit = one(topic?.units ?? null);
    if (!topic || !unit) continue;
    if (!publishedKeys.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;

    const lesson = one(unit.lessons);
    const grade = one(unit.grades);
    const content = one(topic.topic_contents);
    const contentSections = Array.isArray(content?.topic_content_sections)
      ? content.topic_content_sections
      : content?.topic_content_sections
        ? [content.topic_content_sections]
        : [];
    const href = topicHref(grade?.slug, lesson?.slug, unit.slug, topic.slug);
    const hasVideo =
      contentSections.some((s) => Boolean(s?.video_url)) ||
      hasLiveNewVideo(href, newVideoStatuses);
    const item: ThisWeekTopicItem = {
      id: topic.id,
      title: topic.title,
      lessonId: unit.lesson_id,
      lessonName: lesson?.name ?? '',
      href,
      imageUrl: content?.hero_image_url ?? null,
      subtitle: content?.subtitle ?? null,
      unitTitle: unit.title ?? null,
      hasVideo,
      hasLocalVideo: Boolean(content?.has_local_video),
    };
    const gKey = String(unit.grade_id);
    for (let w = wStart; w <= wEnd; w++) {
      const seen = seenByWeek.get(w);
      if (!seen || seen.has(topic.id)) continue;
      seen.add(topic.id);
      (byWeek[w][gKey] ||= []).push(item);
    }
  }

  for (let w = from; w <= to; w++) {
    for (const list of Object.values(byWeek[w])) {
      list.sort((a, b) => a.lessonName.localeCompare(b.lessonName, 'tr'));
    }
  }

  return { byWeek, publishedKeys };
}
