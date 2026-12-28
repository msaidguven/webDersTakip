// Yazılı soruları — herkese açık sayfaların verisi (anon client, ISR). Yalnız yayındaki yazılılar
// (exams.status='published', RLS de bunu zorunlu kılar) ve aktif klasik sorular döner.
import 'server-only';
import { cache } from 'react';
import { createAnonClient } from '@/utils/supabase/server-anon';
import { fetchAllRows } from '@/app/src/lib/fetchAllRows';
import { TYPE_ID } from '@/app/src/lib/parseMixedQuestions';
import { examLabel, examSlug, normalizeLoCode, type ExamNo, type ExamTerm } from '@/app/src/lib/yazili/common';
import { buildPapers, type LoOption, type Paper } from '@/app/src/lib/yazili/papers';

export const YAZILI_INDEX_PATH = '/yazili-sorulari';
// Adres sırası: sınıf → ders → yazılı (ör. /yazili-sorulari/5-sinif/din-kulturu-ve-ahlak-bilgisi/1-donem-1-yazili).
export const yaziliLessonPath = (gradeSlug: string, lessonSlug: string) => `${YAZILI_INDEX_PATH}/${gradeSlug}/${lessonSlug}`;
export const yaziliExamPath = (gradeSlug: string, lessonSlug: string, term: ExamTerm, examNo: ExamNo) =>
  `${yaziliLessonPath(gradeSlug, lessonSlug)}/${examSlug(term, examNo)}`;

export function parseExamSlug(slug: string): { term: ExamTerm; examNo: ExamNo } | null {
  const m = slug.match(/^([12])-donem-([12])-yazili$/);
  return m ? { term: Number(m[1]) as ExamTerm, examNo: Number(m[2]) as ExamNo } : null;
}

export type ExamListItem = {
  id: number; term: ExamTerm; examNo: ExamNo; label: string; path: string;
  national: boolean; examDate: string | null; questionCount: number;
};

type ExamRow = {
  id: number; grade_id: number; lesson_id: number; term: number; exam_no: number;
  week_from: number; week_to: number; national: boolean; exam_date: string | null;
  grades: { name: string; slug: string; order_no: number }; lessons: { name: string; slug: string; order_no: number };
  exam_topics: { topic_id: number; order_no: number }[];
};

// Yazılı tarihleri ŞİMDİLİK sitede gösterilmiyor (2026-10-26, kullanıcı kararı: tarihler düzenlenip sonra eklenecek).
// Tarih tek bu noktadan çıkıyor; null olunca "Yaklaşan yazılılar" kartı, geri sayımlar ve öğretmen panelindeki tarih
// kendiliğinden gizlenir. Admin tarih girmeye devam edebilir (admin API'si bu dosyayı kullanmaz). Açmak için true yap.
const SHOW_EXAM_DATES = false;

async function classicalCounts(topicIds: number[]): Promise<Map<number, number>> {
  const counts = new Map<number, number>();
  if (!topicIds.length) return counts;
  const supabase = createAnonClient();
  const rows = await fetchAllRows<{ topic_id: number }>((from, to) =>
    supabase
      .from('questions')
      .select('topic_id')
      .in('topic_id', topicIds)
      .eq('question_type_id', TYPE_ID.classical)
      .eq('is_active', true)
      .order('id', { ascending: true })
      .range(from, to)
  );
  for (const r of rows) counts.set(r.topic_id, (counts.get(r.topic_id) ?? 0) + 1);
  return counts;
}

const toListItem = (e: ExamRow, counts: Map<number, number>, topicIdsOverride?: number[]): ExamListItem => ({
  id: e.id,
  term: e.term as ExamTerm,
  examNo: e.exam_no as ExamNo,
  label: examLabel(e.term as ExamTerm, e.exam_no as ExamNo),
  path: yaziliExamPath(e.grades.slug, e.lessons.slug, e.term as ExamTerm, e.exam_no as ExamNo),
  national: e.national,
  examDate: SHOW_EXAM_DATES ? e.exam_date : null,
  questionCount: (topicIdsOverride ?? e.exam_topics.map((t) => t.topic_id)).reduce((n, id) => n + (counts.get(id) ?? 0), 0),
});

