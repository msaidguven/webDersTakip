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
