# Cloudflare, R2 ve Secret Manager Optimizasyonu (2026-12-18)

## Yapılan Değişiklikler
1. **Cloudflare DNS & Bot Koruması:** `derstakip.net` Cloudflare Free plana alındı (`Full (Strict)` SSL, `Bot Fight Mode` açık, Güzel Hosting NS güncellendi).
2. **Görsel Optimizasyonu:** `next.config.ts` içine `images: { unoptimized: true }` eklendi (`/_next/image` CPU/RAM maliyetini kesmek için).
3. **Cloudflare R2 Geçişi:** `derstakip-studio-media` bucket'ı ve `https://media.derstakip.net` bağlandı. `app/src/lib/r2Storage.ts` eklendi; `voice.ts`, `generateTopicNarration.ts` ve `topic-pdf/[topicId]/route.ts` R2'ye yönlendirildi. Mevcut dosyalar (`topic-pdfs`: 62, `topic-narration`: 13.639) R2'ye taşındı.
4. **Secret Manager 2-Secret Yapısı:** `app/instrumentation.ts` ile `APP_SECRETS_JSON` yükleyicisi eklendi; `apphosting.yaml` yalnızca `SUPABASE_SERVICE_KEY` + `APP_SECRETS_JSON` kullanacak şekilde sadeleştirildi.

## PUSH ÖNCESİ / SONRASI HATIRLATMA
- **Push öncesi:** Google Cloud Console > Secret Manager (`ders-takip-507306`) içinde `APP_SECRETS_JSON` secret'ını oluşturup eski 12 secret + `R2_ACCESS_KEY_ID` + `R2_SECRET_ACCESS_KEY` değerlerini tek JSON olarak ekle.
- **Deploy sonrası:** Yeni sürüm sorunsuz çalıştıktan sonra eski 12 tekil secret'ı Secret Manager'dan sil (`Delete`).

## 2026-12-20 Performans İncelemesi
- Kullanıcı Cloudflare geçişinden sonra yavaşlık ve cache sorunu bildirdi. Cloudflare API erişimi/yanıt başlığı ölçümü bu oturumda yapılamadı; DNS proxy/cache kuralı Cloudflare panelinden ayrıca doğrulanmalı. `apphosting.yaml` hâlâ `minInstances: 0`, soğuk başlangıçlar da gecikme yaratabilir.
- `unoptimized: true` yalnızca geçiş commitinde eklenmişti ve Next.js görsel optimizasyonunu kapatıyordu. Önceki davranışa dönmek için bu ayar `next.config.ts` dosyasından kaldırıldı; Next.js varsayılan görsel optimizasyonu yeniden etkin.
- HTML cache davranışı `Cloudflare Cache Rules` ile güvenle doğrulanmalı; kişiselleştirilmiş sayfalar cache'e alınmamalı. Bu oturumda canlıya DNS/cache kuralı yazılmadı.

## 2026-12-21 Cloudflare Aktivasyonu & R2 Senkronizasyonu
- Güzel Hosting'de kalan eski NS kayıtları (`sg.guzelhosting.com`, `us.guzelhosting.com`) silindi; `derstakip.net` Cloudflare'de **`ACTIVE`** oldu (`curt.ns.cloudflare.com`, `joan.ns.cloudflare.com`).
- `scripts/migrate-storage-to-r2.ts` çalıştırıldı ve tüm dosyalar R2'ye senkronize edildi:
  - `topic-pdfs`: 86 toplam (56 mevcut + 30 yeni aktarıldı)
  - `interactive-lesson-voice`: 0 dosya
  - `topic-narration`: 13.639 toplam (13.592 mevcut + 47 yeni aktarıldı)
- **BEKLETME KARARI:** Supabase Storage temizliği (`topic-pdfs`, `topic-narration`) **1 gün bekletilecek** (`2026-12-22` tarihinden önce silme yapılmayacak). Önce canlıda `https://media.derstakip.net` üzerinden R2 kullanımı doğrulanacak.

