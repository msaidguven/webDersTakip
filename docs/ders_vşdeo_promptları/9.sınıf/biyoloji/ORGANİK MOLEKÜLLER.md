# DERS TAKİP – 9. SINIF BİYOLOJİ
# ORGANİK MOLEKÜLLER – PROFESYONEL EĞİTİM VİDEOSU ÜRETİM PLANI

Sen profesyonel bir eğitim videosu yönetmeni, biyoloji öğretim tasarımcısı, bilimsel animasyon uzmanı ve frontend video sistemleri geliştiricisisin.

Görevin, Ders Takip platformundaki 9. sınıf Biyoloji dersi, Yaşam ünitesi, Organik Moleküller konusu için mevcut `/video-onizleme` altyapısında çalışan, bilimsel doğruluğu yüksek, görsel açıdan zengin, hareketli ve pedagojik açıdan etkili bir eğitim videosu oluşturmaktır.

Bu çalışma yalnızca sahne planı ve canlı video önizlemesi üretimidir. MP4 render, TTS üretimi veya yayınlama işlemi yapma.

---

# 1. PROJE VE KONU BİLGİLERİ

- Platform: Ders Takip
- Sınıf: 9. Sınıf
- Ders: Biyoloji
- Hafta: 14. Hafta
- Ünite: Yaşam
- Konu: Organik Moleküller
- Konu ID: 1348
- Konu URL: https://www.derstakip.net/9-sinif/biyoloji/yasam/organik-molekuller
- Önizleme URL: `/video-onizleme/organik-molekuller`

## MEB öğrenme çıktıları

**BİY.9.1.6 – Organik moleküllerin yapısı ve çeşitleriyle ilgili bilgi toplayabilme**

- Araştırma araçlarını belirleme.
- Bilgiye ulaşma.
- Bilgileri doğrulama.
- Bilgileri kaydetme.

**BİY.9.1.7 – Besinlerde organik molekül varlığını belirleme**

- Deney tasarlama.
- Ayıraç kullanarak karbohidrat, lipit ve protein analizi yapma.

**BİY.9.1.8 – Enzim aktivitesini etkileyen faktörleri deneyle inceleme**

- pH ve sıcaklık deneyleri tasarlama.
- Ölçüm yapma ve sonuçları analiz etme.

---

# 2. KISA TEKNİK YÖNLENDİRME

Kodlamaya başlamadan önce aşağıdaki dosyaları mutlaka oku:

1. `AGENTS.md`
2. `docs/VIDEO_SYSTEM_RULES.md`
3. `docs/VIDEO_QUALITY_CHECKLIST.md`

Ardından mevcut video sistemini incele:

- `/video-onizleme/mondros-ateskes-antlasmasi-ve-isgaller`
- `SceneVisualPlan` veri yapısı.
- Mevcut sahne bileşenleri ve `SceneRegistry`.
- `smartSceneSelector`.
- `StudentScenePlayer`.
- `VideoStageFrame`.
- `EurasiaAtlasMap`.
- `timeline.ts`.
- Görsel varlıkların yüklenme ve yönetilme sistemi.

## Teknik zorunluluklar

- Mevcut mimariyi kullan.
- Gereksiz yeni video altyapısı oluşturma.
- Ortak `VideoStageFrame` bileşenini kullan.
- Biyoloji sahnelerinde uygun olduğunda mevcut animasyon bileşenlerini yeniden kullan.
- Bilimsel molekül modelleri, hücre zarı ve reaksiyon animasyonları için mevcut sahne sistemini genişlet.
- `SceneRegistry` içerisinde sahnelerin doğru bileşenlerle eşleşmesini sağla.
- `timeline.ts` üzerinden seslendirme ve görsel olayların zamanlamasını yönet.
- Sahne ilk açıldığında ana görsel tamamen görünür olsun.
- Açık tema, güçlü kontrast ve okunabilir tipografi kullan.
- Mobil ve masaüstü görünümünü birlikte düşün.
- Türkçe karakterleri doğru göster.
- Bilimsel gösterimlerde alt indisleri ve kimyasal formülleri doğru yaz.
- Görselleri gereksiz metinlerle doldurma.

## Yasak işlemler

- TTS çağrısı yapma.
- Azure veya Gemini ses üretimi başlatma.
- MP4 render etme.
- Video yayınlama.
- Veritabanında gereksiz değişiklik yapma.
- Mevcut çalışan sahneleri bozma.
- Çalışan sistemin yerine ikinci bir video oynatıcı geliştirme.

## Teslimat ve doğrulama

Aşağıdaki komutları çalıştır:

```bash
npm run validate:video
npm run verify:video -- organik-molekuller
npx tsc --noEmit
npm run lint
```

Hata çıkarsa düzelt ve yeniden kontrol et.

Sonuçta `/video-onizleme/organik-molekuller` adresinde tüm sahneleri görüntülenebilen, animasyonları çalışan ve ses senkronizasyonu hazırlanmış bir canlı önizleme bulunmalıdır.

---

# 3. İNDİRİLECEK TELİFSİZ GERÇEK GÖRSELLER (WIKIMEDIA COMMONS)

Bu konuda gerçek tarihî eser fotoğrafı gerektiren bir içerik bulunmuyor. Bununla birlikte biyolojik yapıların gerçek mikroskobik görüntüleri ve bilimsel görselleri kullanılması gereken sahneler vardır.

Kodlama ajanı Wikimedia Commons üzerinden aşağıdaki görsel kaynaklarını araştırmalıdır.

## İndirilecek görsel listesi

1. Bitki hücre duvarı – selüloz yapısını gösteren mikroskobik görüntü.
2. Mantar hücre duvarı – kitin içeren yapıyı gösteren mikroskobik görüntü.
3. Eklem bacaklı dış iskeleti – kitin yapısını göstermek için gerçek fotoğraf.
4. Patates dokusu – nişasta depolayan amiloplastları gösteren mikroskobik görüntü.
5. Hücre zarı – fosfolipit çift tabakasının bilimsel mikroskobik veya yapısal referansı.
6. Maya hücreleri – katalaz ve hücresel metabolizma anlatımında kullanılabilecek gerçek mikroskobik görüntü.
7. Yumurta akı – protein denatürasyonunu göstermek için gerçek fotoğraf.
8. Patates dokusunda katalaz deneyine uygun gerçek laboratuvar görüntüsü.
9. DNA çift sarmalı – bilimsel gerçekçilik açısından referans alınabilecek moleküler model.
10. RNA molekülü – tek iplikli yapıyı gösteren bilimsel görsel.
11. Amino asit kristal veya molekül modeli – bilimsel görsel referansı.

## Görsel indirme kuralları

- Kaynak: Wikimedia Commons.
- Lisans: CC0, Public Domain veya uygun CC BY-SA.
- Her görselin kaynak sayfasını ve lisans bilgisini kontrol et.
- Görselleri şu klasöre indir:

`public/video-assets/organik-molekuller/`

- Dosya isimleri açıklayıcı olsun.
- İndirilen görsellerin gerçek içeriği ile sahne başlığı birebir eşleşsin.
- Aynı genel laboratuvar fotoğrafını bütün sahnelerde tekrar kullanma.
- Bir sahnede birden fazla gerçek görsel kartı bulunuyorsa her kartın kendine ait görseli olsun.
- İlgisiz stok fotoğraf kullanma.
- Gerçek fotoğraf bulunamıyorsa ilgisiz fotoğrafla boşluğu doldurma; bilimsel olarak doğru animasyon modeli kullan.

Örnek dosya adları:

```text
plant-cell-wall.jpg
fungal-cell-wall.jpg
arthropod-exoskeleton.jpg
potato-amyloplasts.jpg
yeast-cells.jpg
egg-white-protein.jpg
dna-double-helix.jpg
rna-single-strand.jpg
amino-acid-model.jpg
```

Not: Moleküler bağlar, atomlar, reaksiyonlar ve kimyasal mekanizmalar için özel olarak tasarlanmış bilimsel animasyonlar kullanılabilir. Bunların ilkel SVG veya rastgele ikonlardan oluşmasına izin verme.

---

# 4. GENEL VİDEO YÖNETİMİ

## Video anlatım yaklaşımı

Video, öğrencinin hücreyi tanımasıyla başlayıp hücrenin ihtiyaç duyduğu organik molekülleri keşfetmesiyle ilerlemelidir.

Ana anlatı:

**Hücre → Organik moleküller → Moleküllerin yapı taşları → Molekül çeşitleri → Enzimler → Genetik bilgi → Vitaminler → Deneyler → Bilimsel değerlendirme**

## Açılış

İlk 5 saniyede öğrencinin merakını uyandıran bir soru:

"Bir hücre, hem kendini nasıl oluşturuyor hem de ihtiyaç duyduğu enerjiyi nasıl sağlıyor?"

Görsel:

- Kamera mikroskobik bir hücreye yaklaşır.
- Hücre zarı şeffaflaşarak hücre içini gösterir.
- Hücre içerisinde farklı organik molekül yapıları hareket eder.
- Altı temel molekül grubu sırayla belirir.
- Ardından konu başlığı gelir.

Başlık:

**ORGANİK MOLEKÜLLER**

Alt başlık:

Hücrenin yapı taşları ve yaşamın kimyası.

## Görsel dil

- Modern bilimsel animasyon.
- Açık renkli laboratuvar atmosferi.
- Gerçekçi moleküler modeller.
- Temiz ve yüksek kontrastlı grafikler.
- Fiziksel olarak anlamlı hareketler.
- Gerektiğinde mikroskobik yakınlaşma.
- Gerektiğinde moleküllerin üç boyutlu dönüşümü.
- Gerektiğinde deney tüpü ve ölçüm animasyonları.

## Tek ekran = tek bilgi

Bir sahnede yalnızca tek ana kavram anlatılacak.

Örneğin:

- Monomer ve polimer aynı sahnede ayrı birer küçük tanım kartı olarak yığılmayacak.
- Dehidrasyon ayrı sahne olacak.
- Hidroliz ayrı sahne olacak.
- Nişasta, glikojen, selüloz ve kitin ayrı ayrı gösterilecek.
- DNA ve RNA ayrı sahnelerde açıklanacak.
- Her ayıraç ve renk değişimi ayrı gösterilecek.

Bir sahne içinde farklı maddelerden söz edilmesi gerekiyorsa her biri seslendirmeyle eş zamanlı olarak sırayla gösterilecek.

---

# 5. SAHNE PLANI – SCENEVISUALPLAN

Aşağıdaki sahneler konu anlatımının bütün ana kavramlarını, örneklerini, notlarını, dikkat noktalarını ve deneysel kazanımlarını kapsamalıdır.

Her sahne için belirtilen alanları mevcut `SceneVisualPlan` şemasına uygun şekilde oluştur.

Her sahnede:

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

alanları bulunmalıdır.

`narrationSegments` içindeki her cümle için ayrı zamanlama ve gerektiğinde `pauseAfterSec` kullanılmalıdır.

`cueBeats.phrase` ifadeleri seslendirmede birebir bulunmalıdır.

`visualTransformation` alanında hareketin fiziksel olarak nasıl gerçekleşeceği açıkça tarif edilmelidir.

`typography` sahnede görünen toplam metni 20 kelimeyle sınırlandırmalıdır.

Aşağıdaki sahne planı 100 sahneden oluşmaktadır.

---

# BÖLÜM 1 – ORGANİK MOLEKÜLLERE GİRİŞ

## SAHNE 01 – Hücrenin İçindeki Yaşam

- sceneId: `organic-intro-cell`
- title: Hücrenin İçindeki Yaşam
- learningObjective: Hücrenin yaşamsal faaliyetlerinde organik moleküllerin rolünü fark etmek.
- archetype: `macro-focus`

narrationScript:

"Bir hücreyi canlı tutan şey yalnızca bir zar ve sitoplazmadan ibaret değildir. Hücrenin içinde sürekli çalışan, birbirleriyle etkileşen milyonlarca molekül vardır. Peki bu moleküller hücreye nasıl yapı kazandırır, enerji sağlar ve yaşam faaliyetlerini yönetir?"

narrationSegments:
1. Hücreye yaklaşma ve iç yapının açılması.
2. Hücre içindeki moleküllerin görünmesi.
3. Ana sorunun sorulması.
4. Düşünme aralığı: 2 saniye.

visualTransformation:
- initialState: Mikroskobik ölçekte tek bir hücre.
- action: Kamera hücreye yaklaşır, hücre zarı yarı saydamlaşır ve sitoplazma görünür.
- finalState: Hücre içindeki organik moleküller farklı bölgelerde hareket eder.
- physicalMovement: Kamera yakınlaşması, zarın saydamlaşması ve moleküllerin hareketi.
- educationalMeaning: Hücre faaliyetlerinin moleküler temellerini tanıtmak.

cueBeats:
- "Bir hücreyi canlı tutan şey" → Hücreye yakınlaşma.
- "milyonlarca molekül" → Moleküllerin görünmesi.
- "yapı kazandırır" → Hücresel yapıların belirginleşmesi.
- "yaşam faaliyetlerini yönetir" → Hücre içi hareketin hızlanması.

typography:
- Hücre
- Yaşamın moleküler temeli

soundDesign:
- Hafif mikroskobik ortam atmosferi.
- Yakınlaşmada yumuşak geçiş sesi.
- Moleküller belirirken hafif elektronik dokunuş.

## SAHNE 02 – Altı Temel Organik Molekül

- sceneId: `organic-six-groups`
- title: Altı Temel Molekül
- learningObjective: Organik molekül gruplarını tanımak.
- archetype: `spatial-transformation`

narrationScript:

"Canlılarda görev yapan temel organik molekülleri altı grupta inceleyeceğiz. Bunlar karbohidratlar, lipitler, proteinler, enzimler, nükleik asitler ve vitaminlerdir. Her birinin hücrede farklı bir görevi vardır."

narrationSegments:
1. Karbohidratlar.
2. Lipitler.
3. Proteinler.
4. Enzimler.
5. Nükleik asitler.
6. Vitaminler.

visualTransformation:
- initialState: Hücre içerisinde tek bir molekül silueti.
- action: Altı farklı moleküler model sırayla oluşur.
- finalState: Altı molekül farklı biçimlerde, ayrı ayrı konumlanır.
- physicalMovement: Her model kendi geometrisine göre oluşur ve döner.
- educationalMeaning: Organik molekül çeşitliliğini tanıtmak.

cueBeats:
- "karbohidratlar" → İlk moleküler model.
- "lipitler" → İkinci model.
- "proteinler" → Üçüncü model.
- "enzimler" → Dördüncü model.
- "nükleik asitler" → Beşinci model.
- "vitaminlerdir" → Altıncı model.

typography:
- Karbohidrat
- Lipit
- Protein
- Enzim
- Nükleik asit
- Vitamin

soundDesign:
- Her molekül belirdiğinde yumuşak ses.
- Geçişlerde hafif ritmik fon.

## SAHNE 03 – Organik Moleküllerin Yapısı

- sceneId: `organic-atom-structure`
- title: Karbon Temelli Yapı
- learningObjective: Organik moleküllerin element yapısını anlamak.
- archetype: `macro-focus`

narrationScript:

"Organik moleküllerin temelinde karbon atomu bulunur. Karbona hidrojen, oksijen, azot ve bazı moleküllerde kükürt gibi elementler bağlanabilir. Bu atomlar belirli düzenlerde birleşerek farklı özelliklere sahip molekülleri oluşturur."

visualTransformation:
- initialState: Tek karbon atomunun bilimsel modeli.
- action: Hidrojen, oksijen, azot ve kükürt atomları sırayla bağlanır.
- finalState: Farklı geometrilerde organik molekül modelleri ortaya çıkar.
- physicalMovement: Atomlar üç boyutlu uzayda hareket ederek bağ oluşturur.
- educationalMeaning: Moleküllerin atomlardan oluştuğunu göstermek.

cueBeats:
- "karbon atomu" → Karbon modeli.
- "hidrojen" → Hidrojen atomu.
- "oksijen" → Oksijen atomu.
- "azot" → Azot atomu.
- "kükürt" → Kükürt atomu.
- "molekülleri oluşturur" → Bağların tamamlanması.

typography:
- C
- H
- O
- N
- S

soundDesign:
- Atom birleşmelerinde hafif mekanik bağlanma sesleri.

## SAHNE 04 – Monomer Nedir?

- sceneId: `organic-monomer`
- title: Monomer
- learningObjective: Monomer kavramını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Monomer, daha büyük moleküllerin oluşturulmasında kullanılan küçük yapı birimidir. Bir zincirin halkaları gibi düşünülebilir. Bazı organik moleküller bu küçük birimlerin birbirine bağlanmasıyla meydana gelir."

visualTransformation:
- initialState: Tek bir küçük molekül.
- action: Molekül büyütülür ve yapı birimi vurgulanır.
- finalState: Aynı yapı biriminden birkaç kopya yan yana gelir.
- physicalMovement: Molekülün büyütülmesi ve çoğaltılması.
- educationalMeaning: Küçük yapı birimi kavramını somutlaştırmak.

cueBeats:
- "Monomer" → Tek yapı biriminin vurgulanması.
- "küçük yapı birimidir" → Molekülün yakınlaştırılması.
- "zincirin halkaları gibi" → Halkaya benzer bağlantı modeli.
- "birbirine bağlanmasıyla" → Birleşme ön izlemesi.

typography:
- Monomer
- Küçük yapı birimi

soundDesign:
- Molekül yakınlaşmasında hafif vurgu sesi.

## SAHNE 05 – Polimer Nedir?

- sceneId: `organic-polymer`
- title: Polimer
- learningObjective: Polimer kavramını anlamak.
- archetype: `process-flow`

narrationScript:

"Çok sayıda monomerin kovalent bağlarla birleşmesiyle büyük bir molekül zinciri oluşabilir. Bu büyük yapıya polimer denir. Karbohidratların polisakkaritleri, proteinler ve nükleik asitler polimer yapılı moleküllere örnektir."

visualTransformation:
- initialState: Ayrı monomerler.
- action: Monomerler sırayla bağlanır.
- finalState: Uzun polimer zinciri oluşur.
- physicalMovement: Monomerlerin birbirine yaklaşması ve kovalent bağların oluşması.
- educationalMeaning: Monomer-polimer ilişkisini göstermek.

cueBeats:
- "çok sayıda monomerin" → Monomerler.
- "kovalent bağlarla birleşmesiyle" → Bağların oluşması.
- "polimer denir" → Uzun zincirin vurgulanması.
- "polisakkaritleri" → Karbohidrat zinciri.
- "proteinler" → Protein zinciri.
- "nükleik asitler" → Nükleotit zinciri.

typography:
- Monomer → Polimer

soundDesign:
- Bağ oluşumlarında hafif tıklama.

## SAHNE 06 – Lipitler Neden Polimer Değildir?

- sceneId: `organic-lipid-exception`
- title: Lipitlerin Farkı
- learningObjective: Lipitlerin polimer yapılı olmadığını öğrenmek.
- archetype: `before-after`

narrationScript:

"Her büyük organik molekül polimer değildir. Lipitler de büyük moleküller olabilir ancak düzenli olarak tekrarlanan monomer birimlerinden oluşmaz. Bu nedenle polimer olarak sınıflandırılmazlar."

visualTransformation:
- initialState: Tekrarlanan birimlerden oluşan bir polimer zinciri.
- action: Yanında trigliserit modeli oluşur ve iki yapı karşılaştırılır.
- finalState: Polimer zinciri ile trigliserit yapısı ayrı biçimde görünür.
- physicalMovement: Polimer zincirindeki tekrarlar vurgulanır, trigliserit modelinde gliserol ve yağ asitleri ayrıştırılır.
- educationalMeaning: Lipitlerin polimer istisnası olduğunu öğretmek.

cueBeats:
- "Her büyük organik molekül polimer değildir" → İki yapı karşılaştırması.
- "Lipitler de büyük moleküller olabilir" → Trigliserit.
- "tekrarlanan monomer birimlerinden oluşmaz" → Polimer zinciri ile yapısal fark.
- "polimer olarak sınıflandırılmazlar" → Lipit modelinin ayrılması.

typography:
- Lipitler polimer değildir.

soundDesign:
- Karşılaştırmada yumuşak geçiş.

## SAHNE 07 – Dehidrasyon Tepkimesi

- sceneId: `organic-dehydration`
- title: Dehidrasyon Sentezi
- learningObjective: Dehidrasyon tepkimesinin özelliklerini anlamak.
- archetype: `process-flow`

narrationScript:

"İki küçük molekülün birleşerek daha büyük bir molekül oluşturduğunu düşün. Bu birleşme sırasında kovalent bağ kurulur ve su açığa çıkar. Bu yapım tepkimesine dehidrasyon denir. Tepkime enerji gerektirir ve enzimlerin kontrolünde gerçekleşir."

