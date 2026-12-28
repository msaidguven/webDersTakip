# DERS TAKİP – 9. SINIF FİZİK
# HAREKET VE HAREKET TÜRLERİ
## VİDEO SAHNE PLANI, ANİMASYON SENARYOSU VE GÖRSEL ÜRETİM PROMPTU

Sen kıdemli bir eğitim teknolojileri uzmanı, fizik öğretim tasarımcısı, bilimsel animasyon yönetmeni ve frontend video deneyimi geliştiricisisin.

Görevin, Ders Takip platformunda bulunan 9. sınıf Fizik dersi 979 numaralı konu için profesyonel, bilimsel doğruluğu yüksek, hareketli ve öğretici bir eğitim videosu oluşturmaktır.

Bu çalışma yalnızca mevcut `/video-onizleme` altyapısında çalışacak canlı video önizlemesini geliştirmek içindir.

**MP4 render etme, TTS üretme, ses API'si çağırma veya videoyu yayımlama.**

---

# 1. PROJE VE KONU BİLGİLERİ

| Alan | Değer |
|---|---|
| Platform | Ders Takip |
| Sınıf | 9. Sınıf |
| Ders | Fizik |
| Ünite | Kuvvet ve Hareket |
| Konu | Hareket ve Hareket Türleri |
| Hafta | 14. Hafta |
| Konu ID | 979 |
| Konu URL | https://www.derstakip.net/9-sinif/fizik/kuvvet-ve-hareket/hareket-ve-hareket-turleri |
| Önizleme URL | `/video-onizleme/hareket-ve-hareket-turleri` |

## MEB öğrenme çıktıları

**FİZ.9.2.6 – Hareketin temel kavramlarının tanımlarına yönelik tümevarımsal akıl yürütebilme**

- Örnekleri gözlemleyerek benzerlikleri bulma.
- Gözlemlerden hareketin temel kavramlarına yönelik genellemeler yapma.

**FİZ.9.2.7 – Hareket türlerini sınıflandırabilme**

- Hareket türlerinin niteliklerini belirleme.
- Ortak özelliklere göre ayrıştırma.
- Hareket türlerini gruplandırma.
- Oluşturulan grupları adlandırma.

## Öğretim tasarımının ana fikri

Video, öğrenciye ezberlenmiş tanımları arka arkaya sunmamalıdır.

Önce hareket eden cisimleri gözlemletmeli, ardından bu gözlemlerden fiziksel kavramlara ulaşmasını sağlamalıdır.

Öğrenci videonun sonunda şu sorulara cevap verebilmelidir:

1. Hareketi tanımlamak için neden referans noktası gerekir?
2. Konum ile referans noktası arasındaki ilişki nedir?
3. Alınan yol ile yer değiştirme neden farklıdır?
4. Sürat ile hız arasındaki temel fark nedir?
5. Anlık sürat ve ortalama sürat nasıl ayrılır?
6. Anlık hız ve ortalama hız neyi ifade eder?
7. İvme nasıl hesaplanır?
8. Öteleme, dönme ve titreşim hareketleri nasıl ayırt edilir?
9. Bileşik hareket nedir?
10. Bir cismin aynı anda birden fazla hareket türü yapması mümkün müdür?

---

# 2. İNDİRİLECEK TELİFSİZ GERÇEK GÖRSELLER (WIKIMEDIA COMMONS)

Bu konu ağırlıklı olarak fiziksel hareketlerin animasyonla anlatılmasını gerektirir. Tarihî eser veya mimari fotoğraf gerektiren bir içerik bulunmamaktadır.

Bununla birlikte, gerçek nesne fotoğraflarıyla bilimsel animasyonların desteklenmesi gerekir.

Aşağıdaki görselleri Wikimedia Commons üzerinden araştır.

Her görselin lisansını kontrol et. CC0, Public Domain veya CC BY / CC BY-SA lisanslı uygun dosyaları tercih et.

Görselleri şu klasöre indir:

`public/video-assets/hareket-ve-hareket-turleri/`

## İndirilecek görsel listesi

| Dosya adı | Görsel konusu | Kullanım amacı |
|---|---|---|
| reference-point.jpg | Fizik deneyinde referans işaretleri veya metre ölçeği | Referans noktası |
| running-track.jpg | Atletizm koşu pisti | Alınan yol ve yer değiştirme |
| speedometer.jpg | Gerçek otomobil hız göstergesi | Anlık sürat |
| analog-clock.jpg | Analog saat mekanizması | Dönme hareketi |
| bicycle-wheel.jpg | Bisiklet tekerleği | Bileşik hareket |
| metronome.jpg | Gerçek metronom | Titreşim hareketi |
| tuning-fork.jpg | Diyapazon | Titreşim hareketi |
| spring-mass.jpg | Yay ve ucuna bağlı cisim | Titreşim hareketi |
| wind-turbine.jpg | Rüzgâr türbini pervanesi | Dönme hareketi |
| pendulum.jpg | Fizik deneyinde sarkaç | Titreşim hareketi |
| arrow-projectile.jpg | Ok veya mermi yerine güvenli bir fizik eğitim oku modeli | Öteleme hareketi |

### Görsel indirme kuralları

1. Wikimedia Commons'ta gerçek fotoğrafları araştır.
2. Dosya başlığı ile görselin içeriğinin birebir uyuşmasını sağla.
3. Lisans ve kaynak URL'sini kayıt altına al.
4. Mümkünse yüksek çözünürlüklü fotoğrafları seç.
5. Gereksiz arka planları kırp.
6. Her görseli kullanılacağı sahneye göre optimize et.
7. Görsel bulunamayan nesne için ilgisiz fotoğraf kullanma; bu durumda özgün bilimsel animasyon oluştur.
8. Gerçek fotoğraf kullanılan çoklu nesne gösterimlerinde her nesnenin kendi fotoğrafını kullan.
9. Aynı fotoğrafı farklı nesnelerin yerine tekrar tekrar kullanma.
10. İndirme işlemi başarısızsa sahte dosya veya boş görsel üretme.

**Önemli:** Bu konu için gerçek nesne fotoğrafları destekleyici materyaldir. Fiziksel hareketin kendisi SVG, Canvas veya mevcut animasyon bileşenleriyle canlı olarak canlandırılmalıdır.

---

# 3. GENEL SANAT VE ANİMASYON YÖNETİMİ

## Görsel dil

Profesyonel bir bilim belgeseli ile modern eğitim videosu arasında bir görsel dil kullan.

- Açık tema.
- Beyaz veya çok açık gri arka plan.
- Koyu lacivert ana metin.
- Mavi, turuncu ve yeşil bilimsel vurgu renkleri.
- Gerçekçi fiziksel hareketler.
- Hassas geometrik konumlandırma.
- Okunabilir matematiksel ifadeler.
- Temiz ve güçlü tipografi.
- 16:9 video kompozisyonu.
- Mobil ekranlarda da okunabilir tasarım.

## Kesin yasaklar

