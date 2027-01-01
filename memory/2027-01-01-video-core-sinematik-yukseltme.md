# 2027-01-01 — `video-core` Geriye Uyumlu Sinematik & Senkron Yükseltmesi (Seçenek A)

## Özet
Üçüncü bir ayrı video sistemi kurmak yerine, mevcut yeni sistemin (`app/src/video-core/`) üzerine eski sistemin (`video-preview` v2.2) görsel ve senkron güçleri **%100 geriye uyumlu (opt-in)** biçimde eklendi. Mevcut `canlilik-ve-enerji` pilotu tek satır bozulmadan çalışmaya devam eder.

## Yapılan Değişiklikler
- **`app/src/video-core/types.ts` & `timeline.ts`:**
  - `VideoTransitionType` ve `VideoWordTiming` tipleri eklendi.
  - `VideoSentence.transition?: VideoTransitionType` (opsiyonel).
  - `VideoFrameContext` içine `sentenceTimeSec`, `previousCue`, `cueElapsedSec` ve `wordTimings` (R2'den gelen veya `estimateSentenceWordTimings` ile deterministik hesaplanan) eklendi.
- **`app/src/video-core/useSharedVideoAudio.ts`:**
  - R2 meta JSON'undan ve `/api/video-preview/tts` yanıtından `wordTimings` varsa `onAudioWordTimings` üzerinden üst bileşene aktarılır.
- **`app/src/video-core/VideoLessonPlayer.tsx`:**
  - `frame.sentence?.transition` tanımlıysa sahne/cue başlangıcında yumuşak geçiş stili (`getTransitionStyle`) otomatik uygulanır; tanımlı değilse mevcut videolar (`canlilik-ve-enerji`) sıfır etkiyle çalışır.
- **`app/src/video-core/motion/` (Yeni Opt-in Sinematik Kit):**
  - `CinematicStageRig.tsx`: `CinematicCameraLayer`, `ParallaxDepthLayer`, `SceneRevealMask`, `CueReveal`.
  - `cueSync.ts`: `hasReachedPhrase`, `phraseProgress`, `findPhraseTimeSec`, `getTransitionStyle` ve easing yardımcıları.
  - `index.ts`: Tek noktadan export.
- **Otomatik Doğrulama (`scripts/validate-new-video.ts` + `npm run validate:video:v2`):**
  - `NEW_VIDEO_REGISTRY` videolarında benzersiz ID, `intro`/`outro`, bölüm başı `bumper`, bölüm sonu `summary` + 4 sn düşünmeli soru sırası, geçiş çeşitliliği ve `pronunciationLexicon.ts` (`applyPronunciationRules` + `findUnknownForeignTerms`) kontrolü yapar.
- **`VIDEO_KURALLARI.md`:** Yeni `app/src/video-core/motion/` kiti, serbest hibrit sahne yerleşimi ve `npm run validate:video:v2` kontrol adımı eklendi.
- **Önizleme Rota Çakışmasının Çözülmesi (Seçenek 1):**
  - `app/video-onizleme/` altındaki 70 statik eski `page.tsx` klasörü kaldırıldı (eski sahne/veri dosyaları `app/src/video-preview/` altında korundu; konu sayfalarındaki mevcut 72 eski video yenisi yayınlanana kadar çalışmaya devam eder).
  - `app/video-onizleme/[slug]/page.tsx` + `LegacyVideoPreviewClient.tsx` + `findTopicVideoPreviewBySlug` ile tek dinamik rotada **önce `NEW_VIDEO_REGISTRY`, yoksa eski `TOPIC_VIDEO_PREVIEW_REGISTRY`** önceliği kuruldu. Böylece eski bir konu aynı slug ile yeni sistemde üretildiğinde `/video-onizleme/<slug>` doğrudan yeni taslağı ve Yayınla panelini açar.
  - `app/src/video-core/newVideoPrompt.ts` şablonu yeni `motion/` kiti ve `npm run validate:video:v2` adımını içerecek şekilde güncellendi.
- **Sınıf Dostu Mat Palet, Okunabilirlik, Anasayfa Rozeti & Yerel QA:**
  - `SharedVideoPlayerShell.module.css`: Duraklatma Play butonu sağ alt köşeye alındı.
  - `VIDEO_KURALLARI.md` & `newVideoPrompt.ts`: Yönetmenlik katmanı, **Sınıf Dostu Mat Orta-Açık Palet** (Botanik/Çelik/Parşömen), çizgi üstü opak `pill` etiket, minimum şık kontrastı (`opacity >= 0.65`), **Boş Kutu Diyagram Yasağı (Somut İllüstrasyon Zorunluluğu)** eklendi.
  - `app/src/videos/fotosentez/`: Mat Botanik paletine geçirildi; `MetabolismAtpScene` etiketleri opak `pill` içine alındı, quiz kontrastı güçlendirildi.
  - `app/src/lib/weekTopics.ts` & `AdminHome.tsx`: Anasayfa "Okulda bu hafta" admin video rozeti `video_lessons` (`published` → yeşil, `draft` → sarı) ile bağlandı.
  - `scripts/verify-new-video.mjs` (`npm run verify:video:v2 -- <slug>`): Chrome DevTools MCP onay penceresi açmadan `1280×720` masaüstü + `390×844` mobil ekran görüntüsü ve taşma/konsol hatası kontrolü eklendi.
- **Merkezi Görsel, Harita & İllüstrasyon Arşivi (`data/media-archive.json`):**
  - `app/src/lib/mediaArchive.ts`, `scripts/index-media-archive.ts` (`npm run media:index`), `scripts/search-media-archive.ts` (`npm run media:search -- "<anahtar>"`).
  - İlk indekslemede **573 varlık** (3 gerçek harita: `turkeyGeoDataset`, `worldGeoDataset`, `eurasiaPhysicalDataset`; 546 fotoğraf; 24 SVG) etiketlendi. `VIDEO_KURALLARI.md` ve `newVideoPrompt.ts` içine elle kaba harita poligonu yasağı ve zorunlu arşiv arama kuralı eklendi.
