// RAG kuyruğu boşken (saatte bir, Supabase pg_cron+pg_net üzerinden tetiklenen ayrı bir
// worker — bkz. supabase/migrations/pg_cron_workers.sql) kitabı yüklü ünitelerdeki, hiç
// sorusu olmayan alt başlıklar için AI ile taslak soru üretimi (kullanıcının 2026-09-08 isteği).
// Kullanılan prompt, admin panelindeki "Soru Ekle (NotebookLM)" akışıyla (bkz.
// app/prompt/10-section-questions-notebooklm.md) AYNI kurallar/JSON şeması — tek fark,
// NotebookLM'in kendi yüklü kaynağına güvenmek yerine, o ünitenin RAG'a yüklenmiş kitap
// içeriğini (rag_document_chunks) doğrudan prompta gömüyoruz (bkz. 17-section-questions-rag.md).
import { readFile } from 'fs/promises';
import path from 'path';
import type { SupabaseClient } from '@supabase/supabase-js';
import { sortOutcomesByWeek } from '@/app/src/lib/outcomeCodes';
import { formatSchoolTypesBadge } from '@/app/src/lib/highSchoolType';
import { buildMathNotationGuidance, buildSvgLessonGuidance, buildTestQuestionQualityRules } from '@/app/src/lib/promptHelpers';
import { generateQuestionsJson } from '@/app/src/lib/geminiQuestionGen';
import { prettyModelName } from '@/app/src/lib/geminiWorkerProfile';
import { QUESTION_WORKER_PROFILES, type QuestionWorkerProfile } from '@/app/src/lib/questionWorkerProfiles';
import { parseQuestionsDetailed } from '@/app/src/lib/parseMixedQuestions';
import { extractTopicBookSection, fetchTopicContentGoals, fetchUnitBookRawText, formatContentGoals } from '@/app/src/lib/topicBookSection';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supabase = SupabaseClient<any, any, any>;

// Worker saatte bir çalıştığı için tek bir geçici ağ/gateway hatası (Vercel<->Supabase
// arası "Gateway Timeout" gibi) bütün bir saati boşa harcıyordu — aynı alt başlık bir
// sonraki saate kadar hiç denenmiyordu (kullanıcının 2026-09-10 "hep aynı ünite" şikayeti;
// aslında ünite ilerliyordu ama kalan alt başlıklarda üst üste şansızlık yaşanıyordu).
// Supabase sorgularını burada 2 kez, kısa bir bekleyişle tekrar deniyoruz ki geçici bir
// blip yüzünden koca bir saat kaybedilmesin.
async function withRetry<T extends { error: { message: string } | null }>(
  fn: () => PromiseLike<T>,
  attempts = 3
): Promise<T> {
  let last: T | null = null;
  for (let i = 0; i < attempts; i++) {
    last = await fn();
    if (!last.error) return last;
    if (i < attempts - 1) await new Promise((r) => setTimeout(r, 500 * (i + 1)));
  }
  return last as T;
}

type EligibleSectionRow = {
  section_id: number;
  topic_id: number;
  unit_id: number;
  lesson_id: number;
  grade_id: number;
  grade_name: string;
  lesson_name: string;
  unit_title: string;
  topic_title: string;
  section_heading: string;
  // Bu alt başlığın kaçıncı turu (0 = ilk) — bkz. ai_question_draft_rounds.sql.
  round_no: number;
};

export interface DraftGenerationResult {
  generated: boolean;
  reason?: string;
  draftId?: number;
  sectionId?: number;
  // Yalnız dryRun'da dolu: Gemini'ye gidecek tam prompt.
  prompt?: string;
  // İki aşamalı derslerde (Türkçe) doğrulama geçişinin yaptığı düzeltmeler.
  reviewCorrections?: { question: string; issue: string; fix: string }[];
}

// Derse özel soru şablonu (ders slug'ı → app/prompt dosyaları). Türkçe'de sorular yazım/noktalama/
// dil bilgisi ve anlam bilgisi soruları; tek doğru cevaplı yazmak zor (çeldirici şıkta gözden kaçan
// bir yazım hatası soruyu iki cevaplı yapar) — bu yüzden ikinci bir çağrı soruları kitap + TDK'ye
// göre çözüp denetler (kullanıcının 2026-10-03 onayı). Doğrulama başarısızsa taslak kaydedilmez.
// passages: okuma metinli (paragraf) sorular — metin "passage" alanına (question_passages), kök question_text'e
// (bkz. _passage-question-rules.md; 1. aşama 2026-10-23, her metne bir soru).
const LESSON_QUESTION_TEMPLATES: Record<string, { questions: string; review: string; passages?: boolean }> = {
  turkce: { questions: '35-turkce-section-questions.md', review: '36-turkce-questions-review.md', passages: true },
};