const EXAM_SELECT = 'id, grade_id, lesson_id, term, exam_no, week_from, week_to, national, exam_date, grades!inner(name, slug, order_no), lessons!inner(name, slug, order_no), exam_topics(topic_id, order_no)';

type LessonClassicalTopic = {
  topicId: number;
  gradeId: number;
  lessonId: number;
  firstWeek: number;
  lastWeek: number;
  unitOrder: number;
  topicOrder: number;
};

// Dersin tüm aktif (arşivlenmemiş) konularını ve hafta aralıklarını döndürür;
// hasClassical alanı klasik sorusu olup olmadığını belirtir.
async function fetchLessonAllTopics(
  pairs: { gradeId: number; lessonId: number }[],
): Promise<(LessonClassicalTopic & { hasClassical: boolean })[]> {
  if (!pairs.length) return [];
  const supabase = createAnonClient();
  const gradeIds = [...new Set(pairs.map((p) => p.gradeId))];
  const lessonIds = [...new Set(pairs.map((p) => p.lessonId))];
  const pairSet = new Set(pairs.map((p) => `${p.gradeId}:${p.lessonId}`));

  type RawTopic = { id: number; order_no: number; units: { grade_id: number; lesson_id: number; order_no: number; is_active: boolean } };
  const topicRows = await fetchAllRows<RawTopic>((from, to) =>
    supabase
      .from('topics')
      .select('id, order_no, units!inner(grade_id, lesson_id, order_no, is_active)')
      .eq('is_active', true)
      .eq('is_archived', false)
      .eq('units.is_active', true)
      .in('units.grade_id', gradeIds)
      .in('units.lesson_id', lessonIds)
      .order('id', { ascending: true })
      .range(from, to)
  );

  const candidates = topicRows.filter((t) =>
    pairSet.has(`${t.units.grade_id}:${t.units.lesson_id}`),
  );
  if (!candidates.length) return [];

  const candidateIds = candidates.map((c) => c.id);
  type RawOw = { topic_id: number; outcome_weeks: { start_week: number; end_week: number | null }[] };
  const [qRows, owRows] = await Promise.all([
    fetchAllRows<{ topic_id: number }>((from, to) =>
      supabase
        .from('questions')
        .select('topic_id')
        .in('topic_id', candidateIds)
        .eq('question_type_id', TYPE_ID.classical)
        .eq('is_active', true)
        .order('id', { ascending: true })
        .range(from, to)
    ),
    fetchAllRows<RawOw>((from, to) =>
      supabase
        .from('outcomes')
        .select('topic_id, outcome_weeks(start_week, end_week)')
        .in('topic_id', candidateIds)
        .eq('is_current', true)
        .order('id', { ascending: true })
        .range(from, to)
    ),
  ]);

  const hasClassical = new Set(qRows.map((q) => q.topic_id));
  const weeksByTopic = new Map<number, { first: number; last: number }>();
  for (const r of owRows) {
    for (const w of r.outcome_weeks ?? []) {
      const prev = weeksByTopic.get(r.topic_id);
      const end = w.end_week ?? w.start_week;
      weeksByTopic.set(r.topic_id, {
        first: prev ? Math.min(prev.first, w.start_week) : w.start_week,
        last: prev ? Math.max(prev.last, end) : end,
      });
    }
  }

  return candidates
    .map((c) => {
      const w = weeksByTopic.get(c.id);
      return {
        topicId: c.id,
        gradeId: c.units.grade_id,
        lessonId: c.units.lesson_id,
        firstWeek: w?.first ?? 1,
        lastWeek: w?.last ?? 36,
        unitOrder: c.units.order_no,
        topicOrder: c.order_no,
        hasClassical: hasClassical.has(c.id),
      };
    })
    .sort((a, b) => a.unitOrder - b.unitOrder || a.topicOrder - b.topicOrder || a.topicId - b.topicId);
}

