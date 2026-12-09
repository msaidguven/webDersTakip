import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as XLSX from 'xlsx';

type SchoolType = 'anadolu' | 'fen' | 'sosyal_bilimler';
type RowType = 'normal' | 'tatil' | 'okul_temelli' | 'sosyal_etkinlik';

type PlanRow = {
  grade: number;
  subject: 'Coğrafya';
  plan_variant: string;
  week_no: number;
  month?: string;
  hours?: string;
  hours_total?: number;
  unit?: string;
  topic?: string;
  outcome_codes?: string;
  outcomes?: string;
  process_components?: string;
  assessment?: string;
  sel_skills?: string;
  values?: string;
  literacy_skills?: string;
  special_days?: string;
  differentiation?: string;
  school_based_planning?: string;
  row_type: RowType;
  extra_activities?: string;
  school_type: SchoolType | null;
  source_file?: string;
  source_sheet?: string;
  source_row?: number;
};

type SourceRow = Omit<PlanRow, 'school_type'> & {
  school_type: SchoolType;
  match_key: string;
  source_file: string;
  source_sheet: string;
};

type DryRunReport = {
  by_bucket: Record<string, {
    schools: Record<string, { total: number; common: number; special: number }>;
  }>;
  wouldWrite: number;
};

const ROOT = process.cwd();
const BASE_DIR = '/home/msg/İndirilenler/yıllık planlar/cografya-dersi-taslak-yillik-planlar_20260827_083607_902/coğrafya yp';
const DEFAULT_FILES: Record<SchoolType, string> = {
  anadolu: path.join(BASE_DIR, '2026-2027 ANADOLU LİSESİ 9,10,11, 12. SINIF TASLAK YILLIK PLAN.xlsx'),
  fen: path.join(BASE_DIR, '2026-2027 FEN LİSESİ 9,10,11, 12. SINIF TASLAK YILLIK PLAN.xlsx'),
  sosyal_bilimler: path.join(BASE_DIR, '2026-2027 SOSYAL BİLİMLER LİSESİ 9,10,11, 12. SINIF TASLAK YILLIK PLAN.xlsx'),
};

function loadEnvFile(file = path.join(ROOT, '.env.local')) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const key = line.slice(0, eq).trim();
    if (!(key in process.env)) process.env[key] = line.slice(eq + 1).trim();
  }
}

function normalizeHeader(value: unknown) {
  return String(value ?? '')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleUpperCase('tr');
}

function normalizeCompare(value: unknown) {
  return String(value ?? '')
    .toLocaleLowerCase('tr')
    .normalize('NFC')
    .replace(/['’"`.,;:!?()[\]{}-]/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function fillMerges(sheet: XLSX.WorkSheet, rows: string[][]) {
  for (const merge of sheet['!merges'] || []) {
    const anchor = rows[merge.s.r]?.[merge.s.c] ?? '';
    if (!anchor) continue;
    for (let r = merge.s.r; r <= merge.e.r; r++) {
      rows[r] ||= [];
      for (let c = merge.s.c; c <= merge.e.c; c++) {
        if (r === merge.s.r && c === merge.s.c) continue;
        rows[r][c] = anchor;
      }
    }
  }
}

function findHeaderRow(rows: string[][], grade12 = false) {
  for (let i = 0; i < Math.min(rows.length, 8); i++) {
    const headers = rows[i].map(normalizeHeader);
    if (grade12) {
      if (headers.includes('HAFTA') && headers.some((h) => h === 'KAZANIM' || h.includes('KAZANIM'))) return i;
    } else if (headers.includes('HAFTA') && headers.some((h) => h.includes('ÜNİTE') || h === 'TEMA')) {
      return i;
    }
  }
  return -1;
}

function colIndex(headers: string[], candidates: string[]) {
  for (let i = 0; i < headers.length; i++) {
    if (candidates.includes(headers[i])) return i;
  }
  for (let i = 0; i < headers.length; i++) {
    if (candidates.some((candidate) => headers[i].includes(candidate))) return i;
  }
  return null;
}

function cleanText(value: unknown) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/MEKÂNSAL BİLGİ TEKNOLOJİLERİİ/g, 'MEKÂNSAL BİLGİ TEKNOLOJİLERİ')
    .trim();
}

