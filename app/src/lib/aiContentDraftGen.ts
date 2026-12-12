import { readFile } from 'fs/promises';
import path from 'path';
import type { SupabaseClient } from '@supabase/supabase-js';
import { attachLearningOutcomeCodes, buildOutcomeKeys, sortOutcomesByWeek } from '@/app/src/lib/outcomeCodes';
import { formatSchoolTypesBadge } from '@/app/src/lib/highSchoolType';
import { computeUnitTopicPacing, buildPacingGuidance } from '@/app/src/lib/topicPacing';
import { fetchTeacherGuideGuidance } from '@/app/src/lib/teacherGuide/teacherGuideGuidance';
import { generateTopicContentJson } from '@/app/src/lib/geminiContentGen';
import { contentModelLabel, type ContentWorkerProfile } from '@/app/src/lib/contentWorkerProfiles';
import { publishTopicContent } from '@/app/src/lib/publishTopicContent';
import { normalizeHighlights, type IncomingHighlight } from '@/app/src/lib/topicContentHighlights';
import { extractTopicBookSection, fetchTopicContentGoals, fetchUnitBookRawText, formatContentGoals } from '@/app/src/lib/topicBookSection';
import { buildRecapCardRules } from '@/app/src/lib/recapCardRules';
import { normalizeRecapCard, type RecapCard } from '@/app/src/lib/recapCards';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supabase = SupabaseClient<any, any, any>;

type EligibleTopicRow = { topic_id: number; unit_id: number; lesson_id: number; grade_id: number; source_kind: 'synthesis' | 'book' };

export interface ContentDraftGenerationResult {
  generated: boolean;
  reason?: string;
  // Üretilecek konu kalmadı — worker bu saati hap bilgi kartı geri doldurmaya verir (bkz. generate-topic-content route).
  idle?: boolean;
  draftId?: number;
  topicId?: number;
  // Yalnız dryRun'da dolu: Gemini'ye gidecek tam prompt.
  prompt?: string;
  // İki aşamalı derslerde (Türkçe) doğrulama geçişinin yaptığı düzeltmeler.
  reviewCorrections?: ReviewCorrection[];
}

type ReviewCorrection = { field: string; issue: string; fix: string };

type DraftSection = {
  heading: string;
  order_no: number;
  matched_outcome_codes: string[];
  explanation_markdown: string;
  activity_prompt_markdown: string | null;
  activity_example_markdown: string | null;
  review_summary: string | null;
  // Hap bilgi kartı aynı çağrıda (2026-10-24); model atlarsa null — worker boştayken geri doldurma tamamlar.
  recap_card: RecapCard | null;
};

type DraftPayload = {
  cover: { subtitle?: string; highlights?: IncomingHighlight[] } | null;
  sections: DraftSection[];
  summary_markdown: string | null;
  discussion_prompt_markdown: string | null;
};

