import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const LESSON_ID = 12; // Kimya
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

const TYMM_CURRICULUM: Record<9 | 10 | 11, TymmUnitSpec[]> = {
  9: [
    {
      title: 'Etkileşim',
      topics: [
        {
          title: 'Kimya Hayattır ve Kimyasal Maddelerin Güvenliği',
          codes: ['9.1.1', '9.1.2'],
          displayTitles: {
            '9.1.1': 'Kimya Biliminin Günlük Hayata Katkısı ve Alt Disiplinleri',
            '9.1.2': 'Kimyasal Maddelerin Kullanımı ve Güvenlik',
          },
        },
        {
          title: 'Atom Teorileri ve Atomun Yapısı',
          codes: ['9.1.3'],
          displayTitles: { '9.1.3': 'Atom Teorileri (Bohr ve Modern Atom Teorisi)' },
        },
        {
          title: 'Atom Orbitalleri ve Elektron Dizilimi',
          codes: ['9.1.4', '9.1.5'],
          displayTitles: {
            '9.1.4': 'Atom Orbitalleri ve Elektron Dizilimi',
            '9.1.5': 'Elektron Dizilimi ve Periyodik Özellikler İlişkisi',
          },
        },
        {
          title: 'Periyodik Tabloda Yer Bulma ve Periyodik Özellikler',
          codes: ['9.1.6', '9.1.7', '9.1.8'],
          displayTitles: {
            '9.1.6': 'Periyodik Tabloda Yer Bulma',
            '9.1.7': 'Periyodik Özellikler (Atom Yarıçapı, İyonlaşma Enerjisi, Elektronegatiflik)',
            '9.1.8': 'Periyodik Özelliklerin Değişimi ve Yorumlanması',
          },
        },
      ],
    },
    {
      title: 'Çeşitlilik',
      topics: [
        {
          title: 'Metalik, İyonik ve Kovalent Bağlar',
          codes: ['9.2.1', '9.2.2', '9.2.3'],
          displayTitles: {
            '9.2.1': 'Metalik Bağ',
            '9.2.2': 'İyonik Bağ',
            '9.2.3': 'Kovalent Bağ',
          },
        },
        {
          title: 'Lewis Nokta Yapısı ve Molekül Polarlığı',
          codes: ['9.2.4', '9.2.5'],
          displayTitles: {
            '9.2.4': 'Lewis Nokta Yapısı',
            '9.2.5': 'Molekül Polarlığı ve Apolarlığı',
          },
        },
        {
          title: 'Bileşiklerin Adlandırılması',
          codes: ['9.2.6'],
          displayTitles: { '9.2.6': 'Bileşiklerin Adlandırılması' },
        },
        {
          title: 'Moleküller Arası Etkileşimler ve Katılar',
          codes: ['9.2.7', '9.2.8'],
          displayTitles: {
            '9.2.7': 'Moleküller Arası Etkileşimler',
            '9.2.8': 'Katılar ve Özellikleri (Amorf ve Kristal Katılar)',
          },
        },
        {
          title: 'Sıvılar ve Özellikleri',
          codes: ['9.2.9', '9.2.10', '9.2.11', '9.2.12', '9.2.13'],
          displayTitles: {
            '9.2.9': 'Sıvılarda Kaynama Sıcaklığı ve Buhar Basıncı',
            '9.2.10': 'Sıvılarda Viskozite',
            '9.2.11': 'Sıvılarda Yüzey Gerilimi',
            '9.2.12': 'Sıvıların Özelliklerinin Günlük Hayatla İlişkisi',
            '9.2.13': 'Sıvıların Özelliklerine İlişkin Deneysel İnceleme',
          },
        },
      ],
    },
    {
      title: 'Sürdürülebilirlik',
      topics: [
        {
          title: 'Nanoparçacıklar ve Yeşil Kimya',
          codes: ['9.3.1', '9.3.2'],
          displayTitles: {
            '9.3.1': 'Metal Nanoparçacıklar ve Ekolojik Sürdürülebilirlik',
            '9.3.2': 'Yeşil Kimyanın Atık Önleme İlkesi',
          },
        },
      ],
    },
  ],
  10: [
    {
      title: 'Etkileşim',
      topics: [
        {
          title: 'Kimyasal Tepkimeler ve Tepkime Türleri',
          codes: ['10.1.1', '10.1.2', '10.1.3'],
          displayTitles: {
            '10.1.1': 'Kimyasal Değişimin Göstergeleri',
            '10.1.2': 'Kimyasal Tepkimelerin Oluşumu',
            '10.1.3': 'Kimyasal Tepkime Türleri',
          },
        },
        {
          title: 'Mol Kavramı',
          codes: ['10.1.4', '10.1.5'],
          displayTitles: {
            '10.1.4': 'Mol Kavramı ve Avogadro Sayısı',
            '10.1.5': 'Mol-Kütle-Tanecik Sayısı İlişkileri',
          },
        },
        {
          title: 'Kimyasal Denklemler ve Stokiyometrik Hesaplamalar',
          codes: ['10.1.6', '10.1.7'],
          displayTitles: {
            '10.1.6': 'Kimyasal Tepkime Denklemlerinin Denkleştirilmesi',
            '10.1.7': 'Kimyasal (Stokiyometrik) Hesaplamalar',
          },
        },
        {
          title: 'Gazların Özellikleri ve Kinetik Moleküler Teori',
          codes: ['10.1.8'],
          displayTitles: { '10.1.8': 'Gazların Özellikleri ve Kinetik Moleküler Teori' },
        },
        {
          title: 'Gaz Yasaları, İdeal Gaz Yasası ve Difüzyon',
          codes: ['10.1.9', '10.1.10', '10.1.11'],
          displayTitles: {
            '10.1.9': 'Gaz Yasaları',
            '10.1.10': 'İdeal Gaz Yasası',
            '10.1.11': 'Graham Difüzyon ve Efüzyon Yasası',
          },
        },
      ],
    },
    {
      title: 'Çeşitlilik',
      topics: [
        {
          title: 'Çözünme Süreci ve Çözünürlük',
          codes: ['10.2.1', '10.2.2', '10.2.3', '10.2.4', '10.2.5'],
          displayTitles: {
            '10.2.1': 'Çözünme Süreci',
            '10.2.2': 'Maddelerin Birbiri İçindeki Çözünebilirliği',
            '10.2.3': 'Çözünme Olayının Sınıflandırılması',
            '10.2.4': 'Çözünürlük Kavramı',
            '10.2.5': 'Çözünürlüğe Etki Eden Faktörler',
          },
        },
        {
          title: 'Çözeltilerin Sınıflandırılması, Derişim ve Koligatif Özellikler',
          codes: ['10.2.6', '10.2.7', '10.2.8'],
          displayTitles: {
            '10.2.6': 'Çözeltilerin Sınıflandırılması',
            '10.2.7': 'Derişim Birimleri (Molarite ve ppm)',
            '10.2.8': 'Koligatif Özellikler (Kaynama ve Donma Noktası)',
          },
        },
      ],
    },
    {
      title: 'Sürdürülebilirlik',
      topics: [
        {
          title: 'Yeşil Kimya ve Atmosferik Sürdürülebilirlik',
          codes: ['10.3.1', '10.3.2'],
          displayTitles: {
            '10.3.1': 'Makro ve Mikro Ölçekli Deneyler ile Yeşil Kimya',
            '10.3.2': 'Atmosferdeki Tepkimeler ve Küresel Sorunlar',
          },
        },
      ],
    },
  ],
  11: [
    {
      title: 'Etkileşim',
      topics: [
        {
          title: 'Tepkimelerde Enerji Değişimi ve Entalpi',
          codes: ['KİM.11.1.1', 'KİM.11.1.2', 'KİM.11.1.3', 'KİM.11.1.4'],
          displayTitles: {
            'KİM.11.1.1': 'Fiziksel ve Kimyasal Olaylarda Enerji Değişimi',
            'KİM.11.1.2': 'Maddelerin Enerji Kaynağı Olma Potansiyeli',
            'KİM.11.1.3': 'Bağ Enerjileriyle Tepkime Entalpisinin Hesaplanması',
            'KİM.11.1.4': 'Standart Oluşum Entalpileriyle Tepkime Entalpisi',
          },
        },
        {
          title: 'Kimyasal Tepkimelerde Hız ve Hız Faktörleri',
          codes: ['KİM.11.1.5', 'KİM.11.1.6', 'KİM.11.1.7', 'KİM.11.1.8'],
          displayTitles: {
            'KİM.11.1.5': 'Tepkime Hızı ve Çarpışma Teorisi',
            'KİM.11.1.6': 'Ortalama Tepkime Hızlarının Hesaplanması',
            'KİM.11.1.7': 'Tepkime Hızına Etki Eden Faktörler',
            'KİM.11.1.8': 'Tek Basamaklı Tepkimelerin Hız Denklemi',
          },
        },
      ],
    },
    {
      title: 'Çeşitlilik',
      topics: [
        {
          title: 'Kimyasal Denge ve Dengeyi Etkileyen Faktörler',
          codes: ['KİM.11.2.1', 'KİM.11.2.2', 'KİM.11.2.3', 'KİM.11.2.4', 'KİM.11.2.5'],
          displayTitles: {
            'KİM.11.2.1': 'Tersinir Tepkimelerin Özellikleri',
            'KİM.11.2.2': 'Fiziksel ve Kimyasal Değişimlerde Denge',
            'KİM.11.2.3': 'Denge Sabiti İfadesinin Yazılması',
            'KİM.11.2.4': 'Tepkime Oranı (Q) ve Denge İlişkisi',
            'KİM.11.2.5': 'Dengeyi Etkileyen Faktörler (Le Chatelier İlkesi)',
          },
        },
        {
          title: 'Asit ve Baz Çözeltilerinde Denge ve Titrasyon',
          codes: ['KİM.11.2.6', 'KİM.11.2.7', 'KİM.11.2.8', 'KİM.11.2.9', 'KİM.11.2.10', 'KİM.11.2.11', 'KİM.11.2.12'],
          displayTitles: {
            'KİM.11.2.6': 'Suyun Otoiyonizasyonu',
            'KİM.11.2.7': 'Asit-Baz Teorilerinin Karşılaştırılması',
            'KİM.11.2.8': 'Asitlerin ve Bazların Kuvveti',
            'KİM.11.2.9': 'Asit ve Baz Sulu Çözeltilerinde pH Hesaplamaları',
            'KİM.11.2.10': 'Kuvvetli Asit ve Bazların Nötralleşme Tepkimeleri',
            'KİM.11.2.11': 'Kuvvetli Asit-Kuvvetli Baz Titrasyonları',
            'KİM.11.2.12': 'Asidik ve Bazik Ürünlerin Seçimi',
          },
        },
        {
          title: 'Çözünürlük Dengesi',
          codes: ['KİM.11.2.13', 'KİM.11.2.14'],
          displayTitles: {
            'KİM.11.2.13': 'Suda Az Çözünen Tuzların Molar Çözünürlükleri',
            'KİM.11.2.14': 'Çözünürlük Çarpımı (Kçç) ve Etkileyen Faktörler',
          },
        },
      ],
    },
    {
      title: 'Sürdürülebilirlik',
      topics: [
        {
          title: 'Nanoteknoloji, Yeşil Hidrojen ve Mikroplastikler',
          codes: ['KİM.11.3.1', 'KİM.11.3.2', 'KİM.11.3.3'],
          displayTitles: {
            'KİM.11.3.1': 'Fermantasyon Yöntemi ile Yeşil Hidrojen Enerjisi',
            'KİM.11.3.2': 'Nanoteknolojik Ürünlerin Fayda ve Zararları',
            'KİM.11.3.3': 'Mikroplastik ve Nanoplastiklerin Etkileri',
          },
        },
      ],
    },
  ],
};

