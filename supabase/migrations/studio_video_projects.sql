-- Sahne tabanlı Video Studio projelerini (taslak ve yayınlanmış) saklar.
-- Mevcut tablolara ve eski videolara dokunmaz (tam geriye dönük uyumluluk).
create table if not exists public.studio_video_projects (
  id text primary key,
  title text not null,
  grade smallint not null default 6,
  subject text not null default 'Sosyal Bilgiler',
  unit text not null default '',
  topic text not null default '',
  topic_id bigint null references public.topics(id) on delete set null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  project_json jsonb not null,
  rendered_video_url text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists studio_video_projects_status_updated_idx
  on public.studio_video_projects (status, updated_at desc);

create index if not exists studio_video_projects_topic_id_idx
  on public.studio_video_projects (topic_id)
  where topic_id is not null;

alter table public.studio_video_projects enable row level security;

-- Öğrenciler yalnızca yönetici tarafından yayınlanmış (published) video derslerini okuyabilir.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'studio_video_projects'
      and policyname = 'Public read published studio video projects'
  ) then
    create policy "Public read published studio video projects"
      on public.studio_video_projects
      for select
      using (status = 'published');
  end if;
end $$;
