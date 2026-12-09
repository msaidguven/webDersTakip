import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const LESSON_ID = 9; // Biyoloji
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
  process_components: string | null;
  row_type: string;
  school_type: string | null;
};

type TymmTopicSpec = {
  title: string;
  codes: string[];
  displayTitles: Record<string, string>;
};

type TymmUnitSpec = {
  title: string;
  topics: TymmTopicSpec[];
};

const TYMM_CURRICULUM: Record<10 | 11, TymmUnitSpec[]> = {
  10: [
    {
      title: 'Enerji',
      topics: [
        {
          title: 'Canlılık İçin Enerjinin Önemi ve ATP',
          codes: ['BİY.10.1.1'],
          displayTitles: { 'BİY.10.1.1': 'Canlılık İçin Enerjinin Önemi ve ATP' },
        },
        {
          title: 'Fotosentez',
          codes: ['BİY.10.1.2', 'BİY.10.1.3'],
          displayTitles: {
            'BİY.10.1.2': 'Fotosentez Reaksiyonları ve Modeli',
            'BİY.10.1.3': 'Fotosentezi Etkileyen Faktörler',
          },
        },
        {
          title: 'Kemosentez',
          codes: ['BİY.10.1.4'],
          displayTitles: { 'BİY.10.1.4': 'Kemosentez ve Kemosentetik Canlılar' },
        },
        {
          title: 'Sindirim, Emilim ve Taşınma',
          codes: ['BİY.10.1.5', 'BİY.10.1.6'],
          displayTitles: {
            'BİY.10.1.5': 'Canlılarda Sindirim Çeşitleri ve Yapıları',
            'BİY.10.1.6': 'İnsanda Sindirim, Emilim ve Taşıma',
          },
        },
        {
          title: 'Hücresel Solunum',
          codes: ['BİY.10.1.7', 'BİY.10.1.8'],
          displayTitles: {
            'BİY.10.1.7': 'Hücresel Solunum Evreleri',
            'BİY.10.1.8': 'Besinlerin Solunuma Katılma Yolları',
          },
        },
        {
          title: 'Fermantasyon ve Enerji-Metabolizma İlişkisi',
          codes: ['BİY.10.1.9', 'BİY.10.1.10'],
          displayTitles: {
            'BİY.10.1.9': 'Fermantasyon Çeşitleri (Etil Alkol ve Laktik Asit)',
            'BİY.10.1.10': 'Enerji ve Metabolizma İlişkisi',
          },
        },
      ],
    },
    {
      title: 'Ekoloji',
      topics: [
        {
          title: 'Ekosistemin Bileşenleri',
          codes: ['BİY.10.2.1'],
          displayTitles: { 'BİY.10.2.1': 'Ekosistemin Canlı ve Cansız Bileşenleri' },
        },
        {
          title: 'Komünite ve Popülasyon Etkileşimleri',
          codes: ['BİY.10.2.2'],
          displayTitles: { 'BİY.10.2.2': 'Komünite Etkileşimleri, Süksesyon ve Popülasyon Dinamikleri' },
        },
        {
          title: 'Ekosistemde Madde ve Enerji Akışı',
          codes: ['BİY.10.2.3'],
          displayTitles: { 'BİY.10.2.3': 'Besin Zinciri, Ekolojik Piramitler ve Biyolojik Birikim' },
        },
        {
          title: 'Madde Döngüleri',
          codes: ['BİY.10.2.4'],
          displayTitles: { 'BİY.10.2.4': 'Su, Karbon ve Azot Döngüleri' },
        },
        {
          title: 'Ekolojik Sürdürülebilirlik',
          codes: ['BİY.10.2.5', 'BİY.10.2.6', 'BİY.10.2.7', 'BİY.10.2.8', 'BİY.10.2.9'],
          displayTitles: {
            'BİY.10.2.5': 'Ekolojik Sürdürülebilirliğin Önemi',
            'BİY.10.2.6': 'Sürdürülebilirliği Kısıtlayan Çevre Sorunları',
            'BİY.10.2.7': 'Ekolojik Ayak İzini Küçültme Yolları',
            'BİY.10.2.8': 'Doğal Kaynakların ve Biyoçeşitliliğin Korunması',
            'BİY.10.2.9': 'Atık Yönetimi ve Geri Dönüşüm',
          },
        },
      ],
    },
  ],
  11: [
    {
      title: 'Tepki',
      topics: [
        {
          title: 'Canlılarda Uyaranlara Tepki',
          codes: ['BİY.11.1.1'],
          displayTitles: { 'BİY.11.1.1': 'Farklı Canlıların Uyaranlara Tepki Mekanizmaları' },
        },
        {
          title: 'Bitkisel Hormonlar ve Bitkilerde Tepki Mekanizmaları',
          codes: ['BİY.11.1.2', 'BİY.11.1.3', 'BİY.11.1.4'],
          displayTitles: {
            'BİY.11.1.2': 'Bitkisel Hormonlar ve Etkileri',
            'BİY.11.1.3': 'Bitkilerde Tropizma ve Nasti Hareketleri',
            'BİY.11.1.4': 'Bitkilerde Yönelme Deneyleri',
          },
        },
        {
          title: 'Duyu Reseptörleri ve Duyu Organları',
          codes: ['BİY.11.1.5'],
          displayTitles: { 'BİY.11.1.5': 'Duyu Reseptörleri ve Duyu Organları' },
        },
        {
          title: 'Sinir Sistemi ve Refleksler',
          codes: ['BİY.11.1.6', 'BİY.11.1.7', 'BİY.11.1.8'],
          displayTitles: {
            'BİY.11.1.6': 'Hayvanlarda Sinir Sistemi Farklılıkları',
            'BİY.11.1.7': 'İnsanda Sinir Sisteminin Yapısı',
            'BİY.11.1.8': 'Refleks Olayı ve Refleks Yayı',
          },
        },
        {
          title: 'Destek ve Hareket Sistemi',
          codes: ['BİY.11.1.9', 'BİY.11.1.10'],
          displayTitles: {
            'BİY.11.1.9': 'İskelet, Kas ve Eklemlerin Eş Güdümlü Çalışması',
            'BİY.11.1.10': 'İskelet Kaslarının Kasılma Mekanizması',
          },
        },
        {
          title: 'Bağışıklık Sistemi ve Alerji',
          codes: ['BİY.11.1.11', 'BİY.11.1.12'],
          displayTitles: {
            'BİY.11.1.11': 'Doğal ve Kazanılmış Bağışıklık',
            'BİY.11.1.12': 'Alerjik Tepkilerin Oluşumu',
          },
        },
      ],
    },
    {
      title: 'Homeostazi',
      topics: [
        {
          title: 'Homeostazi ve Geri Bildirim Mekanizmaları',
          codes: ['BİY.11.2.1', 'BİY.11.2.2', 'BİY.11.2.3'],
          displayTitles: {
            'BİY.11.2.1': 'Canlılarda Homeostazinin Önemi',
            'BİY.11.2.2': 'Homeostatik Süreçler',
            'BİY.11.2.3': 'Pozitif ve Negatif Geri Bildirim',
          },
        },
        {
          title: 'Sinir ve Endokrin Sistemin Homeostaziye Etkisi',
          codes: ['BİY.11.2.4', 'BİY.11.2.5'],
          displayTitles: {
            'BİY.11.2.4': 'Sinir Sisteminin Homeostazideki Rolü',
            'BİY.11.2.5': 'Endokrin Sistemin Homeostazi İşlevi',
          },
        },
        {
          title: 'Dolaşım, Solunum ve Boşaltım Sistemleri ile Homeostazi',
          codes: ['BİY.11.2.6', 'BİY.11.2.7', 'BİY.11.2.8'],
          displayTitles: {
            'BİY.11.2.6': 'Dolaşım Sistemi ve Homeostazi',
            'BİY.11.2.7': 'Solunum Sistemi ve Homeostazi',
            'BİY.11.2.8': 'Boşaltım Sistemi ve Homeostazi',
          },
        },
        {
          title: 'Sistemlerin Eş Güdümlü Çalışması ve Homeostatik Bozukluklar',
          codes: ['BİY.11.2.9', 'BİY.11.2.10'],
          displayTitles: {
            'BİY.11.2.9': 'Sistemlerin Eş Güdümlü Çalışması',
            'BİY.11.2.10': 'Homeostatik Bozukluklar (Diyabet, Tansiyon, Obezite)',
          },
        },
      ],
    },
  ],
};

