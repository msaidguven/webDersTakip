# Video Üretim Sonrası Kalite Kontrolü (QA) Kural Sayfası

**Dosya:** `docs/VIDEO_QUALITY_CHECKLIST.md`  
**Bağlı Ana Standart:** `docs/VIDEO_SYSTEM_RULES.md` (v2.2 — Hikâyeli, Hareketli ve Sinematik Anlatım Standardı)  
**Kapsam:** Tüm 16:9 ve 9:16 eğitim videoları (`app/src/video-preview/`)

Bu doküman, iki durumda **zorunlu** olarak uygulanır:
1. **Otomatik Üretim Sonrası Kontrol:** Yeni bir video (veya mevcut videoda büyük sahne güncellemesi) tamamlandıktan hemen sonra, kullanıcıya "bitti" demeden **önce** ajan bu kontrol listesini uygular; bulduğu hata ve eksikleri düzeltip tekrar doğrular.
2. **İsteğe Bağlı URL Taraması:** Kullanıcı bir video URL'si (ör. `/video-onizleme/<slug>`, konu sayfası URL'si `https://.../...` veya doğrudan `<slug>`) verip kalite kontrolü istediğinde ajan bu dokümandaki adımları birebir uygular ve net bir QA raporu sunar.

---

## 1. URL / Hedef Video Çözümleme

Kullanıcı bir URL veya slug verdiğinde ilgili video şu sırayla bulunur:
1. URL `/video-onizleme/<slug>` içeriyorsa `<slug>` alınır.
2. Konu URL'si verilmişse (`https://derstakip.net/...` veya `/5-sinif/...`) `app/src/video-preview/topicVideoRegistry.ts` içindeki `topicRoute` alanı üzerinden `slug` ve ilgili `data/` + `scenes/` dosyaları bulunur.
3. İlgili tüm dosyalar tespit edilir:
   - Proje verisi (`app/src/video-preview/data/...`)
   - Sahne bileşenleri (`app/src/video-preview/scenes/<slug>/...`)
   - Gerçek görsel varlıkları (`public/video-assets/<slug>/...`)

---

## 2. Aşama 1 — Otomatik Teknik & Statik Tarama

Hedef video için aşağıdaki komutlar çalıştırılır:

```bash
npm run validate:video -- --url "<url-veya-slug>"
npx tsc --noEmit
```

> Yerel geliştirme sunucusu (`localhost:3000`) zaten çalışıyorsa doğrudan, çalışmıyorsa geçici olarak arka planda `npm run dev` başlatılıp (kontrol biter bitmez bu geçici görev sonlandırılmak üzere) tek komutla çalıştırılır:
> ```bash
> npm run verify:video -- <slug>
> ```

