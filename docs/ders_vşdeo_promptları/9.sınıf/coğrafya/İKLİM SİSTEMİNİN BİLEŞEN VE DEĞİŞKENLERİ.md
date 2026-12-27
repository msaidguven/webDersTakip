# DERS TAKİP – 9. SINIF COĞRAFYA
# İKLİM SİSTEMİNİN BİLEŞEN VE DEĞİŞKENLERİ
## PROFESYONEL EĞİTİM VİDEOSU – SAHNE, ANİMASYON VE GÖRSEL ÜRETİM PROMPTU

Sen profesyonel bir eğitim teknolojileri uzmanı, öğretim tasarımcısı, coğrafya eğitimcisi, bilimsel animasyon yönetmeni ve video prodüksiyon mühendisinden oluşan bir ekibin sorumluluğunu üstleniyorsun.

Görevin, Ders Takip platformunun mevcut video sistemini inceleyerek aşağıda tanımlanan konu için profesyonel, animasyon ağırlıklı, bilimsel açıdan doğru ve pedagojik açıdan güçlü bir eğitim videosu hazırlamaktır.

Bu görevde yalnızca sahne planı hazırlamakla yetinme. Projedeki mevcut sahne bileşenlerini kullanarak çalışan, seslendirmeyle senkronize, animasyonları gerçekten hareket eden ve `/video-onizleme` sayfasında izlenebilen bir video deneyimi oluştur.

---

# 1. DERS VE KONU BİLGİLERİ

- Sınıf: 9. Sınıf
- Ders: Coğrafya
- Öğretim haftası: 14. Hafta
- Ünite: Doğal Sistemler ve Süreçler
- Konu: İklim Sisteminin Bileşen ve Değişkenleri
- Konu ID: 1199
- Konu URL: https://www.derstakip.net/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-sisteminin-bilesen-ve-degiskenleri
- Video slug: `iklim-sisteminin-bilesen-ve-degiskenleri`
- Öğrenme çıktısı: COĞ.9.3.2 – İklim sisteminin bileşen ve değişkenlerini çözümleyebilme.

**Süreç bileşenleri:**
1. İklim sisteminin bileşen ve değişkenlerini belirler.
2. İklim sistemine ait değişkenler arasındaki ilişkileri belirler.

Hedef kitle 9. sınıf öğrencileridir. Dil, anlatım, örnekler ve görsel karmaşıklık bu yaş grubuna uygun olmalıdır.

---

# 2. KODLAMAYA BAŞLAMADAN ÖNCE İNCELENECEK DOSYALAR

Öncelikle projedeki aşağıdaki dosyaları oku:

- `AGENTS.md`
- `docs/VIDEO_SYSTEM_RULES.md`
- `docs/VIDEO_QUALITY_CHECKLIST.md`

Ardından mevcut video mimarisini incele.

Özellikle:

- `SceneVisualPlan` tipini ve mevcut sahne tanımlarını incele.
- `VideoStageFrame` ortak bileşenini kullan.
- `EurasiaAtlasMap` harita bileşenini incele ve coğrafi harita gereken sahnelerde kullan.
- `timeline.ts` dosyasındaki ses-görsel senkronizasyon sistemini incele.
- Mevcut `cueBeats` ve `narrationSegments` uygulamasını incele.
- Önceki başarılı video örneklerinin sahne yapılarını incele.
- `/video-onizleme/mondros-ateskes-antlasmasi-ve-isgaller` örneğini referans olarak incele; ancak bu konunun coğrafya olduğunu unutma. Tarih videosundaki görsel dili aynen kopyalama.

Mevcut mimariyle uyumlu olmayan yeni ve bağımsız bir video motoru oluşturma.

Mevcut ortak bileşenleri ve yardımcı fonksiyonları yeniden kullan.

---

# 3. İNDİRİLECEK TELİFSİZ GERÇEK GÖRSELLER (WIKIMEDIA COMMONS)

Aşağıdaki gerçek coğrafi, bilimsel ve görsel materyaller için Wikimedia Commons üzerinden uygun fotoğraf, uydu görüntüsü, bilimsel görsel veya harita bul.

Görselleri şu klasöre indir:

`public/video-assets/iklim-sisteminin-bilesen-ve-degiskenleri/`

## 3.1. İklim sisteminin bileşenleri

1. Dünya'nın uzaydan gerçek fotoğrafı.
2. Pasifik veya Atlas Okyanusu'nun uydu görüntüsü.
3. Büyük bir buzulun gerçek fotoğrafı.
4. Volkanik faaliyet veya lav akıntısı fotoğrafı.
5. Yoğun orman ve bitki örtüsü fotoğrafı.
6. Deniz fitoplanktonlarının uydu görüntüsü.

## 3.2. Atmosfer katmanları

7. Dünya atmosferini gösteren bilimsel katman şeması.
8. Uluslararası Uzay İstasyonu veya Dünya atmosferinin uzaydan çekilmiş görüntüsü.
9. Kutup ışıklarının gerçek fotoğrafı.
10. Meteorun atmosferde oluşturduğu ışık izinin fotoğrafı.
11. Ozon tabakasını gösteren bilimsel görsel.

## 3.3. Sıcaklık ve coğrafi faktörler

12. Dünya'nın farklı enlemlerini gösteren gerçek uydu veya bilimsel Dünya görseli.
13. Dağların kuzey ve güney yamaçlarını gösteren gerçek arazi fotoğrafı.
14. Karla kaplı dağların güney ve kuzey yamaçlarını karşılaştırmaya uygun fotoğraf.
15. Deniz kıyısı ve iç kesim iklimini karşılaştırmaya uygun gerçek fotoğraflar.
16. Büyük şehirlerde kentsel ısı adasını gösteren termal uydu görüntüsü.
17. Termometre veya meteoroloji ölçüm istasyonu fotoğrafı.

## 3.4. Basınç ve atmosfer dolaşımı

18. Aneroid veya cıvalı barometre fotoğrafı.
19. Dünya üzerindeki basınç kuşaklarını gösteren bilimsel harita.
20. İzlanda çevresindeki atmosferik alçak basınç sistemini gösteren meteorolojik harita.
21. Sibirya yüksek basınç sistemini gösteren meteorolojik harita.
22. Asor yüksek basınç sistemini gösteren meteorolojik harita.
23. Basra alçak basınç sistemini gösteren meteorolojik harita.
24. İzobar haritası örneği.

## 3.5. Rüzgârlar

25. Anemometre fotoğrafı.
26. Dünya sürekli rüzgâr sistemlerini gösteren bilimsel harita.
27. Muson yağmurlarını gösteren gerçek fotoğraf.
28. Dağ yamacında fön etkisini anlatmaya uygun gerçek coğrafi fotoğraf.
29. Deniz ve kara meltemlerini anlatmaya uygun kıyı fotoğrafı.
30. Türkiye yerel rüzgâr yönlerini göstermek için kullanılabilecek Türkiye haritası.

## 3.6. Nem ve yağış

31. Higrometre fotoğrafı.
32. Plüviyometre fotoğrafı.
33. Yoğuşma ve bulut oluşumunu gösteren gerçek fotoğraf.
34. Sis oluşumunu gösteren fotoğraf.
35. Yükselim yağışını gösteren bilimsel görsel.
36. Oroğrafik yağışı gösteren dağ ve bulut fotoğrafı.
37. Cephesel yağış oluşumunu gösteren bilimsel görsel.
38. Rize ve Doğu Karadeniz kıyılarının yağışlı ortam fotoğrafı.
39. Tuz Gölü çevresinin kurak peyzaj fotoğrafı.
40. Iğdır Ovası'nın gerçek fotoğrafı.

## Görsel indirme kuralları

- Wikimedia Commons tercih edilecek.
- CC0, Public Domain veya uygun CC-BY-SA lisanslı görseller kullanılacak.
- Lisans ve kaynak bilgileri kaydedilecek.
- Dosya adları anlamlı ve küçük harfli olacak.
- Mümkünse yüksek çözünürlüklü orijinal görseller tercih edilecek.
- Her görsel için hangi sahnede kullanılacağı belirlenecek.
- İndirilen görselin gerçekten ilgili kavramı gösterdiği kontrol edilecek.
- Aynı görseli farklı kavramlar için tekrar tekrar kullanma.
- Çoklu kart kullanılan sahnelerde her kart kendi başlığına uygun gerçek görsele sahip olacak.
- Gerçek fotoğraf gereken bir kavramı ilkel SVG çizimi, emoji, ikon, boş kutu veya ilgisiz stok görselle temsil etme.
- Gerçek fotoğrafın üzerine gereksiz yazı bindirme.
- Harita ve bilimsel diyagramlarda doğru coğrafi bilgi önceliklidir. Fotoğrafla açıklanamayacak süreçler için doğru bilimsel animasyon üret.

Her görselin kaynak ve lisans bilgisini proje kurallarına uygun şekilde kaydet.

---

# 4. GENEL VİDEO SANAT YÖNETİMİ

## Görsel dil

Profesyonel bir bilim ve coğrafya belgeselinin görsel kalitesini hedefle.

- Açık tema.
- Beyaz, açık gri ve çok açık mavi zeminler.
- Koyu lacivert ana metinler.
- Turkuaz ve mavi bilimsel vurgu renkleri.
- Sıcaklık anlatımında kontrollü turuncu ve kırmızı.
- Soğuk hava ve buz anlatımında mavi.
- Alçak ve yüksek basınçta birbirinden kolay ayırt edilen renkler.
- Gerçekçi coğrafi haritalar.
- Temiz, okunabilir ve modern tipografi.
- Mobil ekranda okunabilir metinler.

## Kesinlikle kullanılmayacaklar