## 2026-12-21 `media.derstakip.net` Custom Domain & SSL Doğrulaması
- İlk kontrolde `derstakip.net` ve `www.derstakip.net` tamamen sağlıklı bulundu (Cloudflare NS aktif, A kayıtları `35.219.200.198`, `_acme-challenge` CNAME'ler mevcut, SSL sertifikaları `authorized: true` / 2027-02-18'e kadar geçerli, `www.derstakip.net` → `200 OK`).
- Ancak `media.derstakip.net` için R2 Custom Domain eksik olduğu için DNS'te `NXDOMAIN` dönüyordu.
- Cloudflare Dashboard → R2 → `derstakip-studio-media` → Settings → Custom Domains altında `media.derstakip.net` eklendi (`Status: Active`, `Access: Enabled`). Cloudflare `DNS → Records` içinde `R2 media.derstakip.net → derstakip-studio-media` (`Proxied`) kaydı oluşturuldu.
- Canlı kontrolde `media.derstakip.net` tüm resolver'larda (`1.1.1.1`, `8.8.8.8`, `curt.ns.cloudflare.com`) çözülüyor ve TLS sertifikası geçerli (`authorized: true`, `*.derstakip.net`, 2027-03-20'ye kadar).

## 2026-12-21 `APP_SECRETS_JSON` Doğrulama & BOM Düzeltmesi
- `ders-takip-507306` Secret Manager içindeki `APP_SECRETS_JSON` (v1) başında **UTF-8 BOM (`0xFEFF`)** tespit edildi; bu durum `app/instrumentation.ts` içindeki `JSON.parse()` çağrısını canlıda düşürüp 14 anahtarın tamamının yüklenmesini engelleyecekti.
- İçerikteki 14 anahtarın tamamının (12 eski secret + `R2_ACCESS_KEY_ID` + `R2_SECRET_ACCESS_KEY`) mevcut, boş olmayan ve `.env.local` ile birebir eşleştiği doğrulandı.
- BOM temizlenmiş temiz UTF-8 olarak **version 2** (`APP_SECRETS_JSON`) yüklendi ve doğrudan `JSON.parse()` ile doğrulandı (`first char code: 123`, `hasBOM: false`, `keys: 14`).
- `APP_SECRETS_JSON` ve `SUPABASE_SERVICE_KEY` IAM politikaları birebir aynı (secret-level binding yok, proje düzeyinden miras alınıyor). `app/instrumentation.ts` doğru konumda (Next.js proje kökü `app/`).
- **Kalan tek adım:** Deploy sonrası yeni sürüm sorunsuz çalıştığında eski 12 tekil secret Secret Manager'dan silinebilir.

## 2026-12-21 `r2Storage.ts` Dinamik Env Okuma Düzeltmesi
- Canlı kontrolde AI worker'ın oluşturduğu etkileşimli ders seslerinin hâlâ Supabase'e yüklendiği (`topic-narration/interactive-voice/71d009be2ced6894.mp3`, `2026-12-21T08:46:38Z` Supabase'de `200 OK`, R2'de `NotFound`) doğrulandı.
- Sebep 1: Canlı deploy'un BOM'lu `APP_SECRETS_JSON` v1 ile açılması (`R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` yüklenemedi).
- Sebep 2: `app/src/lib/r2Storage.ts` içinde `process.env` değerlerinin modül-seviyesi `const` olarak bir kez okunup sabitlenmesi (`instrumentation.ts` sırası riski).
- `app/src/lib/r2Storage.ts` artık `getR2Config()` ile her çağrıda `process.env`'i dinamik okuyor ve `S3Client` önbelleğini config imzasına göre yeniliyor.
- **Sonraki adım:** Değişiklik (`app/src/lib/r2Storage.ts`) push/deploy edildiğinde yeni rollout `APP_SECRETS_JSON` v2 + dinamik R2 okuyucuyla canlıya geçecek; ardından yarın (`2026-12-22`) Supabase temizliği öncesi `scripts/migrate-storage-to-r2.ts` tekrar çalıştırılacak.

