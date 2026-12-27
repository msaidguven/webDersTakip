# Cloudflare Edge Cache Faz 1 Uygulaması (2026-12-27)

## Durum Özeti
- **Uygulama kodu / deploy:** Değişiklik yapılmadı (push bekliyor / Faz 2 planlandı).
- **Cloudflare `http_request_cache_settings` (`ruleset_id: 0a507b2c51ed4ef793f06be1a27735eb`, `version: 5`):** Canlıya alındı, `Purge Everything` yapıldı ve `GET` testleriyle doğrulandı.
- **Yedek:** Değişiklik öncesi JSON yedeği `cf-cache-rules-backup.json` ve `cf-cache-rules-backup-v4.json` olarak alındı.

## Canlı Cloudflare Cache Kuralları (Sıralı)
1. **Sıra 1 — `Cache public soru-bankasi & yazili pages` (`ff9f0fb9abad4ad682cff0e2bda32617`):** Mevcut kuralda yalnızca `/5-sinif`..`/12-sinif` grubu 4 segmentli konu yollarını hariç tutacak şekilde güncellendi (`cache: true`, `edge_ttl: bypass_by_default`, `browser_ttl: respect_origin`).
2. **Sıra 2 — `Cache anonymous topic pages (Faz 1)` (`5926f09f162f42648c02b45ee47b3362`):**
   - Kapsam: `www.derstakip.net` / `derstakip.net`, `GET`/`HEAD`, `/5-sinif/`..`/12-sinif/` altındaki tam 4 segmentli kanonik konu sayfaları (`wildcard "/*/*/*/*"` ve `not wildcard "/*/*/*/*/*"`); son `/`, `-sorular`, `-ogrenme-alani-`, query string, `sb-` çerezi, `RSC: 1`, `next-router-prefetch: 1` ve `next-router-state-tree` hariç.
   - Ayarlar: `edge_ttl: { mode: "override_origin", default: 3600, status_code_ttl: [{ status_code_range: { from: 300 }, value: -1 }] }`, `browser_ttl: { mode: "respect_origin" }`.
3. **Sıra 3 — `Bypass auth, protected routes, API & RSC` (`d7d4194633f247fe8b5c2869c976e88d`):**
   - Kapsam: `GET`/`HEAD` dışı metodlar, `/admin`, `/ogretmen`, `/profil`, `/ilerlemem`, `/dashboard`, `/studio`, `/api`, `/login`, `/register`, `sb-` çerezi, `rsc=`, `RSC: 1`, `next-router-prefetch: 1`, `next-router-state-tree`.
   - Ayar: `cache: false` (`Bypass cache`).

## Canlı Doğrulama Özeti (2026-12-27)
- Anonim konu (`.../tam-golgenin-olusumu`): 1. istek `200 MISS`, 2. istek `200 HIT`, `Set-Cookie: yok`.
- Oturumlu (`sb-` çerezi), RSC (`?_rsc=` + `RSC: 1`), Prefetch, `/ilerlemem`, `/admin`, `/api/version`: tümü `DYNAMIC` (hiçbiri `HIT` değil).
- `404` konu URL'si ve `308` (`...-sorular`): `BYPASS` (cache'lenmedi).
- `soru-bankasi` (`/soru-bankasi/6-sinif`): anonim `HIT`, `sb-` çerezli `DYNAMIC`.
- `?utm_source=google`: `DYNAMIC` -> `DYNAMIC` (Sıra 1 güncellemesi sonrası `HIT` olmuyor).

## Bekleyen İşler
*(Push/deploy henüz yapılmadı; Sıra 2 Edge TTL `3600 sn` olarak korunuyor. Secret Manager `APP_SECRETS_JSON` v3 ve `cloudflarePurge.ts` / `weekly-cache-refresh/route.ts` / `DersClientV1.tsx` kod değişiklikleri yerelde hazır.)*

1. **Push öncesi:** `git status` ve sır kontrolü, ardından temiz bir `git worktree` içinde build doğrulaması (yalnızca commit edilecek kodla).
2. **Push sonrası:** App Hosting deploy'unun ve `.github/workflows/purge-cloudflare.yml` workflow'unun başarıyla tamamlandığını doğrula.
3. **`weekly-cache-refresh` canlı testi:** `POST /api/cron/weekly-cache-refresh` rotasını bir kez çalıştır ve Cloudflare purge'ün `success: true` (`cloudflarePurged: true`) döndüğünü doğrula.
4. **Test 12:** Konu sayfasında statik JS chunk dosyalarında `404` olmadığını, `MISS → HIT` geçişini ve tarayıcıda gösterilen haftanın doğru olduğunu doğrula.
5. **TTL Yükseltme (Onayla):** Yukarıdaki 4 adım sorunsuz geçtikten sonra kullanıcı onayıyla Sıra 2 (`5926f09f162f42648c02b45ee47b3362`) kuralında Edge TTL `3600 → 604800` yapılacaktır.
