alter table public.yearly_plan_rows
  add column if not exists unit_id bigint references public.units(id) on delete set null,
  add column if not exists topic_id bigint references public.topics(id) on delete set null;

create index if not exists yearly_plan_rows_unit_id_idx
  on public.yearly_plan_rows (unit_id)
  where unit_id is not null;

create index if not exists yearly_plan_rows_topic_id_idx
  on public.yearly_plan_rows (topic_id)
  where topic_id is not null;
