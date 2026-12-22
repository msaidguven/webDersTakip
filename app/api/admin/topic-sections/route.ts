import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { withPreviewCodes } from '@/app/src/lib/outcomeCodes';
import { computeUnitTopicPacing } from '@/app/src/lib/topicPacing';

type TopicRow = { id: number; title: string; unit_id: number };
type UnitRow = { id: number; title: string; lesson_id: number; grade_id: number };
type LessonRow = { id: number; name: string };
type GradeRow = { id: number; name: string };
type OutcomeRow = { id: number; description: string; order_index: number | null; code: string | null };
type OutcomeWeekRow = { outcome_id: number; start_week: number; end_week: number };
type TopicContentRow = {
  id: number;
  title: string;
  body_markdown: string | null;
  is_published: boolean;
  hero_image_url: string | null;
  subtitle: string | null;
  generation_meta: unknown;
  summary_markdown: string | null;
};
type HighlightRow = {
  id: number;
  icon: string | null;
  title: string;
  description: string;
  order_no: number;
};
type SectionRow = {
  id: number;
  topic_content_id: number;
  order_no: number;
  heading: string;
  body_markdown: string | null;
  notebook_markdown: string | null;
  activity_prompt_markdown: string | null;
  activity_example_markdown: string | null;
  image_url: string | null;
  image_prompt: string | null;
  image_alt: string | null;
  diagram_svg: string | null;
  video_url: string | null;
  video_prompt: string | null;
  video_type: string | null;
  status: string;
};
type SectionOutcomeLinkRow = { section_id: number; outcome_id: number };

