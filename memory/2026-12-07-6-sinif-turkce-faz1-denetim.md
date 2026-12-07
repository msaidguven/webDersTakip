# 2026-12-07 - 6. Sınıf Türkçe Müfredat Karşılaştırması & Faz 1 Planı

## Bağlam
- Karşılaştırılan referans: `https://www.turkcedersi.net/6-sinif-turkce/` (11 beceri bölümü / 16 alt başlık) ile `https://www.derstakip.net/6-sinif/turkce` (MEB 2026-2027 TYMM, 6 Ünite, 28 Konu).
- DB Envanteri (2026-12-07, Faz 3 Sonrası Güncel):
  - Toplam aktif konu: **31** (Faz 1 öncesi 28 + Faz 3'te eklenen 3 yeni konu)
  - Konu anlatımı (`topic_contents`): **31 / 31**
  - Sunum slaytları (`topic_content_slides`): **31 / 31**
  - Sesli/görselli anlatım (`topic_narrations`): **28 / 31** (yeni 3 konu için henüz üretilmedi)
  - Etkileşimli ders (`interactive_lessons`): **14 / 31** (Faz 2 kapsamında kalan 17 konu)
  - Soru bankası (`questions`): **972** soru kaydı (yeni 3 konunun `topic_content_section_outcomes` ve `outcome_weeks` bağları kurulduğu için otomatik soru üretim kuyruğuna hazırdır)

## Faz 1: Tamamlanan Güncellemeler (2026-12-07)

### 1. Öncelik — Geçiş ve Bağlantı İfadeleri (`topic_id: 956`, `content_id: 840`) ✅
- `order_no: 4`: **Seçenek Belirtme ve Ekleme İfadeleri** (*ya da, veya, yahut, ister… ister, ya… ya* ve *ayrıca, bunun yanında, bununla birlikte, üstelik, dahası, hem… hem de*) eklendi.
- `order_no: 5`: **Örnekleme, Vurgulama ve Özetleme İfadeleri** (*örneğin, mesela, söz gelimi* / *özellikle, en önemlisi, başta, bilhassa* / *kısacası, özetle, yani*) eklendi.
- Eski 4. bölüm (*Cümleleri Uygun Geçiş ve Bağlantı İfadeleriyle Birleştirme*) `order_no: 6` olarak sona alındı; `subtitle`, `summary_markdown`, `highlights` ve `topics.content_goals` güncellendi.

### 2. Öncelik — Sözcükte Anlam (`topic_id: 935`, `content_id: 744`) ✅
- `order_no: 6`: **Eş Sesli (Sesteş) ve Yakın Anlamlı Sözcükler** eklendi.
- `order_no: 7`: **Somut–Soyut, Nitel–Nicel ve Yan Anlam** eklendi.
- `order_no: 8`: **İkilemeler, Pekiştirme ve Yansıma Sözcükler** eklendi.
- *Metinden Kelime Tahmin Etmek* `order_no: 9` olarak sona alındı; `summary_markdown`, `highlights` ve `topics.content_goals` güncellendi.

### 3. Öncelik — Metnin Konusu ve Ana Fikri (`topic_id: 937`, `content_id: 746`) ✅
- `order_no: 5`: **Şiirde Ana Duygu ve Yardımcı Fikirler** eklendi.
- `order_no: 6`: **Düşüncenin Akışını Bozan Cümle ve Metni İkiye Bölme** eklendi; `summary_markdown`, `highlights` ve `topics.content_goals` güncellendi.

### 4. Öncelik — Görsel Okuma (`topic_id: 953`, `content_id: 770`) & Deyimler/Atasözleri (`topic_id: 936`, `content_id: 745`) ✅
- **Görsel Okuma:** `order_no: 4` **Kroki Okuma ve Çıkarım Sınırları** + highlight eklendi.
- **Deyimler ve Atasözleri:** `order_no: 4` **Özdeyişler (Vecizeler)** + highlight eklendi.

### 5. Öncelik — Öznel/Nesnel (`topic_id: 954`, `content_id: 771`) & Açık/Örtük Anlam (`topic_id: 957`, `content_id: 774`) ✅
- **Öznel/Nesnel:** `order_no: 3` **Kanıtlanabilirlik ve Gerçek–Hayal Ürünü İfadeler** + highlight eklendi.
- **Açık/Örtük Anlam:** `order_no: 3` **Cümleye Hâkim Olan Duygular ve Kesin Yargı** + highlight eklendi.

> **Not:** Güncellenen bu 6 konunun eski sesli/görselli anlatım (`topic_narrations`) kayıtları önceki bölüm sayısına göre üretilmiş durumdadır; ihtiyaç halinde yeniden üretilebilir.

## Faz 3: Tamamlanan Yeni Konular (2026-12-07) ✅

### 1. Büyük Harflerin ve Temel Sözcüklerin Yazımı (`topic_id: 1055`, `content_id: 873`) ✅
- **Yerleşim:** 4. Ünite — *İletişim ve Sosyal İlişkiler* (`unit_id: 1629`), `order_no: 2`, **21. hafta** (`T.Y.6.21`).
  - *(4. Ünitenin `key_concepts` listesinde yer alan "yazım kuralları" kazanımını karşılar; 19–20. haftadaki Öznel/Nesnel Yargı ile 22. haftadaki Geçiş ve Bağlantı İfadeleri arasındaki boş 21. haftaya yerleştirildi. Mevcut `956` `order_no: 3`, `955` `order_no: 4` olarak güncellendi.)*
- **Alt Başlıklar (`sections: #2248–#2252`, `source = 'manual'`):**
  1. `Cümle, Kişi Adları ve Unvanlarda Büyük Harf`
  2. `Yer, Kurum, Millet ve Eser Adlarının Yazımı`
  3. `Gezegen, Yön, Tarih ve Özel Gün Adlarının Yazımı`
  4. `Sayıların Yazımı`
  5. `Birleşik Sözcüklerin Yazımı`
- **Ek Kayıtlar:** 6 `topic_content_highlights`, `topic_learning_outcomes` + `outcomes` + `outcome_weeks` (21. hafta), `topic_content_section_outcomes` ve 11 slaytlık `topic_content_slides` oluşturuldu.

### 2. Temel Noktalama İşaretleri (`topic_id: 1056`, `content_id: 874`) ✅
- **Yerleşim:** 4. Ünite — *İletişim ve Sosyal İlişkiler* (`unit_id: 1629`), `order_no: 5`, **24. hafta** (`T.Y.6.21`).
  - *(4. Ünitenin boş olan 24. haftasını doldurur; Virgül [`939`], İki Nokta [`949`] ve Kısa/Eğik Çizgi [`959`] konularıyla çakışmadan tamamlayıcı olarak kurgulandı ve 5. Ünitedeki Kısaltmaların Yazımı [`958`, 28. hafta] öncesinde Kesme İşareti temelini verir.)*
- **Alt Başlıklar (`sections: #2253–#2258`, `source = 'manual'`):**
  1. `Nokta (.)`
  2. `Üç Nokta (...)`
  3. `Soru İşareti (?)`
  4. `Ünlem İşareti (!)`
  5. `Uzun Çizgi / Konuşma Çizgisi (—)`
  6. `Kesme İşareti (')`
- **Ek Kayıtlar:** 6 `topic_content_highlights`, `topic_learning_outcomes` + `outcomes` + `outcome_weeks` (24. hafta), `topic_content_section_outcomes` ve 11 slaytlık `topic_content_slides` oluşturuldu.

### 3. Sözel Mantık ve Muhakeme (`topic_id: 1057`, `content_id: 875`) ✅
- **Yerleşim:** 6. Ünite — *Lider Ruhlar* (`unit_id: 1631`), `order_no: 2`, **36. hafta** (`T.O.6.26`).
  - *(Tek konusu bulunan 6. Ünitenin "planlama, zaman yönetimi, probleme çözüm üretebilme" anahtar kavramlarıyla doğrudan örtüşür ve 35. haftada biten Türkçe takvimini diğer 6. sınıf ana dersleriyle uyumlu biçimde 36. haftaya tamamlar.)*
- **Alt Başlıklar (`sections: #2259–#2263`, `source = 'manual'`, örnek soru + adım adım çözümlü):**
  1. `Adım Adım Çözüm Stratejileri`
  2. `Tablo ve Eşleştirme Soruları`
  3. `Sıralama Soruları`
  4. `Yer ve Yön Belirleme Soruları`
  5. `Şifreleme ve Kural Uygulama Soruları`
- **Ek Kayıtlar:** 5 `topic_content_highlights`, `topic_learning_outcomes` + `outcomes` + `outcome_weeks` (36. hafta), `topic_content_section_outcomes` ve 12 slaytlık `topic_content_slides` oluşturuldu.

## Faz 2 (Kalan Adımlar)
- **Faz 2:** `interactive_lessons` olmayan 17 konuya etkileşimli ders üretilmesi (ve yeni eklenen 3 konu için soru bankası / sesli anlatım üretimi).
