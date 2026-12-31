// app/src/lib/soruBankasiHubData.ts
// /soru-bankasi kök (merkez/vitrin) sayfası için ISR-uyumlu anon veri katmanı.
// Ana sayfadaki (#dersler) gibi dolu dolu bir soru ve test merkezi sunar, ancak tüm linkler
// /soru-bankasi/... altına gider (konu anlatımı yerine doğrudan soru/test odaklı).
import { cache } from 'react';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { getQuestionCountsByLessonGrade, getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';
import { getPublishedLessonGradeKeys, lessonGradeKey } from '@/app/src/lib/publicGradeLesson';
import { getCurriculumCalendar } from '@/app/src/lib/curriculumCalendar';
import { CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS, runCachedLookup } from '@/app/src/lib/serverLookupCache';
import { getCurrentCurriculumWeek } from '@/app/src/lib/routeParsing';
import { getDailyQuestionSetsByGrade, type DailyQuestionSet } from '@/app/src/lib/homeHighlights';
import {
  buildSoruBankasiGradePath,
  buildSoruBankasiLessonPath,
  getSoruBankasiGradesIndexData,
} from '@/app/src/lib/soruBankasiPageData';

type Rel<T> = T | T[] | null;
const one = <T,>(r: Rel<T>): T | null => (Array.isArray(r) ? r[0] ?? null : r);

function buildSoruBankasiTopicPath(
  gradeSlug: string | null | undefined,
  lessonSlug: string | null | undefined,
  unitSlug: string | null | undefined,
  topicSlug: string | null | undefined,
): string | null {
  return gradeSlug && lessonSlug && unitSlug && topicSlug
    ? `/soru-bankasi/${gradeSlug}/${lessonSlug}/${unitSlug}/${topicSlug}`
    : null;
}

export interface HubGradeInfo {
  id: string;
  level: number;
  name: string;
  slug: string;
  questionCount: number;
  lessonCount: number;
}

export interface HubLessonItem {
  id: number;
  name: string;
  slug: string;
  questionCount: number;
  href: string;
}

export interface HubTopicTestItem {
  id: number;
  title: string;
  lessonName: string;
  questionCount: number;
  href: string;
  imageUrl: string | null;
}

export interface SoruBankasiHubData {
  grades: HubGradeInfo[];
  lessonsByGrade: Record<string, HubLessonItem[]>;
  dailyQuestionSets: Record<string, DailyQuestionSet>;
  thisWeek: {
    week: number;
    byGradeId: Record<string, HubTopicTestItem[]>;
  };
  recentByGrade: Record<string, HubTopicTestItem[]>;
  totalQuestions: number;
}

export const getSoruBankasiHubData = cache(async function getSoruBankasiHubData(): Promise<SoruBankasiHubData> {
  return runCachedLookup(
    ['soru-bankasi-hub-data'],
    [CACHE_TAG_PUBLIC_CURRICULUM, CACHE_TAG_QUESTION_COUNTS],
    async (): Promise<SoruBankasiHubData> => {
      const supabase = createAnonClient();

  // 1) Aktif sınıflar ve temel soru sayıları
  const [gradesIndex, { data: gradeRows }, publishedKeys, calendar, dailyQuestionSets] = await Promise.all([
    getSoruBankasiGradesIndexData(),
    supabase.from('grades').select('id, name, slug, order_no').eq('is_active', true).order('order_no', { ascending: true }),
    getPublishedLessonGradeKeys(supabase),
    getCurriculumCalendar(supabase),
    getDailyQuestionSetsByGrade(supabase),
  ]);

  const gradeList = (gradeRows as { id: number; name: string; slug: string | null; order_no: number | null }[] | null) || [];
  const gradeIdBySlug = new Map(gradeList.filter((g) => g.slug).map((g) => [g.slug as string, g.id]));
  const activeGradeIds = gradeList.map((g) => g.id);

  // 2) Sınıf bazlı sorulu dersler + bu haftanın kazanım testleri + son eklenen soru konuları
  const week = getCurrentCurriculumWeek(38, calendar.termStartDate, calendar.breaks);

  const [
    { data: lessonGradeRows },
    { data: lessonRows },
    { data: weekRows },
    recentQuestionRows,
  ] = await Promise.all([
    activeGradeIds.length
      ? supabase.from('lesson_grades').select('lesson_id, grade_id').eq('is_active', true).in('grade_id', activeGradeIds)
      : Promise.resolve({ data: [] }),
    supabase.from('lessons').select('id, name, slug, order_no').eq('is_active', true).order('order_no', { ascending: true }),
    supabase
      .from('outcome_weeks')
      .select('start_week, end_week, outcomes!inner(is_current, topics!inner(id, title, slug, is_active, is_archived, topic_contents(hero_image_url), units!inner(lesson_id, grade_id, slug, is_active, grades(slug), lessons!inner(name, slug, is_active))))')
      .lte('start_week', week)
      .eq('outcomes.is_current', true)
      .eq('outcomes.topics.is_active', true)
      .eq('outcomes.topics.is_archived', false)
      .eq('outcomes.topics.units.is_active', true)
      .eq('outcomes.topics.units.lessons.is_active', true),
    // Her aktif sınıf için en son eklenen sorulardan ilk 4 benzersiz konuyu çıkarabilmek adına
    // tek genel havuz yerine sınıf bazlı paralel sorgu atılır (yoksa son 350 soru birkaç sınıfta yoğunlaşabilir).
    Promise.all(
      activeGradeIds.map((gradeId) =>
        supabase
          .from('questions')
          .select('id, topic_id, topics!inner(id, title, slug, is_active, is_archived, topic_contents(hero_image_url), units!inner(lesson_id, grade_id, slug, is_active, grades(slug, is_active), lessons!inner(name, slug, is_active)))')
          .eq('is_active', true)
          .neq('question_type_id', 4)
          .eq('topics.is_active', true)
          .eq('topics.is_archived', false)
          .eq('topics.units.is_active', true)
          .eq('topics.units.grade_id', gradeId)
          .eq('topics.units.lessons.is_active', true)
          .order('id', { ascending: false })
          .limit(120),
      ),
    ).then((results) => results.flatMap((res) => res.data ?? [])),
  ]);

  // Dersleri ve soru sayılarını eşle
  const lgPairs = ((lessonGradeRows as { lesson_id: number; grade_id: number }[] | null) || []).map((row) => ({
    lessonId: row.lesson_id,
    gradeId: row.grade_id,
  }));
  const qCountByLG = await getQuestionCountsByLessonGrade(supabase, lgPairs, { activeOnly: true, excludeClassical: true });

  const lessonById = new Map(
    ((lessonRows as { id: number; name: string; slug: string | null; order_no: number | null }[] | null) || [])
      .filter((l) => l.slug)
      .map((l) => [l.id, l]),
  );

  const lessonsByGrade: Record<string, HubLessonItem[]> = {};
  for (const grade of gradeList) {
    if (!grade.slug) continue;
    const items: HubLessonItem[] = [];
    for (const pair of lgPairs) {
      if (pair.gradeId !== grade.id) continue;
      if (!publishedKeys.has(lessonGradeKey(pair.lessonId, pair.gradeId))) continue;
      const lesson = lessonById.get(pair.lessonId);
      if (!lesson?.slug) continue;
      const qCount = qCountByLG.get(`${pair.lessonId}:${pair.gradeId}`) ?? 0;
      if (qCount <= 0) continue;
      items.push({
        id: lesson.id,
        name: lesson.name,
        slug: lesson.slug,
        questionCount: qCount,
        href: buildSoruBankasiLessonPath(grade.slug, lesson.slug),
      });
    }
    items.sort((a, b) => {
      const oa = lessonById.get(a.id)?.order_no ?? 999;
      const ob = lessonById.get(b.id)?.order_no ?? 999;
      return oa - ob || a.name.localeCompare(b.name, 'tr');
    });
    if (items.length) lessonsByGrade[String(grade.id)] = items;
  }

  // Bu haftanın konuları + son soru eklenen konular için topic_id soru sayılarını tek sorguda çek
  type WeekRow = {
    start_week: number;
    end_week: number | null;
    outcomes: Rel<{
      topics: Rel<{
        id: number;
        title: string;
        slug: string | null;
        topic_contents: Rel<{ hero_image_url: string | null }>;
        units: Rel<{ lesson_id: number; grade_id: number; slug: string | null; grades: Rel<{ slug: string | null }>; lessons: Rel<{ name: string; slug: string | null }> }>;
      }>;
    }>;
  };

  type RecentQRow = {
    id: number;
    topic_id: number;
    topics: Rel<{
      id: number;
      title: string;
      slug: string | null;
      topic_contents: Rel<{ hero_image_url: string | null }>;
      units: Rel<{
        lesson_id: number;
        grade_id: number;
        slug: string | null;
        grades: Rel<{ slug: string | null; is_active: boolean }>;
        lessons: Rel<{ name: string; slug: string | null }>;
      }>;
    }>;
  };

  const candidateTopicIds = new Set<number>();

  const validWeekItems: Array<{ gradeId: number; id: number; title: string; lessonName: string; href: string; imageUrl: string | null }> = [];
  const seenWeekTopic = new Set<number>();
  for (const row of (weekRows as WeekRow[] | null) || []) {
    if ((row.end_week ?? row.start_week) < week) continue;
    const topic = one(one(row.outcomes)?.topics ?? null);
    const unit = one(topic?.units ?? null);
    if (!topic || !unit || seenWeekTopic.has(topic.id)) continue;
    if (!publishedKeys.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;
    const lesson = one(unit.lessons);
    const grade = one(unit.grades);
    const href = buildSoruBankasiTopicPath(grade?.slug, lesson?.slug, unit.slug, topic.slug);
    if (!href) continue;
    seenWeekTopic.add(topic.id);
    candidateTopicIds.add(topic.id);
    validWeekItems.push({
      gradeId: unit.grade_id,
      id: topic.id,
      title: topic.title,
      lessonName: lesson?.name ?? '',
      href,
      imageUrl: one(topic.topic_contents)?.hero_image_url ?? null,
    });
  }

  const validRecentItems: Array<{ gradeId: number; id: number; title: string; lessonName: string; href: string; imageUrl: string | null }> = [];
  const seenRecentTopic = new Set<number>();
  const recentCountPerGrade = new Map<number, number>();
  for (const row of (recentQuestionRows as RecentQRow[] | null) || []) {
    const topic = one(row.topics);
    const unit = one(topic?.units ?? null);
    const grade = one(unit?.grades ?? null);
    const lesson = one(unit?.lessons ?? null);
    if (!topic || !unit || !grade?.is_active || seenRecentTopic.has(topic.id)) continue;
    if (!publishedKeys.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;
    const countForGrade = recentCountPerGrade.get(unit.grade_id) ?? 0;
    if (countForGrade >= 4) continue;
    const href = buildSoruBankasiTopicPath(grade.slug, lesson?.slug, unit.slug, topic.slug);
    if (!href) continue;
    seenRecentTopic.add(topic.id);
    recentCountPerGrade.set(unit.grade_id, countForGrade + 1);
    candidateTopicIds.add(topic.id);
    validRecentItems.push({
      gradeId: unit.grade_id,
      id: topic.id,
      title: topic.title,
      lessonName: lesson?.name ?? '',
      href,
      imageUrl: one(topic.topic_contents)?.hero_image_url ?? null,
    });
  }

  const topicQuestionCounts = candidateTopicIds.size
    ? await getQuestionCountsByTopicId(supabase, [...candidateTopicIds], { activeOnly: true, excludeClassical: true })
    : new Map<number, number>();

  const thisWeekByGrade: Record<string, HubTopicTestItem[]> = {};
  for (const item of validWeekItems) {
    const qCount = topicQuestionCounts.get(item.id) ?? 0;
    if (qCount <= 0) continue;
    (thisWeekByGrade[String(item.gradeId)] ||= []).push({
      id: item.id,
      title: item.title,
      lessonName: item.lessonName,
      questionCount: qCount,
      href: item.href,
      imageUrl: item.imageUrl,
    });
  }
  for (const list of Object.values(thisWeekByGrade)) {
    list.sort((a, b) => a.lessonName.localeCompare(b.lessonName, 'tr'));
  }

  const recentByGrade: Record<string, HubTopicTestItem[]> = {};
  for (const item of validRecentItems) {
    const qCount = topicQuestionCounts.get(item.id) ?? 0;
    if (qCount <= 0) continue;
    (recentByGrade[String(item.gradeId)] ||= []).push({
      id: item.id,
      title: item.title,
      lessonName: item.lessonName,
      questionCount: qCount,
      href: item.href,
      imageUrl: item.imageUrl,
    });
  }

  const grades: HubGradeInfo[] = gradesIndex.grades
    .filter((g) => g.questionCount > 0)
    .map((g) => {
      const id = String(gradeIdBySlug.get(g.slug) ?? g.level);
      return {
        id,
        level: g.level,
        name: g.name,
        slug: g.slug,
        questionCount: g.questionCount,
        lessonCount: (lessonsByGrade[id] ?? []).length,
      };
    });

  // Unused import check prevention: buildSoruBankasiGradePath is useful for callers,
  // keep this module focused on data.
  void buildSoruBankasiGradePath;

  return {
    grades,
    lessonsByGrade,
    dailyQuestionSets,
    thisWeek: { week, byGradeId: thisWeekByGrade },
    recentByGrade,
    totalQuestions: grades.reduce((sum, g) => sum + g.questionCount, 0),
  };
    },
  );
});

export interface SoruBankasiGradeHighlights {
  dailyQuestionSet: DailyQuestionSet | null;
  week: number;
  weekTopics: HubTopicTestItem[];
  recentTopics: HubTopicTestItem[];
}

// /soru-bankasi/[sinif] sayfası için yalnız ilgili sınıfın Günün Sorusu,
// Bu Haftanın Kazanım Testleri ve Yeni Sorular Eklenen Konular verisini döner.
export const getSoruBankasiGradeHighlights = cache(async function getSoruBankasiGradeHighlights(
  gradeSlug: string,
): Promise<SoruBankasiGradeHighlights> {
  const hub = await getSoruBankasiHubData();
  const grade = hub.grades.find((g) => g.slug === gradeSlug);
  if (!grade) {
    return {
      dailyQuestionSet: null,
      week: hub.thisWeek.week,
      weekTopics: [],
      recentTopics: [],
    };
  }
  return {
    dailyQuestionSet: hub.dailyQuestionSets[grade.id] ?? null,
    week: hub.thisWeek.week,
    weekTopics: hub.thisWeek.byGradeId[grade.id] ?? [],
    recentTopics: (hub.recentByGrade[grade.id] ?? []).slice(0, 4),
  };
});
