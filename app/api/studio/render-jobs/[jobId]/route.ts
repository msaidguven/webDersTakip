import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { findActiveRenderJob } from '@/app/studio/worker/renderCacheLookup';
import type { DbRenderJobRow } from '@/app/studio/worker/renderJobTypes';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

interface Params {
  jobId: string;
}

function mapDbJobToApi(row: DbRenderJobRow) {
  return {
    id: row.id,
    projectId: row.project_id,
    userId: row.user_id,
    status: row.status,
    progress: row.progress,
    statusMessage: row.status_message,
    priority: row.priority,
    attemptCount: row.attempt_count,
    maxAttempts: row.max_attempts,
    errorMessage: row.error_message,
    workerId: row.worker_id,
    cacheKey: row.cache_key,
    quality: row.quality,
    outputUrl: row.output_url,
    outputSize: row.output_size,
    storagePath: row.storage_path,
    startedAt: row.started_at,
    completedAt: row.completed_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(_request: NextRequest, { params }: { params: Promise<Params> }) {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  try {
    const { jobId } = await params;
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from('render_jobs')
      .select('*')
      .eq('id', jobId)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    if (!data) {
      return NextResponse.json({ error: 'Render işi bulunamadı.' }, { status: 404 });
    }

    return NextResponse.json({ job: mapDbJobToApi(data as DbRenderJobRow) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Render işi okunamadı.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<Params> }) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { jobId } = await params;
    const body = (await request.json()) as { action?: 'cancel' | 'retry' };
    const action = body.action;

    if (action !== 'cancel' && action !== 'retry') {
      return NextResponse.json({ error: 'Geçersiz işlem (cancel veya retry).' }, { status: 400 });
    }

    const supabase = createServiceClient();
    const { data: existing, error: fetchError } = await supabase
      .from('render_jobs')
      .select('*')
      .eq('id', jobId)
      .maybeSingle();

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }
    if (!existing) {
      return NextResponse.json({ error: 'Render işi bulunamadı.' }, { status: 404 });
    }

    const row = existing as DbRenderJobRow;

    if (action === 'cancel') {
      if (row.status === 'completed' || row.status === 'failed' || row.status === 'cancelled') {
        return NextResponse.json({
          ok: true,
          job: mapDbJobToApi(row),
          message: 'İş zaten sonlanmış durumda.',
        });
      }

      const { data: updated, error: updateErr } = await supabase
        .from('render_jobs')
        .update({
          status: 'cancelled',
          status_message: 'Kullanıcı tarafından iptal edildi.',
          lease_expires_at: null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', jobId)
        .in('status', ['queued', 'processing', 'uploading'])
        .select('*')
        .maybeSingle();

      if (updateErr) {
        return NextResponse.json({ error: updateErr.message }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        job: mapDbJobToApi((updated as DbRenderJobRow) || row),
        message: 'Render işi iptal edildi.',
      });
    }

    // action === 'retry'
    const active = await findActiveRenderJob(supabase, row.project_id, row.cache_key);
    if (active) {
      return NextResponse.json({
        ok: true,
        deduplicated: true,
        job: mapDbJobToApi(active),
        message: 'Bu proje için aktif bir render işi zaten var.',
      });
    }

    const { data: retried, error: insertErr } = await supabase
      .from('render_jobs')
      .insert({
        project_id: row.project_id,
        user_id: auth.user.id,
        status: 'queued',
        progress: 0,
        status_message: 'Yeniden deneme için kuyruğa alındı...',
        priority: row.priority,
        attempt_count: 0,
        max_attempts: row.max_attempts,
        cache_key: row.cache_key,
        quality: row.quality,
      })
      .select('*')
      .single();

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      job: mapDbJobToApi(retried as DbRenderJobRow),
      message: 'Render işi yeniden kuyruğa alındı.',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'İşlem başarısız.' },
      { status: 500 }
    );
  }
}
