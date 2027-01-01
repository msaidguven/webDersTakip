import { createServerClient as createPublicClient } from '@/utils/supabase/server-public';
import { findNewVideoEntryByTopicRoute } from '@/app/src/videos/registry';
import type { VideoLessonDbState, VideoLessonStatus } from './types';

function normalizeRoute(route: string): string {
  const clean = route.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0] || '/';
  return clean.replace(/\/+$/, '') || '/';
}

/**
 * Sunucu tarafında bir konunun yayındaki yeni videosunu döndürür.
 * `NEW_VIDEO_REGISTRY` içinde kayıtlı videolar varsayılan olarak konu sayfasında
 * yayındadır; yalnızca `video_lessons` tablosunda açıkça `status = 'draft'`
 * olarak gizlendiyse `null` döndürür.
 */
export async function getPublishedNewVideoForTopic(
  topicRoute: string,
): Promise<{ slug: string; title: string; voice: string; chapterCount: number } | null> {
  const normalized = normalizeRoute(topicRoute);
  const entry = findNewVideoEntryByTopicRoute(normalized);
  if (!entry) return null;

  const fallback = {
    slug: entry.slug,
    title: entry.title,
    voice: 'tr-TR-Grant:MAI-Voice-2.1',
    chapterCount: entry.chapterCount,
  };

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('video_lessons')
      .select('slug, status, voice')
      .eq('slug', entry.slug)
      .maybeSingle();

    if (error || !data) return fallback;
    if (data.status === 'draft') return null;

    return {
      slug: entry.slug,
      title: entry.title,
      voice: typeof data.voice === 'string' && data.voice.trim() ? data.voice : fallback.voice,
      chapterCount: entry.chapterCount,
    };
  } catch {
    return fallback;
  }
}

export async function getVideoLessonDbState(slug: string): Promise<VideoLessonDbState | null> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from('video_lessons')
      .select('slug, topic_route, title, status, voice, published_at, updated_at')
      .eq('slug', slug)
      .maybeSingle();

    if (error || !data) return null;
    const status: VideoLessonStatus = data.status === 'published' ? 'published' : 'draft';
    return {
      slug: data.slug,
      topicRoute: data.topic_route,
      title: data.title,
      status,
      voice: data.voice,
      publishedAt: data.published_at ?? null,
      updatedAt: data.updated_at ?? null,
    };
  } catch {
    return null;
  }
}
