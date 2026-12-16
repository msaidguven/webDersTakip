-- Aşama 7.2: Ölçeklenebilir Render Kuyruğu, Job Yönetimi ve Studio Video Storage Altyapısı
-- Mevcut studio_video_projects veya diğer tablolara dokunmaz (tam geriye dönük uyumluluk).

create table if not exists public.render_jobs (
  id uuid primary key default gen_random_uuid(),
  project_id text not null references public.studio_video_projects(id) on delete cascade,
  user_id uuid null references auth.users(id) on delete set null,
  status text not null default 'queued' check (
    status in ('queued', 'processing', 'uploading', 'completed', 'failed', 'cancelled')
  ),
  progress smallint not null default 0 check (progress between 0 and 100),
  status_message text null,
  priority smallint not null default 5 check (priority between 1 and 10),
  attempt_count smallint not null default 0 check (attempt_count >= 0),
  max_attempts smallint not null default 3 check (max_attempts >= 1),
  error_message text null,
  worker_id text null,
  cache_key text not null,
  quality text not null default 'hd-1080p',
  output_url text null,
  output_size bigint null,
  storage_path text null,
  lease_expires_at timestamptz null,
  started_at timestamptz null,
  completed_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Aynı proje için aynı anda yalnızca bir aktif (queued/processing/uploading) render işi olabilir.
create unique index if not exists render_jobs_active_project_uniq
  on public.render_jobs (project_id)
  where status in ('queued', 'processing', 'uploading');

create index if not exists render_jobs_queue_idx
  on public.render_jobs (priority desc, created_at asc)
  where status = 'queued';

create index if not exists render_jobs_cache_lookup_idx
  on public.render_jobs (cache_key, completed_at desc)
  where status = 'completed';

create index if not exists render_jobs_project_created_idx
  on public.render_jobs (project_id, created_at desc);

create index if not exists render_jobs_stale_lease_idx
  on public.render_jobs (lease_expires_at)
  where status in ('processing', 'uploading');

alter table public.render_jobs enable row level security;

-- Yalnızca admin kullanıcılar render işlerini okuyabilir. Öğrenciler render kuyruğunu göremez.
drop policy if exists "Admin read render_jobs" on public.render_jobs;
create policy "Admin read render_jobs"
  on public.render_jobs
  for select
  to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
        and coalesce(p.is_banned, false) = false
    )
  );

-- Worker için atomik iş sahiplenme ve süresi dolmuş işleri kurtarma RPC'si
create or replace function public.claim_next_render_job(
  p_worker_id text,
  p_lease_seconds integer default 600
)
returns setof public.render_jobs
language plpgsql
security definer
set search_path = public
as $$
declare
  v_job public.render_jobs;
begin
  -- 1) Süresi dolmuş (worker çökmüş/kapanmış) processing/uploading işlerini kurtar
  update public.render_jobs
  set
    status = case when attempt_count < max_attempts then 'queued' else 'failed' end,
    worker_id = null,
    lease_expires_at = null,
    status_message = case
      when attempt_count < max_attempts then 'Önceki worker yanıt vermedi; iş yeniden kuyruğa alındı.'
      else 'Maksimum deneme sayısına ulaşıldı.'
    end,
    error_message = case
      when attempt_count < max_attempts then error_message
      else coalesce(error_message, 'Render işlemi zaman aşımına uğradı.')
    end,
    updated_at = now()
  where status in ('processing', 'uploading')
    and lease_expires_at is not null
    and lease_expires_at < now();

  -- 2) Kuyruktaki en yüksek öncelikli ve en eski işi atomik olarak sahiplen
  select *
  into v_job
  from public.render_jobs
  where status = 'queued'
  order by priority desc, created_at asc
  for update skip locked
  limit 1;

  if not found then
    return;
  end if;

  update public.render_jobs
  set
    status = 'processing',
    worker_id = p_worker_id,
    attempt_count = attempt_count + 1,
    started_at = coalesce(started_at, now()),
    lease_expires_at = now() + make_interval(secs => greatest(60, p_lease_seconds)),
    status_message = 'Render worker işi devraldı, hazırlanıyor...',
    error_message = null,
    updated_at = now()
  where id = v_job.id
  returning * into v_job;

  return next v_job;
end;
$$;

-- Worker heartbeat & ilerleme güncelleme RPC'si (iptal edilmiş işi veya sahipliği kaybetmiş worker'ı algılar)
create or replace function public.renew_render_job_lease(
  p_job_id uuid,
  p_worker_id text,
  p_lease_seconds integer default 600,
  p_progress smallint default null,
  p_status text default null,
  p_status_message text default null
)
returns setof public.render_jobs
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  update public.render_jobs
  set
    lease_expires_at = now() + make_interval(secs => greatest(60, p_lease_seconds)),
    progress = coalesce(p_progress, progress),
    status = case
      when p_status in ('processing', 'uploading') then p_status
      else status
    end,
    status_message = coalesce(p_status_message, status_message),
    updated_at = now()
  where id = p_job_id
    and worker_id = p_worker_id
    and status in ('processing', 'uploading')
  returning *;
end;
$$;

revoke all on function public.claim_next_render_job(text, integer) from public, anon, authenticated;
grant execute on function public.claim_next_render_job(text, integer) to service_role;

revoke all on function public.renew_render_job_lease(uuid, text, integer, smallint, text, text) from public, anon, authenticated;
grant execute on function public.renew_render_job_lease(uuid, text, integer, smallint, text, text) to service_role;

-- Studio render MP4 çıktıları için Supabase Storage bucket
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('studio-videos', 'studio-videos', true, 524288000, array['video/mp4'])
on conflict (id) do update
set public = true,
    file_size_limit = 524288000,
    allowed_mime_types = array['video/mp4'];