function splitStarNote(value: unknown): { base: string; extra: string } {
  const text = cleanText(value);
  if (!text) return { base: '', extra: '' };
  if (text.startsWith('*')) return { base: '', extra: text };
  const starIndex = text.search(/\n\s*\*|\s+\*/);
  if (starIndex < 0) return { base: text, extra: '' };
  return {
    base: text.slice(0, starIndex).trim(),
    extra: text.slice(starIndex).trim(),
  };
}

function weekFromText(value: unknown) {
  const match = String(value ?? '').match(/(\d+)\.\s*Hafta/i);
  return match ? Number(match[1]) : null;
}

function hoursTotal(value: unknown) {
  const numbers = String(value ?? '').match(/\d+/g)?.map(Number) ?? [];
  return numbers.length ? numbers.reduce((sum, n) => sum + n, 0) : undefined;
}

function rowTypeFor(month: string, weekText: string, hours: string, unit: string): RowType {
  const haystack = `${month} ${weekText} ${hours} ${unit}`.toLocaleUpperCase('tr');
  if (/ARA\s+TATİL|YARIYIL\s+TATİLİ|YARIYIL TATİL/i.test(haystack)) return 'tatil';
  if (/SOSYAL\s+ETKİNLİK/i.test(haystack)) return 'sosyal_etkinlik';
  if (/OKUL\s+TEMELLİ\s+PLANLAMA/i.test(haystack)) return 'okul_temelli';
  return 'normal';
}

function outcomeCodes(value: unknown, grade12 = false) {
  const re = grade12 ? /\b12\.\d+\.\d+\.\d+\b/g : /COĞ\.\d+\.\d+\.\d+/giu;
  const codes = String(value ?? '').match(re) ?? [];
  return [...new Set(codes.map((code) => code.trim().toUpperCase()))].join(', ');
}

function sheetVariant(sheetName: string): { grade: number; plan_variant: string } | null {
  const gradeMatch = sheetName.match(/(\d{1,2})/);
  const grade = gradeMatch ? Number(gradeMatch[1]) : 0;
  if (grade < 9 || grade > 12) return null;
  if (/4\s*SAAT/i.test(sheetName)) return { grade, plan_variant: '4_saat' };
  if (/2\s*SAAT/i.test(sheetName)) return { grade, plan_variant: '2_saat' };
  return { grade, plan_variant: '' };
}

function mergePlanRows(rows: SourceRow[]): SourceRow {
  const base = { ...rows[0] };
  const textFields = [
    'month', 'hours', 'unit', 'topic', 'outcome_codes', 'outcomes', 'process_components',
    'assessment', 'sel_skills', 'values', 'literacy_skills', 'special_days',
    'differentiation', 'school_based_planning', 'extra_activities',
  ] as const;
  for (const field of textFields) {
    const values = rows.map((row) => String(row[field] ?? '').trim()).filter(Boolean);
    (base as Record<string, unknown>)[field] = [...new Set(values)].join('\n');
  }
  const totals = rows.map((row) => row.hours_total).filter((n): n is number => typeof n === 'number');
  base.hours_total = totals.length ? totals.reduce((sum, n) => sum + n, 0) : undefined;
  return base;
}