## 2026-12-21 Ek R2 Düzeltmeleri (push yapılmadı)
- **`app/src/lib/narration/generateTopicNarration.ts`:** R2'den okuma yapıyordu ancak MP3 ve `manifest.json` yüklemelerini hâlâ doğrudan Supabase'e yapıyordu. `isR2Configured()` true iken R2'ye (`uploadToR2`) yükleyecek şekilde düzeltildi (`tsc` + `eslint` hatasız).
- **`scripts/migrate-storage-to-r2.ts`:** `listAllFiles` içinde `offset` sayfalama yoktu; `limit: 1000` yüzünden `topic-narration/interactive-voice/` gibi 1000+ dosyalık klasörler kesiliyordu (ör. bugün oluşan `71d009be2ced6894.mp3` aktarılamadı). `offset` sayfalaması ve `.json` manifestler için `public, max-age=60` cacheControl eklendi.
- **Tamamlanan Senkronizasyon (2026-12-22 01:06 TSİ):** Sayfalamalı `scripts/migrate-storage-to-r2.ts` hatasız tamamlandı (`1h13m11s`, sıfır hata):
  - `topic-pdfs`: `88` toplam, `88` R2'de (`0` eksik).
  - `interactive-lesson-voice`: `0` dosya.
  - `topic-narration`: `39.423` toplam (`13.714` mevcut + **`25.709/25.709` yeni dosya aktarıldı**).
  - Doğrulama: `topic-narration/interactive-voice/71d009be2ced6894.mp3` hem R2 S3 hem `https://media.derstakip.net/` üzerinden **`200 OK`** (`audio/mpeg`, `36.864` byte).
- **Sonraki adım:** `r2Storage.ts`, `generateTopicNarration.ts` ve `migrate-storage-to-r2.ts` değişiklikleri push/deploy edildiğinde AI worker tüm yeni sesleri doğrudan R2'ye yükleyecek. Supabase Storage temizliği yalnızca yeni deploy canlıda doğrulandıktan ve son kısa bir fark senkronizasyonu yapıldıktan sonra gerçekleştirilmeli.

## 2026-12-22 Deploy Sonrası Kritik Kök Neden: `instrumentation.ts` Konumu
- `92b6ebc` deploy sonrası `POST /api/cron/weekly-cache-refresh` hâlâ **`401 Yetkisiz`** döndü.
- **Kesin kök neden:** `next.config.ts` ve `package.json` proje kökündeyken (`./`), `instrumentation.ts` yanlışlıkla App Router klasörünün içine (`app/instrumentation.ts`) konmuştu. Next.js 16 `app/instrumentation.ts` dosyasını **hiç çalıştırmadığı** için `APP_SECRETS_JSON` canlıda hiç yüklenmiyordu.
- **Düzeltme:** `app/instrumentation.ts` kaldırıldı, kök dizine `./instrumentation.ts` oluşturuldu (BOM temizleme `.replace(/^\uFEFF/, '')` ve anahtar sayısı logu eklendi; `tsc` + `eslint` hatasız).
- **Kalan adım:** Bu tek dosya düzeltmesi push/deploy edildikten sonra `POST /api/cron/weekly-cache-refresh` tekrar tetiklenip `weekly_podium_snapshots` (`2026-12-14`) ve canlı R2 yüklemeleri doğrulanmalı.

## 2026-12-22 `ba6dc47` Deploy Doğrulaması & Secret Manager Temizliği
- `ba6dc47` deploy sonrası `POST https://www.derstakip.net/api/cron/weekly-cache-refresh` → **`200 OK`** (`{"refreshed":true,"podiumSnapshot":{"weeksProcessed":1,"totalRows":36}}`). `weekly_cache_refresh_runs` (`id: 9`, `2026-12-21T22:48:59Z`) ve `weekly_podium_snapshots` (`week_start = '2026-12-14'`, 36 satır) doğrulandı.
- `memory/2026-12-22-weekly-cache-refresh-tetikleme.md` silindi.
- `ders-takip-507306` Secret Manager'dan eski **12 tekil secret silindi**. Yalnızca **`APP_SECRETS_JSON`** ve **`SUPABASE_SERVICE_KEY`** kaldı.
- **Bekleyen tek adım:** Supabase Storage (`topic-pdfs`, `topic-narration`) yedekleri şimdilik korunuyor; AI worker'ın yeni sesleri doğrudan R2'ye yazdığı doğrulandıktan sonra yarın temizlenecek.