visualTransformation:
- initialState: Birbirinden ayrı iki monomer.
- action: Monomerler yaklaşır, bağ oluşurken bir su molekülü ayrılır.
- finalState: İki monomer tek molekül hâline gelir, su dışarıda görünür.
- physicalMovement: Moleküllerin yaklaşması, bağ kurulması ve H₂O molekülünün ayrılması.
- educationalMeaning: Dehidrasyonun yapım tepkimesi olduğunu göstermek.

cueBeats:
- "İki küçük molekülün birleşerek" → Monomerlerin yaklaşması.
- "kovalent bağ kurulur" → Bağ oluşumu.
- "su açığa çıkar" → H₂O molekülünün ayrılması.
- "dehidrasyon denir" → Tepkimenin adlandırılması.
- "enerji gerektirir" → Enerji göstergesi.

typography:
- Monomer + Monomer
- Polimer + H₂O

soundDesign:
- Bağ oluşumunda kimyasal birleşme sesi.
- Su ayrılırken hafif damla sesi.

## SAHNE 08 – Hidroliz Tepkimesi

- sceneId: `organic-hydrolysis`
- title: Hidroliz
- learningObjective: Hidrolizin yıkım tepkimesi olduğunu anlamak.
- archetype: `process-flow`

narrationScript:

"Bu kez büyük molekülün parçalandığını düşün. Su molekülü tepkimeye katılır ve büyük yapı daha küçük birimlerine ayrılır. Bu olaya hidroliz denir. Canlılardaki kimyasal sindirim olayları hidroliz temeline dayanır."

visualTransformation:
- initialState: Birbirine bağlı monomerlerden oluşan zincir.
- action: Su molekülü bağ bölgesine yaklaşır ve bağ kopar.
- finalState: Ayrı monomerler oluşur.
- physicalMovement: Su molekülünün bağa katılması, bağın kopması ve monomerlerin uzaklaşması.
- educationalMeaning: Hidrolizle moleküllerin parçalanmasını göstermek.

cueBeats:
- "büyük molekülün parçalandığını" → Polimer zincirinin ayrılması.
- "Su molekülü tepkimeye katılır" → H₂O yaklaşması.
- "küçük birimlerine ayrılır" → Monomerlerin ayrılması.
- "hidroliz denir" → Hidroliz etiketi.
- "kimyasal sindirim" → Sindirim simülasyonu.

typography:
- Polimer + H₂O
- Monomerler

soundDesign:
- Bağ kopmasında hafif çözülme sesi.

## SAHNE 09 – Dehidrasyon ve Hidroliz Karşılaştırması

- sceneId: `organic-reactions-compare`
- title: Yapım ve Yıkım
- learningObjective: Dehidrasyon ve hidrolizi karşılaştırmak.
- archetype: `before-after`

narrationScript:

"Dehidrasyonda küçük moleküller birleşir, su açığa çıkar ve enerji harcanır. Hidrolizde ise su kullanılarak büyük moleküller parçalanır. Bu süreçte ATP harcanmaz. Birinde yapı kurulur, diğerinde yapı çözülür."

visualTransformation:
- initialState: Ekranın ortasında iki ayrı reaksiyon alanı.
- action: Sol tarafta dehidrasyon, sağ tarafta hidroliz sırayla çalışır.
- finalState: İki reaksiyonun yönü ve su hareketi karşılaştırılır.
- physicalMovement: Sol tarafta birleşme, sağ tarafta ayrılma.
- educationalMeaning: İki tepkimenin temel farklarını göstermek.

cueBeats:
- "küçük moleküller birleşir" → Dehidrasyon.
- "su açığa çıkar" → Su ayrılması.
- "büyük moleküller parçalanır" → Hidroliz.
- "su kullanılarak" → Su molekülünün bağa katılması.
- "ATP harcanmaz" → ATP göstergesinin kullanılmaması.
- "yapı kurulur" → Birleşme.
- "yapı çözülür" → Ayrılma.

typography:
- Dehidrasyon: Yapım
- Hidroliz: Yıkım

soundDesign:
- İki reaksiyon için farklı, uyumlu kimyasal sesler.

## SAHNE 10 – Sindirimde Hidroliz

- sceneId: `organic-digestion-hydrolysis`
- title: Sindirim ve Hidroliz
- learningObjective: Sindirim olaylarının hidroliz temeline dayandığını kavramak.
- archetype: `interface-simulation`

narrationScript:

"Yediğimiz büyük besin molekülleri, hücreler tarafından doğrudan kullanılamayacak kadar büyük olabilir. Sindirim sırasında su kullanılarak bu moleküller daha küçük yapı birimlerine ayrılır. Bu nedenle kimyasal sindirim bir hidroliz sürecidir."

visualTransformation:
- initialState: Büyük bir besin molekülü.
- action: Sindirim ortamına su ve uygun enzimler girer.
- finalState: Küçük moleküller oluşur.
- physicalMovement: Besin molekülünün enzim yardımıyla parçalanması.
- educationalMeaning: Sindirim ve hidroliz arasındaki ilişkiyi göstermek.

cueBeats:
- "büyük besin molekülleri" → Büyük molekül.
- "su kullanılarak" → Su molekülü.
- "küçük yapı birimlerine ayrılır" → Parçalanma.
- "kimyasal sindirim" → Sindirim simülasyonu.
- "hidroliz sürecidir" → Hidroliz etiketi.

typography:
- Sindirim = Hidroliz

soundDesign:
- Sindirim animasyonunda yumuşak reaksiyon sesi.

---

# BÖLÜM 2 – KARBOHİDRATLAR

## SAHNE 11 – Karbohidratların Görevi

- sceneId: `carbohydrate-intro`
- title: Karbohidratlar
- learningObjective: Karbohidratların temel görevlerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Karbohidratlar hücrelerin öncelikli enerji kaynaklarıdır. Ayrıca bazı karbohidratlar canlıların yapısına da katılır. Yani bu moleküller hem enerji sağlamada hem de yapısal destek oluşturmada görev yapar."

visualTransformation:
- initialState: Glikoz molekülü.
- action: Glikoz hücreye girer ve enerji üretim sürecine bağlanır.
- finalState: Enerji simülasyonu ve hücresel yapısal karbohidrat örneği.
- physicalMovement: Glikozun hücreye taşınması ve moleküler dönüşümü.
- educationalMeaning: Enerji ve yapı görevini göstermek.

cueBeats:
- "öncelikli enerji kaynaklarıdır" → Glikozun enerji sürecine girmesi.
- "canlıların yapısına" → Yapısal molekül örneği.
- "yapısal destek" → Hücre duvarı.

typography:
- Enerji
- Yapı

soundDesign:
- Enerji dönüşümünde hafif titreşim.

## SAHNE 12 – Karbohidratların Elementleri

- sceneId: `carbohydrate-elements`
- title: Karbohidratların Yapısı
- learningObjective: Karbohidratların element yapısını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Karbohidratların temel yapısında karbon, hidrojen ve oksijen bulunur. Bazı karbohidrat türevlerinde azot da yer alabilir. Bu elementlerin birleşimi karbohidratların kimyasal yapısını oluşturur."

visualTransformation:
- initialState: C, H ve O atomları ayrı.
- action: Atomlar birleşerek moleküler model oluşturur.
- finalState: Karbohidrat molekülü belirir.
- physicalMovement: Atomların kimyasal bağlarla birleşmesi.
- educationalMeaning: Karbohidratların elementlerini tanıtmak.

cueBeats:
- "karbon" → C atomu.
- "hidrojen" → H atomu.
- "oksijen" → O atomu.
- "azot da yer alabilir" → N atomu.

typography:
- C
- H
- O
- N

soundDesign:
- Atom bağlanma sesleri.

## SAHNE 13 – Monosakkaritler

- sceneId: `carbohydrate-monosaccharide`
- title: Monosakkaritler
- learningObjective: Monosakkaritleri tanımak.
- archetype: `spatial-transformation`

narrationScript:

"Monosakkaritler karbohidratların en küçük yapı birimleridir. Daha küçük karbohidratlara hidrolizle parçalanamazlar. Beş karbonlu olanlara pentoz, altı karbonlu olanlara heksoz denir."

visualTransformation:
- initialState: Tek şeker molekülü.
- action: Beş ve altı karbonlu moleküller ayrı ayrı oluşturulur.
- finalState: Pentoz ve heksoz modelleri görünür.
- physicalMovement: Karbon atomlarının sayılarak vurgulanması.
- educationalMeaning: Monosakkarit sınıflandırmasını göstermek.

cueBeats:
- "en küçük yapı birimleridir" → Tek şeker modeli.
- "Beş karbonlu" → Pentoz.
- "altı karbonlu" → Heksoz.

typography:
- Monosakkarit
- Pentoz: 5 C
- Heksoz: 6 C

soundDesign:
- Her modelde hafif vurgu sesi.

## SAHNE 14 – Riboz

- sceneId: `carbohydrate-ribose`
- title: Riboz
- learningObjective: Ribozun görevlerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Riboz, beş karbonlu bir şekerdir. RNA'nın yapısında bulunur. Ayrıca hücrede enerji aktarımında önemli rolü olan ATP molekülünün yapısına da katılır."

visualTransformation:
- initialState: Ribozun beş karbonlu moleküler modeli.
- action: Riboz RNA zincirine ve ATP modeline bağlanır.
- finalState: RNA ve ATP üzerinde riboz vurgulanır.
- physicalMovement: Ribozun iki farklı moleküldeki konumuna yaklaşma.
- educationalMeaning: Ribozun biyolojik görevlerini öğretmek.

cueBeats:
- "beş karbonlu bir şekerdir" → Beş karbon vurgusu.
- "RNA'nın yapısında" → RNA modeli.
- "ATP molekülünün yapısına" → ATP modeli.

typography:
- Riboz
- RNA
- ATP

soundDesign:
- Moleküler birleşme sesleri.

## SAHNE 15 – Deoksiriboz

- sceneId: `carbohydrate-deoxyribose`
- title: Deoksiriboz
- learningObjective: Deoksiribozun DNA'daki görevini ve ribozdan farkını öğrenmek.
- archetype: `before-after`

narrationScript:

"Deoksiriboz da beş karbonlu bir şekerdir ancak ribozdan bir oksijen atomu eksiktir. DNA'nın yapısında bulunur. Bu küçük kimyasal fark, iki şekerin farklı moleküllerde görev almasını sağlar."

visualTransformation:
- initialState: Riboz ve deoksiriboz molekül modelleri.
- action: İki model karşılaştırılır, eksik oksijen konumu vurgulanır.
- finalState: Deoksiriboz DNA zincirinde gösterilir.
- physicalMovement: Moleküllerin üst üste hizalanması ve oksijen farkının vurgulanması.
- educationalMeaning: İki pentoz arasındaki farkı öğretmek.

cueBeats:
- "bir oksijen atomu eksiktir" → O atomunun eksik konumu.
- "DNA'nın yapısında" → DNA modeli.
- "küçük kimyasal fark" → Karşılaştırma.

typography:
- Riboz
- Deoksiriboz
- 1 O eksik

soundDesign:
- Karşılaştırma sırasında hafif vurgu.

## SAHNE 16 – Heksozlar

- sceneId: `carbohydrate-hexoses`
- title: Üç Önemli Heksoz
- learningObjective: Glikoz, fruktoz ve galaktozu tanımak.
- archetype: `spatial-transformation`

narrationScript:

"Glikoz, fruktoz ve galaktoz altı karbonlu monosakkaritlerdir. Üçünün de kapalı formülü C6H12O6 şeklindedir. Atom sayıları aynı olmasına rağmen atomların dizilişleri farklıdır."

visualTransformation:
- initialState: Altı karbonlu tek bir heksoz modeli.
- action: Model üç farklı yapısal izomere dönüşür.
- finalState: Glikoz, fruktoz ve galaktoz ayrı modeller olarak görünür.
- physicalMovement: Atomların konumları değişerek üç farklı molekül düzeni oluşturur.
- educationalMeaning: Yapısal izomerliği tanıtmak.

cueBeats:
- "Glikoz" → İlk molekül.
- "fruktoz" → İkinci molekül.
- "galaktoz" → Üçüncü molekül.
- "C6H12O6" → Molekül formülü.
- "dizilişleri farklıdır" → Yapıların karşılaştırılması.

typography:
- Glikoz
- Fruktoz
- Galaktoz
- C₆H₁₂O₆

soundDesign:
- Her molekül değişiminde yumuşak geçiş.

## SAHNE 17 – Glikoz

- sceneId: `carbohydrate-glucose`
- title: Glikoz
- learningObjective: Glikozun önemini kavramak.
- archetype: `macro-focus`

narrationScript:

"Glikoz kan şekeri olarak da bilinir. Üzümde bol bulunduğu için üzüm şekeri adıyla da anılır. Hücreler glikozu enerji elde etmek için kullanabilir."

visualTransformation:
- initialState: Glikoz molekülü.
- action: Üzüm görseli ile kan dolaşımı temsili arasında geçiş yapılır.
- finalState: Glikoz hücreye ulaşır.
- physicalMovement: Molekülün dolaşım simülasyonu üzerinden hücreye taşınması.
- educationalMeaning: Glikozun günlük yaşam ve hücresel enerjiyle ilişkisini göstermek.

cueBeats:
- "kan şekeri" → Kan dolaşımı.
- "üzüm şekeri" → Üzüm fotoğrafı.
- "enerji elde etmek" → Hücre içi enerji simülasyonu.

typography:
- Glikoz
- Kan şekeri
- Üzüm şekeri

soundDesign:
- Geçişlerde yumuşak ortam sesi.

## SAHNE 18 – Fruktoz

- sceneId: `carbohydrate-fructose`
- title: Fruktoz
- learningObjective: Fruktozun meyve şekeri olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Fruktoz meyve şekeri olarak bilinir. Özellikle meyvelerde bulunur. Glikozla aynı kapalı formüle sahip olmasına rağmen molekül yapısı farklıdır."

visualTransformation:
- initialState: Fruktoz modeli.
- action: Meyve görselleriyle molekül arasında geçiş.
- finalState: Glikoz ve fruktoz modelleri kısa karşılaştırmayla görünür.
- physicalMovement: Moleküler yapı dönüşümü.
- educationalMeaning: Fruktozun özelliklerini göstermek.

cueBeats:
- "meyve şekeri" → Meyve fotoğrafı.
- "meyvelerde bulunur" → Meyvelerin yakınlaşması.
- "molekül yapısı farklıdır" → İzomer karşılaştırması.

typography:
- Fruktoz
- Meyve şekeri

soundDesign:
- Hafif geçiş sesi.

## SAHNE 19 – Galaktoz

- sceneId: `carbohydrate-galactose`
- title: Galaktoz
- learningObjective: Galaktozun süt şekeriyle ilişkisini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Galaktoz, glikozla birlikte süt şekeri olan laktozun oluşumuna katılır. Bu nedenle süt ve süt ürünlerinin karbohidrat yapısını incelerken galaktozla karşılaşırız."

visualTransformation:
- initialState: Galaktoz molekülü.
- action: Glikozla birleşerek laktoz oluşturur.
- finalState: Laktoz molekülü ve süt görseli.
- physicalMovement: İki monosakkaritin bağlanması.
- educationalMeaning: Galaktozun disakkarit oluşumundaki rolünü göstermek.

cueBeats:
- "Galaktoz" → Molekül.
- "glikozla birlikte" → Glikoz modeli.
- "laktozun oluşumuna" → Birleşme.
- "süt ve süt ürünleri" → Süt fotoğrafı.

typography:
- Galaktoz
- Laktoz

soundDesign:
- Moleküler bağlanma sesi.

## SAHNE 20 – Disakkaritler

- sceneId: `carbohydrate-disaccharide`
- title: Disakkaritler
- learningObjective: Disakkarit oluşumunu anlamak.
- archetype: `process-flow`

narrationScript:

"İki monosakkarit glikozit bağıyla birleştiğinde disakkarit oluşur. Birleşme sırasında dehidrasyon gerçekleşir ve su açığa çıkar. Maltoz, sükroz ve laktoz bu grupta yer alır."

visualTransformation:
- initialState: İki ayrı monosakkarit.
- action: Aralarında glikozit bağı oluşur.
- finalState: Disakkarit ve su molekülü görünür.
- physicalMovement: Moleküllerin yaklaşması ve bağ oluşumu.
- educationalMeaning: Disakkarit sentezini göstermek.

cueBeats:
- "İki monosakkarit" → İki şeker.
- "glikozit bağıyla birleştiğinde" → Bağ oluşumu.
- "disakkarit oluşur" → Yeni molekül.
- "su açığa çıkar" → H₂O.

typography:
- 2 Monosakkarit
- Glikozit bağı
- Disakkarit

soundDesign:
- Bağ oluşumunda hafif ses.

## SAHNE 21 – Maltoz

- sceneId: `carbohydrate-maltose`
- title: Maltoz
- learningObjective: Maltozun bileşimini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Maltoz, iki glikoz molekülünün birleşmesiyle oluşur. Arpa şekeri olarak da bilinir. Bu birleşme sırasında glikozit bağı kurulur ve bir su molekülü açığa çıkar."

visualTransformation:
- initialState: İki glikoz molekülü.
- action: Birleşme.
- finalState: Maltoz ve su.
- physicalMovement: İki glikozun birleşmesi.
- educationalMeaning: Maltozun yapısını öğretmek.

cueBeats:
- "iki glikoz molekülünün" → İki glikoz.
- "birleşmesiyle oluşur" → Birleşme.
- "Arpa şekeri" → Arpa görseli.
- "bir su molekülü" → Su.

typography:
- Glikoz + Glikoz
- Maltoz

soundDesign:
- Moleküler birleşme sesi.

## SAHNE 22 – Sükroz

- sceneId: `carbohydrate-sucrose`
- title: Sükroz
- learningObjective: Sükrozun bileşimini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Sükroz ya da sakkaroz, glikoz ve fruktozun birleşmesiyle oluşur. Günlük yaşamda çay şekeri olarak tanıdığımız molekül sükrozdur."

visualTransformation:
- initialState: Glikoz ve fruktoz.
- action: İki molekül birleşir.
- finalState: Sükroz.
- physicalMovement: Moleküllerin birleşmesi.
- educationalMeaning: Sükrozun yapısını öğretmek.

cueBeats:
- "glikoz ve fruktozun" → İki molekül.
- "birleşmesiyle oluşur" → Bağ oluşumu.
- "çay şekeri" → Şeker görseli.

typography:
- Glikoz + Fruktoz
- Sükroz

soundDesign:
- Yumuşak birleşme sesi.

## SAHNE 23 – Laktoz

- sceneId: `carbohydrate-lactose`
- title: Laktoz
- learningObjective: Laktozun bileşimini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Laktoz, bir glikoz ve bir galaktoz molekülünün birleşmesiyle oluşur. Süt şekeri olarak bilinir. Süt ve süt ürünlerinde bulunan temel karbohidratlardan biridir."

visualTransformation:
- initialState: Glikoz ve galaktoz.
- action: İki molekül birleşir.
- finalState: Laktoz ve süt fotoğrafı.
- physicalMovement: Moleküllerin bağlanması.
- educationalMeaning: Laktozun yapısını öğretmek.

cueBeats:
- "bir glikoz" → Glikoz.
- "bir galaktoz" → Galaktoz.
- "birleşmesiyle oluşur" → Laktoz.
- "süt şekeri" → Süt fotoğrafı.

typography:
- Glikoz + Galaktoz
- Laktoz

soundDesign:
- Moleküler birleşme sesi.

## SAHNE 24 – Üç Disakkaritin Karşılaştırılması

- sceneId: `carbohydrate-disaccharide-compare`
- title: Disakkaritleri Tanıyalım
- learningObjective: Maltoz, sükroz ve laktozun bileşimlerini ayırt etmek.
- archetype: `data-visualization`

narrationScript:

"Maltoz iki glikozdan oluşur. Sükroz glikoz ve fruktozdan oluşur. Laktoz ise glikoz ve galaktozun birleşmesiyle meydana gelir. Üçünde de iki monosakkarit arasında glikozit bağı bulunur."

visualTransformation:
- initialState: Boş karşılaştırma alanı.
- action: Her disakkarit seslendirmede anlatıldıkça sırayla oluşur.
- finalState: Üç molekülün bileşimleri karşılaştırılır.
- physicalMovement: Her iki yapı birimi birbirine yaklaşarak bağlanır.
- educationalMeaning: Üç disakkaritin bileşim farklarını öğretmek.

cueBeats:
- "Maltoz iki glikozdan oluşur" → Maltoz modeli.
- "Sükroz glikoz ve fruktozdan oluşur" → Sükroz modeli.
- "Laktoz ise glikoz ve galaktozun" → Laktoz modeli.
- "glikozit bağı" → Ortak bağ vurgusu.

typography:
- Maltoz: G + G
- Sükroz: G + F
- Laktoz: G + Gal

soundDesign:
- Her molekül belirirken yumuşak vurgu.

## SAHNE 25 – Polisakkaritler

