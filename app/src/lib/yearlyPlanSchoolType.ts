import type { SupabaseClient } from '@supabase/supabase-js';

export type SchoolType = 'anadolu' | 'fen' | 'sosyal_bilimler';

export type YearlyPlanRow = {
  grade: number;
  subject: string;
  plan_variant: string;
  week_no: number;
  month: string | null;
  hours: string | null;
  hours_total: number | null;
  unit: string | null;
  topic: string | null;
  outcome_codes: string | null;
  outcomes: string | null;
  process_components: string | null;
  assessment: string | null;
  sel_skills: string | null;
  values: string | null;
  literacy_skills: string | null;
  special_days: string | null;
  differentiation: string | null;
  school_based_planning: string | null;
  row_type: 'normal' | 'tatil' | 'okul_temelli' | 'sosyal_etkinlik';
  extra_activities: string | null;
  school_type: SchoolType | null;
};

export const YEARLY_PLAN_SUBJECTS: Record<string, string> = {
  fizik: 'Fizik',
  kimya: 'Kimya',
  biyoloji: 'Biyoloji',
  cografya: 'Coğrafya',
};

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  anadolu: 'Anadolu Lisesi',
  fen: 'Fen Lisesi',
  sosyal_bilimler: 'Sosyal Bilimler Lisesi',
};

export function resolvePlanVariant(subject: string, grade: number, saatParam?: string): string {
  if (subject === 'Coğrafya' && (grade === 11 || grade === 12)) {
    return saatParam === '4' || saatParam === '4_saat' ? '4_saat' : '2_saat';
  }
  return '';
}

export function schoolTypeAvailable(grade: number, schoolType: SchoolType, subject = 'Fizik') {
  if (subject === 'Coğrafya') return true;
  if (subject === 'Biyoloji') return schoolType !== 'sosyal_bilimler';
  return schoolType !== 'sosyal_bilimler' || grade <= 10;
}

export async function getYearlyPlanRows(
  supabase: SupabaseClient,
  grade: number,
  subject: string,
  schoolType: SchoolType,
  planVariant = '',
) {
  if (!schoolTypeAvailable(grade, schoolType, subject)) return [];

  const { data, error } = await supabase
    .from('yearly_plan_rows')
    .select('*')
    .eq('grade', grade)
    .eq('subject', subject)
    .eq('plan_variant', planVariant)
    .or(`school_type.is.null,school_type.eq.${schoolType}`)
    .order('week_no', { ascending: true })
    .order('source_row', { ascending: true });

  if (error) throw error;

  const rows = (data as unknown as YearlyPlanRow[] | null) ?? [];
  const selected = new Map<string, YearlyPlanRow>();
  for (const row of rows) {
    const key = `${row.week_no}:${row.row_type}:${row.month ?? ''}`;
    if (row.school_type === schoolType) selected.set(key, row);
    else if (!selected.has(key)) selected.set(key, row);
  }
  return [...selected.values()].sort((a, b) =>
    a.week_no - b.week_no || a.row_type.localeCompare(b.row_type, 'tr'),
  );
}