// exam_topics tanımlı olmayan yazılılar için dersin aktif klasik sorulu konularını ve hafta
// aralıklarını döndürür (hibrit yapı: 1-9, 1-18, 19-27, 19-36 hafta kapsamları).
async function fetchLessonClassicalTopics(pairs: { gradeId: number; lessonId: number }[]): Promise<LessonClassicalTopic[]> {
  const all = await fetchLessonAllTopics(pairs);
  return all.filter((t) => t.hasClassical);
}

function isTopicInExamWeekScope(t: LessonClassicalTopic, exam: Pick<ExamRow, 'term' | 'week_from' | 'week_to'>): boolean {
  return t.lastWeek >= exam.week_from && t.firstWeek <= exam.week_to;
}

// Tüm yayındaki yazılılar, sınıf → ders gruplu. Sorusu olmayan yazılı listelenmez (ince sayfa).
export const getYaziliIndex = cache(async function getYaziliIndex() {
  const { data } = await createAnonClient().from('exams').select(EXAM_SELECT).eq('status', 'published');
  const rows = (data as unknown as ExamRow[] | null) ?? [];
  const autoPairs = rows.filter((e) => !e.exam_topics.length).map((e) => ({ gradeId: e.grade_id, lessonId: e.lesson_id }));
  const lessonTopics = await fetchLessonClassicalTopics(autoPairs);

  const topicIdsByExam = new Map<number, number[]>();
  const allTopicIds = new Set<number>();
  for (const e of rows) {
    const ids = e.exam_topics.length
      ? e.exam_topics.map((t) => t.topic_id)
      : lessonTopics
          .filter((t) => t.gradeId === e.grade_id && t.lessonId === e.lesson_id && isTopicInExamWeekScope(t, e))
          .map((t) => t.topicId);
    topicIdsByExam.set(e.id, ids);
    for (const id of ids) allTopicIds.add(id);
  }
  const counts = await classicalCounts([...allTopicIds]);

  type Lesson = { name: string; slug: string; order: number; exams: ExamListItem[] };
  const grades = new Map<string, { id: number; name: string; slug: string; order: number; lessons: Map<string, Lesson> }>();
  for (const e of rows) {
    const item = toListItem(e, counts, topicIdsByExam.get(e.id));
    if (!item.questionCount) continue;
    const g = grades.get(e.grades.slug) ?? { id: e.grade_id, name: e.grades.name, slug: e.grades.slug, order: e.grades.order_no, lessons: new Map() };
    const l = g.lessons.get(e.lessons.slug) ?? { name: e.lessons.name, slug: e.lessons.slug, order: e.lessons.order_no, exams: [] };
    l.exams.push(item);
    g.lessons.set(e.lessons.slug, l);
    grades.set(e.grades.slug, g);
  }
  const byExam = (a: ExamListItem, b: ExamListItem) => a.term - b.term || a.examNo - b.examNo;
  return [...grades.values()]
    .sort((a, b) => a.order - b.order)
    .map((g) => ({
      ...g,
      lessons: [...g.lessons.values()]
        .sort((a, b) => a.order - b.order)
        .map((l) => ({ ...l, path: yaziliLessonPath(g.slug, l.slug), exams: l.exams.sort(byExam) })),
    }));
});

export type YaziliIndexGrade = Awaited<ReturnType<typeof getYaziliIndex>>[number];