- Çizgi film karakterleri.
- Robot maskotlar.
- Çocukça zıplama ve konfeti animasyonları.
- PowerPoint tarzı kutu ve kart dizileri.
- Her sahnede aynı düzen.
- Uzun paragraf biçiminde ekran yazıları.
- Bilimsel olmayan dekoratif grafikler.
- Gerçek harita yerine rastgele şekiller.
- Belge veya fotoğraf yerine siyah yatay çubuklar.
- Anlamı olmayan hareketli çizgiler.
- Sadece opacity değiştirerek hareket varmış izlenimi verme.

## Temel kural: Tek ekran = tek bilgi

Her sahnede yalnızca bir ana kavram ve bir ana görsel odak bulunmalıdır.

Birbiriyle ilişkili kavramlar anlatılsa bile sahneler ayrı ayrı hazırlanmalıdır.

Örneğin:
- Hidrosfer ayrı sahne.
- Litosfer ayrı sahne.
- Kriyosfer ayrı sahne.
- Biyosfer ayrı sahne.
- Atmosfer ayrı sahne.

Aynı şekilde atmosferin beş katmanı tek bir sahneye sıkıştırılmamalıdır. Katmanların her biri ayrı sahnede anlatılmalıdır.

---

# 5. VİDEO AÇILIŞI VE HİKÂYE AKIŞI

Video doğrudan bir problemle başlamalıdır.

İlk beş saniyede öğrencinin dikkatini çeken şu soruyu görselleştir:

"Denizler, buzullar, dağlar ve atmosfer birbirinden tamamen bağımsız mı? Yoksa Dünya'nın iklimini birlikte mi yönetiyorlar?"

İlk karede uzaydan Dünya görüntüsü tam net olmalı.

Dünya üzerinde atmosfer, okyanuslar ve buzulların bulunduğu bölgeler sırasıyla vurgulanmalı.

İlk 5 saniyeden sonra başlık bandı gelsin:

**İKLİM SİSTEMİNİN BİLEŞEN VE DEĞİŞKENLERİ**

Anlatım bir belgesel gibi ilerlesin.

Öğrenciye şu temel düşünceyi kazandır:

"İklim, birbirinden bağımsız hava olaylarının toplamı değildir. Dünya'nın doğal bileşenleri ve atmosferik değişkenleri arasındaki sürekli etkileşimin sonucudur."

---

# 6. AYRINTILI SAHNE PLANI

Aşağıdaki sahneleri sırayla üret.

Her sahnede `SceneVisualPlan` yapısını projenin gerçek tip tanımına uygun biçimde kullan.

Gerekirse mevcut tipin zorunlu alanlarını inceleyerek uyumlu alanlar ekle. Projenin mevcut tiplerini bozma.

Her sahnede aşağıdaki alanlar bulunmalı:

- `sceneId`
- `title`
- `learningObjective`
- `archetype`
- `narrationScript`
- `narrationSegments`
- `visualTransformation`
  - `initialState`
  - `action`
  - `finalState`
  - `physicalMovement`
  - `educationalMeaning`
- `cueBeats`
  - `phrase`
  - `visualAction`
- `typography`
- `soundDesign`

Her `narrationSegments` parçasının süresi ve `pauseAfterSec` değeri mevcut sistemin tiplerine uygun olmalı.

`cueBeats.phrase` ifadeleri seslendirme metninde birebir geçmeli.

Birden fazla görsel olay varsa her biri ayrı cue ile tetiklenmeli.

İlk karede ana görsel her zaman tam görünür olmalı.

---

## BÖLÜM A – İKLİM SİSTEMİNİN DOĞAL BİLEŞENLERİ

### SAHNE 01 – Dünya'nın Birbirine Bağlı Sistemi

- sceneId: `climate-system-opening`
- archetype: `spatial-transformation`

**Öğrenme amacı:** İklim sisteminin tek bir bileşenden değil, etkileşim hâlindeki doğal kürelerden oluştuğunu kavratmak.

**Görsel başlangıç:**

Uzaydan Dünya'nın gerçek görüntüsü tam ekran.

Dünya yavaşça döner.

Atmosfer ince mavi bir tabaka olarak belirginleşir.

Okyanuslar, buzullar, kara yüzeyleri ve bitki örtüsü sırasıyla vurgulanır.

**Animasyon:**

Dünya'nın üzerinde beş doğal bileşenin konumları görsel olarak belirginleşir. Aralarında dolaşan ince ve kontrollü enerji ve madde akışları görünür.

**Seslendirme:**

"Denizler, buzullar, dağlar ve atmosfer... Bunlar birbirinden bağımsız mı? Aslında hepsi, Dünya'nın iklimini birlikte şekillendiriyor. İklim sistemi, beş doğal bileşenin sürekli etkileşimiyle çalışan dev bir sistemdir."

**Cue ifadeleri:**
- "Denizler, buzullar, dağlar ve atmosfer"
- "birbirinden bağımsız mı?"
- "beş doğal bileşenin sürekli etkileşimi"

---

### SAHNE 02 – Hidrosfer: Isı Depolayan Okyanuslar

- sceneId: `hydrosphere-heat-storage`
- archetype: `macro-focus`

**Öğrenme amacı:** Hidrosferin enerji depolama ve ısı taşıma görevini kavratmak.

**Görsel:**

Okyanusun gerçek uydu görüntüsü.

Kamera yüzeyden suyun altına doğru yaklaşır.

Güneş enerjisinin su kütlesi tarafından alınması bilimsel animasyonla gösterilir.

Ardından okyanus akıntıları hareket etmeye başlar.

Ekvator'dan kutuplara doğru ısı taşınımı okyanus üzerinde hareketli renk geçişleriyle anlatılır.

**Seslendirme:**

"Hidrosfer, yani Dünya'nın su küresi, Güneş'ten aldığı enerjiyi büyük miktarda depolar. Bu enerjiyi atmosfere yavaşça verir. Okyanus akıntıları da Ekvator'da biriken ısıyı daha yüksek enlemlere taşır. Böylece Dünya'nın sıcaklık dengesi üzerinde etkili olur."

**Cue ifadeleri:**
- "Güneş'ten aldığı enerjiyi"
- "büyük miktarda depolar"
- "Okyanus akıntıları"
- "Ekvator'da biriken ısıyı"
- "daha yüksek enlemlere taşır"

---

### SAHNE 03 – Litosfer: Yer Kabuğunun İklime Etkisi

- sceneId: `lithosphere-climate`
- archetype: `process-flow`

**Öğrenme amacı:** Litosferin yer şekilleri ve volkanik faaliyetlerle iklimi etkilediğini açıklamak.

**Görsel:**

Dünya'nın gerçek jeolojik görüntüsü veya uygun bilimsel görsel.

Kıtaların ve dağlık alanların belirginleşmesi.

Tektonik levhaların yavaş hareketinin bilimsel animasyonu.

Ardından volkanik faaliyet ve atmosferle ilişkili parçacık hareketinin şematik gösterimi.

**Seslendirme:**

"Litosfer, Dünya'nın taş küresidir. Dağların uzanışı hava kütlelerinin hareketini etkileyebilir. Tektonik levha hareketleri ve volkanik faaliyetler de uzun zaman içerisinde iklim koşullarının değişmesine katkıda bulunabilir."

**Cue ifadeleri:**
- "Dünya'nın taş küresidir"
- "Dağların uzanışı"
- "hava kütlelerinin hareketini"
- "volkanik faaliyetler"
- "uzun zaman içerisinde"

---

### SAHNE 04 – Kriyosfer: Buzulların Yansıtıcı Gücü

- sceneId: `cryosphere-albedo`
- archetype: `before-after`

**Öğrenme amacı:** Kriyosferin albedo etkisini kavratmak.

**Görsel:**

Gerçek bir kutup buzulu fotoğrafı.

Güneş ışınları buz yüzeyine ulaşır.

Işınların önemli bir bölümü uzaya geri yansır.

Ardından aynı alanın koyu renkli açık su yüzeyiyle karşılaştırılması.

Buzlu yüzeyde yansımanın daha fazla, koyu su yüzeyinde soğurmanın daha fazla olduğu gösterilir.

**Seslendirme:**

"Kriyosfer, Dünya'nın kar ve buzla kaplı alanlarını kapsar. Bu beyaz yüzeyler, Güneş ışınlarının önemli bir bölümünü uzaya geri yansıtır. Bu özelliğe albedo denir. Buzullar azaldığında daha koyu yüzeyler ortaya çıkar ve daha fazla enerji soğurulur."

**Cue ifadeleri:**
- "kar ve buzla kaplı alanlarını"
- "Güneş ışınlarının önemli bir bölümünü"
- "uzaya geri yansıtır"
- "Bu özelliğe albedo denir"
- "daha fazla enerji soğurulur"

---

### SAHNE 05 – Biyosfer: Canlıların Karbon Dengesi

- sceneId: `biosphere-carbon-cycle`
- archetype: `macro-focus`

**Öğrenme amacı:** Bitkilerin ve fitoplanktonların karbondioksit döngüsündeki rolünü açıklamak.

**Görsel:**

Gerçek orman fotoğrafı.

Kamera yapraklara yaklaşır.

Fotosentez süreci bilimsel animasyonla gösterilir.

Atmosferden bitkiye doğru CO₂ akışı.

Ardından okyanustaki fitoplanktonların uydu görüntüsü.

**Seslendirme:**

"Biyosfer, Dünya'daki canlıların oluşturduğu küredir. Bitkiler fotosentez sırasında atmosferdeki karbondioksiti kullanır. Okyanuslardaki mikroskobik fitoplanktonlar da karbon döngüsüne katkı sağlar. Böylece canlılar atmosferin gaz dengesinde önemli bir rol üstlenir."

**Cue ifadeleri:**
- "Dünya'daki canlıların"
- "fotosentez sırasında"
- "karbondioksiti kullanır"
- "fitoplanktonlar"
- "atmosferin gaz dengesinde"

