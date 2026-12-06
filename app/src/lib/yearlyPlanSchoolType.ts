import type { SupabaseClient } from '@supabase/supabase-js';

export type SchoolType = 'anadolu' | 'fen' | 'sosyal_bilimler';

export type YearlyPlanRow = {
  grade: number;
  subject: string;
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

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  anadolu: 'Anadolu Lisesi',
  fen: 'Fen Lisesi',
  sosyal_bilimler: 'Sosyal Bilimler Lisesi',
};

export function schoolTypeAvailable(grade: number, schoolType: SchoolType) {
  return schoolType !== 'sosyal_bilimler' || grade <= 10;
}

export async function getYearlyPlanRows(
  supabase: SupabaseClient,
  grade: number,
  subject: string,
  schoolType: SchoolType,
) {
  if (!schoolTypeAvailable(grade, schoolType)) return [];

  const { data, error } = await supabase
    .from('yearly_plan_rows')
    .select('*')
    .eq('grade', grade)
    .eq('subject', subject)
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
