// Alt başlığa özel (section) veya konunun geneline ait (topic, section_id boş) AI/manuel
// karışık soru JSON'unu ("multiple_choice" | "blank" | "matching" | "classical") doğrulayıp
// normalize eder. Her iki kaydetme endpoint'i de (section/[sectionId]/questions,
// topic/[topicId]/questions) aynı çıktı şemasını bekler; mantık burada tek yerde tutulur.

export type QuestionType = 'multiple_choice' | 'blank' | 'matching' | 'classical';

export type SvgPosition = 'above' | 'below';
// passage: okuma metni (Türkçe paragraf soruları); question_passages'a ayrı yazılır, soru ona bağlanır.
// difficulty: AI'ın verdiği zorluk (1-5); vermediyse/geçersizse yok — DB varsayılanı (1) kalır (2026-10-24).
export type ParsedMultipleChoice = { kind: 'multiple_choice'; question_text: string; passage: string | null; solution_text: string | null; svg_prompt: string | null; svg_position: SvgPosition; choices: { text: string; is_correct: boolean }[]; difficulty?: number | null };
export type ParsedBlank = { kind: 'blank'; question_text: string; passage: string | null; solution_text: string | null; svg_prompt: string | null; svg_position: SvgPosition; options: { text: string; is_correct: boolean }[]; difficulty?: number | null };
export type ParsedMatching = { kind: 'matching'; pairs: { left_text: string; right_text: string }[]; difficulty?: number | null };
// rubric: puanlama ölçütü, answer_svg_prompt: cevap anahtarındaki doğru çizimin tarifi (yazılı soruları);
// diğer klasik akışlar göndermez → null.
export type ParsedClassical = {
  kind: 'classical';
  question_text: string;
  solution_text: string | null;
  svg_prompt: string | null;
  svg_position: SvgPosition;
  model_answer: string;
  key_terms: string[];
  rubric: string | null;
  answer_svg_prompt: string | null;
};
export type ParsedQuestion = ParsedMultipleChoice | ParsedBlank | ParsedMatching | ParsedClassical;

type ChoiceListResult = { ok: true; items: { text: string; is_correct: boolean }[] } | { ok: false; reason: string };

function parseChoiceListDetailed(raw: unknown, min: number, max: number, field: string): ChoiceListResult {
  if (!Array.isArray(raw)) return { ok: false, reason: `${field} dizisi eksik` };
  if (raw.length < min || raw.length > max) return { ok: false, reason: `${field} sayısı ${raw.length} (${min}-${max} arası olmalı)` };
  const out: { text: string; is_correct: boolean }[] = [];
  for (const c of raw as { text?: unknown; is_correct?: unknown }[]) {
    if (!c || typeof c !== 'object' || typeof c.text !== 'string' || !c.text.trim()) {
      return { ok: false, reason: `${field} içinde boş veya geçersiz seçenek var` };
    }
    out.push({ text: c.text.trim(), is_correct: c.is_correct === true });
  }
  const correctCount = out.filter((c) => c.is_correct).length;
  if (correctCount !== 1) return { ok: false, reason: `${field} içinde doğru şık sayısı ${correctCount} (tam 1 olmalı)` };
  return { ok: true, items: out };
}

function parseSvgFields(q: Record<string, unknown>): { svg_prompt: string | null; svg_position: SvgPosition } {
  const svg_prompt = typeof q.svg_prompt === 'string' && q.svg_prompt.trim() ? q.svg_prompt.trim() : null;
  const svg_position: SvgPosition = q.svg_position === 'below' ? 'below' : 'above';
  return { svg_prompt, svg_position };
}

function parseDifficulty(raw: unknown): number | null {
  const d = Number(raw);
  return Number.isInteger(d) && d >= 1 && d <= 5 ? d : null;
}

function parseKeyTerms(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((t): t is string => typeof t === 'string' && !!t.trim()).map((t) => t.trim());
}

// "rubric" metin ya da { full, partial } nesnesi gelebilir; tek metne çevrilir.
function parseRubric(raw: unknown): string | null {
  if (typeof raw === 'string') return raw.trim() || null;
  if (!raw || typeof raw !== 'object') return null;
  const { full, partial } = raw as { full?: unknown; partial?: unknown };
  const lines = [
    typeof full === 'string' && full.trim() ? `Tam puan: ${full.trim()}` : '',
    typeof partial === 'string' && partial.trim() ? `Kısmi puan: ${partial.trim()}` : '',
  ].filter(Boolean);
  return lines.length ? lines.join('\n') : null;
}

export type RejectedQuestion = { index: number; raw: unknown; reason: string };
export type ParseQuestionsDetailedResult = {
  valid: ParsedQuestion[];
  validRaw: unknown[];
  rejected: RejectedQuestion[];
  fatalReason?: string;
};

type SingleQuestionResult = { ok: true; question: ParsedQuestion } | { ok: false; reason: string };

