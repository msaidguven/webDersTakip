# DERS TAKİP — ÜLKEMİZE KOMŞU DEVLETLER

## Video sahne planı, animasyon senaryosu ve görsel üretim görevi

Sen profesyonel bir eğitim teknolojileri uzmanı, öğretim tasarımcısı, animasyon yönetmeni ve video senaristisin. Görevin, aşağıdaki 5. sınıf Sosyal Bilgiler konusu için Ders Takip platformunun `/video-onizleme` altyapısında çalışacak, öğretim tasarımı güçlü ve görsel açıdan hareketli bir eğitim videosunun üretim planını projeye uygulamaktır.

Bu dosya, kodlama ajanına doğrudan verilecek görev tanımıdır. Önce projedeki kuralları ve mevcut video altyapısını incele; ardından yalnızca bu konuya ait sahne planını ve önizleme uygulamasını hazırla.

\---

# 1\. İndirilecek Telifsiz Gerçek Görseller (Wikimedia Commons)

Aşağıdaki gerçek görselleri Wikimedia Commons üzerinden araştır. Yalnızca kullanım lisansı açıkça doğrulanabilen **CC0, Public Domain veya CC BY-SA** görselleri kullan. Her görselin lisansını, kaynak sayfasını ve gerekiyorsa atıf bilgisini kaydet.

Görselleri `public/video-assets/ulkemize-komsu-devletler/` klasörüne indir. İndirilen dosyaları anlamlı ve tutarlı adlandır. Uygun gerçek fotoğraf bulunamıyorsa ilgisiz stok görsel, boş kutu, ikon veya temsili hap kullanma; bunun yerine eksik kaynağı raporla ve mevcut harita/arayüz bileşenleriyle öğretici bir çözüm üret.

## Gerekli görsel kaynaklar

1. Türkiye'nin siyasi haritası — sekiz kara sınır komşusunu gösterebilen, okunaklı ve güncel sınır haritası.
2. Bulgaristan bayrağı — doğru renk sırası ve yatay şeritlerle.
3. Yunanistan bayrağı — mavi-beyaz çizgiler ve sol üstte haç ayrıntısıyla.
4. Gürcistan bayrağı — beyaz zemin ve beş kırmızı haçla.
5. Ermenistan bayrağı — kırmızı, mavi ve turuncu yatay şeritlerle.
6. Azerbaycan bayrağı — mavi, kırmızı, yeşil şeritler; hilal ve sekiz köşeli yıldızla.
7. İran bayrağı — yeşil, beyaz, kırmızı şeritler ve merkez amblemiyle.
8. Irak bayrağı — kırmızı, beyaz, siyah şeritler ve beyaz şeritteki yazı ayrıntısıyla.
9. Suriye bayrağı — kaynak içerikte tarif edilen kırmızı, beyaz, siyah şeritler ve iki yeşil yıldızla. Güncel bayrak kullanımı ile ders içeriğindeki tarihsel/öğretimsel tasvir arasında fark varsa bunu sessizce değiştirme; doğrulanmış görseli ve içerik bağlamını proje sahibine not et.
10. Sofya şehir fotoğrafı veya tanınabilir şehir silüeti.
11. Atina şehir fotoğrafı veya tanınabilir şehir silüeti.
12. Tiflis şehir fotoğrafı veya tanınabilir şehir silüeti.
13. Erivan şehir fotoğrafı veya tanınabilir şehir silüeti.
14. Nahçıvan şehri fotoğrafı veya tanınabilir şehir silüeti.
15. Bakü şehir fotoğrafı veya tanınabilir şehir silüeti.
16. Tahran şehir fotoğrafı veya tanınabilir şehir silüeti.
17. Bağdat şehir fotoğrafı veya tanınabilir şehir silüeti.
18. Şam şehir fotoğrafı veya tanınabilir şehir silüeti.
19. Edirne / Kapıkule sınır kapısı veya demir yolu sınır geçişi fotoğrafı.
20. Gürbulak Sınır Kapısı fotoğrafı.
21. Türkiye-Irak sınırını temsil eden, konumu doğrulanmış sınır geçişi fotoğrafı.
22. Sınır kontrol noktası veya gümrük geçişini gösteren gerçek fotoğraf.
23. Atlas veya ansiklopedi gibi araştırma kaynaklarını gösteren gerçek fotoğraf (uygun lisanslı).

**Çoklu görsel kartı kuralı:** Bir sahnede birden fazla ülke kartı veya görsel kartı gösteriliyorsa her kartta o ülke/şehirle birebir eşleşen kendi gerçek görseli kullanılmalı. Aynı fotoğrafı farklı ülke kartlarında tekrar kullanma. Bayraklar için gerçek bayrak görseli veya doğruluğu kontrol edilmiş vektör kaynak kullanılabilir; rastgele SVG çizimiyle bayrak uydurma.

\---

# 2\. Kısa Teknik Yönlendirme ve Proje Kuralları

Uygulamaya başlamadan önce aşağıdaki dosyaları oku ve içlerindeki kurallara uy:

* `AGENTS.md`
* `docs/VIDEO\_SYSTEM\_RULES.md`
* `docs/VIDEO\_QUALITY\_CHECKLIST.md`

Projede mevcut olan mimariyi, örnek video önizlemelerini, sahne kayıt biçimini, ses zaman çizelgesini ve ortak bileşenleri incele. Özellikle şu kurallara uy:

* Açık tema kullan; metin ve görseller yüksek kontrastlı, rahat okunabilir olsun.
* Her sahnede tek ana kavram ve tek görsel odak bulunsun.
* İlk kare (`t = 0`) boş, soluk veya yükleniyor görünümünde kalmasın. Ana görsel ve ilk bilgi tam görünür (`opacity: 1`) olsun.
* Harita anlatımlarında projedeki `EurasiaAtlasMap` bileşenini kullan. Haritayı sıfırdan, doğruluğu belirsiz bir SVG ile taklit etme.
* Ortak sahne çerçevesi için `VideoStageFrame` bileşenini kullan.
* Ses ve görsel senkronunu `timeline.ts` altyapısına uygun kur.
* Mevcut sahne arketiplerini ve `SceneVisualPlan` tipini incele; projede olmayan yeni alanları gelişigüzel ekleme. Gerekli alanları mevcut tip ve altyapıya uyarlayarak uygula.
* Sahne başına görsel metin miktarını sınırlı tut. `typography` alanındaki görünür metin toplamı 20 kelimeyi aşmasın.
* Çocukça zıplama, konfeti, maskot, çizgi film karakteri, PowerPoint kart dizilimi ve siyah yatay çubuklarla belge temsili kullanma.
* TTS çağrısı yapma, ses dosyası üretme, MP4 render etme veya yayınlama. Yalnızca canlı tarayıcı önizlemesini hazırla.
* Nihai önizleme adresi: `/video-onizleme/ulkemize-komsu-devletler`
* Konu URL'si: `https://www.derstakip.net/5-sinif/sosyal-bilgiler/evimiz-dunya/ulkemize-komsu-devletler`
* Konu ID'si: `747`

Tamamlandığında şu kontrolleri çalıştır ve sonuçları raporla:

```bash
npm run validate:video
npm run verify:video -- ulkemize-komsu-devletler
npx tsc --noEmit
npm run lint
```

Tüm kontrollerde sıfır hata hedefle. Komutlardan biri mevcut değilse bunu gizleme; projedeki eşdeğer doğrulamayı bul ve nedenini raporla. Sonuç olarak yalnızca `/video-onizleme/ulkemize-komsu-devletler` canlı önizlemesini teslim et. TTS veya MP4 üretme.

\---

# 3\. Ders Bilgileri ve Öğrenme Çıktısı

* **Sınıf:** 5. sınıf
* **Ders:** Sosyal Bilgiler
* **Öğretim haftası:** 14. hafta
* **Ünite:** Evimiz Dünya
* **Konu:** Ülkemize Komşu Devletler
* **Konu alt başlığı:** Türkiye'nin sekiz kara sınır komşusu; komşu ülkelerin başkentleri, bayrakları, para birimleri ve sınır özellikleri.
* **Öğrenme çıktısı:** `SB.5.2.4` — Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme.

## Süreç bileşenleri

1. **SB.5.2.4.a:** Ülkemize kara sınırı olan komşu devletlerle ilgili bilgilere ulaşmak amacıyla kullanacağı kaynakları belirler.
2. **SB.5.2.4.b:** Ülkemize kara sınırı olan komşu devletlerle ilgili bilgileri belirlediği kaynaklardan bulur.
3. **SB.5.2.4.c:** Ülkemize kara sınırı olan komşu devletlerle ilgili belirlediği kaynaklardan edindiği bilgileri doğrular.
4. **SB.5.2.4.ç:** Ülkemize kara sınırı olan komşu devletlerle ilgili belirlediği kaynaklardan edindiği bilgileri kaydeder.

## Temel kavramlar

* **Komşu devlet:** Bir ülkenin kara veya deniz yoluyla doğrudan sınır paylaştığı bağımsız devlet.
* **Kara sınırı:** Devletlerin yetki alanlarını karasal hatlar boyunca birbirinden ayıran resmî sınır.
* **Sınır kapısı:** Komşu ülkeler arasında insan geçişlerini ve ticareti sağlayan resmî kontrol noktası.
* **Bilgi doğrulama:** Araştırmada ulaşılan verilerin birden fazla güvenilir kaynaktan denetlenmesi.
* **En uzun sınır:** Türkiye'nin güneyinde Suriye ile paylaştığı en geniş kara sınır hattı.
* **En kısa sınır:** Türkiye'nin doğusunda Nahçıvan Özerk Cumhuriyeti ile paylaştığı sınır parçası.

\---

# 4\. Öğretim Tasarımı ve Anlatım İlkeleri

## Tek ekran = tek bilgi

* Her sahnede yalnızca bir ana kavram ve tek görsel odak anlat.
* Toplumsal, ekonomik, siyasi veya coğrafi farklı konuları aynı sahneye sıkıştırma.
* Ülke tanıtımlarını gerektiğinde ayrı sahnelere böl: konum, bayrak, başkent/para birimi/dil gibi bilgiler aynı sahnede ancak tek bir ülkeye odaklanarak verilebilir.
* Birden fazla ülkenin karşılaştırılması gerekiyorsa tek karşılaştırma ekseni seç: örneğin yalnızca bayraklar veya yalnızca para birimleri.

## Açılış

* İlk 5 saniyede selamlama veya kazanım listesi gösterme.
* Türkiye haritası üzerinde komşu ülkelerin yönlerden belirerek ortaya çıktığı merak uyandırıcı bir soru kullan.
* Ardından kısa ve sade başlık bandı göster: **“Ülkemize Komşu Devletler”**.

## Öğrenciye uygun öğretmen anlatımı

* 

  5. sınıf öğrencisinin anlayacağı doğal, akıcı Türkçe kullan.
* Seslendirme slayt metnini kelimesi kelimesine okumamalı; görseldeki bilgiyi açıklamalı.
* Öğrencinin okul ve günlük yaşamından örnekler seç.
* Düşünme sorularında `pauseAfterSec` kullan; öğrenciye düşünme süresi vermeden cevabı açıklama.

