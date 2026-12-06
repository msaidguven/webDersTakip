import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as XLSX from 'xlsx';

type SchoolType = 'anadolu' | 'fen' | 'sosyal_bilimler';
type RowType = 'normal' | 'tatil' | 'okul_temelli' | 'sosyal_etkinlik';

type PlanRow = {
  grade: number;
  subject: 'Fizik';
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

type SourceRow = Omit<PlanRow, 'subject' | 'school_type'> & {
  subject: 'Fizik';
  school_type: SchoolType;
  match_key: string;
  source_file: string;
  source_sheet: string;
};

type Difference = {
  grade: number;
  school_type: SchoolType;
  week_no: number | null;
  category: 'içerik' | 'yazım' | ' * öneri' | 'düzen';
  reason: string;
};

type DryRunReport = {
  by_grade: Record<string, {
    schools: Record<string, { total: number; common: number; special: number }>;
    categories: Record<string, number>;
  }>;
  unmatched_grade_12: Array<{ week_no: number; anadolu: boolean; fen: boolean }>;
  corrections: Array<{ grade: number; school_type: SchoolType; field: string; from: string; to: string }>;
  wouldWrite: number;
};

const CORRECTIONS: DryRunReport['corrections'] = [];

const ROOT = process.cwd();
const DEFAULT_FILES: Record<SchoolType, string> = {
  anadolu: '/home/msg/İndirilenler/yıllık planlar/fizik-dersi-taslak-yillik-planlar_20260827_083757_124/fizik yp/2026-2027 ANADOLU LİSESİ  TASLAK YILLIK PLAN inceleme.xlsx',
  fen: '/home/msg/İndirilenler/yıllık planlar/fizik-dersi-taslak-yillik-planlar_20260827_083757_124/fizik yp/2026-2027 FEN LİSESİ TASLAK YILLIK PLAN inceleme.xlsx',
  sosyal_bilimler: '/home/msg/İndirilenler/yıllık planlar/fizik-dersi-taslak-yillik-planlar_20260827_083757_124/fizik yp/2026-2027 SOSYAL BİLİMLER LİSESİ TASLAK YILLIK PLAN inceleme.xlsx',
};

const TYPO_MAP: Record<string, string> = {
  mrvcut: 'mevcut',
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
    .replace(/mrvcut/g, 'mevcut')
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
    } else if (headers.includes('HAFTA') && headers.some((h) => h.includes('ÜNİTE') || h === 'TEMA')) return i;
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
  return String(value ?? '').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function splitFenStar(value: unknown): { base: string; extra: string } {
  const text = cleanText(value);
  if (text.startsWith('*')) return { base: '', extra: text };
  const starIndex = text.search(/\s+\*/);
  if (starIndex < 0) return { base: text, extra: '' };
  return {
    base: text.slice(0, starIndex).trim(),
    extra: text.slice(starIndex).trim(),
  };
}

function applyTypos(value: unknown) {
  let text = cleanText(value);
  text = text.replace(/Farklılaştırma etkinliklerine süreç bileşenleri sütununda\s*['’]*\*['’]*\s*işareti ile uygun satırlarda yer verilmiştir\./gi, '');
  for (const [bad, good] of Object.entries(TYPO_MAP)) {
    text = text.replace(new RegExp(`\\b${bad}\\b`, 'gi'), good);
  }
  return text;
}

function weekFromText(value: unknown) {
  const match = String(value ?? '').match(/(\d+)\.\s*Hafta/i);
  return match ? Number(match[1]) : null;
}

function hoursTotal(value: unknown) {
  const numbers = String(value ?? '').match(/\d+/g)?.map(Number) ?? [];
  return numbers.length ? numbers.reduce((sum, n) => sum + n, 0) : undefined;
}

function rowTypeFor(month: string, weekText: string, hours: string): RowType {
  const haystack = `${month} ${weekText} ${hours}`.toLocaleUpperCase('tr');
  if (/ARA\s+TATİL|YARIYIL\s+TATİLİ|YARIYIL TATİL/i.test(haystack)) return 'tatil';
  if (/SOSYAL\s+ETKİNLİK/i.test(haystack)) return 'sosyal_etkinlik';
  if (/OKUL\s+TEMELLİ\s+PLANLAMA/i.test(haystack)) return 'okul_temelli';
  return 'normal';
}

function outcomeCodes(value: unknown) {
  const codes = String(value ?? '').match(/FİZ\.\d+(?:\.\d+(?:\.[\wçğıöşü]+)*)?/giu) ?? [];
  return [...new Set(codes.map((code) => code.trim()))].join(', ');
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

function parseCommonSheet(schoolType: SchoolType, file: string, sheetName: string, sheet: XLSX.WorkSheet): SourceRow[] {
  const raw = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1, defval: '', blankrows: true }) as string[][];
  const original = raw.map((row) => row.map((cell) => String(cell ?? '')));
  const rows = original.map((row) => [...row]);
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

  const parsed: Array<SourceRow & { physicalIndex: number }> = [];
  let lastWeek: number | null = null;
  for (let i = headerIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    const weekText = col.week != null ? cleanText(row[col.week]) : '';
    const month = col.month != null ? cleanText(row[col.month]) : '';
    const hours = col.hours != null ? cleanText(row[col.hours]) : '';
    const rowType = rowTypeFor(month, weekText, hours);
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
    if (week == null) continue;
    if (week > 50) continue;
    if (rowType === 'normal') lastWeek = week;

    let process = col.process != null ? cleanText(row[col.process]) : '';
    let outcomes = col.outcomes != null ? cleanText(row[col.outcomes]) : '';
    let extra = '';
    if (schoolType === 'fen') {
      const processSplit = splitFenStar(process);
      process = applyTypos(processSplit.base);
      extra += processSplit.extra ? `${processSplit.extra}\n` : '';
      const outcomeSplit = splitFenStar(outcomes);
      outcomes = applyTypos(outcomeSplit.base);
      extra += outcomeSplit.extra ? `${outcomeSplit.extra}\n` : '';
    } else {
      process = applyTypos(process);
      outcomes = applyTypos(outcomes);
    }

    const gradeMatch = sheetName.match(/(\d{1,2})/);
    const grade = gradeMatch ? Number(gradeMatch[1]) : null;
    if (!grade || grade < 9 || grade > 12) continue;

    for (const [field, value] of [
      ['unit', col.unit != null ? row[col.unit] : ''],
      ['topic', col.topic != null ? row[col.topic] : ''],
      ['outcomes', col.outcomes != null ? row[col.outcomes] : ''],
      ['process_components', col.process != null ? row[col.process] : ''],
      ['differentiation', col.differentiation != null ? row[col.differentiation] : ''],
    ] as const) {
      const rawText = String(value ?? '');
      if (/\bmrvcut\b/i.test(rawText)) {
        CORRECTIONS.push({
          grade,
          school_type: schoolType,
          field,
          from: 'mrvcut',
          to: 'mevcut',
        });
      }
    }

    const unit = col.unit != null ? applyTypos(cleanText(row[col.unit])) : '';
    const topic = col.topic != null ? applyTypos(cleanText(row[col.topic])) : '';
    const assessment = col.assessment != null ? applyTypos(cleanText(row[col.assessment])) : '';
    const sel = col.sel != null ? applyTypos(cleanText(row[col.sel])) : '';
    const values = col.values != null ? applyTypos(cleanText(row[col.values])) : '';
    const literacy = col.literacy != null ? applyTypos(cleanText(row[col.literacy])) : '';
    const special = col.special != null ? applyTypos(cleanText(row[col.special])) : '';
    let differentiation = col.differentiation != null ? applyTypos(cleanText(row[col.differentiation])) : '';
    const schoolPlan = col.schoolPlan != null ? applyTypos(cleanText(row[col.schoolPlan])) : '';

    if (schoolType === 'fen') {
      const differentiationSplit = splitFenStar(differentiation);
      differentiation = differentiationSplit.base;
      extra += differentiationSplit.extra ? `${differentiationSplit.extra}\n` : '';
    }

    const matchKey = rowType === 'normal'
      ? `week:${week}`
      : `${rowType}:${normalizeCompare(`${month} ${weekText}`) || week}`;

    parsed.push({
      grade,
      subject: 'Fizik',
      week_no: week,
      month,
      hours,
      hours_total: hoursTotal(hours),
      unit,
      topic,
      outcome_codes: applyTypos(outcomeCodes(outcomes)),
      outcomes,
      process_components: process,
      assessment,
      sel_skills: sel,
      values,
      literacy_skills: literacy,
      special_days: special,
      differentiation,
      school_based_planning: schoolPlan,
      row_type: rowType,
      extra_activities: extra.trim() || undefined,
      school_type: schoolType,
      source_file: file,
      source_sheet: sheetName,
      source_row: i + 1,
      match_key: matchKey,
      physicalIndex: i,
    });
  }

  const grouped = new Map<string, SourceRow[]>();
  for (const row of parsed) {
    const clean = { ...row };
    delete (clean as Partial<typeof clean>).physicalIndex;
    const key = `${clean.grade}:${clean.row_type}:${clean.week_no}:${clean.match_key}`;
    const bucket = grouped.get(key) ?? [];
    bucket.push(clean);
    grouped.set(key, bucket);
  }
  return [...grouped.values()].map(mergePlanRows);
}

