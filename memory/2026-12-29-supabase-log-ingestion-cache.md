# Supabase Log Ingestion (4,97 / 1 GB) Analizi & Sunucu Önbelleği (2026-12-29)

## Tarayıcı Dashboard & Canlı `edge_logs` Bulguları (09–29 Ara 2026)
- **`ingilizce` (`jjrcytzwlwkcgcapglvh`):** Önemsiz (`1,4 MB` Log Ingestion, `1,14 MB` Egress, `0 MB` Storage).
- **`Ders Takip` (`pwzbjhgrhkcdyowknmhe`) — ~%99,98 yük:**
  - **Storage Size (`1,07 / 1 GB`):** **Zaten düzelmiş.** 10 Ara `1.877 MB` tepe → 22→23 Ara `1.493 → 182 MB` → 25–29 Ara **`110–113 MB`**. Kota uyarısı 9–22 Ara dönem ortalamasından (GB-Hr) geliyor.
  - **Log Ingestion:** `4,978 GB` (son 25–29 Ara: `120–215 MB/gün`).
  - **Egress (uncached):** `7,137 GB` (`REST: 5,104 GB` / `%71,5`, `Storage: 1,947 GB` / `%27,3` — 18 Ara `483 MB` & 21 Ara `1.116 MB` pikleri).
- **Son 24 saat `edge_logs` (115.145 istek; 110.003 tanesi `200 OK`):**
  - **%74,4 (`85.631` istek)** sunucu tarafı `node` (`supabase-js/2.111.0; runtime=node`) kaynaklı!
  - En yüksek endpointler: `/rest/v1/questions` (`9.855`), `topics` (`8.334`), `lesson_grades` (`6.509`), `outcomes` (`5.837`), `count_questions_by_topic` (`5.690`), `units` (`5.194`), `topic_contents` (`4.906`), `grades` (`4.851`), `lessons` (`4.060`), `topic_content_sections` (`1.741`), `notifications` (`1.664`, Windows Chrome), `exams` (`1.645`), `curriculum_calendar_settings` (`1.642`), `special_week_events` (`1.640`), `studio_video_projects` (`1.272`), `topic_content_highlights` (`1.270`), `topic_narrations` (`1.246`), `interactive_lesson_ready_topics` (`1.243`).

## Uygulanan Düzeltmeler (Push bekliyor)
### Dalga 1 — Ortak Lookup Önbelleği
- `app/src/lib/serverLookupCache.ts`: Ortak `unstable_cache` sarmalayıcısı (`604800 sn` / 7 gün TTL, `DEPLOY_CACHE_KEY` + tag, yalnız Next production sunucusunda aktif; dev ve `scripts/` canlı çalışır).
- `app/src/lib/curriculumCalendar.ts`: `getCurriculumCalendar` → `curriculum-calendar` etiketiyle 7 gün önbellekli.
- `app/src/lib/questionCounts.ts`: `getQuestionCountsByTopicId` yalnız `activeOnly=true` çağrılarında sıralı ID SHA-256 anahtarıyla `question-counts` etiketiyle 7 gün önbellekli (`activeOnly=false` admin/silme canlı).
- `app/src/lib/publicGradeLesson.ts`: `resolvePublicGradeLesson` ve `getPublishedLessonGradeKeys` → `public-curriculum` etiketiyle 7 gün önbellekli.
- `app/api/admin/manage/calendar-settings/route.ts` ve `app/api/admin/manage/special-weeks/route.ts`: Takvim/tatil mutasyonlarında `curriculum-calendar` etiketi anında düşürülüyor.

### Dalga 2 — Konu Sayfası & Bildirim Zili
- `app/[gradeSlug]/[lessonSlug]/[unitSlug]/[topicSlug]/page.tsx`: `getTopicPageData` ve `getCachedTopicExtras` (`fetchTopicOutcomeSchedule`, `getTopicYaziliMeta`, `studio_video_projects`) `topic-page` + `topic-page:<path>` etiketleriyle 7 gün `unstable_cache`'e alındı.
- `app/src/lib/topicPageRevalidation.ts`: `revalidateTopicPages` artık `expireTag(topicPageTag(path))` da çağırıyor (admin/worker düzenlemeleri anında yansır).
- `app/src/lib/scheduledCacheRefresh.ts`: Haftalık yenilemede 4 etiket (`curriculum-calendar`, `public-curriculum`, `question-counts`, `topic-page`) de düşürülüyor.
- `app/src/components/NotificationBell.tsx`: Sayfa geçişlerinde remount başına `/rest/v1/notifications` isteğini kesmek için 60 sn bellek içi önbellek eklendi (okundu/silme anında senkronlanır; zile tıklayınca `load(true)` canlı çeker).

## Sonraki Adım
- Değişikliklerin canlıda etki etmesi için push/deploy edilmesi gerekiyor.
- Deploy sonrası 24–48 saatlik `Usage → Log Ingestion` ve `REST Egress` eğrisi izlenerek günlük ~30–40 MB hedefine ne kadar yaklaşıldığı doğrulanacak.