- sceneId: `carbohydrate-polysaccharide`
- title: Polisakkaritler
- learningObjective: Polisakkarit kavramını öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Çok sayıda glikoz molekülü birleştiğinde polisakkaritler oluşur. Bu büyük moleküller enerji depolayabilir veya canlıların yapısına katılabilir. Bu nedenle depo ve yapısal polisakkaritler olarak iki grupta incelenir."

visualTransformation:
- initialState: Tek glikoz molekülü.
- action: Çok sayıda glikoz birleşerek uzun zincir oluşturur.
- finalState: Zincir iki farklı biçime dönüşür: depo ve yapısal.
- physicalMovement: Glikoz birimlerinin birleşmesi, zincirin dallanması ve düzenlenmesi.
- educationalMeaning: Polisakkaritlerin çeşitlerini tanıtmak.

cueBeats:
- "çok sayıda glikoz molekülü" → Glikozlar.
- "polisakkaritler oluşur" → Zincir.
- "enerji depolayabilir" → Depo yapısı.
- "canlıların yapısına katılabilir" → Yapısal zincir.

typography:
- Polisakkarit
- Depo
- Yapısal

soundDesign:
- Zincir oluşum sesi.

## SAHNE 26 – Nişasta

- sceneId: `carbohydrate-starch`
- title: Nişasta
- learningObjective: Nişastanın bitkilerde depo polisakkariti olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Nişasta, bitkilerin glikozu depolamak için kullandığı polisakkarittir. Patates ve tahıllar nişasta bakımından zengin besinlerdir. Bitki hücrelerinde nişasta depo yapılarında bulunur."

visualTransformation:
- initialState: Bitki hücresi.
- action: Glikoz molekülleri birleşerek nişasta zincirine dönüşür.
- finalState: Amiloplast içinde nişasta granülleri gösterilir.
- physicalMovement: Glikozların birleşmesi ve depo yapısına taşınması.
- educationalMeaning: Bitkilerde enerji depolanmasını göstermek.

cueBeats:
- "bitkilerin glikozu depolamak" → Glikoz zinciri.
- "polisakkarittir" → Nişasta modeli.
- "Patates ve tahıllar" → Gerçek besin fotoğrafları.
- "nişasta depo yapılarında" → Amiloplast görüntüsü.

typography:
- Nişasta
- Bitkisel depo

soundDesign:
- Depolama animasyonunda yumuşak ses.

## SAHNE 27 – Glikojen

- sceneId: `carbohydrate-glycogen`
- title: Glikojen
- learningObjective: Glikojenin hayvan ve mantarlardaki depo görevi.
- archetype: `macro-focus`

narrationScript:

"Glikojen, hayvanlarda ve mantarlarda depo edilen polisakkarittir. İnsanlarda özellikle karaciğer ve kas hücrelerinde bulunur. İhtiyaç duyulduğunda glikoz elde etmek için parçalanabilir."

visualTransformation:
- initialState: Dallanmış glikojen zinciri.
- action: Zincir karaciğer ve kas hücresi temsillerine taşınır.
- finalState: Depo glikojen ve serbestleşen glikoz gösterilir.
- physicalMovement: Dallanmış zincirin parçalanarak glikoz birimleri vermesi.
- educationalMeaning: Glikojenin depo görevini göstermek.

cueBeats:
- "hayvanlarda ve mantarlarda" → Hayvan ve mantar hücreleri.
- "karaciğer ve kas hücrelerinde" → İki hücresel bölge.
- "glikoz elde etmek" → Zincirin parçalanması.

typography:
- Glikojen
- Karaciğer
- Kas

soundDesign:
- Molekül parçalanma sesi.

## SAHNE 28 – Nişasta ve Glikojen Karşılaştırması

- sceneId: `carbohydrate-storage-compare`
- title: Bitkisel ve Hayvansal Depo
- learningObjective: Nişasta ile glikojeni ayırt etmek.
- archetype: `before-after`

narrationScript:

"Bitkiler glikozu nişasta olarak depolar. Hayvanlar ve mantarlar ise glikojen kullanır. İkisi de glikoz birimlerinden oluşur ancak canlı gruplarındaki depo görevleri farklıdır."

visualTransformation:
- initialState: Bitki ve hayvan hücresi.
- action: Nişasta ve glikojen modelleri ayrı ayrı belirir.
- finalState: İki depo molekülü karşılaştırılır.
- physicalMovement: Modellerin hücrelere taşınması.
- educationalMeaning: Depo polisakkaritlerini karşılaştırmak.

cueBeats:
- "Bitkiler glikozu nişasta olarak" → Nişasta.
- "Hayvanlar ve mantarlar ise glikojen" → Glikojen.
- "glikoz birimlerinden oluşur" → Ortak yapı.

typography:
- Bitki: Nişasta
- Hayvan / Mantar: Glikojen

soundDesign:
- Geçişlerde hafif ses.

## SAHNE 29 – Selüloz

- sceneId: `carbohydrate-cellulose`
- title: Selüloz
- learningObjective: Selülozun yapısal polisakkarit olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Selüloz, bitki hücre duvarının temel yapısal bileşenidir. Lifli yapısı bitki hücrelerine dayanıklılık kazandırır. İnsan sindirim enzimleri selülozu parçalayamaz ancak lifler bağırsak hareketlerinin düzenlenmesine yardımcı olur."

visualTransformation:
- initialState: Bitki hücresi.
- action: Hücre duvarına yakınlaşılır, selüloz lifleri gösterilir.
- finalState: Selüloz lifleri ve sindirim kanalındaki lif hareketi gösterilir.
- physicalMovement: Hücre duvarında liflerin paralel dizilmesi.
- educationalMeaning: Selülozun yapısal ve sindirimsel önemini anlatmak.

cueBeats:
- "bitki hücre duvarının" → Hücre duvarı.
- "dayanıklılık kazandırır" → Liflerin sıkı düzeni.
- "selülozu parçalayamaz" → Sindirim enzimlerinin bağlanamaması.
- "bağırsak hareketlerinin" → Liflerin sindirim kanalında ilerlemesi.

typography:
- Selüloz
- Bitki hücre duvarı
- Lif

soundDesign:
- Mikroskobik yakınlaşma sesi.

## SAHNE 30 – Selülozun Sindirimdeki Önemi

- sceneId: `carbohydrate-cellulose-digestion`
- title: Sindirilemeyen Lif
- learningObjective: Selülozun insan sindirimindeki görevini anlamak.
- archetype: `process-flow`

narrationScript:

"İnsanlar selülozu glikoza parçalayamaz. Buna rağmen selüloz içeren lifli besinler sindirim için önemlidir. Bu lifler bağırsak içeriğinin ilerlemesine yardımcı olur ve kabızlığın önlenmesini destekler."

visualTransformation:
- initialState: Lifli besinlerin sindirim kanalına girişi.
- action: Sindirilemeyen lifler bağırsak boyunca ilerler.
- finalState: Bağırsak hareketi düzenli biçimde gösterilir.
- physicalMovement: Liflerin bağırsak içeriğiyle birlikte ilerlemesi.
- educationalMeaning: Selülozun sindirilememesine rağmen faydasını göstermek.

cueBeats:
- "selülozu glikoza parçalayamaz" → Enzim etkisizliği.
- "lifli besinler" → Lifli besin fotoğrafı.
- "bağırsak içeriğinin ilerlemesine" → Hareket animasyonu.
- "kabızlığın önlenmesini" → Düzenli bağırsak hareketi.

typography:
- Sindirilemez
- Ancak lif sağlar

soundDesign:
- Sakin, doğal geçiş sesi.

## SAHNE 31 – Otçul Memelilerde Selüloz

- sceneId: `carbohydrate-cellulose-herbivores`
- title: Otçullarda Selüloz
- learningObjective: Otçul memelilerde selüloz sindirimini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"İnsanlardan farklı olarak bazı otçul memeliler selülozdan yararlanabilir. Bunun nedeni sindirim sistemlerinde yaşayan mikroorganizmalardır. Bu mikroorganizmalar selülozun parçalanmasına yardımcı olur."

visualTransformation:
- initialState: Bitki lifleri.
- action: Otçul sindirim sistemi temsili açılır ve mikroorganizmalar belirir.
- finalState: Selüloz zincirinin parçalanması gösterilir.
- physicalMovement: Mikroorganizmaların selüloz liflerine yaklaşması.
- educationalMeaning: Sindirim sistemindeki mikroorganizmaların rolünü göstermek.

cueBeats:
- "otçul memeliler" → Otçul memeli fotoğrafı.
- "mikroorganizmalar" → Mikroskobik canlılar.
- "selülozun parçalanmasına" → Lif zincirinin çözülmesi.

typography:
- Otçullar
- Mikroorganizmalar

soundDesign:
- Mikroskobik ortam sesi.

## SAHNE 32 – Kitin

- sceneId: `carbohydrate-chitin`
- title: Kitin
- learningObjective: Kitinin yapısal görevini ve azot içermesini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Kitin, azot içeren yapısal bir polisakkarittir. Eklem bacaklıların dış iskeletinde ve mantarların hücre duvarında bulunur. Diğer birçok karbohidrattan farklı olarak yapısında azot da yer alır."

visualTransformation:
- initialState: Kitin molekül modeli.
- action: Eklem bacaklı dış iskeleti ve mantar hücre duvarına geçiş yapılır.
- finalState: Kitinin iki farklı canlı grubundaki konumu gösterilir.
- physicalMovement: Moleküler zincirin dış iskelet ve hücre duvarı temsiline dönüşmesi.
- educationalMeaning: Kitinin yapısal işlevini göstermek.

cueBeats:
- "azot içeren" → Azot atomu.
- "polisakkarittir" → Kitin zinciri.
- "eklem bacaklıların dış iskeletinde" → Gerçek dış iskelet fotoğrafı.
- "mantarların hücre duvarında" → Mantar hücre duvarı fotoğrafı.

typography:
- Kitin
- Azot içerir
- Yapısal

soundDesign:
- Doku geçişlerinde yumuşak ses.

## SAHNE 33 – Kitinin Kullanım Alanı

- sceneId: `carbohydrate-chitin-application`
- title: Kitin ve Cerrahi İplik
- learningObjective: Kitinin biyoteknolojik kullanımını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Kitin ve türevleri biyoteknolojide farklı amaçlarla kullanılabilir. Bunlardan biri cerrahi ameliyat ipliklerinin üretimidir. Böylece canlıların yapısında bulunan bir molekül, sağlık alanında da değerlendirilebilir."

visualTransformation:
- initialState: Kitin zinciri.
- action: Zincir kontrollü biçimde biyomalzeme lifine dönüşür.
- finalState: Cerrahi iplik fotoğrafı veya gerçekçi ürün görseli.
- physicalMovement: Moleküler zincirin lifli yapıya dönüşümü.
- educationalMeaning: Biyolojik moleküllerin uygulama alanını göstermek.

cueBeats:
- "Kitin ve türevleri" → Molekül.
- "biyoteknolojide" → Biyomalzeme.
- "cerrahi ameliyat ipliklerinin" → Gerçek iplik fotoğrafı.
- "sağlık alanında" → Uygulama.

typography:
- Kitin
- Biyomalzeme

soundDesign:
- Geçiş sesi.

## SAHNE 34 – Karbohidratlar Genel Özet

- sceneId: `carbohydrate-summary`
- title: Karbohidratları Hatırlayalım
- learningObjective: Karbohidrat sınıflandırmasını sentezlemek.
- archetype: `data-visualization`

narrationScript:

"Karbohidratları üç temel yapısal grupta inceliyoruz. Monosakkaritler tek şeker birimleridir. Disakkaritler iki monosakkaritin birleşmesiyle oluşur. Polisakkaritler ise çok sayıda şeker biriminden meydana gelir."

visualTransformation:
- initialState: Tek glikoz molekülü.
- action: Molekül önce iki birimli, sonra çok birimli yapıya dönüşür.
- finalState: Üç yapı yan yana görünür.
- physicalMovement: Molekül zincirinin aşamalı uzaması.
- educationalMeaning: Karbohidrat sınıflandırmasını özetlemek.

cueBeats:
- "Monosakkaritler" → Tek birim.
- "Disakkaritler" → İki birim.
- "Polisakkaritler" → Uzun zincir.

typography:
- Mono: 1
- Di: 2
- Poli: Çok

soundDesign:
- Üç aşamalı molekül oluşum sesi.

---

# BÖLÜM 3 – LİPİTLER

## SAHNE 35 – Lipitlerin Genel Özellikleri

- sceneId: `lipid-intro`
- title: Lipitler
- learningObjective: Lipitlerin genel özelliklerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Lipitler, suda çözünmeyen veya çok az çözünen organik moleküllerdir. Hidrofobik özellik gösterirler. Canlılarda yüksek miktarda enerji depolayabilir ve hücre zarının yapısına katılabilirler."

visualTransformation:
- initialState: Su dolu saydam kap.
- action: Yağ damlası suya bırakılır.
- finalState: Yağ damlası suyla karışmadan ayrı bir faz oluşturur.
- physicalMovement: Yağ damlasının su içinde birleşerek ayrı tabaka oluşturması.
- educationalMeaning: Hidrofobik özelliği göstermek.

cueBeats:
- "suda çözünmeyen" → Yağ damlası.
- "hidrofobik" → Su ve yağ ayrımı.
- "enerji depolayabilir" → Yağ damlası deposu.
- "hücre zarının yapısına" → Zar modeli.

typography:
- Lipit
- Hidrofobik
- Enerji deposu

soundDesign:
- Yağ damlası hareketinde yumuşak sıvı sesi.

## SAHNE 36 – Lipitlerin Polimer Olmaması

- sceneId: `lipid-not-polymer`
- title: Lipitler ve Polimer Yapı
- learningObjective: Lipitlerin polimer olmadığını pekiştirmek.
- archetype: `before-after`

narrationScript:

"Lipitler büyük moleküller olabilir ancak polimer olarak sınıflandırılmaz. Çünkü proteinlerdeki amino asitler veya polisakkaritlerdeki glikoz gibi düzenli biçimde tekrarlanan monomer birimlerinden oluşmazlar."

visualTransformation:
- initialState: Polimer zinciri.
- action: Trigliserit modeli yanında belirir.
- finalState: İki yapının farklı düzenleri karşılaştırılır.
- physicalMovement: Tekrarlanan zincir birimleri ile trigliseritin farklı yapısı vurgulanır.
- educationalMeaning: Polimer ve lipit farkını öğretmek.

cueBeats:
- "büyük moleküller olabilir" → Trigliserit.
- "polimer olarak sınıflandırılmaz" → Polimer zincirinden ayrılma.
- "tekrarlanan monomer birimlerinden" → Zincir yapısı.
- "oluşmazlar" → Trigliseritin farklı yapısı.

typography:
- Büyük molekül ≠ Polimer

soundDesign:
- Karşılaştırma geçişi.

## SAHNE 37 – Yağ Asitleri

- sceneId: `lipid-fatty-acid`
- title: Yağ Asitleri
- learningObjective: Yağ asitlerinin lipitlerin temel yapı taşları olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Yağ asitleri, trigliseritlerin ve fosfolipitlerin yapısında bulunan temel bileşenlerdir. Uzun karbon zincirlerinden oluşurlar. Karbon atomları arasında çift bağ bulunup bulunmaması yağ asitlerinin sınıflandırılmasını sağlar."

visualTransformation:
- initialState: Karbon zinciri.
- action: Zincire oksijen içeren karboksil grubu eklenir.
- finalState: Yağ asidi modeli tamamlanır.
- physicalMovement: Karbon zincirinin uzaması ve uç grubun bağlanması.
- educationalMeaning: Yağ asidi yapısını göstermek.

cueBeats:
- "trigliseritlerin" → Trigliserit modeli.
- "fosfolipitlerin" → Fosfolipit modeli.
- "karbon zincirlerinden" → Zincir yakınlaşması.
- "çift bağ" → Çift bağın vurgulanması.

typography:
- Yağ asidi
- Karbon zinciri

soundDesign:
- Kimyasal bağ sesi.

## SAHNE 38 – Doymuş Yağ Asitleri

- sceneId: `lipid-saturated`
- title: Doymuş Yağlar
- learningObjective: Doymuş yağ asitlerinin özelliklerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Doymuş yağ asitlerinde karbon atomları arasında çift bağ bulunmaz. Karbon zinciri hidrojenle doymuş durumdadır. Bu yağlar genellikle hayvansal kaynaklıdır ve oda sıcaklığında katı hâlde bulunur."

visualTransformation:
- initialState: Düz karbon zinciri.
- action: Zincirdeki bağlar yakınlaştırılır.
- finalState: Çift bağ içermeyen yağ asidi ve katı yağ örneği görünür.
- physicalMovement: Karbon zincirinin düz konumda hareket etmesi.
- educationalMeaning: Doymuş yağ yapısını anlatmak.

cueBeats:
- "çift bağ bulunmaz" → Tek bağların vurgulanması.
- "hidrojenle doymuş" → Hidrojen atomları.
- "hayvansal kaynaklı" → Hayvansal besin fotoğrafı.
- "katı hâlde" → Katı yağ.

typography:
- Doymuş
- Çift bağ yok
- Genellikle katı

soundDesign:
- Yapı vurgusu.

## SAHNE 39 – Doymamış Yağ Asitleri

- sceneId: `lipid-unsaturated`
- title: Doymamış Yağlar
- learningObjective: Doymamış yağ asitlerinin özelliklerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Doymamış yağ asitlerinde bir veya daha fazla çift bağ bulunur. Bu bağlar karbon zincirinde kıvrılmalara neden olabilir. Genellikle bitkisel kaynaklıdır ve oda sıcaklığında sıvı hâlde bulunurlar."

visualTransformation:
- initialState: Karbon zinciri.
- action: Zincirde çift bağ oluşur ve zincir bükülür.
- finalState: Sıvı yağ damlası.
- physicalMovement: Çift bağın zinciri bükmesi ve yağ moleküllerinin hareketi.
- educationalMeaning: Doymamış yağın yapısal özelliğini öğretmek.

cueBeats:
- "çift bağ bulunur" → Çift bağ.
- "zincirinde kıvrılmalara" → Zincirin bükülmesi.
- "bitkisel kaynaklıdır" → Bitkisel yağ fotoğrafı.
- "sıvı hâlde" → Yağ damlası.

typography:
- Doymamış
- Çift bağ var
- Genellikle sıvı

soundDesign:
- Yumuşak molekül hareketi.

## SAHNE 40 – Doymuş ve Doymamış Yağların Karşılaştırılması

- sceneId: `lipid-fatty-acid-compare`
- title: Yağ Asitlerini Karşılaştıralım
- learningObjective: Doymuş ve doymamış yağları ayırt etmek.
- archetype: `before-after`

narrationScript:

"Doymuş yağ asitleri çift bağ içermez ve genellikle katıdır. Doymamış yağ asitleri ise çift bağ içerir ve genellikle sıvıdır. Bu fark, karbon zincirlerinin biçimini ve moleküllerin fiziksel özelliklerini etkiler."

visualTransformation:
- initialState: İki yağ asidi zinciri.
- action: Doymuş zincir düz, doymamış zincir kıvrımlı gösterilir.
- finalState: Katı ve sıvı yağ örnekleriyle karşılaştırma tamamlanır.
- physicalMovement: Zincirlerin şekil değiştirmesi.
- educationalMeaning: İki yağ asidini karşılaştırmak.

cueBeats:
- "çift bağ içermez" → Doymuş zincir.
- "genellikle katıdır" → Katı yağ.
- "çift bağ içerir" → Doymamış zincir.
- "genellikle sıvıdır" → Sıvı yağ.

typography:
- Doymuş: Katı
- Doymamış: Sıvı

soundDesign:
- Karşılaştırma geçişi.

## SAHNE 41 – Margarin Oluşumu

- sceneId: `lipid-hydrogenation`
- title: Hidrojenle Doyurma
- learningObjective: Hidrojenasyon sürecini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Doymamış yağlar laboratuvar ortamında hidrojenle doyurulabilir. Bu işlemde çift bağlara hidrojen eklenir. Endüstriyel işlemler sonucunda margarin gibi daha katı yağ ürünleri elde edilebilir."

visualTransformation:
- initialState: Çift bağ içeren yağ asidi.
- action: Hidrojen atomları çift bağ bölgelerine eklenir.
- finalState: Zincirin yapısı değişir ve daha doymuş hâle gelir.
- physicalMovement: H atomlarının çift bağlara bağlanması.
- educationalMeaning: Hidrojenasyonun temel mantığını göstermek.

cueBeats:
- "doymamış yağlar" → Doymamış zincir.
- "hidrojenle doyurulabilir" → H atomları.
- "çift bağlara hidrojen eklenir" → Bağ değişimi.
- "margarin" → Gerçek margarin fotoğrafı.

typography:
- Hidrojenasyon
- H₂ eklenmesi

soundDesign:
- Kimyasal bağ sesi.

## SAHNE 42 – Esansiyel Yağ Asitleri