async function readPassageGuidance(promptDir: string, template: { passages?: boolean } | undefined): Promise<string> {
  return template?.passages ? readFile(path.join(promptDir, '_passage-question-rules.md'), 'utf8') : '';
}

// Tekrar önleme listesinde paragraf sorusu yalnız kökle anılırsa ("Bu parçada asıl anlatılmak istenen…") hepsi
// aynı görünür; metnin başı da yazılır.
function existingQuestionLine(questionText: string | null, passage: string | null | undefined): string {
  const text = (questionText || '').replace(/\s+/g, ' ').trim();
  const lead = passage ? passage.replace(/\s+/g, ' ').trim().slice(0, 70) : '';
  return lead ? `[Metin: ${lead}…] ${text}` : text;
}
// Diğer dersler için AI kontrol şablonu — otomatik yayın (konu partisi) her taslağı bundan geçirir.
const GENERIC_REVIEW_TEMPLATE = '37-questions-review.md';
const TOPIC_GENERAL_TEMPLATE = '38-topic-general-questions-rag.md';
const TOPIC_GENERAL_MAX_QUESTIONS = 15;

// Kardeş alt başlıklarla örtüşen soru üretilmesin diye (kullanıcının 2026-09-08 bulduğu
// sorun) — manuel "Soru Ekle (NotebookLM)" akışındaki AYNI {other_headings} deseni
// (bkz. app/api/admin/topic-sections/prompt/route.ts).
async function buildOtherHeadingsText(supabase: Supabase, sectionId: number): Promise<string> {
  const { data: currentSection } = await supabase.from('topic_content_sections').select('topic_content_id').eq('id', sectionId).maybeSingle();
  const topicContentId = (currentSection as { topic_content_id: number } | null)?.topic_content_id;
  if (topicContentId == null) return 'Yok';

  const { data: siblingSections } = await supabase
    .from('topic_content_sections')
    .select('id, heading')
    .eq('topic_content_id', topicContentId)
    .order('order_no', { ascending: true });
  const others = ((siblingSections as { id: number; heading: string }[] | null) || []).filter((s) => s.id !== sectionId).map((s) => s.heading);
  return others.length ? others.join(', ') : 'Yok';
}

// 2. turdan itibaren (kullanıcının 2026-10-02 isteği) AI'ya alt başlığın mevcut soruları verilir
// ki aynı bilgiyi farklı kelimelerle tekrar sormasın. Soru yoksa blok boş kalır — ilk tur
// prompt'u değişmez.
const EXISTING_QUESTIONS_LIMIT = 40;
const EXISTING_QUESTION_MAX_CHARS = 220;

async function buildExistingQuestionsText(supabase: Supabase, sectionId: number): Promise<string> {
  const { data } = await withRetry(() =>
    supabase.from('questions').select('question_text, question_passages(body)').eq('section_id', sectionId).order('id', { ascending: true }).limit(EXISTING_QUESTIONS_LIMIT)
  );
  const texts = ((data as unknown as { question_text: string | null; question_passages: { body: string } | null }[] | null) || [])
    .map((q) => existingQuestionLine(q.question_text, q.question_passages?.body))
    .filter(Boolean);
  if (!texts.length) return '';
  const list = texts
    .map((t, i) => `${i + 1}. ${t.length > EXISTING_QUESTION_MAX_CHARS ? `${t.slice(0, EXISTING_QUESTION_MAX_CHARS)}…` : t}`)
    .join('\n');
  return `
Bu alt başlık için soru bankasında ZATEN şu ${texts.length} soru var. Bunları ve aynı bilgiyi farklı kelimelerle soran varyasyonlarını TEKRAR ÜRETME. Kitapta bu alt başlıkla ilgili henüz sorulmamış bilgilere, eksik kalan kazanımlara ve farklı zorluk düzeylerine odaklan. Sorulmamış yeterli bilgi kalmadıysa yukarıdaki 3-7 aralığının altına inebilirsin (en az 2 soru); tekrar eden soru üretmektense az soru üretmek daha iyidir.
Mevcut sorular:
${list}
`;
}

