import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const LESSON_ID = 10; // Fizik
const CURRICULUM_YEAR = '2026-2027';

type YearlyRow = {
  id: number;
  grade: number;
  week_no: number;
  hours_total: number | null;
  unit: string | null;
  topic: string | null;
  outcome_codes: string | null;
  outcomes: string | null;
  row_type: string;
  school_type: string | null;
};

type ParsedOutcome = {
  code: string | null;
  description: string;
};

function slugifyTr(input: string): string {
  const map: Record<string, string> = {
    ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', İ: 'i',
    ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u',
  };
  return input
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (c) => map[c] ?? c)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'konu';
}

function splitCodePrefix(raw: string): { code: string | null; title: string } {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  const m = cleaned.match(/^(\d+(?:\.\d+)+)\.\s*(.+)$/);
  if (m) return { code: m[1], title: m[2].trim() };
  return { code: null, title: cleaned };
}

function normalizeKey(raw: string): string {
  return raw.toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim();
}

function parseOutcomes(rawText: string | null, fallbackCodes: string | null): ParsedOutcome[] {
  const text = (rawText ?? '').trim();
  if (!text) return [];
  const lines = text
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const out: ParsedOutcome[] = [];
  for (const line of lines) {
    // 9-11. sınıf: FİZ.9.1.1. Açıklama
    const fiz = line.match(/^(FİZ\.\d+\.\d+\.\d+)\.?\s+(.+)$/i);
    if (fiz) {
      out.push({ code: fiz[1].toUpperCase(), description: fiz[2].trim() });
      continue;
    }
    // 12. sınıf: a) Açıklama
    const letter = line.match(/^([a-zçğıöşü])\)\s*(.+)$/i);
    if (letter) {
      out.push({ code: letter[1].toLocaleLowerCase('tr-TR'), description: letter[2].trim() });
      continue;
    }
    out.push({
      code: fallbackCodes?.trim() ? fallbackCodes.trim().split(/[\s,;]+/)[0] : null,
      description: line,
    });
  }
  return out;
}

