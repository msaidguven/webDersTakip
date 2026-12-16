import type { SupabaseClient } from '@supabase/supabase-js';
import type { DbRenderJobRow, DbRenderJobStatus } from './renderJobTypes';

export async function claimNextRenderJob(
  supabase: SupabaseClient,
  workerId: string,
  leaseSeconds: number
): Promise<DbRenderJobRow | null> {
  const { data, error } = await supabase.rpc('claim_next_render_job', {
    p_worker_id: workerId,
    p_lease_seconds: leaseSeconds,
  });

  if (error) {
    throw new Error(`claim_next_render_job hatası: ${error.message}`);
  }

  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }

  return data[0] as DbRenderJobRow;
}

export async function renewRenderJobLease(
  supabase: SupabaseClient,
  params: {
    jobId: string;
    workerId: string;
    leaseSeconds: number;
    progress?: number;
    status?: Extract<DbRenderJobStatus, 'processing' | 'uploading'>;
    statusMessage?: string;
  }
): Promise<{ stillOwned: boolean; job: DbRenderJobRow | null }> {
  const { data, error } = await supabase.rpc('renew_render_job_lease', {
    p_job_id: params.jobId,
    p_worker_id: params.workerId,
    p_lease_seconds: params.leaseSeconds,
    p_progress:
      typeof params.progress === 'number'
        ? Math.max(0, Math.min(100, Math.round(params.progress)))
        : null,
    p_status: params.status ?? null,
    p_status_message: params.statusMessage ?? null,
  });

  if (error) {
    throw new Error(`renew_render_job_lease hatası: ${error.message}`);
  }

  if (!Array.isArray(data) || data.length === 0) {
    return { stillOwned: false, job: null };
  }

  return { stillOwned: true, job: data[0] as DbRenderJobRow };
}

export async function markRenderJobCompleted(
  supabase: SupabaseClient,
  params: {
    jobId: string;
    projectId: string;
    workerId: string;
    outputUrl: string;
    outputSize: number;
    storagePath: string;
    statusMessage?: string;
  }
): Promise<void> {
  const nowIso = new Date().toISOString();

  const { error: jobErr } = await supabase
    .from('render_jobs')
    .update({
      status: 'completed',
      progress: 100,
      status_message: params.statusMessage || 'MP4 video hazır ve depolamaya yüklendi.',
      output_url: params.outputUrl,
      output_size: params.outputSize,
      storage_path: params.storagePath,
      lease_expires_at: null,
      completed_at: nowIso,
      updated_at: nowIso,
    })
    .eq('id', params.jobId)
    .eq('worker_id', params.workerId);

  if (jobErr) {
    throw new Error(`render_jobs tamamlandı güncelleme hatası: ${jobErr.message}`);
  }

  const { error: projErr } = await supabase
    .from('studio_video_projects')
    .update({
      rendered_video_url: params.outputUrl,
      updated_at: nowIso,
    })
    .eq('id', params.projectId);

  if (projErr) {
    throw new Error(`studio_video_projects rendered_video_url güncelleme hatası: ${projErr.message}`);
  }
}

export async function markRenderJobFailedOrRetry(
  supabase: SupabaseClient,
  job: DbRenderJobRow,
  workerId: string,
  errorMessage: string
): Promise<'requeued' | 'failed'> {
  const nowIso = new Date().toISOString();
  const canRetry = job.attempt_count < job.max_attempts;

  if (canRetry) {
    await supabase
      .from('render_jobs')
      .update({
        status: 'queued',
        progress: 0,
        worker_id: null,
        lease_expires_at: null,
        error_message: errorMessage.slice(0, 1000),
        status_message: `Hata sonrası yeniden kuyruğa alındı (Deneme ${job.attempt_count}/${job.max_attempts}).`,
        updated_at: nowIso,
      })
      .eq('id', job.id)
      .eq('worker_id', workerId);
    return 'requeued';
  }

  await supabase
    .from('render_jobs')
    .update({
      status: 'failed',
      worker_id: null,
      lease_expires_at: null,
      error_message: errorMessage.slice(0, 1000),
      status_message: 'Render işlemi başarısız oldu.',
      updated_at: nowIso,
    })
    .eq('id', job.id)
    .eq('worker_id', workerId);

  return 'failed';
}
