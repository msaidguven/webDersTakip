# VIDEO_KURALLARI.md

Bu dosya, **DersTakip.net** projesi için **yeni video üretim sisteminin tek bağlayıcı kural kaynağıdır**. Eski üretim sisteminin kuralları, promptları ve şablonları arşivlenmiştir (`docs/arsiv-eski-video/`); yeni videolar eski sistemden kod, tasarım, tema veya kural almaz.

> **Temel İlke:** Bu kurallar yaratıcılığı kısıtlayıp videoları tek tip şablona sokmak için **değil**; **ekrandan taşmayı, yazı-görsel çakışmasını, ses kaymasını ve sistem dağınıklığını önlemek** içindir. Görsel yönetmenlikte özgür, teknik/pedagojik sigortalarda sıkı olunur.

---

## BÖLÜM A — YARATICI YÖNETMENLİK (FİLM KALİTESİ)

### 1. Yönetmenlik Kimliği ve Hedef Çıta

- Bu çalışma hareketli bir ders sunumu değil; öğrencinin izleyerek, karşılaştırarak ve **görsel olaylar** üzerinden keşfederek öğrendiği **profesyonel bir animasyonlu eğitim filmidir**.
- Hedef yaş grubuna (5–12. sınıf) uygun, modern, katmanlı ve derinlikli motion graphics estetiği kurulur; bebeksi veya kaba/ucuz görünmez.

### 2. Koda Geçmeden Önce: Görsel Dünya ve Sahne Senaryosu

- Koda geçmeden **önce** konuya özgü yaratıcı bir görsel konsept (metafor, dünya, renk dili, hikâye yayı) ve sahne sahne **görsel olay + dönüşüm senaryosu** hazırlanır.
- Her sahnenin kendine özgü görsel karakteri olur; eski videoların teması, renk paleti, sahne iskeleti ve yerleşimi **kopyalanmaz**.
- Her videonun kendi klasörü (`app/src/videos/<slug>/`), kendi tasarımı, kendi sahne bileşenleri ve kendi animasyonları olur.

### 3. Anti-Slayt ve Boş Kutu Diyagram Yasağı (Somut İllüstrasyon Zorunluluğu)

Aşağıdaki "slayt / boş kutu kaçış yolları" **kesinlikle kabul edilmez**:

- Sadece başlık, ikon, kart ve açıklama kutularını sırayla ekrana getirmek.
- **Boş kutu diyagramı:** İçinde yalnızca yazı olan iki dikdörtgen kutu + arasına bir kesikli çizgi koyup ekranın çoğunu boş bırakmak (ör. gerçek laptop/modem/Wi-Fi dalgası çizmek yerine sadece "Laptop" ve "Modem" yazılı iki kutu koymak).
- Her sahneyi sabit **"sol 3 maddeli beyaz kutu + sağda SVG"** kalıbına hapsetmek.
- Kişi/kavram/örnek listelerini yan yana dizilmiş **biyografi kartlarına** veya **ikon ızgarasına** çevirmek.
- Nesneleri yalnızca hafifçe döndürmek/nabız attırmak gibi dekoratif CSS/SVG süsleriyle yetinmek.

Bunun yerine:

- **Tek Seferde Kalite Sigortası (Sıkıştırma Yasağı ve Referans Çıta):**
  - Birden fazla bölümü tek dosyaya sıkıştırmak (`Chapter1And2Scenes.tsx`, `Chapter3To5Scenes.tsx` gibi) **yasaktır**; her içerik bölümü kendi ayrı dosyasında (`Chapter1Scenes.tsx`, `Chapter2Scenes.tsx`, ...) geliştirilir.
  - Koda geçmeden önce **görsel yoğunluk, katman derinliği ve yerleşim çıtası** olarak `app/src/videos/fotosentez/components/Chapter1Scenes.tsx` referans alınır *(teması/renkleri kopyalanmaz, yalnızca çizim kalitesi çıtası olarak kullanılır)*.
  - Sağ/sol bilgi veya formül kartı kullanılan sahnelerde diyagram alanı kartın sol kenarından en az `36px` içeride bitirilir; hiçbir ok, etiket veya yük küresi yan kartın arkasına/altına taşmaz.
