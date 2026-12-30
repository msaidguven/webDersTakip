-- Yeni video sistemi için yayınlama durumu ve seçili Azure sesi kaydı.
-- Eski tablolara (studio_video_projects, topic_content_sections vb.) dokunmaz.
-- Öğrenciler yalnızca yayınlanmış (status = 'published') videoları okuyabilir;
-- taslak (draft) videolar hiçbir koşulda eski videonun yerini almaz.

create table if not exists public.video_lessons (
  slug text primary key,
  topic_route text not null,
  title text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  voice text not null default 'tr-TR-Grant:MAI-Voice-2.1',
  published_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists video_lessons_topic_route_status_idx
  on public.video_lessons (topic_route, status);

alter table public.video_lessons enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'video_lessons'
      and policyname = 'Public read published video lessons'
  ) then
    create policy "Public read published video lessons"
      on public.video_lessons
      for select
      using (status = 'published');
  end if;
end $$;