// sectionId null: konu geneli — konunun tüm güncel kazanımları.
async function buildSectionOutcomesText(supabase: Supabase, topicId: number, sectionId: number | null): Promise<string> {
  const { data: outcomesData } = await supabase
    .from('outcomes')
    .select('id, description, order_index, code, school_types')
    .eq('topic_id', topicId)
    .eq('is_current', true)
    .order('order_index', { ascending: true });
  const outcomeRows = (outcomesData as { id: number; description: string; order_index: number | null; code: string | null; school_types: string[] | null }[] | null) || [];

  const outcomeIds = outcomeRows.map((o) => o.id);
  const weekByOutcomeId = new Map<number, number>();
  if (outcomeIds.length) {
    const { data: weeksData } = await supabase.from('outcome_weeks').select('outcome_id, start_week').in('outcome_id', outcomeIds);
    ((weeksData as { outcome_id: number; start_week: number }[] | null) || []).forEach((w) => weekByOutcomeId.set(w.outcome_id, w.start_week));
  }
  const outcomes = sortOutcomesByWeek(outcomeRows.map((o) => ({ ...o, startWeek: weekByOutcomeId.get(o.id) ?? null })));
  const formatOutcomeLine = (o: (typeof outcomes)[number]) => {
    const badge = formatSchoolTypesBadge(o.school_types);
    return `${o.code || '?'}${badge ? ` [Yalnızca ${badge}]` : ''}) ${o.description}`;
  };

  if (sectionId == null) return outcomes.length ? outcomes.map(formatOutcomeLine).join('\n') : 'Bu konu için tanımlı kazanım bulunamadı.';
  const { data: linksData } = await supabase.from('topic_content_section_outcomes').select('outcome_id').eq('section_id', sectionId);
  const linkedOutcomeIds = ((linksData as { outcome_id: number }[] | null) || []).map((l) => l.outcome_id);
  const matchedOutcomes = linkedOutcomeIds.length ? outcomes.filter((o) => linkedOutcomeIds.includes(o.id)) : outcomes;

  return matchedOutcomes.length ? matchedOutcomes.map(formatOutcomeLine).join('\n') : 'Bu alt başlık için tanımlı kazanım bulunamadı.';
}

// Ünitenin RAG'a yüklenmiş TÜM kitap içeriği — chunk'lar sadece document_id üzerinden
// üniteye bağlı (bkz. rag_documents.unit_id), chunk'ların kendisinde unit_id yok
// (kullanıcının 2026-09-08 sohbetinde doğrulanan gerçek şema).
//
// Sorgu hatalarını (izin/RLS, geçici bağlantı sorunu vb.) "içerik yok"tan AYRI tutmak
// için burada FIRLATIYORUZ — eskiden ikisi de sessizce null'a düşüp aynı "RAG kitap
// içeriği bulunamadı" mesajını üretiyordu, bu da 2026-09-09'da gerçek bir izin/RLS
// sorununu "içerik hiç yüklenmemiş" sanıp yanlış teşhis etmemize yol açmıştı.
async function fetchUnitBookContent(supabase: Supabase, unitId: number): Promise<string | null> {
  const { data: docs, error: docsError } = await withRetry(() => supabase.from('rag_documents').select('id').eq('unit_id', unitId));
  if (docsError) throw new Error(`rag_documents sorgusu başarısız: ${docsError.message}`);
  const documentIds = ((docs as { id: number }[] | null) || []).map((d) => d.id);
  if (!documentIds.length) return null;

  const { data: chunks, error: chunksError } = await withRetry(() =>
    supabase
      .from('rag_document_chunks')
      .select('document_id, chunk_index, content')
      .in('document_id', documentIds)
      .order('document_id', { ascending: true })
      .order('chunk_index', { ascending: true })
  );
  if (chunksError) throw new Error(`rag_document_chunks sorgusu başarısız: ${chunksError.message}`);
  const chunkRows = (chunks as { document_id: number; chunk_index: number; content: string }[] | null) || [];
  if (!chunkRows.length) return null;

  return chunkRows.map((c) => c.content).join('\n\n');
}

// Bir sonraki uygun alt başlık için taslak üretir, ai_question_drafts'a 'pending' olarak
// kaydeder. Uygun alt başlık yoksa veya üretim/doğrulama başarısız olursa generated:false
// döner — çağıran (cron endpoint'i) bunu sessizce no-op olarak ele alır.
export async function generateNextAiQuestionDraft(
  supabase: Supabase,
  profile: QuestionWorkerProfile = QUESTION_WORKER_PROFILES.primary
): Promise<DraftGenerationResult> {
  const { data: eligibleRows, error: eligibleError } = await withRetry(() => supabase.rpc('find_next_ai_question_draft_section'));
  if (eligibleError) return { generated: false, reason: `Uygun alt başlık sorgusu başarısız: ${eligibleError.message}` };

  const eligible = (eligibleRows as EligibleSectionRow[] | null)?.[0];
  if (!eligible) return { generated: false, reason: 'Uygun alt başlık yok (kitabı yüklü, sorusuz, kazanımı olan bir alt başlık bulunamadı)' };

  return generateQuestionDraftForSection(supabase, eligible, profile);
}

