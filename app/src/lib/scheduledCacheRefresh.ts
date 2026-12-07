// app/src/lib/scheduledCacheRefresh.ts
// Sayfalar Firebase App Hosting (Cloud Run) üzerinde önbellekte tutulur; gereksiz SSR ve
// veritabanı yükünü önlemek için toplu yenileme haftada bir, PAZARTESİ 00:01 TR'de (Pazar 21:01 UTC)
// yapılır: pg_cron (supabase/migrations/weekly_cache_refresh_cron.sql) /api/cron/weekly-cache-refresh'i
// çağırır, o da TÜM sayfaları bayat işaretler. Müfredat haftası pazartesi 00:00 TR'de değişir
// (routeParsing.ts → curriculumNow) — 00:01 yenilemesi yeni haftayı üretir. Günün Sorusu
// haftanın 7 sorusundan tarayıcıda seçildiği, "YENİ" rozeti de tarayıcıda hesaplandığı için
// anasayfa günlük yenilenmez. Onaylanan yorumlar da bu yenilemede görünür (bkz. publicApiCache.ts).
// Zamanlanmış tetikleme Supabase pg_cron üzerinden yönetilir.
import { revalidatePath } from 'next/cache';

export function refreshAllPages(): void {
  revalidatePath('/', 'layout');
}