function parseSingleQuestion(raw: unknown, defaultType: QuestionType): SingleQuestionResult {
  if (!raw || typeof raw !== 'object') return { ok: false, reason: 'Soru nesne değil' };
  const q = raw as Record<string, unknown>;
  const type: QuestionType =
    q.type === 'blank' || q.type === 'matching' || q.type === 'classical' || q.type === 'multiple_choice' ? q.type : defaultType;

  if (type === 'matching') {
    if (!Array.isArray(q.pairs) || q.pairs.length < 2 || q.pairs.length > 10) {
      return { ok: false, reason: `matching pairs sayısı ${Array.isArray(q.pairs) ? q.pairs.length : 'yok'} (2-10 arası olmalı)` };
    }
    const pairs: { left_text: string; right_text: string }[] = [];
    for (const p of q.pairs as { left_text?: unknown; right_text?: unknown }[]) {
      if (!p || typeof p !== 'object' || typeof p.left_text !== 'string' || !p.left_text.trim() || typeof p.right_text !== 'string' || !p.right_text.trim()) {
        return { ok: false, reason: 'matching çiftinde boş left_text veya right_text var' };
      }
      pairs.push({ left_text: p.left_text.trim(), right_text: p.right_text.trim() });
    }
    return { ok: true, question: { kind: 'matching', pairs, difficulty: parseDifficulty(q.difficulty) } };
  }

  if (typeof q.question_text !== 'string' || !q.question_text.trim()) {
    return { ok: false, reason: 'question_text boş veya metin değil' };
  }
  const solution_text = typeof q.solution_text === 'string' && q.solution_text.trim() ? q.solution_text.trim() : null;
  const passage = typeof q.passage === 'string' && q.passage.trim() ? q.passage.trim() : null;

  if (type === 'blank') {
    const questionText = q.question_text.trim();
    const blankCount = (questionText.match(/_____/g) || []).length;
    if (blankCount !== 1) return { ok: false, reason: `blank soruda "_____" sayısı ${blankCount} (tam 1 olmalı)` };
    const options = parseChoiceListDetailed(q.options, 2, 6, 'options');
    if (!options.ok) return { ok: false, reason: options.reason };
    return { ok: true, question: { kind: 'blank', question_text: questionText, passage, solution_text, ...parseSvgFields(q), options: options.items, difficulty: parseDifficulty(q.difficulty) } };
  }

  if (type === 'classical') {
    if (typeof q.model_answer !== 'string' || !q.model_answer.trim()) {
      return { ok: false, reason: 'classical soruda model_answer boş' };
    }
    return {
      ok: true,
      question: {
        kind: 'classical',
        question_text: q.question_text.trim(),
        solution_text,
        ...parseSvgFields(q),
        model_answer: q.model_answer.trim(),
        key_terms: parseKeyTerms(q.key_terms),
        rubric: parseRubric(q.rubric),
        answer_svg_prompt: typeof q.answer_svg_prompt === 'string' && q.answer_svg_prompt.trim() ? q.answer_svg_prompt.trim() : null,
      },
    };
  }

  const choices = parseChoiceListDetailed(q.choices, 2, 6, 'choices');
  if (!choices.ok) return { ok: false, reason: choices.reason };
  return { ok: true, question: { kind: 'multiple_choice', question_text: q.question_text.trim(), passage, solution_text, ...parseSvgFields(q), choices: choices.items, difficulty: parseDifficulty(q.difficulty) } };
}

/**
 * Tek bir sorudaki şema hatasında tüm paketi yakmak yerine yalnız bozuk soruları
 * ayırır ve her biri için red sebebini döndürür.
 */
export function parseQuestionsDetailed(body: unknown, maxQuestions: number): ParseQuestionsDetailedResult {
  const obj = body as { type?: unknown; questions?: unknown } | null;
  if (!obj || !Array.isArray(obj.questions) || !obj.questions.length) {
    return { valid: [], validRaw: [], rejected: [], fatalReason: 'questions dizisi eksik veya boş' };
  }

  const defaultType: QuestionType =
    obj.type === 'blank' || obj.type === 'matching' || obj.type === 'classical' ? obj.type : 'multiple_choice';
  const valid: ParsedQuestion[] = [];
  const validRaw: unknown[] = [];
  const rejected: RejectedQuestion[] = [];

  for (let i = 0; i < obj.questions.length; i++) {
    const raw = obj.questions[i];
    const res = parseSingleQuestion(raw, defaultType);
    if (!res.ok) {
      rejected.push({ index: i, raw, reason: res.reason });
      continue;
    }
    if (valid.length >= maxQuestions) {
      rejected.push({ index: i, raw, reason: `Maksimum soru sınırı (${maxQuestions}) aşıldı` });
      continue;
    }
    valid.push(res.question);
    validRaw.push(raw);
  }

  return { valid, validRaw, rejected };
}

export function parseQuestions(body: unknown, maxQuestions: number): ParsedQuestion[] | null {
  const obj = body as { type?: unknown; questions?: unknown } | null;
  if (!obj || !Array.isArray(obj.questions) || !obj.questions.length || obj.questions.length > maxQuestions) return null;

  const defaultType: QuestionType =
    obj.type === 'blank' || obj.type === 'matching' || obj.type === 'classical' ? obj.type : 'multiple_choice';
  const parsed: ParsedQuestion[] = [];
  for (const q of obj.questions) {
    const res = parseSingleQuestion(q, defaultType);
    if (!res.ok) return null;
    parsed.push(res.question);
  }
  return parsed;
}

// question_types tablosundaki gerçek id'ler: multiple_choice=1, true_false=2, fill_blank=3,
// classical=4, matching=5 (bkz. fix_matching_question_type_id.sql — matching daha önce
// burada yanlışlıkla 4 idi, bu da AI ile eklenen matching sorularının DB'de "classical"
// olarak etiketlenmesine yol açıyordu; o migration mevcut satırları da düzeltiyor).
export const TYPE_ID: Record<QuestionType, number> = { multiple_choice: 1, blank: 3, matching: 5, classical: 4 };
export const INVALID_MESSAGE =
  'Geçersiz soru listesi (çoktan seçmeli: 2-6 şık ve tam 1 doğru; boşluk doldurma: metinde tam bir "_____" ve 2-6 seçenekten tam 1 doğru; eşleştirme: 2-10 çift, hepsi dolu; açık uçlu: soru metni ve model cevap zorunlu)';
