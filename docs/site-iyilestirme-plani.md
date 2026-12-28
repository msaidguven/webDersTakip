# Site İyileştirme — Bekleyen İşler

> Konuşulduğu tarih: 2026-09-01. Bu dosya artık sadece bekleyen/gelecek işleri tutuyor — tamamlanan ilk üç madde (giriş/kayıt akışı, panel gerçek veri, günlük döngü/streak + sosyal sıralama) buradan kaldırıldı.

## Referans tasarım karşılaştırması (2026-09-01)

Kullanıcı "EğitimApp" adlı örnek bir panel tasarımı paylaştı. Karşılaştırma sonucunda şunlar **hemen yapıldı**:
- Profil sayfasına panelle aynı Sidebar + TopBar kabuğu eklendi (`PanelShell.tsx`), panel ⟷ profil arası geçiş artık kendi menüsü üzerinden.
- Global header'ın panel/profil sayfalarının üstüne binip çift navigasyon çubuğu oluşturduğu bir hata bulunup düzeltildi (`MainLayout.tsx`, `hideHeader`).
- Sidebar'daki "Ana Sayfa" artık `/panel`'e gidiyor (önceden genel siteye gidip kafa karıştırıyordu); genel siteye dönüş ayrı bir "Siteye Dön" linkiyle yapılıyor.

Aşağıdakiler ise **sonradan büyük ölçüde tamamlandı** (yalnız Denemeler ve XP/seviye sistemi ileride değerlendirilmek üzere açık):

1. [x] **Çoklu ders özeti:** `LessonList.tsx` ve `/ilerlemem/[ders]` ile sınıftaki tüm derslerin ilerleme kartları eklendi.
2. [x] **Konu bazlı ilerleme detayı:** `useTopicContentProgress` + `useTopicMastery` ile `/ilerlemem/[ders]` altında konu durumu ve yönlendirmeler eklendi.
3. [x] **Haftalık performans grafiği & çalışma programı:** `WeeklyChart.tsx` ve `WeeklyStudyPlanCard.tsx` eklendi.
4. [x] **Yeni sayfalar:** Soru Defterim (`/ilerlemem/defterim`), Haftalık Sıralama (`/ilerlemem/siralama`), Rozetlerim (`Badges.tsx`), Ayarlar (`/profil/ayarlar`) eklendi. *(Denemeler ve XP/seviye sistemi şimdilik ertelendi.)*
5. [x] **Takma ad düzenleme:** `ProfilClient.tsx` / `AccountCards.tsx` / `AyarlarClient.tsx` içine `nickname` / `use_nickname` alanı eklendi.

## Öğretmen özellikleri (2026-12-07 güncellendi)
Tamamlanan öğretmen özellikleri:
- [x] **Akıllı Tahta (Sunum) Modu:** `QuestionBoardModeModal.tsx` ile soru bankasında tam ekran sunum modu.
- [x] **Öğretmene özel WhatsApp / veli paylaşım butonu:** `TeacherWhatsAppShare.tsx` ile konu/test paylaşım modalı.
- *Kaldırıldı (2026-12-28):* **Soru Paketlerim (`/ogretmen/paketler`)** `Yazılı Hazırla` ile işlevsel olarak çakıştığı için kullanıcı kararıyla kod tabanından tamamen silindi (tekrar eklenmeyecek).