## R2 Görsel Geçişi (2026-12-30, Supabase'den henüz silinmedi)
- `scripts/migrate-storage-to-r2.ts --only=topic-content-images,topic-visuals`: **`310/310`** `topic-content-images` (`27 MB`) + **`8/8`** `topic-visuals` (`5,39 MB`) Cloudflare R2'ye aktarıldı (`topic-pdfs` `88/88` zaten R2'de).
- `https://media.derstakip.net/...` üzerinden örnek görsel `200 OK` (`image/webp`, `49.050` byte) doğrulandı.
- DB URL güncellemesi tamamlandı: `topic_contents.hero_image_url` (`152` R2, `0` Supabase), `topic_content_sections.image_url` (`17` R2, `0` Supabase).
- Kod: `contentImageStorage.ts` (`extractStoragePath` hem Supabase hem R2), `svgVisuals.ts` (R2'ye yükler), `lessons/577.ts` ve `lessons/704.ts` (`getPublicStorageUrl`). `tsc` + `eslint` 0 hata.
- **Kalan adım:** Push/deploy ve canlı doğrulama sonrası kullanıcı onayıyla Supabase'deki `topic-pdfs`, `topic-content-images` ve `topic-visuals` kopyaları silinebilir.

## Kapanış — R2 Tam Geçiş & Supabase Temizliği (2026-12-31)
- `8a753eaa` canlıya alındı (`buildId: 2026-12-30T08:40:39.101Z`, `purge-cloudflare`: `success`).
- Ek yakalanıp düzeltilenler: `topic-pdf/[topicId]/route.ts` R2 okuma (`HEAD` + `302`), admin `hero-image` / `section/[sectionId]/image` / `image-gallery` R2 geçişi, DB `topic_narration_visuals.image_url` (`8`) ve `topic_content_slides.slides` (`8`).
- Supabase Storage temizliği tamamlandı: `topic-pdfs` (`88/88`), `topic-content-images` (`310/310`), `topic-visuals` (`8/8`) silindi (`Kalan: 0`). Korunanlar: `yazili-answers` (`2,62 MB`) + `profiles` (`0,62 MB`).
- İlk gün etkisi (`usage.api-counts`): Storage istekleri `29 Ara: 7.295` → `30 Ara: 2.024` (-%72); `31 Ara` (kısmi) `86`. REST istekleri (`30 Ara: 122.327`, `31 Ara` ilk ~6,5 sa: `9.133`) izlenmeye devam edecek.

## Log Volume Control & Dalga 3 Önbellek (2026-12-31)
- **Servis bazlı 24sa `edge_logs`:** API Gateway `edge_logs` `%93,45` (`120.165 / 128.591`), `auth_logs` `%2,77`, `postgrest_logs` `%1,82`, `postgres_logs` `%0,83`, `storage_logs` `%0,60`, Edge Functions `0`.
- **Supabase `Log Volume Control`:** Feature preview açıldı ve `Project Settings → General` altında **`Errors Only`** (`{"debug_mode":"errors_only"}`, `200 OK`) kaydedilip yenileme sonrası doğrulandı.
- **Dalga 3 (push bekliyor; `tsc` + `eslint` 0 hata):**
  - `app/src/lib/soruBankasiHubData.ts`: `getSoruBankasiHubData` → `unstable_cache` (7 gün, `public-curriculum` + `question-counts`).
  - `app/src/lib/soruBankasiPageData.ts`: `getSoruBankasiGradesIndexData`, `getSoruBankasiGradeData`, `getSoruBankasiLessonData`, `getSoruBankasiUnitData` → `unstable_cache` (7 gün).
  - `app/src/lib/unitOverviewPageData.ts`: `getUnitOverviewData` → `unstable_cache` (7 gün, `public-curriculum` + `topic-page`).

## Dalga 3 Doğrulama, Invalidation Düzeltmesi & `pg_stat_statements` Başlangıç Ölçümü (2026-12-31)
- **Invalidation düzeltmesi (`app/src/lib/topicPageRevalidation.ts`):**
  - `revalidateGradeLessonPagesForUnits` ve `revalidateGradeLessonPage` → `expireTag('public-curriculum')` eklendi.
  - `revalidateUnitPages` → `expireTag('question-counts')` ve `expireTag('public-curriculum')` eklendi.
  - `revalidateHomepage` → `expireTag('public-curriculum')`, `expireTag('question-counts')`, `expireTag('topic-page')` eklendi.
- **Storage taraması (salt okunur, 353 DB kolonu + `app/`):**
  - `topic-pdfs`, `topic-content-images`, `topic-visuals` için kalan URL: **`0`** (yalnız kodda bucket sabitleri).
  - Korunanlar: `profiles.avatar_url` (`29` satır).
- **`pg_stat_statements` başlangıç değerleri (`2026-12-31 06:47:37 UTC`, sıfırlanmadı):**
  - `count_questions_by_topic` RPC: **`448.777`** (`7.638,2 sn`)
  - `lesson_grades`: `227.923` | `grades`: `214.221` | `topic_contents`: `190.382` | `lessons`: `177.135`
  - `special_week_events`: `119.936` | `curriculum_calendar_settings`: `119.912` | `units`: `111.186`
  - `profiles.role`: `107.191` | `profiles.is_banned`: `104.433` | `questions`: `101.756` | `notifications`: `101.418`
- **Build doğrulaması:** `npx tsc --noEmit` (**OK**), `eslint` (**OK**), `npm run build` (**OK**).
- **Kalan düşük öncelikli notlar:**
  - `bulk-delete`, `outcomes`, `outcomes/move`, `outcome-weeks`, `ai-content-drafts/[draftId]`, `ai-question-drafts/[draftId]` rotalarında tag temizleme yok (haftalık yenilemede düzelir; sonraki turda eklenebilir).
  - `soruBankasiHubData.ts` / `soruBankasiPageData.ts` / `unitOverviewPageData.ts` doğrudan `error` fırlatmıyor; geçici DB hatasında boş sonuç önbelleğe girebilir (düşük olasılık, izlenecek).
- **Sonraki Kontrol Listesi:**
  - [x] **1–2 gün kontrolü (2027-01-01):** Canlı doğrulandı:
    - **`Log Ingestion`:** `30 Ara: 202,9 MB` → **`31 Ara: 21,3 MB`** (**-%89,5**, hedef `< 33 MB/gün` tutuldu) → `1 Oca` (kısmi): `5,4 MB`. `Errors Only` aktif.
    - **`Storage Size`:** `98,3 MB` (31 Ara) → **`92,2 MB`** (1 Oca). `Storage Egress`: `27,5 MB` (29 Ara) → `1,3 MB` (31 Ara). `Cached Egress`: `427,3 MB` (28 Ara) → `6,5 MB` (31 Ara). (`Storage Size Exceeded` uyarısı 9 Ara–9 Oca dönem ortalaması `0,96 GB` nedeniyle; 9 Ocak sıfırlamasıyla düzelecek.)
    - **`REST Egress (uncached)`:** `197–221 MB/gün` (28–30 Ara) → **`126,1 MB`** (31 Ara).
    - **Cloud Run (`derstakip-web`):** `billable_instance_time` `18.183–22.495 sn/gün` (21–24 Ara) → **`10.899 sn` (3,03 sa)** (31 Ara, **~%46–50 düşüş**). `5xx`: `584` (30 Ara) → `13` (31 Ara).
    - **2027-01-01 ek düzeltmeler (push bekliyor):**
      - `supabase/migrations/admin_auth_users_meta_rpc.sql` (canlıda uygulandı, doğrulandı): `public.admin_get_auth_users_meta(p_ids uuid[])` (`SECURITY DEFINER`, yalnız `service_role`).
      - `app/api/admin/alerts/route.ts` & `app/api/admin/manage/members/route.ts`: `auth.admin.getUserById()` N+1 / `listUsers({ perPage: 1000 })` çağrıları `admin_get_auth_users_meta` RPC'sine taşındı (**0 Auth API isteği**, 1000 kullanıcı sınırı kalktı; canlıda `635` kullanıcı / `57` bekleyen öğretmen). `alerts/route.ts` `?includeTeachers=0` modunda da hafif `count` ile `pendingTeachersCount` döner; `AdminAlerts.tsx` `/admin` açılışında bekleyen öğretmen uyarısını gösterir.
      - `app/src/components/home/CollapsibleAdminSection.tsx` + `AdminHome.tsx` + 4 admin istatistik kartı (`AdminYaziliUsage`, `AdminDownloadStats`, `AdminInteractiveLessons`, `AdminContentUsage`): Ortak açılır/kapanır lazy-load sarmalayıcıya alındı; admin anasayfası (`/`) açılışında **0 `/api/admin/*` isteği** (eskiden 5 paralel istek).
      - `next.config.ts`: `/manifest.webmanifest`, `/robots.txt`, `/ads.txt`, `/icons/:path*`, `/favicon.ico` ve kök statik görseller (`og-image.png`, `hero-student.jpeg`, `ai-hocam.webp`, `ai-kanka.webp`) için 7 gün `Cache-Control` eklendi (`sw.js` hariç). (`/manifest.webmanifest`, `/robots.txt`, `/ads.txt` için Cloudflare edge `HIT` istenirse Cloudflare Cache Rule'a eklenmeli.)
      - **Not:** `edge_logs` içinde silinen `topic-content-images` yollarına `654+` HTTP `400` isteği (eski önbellek/bot) görülüyor; DB'de 0 referans var.
  - [ ] **10–13 Ocak 2027 (yeni dönem 9 Ocak sıfırlaması sonrası):** `Log Ingestion` günlük hız (`< 33 MB/gün`), `REST Egress`, `Auth` istekleri (hedef `~2.000/gün`) ve `Storage Size Exceeded` uyarısının kalktığının doğrulanması.