function parseGrade12(schoolType: SchoolType, file: string, sheetName: string, sheet: XLSX.WorkSheet): SourceRow[] {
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
    outcomeCodes: colIndex(headers, ['KAZANIM']),
    outcomes: colIndex(headers, ['KAZANIM AÇIKLAMASI', 'AÇIKLAMASI']),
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
    const hasOwnContent = [
      col.unit, col.topic, col.outcomeCodes, col.outcomes, col.assessment, col.method, col.special, col.outside,
    ].some((index) => index != null && cleanText(originalRow[index]).length > 0);
    if (!hasOwnContent) continue;
    const month = col.month != null ? cleanText(row[col.month]) : '';
    const weekText = col.week != null ? cleanText(row[col.week]) : '';
    let week = weekFromText(weekText);
    if (week == null && lastWeek != null) week = lastWeek + 1;
    if (week == null || week > 50) continue;
    lastWeek = week;
    const hours = col.hours != null ? cleanText(row[col.hours]) : '';
    const rowType = rowTypeFor(month, weekText, hours);
    const codeText = col.outcomeCodes != null ? cleanText(row[col.outcomeCodes]) : '';
    const outcomeText = col.outcomes != null ? cleanText(row[col.outcomes]) : '';
    for (const [field, value] of [['outcomes', outcomeText], ['outcome_codes', codeText]] as const) {
      if (/\bmrvcut\b/i.test(String(value))) {
        CORRECTIONS.push({ grade: 12, school_type: schoolType, field, from: 'mrvcut', to: 'mevcut' });
      }
    }
    const sourceRow: SourceRow = {
      grade: 12,
      subject: 'Fizik',
      week_no: week,
      month,
      hours,
      hours_total: hoursTotal(hours),
      unit: col.unit != null ? applyTypos(cleanText(row[col.unit])) : '',
      topic: col.topic != null ? applyTypos(cleanText(row[col.topic])) : '',
      outcome_codes: applyTypos(outcomeCodes(codeText)),
      outcomes: applyTypos(outcomeText),
      process_components: applyTypos(outcomeText),
      assessment: col.assessment != null ? applyTypos(cleanText(row[col.assessment])) : '',
      differentiation: col.method != null ? applyTypos(cleanText(row[col.method])) : '',
      special_days: col.special != null ? applyTypos(cleanText(row[col.special])) : '',
      school_based_planning: col.outside != null ? applyTypos(cleanText(row[col.outside])) : '',
      row_type: rowType,
      school_type: schoolType,
      source_file: file,
      source_sheet: sheetName,
      source_row: i + 1,
      match_key: rowType === 'normal' ? `week:${week}` : `${rowType}:${normalizeCompare(`${month} ${weekText}`) || week}`,
    };
    const key = `${rowType}:${week}:${normalizeCompare(month)}`;
    const bucket = grouped.get(key) ?? [];
    bucket.push(sourceRow);
    grouped.set(key, bucket);
  }
  return [...grouped.values()].map(mergePlanRows);
}

