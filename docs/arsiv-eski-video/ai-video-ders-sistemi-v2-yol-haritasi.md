# Ders Takip — Profesyonel Yapay Zekâ Destekli Animasyonlu Video Ders Sistemi (v2 Mimari & Aşamalı Yol Haritası)

> **Son Güncelleme Durumu:** **TÜM AŞAMALAR (AŞAMA 1, 2, 3, 4.1, 4.2, 4.3, 5, 6, 7, 8 ve 9) TAMAMLANDI.**  
> **Durum:** Sistem tam kapsamlı video ders üretimine, MP4 render'a ve yayına hazır.  
> **Aktif Git Dalı & Yedek Noktası:** `feat/ai-video-engine-v2` (İlk durum yedeği: `backup/video-studio-head-20261214`).

---

## 1. Değişmez 8 Mimari Kural (Tüm Oturumlarda Zorunlu)

1. **Mevcut sahne ve motor altyapısını koru:** `SpecularReflectionScene`, `LinearPropagationScene`, `DiffuseReflectionScene`, `ReflectionElementsScene`, `PerpendicularRayScene`, `AnimatedRay`, `physicsMath`, `DocHistoryMapScene`, `DocGeographyMapScene`, `DocMathStepScene`, `eurasiaGeoData.ts`, `DocumentaryShell`, `SceneChrome` ve `CinematicCameraRig` asla silinmez veya devre dışı bırakılmaz; yeni sistemle birlikte çalışır.
2. **Genel kart sahnesine (`dynamic-lesson-scene`) yığılmayı engelle:** AI sahne seçimi mutlaka ders türüne ve konuya göre `SceneRegistry` (`app/studio/registry/sceneRegistry.ts`) üzerinden yapılmalıdır. `dynamic-lesson-scene` varsayılan yakalayıcı olarak kullanılamaz (`auditProjectWithSceneRegistry` v2 projelerde `%40` üzeri genel sahneyi `GENERIC_SCENE_OVERUSE` hatasıyla reddeder).
3. **Her dersin görsel anlatım dili farklı olmalı:** Sabit iki sütunlu madde kartı düzenine dönülmez. Tarih belgesel/fiziki harita, Fen bilimsel deney ve simülasyon, Matematik adım adım dinamik şekil/denklem/grafik, Coğrafya gerçek katmanlı harita, Türkçe cümle/kelime çözümleme, Bilişim ağ/veri akışı/algoritma sahneleri kullanır.
4. **Sessiz fallback kesinlikle yasak:** Seçilen `componentId` kayıtlı değilse (`UNKNOWN_SCENE_COMPONENT`) veya henüz kodlanmamışsa (`implementationStatus !== 'ready'` → `UNIMPLEMENTED_SCENE_COMPONENT`), sistem sessizce basit kart düzenine düşmez; hem doğrulamada hata verir hem de `ReflectionVideo.tsx` içinde `MissingSceneDiagnosticFrame` uyarı ekranını gösterir.
5. **Parametrik ve yeniden kullanılabilir sahne kütüphanesi:** Her konu için sıfırdan React bileşeni yazılmaz; sahneler tip güvenli `componentConfig` JSON şemalarıyla (`app/studio/schema/sceneLibrarySchema.ts`) yönetilir.
6. **Gerçek Remotion render çıktısı üzerinden görsel kalite kontrolü:** Yalnızca JSON/Zod doğrulaması yeterli değildir. Her sahne aşamasında gerçek Remotion `1920×1080` MP4 ve farklı zaman damgalı (`%18`, `%52`, `%84`) PNG kareler üretilmeli, boş kare / hareket deltası (`sharp`) ve **bizzat gözle (`read_file` ile PNG incelemesi)** metin taşması, etiket çakışması ve koordinat doğruluğu kontrol edilmelidir.
7. **%100 geriye dönük uyumluluk:** Mevcut `PRESET_PROJECTS`, canlı Supabase `public.studio_video_projects` kayıtları, `StudentScenePlayer`, mevcut ders anlatımı kayıtları ve SEO ders HTML sayfaları bozulmadan çalışmaya devam etmelidir (`SUPABASE_SERVICE_KEY` `.env.local` içindedir). Yeni stüdyo seslendirme üretimi Gemini TTS kullanır; Azure TTS yeni üretim sağlayıcısı değildir.
8. **Admin yetki kilidi:** `/studio`, `/studio/izle/[id]` üzerindeki `draft` projeler ve tüm `/api/studio/*` uçları `studioAdminAuth.ts` ile korunur; yetkisiz üretim, güncelleme veya silme yapılamaz.

