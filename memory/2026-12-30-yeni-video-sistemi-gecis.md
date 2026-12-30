# Yeni Video Üretim Sistemine Geçiş (2026-12-30)

- **Dal:** `feat/yeni-video-sistemi` (henüz push edilmedi — kullanıcı tüm işler bitince push yapacak).
- **Tek kural kaynağı:** Proje kökündeki `VIDEO_KURALLARI.md`. `AGENTS.md` yalnızca bu dosyaya yönlendirir.
- **Arşiv:** Eski video kural/prompt dokümanları ve eski prompt buton bileşenleri silinmeden `docs/arsiv-eski-video/` altına taşındı (`legacy-prompts/` dahil). `tsconfig.json` `exclude` listesine `docs/arsiv-eski-video` eklendi.
  - **Çalışma anı bağımlılığı nedeniyle yerinde bırakılan:** `docs/tutulma-sahne-plani.json` (`app/studio/data/projectSolarEclipse.ts` ve `scripts/generate-eclipse-audio.ts` doğrudan import ediyor).
  - **Yerinde bırakılan diğer eski dosyalar:** `app/studio/tts/{azureSpeechService,types}.ts` (`app/api/video-preview/tts/route.ts` kullanıyor), `app/studio/data/eurasiaGeoData.ts` (`VideoStageFrame.tsx` kullanıyor), `app/studio/prompts/*` (`scripts/generate-video-prompt-examples.ts`, `scripts/verify-video-prompt-schemas.ts` ve `markdownCodeBlock.test.ts` kullanıyor).
- **Veritabanı:** `supabase/migrations/20261230_video_lessons.sql` oluşturuldu ve Supabase Management API ile uygulandı (`video_lessons` tablosu, RLS: herkes yalnızca `status = 'published'` satırlarını okur).
- **Yeni ortak çekirdek:** `app/src/video-core/` (`types.ts`, `timeline.ts`, `ttsClient.ts`, `serverLookup.ts`, `VideoLessonPlayer.tsx`, `PublishedNewVideoInline.tsx`, `newVideoPrompt.ts`).
- **Yeni video kaydı:** `app/src/videos/registry.ts` (şu an boş; yeni videolar `app/src/videos/<slug>/` klasöründe oluşturulup buraya eklenecek).
- **Önizleme ve yayınlama rotası:** `/video-onizleme/[slug]` (`app/video-onizleme/[slug]/page.tsx` + `VideoPreviewClient.tsx`) ve `app/api/video-lessons/[slug]/route.ts` (`GET`/`PATCH`, admin-only). Eski 72 statik `/video-onizleme/<eski-slug>` rotası Next.js statik önceliği sayesinde aynen çalışmaya devam eder.
- **Konu bazlı geçiş:** `app/ders/v1/DersClientV1.tsx` ve `app/api/video-lessons/by-topic/route.ts` üzerinden konunun **yayınlanmış** yeni videosu varsa o, yoksa eski video gösterilir (taslak asla eskisinin yerini almaz).
- **Yeni prompt butonu:** Eski `VideoPromptCopyButton`, `SectionShortPromptButton` ve `SectionVideoPromptButton` kaldırılıp `app/ders/v1/NewVideoPromptButton.tsx` eklendi (hem konu hem alt konu için `VIDEO_KURALLARI.md` uyumlu).
- **Doğrulama:** `npx tsc --noEmit` — yeni/düzenlenen tüm dosyalarda **0 hata**. (Önceden var olan untracked `amaca-uygun-yapay-zeka-aracini-belirleme` dosyalarında 8 eski hata mevcut, dokunulmadı.)
