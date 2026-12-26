# 2026-12-26 — TTS Şık Harfi Kuralı ve Bekleyen Video Seslendirmeleri

## Yapılan Değişiklikler
- `app/studio/tts/pronunciationLexicon.ts`: `applyPronunciationRules` içine Türkçe şık harfi kuralı eklendi (`B:`, `C:`, `D:`, `B/C/D seçeneği`, `B/C/D şıkkı`, `cevap B/C/D` → SSML içinde `be`, `ce`, `de`). Ekran/altyazı metni değişmedi.
- `app/src/video-preview/ttsHashPayload.ts`: R2 önbellek anahtarı payload üretimi tek merkezde toplandı (`v3-opt` / `v3-mo-ms-opt`); `app/api/video-preview/tts/route.ts`, `VideoPreviewPlayer.tsx`, `TopicVideoInlinePlayer.tsx` ve `scripts/synthesize-video-preview.ts` bu yardımcıyı kullanacak şekilde güncellendi.
- `bilgisayar-aglari-ve-ag-bilesenleri`: Etkilenen 3 sahne (`quiz-network-definition`, `quiz-data-packet`, `quiz-digital-footprint`) yeniden seslendirildi (`32/32` OK).

## Sonra Yapılacak (Hatırlatma)
- `npm run tts:video -- --check` sonucunda yeni `v3-opt` anahtarı nedeniyle eksik görünen diğer aktif videolardaki soru sahneleri (`yapay-zekada-verinin-rolu`, `aynalar`, `namazin-insana-kazandirdiklari`, `ortak-miras-ogeleri` vb.) daha sonra yeniden seslendirilecek.
- Not: `turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari/index.ts` içinde `./Scene01To04` eksik olduğu için `--all` çalıştırmadan önce bu eksik modül veya ilgili slug'lar dikkate alınmalı.