const GRADE12_CURRICULUM: Array<{
  title: string;
  topics: Array<{ code: string; title: string }>;
}> = [
  {
    title: 'Genden Proteine',
    topics: [
      { code: '12.1.1', title: 'Nükleik Asitlerin Keşfi ve Önemi' },
      { code: '12.1.2', title: 'Genetik Şifre ve Protein Sentezi' },
    ],
  },
  {
    title: 'Canlılarda Enerji Dönüşümleri',
    topics: [
      { code: '12.2.1', title: 'Canlılık ve Enerji' },
      { code: '12.2.2', title: 'Fotosentez' },
      { code: '12.2.3', title: 'Kemosentez' },
      { code: '12.2.4', title: 'Hücresel Solunum' },
    ],
  },
  {
    title: 'Bitki Biyolojisi',
    topics: [
      { code: '12.3.1', title: 'Bitkilerin Yapısı' },
      { code: '12.3.2', title: 'Bitkilerde Madde Taşınması' },
      { code: '12.3.3', title: 'Bitkilerde Eşeyli Üreme' },
    ],
  },
  {
    title: 'Canlılar ve Çevre',
    topics: [
      { code: '12.4.1', title: 'Canlılar ve Çevre' },
    ],
  },
];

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
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (c) => map[c] ?? c)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'konu';
}

