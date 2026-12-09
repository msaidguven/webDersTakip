# 9. Sınıf Biyoloji — Az Sayıda / Devasa Konu Başlıkları Sorunu ve Çözüm Notu

> **Oluşturulma:** 2026-12-10  
> **İlgili Ders/Sınıf:** Biyoloji (`lesson_id = 9`), 9. Sınıf (`grade_id = 9`), Üniteler: `Yaşam` (`id = 1632`), `Organizasyon` (`id = 1633`)

---

## 1. Sorunun Tanımı ve Kök Nedeni
- **Sorun:** 9. Sınıf Biyoloji veritabanına doğrudan TYMM sayfasından (`https://tymm.meb.gov.tr/ogretim-programlari/biyoloji-dersi/11`) aktarıldığı için toplam yalnızca **2 ünite ve 4 konu** (Yaşam: 2 konu, Organizasyon: 2 konu) bulunuyor.
- **Kullanıcı / Öğrenci Etkisi:** Öğrenci 1–22. haftalar boyunca Yaşam ünitesinde haftalarca hep aynı 2 konudan birine, 23–35. haftalar boyunca Organizasyon ünitesinde hep aynı 2 konudan birine tıklamak zorunda kalıyor. Bilişsel yük, gezinme ve ilerleme takibi açısından konular fazla kaba/büyük kalıyor.
- **Kök Neden:** TYMM ünite sayfaları içerik çerçevesini az sayıda üst başlıkta topluyor; oysa MEB’in yıllık plan Excel dosyasında konular haftalık/kavramsal olarak daha ince bölünmüş durumda.

---

## 2. Referans Yıllık Plan (YP) Dosyası
- **Klasör:** `/home/msg/İndirilenler/yıllık planlar/biyoloji-dersi-taslak-yillik-planlar_20260831_190639_106`
- **Dosya:** `BİYOLOJİ 2026-2027 ANADOLU LİSESİ 9,10,11, 12. SINIF TASLAK YILLIK PLAN.xlsx` (`9. SINIF` sekmesi)
- **Excel’deki Konu Dağılımı (Toplam 10 Konu):**
  - **YAŞAM (5 konu):**
    1. Biyolojinin Önemi, Biyoloji Biliminin Gelişimindeki Dönüm Noktaları, Bilimin Doğası (`BİY.9.1.1`, `BİY.9.1.2` | 1–4. hafta)
    2. Bilimsel Araştırma Süreçleri, Bilim Etiği (`BİY.9.1.3` | 5–7. hafta)
    3. Canlıların Ortak Özellikleri *(Excel'de parantez içi uzun detay var, sadeleştirilmeli)* (`BİY.9.1.4` | 8–10. hafta)
    4. İnorganik Moleküller (Su, Mineraller) (`BİY.9.1.5` | 11–12. hafta)
    5. Organik Moleküller *(Excel'de parantez içi çok uzun detay var, sadeleştirilmeli)* (`BİY.9.1.6`, `BİY.9.1.7`, `BİY.9.1.8` | 13–22. hafta)
  - **ORGANİZASYON (5 konu):**
    6. Prokaryot ve Ökaryot Hücre, Hücre Zarı, Sitoplazma, Organeller ve Çekirdek (`BİY.9.2.1` | 23–25. hafta)
    7. Hücre Zarından Madde Geçişleri (`BİY.9.2.2`, `BİY.9.2.3` | 26–29. hafta)
    8. Sınıflandırmada Temel Yaklaşımlar ve Modern Sınıflandırma (`BİY.9.2.4` | 30–31. hafta)
    9. Üç Üst Âlem (Domain) Sisteminde Yer Alan Canlılar ve Genel Özellikleri (`BİY.9.2.5` | 32–34. hafta)
    10. Biyoçeşitlilik (`BİY.9.2.6` | 35. hafta)

---

## 3. Olası Çözüm Yolları (Yeni Oturumda Detaylandırılacak)
1. **Ön Kontrol (Zorunlu):** İşlem öncesi mevcut 4 konuya bağlı **sorular (`question_outcomes` / `questions`), etkileşimli dersler (`interactive_lessons`), konu içerikleri (`topic_contents`), öğrenci ilerlemeleri (`user_progress`) ve Google-indeksli URL’ler (`slug`)** mutlaka sorgulanmalı.
2. **Konuları Bölme Stratejisi (Kimya 9–10 Modeli):**
   - Excel’deki 10 konu sadeleştirilmiş/kısa başlıklarla `topics` tablosuna açılır.
   - Mevcut `topic_learning_outcomes` (`BİY.9.1.1`..`BİY.9.2.6`) ve onlara bağlı `outcomes` + `outcome_weeks` kayıtları **silinmeden**, yalnızca `topic_id` referansları ilgili yeni konuya taşınır.
   - Eski 4 konuya bağlı içerik/soru/ilerleme varsa yeni konulara aktarılır; SEO kırılmasını önlemek için eski slug’lar gerekirse arşivlenir veya yönlendirilir.
3. **TYMM "Kontrol Et" Uyumu:** `app/src/lib/tymm/compareUnits.ts` öğrenme çıktılarını `topic_learning_outcomes.code` üzerinden eşlediği için kazanımlar `Same` kalır; yalnızca konu başlıkları TYMM sayfasından farklı (bölünmüş) görünür — bu da Kimya 9–10’da olduğu gibi bilinçli bir pedagojik/UX tercihidir.
