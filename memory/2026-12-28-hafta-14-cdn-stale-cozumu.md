# 14. Haftada Takılma Kök Nedeni & Kalıcı Çözüm (2026-12-28)

## Sorun
2026-12-28 Pazartesi (15. öğretim haftası; `term_start_date = 2026-09-14`, 16–20 Kasım ara tatil hariç) olmasına rağmen canlı sitede (`/`, `/soru-bankasi`) hâlâ **14. hafta** gösteriliyordu.

## Kök Nedenler (Doğrulandı)
1. **Dün geceki `pg_cron` (`weekly-cache-refresh`, `2026-12-27 21:01 UTC`):** `cron.job_run_details` içinde tetikleme görünüyor (`succeeded`), ancak `weekly_cache_refresh_runs` tablosunda kayıt yoktu ve `weekly_podium_snapshots` için `2026-12-21` haftası oluşmamıştı (`net._http_response` 6 saat sonra silindiği için durum kodu kayıp). Doğrudan tetiklendiğinde `200 OK` döndü (`podiumSnapshot: { weeksProcessed: 1, totalRows: 39 }`, `cloudflarePurged: true`). Secret hash'i yerel `.env.local` ile Vault'ta birebir aynı (`0556a743bad6`).
2. **İki Katmanlı CDN (`Cloudflare` + `Firebase App Hosting Google Cloud CDN`):**
   - `app/page.tsx` ve `app/soru-bankasi/page.tsx` dosyalarında `export const revalidate = false` olduğu için Next.js `Cache-Control: s-maxage=604800, stale-while-revalidate=30931200` (7 gün) üretiyordu.
   - `revalidatePath('/', 'layout')` yalnızca Cloud Run / Next.js önbelleğini `STALE` işaretliyor; `purgeCloudflareEverything()` sadece Cloudflare'i temizliyor. **Google Cloud CDN (`cdn-cache-status: hit`, `via: 1.1 google`, `age: 142188`)** ise 7 gün boyunca eski **14. hafta** cevabını döndürmeye devam ediyordu.
   - Ayrıca `revalidatePath` sonrasında Cloudflare temizlenince gelen ilk istek `x-nextjs-cache: STALE` olan eski 14. hafta cevabını `200 OK` ile alıp Cloudflare'e tekrar 7 günlüğüne `HIT` olarak yazıyordu.

## Uygulanan Kalıcı Düzeltme
- `app/page.tsx`: `revalidate = false` → `revalidate = 3600` (1 saat).
- `app/soru-bankasi/page.tsx`: `revalidate = false` → `revalidate = 3600` (1 saat).
- `app/yillik-plan/page.tsx`: `revalidate = 86400` → `revalidate = 3600` (1 saat).
- `app/api/cron/weekly-cache-refresh/route.ts`: `refreshAllPages()` sonrası `purgeCloudflareEverything()` çağrısından önce `/`, `/soru-bankasi` ve `/yillik-plan` için `warmupCriticalPages()` (`Cookie: sb-warmup=1`, Cloudflare bypass) eklendi; yanıt JSON'una `warmedPages` teşhis bilgisi eklendi.

## Not
Canlıda 14. haftanın tamamen temizlenmesi için bu değişikliklerin push/deploy edilmesi gerekir (deploy sonrası `purge-cloudflare.yml` ve yeni `revalidate = 3600` devreye girer).