function mergeWeekRanges(weeks: number[]): Array<{ start_week: number; end_week: number }> {
  const sorted = [...new Set(weeks)].sort((a, b) => a - b);
  if (!sorted.length) return [];
  const ranges: Array<{ start_week: number; end_week: number }> = [];
  let start = sorted[0];
  let end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push({ start_week: start, end_week: end });
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push({ start_week: start, end_week: end });
  return ranges;
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_KEY eksik');

  const supabase: SupabaseClient = createClient(url, key, { auth: { persistSession: false } });

  const { data: allRows, error: fetchErr } = await supabase
    .from('yearly_plan_rows')
    .select('id, grade, week_no, hours_total, unit, topic, outcome_codes, outcomes, row_type, school_type')
    .eq('subject', 'Fizik')
    .order('grade', { ascending: true })
    .order('week_no', { ascending: true });
  if (fetchErr) throw new Error(fetchErr.message);

  const rows = (allRows ?? []) as YearlyRow[];
  const normalRows = rows.filter((r) => r.row_type === 'normal');

  for (const grade of [9, 10, 11, 12]) {
    const gradeAll = normalRows.filter((r) => r.grade === grade);
    // Çekirdek müfredat: Anadolu varsa Anadolu, yoksa ortak (school_type IS NULL)
    const byWeek = new Map<number, YearlyRow>();
    for (const r of gradeAll) {
      if (r.school_type !== null && r.school_type !== 'anadolu') continue;
      const prev = byWeek.get(r.week_no);
      if (!prev || r.school_type === 'anadolu') byWeek.set(r.week_no, r);
    }
    const coreRows = [...byWeek.values()].sort((a, b) => a.week_no - b.week_no);

    // 1. lesson_grades upsert
    const hoursCounts = new Map<number, number>();
    for (const r of coreRows) {
      if (r.hours_total) hoursCounts.set(r.hours_total, (hoursCounts.get(r.hours_total) ?? 0) + 1);
    }
    const weeklyHours = [...hoursCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? (grade >= 11 ? 4 : 2);
    const { error: lgErr } = await supabase
      .from('lesson_grades')
      .upsert({ lesson_id: LESSON_ID, grade_id: grade, is_active: true, weekly_hours: weeklyHours }, { onConflict: 'lesson_id,grade_id' });
    if (lgErr) throw new Error(`lesson_grades (${grade}): ${lgErr.message}`);

    // 2. Ünite -> Konu -> Kazanım gruplama
    type TopicAccum = {
      key: string;
      code: string | null;
      title: string;
      weeks: number[];
      outcomes: Map<string, { code: string | null; description: string; weeks: number[] }>;
    };
    type UnitAccum = {
      key: string;
      code: string | null;
      title: string;
      weeks: number[];
      topics: Map<string, TopicAccum>;
    };

    const unitsMap = new Map<string, UnitAccum>();
    let lastUnitRaw = '';

    for (const r of coreRows) {
      const unitRaw = (r.unit ?? '').trim() || lastUnitRaw;
      if (unitRaw) lastUnitRaw = unitRaw;
      const parsedUnit = splitCodePrefix(unitRaw || `${grade}. Sınıf Fizik`);
      const unitKey = normalizeKey(parsedUnit.title);

      let unitAcc = unitsMap.get(unitKey);
      if (!unitAcc) {
        unitAcc = { key: unitKey, code: parsedUnit.code, title: parsedUnit.title, weeks: [], topics: new Map() };
        unitsMap.set(unitKey, unitAcc);
      }
      unitAcc.weeks.push(r.week_no);

      const topicRaw = (r.topic ?? '').trim() || parsedUnit.title;
      const parsedTopic = splitCodePrefix(topicRaw);
      const topicKey = normalizeKey(parsedTopic.title);

      let topicAcc = unitAcc.topics.get(topicKey);
      if (!topicAcc) {
        topicAcc = { key: topicKey, code: parsedTopic.code, title: parsedTopic.title, weeks: [], outcomes: new Map() };
        unitAcc.topics.set(topicKey, topicAcc);
      }
      topicAcc.weeks.push(r.week_no);

      for (const o of parseOutcomes(r.outcomes, r.outcome_codes)) {
        const oKey = `${o.code ?? ''}:${normalizeKey(o.description)}`;
        const existing = topicAcc.outcomes.get(oKey);
        if (existing) {
          existing.weeks.push(r.week_no);
        } else {
          topicAcc.outcomes.set(oKey, { ...o, weeks: [r.week_no] });
        }
      }
    }

    // 3. DB'ye units -> topics -> outcomes -> outcome_weeks yaz
    const unitIdByKey = new Map<string, number>();
    const topicIdByKey = new Map<string, number>();

    let unitOrder = 0;
    for (const u of unitsMap.values()) {
      unitOrder++;
      const minWeek = Math.min(...u.weeks);
      const maxWeek = Math.max(...u.weeks);
      const unitSlug = `${grade}-${slugifyTr(u.title)}`;

      const { data: unitRow, error: uErr } = await supabase
        .from('units')
        .upsert(
          {
            lesson_id: LESSON_ID,
            grade_id: grade,
            order_no: unitOrder,
            title: u.title,
            slug: unitSlug,
            curriculum_code: u.code,
            start_week: minWeek,
            end_week: maxWeek,
            is_active: true,
          },
          { onConflict: 'lesson_id,grade_id,order_no' },
        )
        .select('id')
        .single();
      if (uErr || !unitRow) throw new Error(`unit (${grade}/${u.title}): ${uErr?.message}`);
      const unitId = unitRow.id as number;
      unitIdByKey.set(u.key, unitId);

      let topicOrder = 0;
      for (const t of u.topics.values()) {
        topicOrder++;
        const topicSlug = slugifyTr(t.title);

        const { data: topicRow, error: tErr } = await supabase
          .from('topics')
          .upsert(
            {
              unit_id: unitId,
              order_no: topicOrder,
              title: t.title,
              slug: topicSlug,
              curriculum_code: t.code,
              is_active: true,
              order_status: 'approved',
            },
            { onConflict: 'unit_id,order_no' },
          )
          .select('id')
          .single();
        if (tErr || !topicRow) throw new Error(`topic (${grade}/${t.title}): ${tErr?.message}`);
        const topicId = topicRow.id as number;
        topicIdByKey.set(`${u.key}::${t.key}`, topicId);
        topicIdByKey.set(`*:${t.key}`, topicId);

        // Mevcut outcomes varsa idempotent yeniden yaz
        const { data: oldOutcomes } = await supabase.from('outcomes').select('id').eq('topic_id', topicId);
        if (oldOutcomes?.length) {
          const oldIds = oldOutcomes.map((x) => x.id);
          await supabase.from('outcome_weeks').delete().in('outcome_id', oldIds);
          await supabase.from('outcomes').delete().in('id', oldIds);
        }

        let outcomeIdx = 0;
        for (const o of t.outcomes.values()) {
          outcomeIdx++;
          const { data: outRow, error: oErr } = await supabase
            .from('outcomes')
            .insert({
              topic_id: topicId,
              code: o.code,
              description: o.description,
              order_index: outcomeIdx,
              curriculum_year: CURRICULUM_YEAR,
              is_current: true,
            })
            .select('id')
            .single();
          if (oErr || !outRow) throw new Error(`outcome (${grade}/${t.title}): ${oErr?.message}`);
          const outcomeId = outRow.id as number;

          const ranges = mergeWeekRanges(o.weeks);
          if (ranges.length) {
            const { error: wErr } = await supabase
              .from('outcome_weeks')
              .insert(ranges.map((rg) => ({ outcome_id: outcomeId, start_week: rg.start_week, end_week: rg.end_week })));
            if (wErr) throw new Error(`outcome_weeks (${outcomeId}): ${wErr.message}`);
          }
        }
      }
    }

    // 4. yearly_plan_rows satırlarını unit_id ve topic_id ile bağla
    let lastUnitKey = '';
    for (const r of gradeAll) {
      const unitRaw = (r.unit ?? '').trim();
      const uKey = unitRaw ? normalizeKey(splitCodePrefix(unitRaw).title) : lastUnitKey;
      if (uKey) lastUnitKey = uKey;
      const tKey = r.topic?.trim() ? normalizeKey(splitCodePrefix(r.topic).title) : '';
      const unitId = unitIdByKey.get(uKey) ?? null;
      const topicId = (uKey && tKey ? topicIdByKey.get(`${uKey}::${tKey}`) : undefined) ?? (tKey ? topicIdByKey.get(`*:${tKey}`) : undefined) ?? null;

      if (unitId || topicId) {
        const { error: upErr } = await supabase
          .from('yearly_plan_rows')
          .update({ unit_id: unitId, topic_id: topicId })
          .eq('id', r.id);
        if (upErr) throw new Error(`yearly_plan_rows link (${r.id}): ${upErr.message}`);
      }
    }

    console.log(`Grade ${grade}: ${unitsMap.size} units, ${[...unitsMap.values()].reduce((s, u) => s + u.topics.size, 0)} topics synced.`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