// full_from_synthesis akışının çıktısı artık otomatik yayınlanıyor (kullanıcının
// 2026-09-24 isteği: "evet otomatik yayınlansın") — burada sadece yayına gitmeye YETECEK
// kadar şema doğrulaması var (publishTopicContent zaten kendi tarafında tekrar temizliyor).
function parseContentDraft(raw: unknown): DraftPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const sectionsRaw = obj.sections;
  if (!Array.isArray(sectionsRaw) || !sectionsRaw.length) return null;

  const sections: DraftSection[] = [];
  for (const s of sectionsRaw) {
    if (!s || typeof s !== 'object') return null;
    const row = s as Record<string, unknown>;
    const heading = typeof row.heading === 'string' ? row.heading.trim() : '';
    const explanation = typeof row.explanation_markdown === 'string' ? row.explanation_markdown.trim() : '';
    if (!heading || !explanation) return null;
    sections.push({
      heading,
      order_no: typeof row.order_no === 'number' ? row.order_no : sections.length,
      matched_outcome_codes: Array.isArray(row.matched_outcome_codes)
        ? row.matched_outcome_codes.filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
        : [],
      explanation_markdown: explanation,
      activity_prompt_markdown: typeof row.activity_prompt_markdown === 'string' ? row.activity_prompt_markdown.trim() || null : null,
      activity_example_markdown: typeof row.activity_example_markdown === 'string' ? row.activity_example_markdown.trim() || null : null,
      review_summary: typeof row.review_summary === 'string' ? row.review_summary.trim() || null : null,
      recap_card: normalizeRecapCard(row.recap_card),
    });
  }

  // cover.highlights: anahtar kavramlar artık ders notuyla AYNI çağrıda üretiliyor
  // (kullanıcının 2026-09-25 kararı). publishTopicContent bunu zaten kabul ediyor, sadece
  // buradan geçirilmesi gerekiyordu. Model atlarsa :51 worker'ı emniyet ağı olarak dolduruyor.
  const coverObj = obj.cover && typeof obj.cover === 'object' ? (obj.cover as Record<string, unknown>) : null;
  const coverSubtitle = typeof coverObj?.subtitle === 'string' ? coverObj.subtitle.trim() : '';
  const coverHighlights = normalizeHighlights(Array.isArray(coverObj?.highlights) ? (coverObj.highlights as IncomingHighlight[]) : []);
  const cover = coverSubtitle || coverHighlights.length
    ? {
        ...(coverSubtitle ? { subtitle: coverSubtitle } : {}),
        ...(coverHighlights.length ? { highlights: coverHighlights } : {}),
      }
    : null;

  return {
    cover,
    sections,
    summary_markdown: typeof obj.summary_markdown === 'string' ? obj.summary_markdown.trim() || null : null,
    discussion_prompt_markdown: typeof obj.discussion_prompt_markdown === 'string' ? obj.discussion_prompt_markdown.trim() || null : null,
  };
}

// Soru üretme worker'ının (aiQuestionDraftGen.ts) kullandığı AYNI kaynak: kitap yüklenmiş
// bir ünitenin TÜM chunk'ları — konu-bazlı değil ünite-bazlı, çünkü rag_document_chunks
// konuya değil üniteye bağlı. Prompt, modele "sadece bu konuyla ilgili kısmı bul" diyor.
// AI kaynak taslakları (ai_generated) da unit_id taşır ama kitap DEĞİL — onlar yalnız
// sentez → tekilleştirme yolundan içeriğe girer (bkz. rag_unit_ready_gate.sql).
export async function fetchUnitBookContent(supabase: Supabase, unitId: number): Promise<string | null> {
  const { data: docs } = await supabase.from('rag_documents').select('id').eq('unit_id', unitId).neq('source', 'ai_generated');
  const documentIds = ((docs as { id: number }[] | null) || []).map((d) => d.id);
  if (!documentIds.length) return null;

  const { data: chunks } = await supabase
    .from('rag_document_chunks')
    .select('content')
    .in('document_id', documentIds)
    .order('document_id', { ascending: true })
    .order('chunk_index', { ascending: true });
  const chunkRows = (chunks as { content: string }[] | null) || [];
  if (!chunkRows.length) return null;

  return chunkRows.map((c) => c.content).join('\n\n');
}

export async function generateNextAiContentDraft(
  supabase: Supabase,
  profile: ContentWorkerProfile
): Promise<ContentDraftGenerationResult> {
  const { data: eligibleRows, error: eligibleError } = await supabase.rpc('find_next_ai_content_draft_topic');
  if (eligibleError) return { generated: false, reason: `Uygun konu sorgusu başarısız: ${eligibleError.message}` };

  const eligible = (eligibleRows as EligibleTopicRow[] | null)?.[0];
  if (!eligible) return { generated: false, idle: true, reason: 'Uygun konu yok (RAG sentezi veya kitabı hazır, alt başlığı hiç yok, kazanım kodları tam olan bir konu bulunamadı)' };

  return generateContentDraftForTopic(supabase, eligible, profile);
}