export async function GET(request: NextRequest) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const topicId = request.nextUrl.searchParams.get('topicId');
  if (!topicId) {
    return NextResponse.json({ error: 'topicId gerekli' }, { status: 400 });
  }
  const isLite = request.nextUrl.searchParams.get('lite') === '1';
  const includeHighlights = request.nextUrl.searchParams.get('includeHighlights') === '1';

  const supabase = createServiceClient();

  if (isLite) {
    const [{ data: topic }, { data: topicContent }] = await Promise.all([
      supabase.from('topics').select('id, title, unit_id').eq('id', topicId).maybeSingle(),
      supabase
        .from('topic_contents')
        .select('id, title, is_published, hero_image_url, subtitle, generation_meta, summary_markdown')
        .eq('topic_id', topicId)
        .maybeSingle(),
    ]);

    if (!topic) {
      return NextResponse.json({ error: 'Konu bulunamadı' }, { status: 404 });
    }

    const topicRow = topic as TopicRow;
    const topicContentRow = topicContent as Omit<TopicContentRow, 'body_markdown'> | null;
    const heroImagePrompt = (() => {
      const meta = topicContentRow?.generation_meta;
      if (!meta || typeof meta !== 'object') return null;
      const val = (meta as Record<string, unknown>).heroImagePrompt;
      return typeof val === 'string' && val.trim() ? val : null;
    })();
    const heroImageAlt = (() => {
      const meta = topicContentRow?.generation_meta;
      if (!meta || typeof meta !== 'object') return null;
      const val = (meta as Record<string, unknown>).heroImageAlt;
      return typeof val === 'string' && val.trim() ? val : null;
    })();

    let highlights: HighlightRow[] = [];
    if (includeHighlights && topicContentRow) {
      const { data: highlightsData } = await supabase
        .from('topic_content_highlights')
        .select('id, icon, title, description, order_no')
        .eq('topic_content_id', topicContentRow.id)
        .order('order_no', { ascending: true });
      highlights = (highlightsData as HighlightRow[] | null) || [];
    }

    return NextResponse.json({
      topic: { id: topicRow.id, title: topicRow.title },
      unit: { id: topicRow.unit_id, title: '' },
      lesson: null,
      grade: null,
      outcomes: [],
      missingCodeCount: 0,
      pacing: null,
      topicContent: topicContentRow ? { ...topicContentRow, body_markdown: null } : null,
      heroImagePrompt,
      heroImageAlt,
      highlights,
      sections: [],
    });
  }

  const { data: topic } = await supabase
    .from('topics')
    .select('id, title, unit_id')
    .eq('id', topicId)
    .maybeSingle();

  if (!topic) {
    return NextResponse.json({ error: 'Konu bulunamadı' }, { status: 404 });
  }

  const topicRow = topic as TopicRow;

  const [{ data: unit }, { data: outcomesData }, { data: topicContent }] = await Promise.all([
    supabase
      .from('units')
      .select('id, title, lesson_id, grade_id')
      .eq('id', topicRow.unit_id)
      .maybeSingle(),
    supabase
      .from('outcomes')
      .select('id, description, order_index, code')
      .eq('topic_id', topicRow.id)
      .eq('is_current', true)
      .order('order_index', { ascending: true }),
    supabase
      .from('topic_contents')
      .select('id, title, body_markdown, is_published, hero_image_url, subtitle, generation_meta, summary_markdown')
      .eq('topic_id', topicRow.id)
      .maybeSingle(),
  ]);

  const unitRow = unit as UnitRow | null;
  const outcomeRows = (outcomesData as OutcomeRow[] | null) || [];
  const outcomeIds = outcomeRows.map((o) => o.id);
  const topicContentRow = topicContent as TopicContentRow | null;

  const [lessonRes, gradeRes, weeksRes, highlightsRes, sectionsRes, pacingMap] = await Promise.all([
    unitRow ? supabase.from('lessons').select('id, name').eq('id', unitRow.lesson_id).maybeSingle() : Promise.resolve({ data: null }),
    unitRow ? supabase.from('grades').select('id, name').eq('id', unitRow.grade_id).maybeSingle() : Promise.resolve({ data: null }),
    outcomeIds.length
      ? supabase.from('outcome_weeks').select('outcome_id, start_week, end_week').in('outcome_id', outcomeIds)
      : Promise.resolve({ data: null }),
    topicContentRow
      ? supabase
          .from('topic_content_highlights')
          .select('id, icon, title, description, order_no')
          .eq('topic_content_id', topicContentRow.id)
          .order('order_no', { ascending: true })
      : Promise.resolve({ data: null }),
    topicContentRow
      ? supabase
          .from('topic_content_sections')
          .select('id, topic_content_id, order_no, heading, body_markdown, notebook_markdown, activity_prompt_markdown, activity_example_markdown, image_url, image_prompt, image_alt, diagram_svg, video_url, video_prompt, video_type, status')
          .eq('topic_content_id', topicContentRow.id)
          .order('order_no', { ascending: true })
      : Promise.resolve({ data: null }),
    unitRow ? computeUnitTopicPacing(supabase, unitRow.id, unitRow.lesson_id, unitRow.grade_id) : Promise.resolve(new Map()),
  ]);

  const lessonRow = (lessonRes.data as LessonRow | null) || null;
  const gradeRow = (gradeRes.data as GradeRow | null) || null;

  // Kazanımın hangi hafta(lar)da işlendiğini de gösterebilmek için outcome_weeks'i eşleştiriyoruz;
  // bir konunun kazanımları farklı haftalara dağılmış olabilir (müfredat böyle planlanmış olabilir).
  const weekByOutcomeId = new Map<number, { startWeek: number; endWeek: number }>();
  ((weeksRes.data as OutcomeWeekRow[] | null) || []).forEach((w) => {
    weekByOutcomeId.set(w.outcome_id, { startWeek: w.start_week, endWeek: w.end_week });
  });

  const outcomesWithWeeks = outcomeRows.map((o) => ({
    ...o,
    startWeek: weekByOutcomeId.get(o.id)?.startWeek ?? null,
    endWeek: weekByOutcomeId.get(o.id)?.endWeek ?? null,
  }));

  const outcomes = withPreviewCodes(outcomesWithWeeks);
  const missingCodeCount = outcomes.filter((o) => !o.code).length;

  const heroImagePrompt = (() => {
    const meta = topicContentRow?.generation_meta;
    if (!meta || typeof meta !== 'object') return null;
    const val = (meta as Record<string, unknown>).heroImagePrompt;
    return typeof val === 'string' && val.trim() ? val : null;
  })();
  const heroImageAlt = (() => {
    const meta = topicContentRow?.generation_meta;
    if (!meta || typeof meta !== 'object') return null;
    const val = (meta as Record<string, unknown>).heroImageAlt;
    return typeof val === 'string' && val.trim() ? val : null;
  })();

  const highlights: HighlightRow[] = (highlightsRes.data as HighlightRow[] | null) || [];
  const sections: SectionRow[] = (sectionsRes.data as SectionRow[] | null) || [];
  let sectionOutcomeMap: Record<number, number[]> = {};

  if (sections.length) {
    const { data: linksData } = await supabase
      .from('topic_content_section_outcomes')
      .select('section_id, outcome_id')
      .in('section_id', sections.map((s) => s.id));

    const links = (linksData as SectionOutcomeLinkRow[] | null) || [];
    sectionOutcomeMap = links.reduce<Record<number, number[]>>((acc, link) => {
      (acc[link.section_id] ||= []).push(link.outcome_id);
      return acc;
    }, {});
  }

  // Admin panelde "bu konuya ne kadar süre ayrılmış" rozeti için (kullanıcının 2026-09-18
  // isteği) — bkz. topicPacing.ts.
  const pacing = pacingMap.get(topicRow.id) || null;

  const outcomeById = new Map(outcomes.map((o) => [o.id, o]));

  const sectionsWithOutcomes = sections.map((s) => ({
    ...s,
    outcomes: (sectionOutcomeMap[s.id] || [])
      .map((id) => outcomeById.get(id))
      .filter((o): o is (typeof outcomes)[number] => Boolean(o))
      .map((o) => ({ id: o.id, code: o.code, description: o.description })),
  }));

  return NextResponse.json({
    topic: { id: topicRow.id, title: topicRow.title },
    unit: unitRow ? { id: unitRow.id, title: unitRow.title } : null,
    lesson: lessonRow,
    grade: gradeRow,
    outcomes,
    missingCodeCount,
    pacing,
    topicContent: topicContentRow,
    heroImagePrompt,
    heroImageAlt,
    highlights,
    sections: sectionsWithOutcomes,
  });
}