function parseCommonSheet(
  schoolType: SchoolType,
  file: string,
  sheetName: string,
  sheet: XLSX.WorkSheet,
  grade: number,
  planVariant: string,
): SourceRow[] {
  const raw = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1, defval: '', blankrows: true }) as string[][];
  const rows = raw.map((row) => row.map((cell) => String(cell ?? '')));
  fillMerges(sheet, rows);
  const headerIndex = findHeaderRow(rows);
  if (headerIndex < 0) return [];
  const headers = rows[headerIndex].map(normalizeHeader);
  const col = {
    month: colIndex(headers, ['AY']),
    week: colIndex(headers, ['HAFTA']),
    hours: colIndex(headers, ['DERS SAATİ', 'DERS', 'SAAT']),
    unit: colIndex(headers, ['ÜNİTE', 'TEMA']),
    topic: colIndex(headers, ['KONU']),
    outcomes: colIndex(headers, ['ÖĞRENME ÇIKTILARI']),
    process: colIndex(headers, ['SÜREÇ BİLEŞENLERİ', 'SÜREÇ']),
    assessment: colIndex(headers, ['ÖLÇME VE DEĞERLENDİRME']),
    sel: colIndex(headers, ['SOSYAL', 'SOSYAL-DUYGUSAL']),
    values: colIndex(headers, ['DEĞERLER']),
    literacy: colIndex(headers, ['OKURYAZARLIK']),
    special: colIndex(headers, ['BELİRLİ']),
    differentiation: colIndex(headers, ['FARKLILAŞTIRMA']),
    schoolPlan: colIndex(headers, ['OKUL TEMELLİ']),
  };

  const parsed: SourceRow[] = [];
  let lastWeek: number | null = null;
  for (let i = headerIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    const weekText = col.week != null ? cleanText(row[col.week]) : '';
    const month = col.month != null ? cleanText(row[col.month]) : '';
    const hours = col.hours != null ? cleanText(row[col.hours]) : '';
    const unitRaw = col.unit != null ? cleanText(row[col.unit]) : '';
    const rowType = rowTypeFor(month, weekText, hours, unitRaw);
    let week = weekFromText(weekText);

    if (week == null && rowType === 'tatil') {
      let nextWeek: number | null = null;
      for (let j = i + 1; j < rows.length; j++) {
        const futureWeekText = col.week != null ? cleanText(rows[j][col.week]) : '';
        const futureWeek = weekFromText(futureWeekText);
        if (futureWeek != null) {
          nextWeek = futureWeek;
          break;
        }
      }
      week = nextWeek ?? (lastWeek == null ? 1 : lastWeek + 1);
    }
    if (week == null || week > 50) continue;
    if (rowType === 'normal') lastWeek = week;

    let process = col.process != null ? cleanText(row[col.process]) : '';
    let outcomes = col.outcomes != null ? cleanText(row[col.outcomes]) : '';
    let differentiation = col.differentiation != null ? cleanText(row[col.differentiation]) : '';
    let extra = '';
    if (schoolType === 'sosyal_bilimler') {
      const pSplit = splitStarNote(process);
      process = pSplit.base;
      if (pSplit.extra) extra += `${pSplit.extra}\n`;
      const oSplit = splitStarNote(outcomes);
      outcomes = oSplit.base;
      if (oSplit.extra) extra += `${oSplit.extra}\n`;
      const dSplit = splitStarNote(differentiation);
      differentiation = dSplit.base;
      if (dSplit.extra && !/işareti ile uygun satırlarda/i.test(dSplit.extra)) {
        extra += `${dSplit.extra}\n`;
      }
    }

    const matchKey = rowType === 'normal'
      ? `week:${week}`
      : `${rowType}:${normalizeCompare(`${month} ${weekText}`) || week}`;

    parsed.push({
      grade,
      subject: 'Coğrafya',
      plan_variant: planVariant,
      week_no: week,
      month,
      hours,
      hours_total: rowType === 'normal' ? hoursTotal(hours) : undefined,
      unit: unitRaw,
      topic: col.topic != null ? cleanText(row[col.topic]) : '',
      outcome_codes: outcomeCodes(outcomes, false),
      outcomes,
      process_components: process,
      assessment: col.assessment != null ? cleanText(row[col.assessment]) : '',
      sel_skills: col.sel != null ? cleanText(row[col.sel]) : '',
      values: col.values != null ? cleanText(row[col.values]) : '',
      literacy_skills: col.literacy != null ? cleanText(row[col.literacy]) : '',
      special_days: col.special != null ? cleanText(row[col.special]) : '',
      differentiation,
      school_based_planning: col.schoolPlan != null ? cleanText(row[col.schoolPlan]) : '',
      row_type: rowType,
      extra_activities: extra.trim() || undefined,
      school_type: schoolType,
      source_file: path.basename(file),
      source_sheet: sheetName,
      source_row: i + 1,
      match_key: matchKey,
    });
  }

  const grouped = new Map<string, SourceRow[]>();
  for (const row of parsed) {
    const key = `${row.grade}:${row.plan_variant}:${row.row_type}:${row.week_no}:${row.match_key}`;
    const bucket = grouped.get(key) ?? [];
    bucket.push(row);
    grouped.set(key, bucket);
  }
  return [...grouped.values()].map(mergePlanRows);
}

