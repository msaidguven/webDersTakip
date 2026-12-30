# 2026-12-29 — Hikâyeli, Hareketli ve Sinematik Eğitim Videosu Standardı (v2.2)

## Özet
Video üretim sisteminin hem `/video-onizleme` hibrit hattına hem de `app/studio/` Remotion hattına **Hikâyeli, Hareketli ve Sinematik Eğitim Videosu Standardı (v2.2)** entegre edildi. Mevcut çalışan sahneler, `SceneRegistry`, TTS/zamanlama ve önizleme altyapısı korundu.

## Güncellenen Alanlar
- **Ana Standart ve QA:** `docs/VIDEO_SYSTEM_RULES.md` (v2.2), `docs/video-studio-uretim-promptu.md`, `docs/VIDEO_QUALITY_CHECKLIST.md`
  - 5 aşamalı esnek senaryo akışı (Merak Uyandıran Açılış → Keşif → Bilginin Görselleştirilmesi → Çözüm/Keşif → Pekiştirme).
  - Dersin doğasına göre hikâye/keşif seçimi (zorlama karakter olmadan).
  - Sinematik kamera hareketleri (`zoom-in`, `zoom-out`, `pan`, `tracking`, `parallax`, `perspective-shift`, `scene-reveal`) ve görsel geçiş çeşitliliği.
- **Prompt Şablonları:** `app/studio/prompts/videoSessionPrompt.ts`, `app/studio/prompts/videoPromptTemplate.ts`
- **AI Planlayıcı & Sahne Seçici:**
  - `app/studio/engine/narrativeAnalyzer.ts`: AI ve yerel sahne diziliminde 5 aşamalı hikâyeli akış ve kadraj ilerleyişi.
  - `app/api/studio/generate-plan/route.ts`: Gemini sahne üretim promptu + rol/sıra bazlı sinematik geçiş ve kamera çeşitlendirmesi (`pickCinematicTransitionPair`).
  - `app/studio/engine/smartSceneSelector.ts`: Merak kancalı açılış anlatımı + rol bazlı kamera/geçiş profilleri (`buildCinematicMotionForRole`).
- **Sinematik Önizleme Kiti & Geçişler:**
  - `app/src/video-preview/kit/CinematicStageRig.tsx` (`CinematicCameraLayer`, `ParallaxDepthLayer`, `SceneRevealMask`) + `app/src/video-preview/kit/index.ts` export'u.
  - `app/src/video-preview/types.ts` ve `app/src/video-preview/components/VideoPreviewPlayer.tsx`: `camera-pan`, `masked-reveal`, `iris-reveal`, `scale-morph`, `layered-slide` geçişleri eklendi.
- **Doğrulayıcı:** `scripts/validate-video-preview.ts` içine `MONOTONOUS_TRANSITIONS` ve `FORBIDDEN_GENERIC_OPENING` uyarı kontrolleri eklendi.
