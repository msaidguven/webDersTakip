import type { TopicSlidePreviewMeta } from './types';

function normalizeTopicPath(pathOrUrl: string): string {
  const withoutOrigin = pathOrUrl.replace(/^https?:\/\/[^/]+/i, '');
  const withoutQuery = withoutOrigin.split(/[?#]/)[0] || '/';
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed || '/';
}

/**
 * AI slayt promptu ile üretilen özel 16:9 görsel/infografik slayt desteleri.
 * Yeni bir konu için slayt destesi üretildiğinde buraya eklenir; hem `/slayt-onizleme/<slug>`
 * rotasında hem de ilgili konu sayfasındaki "Slaytlar" aracında otomatik açılır.
 */
export const TOPIC_SLIDE_PREVIEW_REGISTRY: TopicSlidePreviewMeta[] = [
  {
    slug: 'yapay-zekada-verinin-rolu',
    topicRoute: '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zekada-verinin-rolu',
    title: 'Yapay Zekâda Verinin Rolü',
    slideCount: 18,
    load: async () =>
      (await import('./decks/yapay-zekada-verinin-rolu')).yapayZekadaVerininRoluPreview,
  },
];

export function findTopicSlidePreview(topicPath: string | null | undefined): TopicSlidePreviewMeta | null {
  if (!topicPath) return null;
  const normalized = normalizeTopicPath(topicPath);
  return TOPIC_SLIDE_PREVIEW_REGISTRY.find((item) => item.topicRoute === normalized) ?? null;
}

export function findTopicSlidePreviewBySlug(slug: string): TopicSlidePreviewMeta | null {
  return TOPIC_SLIDE_PREVIEW_REGISTRY.find((item) => item.slug === slug) ?? null;
}