## Ses-görsel eşleşmesi

* Her sahnede `narrationScript` içinde birebir geçen 3–5 anahtar ifadeyi `cueBeats` içinde tanımla.
* Her `phrase`, seslendirme metninde aynen bulunmalı.
* `visualAction`, o ifade söylenirken ekranda gerçekleşen fiziksel hareketi tarif etmeli.
* Birden fazla kart veya madde varsa her biri için ayrı `narrationSegments` cümlesi ve ayrı `cueBeats` oluştur.
* Ses hangi ülkeyi veya bilgiyi anlatıyorsa yalnızca o ülkenin ilgili görseli o anda belirginleşsin.
* İlk kart ve ana görsel `t = 0` anında tam net (`opacity: 1`) olmalı.
* Sıralı açılacak ikincil kartlar kendi anlatım sırasına kadar görünmemeli. Yalnızca `before-after` karşılaştırmalarında hedef taraf, dönüşümün anlaşılması için `opacity-30` önizleme olabilir.
* Ekranda görünen her bayrak, şehir fotoğrafı, harita noktası, sınır çizgisi, şema ve madde seslendirmede açıklanmalı. Sesin değinmediği görsel öğe bırakma.

## Arketip çeşitliliği

Aşağıdaki arketipleri kullan; aynı arketip arka arkaya gelmesin:

* `interface-simulation`
* `before-after`
* `process-flow`
* `data-visualization`
* `macro-focus`
* `knowledge-challenge`
* `spatial-transformation`
* `timeline-map`

\---

# 5\. Sahne Planları — SceneVisualPlan

Aşağıdaki sahne sırasını ve öğrenme akışını uygula. Sahne sürelerini seslendirme uzunluğuna göre ayarla; gereksiz hızlı geçiş yapma. Her sahnede `sceneId`, `title`, `learningObjective`, `archetype`, `narrationScript`, `narrationSegments`, `visualTransformation`, `cueBeats`, `typography` ve `soundDesign` alanlarını doldur.

`narrationSegments` için her segmentte uygun olduğunda `text`, `startSec` veya projedeki karşılığı ve `pauseAfterSec` değerini kullan. `cueBeats` zamanlarını seslendirmeyle tutarlı kur. Aşağıdaki anlatımlar başlangıç metnidir; doğal öğretmen diliyle iyileştirebilirsin ancak konu kapsamını eksiltme ve kaynakta olmayan bilgi ekleme.

## Sahne 01 — Sekiz komşu, tek ülke

* **sceneId:** `s01-opening-map`
* **title:** Sekiz komşu, tek ülke
* **learningObjective:** Öğrenci Türkiye'nin birden fazla kara sınır komşusu olduğunu fark eder ve konuyu merak eder.
* **archetype:** `timeline-map`
* **narrationScript:** “Bir haritanın tam ortasında Türkiye var. Peki, kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz? Haritada Türkiye'nin çevresine dikkatlice bakalım. Farklı yönlerde birçok komşu ülke göreceğiz.”
* **narrationSegments:**

  1. “Bir haritanın tam ortasında Türkiye var.” — `pauseAfterSec: 0`
  2. “Peki, kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz?” — `pauseAfterSec: 2`
  3. “Haritada Türkiye'nin çevresine dikkatlice bakalım.”
  4. “Farklı yönlerde birçok komşu ülke göreceğiz.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası sade biçimde görünür; ülke tam net ve merkezî odaktadır.
  * `action`: Kamera Türkiye'ye yaklaşır; sınır komşuları yönlerine göre sırayla belirir. Henüz ülke bilgileri veya bayrak kartları açılmaz.
  * `finalState`: Türkiye ve çevresindeki kara komşularını gösteren sade harita.
  * `physicalMovement`: Harita üzerinde kontrollü yakınlaşma; sınır çizgilerinin Türkiye çevresinde sırayla çizilmesi; komşu bölgelerin yumuşak vurgulanması.
  * `educationalMeaning`: Öğrenci Türkiye'nin coğrafi konumunu ve komşu devletler konusunun kapsamını kavrar.
* **cueBeats:**

  1. `phrase`: “haritanın tam ortasında Türkiye var” — Türkiye haritası merkezde belirginleşir.
  2. `phrase`: “kara yoluyla ülkemizden başka hangi ülkelere geçebiliriz?” — kara sınırı hattı kısa süreli vurgulanır.
  3. `phrase`: “Farklı yönlerde birçok komşu ülke göreceğiz” — komşu bölgeler sırayla aydınlanır.
* **typography:** “Ülkemize Komşu Devletler”
* **soundDesign:** Sakin ve merak uyandıran açılış; harita yakınlaşmasında hafif geçiş sesi. Abartılı efekt kullanma.

## Sahne 02 — Komşu devlet ve kara sınırı

* **sceneId:** `s02-land-neighbor`
* **title:** Komşu devlet ne demektir?
* **learningObjective:** Komşu devlet ve kara sınırı kavramlarını ayırt eder.
* **archetype:** `spatial-transformation`
* **narrationScript:** “Komşu devlet, başka bir ülkeyle doğrudan sınır paylaşan devlettir. Biz bu derste özellikle kara komşularımızı inceliyoruz. Kara sınırı, iki ülkenin topraklarını birbirinden ayıran resmî çizgidir.”
* **narrationSegments:**

  1. “Komşu devlet, başka bir ülkeyle doğrudan sınır paylaşan devlettir.”
  2. “Biz bu derste özellikle kara komşularımızı inceliyoruz.”
  3. “Kara sınırı, iki ülkenin topraklarını birbirinden ayıran resmî çizgidir.”
* **visualTransformation:**

  * `initialState`: Yan yana duran iki farklı ülke alanı ve aralarında henüz vurgulanmamış ortak sınır.
  * `action`: İki alanın birleştiği hat belirginleşir; kamera sınır çizgisine yaklaşır.
  * `finalState`: İki ülke toprağını ayıran tek bir kara sınırı çizgisi.
  * `physicalMovement`: Harita yüzeyinde sınır hattının soldan sağa çizilmesi; iki ülke alanının farklı tonlarla ayrılması.
  * `educationalMeaning`: Sınırın bir ülke adı veya şehir değil, toprakları ayıran resmî hat olduğu anlaşılır.
* **cueBeats:**

  1. `phrase`: “doğrudan sınır paylaşan devlettir” — iki ülke alanı yan yana gelir.
  2. `phrase`: “kara komşularımızı inceliyoruz” — deniz alanları geri çekilir, kara alanı vurgulanır.
  3. `phrase`: “topraklarını birbirinden ayıran resmî çizgidir” — ortak sınır çizgisi çizilir.
* **typography:** “Komşu devlet • Kara sınırı”
* **soundDesign:** Sınır çizgisi oluşurken hafif çizim sesi.

## Sahne 03 — Araştırmaya nereden başlanır?

* **sceneId:** `s03-research-sources`
* **title:** Araştırma kaynaklarını seç
* **learningObjective:** Araştırma öncesinde çalışma planı hazırlama ve kaynak belirleme basamağını açıklar.
* **archetype:** `interface-simulation`
* **narrationScript:** “Bir komşu ülkeyi araştırmaya başlamadan önce çalışma planı hazırlarız. Önce hangi bilgilere ulaşacağımıza, sonra hangi kaynaklardan yararlanacağımıza karar veririz. Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri bize yardımcı olabilir.”
* **narrationSegments:**

  1. “Bir komşu ülkeyi araştırmaya başlamadan önce çalışma planı hazırlarız.”
  2. “Önce hangi bilgilere ulaşacağımıza karar veririz.”
  3. “Sonra hangi kaynaklardan yararlanacağımızı belirleriz.”
  4. “Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri bize yardımcı olabilir.”
* **visualTransformation:**

  * `initialState`: Boş bir araştırma çalışma alanı; ana odakta “Araştırma planı” başlığı.
  * `action`: İmleç önce araştırma sorusunu seçer; ardından harita, atlas, ansiklopedi, ders kitabı ve resmî site kaynakları tek tek çalışma alanına gelir.
  * `finalState`: Kaynakların seçildiği düzenli bir araştırma planı.
  * `physicalMovement`: Gerçek arayüz simülasyonu; imleç hareketi, seçim ve kaynakların sırayla çalışma alanına eklenmesi.
  * `educationalMeaning`: Bilgi aramadan önce plan ve kaynak seçiminin gerekli olduğu görülür.
* **cueBeats:**

  1. `phrase`: “çalışma planı hazırlarız” — plan sayfası açılır.
  2. `phrase`: “hangi bilgilere ulaşacağımıza” — araştırma sorusu satırı belirir.
  3. `phrase`: “hangi kaynaklardan yararlanacağımıza” — kaynak seçimi alanı açılır.
  4. `phrase`: “Harita, atlas, ansiklopedi, ders kitabı ve resmî internet siteleri” — her kaynak simgesi/görseli seslendirmede adı geçtikçe sırayla belirir.
* **typography:** “Planla • Kaynak seç”
* **soundDesign:** Her kaynak seçildiğinde yumuşak arayüz tıklama sesi.

## Sahne 04 — Bilgiyi doğrula ve kaydet

* **sceneId:** `s04-verify-record`
* **title:** Bilgiyi doğrula, sonra kaydet
* **learningObjective:** Bilgiyi birden fazla kaynakla doğrulama, not alma ve kaynakça ekleme adımlarını açıklar.
* **archetype:** `process-flow`
* **narrationScript:** “Bir internet sayfasında gördüğümüz bilgi hemen doğru kabul edilmez. Aynı bilgiyi başka güvenilir kaynaklarla karşılaştırırız. Çelişki varsa resmî kurumların bilgilerini kontrol ederiz. Doğruladığımız verileri not eder, çalışmanın sonuna yararlandığımız kaynakları kaynakça olarak ekleriz.”
* **narrationSegments:**

  1. “Bir internet sayfasında gördüğümüz bilgi hemen doğru kabul edilmez.”
  2. “Aynı bilgiyi başka güvenilir kaynaklarla karşılaştırırız.”
  3. “Çelişki varsa resmî kurumların bilgilerini kontrol ederiz.”
  4. “Doğruladığımız verileri not ederiz.”
  5. “Çalışmanın sonuna yararlandığımız kaynakları kaynakça olarak ekleriz.”
* **visualTransformation:**

  * `initialState`: Tek bir bilgi kaydı ve yanında “Kontrol edilmedi” durumu.
  * `action`: Aynı bilgi ikinci güvenilir kaynakla yan yana karşılaştırılır; resmî kaynak kontrolü yapılır; doğrulanan bilgi not defterine aktarılır; en son kaynakça bölümü eklenir.
  * `finalState`: Kaynağı belirtilmiş, doğrulanmış ve düzenli biçimde kaydedilmiş bilgi.
  * `physicalMovement`: İki kaynak sayfası yan yana kayar; eşleşen bilgi vurgulanır; not defterine aktarım animasyonu gerçekleşir; kaynakça satırı en son eklenir.
  * `educationalMeaning`: Bilgi toplamanın yanında doğrulama ve kaynak gösterme sorumluluğu olduğu anlaşılır.