- **Her sahnede somut, çok katmanlı görsel nesne/illüstrasyon zorunludur:** Kavramın gerçek fiziksel veya bilimsel nesnesi (ör. antenli modem/router, dizüstü bilgisayar, Wi-Fi dalgaları, fiber kablo, veri paketi, deney düzeneği, organel kesiti, harita, çalışan mekanizma) zengin vektör katmanlarıyla çizilir; sahne dengeli doldurulur ve `t = 0` ilk karesinde ana bağlantılar/şekiller zaten görünür olur.
- Nesneler anlamlı şekilde **dönüşür** (morph), birleşir, ayrılır, kıyaslanır, iz bırakır veya durum değiştirir.
- **Kamera** anlatımın odağına göre anlamlı hareket eder (yaklaşma, kayma, takip, genişleme).
- Bilgi gerektiğinde metin maddeleri yerine **canlı görsel karşılaştırma, süreç akışı veya dönüşümle** anlatılır.
- Konunun tonuna göre sahneler arasında **atmosfer ve görsel dil değişebilir** (ör. merak açılışı, keşif/deney sahnesi, uyarı/etik/problem sahnesinde daha ciddi ton, kapanışta büyük resme dönüş).

### 4. Serbest Hibrit Sahne ve Zorunlu Sinematik Hareket Çıtası

- Sahneler saf SVG olmak zorunda değildir; konuya göre **tam ekran SVG, HTML/Tailwind + SVG hibriti, 2.5D derinlik katmanları ve izinli gerçek fotoğraf/harita** bir arada kullanılabilir.
- Yeni üretilen her videoda "slayt hissi" yerine gerçek film akışı kurmak için `app/src/video-core/motion/` yeteneklerinin kullanımı **zorunludur**:
  - **Kamera & Derinlik (`CinematicCameraLayer`, `ParallaxDepthLayer`, `SceneRevealMask`, `CueReveal`):** Ana anlatım/deney/süreç sahnelerinde sahne sabit dondurulmaz; anlatımın odağına göre yumuşak yaklaşma, kayma, takip veya derinlik paralaksı uygulanır *(özet ve soru sahnelerinde okunabilirlik öncelikli olduğu için kamera sarsılmaz)*.
  - **Sahne Geçişleri (`VideoSentence.transition`):** Bölüm ve sahne geçişlerinde anlatımın ritmine uygun **en az 3 farklı geçiş türü** (`camera-pan`, `masked-reveal`, `iris-reveal`, `scale-morph`, `layered-slide`, `slide-left`, `wipe-up`, `zoom-through`, `crossfade`) dengeli kullanılır; tüm video tek tip geçişle veya geçişsiz bırakılmaz.
  - **Kelime Bazlı Mikro Senkron (`hasReachedPhrase`, `phraseProgress`):** `VideoFrameContext.wordTimings` ile çalışan bu yardımcılar kritik kavram sahnelerinde kullanılır; anlatıcı cümle içinde ilgili terimi/olayı tam söylediği anda görsel vurgu veya dönüşüm tetiklenir.

### 5. Seslendirme, Eğitim Dili ve Ses–Ekran Bilgi Dengesi (Parity Kuralı)

- Dil hedef sınıf düzeyine uygun, doğal, anlaşılır ve akıcıdır.
- Akademik tanımları kitaptan okur gibi vermek yerine somutlaştırarak açıklar.
- **Görselde gerçekleşmeyen bir olay seslendirmede olmuş gibi anlatılmaz**; ses ile ekrandaki hareket birebir örtüşür.
- **Söylenen ile gösterilen birbirine eşit/yakın yoğunlukta olmalıdır (Bilişsel Yük Koruması):**
  - Ekrana uzun açıklamalarla dolu 3 kart/madde yığıp anlatıcıya 1 kısa cümle söyletip geçmek **kesinlikle yasaktır** (öğrenci ekrandaki yazıyı okumaya çalışırken ses başka bir şeye geçerse öğrenme kopar).
  - Ekranda gösterilen her ana kart, madde veya kavram **seslendirmede gerçekten karşılığını bulur** ve ses o maddeye geldikçe ekranda aşamalı olarak açılır/vurgulanır (`phraseProgress` veya ardışık cümleler).
  - **Özet (`summary`) sahneleri:** Her kartta en fazla **1 kısa başlık + 8–12 kelimelik tek vurucu cümle** bulunur; anlatıcı ekrandaki tüm maddeleri sırayla ve dengeli biçimde özetler (ekrandaki toplam kelime sayısı anlatım cümlelerinin toplam kelime sayısından fazla olamaz). Kart yüksekliği metin içeriğine orantılı tutulur; üstü/altı yarım ekran boş kalan dev dikdörtgenler yapılmaz.