async function parseWorkbook(file: string, schoolType: SchoolType) {
  const wb = XLSX.read(fs.readFileSync(file), { type: 'buffer' });
  const rows: SourceRow[] = [];
  for (const sheetName of wb.SheetNames) {
    const sheet = wb.Sheets[sheetName];
    let sheetRows: SourceRow[];
    if (/12\.\s*SINIF|12\. SINIF/i.test(sheetName)) {
      sheetRows = parseGrade12(schoolType, file, sheetName, sheet);
    } else {
      sheetRows = parseCommonSheet(schoolType, file, sheetName, sheet);
    }
    rows.push(...sheetRows);
  }
  return rows;
}

function comparableRow(row: SourceRow | PlanRow) {
  return [
    'month', 'hours', 'unit', 'topic', 'outcome_codes', 'outcomes', 'process_components',
    'assessment', 'sel_skills', 'values', 'literacy_skills', 'special_days',
    'differentiation', 'school_based_planning', 'row_type', 'extra_activities',
  ].map((field) => normalizeCompare((row as Record<string, unknown>)[field])).join('|');
}

function canonicalKey(row: SourceRow) {
  return row.row_type === 'normal'
    ? `week:${row.week_no}`
    : `${row.row_type}:${normalizeCompare(row.month) || row.week_no}`;
}

