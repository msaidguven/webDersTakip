import { NextRequest, NextResponse } from 'next/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { refreshAllPages } from '@/app/src/lib/scheduledCacheRefresh';
import { snapshotMissingClosedWeeks } from '@/app/src/lib/weeklyPodiumSnapshot';
import { purgeCloudflareEverything } from '@/app/src/lib/cloudflarePurge';

// Haftalık tüm sayfa yenilemesi — pg_cron pazartesi 00:01 TR (pazar 21:01 UTC) çağırır
// (bkz. supabase/migrations/weekly_cache_refresh_cron.sql, scheduledCacheRefresh.ts).
// Her başarılı çalışma weekly_cache_refresh_runs'a yazılır (bkz. weekly_cache_refresh_runs.sql).
export async function POST(request: NextRequest) {
  const secret = process.env.RAG_QUEUE_WORKER_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  refreshAllPages();

  const serviceClient = createServiceClient();
  let podiumSnapshot: { weeksProcessed: number; totalRows: number } | null = null;
  try {
    podiumSnapshot = await snapshotMissingClosedWeeks(serviceClient, 4);
  } catch (err) {
    console.error('weekly-cache-refresh: podium snapshot hatası', err instanceof Error ? err.message : err);
  }

  const { error } = await serviceClient.from('weekly_cache_refresh_runs').insert({});
  if (error) {
    console.error('weekly-cache-refresh: kayıt yazılamadı', error.message);
    return NextResponse.json({ error: 'Kayıt yazılamadı' }, { status: 500 });
  }

  try {
    await purgeCloudflareEverything();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('weekly-cache-refresh: Cloudflare purge hatası:', message);
    return NextResponse.json({ error: 'Cloudflare purge başarısız', detail: message }, { status: 502 });
  }

  return NextResponse.json({ refreshed: true, cloudflarePurged: true, podiumSnapshot });
}
