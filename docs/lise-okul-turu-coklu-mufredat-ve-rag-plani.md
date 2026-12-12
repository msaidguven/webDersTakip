# Lise Okul Türü (Anadolu / Fen / Sosyal Bilimler / İmam Hatip) Çoklu Müfredat Planı

**Tarih:** 2026-12-12  
**Durum:** Planlandı ve Sadeleştirildi (Henüz kod/migration uygulanmadı)  
**Hedef:** 9–12. sınıflarda okul türüne göre ders, kazanım, yazılı, test ve arayüz filtrelemesinin `rag_documents` tablosunu bölmeden, DRY ve SEO dostu biçimde desteklenmesi.

---

## 1. DB Yıllık Plan Analiziyle Doğrulanan Gerçekler (9–12. Sınıf)

`public.yearly_plan_rows` üzerinde yapılan tam tarama (`2026-12-12`):

1. **9, 10 ve 11. Sınıflar (Tarih, Coğrafya, Fizik, Kimya, Biyoloji):**
   - Okul türleri (`anadolu`, `fen`, `sosyal_bilimler`) arasında **kazanım farkı SIFIR (0)**.
   - Farkların tamamı yalnızca ders saatine bağlı hafta kaymasıdır (zaten `yearly_plan_rows` + `yearlyPlanSchoolType.ts` bunu çözüyor).