function rowsForFinal(
  grade: number,
  sources: Record<SchoolType, SourceRow[]>,
): { rows: PlanRow[]; differences: Difference[]; unmatched12: Array<{ week_no: number; anadolu: boolean; fen: boolean }>; corrections: DryRunReport['corrections'] } {
  const result: PlanRow[] = [];
  const differences: Difference[] = [];
  const corrections: DryRunReport['corrections'] = [];
  const unmatched12: Array<{ week_no: number; anadolu: boolean; fen: boolean }> = [];
  const presentSchools = (Object.keys(sources) as SchoolType[]).filter((school) => sources[school].length);

  const keys = new Set<string>();
  for (const school of presentSchools) {
    for (const row of sources[school]) if (row.grade === grade) keys.add(canonicalKey(row));
  }

  for (const key of [...keys].sort()) {
    const bySchool: Partial<Record<SchoolType, SourceRow>> = {};
    for (const school of presentSchools) {
      bySchool[school] = sources[school].find((row) => row.grade === grade && canonicalKey(row) === key);
    }
    const present = presentSchools.filter((school) => bySchool[school]);
    const baseCandidates = [bySchool.anadolu, bySchool.sosyal_bilimler, bySchool.fen].filter(Boolean) as SourceRow[];
    const base = baseCandidates[0];
    if (!base) continue;

    const comparisons = present.map((school) => ({
      school,
      row: bySchool[school] as SourceRow,
      equalBase: normalizeCompare((bySchool[school] as SourceRow).extra_activities ?? '') === '',
    }));

    let isCommon = true;
    let starOnly = false;
    for (const item of comparisons) {
      const other = item.row;
      const baseNoExtra = { ...base, extra_activities: undefined };
      const otherNoExtra = { ...other, extra_activities: undefined };
      if (comparableRow(baseNoExtra) !== comparableRow(otherNoExtra)) {
        isCommon = false;
      }
      if (normalizeCompare(other.extra_activities) && normalizeCompare(other.extra_activities) !== normalizeCompare(base.extra_activities)) {
        starOnly = true;
      }
    }


    if (isCommon && !comparisons.some((item) => item.row.extra_activities)) {
      result.push({
        grade,
        subject: 'Fizik',
        week_no: base.week_no,
        month: base.month,
        hours: base.hours,
        hours_total: base.hours_total,
        unit: base.unit,
        topic: base.topic,
        outcome_codes: base.outcome_codes,
        outcomes: base.outcomes,
        process_components: base.process_components,
        assessment: base.assessment,
        sel_skills: base.sel_skills,
        values: base.values,
        literacy_skills: base.literacy_skills,
        special_days: base.special_days,
        differentiation: base.differentiation,
        school_based_planning: base.school_based_planning,
        row_type: base.row_type,
        school_type: null,
        source_file: base.source_file,
        source_sheet: base.source_sheet,
        source_row: base.source_row,
      });
    } else if (grade !== 12 && isCommon && starOnly && bySchool.fen) {
      const fen = bySchool.fen;
      result.push({
        grade,
        subject: 'Fizik',
        week_no: base.week_no,
        month: base.month,
        hours: base.hours,
        hours_total: base.hours_total,
        unit: base.unit,
        topic: base.topic,
        outcome_codes: base.outcome_codes,
        outcomes: base.outcomes,
        process_components: base.process_components,
        assessment: base.assessment,
        sel_skills: base.sel_skills,
        values: base.values,
        literacy_skills: base.literacy_skills,
        special_days: base.special_days,
        differentiation: base.differentiation,
        school_based_planning: base.school_based_planning,
        row_type: base.row_type,
        extra_activities: undefined,
        school_type: null,
      });
      result.push({
        ...{
          grade,
          subject: 'Fizik',
          week_no: fen.week_no,
          month: fen.month,
          hours: fen.hours,
          hours_total: fen.hours_total,
          unit: fen.unit,
          topic: fen.topic,
          outcome_codes: fen.outcome_codes,
          outcomes: fen.outcomes,
          process_components: fen.process_components,
          assessment: fen.assessment,
          sel_skills: fen.sel_skills,
          values: fen.values,
          literacy_skills: fen.literacy_skills,
          special_days: fen.special_days,
          differentiation: fen.differentiation,
          school_based_planning: fen.school_based_planning,
          row_type: fen.row_type,
          extra_activities: fen.extra_activities,
          school_type: 'fen' as const,
        },
      });
      differences.push({ grade, school_type: 'fen', week_no: base.week_no, category: ' * öneri', reason: 'Fen sütununda yalnızca "*" ile başlayan ek öneri bulundu.' });
    } else {
      for (const school of present) {
        const row = bySchool[school] as SourceRow;
        result.push({
          ...row,
          school_type: school,
          subject: 'Fizik',
        });
      }
      const missingSchool = presentSchools.find((school) => !bySchool[school]);
      for (const school of present) {
        const category = grade === 12
          ? 'içerik'
          : missingSchool
            ? 'düzen'
            : 'içerik';
        differences.push({
          grade,
          school_type: school,
          week_no: base.week_no,
          category,
          reason: grade === 12
            ? 'Anadolu/Fen içeriği veya ders saatleri aynı hafta içinde farklı.'
            : missingSchool
              ? `${missingSchool} okul türünde bu hafta satır bulunmadı veya tatil satırı farklı konumda.`
              : 'Okul türleri arasında satır içeriği farklı.',
        });
      }
    }

    if (grade === 12) {
      const anadolu = Boolean(bySchool.anadolu);
      const fen = Boolean(bySchool.fen);
      if (anadolu !== fen) unmatched12.push({ week_no: base.week_no, anadolu, fen });
    }
  }

  return { rows: result, differences, unmatched12, corrections };
}

