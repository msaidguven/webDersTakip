// app/src/lib/cloudflarePurge.ts
// Cloudflare Edge Cache toplu temizleme yardımcısı (/api/cron/weekly-cache-refresh tarafından
// haftalık Next.js yenilemesi başarıyla tamamlandıktan sonra çağrılır).
// Yalnızca Cache Purge yetkili CLOUDFLARE_PURGE_TOKEN kullanır; token değerini asla loglamaz.

export async function purgeCloudflareEverything(): Promise<void> {
  const token = process.env.CLOUDFLARE_PURGE_TOKEN?.trim();
  const zoneId = process.env.CLOUDFLARE_ZONE_ID?.trim();

  if (!token || !zoneId) {
    throw new Error('CLOUDFLARE_PURGE_TOKEN veya CLOUDFLARE_ZONE_ID tanımlı değil.');
  }

  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${encodeURIComponent(zoneId)}/purge_cache`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ purge_everything: true }),
    signal: AbortSignal.timeout(15_000),
  });

  const payload = (await res.json().catch(() => null)) as
    | { success?: boolean; errors?: Array<{ code?: number; message?: string }> }
    | null;

  if (!res.ok || payload?.success !== true) {
    const errDetail = payload?.errors?.map((e) => `${e.code ?? ''}:${e.message ?? ''}`).join(', ') || `HTTP ${res.status}`;
    throw new Error(`Cloudflare purge başarısız (${errDetail})`);
  }
}