// Tek bir alt başlığa elle soru taslağı üretmek için (scripts/generate-section-questions.ts) —
// worker'ın uygunluk sorgusunu atlar (ör. ders henüz kapalıyken yeni bir dersin şablonunu denemek).
// Taslak worker'daki gibi 'pending' kaydedilir; admin panelinden onaylanır.
export async function generateQuestionDraftForSectionId(
  supabase: Supabase,
  sectionId: number,
  profile: QuestionWorkerProfile,
  opts: SectionDraftOpts = {}
): Promise<DraftGenerationResult> {
  const { data } = await supabase
    .from('topic_content_sections')
    .select('id, heading, topic_contents!inner(topic_id, topics!inner(id, title, unit_id, units!inner(id, title, lesson_id, grade_id, lessons!inner(name), grades!inner(name))))')
    .eq('id', sectionId)
    .maybeSingle();
  const one = <T,>(v: T | T[]): T => (Array.isArray(v) ? v[0] : v);
  type Row = { id: number; heading: string; topic_contents: { topics: { id: number; title: string; unit_id: number; units: { id: number; title: string; lesson_id: number; grade_id: number; lessons: { name: string }; grades: { name: string } } } } };
  const row = data as unknown as Row | null;
  if (!row) return { generated: false, reason: `Alt başlık ${sectionId} bulunamadı` };
  const topic = one(one(row.topic_contents).topics);
  const unit = one(topic.units);
  return generateQuestionDraftForSection(
    supabase,
    {
      section_id: row.id,
      topic_id: topic.id,
      unit_id: unit.id,
      lesson_id: unit.lesson_id,
      grade_id: unit.grade_id,
      grade_name: one(unit.grades).name,
      lesson_name: one(unit.lessons).name,
      unit_title: unit.title,
      topic_title: topic.title,
      section_heading: row.heading,
      round_no: 0,
    },
    profile,
    opts
  );
}

// Parti modu (batchDraftId): konu partisinin kaptığı 'generating' satırı 'batched' olarak doldurulur,
// AI kontrolü HER derste zorunlu (admin onayı yok — bkz. topicQuestionBatch.ts).
interface SectionDraftOpts {
  dryRun?: boolean;
  batchDraftId?: number;
}

type ValidateMeta = {
  draftId?: number | null;
  topicId: number;
  sectionId: number | null;
  batchRound?: number | null;
  stage: 'generate' | 'review' | 'topic_generate' | 'topic_review';
  aiModel: string;
  emptyPrefix: string;
};

async function validateAndLogQuestions(
  supabase: Supabase,
  raw: unknown,
  maxQuestions: number,
  meta: ValidateMeta
): Promise<{ ok: true; validRaw: unknown[] } | { ok: false; reason: string }> {
  const res = parseQuestionsDetailed(raw, maxQuestions);
  if (res.rejected.length > 0) {
    try {
      await supabase.from('ai_invalid_questions').insert(
        res.rejected.map((r) => ({
          draft_id: meta.draftId ?? null,
          topic_id: meta.topicId,
          section_id: meta.sectionId,
          batch_round: meta.batchRound ?? null,
          stage: meta.stage,
          ai_model: meta.aiModel,
          reason: r.reason.slice(0, 500),
          raw_question: r.raw && typeof r.raw === 'object' ? r.raw : { value: r.raw ?? null },
        }))
      );
    } catch {
      // Hatalı soru loglama hatası ana üretimi durdurmamalı.
    }
  }
  if (!res.validRaw.length) {
    const detail = res.fatalReason ?? res.rejected.slice(0, 3).map((r) => `${r.index + 1}. soru: ${r.reason}`).join('; ');
    return { ok: false, reason: detail ? `${meta.emptyPrefix} (${detail})`.slice(0, 500) : meta.emptyPrefix };
  }
  return { ok: true, validRaw: res.validRaw };
}

