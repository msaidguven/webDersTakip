import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

// svg_prompt dolu olan (AI'nin "bu soru için görsel gerekli" dediği) soruları, admin'in
// promptu kopyalayıp başka bir AI'ye verip SVG'yi yapıştırabileceği tek bir listede toplar.
// href, /soru-bankasi'ndeki ?soru=ID deep-link'i (bkz. app/api/admin/search/route.ts'teki
// aynı slug-zinciri çözümü) — kaydedilen SVG'yi admin'in canlıda görebilmesi için.

type Embed<T> = T | T[] | null;

function one<T>(v: Embed<T>): T | null {
  if (!v) return null;
  return Array.isArray(v) ? v[0] || null : v;
}

type GradeRef = { name?: string | null; slug: string | null };
type LessonRef = { name?: string | null; slug: string | null };
type UnitRef = { slug: string | null; grades: Embed<GradeRef>; lessons: Embed<LessonRef> };
type TopicRef = { title: string; slug: string | null; units: Embed<UnitRef> };

function resolveSlugChain(topics: Embed<TopicRef>) {
  const topic = one(topics);
  const unit = topic ? one(topic.units) : null;
  const grade = unit ? one(unit.grades) : null;
  const lesson = unit ? one(unit.lessons) : null;
  if (!grade?.slug || !lesson?.slug || !unit?.slug || !topic?.slug) {
    return topic
      ? {
          gradeSlug: grade?.slug || null,
          lessonSlug: lesson?.slug || null,
          unitSlug: unit?.slug || null,
          topicSlug: topic.slug || null,
          gradeName: grade?.name || null,
          lessonName: lesson?.name || null,
          topicTitle: topic.title,
        }
      : null;
  }
  return {
    gradeSlug: grade.slug,
    lessonSlug: lesson.slug,
    unitSlug: unit.slug,
    topicSlug: topic.slug,
    gradeName: grade.name || null,
    lessonName: lesson.name || null,
    topicTitle: topic.title,
  };
}

type Row = {
  id: number;
  question_type_id?: number;
  question_text: string;
  solution_text?: string | null;
  svg_prompt: string | null;
  svg_content: string | null;
  svg_position: 'above' | 'below';
  is_active?: boolean;
  created_at: string;
  topics: Embed<TopicRef>;
  question_passages?: Embed<{ body: string }>;
};

export async function GET(request: NextRequest) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const status = request.nextUrl.searchParams.get('status') || 'pending';
  // ?tur=klasik: yalnız klasik (yazılı) sorular — Yazılı Soruları ekranındaki uyarı buraya bağlanır.
  // ?tur=cevap: cevap görseli işleri (question_classical.answer_svg_prompt dolu olanlar).
  const tur = request.nextUrl.searchParams.get('tur');
  const classicalOnly = tur === 'klasik';
  const supabase = createServiceClient();

  if (tur === 'cevap') return answerSvgItems(supabase, status);
  if (status === 'review') return reviewSvgItems(supabase, classicalOnly);

  const base = supabase
    .from('questions')
    .select('id, question_text, svg_prompt, svg_content, svg_position, is_active, created_at, topics(title, slug, units(slug, grades(name, slug), lessons(name, slug)))')
    .not('svg_prompt', 'is', null)
    .order('created_at', { ascending: false })
    .limit(200);
  const filtered = classicalOnly ? base.eq('question_type_id', 4) : base;

  const mainPromise =
    status === 'pending'
      ? filtered.is('svg_content', null).then((r) => r)
      : status === 'done'
        ? filtered.not('svg_content', 'is', null).eq('is_active', true).then((r) => r)
        : filtered.then((r) => r);

  const [{ data, error }, { count: reviewCount }] = await Promise.all([
    mainPromise,
    supabase
      .from('questions')
      .select('id', { count: 'exact', head: true })
      .not('svg_prompt', 'is', null)
      .not('svg_content', 'is', null)
      .eq('is_active', false),
  ]);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const items = ((data as Row[] | null) || []).map((row) => {
    const chain = resolveSlugChain(row.topics);
    const hasFullSlug = !!(chain?.gradeSlug && chain?.lessonSlug && chain?.unitSlug && chain?.topicSlug);
    return {
      id: row.id,
      question_text: row.question_text,
      svg_prompt: row.svg_prompt,
      svg_content: row.svg_content,
      svg_position: row.svg_position,
      is_active: row.is_active ?? true,
      topicTitle: chain?.topicTitle || null,
      href: hasFullSlug ? `/soru-bankasi/${chain!.gradeSlug}/${chain!.lessonSlug}/${chain!.unitSlug}/${chain!.topicSlug}?soru=${row.id}` : null,
    };
  });

  return NextResponse.json({ items, reviewCount: reviewCount ?? 0 });
}

