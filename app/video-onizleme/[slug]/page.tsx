import { notFound } from 'next/navigation';
import { getVideoLessonDbState } from '@/app/src/video-core/serverLookup';
import { findNewVideoEntryBySlug } from '@/app/src/videos/registry';
import { createClient } from '@/utils/supabase/server';
import VideoPreviewClient from './VideoPreviewClient';

export const dynamic = 'force-dynamic';

export default async function DynamicVideoPreviewPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const entry = findNewVideoEntryBySlug(slug);
  if (!entry) {
    notFound();
  }

  const [dbState, isAdmin] = await Promise.all([
    getVideoLessonDbState(slug),
    (async () => {
      try {
        const supabase = await createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return false;
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();
        return (profile as { role?: string | null } | null)?.role === 'admin';
      } catch {
        return false;
      }
    })(),
  ]);

  // Taslak videolar yalnızca admin tarafından önizlenebilir.
  if (dbState?.status !== 'published' && !isAdmin && process.env.NODE_ENV !== 'development') {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <VideoPreviewClient
        slug={slug}
        isAdmin={isAdmin || process.env.NODE_ENV === 'development'}
        initialStatus={dbState?.status ?? 'draft'}
        initialVoice={dbState?.voice}
      />
    </main>
  );
}
