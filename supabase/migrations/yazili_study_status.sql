-- Öğrenci yazılı çalışma havuzu soru durumu (2026-12-28):
--   learned: Öğrendim (yeşil tik)
--   review:  Tekrar çöz (amber yer imi)
-- Yalnızca giriş yapmış kullanıcı kendi satırlarını okuyup yazabilir (RLS).
create table if not exists public.yazili_question_status (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id bigint not null references public.questions(id) on delete cascade,
  status text not null check (status in ('learned', 'review')),
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists yazili_question_status_user_status_idx
  on public.yazili_question_status (user_id, status);

alter table public.yazili_question_status enable row level security;

drop policy if exists yazili_question_status_own_select on public.yazili_question_status;
create policy yazili_question_status_own_select
  on public.yazili_question_status for select to authenticated
  using (user_id = auth.uid());

drop policy if exists yazili_question_status_own_insert on public.yazili_question_status;
create policy yazili_question_status_own_insert
  on public.yazili_question_status for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists yazili_question_status_own_update on public.yazili_question_status;
create policy yazili_question_status_own_update
  on public.yazili_question_status for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists yazili_question_status_own_delete on public.yazili_question_status;
create policy yazili_question_status_own_delete
  on public.yazili_question_status for delete to authenticated
  using (user_id = auth.uid());

revoke all on public.yazili_question_status from anon, authenticated;
grant select, insert, update, delete on public.yazili_question_status to authenticated;
