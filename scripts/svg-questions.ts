// SVG Soruları listesindeki çizim bekleyen sorulara SVG çizmek ve onay kuyruğuna/veritabanına kaydetmek için yardımcı.
//   npx tsx scripts/svg-questions.ts list [--limit=5] [--tur=soru|klasik|cevap] [--ders="Fizik"] [--ids=1,2,3] [--out=/tmp/svg/pending.json]
//   NODE_OPTIONS=--conditions=react-server npx tsx scripts/svg-questions.ts save <questionId> <svg-dosyasi> [--tur=soru|cevap] [--publish]
//   NODE_OPTIONS=--conditions=react-server npx tsx scripts/svg-questions.ts save-batch <json-dosyasi> [--tur=soru|cevap] [--publish]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { extractSvgMarkup } from '../app/src/lib/svgMarkup';

for (const line of readFileSync(new URL('../.env.local', import.meta.url), 'utf8').split('\n')) {
  const m = line.match(/^([^#=]+)=(.*)$/);
  if (m && !(m[1].trim() in process.env)) process.env[m[1].trim()] = m[2].trim().replace(/^['"]|['"]$/g, '');
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!, {
  auth: { persistSession: false },
});

const MAX_SVG_LENGTH = 20_000;
const FORBIDDEN_TAG_RE = /<\s*(script|style|foreignObject|image|a|use|animate|animateTransform|set|filter|linearGradient|radialGradient)\b/i;
const FORBIDDEN_ATTR_RE = /\b(on[a-z]+|href|xlink:href)\s*=/i;

type Embed<T> = T | T[] | null;
function one<T>(v: Embed<T>): T | null {
  if (!v) return null;
  return Array.isArray(v) ? v[0] || null : v;
}

function getArg(name: string): string | undefined {
  const prefix = `--${name}=`;
  const found = process.argv.find((a) => a.startsWith(prefix));
  return found ? found.slice(prefix.length) : undefined;
}

function hasFlag(name: string): boolean {
  return process.argv.includes(`--${name}`);
}

function validateAndNormalizeSvg(raw: string): string {
  const svg = extractSvgMarkup(raw);
  if (!svg || !svg.startsWith('<svg') || !svg.endsWith('</svg>')) {
    throw new Error('Geçersiz SVG: <svg>...</svg> kök etiketi bulunamadı.');
  }
  if (svg.length > MAX_SVG_LENGTH) {
    throw new Error(`SVG çok uzun (${svg.length} > ${MAX_SVG_LENGTH} karakter).`);
  }
  if (!/\bviewBox\s*=\s*["'][^"']+["']/i.test(svg)) {
    throw new Error('SVG kökünde viewBox niteliği zorunludur.');
  }
  if (FORBIDDEN_TAG_RE.test(svg)) {
    const m = svg.match(FORBIDDEN_TAG_RE);
    throw new Error(`Yasaklı SVG etiketi tespit edildi: ${m?.[1]}`);
  }
  if (FORBIDDEN_ATTR_RE.test(svg)) {
    const m = svg.match(FORBIDDEN_ATTR_RE);
    throw new Error(`Yasaklı SVG niteliği tespit edildi: ${m?.[1]}`);
  }
  return svg;
}

async function revalidateQuestions(questionIds: number[]) {
  if (!questionIds.length) return;
  process.env.WORKER_REVALIDATE_URL ||= 'https://www.derstakip.net/api/internal/revalidate';
  try {
    const { revalidateUnitPagesForQuestionIds } = await import('../app/src/lib/topicPageRevalidation');
    const { revalidateYaziliPages } = await import('../app/src/lib/yazili/server');
    const { flushRemoteRevalidation } = await import('../app/src/lib/cacheInvalidation');
    await revalidateUnitPagesForQuestionIds(supabase, questionIds);
    revalidateYaziliPages();
    const reval = await flushRemoteRevalidation();
    if (reval.error) console.warn(`Önbellek yenileme uyarısı: ${reval.error}`);
  } catch (err) {
    console.warn('Önbellek yenileme atlandı (NODE_OPTIONS=--conditions=react-server gerekebilir):', (err as Error).message);
  }
}

async function listPending() {
  const limit = Math.max(1, Math.min(50, Number(getArg('limit') || 5)));
  const tur = (getArg('tur') || 'soru').toLowerCase();
  const ders = getArg('ders')?.trim().toLowerCase();
  const idsArg = getArg('ids');
  const outPath = getArg('out');

  const explicitIds = idsArg
    ? idsArg
        .split(',')
        .map((x) => Number(x.trim()))
        .filter((n) => Number.isFinite(n) && n > 0)
    : null;

  if (tur === 'cevap') {
    let q = supabase
      .from('question_classical')
      .select(
        'question_id, model_answer, answer_svg_prompt, answer_svg_content, questions!inner(id, question_text, svg_prompt, svg_content, svg_position, topics(title, units(grades(name), lessons(name))))'
      )
      .not('answer_svg_prompt', 'is', null)
      .order('question_id', { ascending: false })
      .limit(ders ? 200 : limit);

    if (explicitIds?.length) {
      q = q.in('question_id', explicitIds);
    } else {
      q = q.is('answer_svg_content', null);
    }

    const { data, error } = await q;
    if (error) throw new Error(error.message);

    const items = ((data as unknown as any[]) || [])
      .map((row) => {
        const qu = one(row.questions);
        if (!qu) return null;
        const topic = one(qu.topics);
        const unit = topic ? one(topic.units) : null;
        const grade = unit ? one(unit.grades) : null;
        const lesson = unit ? one(unit.lessons) : null;
        return {
          id: qu.id,
          tur: 'cevap',
          gradeName: grade?.name || null,
          lessonName: lesson?.name || null,
          topicTitle: topic?.title || null,
          question_text: qu.question_text,
          model_answer: row.model_answer,
          answer_svg_prompt: row.answer_svg_prompt,
          question_svg_content: qu.svg_content,
          question_svg_pending: !!qu.svg_prompt && !qu.svg_content,
        };
      })
      .filter((x): x is NonNullable<typeof x> => {
        if (!x) return false;
        if (ders) {
          const hay = `${x.gradeName || ''} ${x.lessonName || ''} ${x.topicTitle || ''}`.toLowerCase();
          if (!hay.includes(ders)) return false;
        }
        return true;
      })
      .slice(0, limit);

    outputItems(items, outPath);
    return;
  }

  let query = supabase
    .from('questions')
    .select(
      'id, question_type_id, question_text, solution_text, svg_prompt, svg_content, svg_position, is_active, created_at, question_passages(body), topics(title, units(grades(name), lessons(name)))'
    )
    .not('svg_prompt', 'is', null)
    .order('created_at', { ascending: false })
    .limit(ders ? 200 : limit);

  if (tur === 'klasik') query = query.eq('question_type_id', 4);
  if (explicitIds?.length) {
    query = query.in('id', explicitIds);
  } else {
    query = query.is('svg_content', null);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);

  const rows = (data as unknown as any[]) || [];
  const filteredRows = rows
    .filter((row) => {
      if (!ders) return true;
      const topic = one(row.topics);
      const unit = topic ? one(topic.units) : null;
      const grade = unit ? one(unit.grades) : null;
      const lesson = unit ? one(unit.lessons) : null;
      const hay = `${grade?.name || ''} ${lesson?.name || ''} ${topic?.title || ''}`.toLowerCase();
      return hay.includes(ders);
    })
    .slice(0, limit);

  if (!filteredRows.length) {
    outputItems([], outPath);
    return;
  }

  const ids = filteredRows.map((r) => r.id);
  const [{ data: choices }, { data: options }, { data: classical }] = await Promise.all([
    supabase.from('question_choices').select('question_id, choice_text, is_correct').in('question_id', ids).order('id'),
    supabase.from('question_blank_options').select('question_id, option_text, is_correct, order_no').in('question_id', ids).order('order_no'),
    supabase.from('question_classical').select('question_id, model_answer').in('question_id', ids),
  ]);

  const choicesMap = new Map<number, { text: string; is_correct: boolean }[]>();
  (choices || []).forEach((c: any) => {
    const arr = choicesMap.get(c.question_id) || [];
    arr.push({ text: c.choice_text, is_correct: c.is_correct });
    choicesMap.set(c.question_id, arr);
  });
  const optionsMap = new Map<number, { text: string; is_correct: boolean }[]>();
  (options || []).forEach((o: any) => {
    const arr = optionsMap.get(o.question_id) || [];
    arr.push({ text: o.option_text, is_correct: o.is_correct });
    optionsMap.set(o.question_id, arr);
  });
  const classicalMap = new Map<number, string | null>();
  (classical || []).forEach((cl: any) => classicalMap.set(cl.question_id, cl.model_answer));

  const items = filteredRows.map((row) => {
    const topic = one(row.topics);
    const unit = topic ? one(topic.units) : null;
    const grade = unit ? one(unit.grades) : null;
    const lesson = unit ? one(unit.lessons) : null;
    const passage = one(row.question_passages)?.body || null;
    return {
      id: row.id,
      question_type_id: row.question_type_id,
      gradeName: grade?.name || null,
      lessonName: lesson?.name || null,
      topicTitle: topic?.title || null,
      question_text: row.question_text,
      passage,
      choices: choicesMap.get(row.id) || undefined,
      blank_options: optionsMap.get(row.id) || undefined,
      model_answer: classicalMap.get(row.id) || undefined,
      solution_text: row.solution_text || null,
      svg_prompt: row.svg_prompt,
      svg_position: row.svg_position,
      is_active: row.is_active,
    };
  });

  outputItems(items, outPath);
}

function outputItems(items: unknown[], outPath?: string) {
  const json = JSON.stringify({ count: items.length, items }, null, 2);
  if (outPath) {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, json, 'utf8');
    console.log(`${items.length} soru yazıldı -> ${outPath}`);
  } else {
    console.log(json);
  }
}

async function saveOne(questionId: number, svgRaw: string, tur: string, publish: boolean) {
  const svg = validateAndNormalizeSvg(svgRaw);
  if (tur === 'cevap') {
    const { error } = await supabase.from('question_classical').update({ answer_svg_content: svg }).eq('question_id', questionId);
    if (error) throw new Error(`Soru ${questionId} cevap SVG kaydedilemedi: ${error.message}`);
    console.log(`Kaydedildi (cevap SVG): soru ${questionId} (${svg.length} bayt)`);
    return;
  }

  const updatePayload: Record<string, unknown> = {
    svg_content: svg,
    is_active: publish ? true : false,
  };
  const { error } = await supabase.from('questions').update(updatePayload).eq('id', questionId);
  if (error) throw new Error(`Soru ${questionId} SVG kaydedilemedi: ${error.message}`);
  console.log(`Kaydedildi: soru ${questionId} (${svg.length} bayt, ${publish ? 'yayında' : 'onay bekliyor'})`);
}

async function main() {
  const [mode, a1, a2] = process.argv.slice(2);
  const tur = (getArg('tur') || 'soru').toLowerCase();
  const publish = hasFlag('publish');

  if (mode === 'list') {
    await listPending();
    return;
  }

  if (mode === 'save') {
    const id = Number(a1);
    if (!Number.isFinite(id) || id <= 0 || !a2) {
      throw new Error('Kullanım: save <questionId> <svg-dosyasi> [--tur=soru|cevap] [--publish]');
    }
    const raw = readFileSync(a2, 'utf8');
    await saveOne(id, raw, tur, publish);
    await revalidateQuestions([id]);
    return;
  }

  if (mode === 'save-batch') {
    if (!a1) {
      throw new Error('Kullanım: save-batch <json-dosyasi> [--tur=soru|cevap] [--publish]');
    }
    const payload = JSON.parse(readFileSync(a1, 'utf8')) as Array<{ id: number; svg: string; tur?: string }>;
    if (!Array.isArray(payload) || !payload.length) {
      throw new Error('JSON dosyası [{ "id": 123, "svg": "<svg...>" }, ...] dizisi olmalıdır.');
    }
    const savedIds: number[] = [];
    for (const item of payload) {
      await saveOne(Number(item.id), item.svg, item.tur || tur, publish);
      savedIds.push(Number(item.id));
    }
    await revalidateQuestions(savedIds);
    return;
  }

  console.error('Komutlar: list | save <id> <file.svg> | save-batch <file.json>');
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
