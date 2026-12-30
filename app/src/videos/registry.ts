import type { VideoLessonRegistryEntry } from '@/app/src/video-core/types';

/**
 * Yeni video üretim sisteminde (VIDEO_KURALLARI.md) oluşturulan tüm videoların
 * tek kayıt noktasıdır. Her video kendi `app/src/videos/<slug>/` klasöründe yaşar.
 *
 * Yayınlanma durumu (draft / published) veritabanındaki `video_lessons`
 * tablosunda tutulur; burada kayıtlı olması tek başına öğrencilere gösterileceği
 * anlamına gelmez.
 */
export const NEW_VIDEO_REGISTRY: VideoLessonRegistryEntry[] = [
  {
    slug: 'canlilik-ve-enerji',
    topicRoute: '/12-sinif/biyoloji/canlilarda-enerji-donusumleri/canlilik-ve-enerji',
    title: 'Canlılık ve Enerji',
    grade: '12. Sınıf',
    lesson: 'Biyoloji',
    chapterCount: 4,
    load: async () => (await import('./canlilik-ve-enerji')).canlilikVeEnerjiDefinition,
  },
];

function normalizeRoute(route: string): string {
  const clean = route.replace(/^https?:\/\/[^/]+/i, '').split(/[?#]/)[0] || '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function findNewVideoEntryBySlug(slug: string): VideoLessonRegistryEntry | null {
  return NEW_VIDEO_REGISTRY.find((entry) => entry.slug === slug) ?? null;
}

export function findNewVideoEntryByTopicRoute(topicRoute: string): VideoLessonRegistryEntry | null {
  const target = normalizeRoute(topicRoute);
  return NEW_VIDEO_REGISTRY.find((entry) => normalizeRoute(entry.topicRoute) === target) ?? null;
}