---

### SAHNE 06 – Atmosfer: İklimin Dinamik Bileşeni

- sceneId: `atmosphere-dynamic-system`
- archetype: `spatial-transformation`

**Öğrenme amacı:** Atmosferin ısı, nem ve bulutları taşıyan dinamik yapısını anlamak.

**Görsel:**

Dünya'nın atmosferini gösteren gerçek uzay fotoğrafı.

Atmosfer katmanı belirginleşir.

Bulutlar, su buharı ve hava akımları hareket eder.

Okyanus üzerinden karaya doğru nem taşınması gösterilir.

**Seslendirme:**

"Atmosfer, Dünya'yı çevreleyen gaz tabakasıdır. Isıyı, nemi ve bulutları taşıdığı için iklim sisteminin en dinamik bileşenidir. Okyanuslardan buharlaşan su, atmosfer aracılığıyla farklı bölgelere taşınabilir."

**Cue ifadeleri:**
- "Dünya'yı çevreleyen gaz tabakasıdır"
- "Isıyı, nemi ve bulutları"
- "en dinamik bileşenidir"
- "Okyanuslardan buharlaşan su"
- "farklı bölgelere taşınabilir"

---

## BÖLÜM B – ATMOSFERİN BEŞ KATMANI

### SAHNE 07 – Atmosferin Dikey Yapısı

- sceneId: `atmosphere-layers-overview`
- archetype: `spatial-transformation`

**Görsel:**

Dünya'nın yüzeyinden uzaya doğru yükselen dikey bilimsel atmosfer kesiti.

Beş katman sırasıyla yerleştirilir.

İlk karede yalnızca Dünya ve troposfer tam net olsun. Diğer katmanlar sıraları geldikçe belirginleşsin.

**Seslendirme:**

"Atmosfer, yerden uzaya doğru beş temel katmana ayrılır. Her katmanın kendine özgü özellikleri vardır. Şimdi bu katmanları Dünya yüzeyinden başlayarak inceleyelim."

---

### SAHNE 08 – Troposfer

- sceneId: `troposphere`
- archetype: `macro-focus`

**Görsel:**

Dünya yüzeyine en yakın atmosfer katmanı yakınlaştırılır.

Bulutlar oluşur.

Yağmur damlaları düşer.

Yükselen hava hareketleri gösterilir.

Troposferin gazların yaklaşık yüzde 80'ini barındırdığı bilgisi ayrı bir görsel cue ile açılır.

**Seslendirme:**

"Troposfer, atmosferin yeryüzüne en yakın katmanıdır. Atmosferik gazların yaklaşık yüzde sekseni burada bulunur. Su buharının tamamına yakını bu katmandadır. Bu nedenle bulut, yağmur ve kar gibi hava olayları troposferde gerçekleşir. Troposfer yerden yayılan enerjiyle ısındığı için yükseldikçe sıcaklık azalır."

**Cue ifadeleri:**
- "yeryüzüne en yakın katmanıdır"
- "yaklaşık yüzde sekseni"
- "Su buharının tamamına yakını"
- "hava olayları troposferde gerçekleşir"
- "yükseldikçe sıcaklık azalır"

---

### SAHNE 09 – Stratosfer

- sceneId: `stratosphere`
- archetype: `macro-focus`

**Görsel:**

Kamera troposferin üzerinden stratosfere yükselir.

Ozon tabakası vurgulanır.

Güneş'ten gelen morötesi ışınların ozon tarafından soğurulması gösterilir.

Sıcaklık profilinin yükseldikçe artması hareketli bir grafikle açıklanır.

**Seslendirme:**

"Stratosfer, troposferin üzerinde bulunur. Ozon tabakası bu katmanda yer alır. Ozon, Güneş'ten gelen zararlı morötesi ışınların önemli bölümünü soğurur. Bu nedenle stratosferde yükseldikçe sıcaklık artar. Bu durum troposferdeki sıcaklık değişiminin tersidir."

**Cue ifadeleri:**
- "troposferin üzerinde"
- "Ozon tabakası"
- "zararlı morötesi ışınların"
- "yükseldikçe sıcaklık artar"
- "tersidir"

---

### SAHNE 10 – Mezosfer

- sceneId: `mesosphere`
- archetype: `process-flow`

**Görsel:**

Uzaydan Dünya'ya doğru gelen meteor.

Meteor mezosfer bölgesine girdiğinde sürtünme ve ısınmayla parçalanarak ışıklı bir iz bırakır.

Bilimsel açıdan doğru bir görsel simülasyon kullan.

**Seslendirme:**

"Mezosfer, stratosferin üzerinde bulunur. Uzaydan Dünya'ya gelen gök taşlarının önemli bir bölümü bu katmanda parçalanır. Böylece yeryüzüne ulaşabilecek gök taşlarına karşı doğal bir koruma oluşur."

**Cue ifadeleri:**
- "stratosferin üzerinde"
- "Uzaydan Dünya'ya gelen"
- "gök taşlarının önemli bir bölümü"
- "bu katmanda parçalanır"
- "doğal bir koruma"

---

### SAHNE 11 – Termosfer

- sceneId: `thermosphere`
- archetype: `macro-focus`

**Görsel:**

Atmosferin üst katmanlarına yüksel.

İyonlaşmış gaz parçacıkları göster.

Kutup ışıklarının gerçek fotoğrafını kullan.

Aurora'nın hareketini bilimsel animasyonla tamamla.

Radyo dalgalarının iyonlaşmış bölgelerle etkileşimi ayrı bir cue ile gösterilsin.

**Seslendirme:**

"Termosfer, atmosferin üst katmanlarından biridir. Burada gazlar iyonlaşır. Bu katman kutup ışıklarının oluştuğu bölgeyi kapsar. İyonlaşmış bölgeler radyo dalgalarının iletimini ve yayılımını etkiler."

**Cue ifadeleri:**
- "gazlar iyonlaşır"
- "kutup ışıklarının oluştuğu"
- "İyonlaşmış bölgeler"
- "radyo dalgalarının iletimini"

---

### SAHNE 12 – Ekzosfer

- sceneId: `exosphere`
- archetype: `spatial-transformation`

**Görsel:**

Kamera atmosferin en dış bölümüne yükselir.

Gaz parçacıklarının yoğunluğu giderek azalır.

Dünya ile uzay arasındaki geçiş görselleştirilir.

**Seslendirme:**

"Ekzosfer, atmosferin en dış katmanıdır. Gaz parçacıkları burada çok seyrektir. Dünya'nın çekim etkisi giderek zayıflar. Ekzosfer, atmosfer ile uzay arasındaki geçiş bölgesidir."

---

### SAHNE 13 – Troposfer ve Stratosfer Karşılaştırması

- sceneId: `troposphere-stratosphere-comparison`
- archetype: `before-after`

**Öğrenme amacı:** İki katmanın hava olayları ve sıcaklık değişimi bakımından farklarını çözümlemek.

**Görsel:**

Atmosferin dikey kesiti.

Sol tarafta troposfer, sağ tarafta stratosfer.

Troposferde:
- Bulut ve yağış hareketleri.
- Yükseldikçe sıcaklık düşüşü.

Stratosferde:
- Ozon tabakası.
- Yükseldikçe sıcaklık artışı.

İki taraftaki sıcaklık yönleri ayrı ayrı hareketli oklarla gösterilsin.

**Seslendirme:**

"Şimdi iki katmanı karşılaştıralım. Troposferde su buharı bulunduğu için hava olayları gerçekleşir. Yükseldikçe sıcaklık düşer. Stratosferde ise ozon tabakası morötesi ışınları soğurur. Bu nedenle yükseldikçe sıcaklık artar."

---

## BÖLÜM C – SICAKLIK DEĞİŞKENİ

### SAHNE 14 – Sıcaklık Diğer Değişkenleri Nasıl Etkiler?

- sceneId: `temperature-main-variable`
- archetype: `process-flow`

**Görsel:**

Dünya'nın bir bölgesine Güneş ışınları gelir.

Yüzey ısınır.

Isınan hava yükselir.

Basınç değişimi meydana gelir.

Rüzgâr oluşumu ve nem taşınımı görselleştirilir.

Her olay ayrı cue ile gösterilir.

**Seslendirme:**

"Sıcaklık, iklim sisteminin temel değişkenlerinden biridir. Çünkü sıcaklık değiştiğinde hava basıncı da değişebilir. Basınç farkları rüzgârları oluşturur. Rüzgârlar ise sıcaklığı ve nemi farklı bölgelere taşır. Böylece iklim değişkenleri birbirini etkileyen bir sistem oluşturur."

---

### SAHNE 15 – Termometre ve Sıcaklık Birimi

- sceneId: `temperature-measurement`
- archetype: `interface-simulation`

**Görsel:**

Gerçek termometre fotoğrafı.

Termometre ölçeği yakınlaştırılır.

Sıvı seviyesinin yükselmesi ve derece işaretinin belirginleşmesi gösterilir.

**Seslendirme:**

"Hava sıcaklığı termometre ile ölçülür. Sıcaklık değerleri günlük hayatta en çok Celsius, yani santigrat derece ile ifade edilir. Bu birimi derece işareti ve C harfiyle gösteririz."

---

### SAHNE 16 – Enlem ve Güneş Işınlarının Geliş Açısı

- sceneId: `latitude-solar-angle`
- archetype: `spatial-transformation`

**Görsel:**

Dünya'nın küresel yapısı.

Ekvator'dan kutuplara doğru ilerleyen kamera.

Güneş ışınlarının farklı açılarla yüzeye ulaşması.

Ekvator'da daha dik, kutuplara doğru daha eğik ışınlar.

Işınların daha geniş yüzeye yayılması.