## 2026-12-22 Faturalandırma İncelemesi, `soru-bankasi` Hızlandırma & Cloudflare Proxy + Cache Rule
- **Billing analizi (1–21 Aralık 2026, `ders-takip-507306`):** `₺238,19` + KDV = `₺285,90` (Free tier `-₺365,89` düşülmüş hali; en büyük kalemler: Cloud Run CPU `₺140,37` / 295.411 sn, App Hosting CDN egress `₺59,80`, Cloud Run Memory `₺28,71`, Secret Manager `₺9,72` [12 secret silinince artık ~`₺0`]).
- **Cloud Logging kök neden:** 6 saatte `5sn+` süren 500+ isteğin 293'ü `/soru-bankasi/*` (toplam 1.916 sn), 54'ü `/yazili-sorulari/*` (366 sn). `Cdn-Cache-Status: miss` nedeniyle tüm istekler Cloud Run'a vuruyordu ve `soru-bankasi` sayfalarında 5'e varan sıralı Supabase sorgu zinciri (`MISS`: 6,15 sn vs `HIT`: 40 ms) vardı.
- **Kod düzeltmesi (`91681fd`, pushlandı):** `app/soru-bankasi/[sinif]/[ders]/page.tsx`, `[unite]/page.tsx` ve `[konu]/page.tsx` içindeki bağımsız Supabase sorguları `Promise.all` ile paralelleştirildi (`tsc` + `eslint` hatasız).
- **Cloudflare Proxy + Cache Rule (canlı & doğrulandı):**
  - `SSL/TLS` modu: **`Full (strict)`**.
  - `derstakip.net` ve `www.derstakip.net` **A** kayıtları (`35.219.200.198`) **`Proxied`** (turuncu bulut) yapıldı. `_acme-challenge` CNAME'ler ve mail/TXT kayıtları **`DNS only`** bırakıldı.
  - Cache Rule: **`Cache public soru-bankasi & yazili pages`** (aktif, `GET` + `/soru-bankasi` veya `/yazili-sorulari`, `rsc=`, `rsc: 1`, `next-router-prefetch: 1`, `next-router-state-tree`, `sb-` cookie hariç; `Eligible for cache`, Edge TTL / Browser TTL `Respect origin`).
  - Canlı `GET` doğrulaması: `/soru-bankasi/6-sinif` → `MISS` → **`HIT`**, `/yazili-sorulari/5-sinif/matematik` → `MISS` → **`HIT`**, `sb-test=1` cookie → **`DYNAMIC`**, `rsc: 1` → **`DYNAMIC`**.
- **Not:** Sonraki birkaç gün Google Cloud Billing → Reports üzerinden Cloud Run CPU ve App Hosting egress düşüşü takip edilmeli. İçerik güncellendiğinde Cloudflare cache'in yenilenmesi gerekirse panelden tek URL purge yapılabilir.