// Tek bir konuyu elle üretmek için (scripts/generate-topic-content.ts) — worker'ın uygunluk
// sorgusunu atlar (ör. ders henüz kapalıyken yeni bir dersin şablonunu denemek), kaynağı aynı
// öncelikle seçer: konu sentezi varsa o, yoksa ünitenin kitabı.
export async function generateContentDraftForTopicId(
  supabase: Supabase,
  topicId: number,
  profile: ContentWorkerProfile,
  opts: { dryRun?: boolean } = {}
): Promise<ContentDraftGenerationResult> {
  const { data: topic } = await supabase
    .from('topics')
    .select('id, unit_id, units!inner(lesson_id, grade_id, rag_dedup_checked_at)')
    .eq('id', topicId)
    .maybeSingle();
  const row = topic as { id: number; unit_id: number; units: { lesson_id: number; grade_id: number; rag_dedup_checked_at: string | null } | { lesson_id: number; grade_id: number; rag_dedup_checked_at: string | null }[] } | null;
  if (!row) return { generated: false, reason: `Konu ${topicId} bulunamadı` };
  const unit = Array.isArray(row.units) ? row.units[0] : row.units;
  const { count: synthesisCount } = await supabase
    .from('rag_documents')
    .select('id', { count: 'exact', head: true })
    .eq('topic_id', topicId)
    .eq('source', 'ai_generated')
    .eq('is_synthesis', true);
  return generateContentDraftForTopic(
    supabase,
    {
      topic_id: row.id,
      unit_id: row.unit_id,
      lesson_id: unit.lesson_id,
      grade_id: unit.grade_id,
      source_kind: synthesisCount && unit.rag_dedup_checked_at ? 'synthesis' : 'book',
    },
    profile,
    opts
  );
}

// Derse özel tam konu şablonu (ders slug'ı → app/prompt dosyası). Türkçe'de konular beceri değil
// dil bilgisi/anlam bilgisi başlıkları (bkz. scripts/import-turkce-6.ts) ve anlatım kural → örnek
// cümle → sık hata düzeninde. Ünitenin (temanın) ders kitabı RAG'de yoksa üretim yapılmaz.
//
// review: iki aşamalı üretim (kullanıcının 2026-10-03 onayı). Türkçe'de konu yazım/noktalama/
// dil bilgisi olduğu için tek geçişte kalan küçük hatalar (yanlış genelleme, etkinlik cevabında
// eksik virgül, "başüstüne" gibi yazım) kabul edilemiyor; ikinci bir çağrı taslağı kitap + TDK'ye
// göre denetleyip düzeltir. Doğrulama başarısız olursa içerik YAYINLANMAZ.
const LESSON_CONTENT_TEMPLATES: Record<string, { content: string; review?: string }> = {
  turkce: { content: '33-turkce-full-topic.md', review: '34-turkce-content-review.md' },
};

function parseReviewCorrections(raw: unknown): ReviewCorrection[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c): c is Record<string, unknown> => !!c && typeof c === 'object')
    .map((c) => ({ field: String(c.field ?? ''), issue: String(c.issue ?? ''), fix: String(c.fix ?? '') }));
}