function dryRunReport(finalRows: PlanRow[], differences: Difference[], unmatched12: DryRunReport['unmatched_grade_12'], corrections: DryRunReport['corrections'], sources: Record<SchoolType, SourceRow[]>) {
  const report: DryRunReport = {
    by_grade: {},
    unmatched_grade_12: unmatched12,
    corrections,
    wouldWrite: finalRows.length,
  };
  for (const grade of [9, 10, 11, 12]) {
    const gradeRows = finalRows.filter((row) => row.grade === grade);
    const schools: Record<string, { total: number; common: number; special: number }> = {};
    for (const school of ['anadolu', 'fen', 'sosyal_bilimler'] as SchoolType[]) {
      if (grade === 12 && school === 'sosyal_bilimler') continue;
      if (grade >= 11 && school === 'sosyal_bilimler') continue;
      const sourceRows = sources[school].filter((row) => row.grade === grade);
      if (!sourceRows.length) continue;
      const keys = new Set(sourceRows.map(canonicalKey));
      const common = gradeRows.filter((row) => row.school_type === null && keys.has(row.row_type === 'normal' ? `week:${row.week_no}` : `${row.row_type}:${normalizeCompare(row.month) || row.week_no}`)).length;
      schools[school] = { total: keys.size, common, special: keys.size - common };
    }
    const categories: Record<string, number> = { 'içerik': 0, 'yazım': 0, ' * öneri': 0, 'düzen': 0 };
    for (const diff of differences.filter((d) => d.grade === grade)) {
      categories[diff.category] = (categories[diff.category] ?? 0) + 1;
    }
    report.by_grade[String(grade)] = { schools, categories };
  }
  return report;
}