**Seslendirme:**

"Dünya'nın küresel şekli nedeniyle Güneş ışınları her yere aynı açıyla ulaşmaz. Ekvator çevresinde daha dik gelen ışınlar, kutuplara doğru daha eğik gelir. Bu nedenle sıcaklık genel olarak Ekvator'dan kutuplara doğru azalır."

---

### SAHNE 17 – Günlük Hareket ve Sıcaklık Farkı

- sceneId: `daily-rotation-temperature`
- archetype: `timeline-map`

**Görsel:**

Dünya kendi ekseni etrafında döner.

Bir şehir üzerinde gündüzden geceye geçiş.

Gün içindeki sıcaklık eğrisi hareket ederek çizilir.

**Seslendirme:**

"Dünya'nın kendi ekseni etrafındaki günlük hareketi, gece ve gündüzün oluşmasını sağlar. Güneş ışınlarının geliş açısı ve yüzeyin ısınma süresi gün boyunca değişir. Bu nedenle günlük sıcaklık farkları ortaya çıkar."

---

### SAHNE 18 – Eksen Eğikliği ve Mevsimler

- sceneId: `axial-tilt-seasons`
- archetype: `spatial-transformation`

**Görsel:**

Dünya'nın Güneş çevresindeki yörüngesi.

Eksen eğikliği belirginleştirilir.

Dünya'nın dört mevsim konumu gösterilir.

Mevsimler boyunca ışınların geliş açısındaki değişim animasyonla açıklanır.

**Seslendirme:**

"Dünya'nın eksen eğikliği ve Güneş çevresindeki yıllık hareketi mevsimlerin oluşmasını sağlar. Yıl boyunca Güneş ışınlarının geliş açısı değişir. Bu değişim mevsimlik sıcaklık farklarını meydana getirir."

---

### SAHNE 19 – Önemli Tarihler ve Dik Işınlar

- sceneId: `solar-calendar-dates`
- archetype: `timeline-map`

**Görsel:**

Dört tarih sırayla gösterilsin.

1. 21 Haziran – Yengeç Dönencesi.
2. 21 Aralık – Oğlak Dönencesi.
3. 21 Mart – Ekvator.
4. 23 Eylül – Ekvator.

Dünya ve Güneş konumları doğru biçimde gösterilsin.

Her tarih ayrı seslendirme cümlesi ve cue ile açılmalı.

**Seslendirme:**

"Yirmi bir Haziran'da Güneş ışınları Yengeç Dönencesi'ne dik düşer. Yirmi bir Aralık'ta dik ışınların ulaştığı yer Oğlak Dönencesi'dir. Yirmi bir Mart ve yirmi üç Eylül tarihlerinde ise Güneş ışınları Ekvator'a dik gelir."

---

### SAHNE 20 – Bakı Etkisi

- sceneId: `aspect-slope-effect`
- archetype: `before-after`

**Görsel:**

Türkiye'deki bir dağ yamacının gerçek fotoğrafı.

Dağın kuzey ve güney yamaçları ayrıştırılır.

Güneş ışınları güney yamaca daha doğrudan ulaşır.

Yüzey sıcaklıklarının farklılaşması renklerle gösterilir.

**Seslendirme:**

"Bakı, yamaçların Güneş'e dönük olma durumudur. Türkiye Kuzey Yarım Küre'de bulunduğu için dağların güney yamaçları Güneş ışınlarını daha dik alır. Bu nedenle güney yamaçlar genellikle daha fazla ısınır."

---

### SAHNE 21 – Yükselti ve Sıcaklık

- sceneId: `altitude-temperature`
- archetype: `data-visualization`

**Görsel:**

Bir dağın tabanından zirvesine doğru kamera hareketi.

Her 200 metrede sıcaklık yaklaşık 1 °C azalacak şekilde sıcaklık göstergesi değişir.

Bilgi:
200 metre → yaklaşık 1 °C azalma.

**Seslendirme:**

"Troposferde yükselti arttıkça sıcaklık azalır. Yaklaşık her iki yüz metrede sıcaklık bir derece düşer. Bu nedenle yüksek dağların zirveleri, eteklerine göre daha soğuktur."

---

### SAHNE 22 – Kara ve Denizlerin Isınma Farkı

- sceneId: `land-sea-thermal-capacity`
- archetype: `before-after`

**Görsel:**

Bir deniz kıyısı ve yakınındaki kara alanı.

Gündüz:
- Kara daha hızlı ısınır.
- Deniz daha yavaş ısınır.

Gece:
- Kara daha hızlı soğur.
- Deniz ısısını daha uzun süre korur.

İki ortamın sıcaklık eğrileri hareketli gösterilsin.

**Seslendirme:**

"Denizlerin özgül ısısı karalara göre daha yüksektir. Bu nedenle denizler geç ısınır ve geç soğur. Karalar ise daha hızlı ısınıp soğur. Sonuç olarak deniz kıyılarında sıcaklık farkları daha az, karasal alanlarda ise daha fazladır."

---

### SAHNE 23 – Kentsel Isı Adası

- sceneId: `urban-heat-island`
- archetype: `before-after`

**Görsel:**

Gerçek şehir termal uydu görüntüsü.

Şehir merkezi ve çevresindeki kırsal alanlar karşılaştırılır.

Beton ve asfalt yüzeylerin ısı biriktirmesi görselleştirilir.

**Seslendirme:**

"Şehirlerde beton ve asfalt yüzeyler geniş alan kaplar. Bu yüzeyler gün boyunca enerji depolayabilir. Bu nedenle yoğun yapılaşmış şehir merkezleri, çevresindeki kırsal alanlardan daha sıcak olabilir. Bu duruma kentsel ısı adası denir."

---

### SAHNE 24 – İndirgenmiş Sıcaklık

- sceneId: `reduced-temperature`
- archetype: `interface-simulation`

**Görsel:**

Aynı enlemde bulunan iki istasyon.

İlk istasyon yüksek rakımda, ikinci istasyon deniz seviyesine yakın.

Yükselti farkı nedeniyle ölçülen sıcaklıklar farklıdır.

Ardından her iki istasyonun deniz seviyesine indirgenmiş sıcaklık değerleri karşılaştırılır.

**Seslendirme:**

"İndirgenmiş sıcaklık, yükseltinin sıcaklık üzerindeki etkisinin ortadan kaldırılmasıyla elde edilen değerdir. İndirgenmiş sıcaklık haritalarında yükselti farkları hesaba katılarak karşılaştırma yapılır."

---

### SAHNE 25 – Düşün ve Yorumla: Denizel ve Karasal İklim

- sceneId: `maritime-continental-question`
- archetype: `knowledge-challenge`

**Görsel:**

Aynı enlemde iki farklı şehir.

Biri deniz kıyısında, diğeri karasal iç bölgede.

Önce soru görünür:

"Aynı enlemde iki şehir neden farklı sıcaklık farklarına sahip olabilir?"

Öğrenciye 4 saniye düşünme süresi ver.

Ardından deniz ve kara sıcaklık eğrileri açılır.

**Seslendirme:**

"Aynı enlem üzerinde bulunan deniz kıyısındaki bir şehir ile iç kesimdeki bir şehrin sıcaklık değişimleri neden farklıdır?"

`pauseAfterSec: 4`

"Çünkü denizler geç ısınıp geç soğur. Bu durum deniz kıyısındaki sıcaklık farklarını azaltır. Karasal alanlarda ise hızlı ısınma ve soğuma nedeniyle günlük ve mevsimlik sıcaklık farkları artar."

---

## BÖLÜM D – BASINÇ VE BASINÇ MERKEZLERİ

### SAHNE 26 – Hava Basıncı Nedir?

- sceneId: `air-pressure-definition`
- archetype: `macro-focus`

**Görsel:**

Atmosfer gaz moleküllerinin Dünya yüzeyine doğru hareketi.

Birim yüzeye etki eden molekül çarpışmaları ve ağırlık kuvveti bilimsel simülasyonla gösterilir.

**Seslendirme:**

"Hava basıncı, atmosferi oluşturan gazların yer çekiminin etkisiyle birim yüzeye uyguladığı ağırlık kuvvetidir. Üzerimizdeki hava kütlesi sürekli bir basınç oluşturur."

---

### SAHNE 27 – Barometre ve Standart Basınç

- sceneId: `barometer-standard-pressure`
- archetype: `interface-simulation`

**Görsel:**

Gerçek barometre fotoğrafı.

Ölçüm göstergesi 1013 mb değerine gelir.

Bilgi ayrı bir cue ile görünür:

1013 mb – Standart hava basıncı.

**Seslendirme:**

"Hava basıncı barometre ile ölçülür. Milibar veya hektopaskal birimleri kullanılır. Deniz seviyesinde, on beş derece sıcaklıkta ve kırk beş derece enleminde kabul edilen standart basınç yaklaşık bin on üç milibardır."

---

### SAHNE 28 – İzobar Haritası

- sceneId: `isobar-lines`
- archetype: `interface-simulation`

**Görsel:**

Gerçek bir meteoroloji basınç haritası.

Eş basınç değerlerine sahip noktalar hareketli çizgilerle birleştirilir.

İzobar eğrisi belirginleşir.

**Seslendirme:**

"İzobar, aynı basınç değerine sahip noktaları birleştiren eğridir. Meteoroloji haritalarında bu çizgiler sayesinde yüksek ve alçak basınç alanları belirlenebilir."

---

### SAHNE 29 – Termik Alçak Basınç

- sceneId: `thermal-low-pressure`
- archetype: `process-flow`

**Görsel:**

Güneş ışınları yüzeyi ısıtır.

Yüzeydeki hava genleşir.

Yoğunluğu azalır.

Hava yükselir.

Yüzeyde alçak basınç merkezi meydana gelir.

**Seslendirme:**

