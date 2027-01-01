import { unstable_cache } from 'next/cache';

// Sunucu tarafı ortak lookup önbelleği (AGENTS.md Kural 11: en az 7 gün TTL).
// Supabase PostgREST'e her SSR/ISR/API isteğinde giden, sık değişmeyen ve kullanıcıdan
// bağımsız sorguları (takvim, sınıf/ders eşleşmeleri, aktif soru sayımları) Next Data Cache
// üzerinde saklar; haftalık yenilemede ve ilgili admin mutasyonlarında etiketle düşürülür.
export const PUBLIC_LOOKUP_REVALIDATE_SECONDS = 604800; // 7 gün

export const CACHE_TAG_CURRICULUM_CALENDAR = 'curriculum-calendar';
export const CACHE_TAG_PUBLIC_CURRICULUM = 'public-curriculum';
export const CACHE_TAG_QUESTION_COUNTS = 'question-counts';
export const CACHE_TAG_TOPIC_PAGE = 'topic-page';

export function topicPageTag(path: string): string {
  return `topic-page:${path}`;
}

export const DEPLOY_CACHE_KEY =
  process.env.K_REVISION ?? process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? 'yerel';

export function isNextLookupCacheEnabled(): boolean {
  return (
    typeof window === 'undefined' &&
    process.env.NODE_ENV === 'production' &&
    typeof process.env.NEXT_RUNTIME === 'string'
  );
}

export function runCachedLookup<T>(
  keyParts: string[],
  tags: string[],
  fetcher: () => Promise<T>,
): Promise<T> {
  if (!isNextLookupCacheEnabled()) return fetcher();
  return unstable_cache(fetcher, [...keyParts, DEPLOY_CACHE_KEY], {
    tags,
    revalidate: PUBLIC_LOOKUP_REVALIDATE_SECONDS,
  })();
}