function normalizeKey(raw: string): string {
  return raw.toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim();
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

function parseTymmOutcomeTitles(raw: string | null): Array<{ code: string; title: string }> {
  if (!raw) return [];
  const matches = [...raw.matchAll(/(BİY\.\d+\.\d+\.\d+)\.?\s+([\s\S]*?)(?=(?:BİY\.\d+\.\d+\.\d+\.?\s)|$)/giu)];
  return matches.map((m) => ({
    code: m[1].toUpperCase(),
    title: m[2].replace(/\s+/g, ' ').trim(),
  }));
}

function parseTymmProcessComponents(raw: string | null, fallbackCodes: string[]): Array<{ outcomeCode: string; letter: string; description: string }> {
  if (!raw) return [];
  const text = raw.replace(/\s+/g, ' ').trim();
  const tokenRe = /(?:(BİY\.\d+\.\d+\.\d+)\.?\s*)?([a-zçğıöşü])\)\s+/giu;
  const hits = [...text.matchAll(tokenRe)];
  if (!hits.length) return [];

  const result: Array<{ outcomeCode: string; letter: string; description: string }> = [];
  let currentOutcome = fallbackCodes[0] ?? '';
  for (let i = 0; i < hits.length; i++) {
    const hit = hits[i];
    if (hit[1]) currentOutcome = hit[1].toUpperCase();
    const letter = hit[2].toLocaleLowerCase('tr-TR');
    const start = (hit.index ?? 0) + hit[0].length;
    const end = i + 1 < hits.length ? (hits[i + 1].index ?? text.length) : text.length;
    const desc = text.slice(start, end).trim();
    if (currentOutcome && desc) {
      result.push({ outcomeCode: currentOutcome, letter, description: desc });
    }
  }
  return result;
}

function parseGrade12Outcomes(raw: string | null): Array<{ code: string; description: string }> {
  if (!raw) return [];
  const matches = [...raw.matchAll(/\b(12\.\d+\.\d+\.\d+)\.?\s+([\s\S]*?)(?=(?:\b12\.\d+\.\d+\.\d+\.?\s)|$)/g)];
  return matches.map((m) => ({
    code: m[1],
    description: m[2].replace(/\s+/g, ' ').trim(),
  }));
}