"Yüzeyin aşırı ısınması havanın genleşmesine neden olur. Genleşen havanın yoğunluğu azalır ve hava yükselir. Böylece yüzeyde termik alçak basınç oluşur."

---

### SAHNE 30 – Termik Yüksek Basınç

- sceneId: `thermal-high-pressure`
- archetype: `process-flow`

**Görsel:**

Soğuk yüzey.

Hava moleküllerinin yoğunlaşması.

Havanın ağırlaşarak alçalması.

Yüzeyde yüksek basınç merkezinin oluşması.

**Seslendirme:**

"Yüzeyin soğumasıyla hava ağırlaşır ve yoğunluğu artar. Bu hava alçalmaya başlar. Böylece yüzeyde termik yüksek basınç merkezi oluşur."

---

### SAHNE 31 – Ekvator ve Kutupların Basınç Özellikleri

- sceneId: `equator-poles-pressure`
- archetype: `timeline-map`

**Görsel:**

Dünya enlem haritası.

Ekvator üzerinde yükselici hava hareketleri.

Kutuplarda alçalıcı hava hareketleri.

Basınç kuşakları gösterilir.

**Seslendirme:**

"Ekvator yıl boyunca daha fazla enerji aldığı için termik alçak basınç alanıdır. Kutuplarda ise düşük sıcaklıklar nedeniyle hava yoğunlaşır ve termik yüksek basınç oluşur."

---

### SAHNE 32 – Dinamik Basınç Kuşakları

- sceneId: `dynamic-pressure-belts`
- archetype: `spatial-transformation`

**Görsel:**

Dünya'nın genel atmosfer dolaşım şeması.

30 derece enlemlerinde alçalıcı hava ve dinamik yüksek basınç.

60 derece enlemlerinde yükselici hava ve dinamik alçak basınç.

**Seslendirme:**

"Dünya'nın dönüşü ve genel atmosfer dolaşımı, dinamik basınç kuşaklarının oluşmasında etkilidir. Yaklaşık otuz derece enlemlerinde dinamik yüksek basınç, altmış derece enlemlerinde ise dinamik alçak basınç kuşakları görülür."

---

### SAHNE 33 – Alçak Basınç Merkezi

- sceneId: `cyclone-low-pressure`
- archetype: `process-flow`

**Görsel:**

Merkezde alçak basınç.

Çevreden merkeze doğru yatay hava hareketleri.

Merkezde yükselici hava.

Yükselen havanın soğuması ve bulut oluşumu.

**Seslendirme:**

"Alçak basınç merkezlerinde hava, çevreden merkeze doğru hareket eder. Ardından yükselir ve soğur. Bu nedenle bulutlanma ve yağış olasılığı genellikle yüksektir."

---

### SAHNE 34 – Yüksek Basınç Merkezi

- sceneId: `anticyclone-high-pressure`
- archetype: `process-flow`

**Görsel:**

Merkezden çevreye doğru yatay hava hareketleri.

Merkezde alçalıcı hava.

Bulutların dağılıp gökyüzünün açılması.

**Seslendirme:**

"Yüksek basınç merkezlerinde hava merkezden çevreye doğru dağılır. Dikey yönde ise alçalır. Alçalan hava genellikle bulut oluşumunu zorlaştırır ve açık, kararlı hava koşulları oluşturur."

---

### SAHNE 35 – Türkiye'yi Etkileyen Basınç Merkezleri

- sceneId: `turkey-pressure-centers`
- archetype: `timeline-map`

**Görsel:**

`EurasiaAtlasMap` bileşenini kullan.

Türkiye merkezli gerçek coğrafi harita.

Dört basınç merkezi ayrı ayrı işaretlensin.

- İzlanda – Dinamik alçak.
- Sibirya – Termik yüksek.
- Asor – Dinamik yüksek.
- Basra – Termik alçak.

Her merkez kendi seslendirme cümlesinde harita üzerinde belirginleşsin.

**Seslendirme:**

"Türkiye kış mevsiminde İzlanda alçak basıncının etkisiyle yağışlı ve ılık hava alabilir."

"Sibirya yüksek basıncı ise özellikle kışın soğuk ve ayaz hava koşullarına neden olabilir."

"Yaz mevsiminde Asor yüksek basıncı ülkemizde kurak koşulları destekleyebilir."

"Basra alçak basıncı ise güneyden sıcak hava taşınmasında etkili olabilir."

---

### SAHNE 36 – Basınç ve Yükselti

- sceneId: `pressure-altitude`
- archetype: `data-visualization`

**Görsel:**

Dağ yamacında yükselen kamera.

Atmosfer gazlarının yoğunluğu yükseklikle azalır.

Basınç göstergesi aşağı doğru değişir.

**Seslendirme:**

"Yükselti arttıkça üzerimizde bulunan hava miktarı azalır. Atmosfer gazlarının yoğunluğu düştüğü için hava basıncı da azalır."

---

### SAHNE 37 – Günlük Hayattan Basınç: Kulak Tıkanması

- sceneId: `ear-pressure-experience`
- archetype: `knowledge-challenge`

**Görsel:**

Uçak yolculuğunda yükselen bir uçak.

Ardından insan kulağının basit bilimsel kesit görseli.

Dış basınç ve iç kulak basıncı arasındaki fark kontrollü şekilde gösterilir.

**Seslendirme:**

"Uçakla yükselirken veya yüksek bir dağa tırmanırken kulaklarımızda neden tıkanma hissederiz?"

`pauseAfterSec: 4`

"Çünkü yükseldikçe dış hava basıncı azalır. İç kulaktaki basınç ile dış ortam arasındaki fark, kulak zarında gerilme hissine neden olabilir."

---

## BÖLÜM E – RÜZGÂRLAR VE RÜZGÂR ÇEŞİTLERİ

### SAHNE 38 – Rüzgâr Nasıl Oluşur?

- sceneId: `wind-formation`
- archetype: `process-flow`

**Görsel:**

Yan yana yüksek ve alçak basınç alanları.

Yüksek basınçtan alçak basınca doğru yatay hava akımı.

Hareketli parçacıklar ve akış çizgileri.

**Seslendirme:**

"Rüzgâr, yüksek basınç alanlarından alçak basınç alanlarına doğru gerçekleşen yatay hava hareketidir. Atmosfer, basınç farklarını azaltmaya çalışırken hava kütleleri yer değiştirir."

---

### SAHNE 39 – Rüzgâr Hızı ve Anemometre

- sceneId: `wind-speed-anemometer`
- archetype: `interface-simulation`

**Görsel:**

Gerçek anemometre fotoğrafı.

Ölçüm kolları dönmeye başlar.

Hız göstergesi değişir.

Birimler m/sn ve km/sa olarak gösterilir.

**Seslendirme:**

"Rüzgârın birim zamanda aldığı mesafeye rüzgâr hızı denir. Anemometre ile ölçülür. Hız metre bölü saniye veya kilometre bölü saat şeklinde ifade edilebilir."

---

### SAHNE 40 – Basınç Farkı ve Rüzgâr Hızı

- sceneId: `pressure-gradient-wind`
- archetype: `before-after`

**Görsel:**

İlk durumda basınç merkezleri arasındaki fark az.

Yavaş hava hareketi.

İkinci durumda basınç farkı büyük.

Daha hızlı hava hareketi.

Ardından merkezler arasındaki mesafenin ve yüzey sürtünmesinin etkisi ayrı ayrı açıklanmalı.

**Seslendirme:**

"Basınç farkı büyüdükçe rüzgârın hızı artar. Basınç merkezleri arasındaki mesafe ve yüzey sürtünmesi ise rüzgâr hızını azaltabilir."

---

### SAHNE 41 – Sürekli Rüzgârlar

- sceneId: `planetary-winds`
- archetype: `timeline-map`

**Görsel:**

Dünya haritası.

Alize, Batı ve Kutup rüzgârlarının yönleri hareketli oklarla gösterilir.

Her rüzgâr ayrı cue ile tanıtılır.

**Seslendirme:**

"Yıl boyunca genel hava dolaşımına bağlı olarak esen rüzgârlara sürekli rüzgârlar denir."

"Alize rüzgârları, otuz derece enlemlerindeki dinamik yüksek basınç alanlarından Ekvator'a doğru eser."

"Batı rüzgârları, otuz derece enlemlerinden altmış derece enlemlerine doğru yönelir."

"Kutup rüzgârları ise kutuplardan altmış derece enlemlerine doğru eser."

---

### SAHNE 42 – Muson Rüzgârları

- sceneId: `monsoon-winds`
- archetype: `before-after`

**Görsel:**

Yaz ve kış mevsimindeki Asya kara ve deniz yüzeyleri.

Yazın karaya doğru nemli hava akımı.

Kışın denize doğru kuru hava akımı.

Gerçek muson yağışı fotoğrafı.

**Seslendirme:**

"Muson rüzgârları, kara ve denizlerin mevsimlere göre farklı ısınıp soğumasından doğar."

"Yaz musonları denizden karaya doğru eser ve bol nem taşır."

"Kış musonları ise karadan denize doğru eser ve genellikle kurudur."

---

### SAHNE 43 – Deniz ve Kara Meltemleri

- sceneId: `sea-land-breezes`
- archetype: `before-after`

**Görsel:**

Kıyı kesitinin iki ayrı zaman dilimi.

Gündüz:
Kara hızlı ısınır, deniz daha serin kalır. Denizden karaya hava hareketi.

Gece:
Kara hızlı soğur, deniz daha sıcak kalır. Karadan denize hava hareketi.

**Seslendirme:**

"Deniz ve kara meltemleri günlük sıcaklık farklarından kaynaklanır."

"Gündüz kara daha hızlı ısındığı için denizden karaya doğru rüzgâr eser."