- Çizgi film karakterleri.
- Robot maskotlar.
- Çocukça zıplama animasyonları.
- Konfeti efektleri.
- PowerPoint kutu dizilimleri.
- Her şeyi aynı anda gösteren bilgi panoları.
- Anlatılmayan görseller.
- Gereksiz dekoratif nesneler.
- Fiziksel olarak yanlış hareket simülasyonları.
- Gerçek hareket yerine yalnızca ok ve metin gösterilmesi.

## Tek ekran = tek bilgi

Her sahnede bir ana fiziksel kavram bulunmalıdır.

Bir sahnede birden fazla örnek kullanılacaksa her örnek kendi anlatım cümlesiyle ve kendi cue'suyla sırayla gösterilmelidir.

İlk karede ana görsel tamamen görünür olmalıdır.

---

# 4. SAHNE PLANI VE ANİMASYON SENARYOSU

Toplam 30 sahne oluştur.

Tahmini video süresi: 12–15 dakika.

Süreler seslendirme hızına göre değişebilir.

Her sahne için mevcut projedeki `SceneVisualPlan` veri yapısına uygun nesne oluştur.

Her sahnede şu alanlar bulunmalıdır:

- `sceneId`
- `title`
- `learningObjective`
- `archetype`
- `narrationScript`
- `narrationSegments`
- `visualTransformation`
- `cueBeats`
- `typography`
- `soundDesign`

Her `visualTransformation` nesnesinde:

- `initialState`
- `action`
- `finalState`
- `physicalMovement`
- `educationalMeaning`

bulunmalıdır.

Her sahnenin seslendirmesi doğal, öğretmen anlatımına yakın ve bilimsel açıdan doğru olmalıdır.

`cueBeats` ifadeleri `narrationScript` içinde birebir geçen ifadelerden seçilmelidir.

## SAHNE 01 – Hareketi Nasıl Tanımlarız?

**Arketip:** `knowledge-challenge`

**Öğrenme amacı:** Hareketin referans noktasına bağlı olduğunu sezdirme.

**Açılış:**

Bir öğrenci okul bahçesinde durmaktadır. Kamera sabit kalırken başka bir öğrenci onun yanından yürüyerek geçer.

Ardından kamera, ilk öğrencinin gözünden sahneyi gösterir.

**Seslendirme:**

"Okul bahçesinde arkadaşını beklediğini düşün. Sen duruyorsun, arkadaşın sana doğru yürüyor. Peki, arkadaşın hareket ediyor derken aslında neyi kastediyoruz? Bir cismin hareketli veya hareketsiz olduğunu nasıl anlayabiliriz? Bunun için önce bir karşılaştırma noktası seçmemiz gerekir."

**Animasyon:**

- İlk karede okul bahçesi ve iki öğrenci net görünür.
- Bir öğrenci sabit kalır.
- Diğer öğrenci yatay doğrultuda ilerler.
- Sabit öğrencinin bakış açısı vurgulanır.
- Hareket eden öğrencinin konumu değişirken sabit öğrencinin konumu değişmez.

**Cue'lar:**

- "Okul bahçesinde arkadaşını beklediğini düşün." → Okul bahçesi açılır.
- "Sen duruyorsun" → İlk öğrenci sabitlenir.
- "Arkadaşın sana doğru yürüyor." → İkinci öğrenci yürür.
- "Bir karşılaştırma noktası seçmemiz gerekir." → Sabit öğrenci çevresinde referans işareti belirir.

**Ekran yazısı:** Hareketi tanımlamak için bir referans gerekir.

---

## SAHNE 02 – Referans Noktası

**Arketip:** `interface-simulation`

**Öğrenme amacı:** Referans noktasını tanımlama.

**Seslendirme:**

"Bir cismin hareketini incelemek için durduğu kabul edilen sabit bir nokta seçeriz. Bu noktaya referans noktası denir. Örneğin okul bahçesindeki bir bankı referans noktası olarak seçebiliriz. Böylece arkadaşımızın bankaya göre yerinin değişip değişmediğini gözlemleyebiliriz."

**Animasyon:**

- Bank gerçekçi bir nesne olarak ekranda görünür.
- Bankın altına sabit referans işareti yerleşir.
- Öğrenci bankın önünden geçer.
- Öğrencinin bankaya göre konumu değişir.
- Bank sabit kalır.

**Cue'lar:**

- "Sabit bir nokta seçeriz." → Bank görünür.
- "Referans noktası denir." → Referans işareti belirir.
- "Bankaya göre yerinin değişip değişmediğini" → Öğrencinin konumu işaretlenir.

**Ekran yazısı:** Referans noktası = Sabit kabul edilen nokta.

---

## SAHNE 03 – Konum

**Arketip:** `spatial-transformation`

**Öğrenme amacı:** Konumun yönlü uzaklık olduğunu kavratma.

**Seslendirme:**

"Bir cismin seçilen referans noktasına göre bulunduğu yönlü yere konum denir. Konum, x sembolüyle gösterilir. Yalnızca ne kadar uzakta olduğunu değil, hangi yönde bulunduğunu da belirtir. Bu nedenle konum vektörel bir büyüklüktür. SI birimi metredir."

**Animasyon:**

- Yatay bir koordinat ekseni çizilir.
- Sıfır noktası referans noktası olarak belirlenir.
- Bir cisim sıfır noktasının sağına yerleşir.
- Cisim ile referans noktası arasına yönlü ok çizilir.
- Okun ucunda `x = +4 m` görünür.
- Ardından cisim sol tarafa taşınır ve `x = -3 m` gösterilir.

**Cue'lar:**

- "Yönlü yere konum denir." → Yönlü konum oku çizilir.
- "x sembolüyle gösterilir." → x sembolü belirir.
- "Vektörel bir büyüklüktür." → Okun yönü vurgulanır.
- "SI birimi metredir." → m birimi belirir.

**Ekran yazısı:** Konum: x (m) – Yönlü büyüklük.

---

## SAHNE 04 – Alınan Yol

**Arketip:** `process-flow`

**Öğrenme amacı:** Alınan yolun izlenen yörüngenin toplam uzunluğu olduğunu kavratma.

**Seslendirme:**

"Şimdi bir öğrencinin okul bahçesinde yürüdüğünü düşünelim. Öğrenci önce doğuya, sonra kuzeye doğru ilerlesin. İzlediği bütün yol parçalarının uzunluklarını topladığımızda alınan yolu buluruz. Alınan yol yön gerektirmez. Bu nedenle skaler bir büyüklüktür ve metreyle ölçülür."

**Animasyon:**

- Koordinat düzlemi görünür.
- Öğrenciyi temsil eden nötr bir hareket noktası başlangıca yerleşir.
- Önce yatay, sonra dikey hareket gerçekleşir.
- İzlenen rota çizgisi hareketle birlikte uzar.
- Her rota parçası tamamlandığında uzunluğu gösterilir.
- Son durumda toplam yol `3 m + 4 m = 7 m` olarak hesaplanır.

**Cue'lar:**

