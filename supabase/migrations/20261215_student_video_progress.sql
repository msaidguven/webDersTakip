-- Aşama 6: Öğrenci video izleme ilerlemesi ve öğrenme notları
-- Mevcut studio_video_projects veya diğer tablolara dokunmaz.

create table if not exists public.student_video_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  video_id text not null,
  last_position_sec double precision not null default 0 check (last_position_sec >= 0),
  duration_sec double precision not null default 0 check (duration_sec >= 0),
  watched_percentage smallint not null default 0 check (watched_percentage between 0 and 100),
  completed_scene_ids text[] not null default '{}'::text[],
  completed boolean not null default false,
  last_watched_at timestamptz not null default now(),
  completed_at timestamptz null,
  notes jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint student_video_progress_pkey primary key (user_id, video_id)
);

create index if not exists svp_user_last_watched_idx
  on public.student_video_progress (user_id, last_watched_at desc);

create index if not exists svp_video_completed_idx
  on public.student_video_progress (video_id)
  where completed = true;

alter table public.student_video_progress enable row level security;

drop policy if exists "svp_own_select" on public.student_video_progress;
create policy "svp_own_select" on public.student_video_progress
  for select using (auth.uid() = user_id);

drop policy if exists "svp_own_insert" on public.student_video_progress;
create policy "svp_own_insert" on public.student_video_progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "svp_own_update" on public.student_video_progress;
create policy "svp_own_update" on public.student_video_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update on public.student_video_progress to authenticated;
