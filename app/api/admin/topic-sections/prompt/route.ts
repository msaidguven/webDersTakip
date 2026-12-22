import { readFile } from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { attachLearningOutcomeCodes, buildOutcomeKeys, sortOutcomesByWeek } from '@/app/src/lib/outcomeCodes';
import { buildMathNotationGuidance, buildQuestionCountInstruction, buildSvgLessonGuidance, buildTestQuestionQualityRules } from '@/app/src/lib/promptHelpers';
import { computeUnitTopicPacing, buildPacingGuidance } from '@/app/src/lib/topicPacing';
import { fetchTeacherGuideGuidance } from '@/app/src/lib/teacherGuide/teacherGuideGuidance';
import { buildRecapCardRules } from '@/app/src/lib/recapCardRules';
import { fetchTopicContentGoals, formatContentGoals } from '@/app/src/lib/topicBookSection';

type TopicRow = { id: number; title: string; unit_id: number };
type UnitRow = { id: number; title: string; lesson_id: number; grade_id: number };
type OutcomeRow = { id: number; description: string; order_index: number | null; code: string | null; learning_outcome_id: number | null };
type OutcomeWeekRow = { outcome_id: number; start_week: number };
type SectionRow = { id: number; heading: string; order_no: number; body_markdown?: string | null };
type SectionOutcomeLinkRow = { section_id: number; outcome_id: number };