- "Önce doğuya" → İlk rota çizilir.
- "Sonra kuzeye" → İkinci rota çizilir.
- "Bütün yol parçalarının uzunluklarını topladığımızda" → Mesafeler birleştirilir.
- "Skaler bir büyüklüktür." → Yön okları kaldırılır.

**Ekran yazısı:** Alınan yol = Yörüngenin toplam uzunluğu.

---

## SAHNE 05 – Yer Değiştirme

**Arketip:** `before-after`

**Öğrenme amacı:** İlk ve son konum arasındaki yönlü en kısa uzaklığı açıklama.

**Seslendirme:**

"Alınan yoldan farklı olarak yer değiştirme, cismin ilk konumu ile son konumu arasındaki yönlü en kısa uzaklıktır. Yani cismin nasıl bir rota izlediğine değil, nereden başlayıp nerede bitirdiğine bakarız. Yer değiştirme delta x sembolüyle gösterilir ve vektörel bir büyüklüktür."

**Animasyon:**

- Önceki sahnedeki kırıklı rota tekrar görünür.
- Başlangıç ve bitiş noktaları belirginleşir.
- Kırıklı rota arka plana çekilir.
- Başlangıçtan bitişe doğrudan bir ok çizilir.
- Okun üzerinde `Δx` belirir.
- Gerçek mesafe örneğinde 3-4-5 üçgeni kullanılarak yer değiştirme 5 m gösterilir.

**Cue'lar:**

- "İlk konumu ile son konumu" → Başlangıç ve bitiş noktaları belirir.
- "Yönlü en kısa uzaklıktır." → Doğrudan ok çizilir.
- "Delta x sembolüyle gösterilir." → Δx görünür.
- "Vektörel bir büyüklüktür." → Okun yönü vurgulanır.

**Ekran yazısı:** Yer değiştirme = Son konum − İlk konum.

---

## SAHNE 06 – Yol ve Yer Değiştirme Arasındaki Fark

**Arketip:** `data-visualization`

**Öğrenme amacı:** Yol ile yer değiştirmeyi karşılaştırma.

**Seslendirme:**

"Bir öğrenci okul bahçesinde yürüyerek başlangıç noktasına geri dönsün. Öğrencinin izlediği bütün rota alınan yolu verir. Ancak başlangıç ve bitiş konumu aynı olduğu için yer değiştirme sıfırdır. Dikkat et: Alınan yol, izlenen yörüngeye bağlıdır. Yer değiştirme ise yalnızca ilk ve son konuma bağlıdır."

**Animasyon:**

- Dairesel bir koşu parkuru açılır.
- Koşucu bir tam tur atar.
- İzlenen parkurun tamamı renklenir.
- Başlangıç ve bitiş aynı noktada birleşir.
- Yol değeri pozitif kalır.
- Yer değiştirme vektörü sıfıra dönüşür.

**Cue'lar:**

- "Bir tam tur atar." → Koşucu parkuru tamamlar.
- "Alınan yolu verir." → Parkur uzunluğu gösterilir.
- "Yer değiştirme sıfırdır." → Δx = 0 belirir.
- "Yalnızca ilk ve son konuma bağlıdır." → Başlangıç ve bitiş noktaları üst üste gelir.

**Ekran yazısı:** Yol sıfır olmayabilir; yer değiştirme sıfır olabilir.

---

## SAHNE 07 – Yer Değiştirme Formülü

**Arketip:** `macro-focus`

**Öğrenme amacı:** Yer değiştirme formülünü uygulama.

**Seslendirme:**

"Yer değiştirmeyi hesaplamak oldukça kolaydır. Son konumdan ilk konumu çıkarırız. Örneğin bir cismin ilk konumu 2 metre, son konumu 8 metre olsun. Yer değiştirme 8 eksi 2 işleminden 6 metre bulunur. Sonucun pozitif olması, seçtiğimiz pozitif yönde yer değiştirdiğini gösterir."

**Animasyon:**

- Formül ekranın merkezinde görünür.
- `Δx = xson − xilk`
- `xson = 8 m`
- `xilk = 2 m`
- Değerler formüle sırayla yerleşir.
- Çıkarma işlemi animasyonla yapılır.
- Sonuç `+6 m` olur.

**Cue'lar:**

- "Son konumdan ilk konumu çıkarırız." → Formül görünür.
- "İlk konumu 2 metre" → İlk değer belirir.
- "Son konumu 8 metre" → Son değer belirir.
- "6 metre bulunur." → Sonuç vurgulanır.

**Ekran yazısı:** Δx = 8 − 2 = +6 m.

---

## SAHNE 08 – Sürat Nedir?

**Arketip:** `process-flow`

**Öğrenme amacı:** Süratin birim zamanda alınan yol olduğunu kavratma.

**Seslendirme:**

"Bir öğrencinin 20 metre uzunluğundaki koridoru 5 saniyede geçtiğini düşün. Birim zamanda ne kadar yol aldığını bulmak için alınan yolu geçen zamana böleriz. İşte bu büyüklüğe sürat denir. Sürat skaler bir niceliktir ve metre bölü saniye birimiyle ifade edilir."

**Animasyon:**

- Okul koridoru yatay bir mesafe olarak çizilir.
- Öğrenci başlangıçtan sona ilerler.
- Mesafe ölçümü 20 metreye ulaşır.
- Kronometre 5 saniyeyi gösterir.
- Mesafe zamana bölünür.
- `v = 20 / 5 = 4 m/s` sonucu ortaya çıkar.

**Cue'lar:**

- "20 metre uzunluğundaki koridoru" → Mesafe ölçülür.
- "5 saniyede geçtiğini düşün." → Kronometre çalışır.
- "Alınan yolu geçen zamana böleriz." → Bölme işlemi yapılır.
- "4 metre bölü saniye" → Sonuç görünür.

**Ekran yazısı:** Sürat = Alınan yol / Zaman.

---

## SAHNE 09 – Anlık Sürat

**Arketip:** `interface-simulation`

**Öğrenme amacı:** Anlık sürati açıklama.

**Seslendirme:**

"Bir aracın belirli bir andaki süratine anlık sürat denir. Örneğin otomobilin hız göstergesine baktığında o anda aracın ne kadar hızlı ilerlediğini görürsün. Bu değer yön belirtmez. Dolayısıyla gösterge anlık sürati verir."

**Animasyon:**

- Gerçek hız göstergesi fotoğrafı arka planda kullanılır.
- Kamera göstergeye yaklaşır.
- İbre 60 değerine ilerler.
- Ekranın yanında `60 km/h` görünür.
- Aracın yönünü gösteren herhangi bir vektör kullanılmaz.
- Sürat değeri sabit kalır.

**Cue'lar:**

- "Belirli bir andaki süratine" → Gösterge yakınlaşır.
- "Hız göstergesine baktığında" → İbre hareket eder.
- "O anda aracın ne kadar hızlı ilerlediğini" → 60 km/h belirir.
- "Yön belirtmez." → Yön işareti gösterilmez.

