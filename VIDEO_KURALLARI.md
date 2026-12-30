# VIDEO_KURALLARI.md

Bu dosya, **DersTakip.net** projesi için **yeni video üretim sisteminin tek bağlayıcı kural kaynağıdır**. Eski üretim sisteminin kuralları, promptları ve şablonları arşivlenmiştir (`docs/arsiv-eski-video/`); yeni videolar eski sistemden kod, tasarım, tema veya kural almaz.

---

## 1. Girdi Bilgileri

Her yeni video için aşağıdaki girdiler eksiksiz verilir:

- **Sınıf** (ör. `6. Sınıf`)
- **Ders** (ör. `Bilişim Teknolojileri ve Yazılım`)
- **Konu** (tam konu başlığı)
- **Kazanım** (ilgili kazanım kodu ve metni)
- **İçerik** (ders metni, alt başlıklar, örnekler, varsa etkinlik/soru bilgisi)
- **Slug** (benzersiz video kimliği; önizleme adresi `/video-onizleme/<slug>`)

---

## 2. Önce Görsel Fikir ve Sahne Planı

- Koda geçmeden **önce** konuya özgü görsel bir fikir (metafor, dünya, renk dili, görsel akış) ve sahne planı hazırlanır.
- Eski videoların teması, renk paleti, sahne iskeleti ve yerleşimi **kopyalanmaz**.
- Her videonun kendi klasörü (`app/src/videos/<slug>/`), kendi tasarımı, kendi sahne bileşenleri ve kendi animasyonları olur.
- Ortak kısımdan yalnızca şunlar kullanılır: oynatıcı kabuğu, altyazı alanı, bölüm gezintisi, ilerleme çubuğu, Azure seslendirme/gerçek süre uyumu ve yayınlama altyapısı (`app/src/video-core/`).

---

## 3. Slayt Değil Animasyon

- Sahne bir sunum slaytı gibi sabit kutulardan oluşmaz; kavramlar **hareketle** anlatılır.
- Nesneler anlamlı şekilde **dönüşür**, birleşir, ayrılır, iz bırakır veya durum değiştirir.
- **Kamera** anlatımın odağına göre anlamlı hareket eder (yaklaşma, kayma, takip, genişleme).
- Dekoratif/anlamsız titreşim ve süs animasyonu eklenmez; her hareket öğrenmeye hizmet eder.

---

## 4. Bölüm Yapısı, Giriş/Kapanış ve Geçiş Kartları

- Her video şu tam akışla kurgulanır:
  1. **Giriş (`intro`):** Sınıf/ders rozeti, konu başlığı, bölüm yol haritası ve karşılama anlatımı içeren tam ekran animasyonlu açılış.
  2. **3–6 numaralı bölüm** — her bölüm başlamadan önce bölüm numarası, başlığı, kısa alt başlığı ve tanıtım cümlesi + kısa nefes aralığı (`pauseAfterSec: 0.8`) içeren **tam ekran bölüm geçiş kartı (`bumper`)** zorunludur; alt konular arasında bilgilendirmesiz ani geçiş yapılmaz.
  3. **Her bölümün sonunda:**
     - Kısa bir **bölüm özeti**,
     - Konuyu yoklayan **bir soru**,
     - Cevap açılmadan önce **4 saniye düşünme süresi** bulunur.
     - Cevap, seçenekler/soru okunup 4 saniyelik düşünme süresi tamamlanmadan asla açılmaz.
  4. **Kapanış / Sonuç (`outro`):** Tüm konuyu birbirine bağlayan özet zinciri ve kapanış cümlesi içeren tam ekran sonuç sahnesi.
- Giriş, geçiş kartı ve kapanış sahneleri tam ekran çizilir; sol metin sütunu veya üst bölüm bandı bunların üzerine çizilmez.
- Ekranda net bir **bölümlü ilerleme çubuğu** ve bölüm gezintisi (`VideoLessonPlayer`) bulunur.

---

## 5. İçerik Doğruluğu ve Kapsam Şeffaflığı

- Verilen konu ve kazanım içeriği **eksiksiz** işlenir.
- Kaynakta olmayan **uydurma bilgi, tarih, veri veya örnek** eklenmez.
- Girdideki **Kazanım** listesinde yer alıp **İçerik** metninde karşılığı bulunmayan başlıklar varsa sessizce atlanmaz; teslim mesajında kullanıcıya açıkça bildirilir.
- Gerçek görünümü bilinmeyen kişi/eser/olay çizimleri açıkça **temsilî** olarak belirtilir.

---

## 6. Süre Hesabı ve Ses Senkronu