"Gece ise kara daha hızlı soğur. Bu kez hava karadan denize doğru hareket eder."

---

### SAHNE 44 – Dağ ve Vadi Meltemleri

- sceneId: `mountain-valley-breezes`
- archetype: `spatial-transformation`

**Görsel:**

Dağ ve vadi kesiti.

Gündüz yamaçların ısınmasıyla yukarı doğru hava hareketi.

Gece soğuyan yamaçlardan vadiye doğru hava akımı.

**Seslendirme:**

"Dağ ve vadi meltemleri, dağlık alanlarda günlük ısınma ve soğuma farklarıyla oluşur. Gündüz hava yamaç boyunca yükselirken gece daha soğuk hava vadi tabanına doğru iner."

---

### SAHNE 45 – Fön Rüzgârı

- sceneId: `foehn-wind`
- archetype: `process-flow`

**Görsel:**

Nemli hava dağın rüzgâr alan yamacında yükselir.

Yükselirken soğur ve yağış bırakabilir.

Dağın diğer yamacında hava alçalır.

Her 100 metrede yaklaşık 1 °C ısınma gösterilir.

Vadiye ulaşan hava sıcak ve kuru görünür.

**Seslendirme:**

"Fön rüzgârı, dağın bir yamacından yükselen havanın diğer yamaçtan aşağı inmesiyle oluşur. Alçalan hava, her yüz metrede yaklaşık bir derece ısınır. Bu nedenle fön rüzgârı ulaştığı yerde sıcaklığı artırır ve havayı kurutur."

---

### SAHNE 46 – Türkiye'de Yerel Rüzgârlar

- sceneId: `turkey-local-winds`
- archetype: `timeline-map`

**Görsel:**

`EurasiaAtlasMap` bileşeniyle Türkiye haritası.

Rüzgâr yönleri gerçek coğrafi yönlerle gösterilsin.

Kuzeyden gelenler:
- Karayel
- Yıldız
- Poyraz

Güneyden gelenler:
- Samyeli (Keşişleme)
- Kıble
- Lodos

Her rüzgârın adı, yönü ve sıcaklık etkisi kendi seslendirme cümlesinde gösterilsin.

**Seslendirme:**

"Türkiye'de kuzeyden esen Karayel, Yıldız ve Poyraz genellikle sıcaklığı düşürür."

"Güneyden esen rüzgârlar ise çoğunlukla sıcaklığı artırır."

"Lodos güneybatıdan eser. Ilık ve nemli hava getirebilir, kışın karların erimesine neden olabilir."

"Samyeli veya Keşişleme ise güneydoğudan eser ve sıcak, kuru, tozlu hava taşıyabilir."

---

### SAHNE 47 – Dünya'nın Dönüşü ve Rüzgârların Sapması

- sceneId: `coriolis-wind-deflection`
- archetype: `spatial-transformation`

**Görsel:**

Dönen Dünya üzerinde kuzey ve güney yarım küreler.

İlk olarak düz bir hava hareketi.

Ardından Dünya'nın dönüşüyle yön değiştiren hareket.

Kuzey Yarım Küre'de sağa, Güney Yarım Küre'de sola sapma.

**Seslendirme:**

"Dünya'nın kendi ekseni etrafındaki dönüşü, hareket eden hava kütlelerinin yönünü değiştirir. Kuzey Yarım Küre'de rüzgârlar sağa, Güney Yarım Küre'de sola sapar."

---

### SAHNE 48 – Yelpaze Deneyi

- sceneId: `fan-wind-experiment`
- archetype: `knowledge-challenge`

**Görsel:**

Bir kâğıt yelpazenin havayı hareket ettirmesi.

Hava parçacıklarının hareketi.

Yüksek ve alçak basınç alanlarının basit bilimsel kesiti.

**Seslendirme:**

"Bir kâğıt yelpazeyi hızla salladığında hava hareketi oluşturursun. Atmosferdeki rüzgâr oluşumunu hangi temel kuvvetle ilişkilendirebiliriz?"

`pauseAfterSec: 4`

"Rüzgârın temel nedeni basınç farkıdır. Hava, yüksek basınç alanından alçak basınç alanına doğru hareket eder."

---

## BÖLÜM F – NEMLİLİK VE YAĞIŞ

### SAHNE 49 – Nem ve Su Döngüsü

- sceneId: `humidity-water-cycle`
- archetype: `process-flow`

**Görsel:**

Okyanus yüzeyinden buharlaşma.

Su buharının yükselmesi.

Bitkilerden terleme.

Atmosferde su buharının taşınması.

**Seslendirme:**

"Nem, atmosferde bulunan su buharı miktarıdır. Su döngüsü içerisinde denizlerden ve göllerden buharlaşma, bitkilerden ise terleme yoluyla atmosfere su buharı karışır."

---

### SAHNE 50 – Higrometre

- sceneId: `hygrometer-measurement`
- archetype: `interface-simulation`

**Görsel:**

Gerçek higrometre fotoğrafı.

Nem göstergesi yakınlaştırılır.

Ölçüm yüzdesi görünür.

**Seslendirme:**

"Havadaki nem miktarı higrometre adı verilen cihazla ölçülür. Nem oranı, atmosferdeki su buharı miktarı hakkında bilgi verir."

---

### SAHNE 51 – Doyma Noktası

- sceneId: `saturation-point`
- archetype: `macro-focus`

**Görsel:**

Su buharı içeren hava kütlesi.

Havanın soğuması.

Su buharının yoğuşması.

Doyma noktasına ulaşıldığında damlacıkların oluşması.

**Seslendirme:**

"Doyma noktası, bir hava kütlesinin nem bakımından doygun hâle geldiği sıcaklık sınırıdır. Hava bu noktaya kadar soğuduğunda su buharı yoğuşmaya başlayabilir."

---

### SAHNE 52 – Yoğuşma ve Bulut Oluşumu

- sceneId: `condensation-clouds`
- archetype: `macro-focus`

**Görsel:**

Su buharı moleküllerinin soğuması.

Küçük su damlacıklarının oluşması.

Damlacıkların birleşerek bulut oluşturması.

Sis ve bulut görüntülerinin ayrı cue ile gösterilmesi.

**Seslendirme:**

"Atmosferdeki su buharı soğuduğunda yoğuşarak sıvı su damlacıklarına dönüşebilir. Bu küçük damlacıklar bir araya gelerek bulutları veya uygun koşullarda sisleri oluşturur. Sıcaklığın daha da düşmesiyle buz kristalleri de meydana gelebilir."

---

### SAHNE 53 – Plüviyometre

- sceneId: `rain-gauge`
- archetype: `interface-simulation`

**Görsel:**

Gerçek plüviyometre fotoğrafı.

Yağmur damlaları ölçüm kabına düşer.

Su seviyesi yükselir.

Milimetre ölçeği belirginleşir.

**Seslendirme:**

"Yağış miktarı plüviyometre ile ölçülür. Ölçüm milimetre cinsinden ifade edilir. Böylece belirli bir sürede bir bölgeye düşen yağış miktarı belirlenebilir."

---

### SAHNE 54 – Yükselim Yağışları

- sceneId: `convectional-rainfall`
- archetype: `process-flow`

**Görsel:**

Güneş yüzeyi ısıtır.

Isınan nemli hava yükselir.

Yükseldikçe soğur.

Bulut gelişir.

Sağanak yağış meydana gelir.

**Seslendirme:**

"Yükselim yağışları, yüzeyin ısınmasıyla havanın dikey yönde yükselmesi sonucu oluşur. Yükselen hava soğur, su buharı yoğuşur ve sağanak yağış meydana gelebilir. Bu yağışlar Ekvator çevresinde yıl boyunca, karasal iç bölgelerde ise ilkbahar ve yaz başlarında görülebilir."

---

### SAHNE 55 – Yamaç Yağışları

- sceneId: `orographic-rainfall`
- archetype: `process-flow`

**Görsel:**

Gerçek dağ fotoğrafı.

Denizden gelen nemli hava.

Dağın yamacında yükselme.

Soğuma ve yağış.

Dağın arka yamacında daha kuru hava.

**Seslendirme:**

"Yamaç yağışları, nemli hava kütlesinin dağ yamacı boyunca yükselmesiyle oluşur. Yükselen hava soğur ve yoğuşma meydana gelir. Türkiye'de Kuzey Anadolu Dağları ve Toroslar bu yağışların görüldüğü alanlardandır."

---

### SAHNE 56 – Cephesel Yağışlar

- sceneId: `frontal-rainfall`
- archetype: `process-flow`

**Görsel:**

İki farklı hava kütlesi.

Soğuk hava ve sıcak hava ayrı renklerde.

Sıcak havanın soğuk hava üzerine yükselmesi.

Bulutlanma ve yağış.

**Seslendirme:**

"Cephesel yağışlar, farklı sıcaklıklara sahip hava kütlelerinin karşılaşmasıyla oluşur. Daha hafif olan sıcak hava, soğuk hava kütlesinin üzerine yükselir. Yükselen hava soğur ve yağış meydana gelir."

---

### SAHNE 57 – Türkiye'de Yağışın Dağılışı

- sceneId: `turkey-rainfall-distribution`
- archetype: `timeline-map`

**Görsel:**

Türkiye yağış dağılışı haritası.

Rize ve Doğu Karadeniz çevresi yüksek yağışla vurgulanır.

Tuz Gölü çevresi ve Iğdır Ovası düşük yağışla vurgulanır.

Renk skalası bilimsel olarak tutarlı olmalı.

**Seslendirme:**

"Türkiye'de yağış her yerde eşit dağılmaz. En fazla yağış Rize ve Doğu Karadeniz kıyılarında görülür. En az yağış alan yerler arasında Tuz Gölü çevresi ve Iğdır Ovası bulunur."

---