// /yazili-sorulari/5-sinif/matematik: sınıf + ders + o dersin yazılıları + sınıfın diğer dersleri.
export const getYaziliLesson = cache(async function getYaziliLesson(gradeSlug: string, lessonSlug: string) {
  const gSlug = decodeURIComponent(gradeSlug);
  const lSlug = decodeURIComponent(lessonSlug);
  const grade = (await getYaziliIndex()).find((g) => g.slug === gSlug);
  if (!grade) return null;
  const lesson = grade.lessons.find((l) => l.slug === lSlug);
  if (!lesson) return null;
  return {
    gradeName: grade.name,
    gradeSlug: grade.slug,
    lessonName: lesson.name,
    lessonSlug: lesson.slug,
    lessonPath: lesson.path,
    exams: lesson.exams,
    otherLessons: grade.lessons
      .filter((l) => l.slug !== lesson.slug)
      .map((l) => ({
        name: l.name,
        slug: l.slug,
        path: l.path,
        examCount: l.exams.length,
        questionCount: l.exams.reduce((n, e) => n + e.questionCount, 0),
      })),
  };
});

export type YaziliQuestion = {
  id: number; text: string; svgContent: string | null; svgPosition: 'above' | 'below';
  modelAnswer: string; keyTerms: string[]; rubric: string | null; difficulty: number | null; loCode: string | null;
  schoolTypes?: string[] | null;
  /** Cevap anahtarındaki doğru çizim (çizim isteyen sorular); yoksa null. */
  answerSvgContent: string | null;
  /** Yazılı prompt sürümü (0 eski, 1 güncel); havuzda güncel sürüm önce gelir. */
  version: number;
};
export type YaziliTopic = { id: number; title: string; unitTitle: string; unitOrder?: number; loCodes: string[]; questions: YaziliQuestion[]; inScope?: boolean };
export type ScenarioRow = { loCode: string; topicTitles: string[]; counts: Record<number, number> };

