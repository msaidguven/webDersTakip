import { NextRequest, NextResponse } from 'next/server';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { getCurriculumCalendar } from '@/app/src/lib/curriculumCalendar';
import { getCurrentCurriculumWeek } from '@/app/src/lib/routeParsing';
import { getPublishedLessonGradeKeys, lessonGradeKey } from '@/app/src/lib/publicGradeLesson';
import { TYPE_ID } from '@/app/src/lib/parseMixedQuestions';
import { examLabel, type ExamNo, type ExamTerm } from '@/app/src/lib/yazili/common';
import { yaziliExamPath } from '@/app/src/lib/yazili/publicData';

type Rel<T> = T | T[] | null;
const one = <T,>(r: Rel<T>): T | null => (Array.isArray(r) ? r[0] ?? null : r);

export interface WeeklyPlanExam {
  id: number;
  lessonId: number;
  lessonName: string;
  lessonSlug: string;
  term: ExamTerm;
  examNo: ExamNo;
  label: string;
  path: string;
  weekFrom: number;
  weekTo: number;
  topicIds: number[];
}

export interface WeeklyPlanResponse {
  week: number;
  thisWeekTopicIds: number[];
  activeTerm: ExamTerm;
  activeExamNo: ExamNo;
  activeExamLabel: string;
  exams: WeeklyPlanExam[];
}