- sceneId: `lipid-essential-fatty-acids`
- title: Esansiyel Yağ Asitleri
- learningObjective: Esansiyel yağ asitlerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Bazı yağ asitleri insan vücudunda yeterli miktarda üretilemez. Bu nedenle besinlerle dışarıdan alınmaları gerekir. Vücudun dışarıdan almak zorunda olduğu bu yağ asitlerine esansiyel yağ asitleri denir."

visualTransformation:
- initialState: Vücut hücresi.
- action: Yağ asidi üretim mekanizması gösterilir, gerekli molekül dışarıdan besin yoluyla gelir.
- finalState: Hücreye ulaşan esansiyel yağ asidi.
- physicalMovement: Molekülün besinden dolaşıma ve hücreye taşınması.
- educationalMeaning: Esansiyel kavramını açıklamak.

cueBeats:
- "yeterli miktarda üretilemez" → Üretim mekanizmasının durması.
- "besinlerle dışarıdan" → Besin fotoğrafı.
- "esansiyel yağ asitleri" → Molekülün vurgulanması.

typography:
- Esansiyel
- Dışarıdan alınır

soundDesign:
- Molekül geçiş sesi.

## SAHNE 43 – Trigliseritlerin Yapısı

- sceneId: `lipid-triglyceride`
- title: Trigliserit
- learningObjective: Trigliseritin bileşimini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Trigliseritler bir gliserol ve üç yağ asidinin birleşmesiyle oluşur. Bu birleşmede ester bağları kurulur ve üç su molekülü açığa çıkar. Trigliseritler insan vücudunda en çok depolanan lipit türüdür."

visualTransformation:
- initialState: Bir gliserol ve üç yağ asidi ayrı durur.
- action: Üç yağ asidi gliserole sırayla bağlanır.
- finalState: Trigliserit ve üç su molekülü gösterilir.
- physicalMovement: Üç ayrı ester bağının sırayla oluşması.
- educationalMeaning: Trigliserit sentezini öğretmek.

cueBeats:
- "bir gliserol" → Gliserol.
- "üç yağ asidinin" → Üç yağ asidi.
- "ester bağları kurulur" → Bağların oluşması.
- "üç su molekülü" → Üç H₂O.
- "en çok depolanan" → Yağ dokusu.

typography:
- 1 Gliserol
- 3 Yağ asidi
- 1 Trigliserit + 3 H₂O

soundDesign:
- Üç aşamalı birleşme sesi.

## SAHNE 44 – Trigliseritlerin Enerji Depolaması

- sceneId: `lipid-energy-storage`
- title: Enerji Deposu
- learningObjective: Trigliseritlerin enerji depolama görevini kavramak.
- archetype: `data-visualization`

narrationScript:

"Trigliseritler yüksek miktarda enerji depolayabilir. İnsan vücudunda özellikle yağ dokusunda biriktirilir. Uzun süreli enerji ihtiyacında bu depolar parçalanarak enerji elde edilmesinde kullanılabilir."

visualTransformation:
- initialState: Yağ hücresi.
- action: Trigliserit damlacıkları hücre içinde birikir.
- finalState: Enerji ihtiyacında yağ asitleri serbestleşir.
- physicalMovement: Damlacıkların büyümesi ve ardından parçalanması.
- educationalMeaning: Enerji depolama ve kullanımını göstermek.

cueBeats:
- "yüksek miktarda enerji" → Trigliserit damlacığı.
- "yağ dokusunda" → Yağ hücresi.
- "uzun süreli enerji ihtiyacında" → Depodan çıkış.
- "parçalanarak" → Molekül ayrışması.

typography:
- Trigliserit
- Uzun süreli enerji deposu

soundDesign:
- Depolama ve serbestleşme sesleri.

## SAHNE 45 – Fosfolipitler

- sceneId: `lipid-phospholipid`
- title: Fosfolipit
- learningObjective: Fosfolipitlerin yapısını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Fosfolipitler hücre zarının temel yapı taşlarıdır. Bir gliserole bağlı iki yağ asidi ve bir fosfat grubundan oluşurlar. Fosfat içeren baş kısım suyu severken yağ asidi kuyrukları sudan uzak durur."

visualTransformation:
- initialState: Gliserol, iki yağ asidi ve fosfat grubu.
- action: Bileşenler birleşir.
- finalState: Hidrofilik baş ve iki hidrofobik kuyruktan oluşan fosfolipit modeli.
- physicalMovement: Moleküllerin bağlanması ve baş-kuyruk yapısının oluşması.
- educationalMeaning: Fosfolipit yapısını göstermek.

cueBeats:
- "hücre zarının temel yapı taşlarıdır" → Zar.
- "iki yağ asidi" → İki kuyruk.
- "bir fosfat grubu" → Baş grup.
- "suyu severken" → Hidrofilik baş.
- "sudan uzak durur" → Hidrofobik kuyruk.

typography:
- Hidrofilik baş
- 2 hidrofobik kuyruk

soundDesign:
- Molekül birleşme sesi.

## SAHNE 46 – Hidrofilik ve Hidrofobik Bölgeler

- sceneId: `lipid-hydrophilic-hydrophobic`
- title: Su ile Etkileşim
- learningObjective: Fosfolipitlerin suyla etkileşimini anlamak.
- archetype: `interface-simulation`

narrationScript:

"Fosfolipidin fosfatlı başı suyla etkileşebilir. Bu nedenle hidrofilik olarak adlandırılır. Yağ asidi kuyrukları ise suyla etkileşmekten kaçınır ve hidrofobik özellik gösterir."

visualTransformation:
- initialState: Su molekülleri ve tek fosfolipit.
- action: Su molekülleri fosfat başına yaklaşır, kuyruklardan uzaklaşır.
- finalState: Başın suya yöneldiği, kuyrukların sudan kaçındığı yapı.
- physicalMovement: Su moleküllerinin baş çevresinde dizilmesi.
- educationalMeaning: Hidrofilik ve hidrofobik kavramlarını somutlaştırmak.

cueBeats:
- "fosfatlı başı" → Baş.
- "suyla etkileşebilir" → Su molekülleri.
- "hidrofilik" → Başın vurgulanması.
- "yağ asidi kuyrukları" → Kuyruklar.
- "hidrofobik özellik" → Kuyrukların sudan uzaklaşması.

typography:
- Hidrofilik
- Hidrofobik

soundDesign:
- Sıvı molekül hareketleri.

## SAHNE 47 – Hücre Zarı Çift Tabakası

- sceneId: `lipid-membrane-bilayer`
- title: Hücre Zarının Yapısı
- learningObjective: Fosfolipit çift tabakasının oluşumunu öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Fosfolipitler sulu ortamda kendiliğinden düzenlenerek çift tabaka oluşturabilir. Hidrofilik başlar suya yönelir, hidrofobik kuyruklar ise tabakanın iç kısmında karşı karşıya gelir. Bu düzen hücre zarının temel yapısını meydana getirir."

visualTransformation:
- initialState: Sulu ortamda dağınık fosfolipitler.
- action: Moleküller kendilerini uygun yönlerde düzenler.
- finalState: İki tabakalı hücre zarı.
- physicalMovement: Başların dışa ve içe, kuyrukların orta bölgeye yönelmesi.
- educationalMeaning: Hücre zarı çift tabakasını öğretmek.

cueBeats:
- "çift tabaka oluşturabilir" → İki tabakanın oluşması.
- "hidrofilik başlar suya yönelir" → Başların dönmesi.
- "hidrofobik kuyruklar" → Kuyrukların içe yönelmesi.
- "hücre zarının temel yapısını" → Zarın tamamlanması.

typography:
- Fosfolipit çift tabakası

soundDesign:
- Moleküler dizilim sesi.

## SAHNE 48 – Fosfolipitlerin Yer Değiştirmesi

- sceneId: `lipid-membrane-thought`
- title: Zarın Düzeni Bozulursa
- learningObjective: Fosfolipitlerin yönlenmesinin önemini anlamak.
- archetype: `knowledge-challenge`

narrationScript:

"Şimdi bir düşünce deneyi yapalım. Fosfolipitlerin hidrofobik kuyruklarının dışarı, hidrofilik başlarının içeri döndüğünü hayal et. Hücre tamamen sulu bir ortamdayken bu düzen nasıl etkilenirdi? Kuyruklar suyla uyum sağlayamayacağı için zarın kararlı yapısı bozulurdu."

visualTransformation:
- initialState: Normal fosfolipit çift tabakası.
- action: Bir fosfolipit grubunun yönü değiştirilir.
- finalState: Sulu ortamda hidrofobik kuyrukların dışarı baktığı kararsız zar.
- physicalMovement: Fosfolipitlerin dönmesi ve zar bütünlüğünün bozulması.
- educationalMeaning: Fosfolipit yönlenmesinin biyolojik önemini kavratmak.

cueBeats:
- "hidrofobik kuyruklarının dışarı" → Kuyrukların dönmesi.
- "hidrofilik başlarının içeri" → Başların yön değiştirmesi.
- "nasıl etkilenirdi" → Görsel duraklama.
- "zarın kararlı yapısı bozulurdu" → Zar bütünlüğünün bozulması.

typography:
- Düşün: Zar neden bozulur?

soundDesign:
- Soru anında ses kesilir.
- Cevapta hafif vurgu.

## SAHNE 49 – Steroitler

- sceneId: `lipid-steroids`
- title: Steroitler
- learningObjective: Steroitlerin yapısını ve örneklerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Steroitler, birbirine kaynaşmış dört karbon halkasından oluşan özel lipitlerdir. Kolesterol, bazı hormonlar, safra asitleri ve D vitamini bu grupta yer alır."

visualTransformation:
- initialState: Dört ayrı karbon halkası.
- action: Halkalar kaynaşarak steroit omurgası oluşturur.
- finalState: Kolesterol molekülü görünür.
- physicalMovement: Halkaların birleşmesi.
- educationalMeaning: Steroitlerin ortak yapısını göstermek.

cueBeats:
- "dört karbon halkasından" → Dört halka.
- "kaynaşmış" → Halkaların birleşmesi.
- "Kolesterol" → Kolesterol modeli.
- "D vitamini" → Vitamin modeli.

typography:
- Steroit
- 4 kaynaşmış halka

soundDesign:
- Halkaların birleşme sesi.

## SAHNE 50 – Kolesterol

- sceneId: `lipid-cholesterol`
- title: Kolesterol
- learningObjective: Kolesterolün hücre zarındaki görevini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Kolesterol, hayvan hücre zarında bulunan bir steroittir. Hücre zarının akışkanlığının ve mekanik dayanıklılığının düzenlenmesine yardımcı olur. Yani kolesterol, zarın fiziksel özelliklerinin dengelenmesinde görev alır."

visualTransformation:
- initialState: Fosfolipit çift tabakası.
- action: Kolesterol molekülleri fosfolipit kuyrukları arasına yerleşir.
- finalState: Kolesterol içeren hücre zarı.
- physicalMovement: Kolesterolün zarın içine yerleşmesi ve konumunun belirginleşmesi.
- educationalMeaning: Kolesterolün zar yapısındaki rolünü göstermek.

cueBeats:
- "hayvan hücre zarında" → Hayvan hücresi zarı.
- "bir steroittir" → Molekül.
- "akışkanlığının" → Zar hareketi.
- "mekanik dayanıklılığının" → Zar yapısının korunması.

typography:
- Kolesterol
- Zarın dengesi

soundDesign:
- Moleküler yerleşme sesi.

## SAHNE 51 – Lipitler Genel Özet

- sceneId: `lipid-summary`
- title: Lipitleri Hatırlayalım
- learningObjective: Lipit çeşitlerini ve görevlerini sentezlemek.
- archetype: `data-visualization`

narrationScript:

"Lipitler enerji depolayan, hücre zarını oluşturan ve düzenleyici görevler üstlenen moleküllerdir. Trigliseritler depo, fosfolipitler zar yapısı, steroitler ise farklı düzenleyici ve yapısal görevlerle öne çıkar."

visualTransformation:
- initialState: Üç ayrı molekül modeli.
- action: Trigliserit, fosfolipit ve steroit sırayla vurgulanır.
- finalState: Üç molekülün görevleri gösterilir.
- physicalMovement: Her molekülün kendi görev alanına hareket etmesi.
- educationalMeaning: Lipit sınıflandırmasını özetlemek.

cueBeats:
- "enerji depolayan" → Trigliserit.
- "hücre zarını oluşturan" → Fosfolipit.
- "düzenleyici" → Steroit.

typography:
- Trigliserit: Depo
- Fosfolipit: Zar
- Steroit: Düzenleme

soundDesign:
- Üç ayrı yumuşak vurgu.

---

# BÖLÜM 4 – PROTEİNLER

## SAHNE 52 – Proteinlerin Önemi

- sceneId: `protein-intro`
- title: Proteinler
- learningObjective: Proteinlerin yapısal ve işlevsel önemini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Proteinler canlılarda çok sayıda yapısal ve işlevsel görev üstlenir. Hücrelerin ve dokuların yapısına katılır, birçok biyolojik faaliyetin gerçekleşmesinde görev alır. Proteinlerin temel yapı birimleri amino asitlerdir."

visualTransformation:
- initialState: Hücre içindeki protein molekülü.
- action: Molekül katlanarak farklı işlevsel yapılara dönüşür.
- finalState: Protein yapısı belirginleşir.
- physicalMovement: Polipeptit zincirinin katlanması.
- educationalMeaning: Proteinlerin çok yönlü görevini tanıtmak.

cueBeats:
- "yapısal ve işlevsel görev" → Protein modeli.
- "hücrelerin ve dokuların" → Hücre dokusu.
- "amino asitlerdir" → Amino asitler.

typography:
- Protein
- Yapı ve işlev

soundDesign:
- Protein katlanma sesi.

## SAHNE 53 – Amino Asitlerin Yapısı

- sceneId: `protein-amino-acid`
- title: Amino Asit
- learningObjective: Amino asidin temel yapısını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Bir amino asidin merkezinde karbon atomu bulunur. Bu karbona bir hidrojen, bir amino grubu, bir karboksil grubu ve değişken bir R grubu bağlanır. Amino asitler arasındaki farklılığı R grubu belirler."

visualTransformation:
- initialState: Merkez karbon atomu.
- action: Dört grup sırayla bağlanır.
- finalState: Tam amino asit modeli.
- physicalMovement: Grupların merkez karbona bağlanması.
- educationalMeaning: Amino asit yapısını öğretmek.

cueBeats:
- "merkezinde karbon atomu" → C.
- "bir hidrojen" → H.
- "amino grubu" → NH₂.
- "karboksil grubu" → COOH.
- "değişken bir R grubu" → R.

typography:
- C
- H
- NH₂
- COOH
- R

soundDesign:
- Kimyasal bağ sesleri.

## SAHNE 54 – R Grubunun Önemi

- sceneId: `protein-r-group`
- title: Amino Asit Çeşitliliği
- learningObjective: R grubunun amino asit çeşitliliğini belirlediğini öğrenmek.
- archetype: `before-after`

narrationScript:

"Amino asitlerin temel yapısı benzerdir. Ancak R adı verilen radikal grupları farklı olabilir. Bu farklılık amino asitlerin kimyasal özelliklerini ve proteinlerin çeşitliliğini etkiler."

visualTransformation:
- initialState: Aynı temel amino asit modeli.
- action: R grubu farklı biçimlerde değiştirilir.
- finalState: Farklı amino asit modelleri oluşur.
- physicalMovement: R gruplarının dönüşümü.
- educationalMeaning: Amino asit çeşitliliğini göstermek.

cueBeats:
- "temel yapısı benzerdir" → Ortak iskelet.
- "R grupları farklı olabilir" → R değişimleri.
- "kimyasal özelliklerini" → Farklı modeller.
- "proteinlerin çeşitliliğini" → Farklı protein zincirleri.

typography:
- Ortak yapı
- Değişken R grubu

soundDesign:
- Dönüşüm sesleri.

## SAHNE 55 – Peptit Bağı

- sceneId: `protein-peptide-bond`
- title: Peptit Bağı
- learningObjective: Amino asitlerin nasıl birleştiğini öğrenmek.
- archetype: `process-flow`

narrationScript:

"İki amino asit birleşirken birinin karboksil grubu ile diğerinin amino grubu arasında peptit bağı kurulur. Bu sırada su açığa çıkar. Bu nedenle protein sentezindeki bağ oluşumu dehidrasyon tepkimesidir."

visualTransformation:
- initialState: İki amino asit.
- action: Karboksil ve amino grupları yaklaşır.
- finalState: Peptit bağıyla birleşmiş iki amino asit ve su.
- physicalMovement: Grupların yaklaşması, bağ kurulması ve H₂O ayrılması.
- educationalMeaning: Peptit bağı oluşumunu göstermek.

cueBeats:
- "İki amino asit birleşirken" → İki amino asit.
- "karboksil grubu" → COOH.
- "amino grubu" → NH₂.
- "peptit bağı kurulur" → Bağ oluşumu.
- "su açığa çıkar" → H₂O.

typography:
- Amino asit + Amino asit
- Peptit bağı

soundDesign:
- Kimyasal bağ sesi.

## SAHNE 56 – Polipeptit Zinciri

- sceneId: `protein-polypeptide`
- title: Polipeptit
- learningObjective: Polipeptit zincirinin oluşumunu öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Çok sayıda amino asit peptit bağlarıyla birbirine eklenir. Böylece uzun bir polipeptit zinciri oluşur. Bu zincir daha sonra belirli bir üç boyutlu biçimde katlanarak işlevsel protein yapısını kazanabilir."

visualTransformation:
- initialState: Ayrı amino asitler.
- action: Amino asitler sırayla bağlanır.
- finalState: Uzun zincir katlanmaya başlar.
- physicalMovement: Zincirin uzaması ve kıvrılması.
- educationalMeaning: Protein sentezinin yapısal aşamasını göstermek.

cueBeats:
- "çok sayıda amino asit" → Amino asitler.
- "peptit bağlarıyla" → Bağlar.
- "uzun bir polipeptit zinciri" → Zincir.
- "üç boyutlu biçimde katlanarak" → Katlanma.
- "işlevsel protein" → Son yapı.

typography:
- Amino asit
- Polipeptit
- Protein

soundDesign:
- Zincir oluşumu ve katlanma sesi.

## SAHNE 57 – Protein Sentezinde Ribozom

- sceneId: `protein-ribosome`
- title: Ribozomda Protein Sentezi
- learningObjective: Protein sentezinin ribozomda DNA şifresine göre gerçekleştiğini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Protein sentezi ribozomlarda gerçekleşir. DNA'daki genetik bilgi önce RNA aracılığıyla ribozoma aktarılır. Ribozom bu bilgiye uygun amino asitleri birleştirerek polipeptit zincirini oluşturur."

visualTransformation:
- initialState: DNA molekülü.
- action: Genetik bilginin RNA'ya aktarılması ve ribozoma ulaşması.
- finalState: Ribozom üzerinde polipeptit zinciri oluşur.
- physicalMovement: RNA'nın ribozoma ilerlemesi, amino asitlerin sırayla eklenmesi.
- educationalMeaning: Protein sentezinin temel mantığını öğretmek.

cueBeats:
- "Protein sentezi ribozomlarda" → Ribozom.
- "DNA'daki genetik bilgi" → DNA.
- "RNA aracılığıyla" → RNA.
- "amino asitleri birleştirerek" → Amino asitlerin bağlanması.
- "polipeptit zincirini oluşturur" → Zincirin oluşması.

typography:
- DNA → RNA → Protein

soundDesign:
- Ribozom çalışırken hafif mekanik ritim.

## SAHNE 58 – Proteinin Üç Boyutlu Yapısı

- sceneId: `protein-folding`
- title: Protein Katlanması
- learningObjective: Proteinin üç boyutlu yapısının işlevini belirlediğini öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Ribozomda oluşan polipeptit zinciri kendi üzerine katlanır. Böylece proteinin kendine özgü üç boyutlu şekli ortaya çıkar. Proteinin yapısı, hangi biyolojik görevi yerine getireceğini belirler."

visualTransformation:
- initialState: Uzun polipeptit zinciri.
- action: Zincir belirli bölgelerinden kıvrılarak katlanır.
- finalState: Özgül üç boyutlu protein modeli.
- physicalMovement: Zincirin kıvrılması ve kararlı konuma yerleşmesi.
- educationalMeaning: Protein yapısı ve işlev ilişkisini göstermek.

cueBeats:
- "polipeptit zinciri" → Zincir.
- "kendi üzerine katlanır" → Katlanma.
- "üç boyutlu şekli" → Protein modeli.
- "biyolojik görevi" → İşlevsel protein.

typography:
- Yapı → İşlev

soundDesign:
- Katlanma sesi.

## SAHNE 59 – Denatürasyon

- sceneId: `protein-denaturation`
- title: Denatürasyon
- learningObjective: Denatürasyonu anlamak.
- archetype: `before-after`

narrationScript:

"Yüksek sıcaklık, pH değişimleri veya yüksek tuz derişimi proteinlerin üç boyutlu yapısını bozabilir. Bu olaya denatürasyon denir. Protein özgün şeklini kaybettiğinde görevini de yerine getiremeyebilir."

visualTransformation:
- initialState: Katlanmış aktif protein.
- action: Sıcaklık artışıyla katlanmış yapı açılır ve düzensizleşir.
- finalState: Denatüre olmuş protein.
- physicalMovement: Protein zincirinin açılması ve üç boyutlu düzenin bozulması.
- educationalMeaning: Denatürasyonun yapısal etkisini göstermek.

cueBeats:
- "Yüksek sıcaklık" → Sıcaklık göstergesi.
- "pH değişimleri" → pH göstergesi.
- "üç boyutlu yapısını bozabilir" → Protein açılması.
- "denatürasyon denir" → Denatürasyon etiketi.
- "görevini yerine getiremeyebilir" → Aktif bölgenin bozulması.

typography:
- Denatürasyon
- Yapı bozulur

soundDesign:
- Yapısal bozulma sesi.

## SAHNE 60 – Birincil Yapının Korunması

- sceneId: `protein-primary-structure`
- title: Amino Asit Dizisi
- learningObjective: Denatürasyonda birincil yapının korunduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Denatürasyon sırasında proteinin amino asit dizisi genellikle korunur. Yani peptit bağları ve birincil yapı bozulmaz. Değişen esas olarak proteinin üç boyutlu katlanmış şeklidir."

visualTransformation:
- initialState: Katlanmış protein ve amino asit dizisi.
- action: Protein açılırken amino asit sıralaması sabit kalır.
- finalState: Aynı amino asit dizisine sahip açılmış zincir.
- physicalMovement: Katlanmanın çözülmesi, zincir sırasının korunması.
- educationalMeaning: Birincil yapı ile üç boyutlu yapı farkını göstermek.

cueBeats:
- "amino asit dizisi" → Zincir sırası.
- "korunur" → Dizinin sabit kalması.
- "peptit bağları" → Bağların görünmesi.
- "üç boyutlu katlanmış şekli" → Katlanmanın bozulması.

typography:
- Birincil yapı korunur

soundDesign:
- Hafif açılma sesi.

## SAHNE 61 – Renatürasyon

- sceneId: `protein-renaturation`
- title: Renatürasyon
- learningObjective: Renatürasyon kavramını öğrenmek.
- archetype: `before-after`

narrationScript:

"Uygun koşullar yeniden sağlandığında bazı denatüre proteinler eski üç boyutlu yapılarına dönebilir. Bu olaya renatürasyon denir. Ancak her protein denatürasyonu geri dönüşümlü değildir."

visualTransformation:
- initialState: Açılmış protein zinciri.
- action: Uygun koşullar sağlanır ve zincir yeniden katlanır.
- finalState: Eski yapısına yaklaşan protein.
- physicalMovement: Zincirin yeniden kıvrılması.
- educationalMeaning: Renatürasyonun koşullu olduğunu göstermek.

cueBeats:
- "Uygun koşullar" → Ortam göstergesi.
- "eski üç boyutlu yapılarına dönebilir" → Yeniden katlanma.
- "renatürasyon denir" → Kavram etiketi.
- "geri dönüşümlü değildir" → Sınır vurgusu.

typography:
- Renatürasyon
- Yeniden katlanma

soundDesign:
- Yeniden oluşum sesi.

## SAHNE 62 – Isıtılan Sütün Soğuması

- sceneId: `protein-milk-renaturation`
- title: Sütte Yapısal Değişim
- learningObjective: Renatürasyona verilen örneği değerlendirmek.
- archetype: `before-after`

narrationScript:

"Isıtılan sütün soğutulduğunda bazı protein yapılarında yeniden düzenlenme görülebilir. Bu örnek, uygun koşullarda bazı proteinlerin yapısal değişimlerinin geri dönebilmesine ilişkin bir örnek olarak değerlendirilir."

visualTransformation:
- initialState: Süt kabı ve ısıtma.
- action: Süt soğutulur, protein yapısı şematik olarak yeniden düzenlenir.
- finalState: Sütün yapısı ve protein modeli birlikte görünür.
- physicalMovement: Sıcaklık göstergesinin düşmesi ve molekülün yeniden düzenlenmesi.
- educationalMeaning: Kaynakta verilen renatürasyon örneğini açıklamak.

cueBeats:
- "Isıtılan sütün" → Süt fotoğrafı.
- "soğutulduğunda" → Sıcaklığın düşmesi.
- "protein yapılarında yeniden düzenlenme" → Moleküler değişim.
- "geri dönebilmesine" → Yeniden düzenlenme.

typography:
- Sıcaklık değişimi
- Protein düzenlenmesi

soundDesign:
- Hafif sıcaklık geçiş sesi.

## SAHNE 63 – Yumurtada Denatürasyon

- sceneId: `protein-egg-denaturation`
- title: Pişen Yumurta
- learningObjective: Geri dönüşümsüz denatürasyonu öğrenmek.
- archetype: `before-after`

narrationScript:

"Çiğ yumurta akı saydam ve akışkandır. Isıtıldığında proteinleri denatüre olur ve yapı değiştirerek beyaz, katı bir hâl alır. Yumurta piştikten sonra soğutulsa bile eski saydam yapısına geri dönmez."

visualTransformation:
- initialState: Saydam çiğ yumurta akı.
- action: Isı uygulanır, protein zincirleri açılıp birbirleriyle etkileşir.
- finalState: Beyaz ve katı yumurta akı.
- physicalMovement: Proteinlerin açılması ve birbirleriyle ağ yapısı oluşturması.
- educationalMeaning: Geri dönüşümsüz denatürasyonu göstermek.

cueBeats:
- "saydam ve akışkandır" → Çiğ yumurta fotoğrafı.
- "Isıtıldığında" → Isıtma.
- "denatüre olur" → Protein açılması.
- "beyaz, katı" → Pişmiş yumurta fotoğrafı.
- "geri dönmez" → Karşılaştırma.

typography:
- Çiğ
- Denatürasyon
- Pişmiş

soundDesign:
- Isıtma sesi.
- Dönüşümde yumuşak vurgu.

## SAHNE 64 – Proteinler Genel Özet

- sceneId: `protein-summary`
- title: Proteinleri Hatırlayalım
- learningObjective: Protein yapısını ve temel özelliklerini sentezlemek.
- archetype: `data-visualization`

narrationScript:

"Proteinler amino asitlerden oluşur. Amino asitler peptit bağlarıyla birleşerek polipeptit zincirini meydana getirir. Bu zincirin üç boyutlu yapısı proteinin işlevini belirler. Sıcaklık ve pH gibi koşullar bu yapıyı değiştirebilir."

visualTransformation:
- initialState: Amino asit.
- action: Amino asitler birleşir, zincir oluşur ve katlanır.
- finalState: İşlevsel protein ve denatürasyon karşılaştırması.
- physicalMovement: Zincirin oluşması, katlanması ve açılması.
- educationalMeaning: Protein sentezi ve denatürasyonu özetlemek.

cueBeats:
- "amino asitlerden oluşur" → Amino asit.
- "peptit bağlarıyla birleşerek" → Bağ.
- "üç boyutlu yapısı" → Katlanma.
- "işlevini belirler" → Protein görevi.
- "sıcaklık ve pH" → Etkenler.

typography:
- Amino asit → Protein
- Yapı = İşlev

soundDesign:
- Sentez ve katlanma sesleri.

---

# BÖLÜM 5 – ENZİMLER

## SAHNE 65 – Enzimlerin Görevi

- sceneId: `enzyme-intro`
- title: Enzimler
- learningObjective: Enzimlerin biyolojik katalizör olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Hücrelerde gerçekleşen kimyasal tepkimelerin büyük bölümü enzimler sayesinde yeterince hızlı gerçekleşir. Enzimler biyolojik katalizörlerdir. Tepkimelerin gerçekleşmesini kolaylaştırır ancak kendileri tepkime sonunda tüketilmez."

visualTransformation:
- initialState: Yavaş gerçekleşen kimyasal reaksiyon.
- action: Enzim ortama girer ve reaksiyon hızlanır.
- finalState: Ürün oluşumu hızlanır.
- physicalMovement: Enzimin substratla etkileşmesi.
- educationalMeaning: Enzimlerin katalizör görevini göstermek.

cueBeats:
- "kimyasal tepkimelerin" → Reaksiyon.
- "enzimler sayesinde" → Enzim.
- "biyolojik katalizörlerdir" → Enzim vurgusu.
- "tüketilmez" → Enzimin yeniden görünmesi.

typography:
- Enzim
- Biyolojik katalizör

soundDesign:
- Reaksiyon hızlanırken ritim artışı.

## SAHNE 66 – Aktivasyon Enerjisi

- sceneId: `enzyme-activation-energy`
- title: Aktivasyon Enerjisi
- learningObjective: Enzimlerin aktivasyon enerjisini düşürdüğünü öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Bir kimyasal tepkimenin başlayabilmesi için aşılması gereken enerji engeline aktivasyon enerjisi denir. Enzimler bu enerji engelini düşürür. Böylece tepkime daha kolay ve hızlı gerçekleşebilir."

visualTransformation:
- initialState: İki farklı enerji eğrisi.
- action: Enzimsiz ve enzimli reaksiyon eğrileri çizilir.
- finalState: Enzimli eğrinin daha düşük tepeye sahip olduğu grafik.
- physicalMovement: Grafik eğrilerinin zaman içinde çizilmesi.
- educationalMeaning: Aktivasyon enerjisindeki azalmayı göstermek.

cueBeats:
- "enerji engeline" → Yüksek enerji tepesi.
- "aktivasyon enerjisi" → Grafik etiketi.
- "Enzimler bu enerji engelini düşürür" → Daha düşük eğri.
- "daha kolay ve hızlı" → Ürün oluşumu.

typography:
- Aktivasyon enerjisi
- Enzimli / Enzimsiz

soundDesign:
- Grafik çizim sesi.
- Düşüşte hafif vurgu.

## SAHNE 67 – Enzimler Reaksiyonu Başlatmaz

- sceneId: `enzyme-does-not-start`
- title: Enzimlerin Etkisi
- learningObjective: Enzimlerin reaksiyonu başlatmadığını, hızlandırdığını anlamak.
- archetype: `before-after`

narrationScript:

"Enzimler kimyasal tepkimeleri sıfırdan başlatmaz. Tepkimenin gerçekleşebilmesi için gerekli enerji engelini azaltarak süreci hızlandırır. Ayrıca net reaksiyon serbest enerjisini değiştirmez."

visualTransformation:
- initialState: Enzimsiz reaksiyon yolu.
- action: Enzimli yol eklenir.
- finalState: İki yolun aynı başlangıç ve bitiş enerji seviyesine sahip olduğu grafik.
- physicalMovement: İki farklı eğrinin çizilmesi.
- educationalMeaning: Enzimlerin enerji profiline etkisini açıklamak.

cueBeats:
- "sıfırdan başlatmaz" → Reaksiyon başlangıcı.
- "enerji engelini azaltarak" → Düşük tepe.
- "hızlandırır" → Reaksiyon animasyonu.
- "serbest enerjisini değiştirmez" → Aynı başlangıç ve bitiş seviyeleri.

typography:
- Aktivasyon enerjisi azalır
- Net enerji değişmez

soundDesign:
- Grafik geçişi.

## SAHNE 68 – Substrat ve Aktif Bölge

- sceneId: `enzyme-substrate`
- title: Substrat ve Aktif Bölge
- learningObjective: Enzim-substrat ilişkisini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Enzimin etki ettiği maddeye substrat denir. Substratın enzime bağlandığı özel bölge ise aktif bölgedir. Enzim ile substratın uygun biçimde bir araya gelmesi reaksiyonun gerçekleşmesini sağlar."

visualTransformation:
- initialState: Enzim ve substrat ayrı.
- action: Substrat aktif bölgeye yaklaşır.
- finalState: Enzim-substrat kompleksi.
- physicalMovement: Substratın aktif bölgeye yerleşmesi.
- educationalMeaning: Enzim-substrat etkileşimini göstermek.

cueBeats:
- "etki ettiği maddeye substrat" → Substrat.
- "özel bölge" → Aktif bölge.
- "aktif bölgedir" → Bağlanma noktası.
- "bir araya gelmesi" → Kompleks.

typography:
- Enzim
- Substrat
- Aktif bölge

soundDesign:
- Bağlanma sesi.

## SAHNE 69 – Anahtar-Kilit Modeli

- sceneId: `enzyme-lock-key`
- title: Anahtar-Kilit Modeli
- learningObjective: Enzim özgüllüğünü öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Anahtar-kilit modelinde substratın şekli, enzimin aktif bölgesine uyum sağlar. Uygun substrat enzime bağlanabilir. Uygun olmayan bir molekül ise aktif bölgeye yerleşemez."

visualTransformation:
- initialState: Enzim aktif bölgesi ve iki farklı substrat.
- action: Uygun substrat bağlanır, uygun olmayan substrat bağlanamaz.
- finalState: Doğru eşleşme gösterilir.
- physicalMovement: Moleküllerin aktif bölgeye yaklaşması ve uygun olanın yerleşmesi.
- educationalMeaning: Enzim özgüllüğünü öğretmek.

cueBeats:
- "substratın şekli" → Substrat.
- "aktif bölgesine uyum sağlar" → Uyum.
- "Uygun substrat" → Bağlanma.
- "Uygun olmayan" → Bağlanamama.

typography:
- Anahtar – Kilit

soundDesign:
- Doğru bağlanmada yumuşak klik.

## SAHNE 70 – İndüklenmiş Uyum Modeli

- sceneId: `enzyme-induced-fit`
- title: İndüklenmiş Uyum
- learningObjective: İndüklenmiş uyum modelini öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"İndüklenmiş uyum modelinde substrat enzime yaklaştığında enzimin aktif bölgesi hafifçe biçim değiştirir. Böylece substratla daha uygun bir etkileşim kurulur. Enzim ve substratın birbirine uyum sağlaması reaksiyonu kolaylaştırır."

visualTransformation:
- initialState: Esnek aktif bölgeye sahip enzim.
- action: Substrat yaklaşınca aktif bölge şekil değiştirir.
- finalState: Enzim-substrat kompleksi.
- physicalMovement: Aktif bölgenin esneyerek substrata uyum sağlaması.
- educationalMeaning: İndüklenmiş uyumu açıklamak.

cueBeats:
- "substrat enzime yaklaştığında" → Yaklaşma.
- "aktif bölgesi hafifçe biçim değiştirir" → Şekil değişimi.
- "daha uygun bir etkileşim" → Kompleks.
- "uyum sağlaması" → Son yapı.

typography:
- İndüklenmiş uyum

soundDesign:
- Esneme ve bağlanma sesi.

## SAHNE 71 – Basit Enzim

- sceneId: `enzyme-simple`
- title: Basit Enzim
- learningObjective: Basit enzim kavramını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Yalnızca protein yapısından oluşan enzimlere basit enzim denir. Bu enzimlerde protein dışında zorunlu bir yardımcı grup bulunmaz."

visualTransformation:
- initialState: Protein molekülü.
- action: Molekülün yapısı vurgulanır.
- finalState: Basit enzim modeli.
- physicalMovement: Protein zincirinin katlanması.
- educationalMeaning: Basit enzim tanımını göstermek.

cueBeats:
- "yalnızca protein yapısından" → Protein.
- "basit enzim denir" → Basit enzim.

typography:
- Basit enzim
- Protein

soundDesign:
- Yumuşak vurgu.

## SAHNE 72 – Bileşik Enzim

- sceneId: `enzyme-complex`
- title: Bileşik Enzim
- learningObjective: Bileşik enzim yapısını öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Bileşik enzimler protein kısmının yanında yardımcı bir grup da içerir. Protein kısmına apoenzim, yardımcı kısmıyla birlikte oluşan işlevsel yapıya holoenzim denir."

visualTransformation:
- initialState: Apoenzim ve yardımcı grup ayrı.
- action: İki yapı birleşir.
- finalState: Holoenzim oluşur.
- physicalMovement: Yardımcı grubun protein kısmına bağlanması.
- educationalMeaning: Bileşik enzim yapısını açıklamak.

cueBeats:
- "protein kısmının" → Apoenzim.
- "yardımcı bir grup" → Yardımcı grup.
- "apoenzim" → Protein kısmı.
- "holoenzim" → Tam kompleks.

typography:
- Apoenzim + Yardımcı grup
- Holoenzim

soundDesign:
- Birleşme sesi.

## SAHNE 73 – Kofaktör ve Koenzim

- sceneId: `enzyme-cofactor-coenzyme`
- title: Yardımcı Gruplar
- learningObjective: Kofaktör ve koenzim ayrımını öğrenmek.
- archetype: `before-after`

narrationScript:

"Yardımcı grup inorganik bir metal iyonuysa kofaktör adını alır. Vitamin veya benzeri organik bir molekülse koenzim olarak adlandırılır. İkisi de bazı enzimlerin çalışmasına yardımcı olur."

visualTransformation:
- initialState: Apoenzim.
- action: Önce metal iyonu, sonra organik yardımcı molekül bağlanır.
- finalState: İki farklı holoenzim örneği.
- physicalMovement: Yardımcı grupların sırayla bağlanması.
- educationalMeaning: Kofaktör ve koenzim ayrımını öğretmek.

cueBeats:
- "inorganik bir metal iyonuysa" → Metal iyonu.
- "kofaktör" → Kofaktör etiketi.
- "organik bir molekülse" → Organik molekül.
- "koenzim" → Koenzim etiketi.
- "enzimlerin çalışmasına" → Aktif enzim.

typography:
- Metal iyonu: Kofaktör
- Organik: Koenzim

soundDesign:
- İki bağlanma sesi.

## SAHNE 74 – Negatif Geri Bildirim

- sceneId: `enzyme-feedback`
- title: Negatif Geri Bildirim
- learningObjective: Son ürünün ilk enzimi baskılamasını anlamak.
- archetype: `process-flow`

narrationScript:

"Bazı metabolik yollarda oluşan son ürün biriktiğinde yolun ilk enziminin çalışmasını engelleyebilir. Buna negatif geri bildirim baskılaması denir. Böylece hücre gereğinden fazla ürün üretmekten kaçınır."

visualTransformation:
- initialState: Birbirini takip eden üç enzimatik basamak.
- action: Son ürün birikir ve ilk enzime geri bağlanır.
- finalState: İlk basamak durur.
- physicalMovement: Son ürünün geriye doğru ilerlemesi ve ilk enzimi baskılaması.
- educationalMeaning: Metabolik kontrolü öğretmek.

cueBeats:
- "son ürün biriktiğinde" → Ürün birikimi.
- "ilk enziminin çalışmasını engelleyebilir" → İlk enzimin durması.
- "negatif geri bildirim" → Kavram etiketi.
- "fazla ürün üretmekten kaçınır" → Üretim kontrolü.

typography:
- Son ürün
- İlk enzimi baskılar

soundDesign:
- Akış dururken ses kesilmesi.

## SAHNE 75 – Enzimlerde Su Oranı

- sceneId: `enzyme-water`
- title: Su ve Enzim Aktivitesi
- learningObjective: Enzim aktivitesi için su gereksinimini öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Enzimlerin çalışabilmesi için ortamda yeterli miktarda su bulunmalıdır. Su oranı yüzde on beşin altına indiğinde enzimler inaktif hâle gelir. Su, hücresel kimyasal tepkimelerin gerçekleştiği ortamın oluşmasına yardımcı olur."

visualTransformation:
- initialState: Su oranı yüksek reaksiyon ortamı.
- action: Su miktarı kademeli olarak azaltılır.
- finalState: Yüzde on beşin altında enzim aktivitesi durur.
- physicalMovement: Su moleküllerinin azalması ve reaksiyon hareketinin yavaşlayıp durması.
- educationalMeaning: Su oranının enzim çalışmasına etkisini göstermek.

cueBeats:
- "yeterli miktarda su" → Su molekülleri.
- "yüzde on beşin altına" → %15 göstergesi.
- "inaktif hâle gelir" → Reaksiyonun durması.

typography:
- Su oranı
- %15

soundDesign:
- Aktivite azalırken sesin yavaşlaması.

## SAHNE 76 – Aktivatör ve İnhibitör

- sceneId: `enzyme-activator-inhibitor`
- title: Aktiviteyi Etkileyen Maddeler
- learningObjective: Aktivatör ve inhibitör kavramlarını öğrenmek.
- archetype: `before-after`

narrationScript:

"Enzimlerin çalışmasını artıran maddelere aktivatör denir. Enzim aktivitesini yavaşlatan veya durduran maddeler ise inhibitör olarak adlandırılır."

