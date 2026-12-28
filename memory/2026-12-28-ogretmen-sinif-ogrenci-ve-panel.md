# Öğretmen Paneli Yenilemesi & Sınıf/Öğrenci Sistemi (Faz 1 + Faz 2) — Handoff Raporu

**Tarih:** 2026-12-28  
**Durum:** Tamamlandı ve doğrulandı — **Sınıf/Öğrenci özelliği şimdilik YALNIZCA gerçek `admin` hesabına açık** (`ViewAs: teacher` ve `ViewAs: student` ile test edilebilir; diğer öğretmen/öğrenciler göremez ve API `403` döner).

---

## 1. Tamamlanan İşler

### A. Yeni Öğretmen Paneli (Öğrenci Tasarım Diliyle Uyumlu)
- **`app/src/components/TeacherSidebarRail.tsx`** *(yeni)*
  - `StudentSidebarRail` ile aynı `256px` genişlik, `robotic.module.css` token'ları ve 3'lü mini sayaç (`Ders · Taslak · İndirme`).
  - `/ogretmen/yazili` sayfasında `YaziliSidebar` ile çakışmaması için gizli.
  - **`Sınıflarım`** bağlantısı yalnızca `useRealProfileRole() === 'admin'` iken render edilir.
- **`app/src/components/home/TeacherHome.tsx`** *(yenilendi)*
  - Öğrenci `StudentToday` düzeniyle aynı `1fr + 316px` masaüstü grid + mobil 2×2 hızlı aksiyon kartları.
  - Üst hero kartı (hafta/tarih, karşılama, `Taslağa devam et` / `Yazılı hazırla`, yaklaşan yazılı geri sayımı), bağlam şeridi, aktif taslaklarım, 2 sütunlu ders kartları, `Okulda Bu Hafta`, sağ sütunda `Soru Dağılımınız` donut grafiği, `Yaklaşan Yazılılar`, `Son İşlemler` ve veri yoksa `Hızlı Başlangıç`.
- **`app/src/components/MainLayout.tsx`** & **`app/HomeClient.tsx`**
  - Öğretmen görünümünde sol rail aktif edildi ve `/` öğretmen anasayfası doğrudan yeni kontrol paneli çerçevesiyle render ediliyor.

### B. Veritabanı (Supabase'te Çalıştırıldı & Doğrulandı)
- **`supabase/migrations/20261228_teacher_classes.sql`**
  - `public.teacher_classes` (`id`, `teacher_id`, `name`, `grade_name`, `lesson_name`, `join_code` unique, `is_active`, `created_at`, `updated_at`)
  - `public.teacher_class_members` (`class_id`, `student_id`, `joined_at`, PK: `(class_id, student_id)`)
  - İkisinde de RLS açık, `anon` / `authenticated` yetkileri kapalı (`revoke all`). Tüm okuma/yazma sunucu route'larından (`service role`) yapılır.

### C. Sınıf & Öğrenci Katılım Sistemi (Faz 1)
- **`app/src/lib/teacherClasses.ts`** — `generateJoinCode()` (`0/O/1/I` içermeyen 6 haneli tekil kod), `normalizeJoinCode()`, `isValidUuid()`, ortak tipler (`TeacherClassSummary`, `TeacherClassMemberItem`, `TeacherClassDetail`, `TeacherClassAnalytics`, `StrugglingTopicItem`, `StudentClassItem`).
- **API Uçları (tamamı `requireAdmin()` ile kilitli):**
  - `app/api/ogretmen/siniflar/route.ts` — `GET` (liste + üye sayısı), `POST` (yeni sınıf + unique kod).
  - `app/api/ogretmen/siniflar/[classId]/route.ts` — `GET` (sınıf detayı + öğrenci listesi + Faz 2 analizi), `PATCH` (ad/meta/aktif-pasif/kod yenileme), `DELETE` (sınıf silme).
  - `app/api/ogretmen/siniflar/[classId]/ogrenciler/route.ts` — `DELETE` (öğrenci çıkarma).
  - `app/api/ogretmen/sinif-katil/route.ts` — `GET` (katıldığım sınıflar), `POST` (kodla katıl), `DELETE` (sınıftan ayrıl).
- **Arayüzler (yalnız gerçek admin görür):**
  - `app/ogretmen/siniflarim/page.tsx` — Sunucuda `profiles.role !== 'admin'` ise `notFound()`.
  - `app/ogretmen/siniflarim/SiniflarimClient.tsx` — Sınıf oluşturma, kod kopyalama/yenileme, aktif/pasif, silme, öğrenci tablosu (*Önizleme · Yalnız Admin* rozetli).
  - `app/src/components/StudentJoinClassCard.tsx` — Öğrencinin kod girip sınıfa katılma/ayrılma kartı.
  - `app/profil/ProfilClient.tsx` — `{isAdmin && <StudentJoinClassCard />}` olarak eklendi (Soru Defterim kartının altında).

