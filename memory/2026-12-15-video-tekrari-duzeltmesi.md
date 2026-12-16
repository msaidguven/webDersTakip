# 2026-12-15 Tekrarlanan Video Planı: Kök Neden ve Önlem

- Kullanıcının tekrar şikâyet ettiği üç Turkistan taslağının DB sahneleri sabit `doc-history-*` animasyon dizileri kullanıyor; `componentId` ve `visualPayload` boş. `visualDirection` değerleri kaynak sahne hareketlerini tarif etmek yerine narrativeAnalyzer'ın genel fallback kalıbını tekrar ediyor.
- `scripts/create-turkistan-series.ts` aynı URL, sabit bölüm başlıkları/metinleri/ID'leri ve bölüm başına sabit animationType atamalarıyla yerel deterministik plan üretir; SceneRegistry denetimi yapmaz. Aynı betiği tekrar kullanmak aynı video serisini verir.
- URL üretim dokümanına bu betiğin yasak olduğunu, gerçek URL sections/outcomes ile üretim yapılmasını, componentConfig/visualPayload ve SceneRegistry readiness kontrolünü ve eski taslakla çıktı karşılaştırmasını açıkça ekledim.
- Eski betiğe yalnız açık `--allow-legacy-turkistan-pilot` bayrağıyla çalışma koruması eklendi. Yeniden oluşan üç yerel Turkistan JSON kopyası silindi.
- Sahne kütüphanesi korunuyor. Serbest metin `visualDirection` renderer tarafından doğrudan hareket komutu olarak uygulanmıyor; gelecek planlarda gerçek hareket, renderer'ın tükettiği yapılandırılmış config/payload ile temsil edilmeli.
- Seri bölüm sayısı kuralı güncellendi: önce dolu alt konu başlıkları aday bölüm kabul edilir; yalnız kısa ve ilişkili bitişik başlıklar birleştirilir, 5 dakikayı aşanlar bölünür. Böylece 5 bağımsız alt konu otomatik olarak 3 bölüme indirgenmez.

## 2026-12-15 Önizlemede animasyon ve metin kusurları

- Kullanıcının paylaştığı karede başlık/metinlerde ham Markdown, sahne amacı ile içerik arasında uyumsuzluk ve metin kartlarına indirgenmiş özet görünümü vardı.
- URL içeriği üretilirken Markdown temizliği `cleanLessonText` ile hem kaynak metinde hem de kayıtlı proje önizlemesi normalizasyonunda uygulanıyor.
- AI planındaki öğrenme amacı, sahne başlığı/anlatımıyla örtüşmüyorsa sahneye özel amaç oluşturuluyor; eski kayıtlarda açıkça ilişkisiz amaç gizleniyor.
- AI planı artık başlangıç şablonunun `componentId`/`componentConfig` değerlerini sahneler arasında miras almıyor. SceneRegistry bileşeni yalnızca eşleşen sahneye atanıyor ve aynı özel bileşen tekrar kullanılmıyor.
- Renderer'ın `DynamicLessonScene` katmanı `compositionArchetype` üzerinden `NarrativeVisualWidgets` animasyonlarını çiziyor. Plan üretimi `visualType` değerini sahne düzenine deterministik bağlıyor: harita, zaman çizgisi, deney/bilim modeli, karşılaştırma, hikâye sahnesi ve özet kendi düzenini seçiyor.
- `npx tsc --noEmit` başarılı. Yeni MP4 render alınmadığından son görsel kalite render/önizlemede ayrıca kontrol edilmelidir.
