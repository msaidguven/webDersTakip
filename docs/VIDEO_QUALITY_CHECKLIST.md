# Video Üretim Sonrası Kalite Kontrolü (QA) Kural Sayfası

**Dosya:** `docs/VIDEO_QUALITY_CHECKLIST.md`  
**Bağlı Ana Standart:** `docs/VIDEO_SYSTEM_RULES.md` (v2.1)  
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

> Yerel geliştirme sunucusu (`localhost:3000`) çalışıyorsa veya canlı tarayıcı doğrulaması gerekiyorsa ek olarak tek komutla çalıştırılır:
> ```bash
> npm run verify:video -- <slug>
> ```

**Sıfır Tolerans Hataları (ERROR varsa düzeltilmeden geçilmez):**
- `DEAD_CUE` / `CUE_OCCURRENCE` / `PAUSE_WITHOUT_CUE`: Seslendirme metninde karşılığı olmayan veya sırası bozuk cue ifadeleri.
- `EARLY_ANSWER_FALLBACK`: Soru/düşünme sahnelerinde seçenekler okunup `pauseAfterSec` bitmeden cevabın açılması.
- `THINK_TIMER_OVERLAP`: `ThinkTimer` ile açıklama metni veya alt bandın çakışması.
- `CAPTION_OVERLAP_RISK`: `VideoStageFrame` `caption` bandı (`top-[590px]`) kullanılırken içerik kutusunun `bottom-[<138px]` ile bunun altına inip kart–hap çakışması oluşturması.
- `ABSOLUTE_RELATIVE_CONFLICT`: Aynı HTML/React elementinde `absolute` ve `relative` Tailwind sınıflarının birlikte kullanılması.
- `UNROUNDED_TRIG`: `Math.sin/cos/tan` sonucunun `.toFixed()` / `Math.round()` olmadan kullanılması (SSR hydration hatası riski).
- Canlı `verify:video` kontrolünde `captionOverlapScenes > 0` veya `brokenImageScenes > 0` çıkması.

---

## 3. Aşama 2 — Görsel & Medya Kalite Kontrolü (Manuel + Statik İnceleme)

Otomatik scriptlerin tek başına yakalayamadığı **görsel tasarım ve içerik kalitesi** kuralları sahne dosyaları okunarak tek tek kontrol edilir:

### 3.1. Resim Eklenmesi Gerekirken SVG ile Geçiştirme Kontrolü (KRİTİK)
- **Tarih, Coğrafya, Din Kültürü, Sosyal Bilgiler ve Kültür/Mimari sahneleri:** Balbal, kitabe, cami, medrese, kervansaray, tarihi eser, şahsiyet, coğrafi yapı vb. gerçek dünya varlıkları **elle `<path>` / `<polygon>` SVG clipart olarak çizilmiş mi?**
  - **Kural:** Hayır! Bu öğeler için internetten telifsiz / kamu malı (Wikimedia Commons vb. CC0 / Public Domain / CC-BY-SA) gerçek fotoğraf indirilip `public/video-assets/<slug>/` klasörüne konmalı ve `<img src="/video-assets/<slug>/..." />` ile gösterilmelidir.
- **Haritalar:** Yamuk elle çizilmiş `<path>` harita yerine projedeki `EurasiaAtlasMap` (`eurasiaGeoData.ts`) kullanılmış mı?
- **İkonlar:** Sıfırdan SVG ikonu çizmek yerine `lucide-react` kullanılmış mı?
- **Doğa / İnsan / Bina Clipart'ı:** Çadır, yurt, dağ, ağaç, hayvan, bulut gibi ilkel `<path>/<polygon>` SVG çizimleri varsa kaldırılmalı, gerçek görsel veya şematik/arayüz anlatımına geçilmelidir *(bilimsel deney, optik ışın yolu, hücre modeli, geometrik dönüşüm ve grafikler hariç)*.

