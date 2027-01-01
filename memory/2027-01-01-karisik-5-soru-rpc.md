# Karışık 5 Soru Hızlı Turu (2027-01-01)

## Ne Yapıldı
- Anasayfadaki girişli öğrenci görünümüne ([StudentToday.tsx](file:///c:/Users/mehmet/Documents/app/webDersTakip/app/src/components/home/StudentToday.tsx)) **"Karışık 5 Soru"** butonu eklendi (masaüstünde karşılama kartındaki ana butonun yanında, mobilde ana görev kartının altında).
- **Cloud Run CPU = 0:** Anasayfa açılışında 0 ek sorgu; tıklandığında Next.js API route yerine doğrudan tarayıcıdan Supabase RPC çağrılır.

## Veritabanı (`supabase/migrations/20270101_random_unsolved_questions_rpc.sql`)
- Canlı DB'ye uygulandı ve doğrulandı.
- `public.get_random_unsolved_questions(p_limit integer DEFAULT 5)`:
  - `get_current_curriculum_week()` kullanır.
  - Hafta `<= 1` ise `start_week <= 1`, hafta `> 1` ise `start_week <= hafta - 1` (yalnız önceki haftalar).
  - Önceki haftalarda çözülmemiş soru kalmadıysa mevcut haftaya (`<= hafta`) fallback yapar.
  - Yalnızca aktif, arşivlenmemiş, yayınlanmış (`lesson_grades.is_active = true`), klasik olmayan (`question_type_id <> 4`) ve oynanabilir şık/boşluk/eşleştirme verisi olan, `user_question_stats` içinde çözülmemiş soruları döner.
  - `grade_id=6`, `current_week=15`, `max_week=14` için smoke testte `5` soru döndü (`~279ms`).
- `public.start_random_mix_session(p_client_id, p_grade_id, p_question_ids)`:
  - `test_sessions` satırını `unit_id=NULL, lesson_id=NULL, grade_id=p_grade_id, settings={"type":"random_mix"}` ile açar; `sync_user_question_stats_on_answer`, `auto_complete_web_quiz_session`, günlük hedef, seri, ders dağılım grafiği ve sıralama otomatik güncellenir.

## Güncelleme — Opsiyonel Ders Filtresi (Seçenek A: Split Buton)
- Migration: `supabase/migrations/20270101_random_unsolved_lesson_filter.sql` (canlı DB'de doğrulandı; `all` → 5, `lesson_id=7` → 5).
- `get_random_unsolved_questions(p_limit DEFAULT 5, p_lesson_id DEFAULT NULL)` ve `start_random_mix_session(p_client_id, p_grade_id, p_question_ids, p_lesson_id DEFAULT NULL)`.
- **Arayüz (Seçenek A):** Tek bölünmüş buton — sol taraf seçili moddan anında başlatır, sağdaki `▾` ok masaüstünde açılır menü, mobilde `BottomSheet` ile **Tüm Dersler (Karışık)** veya tek ders seçip hemen başlatır.
- `useRandomMixLauncher`: `open(lesson)` ve `onRetry` aktif dersi korur; `scopeLabel` ders adını gösterir.
