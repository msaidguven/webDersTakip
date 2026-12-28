import { NextRequest, NextResponse } from 'next/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { refreshAllPages } from '@/app/src/lib/scheduledCacheRefresh';
import { snapshotMissingClosedWeeks } from '@/app/src/lib/weeklyPodiumSnapshot';
import { purgeCloudflareEverything } from '@/app/src/lib/cloudflarePurge';

const CRITICAL_WARMUP_PATHS = ['/', '/soru-bankasi', '/yillik-plan'] as const;

type WarmupResult = {
  path: string;
  status: number | null;
  nextCache: string | null;
  cdnCache: string | null;
  age: string | null;
};

// revalidatePath('/', 'layout') sayfaları hemen yeniden üretmez, sadece STALE işaretler.
// Cloudflare purge'den önce origin'de kritik sayfaları (sb- çereziyle Cloudflare'i atlayarak)
// tetikleyip taze üretimin başlamasını sağlarız ki ilk anonim ziyaretçi STALE 200'ü 7 gün
// boyunca Cloudflare'e geri doldurmasın.
async function warmupCriticalPages(origin: string): Promise<WarmupResult[]> {
  return Promise.all(
    CRITICAL_WARMUP_PATHS.map(async (path): Promise<WarmupResult> => {
      try {
        const res = await fetch(`${origin}${path}`, {
          headers: {
            'User-Agent': 'DersTakip-Cache-Warmup/1.0',
            Cookie: 'sb-warmup=1',
          },
          cache: 'no-store',
          signal: AbortSignal.timeout(15_000),
        });
        return {
          path,
          status: res.status,
          nextCache: res.headers.get('x-nextjs-cache'),
          cdnCache: res.headers.get('cdn-cache-status'),
          age: res.headers.get('age'),
        };
      } catch {
        return { path, status: null, nextCache: null, cdnCache: null, age: null };
      }
    }),
  );
}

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

  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || request.nextUrl.origin;
  const warmedPages = await warmupCriticalPages(origin);

  try {
    await purgeCloudflareEverything();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('weekly-cache-refresh: Cloudflare purge hatası:', message);
    return NextResponse.json({ error: 'Cloudflare purge başarısız', detail: message, warmedPages }, { status: 502 });
  }

  return NextResponse.json({ refreshed: true, cloudflarePurged: true, podiumSnapshot, warmedPages });
}