- Gereksiz tekrar ve abartılı/yapay sunucu dili kullanılmaz; görsel olayların sindirilmesi için uygun duraklamalar (`pauseAfterSec`) bırakılır.

---

## BÖLÜM B — TEKNİK VE PEDAGOJİK SİGORTALAR

### 6. Girdi Bilgileri

Her yeni video için aşağıdaki girdiler eksiksiz verilir:

- **Sınıf** (ör. `6. Sınıf`)
- **Ders** (ör. `Bilişim Teknolojileri ve Yazılım`)
- **Konu** (tam konu başlığı)
- **Kazanım** (ilgili kazanım kodu ve metni)
- **İçerik** (ders metni, alt başlıklar, örnekler, varsa etkinlik/soru bilgisi)
- **Slug** (benzersiz video kimliği; önizleme adresi `/video-onizleme/<slug>`)

### 7. Bölüm Yapısı, Giriş/Kapanış ve Geçiş Kartları

- Her video şu tam akışla kurgulanır:
  1. **Giriş (`intro`):** Merak uyandıran kısa açılış, sınıf/ders rozeti, konu başlığı ve bölüm yol haritası içeren tam ekran animasyonlu açılış.
  2. **3–6 numaralı bölüm** — her bölüm başlamadan önce bölüm numarası, başlığı, kısa alt başlığı ve tanıtım cümlesi + kısa nefes aralığı (`pauseAfterSec: 0.8`) içeren **tam ekran bölüm geçiş kartı (`bumper`)** zorunludur; alt konular arasında bilgilendirmesiz ani geçiş yapılmaz.
  3. **Her bölümün sonunda:**
     - Kısa bir **bölüm özeti (`summary`)**,
     - Konuyu yoklayan **bir soru (`quiz-question`)** — anlatım metninde yalnızca soru kökü değil, **A, B, C, D şıklarının tamamı da seslendirilir** (ör. `... A) ..., B) ..., C) ..., D) ...`),
     - Cevap açılmadan önce **en az 4 saniye düşünme süresi (`quiz-think`, `pauseAfterSec: 4`)** — anlatım metni kısa ve net olur (ör. `"Cevabı düşünün."`); geri sayım sayacı ve ilerleme çubuğu gerçek kalan süreyle (`Math.max(1, Math.ceil(frame.sentenceDurationSec - frame.sentenceTimeSec))` ve `remaining / total`) birebir senkron akar, asla sabit `4 - elapsed` varsayımıyla `0 sn`'de donmaz,
     - Düşünme süresi bittikten sonra açılan **cevap ve kısa açıklama (`quiz-answer`)** bulunur — cevap cümlesinde şık harfi bitişik okunmayacak şekilde duraklamalı yazılır (ör. `Doğru cevap; B seçeneği. ...`; `pronunciationLexicon.ts` de SSML düzeyinde nefes arası ekler).
     - Cevap, seçenekler/soru okunup 4 saniyelik düşünme süresi tamamlanmadan asla açılmaz.
  4. **Kapanış / Sonuç (`outro`):** Uzun bir özet slaytı yerine tüm konuyu birbirine bağlayan görsel final ve kapanış cümlesi.
- Giriş, geçiş kartı ve kapanış sahneleri tam ekran çizilir; üst bölüm bandı veya yan sütun bunların üzerine çizilmez.

### 8. İçerik Doğruluğu ve Kapsam Şeffaflığı

- Verilen konu ve kazanım içeriği **eksiksiz** işlenir.
- Kaynakta olmayan **uydurma bilgi, tarih, veri veya örnek** eklenmez.
- Girdideki **Kazanım** listesinde yer alıp **İçerik** metninde karşılığı bulunmayan başlıklar varsa sessizce atlanmaz; teslim mesajında kullanıcıya açıkça bildirilir.
- Gerçek görünümü bilinmeyen kişi/eser/olay çizimleri açıkça **temsilî** olarak belirtilir.

### 9. Ekran Düzeni, Sınıf Dostu Kontrast, Taşma ve Çakışma Yasağı (Zorunlu Sigorta)

