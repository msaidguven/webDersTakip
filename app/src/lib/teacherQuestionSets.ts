import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  SectionType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import type { Option, Pair, QuizQuestion, SvgPosition } from '@/app/src/lib/quizQuestionTypes';
import { escapeHtml, renderPlainTextMath } from '@/app/src/lib/topicContentV11';
import { latexToPlain } from '@/app/src/lib/latexToPlain';
import { svgToImageRun } from '@/app/src/lib/svgToDocxImage';

export type TeacherResolvedQuestion = QuizQuestion & {
  topicId: number;
  difficulty: number | null;
};

const katexCss = (() => {
  try {
    return fs
      .readFileSync(path.join(process.cwd(), 'node_modules/katex/dist/katex.min.css'), 'utf8')
      .replaceAll('url(fonts/', `url(https://cdn.jsdelivr.net/npm/katex@${katex.version}/dist/fonts/`);
  } catch {
    return '';
  }
})();

function stripDangerousSvg(svg: string): string {
  return svg
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '');
}

type QuestionRow = {
  id: number;
  topic_id: number;
  question_text: string;
  solution_text: string | null;
  svg_content: string | null;
  svg_position: SvgPosition;
  difficulty: number | null;
  question_passages: { body: string } | null;
  question_classical: { model_answer: string | null } | null;
};

/**
 * Verilen soru ID'lerini (tüm soru tipleri dahil: çoktan seçmeli, boşluk, eşleştirme, klasik)
 * istenen sırayla çözümler.
 */
export async function resolveTeacherQuestionsByIds(questionIds: number[]): Promise<TeacherResolvedQuestion[]> {
  if (questionIds.length === 0) return [];
  const uniqueIds = Array.from(new Set(questionIds.filter((id) => Number.isInteger(id) && id > 0)));
  if (uniqueIds.length === 0) return [];

  const sb = createServiceClient();
  const [{ data: qData }, { data: choicesData }, { data: optionsData }, { data: pairsData }] = await Promise.all([
    sb
      .from('questions')
      .select('id, topic_id, question_text, solution_text, svg_content, svg_position, difficulty, question_passages(body), question_classical(model_answer)')
      .in('id', uniqueIds)
      .eq('is_active', true),
    sb.from('question_choices').select('id, question_id, choice_text, is_correct').in('question_id', uniqueIds).order('id'),
    sb.from('question_blank_options').select('id, question_id, option_text, is_correct').in('question_id', uniqueIds).order('id'),
    sb.from('question_matching_pairs').select('id, question_id, left_text, right_text').in('question_id', uniqueIds).order('id'),
  ]);

  const choicesByQ = new Map<number, Option[]>();
  for (const c of (choicesData as { id: number; question_id: number; choice_text: string; is_correct: boolean }[] | null) ?? []) {
    const arr = choicesByQ.get(c.question_id) ?? [];
    arr.push({ id: c.id, text: c.choice_text, is_correct: c.is_correct });
    choicesByQ.set(c.question_id, arr);
  }

  const optionsByQ = new Map<number, Option[]>();
  for (const o of (optionsData as { id: number; question_id: number; option_text: string; is_correct: boolean }[] | null) ?? []) {
    const arr = optionsByQ.get(o.question_id) ?? [];
    arr.push({ id: o.id, text: o.option_text, is_correct: o.is_correct });
    optionsByQ.set(o.question_id, arr);
  }

  const pairsByQ = new Map<number, Pair[]>();
  for (const p of (pairsData as { id: number; question_id: number; left_text: string; right_text: string }[] | null) ?? []) {
    const arr = pairsByQ.get(p.question_id) ?? [];
    arr.push({ id: p.id, left_text: p.left_text, right_text: p.right_text });
    pairsByQ.set(p.question_id, arr);
  }

  const byId = new Map<number, TeacherResolvedQuestion>();
  for (const q of ((qData as unknown as QuestionRow[] | null) ?? [])) {
    const passage = q.question_passages?.body ?? null;
    const svgPos: SvgPosition = q.svg_position === 'above' ? 'above' : 'below';
    const choices = choicesByQ.get(q.id) ?? [];
    if (choices.length >= 2) {
      byId.set(q.id, {
        id: q.id,
        topicId: q.topic_id,
        difficulty: q.difficulty,
        type: 'multiple_choice',
        question_text: q.question_text,
        passage,
        solution_text: q.solution_text,
        svg_content: q.svg_content,
        svg_position: svgPos,
        choices,
      });
      continue;
    }

    const options = optionsByQ.get(q.id) ?? [];
    if (options.length >= 2 && q.question_text.includes('_____')) {
      byId.set(q.id, {
        id: q.id,
        topicId: q.topic_id,
        difficulty: q.difficulty,
        type: 'blank',
        question_text: q.question_text,
        passage,
        solution_text: q.solution_text,
        svg_content: q.svg_content,
        svg_position: svgPos,
        options,
      });
      continue;
    }

    const pairs = pairsByQ.get(q.id) ?? [];
    if (pairs.length >= 2) {
      byId.set(q.id, {
        id: q.id,
        topicId: q.topic_id,
        difficulty: q.difficulty,
        type: 'matching',
        question_text: q.question_text,
        pairs,
      });
      continue;
    }

    if (q.question_classical) {
      byId.set(q.id, {
        id: q.id,
        topicId: q.topic_id,
        difficulty: q.difficulty,
        type: 'classical',
        question_text: q.question_text,
        svg_content: q.svg_content,
        svg_position: svgPos,
        modelAnswer: q.question_classical.model_answer ?? null,
      });
    }
  }

  return questionIds.map((id) => byId.get(id)).filter((q): q is TeacherResolvedQuestion => Boolean(q));
}