**Sıfır Tolerans Hataları (ERROR varsa düzeltilmeden geçilmez):**
- `DEAD_CUE` / `CUE_OCCURRENCE` / `PAUSE_WITHOUT_CUE`: Seslendirme metninde karşılığı olmayan veya sırası bozuk cue ifadeleri.
- `EARLY_ANSWER_FALLBACK`: Soru/düşünme sahnelerinde seçenekler okunup `pauseAfterSec` bitmeden cevabın açılması.
- `THINK_TIMER_OVERLAP`: `ThinkTimer` ile açıklama metni veya alt bandın çakışması.
- `CAPTION_OVERLAP_RISK`: `VideoStageFrame` `caption` bandı (`top-[590px]`) kullanılırken içerik kutusunun `bottom-[<138px]` ile bunun altına inip kart–hap çakışması oluşturması.
- `ABSOLUTE_RELATIVE_CONFLICT`: Aynı HTML/React elementinde `absolute` ve `relative` Tailwind sınıflarının birlikte kullanılması.
- `MAP_CONTAINER_MISSING_RELATIVE`: `<EurasiaAtlasMap />` veya `<CenteredAtlasMap />` saran `<div>` kapsayıcısında `relative` (veya `absolute`) sınıfının unutulması (haritanın sütundan taşıp yanındaki kartları ezmesi).
- `MAP_LEFT_EDGE_ZOOM_RISK`: Anadolu gibi `24°E` sol sınırına yakın bölgelerde `CenteredAtlasMap` yerine ham `EurasiaAtlasMap` ile `cameraScale >= 1.8` yakınlaştırma yapılması (haritanın sol kenara sıkışması, etiketlerin üst üste binmesi veya kenarda boş mavi şerit kalması).
- `PHOTO_GRID_MISSING_MIN_H_0`: Fotoğraf/kart içeren gerilmiş grid kapsayıcılarında (`items-stretch` / `bottom-[` / `h-[`) `min-h-0 overflow-hidden` eksikliği (görsel yüksekliğinin kartı alt kenardan taşırması).
- `GRID_MISSING_ROW_CONSTRAINT`: Sabit yükseklikli/gerilmiş grid kapsayıcılarında `grid-rows-[minmax(0,1fr)]` eksikliği (CSS Grid satır yüksekliğinin içeriğe göre uzayıp alttaki `ThinkTimerPill` veya kart altını `overflow-hidden` ile kesmesi).
- `MISSING_SEQUENTIAL_REVEAL`: Yeni videolarda çoklu kart/grid sahnelerinde `CueReveal` veya koşullu `opacity` olmadan tüm kartların `t = 0`'da aynı anda gösterilmesi.
- `CUE_FLICKER_PATTERN`: `|| props.progress < 0.05` gibi geçici açılış koşuluyla ikincil kartın sahne başında 1 saniye görünüp kaybolması ve cue gelince tekrar görünmesi (yasaktır; öğe ya baştan kalıcı olur ya da yalnızca kendi cue'su geldiğinde monotonik açılır).
- `MEDIA_OR_DIAGRAM_MISSING`: Sahnede `<img>` / `MuseumPhotoCard`, `EurasiaAtlasMap` veya `<svg viewBox>` diyagramı olmadan yalnızca ikon + metin kutusu kullanılması (tarihî nesne/eser varsa Wikimedia'dan fotoğraf indirilir, soyut kavramlarda şematik diyagram eklenir).
- `CARD_MEDIA_MISSING`: Çoklu kart (`grid-cols-2..5`) içeren ve fotoğraf (`<img>` / `MuseumPhotoCard`) kullanan bir sahnede kart sayısından daha az `<img>` bulunması (ör. 3 kartlı sahnede 2 kartta fotoğraf varken 1 kartın görsel alanının boş kutu + ikon/hap ile geçiştirilmesi).
- `UNROUNDED_TRIG`: `Math.sin/cos/tan` sonucunun `.toFixed()` / `Math.round()` olmadan kullanılması (SSR hydration hatası riski).
- `IMAGE_DOUBLE_EXPOSURE_RISK`: Aynı kapsayıcıda farklı iki `<img>` fotoğrafının `clipPath` olmadan `absolute` + dinamik `opacity` ile üst üste bindirilerek yarı saydam hayalet görüntü (double-exposure) oluşturması.
- Canlı `verify:video` kontrolünde `svgTextOverlapScenes > 0` (SVG içi metin–metin çakışması `TEXT_TEXT_OVERLAP`, yabancı şekil–metin çakışması `SHAPE_TEXT_OVERLAP` veya metnin kendi hap kutusundan taşması `TEXT_EXCEEDS_PILL`), `captionOverlapScenes > 0`, `clippedOverflowScenes > 0` (aktif sahnede görünür içeriğin `overflow-hidden` ile dikey kesilmesi) veya `brokenImageScenes > 0` çıkması; ayrıca `verify:video` sonrası oluşan ekran görüntülerinden (`out/video-preview-qc/<slug>/`) harita/fotoğraf içeren sahnelerin ajan tarafından görsel olarak incelenmesi.

---

## 3. Aşama 2 — Görsel & Medya Kalite Kontrolü (Manuel + Statik İnceleme)

Otomatik scriptlerin tek başına yakalayamadığı **görsel tasarım ve içerik kalitesi** kuralları sahne dosyaları okunarak tek tek kontrol edilir:

### 3.1. Resim Eklenmesi Gerekirken SVG / İkon Hapı ile Geçiştirme & Anlamsal Uyum Kontrolü (KRİTİK)
- **Tarih, Coğrafya, Din Kültürü, Sosyal Bilgiler ve Kültür/Mimari sahneleri:** Balbal, kitabe, cami, medrese, kervansaray, tarihi eser, şahsiyet, coğrafi yapı veya somut günlük nesneler (matkap, merdiven, mutfak gereci vb.) **elle `<path>` / `<polygon>` SVG clipart olarak veya boş kutu + ikon/hap (`lucide-react` + etiket) olarak mı geçiştirilmiş?**
  - **Kural:** Hayır! Bu öğeler için internetten telifsiz / kamu malı (Wikimedia Commons vb. CC0 / Public Domain / CC-BY-SA) gerçek fotoğraf indirilip `public/video-assets/<slug>/` klasörüne konmalı ve kodda `videoAssetUrl('<slug>/...')` (`@/app/src/video-preview/videoAssetUrl`) ile gösterilmelidir. Taslak aşamasında R2'ye çöp yüklememek için görseller önce yerelde (`localhost:3000`) QA'dan geçirilir; **ancak kalite kontrolü 0 hata ile tamamlandıktan sonra** `npm run upload:video-assets -- <slug>` çalıştırılarak onaylı görseller R2'ye yüklenir (varsa yerelde silinen/değiştirilen eski görseller de R2'den otomatik temizlenir).
- **Çoklu Kartlarda Eşit Görsel & Başlık–Görsel Anlamsal Uyumu (KRİTİK):**
  - Çoklu kart (`grid-cols-2..5`) bulunan sahnelerde bir kartta fotoğraf varken diğer kartta fotoğraf eksik bırakılamaz (`CARD_MEDIA_MISSING` = **ERROR**).
  - Her karttaki fotoğrafın konusu, kartın başlığı ve alt metniyle **birebir uyuşmalıdır** (ör. *"Matkap Ödünç Verme"* kartında gerçekten matkap fotoğrafı, *"Merdiven Paylaşımı"* kartında gerçekten merdiven fotoğrafı bulunmalıdır; başlıkla ilgisiz genel "yardımlaşma/tarla" fotoğrafı konmuşsa **hata** sayılır ve uygun telifsiz görsel indirilerek değiştirilir).
- **Haritalar:** Yamuk elle çizilmiş `<path>` harita yerine projedeki `EurasiaAtlasMap` (`eurasiaGeoData.ts`) kullanılmış mı?
- **İkonlar:** Sıfırdan SVG ikonu çizmek yerine `lucide-react` kullanılmış mı?
- **Doğa / İnsan / Bina Clipart'ı:** Çadır, yurt, dağ, ağaç, hayvan, bulut gibi ilkel `<path>/<polygon>` SVG çizimleri varsa kaldırılmalı, gerçek görsel veya şematik/arayüz anlatımına geçilmelidir *(bilimsel deney, optik ışın yolu, hücre modeli, geometrik dönüşüm ve grafikler hariç)*.

### 3.2. Sahte Metin Çubuğu (`bar-placeholder`) Yasağı
- Kitabe, mektup, ferman, gazete, belge veya arayüz metni gösterilirken yatay siyah/gri çubuklar (`h-2`, `h-2.5 rounded-full bg-slate-...` veya SVG `<rect>` satırları) ile sahte metin satırı yapılmış mı?
  - **Kural:** Yasaktır; yerine gerçek okunabilir metin veya kısa tarihî alıntı konur.

### 3.3. İlk Kare (`t = 0`), Sıralı Gösterim ve Opaklık / Kontrast Kontrolü
- Video oynatılmadan önceki ilk karede (`progress = 0`) ana odak (ilk kart, sol/merkez görsel, diyagram veya açılış sahnesi) her zaman tam net ve tam opak (`opacity: 1`) görünmelidir — ilk kart veya ana görsel `opacity-80` gibi ara değerlerle soluk bekletilmez; dış çerçevesi boş bırakılmış beyaz kutu olmamalıdır.
- **Sıralı Bilgi / Kart / Görsel Gösterimi (KRİTİK — Odak Dağılması Yasağı):** Sahnelerde sağdaki (veya ikincil) tüm bilgi kartları, sonuç kutuları, adım listeleri ve sonradan anlatılan resimler **`t = 0`'da hepsi birden gösteriliyor mu?**
  - **Kural:** Hayır! `t = 0`'da yalnızca ana görsel odak (ilk kart, harita, ana eser fotoğrafı veya temel diyagram) `opacity: 1` ile görünür. Sağdaki bilgi kartları, maddeler ve sonuç kutuları seslendirme sırası gelmeden baştan açılmaz; `hasReachedCue` / `cueProgress` / `cueStage` ile **ses hangisini okuyorsa o anda** yumuşakça (`opacity: 0 → 1` + `translateY`) sırayla ekrana gelir.
  - **Karşılaştırma / Öncesi-Sonrası (`before-after`) İstisnası:** Ortada dönüşüm oku (`→`) bulunan karşılaştırma sahnelerinde sağ tarafın boş kalmaması için sıradaki hedef görsel sırası gelene kadar soluk önizleme (`opacity-30`) olarak durup kendi cue'sunda `opacity-100`'e geçebilir.
- Tarih, sosyal bilgiler, kültür, matematik veya arşiv sahnelerinde yasaklı koyu blok (`bg-slate-900` / koyu lacivert tam arka plan) kullanılmış mı? *(Yalnızca optik/uzay gibi fiziksel karanlık deney pencerelerinde izin verilir.)*
- Açık zemin üzerinde beyaz, düşük opaklıklı (`opacity < 0.65`) veya açık pastel (`#7dd3fc`, `#bfdbfe`, `text-slate-300` vb.) okunmayan metin var mı?

### 3.4. Görsel Sığdırma, Çerçeve Doluluğu, Taşma ve Kırpma Kontrolü (KRİTİK)
- **Yarım Kalan / Boş Şeritli Resimler, Ayrık Kartlar & Çerçeve Taşması Yasağı:**
  - `<img>` kendi çerçevesini dengeli şekilde doldurmalı; fotoğrafın üstünde, altında veya yanında garip boş şeritler/yarım kalmış görünüm olmamalı, aynı şekilde fotoğraf kartın ya da ekranın dışına taşmamalıdır.
  - **En-Boy Oranı (Aspect Ratio) Uyumu & Bütüncül Hizalama:** Yatay bir kart/çerçeve alanına dar dikey bir fotoğraf sıkıştırılmaz (veya tam tersi). Dikey eser fotoğrafı kullanılacaksa çerçeve dikey orana göre (`col-span-4`/`5` + yanında bilgi/alıntı sütunu) tasarlanır; yan sütundaki kartlar `justify-between` ile birbirinden kopuk bırakılmayıp **`justify-center gap-4`** ile dengeli gruplanır. Yatay alan gerekiyorsa **webden telifsiz / serbest lisanslı (Wikimedia Commons, Unsplash, Pexels vb. CC0 / Public Domain / CC-BY) uygun en-boy oranında yeni bir görsel** bulunup `public/video-assets/<slug>/` altına yüklenerek değiştirilir.
- `<img>` kullanılan kartlarda taşmayı önlemek için `min-h-0 overflow-hidden` ve görsel çerçevesinde sabit yükseklik (`h-[260px]–h-[290px] shrink-0` veya `aspect-*`) var mı?
- Tarihi eser, anıt, yazıt, tablo ve mimari fotoğraflarında eserin üstünü/yanını kesen `object-cover` yerine **`object-contain`** kullanılmış mı? (Ancak `object-contain` kullanıldığında da çerçeve oranı görselin oranıyla uyumlu tutulur; etrafında devasa boş çerçeve bırakılmaz.)
- **Fotoğraf Üstü Etiket / Rozet Yasağı:** Fotoğraf kartlarında kategori/kimlik etiketleri (`badge`) `absolute` ile fotoğrafın üzerine bindirilmiş mi? **Yasaktır** (portre/eser detayını kapatır); etiket fotoğraf çerçevesinin üstüne (kart başlık alanına) veya alt bilgi bandına alınmalıdır.
- Tam alan harita ve arka plan SVG'lerinde boş şerit/yarım görünüm oluşmaması için **`preserveAspectRatio="xMidYMid slice"`** kullanılmış mı?

### 3.5. Güvenli Yerleşim Bölgesi (`1280×720`), Kart Taşması ve Çakışma
- **`bottom-[144px]` Sınırı:** `VideoStageFrame` `caption` (`top-[590px]`) kullanılan sahnelerde ana içerik alanı `top-[134px]` – `bottom-[144px]` (`y <= 576`) aralığında tutulur; `bottom-[106px]` / `bottom-[112px]` ile `caption` hapının altına girmek yasaktır.
- **Sabit Yükseklikli Kart Taşması:** `h-[400px]` vb. sabit yükseklikli HTML kartlarında iç satırlar/rozetler kart dışına taşmamalı; kartta `overflow-hidden` ve iç boşluklarda (`space-y`, `py`) taşma payı bulunmalıdır.
- `y >= 635` alt altyazı güvenlik bölgesine kart, sayaç veya ana metin giriyor mu?
- SVG diyagramlarda metin etiketleri kenar çizgilerinin (`stroke`), başka metinlerin veya hareketli/yabancı şekillerin üzerine biniyor mu; hap/rozet kutuları içindeki metinden dar kalarak taşma yapıyor mu (`svgTextOverlapScenes = 0`)?

---

## 4. Aşama 3 — Pedagojik & Hareket Kalitesi Kontrolü

1. **Tek Ekran = Tek Bilgi:** Bir sahnede 2–3 bağımsız alt konu aynı anda sıkıştırılmış mı? Gerekiyorsa sahneler ayrılmalı.
2. **Gerçek Görsel Dönüşüm & Hareket:** Sahne yalnızca `opacity` ile açılan statik PowerPoint kutularından mı ibaret? *"Bu sahnede fiziksel olarak ne hareket ediyor/dönüşüyor?"* sorusunun somut bir cevabı olmalı.
3. **Sabit `progress` Bölme Yasağı:** `progress < 0.30`, `Math.floor(progress * 6)` gibi tahminî zamanlama kalmış mı? Hepsi `cueStage`, `hasReachedCue`, `cueProgress` ile seslendirmeye bağlı olmalı.
4. **Açılış (İlk 10–20 Saniye — Merak Kancası):** *"Merhaba arkadaşlar / Bugün ... öğreneceğiz"* gibi yasak açılışlar veya ilk saniyelerde uzun tanım/kavram listesi var mı? Video bir problem, ilginç olay veya merak sorusuyla (*"Acaba bunun cevabı ne?"*) açılıp ilk 3 saniyede şık ve yüksek kontrastlı görünüyor mu?
5. **Hikâyeli / Keşif Odaklı Anlatım & Görsel Çeşitlilik:** Konunun doğasına uygun bir keşif/hikâye akışı (Merak → Keşif → Görselleştirme → Çözüm → Pekiştirme) kurulmuş mu? Video boyunca aynı dikdörtgen/kart/formül düzeni tekrarlanıyor mu? Kamera hareketleri (`zoom-in`, `zoom-out`, `pan`, `tracking`, `parallax`, `scene-reveal`) ve sahne geçişleri (`transition`) tekdüze `crossfade` yerine anlatımı destekleyecek şekilde çeşitlendirilmiş mi?
6. **Bilimsel / Akademik Doğruluk & Yaş Düzeyine Uygun Örnekler:** MEB kazanımıyla çelişen, eksik veya yanlış bilgi var mı? Sahneler arası seslendirme (`narrationSegments`) ile ekrandaki veriler tutarlı mı? Günlük yaşam örnekleri yetişkin dünyasından (matkap, merdiven, ev tamiri vb.) değil, **öğrencinin kendi okul/sınıf/arkadaşlık dünyasından** (kalem/silgi, ders notu, zorda kalan arkadaşa destek vb.) mı seçilmiş?
7. **Açıklanmayan Görsel / Madde Denetimi (Mayer İlkeleri):** Videodaki tüm sahnelerde ekrana konan her resim, tarihî eser, harita noktası, şema ve her madde seslendirmede tek tek açıklanıyor mu? Sesin değinmediği öğe ekranda bırakılmamış olmalı; ekranda kısa/özlü ifade (3–7 kelime), seste ise kelime kelime tekrar etmeyen detaylı öğretmen açıklaması bulunmalıdır.
8. **İlk Cümle–Görsel Eşzamanlılığı & Erken Etiket Kontrolü:** Seslendirme aynı cümlede birden fazla öğeyi sayıyorsa (ör. *"katı, sıvı ve gaz"*), her öğe **kendi kelimesi söylendiği anda** açılıyor mu? Ekranın 2/3'ü boş kalacak şekilde diğer kartlar sonraki cümlelere ertelenmiş mi? Kart başlıklarında henüz seslendirilmemiş bir dönüşüm/sonuç etiketi erkenden gösteriliyor mu?

---

## 5. Seslendirme ve Render Sınırı

- Ajan **TTS seslendirmesi (`npm run tts:video`) veya MP4/WebM render yapmaz** (kullanıcı açıkça istemedikçe).
- Aşama 1–3 kalite kontrolleri **0 hata** ile geçildikten sonra (TTS ve MP4 öncesinde) **`npm run mark:video-ready -- --slug <slug>`** çalıştırılarak `topic_contents.has_local_video = true` yapılır; böylece push öncesi canlı admin anasayfasında **"Video hazır (push bekliyor)"** rozeti görünür.
- Aşama 1–3 kalite kontrolleri **0 hata** ile geçildikten sonra video canlı önizleme (`/video-onizleme/<slug>`) olarak teslim edilir; seslendirme kullanıcı tarafından tarayıcıdaki **"Tümünü Seslendir"** butonuyla yapılır.

---

## 6. Düzeltme ve Raporlama Protokolü

Tarama sonunda ajan şu adımları uygular:
1. Bulunan **ERROR** ve **WARN** maddelerini sahne ID ve dosya/satır referansıyla listeler.
2. **Yeni video üretimi sonrasıysa:** Kullanıcıdan onay beklemeden tüm teknik, görsel (eksik fotoğraf varsa `public/video-assets/<slug>/` altına telifsiz gerçek fotoğraf indirerek) ve senkron hatalarını düzeltir; ardından `npm run validate:video` ve `npx tsc --noEmit` (ve varsa `verify:video`) çalıştırıp **0 hata** ile teslim eder.
3. **Mevcut video URL'si taramasıysa:** Önce net QA raporunu (Geçti / Düzeltilmeli maddeleriyle) sunar; kullanıcı "düzelt" dediğinde veya doğrudan düzeltme talep etmişse tüm bulguları giderip tekrar doğrular.