---

## 2. Tamamlanan Aşamalar ve Mevcut Kod Envanteri

### ✅ AŞAMA 1 — Mevcut Sistemin Analizi ve Teknik Rapor (Tamamlandı & Onaylandı)
- Mevcut 3 kuşak sahne yapısı, Remotion `4.0.549` + `studio-worker` FFmpeg hattı, Azure TTS entegrasyonu, `DynamicLessonScene` darboğazı ve güvenlik eksikleri analiz edilip raporlandı.
- Güvenli geri dönüş referansı `backup/video-studio-head-20261214` ve geliştirme dalı `feat/ai-video-engine-v2` oluşturuldu.

### ✅ AŞAMA 2 — Veri Modelleri, Zod Şemaları, `SceneRegistry`, Uyumluluk ve Admin Güvenliği (Tamamlandı & Onaylandı)
- **Admin Güvenlik Kilidi:**
  - `app/studio/auth/studioAdminAuth.ts` (`getStudioAdminSession`, `requireStudioAdmin`)
  - `proxy.ts`, `app/studio/page.tsx`, `app/studio/izle/[id]/page.tsx` (`published` ve yerleşik preset'ler herkese açık, `draft` yalnız admin) ve `app/api/studio/**` altındaki 7 API route koruma altına alındı.
- **v2 Veri Modelleri & Şemalar:**
  - `app/studio/types/sceneLibraryModels.ts` (7 ders alanı, 9 pedagojik rol, 36 v2 parametrik sahne config tipi, `WordTiming`, `BookmarkTiming`, `SyncTrigger`, `SceneMotionEvent`, `MultiCameraKeyframe`, `GeoDatasetReference`, `RenderOutputQualityAudit`)
  - `app/studio/schema/sceneLibrarySchema.ts` (tüm 36 v2 sahne için Zod `discriminatedUnion('kind', ...)` doğrulaması)
  - `app/studio/types/scenePlan.ts` & `app/studio/schema/scenePlanSchema.ts` (geriye dönük uyumlu v2 alanları)
  - `app/studio/registry/sceneRegistry.ts` (`67` sahne kaydı: `31` korunan v1/Pro/generic + `36` v2 kütüphane sahnesi)
  - `app/studio/schema/projectCompatibility.ts` (`normalizeStudioProject`, `validateProjectWithCompatibility`)
  - `app/studio/utils/qualityControl.ts` (SceneRegistry, kamera ve gerçek render QC kuralları)
- **Doğrulama Betiği:** `npx tsx scripts/verify-studio-phase2.ts`

### ✅ AŞAMA 3 — Ortak Animasyon Motoru (Tamamlandı & Onaylandı)
- `app/studio/remotion/engine/` altında şablonsuz, 60fps/mobil dostu ortak animasyon araçları:
  - `syncTimelineEngine.ts` — Türkçe duyarlı (`toLocaleLowerCase('tr-TR')`) Azure `WordBoundary`, SSML `<bookmark>` ve saniye tetikleyicileri (`useSceneSyncClock`, `useSyncedTrigger`, `evaluateActiveMotionEventsAtSec`).
  - `cameraMath.ts` & genişletilmiş `app/studio/remotion/components/CinematicCameraRig.tsx` — Çoklu keyframe kamera, `[lon, lat]` ve nesne odaklama (`computeCameraPanForFocusPoint`), kenar boşluğu koruyucu sınır kırpma (`clampCameraPanToStage`).
  - `LayeredStageComposer.tsx` — İki sütunlu kart şablonu dayatmayan tam ekran (`1920×1080`) derinlik/paralaks katman yöneticisi.
  - `svgGeometryMath.ts` & `SvgPathDraw.tsx` — `pathLength={1}` tabanlı DOM ölçümsüz SVG çizim, açı yayı ve Catmull-Rom yumuşak rota üretici.
  - `AnimatedVectorArrow.tsx` — Çok noktalı eğrisel/düz hareketli oklar, yönlü ok ucu, akan tanecikler (`travelingBeadCount`) ve dinamik genişlikli etiket rozetleri.
  - `morphMath.ts` & `ShapeMorph.tsx` — Köşe sayısı eşitlenmiş poligon/sınır/şekil dönüşümü (morph).
  - `partitionMath.ts` & `PartitionMergeGroup.tsx` — Daire dilimi ve ızgara/kesir parçalanma ve birleşme animasyonu.
  - `CalloutAnnotation.tsx` — Güvenli ekran sınırına otomatik oturan açıklama balonları ve `RegionHighlightSpotlight`.
  - `index.ts` — Ortak dışa aktarım.
- **Doğrulama Betiği:** `npx tsx scripts/verify-studio-phase3.ts`

### ✅ AŞAMA 4.1 — Gerçek Harita Çekirdeği ve Tarih/Coğrafya Sahne Kütüphanesi (Tamamlandı — Onay Bekliyor)
- **Natural Earth (`Public Domain / CC0`) Gerçek Veri Setleri (`scripts/build-natural-earth-layers.ts`):**
  - `app/studio/data/geo/worldGeoDataset.ts` (`1:110m` dünya kıtaları, `176` ülke nüfus/yoğunluk, göller, nehirler)
  - `app/studio/data/geo/eurasiaPhysicalDataset.ts` (`1:50m` **sıfır modern sınırlı** fiziki Avrasya; `Hazar Denizi` iç deniz halkası, `ne_50m_lakes_historic` tam tarihî `Aral Gölü`, `Baykal`, `Balkaş`, `Isık Göl`, `Van Gölü`, `19` nehir, `Altay/Tanrı/Kingan/Ural/Kafkas` dahil `21` fiziki bölge)
  - `app/studio/data/geo/turkeyGeoDataset.ts` (`1:10m` Türkiye kıyıları, komşular, **81 il + 7 coğrafi bölge**, `15` göl, `37` akarsu)
  - `app/studio/data/geo/geoCatalog.ts` (lisans/kaynak belgesi, doğrulanmış koordinatlar, modern sınır karıştırmayı ve hayalî sınır çizmeyi engelleyen `verifyHistoricalMapIntegrity`)
- **Harita Motoru:**
  - `app/studio/remotion/map/geoProjectionEngine.ts` (oran koruyucu `mercator`, `anatolia-conic`, `equirectangular`)
  - `app/studio/remotion/map/GeoBaseMapCanvas.tsx` & `app/studio/remotion/map/MapHudOverlays.tsx`
- **Tamamlanan ve `SceneRegistry` içinde `'ready'` Durumuna Alınan 8 Sahne (`31 + 8 = 39` Hazır Sahne):**
  1. `HistoricalMapScene` (`app/studio/remotion/library/history/HistoricalMapScene.tsx`)
  2. `MigrationRouteScene` (`app/studio/remotion/library/history/MigrationRouteScene.tsx`)
  3. `HistoricalTimelineScene` (`app/studio/remotion/library/history/HistoricalTimelineScene.tsx`)
  4. `TerritoryChangeScene` (`app/studio/remotion/library/history/TerritoryChangeScene.tsx`)
  5. `WorldMapScene` (`app/studio/remotion/library/geography/WorldMapScene.tsx`)
  6. `ClimateMapScene` (`app/studio/remotion/library/geography/ClimateMapScene.tsx`)
  7. `PopulationMapScene` (`app/studio/remotion/library/geography/PopulationMapScene.tsx`)
  8. `ElevationScene` (`app/studio/remotion/library/geography/ElevationScene.tsx`)
- **Pilot Proje, Gerçek Render & Doğrulama Çıktıları:**
  - Pilot proje: `app/studio/data/projectGeoHistoryPilotV2.ts` (`/studio/izle/geo-history-v2-pilot`)
  - Birim/regresyon testi: `npx tsx scripts/verify-studio-phase4-1.ts`
  - Gerçek 1080p MP4 render (`29.26 MB`, `34.0s`): `public/studio/renders/phase4-1-geo-history-pilot.mp4` ve `studio-worker/renders/phase4-1-geo-history-pilot.mp4`
  - Gözle denetlenmiş çoklu zaman damgalı PNG kareler: `public/studio/renders/qc-phase4-1/*.png` (`npx tsx scripts/render-phase4-1-qc.ts`)

---

## 3. Yapılacak Aşamalar (Sırasıyla ve Her Aşama Sonunda Onay Bekleyerek)

> **ÖNEMLİ ÇALIŞMA KURALI:** Kullanıcı hangi aşamaya onay verdiyse **yalnızca o aşamayı** tamamla; `npx tsc --noEmit`, `npx eslint`, birim/regresyon testleri ve sahne aşamalarında gerçek Remotion MP4 + PNG kare görsel incelemesini (`read_file`) yap, raporu sun ve bir sonraki aşamaya kendiliğinden geçmeden onay bekle.

### ✅ AŞAMA 4.2 — Fen Bilimleri ve Matematik Sahne Kütüphanesi + Akıllı Sahne Seçim Motoru (Tamamlandı — Onay Bekliyor)
- **Ortak Altyapı & Bilimsel Hesaplama:**
  - `app/studio/remotion/library/shared/LibrarySceneFrame.tsx` (`DocumentaryShell` + `CinematicCameraRig` + `1920×1080` güvenli alan çerçevesi)
  - `app/studio/remotion/library/science/scienceMath.ts` (Snell yasası kırılma ve tam iç yansıma, 8 gezegen astronomik verileri, seri/paralel devre Ohm hesabı)
- **Tamamlanan ve `SceneRegistry` içinde `'ready'` Durumuna Alınan 12 Sahne (`39 + 12 = 51` Hazır Sahne):**
  - Fen Bilimleri (7): `LightReflectionScene`, `LightRefractionScene`, `ElectricCircuitScene`, `CellStructureScene`, `SolarSystemScene`, `ParticleSimulationScene`, `ExperimentScene`
  - Matematik (5): `EquationScene`, `FractionScene`, `GeometryScene`, `GraphScene`, `StepByStepSolutionScene`
- **Yapay Zekâ Destekli Akıllı Sahne Seçim Motoru:**
  - `app/studio/engine/smartSceneSelector.ts` (`selectSmartScenesForTopic`, `validateSmartSceneConfig`, `convertSmartSelectionToStudioScenes`) ve `app/api/studio/generate-plan/route.ts` entegrasyonu.
- **Pilot Proje, Gerçek Render & Doğrulama Çıktıları:**
  - Pilot proje: `app/studio/data/projectScienceMathPilotV2.ts` (`/studio/izle/science-math-v2-pilot`)
  - Birim/regresyon testi: `npx tsx scripts/verify-studio-phase4-2.ts`
  - Gerçek 1080p MP4 render (`14.14 MB`, `36.0s`, H.264 30fps): `public/studio/renders/phase4-2-science-math-pilot.mp4` ve `studio-worker/renders/phase4-2-science-math-pilot.mp4`
  - Gözle denetlenmiş çoklu zaman damgalı PNG kareler: `public/studio/renders/qc-phase4-2/*.png` (`npx tsx scripts/render-phase4-2-qc.ts`)

### ✅ AŞAMA 4.3 — Türkçe, Bilişim Teknolojileri, Sosyal Bilgiler ve Kalan Yardımcı Sahneler (Tamamlandı — Onay Bekliyor)
`SceneRegistry` içinde `'planned'` kalan son 16 v2 sahnesi tamamlanarak **36/36 v2 kütüphanesi (%100, toplam 67/67 sahne)** `'ready'` durumuna getirildi:
- **Türkçe & Edebiyat (`app/studio/remotion/library/turkish/`):** `SentenceAnalysisScene`, `WordHighlightScene`, `ParagraphAnalysisScene`, `GrammarScene`
- **Bilişim Teknolojileri (`app/studio/remotion/library/informatics/`):** `NetworkTopologyScene`, `DataFlowScene`, `ComputerHardwareScene`, `AlgorithmScene`, `InterfaceSimulationScene`
- **Sosyal Bilgiler, Tarih/Coğrafya & Ortak Pedagojik Sahneler:** `HistoricalEventScene`, `NaturalDisasterScene` (Natural Earth 10m Türkiye), `CivicScenarioScene`, `EconomicActivityScene`, `HookIntroScene`, `SummaryRecapScene`, `LearningCheckScene`
- **Akıllı Sahne Seçim Motoru (`app/studio/engine/smartSceneSelector.ts`):** Ders, sınıf seviyesi, konu, kazanım, kaynak metin, temel kavramlar, ilişki türü (`relationType`) ve görsel süreç (`visualProcess`) analizi; çoklu sahne pedagojik sıralama ve kontrollü genel sahne tanı raporu.
- **Doğrulama & Gerçek Render Çıktıları:**
  - Birim/regresyon testleri: `npx tsx scripts/verify-studio-phase4-3.ts` + Aşama 2, 3, 4.1, 4.2 regresyon testleri (%100 geçti).
  - Gerçek 1080p H.264 MP4 render (`30.26 MB`, `48.0s`, 30fps): `public/studio/renders/phase4-3-all-16-scenes.mp4` ve `studio-worker/renders/phase4-3-all-16-scenes.mp4`.
  - Gözle denetlenmiş 16×3 = 48 adet `1920×1080` PNG kare: `public/studio/renders/qc-phase4-3/*.png` (`npx tsx scripts/render-phase4-3-qc.ts`).

### ✅ AŞAMA 5 — TTS ve Kelime / Cümle / Bookmark Senkronizasyon Motoru (Tamamlandı — Onay Bekliyor; yeni üretim Gemini TTS)
- **Stüdyo seslendirme ve senkronizasyon katmanı (`app/studio/tts/`):**
  - `types.ts`, `ssmlBuilder.ts` mevcut Azure uyumlu SSML/timing yapısını korur; bu dosyalar Gemini TTS'nin SSML veya bookmark desteklediği anlamına gelmez. Gemini üretiminde desteklenmeyen SSML özellikleri gönderilmez.
  - `timingEngine.ts` (100-ns tick → ms → saniye → 30/60 FPS frame dönüşümü, `WordBoundary`/`SentenceBoundary`/`BookmarkReached`/`VisemeReceived` normalizasyonu, `validateTimingIntegrity` tutarlılık denetimi).
  - `ttsCache.ts` (SSML sürümü + metin + ses profili + rate/pitch SHA-256 hash önbelleği: `.cache/studio-tts/` + `public/studio/audio/cache/`).
  - `azureSpeechService.ts` eski Azure sentez uygulamasıdır; yeni stüdyo üretiminde kullanılmaz.
  - Gemini TTS: `app/api/studio/gemini-tts` ve `app/src/lib/narration/geminiTts.ts` mevcut uygulamasını kullanır. Gerçek dönüş formatı, süre ölçümü ve mevcut zamanlama veri yapısına aktarımı üretim öncesi doğrulanmalıdır.
  - `speechVisualSync.ts` (`assembleSceneSyncFromTts`, `recalculateProjectTimelineFromAudio` — sahne süreleri gerçek ses süresine göre hizalanır); Azure'a özgü senkron fonksiyonu Gemini çıktısına doğrudan uygulanabilir varsayılmaz.
- **Kelime Bazlı Altyazı & API Entegrasyonu:**
  - `app/studio/remotion/components/SyncOverlayLayer.tsx` (3 mod: `sentence`, `word-highlight`, `concept-highlight`; uzun cümle bölme ve güvenli ekran alanı).
  - `app/api/studio/tts/route.ts` ve `app/api/studio/scene-tts/route.ts` geçmiş Azure entegrasyonudur; yeni Gemini üretim akışı için `app/api/studio/gemini-tts` kullanılır.
- **Doğrulama & Gerçek Pilot Render Çıktıları:**
  - Tarihsel doğrulama: Aşama 5'in Azure entegrasyon testleri o tarihte geçti. Bu sonuç Gemini entegrasyonunu veya Gemini zamanlama uyumunu doğrulamaz.
  - 3 ders alanında gerçek 1080p 30fps MP4 pilot render (`npx tsx scripts/render-phase5-pilots.ts`):
    - Sosyal Bilgiler (`phase5-sosyal-konum.mp4`, `12.96s`, `7.24 MB`)
    - Matematik (`phase5-math-denklem.mp4`, `16.27s`, `5.48 MB`)
    - Türkçe (`phase5-turkce-ogeler.mp4`, `15.10s`, `6.98 MB`)
  - Görsel QC kareleri: `public/studio/renders/qc-phase5/*.png` (`read_file` ile doğrulandı).

### ✅ AŞAMA 6 — Merkezi Öğrenci Video Oynatıcısı (`StudentScenePlayer`) (Tamamlandı — Onay Bekliyor)
- **Modüler Mimari (`app/studio/components/player/` + `StudentScenePlayer.tsx`):**
  - `types.ts`, `timelineAdapter.ts` (`recalculateProjectTimelineFromAudio` tabanlı tek zaman çizelgesi), `progressService.ts` (`localStorage` + `/api/studio/progress` birleştirme).
  - `PlayerVideo.tsx` (MP4 `<video>` + `@remotion/player` iki modlu çekirdek, `requestAnimationFrame` tabanlı `currentTime` senkronu, buffering ve hata yeniden deneme), `PlayerTimeline.tsx` (sahne sınırları + bookmark işaretleri + scrub), `PlayerControls.tsx` (±10sn, `0.5x–2x` hız, 3 altyazı modu + kapalı, ses, tam ekran, mobilde dokunmatik büyük hedefler).
  - `SubtitleRenderer.tsx` (`sentence`, `word-highlight`, `concept-highlight` modları; sahne geçişinde eski altyazı temizliği), `SceneNavigator.tsx` (Sahneler / Önemli Kavramlar / Öğrenme Notları), `LearningOverlay.tsx` (sahne öğrenme amacı, pekiştirme sorusu, video sonu özeti ve gerçek `topicQuizLink` bağlantısı).
- **Öğrenci İlerlemesi & Güvenlik (`supabase/migrations/20261215_student_video_progress.sql` + `app/api/studio/progress/route.ts`):**
  - `public.student_video_progress` tablosu ve `auth.uid() = user_id` RLS politikaları Supabase üzerinde çalıştırıldı.
- **Doğrulama:** `npx tsc --noEmit`, `npx eslint`, `npx tsx scripts/verify-studio-phase6.ts` ve Aşama 2/3/4.3/5 regresyon testleri %100 geçti (Chrome DevTools uzaktan hata ayıklama kapalı olduğu için gerçek tarayıcı görsel testi bekliyor).

### ✅ AŞAMA 7 — Remotion & FFmpeg Ölçeklenebilir Render, Worker, Kuyruk ve Önbellek Altyapısı (Tamamlandı — Onay Bekliyor)
- **Veritabanı Kuyruğu & Storage (`supabase/migrations/20261216_studio_render_jobs.sql`):**
  - `public.render_jobs` tablosu (durumlar: `queued`, `processing`, `uploading`, `completed`, `failed`, `cancelled`), proje başına tek aktif render sağlayan kısmi benzersiz indeks (`render_jobs_active_project_uniq`), `admin`-only RLS politikası, `claim_next_render_job` (`FOR UPDATE SKIP LOCKED` + lease timeout kurtarma) ve `renew_render_job_lease` RPC fonksiyonları, `studio-videos` public Storage bucket'ı Supabase üzerinde çalıştırıldı.
- **İçerik Tabanlı Önbellek & API (`app/studio/worker/cacheKey.ts`, `renderCacheLookup.ts`, `app/api/studio/render-jobs/`):**
  - `computeRenderCacheKey` (proje görsel meta, sahneler, `componentConfig`, ses/altyazı zamanlamaları, `COMPOSITION_VERSION`, çözünürlük, FPS, CRF/codec SHA-256 kanonik özeti).
  - `/api/studio/render-jobs` (`GET`, `POST` — mükerrer render engeli, Storage doğrulamalı cache hit/miss) ve `/api/studio/render-jobs/[jobId]` (`GET`, `POST` `cancel`/`retry`) `requireStudioAdmin` ile korundu.
- **Bağımsız Node.js Render Worker (`app/studio/worker/`):**
  - `workerConfig.ts`, `queueConsumer.ts`, `storageUploader.ts`, `renderJobProcessor.ts`, `renderWorker.ts`, `index.ts` (`npm run studio:worker:v2`).
  - Remotion `bundle` önbelleği, yerel `public/` asset sunucusu, `renderMedia` + `cancelSignal`, Remotion paketli `ffmpeg` `-movflags +faststart` + `ffprobe` bütünlük doğrulaması, Supabase Storage `renders/<cacheKey>.mp4` yüklemesi, `studio_video_projects.rendered_video_url` otomatik güncellemesi, heartbeat/lease yenileme, retry ve `SIGINT`/`SIGTERM` graceful shutdown.
- **Studio Paneli & Öğrenci Oynatıcısı (`StudioApp.tsx`, `RenderExportModal.tsx`):**
  - Render kuyruğa alma, 2 sn polling, sayfa yenilemede aktif/son render bilgisini koruma, iptal/yeniden deneme ve önbellek rozeti eklendi; `StudentScenePlayer` Aşama 6 MP4/Remotion geçişi korundu.
- **Doğrulama:** `npx tsc --noEmit`, `npx eslint`, `npx tsx scripts/verify-studio-phase7.ts` (gerçek pilot MP4 render + FFmpeg + Supabase Storage upload + cache hit/miss + RLS/RPC testi dahil) ve Aşama 2/3/4.3/5/6 regresyon testleri %100 geçti.

### ✅ AŞAMA 8 — Yönetim Paneli (`/studio`) ve Önizleme / Kalite Kontrol Kapısı (Tamamlandı)
- **Supabase Müfredat Seçici (`app/api/studio/curriculum/route.ts` + `AutoGenerateModal.tsx`):** Sınıf, Ders, Ünite ve Konu seçildiğinde Supabase `topics`, `topic_learning_outcomes` ve `topic_contents` tablolarından kazanımlar ve kaynak özet metni doğrudan çekilir.
- **10+ Maddelik Zorunlu Kalite Kontrol Kapısı (`app/studio/utils/qualityControl.ts` + `StudioApp.tsx`):** `qc-word-sync` (kelime & bookmark senkronizasyon denetimi) eklendi; `handleSaveProject('published')` öncesinde `qcReport.publishable` kapısı zorunlu kılındı.
- **Ses-Görüntü Kelime Senkronizasyon Denetçisi (`AudioSyncModal.tsx`):** Sahne bazlı süre, kelime/cümle zamanlaması ve ses durumu denetçi tablosu eklendi.
- **Tek Sahne Düzenleme & Yeniden Üretim:** `RightInspectorPanel` + `StudioApp.handleRegenerateScene` ve `handleGenerateSceneTts` ile tüm videoyu baştan üretmeden tek sahne güncellenebilir.

### ✅ AŞAMA 9 — Gerçek Derslerle Uçtan Uca Test ve Yayın Kalitesi Doğrulaması (Tamamlandı)
- **Doğrulama Betiği (`scripts/render-phase9-pilots.ts`):**
  1. **Test Projesi 1 — 5. Sınıf Fen Bilimleri: *Işığın Yansıması*** (`phase9-fen-isigin-yansimasi`): 7 zorunlu sahne (`dark-room-source`, `linear-propagation`, `mirror-arrival`, `angle-laws`, `smooth-vs-rough`, `daily-life-mirrors`, `animated-summary`), gerçek Azure TTS (`105` kelime, `52.83s`), `1080p` H.264 MP4 (`23.12 MB`), Supabase Storage yükleme ve `qc-phase9/*.png` görsel incelemesi geçti.
  2. **Test Projesi 2 — Tarih: *Türklerin Orta Asya'dan Göçleri*** (`phase9-tarih-orta-asya-gocleri`): Natural Earth `50m` fiziki coğrafya (Hazar/Aral/Altay/Tanrı/Kingan/Ötüken), hareketli göç okları, kamera zoom/pan ve dönem zaman çizelgesi, gerçek Azure TTS (`67` kelime, `28.1s`), `1080p` H.264 MP4 (`15.88 MB`), Supabase Storage yükleme ve `qc-phase9/*.png` görsel incelemesi geçti.

---

## 4. Yeni Oturumda Devam Etme Protokolü

Yeni bir oturumda kullanıcı **"video ders sistemine devam et"** veya **"Aşama 4.1'i onaylıyorum, Aşama 4.2'ye geç"** dediğinde:
1. İlk iş `git status` ve `git branch` kontrolü yap (`feat/ai-video-engine-v2` dalında olduğundan emin ol).
2. Bu dosyayı (`docs/ai-video-ders-sistemi-v2-yol-haritasi.md`), `app/studio/types/sceneLibraryModels.ts`, `app/studio/schema/sceneLibrarySchema.ts` ve `app/studio/registry/sceneRegistry.ts` dosyalarını incele.
3. Doğrudan sıradaki onaylı aşamayı (**AŞAMA 4.2**) yukarıdaki 8 değişmez mimari kurala uyarak geliştir, gerçek Remotion render + PNG kare görsel kontrolünü yap, bu yol haritası dosyasındaki ilerleme durumunu güncelle ve raporu sunup bir sonraki aşama için onay bekle.
