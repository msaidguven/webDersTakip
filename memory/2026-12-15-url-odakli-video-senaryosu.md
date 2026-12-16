# URL Odaklı, Derse Özel Video Senaryosu

- Video Studio konu yükleme akışına DersTakip URL alanı eklendi; URL sınıf/ders/ünite/konu slug'larıyla doğrulanıp müfredat kaydıyla eşleştiriliyor.
- Kaynak metin artık yayımlanmış `topic_contents.topic_content_sections` içindeki başlık ve tüm dolu `body_markdown` alanlarından `order_no` sırasıyla hazırlanıyor. Eski, şemada bulunmayan `summary` / `content_html` seçimi kaldırıldı; URL kaynağı yoksa üretim engelleniyor.
- Anlatım analizindeki AI `visualType` kararı korunuyor. Her sahne için `visualDirection` (kadraj + konuya özgü ardışık hareketler) planlanıyor, inceleme ekranında gösteriliyor ve sahne planına aktarılıyor.
- Üretim promptu, uygun hazır `SceneRegistry` bileşenlerinden sahneye göre seçim ve `componentConfig` kullanımını istiyor; kaynak pasajlarıyla içerik eşleşmesi kuruyor, bileşen eşleşmeyince `visualPayload` / anlatım arketipine dönüyor.
- Varsayılan `video oluştur` sonucu MP4 render değildir: TTS'li taslak kaydedilir ve `/studio/izle/<id>` canlı Remotion önizlemesi verilir. MP4 render yalnızca kullanıcı ayrıca `render et` / `MP4 oluştur` dediğinde başlatılır.
- Uygulama: `/studio` → Otomatik Sahne Planı → DersTakip URL’sini yapıştır → URL’den Konuyu Getir → Anlatım planını incele → sahneleri üret. Planlar taslak olarak kalır.
- Doğrulama: `npx tsc --noEmit` ve değişen dosyalara yönelik ESLint geçti. Gerçek Supabase URL yüklemesi ve yeni render henüz uçtan uca çalıştırılmadı.
- Sahne seçim düzeltmesi: `generate-plan` AI prompt'una alana uygun tüm `ready` SceneRegistry bileşenleri ve açıklamaları ekleniyor; AI bileşen seçimiyle `sceneComponentConfig` üretiyor. Sunucu kaydı, alan uyumunu ve config şemasını doğruladıktan sonra bileşeni atıyor; hatalı/uyumsuz config genel sahneye sessizce uygulanmıyor. `SolarSystemScene` registry anahtar kelimelerinden `tutulma` çıkarıldı; bu sahne tutulma animasyonu değil. Tip kontrolü ve değişen dosyalara ESLint geçti.