export const getYaziliExam = cache(async function getYaziliExam(gradeSlug: string, lessonSlug: string, slug: string) {
  const parsed = parseExamSlug(slug);
  if (!parsed) return null;
  const supabase = createAnonClient();
  const { data } = await supabase
    .from('exams')
    .select(EXAM_SELECT)
    .eq('status', 'published')
    .eq('grades.slug', decodeURIComponent(gradeSlug))
    .eq('lessons.slug', decodeURIComponent(lessonSlug))
    .eq('term', parsed.term)
    .eq('exam_no', parsed.examNo)
    .maybeSingle();
  const exam = data as unknown as ExamRow | null;
  if (!exam) return null;

  const allLessonTopics = await fetchLessonAllTopics([{ gradeId: exam.grade_id, lessonId: exam.lesson_id }]);
  const inScopeTopicIds = exam.exam_topics.length
    ? [...exam.exam_topics].sort((a, b) => a.order_no - b.order_no).map((t) => t.topic_id)
    : allLessonTopics.filter((t) => isTopicInExamWeekScope(t, exam)).map((t) => t.topicId);
  const inScopeSet = new Set(inScopeTopicIds);
  // Gerçek müfredat sırasını koru (kapsamdaki konular öne alınmasın, tüm üniteler görünsün).
  const orderedIds = allLessonTopics.map((t) => t.topicId);
  const orderedSet = new Set(orderedIds);
  const topicIds = [...orderedIds, ...inScopeTopicIds.filter((id) => !orderedSet.has(id))];

  if (!topicIds.length) {
    return {
      exam: toListItem(exam, new Map(), []),
      gradeName: exam.grades.name,
      gradeSlug: exam.grades.slug,
      lessonName: exam.lessons.name,
      lessonSlug: exam.lessons.slug,
      topics: [],
      scenarios: [],
      scenarioCount: 0,
      papers: [],
      loOptions: [],
    };
  }

  const [{ data: topicsData }, { data: qData }, { data: loData }, { data: targetData }] = await Promise.all([
    supabase.from('topics').select('id, title, units(title, order_no)').in('id', topicIds),
    supabase
      .from('questions')
      .select('id, topic_id, question_text, svg_content, svg_position, difficulty, question_classical(model_answer, key_terms, rubric, answer_svg_content, prompt_version), question_outcomes(outcome_id)')
      .in('topic_id', topicIds)
      .eq('question_type_id', TYPE_ID.classical)
      .eq('is_active', true)
      .order('difficulty', { ascending: true, nullsFirst: false })
      .order('id'),
    supabase.from('topic_learning_outcomes').select('topic_id, code, title').in('topic_id', topicIds),
    supabase.from('exam_lo_targets').select('scenario_no, lo_code, question_count').eq('exam_id', exam.id),
  ]);

  type Q = {
    id: number; topic_id: number; question_text: string; svg_content: string | null; svg_position: string; difficulty: number | null;
    question_classical: { model_answer: string; key_terms: string[] | null; rubric: string | null; answer_svg_content: string | null; prompt_version: number } | null;
    question_outcomes: { outcome_id: number }[];
  };
  // Sorgu kolaydan zora sıralı; güncel prompt sürümü (v1) öne alınır (sort kararlı, sürüm içinde zorluk sırası kalır).
  const questions = ((qData as unknown as Q[] | null) ?? []).sort((a, b) => (b.question_classical?.prompt_version ?? 0) - (a.question_classical?.prompt_version ?? 0));

  // Sorunun öğrenme çıktısı: bağlı kazanımın learning_outcome_id'si → kod (kağıtlar bu düzeyde kurulur).
  const outcomeIds = [...new Set(questions.flatMap((q) => q.question_outcomes.map((o) => o.outcome_id)))];
  const { data: outcomeData } = outcomeIds.length
    ? await supabase.from('outcomes').select('id, learning_outcome_id, school_types').in('id', outcomeIds)
    : { data: [] };
  const typedOutcomeData = (outcomeData as { id: number; learning_outcome_id: number | null; school_types: string[] | null }[] | null) ?? [];
  const loIds = [...new Set(typedOutcomeData.map((o) => o.learning_outcome_id).filter((x): x is number => x != null))];
  const { data: loRows } = loIds.length ? await supabase.from('topic_learning_outcomes').select('id, code').in('id', loIds) : { data: [] };
  const loCodeById = new Map(((loRows as { id: number; code: string | null }[] | null) ?? []).map((l) => [l.id, l.code ? normalizeLoCode(l.code) : null]));
  const loCodeByOutcome = new Map(typedOutcomeData.map((o) => [o.id, o.learning_outcome_id != null ? loCodeById.get(o.learning_outcome_id) ?? null : null]));
  const schoolTypesByOutcome = new Map(typedOutcomeData.map((o) => [o.id, o.school_types ?? null]));
  const loByTopic = new Map<number, string[]>();
  const loTitle = new Map<string, string>();
  for (const r of (loData as { topic_id: number; code: string | null; title: string | null }[] | null) ?? []) {
    const code = r.code ? normalizeLoCode(r.code) : null;
    if (code && r.title && !loTitle.has(code)) loTitle.set(code, r.title);
    if (code) loByTopic.set(r.topic_id, [...new Set([...(loByTopic.get(r.topic_id) ?? []), code])]);
  }
  const topicById = new Map(((topicsData as unknown as { id: number; title: string; units: { title: string; order_no: number } | null }[] | null) ?? []).map((t) => [t.id, t]));

  const topics: YaziliTopic[] = topicIds
    .filter((id) => topicById.has(id))
    .map((id) => ({
      id,
      title: topicById.get(id)!.title,
      unitTitle: topicById.get(id)!.units?.title ?? '',
      unitOrder: topicById.get(id)!.units?.order_no ?? 0,
      loCodes: loByTopic.get(id) ?? [],
      inScope: inScopeSet.has(id),
      questions: questions
        .filter((q) => q.topic_id === id && q.question_classical)
        .map((q) => ({
          id: q.id,
          text: q.question_text,
          svgContent: q.svg_content,
          svgPosition: q.svg_position === 'below' ? 'below' : 'above',
          modelAnswer: q.question_classical!.model_answer,
          keyTerms: q.question_classical!.key_terms ?? [],
          rubric: q.question_classical!.rubric,
          answerSvgContent: q.question_classical!.answer_svg_content,
          version: q.question_classical!.prompt_version,
          difficulty: q.difficulty,
          // Kazanım kodu yoksa konunun tek öğrenme çıktısı.
          loCode:
            q.question_outcomes.map((o) => loCodeByOutcome.get(o.outcome_id)).find((c): c is string => !!c) ??
            ((loByTopic.get(id) ?? []).length === 1 ? loByTopic.get(id)![0] : null),
          schoolTypes: (() => {
            if (!q.question_outcomes.length) return null;
            const lists = q.question_outcomes.map((o) => schoolTypesByOutcome.get(o.outcome_id) ?? null);
            if (lists.some((st) => !st || st.length === 0)) return null;
            return [...new Set(lists.flatMap((st) => st!))];
          })(),
        })),
    }));

  const scenarioMap = new Map<string, Record<number, number>>();
  for (const t of (targetData as { scenario_no: number; lo_code: string; question_count: number }[] | null) ?? []) {
    scenarioMap.set(t.lo_code, { ...(scenarioMap.get(t.lo_code) ?? {}), [t.scenario_no]: t.question_count });
  }
  const scenarios: ScenarioRow[] = [...scenarioMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'tr', { numeric: true }))
    .map(([loCode, counts]) => ({ loCode, counts, topicTitles: topics.filter((t) => t.loCodes.includes(loCode)).map((t) => t.title) }));

  const inScopeTopics = topics.filter((t) => t.inScope !== false);
  const allQuestions = inScopeTopics.flatMap((t) => t.questions);
  // "Yeni yazılı aç" dağılım seçicisi: kapsamdaki + öğrencinin filtreden ekleyebileceği konuların öğrenme çıktıları.
  const allScopeAndExtraQuestions = topics.flatMap((t) => t.questions);
  const loOptions: LoOption[] = [...new Set(topics.flatMap((t) => t.loCodes))]
    .sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }))
    .map((code) => ({
      code,
      title: loTitle.get(code) ?? '',
      topicTitles: topics.filter((t) => t.loCodes.includes(code)).map((t) => t.title),
      pool: allScopeAndExtraQuestions.filter((q) => q.loCode === code).length,
    }));
  const papers: Paper[] = buildPapers({
    questions: allQuestions.map((q) => ({ id: q.id, loCode: q.loCode, difficulty: q.difficulty, version: q.version })),
    scenarios: new Map([...new Set([...scenarioMap.values()].flatMap((c) => Object.keys(c).map(Number)))].map((s) => [
      s,
      new Map([...scenarioMap.entries()].filter(([, c]) => c[s]).map(([code, c]) => [code, c[s]])),
    ])),
    national: exam.national,
    scopeLoCodes: [...new Set(inScopeTopics.flatMap((t) => t.loCodes))],
  }).filter((p) => p.complete);

  return {
    exam: toListItem(exam, new Map(inScopeTopics.map((t) => [t.id, t.questions.length])), inScopeTopicIds),
    gradeName: exam.grades.name,
    gradeSlug: exam.grades.slug,
    lessonName: exam.lessons.name,
    lessonSlug: exam.lessons.slug,
    topics,
    scenarios,
    scenarioCount: Math.max(0, ...[...scenarioMap.values()].flatMap((c) => Object.keys(c).map(Number))),
    papers,
    loOptions,
  };
});