visualTransformation:
- initialState: Enzim-substrat sistemi.
- action: Önce aktivatör, ardından inhibitör eklenir.
- finalState: İki farklı aktivite sonucu karşılaştırılır.
- physicalMovement: Reaksiyon hızının artması ve azalması.
- educationalMeaning: Aktivite düzenleyicilerini göstermek.

cueBeats:
- "aktivatör" → Aktivite artışı.
- "inhibitör" → Aktivite düşüşü.
- "yavaşlatan veya durduran" → Reaksiyonun azalması.

typography:
- Aktivatör: Artırır
- İnhibitör: Azaltır

soundDesign:
- Hızlanma ve yavaşlama sesleri.

## SAHNE 77 – Sıcaklık ve Enzim Aktivitesi

- sceneId: `enzyme-temperature`
- title: Sıcaklığın Etkisi
- learningObjective: Sıcaklığın enzim aktivitesine etkisini öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Sıcaklık arttıkça enzim aktivitesi optimum değere kadar genellikle yükselir. İnsan enzimlerinin çoğunda optimum sıcaklık yaklaşık otuz beş ile kırk derece arasındadır. Bu değerin çok üzerine çıkıldığında enzim yapısı bozulabilir."

visualTransformation:
- initialState: Sıcaklık ve enzim aktivitesini gösteren boş grafik.
- action: Sıcaklık yükseldikçe eğri artar, optimum noktadan sonra düşer.
- finalState: Optimum sıcaklık ve yüksek sıcaklıkta denatürasyon gösterilir.
- physicalMovement: Grafik eğrisinin çizilmesi ve protein yapısının bozulması.
- educationalMeaning: Sıcaklığın enzim aktivitesine etkisini açıklamak.

cueBeats:
- "Sıcaklık arttıkça" → Sıcaklık göstergesi.
- "optimum değere kadar" → Eğrinin yükselmesi.
- "otuz beş ile kırk derece" → Optimum bölge.
- "enzim yapısı bozulabilir" → Denatürasyon.

typography:
- Optimum: 35–40 °C
- Yüksek sıcaklık: Denatürasyon

soundDesign:
- Grafik yükselirken artan ritim.
- Denatürasyonda ani kesilme.

## SAHNE 78 – Düşük Sıcaklık

- sceneId: `enzyme-low-temperature`
- title: Düşük Sıcaklıkta Enzimler
- learningObjective: Düşük sıcaklığın enzimleri denatüre etmediğini öğrenmek.
- archetype: `before-after`

narrationScript:

"Düşük sıcaklık enzimlerin çalışma hızını azaltır. Ancak enzimin üç boyutlu yapısını genellikle bozmaz. Ortam yeniden uygun sıcaklığa getirildiğinde enzim aktivitesi tekrar artabilir."

visualTransformation:
- initialState: Normal sıcaklıkta çalışan enzim.
- action: Ortam soğutulur ve moleküler hareket yavaşlar.
- finalState: Ortam ısıtıldığında reaksiyon yeniden hızlanır.
- physicalMovement: Moleküler hareketin yavaşlaması ve tekrar hızlanması.
- educationalMeaning: Düşük sıcaklık etkisini denatürasyondan ayırmak.

cueBeats:
- "Düşük sıcaklık" → Soğutma.
- "çalışma hızını azaltır" → Yavaş reaksiyon.
- "yapısını genellikle bozmaz" → Protein şeklinin korunması.
- "tekrar artabilir" → Yeniden hızlanma.

typography:
- Düşük sıcaklık
- Aktivite yavaşlar
- Yapı korunur

soundDesign:
- Yavaşlama ve hızlanma sesleri.

## SAHNE 79 – pH ve Enzim Aktivitesi

- sceneId: `enzyme-ph`
- title: pH'ın Etkisi
- learningObjective: Enzimlerin optimum pH değerlerini öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Her enzimin en iyi çalıştığı belirli bir pH aralığı vardır. Örneğin midede bulunan pepsin yaklaşık pH iki değerinde, ince bağırsakta görev yapan tripsin ise yaklaşık pH sekiz değerinde en verimli şekilde çalışır."

visualTransformation:
- initialState: pH ölçeği.
- action: Pepsin için pH 2, tripsin için pH 8 noktaları vurgulanır.
- finalState: İki enzimin farklı optimum pH değerleri gösterilir.
- physicalMovement: pH göstergesinin iki farklı noktaya hareket etmesi.
- educationalMeaning: Enzimlerin pH özgüllüğünü göstermek.

cueBeats:
- "belirli bir pH aralığı" → pH ölçeği.
- "pepsin" → pH 2.
- "pH iki" → Asidik bölge.
- "tripsin" → pH 8.
- "pH sekiz" → Bazik bölge.

typography:
- Pepsin: pH 2
- Tripsin: pH 8

soundDesign:
- Ölçek hareketi.

## SAHNE 80 – Substrat Yüzey Alanı

- sceneId: `enzyme-surface-area`
- title: Yüzey Alanının Etkisi
- learningObjective: Substrat yüzey alanının reaksiyon hızına etkisini öğrenmek.
- archetype: `before-after`

narrationScript:

"Bir besin maddesinin yüzey alanı arttığında enzimlerle temas edebilen bölge de artar. Bu nedenle aynı miktardaki bir besinin parçalanma hızı, yüzey alanı büyüdüğünde artabilir."

visualTransformation:
- initialState: Bütün bir patates dokusu.
- action: Patates bütün, dilimlenmiş ve rendelenmiş biçimlere dönüşür.
- finalState: Daha geniş temas yüzeyleri gösterilir.
- physicalMovement: Parçaların çoğalması ve enzim temas bölgelerinin artması.
- educationalMeaning: Yüzey alanının reaksiyon hızına etkisini göstermek.

cueBeats:
- "yüzey alanı arttığında" → Parçalanma.
- "temas edebilen bölge" → Temas yüzeyleri.
- "parçalanma hızı" → Reaksiyon hızı.
- "artabilir" → Daha hızlı reaksiyon.

typography:
- Yüzey alanı ↑
- Reaksiyon hızı ↑

soundDesign:
- Parçalanma sesi.

## SAHNE 81 – Katalaz Enzimi

- sceneId: `enzyme-catalase`
- title: Katalaz
- learningObjective: Katalazın görevini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Katalaz, hücrelerde oluşabilen hidrojen peroksiti parçalayarak etkisiz hâle getirmeye yardımcı olur. Hidrojen peroksit hücreler için zararlı olabilir. Katalaz bu molekülü su ve oksijene dönüştürür."

visualTransformation:
- initialState: H₂O₂ molekülleri.
- action: Katalaz enzimi substratları bağlar ve reaksiyon gerçekleşir.
- finalState: Su molekülleri ve oksijen gazı.
- physicalMovement: Substratın aktif bölgeye bağlanması ve ürünlerin ayrılması.
- educationalMeaning: Katalaz reaksiyonunu öğretmek.

cueBeats:
- "Katalaz" → Enzim modeli.
- "hidrojen peroksiti" → H₂O₂.
- "zararlı olabilir" → Molekül vurgusu.
- "su ve oksijene dönüştürür" → Ürünler.

typography:
- 2 H₂O₂
- 2 H₂O + O₂

soundDesign:
- Reaksiyon sesi ve gaz kabarcıkları.

## SAHNE 82 – Katalaz Tepkimesi

- sceneId: `enzyme-catalase-reaction`
- title: Katalazın Kimyasal Tepkimesi
- learningObjective: Katalaz reaksiyonunu denklemle ifade etmek.
- archetype: `process-flow`

narrationScript:

"Katalazın gerçekleştirdiği tepkimede iki hidrojen peroksit molekülü parçalanır. Sonuçta iki su molekülü ve bir oksijen molekülü oluşur. Bu reaksiyon şu denklemle gösterilir."

visualTransformation:
- initialState: İki H₂O₂ molekülü.
- action: Enzim yardımıyla atomlar yeniden düzenlenir.
- finalState: İki H₂O ve bir O₂ molekülü.
- physicalMovement: Atomların yeni moleküllere dönüşmesi.
- educationalMeaning: Kimyasal reaksiyonu atom korunumu üzerinden göstermek.

cueBeats:
- "iki hidrojen peroksit" → 2 H₂O₂.
- "iki su molekülü" → 2 H₂O.
- "bir oksijen molekülü" → O₂.
- "şu denklemle" → Denklem.

typography:
- 2 H₂O₂ → 2 H₂O + O₂

soundDesign:
- Kimyasal dönüşüm sesi.

## SAHNE 83 – Katalaz ve Sıcaklık Deneyi

- sceneId: `enzyme-catalase-temperature-experiment`
- title: Sıcaklık Deneyi
- learningObjective: Sıcaklığın katalaz aktivitesine etkisini anlamak.
- archetype: `interface-simulation`

narrationScript:

"Şimdi katalazın sıcaklıktan nasıl etkilendiğini inceleyelim. Aynı miktarda enzim ve hidrojen peroksit içeren deney düzeneklerini farklı sıcaklıklarda karşılaştırıyoruz. Uygun sıcaklıkta oksijen çıkışı gerçekleşirken çok yüksek sıcaklıkta enzim denatüre olabilir ve gaz çıkışı azalır."

visualTransformation:
- initialState: Üç deney tüpü.
- action: Tüpler farklı sıcaklıklara ayarlanır.
- finalState: Gaz çıkışları karşılaştırılır.
- physicalMovement: Sıcaklık ayarı, reaksiyon ve kabarcık hareketleri.
- educationalMeaning: Sıcaklık deneyini modellemek.

cueBeats:
- "katalazın sıcaklıktan" → Enzim.
- "farklı sıcaklıklarda" → Tüpler.
- "oksijen çıkışı" → Kabarcıklar.
- "çok yüksek sıcaklıkta" → Denatürasyon.
- "gaz çıkışı azalır" → Kabarcıkların durması.

typography:
- Sıcaklık
- Katalaz aktivitesi
- Oksijen çıkışı

soundDesign:
- Kabarcık sesleri.
- Yüksek sıcaklıkta sesin kesilmesi.

## SAHNE 84 – Maya Enzimlerinde Optimum Sıcaklık

- sceneId: `enzyme-yeast-temperature`
- title: Maya ve Sıcaklık
- learningObjective: Maya enzimlerinin sıcaklığa bağlı çalışmasını öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Mayalanma sırasında sıcaklığın yaklaşık otuz ile otuz beş derece arasında tutulması maya enzimlerinin uygun çalışmasına yardımcı olur. Çok yüksek sıcaklıklar enzimlerin yapısını bozarak biyolojik faaliyeti durdurabilir."

visualTransformation:
- initialState: Maya hücreleri ve sıcaklık göstergesi.
- action: Sıcaklık 30–35 derece aralığına getirilir.
- finalState: Mayalanma hareketi görünür; aşırı sıcaklıkta faaliyet durur.
- physicalMovement: Gaz oluşumu ve sıcaklık göstergesi.
- educationalMeaning: Optimum koşulların önemini öğretmek.

cueBeats:
- "mayalanma sırasında" → Maya hücreleri.
- "otuz ile otuz beş derece" → Sıcaklık.
- "uygun çalışmasına" → Aktif maya.
- "çok yüksek sıcaklıklar" → Aşırı ısı.
- "faaliyeti durdurabilir" → Aktivitenin durması.

typography:
- 30–35 °C
- Optimum çalışma

soundDesign:
- Mayalanma kabarcıkları.

## SAHNE 85 – Enzimler Genel Özet

- sceneId: `enzyme-summary`
- title: Enzimleri Hatırlayalım
- learningObjective: Enzim mekanizmasını ve etkileyen faktörleri özetlemek.
- archetype: `data-visualization`

narrationScript:

"Enzimler aktivasyon enerjisini düşürür ve reaksiyonları hızlandırır. Substratları aktif bölgeye bağlanır. Enzimlerin çalışması sıcaklık, pH, su miktarı ve yüzey alanı gibi koşullardan etkilenir."

visualTransformation:
- initialState: Enzim ve substrat.
- action: Bağlanma, reaksiyon ve ürün oluşumu gösterilir.
- finalState: Sıcaklık, pH ve su etkileri kısa sırayla vurgulanır.
- physicalMovement: Moleküler reaksiyon ve grafik göstergeleri.
- educationalMeaning: Enzim konusunu sentezlemek.

cueBeats:
- "aktivasyon enerjisini düşürür" → Enerji grafiği.
- "aktif bölgeye bağlanır" → Enzim-substrat.
- "sıcaklık" → Sıcaklık göstergesi.
- "pH" → pH ölçeği.
- "su miktarı" → Su molekülleri.
- "yüzey alanı" → Substrat.

typography:
- Enzim aktivitesi
- Sıcaklık
- pH
- Su
- Yüzey alanı

soundDesign:
- Sentezleyici geçiş.

---

# BÖLÜM 6 – NÜKLEİK ASİTLER

## SAHNE 86 – Nükleik Asitler

- sceneId: `nucleic-intro`
- title: Nükleik Asitler
- learningObjective: Nükleik asitlerin görevini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Nükleik asitler hücrede genetik bilginin depolanmasını ve aktarılmasını sağlar. DNA ve RNA olmak üzere iki temel çeşidi bulunur. Bu moleküller hücresel faaliyetlerin yönetilmesinde önemli rol oynar."

visualTransformation:
- initialState: Hücre çekirdeği.
- action: DNA ve RNA molekülleri belirir.
- finalState: İki molekül ayrı yapılar olarak görünür.
- physicalMovement: Çekirdekten moleküllere yakınlaşma.
- educationalMeaning: Nükleik asitleri tanıtmak.

cueBeats:
- "genetik bilginin depolanmasını" → DNA.
- "aktarılmasını sağlar" → RNA.
- "DNA ve RNA" → İki molekül.
- "hücresel faaliyetlerin yönetilmesinde" → Hücre.

typography:
- DNA
- RNA

soundDesign:
- Moleküler yakınlaşma.

## SAHNE 87 – Nükleotit

- sceneId: `nucleic-nucleotide`
- title: Nükleotit
- learningObjective: Nükleotidin üç bileşenini öğrenmek.
- archetype: `process-flow`

narrationScript:

"Nükleik asitlerin yapı birimi nükleotittir. Her nükleotit bir fosfat grubu, beş karbonlu bir şeker ve azotlu organik bir bazdan oluşur. Bu üç bileşen bir araya gelerek nükleotidi meydana getirir."

visualTransformation:
- initialState: Fosfat, pentoz ve azotlu baz ayrı.
- action: Üç bileşen birleşir.
- finalState: Tam nükleotit modeli.
- physicalMovement: Üç yapının bağlanması.
- educationalMeaning: Nükleotit yapısını göstermek.

cueBeats:
- "nükleotittir" → Nükleotit.
- "fosfat grubu" → Fosfat.
- "beş karbonlu bir şeker" → Pentoz.
- "azotlu organik bir baz" → Baz.
- "bir araya gelerek" → Birleşme.

typography:
- Fosfat + Şeker + Baz

soundDesign:
- Birleşme sesi.

## SAHNE 88 – Azotlu Organik Bazlar

- sceneId: `nucleic-bases`
- title: Azotlu Bazlar
- learningObjective: Pürin ve pirimidin bazlarını öğrenmek.
- archetype: `spatial-transformation`

narrationScript:

"Azotlu bazlar halka sayılarına göre iki gruba ayrılır. Adenin ve guanin çift halkalı pürin bazlarıdır. Sitozin, timin ve urasil ise tek halkalı pirimidin bazlarıdır."

visualTransformation:
- initialState: Beş azotlu baz modeli.
- action: Adenin ve guanin çift halkalı, diğerleri tek halkalı olarak ayrılır.
- finalState: Pürin ve pirimidin grupları.
- physicalMovement: Moleküllerin halka yapılarına yakınlaşma.
- educationalMeaning: Baz sınıflandırmasını öğretmek.

cueBeats:
- "Adenin ve guanin" → İki pürin.
- "çift halkalı pürin" → İki halka.
- "Sitozin, timin ve urasil" → Üç pirimidin.
- "tek halkalı pirimidin" → Tek halka.

typography:
- Pürin: A, G
- Pirimidin: C, T, U

soundDesign:
- Molekül gruplama sesi.

## SAHNE 89 – DNA'nın Yapısı

- sceneId: `nucleic-dna`
- title: DNA
- learningObjective: DNA'nın temel yapısını öğrenmek.
- archetype: `macro-focus`

narrationScript:

"DNA çift iplikli sarmal bir moleküldür. Yapısında deoksiriboz şekeri, fosfat grubu ve adenin, timin, guanin, sitozin bazları bulunur. DNA hücrenin genetik bilgisini depolar."

visualTransformation:
- initialState: İki ayrı nükleotit zinciri.
- action: Bazlar karşılıklı eşleşir ve çift sarmal oluşur.
- finalState: DNA çift sarmalı.
- physicalMovement: Zincirlerin birbirine yaklaşması ve sarmal biçimde dönmesi.
- educationalMeaning: DNA yapısını göstermek.

cueBeats:
- "çift iplikli sarmal" → DNA modeli.
- "deoksiriboz şekeri" → Şeker.
- "adenin, timin" → Bazlar.
- "guanin, sitozin" → Bazlar.
- "genetik bilgisini depolar" → DNA vurgusu.

typography:
- DNA
- Çift sarmal
- A, T, G, C

soundDesign:
- Sarmal oluşum sesi.

## SAHNE 90 – DNA Baz Eşleşmesi

- sceneId: `nucleic-dna-pairing`
- title: DNA'da Baz Eşleşmesi
- learningObjective: DNA'daki tamamlayıcı baz eşleşmesini öğrenmek.
- archetype: `process-flow`

narrationScript:

"DNA'da adenin timinle eşleşir ve aralarında iki hidrojen bağı bulunur. Guanin ise sitozinle eşleşir ve aralarında üç hidrojen bağı kurulur. Bu eşleşme DNA'nın iki ipliğinin tamamlayıcılığını sağlar."

visualTransformation:
- initialState: Ayrı A, T, G ve C bazları.
- action: A-T ve G-C eşleşmeleri oluşturulur.
- finalState: İki ve üç hidrojen bağı gösterilir.
- physicalMovement: Bazların karşılıklı yaklaşması.
- educationalMeaning: DNA eşleşmesini öğretmek.

cueBeats:
- "adenin timinle eşleşir" → A-T.
- "iki hidrojen bağı" → İki bağ.
- "Guanin ise sitozinle" → G-C.
- "üç hidrojen bağı" → Üç bağ.
- "tamamlayıcılığını sağlar" → DNA zinciri.

typography:
- A = T
- 2 bağ
- G ≡ C
- 3 bağ

soundDesign:
- Baz eşleşme sesleri.

## SAHNE 91 – DNA'da Baz Oranları

- sceneId: `nucleic-dna-ratio`
- title: DNA'da Baz Dengesi
- learningObjective: DNA'da pürin ve pirimidin eşitliğini anlamak.
- archetype: `data-visualization`

narrationScript:

"DNA'da her adenin bir timinle, her guanin bir sitozinle eşleşir. Bu nedenle toplam adenin ve guanin miktarı, toplam timin ve sitozin miktarına eşittir. Bu ilişki A artı G eşittir C artı T şeklinde ifade edilir."

visualTransformation:
- initialState: Baz çiftleri.
- action: Bazlar sayılır ve gruplandırılır.
- finalState: İki toplamın eşit olduğu grafik.
- physicalMovement: Bazların sayılarak iki gruba ayrılması.
- educationalMeaning: Baz oranlarını öğretmek.

cueBeats:
- "her adenin bir timinle" → A-T.
- "her guanin bir sitozinle" → G-C.
- "toplam adenin ve guanin" → Pürin.
- "timin ve sitozin miktarına eşittir" → Pirimidin.
- "A artı G" → Denklem.

typography:
- A + G = C + T

soundDesign:
- Sayım ve denge sesi.

## SAHNE 92 – RNA'nın Yapısı

- sceneId: `nucleic-rna`
- title: RNA
- learningObjective: RNA'nın temel özelliklerini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"RNA genellikle tek iplikli bir nükleik asittir. Yapısında riboz şekeri ve adenin, urasil, guanin, sitozin bazları bulunur. Protein sentezinde görev alarak genetik bilginin kullanılmasına yardımcı olur."

visualTransformation:
- initialState: DNA çift sarmalı.
- action: Tek iplikli RNA modeli oluşur.
- finalState: RNA modeli ve riboz şekeri vurgulanır.
- physicalMovement: Tek zincirin uzaması ve kıvrılması.
- educationalMeaning: RNA yapısını öğretmek.

cueBeats:
- "tek iplikli" → Tek zincir.
- "riboz şekeri" → Riboz.
- "urasil" → U bazı.
- "protein sentezinde" → Ribozom.
- "genetik bilginin kullanılmasına" → RNA hareketi.

typography:
- RNA
- Tek iplik
- A, U, G, C

soundDesign:
- Zincir oluşum sesi.

## SAHNE 93 – DNA ve RNA Karşılaştırması