/** Seçilen konulara ait aktif soruları döndürür; `types` verilirse yalnızca o tipleri döner. */
export async function listTeacherQuestionsByTopics(
  topicIds: number[],
  types?: QuizQuestion['type'][]
): Promise<TeacherResolvedQuestion[]> {
  if (topicIds.length === 0) return [];
  const sb = createServiceClient();
  const { data } = await sb
    .from('questions')
    .select('id')
    .in('topic_id', topicIds)
    .eq('is_active', true)
    .order('topic_id')
    .order('id')
    .limit(240);

  const ids = ((data as { id: number }[] | null) ?? []).map((r) => r.id);
  const resolved = await resolveTeacherQuestionsByIds(ids);
  if (!types || types.length === 0) return resolved;
  const allowed = new Set(types);
  return resolved.filter((q) => allowed.has(q.type));
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function questionAnswerSummaryHtml(q: TeacherResolvedQuestion): string {
  switch (q.type) {
    case 'multiple_choice': {
      const idx = q.choices.findIndex((c) => c.is_correct);
      const letter = idx >= 0 ? (LETTERS[idx] ?? `${idx + 1}`) : '—';
      const choiceText = idx >= 0 ? renderPlainTextMath(q.choices[idx].text) : '';
      const sol = q.solution_text ? `<p class="sol"><b>Çözüm:</b> ${renderPlainTextMath(q.solution_text)}</p>` : '';
      return `<p><b>Doğru Cevap:</b> ${letter}) ${choiceText}</p>${sol}`;
    }
    case 'blank': {
      const correct = q.options.filter((o) => o.is_correct).map((o) => renderPlainTextMath(o.text)).join(', ');
      const sol = q.solution_text ? `<p class="sol"><b>Çözüm:</b> ${renderPlainTextMath(q.solution_text)}</p>` : '';
      return `<p><b>Doğru Cevap:</b> ${correct || '—'}</p>${sol}`;
    }
    case 'matching': {
      const pairs = q.pairs.map((p) => `${renderPlainTextMath(p.left_text)} → ${renderPlainTextMath(p.right_text)}`).join(' · ');
      return `<p><b>Eşleştirmeler:</b> ${pairs}</p>`;
    }
    case 'classical': {
      return `<p><b>Örnek Cevap:</b> ${q.modelAnswer ? renderPlainTextMath(q.modelAnswer) : '—'}</p>`;
    }
  }
}

export function buildMixedPaperHtml(opts: {
  title: string;
  subtitle?: string;
  questions: TeacherResolvedQuestion[];
  answerKey: boolean;
  school?: string;
  teacherName?: string;
  columns?: 1 | 2;
}): string {
  const cols = !opts.answerKey && opts.columns === 2 ? 2 : 1;

  const blocks = opts.questions
    .map((q, i) => {
      const svg =
        'svg_content' in q && q.svg_content
          ? `<div class="svg">${stripDangerousSvg(q.svg_content)}</div>`
          : '';
      const svgPos = 'svg_position' in q ? q.svg_position : 'below';
      const passage =
        'passage' in q && q.passage
          ? `<div class="passage">${renderPlainTextMath(q.passage)}</div>`
          : '';
      const row = `<div class="qhead"><span class="no">${i + 1}.</span><div class="qtext">${renderPlainTextMath(q.question_text)}</div></div>`;
      const head = `${passage}${svgPos === 'above' ? `${svg}${row}` : `${row}${svg}`}`;

      if (opts.answerKey) {
        return `<section class="q key">${row}${questionAnswerSummaryHtml(q)}</section>`;
      }

      if (q.type === 'multiple_choice') {
        const optsHtml = q.choices
          .map((c, idx) => `<div class="opt"><b>${LETTERS[idx] ?? idx + 1})</b> ${renderPlainTextMath(c.text)}</div>`)
          .join('');
        return `<section class="q">${head}<div class="opts">${optsHtml}</div></section>`;
      }
      if (q.type === 'blank') {
        const words = q.options.map((o) => renderPlainTextMath(o.text)).join(' &nbsp;·&nbsp; ');
        return `<section class="q">${head}<div class="bank"><b>Seçenekler:</b> ${words}</div></section>`;
      }
      if (q.type === 'matching') {
        const lefts = q.pairs.map((p, idx) => `<div>${idx + 1}. ${renderPlainTextMath(p.left_text)}</div>`).join('');
        const rights = [...q.pairs]
          .sort((a, b) => a.right_text.localeCompare(b.right_text, 'tr'))
          .map((p, idx) => `<div>${LETTERS[idx] ?? idx + 1}) ${renderPlainTextMath(p.right_text)}</div>`)
          .join('');
        return `<section class="q">${head}<div class="match"><div>${lefts}</div><div>${rights}</div></div></section>`;
      }
      return `<section class="q">${head}<div class="space"></div></section>`;
    })
    .join('\n');

  const studentInfo = opts.answerKey
    ? ''
    : `<table class="info"><tr><td><b>Adı Soyadı:</b></td><td><b>Numarası:</b></td><td><b>Sınıfı / Şubesi:</b></td><td><b>Puan:</b></td></tr></table>`;

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(opts.title)}</title>
<style>${katexCss}
  @page { size: A4; margin: 14mm 14mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; font-size: 11pt; line-height: 1.42; margin: 0; }
  header { border-bottom: 1.5px solid #111; padding-bottom: 6px; margin-bottom: 10px; text-align: center; }
  .school { font-size: 10pt; font-weight: 700; letter-spacing: .02em; }
  h1 { font-size: 13pt; margin: 3px 0 2px; }
  .sub { font-size: 9.5pt; color: #444; }
  .info { width: 100%; border-collapse: collapse; margin-bottom: 12px; font-size: 9.5pt; }
  .info td { border: 1px solid #222; padding: 5px 7px 14px; width: 25%; vertical-align: top; }
  .cols-2 { column-count: 2; column-gap: 18px; column-rule: 1px solid #ddd; }
  .q { break-inside: avoid; margin-bottom: 11px; }
  .qhead { display: flex; align-items: flex-start; gap: 5px; }
  .no { font-weight: 700; min-width: 18px; }
  .qtext { flex: 1; }
  .passage { background: #f5f5f5; border-left: 2.5px solid #444; padding: 5px 8px; margin-bottom: 5px; font-size: 9.8pt; }
  .svg { margin: 6px 0; text-align: center; }
  .svg svg { max-width: 100%; max-height: 165px; height: auto; }
  .opts { margin: 4px 0 0 22px; display: grid; grid-template-columns: 1fr; gap: 2px; font-size: 10.3pt; }
  .bank { margin: 5px 0 0 22px; padding: 4px 7px; border: 1px dashed #666; font-size: 9.5pt; }
  .match { margin: 5px 0 0 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 10pt; }
  .space { height: 24mm; border-bottom: 1px dotted #ccc; margin-left: 22px; }
  .key p { margin: 3px 0 2px 22px; font-size: 10pt; }
  .key .sol { color: #333; font-size: 9.5pt; }
  footer { margin-top: 14px; text-align: right; font-size: 9.5pt; color: #333; }
</style>
</head>
<body>
  <header>
    ${opts.school ? `<div class="school">${escapeHtml(opts.school)}</div>` : ''}
    <h1>${escapeHtml(opts.title)}${opts.answerKey ? ' — Cevap Anahtarı' : ''}</h1>
    ${opts.subtitle ? `<div class="sub">${escapeHtml(opts.subtitle)}</div>` : ''}
  </header>
  ${studentInfo}
  <main class="cols-${cols}">
    ${blocks}
  </main>
  ${opts.teacherName ? `<footer>${escapeHtml(opts.teacherName)}</footer>` : ''}
</body>
</html>`;
}

const FONT = 'Arial';
const run = (text: string, opts: { bold?: boolean; italics?: boolean; size?: number } = {}) =>
  new TextRun({ text, font: FONT, size: opts.size ?? 21, bold: opts.bold, italics: opts.italics });

function studentTable(): Table {
  const border = { style: BorderStyle.SINGLE, size: 8, color: '000000' };
  const cell = (label: string, pct: number) =>
    new TableCell({
      width: { size: pct, type: WidthType.PERCENTAGE },
      borders: { top: border, bottom: border, left: border, right: border },
      children: [new Paragraph({ spacing: { before: 60, after: 220 }, children: [run(label, { size: 18 })] })],
    });
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [new TableRow({ children: [cell('Adı Soyadı:', 34), cell('Numarası:', 20), cell('Sınıfı / Şubesi:', 26), cell('Puan:', 20)] })],
  });
}

export async function buildMixedPaperDocx(opts: {
  title: string;
  subtitle?: string;
  questions: TeacherResolvedQuestion[];
  school?: string;
  teacherName?: string;
}): Promise<Buffer> {
  const questionParas: Paragraph[] = [];

  opts.questions.forEach((q, idx) => {
    const no = idx + 1;
    if ('passage' in q && q.passage) {
      questionParas.push(new Paragraph({ spacing: { before: 140 }, children: [run(latexToPlain(q.passage), { italics: true, size: 19 })] }));
    }
    const svg = 'svg_content' in q && q.svg_content ? svgToImageRun(q.svg_content, { maxWidth: 480, maxHeight: 190 }, `${no}. soru görseli`) : null;
    const svgPara = svg ? [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80, after: 80 }, children: [svg] })] : [];
    const svgPos = 'svg_position' in q ? q.svg_position : 'below';

    if (svgPos === 'above') questionParas.push(...svgPara);
    questionParas.push(
      new Paragraph({
        spacing: { before: 180 },
        keepNext: true,
        children: [run(`${no}. `, { bold: true }), run(latexToPlain(q.question_text))],
      })
    );
    if (svgPos === 'below') questionParas.push(...svgPara);

    if (q.type === 'multiple_choice') {
      q.choices.forEach((c, cIdx) => {
        questionParas.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { before: 40 },
            children: [run(`${LETTERS[cIdx] ?? cIdx + 1}) `, { bold: true, size: 20 }), run(latexToPlain(c.text), { size: 20 })],
          })
        );
      });
    } else if (q.type === 'blank') {
      const bank = q.options.map((o) => latexToPlain(o.text)).join('  ·  ');
      questionParas.push(
        new Paragraph({
          indent: { left: 360 },
          spacing: { before: 60 },
          children: [run('Seçenekler: ', { bold: true, size: 19 }), run(bank, { size: 19 })],
        })
      );
    } else if (q.type === 'matching') {
      q.pairs.forEach((p, pIdx) => {
        questionParas.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { before: 40 },
            children: [run(`${pIdx + 1}. ${latexToPlain(p.left_text)}   —   ${latexToPlain(p.right_text)}`, { size: 20 })],
          })
        );
      });
    } else {
      for (let i = 0; i < 4; i++) {
        questionParas.push(new Paragraph({ spacing: { before: 120 }, children: [run('')] }));
      }
    }
  });

  const keyParas: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      children: [run(`${opts.title} — Cevap Anahtarı`, { bold: true, size: 26 })],
    }),
  ];

  opts.questions.forEach((q, idx) => {
    const no = idx + 1;
    let ans = '—';
    if (q.type === 'multiple_choice') {
      const cIdx = q.choices.findIndex((c) => c.is_correct);
      ans = cIdx >= 0 ? `${LETTERS[cIdx] ?? cIdx + 1}) ${latexToPlain(q.choices[cIdx].text)}` : '—';
    } else if (q.type === 'blank') {
      ans = q.options.filter((o) => o.is_correct).map((o) => latexToPlain(o.text)).join(', ') || '—';
    } else if (q.type === 'matching') {
      ans = q.pairs.map((p) => `${latexToPlain(p.left_text)} → ${latexToPlain(p.right_text)}`).join(' · ');
    } else if (q.modelAnswer) {
      ans = latexToPlain(q.modelAnswer);
    }
    keyParas.push(
      new Paragraph({
        spacing: { before: 140 },
        children: [run(`${no}. `, { bold: true }), run(ans)],
      })
    );
    if ('solution_text' in q && q.solution_text) {
      keyParas.push(
        new Paragraph({
          indent: { left: 300 },
          spacing: { before: 40 },
          children: [run('Çözüm: ', { bold: true, size: 19 }), run(latexToPlain(q.solution_text), { size: 19 })],
        })
      );
    }
  });

  const headerChildren: (Paragraph | Table)[] = [];
  if (opts.school) {
    headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [run(opts.school, { bold: true, size: 22 })] }));
  }
  headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40, after: 40 }, children: [run(opts.title, { bold: true, size: 26 })] }));
  if (opts.subtitle) {
    headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [run(opts.subtitle, { size: 19 })] }));
  }
  headerChildren.push(studentTable());

  const doc = new Document({
    sections: [
      {
        children: [
          ...headerChildren,
          ...questionParas,
          ...(opts.teacherName
            ? [new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 240 }, children: [run(opts.teacherName, { bold: true, size: 20 })] })]
            : []),
        ],
      },
      {
        properties: { type: SectionType.NEXT_PAGE },
        children: keyParas,
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