- **Sınıf Dostu Mat Orta-Açık Zemin Standardı (Gündüz/Güneş Koruması):**
  - Akıllı tahta ve gün ışığı alan sınıflarda **simsiyah zemin ayna gibi parlar**, **çiğ saf beyaz (`#FFFFFF`) ise göz yorar ve ucuz slayt gibi görünür**.
  - Varsayılan video zemini **mat, beyaz olmayan orta-açık editoryal tonlarda** seçilir:
    - *Biyoloji / Coğrafya / Doğa:* Mat Botanik–Adaçayı Taş (`#DFE7E1` → `#CFDCD3`) + koyu orman mürekkebi (`#0F2620`)
    - *Fizik / Kimya / Matematik / Bilişim:* Mat Çelik–Laboratuvar Grisi (`#DCE3EC` → `#CBD5E1`) + lacivert-kömür mürekkep (`#0F172A`)
    - *Tarih / Türkçe / Sosyal / Din Kültürü:* Mat Sıcak Parşömen–Keten (`#ECE6DA` → `#DFD7C8`) + koyu kahve-kömür mürekkep (`#1C1917`)
  - **Koyu sahne istisnası:** Yalnızca gerçekten karanlık gerektiren sahnelerde (uzay, optik deney, deepfake uyarısı vb.) kullanılır; onda da simsiyah yerine **mat orta-koyu arduvaz (`#1E293B`–`#263547`)** + kalın parlak çizgiler + `#F8FAFC` yüksek kontrastlı metin zorunludur.
- **Konuya Özgü Hafif Atmosferik Arka Plan (Düz Boş Zemin Yerine):**
  - Zemin düz tek renk/boş gradyan bırakılmaz; dersin dünyasını hissettiren **çok düşük opaklıklı (`opacity: 0.06–0.12`), okunabilirliği ve dikkati asla bozmayan** tematik bir vektör arka plan katmanı eklenir:
    - *Bilişim / Teknoloji:* Çok hafif PCB devre izleri, ince düğüm noktaları ve köşe teknik koordinat çizgileri.
    - *Biyoloji / Kimya:* Çok hafif yaprak damarı, hücresel doku veya altıgen moleküler kafes.
    - *Matematik / Fizik:* Çok hafif milimetrik/izometrik koordinat çizgileri, ince pergel/dalga yayları.
    - *Tarih / Coğrafya / Sosyal:* Çok hafif topoğrafik izohips çizgileri, meridyen yayları veya ince parşömen dokusu.
  - Bu arka plan katmanı tamamen dekoratif derinlik içindir; **yazıların ve ana diyagramların kontrastını asla düşürmez** (`pointer-events-none`, düşük opaklık).