**Ekran yazısı:** Anlık sürat = O andaki sürat.

---

## SAHNE 10 – Ortalama Sürat

**Arketip:** `data-visualization`

**Öğrenme amacı:** Ortalama sürat hesaplama.

**Seslendirme:**

"Bir hareketlinin aldığı toplam yolun toplam hareket süresine bölünmesiyle ortalama sürat bulunur. Örneğin bir öğrenci 100 metrelik yolu 20 saniyede tamamlasın. Ortalama sürati 100 bölü 20 işleminden 5 metre bölü saniyedir."

**Animasyon:**

- Öğrencinin 100 metrelik rotası gösterilir.
- Kronometre 20 saniyeyi gösterir.
- İki veri görsel olarak bir hesaplama alanında buluşur.
- Bölme işlemi gerçekleşir.
- Sonuç 5 m/s olarak ortaya çıkar.

**Cue'lar:**

- "Toplam yolun" → 100 m belirir.
- "Toplam hareket süresine bölünmesiyle" → 20 s belirir.
- "100 bölü 20" → İşlem yapılır.
- "5 metre bölü saniyedir." → Sonuç görünür.

**Ekran yazısı:** Ortalama sürat = Toplam yol / Toplam zaman.

---

## SAHNE 11 – Hız Nedir?

**Arketip:** `spatial-transformation`

**Öğrenme amacı:** Hızın yönlü yer değiştirme olduğunu açıklama.

**Seslendirme:**

"Sürat ile hız birbirine benzese de aynı şey değildir. Hız, birim zamandaki yer değiştirmedir. Bu nedenle hem büyüklük hem yön bilgisi içerir. Hız vektörel bir niceliktir. SI birimi metre bölü saniyedir."

**Animasyon:**

- Bir koordinat düzlemi görünür.
- Hareketli cisim belirli bir noktadan başlar.
- Pozitif yönde hareket eder.
- Hareket yönünü gösteren ok belirir.
- Okun büyüklüğü hız değerini temsil eder.
- `v = Δx / Δt` formülü ortaya çıkar.

**Cue'lar:**

- "Birim zamandaki yer değiştirmedir." → Yer değiştirme oku çizilir.
- "Yön bilgisi içerir." → Yön oku vurgulanır.
- "Vektörel bir niceliktir." → Vektör gösterimi belirir.
- "Metre bölü saniyedir." → m/s görünür.

**Ekran yazısı:** Hız = Yer değiştirme / Zaman.

---

## SAHNE 12 – Anlık Hız

**Arketip:** `before-after`

**Öğrenme amacı:** Anlık hızın büyüklük ve yön bilgisi taşıdığını açıklama.

**Seslendirme:**

"Anlık hız, hareketlinin belirli bir andaki hızıdır. Bir otomobilin o andaki süratinin yanında hareket yönünü de bilirsek anlık hızını tanımlayabiliriz. Örneğin araç saatte 60 kilometre hızla doğuya gidiyorsa hem büyüklüğü hem yönü ifade etmiş oluruz."

**Animasyon:**

- Otomobilin fotoğrafı veya gerçekçi modeli görünür.
- Araç sağa doğru hareket eder.
- Sürat değeri 60 km/h olarak belirir.
- Sağ yönü gösteren ok eklenir.
- Sürat bilgisi ve yön bilgisi birleşerek anlık hız gösterimini oluşturur.

**Cue'lar:**

- "Belirli bir andaki hızıdır." → Araç hareketi durdurulur.
- "Süratinin yanında hareket yönünü" → Yön oku belirir.
- "60 kilometre" → Sayısal değer görünür.
- "Doğuya gidiyorsa" → Doğu yönü vurgulanır.

**Ekran yazısı:** Anlık hız = Büyüklük + Yön.

---

## SAHNE 13 – Ortalama Hız

**Arketip:** `data-visualization`

**Öğrenme amacı:** Ortalama hızı hesaplama.

**Seslendirme:**

"Ortalama hız, toplam yer değiştirmenin toplam zamana bölünmesiyle bulunur. Bir öğrenci doğu yönünde 40 metre yer değiştirip bu hareketi 10 saniyede tamamlamış olsun. Ortalama hızı 4 metre bölü saniye doğu yönündedir."

**Animasyon:**

- Başlangıç ve bitiş noktaları belirir.
- Aradaki doğu yönlü yer değiştirme oku çizilir.
- `Δx = 40 m` görünür.
- `Δt = 10 s` belirir.
- Formül uygulanır.
- `vort = 4 m/s doğu` gösterilir.

**Cue'lar:**

- "Toplam yer değiştirmenin" → Yer değiştirme oku.
- "Toplam zamana bölünmesiyle" → Zaman verisi.
- "40 metre" → Sayısal değer.
- "4 metre bölü saniye doğu yönündedir." → Sonuç ve yön.

**Ekran yazısı:** Ortalama hız = Toplam yer değiştirme / Toplam zaman.

---

## SAHNE 14 – Sürat ve Hız Arasındaki Fark

**Arketip:** `before-after`

**Öğrenme amacı:** Skaler ve vektörel nicelikleri ayırma.

**Seslendirme:**

"Şimdi iki kavramı karşılaştıralım. Sürat yalnızca ne kadar hızlı hareket edildiğini söyler. Hız ise hareketin yönünü de belirtir. Bu nedenle sürat skaler, hız vektöreldir. Aynı sürate sahip iki araç farklı yönlerde ilerleyebilir ve hız vektörleri farklı olur."

**Animasyon:**

- İki otomobil yan yana belirir.
- Her ikisinin sürat göstergesi 50 km/h gösterir.
- Birinci otomobil sağa, ikinci otomobil sola ilerler.
- İki yön oku zıt yönlerde görünür.
- Sürat değerleri aynı kalır.
- Hız vektörleri farklılaşır.

**Cue'lar:**

- "Sürat yalnızca ne kadar hızlı" → Sayısal değer gösterilir.
- "Hız ise hareketin yönünü de belirtir." → Yön okları belirir.
- "Sürat skaler" → Sürat etiketi vurgulanır.
- "Hız vektöreldir." → Yönlü oklar vurgulanır.

**Ekran yazısı:** Sürat: Skaler / Hız: Vektörel.

---

## SAHNE 15 – İvme Nedir?

**Arketip:** `process-flow`

**Öğrenme amacı:** İvmenin hız değişimi olduğunu kavratma.

**Seslendirme:**

"Bir otomobilin hızının zamanla değiştiğini düşün. Araç önce yavaş ilerlerken giderek hızlanabilir. Hızdaki bu değişimin geçen zamana oranına ivme denir. İvme, hızın ne kadar ve ne yönde değiştiğini ifade eder. Vektörel bir büyüklüktür."

**Animasyon:**

- Otomobil başlangıçta düşük hızla ilerler.
- Hız göstergesi 10 m/s değerini gösterir.
- Araç hızlanır.
- Gösterge 20 m/s değerine ulaşır.
- İki hız arasındaki fark görsel olarak vurgulanır.
- Zaman aralığı gösterilir.
- İvme sembolü belirir.