## 2026-12-22 Ses Okuma/Yazma Tam R2 Geçişi, CORS & `topic-narration` Temizliği
- **İstemci & Worker R2 Yönlendirmesi (`2c3d807`, pushlandı & deploy edildi):** `app/src/lib/r2PublicUrl.ts` (`getPublicStorageUrl`), `apphosting.yaml` (`NEXT_PUBLIC_R2_PUBLIC_BASE_URL=https://media.derstakip.net`), `PlayerV1/V2/V3`, `worker.ts`, `narration/config.ts` ve `scripts/generate-narration.ts` R2'den okuyacak şekilde güncellendi.
- **R2 CORS Policy:** Cloudflare Dashboard üzerinden `derstakip-studio-media` bucket'ına `www.derstakip.net`, `derstakip.net`, `http://localhost:3000` (`GET`, `HEAD`) için CORS kuralı eklendi ve canlıda doğrulandı.
- **Son Senkronizasyon & Canlı Doğrulama:** `scripts/migrate-storage-to-r2.ts` ile kalan `107/107` yeni dosya R2'ye aktarıldı (`topic-narration`: 39.530 dosya). Cloud Run `derstakip-web-build-2026-12-22-002` deploy'u sonrası canlı sayfada etkileşimli ders seslerinin `media.derstakip.net` (`200 OK`) üzerinden geldiği ve video TTS'in `/api/video-preview/tts` (R2) üzerinden çalıştığı tarayıcıyla doğrulandı.
- **Supabase `topic-narration` Temizliği:** `39.570` dosya silindi; Supabase `topic-narration` bucket'ında `0` dosya kaldı. (`topic-content-images`, `topic-pdfs`, `topic-visuals`, `profiles`, `yazili-answers` vb. diğer bucket'lara dokunulmadı.)


## 2026-12-24 GitHub Actions Worker R2 Sızıntı Düzeltmesi & Temizlik
- **Tespit:** Supabase panelinde `File storage: 1.40 / 1 GB`, `Egress: 5.94 / 5 GB`, `Log Ingestion: 3.94 / 1 GB` hâlâ turuncu görünüyordu (mevcut fatura dönemi ölçümü olduğu için 22 Aralık temizliği panele hemen yansımaz). Ancak anlık kontrolde `topic-narration/interactive-voice/` altında **22 Aralık 20:43 – 24 Aralık 11:46** arası **495 yeni dosya (23,00 MB)** oluştuğu tespit edildi.
- **Kök neden:** `.github/workflows/worker.yml` ve GitHub Secrets içinde R2 env değişkenleri (`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_BASE_URL`, `NEXT_PUBLIC_R2_PUBLIC_BASE_URL`) eksikti; `isR2Configured()` `false` dönünce `voice.ts` ve `generateTopicNarration.ts` sessizce Supabase Storage'a yazıyordu.
- **Yapılanlar:**
  1. 6 R2 secret'ı `gh secret set` ile GitHub Actions Secrets'a eklendi.
  2. `.github/workflows/worker.yml` içine 6 R2 env değişkeni tanımlandı.
  3. `app/src/lib/interactiveLesson/voice.ts` ve `app/src/lib/narration/generateTopicNarration.ts` içindeki sessiz Supabase fallback kaldırıldı (`!isR2Configured()` durumunda açık hata fırlatıyor). `npx tsc --noEmit` ve `eslint` hatasız.
  4. Supabase `topic-narration` içindeki `495` yeni dosya R2'ye senkronize edilip boyut kontrolüyle doğrulandı (`28` zaten vardı, `467` yeni yüklendi, `495/495` doğrulandı) ve Supabase `topic-narration` tekrar `0` dosyaya temizlendi.
- **Not:** `.github/workflows/worker.yml`, `voice.ts` ve `generateTopicNarration.ts` değişikliklerinin GitHub Actions worker'da etkili olması için **push edilmesi gerekir**.
- **2026-12-24 Gece Kontrolü & Son 44 Dosya Temizliği:** Supabase'den `1,51 GB` depolama uyarı maili geldi (`14 Ocak 2027` Adil Kullanım Politikası). Canlı kontrolde org'daki tek proje `pwzbjhgrhkcdyowknmhe` için anlık Storage **106,75 MB** (`DB: 239,98 MB`) çıktı; mail eski fatura dönemi GB-saat ortalamasından kaynaklanıyor (`Pro` plana geçiş gerekmiyor). `0a848f4` push'u sonrası `topic-narration` içine yeni sızıntı olmadığı doğrulandı (son dosya `2026-12-24 13:02 UTC` / `16:02 TSİ`). Kalan **44 dosya (1,55 MB)** R2'ye boyut doğrulamalı aktarıldı (`alreadyPresent=5, uploaded=39`, `44/44` doğrulandı) ve Supabase `topic-narration` tekrar **`0`** dosyaya temizlendi (toplam anlık Storage: ~**105,2 MB**).