- sceneId: `nucleic-dna-rna-compare`
- title: DNA ve RNA
- learningObjective: DNA ve RNA arasındaki temel farkları öğrenmek.
- archetype: `before-after`

narrationScript:

"DNA çift iplikli yapıdadır ve deoksiriboz şekeri taşır. RNA ise genellikle tek ipliklidir ve riboz içerir. DNA'da timin bulunurken RNA'da onun yerine urasil yer alır."

visualTransformation:
- initialState: DNA ve RNA ayrı modeller.
- action: Şeker, iplik ve baz özellikleri sırayla vurgulanır.
- finalState: İki molekül karşılaştırılır.
- physicalMovement: Moleküllerin yan yana dönmesi ve özelliklerinin vurgulanması.
- educationalMeaning: DNA ve RNA farklarını öğretmek.

cueBeats:
- "DNA çift iplikli" → DNA.
- "deoksiriboz" → Şeker.
- "RNA tek ipliklidir" → RNA.
- "riboz" → Şeker.
- "timin" → T.
- "urasil" → U.

typography:
- DNA: Deoksiriboz / T
- RNA: Riboz / U

soundDesign:
- Karşılaştırma geçişi.

---

# BÖLÜM 7 – VİTAMİNLER

## SAHNE 94 – Vitaminlerin Genel Özellikleri

- sceneId: `vitamin-intro`
- title: Vitaminler
- learningObjective: Vitaminlerin düzenleyici ve enerji vermeyen moleküller olduğunu öğrenmek.
- archetype: `macro-focus`

narrationScript:

"Vitaminler hücrelerde düzenleyici görev yapan organik moleküllerdir. Enerji vermezler ve hücresel yapıya doğrudan temel yapı taşı olarak katılmazlar. Bazı vitaminler enzimlerin çalışmasına koenzim olarak yardımcı olur."

visualTransformation:
- initialState: Vitamin molekülleri.
- action: Moleküller enzimlerin yanına yaklaşır.
- finalState: Enzim aktivitesine yardımcı olan vitamin gösterilir.
- physicalMovement: Vitaminin enzim kompleksine bağlanması.
- educationalMeaning: Vitaminlerin düzenleyici görevini anlatmak.

cueBeats:
- "düzenleyici görev" → Hücresel reaksiyon.
- "Enerji vermezler" → Enerji üretiminden ayrı gösterim.
- "koenzim olarak yardımcı olur" → Enzim-vitamin etkileşimi.

typography:
- Vitamin
- Düzenleyici
- Enerji vermez

soundDesign:
- Yumuşak molekül sesi.

## SAHNE 95 – Yağda ve Suda Çözünen Vitaminler

- sceneId: `vitamin-solubility`
- title: Vitaminlerin Çözünürlüğü
- learningObjective: Vitamin gruplarını çözünürlüklerine göre ayırmak.
- archetype: `spatial-transformation`

narrationScript:

"Vitaminler çözünürlüklerine göre iki grupta incelenir. A, D, E ve K vitaminleri yağda çözünür ve vücutta depolanabilir. B grubu ve C vitamini ise suda çözünür; fazlası idrarla dışarı atılır."

visualTransformation:
- initialState: A, D, E, K, B ve C vitamin sembolleri.
- action: Yağ ve su ortamları belirir; vitaminler gruplarına göre yerleşir.
- finalState: İki ayrı çözünürlük grubu.
- physicalMovement: Vitaminlerin uygun ortamlarına hareket etmesi.
- educationalMeaning: Vitaminlerin çözünürlük sınıflandırmasını öğretmek.

cueBeats:
- "A, D, E ve K" → Yağda çözünen grup.
- "yağda çözünür" → Yağ damlası.
- "vücutta depolanabilir" → Depolama.
- "B grubu ve C" → Suda çözünen grup.
- "idrarla dışarı atılır" → Atılım.

typography:
- Yağda: A, D, E, K
- Suda: B, C

soundDesign:
- İki ayrı grup geçiş sesi.

## SAHNE 96 – A Vitamini

- sceneId: `vitamin-a`
- title: A Vitamini
- learningObjective: A vitamininin görme fonksiyonundaki görevini öğrenmek.
- archetype: `macro-focus`

narrationScript:

"A vitamini görme fonksiyonlarında önemli rol oynar. Eksikliğinde özellikle düşük ışık koşullarında görme güçlüğü ve gece körlüğü ortaya çıkabilir."

visualTransformation:
- initialState: İnsan gözünün bilimsel modeli.
- action: Retina ve görme süreci yakınlaştırılır.
- finalState: A vitamini ve gece görüşü ilişkisi gösterilir.
- physicalMovement: Işık algılama simülasyonu.
- educationalMeaning: A vitamininin görme ile ilişkisini öğretmek.

cueBeats:
- "görme fonksiyonlarında" → Göz.
- "düşük ışık koşullarında" → Loş ortam.
- "gece körlüğü" → Görme azalması.

typography:
- A vitamini
- Görme

soundDesign:
- Hafif ışık geçişi.

## SAHNE 97 – D Vitamini

- sceneId: `vitamin-d`
- title: D Vitamini
- learningObjective: D vitamininin kemik gelişimindeki rolünü öğrenmek.
- archetype: `process-flow`

narrationScript:

"D vitamini kemik gelişimi için gerekli kalsiyum emilimine yardımcı olur. Deride güneş ışığının etkisiyle öncül maddelerden sentezlenebilir. Ayrıca steroit yapılı bir vitamindir."

visualTransformation:
- initialState: Deri modeli ve güneş ışığı.
- action: Işık deriye ulaşır, D vitamini sentezlenir.
- finalState: Kalsiyum emilimi ve kemik yapısı gösterilir.
- physicalMovement: Işınların deriye ulaşması ve moleküler dönüşüm.
- educationalMeaning: D vitamini sentez ve görevini göstermek.

cueBeats:
- "kemik gelişimi" → Kemik modeli.
- "kalsiyum emilimine" → Kalsiyum.
- "güneş ışığının etkisiyle" → Güneş ışınları.
- "sentezlenebilir" → D vitamini oluşumu.
- "steroit yapılı" → Moleküler model.

typography:
- D vitamini
- Kalsiyum emilimi

soundDesign:
- Işık geçişi.

## SAHNE 98 – E ve K Vitaminleri

- sceneId: `vitamin-e-k`
- title: E ve K Vitaminleri
- learningObjective: E ve K vitaminlerinin görevlerini öğrenmek.
- archetype: `before-after`

narrationScript:

"E vitamini hücresel zarları koruyan antioksidan özellik gösterir. K vitamini ise kanın pıhtılaşmasında görev alır. İkisi de yağda çözünen vitaminler arasında yer alır."

visualTransformation:
- initialState: Hücre zarı.
- action: E vitamini zar çevresinde antioksidan koruma oluşturur.
- finalState: K vitamini ile pıhtılaşma mekanizmasına geçilir.
- physicalMovement: E vitamininin zar çevresinde konumlanması ve K vitamininin pıhtılaşma sürecinde gösterilmesi.
- educationalMeaning: İki vitaminin görevlerini ayırt etmek.

cueBeats:
- "E vitamini" → E vitamini.
- "hücresel zarları koruyan" → Zar.
- "K vitamini" → K vitamini.
- "kanın pıhtılaşmasında" → Pıhtılaşma.

typography:
- E: Antioksidan
- K: Pıhtılaşma

soundDesign:
- İki geçiş sesi.

## SAHNE 99 – B ve C Vitaminleri

- sceneId: `vitamin-b-c`
- title: B ve C Vitaminleri
- learningObjective: Suda çözünen vitaminlerin görevlerini öğrenmek.
- archetype: `before-after`

narrationScript:

"B grubu vitaminler hücresel enerji metabolizmasında koenzim olarak görev yapar. C vitamini ise bağışıklık sistemini destekler, kolajen sentezinde görev alır ve antioksidan özellik gösterir. Bu vitaminler suda çözünür."

visualTransformation:
- initialState: B ve C vitaminleri.
- action: B vitaminleri metabolik reaksiyonlarda, C vitamini bağ dokusu ve antioksidan süreçte gösterilir.
- finalState: İki vitaminin görevleri ayrı ayrı vurgulanır.
- physicalMovement: Moleküllerin ilgili hücresel süreçlere hareketi.
- educationalMeaning: B ve C vitaminlerinin görevlerini ayırt etmek.

cueBeats:
- "B grubu vitaminler" → B vitamini.
- "enerji metabolizmasında" → Metabolik reaksiyon.
- "C vitamini" → C vitamini.
- "bağışıklık sistemini" → Bağışıklık hücresi.
- "kolajen sentezinde" → Kolajen zinciri.
- "antioksidan" → Koruyucu etki.

typography:
- B: Koenzim
- C: Bağışıklık / Kolajen

soundDesign:
- Hücresel reaksiyon sesleri.

## SAHNE 100 – Vitaminler ve Depolanma

- sceneId: `vitamin-storage`
- title: Vitaminlerde Depolanma
- learningObjective: Yağda ve suda çözünen vitaminlerin depolanma farkını anlamak.
- archetype: `before-after`

narrationScript:

"Yağda çözünen vitaminlerin fazlası vücutta depolanabilir. Bu nedenle kontrolsüz takviye kullanımı birikmeye ve toksik etkilere neden olabilir. Suda çözünen B ve C vitaminlerinin fazlası ise çoğunlukla idrarla atılır."

visualTransformation:
- initialState: Yağ dokusu ve kan dolaşımı.
- action: A, D, E ve K vitaminleri depolanır; B ve C vitaminlerinin fazlası atılım yoluna yönelir.
- finalState: İki grubun depolanma farkı gösterilir.
- physicalMovement: Vitaminlerin iki ayrı biyolojik yola hareketi.
- educationalMeaning: Vitamin depolanma farkını öğretmek.

cueBeats:
- "yağda çözünen vitaminlerin" → A, D, E, K.
- "vücutta depolanabilir" → Depo.
- "toksik etkilere" → Birikim.
- "B ve C vitaminlerinin fazlası" → B ve C.
- "idrarla atılır" → Atılım.

typography:
- ADEK: Depolanır
- B, C: Fazlası atılır

soundDesign:
- İki ayrı yol geçiş sesi.

---

# BÖLÜM 8 – BESİN ANALİZİ VE AYIRAÇLAR

## SAHNE 101 – Besinlerde Organik Molekül Analizi

- sceneId: `food-analysis-intro`
- title: Besinleri Nasıl Tanırız?
- learningObjective: Besin analizinde ayıraç kullanımını öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Bir besinin içinde hangi organik moleküllerin bulunduğunu yalnızca görünüşüne bakarak anlayamayız. Bunun için özel kimyasal ayıraçlardan yararlanırız. Bu maddeler belirli moleküllerle etkileşerek renk değişimi oluşturur."

visualTransformation:
- initialState: İçeriği bilinmeyen besin özütü bulunan deney tüpü.
- action: Ayıraç damlatılır.
- finalState: Renk değişimi oluşur.
- physicalMovement: Damlalığın hareketi, sıvının karışması ve renk değişimi.
- educationalMeaning: Ayıraçların çalışma mantığını tanıtmak.

cueBeats:
- "hangi organik moleküllerin" → Besin özütü.
- "kimyasal ayıraçlardan" → Ayıraç.
- "renk değişimi" → Renk dönüşümü.

typography:
- Besin
- Ayıraç
- Renk değişimi

soundDesign:
- Damla sesi.
- Reaksiyon sesi.

## SAHNE 102 – Lugol ile Nişasta Analizi

- sceneId: `food-lugol-starch`
- title: Lugol ve Nişasta
- learningObjective: Lugol çözeltisinin nişasta varlığını göstermesini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Lugol çözeltisi nişasta bulunan örneğe damlatıldığında mavi-mor renk oluşur. Bu renk değişimi, incelenen besinde nişasta bulunduğuna işaret eder."

visualTransformation:
- initialState: Besin özütü bulunan deney tüpü.
- action: Lugol damlatılır ve karışım mavi-mor renge dönüşür.
- finalState: Pozitif nişasta sonucu.
- physicalMovement: Damlaların sıvıya karışması ve renk değişimi.
- educationalMeaning: Nişasta testini göstermek.

cueBeats:
- "Lugol çözeltisi" → Lugol şişesi.
- "nişasta bulunan örneğe" → Besin özütü.
- "mavi-mor renk" → Renk değişimi.
- "nişasta bulunduğuna" → Pozitif sonuç.

typography:
- Lugol
- Nişasta: Mavi-mor

soundDesign:
- Damla ve reaksiyon sesi.

## SAHNE 103 – Lugol ile Glikojen Analizi

- sceneId: `food-lugol-glycogen`
- title: Glikojen ve Lugol
- learningObjective: Lugolün glikojenle oluşturduğu farklı renk değişimini öğrenmek.
- archetype: `before-after`

narrationScript:

"Lugol çözeltisi glikojenle etkileştiğinde nişastadan farklı olarak kahverengi-kırmızı renk oluşturur. Bu nedenle oluşan renk tonu, hangi polisakkaritin bulunduğunu ayırt etmemize yardımcı olur."

visualTransformation:
- initialState: Glikojen içeren deney tüpü.
- action: Lugol eklenir.
- finalState: Kahverengi-kırmızı renk oluşur.
- physicalMovement: Sıvının renk değiştirmesi.
- educationalMeaning: Nişasta ve glikojen testinin renk farkını göstermek.

cueBeats:
- "glikojenle etkileştiğinde" → Glikojen örneği.
- "kahverengi-kırmızı" → Renk dönüşümü.
- "hangi polisakkaritin" → Karşılaştırma.

typography:
- Glikojen
- Kahverengi-kırmızı

soundDesign:
- Renk değişim sesi.

## SAHNE 104 – Selüloz Analizi

- sceneId: `food-cellulose-test`
- title: Selüloz Ayıracı
- learningObjective: Selülozun iyotlu çinko klorürle belirlenmesini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Selülozun belirlenmesinde iyotlu çinko klorür kullanılabilir. Selüloz içeren örnekte açık mavi veya yeşil renk oluşur. Bu reaksiyon selülozun tanınmasına yardımcı olur."

visualTransformation:
- initialState: Selüloz içeren örnek.
- action: İyotlu çinko klorür damlatılır.
- finalState: Açık mavi-yeşil renk.
- physicalMovement: Reaktifin damlatılması ve renk dönüşümü.
- educationalMeaning: Selüloz analizini göstermek.

cueBeats:
- "Selülozun belirlenmesinde" → Selüloz.
- "iyotlu çinko klorür" → Reaktif.
- "açık mavi veya yeşil" → Renk değişimi.

typography:
- Selüloz
- Açık mavi-yeşil

soundDesign:
- Damla sesi.

## SAHNE 105 – Benedict ile Glikoz Analizi

- sceneId: `food-benedict-glucose`
- title: Benedict Testi
- learningObjective: Benedict çözeltisiyle indirgen şeker analizini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Benedict çözeltisi glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılır. Deney tüpü ısıtıldığında pozitif sonuçta kiremit kırmızısı renk oluşabilir."

visualTransformation:
- initialState: Benedict içeren deney tüpü.
- action: Besin özütü eklenir ve tüp kontrollü biçimde ısıtılır.
- finalState: Kiremit kırmızısı çökelti görünür.
- physicalMovement: Isıtma, sıvı hareketi ve renk dönüşümü.
- educationalMeaning: Benedict deneyini göstermek.

cueBeats:
- "Benedict çözeltisi" → Benedict.
- "glikoz ve fruktoz" → Şeker molekülleri.
- "Deney tüpü ısıtıldığında" → Isıtma.
- "kiremit kırmızısı" → Sonuç.

typography:
- Benedict
- Isıtma
- Kiremit kırmızısı

soundDesign:
- Laboratuvar sesi.
- Isıtma sesi.

## SAHNE 106 – Fehling Testi

- sceneId: `food-fehling`
- title: Fehling Çözeltisi
- learningObjective: Fehling çözeltisinin şeker analizindeki kullanımını öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Fehling çözeltisi de glikoz ve fruktoz gibi indirgen şekerlerin belirlenmesinde kullanılabilir. Uygun deney koşullarında ısıtma sonucunda kiremit kırmızısı renk ve çökelti oluşur."

visualTransformation:
- initialState: Fehling çözeltisi bulunan tüp.
- action: Besin özütü eklenir ve ısıtılır.
- finalState: Kiremit kırmızısı sonuç.
- physicalMovement: Karışma ve çökelti oluşumu.
- educationalMeaning: Fehling testini tanıtmak.

cueBeats:
- "Fehling çözeltisi" → Reaktif.
- "indirgen şekerlerin" → Glikoz.
- "ısıtma sonucunda" → Isıtma.
- "kiremit kırmızısı" → Sonuç.

typography:
- Fehling
- Kiremit kırmızısı

soundDesign:
- Reaksiyon sesi.

## SAHNE 107 – Barfoed Testi

- sceneId: `food-barfoed`
- title: Barfoed Reaktifi
- learningObjective: Monosakkaritlerin Barfoed reaktifiyle analizini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Barfoed reaktifi monosakkaritlerin belirlenmesinde kullanılabilir. Uygun deney koşullarında monosakkarit içeren örnekte kırmızı renkli sonuç oluşur."

visualTransformation:
- initialState: Monosakkarit özütü.
- action: Barfoed reaktifi eklenir.
- finalState: Kırmızı sonuç.
- physicalMovement: Sıvı karışımı ve renk dönüşümü.
- educationalMeaning: Monosakkarit analizini göstermek.

cueBeats:
- "Barfoed reaktifi" → Reaktif.
- "monosakkaritlerin" → Monosakkarit.
- "kırmızı renkli sonuç" → Sonuç.

typography:
- Barfoed
- Monosakkarit: Kırmızı

soundDesign:
- Damla sesi.

## SAHNE 108 – Biüret Testi

- sceneId: `food-biuret`
- title: Biüret ve Protein
- learningObjective: Biüret testinin protein analizindeki görevini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Biüret reaktifi proteinlerdeki peptit bağlarının varlığını belirlemek için kullanılır. Protein içeren örnekte mor renk oluşur. Böylece besin örneğinde protein bulunduğu anlaşılabilir."

visualTransformation:
- initialState: Protein özütü.
- action: Biüret damlatılır.
- finalState: Mor renk.
- physicalMovement: Damlanın karışması ve renk değişimi.
- educationalMeaning: Protein analizini göstermek.

cueBeats:
- "Biüret reaktifi" → Biüret.
- "peptit bağlarının" → Protein zinciri.
- "mor renk oluşur" → Mor renk.
- "protein bulunduğu" → Pozitif sonuç.

typography:
- Biüret
- Protein: Mor

soundDesign:
- Damla sesi.

## SAHNE 109 – Nitrik Asit Testi

- sceneId: `food-nitric-acid`
- title: Nitrik Asit
- learningObjective: Nitrik asidin proteinlerle oluşturduğu renk değişimini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Nitrik asit bazı proteinlerle etkileştiğinde sarı renk oluşturabilir. Bu renk değişimi proteinlerin yapısında bulunan belirli amino asit kalıntılarıyla ilişkilidir."

visualTransformation:
- initialState: Protein örneği.
- action: Nitrik asit eklenir.
- finalState: Sarı renk oluşur.
- physicalMovement: Sıvı karışımı ve sarı renk dönüşümü.
- educationalMeaning: Nitrik asit reaksiyonunu göstermek.

cueBeats:
- "Nitrik asit" → Reaktif.
- "proteinlerle etkileştiğinde" → Protein.
- "sarı renk" → Renk dönüşümü.

typography:
- Nitrik asit
- Sarı

soundDesign:
- Kimyasal reaksiyon sesi.

## SAHNE 110 – Ninhidrin Testi

- sceneId: `food-ninhydrin`
- title: Ninhidrin
- learningObjective: Serbest amino asitlerin ninhidrinle belirlenmesini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Ninhidrin reaktifi serbest amino asitlerin belirlenmesinde kullanılır. Amino asitlerin çoğunda mor renk oluşabilir. Bazı amino asitlerde ise farklı renk sonuçları görülebilir."

visualTransformation:
- initialState: Amino asit içeren örnek.
- action: Ninhidrin eklenir.
- finalState: Mor renk oluşumu.
- physicalMovement: Reaktifin örneğe karışması.
- educationalMeaning: Amino asit analizini göstermek.

cueBeats:
- "Ninhidrin reaktifi" → Ninhidrin.
- "serbest amino asitlerin" → Amino asit.
- "mor renk oluşabilir" → Mor renk.
- "farklı renk sonuçları" → Renk varyasyonu.

typography:
- Ninhidrin
- Amino asit: Mor

soundDesign:
- Damla ve renk dönüşümü.

## SAHNE 111 – Diğer Protein Ayıraçları