### SAHNE 58 – Nem ve Hissedilen Sıcaklık

- sceneId: `humidity-feels-like-temperature`
- archetype: `before-after`

**Görsel:**

Aynı sıcaklıktaki iki ortam.

Birinde nem düşük, diğerinde nem yüksek.

Terleme ve buharlaşma süreçleri karşılaştırılır.

Yüksek nemli ortamda buharlaşmanın zorlaşması gösterilir.

**Seslendirme:**

"Havadaki nem oranı arttığında terin buharlaşması zorlaşır. Vücudumuz yeterince soğuyamadığı için hava sıcaklığını olduğundan daha yüksek hissedebiliriz."

---

### SAHNE 59 – Belediye Başkanı Olsan?

- sceneId: `humidity-public-health-challenge`
- archetype: `knowledge-challenge`

**Görsel:**

Sıcak ve nemli bir şehir ortamı.

Soru ekrana gelir:

"Yüksek nemli bir şehirde halk sağlığını nasıl korurdun?"

Öğrenciye düşünme süresi ver.

Ardından çözüm önerileri tek tek gösterilsin:

1. Ücretsiz soğuk su noktaları.
2. Klimalı dinlenme alanları.
3. Sıcak saatlerde ağır açık alan çalışmalarının sınırlandırılması.

Her öneri ayrı seslendirme ve cue ile gösterilsin.

**Seslendirme:**

"Yüksek nemin insan sağlığını zorlaştırdığı bir şehirde belediye başkanı olsaydın hangi önlemleri alırdın?"

`pauseAfterSec: 5`

"Öncelikle halka ücretsiz içme suyu noktaları sağlardım."

"Yaşlılar ve sağlık açısından risk taşıyan kişiler için serin dinlenme alanları oluştururdum."

"En sıcak saatlerde ağır açık alan çalışmalarını sınırlandırırdım."

---

# 7. BÖLÜM G – KONU ÖZETİ VE BİLGİLERİN BİRLEŞTİRİLMESİ

### SAHNE 60 – Beş Doğal Bileşen

- sceneId: `summary-five-components`
- archetype: `spatial-transformation`

**Görsel:**

Dünya görüntüsü yeniden ortaya çıkar.

Beş bileşen tek tek ve sırasıyla belirginleşir.

Her bileşen kendi gerçek görseliyle gösterilir.

**Seslendirme:**

"İklim sistemi beş doğal bileşenin etkileşiminden oluşur."

"Hidrosfer, su ve ısı taşınımını sağlar."

"Litosfer, yer şekilleri ve jeolojik faaliyetlerle etkilidir."

"Kriyosfer, Güneş ışınlarını yansıtarak enerji dengesine katkı sunar."

"Biyosfer, karbon döngüsünde görev alır."

"Atmosfer ise ısıyı ve nemi taşır."

---

### SAHNE 61 – Atmosferin Beş Katmanı

- sceneId: `summary-atmosphere-layers`
- archetype: `timeline-map`

**Görsel:**

Atmosferin dikey kesiti.

Katmanlar alttan üste doğru sırayla açılır.

Her biri için tek bir anahtar özellik görünür:

- Troposfer: Hava olayları.
- Stratosfer: Ozon.
- Mezosfer: Meteorlar.
- Termosfer: Kutup ışıkları ve iyonlaşma.
- Ekzosfer: En dış katman.

**Seslendirme:**

"Atmosferin en alt katmanı troposferdir. Hava olayları burada gerçekleşir."

"Stratosferde ozon tabakası bulunur."

"Mezosferde gök taşlarının önemli bölümü parçalanır."

"Termosfer kutup ışıkları ve iyonlaşma olaylarıyla ilişkilidir."

"Ekzosfer ise atmosferin en dış katmanıdır."

---

### SAHNE 62 – Sıcaklık, Basınç, Rüzgâr ve Nem İlişkisi

- sceneId: `summary-climate-variable-interactions`
- archetype: `process-flow`

**Öğrenme amacı:** İklim değişkenleri arasındaki neden-sonuç ilişkisini çözümlemek.

**Görsel:**

Güneş enerjisi yüzeyi ısıtır.

Sıcaklık değişimi meydana gelir.

Basınç farklılaşır.

Rüzgâr oluşur.

Rüzgâr nemi taşır.

Nem yoğuşarak bulut ve yağış oluşturur.

Her aşama seslendirmeyle eş zamanlı olarak açılmalı.

**Seslendirme:**

"Güneş enerjisi yeryüzünü ısıtır."

"Sıcaklık farkları hava basıncını etkiler."

"Basınç farkları rüzgârları oluşturur."

"Rüzgârlar sıcaklığı ve nemi taşır."

"Nemli hava soğuduğunda yoğuşma ve yağış meydana gelebilir."

"İşte iklim sistemi, bu değişkenlerin sürekli etkileşimiyle çalışır."

---

# 8. BÖLÜM H – ADIM ADIM ÇÖZÜMLÜ KONTROL SORULARI

Kontrol soruları öğretici olmalı.

Cevabı doğrudan göstermemeli.

Önce soru gösterilmeli, ardından öğrencinin düşünmesi için beklenmeli, daha sonra çözüm adımları sırayla açılmalı.

Her soru ayrı sahne olmalı.

### SAHNE 63 – Kontrol Sorusu: Atmosfer Katmanları

- sceneId: `quiz-atmosphere`
- archetype: `knowledge-challenge`

**Soru:**

"Yükseldikçe sıcaklığın azaldığı ve hava olaylarının gerçekleştiği atmosfer katmanı hangisidir?"

Seçenekler:
- A) Stratosfer
- B) Troposfer
- C) Mezosfer
- D) Termosfer

`pauseAfterSec: 5`

**Çözüm adımları:**

1. Hava olaylarının gerçekleştiği katmanı belirle.
2. Su buharının tamamına yakınının bulunduğu katmanı hatırla.
3. Bu katmanın troposfer olduğunu doğrula.

**Doğru cevap: B) Troposfer**

---

### SAHNE 64 – Kontrol Sorusu: Basınç

- sceneId: `quiz-pressure`
- archetype: `knowledge-challenge`

**Soru:**

"Isınarak genleşen havanın yükselmesi sonucunda yüzeyde hangi basınç türü oluşur?"

Seçenekler:
- A) Termik yüksek basınç
- B) Dinamik yüksek basınç
- C) Termik alçak basınç
- D) Dinamik alçak basınç

`pauseAfterSec: 5`

**Çözüm:**

1. Isınan hava genleşir.
2. Yoğunluğu azalır.
3. Hava yükselir.
4. Yüzeyde termik alçak basınç oluşur.

**Doğru cevap: C) Termik alçak basınç**

---

### SAHNE 65 – Kontrol Sorusu: Rüzgâr

- sceneId: `quiz-wind`
- archetype: `knowledge-challenge`

**Soru:**

"Rüzgârın oluşmasının temel nedeni aşağıdakilerden hangisidir?"

Seçenekler:
- A) Nem farkı
- B) Basınç farkı
- C) Bulut yoğunluğu
- D) Yağış miktarı

`pauseAfterSec: 5`

**Çözüm:**

1. Rüzgâr yatay hava hareketidir.
2. Hava yüksek basınçtan alçak basınca doğru hareket eder.
3. Bu hareketin temel nedeni basınç farkıdır.

**Doğru cevap: B) Basınç farkı**

---

### SAHNE 66 – Kontrol Sorusu: Yağış Türleri

- sceneId: `quiz-rainfall`
- archetype: `knowledge-challenge`

**Soru:**

"Nemli hava kütlesinin bir dağ yamacı boyunca yükselip soğumasıyla oluşan yağış türü hangisidir?"

Seçenekler:
- A) Cephesel yağış
- B) Yükselim yağışı
- C) Yamaç yağışı
- D) Konveksiyonel yağış

`pauseAfterSec: 5`

**Çözüm:**

1. Hava kütlesi dağ yamacı boyunca yükselir.
2. Yükseldikçe soğur.
3. Su buharı yoğuşur.
4. Yamaç yağışı meydana gelir.

**Doğru cevap: C) Yamaç yağışı**

---

### SAHNE 67 – Kapanış: İklim Bir Etkileşim Sistemidir

- sceneId: `climate-system-closing`
- archetype: `spatial-transformation`

**Görsel:**

Dünya uzaydan yeniden görünür.

Beş doğal bileşen ve atmosferik süreçler birbiriyle ilişkilendirilir.

Dünya üzerinde enerji, su ve hava hareketleri gösterilir.

Son karede şu ifade belirir:

**İKLİM, SÜREKLİ ETKİLEŞİMİN SONUCUDUR.**

**Seslendirme:**

"Artık biliyoruz ki iklim, yalnızca sıcaklıktan veya yağıştan ibaret değildir. Okyanuslar, buzullar, canlılar, yer şekilleri ve atmosfer birlikte çalışır. Sıcaklık, basınç, rüzgâr ve nem de bu sistemin sürekli değişen parçalarıdır. İklimi anlamak için bütün bu etkileşimleri birlikte değerlendirmeliyiz."

---

# 9. ANİMASYON VE SES SENKRONİZASYONU

Bu bölüm teknik açıdan zorunludur.

## CueBeats

Her sahnede 3–5 anlamlı cue kullanılmalı.

Her cue için:

- `phrase`: Seslendirmede birebir bulunan ifade.
- `visualAction`: O ifade söylenirken gerçekleşecek fiziksel görsel hareket.

Örnek:

```ts
{
  phrase: "Okyanus akıntıları",
  visualAction: "Okyanus üzerindeki sıcak su akıntısı Ekvator'dan yüksek enlemlere doğru hareket etmeye başlar."
}
```

## NarrationSegments

Uzun anlatımları tek parça hâlinde bırakma.

