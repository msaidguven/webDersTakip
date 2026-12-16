import { NextRequest, NextResponse } from 'next/server';
import { requireStudioAdmin } from '@/app/studio/auth/studioAdminAuth';
import { auditProjectWithSceneRegistry } from '@/app/studio/registry/sceneRegistry';
import { normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { validateScenePlan } from '@/app/studio/schema/scenePlanSchema';
import { StudioProject } from '@/app/studio/types/scenePlan';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

interface Params {
  id: string;
}

export async function GET(_request: NextRequest, { params }: { params: Promise<Params> }) {
  const auth = await requireStudioAdmin({ allowReadOnly: true });
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from('studio_video_projects')
      .select('id, title, grade, subject, unit, topic, topic_id, status, project_json, rendered_video_url, created_at, updated_at')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    if (!data) {
      return NextResponse.json({ error: 'Video projesi bulunamadı.' }, { status: 404 });
    }

    return NextResponse.json({
      id: data.id,
      status: data.status,
      renderedVideoUrl: data.rendered_video_url,
      updatedAt: data.updated_at,
      project: normalizeStudioProject(data.project_json as StudioProject),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Proje okunamadı.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<Params> }) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const body = (await request.json()) as {
      status?: 'draft' | 'published';
      project?: unknown;
      renderedVideoUrl?: string | null;
    };

    const update: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (body.status === 'draft' || body.status === 'published') {
      update.status = body.status;
    }
    if (body.renderedVideoUrl !== undefined) {
      update.rendered_video_url = body.renderedVideoUrl;
    }
    if (body.project !== undefined) {
      const hydrated = normalizeStudioProject(body.project as StudioProject);
      const validated = validateScenePlan(hydrated);
      if (!validated.success) {
        return NextResponse.json(
          { error: 'Geçersiz sahne planı.', issues: validated.error.issues.slice(0, 6) },
          { status: 400 }
        );
      }
      const registryAudit = auditProjectWithSceneRegistry(validated.data, {
        requireReadyImplementation: body.status === 'published',
      });
      if (!registryAudit.ok) {
        return NextResponse.json(
          {
            error: 'SceneRegistry doğrulaması başarısız (eksik veya desteklenmeyen sahne bileşeni).',
            registryErrors: registryAudit.errors,
          },
          { status: 400 }
        );
      }
      update.project_json = validated.data;
      update.title = validated.data.project.title;
      update.grade = validated.data.project.grade;
      update.subject = validated.data.project.subject;
      update.unit = validated.data.project.unit;
      update.topic = validated.data.project.topic;
    }

    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from('studio_video_projects')
      .update(update)
      .eq('id', id)
      .select('id, status, updated_at')
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data.id, status: data.status, updatedAt: data.updated_at });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Proje güncellenemedi.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<Params> }) {
  const auth = await requireStudioAdmin();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    const supabase = createServiceClient();
    const { error } = await supabase.from('studio_video_projects').delete().eq('id', id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Proje silinemedi.' },
      { status: 500 }
    );
  }
}