* **cueBeats:**

  1. `phrase`: “hemen doğru kabul edilmez” — tek kaynağın yanına soru işareti gelir.
  2. `phrase`: “başka güvenilir kaynaklarla karşılaştırırız” — ikinci kaynak açılır ve bilgiler karşılaştırılır.
  3. `phrase`: “resmî kurumların bilgilerini kontrol ederiz” — resmî kaynak simgesi/başlığı vurgulanır.
  4. `phrase`: “verileri not ederiz” — doğrulanmış bilgi not defterine yazılır.
  5. `phrase`: “kaynakça olarak ekleriz” — kaynakça satırı görünür.
* **typography:** “Karşılaştır • Doğrula • Kaydet”
* **soundDesign:** Kaynaklar karşılaştırılırken hafif geçiş; doğrulama anında sade onay tonu.

## Sahne 05 — Düşün: İki farklı para birimi bilgisi

* **sceneId:** `s05-knowledge-check-sources`
* **title:** Hangi bilgiye güvenmeliyiz?
* **learningObjective:** Çelişkili bilgi karşısında güvenilir ve resmî kaynaklara başvurma yolunu seçer.
* **archetype:** `knowledge-challenge`
* **narrationScript:** “Diyelim ki bir komşu ülkenin para birimini araştırıyorsun. İki internet sayfasında birbirinden farklı bilgiler buldun. Sence hangisinin doğru olduğunu nasıl anlarsın? Biraz düşün. Önce o ülkenin merkez bankası veya Türkiye Cumhuriyeti Dışişleri Bakanlığı gibi resmî kurumların bilgilerini kontrol ederiz. Sonra güvenilir atlas ve ansiklopedilerle karşılaştırırız.”
* **narrationSegments:**

  1. “İki internet sayfasında birbirinden farklı bilgiler buldun.”
  2. “Sence hangisinin doğru olduğunu nasıl anlarsın?” — `pauseAfterSec: 3`
  3. “Önce merkez bankası veya Türkiye Cumhuriyeti Dışişleri Bakanlığı gibi resmî kurumların bilgilerini kontrol ederiz.”
  4. “Sonra güvenilir atlas ve ansiklopedilerle karşılaştırırız.”
* **visualTransformation:**

  * `initialState`: İki farklı para birimi bilgisi gösteren iki genel ağ sonucu.
  * `action`: Ekran durur ve düşünme süresi başlar; ardından resmî kurum kaynağı ve basılı kaynak karşılaştırma için açılır.
  * `finalState`: Resmî ve güvenilir kaynaklarla doğrulama yolunu gösteren tek araştırma akışı.
  * `physicalMovement`: İki sonuç yan yana gelir; kısa düşünme duraklaması; ardından resmî kaynak sayfası öne çıkar ve atlas/ansiklopedi ile çapraz kontrol yapılır.
  * `educationalMeaning`: Farklı bilgiyle karşılaşıldığında ilk sonuca inanmak yerine doğrulama yapılması gerektiği öğrenilir.
* **cueBeats:**

  1. `phrase`: “birbirinden farklı bilgiler buldun” — iki farklı sonuç yan yana görünür.
  2. `phrase`: “nasıl anlarsın?” — görsel donar ve düşünme süresi başlar.
  3. `phrase`: “resmî kurumların bilgilerini kontrol ederiz” — resmî kaynak görünür.
  4. `phrase`: “atlas ve ansiklopedilerle karşılaştırırız” — basılı kaynaklar sırayla açılır.
* **typography:** “Önce doğrula!”
* **soundDesign:** Soru öncesi hafif duraklama; düşünme sırasında sessizlik; çözümde sakin geçiş.

## Sahne 06 — Batı ve kuzeybatı komşularımız

* **sceneId:** `s06-west-neighbors-map`
* **title:** Batıdaki komşularımız
* **learningObjective:** Bulgaristan ve Yunanistan'ın Türkiye'ye göre konumlarını haritada bulur.
* **archetype:** `spatial-transformation`
* **narrationScript:** “Türkiye'nin kuzeybatısında Bulgaristan, batısında ise Yunanistan bulunur. Haritada bu iki ülkeyi Türkiye'nin batı tarafında görebilirsin. Edirne ilimiz her iki ülkeyle de kara sınırına sahiptir.”
* **narrationSegments:**

  1. “Türkiye'nin kuzeybatısında Bulgaristan bulunur.”
  2. “Batısında ise Yunanistan bulunur.”
  3. “Edirne ilimiz her iki ülkeyle de kara sınırına sahiptir.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası ve batı sınır bölgesi.
  * `action`: Önce kuzeybatıdaki Bulgaristan alanı, sonra batıdaki Yunanistan alanı vurgulanır; en son Edirne konumu işaretlenir.
  * `finalState`: Bulgaristan, Yunanistan ve Edirne'nin konumlarını gösteren sade harita.
  * `physicalMovement`: `EurasiaAtlasMap` üzerinde kamera batı sınırına kayar; ülke alanları sırayla vurgulanır; Edirne noktası son olarak belirir.
  * `educationalMeaning`: Ülkelerin konumları ve Edirne'nin iki ülkeyle ortak sınırı harita üzerinde öğrenilir.
* **cueBeats:**

  1. `phrase`: “kuzeybatısında Bulgaristan” — yalnızca Bulgaristan vurgulanır.
  2. `phrase`: “batısında ise Yunanistan” — vurgu Yunanistan'a geçer.
  3. `phrase`: “Edirne ilimiz” — Edirne noktası belirir.
* **typography:** “Bulgaristan • Yunanistan”
* **soundDesign:** Harita üzerinde yön değişimlerinde hafif mekânsal geçiş.

## Sahne 07 — Bulgaristan

* **sceneId:** `s07-bulgaria`
* **title:** Bulgaristan'ı tanıyalım
* **learningObjective:** Bulgaristan'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve Türkiye ile sınır türlerini öğrenir.
* **archetype:** `macro-focus`
* **narrationScript:** “Kuzeybatı komşumuz Bulgaristan'ın başkenti Sofya'dır. Bulgaristan cumhuriyetle yönetilir ve resmî dili Bulgarcadır. Para birimi Leva'dır. Bayrağı yukarıdan aşağıya beyaz, yeşil ve kırmızı yatay şeritlerden oluşur. Türkiye ile kara sınırı paylaşır; ayrıca Karadeniz üzerinden deniz komşuluğumuz da vardır.”
* **narrationSegments:**

  1. “Kuzeybatı komşumuz Bulgaristan'ın başkenti Sofya'dır.”
  2. “Bulgaristan cumhuriyetle yönetilir ve resmî dili Bulgarcadır.”
  3. “Para birimi Leva'dır.”
  4. “Bayrağı yukarıdan aşağıya beyaz, yeşil ve kırmızı yatay şeritlerden oluşur.”
  5. “Türkiye ile kara sınırı paylaşır; ayrıca Karadeniz üzerinden deniz komşuluğumuz da vardır.”
* **visualTransformation:**

  * `initialState`: Bulgaristan'ın gerçek bayrak görseli tam net; arka planda ülkenin haritadaki konumu.
  * `action`: Bayrak yakınlaşır; Sofya fotoğrafı ve başkent etiketi seslendirme sırasıyla belirir; dil ve para birimi bilgileri tek tek açılır; en son Türkiye ile kara ve Karadeniz bağlantısı haritada vurgulanır.
  * `finalState`: Bulgaristan bayrağı, Sofya fotoğrafı ve kısa ülke bilgileri; harita bağlantısı son planda.
  * `physicalMovement`: Bayrağa makro yakınlaşma; şehir fotoğrafına yumuşak kamera kayması; haritada sınır hattı ve Karadeniz kıyısı vurgusu.
  * `educationalMeaning`: Bulgaristan'ın temel ülke bilgileri ve Türkiye ile komşuluk türleri ilişkilendirilir.
* **cueBeats:**

  1. `phrase`: “başkenti Sofya'dır” — Sofya'nın gerçek fotoğrafı ve adı belirir.
  2. `phrase`: “resmî dili Bulgarcadır” — dil bilgisi açılır.
  3. `phrase`: “Para birimi Leva'dır” — Leva bilgisi açılır.
  4. `phrase`: “beyaz, yeşil ve kırmızı yatay şeritlerden” — bayrağın şeritleri sırayla vurgulanır.
  5. `phrase`: “kara sınırı” — kara hattı; `phrase`: “Karadeniz üzerinden deniz komşuluğumuz” — Karadeniz kıyısı vurgulanır.
* **typography:** “Sofya • Bulgarca • Leva”
* **soundDesign:** Bayrak yakınlaşmasında hafif kumaş dokusu; şehir fotoğrafında sakin geçiş.

## Sahne 08 — Yunanistan

* **sceneId:** `s08-greece`
* **title:** Yunanistan'ı tanıyalım
* **learningObjective:** Yunanistan'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve Türkiye ile sınır türlerini öğrenir.
* **archetype:** `before-after`
* **narrationScript:** “Batı komşumuz Yunanistan'ın başkenti Atina'dır. Yunanistan cumhuriyetle yönetilir ve resmî dili Yunancadır. Para birimi Avro'dur. Bayrağı mavi ve beyaz çizgilidir; sol üst köşesinde haç sembolü bulunur. Türkiye ile Edirne üzerinden kara sınırı, Ege Denizi üzerinden de deniz komşuluğu vardır.”
* **narrationSegments:**

  1. “Batı komşumuz Yunanistan'ın başkenti Atina'dır.”
  2. “Yunanistan cumhuriyetle yönetilir ve resmî dili Yunancadır.”
  3. “Para birimi Avro'dur.”
  4. “Bayrağı mavi ve beyaz çizgilidir; sol üst köşesinde haç sembolü bulunur.”
  5. “Türkiye ile Edirne üzerinden kara sınırı, Ege Denizi üzerinden de deniz komşuluğu vardır.”
* **visualTransformation:**

  * `initialState`: Yunanistan'ın gerçek bayrağı tam net; sağ tarafta karşılaştırma alanı boş veya yalnızca dönüşüm hedefi için düşük opaklıkta.
  * `action`: Atina fotoğrafı, dil ve Avro bilgisi sırasıyla belirir; bayrağın mavi-beyaz çizgileri ve haç ayrıntısı yakınlaşır; son olarak Edirne kara hattı ve Ege Denizi kıyısı gösterilir.
  * `finalState`: Yunanistan'ın temel bilgileri ve Türkiye ile komşuluk ilişkisini gösteren sade görsel.
  * `physicalMovement`: Bayrak ayrıntısına yakınlaşma; Atina fotoğrafına kayma; haritada Edirne ve Ege kıyısının kontrollü vurgulanması.
  * `educationalMeaning`: Yunanistan'ın temel özellikleri ve sınır bağlantıları öğrenilir.
* **cueBeats:**

  1. `phrase`: “başkenti Atina'dır” — Atina fotoğrafı belirir.
  2. `phrase`: “resmî dili Yunancadır” — dil bilgisi açılır.
  3. `phrase`: “Para birimi Avro'dur” — Avro bilgisi açılır.
  4. `phrase`: “mavi ve beyaz çizgilidir” — çizgiler sırayla vurgulanır; “haç sembolü” denildiğinde haç ayrıntısı yakınlaşır.
  5. `phrase`: “Edirne üzerinden kara sınırı” — kara hattı; “Ege Denizi üzerinden” — deniz kıyısı vurgulanır.