// SVG'si eklenmiş ama henüz onaylanıp yayına alınmamış (is_active=false) soruları,
// canlıdaki QuestionCard ile birebir önizlenebilmesi için şıkları/okuma metniyle döner.
async function reviewSvgItems(supabase: ReturnType<typeof createServiceClient>, classicalOnly: boolean) {
  let query = supabase
    .from('questions')
    .select(
      'id, question_type_id, question_text, solution_text, svg_prompt, svg_content, svg_position, created_at, question_passages(body), topics(title, slug, units(slug, grades(name, slug), lessons(name, slug)))'
    )
    .not('svg_prompt', 'is', null)
    .not('svg_content', 'is', null)
    .eq('is_active', false)
    .order('id', { ascending: true })
    .limit(100);
  if (classicalOnly) query = query.eq('question_type_id', 4);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const rows = (data as unknown as Row[] | null) || [];
  if (!rows.length) return NextResponse.json({ items: [], reviewCount: 0 });

  const ids = rows.map((r) => r.id);
  const [{ data: choicesData }, { data: optionsData }, { data: classicalData }] = await Promise.all([
    supabase.from('question_choices').select('id, question_id, choice_text, is_correct').in('question_id', ids).order('id'),
    supabase.from('question_blank_options').select('id, question_id, option_text, is_correct, order_no').in('question_id', ids).order('order_no'),
    supabase.from('question_classical').select('question_id, model_answer').in('question_id', ids),
  ]);

  const choicesMap = new Map<number, { id: number; text: string; is_correct: boolean }[]>();
  ((choicesData as { id: number; question_id: number; choice_text: string; is_correct: boolean }[] | null) || []).forEach((c) => {
    const list = choicesMap.get(c.question_id) || [];
    list.push({ id: c.id, text: c.choice_text, is_correct: c.is_correct });
    choicesMap.set(c.question_id, list);
  });

  const optionsMap = new Map<number, { id: number; text: string; is_correct: boolean }[]>();
  ((optionsData as { id: number; question_id: number; option_text: string; is_correct: boolean }[] | null) || []).forEach((o) => {
    const list = optionsMap.get(o.question_id) || [];
    list.push({ id: o.id, text: o.option_text, is_correct: o.is_correct });
    optionsMap.set(o.question_id, list);
  });

  const classicalMap = new Map<number, string | null>();
  ((classicalData as { question_id: number; model_answer: string | null }[] | null) || []).forEach((cl) => {
    classicalMap.set(cl.question_id, cl.model_answer);
  });

  const items = rows.map((row) => {
    const chain = resolveSlugChain(row.topics);
    const passage = one(row.question_passages ?? null)?.body ?? null;
    const choices = choicesMap.get(row.id) || [];
    const options = optionsMap.get(row.id) || [];
    const isClassical = row.question_type_id === 4;
    const isBlank = !isClassical && options.length >= 2 && row.question_text.includes('_____');

    const question = isClassical
      ? {
          id: row.id,
          type: 'classical' as const,
          question_text: row.question_text,
          svg_content: row.svg_content,
          svg_position: row.svg_position,
          modelAnswer: classicalMap.get(row.id) ?? null,
        }
      : isBlank
        ? {
            id: row.id,
            type: 'blank' as const,
            question_text: row.question_text,
            passage,
            solution_text: row.solution_text ?? null,
            svg_content: row.svg_content,
            svg_position: row.svg_position,
            options,
          }
        : {
            id: row.id,
            type: 'multiple_choice' as const,
            question_text: row.question_text,
            passage,
            solution_text: row.solution_text ?? null,
            svg_content: row.svg_content,
            svg_position: row.svg_position,
            choices,
          };

    return {
      id: row.id,
      svg_prompt: row.svg_prompt,
      svg_position: row.svg_position,
      gradeName: chain?.gradeName || null,
      lessonName: chain?.lessonName || null,
      topicTitle: chain?.topicTitle || null,
      question,
    };
  });

  return NextResponse.json({ items, reviewCount: items.length });
}

type AnswerRow = {
  question_id: number;
  model_answer: string | null;
  answer_svg_prompt: string;
  answer_svg_content: string | null;
  questions: Embed<Omit<Row, 'id'> & { id: number }>;
};

// Cevap görseli işleri. Sorunun kendi görseli bekleniyorsa (svg_prompt dolu, svg_content boş) cevap görseli
// ondan türetileceği için önce o girilmeli: questionSvgPending ile istemci "Kopyala"yı kapatır (plan kural 3).
async function answerSvgItems(supabase: ReturnType<typeof createServiceClient>, status: string) {
  const base = supabase
    .from('question_classical')
    .select(
      'question_id, model_answer, answer_svg_prompt, answer_svg_content, questions!inner(id, question_text, svg_prompt, svg_content, svg_position, created_at, topics(title, slug, units(slug, grades(slug), lessons(slug))))'
    )
    .not('answer_svg_prompt', 'is', null)
    .order('question_id', { ascending: false })
    .limit(200);
  const { data, error } =
    status === 'pending' ? await base.is('answer_svg_content', null) : status === 'done' ? await base.not('answer_svg_content', 'is', null) : await base;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const items = ((data as unknown as AnswerRow[] | null) || []).flatMap((row) => {
    const q = one(row.questions);
    if (!q) return [];
    const chain = resolveSlugChain(q.topics);
    return [
      {
        id: q.id,
        question_text: q.question_text,
        svg_prompt: q.svg_prompt,
        svg_content: q.svg_content,
        svg_position: q.svg_position,
        model_answer: row.model_answer,
        answer_svg_prompt: row.answer_svg_prompt,
        answer_svg_content: row.answer_svg_content,
        questionSvgPending: !!q.svg_prompt && !q.svg_content,
        topicTitle: chain?.topicTitle || null,
        // Klasik soru tek bir herkese açık sayfaya bağlı değil (birden çok yazılı kağıdında çıkabilir).
        href: null,
      },
    ];
  });
  return NextResponse.json({ items });
}
