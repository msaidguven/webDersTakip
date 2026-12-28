# Cloud Billing Kontrolü & Maliyet Optimizasyonu (2026-12-28)

## Billing Özeti (1–28 Aralık 2026)
- **Brüt:** `₺793.10` | **Free Tier (`Spending-based discounts`):** `-₺365.89` (süresi dolan kredi yok) | **Net:** `₺427.21` | **Tahmin (1–31 Aralık):** `₺576.06`.
- **Servis dağılımı (Net):** Cloud Run CPU `₺277.56` (%65,0), Firebase App Hosting bant genişliği `₺76.20` (%17,8), Cloud Run Memory `₺57.17` (%13,4), Secret Manager `₺13.03` (%3,0).
- **Günlük trend:** 21–22 Aralık `₺40–41/gün` brüt → 23–27 Aralık `₺15.15–₺28.25/gün` (`25 Aralık: ₺15.15`, `27 Aralık: ₺22.10`). Free Tier 14–15 Aralık'ta doldu.

## Tamamlanan 3 Adım
1. **Cloudflare Edge Cache Faz 1 TTL (`version: 5 → 6`):** Sıra 2 (`5926f09f162f42648c02b45ee47b3362`) `edge_ttl.default` `3600 → 604800` (7 gün) yapıldı. Canlı kontrollerde anonim konu `HIT` (`age=897`), `sb-` çerezli / `RSC: 1` / `/api/version` `DYNAMIC`, 404 `BYPASS` doğrulandı.
2. **Secret Manager Kontrolü:** `ders-takip-507306` içinde eski 12 tekil secret zaten silinmiş; yalnızca `SUPABASE_SERVICE_KEY` (1 sürüm) ve `APP_SECRETS_JSON` (3 sürüm) = toplam 4 aktif sürüm mevcut (6 ücretsiz aktif sürüm limitinin altında, ek işlem gerekmedi).
3. **Kod İyileştirmeleri & Tam Site Kontrolü (Push bekliyor; `tsc` + `eslint` 0 hata):**
   - `next.config.ts`: `images: { unoptimized: true }` eklendi (`next/image` yalnız `Header.tsx` 44px avatar ve `MainLayout.tsx` 40px logo'da kullanılıyordu).
   - **Prefetch tam site denetimi (`1.561` dosya):** `140/140` dosya zaten `app/src/components/AppLink.tsx` (`prefetch = false` varsayılanlı sarmalayıcı) kullanıyor; doğrudan `next/link` import eden tek dosya `AppLink.tsx`, `prefetch={true}` olan dosya `0`. Ek `<Link prefetch={false}>` değişikliği gerekmediği için `HeaderMenu.tsx` ve `DersClientV1.tsx` geri alındı.
4. **Tüm Cache / ISR Süreleri 7 Güne Çekildi + Kalıcı Kural (`AGENTS.md` Kural 11):**
   - `app/page.tsx`, `app/soru-bankasi/page.tsx`, `app/yillik-plan/page.tsx` → `export const revalidate = false;` (önceki oturumun bıraktığı `3600` geri alındı; `weekly-cache-refresh` + `warmupCriticalPages` pazartesi yeniler).
   - `app/sitemap.ts` → `revalidate = 604800` (7 gün).
   - `app/api/public/search-index/route.ts` → `revalidate = 604800`, `s-maxage=604800` (7 gün).
   - `app/api/topic-yazili/route.ts` → `s-maxage=604800, stale-while-revalidate=604800` (7 gün).
   - `app/.well-known/assetlinks.json/route.ts` → `max-age=604800, s-maxage=604800` (7 gün).
   - **Kalıcı kural (`AGENTS.md` madde 11):** Kullanıcıdan açık onay almadan hiçbir `revalidate`, `s-maxage`, `max-age` veya `edge_ttl` 7 günün altına düşürülmez.


