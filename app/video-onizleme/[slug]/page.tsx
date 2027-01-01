import { notFound } from 'next/navigation';
import { getVideoLessonDbState } from '@/app/src/video-core/serverLookup';
import { findTopicVideoPreviewBySlug } from '@/app/src/video-preview/topicVideoRegistry';
import { findNewVideoEntryBySlug } from '@/app/src/videos/registry';
import { createClient } from '@/utils/supabase/server';
import LegacyVideoPreviewClient from './LegacyVideoPreviewClient';
import VideoPreviewClient from './VideoPreviewClient';

export const dynamic = 'force-dynamic';

async function checkIsAdmin(): Promise<boolean> {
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
}

export default async function DynamicVideoPreviewPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const isAdmin = await checkIsAdmin();
  if (!isAdmin) {
    notFound();
  }

  const { slug } = await props.params;

  // 1. Öncelik her zaman YENİ video sistemindedir (VIDEO_KURALLARI.md).
  const newEntry = findNewVideoEntryBySlug(slug);
  if (newEntry) {
    const dbState = await getVideoLessonDbState(slug);

    return (
      <main className="mx-auto max-w-4xl px-4 py-3 sm:px-6 sm:py-4">
        <VideoPreviewClient
          slug={slug}
          isAdmin={isAdmin}
          initialStatus={dbState?.status ?? 'published'}
          initialVoice={dbState?.voice}
        />
      </main>
    );
  }

  // 2. Yeni sistemde henüz yoksa mevcut eski önizleme kaydına geri düş (geriye uyumlu).
  const legacyMeta = findTopicVideoPreviewBySlug(slug);
  if (legacyMeta) {
    return (
      <LegacyVideoPreviewClient
        slug={slug}
        isAdmin={isAdmin}
      />
    );
  }

  notFound();
}
