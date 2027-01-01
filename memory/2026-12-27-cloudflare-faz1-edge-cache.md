# Cloudflare Edge Cache Faz 1 Uygulaması (2026-12-27)

## Durum Özeti
- **Uygulama kodu / deploy:** Değişiklik yapılmadı (push bekliyor / Faz 2 planlandı).
- **Cloudflare `http_request_cache_settings` (`ruleset_id: 0a507b2c51ed4ef793f06be1a27735eb`, `version: 5`):** Canlıya alındı, `Purge Everything` yapıldı ve `GET` testleriyle doğrulandı.
- **Yedek:** Değişiklik öncesi JSON yedeği `cf-cache-rules-backup.json` ve `cf-cache-rules-backup-v4.json` olarak alındı.

## Canlı Cloudflare Cache Kuralları (Sıralı)
- `ruleset_id: 0a507b2c51ed4ef793f06be1a27735eb`, **`version: 9`** (2027-01-01: Sıra 4 olarak `/manifest.webmanifest`, `/robots.txt`, `/ads.txt` eklendi — `edge_ttl: override_origin 604800`; 2026-12-28: Sıra 2 Edge TTL `3600 → 604800`; Sıra 1'e `/kavram-avi` ve `status_code_ttl >= 300: -1` eklendi)
1. **Sıra 1 — `Cache public soru-bankasi & yazili pages` (`ff9f0fb9abad4ad682cff0e2bda32617`):** Mevcut kuralda `/`, `/soru-bankasi`, `/yazili-sorulari`, `/yillik-plan`, `/ders-takip-cizelgesi`, `/takdir-tesekkur-hesaplama`, `/simulasyonlar`, `/farkli-konular`, `/kavram-avi` ve `/5-sinif`..`/12-sinif` (4 segmentli kanonik konu hariç) dahil (`cache: true`, `edge_ttl: { mode: "bypass_by_default", status_code_ttl: [{ status_code_range: { from: 300 }, value: -1 }] }`, `browser_ttl: respect_origin`).
2. **Sıra 2 — `Cache anonymous topic pages (Faz 1)` (`5926f09f162f42648c02b45ee47b3362`):**
   - Kapsam: `www.derstakip.net` / `derstakip.net`, `GET`/`HEAD`, `/5-sinif/`..`/12-sinif/` altındaki tam 4 segmentli kanonik konu sayfaları (`wildcard "/*/*/*/*"` ve `not wildcard "/*/*/*/*/*"`); son `/`, `-sorular`, `-ogrenme-alani-`, query string, `sb-` çerezi, `RSC: 1`, `next-router-prefetch: 1` ve `next-router-state-tree` hariç.
   - Ayarlar: `edge_ttl: { mode: "override_origin", default: 604800, status_code_ttl: [{ status_code_range: { from: 300 }, value: -1 }] }`, `browser_ttl: { mode: "respect_origin" }`.
3. **Sıra 3 — `Bypass auth, protected routes, API & RSC` (`d7d4194633f247fe8b5c2869c976e88d`):**
   - Kapsam: `GET`/`HEAD` dışı metodlar, `/admin`, `/ogretmen`, `/profil`, `/ilerlemem`, `/dashboard`, `/studio`, `/api`, `/login`, `/register`, `sb-` çerezi, `rsc=`, `RSC: 1`, `next-router-prefetch: 1`, `next-router-state-tree`.
   - Ayar: `cache: false` (`Bypass cache`).
4. **Sıra 4 — `Cache static root files (manifest, robots, ads)` (`223450e7522c4dd891e31cbd512f9222`):**
   - Kapsam: `www.derstakip.net` / `derstakip.net`, `GET`/`HEAD`, `/manifest.webmanifest`, `/robots.txt`, `/ads.txt` (Sıra 3 `sb-` bypass'tan sonra olduğu için giriş yapmış kullanıcıda da `HIT`).
   - Ayar: `edge_ttl: { mode: "override_origin", default: 604800, status_code_ttl: [{ status_code_range: { from: 300 }, value: -1 }] }`, `browser_ttl: { mode: "respect_origin" }`.

## Canlı Doğrulama Özeti (2026-12-27)
- Anonim konu (`.../tam-golgenin-olusumu`): 1. istek `200 MISS`, 2. istek `200 HIT`, `Set-Cookie: yok`.
- Oturumlu (`sb-` çerezi), RSC (`?_rsc=` + `RSC: 1`), Prefetch, `/ilerlemem`, `/admin`, `/api/version`: tümü `DYNAMIC` (hiçbiri `HIT` değil).
- `404` konu URL'si ve `308` (`...-sorular`): `BYPASS` (cache'lenmedi).
- `soru-bankasi` (`/soru-bankasi/6-sinif`): anonim `HIT`, `sb-` çerezli `DYNAMIC`.
- `?utm_source=google`: `DYNAMIC` -> `DYNAMIC` (Sıra 1 güncellemesi sonrası `HIT` olmuyor).

## Bekleyen İşler
*(Push `0e2db5c`, App Hosting deploy, `purge-cloudflare.yml` run `52036406726`, ana sayfa 22/22 + konu 24/24 JS chunk doğrulaması, `POST /api/cron/weekly-cache-refresh` → `{"refreshed":true,"cloudflarePurged":true}` ve `MISS → HIT` tamamlandı. Sıra 2 Edge TTL hâlâ `3600 sn` olarak korunuyor.)*

1. **TTL Yükseltme (Onay Bekliyor):** Kullanıcı onayıyla Sıra 2 (`5926f09f162f42648c02b45ee47b3362`) kuralında Edge TTL `3600 → 604800` (7 gün) yapılacaktır.
2. **Hafta & Diğer Sayfa Kontrolleri (İsteğe Bağlı):** Tarayıcıda `HeroOutcomes` canlı hafta senkronizasyonu ve bu push'la güncellenen diğer sayfaların (`/profil`, `/yazili-sorulari`, yeni `/video-onizleme/*`) görsel kontrolü.
3. **Hafıza Notu Push'u:** Bu güncellenen `memory/2026-12-27-cloudflare-faz1-edge-cache.md` dosyası bir sonraki push'ta repoya dahil edilecektir.