async function generateContentDraftForTopic(
  supabase: Supabase,
  eligible: EligibleTopicRow,
  profile: ContentWorkerProfile,
  opts: { dryRun?: boolean } = {}
): Promise<ContentDraftGenerationResult> {
  const [{ data: topicRow }, { data: unitRow }, { data: lessonRow }, { data: gradeRow }] = await Promise.all([
    supabase.from('topics').select('id, title').eq('id', eligible.topic_id).maybeSingle(),
    supabase.from('units').select('id, title').eq('id', eligible.unit_id).maybeSingle(),
    supabase.from('lessons').select('id, name, slug').eq('id', eligible.lesson_id).maybeSingle(),
    supabase.from('grades').select('id, name').eq('id', eligible.grade_id).maybeSingle(),
  ]);
  if (!topicRow || !unitRow || !lessonRow || !gradeRow) {
    return { generated: false, reason: 'Konu/ünite/ders/sınıf kaydı okunamadı' };
  }
  const lessonTemplate = LESSON_CONTENT_TEMPLATES[(lessonRow as { slug: string | null }).slug ?? ''];

  let sourceText = '';
  let topicGoals: string[] = [];
  if (lessonTemplate) {
    // Kitap yüklenmeden üretim YOK (kullanıcının 2026-10-03 kararı): model kendi bilgisinden
    // konu anlatımı yazmasın, kapsam ve seviye her zaman temanın ders kitabından gelsin.
    const bookText = (await fetchUnitBookRawText(supabase, eligible.unit_id)) || (await fetchUnitBookContent(supabase, eligible.unit_id)) || '';
    if (!bookText) return { generated: false, reason: `Ünite ${eligible.unit_id} için RAG'e ders kitabı yüklenmemiş — içerik üretilmedi` };
    sourceText = extractTopicBookSection(bookText, topicRow.title).text;
    topicGoals = await fetchTopicContentGoals(supabase, topicRow.id);
    if (!topicGoals.length) return { generated: false, reason: `Konu ${topicRow.id} için içerik hedefi (topics.content_goals) yok — içerik üretilmedi` };
  } else if (eligible.source_kind === 'synthesis') {
    const { data: synthesisDoc } = await supabase
      .from('rag_documents')
      .select('raw_text')
      .eq('topic_id', eligible.topic_id)
      .eq('source', 'ai_generated')
      .eq('is_synthesis', true)
      .maybeSingle();
    sourceText = ((synthesisDoc as { raw_text: string | null } | null)?.raw_text || '').trim();
    if (!sourceText) return { generated: false, reason: `Konu ${eligible.topic_id} için sentez metni bulunamadı` };
  } else {
    sourceText = (await fetchUnitBookContent(supabase, eligible.unit_id)) || '';
    if (!sourceText) return { generated: false, reason: `Ünite ${eligible.unit_id} için RAG kitap içeriği bulunamadı (belge/chunk yok)` };
  }

  const { data: outcomeRows } = await supabase
    .from('outcomes')
    .select('id, description, order_index, code, learning_outcome_id, school_types')
    .eq('topic_id', eligible.topic_id)
    .eq('is_current', true)
    .order('order_index', { ascending: true });
  const outcomes = await attachLearningOutcomeCodes(supabase, outcomeRows || []);
  const outcomeKeys = buildOutcomeKeys(outcomes);
  const outcomeIds = outcomes.map((o: { id: number }) => o.id);
  const { data: weeksData } = outcomeIds.length
    ? await supabase.from('outcome_weeks').select('outcome_id, start_week').in('outcome_id', outcomeIds)
    : { data: [] as { outcome_id: number; start_week: number }[] };
  const weekByOutcomeId = new Map<number, number>();
  (weeksData || []).forEach((w: { outcome_id: number; start_week: number }) => weekByOutcomeId.set(w.outcome_id, w.start_week));
  const sortedOutcomes = sortOutcomesByWeek(
    outcomes.map((o: { id: number; description: string; order_index: number | null; code: string | null; school_types?: string[] | null }) => ({
      ...o,
      startWeek: weekByOutcomeId.get(o.id) ?? null,
    }))
  );
  const outcomesText = sortedOutcomes.length
    ? sortedOutcomes
        .map((o: { id: number; description: string; school_types?: string[] | null }) => {
          const badge = formatSchoolTypesBadge(o.school_types);
          return `${outcomeKeys.get(o.id)}${badge ? ` [Yalnızca ${badge}]` : ''}) ${o.description}`;
        })
        .join('\n')
    : 'Bu konu için tanımlı kazanım bulunamadı.';

  const pacingMap = await computeUnitTopicPacing(supabase, unitRow.id, eligible.lesson_id, eligible.grade_id);
  const pacingGuidance = buildPacingGuidance(pacingMap.get(topicRow.id), 'content');
  const teacherGuideGuidance = await fetchTeacherGuideGuidance(supabase, topicRow.id);

  const templateFile = lessonTemplate?.content ?? (eligible.source_kind === 'synthesis' ? '20-rag-synthesis-full-topic.md' : '31-rag-book-full-topic.md');
  const sourcePlaceholder = lessonTemplate ? '{book_content_block}' : eligible.source_kind === 'synthesis' ? '{source_text}' : '{book_content}';
  const sourceValue = lessonTemplate
    ? `Ders kitabının bu temaya ait bölümü (konunun kitapta hangi kurallarla/kavramlarla, hangi örneklerle ve hangi seviyede işlendiğini buradan al):\n${sourceText}`
    : sourceText;

  const promptDir = path.join(process.cwd(), 'app', 'prompt');
  const [explanationNotebookRules, topicSummaryDiscussionRules, topicHighlightsRules, recapCardRules, template] = await Promise.all([
    readFile(path.join(promptDir, '_explanation-notebook-rules.md'), 'utf8').catch(() => ''),
    readFile(path.join(promptDir, '_topic-summary-discussion-rules.md'), 'utf8').catch(() => ''),
    readFile(path.join(promptDir, '_topic-highlights-rules.md'), 'utf8').catch(() => ''),
    buildRecapCardRules((lessonRow as { slug: string | null }).slug, gradeRow.name),
    readFile(path.join(promptDir, templateFile), 'utf8'),
  ]);

  const prompt = template
    .replaceAll('{recap_card_rules}', recapCardRules)
    .replaceAll('{explanation_notebook_rules}', explanationNotebookRules)
    .replaceAll('{topic_summary_discussion_rules}', topicSummaryDiscussionRules)
    .replaceAll('{topic_highlights_rules}', topicHighlightsRules)
    .replaceAll('{grade}', gradeRow.name)
    .replaceAll('{lesson}', lessonRow.name)
    .replaceAll('{unit}', unitRow.title)
    .replaceAll('{topic}', topicRow.title)
    .replaceAll('{outcomes listesi, kod + metin}', outcomesText)
    .replaceAll('{pacing_guidance}', pacingGuidance)
    .replaceAll('{teacher_guide_guidance}', teacherGuideGuidance)
    .replaceAll('{existing_headings}', '')
    .replaceAll('{topic_goals}', formatContentGoals(topicGoals))
    .replaceAll(sourcePlaceholder, sourceValue);

  if (opts.dryRun) return { generated: false, reason: 'dry-run', topicId: eligible.topic_id, prompt };

  let raw: unknown;
  let usedModel: string;
  try {
    ({ data: raw, model: usedModel } = await generateTopicContentJson(prompt, profile));
  } catch (e) {
    return { generated: false, reason: `Gemini çağrısı başarısız: ${e instanceof Error ? e.message : String(e)}` };
  }

  let parsed = parseContentDraft(raw);
  if (!parsed) return { generated: false, reason: 'Gemini çıktısı beklenen JSON şemasına uymadı' };

  let reviewCorrections: ReviewCorrection[] | undefined;
  if (lessonTemplate?.review) {
    const reviewTemplate = await readFile(path.join(promptDir, lessonTemplate.review), 'utf8');
    const reviewPrompt = reviewTemplate
      .replaceAll('{grade}', gradeRow.name)
      .replaceAll('{lesson}', lessonRow.name)
      .replaceAll('{unit}', unitRow.title)
      .replaceAll('{topic}', topicRow.title)
      .replaceAll('{outcomes listesi, kod + metin}', outcomesText)
      .replaceAll('{book_content}', sourceText)
      .replaceAll('{topic_goals}', formatContentGoals(topicGoals))
      .replaceAll('{draft_json}', JSON.stringify(parsed, null, 1));
    let reviewRaw: unknown;
    try {
      ({ data: reviewRaw } = await generateTopicContentJson(reviewPrompt, profile));
    } catch (e) {
      return { generated: false, reason: `Doğrulama çağrısı başarısız, içerik yayınlanmadı: ${e instanceof Error ? e.message : String(e)}` };
    }
    const reviewObj = reviewRaw && typeof reviewRaw === 'object' ? (reviewRaw as Record<string, unknown>) : null;
    const reviewed = parseContentDraft(reviewObj?.content);
    if (!reviewed) return { generated: false, reason: 'Doğrulama çıktısı beklenen JSON şemasına uymadı, içerik yayınlanmadı' };
    if (reviewed.sections.length !== parsed.sections.length) {
      return { generated: false, reason: `Doğrulama alt başlık sayısını değiştirdi (${parsed.sections.length} → ${reviewed.sections.length}), içerik yayınlanmadı` };
    }
    // Kazanım eşleşmesi taslaktan korunur — doğrulama metni düzeltir, bağları değil.
    reviewed.sections = reviewed.sections.map((sec, i) => ({ ...sec, matched_outcome_codes: parsed!.sections[i].matched_outcome_codes, recap_card: sec.recap_card ?? parsed!.sections[i].recap_card }));
    if (!reviewed.cover?.highlights?.length && parsed.cover) reviewed.cover = { ...parsed.cover, ...(reviewed.cover ?? {}) };
    parsed = reviewed;
    reviewCorrections = parseReviewCorrections(reviewObj?.corrections);
  }

  // İki içerik worker'ı (:13 ve :23) üretim sürerken aynı konuyu seçmiş olabilir — geç kalan
  // taraf yayınlanmış içeriğin üzerine yazmasın. regen_after_rag'li içerik (sentezden önce
  // üretilmiş v0) bilerek üzerine yazılır; ilk yazan bayrağı indirdiği için ikinci worker atlar.
  const { count: existingContentCount } = await supabase
    .from('topic_contents')
    .select('id', { count: 'exact', head: true })
    .eq('topic_id', eligible.topic_id)
    .eq('regen_after_rag', false);
  if (existingContentCount) {
    return { generated: false, reason: `Konu ${eligible.topic_id} bu sırada diğer worker tarafından üretildi, atlandı` };
  }

  const { data: draftRow, error: insertError } = await supabase
    .from('topic_section_content_drafts')
    .insert({
      topic_id: eligible.topic_id,
      unit_id: eligible.unit_id,
      lesson_id: eligible.lesson_id,
      grade_id: eligible.grade_id,
      // Modelin kendi bildirdiği ai_model alanına güvenilmiyor — denemede Gemini'ye
      // Claude'un adını yazdırdığını gördük (şablondaki örnek değeri papağan gibi
      // tekrarlamış), bu yüzden burayı sabit ve doğru veriyoruz.
      ai_model: contentModelLabel(usedModel),
      cover: parsed.cover,
      sections: parsed.sections,
      summary_markdown: parsed.summary_markdown,
      discussion_prompt_markdown: parsed.discussion_prompt_markdown,
      status: 'pending',
    })
    .select('id')
    .single();

  if (insertError || !draftRow) return { generated: false, reason: `Taslak kaydedilemedi: ${insertError?.message}` };

  const draftId = (draftRow as { id: number }).id;

  // Taslak kaydedildikten hemen sonra otomatik yayınla — admin panelindeki "AI İçerik
  // Taslakları" listesi artık bir onay kuyruğu değil, sadece yayınlanan/başarısız olan
  // taslakların geçmişi. Yayınlama başarısız olursa taslağı 'pending' bırakıyoruz ki admin
  // panelde görünüp elle onaylanabilsin (best-effort otomasyon, sessizce kaybolmasın).
  const publishResult = await publishTopicContent(supabase, {
    topicId: eligible.topic_id,
    sections: parsed.sections,
    cover: parsed.cover,
    ai_model: contentModelLabel(usedModel),
    summary_markdown: parsed.summary_markdown,
    discussion_prompt_markdown: parsed.discussion_prompt_markdown,
  });

  if (!publishResult.ok) {
    return {
      generated: true,
      reviewCorrections,
      draftId,
      topicId: eligible.topic_id,
      reason: `Taslak üretildi ama otomatik yayınlanamadı, admin onayı bekliyor: ${publishResult.error}`,
    };
  }

  await supabase
    .from('topic_section_content_drafts')
    .update({ status: 'saved', reviewed_at: new Date().toISOString() })
    .eq('id', draftId);
  await supabase.from('topic_contents').update({ regen_after_rag: false }).eq('topic_id', eligible.topic_id).eq('regen_after_rag', true);

  // Eşleşmeyen kazanım kodu artık sessizce kaybolmuyor: worker çalıştırma kaydına (reason)
  // düşer — kazanımsız kalan bölüme soru worker'ı soru üretmez, fark edilmesi şart.
  if (publishResult.unresolvedCodes?.length) {
    return {
      generated: true,
      reviewCorrections,
      draftId,
      topicId: eligible.topic_id,
      reason: `Yayınlandı ama şu kazanım kodları eşleşmedi (bölüm kazanımsız kalmış olabilir): ${publishResult.unresolvedCodes.join(', ')}`,
    };
  }

  return { generated: true, draftId, topicId: eligible.topic_id, reviewCorrections };
}