async function generateQuestionDraftForSection(
  supabase: Supabase,
  eligible: EligibleSectionRow,
  profile: QuestionWorkerProfile,
  opts: SectionDraftOpts = {}
): Promise<DraftGenerationResult> {
  const { data: lessonRow } = await supabase.from('lessons').select('slug').eq('id', eligible.lesson_id).maybeSingle();
  const lessonTemplate = LESSON_QUESTION_TEMPLATES[(lessonRow as { slug: string | null } | null)?.slug ?? ''];

  let bookContent: string | null;
  try {
    // Türkçe: temanın metninden yalnız bu konunun bölümü (bkz. topicBookSection.ts).
    const rawBook = lessonTemplate ? await fetchUnitBookRawText(supabase, eligible.unit_id) : null;
    bookContent = rawBook ? extractTopicBookSection(rawBook, eligible.topic_title).text : await fetchUnitBookContent(supabase, eligible.unit_id);
  } catch (e) {
    return { generated: false, reason: `Ünite ${eligible.unit_id} kitap içeriği sorgusu hata verdi: ${e instanceof Error ? e.message : String(e)}` };
  }
  if (!bookContent) return { generated: false, reason: `Ünite ${eligible.unit_id} için RAG kitap içeriği bulunamadı (belge/chunk yok)` };

  const [sectionOutcomesText, otherHeadingsText, existingQuestionsText] = await Promise.all([
    buildSectionOutcomesText(supabase, eligible.topic_id, eligible.section_id),
    buildOtherHeadingsText(supabase, eligible.section_id),
    buildExistingQuestionsText(supabase, eligible.section_id),
  ]);

  const topicGoalsText = lessonTemplate ? formatContentGoals(await fetchTopicContentGoals(supabase, eligible.topic_id)) : '';

  const svgQuestionInstructions = await readFile(path.join(process.cwd(), 'app', 'prompt', '_svg-question-fragment.md'), 'utf8');
  const svgBlock = svgQuestionInstructions.replaceAll('{svg_lesson_guidance}', buildSvgLessonGuidance(eligible.lesson_name));

  const promptDir = path.join(process.cwd(), 'app', 'prompt');
  const template = await readFile(path.join(promptDir, lessonTemplate?.questions ?? '17-section-questions-rag.md'), 'utf8');
  const passageGuidance = await readPassageGuidance(promptDir, lessonTemplate);
  const prompt = template
    .replaceAll('{grade}', eligible.grade_name)
    .replaceAll('{lesson}', eligible.lesson_name)
    .replaceAll('{unit}', eligible.unit_title)
    .replaceAll('{topic}', eligible.topic_title)
    .replaceAll('{heading}', eligible.section_heading)
    .replaceAll('{section_outcomes}', sectionOutcomesText)
    .replaceAll('{topic_goals}', topicGoalsText)
    .replaceAll('{other_headings}', otherHeadingsText)
    .replaceAll('{existing_questions}', existingQuestionsText)
    .replaceAll('{book_content}', bookContent)
    .replaceAll('{math_notation_guidance}', buildMathNotationGuidance(eligible.lesson_name))
    .replaceAll('{test_question_quality_rules}', buildTestQuestionQualityRules(eligible.lesson_name))
    .replaceAll('{passage_guidance}', passageGuidance)
    .replaceAll('{svg_question_instructions}', svgBlock);

  if (opts.dryRun) return { generated: false, reason: 'dry-run', sectionId: eligible.section_id, prompt };

  // Önceki çalışmada denetimi yarıda kalan taslak varsa üretim atlanır (yalnız parti modunda).
  const stepKey = opts.batchDraftId != null ? await batchStepKey(supabase, opts.batchDraftId) : null;
  const cached = await loadUnreviewed(supabase, stepKey);
  let raw: unknown;
  let usedModel: string;
  if (cached) {
    raw = { questions: cached.questions };
    usedModel = cached.model;
  } else {
    try {
      ({ data: raw, model: usedModel } = await generateQuestionsJson(prompt, profile));
    } catch (e) {
      return { generated: false, reason: `Gemini çağrısı başarısız: ${e instanceof Error ? e.message : String(e)}` };
    }
  }

  const aiModel = prettyModelName(usedModel);
  const genCheck = await validateAndLogQuestions(supabase, raw, 7, {
    draftId: opts.batchDraftId ?? null,
    topicId: eligible.topic_id,
    sectionId: eligible.section_id,
    batchRound: eligible.round_no || null,
    stage: 'generate',
    aiModel,
    emptyPrefix: 'Gemini çıktısı beklenen JSON şemasına uymadı',
  });
  if (!genCheck.ok) return { generated: false, reason: genCheck.reason };
  let questionsPayload = genCheck.validRaw;

  let reviewCorrections: DraftGenerationResult['reviewCorrections'];
  const reviewFile = lessonTemplate?.review ?? (opts.batchDraftId != null ? GENERIC_REVIEW_TEMPLATE : null);
  if (reviewFile) {
    const reviewTemplate = await readFile(path.join(promptDir, reviewFile), 'utf8');
    const reviewPrompt = reviewTemplate
      .replaceAll('{grade}', eligible.grade_name)
      .replaceAll('{lesson}', eligible.lesson_name)
      .replaceAll('{unit}', eligible.unit_title)
      .replaceAll('{topic}', eligible.topic_title)
      .replaceAll('{heading}', eligible.section_heading)
      .replaceAll('{section_outcomes}', sectionOutcomesText)
      .replaceAll('{topic_goals}', topicGoalsText)
      .replaceAll('{book_content}', bookContent)
      .replaceAll('{draft_json}', JSON.stringify(questionsPayload, null, 1));
    let reviewRaw: unknown;
    try {
      ({ data: reviewRaw } = await generateQuestionsJson(reviewPrompt, profile));
    } catch (e) {
      const kept = await saveUnreviewed(supabase, stepKey, questionsPayload, usedModel);
      return { generated: false, reason: `Doğrulama çağrısı başarısız, taslak ${kept ? 'saklandı (sonraki çalışmada yalnız denetlenecek)' : 'kaydedilmedi'}: ${e instanceof Error ? e.message : String(e)}` };
    }
    // Denetim döndü: saklı taslak işini gördü. Bütün sorular elendiyse taslak bilerek saklanmaz (yeniden üretilmeli).
    await clearUnreviewed(supabase, stepKey);
    const reviewCheck = await validateAndLogQuestions(supabase, reviewRaw, 7, {
      draftId: opts.batchDraftId ?? null,
      topicId: eligible.topic_id,
      sectionId: eligible.section_id,
      batchRound: eligible.round_no || null,
      stage: 'review',
      aiModel,
      emptyPrefix: 'Doğrulama çıktısı beklenen JSON şemasına uymadı (ya da tüm sorular elendi), taslak kaydedilmedi',
    });
    if (!reviewCheck.ok) return { generated: false, reason: reviewCheck.reason };
    questionsPayload = reviewCheck.validRaw;
    const corrections = (reviewRaw as { corrections?: unknown }).corrections;
    reviewCorrections = Array.isArray(corrections)
      ? corrections
          .filter((c): c is Record<string, unknown> => !!c && typeof c === 'object')
          .map((c) => ({ question: String(c.question ?? ''), issue: String(c.issue ?? ''), fix: String(c.fix ?? '') }))
      : [];
  }

  if (opts.batchDraftId != null) {
    const saved = await saveBatchDraft(supabase, opts.batchDraftId, aiModel, questionsPayload);
    if (!saved.ok) return { generated: false, reason: saved.reason };
    return { generated: true, draftId: opts.batchDraftId, sectionId: eligible.section_id, reviewCorrections };
  }

  const { data: draftRow, error: insertError } = await supabase
    .from('ai_question_drafts')
    .insert({
      section_id: eligible.section_id,
      topic_id: eligible.topic_id,
      unit_id: eligible.unit_id,
      lesson_id: eligible.lesson_id,
      grade_id: eligible.grade_id,
      ai_model: aiModel,
      questions: questionsPayload,
      status: 'pending',
    })
    .select('id')
    .single();

  // Aynı dakikada başka bir soru worker'ı aynı alt başlığı seçip önce kaydettiyse
  // uq_ai_question_drafts_one_pending_per_section ihlali — çift taslak yerine sessizce çık.
  if (insertError?.code === '23505') {
    return { generated: false, reason: `Alt başlık ${eligible.section_id} için başka bir worker taslak üretti (çakışma)` };
  }
  if (insertError || !draftRow) return { generated: false, reason: `Taslak kaydedilemedi: ${insertError?.message}` };

  return { generated: true, draftId: (draftRow as { id: number }).id, sectionId: eligible.section_id, reviewCorrections };
}