export async function GET(request: NextRequest) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const topicId = request.nextUrl.searchParams.get('topicId');
  const type = request.nextUrl.searchParams.get('type');
  const sectionId = request.nextUrl.searchParams.get('sectionId');
  const countParam = request.nextUrl.searchParams.get('count');

  const QUESTION_TEMPLATES: Record<string, string> = {
    mixed_questions: '06-section-mixed-questions.md',
    classical_questions: '13-section-classical-questions.md',
  };
  const isQuestionType = !!type && type in QUESTION_TEMPLATES;

  // NotebookLM'e özel soru promptu: genel promptun aksine bizim ürettiğimiz notu değil,
  // yüklenen kaynak kitabı temel alır — bu yüzden section_content gerekmez.
  const NOTEBOOK_QUESTION_TEMPLATES: Record<string, string> = {
    questions_notebooklm: '10-section-questions-notebooklm.md',
    classical_questions_notebooklm: '15-section-classical-questions-notebooklm.md',
  };
  const isNotebookQuestionType = !!type && type in NOTEBOOK_QUESTION_TEMPLATES;

  // Bunlar bir alt başlığa değil, doğrudan ana konuya bağlı promptlar (sectionId gerekmez).
  const TOPIC_LEVEL_TEMPLATES: Record<string, string> = {
    cover_image: '05-topic-cover-image.md',
    highlights: '07-topic-highlights.md',
    topic_questions: '11-topic-general-questions.md',
    topic_questions_mixed: '12-topic-mixed-questions.md',
    topic_questions_classical: '14-topic-classical-questions.md',
    topic_questions_classical_notebooklm: '16-topic-classical-questions-notebooklm.md',
    topic_questions_from_synthesis: '21-topic-questions-from-synthesis.md',
    // Kitapsız derslerde: "Açık Uçlu Sorular" için de "Genel Sorular"daki gibi RAG sentez
    // metnine dayanan bir kaynak seçeneği (kullanıcı isteği, 2026-09-12) — 14/16'daki AYNI
    // klasik/açık uçlu soru şeması, sadece kaynağı ders notu/kitap değil sentez metni.
    topic_questions_classical_from_synthesis: '25-topic-classical-questions-from-synthesis.md',
    // Eski konularda (review_summary alanı 2026-09-15'ten önce üretilmiş içeriklerde yok)
    // eksik "ev tekrar özeti"ni, mevcut ders notuna DOKUNMADAN sadece bu tek alanı üreterek
    // tamamlar — SlidePlayer'ın kaba cümle-bölme yedeğine düşmesini önlemek için
    // (kullanıcının 2026-09-20 isteği). bkz. app/src/lib/topicSlideDeck.ts hasStaleSections.
    review_summary_backfill: '32-topic-review-summary-backfill.md',
  };
  const isTopicLevelType = !!type && type in TOPIC_LEVEL_TEMPLATES;

  const VALID_TYPES = new Set([
    'plan', 'full', 'full_from_synthesis', 'content_refresh_notebooklm', 'content_refresh_from_synthesis',
    'section', 'section_notebooklm', 'section_from_synthesis', 'image', 'diagram', 'video', 'video_suggestion',
  ]);

  if (!topicId || (!VALID_TYPES.has(type || '') && !isQuestionType && !isNotebookQuestionType && !isTopicLevelType)) {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const needsSvgFragment = isQuestionType || isNotebookQuestionType || (isTopicLevelType && type !== 'cover_image' && type !== 'highlights' && type !== 'review_summary_backfill');
  const needsClassicalRules = type === 'classical_questions' || type === 'classical_questions_notebooklm' || type === 'topic_questions_classical' || type === 'topic_questions_classical_notebooklm' || type === 'topic_questions_classical_from_synthesis';
  const needsExplanationRules = type === 'plan' || type === 'full' || type === 'full_from_synthesis' || type === 'content_refresh_notebooklm' || type === 'content_refresh_from_synthesis' || type === 'section' || type === 'section_notebooklm' || type === 'section_from_synthesis';
  const needsSummaryDiscussionRules = type === 'plan' || type === 'full' || type === 'full_from_synthesis' || type === 'content_refresh_notebooklm' || type === 'content_refresh_from_synthesis';
  const needsHighlightsRules = needsSummaryDiscussionRules || type === 'highlights';

  const promptDir = path.join(process.cwd(), 'app', 'prompt');
  const supabase = createServiceClient();

  const [
    svgQuestionInstructions,
    classicalQuestionRules,
    explanationNotebookRules,
    topicSummaryDiscussionRules,
    topicHighlightsRules,
    topicRes,
  ] = await Promise.all([
    needsSvgFragment ? readFile(path.join(promptDir, '_svg-question-fragment.md'), 'utf8') : Promise.resolve(''),
    needsClassicalRules ? readFile(path.join(promptDir, '_classical-question-rules.md'), 'utf8') : Promise.resolve(''),
    needsExplanationRules ? readFile(path.join(promptDir, '_explanation-notebook-rules.md'), 'utf8') : Promise.resolve(''),
    needsSummaryDiscussionRules ? readFile(path.join(promptDir, '_topic-summary-discussion-rules.md'), 'utf8') : Promise.resolve(''),
    needsHighlightsRules ? readFile(path.join(promptDir, '_topic-highlights-rules.md'), 'utf8').catch(() => '') : Promise.resolve(''),
    supabase.from('topics').select('id, title, unit_id').eq('id', topicId).maybeSingle(),
  ]);

  const topic = topicRes.data;
  if (!topic) return NextResponse.json({ error: 'Konu bulunamadı' }, { status: 404 });
  const topicRow = topic as TopicRow;

  const [{ data: unit }, { data: outcomesData }] = await Promise.all([
    supabase.from('units').select('id, title, lesson_id, grade_id').eq('id', topicRow.unit_id).maybeSingle(),
    supabase
      .from('outcomes')
      .select('id, description, order_index, code, learning_outcome_id')
      .eq('topic_id', topicRow.id)
      .eq('is_current', true)
      .order('order_index', { ascending: true }),
  ]);
  const unitRow = unit as UnitRow | null;

  let gradeName = '';
  let lessonName = '';
  let lessonSlug: string | null = null;
  if (unitRow) {
    const [{ data: lesson }, { data: grade }] = await Promise.all([
      supabase.from('lessons').select('name, slug').eq('id', unitRow.lesson_id).maybeSingle(),
      supabase.from('grades').select('name').eq('id', unitRow.grade_id).maybeSingle(),
    ]);
    lessonName = (lesson as { name: string } | null)?.name || '';
    lessonSlug = (lesson as { slug: string | null } | null)?.slug ?? null;
    gradeName = (grade as { name: string } | null)?.name || '';
  }
  const unitTitle = unitRow?.title || '';

  const outcomeRows = (outcomesData as OutcomeRow[] | null) || [];

  // order_index konu içinde benzersiz değil (her hafta kendi 1'den başlayan sırasına sahip
  // olabiliyor); AI'a giden kazanım listesi haftalar arası karışmasın diye önce haftayı ekleyip
  // ona göre sıralıyoruz.
  const outcomeIds = outcomeRows.map((o) => o.id);
  const weekByOutcomeId = new Map<number, number>();
  if (outcomeIds.length) {
    const { data: weeksData } = await supabase
      .from('outcome_weeks')
      .select('outcome_id, start_week')
      .in('outcome_id', outcomeIds);
    ((weeksData as OutcomeWeekRow[] | null) || []).forEach((w) => {
      weekByOutcomeId.set(w.outcome_id, w.start_week);
    });
  }

  const outcomes = sortOutcomesByWeek(
    (await attachLearningOutcomeCodes(supabase, outcomeRows)).map((o) => ({ ...o, startWeek: weekByOutcomeId.get(o.id) ?? null }))
  );
  // AI'a giden benzersiz kazanım anahtarları — aynı konuda iki "a" varsa "FB.5.2.1.a" biçimine
  // geçer, publishTopicContent aynı anahtarlarla geri çözer (bkz. outcomeCodes.buildOutcomeKeys).
  const outcomeKeys = buildOutcomeKeys(outcomes);

  if (
    type === 'plan' || type === 'full' || type === 'full_from_synthesis' ||
    type === 'content_refresh_notebooklm' || type === 'content_refresh_from_synthesis'
  ) {
    const isContentRefresh = type === 'content_refresh_notebooklm' || type === 'content_refresh_from_synthesis';

    const missingCodeCount = outcomes.filter((o) => !o.code?.trim()).length;
    if (missingCodeCount > 0) {
      return NextResponse.json(
        { error: `${missingCodeCount} kazanımın kodu eksik. Önce "Eksik Kodları Ata" ile kodları tamamlayın.` },
        { status: 409 }
      );
    }

    // "İçeriği Güncelle" akışları: alt başlıkları YENİDEN PLANLAMAZ, mevcut başlıkları
    // sabit girdi olarak AI'a verir ve sadece içeriği yeniden yazdırır. Amaç: full/
    // full_from_synthesis'te AI'nin başlığı yeniden üretirken ufak bir kelime farkı bile
    // yaratması hâlinde o alt başlığın görsel/diyagram/sorusunun kaybolması riskini (bkz.
    // plan/route.ts'teki heading-eşleştirmeli update mantığı) sıfıra indirmek — başlık
    // AI'a hiç "üretilecek" bir şey olarak sunulmuyor, kopyalanacak sabit bir liste olarak
    // veriliyor (2026-09-11 kullanıcı talebi).
    let existingHeadingsText = '';
    if (isContentRefresh) {
      const { data: existingTopicContent } = await supabase
        .from('topic_contents')
        .select('id')
        .eq('topic_id', topicRow.id)
        .maybeSingle();
      const existingTopicContentId = (existingTopicContent as { id: number } | null)?.id;
      const existingSections = existingTopicContentId
        ? (
          await supabase
            .from('topic_content_sections')
            .select('heading, order_no')
            .eq('topic_content_id', existingTopicContentId)
            .order('order_no', { ascending: true })
        ).data as { heading: string; order_no: number }[] | null
        : null;
      if (!existingSections || !existingSections.length) {
        return NextResponse.json(
          { error: 'Bu konu için henüz alt başlık yok — önce alt başlıkları oluşturun.' },
          { status: 409 }
        );
      }
      existingHeadingsText = existingSections.map((s, idx) => `${idx + 1}. ${s.heading}`).join('\n');
    }

    // Kitapsız derslerde: "Alt Başlıkları Sentezden Oluştur" — RAG için zaten hazırlanmış,
    // çoklu AI ile doğrulanmış sentez metnini (bkz. 19-rag-topic-source-synthesis.md /
    // topic-source-synthesis route'u) konu anlatımının da KAYNAĞI yapar. Amaç: öğrenciye
    // gösterilen ders notu ile RAG'ın öğrenci sorularını cevaplarken kullandığı kaynağın
    // birbirinden bağımsız üretilip çelişmesini önlemek (2026-09-10 kullanıcı talebi).
    let sourceText = '';
    if (type === 'full_from_synthesis' || type === 'content_refresh_from_synthesis') {
      const { data: synthesisDoc } = await supabase
        .from('rag_documents')
        .select('raw_text')
        .eq('topic_id', topicRow.id)
        .eq('source', 'ai_generated')
        .eq('is_synthesis', true)
        .maybeSingle();
      const raw = (synthesisDoc as { raw_text: string | null } | null)?.raw_text?.trim();
      if (!raw) {
        return NextResponse.json(
          { error: 'Bu konu için henüz sentezlenmiş bir RAG kaynak metni yok — önce "RAG Kaynak Metni Sentezle" ile bir tane oluşturun.' },
          { status: 409 }
        );
      }
      sourceText = raw;
    }

    const templateFile =
      type === 'full_from_synthesis' ? '20-rag-synthesis-full-topic.md'
        : type === 'full' ? (lessonSlug === 'turkce' ? '03-notebooklm-turkce-full-topic.md' : '03-notebooklm-full-topic.md')
        : type === 'content_refresh_from_synthesis' ? '23-topic-content-refresh-from-synthesis.md'
        : type === 'content_refresh_notebooklm' ? '24-topic-content-refresh-notebooklm.md'
        : '01-topic-section-plan.md';
    const templatePath = path.join(process.cwd(), 'app', 'prompt', templateFile);
    const template = await readFile(templatePath, 'utf8');

    const outcomesText = outcomes.length
      ? outcomes.map((o) => `${outcomeKeys.get(o.id)}) ${o.description}`).join('\n')
      : 'Bu konu için tanımlı kazanım bulunamadı.';

    // MEB'in bu konuya (ünitenin diğer konularına göre) ne kadar süre ayırdığını
    // outcome_weeks'ten çıkarıp içerik derinliğini buna göre kalibre ediyoruz (kullanıcının
    // 2026-09-18 isteği) — bkz. topicPacing.ts. 'plan' alt başlık sayısını, diğerleri anlatım
    // derinliğini etkiler.
    const pacingMap = unitRow ? await computeUnitTopicPacing(supabase, unitRow.id, unitRow.lesson_id, unitRow.grade_id) : new Map();
    const pacingGuidance = buildPacingGuidance(pacingMap.get(topicRow.id), type === 'plan' ? 'plan' : 'content');

    // Öğretmen kılavuz kitabından (varsa) bu konu için çıkarılmış "vurgulanacak noktalar" —
    // bkz. app/src/lib/teacherGuide/. Aynı fonksiyon RAG taslak/sentez/tekilleştirme
    // promptlarında da kullanılıyor (kullanıcının 2026-09-19 kararı).
    // NotebookLM'e yapıştırılan şablonlar (03, 24) tek mesaj sınırına takılmasın diye kısa hali.
    const isNotebookTemplate = type === 'full' || type === 'content_refresh_notebooklm';
    const teacherGuideGuidance = await fetchTeacherGuideGuidance(supabase, topicRow.id, isNotebookTemplate ? 'compact' : 'full');

    // 20 numaralı şablon ve 03 NotebookLM şablonları hap bilgi kartını + anahtar kavramları da istiyor.
    const recapCardRules = template.includes('{recap_card_rules}') ? await buildRecapCardRules(lessonSlug, gradeName) : '';
    const topicGoalsText = template.includes('{topic_goals}')
      ? formatContentGoals(await fetchTopicContentGoals(supabase, topicRow.id))
      : '';
    const prompt = template
      .replaceAll('{recap_card_rules}', recapCardRules)
      .replaceAll('{explanation_notebook_rules}', explanationNotebookRules)
      .replaceAll('{topic_summary_discussion_rules}', topicSummaryDiscussionRules)
      .replaceAll('{topic_highlights_rules}', topicHighlightsRules)
      .replaceAll('{topic_goals}', topicGoalsText)
      .replaceAll('{grade}', gradeName)
      .replaceAll('{lesson}', lessonName)
      .replaceAll('{unit}', unitTitle)
      .replaceAll('{topic}', topicRow.title)
      .replaceAll('{outcomes listesi, kod + metin}', outcomesText)
      .replaceAll('{pacing_guidance}', pacingGuidance)
      .replaceAll('{teacher_guide_guidance}', teacherGuideGuidance)
      .replaceAll('{existing_headings}', existingHeadingsText)
      .replaceAll('{source_text}', sourceText);

    return NextResponse.json({ prompt });
  }

  if (isTopicLevelType) {
    const outcomesText = outcomes.length
      ? outcomes.map((o) => `${outcomeKeys.get(o.id)}) ${o.description}`).join('\n')
      : 'Bu konu için tanımlı kazanım bulunamadı.';

    let topicContentText = '';
    let sectionHeadingsText = '';
    let sectionRows: { heading: string; body_markdown: string | null }[] = [];
    if (
      type === 'highlights' ||
      type === 'topic_questions' ||
      type === 'topic_questions_mixed' ||
      type === 'topic_questions_classical' ||
      type === 'topic_questions_classical_notebooklm' ||
      type === 'topic_questions_from_synthesis' ||
      type === 'topic_questions_classical_from_synthesis'
    ) {
      const { data: topicContent } = await supabase.from('topic_contents').select('id').eq('topic_id', topicRow.id).maybeSingle();
      if (topicContent) {
        const { data: sectionsData } = await supabase
          .from('topic_content_sections')
          .select('heading, body_markdown, order_no')
          .eq('topic_content_id', (topicContent as { id: number }).id)
          .order('order_no', { ascending: true });
        sectionRows = (sectionsData as { heading: string; body_markdown: string | null }[] | null) || [];
      }
    }

    let staleSectionsText = '';
    if (type === 'review_summary_backfill') {
      const { data: topicContent } = await supabase.from('topic_contents').select('id').eq('topic_id', topicRow.id).maybeSingle();
      const staleRows = topicContent
        ? (
          await supabase
            .from('topic_content_sections')
            .select('heading, body_markdown, review_summary, order_no')
            .eq('topic_content_id', (topicContent as { id: number }).id)
            .order('order_no', { ascending: true })
        ).data as { heading: string; body_markdown: string | null; review_summary: string | null }[] | null
        : null;
      const stale = (staleRows || []).filter((s) => s.body_markdown?.trim() && !s.review_summary?.trim());
      if (!stale.length) {
        return NextResponse.json({ error: 'Bu konuda eksik "ev tekrar özeti" yok — tüm alt başlıklar zaten güncel.' }, { status: 409 });
      }
      staleSectionsText = stale.map((s) => `### ${s.heading}\n${s.body_markdown}`).join('\n\n');
    }

    if (type === 'highlights') {
      topicContentText = sectionRows
        .filter((s) => s.body_markdown?.trim())
        .map((s) => `### ${s.heading}\n${s.body_markdown}`)
        .join('\n\n');
    }

    // NotebookLM zaten kaynak kitabı bildiği için topic_questions promptuna içerik
    // gömmüyoruz (uzunluk/karakter sınırı yüzünden) — sadece hangi alt başlıkları
    // kapsaması gerektiğini kısa bir liste olarak veriyoruz. Diğer AI'lar (topic_questions_mixed)
    // kitaba erişemediği için onlara alt başlıkların tam ders notunu gömüyoruz.
    if (
      type === 'topic_questions' ||
      type === 'topic_questions_mixed' ||
      type === 'topic_questions_classical_notebooklm' ||
      type === 'topic_questions_from_synthesis' ||
      type === 'topic_questions_classical_from_synthesis'
    ) {
      sectionHeadingsText = sectionRows.map((s) => s.heading).join(', ');
      if (!sectionHeadingsText.trim()) {
        return NextResponse.json({ error: 'Önce alt başlık planı oluşturulmalı' }, { status: 409 });
      }
    }

    if (type === 'topic_questions_mixed' || type === 'topic_questions_classical') {
      topicContentText = sectionRows
        .filter((s) => s.body_markdown?.trim())
        .map((s) => `### ${s.heading}\n${s.body_markdown}`)
        .join('\n\n');
      if (!topicContentText.trim()) {
        return NextResponse.json({ error: 'Önce alt başlıkların ders notu (içeriği) oluşturulmalı' }, { status: 409 });
      }
    }

    // Kitapsız derslerde: genel/sentez soruları, konu anlatımının (topic_content_sections)
    // ÖZETİNDEN değil, RAG için zaten sentezlenmiş DAHA KAPSAMLI kaynak metinden sorulsun —
    // bkz. full_from_synthesis'teki aynı mantık (2026-09-10 kullanıcı talebi).
    let synthesisSourceText = '';
    if (type === 'topic_questions_from_synthesis' || type === 'topic_questions_classical_from_synthesis') {
      const { data: synthesisDoc } = await supabase
        .from('rag_documents')
        .select('raw_text')
        .eq('topic_id', topicRow.id)
        .eq('source', 'ai_generated')
        .eq('is_synthesis', true)
        .maybeSingle();
      const raw = (synthesisDoc as { raw_text: string | null } | null)?.raw_text?.trim();
      if (!raw) {
        return NextResponse.json(
          { error: 'Bu konu için henüz sentezlenmiş bir RAG kaynak metni yok — önce "RAG Kaynak Metni Sentezle" ile bir tane oluşturun.' },
          { status: 409 }
        );
      }
      synthesisSourceText = raw;
    }

    const templatePath = path.join(process.cwd(), 'app', 'prompt', TOPIC_LEVEL_TEMPLATES[type as string]);
    const template = await readFile(templatePath, 'utf8');

    // {classical_question_rules} en başta genişletiliyor ki içindeki {grade} gibi
    // placeholder'lar da aşağıdaki tek-geçişli replaceAll zincirinde yakalansın.
    const prompt = template
      .replaceAll('{classical_question_rules}', classicalQuestionRules)
      .replaceAll('{grade}', gradeName)
      .replaceAll('{lesson}', lessonName)
      .replaceAll('{unit}', unitTitle)
      .replaceAll('{topic}', topicRow.title)
      .replaceAll('{outcomes listesi, kod + metin}', outcomesText)
      .replaceAll('{topic_content}', topicContentText || 'Bu konu için henüz ders notu (içerik) oluşturulmamış.')
      .replaceAll('{section_headings}', sectionHeadingsText)
      .replaceAll('{sections}', staleSectionsText)
      .replaceAll('{source_text}', synthesisSourceText)
      .replaceAll('{question_count_instruction}', buildQuestionCountInstruction(countParam, '6-10'))
      .replaceAll('{math_notation_guidance}', buildMathNotationGuidance(lessonName))
      .replaceAll('{test_question_quality_rules}', buildTestQuestionQualityRules(lessonName))
      .replaceAll('{svg_question_instructions}', svgQuestionInstructions.replaceAll('{svg_lesson_guidance}', buildSvgLessonGuidance(lessonName)));

    return NextResponse.json({ prompt });
  }

  if (!sectionId) return NextResponse.json({ error: 'sectionId gerekli' }, { status: 400 });

  const { data: topicContent } = await supabase.from('topic_contents').select('id').eq('topic_id', topicRow.id).maybeSingle();
  if (!topicContent) return NextResponse.json({ error: 'Önce alt başlık planı oluşturulmalı' }, { status: 404 });

  const { data: allSections } = await supabase
    .from('topic_content_sections')
    .select('id, heading, order_no, body_markdown')
    .eq('topic_content_id', (topicContent as { id: number }).id)
    .order('order_no', { ascending: true });

  const sections = (allSections as SectionRow[] | null) || [];
  const currentSection = sections.find((s) => String(s.id) === String(sectionId));
  if (!currentSection) return NextResponse.json({ error: 'Alt başlık bulunamadı' }, { status: 404 });

  const { data: linksData } = await supabase
    .from('topic_content_section_outcomes')
    .select('section_id, outcome_id')
    .eq('section_id', currentSection.id);

  const linkedOutcomeIds = ((linksData as SectionOutcomeLinkRow[] | null) || []).map((l) => l.outcome_id);

  const matchedOutcomes = linkedOutcomeIds.length
    ? outcomes.filter((o) => linkedOutcomeIds.includes(o.id))
    : outcomes;

  const sectionOutcomesText = matchedOutcomes.length
    ? matchedOutcomes.map((o) => `${outcomeKeys.get(o.id)}) ${o.description}`).join('\n')
    : 'Bu alt başlık için tanımlı kazanım bulunamadı.';

  if (isNotebookQuestionType) {
    // Kardeş alt başlıklarla örtüşen soru üretilmesin diye (kullanıcının 2026-09-08
    // bulduğu sorun: kitap içeriği alt başlık sınırlarını net ayırmayınca AI aynı bilgiden
    // birden fazla alt başlık için soru üretiyordu) — bkz. 02-section-content.md'deki AYNI
    // {other_headings} deseni.
    const otherHeadingsForQuestions = sections
      .filter((s) => String(s.id) !== String(sectionId))
      .map((s) => s.heading)
      .join(', ') || 'Yok';

    const templatePath = path.join(process.cwd(), 'app', 'prompt', NOTEBOOK_QUESTION_TEMPLATES[type as string]);
    const template = await readFile(templatePath, 'utf8');

    const prompt = template
      .replaceAll('{classical_question_rules}', classicalQuestionRules)
      .replaceAll('{grade}', gradeName)
      .replaceAll('{lesson}', lessonName)
      .replaceAll('{unit}', unitTitle)
      .replaceAll('{topic}', topicRow.title)
      .replaceAll('{heading}', currentSection.heading)
      .replaceAll('{section_outcomes}', sectionOutcomesText)
      .replaceAll('{other_headings}', otherHeadingsForQuestions)
      .replaceAll('{math_notation_guidance}', buildMathNotationGuidance(lessonName))
      .replaceAll('{test_question_quality_rules}', buildTestQuestionQualityRules(lessonName))
      .replaceAll('{svg_question_instructions}', svgQuestionInstructions.replaceAll('{svg_lesson_guidance}', buildSvgLessonGuidance(lessonName)));

    return NextResponse.json({ prompt });
  }

  if (isQuestionType || type === 'image' || type === 'diagram' || type === 'video' || type === 'video_suggestion') {
    if (!currentSection.body_markdown?.trim()) {
      return NextResponse.json({ error: 'Önce bu alt başlığın ders notu (içeriği) oluşturulmalı' }, { status: 409 });
    }

    const templateFile =
      type === 'image' ? '04-section-image.md'
        : type === 'diagram' ? '08-section-diagram.md'
        : type === 'video' ? '28-section-video.md'
        : type === 'video_suggestion' ? '29-section-youtube-suggestion.md'
        : QUESTION_TEMPLATES[type as string];
    const templatePath = path.join(process.cwd(), 'app', 'prompt', templateFile);
    const template = await readFile(templatePath, 'utf8');

    const prompt = template
      .replaceAll('{classical_question_rules}', classicalQuestionRules)
      .replaceAll('{grade}', gradeName)
      .replaceAll('{lesson}', lessonName)
      .replaceAll('{unit}', unitTitle)
      .replaceAll('{topic}', topicRow.title)
      .replaceAll('{heading}', currentSection.heading)
      .replaceAll('{section_outcomes}', sectionOutcomesText)
      .replaceAll('{section_content}', currentSection.body_markdown)
      .replaceAll('{question_count_instruction}', buildQuestionCountInstruction(countParam, '3-6'))
      .replaceAll('{math_notation_guidance}', buildMathNotationGuidance(lessonName))
      .replaceAll('{test_question_quality_rules}', buildTestQuestionQualityRules(lessonName))
      .replaceAll('{svg_question_instructions}', svgQuestionInstructions.replaceAll('{svg_lesson_guidance}', buildSvgLessonGuidance(lessonName)));

    return NextResponse.json({ prompt });
  }

  const otherHeadings = sections
    .filter((s) => String(s.id) !== String(sectionId))
    .map((s) => s.heading)
    .join(', ') || 'Yok';

  // Kitapsız derslerde tek bir alt başlığı, konunun tamamını değil, RAG için zaten
  // sentezlenmiş kaynak metni temel alarak yeniden üretmek için — bkz. full_from_synthesis'teki
  // aynı mantık. Bunu ayrı bir tip yapmamızın sebebi: full_from_synthesis TÜM alt başlıkları
  // tek seferde kaydediyor (başlığı eşleşmeyen alt başlıkların görsel/diyagram/sorusu kaybolma
  // riski taşıyor), bu akış ise PATCH ile SADECE bu satırı günceller — id hiç değişmediği için
  // görsel/diyagram/soru bağlantısı sıfır risk (2026-09-11 kullanıcı talebi).
  let sectionSourceText = '';
  if (type === 'section_from_synthesis') {
    const { data: synthesisDoc } = await supabase
      .from('rag_documents')
      .select('raw_text')
      .eq('topic_id', topicRow.id)
      .eq('source', 'ai_generated')
      .eq('is_synthesis', true)
      .maybeSingle();
    const raw = (synthesisDoc as { raw_text: string | null } | null)?.raw_text?.trim();
    if (!raw) {
      return NextResponse.json(
        { error: 'Bu konu için henüz sentezlenmiş bir RAG kaynak metni yok — önce "RAG Kaynak Metni Sentezle" ile bir tane oluşturun.' },
        { status: 409 }
      );
    }
    sectionSourceText = raw;
  }

  const templateFile =
    type === 'section_notebooklm' ? '09-section-content-notebooklm.md'
      : type === 'section_from_synthesis' ? '22-section-content-from-synthesis.md'
      : '02-section-content.md';
  const templatePath = path.join(process.cwd(), 'app', 'prompt', templateFile);
  const template = await readFile(templatePath, 'utf8');

  const prompt = template
    .replaceAll('{explanation_notebook_rules}', explanationNotebookRules)
    .replaceAll('{grade}', gradeName)
    .replaceAll('{lesson}', lessonName)
    .replaceAll('{unit}', unitTitle)
    .replaceAll('{topic}', topicRow.title)
    .replaceAll('{heading}', currentSection.heading)
    .replaceAll('{section_outcomes}', sectionOutcomesText)
    .replaceAll('{other_headings}', otherHeadings)
    .replaceAll('{source_text}', sectionSourceText);

  return NextResponse.json({ prompt });
}