2. **12. Sınıf:**
   - **T.C. İnkılap Tarihi ve Atatürkçülük** & **Coğrafya:** Tamamen ortak (kazanım farkı yok; Coğrafya'da sadece `2_saat` / `4_saat` varyantı var).
   - **Biyoloji:** Fen Lisesi'nde **+2 ek kazanım** (`12.1.2.4` *Sentetik biyoloji uygulamalarına örnekler verir.*, `12.3.2.5` *Bitkilerin günlük hayatımızdaki yerini değerlendirir.*). Anadolu'daki 29 kazanım birebir ortak.
   - **Kimya:** Fen Lisesi'nde **+1 ek kazanım** (`12.2.1.2` *Anorganik ve organik bileşikleri ayırt eder.*).
   - **Fizik:** Ek kazanım kodu yok, ancak **derinlik farkı** var (ör. Fen Lisesi'nde *"matematiksel hesaplamalar yapılır"*, Anadolu'da *"matematiksel hesaplamalara girilmez"*).
3. **İmam Hatip & Sosyal Bilimler Özel Dersleri:**
   - Fark, ortak derslerden değil; kendilerine özgü ayrı derslerden (*Arapça, Fıkıh, Siyer, Osmanlı Türkçesi* vb.) kaynaklanıyor.

---

## 2. Temel Mimari Karar: Sadeleştirilmiş "Ortak Çekirdek + Overlay" (RAG Bölünmez)

- **`rag_documents` tablosuna dokunulmaz (okul türüne göre bölünmez):**
  - 9–11. sınıflarda tek kitap zaten tüm lise türleriyle birebir uyumlu.
  - 12. sınıf Biyoloji ve Kimya'da Fen Lisesi kitabı Anadolu'yu %100 kapsadığı için **tek Fen Lisesi kitabı** RAG'a yüklenir.
  - 12. sınıf Fizik'te tek kitap yüklenip AI üretim promptlarında Anadolu kazanımı için *"matematiksel hesaplamalara girilmez"* sınırına sıkı bağlı kalınır.
  - İmam Hatip / Sosyal Bilimler özel dersleri zaten ayrı `lesson_id` olacağı için RAG'da kendiliğinden ayrı kalır.
- **Kural:** `NULL` = tüm lise türleri için ortak; dolu değer (`['fen']`, `['imam_hatip']` vb.) = yalnızca ilgili okul türüne özel.

---

## 3. Faz Bazlı Uygulama Planı

### Faz 1: Veri Tabanı Şema Genişletmesi (3 Tabloda Hafif Overlay)
1. **Okul Türü Standardı (`school_type`):**
   - Mevcut `'anadolu'`, `'fen'`, `'sosyal_bilimler'` değerlerine ek olarak `'imam_hatip'` (ve gerekirse `'meslek'`) eklenir (`yearly_plan_rows` check constraint güncellenir).
2. **`public.profiles`:**
   - `high_school_type text NULL`: Lise öğrencisi/öğretmeninin okul türü.
3. **`public.lessons` (veya sınıf-ders eşleşmesi):**
   - `school_types text[] NULL` + `GIN` indeksi: `NULL` ise tüm lise türlerinde görünür; doluysa (ör. `['imam_hatip']` → Arapça, Fıkıh; `['sosyal_bilimler']` → Osmanlı Türkçesi) yalnızca o okul türünde görünür.
4. **`public.outcomes`:**
   - `school_types text[] NULL` + `GIN` indeksi: 9–11. sınıfların tamamı `NULL` (ortak) kalır.
   - 12. sınıf Biyoloji'deki 2 Fen kazanımı (`12.1.2.4`, `12.3.2.5`) ve 12. sınıf Kimya'daki 1 Fen kazanımı (`12.2.1.2`) `['fen']` etiketiyle eklenir.
   - **Kod Kayması Notu:** Fen Lisesi'nde araya kazanım girdiğinde sonraki ortak kazanımın kodu kayabilir (ör. Biyoloji `12.1.2.4` → `12.1.2.5`). Ortak kazanım **tek kayıt** (`school_types = NULL`) olarak korunur; gerekirse gösterim için `alt_codes jsonb` (`{"fen": "12.1.2.5"}`) eklenir.
   - *(Opsiyonel)* `outcome_weeks` tablosuna `school_type text NULL` eklenerek hafta farkı olan kazanımlar için override sağlanabilir.

### Faz 2: AI Üretim, Yazılı ve Öğrenci Test/İlerleme Filtresi (DRY)
1. **Kazanım Sınırı (AI Üretim):**
   - `aiQuestionDraftGen.ts` ve `aiContentDraftGen.ts` promptlarında *"Yalnızca verilen kazanımın sınırları içinde kal, kazanımda yer almayan ileri düzey hesaplama/detaylara girme"* kuralı vurgulanır (özellikle 12. sınıf Fizik ve ortak Biyoloji/Kimya kazanımları için).
2. **Yazılı Sınav Güvenliği (`yazili/prompt.ts` & `yazili/publicData.ts`):**
   - `loadTopicOutcomes` okul türü parametresi alır; Anadolu Lisesi yazılısına `['fen']` etiketli kazanımlardan soru düşmez.
3. **Öğrenci Testi & İlerleme Yüzdesi (`quizQuestions.ts`, `lessonWeekData.ts`, `topicPacing.ts`):**
   - `quizQuestions.ts` öğrencinin okul türüne ait olmayan kazanımların sorularını filtreler.
   - `topicPacing.ts`: İlerleme yüzdesi (`%100` tamamlama) öğrencinin kendi okul türündeki geçerli kazanım sayısına göre hesaplanır (Anadolu öğrencisi Fen kazanımını çözmediği için `%93`'te takılmaz).

### Faz 3: Profil ve Okul Seçimi (Otomatik Tespit + Manuel Seçim)
1. `public.schools` (`school_type = 'lise'`) okul adından (`"Fen Lisesi"`, `"Anadolu Lisesi"`, `"İmam Hatip Lisesi"`, `"Sosyal Bilimler Lisesi"`) varsayılan alt lise türünü çıkaran yardımcı fonksiyon yazılır.
2. Kullanıcı profilde veya sınıf seçiminde lise (9–12) seçtiğinde lise türünü değiştirebilir (`profiles.high_school_type`).

### Faz 4: Arayüz (UX / UI) ve SEO Koruması
1. **SEO & Tek Kanonik URL Kuralı:**
   - **Ortak ders ve konular için ayrı URL açılmaz** (`/12-sinif/biyoloji/fen-lisesi` vb. yapılmaz → duplicate content ve keyword cannibalization önlenir).
   - URL tek kalır (`/12-sinif/biyoloji`); `<link rel="canonical">` ve `sitemap.ts` her zaman parametresiz ana URL'i işaret eder (`?okul=fen` filtreleri canonical ile ana URL'e birleşir).
   - **SSR / Googlebot Kuralı:** Varsayılan parametresiz SSR çıktısı **"Tümü" modunda** render edilir; `Fen Lisesi` rozetli ek konular da SSR HTML'inde ve `<a>` linklerinde eksiksiz yer alır.
   - **Kullanıcı UX Filtresi:** Gizleme/filtreleme yalnızca giriş yapmış öğrenci profilinde (`profiles.high_school_type`) veya üst bardaki aktif okul türü seçiminde çalışır.
   - **Okul Türüne Özgü Dersler:** İmam Hatip / Sosyal Bilimler'e özel dersler kendi kanonik URL'lerini (`/10-sinif/arapca`) alır ve `sitemap.ts`'e eklenir.
2. **Sınıf / Ders Seçim Ekranları:**
   - 9–12. sınıf seçildiğinde üstte **Lise Türü** seçicisi gösterilir; ders listesi `lessons.school_types` ile filtrelenir.

---

## 4. RAG Kitap Yükleme Sırası (Altyapı Tamamlandıktan Sonra)
- **Kural:** Önce Faz 1–4 altyapısı kurulacak, RAG kitapları **en son** yüklenecektir.
- 12. sınıf Biyoloji için RAG'a tek kaynak olarak **`/home/msg/İndirilenler/FEN LİSESİ 12 BİYOLOJİ 2025.pdf`** (`notebooklm_text`, ünite bazlı) yüklenmesi planlanmıştır.