// Denetim bekleyen taslak (supabase/migrations/ai_question_unreviewed_drafts.sql): denetim çağrısı hata verirse
// üretilen taslak saklanır, aynı parti adımı tekrar geldiğinde üretim atlanıp yalnız denetlenir (Gemini kotası boşa
// gitmesin). Yalnız parti modunda (batchDraftId); anahtar = konu + tur + alt başlık (konu geneli 0). 2 günden eski
// saklı taslak kullanılmaz (kitap/mevcut sorular değişmiş olabilir).
type StepKey = { batch_topic_id: number; batch_round: number; section_key: number };
const UNREVIEWED_MAX_AGE_MS = 2 * 24 * 3600 * 1000;

async function batchStepKey(supabase: Supabase, draftId: number): Promise<StepKey | null> {
  const { data } = await supabase.from('ai_question_drafts').select('batch_topic_id, batch_round, section_id').eq('id', draftId).maybeSingle();
  const row = data as { batch_topic_id: number | null; batch_round: number | null; section_id: number | null } | null;
  if (!row?.batch_topic_id || row.batch_round == null) return null;
  return { batch_topic_id: row.batch_topic_id, batch_round: row.batch_round, section_key: row.section_id ?? 0 };
}

async function loadUnreviewed(supabase: Supabase, key: StepKey | null): Promise<{ questions: unknown[]; model: string } | null> {
  if (!key) return null;
  const { data } = await supabase.from('ai_question_unreviewed_drafts').select('questions, ai_model, created_at').match(key).maybeSingle();
  const row = data as { questions: unknown[]; ai_model: string; created_at: string } | null;
  if (!row || Date.now() - Date.parse(row.created_at) > UNREVIEWED_MAX_AGE_MS || !Array.isArray(row.questions)) return null;
  return { questions: row.questions, model: row.ai_model };
}

async function saveUnreviewed(supabase: Supabase, key: StepKey | null, questions: unknown[], model: string): Promise<boolean> {
  if (!key) return false;
  const { error } = await supabase.from('ai_question_unreviewed_drafts').upsert({ ...key, questions, ai_model: model, created_at: new Date().toISOString() });
  return !error;
}