### 3.2. Sahte Metin Çubuğu (`bar-placeholder`) Yasağı
- Kitabe, mektup, ferman, gazete, belge veya arayüz metni gösterilirken yatay siyah/gri çubuklar (`h-2`, `h-2.5 rounded-full bg-slate-...` veya SVG `<rect>` satırları) ile sahte metin satırı yapılmış mı?
  - **Kural:** Yasaktır; yerine gerçek okunabilir metin veya kısa tarihî alıntı konur.

### 3.3. İlk Kare (`t = 0`) ve Opaklık / Kontrast Kontrolü
- Video oynatılmadan önceki ilk karede (`progress = 0`) ana kartlar, diyagram halkaları veya zaman çizelgesi rozetleri `opacity: 0` ya da `opacity < 0.75` ile gizlenip boş beyaz kutu bırakıyor mu? *(Sadece soru cevapları ve sonradan çizilen ok/yol animasyonları gizlenebilir.)*
- Tarih, sosyal bilgiler, kültür, matematik veya arşiv sahnelerinde yasaklı koyu blok (`bg-slate-900` / koyu lacivert tam arka plan) kullanılmış mı? *(Yalnızca optik/uzay gibi fiziksel karanlık deney pencerelerinde izin verilir.)*
- Açık zemin üzerinde beyaz, düşük opaklıklı (`opacity < 0.65`) veya açık pastel (`#7dd3fc`, `#bfdbfe`, `text-slate-300` vb.) okunmayan metin var mı?

### 3.4. Görsel Sığdırma, Çerçeve Doluluğu, Taşma ve Kırpma Kontrolü (KRİTİK)
- **Yarım Kalan / Boş Şeritli Resimler & Çerçeve Taşması Yasağı:**
  - `<img>` kendi çerçevesini dengeli şekilde doldurmalı; fotoğrafın üstünde, altında veya yanında garip boş şeritler/yarım kalmış görünüm olmamalı, aynı şekilde fotoğraf kartın ya da ekranın dışına taşmamalıdır.
  - **En-Boy Oranı (Aspect Ratio) Uyumu:** Yatay bir kart/çerçeve alanına dar dikey bir fotoğraf sıkıştırılmaz (veya tam tersi). Dikey eser fotoğrafı kullanılacaksa çerçeve dikey orana göre (`aspect-[3/4]` + yanında bilgi/alıntı sütunu) tasarlanır; yatay alan gerekiyorsa **webden telifsiz / serbest lisanslı (Wikimedia Commons, Unsplash, Pexels vb. CC0 / Public Domain / CC-BY) uygun en-boy oranında yeni bir görsel** bulunup `public/video-assets/<slug>/` altına yüklenerek değiştirilir.
- `<img>` kullanılan kartlarda taşmayı önlemek için `min-h-0 overflow-hidden` ve görsel çerçevesinde sabit yükseklik (`h-[260px]–h-[290px] shrink-0` veya `aspect-*`) var mı?
- Tarihi eser, anıt, yazıt, tablo ve mimari fotoğraflarında eserin üstünü/yanını kesen `object-cover` yerine **`object-contain`** kullanılmış mı? (Ancak `object-contain` kullanıldığında da çerçeve oranı görselin oranıyla uyumlu tutulur; etrafında devasa boş çerçeve bırakılmaz.)
- Tam alan harita ve arka plan SVG'lerinde boş şerit/yarım görünüm oluşmaması için **`preserveAspectRatio="xMidYMid slice"`** kullanılmış mı?

### 3.5. Güvenli Yerleşim Bölgesi (`1280×720`), Kart Taşması ve Çakışma
- **`bottom-[144px]` Sınırı:** `VideoStageFrame` `caption` (`top-[590px]`) kullanılan sahnelerde ana içerik alanı `top-[134px]` – `bottom-[144px]` (`y <= 576`) aralığında tutulur; `bottom-[106px]` / `bottom-[112px]` ile `caption` hapının altına girmek yasaktır.
- **Sabit Yükseklikli Kart Taşması:** `h-[400px]` vb. sabit yükseklikli HTML kartlarında iç satırlar/rozetler kart dışına taşmamalı; kartta `overflow-hidden` ve iç boşluklarda (`space-y`, `py`) taşma payı bulunmalıdır.
- `y >= 635` alt altyazı güvenlik bölgesine kart, sayaç veya ana metin giriyor mu?
- SVG diyagramlarda metin etiketleri kenar çizgilerinin (`stroke`) üzerine biniyor mu?

