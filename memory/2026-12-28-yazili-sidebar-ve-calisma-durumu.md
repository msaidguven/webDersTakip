# 2026-12-28 — Yazılı Sidebar & Çalışma Durumu

## Yapılanlar
1. **Yazılı sol sidebar (`app/src/lib/yazili/publicData.ts`, `app/yazili-sorulari/[sinif]/[ders]/[yazili]/page.tsx`, `app/src/components/yazili/YaziliStudy.tsx`):**
   - `fetchLessonAllTopics` eklendi; dersin tüm aktif/arşivlenmemiş ünite ve konuları `units.order_no` sırasıyla **1. Ünite, 2. Ünite, …** olarak listeleniyor (`EK` / `Kapsam dışı` etiketi kaldırıldı).
   - Yazılı kapsamına girmeyen konular ve `0 soru` olan konular/üniteler başlangıçta seçili gelmiyor (`0 soru` olanlar devre dışı checkbox ile pasif).
2. **Öğrenci isteğe bağlı cevap kutusu (`app/src/components/yazili/YaziliStudy.tsx`):**
   - Öğrenci modunda yalnız aktif soru için küçük `textarea` + **Temizle**; tek `localStorage` anahtarında (`yazili-study-drafts-v1`) otomatik saklanıyor.
3. **DB kayıtlı Öğrendim / Tekrar çöz:**
   - Migration: `supabase/migrations/yazili_study_status.sql` (`public.yazili_question_status`, RLS ile `user_id = auth.uid()`, `status in ('learned', 'review')`) — Supabase Management API ile uygulandı ve doğrulandı.
   - API: `app/api/yazili/calisma-durumu/route.ts` (`GET ?ids=...`, max 500 ID; `POST { questionId, status: 'learned' | 'review' | null }`).
   - UI: `StudentAnswerBox` üst satırında tek seçimli **Öğrendim** (yeşil tik) ve **Tekrar çöz** (amber yer imi) düğmeleri + sağ üstte **Tekrar çöz (N)** filtresi.

## Doğrulama
- `npx tsc --noEmit` — 0 hata
- `eslint` — 0 hata / 0 uyarı