type Grade12UnitSpec = {
  title: string;
  topics: Array<{ code: string; title: string }>;
};

const GRADE12_CURRICULUM: Grade12UnitSpec[] = [
  {
    title: 'Kimya ve Elektrik',
    topics: [
      { code: '12.1.1', title: 'İndirgenme-Yükseltgenme Tepkimelerinde Elektrik Akımı' },
      { code: '12.1.2', title: 'Elektrotlar ve Elektrokimyasal Hücreler' },
      { code: '12.1.3', title: 'Elektrot Potansiyelleri' },
      { code: '12.1.4', title: 'Kimyasallardan Elektrik Üretimi' },
      { code: '12.1.5', title: 'Elektroliz' },
      { code: '12.1.6', title: 'Korozyon' },
    ],
  },
  {
    title: 'Karbon Kimyasına Giriş',
    topics: [
      { code: '12.2.1', title: 'Anorganik ve Organik Bileşikler' },
      { code: '12.2.2', title: 'Basit Formül ve Molekül Formülü' },
      { code: '12.2.3', title: 'Doğada Karbon' },
      { code: '12.2.4', title: 'Lewis Formülleri' },
      { code: '12.2.5', title: 'Hibritleşme-Molekül Geometrileri' },
    ],
  },
  {
    title: 'Organik Bileşikler',
    topics: [
      { code: '12.3.1', title: 'Hidrokarbonlar' },
      { code: '12.3.2', title: 'Fonksiyonel Gruplar' },
      { code: '12.3.3', title: 'Alkoller' },
      { code: '12.3.4', title: 'Eterler' },
      { code: '12.3.5', title: 'Karbonil Bileşikleri' },
      { code: '12.3.6', title: 'Karboksilik Asitler' },
      { code: '12.3.7', title: 'Esterler' },
    ],
  },
  {
    title: 'Enerji Kaynakları ve Bilimsel Gelişmeler',
    topics: [
      { code: '12.4.1', title: 'Fosil Yakıtlar' },
      { code: '12.4.2', title: 'Alternatif Enerji Kaynakları' },
      { code: '12.4.3', title: 'Sürdürülebilirlik' },
      { code: '12.4.4', title: 'Nanoteknoloji' },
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

function normalizeCode(raw: string, grade: number): string {
  const up = raw.trim().toUpperCase();
  if (grade === 11 && /^\d+\.\d+\.\d+$/.test(up)) return `KİM.${up}`;
  return up;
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

function parseTymmOutcomeTitles(raw: string | null, grade: number): Array<{ code: string; title: string }> {
  if (!raw) return [];
  const matches = [...raw.matchAll(/((?:KİM\.)?\b(?:9|10|11)\.\d+\.\d+)\.?\s*([\s\S]*?)(?=(?:(?:KİM\.)?\b(?:9|10|11)\.\d+\.\d+\.?\s)|$)/giu)];
  return matches.map((m) => ({
    code: normalizeCode(m[1], grade),
    title: m[2].replace(/\s+/g, ' ').trim(),
  }));
}

function parseTymmProcessComponents(
  raw: string | null,
  fallbackCodes: string[],
  grade: number,
): Array<{ outcomeCode: string; letter: string; description: string }> {
  if (!raw) return [];
  const text = raw.replace(/\s+/g, ' ').trim();
  const tokenRe = /(?:((?:KİM\.)?\b(?:9|10|11)\.\d+\.\d+)\.?\s*)?([a-zçğıöşü])\)\s+/giu;
  const hits = [...text.matchAll(tokenRe)];
  if (!hits.length) return [];

  const result: Array<{ outcomeCode: string; letter: string; description: string }> = [];
  let currentOutcome = fallbackCodes[0] ?? '';
  for (let i = 0; i < hits.length; i++) {
    const hit = hits[i];
    if (hit[1]) currentOutcome = normalizeCode(hit[1], grade);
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

async function withRetry<T>(fn: () => Promise<T>, label: string, retries = 4): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries) throw err;
      const delay = 400 * attempt;
      await new Promise((r) => setTimeout(r, delay));
      console.warn(`[retry ${attempt}/${retries}] ${label}`);
    }
  }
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

async function syncTymmGrade(supabase: SupabaseClient, grade: 9 | 10 | 11, allGradeRows: YearlyRow[]) {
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
    const titles = parseTymmOutcomeTitles(r.outcomes, grade);
    const codesInWeek = titles.map((t) => t.code);
    for (const t of titles) {
      if (!outcomeTitleMap.has(t.code)) outcomeTitleMap.set(t.code, t.title);
      const wList = outcomeWeeksMap.get(t.code) ?? [];
      wList.push(r.week_no);
      outcomeWeeksMap.set(t.code, wList);
    }

    const procs = parseTymmProcessComponents(r.process_components, codesInWeek, grade);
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
              await withRetry(async () => {
                const { error: wErr } = await supabase
                  .from('outcome_weeks')
                  .insert(ranges.map((rg) => ({ outcome_id: outRow.id, start_week: rg.start_week, end_week: rg.end_week })));
                if (wErr) throw new Error(`outcome_weeks (${outRow.id}): ${wErr.message}`);
              }, `outcome_weeks (${outRow.id})`);
            }
          }
        } else {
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
    const codes = (r.outcome_codes ?? '')
      .split(/[\s,;]+/)
      .map((c) => normalizeCode(c, grade))
      .filter(Boolean);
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
          await withRetry(async () => {
            const { error: wErr } = await supabase
              .from('outcome_weeks')
              .insert(ranges.map((rg) => ({ outcome_id: outRow.id, start_week: rg.start_week, end_week: rg.end_week })));
            if (wErr) throw new Error(`outcome_weeks (${outRow.id}): ${wErr.message}`);
          }, `outcome_weeks (${outRow.id})`);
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

  for (const [grade, hours] of [[9, 2], [10, 2], [11, 4], [12, 4]] as const) {
    const { error } = await supabase
      .from('lesson_grades')
      .upsert({ lesson_id: LESSON_ID, grade_id: grade, is_active: true, weekly_hours: hours }, { onConflict: 'lesson_id,grade_id' });
    if (error) throw new Error(`lesson_grades (${grade}): ${error.message}`);
  }

  const { data: allRows, error: fetchErr } = await supabase
    .from('yearly_plan_rows')
    .select('id, grade, week_no, hours_total, unit, topic, outcome_codes, outcomes, process_components, row_type, school_type')
    .eq('subject', 'Kimya')
    .order('grade', { ascending: true })
    .order('week_no', { ascending: true });
  if (fetchErr) throw new Error(fetchErr.message);

  const rows = (allRows ?? []) as YearlyRow[];
  await syncTymmGrade(supabase, 9, rows.filter((r) => r.grade === 9));
  await syncTymmGrade(supabase, 10, rows.filter((r) => r.grade === 10));
  await syncTymmGrade(supabase, 11, rows.filter((r) => r.grade === 11));
  await syncGrade12(supabase, rows.filter((r) => r.grade === 12));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
