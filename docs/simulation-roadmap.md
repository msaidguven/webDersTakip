# Etkileşimli Simülasyonlar Yol Haritası

## Mimari Özeti
- **Merkezi Kayıt Defteri:** `app/src/lib/topicSimulations.ts` (`resolveTopicSimulation` + `SIMULATION_CATALOG`)
- **Ortak Modal:** `app/src/components/SimulationModal.tsx` (izole `<iframe>` + Escape/geri tuşu desteği)
- **Simülasyon Dosyaları:** `public/simulations/<id>.html` (tek dosyalık bağımsız HTML+CSS+JS; `?grade=...&level=basic|intermediate|advanced` parametreleriyle sınıf/konu seviyesine göre özelleşir)
- **Entegre Noktalar:**
  1. `app/src/components/SlidePlayer.tsx` (slayt üst çubuğu → sahne içi açılış)
  2. `app/ders/v1/DersClientV1.tsx` (Çalışma Paneli / Konu Araçları)
  3. `app/src/components/interactive/InteractiveLessonPlayer.tsx` (etkileşimli ders içi hızlı erişim)
  4. `app/simulasyonlar/page.tsx` (Araçlar menüsündeki genel simülasyon vitrini)

## Tamamlananlar
- [x] **Word Simülasyonu (`word-sim.html`)**
  - `822`: *5. Sınıf · Kelime İşlemci Programlarına Giriş* → `basic` (Giriş + Dosya)
  - `823`: *5. Sınıf · Kelime İşlemci Dosyası Geliştirme* → `intermediate` (Giriş + Dosya + Ekle)
  - `6+ Sınıf`: `advanced` (Giriş + Dosya + Ekle + Düzen: 2 sütun, satır aralığı, kenar boşluğu)
  - Word tarzı `A ▾` (Yazı Tipi Rengi) ve `ab ▾` (Vurgu Rengi) açılır paletleri + Görev Kontrolü.

---

## Faz 1 — İlk Öncelik (En Yüksek Etki) — ✅ Tamamlandı
1. [x] **Güneş Sistemi ve Tutulmalar 3B** *(Three.js)*
   - **5. Sınıf Fen (`810, 811, 812`):** *Gökyüzündeki Komşumuz: Güneş, Ay, Dünya* → Sadece Güneş–Dünya–Ay odaklı sade mod (`basic`).
   - **6. Sınıf Fen (`704, 705`):** *Güneş Sistemi* (`full` — tüm gezegenler) + *Güneş ve Ay Tutulmaları* (`eclipse` — hizalama & gölge konisi).
   - **7. Sınıf Fen (`858`):** *Uzayda Neler Var?* → Bilgi kartları ve karşılaştırma modu.
2. [x] **Tablolama (Excel) Simülasyonu** *(Word ile aynı şerit + görev kontrolü mimarisi)*
   - **6. Sınıf Bilişim (`567, 568`):** *Tablolama Programlarına Giriş* ve *Gerçek Yaşam Problemleri* → Hücre adresi, `TOPLA()`, `ORTALAMA()`, `MİN()`, `MAK()`.
   - **6. Sınıf Bilişim (`569, 570`):** *Veri Toplama, Analiz ve Görselleştirme* → Tablodan sütun/pasta grafiği üretme.
3. [x] **Elektrik Devresi Laboratuvarı**
   - **5. Sınıf Fen (`807, 808`):** *Devre Elemanları ve Ampul Parlaklığı* → Pil, ampul, anahtar, seri bağlantı parlaklık testi.
   - **6. Sınıf Fen (`716, 717`):** *Elektriğin İletimi ve Direnç* → İletken/yalıtkan madde, tel uzunluğu ve kalınlığı testi.

## Faz 2 — Soyut Kavramları Somutlaştıran Fen & Matematik Simülasyonları
4. [x] **Dinamik Geometri & Açı Keşif Tahtası (`geometry-lab.html`)**
   - **5. Sınıf Mat (`785`):** Çokgenler, açı ölçme (sanal iletki).
   - **6. Sınıf Mat (`695, 696, 697`):** Paralel doğrular (Z/U kuralı), üçgen ve dörtgen iç açılarının ($180^\circ$ / $360^\circ$) canlı keşfi.
   - **7. Sınıf Mat (`909, 915`):** Orta dikme, açıortay, kenarortay, yükseklik inşası.
5. [x] **Kuvvet, Sürtünme ve Vektör Laboratuvarı (`force-lab.html`)**
   - **5. Sınıf Fen (`795, 797`):** Dinamometre, kuvvet ve sürtünme (buz, tahta, halı, zımpara yüzeyler).
   - **6. Sınıf Fen (`706, 707`):** Bileşke kuvvet & sabit süratli hareket (kuvvet okları + sürat–zaman grafiği).
   - **9. Sınıf Fizik (`977`):** 2B vektörler ve bileşke vektör.
6. **Yoğunluk, Basınç ve Kaldırma Kuvveti**
   - **6. Sınıf Fen (`715`):** Yoğunluk (farklı sıvılarda batma/yüzme deneyi).
   - **9. Sınıf Fizik (`980, 981, 983`):** Sıvı basıncı ve kaldırma kuvveti.
7. **Optik Laboratuvarı (Işık, Gölge, Ayna, Mercek)**
   - **5. Sınıf Fen (`800–802`):** Işığın yayılması, saydam/opak madde, tam gölge.
   - **6. Sınıf Fen (`710, 711`):** Düz, çukur ve tümsek aynalarda yansıma.
   - **7. Sınıf Fen (`865, 866`):** Işığın kırılması, ince ve kalın kenarlı mercekler.

## Faz 3 — Bilişim, Sosyal & Matematik Uygulamaları
8. [x] **Sunum (PowerPoint) ve Görsel Düzenleme Simülasyonu**
   - **5. Sınıf Bilişim (`824, 825`):** Sunum programlarına giriş ve dosya oluşturma (`powerpoint-sim.html`).
   - **5. Sınıf Bilişim (`819–821`):** Görsel düzenleme (kırpma, filtre, metin ekleme).
8b. [x] **E-Posta (Webmail) Simülasyonu (`email-sim.html`)**
   - **6. Sınıf Bilişim (`579`):** *Etkileşimli Web Araçları* — Gelen kutusu, e-posta gönderme, CC/BCC, dosya eki, taslak ve oltalama/Spam farkındalığı.
9. **Algoritma & Blok Kodlama Stüdyosu**
   - **5. Sınıf Bilişim (`833–836`)** & **6. Sınıf Bilişim (`587, 588`)**: Labirentte hedefe götüren blok/akış şeması simülatörü.
10. **Sosyal Bilgiler Deneyimleme Simülasyonları**
    - *Tasarım İlkesi:* Sekmeli kart okuyucu / klasik test yerine doğrudan keşif ve kurma odaklı olmalı:
      - Etkileşimli **Soy Ağacı & Rol Değişimi** (seçilen kişiye göre rollerin canlı güncellenmesi),
      - **Koordinat (Enlem–Boylam) & İklim Haritası**,
      - **Bütçe & İhtiyaç–İstek Dengesi** simülasyonu.
11. **Eşitlik Terazisi & Olasılık Deneyi**
    - **7. Sınıf Mat (`905`):** İki kefeli terazi ile denklem/eşitsizlik çözme.
    - **5/6/7 Mat (`788, 703, 917`):** Çoklu deney ile deneysel vs teorik olasılık karşılaştırması.
