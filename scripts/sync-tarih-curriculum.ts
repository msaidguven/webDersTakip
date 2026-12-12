import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const TARIH_LESSON_ID = 13;
const INKILAP_LESSON_ID = 8;
const CURRICULUM_YEAR = '2026-2027';

type YearlyRow = {
  id: number;
  grade: number;
  subject: string;
  plan_variant: string;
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

const GRADE12_TOPIC_TITLES: Record<string, string> = {
  '1.1': 'Mustafa Kemal’in Eğitim ve Askerlik Hayatı',
  '1.2': '20. Yüzyıl Başlarında Osmanlı Devleti',
  '1.3': 'I. Dünya Savaşı Sürecinde Osmanlı Devleti',
  '1.4': 'I. Dünya Savaşı’nın Sonuçları ve Mondros',
  '2.1': 'Kuvay-ı Millîye ve Büyük Millet Meclisinin Açılışı',
  '2.2': 'Büyük Millet Meclisine Karşı Ayaklanmalar',
  '2.3': 'Sevr Antlaşması’nın Millî Mücadele’ye Etkisi',
  '2.4': 'Doğu ve Güney Cepheleri',
  '2.5': 'Batı Cephesi ve Mudanya Ateşkes Antlaşması',
  '2.6': 'Lozan Barış Antlaşması ve Diplomatik Başarılar',
  '2.7': 'Millî Mücadele’ye Katkıda Bulunan Şahsiyetler',
  '3.1': 'Atatürk İlkeleri',
  '3.2': 'Siyasi Alanda Yapılan İnkılaplar',
  '3.3': 'Hukuk Alanında Yapılan İnkılaplar',
  '3.4': 'Eğitim ve Kültür Alanında Yapılan İnkılaplar',
  '3.5': 'Toplumsal Alanda Yapılan İnkılaplar',
  '3.6': 'Ekonomi Alanında Yapılan Gelişmeler',
  '3.7': 'Atatürk Dönemi’nde Sağlık Alanındaki Çalışmalar',
  '3.8': 'Atatürkçü Düşünce Sisteminin Temel Esasları',
  '4.1': 'Atatürk Dönemi İç Politikadaki Gelişmeler',
  '4.2': 'Atatürk Dönemi Dış Politikası (1923-1938)',
  '4.3': 'İki Savaş Arasındaki Dönemde Dünya',
  '5.1': 'II. Dünya Savaşı’nın Sebepleri ve Seyri',
  '5.2': 'II. Dünya Savaşı Sürecinde Türkiye',
  '5.3': 'II. Dünya Savaşı’nın Sonuçları',
  '6.1': '1945-1950 Yılları Arasında Türkiye',
  '6.2': 'II. Dünya Savaşı Sonrası Uluslararası İlişkiler ve Türkiye',
  '6.3': '1950’ler Türkiye’sinde Siyasi ve Ekonomik Gelişmeler',
  '7.1': '1960 Sonrasında Dünya Siyaseti',
  '7.2': '1960’lardan İtibaren Türk Dış Politikası',
  '7.3': '1960’lardan İtibaren Türkiye’de İç Gelişmeler',
  '8.1': '1990 Sonrasında Türkiye’de Gelişmeler',
  '8.2': '1990 Sonrasında Dünya Siyaseti ve Türkiye’ye Etkileri',
};

function loadEnvFile(file = path.join(process.cwd(), '.env.local')) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const key = line.slice(0, eq).trim();
    if (!(key in process.env)) process.env[key] = line.slice(eq + 1).trim();
  }
}

function slugifyTr(input: string): string {
  const map: Record<string, string> = {
    ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', İ: 'i',
    ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u',
  };
  return input
    .normalize('NFC')
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (c) => map[c] ?? c)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'konu';
}

const LOWER_CONJUNCTIONS = new Set(['ve', 'ile', 'veya', 'ya', 'da', 'de', 'ki', 'için', 'gibi']);
const ROMAN_NUMERALS = new Set(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'I.', 'II.', 'III.']);

function toTurkishTitleCase(raw: string): string {
  const words = raw.trim().split(/\s+/);
  return words
    .map((word, idx) => {
      const upper = word.toLocaleUpperCase('tr-TR');
      if (ROMAN_NUMERALS.has(upper) || upper === 'T.C.') return upper;
      const lower = word.toLocaleLowerCase('tr-TR');
      if (idx > 0 && LOWER_CONJUNCTIONS.has(lower)) return lower;
      const first = lower.charAt(0).toLocaleUpperCase('tr-TR');
      return first + lower.slice(1);
    })
    .join(' ');
}