async function upsertTopicLearningOutcome(
  supabase: SupabaseClient,
  topicId: number,
  code: string,
  title: string,
  displayTitle: string,
  orderNo: number,
): Promise<number> {
  const { data: existing } = await supabase
    .from('topic_learning_outcomes')
    .select('id')
    .eq('topic_id', topicId)
    .eq('code', code)
    .maybeSingle();

  if (existing?.id) {
    const { error } = await supabase
      .from('topic_learning_outcomes')
      .update({ title, display_title: displayTitle, order_no: orderNo })
      .eq('id', existing.id);
    if (error) throw new Error(`TLO update (${code}): ${error.message}`);
    return existing.id as number;
  }

  const { data: inserted, error } = await supabase
    .from('topic_learning_outcomes')
    .insert({ topic_id: topicId, code, title, display_title: displayTitle, order_no: orderNo })
    .select('id')
    .single();
  if (error || !inserted) throw new Error(`TLO insert (${code}): ${error?.message}`);
  return inserted.id as number;
}

async function linkGrade9YearlyRows(supabase: SupabaseClient, rows: YearlyRow[]) {
  const { data: units9 } = await supabase.from('units').select('id, title').eq('lesson_id', LESSON_ID).eq('grade_id', 9);
  const { data: topics9 } = await supabase
    .from('topics')
    .select('id, unit_id, title')
    .in('unit_id', (units9 ?? []).map((u) => u.id))
    .eq('is_active', true);
  const { data: tlos9 } = await supabase
    .from('topic_learning_outcomes')
    .select('topic_id, code')
    .in('topic_id', (topics9 ?? []).map((t) => t.id));

  const codeToTopic = new Map<string, { topicId: number; unitId: number }>();
  const topicUnit = new Map((topics9 ?? []).map((t) => [t.id as number, t.unit_id as number]));
  for (const tlo of tlos9 ?? []) {
    const uId = topicUnit.get(tlo.topic_id as number);
    if (uId) codeToTopic.set(String(tlo.code).toUpperCase(), { topicId: tlo.topic_id as number, unitId: uId });
  }
  const unitByName = new Map((units9 ?? []).map((u) => [normalizeKey(u.title), u.id as number]));

  let linked = 0;
  for (const r of rows) {
    if (r.row_type !== 'normal') continue;
    const codes = (r.outcome_codes ?? '').split(/[\s,;]+/).map((c) => c.trim().toUpperCase()).filter(Boolean);
    const match = codes.map((c) => codeToTopic.get(c)).find(Boolean);
    const unitId = match?.unitId ?? (r.unit ? unitByName.get(normalizeKey(r.unit)) : undefined) ?? null;
    const topicId = match?.topicId ?? null;
    if (unitId || topicId) {
      const { error } = await supabase.from('yearly_plan_rows').update({ unit_id: unitId, topic_id: topicId }).eq('id', r.id);
      if (error) throw new Error(`Grade 9 link (${r.id}): ${error.message}`);
      linked++;
    }
  }
  console.log(`Grade 9: existing curriculum preserved; ${linked} yearly_plan_rows linked.`);
}

