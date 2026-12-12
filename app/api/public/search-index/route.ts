// GET /api/public/search-index
// Yayındaki ders, konu, yazılı kataloğu + veritabanından gelen popüler aramalar.
// CDN'de önbelleklenir (s-maxage=3600, stale-while-revalidate=86400); kullanıcı her harf
// yazdığında veritabanına gitmeden tarayıcıda 0 ms filtreleme sağlar.
import { NextResponse } from 'next/server';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { getPublishedLessonGradeKeys, lessonGradeKey } from '@/app/src/lib/publicGradeLesson';
import { getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { getYaziliIndex } from '@/app/src/lib/yazili/publicData';

export const revalidate = 259200; // 3 günde 1 yenileme

type Rel<T> = T | T[] | null;
const one = <T,>(r: Rel<T>): T | null => (Array.isArray(r) ? r[0] ?? null : r);

export interface SearchIndexItem {
  id: string;
  kind: 'lesson' | 'topic' | 'yazili';
  title: string;
  subtitle: string;
  gradeSlug: string;
  lessonName: string;
  topicHref: string | null;
  soruHref: string | null;
  questionCount: number;
}

export interface PopularSearchItem {
  term: string;
  href: string;
  count: number;
}

export async function GET() {
  try {
    const supabase = createAnonClient();

    const [
      publishedKeys,
      { data: lessonGradeRows },
      { data: lessonRows },
      { data: gradeRows },
      yaziliGrades,
      { data: popularRows },
    ] = await Promise.all([
      getPublishedLessonGradeKeys(supabase),
      supabase.from('lesson_grades').select('lesson_id, grade_id').eq('is_active', true),
      supabase.from('lessons').select('id, name, slug, order_no').eq('is_active', true).order('order_no', { ascending: true }),
      supabase.from('grades').select('id, name, slug, order_no').eq('is_active', true).order('order_no', { ascending: true }),
      getYaziliIndex(),
      supabase.rpc('get_popular_search_terms', { p_limit: 8 }),
    ]);

    const gradeById = new Map(
      ((gradeRows as { id: number; name: string; slug: string | null; order_no: number | null }[] | null) || [])
        .filter((g) => g.slug)
        .map((g) => [g.id, g]),
    );
    const lessonById = new Map(
      ((lessonRows as { id: number; name: string; slug: string | null; order_no: number | null }[] | null) || [])
        .filter((l) => l.slug)
        .map((l) => [l.id, l]),
    );

    // 1) Tüm aktif konuları sayfalı çek (PostgREST 1000 satır sınırı için)
    type TopicRow = {
      id: number;
      title: string;
      slug: string | null;
      topic_contents: Rel<{ is_published: boolean }>;
      units: Rel<{
        title: string;
        slug: string | null;
        lesson_id: number;
        grade_id: number;
        is_active: boolean;
        lessons: Rel<{ name: string; slug: string | null; is_active: boolean }>;
        grades: Rel<{ name: string; slug: string | null; is_active: boolean }>;
      }>;
    };

    const allTopicRows: TopicRow[] = [];
    for (let from = 0; ; from += 1000) {
      const { data } = await supabase
        .from('topics')
        .select('id, title, slug, topic_contents(is_published), units!inner(title, slug, lesson_id, grade_id, is_active, lessons!inner(name, slug, is_active), grades!inner(name, slug, is_active))')
        .eq('is_active', true)
        .eq('is_archived', false)
        .eq('units.is_active', true)
        .eq('units.lessons.is_active', true)
        .eq('units.grades.is_active', true)
        .order('id', { ascending: true })
        .range(from, from + 999);
      const batch = (data as TopicRow[] | null) || [];
      allTopicRows.push(...batch);
      if (batch.length < 1000) break;
    }

    const candidateTopics: Array<{
      id: number;
      title: string;
      slug: string;
      unitTitle: string;
      unitSlug: string;
      lessonName: string;
      lessonSlug: string;
      gradeName: string;
      gradeSlug: string;
      hasContent: boolean;
    }> = [];

    for (const row of allTopicRows) {
      const unit = one(row.units);
      const lesson = one(unit?.lessons ?? null);
      const grade = one(unit?.grades ?? null);
      if (!row.slug || !unit?.slug || !lesson?.slug || !grade?.slug) continue;
      if (!publishedKeys.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;
      const content = one(row.topic_contents);
      candidateTopics.push({
        id: row.id,
        title: row.title,
        slug: row.slug,
        unitTitle: unit.title,
        unitSlug: unit.slug,
        lessonName: lesson.name,
        lessonSlug: lesson.slug,
        gradeName: grade.name,
        gradeSlug: grade.slug,
        hasContent: !!content?.is_published,
      });
    }

    const qCounts = candidateTopics.length
      ? await getQuestionCountsByTopicId(
          supabase,
          candidateTopics.map((t) => t.id),
          { activeOnly: true, excludeClassical: true },
        )
      : new Map<number, number>();

    const items: SearchIndexItem[] = [];

    // Dersler
    for (const lg of (lessonGradeRows as { lesson_id: number; grade_id: number }[] | null) || []) {
      if (!publishedKeys.has(lessonGradeKey(lg.lesson_id, lg.grade_id))) continue;
      const grade = gradeById.get(lg.grade_id);
      const lesson = lessonById.get(lg.lesson_id);
      if (!grade?.slug || !lesson?.slug) continue;
      items.push({
        id: `l:${grade.id}:${lesson.id}`,
        kind: 'lesson',
        title: `${grade.name} ${lesson.name}`,
        subtitle: `${grade.name} · Ders & Soru Bankası`,
        gradeSlug: grade.slug,
        lessonName: lesson.name,
        topicHref: `/${grade.slug}/${lesson.slug}`,
        soruHref: `/soru-bankasi/${grade.slug}/${lesson.slug}`,
        questionCount: 0,
      });
    }

    // Konular (yalnızca konu anlatımı yayında olanlar veya aktif sorusu olanlar)
    for (const t of candidateTopics) {
      const qCount = qCounts.get(t.id) ?? 0;
      if (!t.hasContent && qCount <= 0) continue;
      const path = `${t.gradeSlug}/${t.lessonSlug}/${t.unitSlug}/${t.slug}`;
      items.push({
        id: `t:${t.id}`,
        kind: 'topic',
        title: t.title,
        subtitle: `${t.gradeName} · ${t.lessonName} · ${t.unitTitle}`,
        gradeSlug: t.gradeSlug,
        lessonName: t.lessonName,
        topicHref: t.hasContent ? `/${path}` : null,
        soruHref: qCount > 0 ? `/soru-bankasi/${path}` : null,
        questionCount: qCount,
      });
    }

    // Yazılılar
    for (const g of yaziliGrades) {
      for (const l of g.lessons) {
        for (const exam of l.exams) {
          items.push({
            id: `y:${exam.id}`,
            kind: 'yazili',
            title: `${g.name} ${l.name} ${exam.label}`,
            subtitle: `${g.name} · Yazılı Soruları`,
            gradeSlug: g.slug,
            lessonName: l.name,
            topicHref: exam.path,
            soruHref: null,
            questionCount: 0,
          });
        }
      }
    }

    const popular: PopularSearchItem[] = (
      (popularRows as { display_term: string; target_href: string; search_count: number }[] | null) || []
    ).map((r) => ({
      term: r.display_term,
      href: r.target_href,
      count: Number(r.search_count) || 1,
    }));

    return NextResponse.json(
      { items, popular },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=259200, stale-while-revalidate=604800',
        },
      },
    );
  } catch (err) {
    console.error('[GET /api/public/search-index] HATA:', err);
    return NextResponse.json({ items: [], popular: [] }, { status: 200 });
  }
}