function parseGrade12(
  schoolType: SchoolType,
  file: string,
  sheetName: string,
  sheet: XLSX.WorkSheet,
  planVariant: string,
): SourceRow[] {
  const raw = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1, defval: '', blankrows: true }) as string[][];
  const original = raw.map((row) => row.map((cell) => String(cell ?? '')));
  const rows = original.map((row) => [...row]);
  fillMerges(sheet, rows);
  const headerIndex = findHeaderRow(rows, true);
  if (headerIndex < 0) return [];
  const headers = rows[headerIndex].map(normalizeHeader);
  const col = {
    month: colIndex(headers, ['AY']),
    week: colIndex(headers, ['HAFTA']),
    hours: colIndex(headers, ['DERS SAATİ', 'SAAT']),
    unit: colIndex(headers, ['ÜNİTE']),
    topic: colIndex(headers, ['KONU']),
    outcomes: colIndex(headers, ['KAZANIM']),
    process: colIndex(headers, ['KAZANIM AÇIKLAMASI', 'AÇIKLAMASI']),
    assessment: colIndex(headers, ['ÖLÇME VE DEĞERLENDİRME']),
    method: colIndex(headers, ['YÖNTEM VE TEKNİKLER']),
    special: colIndex(headers, ['BELİRLİ']),
    outside: colIndex(headers, ['OKUL DIŞI']),
  };

  const grouped = new Map<string, SourceRow[]>();
  let lastWeek: number | null = null;
  for (let i = headerIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    const originalRow = original[i] || [];
    const month = col.month != null ? cleanText(row[col.month]) : '';
    const weekText = col.week != null ? cleanText(row[col.week]) : '';
    const hours = col.hours != null ? cleanText(row[col.hours]) : '';
    const unit = col.unit != null ? cleanText(row[col.unit]) : '';
    const topic = col.topic != null ? cleanText(row[col.topic]) : '';
    const rowType = rowTypeFor(month, weekText, hours, unit);

    const hasOwnContent = rowType !== 'normal' || [
      col.unit, col.topic, col.outcomes, col.process, col.assessment, col.method, col.special, col.outside,
    ].some((index) => index != null && cleanText(originalRow[index]).length > 0);
    if (!hasOwnContent) continue;

    let week = weekFromText(weekText);
    if (week == null && rowType === 'tatil') {
      let nextWeek: number | null = null;
      for (let j = i + 1; j < rows.length; j++) {
        const futureWeek = weekFromText(col.week != null ? cleanText(rows[j][col.week]) : '');
        if (futureWeek != null) {
          nextWeek = futureWeek;
          break;
        }
      }
      week = nextWeek ?? (lastWeek == null ? 1 : lastWeek + 1);
    }
    if (week == null || week > 50) continue;
    if (rowType === 'normal') lastWeek = week;

    const outcomesText = col.outcomes != null ? cleanText(row[col.outcomes]) : '';
    const processText = col.process != null ? cleanText(row[col.process]) : '';
    const matchKey = rowType === 'normal'
      ? `week:${week}`
      : `${rowType}:${normalizeCompare(`${month} ${weekText}`) || week}`;

    const sourceRow: SourceRow = {
      grade: 12,
      subject: 'Coğrafya',
      plan_variant: planVariant,
      week_no: week,
      month,
      hours,
      hours_total: rowType === 'normal' ? hoursTotal(hours) : undefined,
      unit,
      topic,
      outcome_codes: outcomeCodes(outcomesText, true),
      outcomes: outcomesText,
      process_components: processText,
      assessment: col.assessment != null ? cleanText(row[col.assessment]) : '',
      differentiation: col.method != null ? cleanText(row[col.method]) : '',
      special_days: col.special != null ? cleanText(row[col.special]) : '',
      school_based_planning: col.outside != null ? cleanText(row[col.outside]) : '',
      row_type: rowType,
      school_type: schoolType,
      source_file: path.basename(file),
      source_sheet: sheetName,
      source_row: i + 1,
      match_key: matchKey,
    };
    const key = `${sourceRow.grade}:${sourceRow.plan_variant}:${sourceRow.row_type}:${sourceRow.week_no}:${sourceRow.match_key}`;
    const bucket = grouped.get(key) ?? [];
    bucket.push(sourceRow);
    grouped.set(key, bucket);
  }
  return [...grouped.values()].map(mergePlanRows);
}