async function syncTymmGrade(supabase: SupabaseClient, grade: 10 | 11, allGradeRows: YearlyRow[]) {
  const normalRows = allGradeRows.filter((r) => r.row_type === 'normal');
  const byWeek = new Map<number, YearlyRow>();
  for (const r of normalRows) {
    if (r.school_type !== null && r.school_type !== 'anadolu') continue;
    const prev = byWeek.get(r.week_no);
    if (!prev || r.school_type === 'anadolu') byWeek.set(r.week_no, r);
  }
  const coreRows = [...byWeek.values()].sort((a, b) => a.week_no - b.week_no);

  const outcomeTitleMap = new Map<string, string>();
  const outcomeWeeksMap = new Map<string, number[]>();
  const processMap = new Map<string, { outcomeCode: string; letter: string; description: string; weeks: number[] }>();

  for (const r of coreRows) {
    const titles = parseTymmOutcomeTitles(r.outcomes);
    const codesInWeek = titles.map((t) => t.code);
    for (const t of titles) {
      if (!outcomeTitleMap.has(t.code)) outcomeTitleMap.set(t.code, t.title);
      const wList = outcomeWeeksMap.get(t.code) ?? [];
      wList.push(r.week_no);
      outcomeWeeksMap.set(t.code, wList);
    }

    const procs = parseTymmProcessComponents(r.process_components, codesInWeek);
    for (const p of procs) {
      const key = `${p.outcomeCode}::${p.letter}`;
      const existing = processMap.get(key);
      if (existing) {
        existing.weeks.push(r.week_no);
      } else {
        processMap.set(key, { ...p, weeks: [r.week_no] });
      }
    }
  }

  const codeToIds = new Map<string, { unitId: number; topicId: number }>();
  const specs = TYMM_CURRICULUM[grade];
  let unitOrder = 0;

  for (const uSpec of specs) {
    unitOrder++;
    const unitCodes = uSpec.topics.flatMap((t) => t.codes);
    const unitWeeks = unitCodes.flatMap((c) => outcomeWeeksMap.get(c) ?? []);
    const minWeek = unitWeeks.length ? Math.min(...unitWeeks) : null;
    const maxWeek = unitWeeks.length ? Math.max(...unitWeeks) : null;

    const { data: unitRow, error: uErr } = await supabase
      .from('units')
      .upsert(
        {
          lesson_id: LESSON_ID,
          grade_id: grade,
          order_no: unitOrder,
          title: uSpec.title,
          slug: `${grade}-${slugifyTr(uSpec.title)}`,
          start_week: minWeek,
          end_week: maxWeek,
          is_active: true,
        },
        { onConflict: 'lesson_id,grade_id,order_no' },
      )
      .select('id')
      .single();
    if (uErr || !unitRow) throw new Error(`unit (${grade}/${uSpec.title}): ${uErr?.message}`);
    const unitId = unitRow.id as number;

    let topicOrder = 0;
    for (const tSpec of uSpec.topics) {
      topicOrder++;
      const { data: topicRow, error: tErr } = await supabase
        .from('topics')
        .upsert(
          {
            unit_id: unitId,
            order_no: topicOrder,
            title: tSpec.title,
            slug: slugifyTr(tSpec.title),
            is_active: true,
            order_status: 'approved',
          },
          { onConflict: 'unit_id,order_no' },
        )
        .select('id')
        .single();
      if (tErr || !topicRow) throw new Error(`topic (${grade}/${tSpec.title}): ${tErr?.message}`);
      const topicId = topicRow.id as number;

      // Clear previous outcomes for idempotency
      const { data: oldOutcomes } = await supabase.from('outcomes').select('id').eq('topic_id', topicId);
      if (oldOutcomes?.length) {
        const oldIds = oldOutcomes.map((x) => x.id);
        await supabase.from('outcome_weeks').delete().in('outcome_id', oldIds);
        await supabase.from('outcomes').delete().in('id', oldIds);
      }

      let tloOrder = 0;
      let outcomeIdx = 0;
      for (const code of tSpec.codes) {
        codeToIds.set(code, { unitId, topicId });
        tloOrder++;
        const fullTitle = outcomeTitleMap.get(code) ?? tSpec.displayTitles[code] ?? code;
        const displayTitle = tSpec.displayTitles[code] ?? fullTitle;
        const tloId = await upsertTopicLearningOutcome(supabase, topicId, code, fullTitle, displayTitle, tloOrder);

        const procs = [...processMap.values()].filter((p) => p.outcomeCode === code);
        if (procs.length) {
          for (const p of procs) {
            outcomeIdx++;
            const { data: outRow, error: oErr } = await supabase
              .from('outcomes')
              .insert({
                topic_id: topicId,
                learning_outcome_id: tloId,
                code: p.letter,
                description: p.description,
                order_index: outcomeIdx,
                curriculum_year: CURRICULUM_YEAR,
                is_current: true,
              })
              .select('id')
              .single();
            if (oErr || !outRow) throw new Error(`outcome (${grade}/${code}/${p.letter}): ${oErr?.message}`);

            const ranges = mergeWeekRanges(p.weeks);
            if (ranges.length) {
              const { error: wErr } = await supabase
                .from('outcome_weeks')
                .insert(ranges.map((rg) => ({ outcome_id: outRow.id, start_week: rg.start_week, end_week: rg.end_week })));
              if (wErr) throw new Error(`outcome_weeks (${outRow.id}): ${wErr.message}`);
            }
          }
        } else {
          // Fallback if a week had no lettered process components
          outcomeIdx++;
          const { data: outRow, error: oErr } = await supabase
            .from('outcomes')
            .insert({
              topic_id: topicId,
              learning_outcome_id: tloId,
              code,
              description: fullTitle,
              order_index: outcomeIdx,
              curriculum_year: CURRICULUM_YEAR,
              is_current: true,
            })
            .select('id')
            .single();
          if (oErr || !outRow) throw new Error(`outcome fallback (${grade}/${code}): ${oErr?.message}`);
          const ranges = mergeWeekRanges(outcomeWeeksMap.get(code) ?? []);
          if (ranges.length) {
            await supabase
              .from('outcome_weeks')
              .insert(ranges.map((rg) => ({ outcome_id: outRow.id, start_week: rg.start_week, end_week: rg.end_week })));
          }
        }
      }
    }
  }

  let linked = 0;
  for (const r of normalRows) {
    const codes = (r.outcome_codes ?? '').split(/[\s,;]+/).map((c) => c.trim().toUpperCase()).filter(Boolean);
    const match = codes.map((c) => codeToIds.get(c)).find(Boolean);
    if (match) {
      const { error } = await supabase
        .from('yearly_plan_rows')
        .update({ unit_id: match.unitId, topic_id: match.topicId })
        .eq('id', r.id);
      if (error) throw new Error(`Grade ${grade} link (${r.id}): ${error.message}`);
      linked++;
    }
  }
  console.log(`Grade ${grade}: ${specs.length} units, ${specs.reduce((s, u) => s + u.topics.length, 0)} topics synced; ${linked} yearly_plan_rows linked.`);
}

