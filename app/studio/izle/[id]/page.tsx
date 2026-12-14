import { notFound } from 'next/navigation';
import { PRESET_PROJECTS } from '@/app/studio/data/presetProjects';
import { StudentScenePlayer } from '@/app/studio/components/StudentScenePlayer';
import { StudioProject } from '@/app/studio/types/scenePlan';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function StudioWatchPage({ params }: PageProps) {
  const { id } = await params;

  // 1) Check Supabase studio_video_projects first
  try {
    const supabase = createServiceClient();
    const { data } = await supabase
      .from('studio_video_projects')
      .select('id, status, project_json')
      .eq('id', id)
      .maybeSingle();

    if (data?.project_json) {
      return (
        <StudentScenePlayer
          project={data.project_json as StudioProject}
          isDraftPreview={data.status !== 'published'}
        />
      );
    }
  } catch {
    // Fall through to preset lookup if DB query fails
  }

  // 2) Fallback: allow direct student playback of built-in preset projects by ID
  const preset = PRESET_PROJECTS.find((p) => p.id === id || p.project.project.id === id);
  if (preset) {
    return <StudentScenePlayer project={preset.project} isDraftPreview={false} />;
  }

  notFound();
}