function parseWorkbook(file: string, schoolType: SchoolType): SourceRow[] {
  const wb = XLSX.readFile(file);
  const rows: SourceRow[] = [];
  for (const sheetName of wb.SheetNames) {
    const info = sheetVariant(sheetName);
    if (!info) continue;
    const sheet = wb.Sheets[sheetName];
    if (info.grade === 12) {
      rows.push(...parseGrade12(schoolType, file, sheetName, sheet, info.plan_variant));
    } else {
      rows.push(...parseCommonSheet(schoolType, file, sheetName, sheet, info.grade, info.plan_variant));
    }
  }
  return rows;
}

function canonicalKey(row: SourceRow) {
  return row.row_type === 'normal'
    ? `week:${row.week_no}`
    : `${row.row_type}:${normalizeCompare(row.month) || row.week_no}`;
}

function comparableRow(row: SourceRow) {
  return JSON.stringify({
    week_no: row.week_no,
    hours_total: row.hours_total ?? null,
    unit: normalizeCompare(row.unit),
    topic: normalizeCompare(row.topic),
    outcome_codes: normalizeCompare(row.outcome_codes),
    outcomes: normalizeCompare(row.outcomes),
    process_components: normalizeCompare(row.process_components),
    row_type: row.row_type,
  });
}

function toPlanRow(row: SourceRow, schoolType: SchoolType | null, includeExtra = false): PlanRow {
  return {
    grade: row.grade,
    subject: 'Coğrafya',
    plan_variant: row.plan_variant,
    week_no: row.week_no,
    month: row.month,
    hours: row.hours,
    hours_total: row.hours_total,
    unit: row.unit,
    topic: row.topic,
    outcome_codes: row.outcome_codes,
    outcomes: row.outcomes,
    process_components: row.process_components,
    assessment: row.assessment,
    sel_skills: row.sel_skills,
    values: row.values,
    literacy_skills: row.literacy_skills,
    special_days: row.special_days,
    differentiation: row.differentiation,
    school_based_planning: row.school_based_planning,
    row_type: row.row_type,
    extra_activities: includeExtra ? row.extra_activities : undefined,
    school_type: schoolType,
    source_file: row.source_file,
    source_sheet: row.source_sheet,
    source_row: row.source_row,
  };
}