function cleanUnitTitle(raw: string): { code: string | null; title: string } {
  const cleaned = raw.normalize('NFC').replace(/\s+/g, ' ').trim();
  const m = cleaned.match(/^(\d+)\.\s*ÜNİTE\s*:\s*(.+)$/i);
  if (m) {
    return { code: m[1], title: toTurkishTitleCase(m[2]) };
  }
  return { code: null, title: toTurkishTitleCase(cleaned) };
}

function normalizeKey(raw: string): string {
  return raw.normalize('NFC').toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim();
}

function splitLines(value: string | null): string[] {
  return (value ?? '')
    .normalize('NFC')
    .split(/\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseOutcomes(rawText: string | null, grade: number): ParsedOutcome[] {
  const text = (rawText ?? '').normalize('NFC').trim();
  if (!text) return [];
  const lines = splitLines(text);

  const out: ParsedOutcome[] = [];
  for (const line of lines) {
    if (grade < 12) {
      const tar = line.match(/^(TAR\.\d+\.\d+\.\d+)\.?\s+(.+)$/i);
      if (tar) {
        out.push({ code: tar[1].toUpperCase(), description: tar[2].trim() });
        continue;
      }
    } else {
      const g12 = line.match(/^(\d+\.\d+)\.\s*(.+)$/);
      if (g12) {
        out.push({ code: `12.${g12[1]}`, description: g12[2].trim() });
        continue;
      }
    }
    out.push({ code: null, description: line });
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
  loadEnvFile();
  const execute = process.argv.includes('--execute');
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_KEY eksik');

  const supabase: SupabaseClient = createClient(url, key, { auth: { persistSession: false } });

  const { data: allRows, error: fetchErr } = await supabase
    .from('yearly_plan_rows')
    .select('id, grade, subject, plan_variant, week_no, hours_total, unit, topic, outcome_codes, outcomes, row_type, school_type')
    .in('subject', ['Tarih', 'T.C. İnkılap Tarihi ve Atatürkçülük'])
    .order('grade', { ascending: true })
    .order('week_no', { ascending: true });
  if (fetchErr) throw new Error(fetchErr.message);

  const rows = (allRows ?? []) as YearlyRow[];
  const normalRows = rows.filter((r) => r.row_type === 'normal');

  for (const grade of [9, 10, 11, 12]) {
    const lessonId = grade === 12 ? INKILAP_LESSON_ID : TARIH_LESSON_ID;
    const subjectName = grade === 12 ? 'T.C. İnkılap Tarihi ve Atatürkçülük' : 'Tarih';
    const gradeAll = normalRows.filter((r) => r.grade === grade && r.subject === subjectName);
    const coreRows = gradeAll.filter((r) => r.school_type === null).sort((a, b) => a.week_no - b.week_no);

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

    for (const r of coreRows) {
      const unitLines = splitLines(r.unit);
      if (!unitLines.length) continue;
      const parsedUnit = cleanUnitTitle(unitLines[0]);
      const unitKey = normalizeKey(parsedUnit.title);

      let unitAcc = unitsMap.get(unitKey);
      if (!unitAcc) {
        unitAcc = { key: unitKey, code: parsedUnit.code, title: parsedUnit.title, weeks: [], topics: new Map() };
        unitsMap.set(unitKey, unitAcc);
      }
      unitAcc.weeks.push(r.week_no);

      const outcomeList = parseOutcomes(r.outcomes, grade);

      if (grade < 12) {
        const topicText = (r.topic ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
        const resolvedTopics = [topicText || parsedUnit.title];

        for (let idx = 0; idx < resolvedTopics.length; idx++) {
          const tTitle = resolvedTopics[idx].replace(/\s+/g, ' ').trim();
          const tKey = normalizeKey(tTitle);
          let topicAcc = unitAcc.topics.get(tKey);
          if (!topicAcc) {
            topicAcc = { key: tKey, code: null, title: tTitle, weeks: [], outcomes: new Map() };
            unitAcc.topics.set(tKey, topicAcc);
          }
          topicAcc.weeks.push(r.week_no);

          const matchedOutcomes = resolvedTopics.length === 1
            ? outcomeList
            : outcomeList.length === resolvedTopics.length
              ? [outcomeList[idx]]
              : idx === 0
                ? outcomeList
                : [];

          for (const o of matchedOutcomes) {
            const oKey = `${o.code ?? ''}:${normalizeKey(o.description)}`;
            const existing = topicAcc.outcomes.get(oKey);
            if (existing) existing.weeks.push(r.week_no);
            else topicAcc.outcomes.set(oKey, { ...o, weeks: [r.week_no] });
          }
        }
      } else {
        // 12. sınıf: her kazanım kodu (1.1, 1.2, ...) için bir topic
        for (const o of outcomeList) {
          const shortCode = o.code?.replace(/^12\./, '') ?? '';
          const topicTitle = (shortCode && GRADE12_TOPIC_TITLES[shortCode]) || o.description;
          const tKey = shortCode || normalizeKey(topicTitle);

          let topicAcc = unitAcc.topics.get(tKey);
          if (!topicAcc) {
            topicAcc = { key: tKey, code: o.code, title: topicTitle, weeks: [], outcomes: new Map() };
            unitAcc.topics.set(tKey, topicAcc);
          }
          topicAcc.weeks.push(r.week_no);

          const oKey = `${o.code ?? ''}:${normalizeKey(o.description)}`;
          const existing = topicAcc.outcomes.get(oKey);
          if (existing) existing.weeks.push(r.week_no);
          else topicAcc.outcomes.set(oKey, { ...o, weeks: [r.week_no] });
        }
      }
    }

    const totalTopics = [...unitsMap.values()].reduce((s, u) => s + u.topics.size, 0);
    const totalOutcomes = [...unitsMap.values()].reduce(
      (s, u) => s + [...u.topics.values()].reduce((ts, t) => ts + t.outcomes.size, 0),
      0,
    );

    if (!execute) {
      console.log(`[DRY-RUN] Grade ${grade} (lesson=${lessonId}): ${unitsMap.size} units, ${totalTopics} topics, ${totalOutcomes} outcomes`);
      for (const u of unitsMap.values()) {
        console.log(`  Unit: ${u.title} (${Math.min(...u.weeks)}-${Math.max(...u.weeks)}. hafta, ${u.topics.size} konu)`);
      }
      continue;
    }

    // lesson_grades weekly_hours = 2 (is_active dokunulmaz)
    const { error: lgErr } = await supabase
      .from('lesson_grades')
      .update({ weekly_hours: 2 })
      .eq('lesson_id', lessonId)
      .eq('grade_id', grade);
    if (lgErr) throw new Error(`lesson_grades (${lessonId}/${grade}): ${lgErr.message}`);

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
            lesson_id: lessonId,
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

    // Tüm yearly_plan_rows satırlarını (ortak + sosyal_bilimler) unit_id ve topic_id ile bağla
    let linked = 0;
    for (const r of gradeAll) {
      const unitLines = splitLines(r.unit);
      if (!unitLines.length) continue;
      const uKey = normalizeKey(cleanUnitTitle(unitLines[0]).title);
      const unitId = unitIdByKey.get(uKey) ?? null;

      let tKey = '';
      if (grade < 12) {
        const topicText = (r.topic ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
        tKey = topicText ? normalizeKey(topicText) : '';
      } else {
        const firstOutcome = parseOutcomes(r.outcomes, 12)[0];
        tKey = firstOutcome?.code?.replace(/^12\./, '') ?? '';
      }

      const topicId = (uKey && tKey ? topicIdByKey.get(`${uKey}::${tKey}`) : undefined)
        ?? (tKey ? topicIdByKey.get(`*:${tKey}`) : undefined)
        ?? null;

      if (unitId || topicId) {
        const { error: upErr } = await supabase
          .from('yearly_plan_rows')
          .update({ unit_id: unitId, topic_id: topicId })
          .eq('id', r.id);
        if (upErr) throw new Error(`yearly_plan_rows link (${r.id}): ${upErr.message}`);
        linked++;
      }
    }

    console.log(
      `Grade ${grade} (lesson=${lessonId}): ${unitsMap.size} units, ${totalTopics} topics, ${totalOutcomes} outcomes synced; ${linked} yearly_plan_rows linked.`,
    );
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
