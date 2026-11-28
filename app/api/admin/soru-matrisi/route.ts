import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { getQuestionCountsByTopicId } from '@/app/src/lib/questionCounts';

export const dynamic = 'force-dynamic';

export type QuestionMatrixTopicCell = {
  topicId: number;
  title: string;
  unitTitle: string;
  href: string | null;
  startWeek: number;
  endWeek: number;
  activeCount: number;
  draftCount: number;
  classicalCount: number;
  hasPublishedContent: boolean;
};

export type QuestionMatrixLessonCol = {
  lessonId: number;
  name: string;
  slug: string | null;
  totalTopics: number;
  zeroTopics: number;
  lowTopics: number;
  readyTopics: number;
  totalQuestions: number;
};

type UnitRow = {
  id: number;
  title: string;
  slug: string | null;
  order_no: number | null;
  lesson_id: number;
  lessons: { id: number; name: string; slug: string | null } | null;
  grades: { id: number; name: string; slug: string | null } | null;
};

type TopicRow = {
  id: number;
  title: string;
  slug: string | null;
  order_no: number | null;
  unit_id: number;
};

export async function GET(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const supabase = createServiceClient();

  const { data: gradeRows, error: gradeErr } = await supabase
    .from('grades')
    .select('id, name, slug, order_no')
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  if (gradeErr) return NextResponse.json({ error: gradeErr.message }, { status: 500 });

  const grades = (gradeRows ?? []) as { id: number; name: string; slug: string | null; order_no: number | null }[];
  if (!grades.length) {
    return NextResponse.json({
      grades: [],
      selectedGradeId: null,
      lessons: [],
      weeks: [],
      cells: {},
      summary: { totalTopics: 0, totalQuestions: 0, rich: 0, good: 0, low: 0, zero: 0, zeroWithContent: 0, draftTotal: 0 },
    });
  }

  const requestedId = Number(req.nextUrl.searchParams.get('gradeId'));
  const selectedGrade =
    grades.find((g) => g.id === requestedId) ??
    grades.find((g) => /6/.test(g.name)) ??
    grades[0];

  const { data: unitRows, error: unitErr } = await supabase
    .from('units')
    .select('id, title, slug, order_no, lesson_id, lessons(id, name, slug), grades(id, name, slug)')
    .eq('grade_id', selectedGrade.id)
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  if (unitErr) return NextResponse.json({ error: unitErr.message }, { status: 500 });

  const units = (unitRows ?? []) as unknown as UnitRow[];
  const unitMap = new Map<number, UnitRow>(units.map((u) => [u.id, u]));
  const lessonMap = new Map<number, QuestionMatrixLessonCol>();
  for (const u of units) {
    if (u.lessons && !lessonMap.has(u.lessons.id)) {
      lessonMap.set(u.lessons.id, {
        lessonId: u.lessons.id,
        name: u.lessons.name,
        slug: u.lessons.slug,
        totalTopics: 0,
        zeroTopics: 0,
        lowTopics: 0,
        readyTopics: 0,
        totalQuestions: 0,
      });
    }
  }
  const unitIds = units.map((u) => u.id);

  if (!unitIds.length) {
    return NextResponse.json({
      grades: grades.map((g) => ({ id: g.id, name: g.name })),
      selectedGradeId: selectedGrade.id,
      lessons: [...lessonMap.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
      weeks: [],
      cells: {},
      summary: { totalTopics: 0, totalQuestions: 0, rich: 0, good: 0, low: 0, zero: 0, zeroWithContent: 0, draftTotal: 0 },
    });
  }

  const { data: topicRows, error: topicErr } = await supabase
    .from('topics')
    .select('id, title, slug, order_no, unit_id')
    .in('unit_id', unitIds)
    .eq('is_active', true)
    .order('order_no', { ascending: true });
  if (topicErr) return NextResponse.json({ error: topicErr.message }, { status: 500 });

  const topics = (topicRows ?? []) as TopicRow[];
  const topicIds = topics.map((t) => t.id);
  if (!topicIds.length) {
    return NextResponse.json({
      grades: grades.map((g) => ({ id: g.id, name: g.name })),
      selectedGradeId: selectedGrade.id,
      lessons: [...lessonMap.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
      weeks: [],
      cells: {},
      summary: { totalTopics: 0, totalQuestions: 0, rich: 0, good: 0, low: 0, zero: 0, zeroWithContent: 0, draftTotal: 0 },
    });
  }

  // Paralel: kazanım haftaları, yayınlı içerik durumu ve 3 ayrı soru sayımı (DB GROUP BY RPC)
  const [outcomesRes, contentsRes, activeTestMap, totalTestMap, activeAllMap] = await Promise.all([
    supabase
      .from('outcomes')
      .select('topic_id, outcome_weeks(start_week, end_week)')
      .in('topic_id', topicIds)
      .eq('is_current', true),
    supabase
      .from('topic_contents')
      .select('topic_id')
      .in('topic_id', topicIds)
      .eq('is_published', true),
    getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: true, excludeClassical: true }),
    getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: false, excludeClassical: true }),
    getQuestionCountsByTopicId(supabase, topicIds, { activeOnly: true, excludeClassical: false }),
  ]);

  if (outcomesRes.error) return NextResponse.json({ error: outcomesRes.error.message }, { status: 500 });
  if (contentsRes.error) return NextResponse.json({ error: contentsRes.error.message }, { status: 500 });

  const weekSpanMap = new Map<number, { min: number; max: number }>();
  for (const row of (outcomesRes.data ?? []) as {
    topic_id: number;
    outcome_weeks: { start_week: number; end_week: number | null }[] | null;
  }[]) {
    for (const w of row.outcome_weeks ?? []) {
      const start = Number(w.start_week);
      const end = Number(w.end_week ?? w.start_week);
      if (!Number.isFinite(start) || start <= 0) continue;
      const cur = weekSpanMap.get(row.topic_id);
      if (!cur) weekSpanMap.set(row.topic_id, { min: start, max: Math.max(start, end) });
      else {
        cur.min = Math.min(cur.min, start);
        cur.max = Math.max(cur.max, end);
      }
    }
  }

  const publishedSet = new Set<number>(((contentsRes.data ?? []) as { topic_id: number }[]).map((c) => c.topic_id));
  const cells: Record<string, QuestionMatrixTopicCell[]> = {};
  const weekSet = new Set<number>();

  const summary = {
    totalTopics: 0,
    totalQuestions: 0,
    rich: 0, // 30+
    good: 0, // 15–29
    low: 0, // 1–14
    zero: 0, // 0
    zeroWithContent: 0, // 0 ama ders notu yayında
    draftTotal: 0,
  };

  for (const t of topics) {
    const span = weekSpanMap.get(t.id);
    if (!span) continue;
    const unit = unitMap.get(t.unit_id);
    if (!unit?.lessons) continue;

    const activeCount = activeTestMap.get(t.id) ?? 0;
    const totalTestCount = totalTestMap.get(t.id) ?? activeCount;
    const activeAllCount = activeAllMap.get(t.id) ?? activeCount;
    const draftCount = Math.max(0, totalTestCount - activeCount);
    const classicalCount = Math.max(0, activeAllCount - activeCount);
    const hasPublishedContent = publishedSet.has(t.id);

    summary.totalTopics++;
    summary.totalQuestions += activeCount;
    summary.draftTotal += draftCount;
    if (activeCount >= 30) summary.rich++;
    else if (activeCount >= 15) summary.good++;
    else if (activeCount > 0) summary.low++;
    else {
      summary.zero++;
      if (hasPublishedContent) summary.zeroWithContent++;
    }

    const lessonCol = lessonMap.get(unit.lessons.id);
    if (lessonCol) {
      lessonCol.totalTopics++;
      lessonCol.totalQuestions += activeCount;
      if (activeCount === 0) lessonCol.zeroTopics++;
      else if (activeCount < 15) lessonCol.lowTopics++;
      else lessonCol.readyTopics++;
    }

    const gSlug = unit.grades?.slug;
    const lSlug = unit.lessons.slug;
    const uSlug = unit.slug;
    const href = gSlug && lSlug && uSlug && t.slug ? `/${gSlug}/${lSlug}/${uSlug}/${t.slug}` : null;

    const cellItem: QuestionMatrixTopicCell = {
      topicId: t.id,
      title: t.title,
      unitTitle: unit.title,
      href,
      startWeek: span.min,
      endWeek: span.max,
      activeCount,
      draftCount,
      classicalCount,
      hasPublishedContent,
    };

    for (let w = span.min; w <= span.max; w++) {
      weekSet.add(w);
      const key = `${w}:${unit.lessons.id}`;
      if (!cells[key]) cells[key] = [];
      cells[key].push(cellItem);
    }
  }

  const lessons = [...lessonMap.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
  const weeks = [...weekSet].sort((a, b) => a - b);

  return NextResponse.json(
    {
      grades: grades.map((g) => ({ id: g.id, name: g.name })),
      selectedGradeId: selectedGrade.id,
      lessons,
      weeks,
      cells,
      summary,
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
