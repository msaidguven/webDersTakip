// Haftaya göre müfredat konuları (sunucu ve tarayıcı uyumlu ortak yardımcı).
// Admin anasayfasında hafta değiştirirken Cloud Run CPU harcamamak için doğrudan tarayıcıdan
// Supabase anon/authenticated client ile çağrılır; anasayfa ISR çıktısı değişmez.
import type { SupabaseClient } from '@supabase/supabase-js';
import { getPublishedLessonGradeKeys, lessonGradeKey } from '@/app/src/lib/publicGradeLesson';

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
}

export const ADMIN_WEEK_CACHE_STORAGE_KEY = 'dt:admin:week-topics:v2';

export function clearAdminWeekCache(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ADMIN_WEEK_CACHE_STORAGE_KEY);
    window.localStorage.removeItem('dt:admin:week-topics:v1');
  } catch {
    // Sessizce geç.
  }
}

export async function getTopicsForWeekByGrade(
  supabase: AnySupabaseClient,
  week: number,
  cachedPublishedKeys?: Set<string> | null,
): Promise<{ byGradeId: Record<string, ThisWeekTopicItem[]>; publishedKeys: Set<string> }> {
  const [{ data }, publishedKeys] = await Promise.all([
    supabase
      .from('outcome_weeks')
      .select(
        'start_week, end_week, outcomes!inner(is_current, topics!inner(id, title, slug, is_active, is_archived, topic_contents!inner(is_published, hero_image_url, subtitle, topic_content_sections(video_url)), units!inner(title, lesson_id, grade_id, slug, is_active, grades(slug), lessons!inner(name, slug, is_active))))',
      )
      .lte('start_week', week)
      .eq('outcomes.is_current', true)
      .eq('outcomes.topics.is_active', true)
      .eq('outcomes.topics.is_archived', false)
      .eq('outcomes.topics.topic_contents.is_published', true)
      .eq('outcomes.topics.units.is_active', true)
      .eq('outcomes.topics.units.lessons.is_active', true),
    cachedPublishedKeys ? Promise.resolve(cachedPublishedKeys) : getPublishedLessonGradeKeys(supabase),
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
    const hasVideo = contentSections.some((s) => Boolean(s?.video_url));
    (byGradeId[String(unit.grade_id)] ||= []).push({
      id: topic.id,
      title: topic.title,
      lessonId: unit.lesson_id,
      lessonName: lesson?.name ?? '',
      href: topicHref(grade?.slug, lesson?.slug, unit.slug, topic.slug),
      imageUrl: content?.hero_image_url ?? null,
      subtitle: content?.subtitle ?? null,
      unitTitle: unit.title ?? null,
      hasVideo,
    });
  }
  for (const list of Object.values(byGradeId)) {
    list.sort((a, b) => a.lessonName.localeCompare(b.lessonName, 'tr'));
  }
  return { byGradeId, publishedKeys };
}