* **typography:** “Atina • Yunanca • Avro”
* **soundDesign:** Bayrak ve harita geçişlerinde yumuşak ses; gereksiz efekt yok.

## Sahne 09 — Bulgaristan ve Yunanistan karşılaştırması

* **sceneId:** `s09-west-comparison`
* **title:** İki batı komşusunu karşılaştıralım
* **learningObjective:** Bulgaristan ve Yunanistan'ın para birimleri, bayrakları ve Türkiye ile ortak sınır türlerini karşılaştırır.
* **archetype:** `data-visualization`
* **narrationScript:** “Şimdi iki batı komşumuzu karşılaştıralım. Bulgaristan'ın para birimi Leva, Yunanistan'ın para birimi Avro'dur. Bayraklarının renkleri ve tasarımları farklıdır. İki ülkeyle de hem kara hem deniz komşuluğumuz bulunur.”
* **narrationSegments:**

  1. “Şimdi iki batı komşumuzu karşılaştıralım.”
  2. “Bulgaristan'ın para birimi Leva'dır.”
  3. “Yunanistan'ın para birimi Avro'dur.”
  4. “Bayraklarının renkleri ve tasarımları farklıdır.”
  5. “İki ülkeyle de hem kara hem deniz komşuluğumuz bulunur.”
* **visualTransformation:**

  * `initialState`: Bulgaristan bayrağı ve adı görünür; Yunanistan karşılaştırma alanı sırası gelene kadar soluk önizlemede olabilir.
  * `action`: Yunanistan bayrağı netleşir; para birimleri ayrı ayrı gösterilir; son aşamada iki ülkenin kara ve deniz komşuluğu ortak bir harita üzerinde işaretlenir.
  * `finalState`: İki ülkenin yalnızca istenen karşılaştırma eksenlerini gösteren sade düzen.
  * `physicalMovement`: İki bayrak aynı ölçekte yan yana gelir; para birimi etiketleri sırayla açılır; harita görünümüne geçişte iki sınır ilişkisi vurgulanır.
  * `educationalMeaning`: Benzerlik ve farklılıkları tek bir karşılaştırma üzerinden ayırt eder.
* **cueBeats:**

  1. `phrase`: “Bulgaristan'ın para birimi Leva'dır” — yalnızca Leva etiketi açılır.
  2. `phrase`: “Yunanistan'ın para birimi Avro'dur” — Avro etiketi açılır.
  3. `phrase`: “Bayraklarının renkleri ve tasarımları farklıdır” — iki gerçek bayrak yan yana tam net görünür.
  4. `phrase`: “hem kara hem deniz komşuluğumuz” — kara hattı ve deniz kıyısı ayrı ayrı vurgulanır.
* **typography:** “Leva ≠ Avro”
* **soundDesign:** Karşılaştırma geçişlerinde hafif ton; vurgu seslerini sınırlı tut.

## Sahne 10 — Edirne ve sınır kapıları

* **sceneId:** `s10-edirne-gates`
* **title:** Edirne'nin sınır bağlantısı
* **learningObjective:** Edirne'nin Bulgaristan ve Yunanistan ile sınırını ve Avrupa'ya kara/demir yolu bağlantısındaki rolünü öğrenir.
* **archetype:** `macro-focus`
* **narrationScript:** “Edirne, hem Bulgaristan hem de Yunanistan ile sınırı bulunan ilimizdir. Avrupa'ya kara ve demir yolu bağlantımızda önemli bir konuma sahiptir. Edirne il sınırları içinde ülkemizin Avrupa kıtasına bağlantısını sağlayan beş sınır kapısı bulunur.”
* **narrationSegments:**

  1. “Edirne, hem Bulgaristan hem de Yunanistan ile sınırı bulunan ilimizdir.”
  2. “Avrupa'ya kara ve demir yolu bağlantımızda önemli bir konuma sahiptir.”
  3. “Edirne il sınırları içinde beş sınır kapısı bulunur.”
* **visualTransformation:**

  * `initialState`: Edirne'nin haritadaki konumu tam net.
  * `action`: Bulgaristan ve Yunanistan yönündeki sınır hatları sırayla belirir; gerçek sınır kapısı/demir yolu fotoğrafına yaklaşılır; beş kapı bilgisi tek bir sayı vurgusu olarak gösterilir.
  * `finalState`: Edirne'nin iki komşu ülkeyle sınırı ve Avrupa bağlantısı.
  * `physicalMovement`: Harita üzerinde Edirne'ye yakınlaşma; iki sınır yönünün çizilmesi; gerçek fotoğrafa yumuşak geçiş.
  * `educationalMeaning`: Sınır ili ve sınır kapısının işlevi somutlaştırılır.
* **cueBeats:**

  1. `phrase`: “hem Bulgaristan hem de Yunanistan” — iki sınır hattı sırayla vurgulanır.
  2. `phrase`: “kara ve demir yolu bağlantımızda” — gerçek geçiş fotoğrafı ve demir yolu/karayolu bağlantısı gösterilir.
  3. `phrase`: “beş sınır kapısı” — yalnızca 5 sayısı belirir; kapı isimleri kaynakta verilmediği için uydurulmaz.
* **typography:** “Edirne • 5 sınır kapısı”
* **soundDesign:** Harita yakınlaşması ve fotoğraf geçişi için hafif ambiyans.

## Sahne 11 — Gürcistan

* **sceneId:** `s11-georgia`
* **title:** Gürcistan'ı tanıyalım
* **learningObjective:** Gürcistan'ın konumunu, başkentini, dilini, para birimini, bayrağını ve Türkiye ile deniz komşuluğunu öğrenir.
* **archetype:** `timeline-map`
* **narrationScript:** “Türkiye'nin kuzeydoğusunda Gürcistan bulunur. Başkenti Tiflis'tir. Resmî dili Gürcüce, para birimi Laridir. Beyaz bayrağının üzerinde kırmızı haçlar bulunur. Gürcistan ile kara sınırımız vardır; ayrıca Karadeniz kıyısında deniz komşuluğumuz da bulunur.”
* **narrationSegments:**

  1. “Türkiye'nin kuzeydoğusunda Gürcistan bulunur.”
  2. “Başkenti Tiflis'tir.”
  3. “Resmî dili Gürcüce, para birimi Laridir.”
  4. “Beyaz bayrağının üzerinde kırmızı haçlar bulunur.”
  5. “Gürcistan ile kara sınırımız vardır; ayrıca Karadeniz kıyısında deniz komşuluğumuz da bulunur.”
* **visualTransformation:**

  * `initialState`: Türkiye'nin kuzeydoğu sınır bölgesi tam net.
  * `action`: Gürcistan alanı vurgulanır; Tiflis fotoğrafı açılır; Lari ve Gürcüce bilgileri sırayla belirir; bayrak yakınlaşması yapılır; Karadeniz kıyısı gösterilir.
  * `finalState`: Gürcistan'ın konumu ve temel ülke bilgileri.
  * `physicalMovement`: Haritada kuzeydoğuya kayma; şehir fotoğrafına geçiş; bayrak üzerindeki haçların sırayla vurgulanması.
  * `educationalMeaning`: Gürcistan'ın Türkiye'ye göre konumu ve temel özellikleri öğrenilir.
* **cueBeats:**

  1. `phrase`: “kuzeydoğusunda Gürcistan” — ülke alanı vurgulanır.
  2. `phrase`: “Başkenti Tiflis'tir” — Tiflis fotoğrafı belirir.
  3. `phrase`: “Gürcüce, para birimi Laridir” — dil ve para birimi sırayla açılır.
  4. `phrase`: “kırmızı haçlar” — bayraktaki haçlar sırayla vurgulanır.
  5. `phrase`: “Karadeniz kıyısında” — deniz kıyısı çizgisi vurgulanır.
* **typography:** “Tiflis • Gürcüce • Lari”
* **soundDesign:** Harita ve fotoğraf geçişlerinde sakin ses.

## Sahne 12 — Ermenistan

* **sceneId:** `s12-armenia`
* **title:** Ermenistan'ı tanıyalım
* **learningObjective:** Ermenistan'ın başkentini, bayrağını, dilini ve para birimini öğrenir.
* **archetype:** `macro-focus`
* **narrationScript:** “Türkiye'nin doğu komşularından Ermenistan'ın başkenti Erivan'dır. Resmî dili Ermenice, para birimi Dramdır. Bayrağı yukarıdan aşağıya kırmızı, mavi ve turuncu olmak üzere üç yatay şeritten oluşur.”
* **narrationSegments:**

  1. “Türkiye'nin doğu komşularından Ermenistan'ın başkenti Erivan'dır.”
  2. “Resmî dili Ermenice, para birimi Dramdır.”
  3. “Bayrağı yukarıdan aşağıya kırmızı, mavi ve turuncu olmak üzere üç yatay şeritten oluşur.”
* **visualTransformation:**

  * `initialState`: Ermenistan'ın haritadaki konumu ve gerçek bayrağı.
  * `action`: Erivan fotoğrafı ve adı belirir; dil ve para birimi sırasıyla açılır; bayrağın üç şeridi tek tek vurgulanır.
  * `finalState`: Ermenistan'ın konumu, başkenti ve bayrak özellikleri.
  * `physicalMovement`: Harita yakınlaşması; şehir fotoğrafına geçiş; bayrak şeritlerinde yukarıdan aşağıya ışık taraması.
  * `educationalMeaning`: Ermenistan'ın temel ülke bilgileri görsel ve işitsel olarak eşleştirilir.
* **cueBeats:**

  1. `phrase`: “başkenti Erivan'dır” — Erivan fotoğrafı belirir.
  2. `phrase`: “Ermenice” — dil bilgisi açılır.
  3. `phrase`: “para birimi Dramdır” — Dram bilgisi açılır.
  4. `phrase`: “kırmızı, mavi ve turuncu” — şeritler sırayla vurgulanır.
* **typography:** “Erivan • Ermenice • Dram”
* **soundDesign:** Bayrak şeritleri vurgulanırken hafif geçiş.

## Sahne 13 — Azerbaycan ve Nahçıvan

* **sceneId:** `s13-nakhchivan`
* **title:** Nahçıvan ile en kısa sınırımız
* **learningObjective:** Nahçıvan Özerk Cumhuriyeti'nin Azerbaycan'a bağlı olduğunu, temel bilgilerini ve Türkiye'nin en kısa kara sınırı olduğunu öğrenir.
* **archetype:** `spatial-transformation`
* **narrationScript:** “Türkiye'nin doğusunda, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti ile kısa bir kara sınırımız vardır. Azerbaycan'ın başkenti Bakü, Nahçıvan'ın başkenti ise Nahçıvan şehridir. Nahçıvan'da kullanılan para birimi Manat, resmî dil Türkçedir. Azerbaycan bayrağında mavi, kırmızı ve yeşil şeritler; hilal ve sekiz köşeli yıldız bulunur. Türkiye'nin en kısa kara sınırı Nahçıvan iledir.”
* **narrationSegments:**

  1. “Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti ile kısa bir kara sınırımız vardır.”
  2. “Azerbaycan'ın başkenti Bakü'dür.”
  3. “Nahçıvan'ın başkenti Nahçıvan şehridir.”
  4. “Nahçıvan'da kullanılan para birimi Manat, resmî dil Türkçedir.”
  5. “Azerbaycan bayrağında mavi, kırmızı ve yeşil şeritler; hilal ve sekiz köşeli yıldız bulunur.”
  6. “Türkiye'nin en kısa kara sınırı Nahçıvan iledir.”