async function syncGrade12(supabase: SupabaseClient, allGradeRows: YearlyRow[]) {
  const normalRows = allGradeRows.filter((r) => r.row_type === 'normal');
  const byWeek = new Map<number, YearlyRow>();
  for (const r of normalRows) {
    if (r.school_type !== null && r.school_type !== 'anadolu') continue;
    const prev = byWeek.get(r.week_no);
    if (!prev || r.school_type === 'anadolu') byWeek.set(r.week_no, r);
  }
  const coreRows = [...byWeek.values()].sort((a, b) => a.week_no - b.week_no);

  const outcomeMap = new Map<string, { code: string; description: string; weeks: number[] }>();
  const topicWeeks = new Map<string, number[]>();

  for (const r of coreRows) {
    for (const o of parseGrade12Outcomes(r.outcomes)) {
      const topicCode = o.code.split('.').slice(0, 3).join('.');
      const tw = topicWeeks.get(topicCode) ?? [];
      tw.push(r.week_no);
      topicWeeks.set(topicCode, tw);

      const existing = outcomeMap.get(o.code);
      if (existing) existing.weeks.push(r.week_no);
      else outcomeMap.set(o.code, { ...o, weeks: [r.week_no] });
    }
  }

  const topicCodeToIds = new Map<string, { unitId: number; topicId: number }>();
  let unitOrder = 0;

  for (const uSpec of GRADE12_CURRICULUM) {
    unitOrder++;
    const uWeeks = uSpec.topics.flatMap((t) => topicWeeks.get(t.code) ?? []);
    const minWeek = uWeeks.length ? Math.min(...uWeeks) : null;
    const maxWeek = uWeeks.length ? Math.max(...uWeeks) : null;

    const { data: unitRow, error: uErr } = await supabase
      .from('units')
      .upsert(
        {
          lesson_id: LESSON_ID,
          grade_id: 12,
          order_no: unitOrder,
          title: uSpec.title,
          slug: `12-${slugifyTr(uSpec.title)}`,
          start_week: minWeek,
          end_week: maxWeek,
          is_active: true,
        },
        { onConflict: 'lesson_id,grade_id,order_no' },
      )
      .select('id')
      .single();
    if (uErr || !unitRow) throw new Error(`unit (12/${uSpec.title}): ${uErr?.message}`);
    const unitId = unitRow.id as number;

    let topicOrder = 0;
    for (const tSpec of uSpec.topics) {
      topicOrder++;
      const { data: topicRow, error: tErr } = await supabase
        .from('topics')
        .upsert(
          {
            unit_id: unitId,
            order_no: topicOrder,
            title: tSpec.title,
            slug: slugifyTr(tSpec.title),
            curriculum_code: tSpec.code,
            is_active: true,
            order_status: 'approved',
          },
          { onConflict: 'unit_id,order_no' },
        )
        .select('id')
        .single();
      if (tErr || !topicRow) throw new Error(`topic (12/${tSpec.title}): ${tErr?.message}`);
      const topicId = topicRow.id as number;
      topicCodeToIds.set(tSpec.code, { unitId, topicId });

      const { data: oldOutcomes } = await supabase.from('outcomes').select('id').eq('topic_id', topicId);
      if (oldOutcomes?.length) {
        const oldIds = oldOutcomes.map((x) => x.id);
        await supabase.from('outcome_weeks').delete().in('outcome_id', oldIds);
        await supabase.from('outcomes').delete().in('id', oldIds);
      }

      const topicOutcomes = [...outcomeMap.values()]
        .filter((o) => o.code.startsWith(`${tSpec.code}.`))
        .sort((a, b) => a.code.localeCompare(b.code, 'en', { numeric: true }));

      let idx = 0;
      for (const o of topicOutcomes) {
        idx++;
        const { data: outRow, error: oErr } = await supabase
          .from('outcomes')
          .insert({
            topic_id: topicId,
            code: o.code,
            description: o.description,
            order_index: idx,
            curriculum_year: CURRICULUM_YEAR,
            is_current: true,
          })
          .select('id')
          .single();
        if (oErr || !outRow) throw new Error(`outcome (12/${o.code}): ${oErr?.message}`);

        const ranges = mergeWeekRanges(o.weeks);
        if (ranges.length) {
          const { error: wErr } = await supabase
            .from('outcome_weeks')
            .insert(ranges.map((rg) => ({ outcome_id: outRow.id, start_week: rg.start_week, end_week: rg.end_week })));
          if (wErr) throw new Error(`outcome_weeks (${outRow.id}): ${wErr.message}`);
        }
      }
    }
  }

  let linked = 0;
  for (const r of normalRows) {
    const codes = (r.outcome_codes ?? '').split(/[\s,;]+/).map((c) => c.trim()).filter(Boolean);
    const topicCode = codes[0]?.split('.').slice(0, 3).join('.');
    const match = topicCode ? topicCodeToIds.get(topicCode) : undefined;
    if (match) {
      const { error } = await supabase
        .from('yearly_plan_rows')
        .update({ unit_id: match.unitId, topic_id: match.topicId })
        .eq('id', r.id);
      if (error) throw new Error(`Grade 12 link (${r.id}): ${error.message}`);
      linked++;
    }
  }
  console.log(`Grade 12: ${GRADE12_CURRICULUM.length} units, ${GRADE12_CURRICULUM.reduce((s, u) => s + u.topics.length, 0)} topics synced; ${linked} yearly_plan_rows linked.`);
}