function rowsForBucket(grade: number, planVariant: string, sources: Record<SchoolType, SourceRow[]>) {
  const byKey = new Map<string, Partial<Record<SchoolType, SourceRow>>>();
  for (const school of ['anadolu', 'fen', 'sosyal_bilimler'] as SchoolType[]) {
    for (const row of sources[school].filter((r) => r.grade === grade && r.plan_variant === planVariant)) {
      const key = canonicalKey(row);
      const bucket = byKey.get(key) ?? {};
      bucket[school] = row;
      byKey.set(key, bucket);
    }
  }

  const result: PlanRow[] = [];
  for (const bySchool of byKey.values()) {
    const anadolu = bySchool.anadolu;
    const fen = bySchool.fen;
    const sosyal = bySchool.sosyal_bilimler;
    const present = [anadolu, fen, sosyal].filter((x): x is SourceRow => Boolean(x));
    if (!present.length) continue;

    const allThree = Boolean(anadolu && fen && sosyal);
    const sameAll = allThree
      && comparableRow(anadolu!) === comparableRow(fen!)
      && comparableRow(anadolu!) === comparableRow(sosyal!);

    if (sameAll) {
      result.push(toPlanRow(anadolu!, null));
      if (sosyal!.extra_activities) {
        result.push(toPlanRow(sosyal!, 'sosyal_bilimler', true));
      }
      continue;
    }

    if (anadolu && fen && comparableRow(anadolu) === comparableRow(fen)) {
      result.push(toPlanRow(anadolu, null));
      if (sosyal) result.push(toPlanRow(sosyal, 'sosyal_bilimler', true));
      continue;
    }

    if (anadolu) result.push(toPlanRow(anadolu, 'anadolu'));
    if (fen) result.push(toPlanRow(fen, 'fen', true));
    if (sosyal) result.push(toPlanRow(sosyal, 'sosyal_bilimler', true));
  }

  return result;
}

const BUCKETS: Array<{ grade: number; plan_variant: string }> = [
  { grade: 9, plan_variant: '' },
  { grade: 10, plan_variant: '' },
  { grade: 11, plan_variant: '2_saat' },
  { grade: 11, plan_variant: '4_saat' },
  { grade: 12, plan_variant: '2_saat' },
  { grade: 12, plan_variant: '4_saat' },
];

async function main() {
  loadEnvFile();
  const execute = process.argv.includes('--execute');

  const sources: Record<SchoolType, SourceRow[]> = {
    anadolu: parseWorkbook(DEFAULT_FILES.anadolu, 'anadolu'),
    fen: parseWorkbook(DEFAULT_FILES.fen, 'fen'),
    sosyal_bilimler: parseWorkbook(DEFAULT_FILES.sosyal_bilimler, 'sosyal_bilimler'),
  };

  const allRows: PlanRow[] = [];
  for (const { grade, plan_variant } of BUCKETS) {
    allRows.push(...rowsForBucket(grade, plan_variant, sources));
  }

  const report: DryRunReport = {
    by_bucket: {},
    wouldWrite: allRows.length,
  };
  for (const { grade, plan_variant } of BUCKETS) {
    const label = plan_variant ? `${grade}_${plan_variant}` : String(grade);
    const bucketRows = allRows.filter((r) => r.grade === grade && r.plan_variant === plan_variant);
    const schools: Record<string, { total: number; common: number; special: number }> = {};
    for (const school of ['anadolu', 'fen', 'sosyal_bilimler'] as SchoolType[]) {
      const sRows = sources[school].filter((r) => r.grade === grade && r.plan_variant === plan_variant);
      const keys = new Set(sRows.map(canonicalKey));
      const common = bucketRows.filter((r) =>
        r.school_type === null
        && keys.has(r.row_type === 'normal' ? `week:${r.week_no}` : `${r.row_type}:${normalizeCompare(r.month) || r.week_no}`),
      ).length;
      schools[school] = { total: keys.size, common, special: keys.size - common };
    }
    report.by_bucket[label] = { schools };
  }
  console.log(JSON.stringify(report, null, 2));

  if (!execute) {
    console.log('\nDry-run tamamlandı. Veritabanına yazılmadı.');
    return;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !serviceKey) throw new Error('Supabase service env değişkenleri eksik.');
  const supabase: SupabaseClient = createClient(url, serviceKey, { auth: { persistSession: false } });

  const payload = allRows.map((row) => ({ ...row, updated_at: new Date().toISOString() }));
  for (let i = 0; i < payload.length; i += 500) {
    const chunk = payload.slice(i, i + 500);
    const { error } = await supabase
      .from('yearly_plan_rows')
      .upsert(chunk, {
        onConflict: 'grade,subject,week_no,row_type,month,school_type,plan_variant',
        ignoreDuplicates: false,
      });
    if (error) throw new Error(`yearly_plan_rows upsert hatası: ${error.message}`);
  }
  console.log(`Gerçek import tamamlandı: ${payload.length} satır upsert edildi.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