* **visualTransformation:**

  * `initialState`: Türkiye-Nahçıvan bağlantısı `EurasiaAtlasMap` üzerinde tam net; küçük sınır bölgesi belirgin.
  * `action`: Nahçıvan alanına yakınlaşılır; Azerbaycan ve Nahçıvan ayrımı haritada açıkça gösterilir; Bakü ve Nahçıvan şehir görselleri ayrı zamanlarda açılır; Manat ve Türkçe bilgisi gösterilir; bayrak ayrıntıları yakınlaşır; sınır uzunluğu diğer sınırlarla kıyaslanmadan kısa hat vurgusuyla belirtilir.
  * `finalState`: Nahçıvan'ın konumu ve en kısa sınır bilgisi.
  * `physicalMovement`: Haritada kontrollü yakınlaşma; küçük sınır hattının çizilmesi; bayrak sembollerine makro yaklaşma.
  * `educationalMeaning`: Nahçıvan'ın Azerbaycan'a bağlı özerk cumhuriyet olduğu ve Türkiye'nin en kısa kara sınırına sahip olduğu anlaşılır.
* **cueBeats:**

  1. `phrase`: “Nahçıvan Özerk Cumhuriyeti” — Nahçıvan alanı vurgulanır.
  2. `phrase`: “Azerbaycan'ın başkenti Bakü'dür” — Bakü fotoğrafı belirir.
  3. `phrase`: “Nahçıvan'ın başkenti Nahçıvan şehridir” — Nahçıvan fotoğrafı belirir.
  4. `phrase`: “para birimi Manat” — Manat bilgisi açılır.
  5. `phrase`: “hilal ve sekiz köşeli yıldız” — bayrak sembolleri sırayla yakınlaşır.
  6. `phrase`: “en kısa kara sınırı” — kısa sınır hattı belirginleşir.
* **typography:** “Nahçıvan • Manat • En kısa sınır”
* **soundDesign:** Harita yakınlaşması ve sembol vurgularında sade ses.

## Sahne 14 — İran

* **sceneId:** `s14-iran`
* **title:** İran'ı tanıyalım
* **learningObjective:** İran'ın başkentini, yönetim biçimini, dilini, para birimini, bayrağını ve Gürbulak Sınır Kapısı'nı öğrenir.
* **archetype:** `before-after`
* **narrationScript:** “Doğu komşularımızdan İran'ın başkenti Tahran'dır. İran, İslam Cumhuriyeti yönetim biçimine sahiptir. Resmî dili Farsça, para birimi Riyaldir. Bayrağı yeşil, beyaz ve kırmızı yatay şeritlerden oluşur; ortasında devlet amblemi bulunur. Ağrı ilindeki Gürbulak Sınır Kapısı, İran ile kara yolu bağlantımızı sağlar.”
* **narrationSegments:**

  1. “İran'ın başkenti Tahran'dır.”
  2. “İran, İslam Cumhuriyeti yönetim biçimine sahiptir.”
  3. “Resmî dili Farsça, para birimi Riyaldir.”
  4. “Bayrağı yeşil, beyaz ve kırmızı yatay şeritlerden oluşur.”
  5. “Ortada devlet amblemi bulunur.”
  6. “Ağrı ilindeki Gürbulak Sınır Kapısı, İran ile kara yolu bağlantımızı sağlar.”
* **visualTransformation:**

  * `initialState`: İran bayrağı tam net; haritada Türkiye-İran sınır bölgesi arka planda.
  * `action`: Tahran fotoğrafı, yönetim biçimi, Farsça ve Riyal bilgileri sırayla açılır; bayrak şeritleri ve amblemi yakınlaşır; haritada Ağrı ve Gürbulak konumu belirir; gerçek sınır kapısı fotoğrafına geçilir.
  * `finalState`: İran'ın temel bilgileri ve Gürbulak geçişinin konumu.
  * `physicalMovement`: Bayrak makro yakınlaşması; haritada doğu sınırına kayma; sınır kapısı fotoğrafına geçiş.
  * `educationalMeaning`: İran'ın temel özellikleri ve Türkiye ile kara yolu bağlantısı öğrenilir.
* **cueBeats:**

  1. `phrase`: “başkenti Tahran'dır” — Tahran fotoğrafı belirir.
  2. `phrase`: “İslam Cumhuriyeti” — yönetim biçimi etiketi açılır.
  3. `phrase`: “Farsça” — dil bilgisi açılır.
  4. `phrase`: “para birimi Riyaldir” — Riyal bilgisi açılır.
  5. `phrase`: “yeşil, beyaz ve kırmızı” ve “devlet amblemi” — şeritler ve merkez amblemi sırayla vurgulanır.
  6. `phrase`: “Gürbulak Sınır Kapısı” — harita işareti ve gerçek fotoğraf belirir.
* **typography:** “Tahran • Farsça • Riyal”
* **soundDesign:** Bayrak ve sınır kapısı geçişlerinde sakin, bilgilendirici ses.

## Sahne 15 — Iğdır: Üç komşulu il

* **sceneId:** `s15-igdir-three-neighbors`
* **title:** Iğdır'ın üç komşusu
* **learningObjective:** Iğdır'ın Ermenistan, Nahçıvan ve İran ile sınırı olan tek il olduğunu öğrenir.
* **archetype:** `spatial-transformation`
* **narrationScript:** “Iğdır, Türkiye'de üç farklı komşuyla sınırı bulunan özel bir konuma sahiptir. Bu komşular Ermenistan, Nahçıvan ve İran'dır. Haritada Iğdır'ın çevresindeki bu üç sınır yönünü tek tek inceleyelim.”
* **narrationSegments:**

  1. “Iğdır, Türkiye'de üç farklı komşuyla sınırı bulunan özel bir konuma sahiptir.”
  2. “Bu komşular Ermenistan'dır.”
  3. “Bir diğeri Nahçıvan'dır.”
  4. “Üçüncü komşusu ise İran'dır.”
* **visualTransformation:**

  * `initialState`: Iğdır ve çevresini gösteren harita yakın planı.
  * `action`: Ermenistan yönündeki sınır, ardından Nahçıvan yönü, sonra İran yönü ayrı ayrı vurgulanır.
  * `finalState`: Iğdır'dan üç komşuya uzanan üç ayrı sınır yönü.
  * `physicalMovement`: `EurasiaAtlasMap` üzerinde üç farklı yöne sırayla kamera kayması; her yön seslendirme sırasında tek tek belirginleşir.
  * `educationalMeaning`: Iğdır'ın üç farklı komşu ülke/bölgeyle sınır ilişkisi zihinde harita üzerinden yerleşir.
* **cueBeats:**

  1. `phrase`: “Iğdır” — il konumu belirir.
  2. `phrase`: “Ermenistan” — yalnızca Ermenistan yönü vurgulanır.
  3. `phrase`: “Nahçıvan” — vurgu Nahçıvan yönüne geçer.
  4. `phrase`: “İran'dır” — vurgu İran yönüne geçer.
* **typography:** “Iğdır • 3 komşu”
* **soundDesign:** Her yön değişiminde hafif mekânsal geçiş.

## Sahne 16 — Irak

* **sceneId:** `s16-iraq`
* **title:** Irak'ı tanıyalım
* **learningObjective:** Irak'ın başkentini, yönetim biçimini, dillerini, para birimini, bayrağını ve Hakkâri'nin sınır ilişkisini öğrenir.
* **archetype:** `macro-focus`
* **narrationScript:** “Güney komşularımızdan Irak'ın başkenti Bağdat'tır. Irak cumhuriyet sistemiyle yönetilir. Resmî dilleri Arapça ve Kürtçedir; para birimi Dinardır. Bayrağı kırmızı, beyaz ve siyah yatay şeritlerden oluşur. Beyaz şeridinde Kufi yazıyla Allahu Ekber ifadesi bulunur. Hakkâri ilimiz hem Irak hem de İran ile sınır komşusudur.”
* **narrationSegments:**

  1. “Irak'ın başkenti Bağdat'tır.”
  2. “Irak cumhuriyet sistemiyle yönetilir.”
  3. “Resmî dilleri Arapça ve Kürtçedir.”
  4. “Para birimi Dinardır.”
  5. “Bayrağı kırmızı, beyaz ve siyah yatay şeritlerden oluşur.”
  6. “Beyaz şeridinde Kufi yazıyla Allahu Ekber ifadesi bulunur.”
  7. “Hakkâri ilimiz hem Irak hem de İran ile sınır komşusudur.”
* **visualTransformation:**

  * `initialState`: Irak'ın gerçek bayrağı ve Türkiye'nin güneydoğu sınır bölgesi.
  * `action`: Bağdat fotoğrafı; yönetim, dil ve para birimi bilgileri sırayla belirir; bayrak şeritleri ve yazı ayrıntısı yakınlaşır; haritada Hakkâri'nin Irak ve İran yönleri vurgulanır.
  * `finalState`: Irak'ın temel ülke bilgileri ve Hakkâri'nin iki komşu yönü.
  * `physicalMovement`: Bayrağa makro yaklaşma; yazı ayrıntısını okunabilir ve doğru lisanslı görsel üzerinden gösterme; haritada Hakkâri'ye kayma.
  * `educationalMeaning`: Irak'ın temel özellikleri ve Hakkâri'nin iki komşusuyla olan sınır ilişkisi öğrenilir.
* **cueBeats:**

  1. `phrase`: “başkenti Bağdat'tır” — Bağdat fotoğrafı belirir.
  2. `phrase`: “cumhuriyet sistemiyle” — yönetim bilgisi açılır.
  3. `phrase`: “Arapça ve Kürtçedir” — diller sırayla gösterilir.
  4. `phrase`: “para birimi Dinardır” — Dinar bilgisi açılır.
  5. `phrase`: “kırmızı, beyaz ve siyah” — şeritler sırayla vurgulanır.
  6. `phrase`: “Kufi yazıyla Allahu Ekber” — bayrağın beyaz şeridindeki gerçek ayrıntıya yaklaşılır.
  7. `phrase`: “Hakkâri ilimiz” — Hakkâri ve iki komşu yönü haritada belirir.
* **typography:** “Bağdat • Arapça • Kürtçe • Dinar”
* **soundDesign:** Bayrak yakınlaşmasında sade vurgu; harita geçişinde hafif ses.

## Sahne 17 — Suriye ve en uzun sınırımız