Her ayrı görsel olaya ayrı seslendirme segmenti oluştur.

Örneğin:

```ts
narrationSegments: [
  {
    text: "Alize rüzgârları, otuz derece enlemlerinden Ekvator'a doğru eser.",
    pauseAfterSec: 0
  },
  {
    text: "Batı rüzgârları, otuz derece enlemlerinden altmış derece enlemlerine yönelir.",
    pauseAfterSec: 0
  },
  {
    text: "Kutup rüzgârları ise kutuplardan altmış derece enlemlerine doğru eser.",
    pauseAfterSec: 0
  }
]
```

Bu segmentlerin her biri kendi cue'suyla eşleşmelidir.

## İlk kare

Sahne açıldığında:

- Ana görsel tamamen görünür.
- İlk bilgi tam net görünür.
- `opacity: 1`.
- Ana görsel soluk başlamaz.
- Ana görselin görünmesi için seslendirmeyi beklemez.

İkincil bilgiler kendi seslendirme sırası geldiğinde açılır.

Yalnızca karşılaştırma sahnelerinde hedef görsel soluk önizleme olarak bekleyebilir.

## Fiziksel animasyon

Her sahnede en az bir gerçek hareket bulunmalı.

Örnek hareketler:

- Kamera yaklaşması.
- Kamera uzaklaşması.
- Dünya'nın dönmesi.
- Hava kütlelerinin yükselmesi.
- Rüzgâr akımlarının ilerlemesi.
- Su buharının yükselmesi.
- Bulutların oluşması.
- Sıcaklık eğrisinin çizilmesi.
- Harita üzerinde rotaların çizilmesi.
- Işınların yüzeye ulaşması.
- Basınç merkezlerinin genişlemesi veya daralması.
- Katmanların dikey yönde açılması.

Sadece opacity animasyonu fiziksel animasyon olarak kabul edilmez.

---

# 10. SESLENDİRME VE SES TASARIMI

Seslendirme doğal Türkçe olmalı.

- 9. sınıf öğrencisine hitap et.
- Akademik kavramları doğru kullan.
- Gereksiz uzun cümlelerden kaçın.
- Robotik ve mekanik anlatımdan kaçın.
- Görselde yazan ifadeleri kelimesi kelimesine okumak yerine açıklayıcı öğretmen dili kullan.
- Öğrenciyi düşünmeye teşvik et.
- Soruların ardından yeterli düşünme süresi bırak.
- Cevabı düşünme süresi dolmadan gösterme.

Ses tasarımında:

- Çok hafif belgesel atmosfer müziği.
- Sahne geçişlerinde yumuşak ses efektleri.
- Harita rotalarında hafif hareket sesi.
- Bilimsel süreçlerde sade ve gerçekçi sesler.
- Önemli kavramların ortaya çıkışında hafif vurgu.
- Yağmur, rüzgâr ve su hareketlerinde uygun ortam sesleri.

Müzik hiçbir zaman seslendirmeyi bastırmamalı.

Bu aşamada TTS çağrısı yapma. Ses dosyası üretme.

Yalnızca mevcut sistemin seslendirme metni ve zaman çizelgesi altyapısını hazırla.

---

# 11. TEKNİK UYGULAMA VE DOSYA YAPISI

Projede mevcut mimariyi inceleyerek uygun dosyaları belirle.

Video slug:

`iklim-sisteminin-bilesen-ve-degiskenleri`

Görseller:

`public/video-assets/iklim-sisteminin-bilesen-ve-degiskenleri/`

Mevcut `SceneVisualPlan` yapısını kullan.

Her sahneyi ayrı ve yeniden kullanılabilir bileşenler şeklinde organize et.

Ortak `VideoStageFrame` bileşeninden yararlan.

Harita sahnelerinde `EurasiaAtlasMap` kullan.

Ses ve animasyon senkronizasyonunu `timeline.ts` üzerinden gerçekleştir.

Gerekirse sahneye özel React bileşenleri oluştur; ancak gereksiz mimari tekrar oluşturma.

## Sahne tasarımı

Her sahnenin kendine özgü bir görsel kompozisyonu olmalı.

Arka arkaya aynı sahne arketipini kullanma.

Aşağıdaki arketipler arasında çeşitlilik sağla:

- `interface-simulation`
- `before-after`
- `process-flow`
- `data-visualization`
- `macro-focus`
- `knowledge-challenge`
- `spatial-transformation`
- `timeline-map`

Sahnenin konusuna uygun arketipi seç.

---

# 12. BİLİMSEL DOĞRULUK VE İÇERİK KONTROLÜ

Üretim sırasında şu noktalara özellikle dikkat et:

1. Atmosfer katmanlarının sırası doğru olmalı.
2. Troposferde yükseldikçe sıcaklığın azaldığı doğru anlatılmalı.
3. Stratosferde ozonun morötesi ışınları soğurduğu belirtilmeli.
4. Hidrosferin ısı depolama ve taşıma görevi doğru aktarılmalı.
5. Kriyosferin albedo etkisi doğru açıklanmalı.
6. Biyosferin karbon döngüsündeki rolü doğru gösterilmeli.
7. Ekvator ve kutupların termik basınç özellikleri doğru anlatılmalı.
8. 30° ve 60° dinamik basınç kuşakları doğru gösterilmeli.
9. Rüzgâr yönü yüksek basınçtan alçak basınca doğru olmalı.
10. Yaz ve kış musonlarının yönleri doğru olmalı.
11. Fön rüzgârının alçalırken ısınması doğru anlatılmalı.
12. Türkiye'deki yerel rüzgârların yönleri doğru gösterilmeli.
13. Bakı etkisinde Kuzey Yarım Küre ve Güney Yarım Küre ayrımı doğru yapılmalı.
14. 21 Haziran, 21 Aralık, 21 Mart ve 23 Eylül tarihleri doğru gösterilmeli.
15. Yükselim, yamaç ve cephesel yağışlar birbirinden doğru ayrılmalı.
16. Türkiye yağış dağılışı haritasında Rize ve Doğu Karadeniz yüksek yağışlı, Tuz Gölü çevresi ve Iğdır Ovası düşük yağışlı alanlar olarak gösterilmeli.

Kaynakta yer alan bilgileri değiştirme veya kaynakta olmayan yeni kazanımlar ekleme.

Bilimsel bir görseli yanlış açıklamaktansa daha sade fakat doğru bir animasyon oluştur.

---

# 13. ZORUNLU KALİTE KONTROLÜ

Üretim tamamlandığında aşağıdaki komutları çalıştır:

```bash
npm run validate:video
npm run verify:video -- iklim-sisteminin-bilesen-ve-degiskenleri
npx tsc --noEmit
npm run lint
```

Hata oluşursa düzelt ve komutları yeniden çalıştır.

Özellikle şu noktaları kontrol et:

- 67 sahnenin tamamı tanımlı mı?
- Her sahne doğru sırada mı?
- Her sahnenin öğrenme amacı var mı?
- Her sahnenin seslendirme metni var mı?
- Her sahnede `narrationSegments` mevcut mu?
- Her sahnede `cueBeats` doğru eşleşiyor mu?
- Cue ifadeleri seslendirme metninde birebir geçiyor mu?
- Her görsel öğe seslendirmede açıklanıyor mu?
- İlk karede ana görsel tam net mi?
- Animasyonlar gerçekten hareket ediyor mu?
- Karşılaştırma sahneleri doğru çalışıyor mu?
- Harita bileşenleri doğru konumları gösteriyor mu?
- Wikimedia görselleri ilgili kavramlarla eşleşiyor mu?
- Telif ve lisans bilgileri kaydedilmiş mi?
- Mobil görünüm düzgün mü?
- Sahne geçişleri sorunsuz mu?
- Seslendirme ve görsel olaylar senkronize mi?
- Ekran yazıları 20 kelimeyi geçiyor mu?
- Kontrol sorularının cevapları doğru mu?

Eksik veya başarısız kontrol varsa teslim etmeden önce düzelt.

---

# 14. TESLİM KOŞULLARI

Bu görevde:

- TTS üretme.
- MP4 render etme.
- Video yayımlama.
- Firebase veya başka bir ortama deploy yapma.
- Mevcut video sisteminin mimarisini gereksiz yere değiştirme.
- İlgisiz sayfalara müdahale etme.
- Kullanıcıya soru sorma; makul teknik kararları kendin ver.

Yalnızca aşağıdaki önizlemeyi çalışır hâle getir:

`/video-onizleme/iklim-sisteminin-bilesen-ve-degiskenleri`

**Başarı kriteri:**

1. Video önizleme sayfası açılmalı.
2. 67 sahnenin tamamı çalışmalı.
3. Sahne animasyonları görünür ve anlamlı olmalı.
4. Seslendirme metinleri eksiksiz olmalı.
5. Cue senkronizasyonu doğru çalışmalı.
6. Görseller gerçek ve konuyla uyumlu olmalı.
7. Mobil ve masaüstü görünüm düzgün olmalı.
8. Bütün doğrulama komutları sıfır hatayla tamamlanmalı.

Son olarak bana kısa bir teknik teslim raporu sun:

- Oluşturulan veya değiştirilen dosyalar.
- İndirilen gerçek görseller.
- Hazırlanan sahne sayısı.
- Tamamlanan animasyonlar.
- Çalıştırılan doğrulama komutlarının sonuçları.
- Önizleme URL'si.
- Varsa çözülemeyen sorunlar.

**Önemli:** Bu çalışma bir PowerPoint sunumu değil, profesyonel bir coğrafya eğitim videosudur. Öğrenci, videoyu izlediğinde iklim sisteminin bileşenlerini ezberlemekle kalmamalı; sıcaklık, basınç, rüzgâr ve nem arasındaki neden-sonuç ilişkilerini görsel olarak anlayabilmelidir.