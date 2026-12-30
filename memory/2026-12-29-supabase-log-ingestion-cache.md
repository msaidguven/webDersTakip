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