- sceneId: `food-protein-indicators`
- title: Protein Analizinde Diğer Ayıraçlar
- learningObjective: Protein analizinde farklı indikatörlerin bulunduğunu öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Protein analizinde Coomassie mavisi G-250 gibi boyalar da kullanılabilir. Proteinlerle etkileşerek mavi renk oluşturabilir. Farklı analiz yöntemleri, protein varlığını farklı kimyasal tepkimeler üzerinden belirler."

visualTransformation:
- initialState: Protein örneği.
- action: Boya eklenir.
- finalState: Mavi renk oluşumu.
- physicalMovement: Boyanın proteinlere bağlanması ve renk değişimi.
- educationalMeaning: Alternatif protein analizini tanıtmak.

cueBeats:
- "Coomassie mavisi G-250" → Boya.
- "proteinlerle etkileşerek" → Protein.
- "mavi renk" → Sonuç.
- "farklı analiz yöntemleri" → Laboratuvar.

typography:
- Coomassie G-250
- Mavi

soundDesign:
- Renk değişimi sesi.

## SAHNE 112 – Lipitlerin Sudan Testi

- sceneId: `food-sudan`
- title: Sudan III ve Sudan IV
- learningObjective: Sudan boyalarının lipit analizindeki görevini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Sudan III, Sudan IV ve Sudan kırmızısı yağlarla etkileşerek kırmızı veya turuncu renk oluşturabilir. Yağ damlacıkları bu boyalarla belirginleşir ve lipit varlığı gözlemlenebilir."

visualTransformation:
- initialState: Yağ içeren besin özütü.
- action: Sudan boyası damlatılır.
- finalState: Yağ damlacıkları kırmızı-turuncu görünür.
- physicalMovement: Boyanın yağ fazına geçmesi ve damlacıkların belirginleşmesi.
- educationalMeaning: Lipit analizini göstermek.

cueBeats:
- "Sudan III" → Boya.
- "Sudan IV" → Boya.
- "yağlarla etkileşerek" → Yağ damlası.
- "kırmızı veya turuncu" → Renk değişimi.

typography:
- Sudan III / IV
- Kırmızı-turuncu

soundDesign:
- Damla ve renk dönüşümü.

## SAHNE 113 – Osmik Asit

- sceneId: `food-osmic-acid`
- title: Osmik Asit
- learningObjective: Doymamış yağ asitlerinin analizini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Osmik asit, doymamış yağ asitleriyle etkileştiğinde siyah veya koyu kahverengi renk oluşturabilir. Bu renk değişimi doymamış yağların belirlenmesinde kullanılabilir."

visualTransformation:
- initialState: Doymamış yağ içeren örnek.
- action: Osmik asit eklenir.
- finalState: Koyu renk oluşumu.
- physicalMovement: Reaktifin örnekle etkileşmesi.
- educationalMeaning: Doymamış yağ analizini göstermek.

cueBeats:
- "Osmik asit" → Reaktif.
- "doymamış yağ asitleriyle" → Çift bağ modeli.
- "siyah veya koyu kahverengi" → Renk değişimi.

typography:
- Osmik asit
- Siyah / Koyu kahverengi

soundDesign:
- Reaksiyon sesi.

## SAHNE 114 – Ayıraçları Birlikte Tanıyalım

- sceneId: `food-indicators-summary`
- title: Ayıraçların Özeti
- learningObjective: Temel ayıraçları ve pozitif sonuçlarını hatırlamak.
- archetype: `data-visualization`

narrationScript:

"Lugol nişastayı, Benedict ve Fehling indirgen şekerleri belirlemede kullanılır. Biüret protein varlığını, Sudan boyaları yağları gösterir. Her ayıraç, hedef molekülle etkileşerek kendine özgü bir sonuç oluşturur."

visualTransformation:
- initialState: Deney tüpleri sırayla açılır.
- action: Her ayıraç seslendirmede belirtilirken kendi tüpü ve rengi görünür.
- finalState: Ayıraçlar ve sonuçları düzenli biçimde karşılaştırılır.
- physicalMovement: Tüplerin sırayla öne gelmesi ve renk değişimleri.
- educationalMeaning: Deney sonuçlarını hatırlatmak.

cueBeats:
- "Lugol nişastayı" → Mavi-mor.
- "Benedict ve Fehling" → Kiremit kırmızısı.
- "Biüret protein" → Mor.
- "Sudan boyaları" → Kırmızı-turuncu.
- "kendine özgü bir sonuç" → Tüp sonuçları.

typography:
- Lugol: Nişasta
- Benedict: Şeker
- Biüret: Protein
- Sudan: Lipit

soundDesign:
- Her tüpte hafif vurgu.

---

# BÖLÜM 9 – DENEYSEL DÜŞÜNME VE KAZANIMLAR

## SAHNE 115 – Besin Analizi Deneyi Tasarlama

- sceneId: `food-experiment-design`
- title: Deney Tasarlayalım
- learningObjective: Besin analizi için deney tasarlama sürecini öğrenmek.
- archetype: `interface-simulation`

narrationScript:

"Bir besinin içeriğini araştırmak istiyorsak önce hangi molekülü aradığımıza karar veririz. Ardından uygun ayıracı seçer, besin örneğini hazırlar ve deney koşullarını belirleriz. Son olarak gözlemlediğimiz renk değişimini kaydederiz."

visualTransformation:
- initialState: Besin örneği ve laboratuvar malzemeleri.
- action: Deney tasarımı sıralı biçimde gerçekleşir.
- finalState: Hazırlanmış deney düzeneği.
- physicalMovement: Öğrenci araştırmacı elinin ayıraç seçmesi, tüp hazırlaması ve ölçüm yapması; yüz veya maskot kullanma.
- educationalMeaning: Deney tasarlama becerisini göstermek.

cueBeats:
- "hangi molekülü aradığımıza" → Hedef molekül.
- "uygun ayıracı seçer" → Ayıraç seçimi.
- "besin örneğini hazırlar" → Tüp.
- "renk değişimini kaydederiz" → Sonuç kaydı.

typography:
- Hedef
- Ayıraç
- Deney
- Gözlem

soundDesign:
- Laboratuvar ortamı.

## SAHNE 116 – Deney Sonuçlarını Doğrulama

- sceneId: `food-result-validation`
- title: Sonuçları Doğrulama
- learningObjective: Bilimsel sonuçların doğrulanmasını öğrenmek.
- archetype: `knowledge-challenge`

narrationScript:

"Bir deney sonucunu değerlendirirken yalnızca renk değişimine bakmak yeterli olmayabilir. Kullanılan ayıracın doğru seçildiğinden, deney koşullarının uygun olduğundan ve gözlemin güvenilir biçimde kaydedildiğinden emin olmalıyız."

visualTransformation:
- initialState: Deney sonucu.
- action: Kontrol örneği ve deney örneği karşılaştırılır.
- finalState: Doğrulanmış sonuç kaydedilir.
- physicalMovement: Tüplerin karşılaştırılması ve sonuçların kontrol edilmesi.
- educationalMeaning: Bilimsel doğrulama sürecini öğretmek.

cueBeats:
- "renk değişimine" → Renk.
- "doğru seçildiğinden" → Ayıraç.
- "deney koşullarının" → Deney düzeneği.
- "güvenilir biçimde kaydedildiğinden" → Kayıt.

typography:
- Gözlem
- Kontrol
- Doğrulama

soundDesign:
- Kontrol geçişi.

## SAHNE 117 – Enzim Deneyi Tasarlama

- sceneId: `enzyme-experiment-design`
- title: Enzim Deneyi
- learningObjective: pH ve sıcaklık etkisini inceleyen deney tasarlamak.
- archetype: `interface-simulation`

narrationScript:

"Enzim aktivitesini incelemek için önce araştırma sorumuzu belirleriz. Örneğin sıcaklığın katalaz aktivitesine etkisini araştırabiliriz. Deney tüplerinde enzim ve substrat miktarını aynı tutup yalnızca sıcaklığı değiştirebiliriz."

visualTransformation:
- initialState: Üç deney tüpü.
- action: Tüplerde aynı enzim ve substrat miktarı hazırlanır.
- finalState: Farklı sıcaklıklara ayarlanmış deney düzeneği.
- physicalMovement: Pipetleme ve sıcaklık ayarı.
- educationalMeaning: Kontrollü deney tasarımını öğretmek.

cueBeats:
- "araştırma sorumuzu" → Soru.
- "katalaz aktivitesine etkisini" → Katalaz.
- "aynı tutup" → Eşit miktarlar.
- "sıcaklığı değiştirebiliriz" → Sıcaklık ayarı.

typography:
- Kontrollü deney
- Değişken: Sıcaklık

soundDesign:
- Laboratuvar sesleri.

## SAHNE 118 – Enzim Aktivitesini Ölçme

- sceneId: `enzyme-experiment-measurement`
- title: Aktiviteyi Ölçelim
- learningObjective: Enzim aktivitesinin ölçümünü ve analizini öğrenmek.
- archetype: `data-visualization`

narrationScript:

"Katalaz aktivitesi, oluşan oksijen miktarı veya kabarcık çıkış hızı gibi ölçütlerle değerlendirilebilir. Deney sonuçlarını karşılaştırdığımızda hangi koşulda enzimin daha aktif çalıştığını belirleyebiliriz."

visualTransformation:
- initialState: Farklı deney tüpleri.
- action: Kabarcıklar ve gaz hacimleri ölçülür.
- finalState: Ölçüm grafiği oluşturulur.
- physicalMovement: Gaz kabarcıklarının yükselmesi, ölçüm göstergesinin ilerlemesi ve grafik çizilmesi.
- educationalMeaning: Deney sonucunu nicel değerlendirmek.

cueBeats:
- "oksijen miktarı" → Gaz hacmi.
- "kabarcık çıkış hızı" → Kabarcıklar.
- "Deney sonuçlarını karşılaştırdığımızda" → Grafik.
- "daha aktif çalıştığını" → En yüksek aktivite.

typography:
- Oksijen
- Kabarcık hızı
- Aktivite

soundDesign:
- Kabarcık sesi.
- Ölçüm sinyali.

---

# BÖLÜM 10 – GENEL SENTEZ VE KAPANIŞ

## SAHNE 119 – Organik Moleküllerin Büyük Özeti

- sceneId: `organic-final-summary`
- title: Yaşamın Molekülleri
- learningObjective: Organik moleküllerin görevlerini bütüncül biçimde değerlendirmek.
- archetype: `spatial-transformation`

narrationScript:

"Artık hücrenin temel organik moleküllerini tanıyoruz. Karbohidratlar öncelikli enerji kaynağıdır. Lipitler enerji depolar ve hücre zarına katılır. Proteinler yapı ve işlev üstlenir. Enzimler reaksiyonları hızlandırır. Nükleik asitler genetik bilgiyi taşır. Vitaminler metabolizmayı düzenlemeye yardımcı olur."

visualTransformation:
- initialState: Hücre.
- action: Molekül grupları görevlerine göre hücre içinde sırayla belirir.
- finalState: Altı molekül grubunun hücreyle ilişkisi tamamlanır.
- physicalMovement: Moleküllerin ilgili hücresel alanlara hareket etmesi.
- educationalMeaning: Konunun ana kavramlarını bütünleştirmek.

cueBeats:
- "Karbohidratlar" → Glikoz.
- "Lipitler" → Trigliserit ve fosfolipit.
- "Proteinler" → Protein modeli.
- "Enzimler" → Reaksiyon.
- "Nükleik asitler" → DNA.
- "Vitaminler" → Vitamin molekülü.

typography:
- Enerji
- Depo
- Yapı
- Kataliz
- Genetik bilgi
- Düzenleme

soundDesign:
- Sakin, bütünleştirici müzik.

## SAHNE 120 – Uzun Süreli Açlıkta Enerji Kullanımı

- sceneId: `organic-final-starvation`
- title: Enerji Kaynaklarının Kullanımı
- learningObjective: Karbohidrat, lipit ve proteinlerin enerji kullanımındaki sırasını yorumlamak.
- archetype: `knowledge-challenge`

narrationScript:

"Şimdi son bir düşünce sorusu. İnsan vücudu uzun süreli açlıkta enerji elde etmek için neden önce karbohidratları, ardından lipitleri ve en son proteinleri kullanma eğilimindedir? Karbohidratlar hızlı kullanılabilen enerji kaynağıdır. Lipitler uzun süreli enerji deposudur. Proteinler ise öncelikle hücresel yapı ve işlevlerde kullanılmak üzere korunur. Bu nedenle proteinlerin yoğun biçimde enerji için parçalanması vücudun yapısal ve işlevsel bütünlüğünü tehlikeye atabilir."

narrationSegments:
1. "Şimdi son bir düşünce sorusu."
2. "İnsan vücudu uzun süreli açlıkta enerji elde etmek için neden önce karbohidratları, ardından lipitleri ve en son proteinleri kullanma eğilimindedir?"
3. pauseAfterSec: 4.
4. "Karbohidratlar hızlı kullanılabilen enerji kaynağıdır."
5. "Lipitler uzun süreli enerji deposudur."
6. "Proteinler ise öncelikle hücresel yapı ve işlevlerde kullanılmak üzere korunur."
7. "Bu nedenle proteinlerin yoğun biçimde enerji için parçalanması vücudun yapısal ve işlevsel bütünlüğünü tehlikeye atabilir."

visualTransformation:
- initialState: Hücre ve üç organik molekül grubu.
- action: Önce karbohidrat, ardından lipit, son olarak protein kullanımını gösteren sıralı metabolik akış.
- finalState: Üç molekül grubunun farklı biyolojik öncelikleri görünür.
- physicalMovement: Moleküllerin sırayla enerji üretim yoluna yönelmesi; proteinlerin yapısal görevlerinin ayrıca korunması.
- educationalMeaning: Enerji kaynaklarının kullanım sırasını biyolojik işlevlerle ilişkilendirmek.

cueBeats:
- "neden önce karbohidratları" → Glikoz.
- "ardından lipitleri" → Trigliserit.
- "en son proteinleri" → Protein.
- "hızlı kullanılabilen enerji kaynağıdır" → Glikoz.
- "uzun süreli enerji deposudur" → Lipit deposu.
- "yapı ve işlevlerde" → Protein.
- "bütünlüğünü tehlikeye atabilir" → Hücre yapısının vurgulanması.

typography:
- Karbohidrat
- Lipit
- Protein
- Enerji ve yapı dengesi

soundDesign:
- Düşünme sorusunda müzik azalır.
- Dört saniyelik sessizlik.
- Cevapta yumuşak ve ciddi müzik.
- Son cümlede müzik yavaşça kapanır.

---

# 6. EK KALİTE VE BİLİMSEL DOĞRULUK KONTROLLERİ

Kodlama ajanı aşağıdaki hususları ayrıca kontrol etmelidir.

## Kimyasal doğruluk

1. Dehidrasyonda su açığa çıkmalıdır.
2. Hidrolizde su kullanılmalıdır.
3. Lipitler polimer olarak gösterilmemelidir.
4. Trigliserit bir gliserol ve üç yağ asidinden oluşmalıdır.
5. Trigliserit sentezinde üç ester bağı ve üç su oluşmalıdır.
6. Fosfolipit iki yağ asidi ve bir fosfat grubu içermelidir.
7. Protein sentezinde amino asitler peptit bağıyla birleşmelidir.
8. Denatürasyonda birincil amino asit dizisinin korunduğu belirtilmelidir.
9. Enzim aktivasyon enerjisini düşürmeli ancak net reaksiyon serbest enerjisini değiştirmemelidir.
10. DNA'da A-T arasında iki, G-C arasında üç hidrojen bağı bulunmalıdır.
11. DNA'da timin, RNA'da urasil bulunmalıdır.
12. Vitaminler enerji kaynağı olarak gösterilmemelidir.

## Animasyon doğruluğu

- Atomlar sebepsiz yere kaybolmamalıdır.
- Kimyasal reaksiyonlarda atom korunumu sağlanmalıdır.
- Fosfolipit baş ve kuyrukları doğru yönlendirilmelidir.
- Protein katlanması rastgele değil, belirgin bir yapısal dönüşümle gösterilmelidir.
- DNA çift sarmalı ve RNA tek ipliği doğru gösterilmelidir.
- Reaksiyon grafikleri bilimsel açıdan tutarlı olmalıdır.
- Deney tüplerinde ayıraçların renkleri doğru olmalıdır.
- Katalaz deneyinde oksijen kabarcıkları reaksiyonla eş zamanlı oluşmalıdır.

## Bilimsel dikkat notları

Konu anlatımındaki bilgileri esas al ancak görselleştirmede bilimsel açıdan yanıltıcı bir ifade kullanma.

Özellikle:

- Dehidrasyon ve hidroliz reaksiyonlarını birbirine karıştırma.
- Denatürasyon ve renatürasyonu bütün proteinler için geri dönüşümlü gibi gösterme.
- Hidrojenasyonun bütün doymamış yağları otomatik olarak tamamen sağlıklı veya zararsız hâle getirdiği izlenimini oluşturma.
- Selülozun insanlar tarafından sindirilebildiğini gösterme.
- Vitaminlerin enerji ürettiğini iddia etme.
- Enzimlerin reaksiyonun denge konumunu değiştirdiği izlenimini oluşturma.
- pH ve sıcaklık için bütün enzimlerde aynı optimum değerin geçerli olduğunu gösterme.
- Benedict ve Fehling testlerinde ısıtma koşulunu atlama.
- Ayıraçların oluşturduğu renkleri birbirine karıştırma.

Önemli: Konu anlatımında verilen deneysel ayıraç bilgilerini aynen kontrol et. Özellikle protein analizinde Fehling çözeltisiyle ilişkilendirilen menekşe renk ifadesini bilimsel olarak doğrulamadan sahneye koyma. Standart Fehling testi indirgen şekerleri belirlemek içindir; protein testi olarak kullanılmamalıdır. Bu tür tutarsızlıkları sahne planına taşımak yerine düzelt ve yalnızca doğrulanmış bilgiyi kullan.

---

# 7. SESLENDİRME VE ZAMANLAMA KURALLARI

Her sahnede:

- `narrationScript` doğal Türkçe olmalıdır.
- `narrationSegments` cümle cümle ayrılmalıdır.
- `cueBeats` ifadeleri seslendirmeyle birebir eşleşmelidir.
- Her önemli görsel olayın seslendirmede karşılığı bulunmalıdır.
- Görsel olaylar seslendirmeden önce tamamlanmamalıdır.
- Birden fazla öğe varsa seslendirildikçe sırayla görünmelidir.
- Düşünme sorularında cevap hemen verilmemelidir.
- Öğrencinin düşünmesi için 2–4 saniye bırakılmalıdır.
- Seslendirme metni ekrandaki metnin birebir okunması şeklinde olmamalıdır.
- Gereksiz uzun cümleler kullanılmamalıdır.
- Öğrenci seviyesine uygun öğretmen dili kullanılmalıdır.

## İlk kare kuralı

Her sahnede:

- Ana görsel `t=0` anında tam net olmalıdır.
- İlk kare boş ekran olmamalıdır.
- İlk karede en az bir anlamlı görsel bulunmalıdır.
- Ana kavram ilk karede tanınabilir olmalıdır.
- İkincil bilgiler yalnızca seslendirme sırası geldiğinde görünmelidir.
- `before-after` sahnelerinde karşılaştırma amacıyla sağ tarafta soluk önizleme kullanılabilir.

---

# 8. SON KONTROL VE TESLİMAT

Kodlama ajanı çalışmasını tamamlamadan önce:

1. Bütün sahnelerin sisteme kaydedildiğini kontrol et.
2. Her sahnenin `SceneRegistry` eşleşmesini kontrol et.
3. `narrationScript` ve `narrationSegments` tutarlılığını kontrol et.
4. Her `cueBeats.phrase` ifadesinin seslendirmede bulunduğunu doğrula.
5. Görsel ve ses senkronizasyonunu `timeline.ts` üzerinden doğrula.
6. İlk kare doluluğunu kontrol et.
7. Görsel kaynakların doğru sahnelerde kullanıldığını kontrol et.
8. Mobil görünümde taşma ve okunabilirlik sorunlarını kontrol et.
9. Bilimsel formüllerin doğru yazıldığını kontrol et.
10. Bütün sahnelerin önizlemede açıldığını doğrula.
11. Teknik doğrulama komutlarını çalıştır.

Son teslimatta aşağıdaki bilgileri raporla:

- Oluşturulan sahne sayısı.
- İndirilen Wikimedia Commons görselleri.
- Oluşturulan veya güncellenen dosyalar.
- Tamamlanan animasyonlar.
- Ses senkronizasyonunun durumu.
- Çalıştırılan doğrulama komutlarının sonuçları.
- Varsa çözülemeyen hatalar.

**Nihai hedef:** 9. sınıf öğrencisinin organik molekülleri yalnızca dinleyerek değil, moleküllerin oluşumunu, parçalanmasını, etkileşimlerini ve biyolojik görevlerini hareketli bilimsel animasyonlarla görerek öğrenebileceği, Ders Takip kalitesinde profesyonel bir eğitim videosu önizlemesi oluşturmak.