- **Taşma ve Mobil 16:9 Orantılı Ölçekleme Yasağı:** Sahne `1280×720` masaüstü ve `390×844` mobil ekranlarda altyazı ve kontrol çubuğuyla birlikte tek ekrana ferah sığar (`max-height: 70vh`), hiçbir öğe çerçeve dışına taşmaz veya kesilmez. **16:9 video sahnesi mobilde bile yatay dikdörtgendir (`~360×202px`)**; bu yüzden HTML/Tailwind tabanlı özet, soru veya anlatım sahnelerinde asla `grid-cols-1 sm:grid-cols-2` veya sabit `rem/px` büyük yazı/padding kullanılmaz — ya tam SVG (`viewBox="0 0 1280 720"`) ya da `containerType: 'inline-size'` + `cqw` orantılı birimler ve sabit `grid-cols-2` / `grid-cols-3` kullanılır.
- **Yazı ve görsel üst üste binmez (Opak Etiket, Tam Ekran Arka Plan ve Grafik Eksen Kuralı):**
  - Metin ve görsel alanları net biçimde ayrılır; herhangi bir çizgi, ok, yay veya döngü halkasının yakınına konulan etiketler **asla çizginin üstüne çıplak yazılmaz** — mutlaka **opak arka planlı rozet (`pill`)** içine alınır veya çizgiden en az `16–20px` ayrı konumlandırılır.
  - **Tam ekran arka planlı sahneler (`intro`, `outro`, harita, ağ, rota çizimleri):** Arka plandaki harita rotası, Bezier yayı, kesikli bağlantı çizgisi veya şehir/düğüm noktaları üzerine **asla çıplak başlık, alt başlık veya bölüm kartı yerleştirilmez**. Öncelik **yazı ile ana çizimi ayrı bantlara ayırmaktır** (ör. başlık üst temiz bantta, harita/yay/düğümler altta tamamen açıkta kalır); **ana haritayı/çizimi kapatan dev opak kutu konulmaz**. Yalnızca küçük rozet, alt başlık hapı ve bölüm kartları yüksek opaklıklı (**en az `%90–95`**) zeminle çizilir.
  - **Tailwind v3 opaklık soneki kuralı:** Tailwind v3'te `/92`, `/93`, `/96` gibi 5'in katı olmayan opaklık değerleri **geçersizdir ve sınıfı sessizce şeffaf bırakır** (arkadaki çizgi/sınırlar yazının altından görünür). Arka plan opaklığı verirken yalnızca standart değerler (`/85`, `/90`, `/95`), köşeli sözdizimi (`/[0.94]`) veya satır içi `rgba(...)` kullanılır.
  - **Grafik eksen başlığı ile ölçek (`tick`) satırları kesinlikle ayrılır:** X-ekseni adı (`Uzaklık (d)`, `Zaman (t)` vb.) asla ölçek değerleriyle (`d, 2d, 3d`) aynı `y` satırına sağa dayalı yazılmaz; ölçek değerlerinin en az `22–26px` altında ayrı satıra ortalanır. Y-ekseni başlığı da eksen tepesinin üstüne konur, ilk veri noktasının etiketiyle (`F`, `E` vb.) aynı hizaya/yakınlığa yapıştırılmaz.
  - **Rozet/kutu genişliği ve hareketli nesne koridoru:** SVG `<text>` içindeki formül/etiket için kapsayıcı `<rect>` genişliği tahmini metin genişliğinden en az `%25` geniş tutulur (`fontSize × karakterSayısı × 0.65 + 40px`). Animasyonla hareket eden parçacık, ok veya Bezier yaylarının yörüngesi statik etiketlerin alanına girmez.
- **Arka Sıra Okunabilirliği (Minimum Kontrast):** Soru şıklarında (yanlış/pasif şıklar dahil) ve ikincil açıklamalarda metin opaklığı `0.65` altına düşürülmez; tüm ana ve ikincil yazılar sınıfın en arka sırasından net okunacak kontrastta (WCAG AA/AAA) olur.
- **Metin duvarı yok:** Bir sahnede ekranda en fazla **1 kısa başlık + 3 kısa madde** (veya kısa görsel etiketler) bulunur; uzun paragraflar ekrana basılmaz.
- **Satır kırma (SVG / `<foreignObject>`):** Uzun madde, özet, soru ve açıklama metinleri tek satır SVG `<text>` içine yazılmaz; satır kırabilen `<foreignObject>` veya HTML/CSS wrap kullanılır, yeterli yükseklik ve sağ iç boşluk (`paddingRight`) bırakılır.
- **Altyazı alanı sahneden ayrı** tutulur; görselleri, butonları veya özet/soru alanlarını örtmez.
- **İlk kare (`t = 0`):** Boş, bozuk veya silik görünmez; ana başlık ve görsel düğümler ilk anda net okunur.
- **Duraklatma Play butonu** başlıkları, şıkları veya diyagramları örtmez (sağ alt köşede tutulur).

### 10. Süre Hesabı, Görsel Türleri ve Telif

- Sabit bir video süresi hedefi yoktur; tahmini süre anlatım metninden hesaplanır (**dakikada ~120 kelime + düşünme/geçiş araları**).
- Sahne süreleri anlatım cümlelerine bağlanır; Azure sesi oluşturulduğunda **gerçek ses süresine** otomatik uyum sağlar.
- Simgeler ve teknik/kavramsal şemalar temiz **SVG** ile çizilir.
- **Merkezi Görsel & Harita Arşivi (`data/media-archive.json` — Zorunlu İlk Kontrol):**
  - Harita, gerçek fotoğraf veya karmaşık hazır illüstrasyon gerektiren sahnelerde **elle kaba poligon (ör. 7 köşeli "temsilî Türkiye") uydurulmaz**; önce **`npm run media:search -- "<anahtar kelimeler>"`** komutu çalıştırılır.
  - Türkiye / Dünya / Avrasya haritası gereken her sahnede arşivdeki gerçek koordinatlı veri setleri (`@/app/studio/data/geo/turkeyGeoDataset`, `worldGeoDataset`, `eurasiaPhysicalDataset`) kullanılır.
  - Fotoğraf veya R2 görseli arşivden bulunduğunda `resolveMediaAssetUrl(publicPath)` (`@/app/src/lib/mediaArchive`) ile yüklenir; yeni telifsiz görsel eklendiğinde `npm run media:index` çalıştırılarak arşive işlenir.