* **sceneId:** `s17-syria-longest-border`
* **title:** En uzun kara sınırımız
* **learningObjective:** Suriye'nin başkentini, dilini, para birimini, bayrak tasvirini ve Türkiye'nin en uzun kara sınırının Suriye ile olduğunu öğrenir.
* **archetype:** `timeline-map`
* **narrationScript:** “Güney komşumuz Suriye'nin başkenti Şam'dır. Resmî dili Arapça, para birimi Suriye Lirasıdır. Ders içeriğimizde Suriye bayrağı kırmızı, beyaz ve siyah yatay şeritler ile orta bölümündeki iki yeşil yıldızla tanıtılır. Türkiye'nin kara sınırı uzunluğu bakımından en uzun sınırı Suriye iledir. Suriye ile Akdeniz üzerinden deniz komşuluğumuz da bulunur.”
* **narrationSegments:**

  1. “Suriye'nin başkenti Şam'dır.”
  2. “Resmî dili Arapça, para birimi Suriye Lirasıdır.”
  3. “Ders içeriğimizde Suriye bayrağı kırmızı, beyaz ve siyah yatay şeritler ile orta bölümündeki iki yeşil yıldızla tanıtılır.”
  4. “Türkiye'nin kara sınırı uzunluğu bakımından en uzun sınırı Suriye iledir.”
  5. “Suriye ile Akdeniz üzerinden deniz komşuluğumuz da bulunur.”
* **visualTransformation:**

  * `initialState`: Türkiye-Suriye güney sınır hattı haritada tam net; bayrak görseli kullanılacaksa lisans ve güncellik kontrolü yapılmış olmalı.
  * `action`: Şam fotoğrafı; Arapça ve Suriye Lirası bilgileri sırayla belirir; ders materyalindeki bayrak tarifi görsel kaynakla dikkatle eşleştirilir; Türkiye-Suriye kara sınırı harita boyunca çizilir; Akdeniz kıyısı ayrıca vurgulanır.
  * `finalState`: Suriye'nin temel bilgileri ve en uzun kara sınırı vurgusu.
  * `physicalMovement`: Haritada güney sınırı boyunca kontrollü kamera hareketi; sınır çizgisinin uzun bir hat olarak izlenmesi; Akdeniz kıyısına kayma.
  * `educationalMeaning`: En uzun sınır bilgisinin harita üzerindeki kapsamı ve Suriye'nin temel özellikleri kavranır.
* **cueBeats:**

  1. `phrase`: “başkenti Şam'dır” — Şam fotoğrafı belirir.
  2. `phrase`: “Arapça” — dil bilgisi açılır.
  3. `phrase`: “Suriye Lirasıdır” — para birimi açılır.
  4. `phrase`: “iki yeşil yıldız” — yalnızca kaynakta tarif edilen bayrak ayrıntısı yakınlaşır.
  5. `phrase`: “en uzun sınırı Suriye iledir” — güney sınır hattı boyunca kamera ilerler.
  6. `phrase`: “Akdeniz üzerinden deniz komşuluğumuz” — Akdeniz kıyısı vurgulanır.
* **typography:** “Şam • Suriye Lirası • En uzun sınır”
* **soundDesign:** Uzun sınır hattı izlenirken düşük seviyeli akış sesi; dramatik/gerilimli ton kullanma.

## Sahne 18 — Sekiz kara komşusunun genel görünümü

* **sceneId:** `s18-eight-neighbors-overview`
* **title:** Sekiz kara komşumuzu bulalım
* **learningObjective:** Türkiye'nin sekiz kara sınır komşusunu harita üzerinde tanır ve adlandırır.
* **archetype:** `data-visualization`
* **narrationScript:** “Şimdi öğrendiklerimizi haritada bir araya getirelim. Kuzeybatıda Bulgaristan, batıda Yunanistan; kuzeydoğuda Gürcistan; doğuda Ermenistan, Nahçıvan ve İran; güneyde Irak ve Suriye bulunur. Böylece Türkiye'nin sekiz kara sınır komşusunu tamamlamış olduk.”
* **narrationSegments:**

  1. “Kuzeybatıda Bulgaristan.”
  2. “Batıda Yunanistan.”
  3. “Kuzeydoğuda Gürcistan.”
  4. “Doğuda Ermenistan.”
  5. “Doğuda Nahçıvan.”
  6. “Doğuda İran.”
  7. “Güneyde Irak.”
  8. “Güneyde Suriye.”
  9. “Böylece Türkiye'nin sekiz kara sınır komşusunu tamamlamış olduk.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası tam net; çevresindeki ülke alanları sade.
  * `action`: Her komşu ülke adı seslendirmede geçtikçe haritada yalnızca ilgili ülke vurgulanır. Önceki vurgular düşük seviyede kalabilir; tüm etiketler aynı anda açılmaz.
  * `finalState`: Sekiz komşunun tamamı harita üzerinde okunaklı biçimde etiketlenir.
  * `physicalMovement`: `EurasiaAtlasMap` üzerinde yönlere göre kamera kayması; her ülke sırasıyla vurgulanır.
  * `educationalMeaning`: Ülkelerin adları ve Türkiye'ye göre yönleri bir bütün olarak pekişir.
* **cueBeats:**

  1. `phrase`: “Bulgaristan” — kuzeybatı vurgusu.
  2. `phrase`: “Yunanistan” — batı vurgusu.
  3. `phrase`: “Gürcistan” — kuzeydoğu vurgusu.
  4. `phrase`: “Ermenistan”, “Nahçıvan”, “İran” — doğu komşuları tek tek.
  5. `phrase`: “Irak” ve “Suriye” — güney komşuları tek tek.
  6. `phrase`: “sekiz kara sınır komşusunu” — sekiz ülke etiketi haritada tamamlanır.
* **typography:** “8 kara sınır komşusu”
* **soundDesign:** Her ülke vurgusunda hafif ve tutarlı ses; finalde sade tamamlanma tonu.

## Sahne 19 — Sınırların genel özellikleri

* **sceneId:** `s19-border-features`
* **title:** Sınırlarımızın özellikleri
* **learningObjective:** En uzun/en kısa kara sınırını, hem kara hem deniz komşularını ve Karadeniz'e kıyısı olan komşuları ayırt eder.
* **archetype:** `before-after`
* **narrationScript:** “Türkiye'nin en uzun kara sınırı Suriye, en kısa kara sınırı ise Nahçıvan iledir. Bulgaristan, Yunanistan, Gürcistan ve Suriye ile hem kara hem deniz komşuluğumuz vardır. Karadeniz'e doğrudan kıyısı olan komşularımız Bulgaristan ve Gürcistan'dır.”
* **narrationSegments:**

  1. “Türkiye'nin en uzun kara sınırı Suriye iledir.”
  2. “En kısa kara sınırı ise Nahçıvan iledir.”
  3. “Bulgaristan ile hem kara hem deniz komşuluğumuz vardır.”
  4. “Yunanistan ile hem kara hem deniz komşuluğumuz vardır.”
  5. “Gürcistan ile hem kara hem deniz komşuluğumuz vardır.”
  6. “Suriye ile hem kara hem deniz komşuluğumuz vardır.”
  7. “Karadeniz'e doğrudan kıyısı olan komşularımız Bulgaristan ve Gürcistan'dır.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası; Suriye sınırı ana odak.
  * `action`: Önce Suriye'nin uzun sınır hattı vurgulanır; ardından Nahçıvan'ın kısa sınır parçasına yakınlaşılır. Sonraki aşamada dört kara+deniz komşusu tek tek haritada belirtilir. En son Karadeniz'e kıyısı olan Bulgaristan ve Gürcistan vurgulanır.
  * `finalState`: Sınır özelliklerini gösteren sade harita; uzun/kısa sınır ve deniz komşuluğu ayrımları net.
  * `physicalMovement`: Uzun sınır boyunca kamera hareketi; Nahçıvan'a yakınlaşma; deniz kıyı çizgilerinin ayrı ayrı belirginleşmesi.
  * `educationalMeaning`: Sınır uzunluğu ve deniz komşuluğu kavramları karıştırılmadan öğrenilir.
* **cueBeats:**

  1. `phrase`: “en uzun kara sınırı Suriye” — Suriye sınır hattı vurgulanır.
  2. `phrase`: “en kısa kara sınırı ise Nahçıvan” — Nahçıvan hattına yakınlaşılır.
  3. `phrase`: “Bulgaristan” — kara ve deniz ilişkisi sırayla gösterilir.
  4. `phrase`: “Yunanistan” — kara ve deniz ilişkisi sırayla gösterilir.
  5. `phrase`: “Gürcistan” — kara ve deniz ilişkisi sırayla gösterilir.
  6. `phrase`: “Suriye” — kara ve deniz ilişkisi sırayla gösterilir.
  7. `phrase`: “Karadeniz'e doğrudan kıyısı” — yalnızca Bulgaristan ve Gürcistan kıyıları vurgulanır.
* **typography:** “En uzun: Suriye • En kısa: Nahçıvan”
* **soundDesign:** Harita üzerinde uzun/kısa hareketlerde yumuşak geçiş; kıyı vurgusunda hafif dalga ambiyansı.

## Sahne 20 — Hakkâri'nin iki komşusu

* **sceneId:** `s20-hakkari-neighbors`
* **title:** Hakkâri'nin iki sınır komşusu
* **learningObjective:** Hakkâri'nin İran ve Irak ile sınır komşusu olduğunu öğrenir.
* **archetype:** `spatial-transformation`
* **narrationScript:** “Hakkâri, Türkiye'nin doğu ve güneydoğu sınır bölgesinde yer alır. Bu ilimiz hem İran hem de Irak ile sınır komşusudur. Haritada Hakkâri'nin çevresindeki iki komşu yönünü ayrı ayrı görelim.”
* **narrationSegments:**

  1. “Hakkâri, Türkiye'nin doğu ve güneydoğu sınır bölgesinde yer alır.”
  2. “Bu ilimiz İran ile sınır komşusudur.”
  3. “Aynı zamanda Irak ile de sınır komşusudur.”
* **visualTransformation:**

  * `initialState`: Hakkâri konumu haritada tam net.
  * `action`: Önce İran yönü, ardından Irak yönü vurgulanır.
  * `finalState`: Hakkâri ve iki komşu ülke yönünü gösteren harita.
  * `physicalMovement`: Haritada Hakkâri'ye yaklaşma; iki sınır yönünün sırayla çizilmesi.
  * `educationalMeaning`: Hakkâri'nin iki ülkeyle sınır ilişkisi konumsal olarak pekişir.
* **cueBeats:**

  1. `phrase`: “Hakkâri” — il noktası belirir.
  2. `phrase`: “İran ile sınır komşusudur” — İran yönü vurgulanır.
  3. `phrase`: “Irak ile de sınır komşusudur” — Irak yönü vurgulanır.
* **typography:** “Hakkâri • İran • Irak”
* **soundDesign:** İki yön değişiminde hafif harita geçiş sesi.

## Sahne 21 — Sınır kapısı ne işe yarar?

* **sceneId:** `s21-border-gate`
* **title:** Sınır kapısının görevi
* **learningObjective:** Sınır kapısının insan geçişleri ve ticaret için resmî kontrol noktası olduğunu açıklar.
* **archetype:** `interface-simulation`
* **narrationScript:** “İki ülke arasındaki kara sınırında herkes istediği yerden geçmez. İnsanların ve ticari araçların geçişi resmî sınır kapılarında kontrol edilir. Sınır kapıları, ülkeler arasındaki geçiş ve ticaretin düzenli biçimde yapılmasına yardımcı olur.”
* **narrationSegments:**

  1. “İki ülke arasındaki kara sınırında herkes istediği yerden geçmez.”
  2. “İnsanların geçişi resmî sınır kapılarında kontrol edilir.”
  3. “Ticari araçların geçişi de kontrol edilir.”
  4. “Sınır kapıları, geçiş ve ticaretin düzenli biçimde yapılmasına yardımcı olur.”