- Sabit bir video süresi hedefi yoktur.
- Tahmini süre, anlatım metninden hesaplanır: **dakikada yaklaşık 120 kelime + düşünme/geçiş araları**.
- Sahne süreleri ve animasyon geçişleri **anlatım cümlelerine** bağlanır; Azure sesi oluşturulduğunda ise **gerçek ses süresine** otomatik uyum sağlar.

---

## 7. Ekran Düzeni, Metin Sığma ve Okunabilirlik

- **Yazı görselin üstüne gelmez**; metin ve görsel alanları net biçimde ayrılır, etiket/kutular eksen çizgileri ve kart kenarlarıyla çakışmaz.
- Bir sahnede en fazla **1 başlık + 3 kısa madde** yer alır (metin duvarı yapılmaz).
- **Taşma ve kesilme yasağı (SVG / `<foreignObject>`):** Uzun madde, özet, soru ve açıklama metinleri tek satır `<text>` içine yazılmaz; satır kırabilen `<foreignObject>` (veya CSS wrap) kullanılır, yeterli yükseklik ve sağ iç boşluk (`paddingRight`) bırakılır.
- **Altyazı alanı sahneden ayrı** tutulur; görselleri, butonları veya özet/soru alanlarını örtmez.
- **İlk kare (`t = 0`):** Boş, bozuk veya aşırı düşük opaklıkta silik görünmez; ana başlık ve görsel düğümler ilk anda net okunur.
- **Tek ekrana sığma:** Oynatıcı sahnesi `1280×720` masaüstü ekranında altyazı ve kontrol çubuğuyla birlikte tek ekrana sığar (`max-height: 70vh`). Duraklatılmışken görünen **Play** butonu başlıkları veya soru açıklamalarını örtmez (sağ alt köşede tutulur).

---

## 8. Görsel Türleri ve Telif

- Simgeler ve teknik/kavramsal şemalar temiz **SVG** ile çizilir.
- **Tarih, kültür ve coğrafya** konularında izinli/telifsiz **gerçek fotoğraf** ve **doğru harita** kullanılır.
- Fotoğrafların kaynağı kaydedilir; izinsiz veya kaynağı belirsiz görsel kullanılmaz.

---

## 9. Ses, Telaffuz ve Üretim Sınırı

Video hazırlanırken ajan tarafından:

- **Ses üretilmez** (Azure TTS tetiklenmez),
- **MP4 / WebM render edilmez**,
- **Video otomatik yayınlanmaz.**

Ses seçimi/oluşturma ve yayına alma işlemi kullanıcı tarafından **`/video-onizleme/<slug>`** sayfasından yapılır.

### Teknik TTS ve Telaffuz Zorunlulukları

- Tüm yeni videolar `app/src/video-core/ttsClient.ts` ve `/api/video-preview/tts` hattını (varsayılan doğal Azure HD ses, `-12%` hız ve `buildPreviewTtsHashPayload`) kullanır.
- `/api/video-preview/tts` çağrılarında **`sceneId` alanı zorunludur** (`${slug}-${sentence.id}`).
- Yeni bir videonun anlatım metnindeki büyük harfli kısaltmalar (ör. `ATP`, `ADP`, `DNA`, `ETS`, `PCR`) üretimden önce **`app/studio/tts/pronunciationLexicon.ts`** içinde kontrol edilir; Türkçe okunuşu eksik olanlar ekran/altyazı yazımını bozmadan SSML kurallarına (`a te pe`, `a de pe`, `de ne a` vb.) eklenir.

---

## 10. Teslim Öncesi Görsel Kontrol

Teslimden önce `/video-onizleme/<slug>` sayfası:

- **Masaüstü** (ör. `1280×720`) ve
- **Mobil** (ör. `390×844`)

ekran boyutlarında açılarak ekran görüntüleriyle kontrol edilir (taşma, çakışma, kesilme, altyazı/görsel ayrımı, konsol hatası yok).

---

## 11. Ortak Oynatıcı, Konu Bazında Geçiş ve Yayın Kuralı

- Eski videolar, yeni sürümleri yayınlanana kadar aynen izlenebilir; eski dosyalar ve veritabanı kayıtları silinmez.
- Yeni videolar **`app/src/videos/registry.ts`** içine eklendiğinde ve **`status = 'published'`** yapıldığında hiçbir konu sayfasında ayrıca ayar yapmadan `DersClientV1.tsx` → `PublishedNewVideoInline` → `VideoLessonPlayer` üzerinden otomatik devreye girer (koyu alt kontrol güvertesi, bölümlü sürüklenebilir zaman çizelgesi, sol menü **"Video ders"** butonu + `playSignal` otomatik başlatma, **İçindekiler** bağlantısı).
- Yeni video **taslak** (`status = 'draft'`) durumundaysa öğrencilere gösterilmez; konunun eski videosu oynamaya devam eder.
