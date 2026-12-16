import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { auditProjectWithSceneRegistry } from '@/app/studio/registry/sceneRegistry';
import { normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { validateScenePlan } from '@/app/studio/schema/scenePlanSchema';
import type { RenderQualityPreset, StudioProject } from '@/app/studio/types/scenePlan';
import { computeRenderCacheKey } from '@/app/studio/worker/cacheKey';
import {
  findActiveRenderJob,
  findValidCachedRenderJob,
} from '@/app/studio/worker/renderCacheLookup';
import { getRenderQualitySpec, type DbRenderJobRow } from '@/app/studio/worker/renderJobTypes';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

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

export async function GET(request: NextRequest) {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  try {
    const projectId = request.nextUrl.searchParams.get('projectId')?.trim();
    const limitParam = Number(request.nextUrl.searchParams.get('limit') || 10);
    const limit = Number.isFinite(limitParam) ? Math.max(1, Math.min(30, limitParam)) : 10;

    const supabase = createServiceClient();
    let query = supabase
      .from('render_jobs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (projectId) {
      query = query.eq('project_id', projectId);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const jobs = ((data || []) as DbRenderJobRow[]).map(mapDbJobToApi);
    const activeJob =
      jobs.find((j) => j.status === 'queued' || j.status === 'processing' || j.status === 'uploading') ||
      null;
    const latestCompletedJob = jobs.find((j) => j.status === 'completed') || null;

    return NextResponse.json({
      jobs,
      activeJob,
      latestCompletedJob,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Render işleri listelenemedi.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      projectId?: string;
      project?: StudioProject;
      quality?: RenderQualityPreset;
      priority?: number;
      forceRerender?: boolean;
    };

    const projectId = (body.projectId || body.project?.project?.id || '').trim();
    if (!projectId) {
      return NextResponse.json({ error: 'projectId alanı zorunludur.' }, { status: 400 });
    }

    const supabase = createServiceClient();

    // Mevcut proje kaydını kontrol et
    const { data: existingRow, error: fetchError } = await supabase
      .from('studio_video_projects')
      .select('id, status, project_json, rendered_video_url')
      .eq('id', projectId)
      .maybeSingle();

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    let normalizedProject: StudioProject;

    if (body.project) {
      const hydrated = normalizeStudioProject(body.project);
      const validated = validateScenePlan(hydrated);
      if (!validated.success) {
        return NextResponse.json(
          {
            error: 'Sahne planı şema doğrulamasından geçemedi.',
            issues: validated.error.issues.slice(0, 6),
          },
          { status: 400 }
        );
      }
      const registryAudit = auditProjectWithSceneRegistry(validated.data, {
        requireReadyImplementation: false,
      });
      if (!registryAudit.ok) {
        return NextResponse.json(
          {
            error: 'SceneRegistry doğrulaması başarısız.',
            registryErrors: registryAudit.errors,
          },
          { status: 400 }
        );
      }

      normalizedProject = {
        ...validated.data,
        project: {
          ...validated.data.project,
          id: projectId,
        },
      };

      // Projeyi veritabanında oluştur veya güncel sahne planıyla senkronla
      const targetStatus =
        existingRow?.status === 'published' || normalizedProject.project.status === 'published'
          ? 'published'
          : 'draft';

      const { error: upsertErr } = await supabase.from('studio_video_projects').upsert(
        {
          id: projectId,
          title: normalizedProject.project.title,
          grade: normalizedProject.project.grade,
          subject: normalizedProject.project.subject,
          unit: normalizedProject.project.unit,
          topic: normalizedProject.project.topic,
          topic_id: normalizedProject.project.topicId ?? null,
          status: targetStatus,
          project_json: normalizedProject,
          rendered_video_url: existingRow?.rendered_video_url ?? null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      if (upsertErr) {
        return NextResponse.json({ error: upsertErr.message }, { status: 500 });
      }
    } else if (existingRow?.project_json) {
      normalizedProject = normalizeStudioProject(existingRow.project_json as StudioProject);
    } else {
      return NextResponse.json(
        { error: 'Video projesi veritabanında bulunamadı. Önce projeyi kaydedin.' },
        { status: 404 }
      );
    }

    if (!Array.isArray(normalizedProject.scenes) || normalizedProject.scenes.length === 0) {
      return NextResponse.json({ error: 'Render için en az bir sahne gereklidir.' }, { status: 400 });
    }

    const qualitySpec = getRenderQualitySpec(
      body.quality || normalizedProject.project.renderQuality || 'hd-1080p'
    );
    const cacheKey = computeRenderCacheKey(normalizedProject, qualitySpec.preset);

    // 1) Aynı proje veya aynı içerik için aktif (queued/processing/uploading) iş varsa mükerrer başlatma
    const activeJob = await findActiveRenderJob(supabase, projectId, cacheKey);
    if (activeJob) {
      return NextResponse.json({
        deduplicated: true,
        cacheHit: false,
        job: mapDbJobToApi(activeJob),
        message: 'Bu proje için halihazırda devam eden bir render işi var.',
      });
    }

    // 2) Cache Hit kontrolü (forceRerender verilmediyse ve Storage dosyası sağlamsa)
    if (!body.forceRerender) {
      const cachedJob = await findValidCachedRenderJob(supabase, cacheKey);
      if (cachedJob && cachedJob.output_url) {
        await supabase
          .from('studio_video_projects')
          .update({
            rendered_video_url: cachedJob.output_url,
            updated_at: new Date().toISOString(),
          })
          .eq('id', projectId);

        return NextResponse.json({
          deduplicated: false,
          cacheHit: true,
          job: mapDbJobToApi(cachedJob),
          message: 'İçerik değişmediği için önbellekteki hazır MP4 kullanıldı.',
        });
      }
    }

    // 3) Yeni render işi oluştur
    const priority =
      typeof body.priority === 'number' && Number.isFinite(body.priority)
        ? Math.max(1, Math.min(10, Math.round(body.priority)))
        : 5;

    const { data: inserted, error: insertError } = await supabase
      .from('render_jobs')
      .insert({
        project_id: projectId,
        user_id: auth.user.id,
        status: 'queued',
        progress: 0,
        status_message: `Render kuyruğuna alındı (${qualitySpec.label})...`,
        priority,
        attempt_count: 0,
        max_attempts: 3,
        cache_key: cacheKey,
        quality: qualitySpec.preset,
      })
      .select('*')
      .single();

    if (insertError) {
      // Yarış durumunda DB unique index (23505) devreye girerse mevcut aktif işi dön
      if (insertError.code === '23505') {
        const racedJob = await findActiveRenderJob(supabase, projectId, cacheKey);
        if (racedJob) {
          return NextResponse.json({
            deduplicated: true,
            cacheHit: false,
            job: mapDbJobToApi(racedJob),
            message: 'Bu proje için render işi zaten kuyrukta.',
          });
        }
      }
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        deduplicated: false,
        cacheHit: false,
        job: mapDbJobToApi(inserted as DbRenderJobRow),
        message: 'Render işi kuyruğa eklendi.',
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Render talebi oluşturulamadı.' },
      { status: 500 }
    );
  }
}