**Cue'lar:**

- "Hızının zamanla değiştiğini" → Gösterge değişir.
- "Giderek hızlanabilir." → Araç hızlanır.
- "Bu değişimin geçen zamana oranına ivme denir." → İvme modeli oluşur.
- "Vektörel bir büyüklüktür." → Yön oku belirir.

**Ekran yazısı:** İvme = Birim zamandaki hız değişimi.

---

## SAHNE 16 – İvme Formülü

**Arketip:** `macro-focus`

**Öğrenme amacı:** İvme hesaplamayı öğretme.

**Seslendirme:**

"İvmeyi bulmak için son hızdan ilk hızı çıkarır ve bu farkı geçen zamana böleriz. Örneğin ilk hız 10 metre bölü saniye, son hız 20 metre bölü saniye ve geçen zaman 5 saniye olsun. İvme 10 bölü 5 işleminden 2 metre bölü saniye karedir."

**Animasyon:**

- Formül merkezde görünür.
- `a = Δv / Δt`
- İlk hız = 10 m/s.
- Son hız = 20 m/s.
- Zaman = 5 s.
- Değerler sırayla yerleşir.
- Çıkarma ve bölme adımları gösterilir.
- Sonuç `2 m/s²` olur.

**Cue'lar:**

- "Son hızdan ilk hızı çıkarır" → Çıkarma işlemi.
- "Geçen zamana böleriz." → Bölme işlemi.
- "10 bölü 5" → Hesaplama.
- "2 metre bölü saniye karedir." → Sonuç.

**Ekran yazısı:** a = (vson − vilk) / Δt.

---

## SAHNE 17 – Sabit Hız ve Sıfır İvme

**Arketip:** `before-after`

**Öğrenme amacı:** Hız değişmiyorsa ivmenin sıfır olduğunu açıklama.

**Seslendirme:**

"Bir cisim eşit zaman aralıklarında aynı hızla hareket ediyorsa hızında değişim olmaz. Hız değişimi sıfır olduğunda ivme de sıfırdır. Yani sabit hızla hareket eden bir cismin ivmesi sıfırdır."

**Animasyon:**

- Bir araç sabit hızla yatay doğrultuda ilerler.
- Hız göstergesi 15 m/s değerinde sabit kalır.
- Eşit zaman aralıkları işaretlenir.
- Her aralıkta eşit mesafe alınır.
- Hız grafiği yatay çizgiye dönüşür.
- İvme değeri sıfır olarak gösterilir.

**Cue'lar:**

- "Aynı hızla hareket ediyorsa" → Hız göstergesi sabitlenir.
- "Hızında değişim olmaz." → Grafik yataylaşır.
- "İvme de sıfırdır." → a = 0 görünür.

**Ekran yazısı:** Sabit hız → Sıfır ivme.

---

## SAHNE 18 – Otomobil Göstergesi: Düşün ve Yorumla

**Arketip:** `knowledge-challenge`

**Öğrenme amacı:** Anlık sürati günlük yaşam örneğiyle değerlendirme.

**Seslendirme:**

"Şimdi bir düşünme sorusu. Bir otomobilin kadranındaki gösterge, anlık sürati mi yoksa anlık hızı mı ölçer? Cevabı vermeden önce şunu düşün: Gösterge aracın hangi yöne gittiğini de gösteriyor mu?"

**Bekleme:** 4 saniye.

**Seslendirme devamı:**

"Gösterge yalnızca aracın süratini sayısal olarak gösterir. Hareket yönünü belirtmez. Bu nedenle gösterilen değer anlık sürattir."

**Animasyon:**

- Hız göstergesi büyük ölçekte görünür.
- 80 km/h değeri belirir.
- Öğrencinin düşünmesi için kısa süre hiçbir yeni bilgi açılmaz.
- Ardından yön bilgisinin bulunmadığı vurgulanır.
- Anlık sürat sonucu belirir.

**Cue'lar:**

- "Anlık sürati mi" → Soru görünür.
- "Hangi yöne gittiğini" → Yön bilgisi sorgulanır.
- "Hareket yönünü belirtmez." → Yön alanı boş kalır.
- "Anlık sürattir." → Sonuç belirir.

**Ekran yazısı:** Cevap: Anlık sürat.

---

## SAHNE 19 – Öteleme Hareketi

**Arketip:** `spatial-transformation`

**Öğrenme amacı:** Öteleme hareketini tanımlama.

**Seslendirme:**

"Şimdi hareket türlerini inceleyelim. Bir cismin bütün parçaları aynı yönde ve eşit miktarda yer değiştiriyorsa bu harekete öteleme hareketi denir. Örneğin düz bir yolda ilerleyen otomobil öteleme hareketi yapar. Cismin farklı noktaları aynı yönde ilerler."

**Animasyon:**

- Basit bir otomobil modeli görünür.
- Otomobilin ön, orta ve arka noktaları farklı renklerle işaretlenir.
- Otomobil yatay yönde ilerler.
- İşaretli noktaların aynı miktarda yer değiştirdiği gösterilir.
- Noktalar arasındaki mesafe sabit kalır.
- Öteleme hareketi etiketi belirir.

**Cue'lar:**

- "Bütün parçaları" → Otomobil noktaları işaretlenir.
- "Aynı yönde" → Yön okları çizilir.
- "Eşit miktarda yer değiştiriyorsa" → Eşit mesafeler gösterilir.
- "Öteleme hareketi denir." → Etiket belirir.

**Ekran yazısı:** Öteleme = Aynı yönde, eşit yer değiştirme.

---

## SAHNE 20 – Öteleme Hareketi Örnekleri

**Arketip:** `interface-simulation`

**Öğrenme amacı:** Öteleme hareketinin farklı örneklerini tanıma.

**Seslendirme:**

"Öteleme hareketini günlük hayatta birçok yerde görebiliriz. Havada ilerleyen bir ok, çakılmakta olan bir çivi ve kaydıraktan kayan bir çocuk öteleme hareketine örnektir."

**Animasyon:**

Üç örnek sırayla gösterilir:

1. Havada ilerleyen eğitim amaçlı bir ok.
2. Düz doğrultuda ilerleyen çivi.
3. Kaydırakta aşağı doğru kayan çocuk.

Her örnek kendi seslendirme cümlesiyle açılmalıdır.

**Cue'lar:**

- "Havada ilerleyen bir ok" → Okun doğrusal hareketi.
- "Çakılmakta olan bir çivi" → Çivinin doğrusal ilerlemesi.
- "Kaydıraktan kayan bir çocuk" → Çocuğun kayması.

**Ekran yazısı:** Öteleme hareketine üç örnek.

---

## SAHNE 21 – Dönme Hareketi

**Arketip:** `macro-focus`

**Öğrenme amacı:** Dönme hareketini tanımlama.

**Seslendirme:**

"Bir cismin parçaları sabit bir eksen etrafında çembersel yörüngeler çiziyorsa dönme hareketi yapar. Bu harekette her parça eksene göre belirli bir uzaklıkta kalır ve eksen etrafında döner."

