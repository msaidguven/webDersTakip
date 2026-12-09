alter table public.yearly_plan_rows
  add column if not exists plan_variant text not null default '';

drop index if exists public.yearly_plan_rows_common_unique;

create unique index if not exists yearly_plan_rows_common_unique
  on public.yearly_plan_rows (grade, subject, week_no, row_type, month, school_type, plan_variant)
  nulls not distinct;

create index if not exists yearly_plan_rows_lookup_variant
  on public.yearly_plan_rows (grade, subject, plan_variant, week_no, school_type);
