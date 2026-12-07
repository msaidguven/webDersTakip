# 2026-12-07 - 6. Sınıf Türkçe Müfredat Karşılaştırması & Faz 1 Planı

## Bağlam
- Karşılaştırılan referans: `https://www.turkcedersi.net/6-sinif-turkce/` (11 beceri bölümü / 16 alt başlık) ile `https://www.derstakip.net/6-sinif/turkce` (MEB 2026-2027 TYMM, 6 Ünite, 28 Konu).
- DB Envanteri (2026-12-07):
  - Toplam aktif konu: **28**
  - Konu anlatımı (`topic_contents`): **28 / 28**
  - Sesli/görselli anlatım (`topic_narrations`): **28 / 28**
  - Etkileşimli ders (`interactive_lessons`): **14 / 28** (3. Ünite son 5 konu, 4. ve 6. Ünite tamamı, 5. Ünite 5/6 konu eksik)
  - Soru bankası (`questions`): **972** soru kaydı (canlı sayfada 683 soru sayacı)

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

## Faz 2 ve Faz 3 (Sonraki Adımlar)
- **Faz 2:** `interactive_lessons` olmayan 14 konuya etkileşimli ders üretilmesi.
- **Faz 3 (Yeni Konular):**
  1. Büyük Harflerin ve Temel Sözcüklerin Yazımı
  2. Temel Noktalama İşaretleri (Nokta, Üç Nokta, Soru, Ünlem, Uzun Çizgi, Kesme)
  3. Sözel Mantık ve Muhakeme (Tablo, Sıralama, Yer-Yön, Şifreleme)