**Animasyon:**

- Bir vantilatör pervanesi görünür.
- Dönme ekseni merkezden geçer.
- Pervanenin ucundaki nokta işaretlenir.
- Pervane dönmeye başlar.
- İşaretli noktanın çembersel yörüngesi çizilir.
- Dönme ekseni sabit kalır.

**Cue'lar:**

- "Sabit bir eksen etrafında" → Eksen belirir.
- "Çembersel yörüngeler" → Dairesel iz çizilir.
- "Dönme hareketi yapar." → Pervane döner.

**Ekran yazısı:** Dönme = Sabit eksen çevresinde hareket.

---

## SAHNE 22 – Dönme Hareketi Örnekleri

**Arketip:** `process-flow`

**Öğrenme amacı:** Dönme hareketi örneklerini sınıflandırma.

**Seslendirme:**

"Rüzgâr türbini pervanesi kendi ekseni etrafında döner. Mekanik saatin dişli çarkları da dönme hareketi yapar. Tavan vantilatörünün pervaneleri de aynı hareket türüne örnektir. Dönme dolabın kabinleri ise dönme hareketi sırasında farklı bir davranış gösterebilir; burada bütün sistemin eksen çevresindeki dönüşünü inceliyoruz."

**Animasyon:**

- Rüzgâr türbini fotoğrafı ve dönen pervane.
- Mekanik saat dişlisi fotoğrafı ve dişli dönüşü.
- Vantilatör fotoğrafı ve pervane dönüşü.
- Dönme dolap fotoğrafı ve sistemin dönüşü.

Her görsel sırayla açılmalıdır.

**Cue'lar:**

- "Rüzgâr türbini pervanesi" → Pervane döner.
- "Saatin dişli çarkları" → Dişliler döner.
- "Tavan vantilatörünün pervaneleri" → Pervaneler döner.
- "Dönme dolabın" → Dönme dolap döner.

**Ekran yazısı:** Ortak özellik: Eksen çevresinde dönüş.

---

## SAHNE 23 – Titreşim Hareketi

**Arketip:** `before-after`

**Öğrenme amacı:** Titreşim hareketini tanımlama.

**Seslendirme:**

"Bir cismin iki nokta arasında tekrarlı biçimde gidip gelmesine titreşim hareketi denir. Bu hareket sırasında cisim bir denge konumu çevresinde ileri ve geri hareket eder. Örneğin bir sarkaç bu hareketi gerçekleştirir."

**Animasyon:**

- Gerçek sarkaç fotoğrafı veya fiziksel model.
- Denge noktası belirlenir.
- Sarkaç sola hareket eder.
- Denge noktasından geçer.
- Sağa hareket eder.
- Tekrar geri döner.
- İzlenen yay çizgisi belirir.

**Cue'lar:**

- "İki nokta arasında" → İki uç konum belirir.
- "Gidip gelmesine" → Sarkaç salınır.
- "Denge konumu çevresinde" → Orta nokta vurgulanır.
- "Titreşim hareketi denir." → Kavram etiketi görünür.

**Ekran yazısı:** Titreşim = İki konum arasında gidip gelme.

---

## SAHNE 24 – Titreşim Hareketi Örnekleri

**Arketip:** `interface-simulation`

**Öğrenme amacı:** Titreşim hareketini gerçek nesneler üzerinden tanımak.

**Seslendirme:**

"Metronomun kolu iki taraf arasında gidip gelir. Yayın ucuna asılan cisim ileri geri hareket eder. Salıncakta sallanan çocuk da benzer bir hareket yapar. Saz telinin titreşmesi ve telefonun titreşim uyarısı da titreşim hareketine örnektir."

**Animasyon:**

Beş nesne sırayla açılmalıdır:

1. Metronom.
2. Yay ve bağlı cisim.
3. Salıncak.
4. Saz teli.
5. Telefon titreşim motorunun şematik hareketi.

Her nesne kendi hareketini fiziksel olarak göstermelidir.

**Cue'lar:**

- "Metronomun kolu" → Metronom salınır.
- "Yayın ucuna asılan cisim" → Yay uzayıp kısalır.
- "Salıncakta sallanan çocuk" → Salıncak ileri geri hareket eder.
- "Saz telinin titreşmesi" → Tel titreşir.
- "Telefonun titreşim uyarısı" → Telefonun gövdesi küçük genlikli titreşim yapar.

**Ekran yazısı:** Titreşim hareketine beş örnek.

---

## SAHNE 25 – Üç Temel Hareket Türünün Karşılaştırılması

**Arketip:** `data-visualization`

**Öğrenme amacı:** Hareket türlerini ortak özelliklerine göre sınıflandırma.

**Seslendirme:**

"Şimdi üç temel hareket türünü karşılaştıralım. Ötelemede cismin bütün parçaları aynı yönde yer değiştirir. Dönmede parçalar sabit bir eksen çevresinde çembersel hareket yapar. Titreşimde ise cisim iki konum arasında gidip gelir. Bu ortak özellikler hareket türlerini birbirinden ayırmamızı sağlar."

**Animasyon:**

- İlk olarak öteleme örneği açılır.
- Ardından dönme örneği açılır.
- Son olarak titreşim örneği açılır.
- Her örneğin hareket izi kendi altında gösterilir.
- Üç örnek ancak seslendirme tamamlandıktan sonra tek bir karşılaştırma kompozisyonunda birleşir.

**Cue'lar:**

- "Ötelemede" → Doğrusal hareket.
- "Dönmede" → Dairesel hareket.
- "Titreşimde" → İleri geri hareket.
- "Birbirinden ayırmamızı sağlar." → Üç hareket izi yan yana görünür.

**Ekran yazısı:** Öteleme / Dönme / Titreşim.

---

## SAHNE 26 – Bileşik Hareket

**Arketip:** `spatial-transformation`

**Öğrenme amacı:** Bir cismin birden fazla hareket türünü birlikte yapabileceğini kavratma.

**Seslendirme:**

"Günlük hayatta bazı cisimler aynı anda birden fazla hareket yapabilir. Buna bileşik hareket denir. Örneğin ilerleyen bir bisikletin tekerleğini düşün. Tekerlek hem bisikletle birlikte ileri doğru ilerler hem de kendi ekseni etrafında döner. Yani hem öteleme hem dönme hareketi yapar."

**Animasyon:**

- Bisikletin gerçekçi bir yan görünüşü açılır.
- Bisiklet sağa doğru ilerler.
- Tekerlek dönmeye başlar.
- Tekerlek üzerindeki renkli nokta işaretlenir.
- Noktanın hem ileri hareketi hem dairesel hareketi ayrı ayrı analiz edilir.
- İki hareket birleşerek gerçek tekerlek hareketini oluşturur.

**Cue'lar:**