async function clearUnreviewed(supabase: Supabase, key: StepKey | null) {
  if (key) await supabase.from('ai_question_unreviewed_drafts').delete().match(key);
}

// Konu partisinin kaptığı satırı doldurur. Yalnız hâlâ 'generating' ise — zaman aşımıyla 'failed'
// sayılmış bir satıra geç gelen sonuç yazılmasın.
async function saveBatchDraft(supabase: Supabase, draftId: number, aiModel: string, questions: unknown[]): Promise<{ ok: true } | { ok: false; reason: string }> {
  const { data, error } = await supabase
    .from('ai_question_drafts')
    .update({ status: 'batched', ai_model: aiModel, questions, fail_reason: null })
    .eq('id', draftId)
    .eq('status', 'generating')
    .select('id');
  if (error) return { ok: false, reason: `Parti taslağı kaydedilemedi: ${error.message}` };
  if (!data?.length) return { ok: false, reason: `Parti taslağı ${draftId} artık 'generating' değil (zaman aşımı)` };
  return { ok: true };
}

// Parti modunda bir alt başlık: kapılan taslak satırına üretir (AI kontrolü dahil).
export async function generateBatchSectionDraft(supabase: Supabase, sectionId: number, draftId: number, profile: QuestionWorkerProfile): Promise<DraftGenerationResult> {
  return generateQuestionDraftForSectionId(supabase, sectionId, profile, { batchDraftId: draftId });
}