* **visualTransformation:**

  * `initialState`: Gerçek bir sınır kapısı fotoğrafı veya lisanslı gerçek görüntü tam net.
  * `action`: Fotoğraf üzerinde kontrol noktası, yolcu geçişi ve ticari araç geçişi seslendirme sırasına göre ayrı ayrı vurgulanır. İnsan veya araç hareketi fotoğrafın üstüne bindirilmiş çizgi film animasyonu şeklinde yapılmaz.
  * `finalState`: Sınır kapısının resmî geçiş ve kontrol noktası olduğu anlaşılır.
  * `physicalMovement`: Fotoğraf üzerinde kontrollü kamera kayması; ilgili alanların sıralı çerçevelenmesi.
  * `educationalMeaning`: Sınır kapısının işlevi gerçek bir görsel üzerinden somutlaştırılır.
* **cueBeats:**

  1. `phrase`: “herkes istediği yerden geçmez” — sınır hattı vurgulanır.
  2. `phrase`: “İnsanların geçişi” — yolcu kontrol bölgesi yakınlaşır.
  3. `phrase`: “Ticari araçların geçişi” — araç kontrol bölgesi yakınlaşır.
  4. `phrase`: “geçiş ve ticaretin düzenli” — tüm sınır kapısı fotoğrafı tekrar görünür.
* **typography:** “Resmî geçiş ve kontrol noktası”
* **soundDesign:** Düşük seviyeli gerçek ortam ambiyansı; siren, alarm veya gerilim sesi yok.

## Sahne 22 — Bilgileri kaydet: ülke bilgi defteri

* **sceneId:** `s22-record-country-facts`
* **title:** Ülke bilgilerini düzenle
* **learningObjective:** Araştırma sonunda doğrulanan bilgilerin düzenli not veya özet tablo hâlinde kaydedilmesini pekiştirir.
* **archetype:** `process-flow`
* **narrationScript:** “Araştırmamızda bulduğumuz bilgileri dağınık bırakmayız. Ülke adını, başkentini ve para birimini düzenli bir tabloya kaydedebiliriz. Bilgileri hangi kaynaklardan aldığımızı da yazmayı unutmamalıyız.”
* **narrationSegments:**

  1. “Bulduğumuz bilgileri dağınık bırakmayız.”
  2. “Ülke adını tabloya kaydedebiliriz.”
  3. “Başkentini kaydedebiliriz.”
  4. “Para birimini kaydedebiliriz.”
  5. “Bilgileri hangi kaynaklardan aldığımızı da yazmayı unutmamalıyız.”
* **visualTransformation:**

  * `initialState`: Boş ama gerçekçi bir araştırma defteri/çalışma sayfası.
  * `action`: Ülke adı, başkent, para birimi ve kaynak alanları seslendirme sırasıyla tek tek doldurulur. Aynı anda tüm satırları açma.
  * `finalState`: Düzenli, kaynak bilgisi bulunan örnek araştırma kaydı.
  * `physicalMovement`: Kalem/işaretçi hareketiyle alanların sırayla doldurulması; kaynakça alanının en son açılması.
  * `educationalMeaning`: Araştırma verilerinin düzenli kaydedilmesi ve kaynakların belirtilmesi alışkanlığı kazanılır.
* **cueBeats:**

  1. `phrase`: “dağınık bırakmayız” — dağınık notlar düzenli sayfaya dönüşür.
  2. `phrase`: “Ülke adını” — yalnızca ülke alanı dolar.
  3. `phrase`: “Başkentini” — başkent alanı dolar.
  4. `phrase`: “Para birimini” — para birimi alanı dolar.
  5. `phrase`: “hangi kaynaklardan aldığımızı” — kaynakça alanı açılır.
* **typography:** “Bilgiyi düzenli kaydet”
* **soundDesign:** Yazma hareketine eşlik eden çok hafif kalem sesi.

## Sahne 23 — Konu özeti

* **sceneId:** `s23-summary`
* **title:** Öğrendiklerimizi toparlayalım
* **learningObjective:** Sekiz komşuyu, temel sınır özelliklerini ve araştırma-doğrulama adımlarını sentezler.
* **archetype:** `data-visualization`
* **narrationScript:** “Türkiye'nin sekiz kara sınır komşusu Bulgaristan, Yunanistan, Gürcistan, Ermenistan, Nahçıvan, İran, Irak ve Suriye'dir. En uzun kara sınırımız Suriye, en kısa sınırımız Nahçıvan iledir. Edirne'nin Bulgaristan ve Yunanistan'la, Hakkâri'nin İran ve Irak'la, Iğdır'ın ise Ermenistan, Nahçıvan ve İran'la sınırı vardır. Komşularımızı araştırırken güvenilir kaynak seçer, bilgileri karşılaştırır, doğrular ve kaydederiz.”
* **narrationSegments:**

  1. “Türkiye'nin sekiz kara sınır komşusu Bulgaristan, Yunanistan, Gürcistan, Ermenistan, Nahçıvan, İran, Irak ve Suriye'dir.”
  2. “En uzun kara sınırımız Suriye, en kısa sınırımız Nahçıvan iledir.”
  3. “Edirne'nin Bulgaristan ve Yunanistan'la sınırı vardır.”
  4. “Hakkâri'nin İran ve Irak'la sınırı vardır.”
  5. “Iğdır'ın Ermenistan, Nahçıvan ve İran'la sınırı vardır.”
  6. “Komşularımızı araştırırken güvenilir kaynak seçer, bilgileri karşılaştırır, doğrular ve kaydederiz.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası ve komşu ülke etiketleri; ana harita tam net.
  * `action`: Sekiz ülke seslendirme sırasına uygun olarak haritada vurgulanır; ardından uzun/kısa sınır, üç il örneği ve araştırma adımları ayrı kısa görsel hareketlerle gösterilir. Her yeni bilgi kendi cümlesiyle açılır.
  * `finalState`: Türkiye haritası üzerinde sekiz komşu ve yanında kısa araştırma akışı.
  * `physicalMovement`: Haritada yönlere göre kısa kamera hareketleri; il işaretlerinin sırayla belirginleşmesi; son aşamada kaynak seçme-doğrulama-kaydetme akışının çizilmesi.
  * `educationalMeaning`: Konunun coğrafi ve araştırma becerisi boyutları bütünleştirilir.
* **cueBeats:**

  1. `phrase`: “sekiz kara sınır komşusu” — sekiz ülke haritada sırayla belirir.
  2. `phrase`: “en uzun kara sınırımız Suriye” — Suriye hattı vurgulanır.
  3. `phrase`: “en kısa sınırımız Nahçıvan” — Nahçıvan hattı vurgulanır.
  4. `phrase`: “Edirne'nin Bulgaristan ve Yunanistan'la” — Edirne işareti ve iki yön.
  5. `phrase`: “Hakkâri'nin İran ve Irak'la” — Hakkâri işareti ve iki yön.
  6. `phrase`: “Iğdır'ın Ermenistan, Nahçıvan ve İran'la” — Iğdır işareti ve üç yön.
  7. `phrase`: “karşılaştırır, doğrular ve kaydederiz” — üç aşamalı araştırma akışı.
* **typography:** “Araştır • Doğrula • Kaydet”
* **soundDesign:** Sakin ve toparlayıcı müzik; her ana vurguya hafif geçiş.

## Sahne 24 — Çözümlü kontrol: Komşuyu bul

* **sceneId:** `s24-check-neighbor`
* **title:** Haritada komşuyu bul
* **learningObjective:** Harita üzerinden ülke-konum bilgisini kullanarak soruyu adım adım çözer.
* **archetype:** `knowledge-challenge`
* **narrationScript:** “İlk sorumuz: Türkiye'nin kuzeybatısında hangi komşu ülke bulunur? Önce haritada Türkiye'nin kuzeybatı yönünü bul. Bu bölgede Bulgaristan yer alır. Doğru cevap Bulgaristan.”
* **narrationSegments:**

  1. “İlk sorumuz: Türkiye'nin kuzeybatısında hangi komşu ülke bulunur?”
  2. “Önce haritada Türkiye'nin kuzeybatı yönünü bul.” — `pauseAfterSec: 2`
  3. “Bu bölgede Bulgaristan yer alır.”
  4. “Doğru cevap Bulgaristan.”
* **visualTransformation:**

  * `initialState`: Türkiye haritası tam net, ülke etiketleri kapalı.
  * `action`: Soru görünür; düşünme süresi verilir; kuzeybatı yönü işaretlenir; Bulgaristan etiketi açılır.
  * `finalState`: Bulgaristan doğru cevap olarak haritada gösterilir.
  * `physicalMovement`: Harita üzerinde kuzeybatı yönüne kamera kayması; doğru ülke alanının vurgulanması.
  * `educationalMeaning`: Öğrenci yön bilgisini harita üzerinde kullanarak cevap verir.
* **cueBeats:**

  1. `phrase`: “hangi komşu ülke bulunur?” — soru metni görünür.
  2. `phrase`: “kuzeybatı yönünü bul” — yön oku belirir.
  3. `phrase`: “Bulgaristan yer alır” — Bulgaristan alanı netleşir.
  4. `phrase`: “Doğru cevap Bulgaristan” — cevap etiketi belirir.
* **typography:** “Kuzeybatıdaki komşumuz?”
* **soundDesign:** Düşünme aralığında sessizlik; cevapta yumuşak doğrulama tonu.

## Sahne 25 — Çözümlü kontrol: En kısa sınır

* **sceneId:** `s25-check-shortest-border`
* **title:** En kısa kara sınırımız hangisi?
* **learningObjective:** En kısa kara sınırın Nahçıvan ile olduğunu hatırlar ve haritada bulur.
* **archetype:** `knowledge-challenge`
* **narrationScript:** “İkinci soru: Türkiye'nin en kısa kara sınırı hangi komşusuyla paylaşılır? Biraz düşün. Bu sınır, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti iledir. Cevabımız Nahçıvan.”
* **narrationSegments:**

  1. “Türkiye'nin en kısa kara sınırı hangi komşusuyla paylaşılır?”
  2. “Biraz düşün.” — `pauseAfterSec: 3`
  3. “Bu sınır, Azerbaycan'a bağlı Nahçıvan Özerk Cumhuriyeti iledir.”
  4. “Cevabımız Nahçıvan.”
* **visualTransformation:**

  * `initialState`: Türkiye'nin doğu sınır bölgesi tam net.
  * `action`: Soru görünür; düşünme süresi; haritada Nahçıvan'a yakınlaşma; doğru cevap etiketi.
  * `finalState`: Nahçıvan sınır parçası net biçimde vurgulanır.
  * `physicalMovement`: Doğu sınırına kontrollü yakınlaşma; küçük sınır hattının belirginleşmesi.
  * `educationalMeaning`: En kısa sınır bilgisini konumuyla birlikte hatırlar.