- "Birden fazla hareket yapabilir." → İki hareket izi belirir.
- "Bisikletin tekerleğini düşün." → Tekerlek yakınlaşır.
- "İleri doğru ilerler" → Öteleme oku.
- "Kendi ekseni etrafında döner." → Dönme yayı.
- "Bileşik hareket" → İki hareket birlikte gösterilir.

**Ekran yazısı:** Bileşik hareket = Öteleme + Dönme.

---

## SAHNE 27 – Duvar Saati: Dönme ve Titreşim

**Arketip:** `before-after`

**Öğrenme amacı:** Dönme ve titreşim hareketlerini karşılaştırma.

**Seslendirme:**

"Bir duvar saatini inceleyelim. Saatin akrebi ve yelkovanı sabit bir eksen çevresinde çembersel hareket yapar. Bu nedenle dönme hareketi gerçekleştirirler. Saatin sarkacı ise iki denge noktası arasında gidip gelir. Dolayısıyla titreşim hareketi yapar."

**Animasyon:**

- Gerçek analog saat fotoğrafı.
- Önce akrep ve yelkovan yakınlaştırılır.
- Saat kolları döner.
- Ardından sarkaç yakınlaştırılır.
- Sarkaç ileri geri hareket eder.
- İki hareket türü farklı renkli izlerle ayrılır.

**Cue'lar:**

- "Akrep ve yelkovanı" → Saat kolları yakınlaşır.
- "Çembersel hareket yapar." → Dairesel iz.
- "Sarkacı ise" → Sarkaç görünür.
- "İki denge noktası arasında gidip gelir." → Salınım animasyonu.
- "Titreşim hareketi yapar." → Etiket görünür.

**Ekran yazısı:** Saat kolları: Dönme / Sarkaç: Titreşim.

---

## SAHNE 28 – Genel Konu Özeti

**Arketip:** `process-flow`

**Öğrenme amacı:** Bütün temel kavramları sentezlemek.

**Seslendirme:**

"Artık hareketin temel kavramlarını biliyoruz. Referans noktası hareketi tanımlamamızı sağlar. Konum, cismin bu noktaya göre yönlü yeridir. Alınan yol izlenen rotanın toplam uzunluğudur. Yer değiştirme ilk ve son konum arasındaki yönlü uzaklıktır. Sürat alınan yolun zamana oranı, hız yer değiştirmenin zamana oranıdır. İvme ise hız değişiminin zamana oranıdır. Hareketlerimiz öteleme, dönme ve titreşim olarak sınıflandırılabilir."

**Animasyon:**

Özet, birbirinden bağımsız ve sıralı açılan yedi temel kavram üzerinden hazırlanmalıdır:

1. Referans noktası.
2. Konum.
3. Yol.
4. Yer değiştirme.
5. Sürat ve hız.
6. İvme.
7. Hareket türleri.

Her kavram kendi anlatım cümlesinde açılmalıdır.

**Cue'lar:**

- "Referans noktası" → Sabit nokta.
- "Konum" → Yönlü konum oku.
- "Alınan yol" → Rota.
- "Yer değiştirme" → Başlangıç-bitiş oku.
- "Sürat ve hız" → Skaler-vektörel gösterim.
- "İvme" → Hız değişimi.
- "Öteleme, dönme ve titreşim" → Üç hareket animasyonu.

**Ekran yazısı:** Hareketin temel kavramları.

---

## SAHNE 29 – Çözümlü Kontrol Sorusu

**Arketip:** `knowledge-challenge`

**Öğrenme amacı:** Yol, yer değiştirme, sürat ve hız kavramlarını birlikte uygulama.

**Soru:**

Bir öğrenci önce doğuya 30 metre, ardından batıya 10 metre yürüyor. Bu hareket toplam 20 saniye sürüyor.

Aşağıdakileri bulunuz:

- Alınan yol.
- Yer değiştirme.
- Ortalama sürat.
- Ortalama hız.

**Seslendirme:**

"Şimdi öğrendiklerimizi uygulayalım. Bir öğrenci önce doğuya 30 metre, ardından batıya 10 metre yürüyor. Toplam hareket süresi 20 saniye. Önce alınan yolu bulalım. Otuz metre artı on metre, toplam 40 metredir. Şimdi yer değiştirmeye bakalım. Öğrenci başlangıç noktasından doğuya doğru net 20 metre ilerlemiştir. Ortalama sürat, 40 bölü 20 işleminden 2 metre bölü saniyedir. Ortalama hız ise 20 bölü 20 işleminden 1 metre bölü saniye doğu yönündedir."

**Animasyon:**

Adımlar sırayla açılmalıdır.

**Adım 1: Alınan yol**

- Doğuya 30 m rota çizilir.
- Batıya 10 m rota çizilir.
- Toplam yol 40 m gösterilir.

**Adım 2: Yer değiştirme**

- Başlangıç ve bitiş noktaları belirlenir.
- Doğu yönünde 20 m ok çizilir.

**Adım 3: Ortalama sürat**

- `40 / 20 = 2 m/s`

**Adım 4: Ortalama hız**

- `20 / 20 = 1 m/s doğu`

**Cue'lar:**

- "Doğuya 30 metre" → İlk hareket.
- "Batıya 10 metre" → İkinci hareket.
- "Toplam 40 metredir." → Yol sonucu.
- "Net 20 metre ilerlemiştir." → Yer değiştirme.
- "2 metre bölü saniyedir." → Ortalama sürat.
- "1 metre bölü saniye doğu yönündedir." → Ortalama hız.

**Ekran yazısı:** Yol: 40 m / Yer değiştirme: 20 m doğu.

---

## SAHNE 30 – Kapanış Etkinliği: Trafik Güvenliği

**Arketip:** `knowledge-challenge`

**Öğrenme amacı:** Ortalama sürat ve anlık sürat kavramlarını yorumlama.

**Seslendirme:**

"Son bir düşünme sorusu. Sence otoyollarda trafik güvenliği açısından ortalama sürat tespiti mi yoksa tek bir noktadaki anlık sürat tespiti mi daha etkilidir? Anlık sürat, aracın belirli bir noktadaki süratini gösterir. Ortalama sürat ise iki nokta arasındaki toplam yolun toplam zamana oranıdır. Bu iki ölçüm farklı bilgiler verir. Sence hangisi sürücünün yol boyunca nasıl hareket ettiğini daha iyi anlamamızı sağlar? Bu soruyu kendi gerekçelerinle değerlendirmeyi unutma."

**Bekleme:** 5 saniye.

**Animasyon:**

- Otoyolun sade bir şematik görünümü.
- Bir araç belirli bir noktadan geçer.
- İlk ölçüm noktası görünür.
- Ardından ikinci ölçüm noktası belirir.
- İki nokta arasındaki mesafe gösterilir.
- Geçen süre ölçülür.
- Ortalama sürat hesaplaması ortaya çıkar.
- Tek noktadaki ölçüm ile iki nokta arasındaki ölçüm karşılaştırılır.

**Cue'lar:**