### D. Sınıf Bazlı Haftalık Analiz (Faz 2)
- `GET /api/ogretmen/siniflar/[classId]` ucuna eklendi:
  - `test_session_answers` (son 7 gün, `limit(5000)`) → `questions(id, topic_id)` → `topics(id, title)`.
  - Dönen `analytics`: `activeThisWeek`, `totalMembers`, `weeklyTotalSolved`, `weeklyAccuracy`, `strugglingTopics` (en az 2 soru cevaplanmış, doğruluğu en düşük ilk 3 konu).
- `SiniflarimClient.tsx` içinde 3 özet kart (**Haftalık Aktif**, **7 Günlük Soru**, **Sınıf Doğruluğu**) ve **En Çok Zorlanılan Konular (Son 7 Gün)** kartı eklendi.

### E. Ödev / Görev Atama & WhatsApp Paylaşımı (Faz 3 — admin-only)
- **Migration:** `supabase/migrations/20261228_teacher_class_assignments.sql` (Supabase'te çalıştırıldı ve doğrulandı — RLS açık, `revoke all from anon, authenticated`).
- **API Uçları (`requireAdmin()` kilitli):**
  - `app/api/ogretmen/siniflar/[classId]/odevler/route.ts` (`GET`, `POST`, `DELETE`) — `test_session_answers` üzerinden öğrenci tamamlama sayısını (`completedCount / totalMembers`) hesaplar.
  - `app/api/ogretmen/odevlerim/route.ts` (`GET`) — öğrencinin katıldığı sınıflardaki aktif ödevler ve ilerleme sayısı.
- **UI:**
  - `SiniflarimClient.tsx` içine **Sınıf Ödevleri** oluşturma/listeleme/silme, **WhatsApp** katılım kodu paylaşım butonu ve KVKK mini bilgilendirme notu eklendi.
  - `StudentJoinClassCard.tsx` içine ilerleme çubuklu **Aktif Sınıf Ödevlerin** bölümü eklendi.

---

## 2. Doğrulama Sonuçları
- Supabase migration: `teacher_classes`, `teacher_class_members` ve `teacher_class_assignments` tabloları doğrulandı.
- `npx tsc --noEmit` → `TSC OK`
- `eslint` → **0 hata, 0 uyarı**

---

## 3. Diğer Oturumda Yapılacaklar (Yol Haritası)

### Genel Erişime Açmadan Önce (Kilit Değişim Listesi)
Özellik tamamlandığında aşağıdaki **7 noktayı** `admin`-only'den `requireTeacher()` (`verified: true` şartıyla) / öğrenci erişimine çevir:
1. `app/api/ogretmen/siniflar/route.ts` — `requireAdmin()` → `requireTeacher()` + `verified` kontrolü.
2. `app/api/ogretmen/siniflar/[classId]/route.ts` — aynı.
3. `app/api/ogretmen/siniflar/[classId]/ogrenciler/route.ts` — aynı.
4. `app/api/ogretmen/siniflar/[classId]/odevler/route.ts` — aynı.
5. `app/api/ogretmen/sinif-katil/route.ts` — oturumlu öğrenci kontrolü (`supabase.auth.getUser()`), rate limit eklenmesi önerilir.
6. `app/api/ogretmen/odevlerim/route.ts` — oturumlu öğrenci kontrolü (`supabase.auth.getUser()`).
7. UI kapıları:
   - `app/ogretmen/siniflarim/page.tsx` (`role === 'admin'` → `getTeacherAccess()` + `verified`).
   - `app/src/components/TeacherSidebarRail.tsx` (`isRealAdmin` → tüm doğrulanmış öğretmenler).
   - `app/profil/ProfilClient.tsx` (`{isAdmin && <StudentJoinClassCard />}` → `{!isTeacher && <StudentJoinClassCard />}`).
   - İlgili *Önizleme · Yalnız Admin* rozetlerini kaldır.

### Planlanan Sonraki İyileştirmeler
- **Konu Seçici ile Ödev Verme:** `teacher_class_assignments.topic_id` alanı hazır; ödev formuna ders/konu açılır listesi ve `teacher_question_sets` (Soru Paketlerim) bağlantısı ekle.
- **Öğrenci Anasayfasına Ödev Kartı:** Genel kullanıma açılınca `StudentToday.tsx` içinde "Öğretmen Ödevin" kartı göster.
- **Konu Başlığı Linkleri:** *En Çok Zorlanılan Konular* listesindeki konulara tıklayınca ilgili konuya/soru havuzuna veya yazılıya gitme.
- **Mobil Erişim:** Öğretmen mobil alt menü veya `TeacherHome` mobil 2×2 hızlı kartlarına `Sınıflarım` kısayolu ekle.