// Yazılı haftası penceresi/bildirimi için: bir sınıfın o dönem-yazılıda yayında (ve sorusu olan) yazılıları, ders
// sırasıyla. Sınıf kimlikten çözülür (profildeki grade_id).
export const getGradeExamsFor = cache(async function getGradeExamsFor(gradeId: number, term: ExamTerm, examNo: ExamNo) {
  const { data } = await createAnonClient().from('grades').select('slug').eq('id', gradeId).maybeSingle();
  const slug = (data as { slug: string } | null)?.slug;
  if (!slug) return [];
  const grade = (await getYaziliIndex()).find((g) => g.slug === slug);
  // hubPath: birden çok ders varsa bildirim/pencere yazılı ana sayfasına gider.
  return (grade?.lessons ?? []).flatMap((l) => l.exams.filter((e) => e.term === term && e.examNo === examNo).map((e) => ({ lesson: l.name, path: e.path, hubPath: YAZILI_INDEX_PATH, national: e.national })));
});

export type TopicYaziliExamLink = { id: number; label: string; path: string };
export type TopicYaziliMeta = {
  classicalCount: number;
  exams: TopicYaziliExamLink[];
};

// Konu anlatımı sayfası için hafif yazılı özeti: aktif klasik soru sayısı + bu konuyu
// kapsayan yayındaki yazılıların listesi (iç link ve öğretmen taslağı eşleşmesi için).
export const getTopicYaziliMeta = cache(async function getTopicYaziliMeta(
  topicId: number,
  gradeId: number,
  lessonId: number,
): Promise<TopicYaziliMeta> {
  if (!Number.isInteger(topicId) || topicId <= 0) return { classicalCount: 0, exams: [] };
  const supabase = createAnonClient();

  const { count, error } = await supabase
    .from('questions')
    .select('id', { count: 'exact', head: true })
    .eq('topic_id', topicId)
    .eq('question_type_id', TYPE_ID.classical)
    .eq('is_active', true);

  if (error || !count) return { classicalCount: 0, exams: [] };

  type OutcomeWeekRow = { outcome_weeks: { start_week: number; end_week: number | null }[] };
  const [{ data: examRows }, { data: owRows }] = await Promise.all([
    supabase
      .from('exams')
      .select(EXAM_SELECT)
      .eq('status', 'published')
      .eq('grade_id', gradeId)
      .eq('lesson_id', lessonId),
    supabase
      .from('outcomes')
      .select('outcome_weeks(start_week, end_week)')
      .eq('topic_id', topicId)
      .eq('is_current', true),
  ]);

  let firstWeek = 36;
  let lastWeek = 1;
  let hasWeeks = false;
  for (const row of (owRows as OutcomeWeekRow[] | null) ?? []) {
    for (const w of row.outcome_weeks ?? []) {
      hasWeeks = true;
      firstWeek = Math.min(firstWeek, w.start_week);
      lastWeek = Math.max(lastWeek, w.end_week ?? w.start_week);
    }
  }
  const topicScope = {
    topicId,
    gradeId,
    lessonId,
    firstWeek: hasWeeks ? firstWeek : 1,
    lastWeek: hasWeeks ? lastWeek : 36,
    unitOrder: 0,
    topicOrder: 0,
  };

  const rows = ((examRows as unknown as ExamRow[] | null) ?? []).sort(
    (a, b) => a.term - b.term || a.exam_no - b.exam_no,
  );
  const exams: TopicYaziliExamLink[] = [];
  for (const e of rows) {
    const matches = e.exam_topics.length
      ? e.exam_topics.some((t) => t.topic_id === topicId)
      : isTopicInExamWeekScope(topicScope, e);
    if (!matches) continue;
    const term = e.term as ExamTerm;
    const examNo = e.exam_no as ExamNo;
    exams.push({
      id: e.id,
      label: examLabel(term, examNo),
      path: yaziliExamPath(e.grades.slug, e.lessons.slug, term, examNo),
    });
  }

  return { classicalCount: count, exams };
});