- "Anlık sürat tespiti" → Tek ölçüm noktası.
- "Ortalama sürat tespiti" → İki ölçüm noktası.
- "Toplam yolun toplam zamana oranıdır." → Formül belirir.
- "Kendi gerekçelerinle değerlendirmeyi unutma." → Soru ekranda kalır.

**Ekran yazısı:** Trafik güvenliği için hangi ölçüm daha anlamlı?

---

# 5. BİLİMSEL VE PEDAGOJİK DOĞRULUK KONTROLLERİ

Kodlama öncesinde ve sonrasında aşağıdaki maddeleri kontrol et.

## Fiziksel doğruluk

1. Konum yönlü bir büyüklük olarak gösterilmeli.
2. Alınan yol skaler olarak gösterilmeli.
3. Yer değiştirme vektörel olarak gösterilmeli.
4. Yer değiştirme formülünde son konumdan ilk konum çıkarılmalı.
5. Yol ve yer değiştirme birbirine karıştırılmamalı.
6. Sürat ile hızın ayrımı doğru yapılmalı.
7. Anlık sürat ve anlık hız ayrımı korunmalı.
8. Ortalama sürat toplam yol üzerinden hesaplanmalı.
9. Ortalama hız toplam yer değiştirme üzerinden hesaplanmalı.
10. İvme hız değişiminin zamana oranı olarak gösterilmeli.
11. Sabit hızla hareket eden cismin ivmesi sıfır olmalı.
12. Öteleme hareketinde cismin bütün noktaları aynı yönde eşit miktarda yer değiştirmeli.
13. Dönme hareketinde sabit eksen ve çembersel yörüngeler doğru gösterilmeli.
14. Titreşim hareketinde denge konumu ve iki uç konum anlaşılır olmalı.
15. Bisiklet tekerleğinin öteleme ve dönme hareketini birlikte yaptığı doğru gösterilmeli.

## Matematiksel doğruluk

Kullanılacak örnekler:

| Kavram | Hesaplama | Sonuç |
|---|---|---|
| Yer değiştirme | 8 − 2 | +6 m |
| Sürat | 20 / 5 | 4 m/s |
| Ortalama sürat | 100 / 20 | 5 m/s |
| Ortalama hız | 40 / 10 | 4 m/s |
| İvme | (20 − 10) / 5 | 2 m/s² |
| Sabit hız | Δv = 0 | a = 0 |
| Kontrol sorusu – yol | 30 + 10 | 40 m |
| Kontrol sorusu – yer değiştirme | 30 − 10 | 20 m doğu |
| Kontrol sorusu – ortalama sürat | 40 / 20 | 2 m/s |
| Kontrol sorusu – ortalama hız | 20 / 20 | 1 m/s doğu |

Bütün matematiksel işlemler animasyonla adım adım yapılmalıdır.

---

# 6. TEKNİK UYGULAMA TALİMATLARI

Kodlamaya başlamadan önce projeyi incele.

Özellikle şu dosyaları oku:

- `AGENTS.md`
- `docs/VIDEO_SYSTEM_RULES.md`
- `docs/VIDEO_QUALITY_CHECKLIST.md`

Ayrıca mevcut `/video-onizleme/mondros-ateskes-antlasmasi-ve-isgaller` örneğini ve benzer şekilde tamamlanmış fizik videolarını incele.

## Mimari kurallar

- Projenin mevcut `SceneVisualPlan` yapısını kullan.
- Ortak `VideoStageFrame` bileşenini kullan.
- Zamanlama ve senkronizasyon için `timeline.ts` altyapısını kullan.
- Harita gerektiğinde `EurasiaAtlasMap` kullan; bu konuda harita gerekmiyorsa gereksiz harita ekleme.
- Mevcut animasyon motoruna ve sahne kayıt sistemine uyum sağla.
- Yeni ve gereksiz bir video altyapısı oluşturma.
- Mevcut çalışan sahneleri bozma.
- Her sahne için bağımsız animasyon davranışları oluştur.
- Responsive görünümü koru.
- Açık tema ve yüksek kontrast zorunludur.

## Cue senkronizasyonu

Her sahnede:

- İlk karede ana görsel tamamen görünür olmalı.
- İlk kart `opacity: 1` olmalı.
- İkincil bilgiler seslendirme sırasına göre açılmalı.
- `cueBeats` içindeki `phrase` değerleri seslendirme metninde birebir bulunmalı.
- Her cue için doğru görsel aksiyon tanımlanmalı.
- Birden fazla madde tek bir cue içine sıkıştırılmamalı.
- Düşünme sorularında `pauseAfterSec` kullanılmalı.
- Öğrencinin düşünme süresi tamamlanmadan cevap gösterilmemeli.
- Sahne geçişlerinde animasyonların önceki sahneden kalması engellenmeli.

## Görsel varlıklar

Bütün görsel kaynakları:

`public/video-assets/hareket-ve-hareket-turleri/`

altında tutulmalı.

SVG animasyonları bilimsel doğruluğa uygun hazırlanmalı.

Gerçek fotoğraflar ile animasyon katmanları birbirinden ayrılmalı.

Fotoğraf kullanılan bir sahnede, fotoğrafın üzerinde hareketi açıklayan bağımsız animasyon katmanları bulunabilir.

---

# 7. ZORUNLU DOĞRULAMA VE TESLİM KRİTERLERİ

Uygulama tamamlandıktan sonra aşağıdaki komutları çalıştır:

```bash
npm run validate:video
npm run verify:video -- hareket-ve-hareket-turleri
npx tsc --noEmit
npm run lint
```

Herhangi bir hata varsa düzelt ve tekrar çalıştır.

## Görsel kalite kontrolü

Önizlemeyi aç ve 30 sahnenin tamamını kontrol et.

Özellikle:

- İlk kareler boş olmamalı.
- Görseller soluk başlamamalı.
- Yazılar taşmamalı.
- Formüller doğru görünmeli.
- Matematiksel semboller bozulmamalı.
- Hareketler fiziksel açıdan tutarlı olmalı.
- Cue zamanlamaları doğru çalışmalı.
- Seslendirme sırasında ilgisiz görseller bulunmamalı.
- Mobil görünümde metinler okunabilmeli.
- Gerçek fotoğraflar doğru nesnelerle eşleşmeli.
- Her sahne birbirinden görsel olarak ayırt edilebilmeli.

## Teslim koşulları

<PRIVATE_PERSON> 

1. Yalnızca `/video-onizleme/hareket-ve-hareket-turleri` canlı önizlemesini hazırla.
2. MP4 üretme.
3. TTS çağrısı yapma.
4. Ses dosyası üretme.
5. Yayınlama işlemi yapma.
6. Projedeki mevcut çalışan video sistemini bozma.
7. Bütün doğrulama komutlarının hatasız tamamlanmasını sağla.

**Nihai hedef:** 9. sınıf öğrencisinin hareketin temel kavramlarını ve hareket türlerini ezberleyerek değil, gerçekçi fiziksel hareketleri gözlemleyerek anlayabileceği, profesyonel görünümlü ve bilimsel açıdan doğru bir eğitim videosu önizlemesi oluşturmak.