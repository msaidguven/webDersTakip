// app/src/lib/scheduledCacheRefresh.ts
// Sayfalar Firebase App Hosting (Cloud Run) üzerinde önbellekte tutulur; gereksiz SSR ve
// veritabanı yükünü önlemek için toplu yenileme haftada bir, PAZARTESİ 00:01 TR'de (Pazar 21:01 UTC)
// yapılır: pg_cron (supabase/migrations/weekly_cache_refresh_cron.sql) /api/cron/weekly-cache-refresh'i
// çağırır, o da TÜM sayfaları bayat işaretler. Müfredat haftası pazartesi 00:00 TR'de değişir
// (routeParsing.ts → curriculumNow) — 00:01 yenilemesi yeni haftayı üretir. Günün Sorusu
// haftanın 7 sorusundan tarayıcıda seçildiği, "YENİ" rozeti de tarayıcıda hesaplandığı için
// anasayfa günlük yenilenmez. Onaylanan yorumlar da bu yenilemede görünür (bkz. publicApiCache.ts).
// Zamanlanmış tetikleme Supabase pg_cron üzerinden yönetilir.
import { revalidatePath, revalidateTag } from 'next/cache';
import {
  CACHE_TAG_CURRICULUM_CALENDAR,
  CACHE_TAG_PUBLIC_CURRICULUM,
  CACHE_TAG_QUESTION_COUNTS,
  CACHE_TAG_TOPIC_PAGE,
} from '@/app/src/lib/serverLookupCache';

export function refreshAllPages(): void {
  revalidatePath('/', 'layout');
  revalidateTag(CACHE_TAG_CURRICULUM_CALENDAR, { expire: 0 });
  revalidateTag(CACHE_TAG_PUBLIC_CURRICULUM, { expire: 0 });
  revalidateTag(CACHE_TAG_QUESTION_COUNTS, { expire: 0 });
  revalidateTag(CACHE_TAG_TOPIC_PAGE, { expire: 0 });
}
