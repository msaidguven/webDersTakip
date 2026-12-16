import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { auditProjectWithSceneRegistry } from '@/app/studio/registry/sceneRegistry';
import { normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { validateScenePlan } from '@/app/studio/schema/scenePlanSchema';
import { StudioProject } from '@/app/studio/types/scenePlan';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export async function GET(request: NextRequest) {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  try {
    const supabase = createServiceClient();
    const statusFilter = request.nextUrl.searchParams.get('status');

    let query = supabase
      .from('studio_video_projects')
      .select('id, title, grade, subject, unit, topic, topic_id, status, rendered_video_url, created_at, updated_at')
      .order('updated_at', { ascending: false })
      .limit(50);

    if (statusFilter === 'draft' || statusFilter === 'published') {
      query = query.eq('status', statusFilter);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ projects: data || [] });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Projeler listelenemedi.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json()) as {
      project?: StudioProject;
      status?: 'draft' | 'published';
      renderedVideoUrl?: string | null;
    };

    if (!body?.project) {
      return NextResponse.json({ error: 'project alanı zorunludur.' }, { status: 400 });
    }

    const hydratedInput = normalizeStudioProject(body.project);
    const validated = validateScenePlan(hydratedInput);
    if (!validated.success) {
      return NextResponse.json(
        {
          error: 'Sahne planı şema doğrulamasından geçemedi.',
          issues: validated.error.issues.slice(0, 6),
        },
        { status: 400 }
      );
    }

    const proj = validated.data;
    const rawId =
      proj.project.id?.trim() ||
      `studio-${proj.project.topic
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 36)}-${Date.now().toString().slice(-4)}`;

    // Never auto-publish unless explicitly requested as 'published'
    const status: 'draft' | 'published' =
      body.status === 'published' ? 'published' : 'draft';

    const registryAudit = auditProjectWithSceneRegistry(proj, {
      requireReadyImplementation: status === 'published',
    });
    if (!registryAudit.ok) {
      return NextResponse.json(
        {
          error: 'SceneRegistry sahne doğrulamasından geçemedi (eksik veya uygunsuz sahne bileşeni).',
          registryErrors: registryAudit.errors,
        },
        { status: 400 }
      );
    }

    const nowIso = new Date().toISOString();
    const projectToSave: StudioProject = {
      ...proj,
      project: {
        ...proj.project,
        id: rawId,
        status,
        updatedAt: nowIso,
      },
    };

    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from('studio_video_projects')
      .upsert(
        {
          id: rawId,
          title: projectToSave.project.title,
          grade: projectToSave.project.grade,
          subject: projectToSave.project.subject,
          unit: projectToSave.project.unit,
          topic: projectToSave.project.topic,
          topic_id: projectToSave.project.topicId ?? null,
          status,
          project_json: projectToSave,
          rendered_video_url: body.renderedVideoUrl ?? null,
          updated_at: nowIso,
        },
        { onConflict: 'id' }
      )
      .select('id, title, status, updated_at')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      saved: true,
      id: data.id,
      status: data.status,
      updatedAt: data.updated_at,
      project: projectToSave,
      message:
        status === 'published'
          ? 'Video ders projesi yayınlandı.'
          : 'Video ders projesi taslak olarak kaydedildi.',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Proje kaydedilemedi.' },
      { status: 500 }
    );
  }
}