- **Tarih, kültür ve coğrafya** konularında izinli/telifsiz **gerçek fotoğraf** ve **doğru harita** kullanılır; kaynak kaydedilir, izinsiz görsel kullanılmaz.

### 11. Ortak Oynatıcı, Ses/Telaffuz ve Üretim Sınırı

- Tüm videolar ortak çekirdeği (`app/src/video-core/` — `VideoLessonPlayer`, `SharedVideoPlayerShell`, `useSharedVideoAudio`, `timeline.ts`) kullanır; her video için ayrı oynatıcı yazılmaz.
- Video hazırlanırken ajan tarafından:
  - **Ses üretilmez** (Azure TTS tetiklenmez; kullanıcı oynat dediğinde aktif sahnenin sesi bekletilerek yüklenir ve kalan sahneler arka planda paralel olarak R2'ye kaydedilir),
  - **MP4 / WebM render edilmez.**
- İsteğe bağlı ses seçimi veya videoyu gizleme (`draft`) işlemi **`/video-onizleme/<slug>`** admin panelinden yapılabilir.
- `/api/video-preview/tts` hattı varsayılan doğal Azure HD ses (`-12%` hız) ve zorunlu `sceneId` (`${slug}-${sentence.id}`) kullanır.
- Anlatım metnindeki büyük harfli kısaltmalar (`ATP`, `ADP`, `DNA`, `ETS`, `PCR`, `CPU` vb.) teslimden önce **`app/studio/tts/pronunciationLexicon.ts`** içinde kontrol edilir; eksik olanlar ekran yazımını bozmadan SSML kurallarına eklenir.

### 12. Teslim Öncesi Otomatik Doğrulama ve Görsel Kontrol

Teslimden önce:

1. `npm run validate:video:v2 -- --slug <slug>` çalıştırılır (bölüm geçiş kartı, özet, 4 sn düşünmeli soru sırası, geçiş çeşitliliği ve `pronunciationLexicon.ts` kısaltma kontrolü — **0 hata**).
2. `npx tsc --noEmit` ile tip hatası olmadığı doğrulanır.
3. **`npm run qa:video:v2 -- --slug <slug> --screenshots`** çalıştırılır (sunucu veya admin oturumu gerektirmeden videodaki **her benzersiz sahneyi** gerçek Chrome'da `1280×720` masaüstü ve `360×202` mobil 16:9 çerçevesinde render eder; tüm SVG `<text>` üst üste binmelerini, `<rect>` kutusundan taşan metinleri, SVG kenar taşmalarını ve başlık–bölüm rozeti çakışmalarını otomatik ölçer — **0 çakışma/taşma zorunludur**). Üretilen PNG'ler `.cache/video-qa/<slug>/` altında gözle kontrol edilir.
4. İsteğe bağlı canlı oynatıcı testi için `npm run verify:video:v2 -- <slug>` (admin oturumu ile) çalıştırılabilir.

### 13. Konu Bazında Geçiş ve Doğrudan Yayın Kuralı

- Eski videolar, yeni sürümleri eklenene kadar konu sayfalarında aynen izlenebilir; eski veri/sahne dosyaları silinmez.
- Yeni videolar **`app/src/videos/registry.ts`** içine eklendiğinde **varsayılan olarak doğrudan kendi konu sayfasında (`DersClientV1.tsx` → `PublishedNewVideoInline` → `VideoLessonPlayer`) yayında** olur; ilk oynatmada aktif sahnenin sesi bekletilerek yüklenir (`isBuffering`), kalan sahneler arka planda paralel olarak R2'ye kaydedilir.
- Bir videoyu geçici olarak öğrencilere gizlemek için `/video-onizleme/<slug>` üzerinden **`status = 'draft'`** yapılması yeterlidir; yalnızca açıkça `draft` işaretlenen videolar konu sayfasında gizlenir.
