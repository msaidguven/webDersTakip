create table if not exists public.yearly_plan_rows (
  id bigint generated always as identity primary key,
  grade smallint not null check (grade between 9 and 12),
  subject text not null,
  week_no integer not null check (week_no >= 1),
  month text,
  hours text,
  hours_total smallint,
  unit text,
  topic text,
  outcome_codes text,
  outcomes text,
  process_components text,
  assessment text,
  sel_skills text,
  values text,
  literacy_skills text,
  special_days text,
  differentiation text,
  school_based_planning text,
  row_type text not null default 'normal'
    check (row_type in ('normal', 'tatil', 'okul_temelli', 'sosyal_etkinlik')),
  extra_activities text,
  school_type text
    check (school_type in ('anadolu', 'fen', 'sosyal_bilimler')),
  source_file text,
  source_sheet text,
  source_row integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.yearly_plan_rows is
  'Okul türüne göre çerçeve yıllık plan satırları; school_type NULL tüm okul türleri için ortaktır.';

create unique index if not exists yearly_plan_rows_common_unique
  on public.yearly_plan_rows (grade, subject, week_no, row_type, month, school_type)
  nulls not distinct;

create index if not exists yearly_plan_rows_lookup
  on public.yearly_plan_rows (grade, subject, week_no, school_type);

create index if not exists yearly_plan_rows_subject_grade
  on public.yearly_plan_rows (subject, grade);

alter table public.yearly_plan_rows enable row level security;

drop policy if exists "yearly_plan_rows_public_read" on public.yearly_plan_rows;
create policy "yearly_plan_rows_public_read"
  on public.yearly_plan_rows
  for select
  to anon, authenticated
  using (true);

drop policy if exists "yearly_plan_rows_admin_insert" on public.yearly_plan_rows;
create policy "yearly_plan_rows_admin_insert"
  on public.yearly_plan_rows
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
    )
  );

drop policy if exists "yearly_plan_rows_admin_update" on public.yearly_plan_rows;
create policy "yearly_plan_rows_admin_update"
  on public.yearly_plan_rows
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
    )
  );

drop policy if exists "yearly_plan_rows_admin_delete" on public.yearly_plan_rows;
create policy "yearly_plan_rows_admin_delete"
  on public.yearly_plan_rows
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
    )
  );

grant select on table public.yearly_plan_rows to anon, authenticated;
grant insert, update, delete on table public.yearly_plan_rows to authenticated;