async function main() {
  loadEnvFile();
  const args = process.argv.slice(2);
  const execute = args.includes('--execute');
  const fileOverrides = Object.fromEntries(args.filter((arg) => arg.startsWith('--file=')).map((arg) => {
    const [school, file] = arg.slice('--file='.length).split(':');
    return [school, file];
  })) as Partial<Record<SchoolType, string>>;

  const sources: Record<SchoolType, SourceRow[]> = {
    anadolu: [],
    fen: [],
    sosyal_bilimler: [],
  };

  for (const school of ['anadolu', 'fen', 'sosyal_bilimler'] as SchoolType[]) {
    const file = fileOverrides[school] || DEFAULT_FILES[school];
    if (!fs.existsSync(file)) continue;
    sources[school] = await parseWorkbook(file, school);
  }

  const allRows: PlanRow[] = [];
  const allDifferences: Difference[] = [];
  const allUnmatched: DryRunReport['unmatched_grade_12'] = [];
  const allCorrections: DryRunReport['corrections'] = [];
  for (const grade of [9, 10, 11, 12]) {
    const result = rowsForFinal(grade, sources);
    allRows.push(...result.rows);
    allDifferences.push(...result.differences);
    allUnmatched.push(...result.unmatched12);
  }
  allCorrections.push(...CORRECTIONS);
  for (const correction of CORRECTIONS) {
    allDifferences.push({
      grade: correction.grade,
      school_type: correction.school_type,
      week_no: null,
      category: 'yazım',
      reason: `${correction.field} alanında "${correction.from}" düzeltilerek "${correction.to}" yazıldı.`,
    });
  }

  const report = dryRunReport(allRows, allDifferences, allUnmatched, allCorrections, sources);
  console.log(JSON.stringify(report, null, 2));

  if (!execute) {
    console.log('\nDry-run tamamlandı. Veritabanına yazılmadı.');
    return;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !serviceKey) throw new Error('Supabase service env değişkenleri eksik.');
  const supabase: SupabaseClient = createClient(url, serviceKey, { auth: { persistSession: false } });

  const payload = allRows.map((row) => {
    const { match_key: _matchKey, ...rest } = row as PlanRow & { match_key?: string };
    void _matchKey;
    return {
      ...rest,
      updated_at: new Date().toISOString(),
    };
  });
  for (let i = 0; i < payload.length; i += 500) {
    const chunk = payload.slice(i, i + 500);
    const { error } = await supabase
      .from('yearly_plan_rows')
      .upsert(chunk, { onConflict: 'grade,subject,week_no,row_type,month,school_type', ignoreDuplicates: false });
    if (error) throw new Error(`yearly_plan_rows upsert hatası: ${error.message}`);
  }
  console.log(`Gerçek import tamamlandı: ${payload.length} satır upsert edildi.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