---

## 4. Aşama 3 — Pedagojik & Hareket Kalitesi Kontrolü

1. **Tek Ekran = Tek Bilgi:** Bir sahnede 2–3 bağımsız alt konu aynı anda sıkıştırılmış mı? Gerekiyorsa sahneler ayrılmalı.
2. **Gerçek Görsel Dönüşüm & Hareket:** Sahne yalnızca `opacity` ile açılan statik PowerPoint kutularından mı ibaret? *"Bu sahnede fiziksel olarak ne hareket ediyor/dönüşüyor?"* sorusunun somut bir cevabı olmalı.
3. **Sabit `progress` Bölme Yasağı:** `progress < 0.30`, `Math.floor(progress * 6)` gibi tahminî zamanlama kalmış mı? Hepsi `cueStage`, `hasReachedCue`, `cueProgress` ile seslendirmeye bağlı olmalı.
4. **Açılış (İlk 5 Saniye):** *"Merhaba arkadaşlar / Bugün ... öğreneceğiz"* gibi yasak açılışlar var mı? İlk 3 saniye şık ve yüksek kontrastlı olmalı (kötü/bozuk örnek ile başlamamalı).
5. **Bilimsel / Akademik Doğruluk:** MEB kazanımıyla çelişen, eksik veya yanlış bilgi var mı? Sahneler arası seslendirme (`narrationSegments`) ile ekrandaki veriler tutarlı mı?

---

## 5. Aşama 4 — Azure TTS ile Zorunlu Seslendirme (Teslim Ön Koşulu)

Yeni bir video oluşturulduktan veya sahne metinleri (`narrationScript` / `narrationSegments`) güncellendikten sonra, Aşama 1–3 kalite kontrolleri 0 hata ile geçilse bile **tüm sahneler Azure TTS ile seslendirilmeden video "hazır" sayılmaz**:
1. Varsayılan Azure sesiyle (proje `defaultVoice` veya `tr-TR-Grant:MAI-Voice-2.1`) tüm sahneler tek komutla seslendirilir ve cache/R2'ye yazılır:
   ```bash
   npm run tts:video -- --url "<url-veya-slug>"
   ```
2. Her sahnenin ses üretiminin hatasız tamamlandığı (`durationSec > 0`, eksik/hatalı sahne `0`) ve seslendirme sonrası senkronun bozulmadığı doğrulanır.
3. Ancak tüm sahneler Azure ile seslendirildikten sonra kullanıcıya **"hazır"** raporu verilir.

---

## 6. Düzeltme ve Raporlama Protokolü

Tarama sonunda ajan şu adımları uygular:
1. Bulunan **ERROR** ve **WARN** maddelerini sahne ID ve dosya/satır referansıyla listeler.
2. **Yeni video üretimi sonrasıysa:** Kullanıcıdan onay beklemeden tüm teknik, görsel (eksik fotoğraf varsa `public/video-assets/<slug>/` altına telifsiz gerçek fotoğraf indirerek) ve senkron hatalarını düzeltir; ardından `npm run validate:video` ve `npx tsc --noEmit` (ve varsa `verify:video`) çalıştırıp **0 hata** ile teslim eder.
3. **Mevcut video URL'si taramasıysa:** Önce net QA raporunu (Geçti / Düzeltilmeli maddeleriyle) sunar; kullanıcı "düzelt" dediğinde veya doğrudan düzeltme talep etmişse tüm bulguları giderip tekrar doğrular.
