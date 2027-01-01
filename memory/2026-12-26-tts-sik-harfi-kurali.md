# 2026-12-26 — TTS Şık Harfi Kuralı ve Bekleyen Video Seslendirmeleri

## Yapılan Değişiklikler
- `app/studio/tts/pronunciationLexicon.ts`: `applyPronunciationRules` içine Türkçe şık harfi kuralı eklendi (`B:`, `C:`, `D:`, `B/C/D seçeneği`, `B/C/D şıkkı`, `cevap B/C/D` → SSML içinde `be`, `ce`, `de`). Ekran/altyazı metni değişmedi.
- `app/src/video-preview/ttsHashPayload.ts`: R2 önbellek anahtarı payload üretimi tek merkezde toplandı (`v3-opt` / `v3-mo-ms-opt`); `app/api/video-preview/tts/route.ts`, `VideoPreviewPlayer.tsx`, `TopicVideoInlinePlayer.tsx` ve `scripts/synthesize-video-preview.ts` bu yardımcıyı kullanacak şekilde güncellendi.
- `bilgisayar-aglari-ve-ag-bilesenleri`: Etkilenen 3 sahne (`quiz-network-definition`, `quiz-data-packet`, `quiz-digital-footprint`) yeniden seslendirildi (`32/32` OK).

## Tamamlandı (2027-01-01)
- `npm run tts:video -- --check` ile 71 video tarandı; `v3-opt` önbellek anahtarı nedeniyle 1–6 sahnesi eksik görünen **24 aktif videodaki toplam 48 sahne** (`aynalar` dahil) `npm run tts:video -- --slug <slug>` ile yeniden seslendirildi (**48/48 OK, 0 hata**).
- Tamamen seslendirilmemiş (`0/N`) veya büyük kısmı eksik (`5/23`, `45/67`) durumundaki **18 taslak/yarım videoya** (421 sahne) kota koruması nedeniyle dokunulmadı; gerektiğinde ilgili slug'lar üzerinden ayrıca seslendirilebilir.
- Not: `turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari/index.ts` içinde `./Scene01To04` eksik olduğu için `--all` çalıştırmadan önce bu eksik modül veya ilgili slug'lar dikkate alınmalı.