// Sınıf bazlı haftalık müfredat + güncel yazılı kapsamı (kişisel veri içermez — CDN'de önbelleklenir).
// Öğrencinin kişisel konu ustalığı ve okuma ilerlemesi tarayıcıda SWR önbelleğinden birleştirilir.
export async function GET(request: NextRequest) {
  const gradeId = Number(request.nextUrl.searchParams.get('gradeId'));
  if (!Number.isInteger(gradeId) || gradeId <= 0) {
    return NextResponse.json({ error: 'gradeId zorunlu' }, { status: 400 });
  }

  const supabase = createAnonClient();
  const calendar = await getCurriculumCalendar(supabase);
  const week = getCurrentCurriculumWeek(38, calendar.termStartDate, calendar.breaks);

  const [published, weekRes, examsRes] = await Promise.all([
    getPublishedLessonGradeKeys(supabase),
    supabase
      .from('outcome_weeks')
      .select(
        'start_week, end_week, outcomes!inner(is_current, topics!inner(id, is_active, is_archived, units!inner(lesson_id, grade_id, is_active, lessons!inner(is_active))))'
      )
      .lte('start_week', week)
      .eq('outcomes.is_current', true)
      .eq('outcomes.topics.is_active', true)
      .eq('outcomes.topics.is_archived', false)
      .eq('outcomes.topics.units.is_active', true)
      .eq('outcomes.topics.units.grade_id', gradeId)
      .eq('outcomes.topics.units.lessons.is_active', true),
    supabase
      .from('exams')
      .select(
        'id, lesson_id, term, exam_no, week_from, week_to, grades!inner(slug), lessons!inner(name, slug, order_no, is_active), exam_topics(topic_id, order_no)'
      )
      .eq('grade_id', gradeId)
      .eq('status', 'published')
      .eq('lessons.is_active', true),
  ]);

  type WeekRow = {
    start_week: number;
    end_week: number | null;
    outcomes: Rel<{
      topics: Rel<{
        id: number;
        units: Rel<{ lesson_id: number; grade_id: number }>;
      }>;
    }>;
  };

  const thisWeekSet = new Set<number>();
  for (const row of (weekRes.data as WeekRow[] | null) ?? []) {
    const end = row.end_week ?? row.start_week;
    if (end < week) continue;
    const topic = one(one(row.outcomes)?.topics ?? null);
    const unit = one(topic?.units ?? null);
    if (!topic || !unit) continue;
    if (!published.has(lessonGradeKey(unit.lesson_id, unit.grade_id))) continue;
    thisWeekSet.add(topic.id);
  }

  type ExamRow = {
    id: number;
    lesson_id: number;
    term: number;
    exam_no: number;
    week_from: number;
    week_to: number;
    grades: Rel<{ slug: string }>;
    lessons: Rel<{ name: string; slug: string; order_no: number }>;
    exam_topics: { topic_id: number; order_no: number }[] | null;
  };

  const rawExams = ((examsRes.data as ExamRow[] | null) ?? []).filter((e) =>
    published.has(lessonGradeKey(e.lesson_id, gradeId))
  );

  // Mevcut öğretim haftasına göre odaklanılacak yazılıyı seç:
  // Hafta 1–8 → 1-1, 9–18 → 1-2, 19–27 → 2-1, 28+ → 2-2; o dönemde yayında yazılı yoksa en yakın mevcut döneme düş.
  const targetTerm: ExamTerm = week <= 18 ? 1 : 2;
  const targetExamNo: ExamNo = week <= 8 ? 1 : week <= 18 ? 2 : week <= 27 ? 1 : 2;

  const allTopicIds = [...new Set(rawExams.flatMap((e) => (e.exam_topics ?? []).map((t) => t.topic_id)))];
  const classicalTopicSet = new Set<number>();
  if (allTopicIds.length > 0) {
    const { data: qRows } = await supabase
      .from('questions')
      .select('topic_id')
      .in('topic_id', allTopicIds)
      .eq('question_type_id', TYPE_ID.classical)
      .eq('is_active', true);
    for (const r of (qRows as { topic_id: number }[] | null) ?? []) {
      classicalTopicSet.add(r.topic_id);
    }
  }

  // Sınavları oluştur (en az 1 konusu olanlar)
  const mappedExams: (WeeklyPlanExam & { orderNo: number; hasClassical: boolean })[] = [];
  for (const e of rawExams) {
    const grade = one(e.grades);
    const lesson = one(e.lessons);
    if (!grade || !lesson) continue;
    const topics = [...(e.exam_topics ?? [])]
      .sort((a, b) => a.order_no - b.order_no)
      .map((t) => t.topic_id);
    if (topics.length === 0) continue;
    const term = e.term as ExamTerm;
    const examNo = e.exam_no as ExamNo;
    mappedExams.push({
      id: e.id,
      lessonId: e.lesson_id,
      lessonName: lesson.name,
      lessonSlug: lesson.slug,
      term,
      examNo,
      label: examLabel(term, examNo),
      path: yaziliExamPath(grade.slug, lesson.slug, term, examNo),
      weekFrom: e.week_from,
      weekTo: e.week_to,
      topicIds: topics,
      orderNo: lesson.order_no,
      hasClassical: topics.some((id) => classicalTopicSet.has(id)),
    });
  }

  // Önce hedef dönem-yazılı; yoksa aynı dönemdeki diğer yazılı; o da yoksa mevcut en güncel yazılı
  let chosen = mappedExams.filter((e) => e.term === targetTerm && e.examNo === targetExamNo);
  let activeTerm = targetTerm;
  let activeExamNo = targetExamNo;

  if (chosen.length === 0) {
    const sameTerm = mappedExams.filter((e) => e.term === targetTerm);
    if (sameTerm.length > 0) {
      activeExamNo = Math.max(...sameTerm.map((e) => e.examNo)) as ExamNo;
      chosen = sameTerm.filter((e) => e.examNo === activeExamNo);
    } else if (mappedExams.length > 0) {
      const latest = mappedExams.reduce((acc, cur) =>
        cur.term * 10 + cur.examNo > acc.term * 10 + acc.examNo ? cur : acc
      );
      activeTerm = latest.term;
      activeExamNo = latest.examNo;
      chosen = mappedExams.filter((e) => e.term === activeTerm && e.examNo === activeExamNo);
    }
  }

  chosen.sort((a, b) => a.orderNo - b.orderNo);

  const payload: WeeklyPlanResponse = {
    week,
    thisWeekTopicIds: [...thisWeekSet],
    activeTerm,
    activeExamNo,
    activeExamLabel: examLabel(activeTerm, activeExamNo),
    exams: chosen.map((e) => ({
      id: e.id,
      lessonId: e.lessonId,
      lessonName: e.lessonName,
      lessonSlug: e.lessonSlug,
      term: e.term,
      examNo: e.examNo,
      label: e.label,
      path: e.hasClassical ? e.path : '/yazili-sorulari',
      weekFrom: e.weekFrom,
      weekTo: e.weekTo,
      topicIds: e.topicIds,
    })),
  };

  return NextResponse.json(payload, {
    headers: { 'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=604800' },
  });
}