* **cueBeats:**

  1. `phrase`: “en kısa kara sınırı” — soru metni görünür.
  2. `phrase`: “Biraz düşün” — harita sabitlenir ve bekleme süresi başlar.
  3. `phrase`: “Nahçıvan Özerk Cumhuriyeti” — Nahçıvan alanı belirir.
  4. `phrase`: “Cevabımız Nahçıvan” — cevap etiketi açılır.
* **typography:** “En kısa sınır: Nahçıvan”
* **soundDesign:** Düşünme sırasında sessizlik; cevapta yumuşak doğrulama tonu.

## Sahne 26 — Çözümlü kontrol: Bilgiyi doğrulama

* **sceneId:** `s26-check-verification`
* **title:** Bilgiyi nasıl doğrularız?
* **learningObjective:** Çelişkili bilgi karşısında resmî ve birden fazla güvenilir kaynağı karşılaştırma yöntemini uygular.
* **archetype:** `interface-simulation`
* **narrationScript:** “Son sorumuz: Bir ülkenin para birimi hakkında iki farklı bilgi bulursan ne yapmalısın? İlk gördüğün bilgiyi hemen doğru kabul etmezsin. Resmî kurumların bilgilerini kontrol eder, güvenilir atlas ve ansiklopedilerle karşılaştırırsın. Doğruladığın bilgiyi not eder ve kaynağını yazarsın.”
* **narrationSegments:**

  1. “Bir ülkenin para birimi hakkında iki farklı bilgi bulursan ne yapmalısın?”
  2. “İlk gördüğün bilgiyi hemen doğru kabul etmezsin.” — `pauseAfterSec: 1`
  3. “Resmî kurumların bilgilerini kontrol edersin.”
  4. “Güvenilir atlas ve ansiklopedilerle karşılaştırırsın.”
  5. “Doğruladığın bilgiyi not eder ve kaynağını yazarsın.”
* **visualTransformation:**

  * `initialState`: İki farklı para birimi bilgisi ve araştırma ekranı.
  * `action`: İlk bilgi otomatik onaylanmaz; resmî kaynak kontrolü; atlas/ansiklopedi karşılaştırması; not ve kaynakça alanı sırayla açılır.
  * `finalState`: Doğrulanmış ve kaynağı yazılmış bilgi kaydı.
  * `physicalMovement`: İmleçle kaynak açma, karşılaştırma, doğrulanmış veriyi not alanına taşıma.
  * `educationalMeaning`: Bilgi doğrulama sürecini adım adım uygular.
* **cueBeats:**

  1. `phrase`: “iki farklı bilgi bulursan” — iki sonuç yan yana belirir.
  2. `phrase`: “hemen doğru kabul etmezsin” — otomatik onay işareti geri çekilir.
  3. `phrase`: “Resmî kurumların bilgilerini kontrol” — resmî kaynak açılır.
  4. `phrase`: “atlas ve ansiklopedilerle karşılaştırırsın” — basılı kaynaklar sırayla görünür.
  5. `phrase`: “not eder ve kaynağını yazarsın” — not ve kaynakça alanları doldurulur.
* **typography:** “Kontrol et • Karşılaştır • Kaydet”
* **soundDesign:** Arayüz tıklama sesleri çok hafif; finalde sade tamamlanma tonu.

## Sahne 27 — Kapanış düşünme etkinliği

* **sceneId:** `s27-closing-reflection`
* **title:** Komşularımız neden önemlidir?
* **learningObjective:** Bir ülkenin çok sayıda kara komşusuna sahip olmasının kültürel ve ticari ilişkilere olası katkılarını düşünür.
* **archetype:** `knowledge-challenge`
* **narrationScript:** “Şimdi son bir soru düşünelim. Sence bir ülkenin sekiz farklı devletle kara sınırına sahip olması, komşularıyla kültürel ve ticari ilişkilerine nasıl katkılar sağlar? Farklı ürünlerin taşınması, insanların birbirini tanıması ve kültürlerin paylaşılması üzerine düşünebilirsin. Kendi fikrini bir veya iki cümleyle anlat.”
* **narrationSegments:**

  1. “Bir ülkenin sekiz farklı devletle kara sınırına sahip olması, komşularıyla kültürel ve ticari ilişkilerine nasıl katkılar sağlar?” — `pauseAfterSec: 5`
  2. “Farklı ürünlerin taşınması üzerine düşünebilirsin.” — `pauseAfterSec: 1`
  3. “İnsanların birbirini tanıması ve kültürlerin paylaşılması üzerine de düşünebilirsin.” — `pauseAfterSec: 2`
  4. “Kendi fikrini bir veya iki cümleyle anlat.”
* **visualTransformation:**

  * `initialState`: Türkiye ve komşu ülkeleri gösteren sade harita; ana odak tam net.
  * `action`: Soru belirir; düşünme süresince harita sabit kalır. Ardından ticaret ve kültürel etkileşimi temsil eden gerçekçi, yaşa uygun iki kısa görsel an sırayla gösterilir: sınır kapısından geçen ticari ürün taşıması ve farklı ülkelerden öğrencilerin kültürel ögeleri paylaşması. Bunlar kesin tarihsel olay gibi değil, kavramsal örnek olarak sunulur.
  * `finalState`: Türkiye ve komşularını gösteren harita üzerinde “kültürel paylaşım” ve “ticaret” kavramları sade biçimde görünür.
  * `physicalMovement`: Haritada komşu ülkelere hafif yaklaşma; iki örneğin kısa ve ayrı ayrı gösterimi.
  * `educationalMeaning`: Öğrenci komşuluğun yalnızca sınır çizgisinden ibaret olmadığını; kültürel ve ticari ilişkilere fırsat sağlayabileceğini kendi cümleleriyle düşünür.
* **cueBeats:**

  1. `phrase`: “sekiz farklı devletle kara sınırına sahip olması” — sekiz komşu haritada vurgulanır.
  2. `phrase`: “Farklı ürünlerin taşınması” — sınır kapısı/ticari taşıma görseli açılır.
  3. `phrase`: “kültürlerin paylaşılması” — kültürel paylaşım görseli açılır.
  4. `phrase`: “Kendi fikrini” — son soru ekranda kalır; düşünme süresi korunur.
* **typography:** “Sen olsan nasıl açıklardın?”
* **soundDesign:** Sakin kapanış müziği; düşünme süresinde müzik çok düşük seviyede veya sessiz.

\---

# 6\. İçerik Tutarlılığı ve Doğruluk Kontrolü

Kaynak metinde bazı ifadeler farklı bölümlerde farklı biçimde verilmiştir. Kodlama ajanı bu farklılıkları sessizce tek bir doğruymuş gibi düzeltmemeli ve yeni bilgi uydurmamalıdır.

Özellikle şu noktaları kontrol et:

1. Ayrıntılı Nahçıvan bölümünde Nahçıvan'ın başkentinin Nahçıvan şehri olduğu; Azerbaycan'ın başkentinin Bakü olduğu belirtiliyor. Konu özeti maddesinde ise “Nahçıvan'ın başkenti Bakü” ifadesi geçiyor. Sahne planında ayrıntılı açıklamadaki ayrımı esas al; çelişkiyi proje sahibine raporla.
2. Suriye bayrağına ilişkin ders metnindeki tasvirin güncel kullanım ve kaynak görsellerle uyumunu kontrol et. Ders içeriğinin öğretimsel bağlamını koru; ancak görselin güncel olmadığı veya tarihsel bir tasvire ait olduğu anlaşılırsa bunu açıkça raporla ve doğrulanmamış bayrak görseli kullanma.
3. Ülkelerin para birimleri, resmî dilleri, başkentleri, yönetim biçimleri, sınır kapıları ve deniz komşuluğu bilgilerini görselleştirmeden önce güvenilir kaynaklarla kontrol et. Kaynak metinde bulunmayan ayrıntıyı videoya ekleme.
4. “Sekiz kara sınır komşusu” anlatımında Nahçıvan'ın Azerbaycan'a bağlı özerk cumhuriyet olduğu ayrımını koru; Nahçıvan'ı bağımsız bir devlet gibi sunma.
5. Kaynak metinde Edirne'de beş sınır kapısı bulunduğu belirtiliyor; kapı adları verilmediği için isim uydurma.
6. Harita üzerinde sınır ve kıyı ilişkilerini gösterirken `EurasiaAtlasMap` verisinin doğruluğunu kontrol et. Harita katmanında olmayan veya belirsiz bir sınırı tahmin ederek çizme.

\---

# 7\. Görsel ve Hareket Kalitesi İçin Kabul Kriterleri

* Video statik slayt dizisi gibi görünmemeli; her sahnede anlamlı fiziksel hareket, yakınlaşma, harita kayması, sınır çizimi, bayrak ayrıntısına odaklanma veya arayüz etkileşimi bulunmalı.
* Her sahnede tek ana öğretim hedefi olmalı.
* Birden fazla ülke/şehir/bayrak görseli kullanılıyorsa her biri kendi anlatım anında görünür olmalı.
* Harita etiketleri, bayraklar ve görsel kaynaklar doğru ülkeyle eşleşmeli.
* Tüm metinler 5. sınıf öğrencisinin ekranında rahat okunmalı.
* Mobil görünümde harita ve etiketler birbirini kapatmamalı.
* İlk karede ana görsel tamamen görünür olmalı; soluk placeholder ile başlanmamalı.
* Her `cueBeats.phrase` ilgili `narrationScript` içinde birebir bulunmalı.
* Her görsel öğe seslendirmede açıklanmalı.
* Soru sahnelerinde cevap, `pauseAfterSec` düşünme süresinden önce gösterilmemeli.
* Arka arkaya aynı sahne arketipi kullanılmamalı.
* Seslendirme ve görsel zamanlaması `timeline.ts` ile uyumlu olmalı.
* Gerçek görsellerin lisans ve kaynak bilgileri korunmalı.
* Kodlama ajanı TTS veya MP4 üretmemeli.

\---

# 8\. Teslimat

1. `ulkemize-komsu-devletler` konu slug'ı için sahne planını mevcut video mimarisine uygun şekilde projeye ekle.
2. Wikimedia Commons'tan indirilen, lisansı doğrulanmış görselleri `public/video-assets/ulkemize-komsu-devletler/` altına yerleştir.
3. `/video-onizleme/ulkemize-komsu-devletler` adresinde çalışan canlı önizlemeyi hazırla.
4. Yukarıdaki doğrulama komutlarını çalıştır.
5. Son raporda:

   * Oluşturulan/değiştirilen dosyaları,
   * Kullanılan görsellerin kaynak ve lisanslarını,
   * Önizleme adresini,
   * Doğrulama komutlarının sonuçlarını,
   * Kaynak metindeki çelişkiler ve doğrulanamayan görselleri
açıkça listele.
6. TTS üretme, MP4 render etme, yayınlama veya mevcut başka konuların sahnelerini değiştirme.

**Önemli:** Öncelik, çok sayıda görsel öğe göstermek değil; her sahnede tek bir bilgiyi doğru, anlaşılır ve hareketli biçimde öğretmektir.

