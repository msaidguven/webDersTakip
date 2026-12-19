import { notFound } from 'next/navigation';
import { getStudioAdminSession } from '@/app/studio/auth/studioAdminAuth';
import { StudentScenePlayer } from '@/app/studio/components/StudentScenePlayer';
import type { TopicQuizLink } from '@/app/studio/components/player/types';
import { PRESET_PROJECTS } from '@/app/studio/data/presetProjects';
import { normalizeStudioProject } from '@/app/studio/schema/projectCompatibility';
import { StudioProject } from '@/app/studio/types/scenePlan';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ silent?: string }>;
}

interface EmbeddedTopicRow {
  title?: string | null;
  slug?: string | null;
  units?: {
    slug?: string | null;
    lessons?: { slug?: string | null } | null;
    grades?: { slug?: string | null } | null;
  } | null;
}

async function resolveTopicQuizLink(
  supabase: ReturnType<typeof createServiceClient>,
  topicId: number | null | undefined
): Promise<TopicQuizLink | null> {
  if (!topicId || !Number.isFinite(topicId)) return null;
  try {
    const { data } = await supabase
      .from('topics')
      .select('title, slug, units(slug, lessons(slug), grades(slug))')
      .eq('id', topicId)
      .maybeSingle();

    const row = data as EmbeddedTopicRow | null;
    const g = row?.units?.grades?.slug;
    const l = row?.units?.lessons?.slug;
    const u = row?.units?.slug;
    const t = row?.slug;
    if (!g || !l || !u || !t) return null;

    return {
      topicHref: `/${g}/${l}/${u}/${t}`,
      topicTitle: row?.title || 'Konu Sayfası',
    };
  } catch {
    return null;
  }
}

export default async function StudioWatchPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { silent } = await searchParams;

  // Local preset previews are fully self-contained and must not depend on Supabase.
  const preset = PRESET_PROJECTS.find((p) => p.id === id || p.project.project.id === id);
  if (preset) {
    return (
      <StudentScenePlayer
        videoId={preset.id}
        project={normalizeStudioProject(preset.project)}
        isDraftPreview={false}
      />
    );
  }

  // 1) Check Supabase studio_video_projects first
  let dbRow: {
    id: string;
    status: string;
    topic_id: number | null;
    rendered_video_url: string | null;
    project_json: unknown;
  } | null = null;
  const supabase = createServiceClient();

  try {
    const { data } = await supabase
      .from('studio_video_projects')
      .select('id, status, topic_id, rendered_video_url, project_json')
      .eq('id', id)
      .maybeSingle();
    if (data?.project_json) {
      dbRow = data as {
        id: string;
        status: string;
        topic_id: number | null;
        rendered_video_url: string | null;
        project_json: unknown;
      };
    }
  } catch {
    // Fall through to preset lookup only if DB query itself fails
  }

  if (dbRow) {
    const isPublished = dbRow.status === 'published';
    if (!isPublished) {
      const session = await getStudioAdminSession();
      if (!session.isAdmin) {
        notFound();
      }
    }

    const normalized = normalizeStudioProject(dbRow.project_json as StudioProject);
    if (silent === '1') {
      normalized.audio.mode = 'none';
      normalized.audio.url = undefined;
      normalized.scenes = normalized.scenes.map(scene => ({ ...scene, sceneAudio: undefined }));
    }
    const resolvedTopicId = dbRow.topic_id ?? normalized.project.topicId;
    const topicQuizLink = await resolveTopicQuizLink(supabase, resolvedTopicId);

    return (
      <StudentScenePlayer
        videoId={dbRow.id}
        project={normalized}
        renderedVideoUrl={dbRow.rendered_video_url}
        isDraftPreview={!isPublished}
        topicQuizLink={topicQuizLink}
      />
    );
  }

  notFound();
}