// Parti modunda konu geneli 10-15 sentez sorusu (38-topic-general-questions-rag.md) + AI kontrolü.
// Aynı partide henüz yayınlanmamış alt başlık taslaklarının soruları da "mevcut sorular"a eklenir
// ki konu geneli onları tekrar etmesin.
export async function generateBatchTopicDraft(supabase: Supabase, topicId: number, draftId: number, profile: QuestionWorkerProfile): Promise<DraftGenerationResult> {
  const one = <T,>(v: T | T[]): T => (Array.isArray(v) ? v[0] : v);
  const { data: topicData } = await supabase
    .from('topics')
    .select('id, title, unit_id, units!inner(id, title, lesson_id, grade_id, lessons!inner(name, slug), grades!inner(name))')
    .eq('id', topicId)
    .maybeSingle();
  type TopicRow = { id: number; title: string; units: { id: number; title: string; lesson_id: number; grade_id: number; lessons: { name: string; slug: string | null }; grades: { name: string } } };
  const topic = topicData as unknown as TopicRow | null;
  if (!topic) return { generated: false, reason: `Konu ${topicId} bulunamadı` };
  const unit = one(topic.units);
  const lesson = one(unit.lessons);
  const gradeName = one(unit.grades).name;
  const lessonTemplate = LESSON_QUESTION_TEMPLATES[lesson.slug ?? ''];

  let bookContent: string | null;
  try {
    const rawBook = lessonTemplate ? await fetchUnitBookRawText(supabase, unit.id) : null;
    bookContent = rawBook ? extractTopicBookSection(rawBook, topic.title).text : await fetchUnitBookContent(supabase, unit.id);
  } catch (e) {
    return { generated: false, reason: `Ünite ${unit.id} kitap içeriği sorgusu hata verdi: ${e instanceof Error ? e.message : String(e)}` };
  }
  if (!bookContent) return { generated: false, reason: `Ünite ${unit.id} için RAG kitap içeriği bulunamadı` };

  const [{ data: sectionRows }, { data: topicQuestionRows }, { data: batchDraftRows }, topicOutcomesText] = await Promise.all([
    supabase.from('topic_content_sections').select('heading, order_no, topic_contents!inner(topic_id)').eq('topic_contents.topic_id', topicId).order('order_no', { ascending: true }),
    supabase.from('questions').select('question_text, question_passages(body)').eq('topic_id', topicId).order('id', { ascending: true }).limit(EXISTING_QUESTIONS_LIMIT),
    supabase.from('ai_question_drafts').select('questions').eq('batch_topic_id', topicId).eq('status', 'batched'),
    buildSectionOutcomesText(supabase, topicId, null),
  ]);
  const headings = ((sectionRows as { heading: string }[] | null) || []).map((r) => r.heading);
  const batchTexts = ((batchDraftRows as { questions: { question_text?: unknown; passage?: unknown }[] }[] | null) || []).flatMap((d) =>
    (Array.isArray(d.questions) ? d.questions : []).map((q) =>
      existingQuestionLine(typeof q?.question_text === 'string' ? q.question_text : '', typeof q?.passage === 'string' ? q.passage : null)
    )
  );
  const topicTexts = ((topicQuestionRows as unknown as { question_text: string | null; question_passages: { body: string } | null }[] | null) || []).map((q) =>
    existingQuestionLine(q.question_text, q.question_passages?.body)
  );
  const existingTexts = [...topicTexts, ...batchTexts].filter(Boolean);
  const existingQuestionsText = existingTexts.length
    ? `\nBu konu için ZATEN şu ${existingTexts.length} soru var (alt başlık soruları). Bunları ve aynı bilgiyi farklı kelimelerle soran varyasyonlarını TEKRAR ÜRETME:\n${existingTexts
        .map((t, i) => `${i + 1}. ${t.length > EXISTING_QUESTION_MAX_CHARS ? `${t.slice(0, EXISTING_QUESTION_MAX_CHARS)}…` : t}`)
        .join('\n')}\n`
    : '';

  const promptDir = path.join(process.cwd(), 'app', 'prompt');
  const svgFragment = await readFile(path.join(promptDir, '_svg-question-fragment.md'), 'utf8');
  const svgBlock = svgFragment.replaceAll('{svg_lesson_guidance}', buildSvgLessonGuidance(lesson.name));
  const passageGuidance = await readPassageGuidance(promptDir, lessonTemplate);
  const fill = (tpl: string) =>
    tpl
      .replaceAll('{grade}', gradeName)
      .replaceAll('{lesson}', lesson.name)
      .replaceAll('{unit}', unit.title)
      .replaceAll('{topic}', topic.title)
      .replaceAll('{section_headings}', headings.length ? headings.join(', ') : 'Yok')
      .replaceAll('{topic_outcomes}', topicOutcomesText)
      .replaceAll('{existing_questions}', existingQuestionsText)
      .replaceAll('{book_content}', bookContent!)
      .replaceAll('{math_notation_guidance}', buildMathNotationGuidance(lesson.name))
      .replaceAll('{test_question_quality_rules}', buildTestQuestionQualityRules(lesson.name))
      .replaceAll('{passage_guidance}', passageGuidance)
      .replaceAll('{svg_question_instructions}', svgBlock);
  const prompt = fill(await readFile(path.join(promptDir, TOPIC_GENERAL_TEMPLATE), 'utf8'));

  const stepKey = await batchStepKey(supabase, draftId);
  const cached = await loadUnreviewed(supabase, stepKey);
  let raw: unknown;
  let usedModel: string;
  if (cached) {
    raw = { questions: cached.questions };
    usedModel = cached.model;
  } else {
    try {
      ({ data: raw, model: usedModel } = await generateQuestionsJson(prompt, profile));
    } catch (e) {
      return { generated: false, reason: `Gemini çağrısı başarısız: ${e instanceof Error ? e.message : String(e)}` };
    }
  }
  const aiModel = prettyModelName(usedModel);
  const genCheck = await validateAndLogQuestions(supabase, raw, TOPIC_GENERAL_MAX_QUESTIONS, {
    draftId,
    topicId,
    sectionId: null,
    stage: 'topic_generate',
    aiModel,
    emptyPrefix: 'Konu geneli çıktısı beklenen JSON şemasına uymadı',
  });
  if (!genCheck.ok) return { generated: false, reason: genCheck.reason };

  const reviewTemplate = await readFile(path.join(promptDir, lessonTemplate?.review ?? GENERIC_REVIEW_TEMPLATE), 'utf8');
  const reviewPrompt = fill(reviewTemplate)
    .replaceAll('{heading}', 'Konu geneli (tüm alt başlıklar)')
    .replaceAll('{section_outcomes}', topicOutcomesText)
    .replaceAll('{topic_goals}', '')
    .replaceAll('{draft_json}', JSON.stringify(genCheck.validRaw, null, 1));
  let reviewRaw: unknown;
  try {
    ({ data: reviewRaw } = await generateQuestionsJson(reviewPrompt, profile));
  } catch (e) {
    const kept = await saveUnreviewed(supabase, stepKey, genCheck.validRaw, usedModel);
    return { generated: false, reason: `Konu geneli doğrulama çağrısı başarısız, taslak ${kept ? 'saklandı (sonraki çalışmada yalnız denetlenecek)' : 'kaydedilmedi'}: ${e instanceof Error ? e.message : String(e)}` };
  }
  await clearUnreviewed(supabase, stepKey);
  const reviewCheck = await validateAndLogQuestions(supabase, reviewRaw, TOPIC_GENERAL_MAX_QUESTIONS, {
    draftId,
    topicId,
    sectionId: null,
    stage: 'topic_review',
    aiModel,
    emptyPrefix: 'Konu geneli doğrulama çıktısı şemaya uymadı (ya da tüm sorular elendi)',
  });
  if (!reviewCheck.ok) return { generated: false, reason: reviewCheck.reason };

  const saved = await saveBatchDraft(supabase, draftId, aiModel, reviewCheck.validRaw);
  if (!saved.ok) return { generated: false, reason: saved.reason };
  return { generated: true, draftId };
}