async function main() {
  loadEnvFile();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_KEY eksik');

  const supabase: SupabaseClient = createClient(url, key, { auth: { persistSession: false } });

  // 1. lesson_grades upsert (9, 10, 11, 12)
  for (const [grade, hours] of [[9, 2], [10, 2], [11, 4], [12, 4]] as const) {
    const { error } = await supabase
      .from('lesson_grades')
      .upsert({ lesson_id: LESSON_ID, grade_id: grade, is_active: true, weekly_hours: hours }, { onConflict: 'lesson_id,grade_id' });
    if (error) throw new Error(`lesson_grades (${grade}): ${error.message}`);
  }

  // 2. Fetch yearly_plan_rows for Biyoloji
  const { data: allRows, error: fetchErr } = await supabase
    .from('yearly_plan_rows')
    .select('id, grade, week_no, hours_total, unit, topic, outcome_codes, outcomes, process_components, row_type, school_type')
    .eq('subject', 'Biyoloji')
    .order('grade', { ascending: true })
    .order('week_no', { ascending: true });
  if (fetchErr) throw new Error(fetchErr.message);

  const rows = (allRows ?? []) as YearlyRow[];
  await linkGrade9YearlyRows(supabase, rows.filter((r) => r.grade === 9));
  await syncTymmGrade(supabase, 10, rows.filter((r) => r.grade === 10));
  await syncTymmGrade(supabase, 11, rows.filter((r) => r.grade === 11));
  await syncGrade12(supabase, rows.filter((r) => r.grade === 12));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
