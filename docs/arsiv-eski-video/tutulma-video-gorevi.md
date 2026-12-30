# PROJE: DERS TAKİP – AI EĞİTİM ANİMASYONU STÜDYOSU

Sen deneyimli bir Full-Stack geliştirici, astronomi görselleştirme uzmanı, bilimsel animasyon tasarımcısı ve eğitim teknolojileri uzmanısın.

Görevin, Ders Takip platformu için yapay zekâ destekli, seslendirme ile senkronize çalışan profesyonel eğitim animasyonları üreten sistemde yeni bir ders projesi hazırlamaktır.

Bu çalışma mevcut Ders Takip AI Video Studio altyapısını kullanarak gerçekleştirilecek.

**Bu görevde yeni bir video stüdyosu oluşturmayacaksın. Mevcut animasyon motorunu ve sahne altyapısını kullanarak aşağıdaki konu için profesyonel bir eğitim videosu üreteceksin.**

Projenin temel amacı, 6. sınıf öğrencisinin Güneş ve Ay tutulmalarını yalnızca ezberlemesini değil, bu olayların uzaydaki fiziksel oluşumunu hareketli ve görsel olarak anlamasını sağlamaktır.

Video, profesyonel bilim ve eğitim kanallarının görsel kalitesinde olmalıdır.

---

# 0. ÇALIŞMA EVRELERİ VE GENEL KURALLAR

Bu görev büyük olduğu için aşağıdaki evrelerle ilerle. Evreler arasında onay bekleme; işi kesintisiz olarak Evre 3'ün sonuna kadar götür. Yalnızca MP4 render için onay beklenir.

- **Evre 0 – İnceleme ve plan:** Mevcut mimariyi ve kaynak sayfayı incele. Kısa bir mimari rapor ve sahne planı (JSON) hazırla. Rapor bir sonuç değil, çalışmanın ilk adımıdır; hemen Evre 1'e geç.
- **Evre 1 – Temel doğrulama:** Önce Sahne 2 (Güneş tutulması) için 3D görselleştirmeyi, Gemini ile seslendirmeyi ve senkronizasyonu çalışır hale getir. Bu, 3D render, ses ve senkron hattının doğru çalıştığını erken görmek içindir. Çalıştığını doğruladıktan sonra durmadan Evre 2'ye geç.
- **Evre 2 – Kalan sahneler:** Kalan sahneleri üret, seslendir, senkronize et ve tam video önizlemesini hazırla.
- **Evre 3 – Kalite kontrolü ve teslim:** Bölüm 9'daki kalite kontrolünü yap, önizleme URL'sini sun ve kullanıcının onayını bekle.
- **Evre 4 – MP4 render:** Yalnızca açık kullanıcı onayından sonra.

## 0.1 Özerklik ve risk kuralları (zorunlu)

Amaç, her küçük engelde durmadan işi sonuna kadar götürmektir. Bu yüzden:

**Sormadan, kendin yap:**

- Eksik paketleri kur. Remotion paketleri (`@remotion/*`) mutlaka `remotion` ile birebir aynı sürümde ve `--save-exact` ile kurulmalı (`npx remotion versions` ile doğrula). `three`, `@react-three/fiber`, `@types/three` gibi gerekli diğer paketleri de kurabilirsin; her yeni bağımlılığı gerekçesiyle rapora yaz.
- Peer dependency uyarısı çıkarsa `--force` veya `--legacy-peer-deps` ile geçiştirme; önce uyumlu sürümü bul ve kur. Çözemezsen hata mesajını ve denediklerini yaz, ancak başka yoldan devam et.
- Yeni dosya, klasör, bileşen, test, script ve route oluştur. Kendi eklediğin dosyaları düzenle.
- Komut çalıştır: type-check, test, build, dev server, `remotion still`, ffprobe, tarayıcı otomasyonu.
- Bir komut veya yaklaşım hata verirse hatanın tamamını oku, nedenini araştır, alternatif bir çözüm dene ve ilerle. "Yapamadım" demeden önce en az iki farklı yöntem dene.
- Küçük belirsizliklerde (isimlendirme, klasör yeri, parametre seçimi, doku/malzeme tercihi) en makul varsayımı yap, rapora yaz ve devam et. Soru sorma.
- Yaptığın işi, bekleme veya ilerleme açıklaması yazarak değil, sonucu ve doğrulama çıktısını raporlayarak anlat. İnceleme sonucunu yazıp turu bitirme; incelemeden hemen sonra uygulamaya geç.
- Proje talimat dosyalarının (ör. AGENTS.md) okumanı istediği hafıza notlarını ve yol haritasını bir kez oku, kısa not al ve ilerle; her turda yeniden okuma.
- Gerçekten çalıştıramadığın bir şeyi (3D render, ses üretimi, still) basit bir çözümle sessizce değiştirme. Değiştirmek zorundaysan bunu raporda açıkça yaz.

**Yalnızca şu durumlarda dur ve kullanıcıya sor (yüksek riskli işlemler):**

- Var olan proje dosyalarını silmek, toplu taşımak veya geri alınamaz biçimde üzerine yazmak (kendi oluşturduğun dosyalar hariç).
- Kullanıcının mevcut, commit edilmemiş değişikliklerini geri almak veya kaybettirmek (`git reset --hard`, `git checkout -- .`, `git clean`, `git stash drop` gibi). Bu değişikliklere hiç dokunma.
- Veritabanı verisini veya depolanmış içerikleri silmek ya da değiştirmek; canlı/üretim ortamına deploy etmek.
- Mevcut çalışan özellikleri bozacak büyük mimari değişiklikler (ör. SceneRegistry'nin yapısını yeniden yazmak).
- `.env.local` dosyasını değiştirmek, içeriğini yazdırmak veya API anahtarını herhangi bir yere kopyalamak.
- Ücretli veya kota harcayan işlemleri toplu çalıştırmak (ör. çok sayıda Gemini ses isteğini döngüye sokmak). Tek sahne için ses üretmek serbesttir.
- Onay verilmeden MP4 render başlatmak (Bölüm 9, Aşama 5).

Yüksek riskli bir işlem gerekirse yalnızca o işi bekleterek kullanıcıya sor; bunun dışındaki işlere devam et.

## 0.2 Mevcut durum (başlangıçta doğrula)

Bu bilgiler görev yazıldığı sırada geçerliydi; çalışmaya başlarken kısaca doğrula, değişmişse güncel hâli esas al:

- Mevcut `SolarSystemScene` yalnızca gezegen yörüngelerini gösterir; tutulma animasyonu yoktur.
- Daha önce bir SVG tabanlı tutulma bileşeni eklendi ve `SolarEclipseSchematic` adıyla SceneRegistry/renderer'a kaydedildi. Şematik sahneler için koru; silme.
- Gerçekçi 3D sahne için `SolarEclipseScene3D` yazılacak (`ThreeCanvas` ile).
- Kurulu olan Remotion sürümü 4.0.549'dur. `@remotion/three`, `@remotion/cli`, `three` ve `@react-three/fiber` kuruludur; başlangıçta `npx remotion versions` ve `npm ls` ile doğrula, eksik varsa Bölüm 0.1'e göre kur.
- Çalışma alanında kullanıcının önceden yaptığı, commit edilmemiş değişiklikler vardır. Onlara dokunma, yeni işlerini ayrı dosyalarda yap.
- Render, mevcut yapıda `@remotion/renderer` ile yapılır; `remotion still` için `@remotion/cli` gerekir.

**Genel kurallar:**

- Mevcut mimarideki bir bileşenin (örneğin SceneRegistry, SceneLibraryModels, SmartSceneSelector, senkronizasyon motoru, timeline sistemi, render worker) adı bu promptta geçiyor diye var olduğunu varsayma. Bulamazsan uydurma; bulamadığını rapora yaz ve en yakın mevcut karşılığını belirt.
- Hangi işi yapıp yapmadığını gerçek duruma göre raporla. Yapılmamış testi yapılmış gibi gösterme.
- `.env.local` dosyasının içeriğini hiçbir zaman ekrana, loga veya rapora yazdırma.

---

# 1. ÖRNEK İÇERİK VE KAYNAK

Prototip şu Ders Takip sayfası için hazırlanacak:

https://www.derstakip.net/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari

Öncelikle bu sayfayı ayrıntılı olarak incele.

Sayfadaki konu anlatımını, kazanımları, bölüm sıralamasını, örnekleri ve bilimsel bilgileri esas al.

**Konu:** 6. Sınıf Fen Bilimleri – Güneş ve Ay Tutulmaları

**Ünite:** Güneş Sistemi ve Tutulmalar

**Kazanımlar:**

- FB.6.1.3 – Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme.
- FB.6.1.4 – Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme.

Kazanım kodlarını ve ifadelerini sitedeki sayfayla karşılaştır; fark varsa sayfadakini esas al ve raporda belirt. Aynı şekilde bilim insanı adlarının yazımını (Fergani, Bettânî; kaynaklarda Battânî olarak da geçer) sayfadaki yazımla eşleştir.

Kazanımların altındaki süreç bileşenlerini de incele ve anlatımı bunlarla ilişkilendir.

## Konu bölümleri

1. Güneş Tutulması
2. Ay Tutulması
3. Tutulma Modelleri ve Astronomi Çalışmaları
4. Konu Özeti

## İçerikte işlenecek bilimsel bilgiler

### Güneş tutulması

- Güneş, Ay ve Dünya'nın konumları.
- Güneş ile Dünya arasına Ay'ın girmesi.
- Güneş tutulmasının oluşum mekanizması.
- Ay'ın gölgesinin Dünya üzerine düşmesi.
- Tutulmanın Dünya üzerinde sınırlı bir bölgede gözlemlenebilmesi.
- Güneş tutulmasının gündüz gerçekleşmesi.
- Yeni ay evresiyle ilişkisi.
- Her yeni ay evresinde Güneş tutulmasının gerçekleşmemesi.
- Ay'ın Güneş ile Dünya arasındaki konumu.
- Güneş tutulmasını güvenli gözlemleme yöntemleri.
- Tutulma türleri: tam, kısmi ve halka şeklinde (umbra, penumbra ve Ay'ın Dünya'dan uzaklığı ile ilişkisi).

### Ay tutulması

- Güneş, Dünya ve Ay'ın konumları.
- Dünya'nın Güneş ile Ay arasına girmesi.
- Dünya'nın gölgesinin Ay üzerine düşmesi.
- Ay'ın parlak görünümünü kaybetmesi; tam tutulmada Ay'ın tamamen kaybolmayıp Dünya atmosferinde kırılan ışık nedeniyle kızıl/bakır renkte görünmesi.
- Ay tutulmasının gece gözlemlenmesi.
- Dolunay evresiyle ilişkisi.
- Her dolunay evresinde Ay tutulmasının gerçekleşmemesi.
- Ay tutulmasının Güneş tutulmasına göre daha geniş bir bölgeden gözlemlenebilmesi.
- İki tutulmanın gerçekleşme ve gözlem süreleri arasındaki farklar.

### Tutulma modelleri

- Güneş, Dünya ve Ay'ın küresel modellerle temsil edilmesi.
- Gök cisimlerinin büyüklüklerinin karşılaştırılması.
- Güneş tutulması modelinin oluşturulması.
- Ay tutulması modelinin oluşturulması.
- Hatalı modellerin tespit edilmesi ve düzeltilmesi.

### Tarihsel astronomi çalışmaları

- Fergani'nin Güneş ve Ay tutulmalarının zamanlarını belirlemeye yönelik çalışmaları.
- Bettânî'nin Güneş tutulmasının halka şeklinde gerçekleşebileceğine ilişkin hesaplamaları.
- Bettânî'nin Ay ve gezegenlerin yörünge hesaplamalarına katkıları.

Bilimsel doğruluk konusunda taviz verme.

Özellikle gök cisimlerinin sıralaması, gölge geometrisi, yörünge hareketleri ve tutulma oluşumunu görselleştirirken fiziksel doğruluğu koru.

---

# 2. EN ÖNEMLİ TASARIM İLKESİ: GERÇEKÇİ UZAY GÖRSELLEŞTİRMESİ

Bu konu, ışığın yansıması gibi düzlem üzerinde gösterilen fiziksel olaylardan farklıdır.

Burada üç boyutlu bir uzay ortamı ve astronomik olayların görsel olarak modellenmesi gerekiyor.

Bu nedenle sahneleri basit eğitim şemalarına indirgeme.

İhtiyaca göre şu görsel yaklaşımları kullan:

- Gerçekçi Güneş, Dünya ve Ay modelleri.
- Üç boyutlu uzay perspektifi.
- Dünya'nın küresel yüzeyi.
- Ay'ın Dünya çevresindeki yörüngesi.
- Güneş ışınlarının uzaydaki doğrusal ilerleyişi.
- Gök cisimlerinin oluşturduğu gölgeler.
- Kamera yaklaşma, uzaklaşma ve yörünge hareketleri.
- Uzaydan Dünya'ya geçiş.
- Dünya yüzeyindeki gözlem alanlarının görselleştirilmesi.
- Kesit ve yakınlaştırma animasyonları.

Görseller bilimsel belgesel kalitesinde olmalı.

Çocukça çizgi film, oyuncak gezegenler veya basit PowerPoint animasyonları istemiyorum.

Ancak hedef kitlenin 6. sınıf öğrencileri olduğunu unutma. Görseller gerçekçi olsa bile anlatım anlaşılır kalmalı.

**Önemli:** Gök cisimlerinin gerçek boyutları ve aralarındaki uzaklıklar aynı ölçekte gösterilemeyeceği için ölçekli olmayan modeller gerektiğinde ekranda açıkça "şematik, ölçekli değil" notuyla belirtilmeli. Gerçekçi görünüm uğruna bilimsel oranlar yanlışmış gibi sunulmamalı. Bu not özellikle gök cisimlerinin boyut/uzaklık oranları ve Ay'ın yörünge eğikliği (gerçekte yaklaşık 5°, abartılı çizilecektir) için zorunludur.

---

# 3. SAHNE TASARIMI VE ANİMASYONLAR

Her sahne kendi içinde bir tasarım ürünü olmalı.

Tek bir görselin üzerine birkaç yazı ekleyerek sahne oluşturma.

Kamera, nesneler, hareketler, ışık, gölge ve açıklamalar birlikte çalışmalı.

Aşağıdaki sahneler temel tasarım gereksinimleridir. Mevcut sahne kütüphanesini inceleyerek en uygun bileşenleri kullan. Gerektiğinde yeni ve tekrar kullanılabilir sahne bileşenleri geliştir.

## SAHNE 1 – Uzayda Üç Gök Cismi

Bu bölümde gerçekçi bir uzay ortamı oluştur.

- Güneş, Dünya ve Ay'ı göster.
- Güneş'i gerçekçi ışık kaynağı olarak modelle.
- Dünya'yı kıtaları ve atmosferi görülebilen üç boyutlu bir küre olarak göster.
- Ay'ı yüzey detaylarıyla birlikte göster.
- Kamera önce geniş uzay görüntüsünü sunsun.
- Ardından Dünya'ya yaklaşsın.
- Dünya'nın çevresindeki Ay hareketini görselleştir.
- Güneş ışığının Dünya ve Ay üzerine gelişini göster.

Sahne, öğrencinin üç gök cismini tanımasını sağlamalı.

## SAHNE 2 – Güneş Tutulmasının Oluşumu

Bu sahne gerçek bir astronomi belgeselinin ana sahnesi kalitesinde hazırlanmalı.

- Güneş, Ay ve Dünya aynı doğrultuda gösterilsin.
- Ay, Güneş ile Dünya arasına girsin.
- Kamera uzay perspektifinden bu sıralamayı göstersin.
- Güneş ışınları Ay'a doğru ilerlesin.
- Ay'ın Güneş ışığını engellemesi görselleştirilsin.
- Ay'ın arkasında gölge konisi oluşsun.
- Bu gölgenin Dünya yüzeyine ulaştığı gösterilsin.
- Dünya'nın yalnızca sınırlı bir bölgesinde tutulmanın gözlemlenebildiği açıklansın.

Özellikle gölge oluşumu gerçekçi olmalı.

Ay'ın gölgesini Dünya'nın tamamını kaplayan büyük bir karanlık alan şeklinde gösterme.

Kamera önce üç gök cismini birlikte göstersin, ardından Ay'ın gölgesine yaklaşarak Dünya yüzeyine geçsin.

## SAHNE 3 – Güneş Tutulmasının Dünya Üzerindeki Etkisi ve Tutulma Türleri

Bu sahnede kamera uzaydan Dünya'ya yaklaşsın.

- Dünya'nın aydınlık tarafını göster.
- Ay'ın gölgesinin Dünya yüzeyindeki sınırlı bölgesini görselleştir.
- Gölge alanının Dünya üzerindeki hareketini göster.
- Gölgenin bulunduğu bölgede Güneş'in görünümünün değişmesini anlat.
- Tutulmanın yalnızca belirli bir gözlem alanından izlenebildiğini açıkla.

Tam Güneş tutulması sırasında Güneş'in ışık kaynağının Ay tarafından örtülmesini bilimsel olarak doğru biçimde göster.

Gölgenin Dünya üzerindeki hareketi ve gözlem alanı anlaşılır olmalı.

**Tutulma türleri (sahnenin devamı):** Gölgenin iki bölgesini (umbra: tam gölge, penumbra: yarı gölge) göster. Umbra'nın içinde kalan gözlemcinin tam, penumbra'da kalan gözlemcinin kısmi tutulma gördüğünü açıkla. Ay Dünya'ya daha uzakken görünür çapının Güneş'ten küçük kalması nedeniyle halka şeklinde tutulma oluşabildiğini göster. Bu bilgi Sahne 9'daki Bettânî anlatımının temelini oluşturur.

**Güvenli gözlem:** Güneş tutulmasının çıplak gözle, güneş gözlüğüyle veya sıradan filtrelerle izlenmemesi gerektiğini; uygun tutulma gözlüğü gibi güvenli yöntemlerin kullanılması gerektiğini açıkça belirt. Güvenli yöntemleri sayfadaki anlatıma göre ekle.

## SAHNE 4 – Yeni Ay Evresi ve Güneş Tutulması

- Ay'ın yeni ay evresindeki konumunu göster.
- Güneş, Ay ve Dünya'nın sıralanışını açıkla.
- Yeni ay evresinde Ay'ın Güneş ile Dünya arasında bulunduğunu göster.
- Bu konumun Güneş tutulmasıyla ilişkisini anlat.

Ardından Ay'ın her yeni ay evresinde neden Güneş tutulması oluşmadığını basit bir modelle açıkla.

Ay'ın yörüngesinin Dünya'nın Güneş çevresindeki yörünge düzlemiyle aynı düzlemde olmadığını, hafif eğimli olduğunu göster.

Bu nedenle her yeni ayda üç gök cisminin gerekli hizalanmayı gerçekleştirmediğini anlaşılır şekilde görselleştir.

Eğiklik gerçek ölçekte görünmeyeceği için abartılı çizilecektir; ekranda "şematik, ölçekli değil" notu bulunmalı.

Bu sahne özellikle kavram yanılgısını önlemeli.

## SAHNE 5 – Ay Tutulmasının Oluşumu

Bu sahne Güneş tutulması sahnesinin görsel kalitesini korumalı ancak farklı fiziksel olayı göstermeli.

- Güneş, Dünya ve Ay'ı aynı doğrultuda göster.
- Dünya, Güneş ile Ay arasına girsin.
- Güneş ışınlarının Dünya tarafından engellenmesini göster.
- Dünya'nın arkasında gölge konisi oluşsun.
- Ay'ın bu gölge bölgesine girişi hareketli olarak gösterilsin.
- Ay'ın parlak görünümündeki değişimi göster: Ay tamamen kaybolmaz; Dünya atmosferinde kırılan ışık nedeniyle kızıl/bakır bir renge döner.

Kamera önce üç gök cismini birlikte göstersin.

Ardından Dünya'nın gölgesine yaklaşsın ve Ay'ın bu bölgedeki konumunu göstersin.

Ay'ın gölgede kalması görsel olarak açıkça anlaşılmalı.

## SAHNE 6 – Dolunay Evresi ve Ay Tutulması

- Ay'ın dolunay evresini göster.
- Güneş, Dünya ve Ay'ın sıralanışını göster.
- Dünya'nın ortada bulunduğunu vurgula.
- Dolunay evresinin Ay tutulmasıyla ilişkisini açıkla.
- Her dolunayda neden Ay tutulması gerçekleşmediğini yörünge eğikliğiyle açıkla (abartılı çizim notuyla).

Öğrenci yeni ay ve dolunay evrelerini karıştırmamalı.

Gerekirse iki ayrı kamera görünümü kullanarak karşılaştır.

## SAHNE 7 – Güneş Tutulması ve Ay Tutulmasının Karşılaştırılması

Bu sahne iki olayı görsel olarak karşılaştırmalı.

Ekranı iki ayrı alana böl.

SOL: Güneş Tutulması

- Güneş – Ay – Dünya.
- Ay'ın gölgesi Dünya'ya düşer.
- Gündüz gerçekleşir.
- Dar bir bölgede gözlemlenir.
- Gözlem süresi kısadır (kaynak sayfadaki bilgiye göre ifade et).

SAĞ: Ay Tutulması

- Güneş – Dünya – Ay.
- Dünya'nın gölgesi Ay'a düşer.
- Gece gözlemlenir.
- Daha geniş bir bölgeden izlenebilir.
- Gözlem süresi daha uzundur (kaynak sayfadaki bilgiye göre ifade et).

Karşılaştırma sırasında her iki olayın animasyonu eş zamanlı çalışabilsin.

Öğrenci iki olayın temel farkını tek bakışta anlayabilmeli.

## SAHNE 8 – Tutulma Modellerinin Oluşturulması

Bu sahnede gerçek fiziksel nesnelerle hazırlanmış bir eğitim modeli oluştur.

- Büyük küre Güneş'i temsil etsin.
- Orta büyüklükteki küre Dünya'yı temsil etsin.
- Küçük küre Ay'ı temsil etsin.
- Kamera modellerin boyut farkını göstersin.
- Güneş tutulması için doğru sıralama oluşturulsun.
- Ardından Ay tutulması için doğru sıralama oluşturulsun.

Güneş tutulmasında küçük kürenin ortada bulunması gerektiğini göster.

Ay tutulmasında orta büyüklükteki kürenin ortada bulunması gerektiğini göster.

Önce yanlış bir model gösterilsin, ardından animasyonla hata fark edilip düzeltilsin (örneğin kürelerin yer değiştirmesi ve gölgenin buna göre değişmesi). Video MP4 olarak dışa aktarılacağı için bu sahne videoda etkileşimsiz, tamamen animasyonlu olmalıdır.

Bu sahne yalnızca nesnelerin sıralanmasından ibaret olmasın. Gök cisimlerinin birbirlerine göre konumları ve gölge ilişkileri de gösterilsin.

*İsteğe bağlı, video dışı ayrı özellik:* Öğrencinin yanlış modeli kendisinin düzelttiği etkileşimli sürüm, videodan bağımsız bir web bileşeni olarak daha sonra ayrıca planlanabilir. Bu görevin kapsamında değildir.

## SAHNE 9 – Astronomi Tarihi: Fergani ve Bettânî

Bu sahnede bilim tarihine uygun, profesyonel bir görsel anlatım oluştur.

### Fergani

- Tarihsel astronomi ortamı.
- Gök cisimlerini gözlemleyen bir bilim insanı.
- Astronomik hesaplamalar ve gökyüzü çizimleri.
- Tutulma zamanlarının belirlenmesine yönelik çalışmaları.

### Bettânî

- Astronomik gözlem ve hesaplama ortamı.
- Güneş ve Ay hareketlerini gösteren geometrik çizimler.
- Güneş tutulmasının halka şeklinde gerçekleşebileceğine yönelik hesaplamaları (Sahne 3'teki halka şeklinde tutulma anlatımına bağla).
- Yörünge hesaplamalarına katkıları.

Tarihsel sahnelerde gerçek olmayan olayları veya bilim insanlarına ait doğrulanmamış sözleri üretme.

Tarihsel kişilerin görsel temsilleri temsili olarak hazırlanabilir. Bunlar gerçek portreymiş gibi sunulmamalı; ekranda "temsili görsel" notu bulunmalı.

## SAHNE 10 – Genel Tekrar ve Bilimsel Özet

Videonun sonunda iki tutulmayı yeniden göster.

Güneş tutulması ve Ay tutulması animasyonları kısa ve anlaşılır şekilde tekrar oynatılsın.

Temel kavramlar ekranda belirsin:

- Güneş tutulması: Güneş – Ay – Dünya.
- Ay tutulması: Güneş – Dünya – Ay.
- Güneş tutulması: Yeni ay.
- Ay tutulması: Dolunay.
- Güneş tutulması: Ay'ın gölgesi Dünya'ya düşer.
- Ay tutulması: Dünya'nın gölgesi Ay'a düşer.

Son olarak öğrencinin iki olayın farkını zihninde netleştirmesini sağlayan profesyonel bir kapanış oluştur.

---

# 4. TEKNOLOJİ VE MEVCUT MİMARİ

Öncelikle mevcut Ders Takip AI Video Studio projesini incele.

Mevcut mimarinin hangi bölümlerinin kullanılabileceğini belirle.

Özellikle:

- SceneRegistry.
- SceneLibraryModels.
- SmartSceneSelector.
- Senkronizasyon motoru.
- Timeline sistemi.
- Remotion bileşenleri.
- SVG ve Canvas tabanlı animasyonlar.
- Render worker.
- Seslendirme entegrasyonu.
- Mevcut sahne şablonları.

(Bu isimlerin projede bulunduğu varsayılmıştır; bulunmayanları uydurma, raporla.)

Mevcut altyapıyı yeniden yazma.

İhtiyaç duyulursa yeni sahne bileşenleri ekle ancak tekrar kullanılabilir şekilde tasarla.

Tercih edilen teknolojiler:

- React.
- TypeScript.
- Remotion.
- SVG.
- Three.js ve `@remotion/three` (3D gök cisimleri için; bkz. aşağıdaki 3D kuralları).
- FFmpeg.

## Remotion animasyon kuralı (zorunlu)

Önizleme ve MP4 birebir aynı görünmeli. Bu nedenle bütün animasyonlar kare bazlı ve deterministik olmalı:

- Animasyon değerleri yalnızca `useCurrentFrame()`, `useVideoConfig()`, `interpolate()` ve `spring()` ile hesaplanmalı.
- CSS animasyonları/transition'ları, Framer Motion, `requestAnimationFrame`, `setTimeout`/`setInterval` ile animasyon, `Math.random()` ve `Date.now()` KULLANILMAMALI. Rastgelelik gerekiyorsa Remotion'ın `random(seed)` fonksiyonunu kullan.
- Üç boyutlu nesnelerin konumu, dönüşü, ışığı ve kamerası da kare numarasından hesaplanmalı.

## 3D kuralları

- Gerçekçi küre, ışık ve gölge için Three.js + `@remotion/three` kullanılabilir. Bu bağımlılıklar gerçekten gereklidir; başka yeni bağımlılık eklemeden önce gerekçesini raporla.
- Gölge konilerini ve ışık geometrisini mümkünse hesaplanmış geometri olarak (parametrik koni/silindir) çiz; yalnızca ışık motorunun gölge haritasına güvenme. Böylece gölge geometrisi matematiksel olarak doğrulanabilir.
- Headless render sırasında WebGL'in çalışması için gerekli Remotion ayarlarını (örneğin `--gl` seçeneği) incele, uygula ve belgele.
- Tarayıcı önizlemesinde çalışan ancak MP4 render sırasında bozulabilen çözümler üretme. Bunu, MP4 başlatmadan, `remotion still` ile seçili tek karelerin görüntüsünü alıp önizleme karesiyle karşılaştırarak doğrula. (Tek kare görüntüsü almak MP4 render sayılmaz.)

## Doku (texture) kaynakları

- Dünya, Ay ve Güneş dokuları için telif sorunu olmayan kaynaklar kullan: NASA gibi kamu malı (public domain) görseller veya prosedürel üretim.
- Lisansı belirsiz görsel kullanma.
- Kullandığın her dokunun kaynağını ve lisansını `ATTRIBUTION.md` dosyasında listele ve raporda belirt.

---

# 5. GÖRSEL KALİTE STANDARTLARI

İstediğim tasarım dili:

- Profesyonel bilim belgeseli kalitesi.
- Gerçekçi astronomik görselleştirme.
- Üç boyutlu gök cisimleri.
- Sinematik kamera hareketleri.
- Gerçekçi ışıklandırma.
- Doğru gölge geometrisi.
- Uzay derinliği.
- Temiz ve okunabilir açıklamalar.
- Gereksiz dekoratif efektlerden kaçınma.
- Koyu uzay arka planı.
- Güneş, Dünya ve Ay'ın görsel olarak kolay ayırt edilebilmesi.

Güneş'in yüzeyi, Dünya'nın kıtaları ve Ay'ın kraterleri görsel olarak yeterince detaylı olmalı.

Ancak aşırı gerçekçilik uğruna eğitimsel anlaşılabilirlikten vazgeçme.

**Önemli tasarım kuralı: Her sahne aynı görsel kompozisyonu kullanmak zorunda değil.**

Bir sahnede uzaydan geniş açı, diğerinde Dünya yüzeyinden yakın plan, başka bir sahnede ise bilimsel şema kullanılabilir.

Konuya en uygun görsel anlatım biçimini seç.

---

# 6. SESLENDİRME VE SENKRONİZASYON

**Seslendirme için Azure Text to Speech kullanma. Seslendirme tamamen Gemini API üzerinden gerçekleştirilecek.**

API anahtarını projenin `.env.local` dosyasında bulunan şu değişkenden oku:

`GEMINI_API_KEY_VIDEOSES1`

- API anahtarını kaynak koduna yazma.
- API anahtarını istemci tarafına gönderme.
- Mevcut güvenli sunucu tarafı API entegrasyon yapısını kullan.
- Anahtarın mevcut olup olmadığını işlem öncesinde kontrol et (değerini yazdırmadan, yalnızca var/yok bilgisini ver).
- API anahtarını veya hassas bilgileri loglara yazdırma; `.env.local` içeriğini ekrana veya rapora yazdırma.
- Ses üretimi sunucu tarafında yapılıp ses dosyaları projeye kaydedilsin. Önizleme ve render süreçleri yalnızca bu hazır ses dosyalarını kullansın; böylece render worker'ın API anahtarına erişmesi gerekmez.

Gemini'nin mevcut projeyle uyumlu ses üretim modelini ve API yeteneklerini incele. Seslendirme üretimini bu entegrasyona göre gerçekleştir.

Seslendirme kalitesi profesyonel eğitim videosuna uygun olmalı.

- Türkçe telaffuz doğru olmalı.
- Anlatım doğal ve akıcı olmalı.
- Öğrencinin yaşına uygun öğretmen anlatımı kullanılmalı.
- Gereksiz duraklamalar olmamalı.
- Matematiksel ve bilimsel kavramlar anlaşılır şekilde okunmalı.
- Görsellerdeki hareketlerle seslendirme birbiriyle uyumlu olmalı.

**Önemli: Gemini seslendirmesinde zamanlama ve senkronizasyon konusu ayrıca ele alınmalı.**

Gemini TTS kelime düzeyinde zamanlama bilgisi vermez. Bu nedenle şu yöntemi izle:

1. Sesi sahne sahne (gerekirse cümle cümle) ayrı ayrı üret. Her ses dosyasının gerçek süresini ölç (ör. ffprobe). Sahne başlangıç/bitişleri bu sürelerden hesaplansın.
2. Cümle içi (kelime düzeyi) zamanlama gerekiyorsa, Türkçe destekleyen bir konuşma hizalama/transkripsiyon aracı (ör. Whisper tabanlı) veya ses analizi kullan. Bu araç yeni bir bağımlılıksa gerekçesini raporla.
3. Elde edilen zamanlamaları mevcut senkronizasyon motorunun anladığı biçime dönüştür.

Azure SSML bookmark, Azure Speech SDK bookmark zamanları veya Azure WordBoundary özelliklerine bağımlı bir yapı oluşturma.

Mevcut senkronizasyon motorunu koru ve Gemini seslendirmesinden elde edilen zamanlama bilgilerini bu motora aktar.

Her sahne ilgili seslendirme bölümünde başlamalı.

Örneğin:

- Sahne 1: Güneş, Dünya ve Ay'ın tanıtılması.
- Sahne 2: Güneş tutulmasının oluşumu.
- Sahne 3: Ay'ın gölgesinin Dünya üzerine düşmesi, tutulma türleri ve güvenli gözlem.
- Sahne 4: Yeni ay evresi.
- Sahne 5: Ay tutulmasının oluşumu.
- Sahne 6: Dolunay evresi.
- Sahne 7: İki tutulmanın karşılaştırılması.
- Sahne 8: Tutulma modelleri.
- Sahne 9: Tarihsel astronomi çalışmaları.
- Sahne 10: Genel tekrar.

Seslendirme metni görsel hareketlerle birebir ilişkili olmalı.

Örneğin seslendirmede Ay'ın Dünya ile Güneş arasına girdiği anlatılırken Ay gerçekten hareket ederek bu konuma gelmeli.

Seslendirme tamamlandıktan sonra animasyon başlamamalı. Anlatım ve görüntü eş zamanlı ilerlemeli.

Gerekli durumlarda seslendirme zaman çizelgesine göre animasyonların başlangıç, bitiş ve geçiş zamanlarını ayarla.

**Video süresini önceden belirleme.** Seslendirme ve animasyonların toplam süresi, konunun kapsamına ve öğrenme hedeflerine göre doğal olarak oluşmalı.

---

# 7. YAPAY ZEKÂ DESTEKLİ SAHNE PLANLAMASI

Mevcut JSON tabanlı sahne planlama mimarisini kullan.

Sistem ileride konu anlatımından otomatik sahne planı oluşturabilecek şekilde tasarlanmalı.

Bu konu için sahne planında şu tür bileşenler bulunabilmeli:

- CelestialBody.
- Sun.
- Earth.
- Moon.
- Orbit.
- LightRay.
- ShadowCone.
- Camera.
- Label.
- Annotation.
- TimelineEvent.
- ComparisonLayout.
- HistoricalScene.

Bunlar mevcut mimariye göre isimlendirilebilir ve uyarlanabilir.

Sahne planı parametrelerle farklı animasyonlar üretebilmeli.

Örneğin:

- Ay'ın yörüngedeki konumu değiştirilebilmeli.
- Dünya'nın dönüşü ayarlanabilmeli.
- Güneş ışınlarının yönü belirlenebilmeli.
- Gölge konisi hesaplanabilmeli.
- Kamera hedefi ve hareketi ayarlanabilmeli.
- Gök cisimlerinin konumları değiştirilebilmeli.
- Sahne süresi seslendirmeye ve anlatımın gereksinimlerine göre ayarlanabilmeli.

Sadece önceden hazırlanmış sabit videolar kullanma.

Tekrar kullanılabilir, parametrik animasyon bileşenleri oluştur.

---

# 8. BİLİMSEL DOĞRULUK VE KALİTE KONTROLÜ

Bu bölüm kritik öneme sahip.

Her sahne oluşturulduktan sonra bilimsel doğruluk açısından kontrol edilmeli.

Özellikle:

1. Güneş tutulmasında Ay, Güneş ile Dünya arasında olmalı.
2. Ay tutulmasında Dünya, Güneş ile Ay arasında olmalı.
3. Güneş tutulmasında Ay'ın gölgesi Dünya'ya düşmeli.
4. Ay tutulmasında Dünya'nın gölgesi Ay'a düşmeli.
5. Yeni ay ve dolunay evreleri doğru gösterilmeli.
6. Her yeni ayda Güneş tutulması gerçekleştiği izlenimi verilmemeli.
7. Her dolunayda Ay tutulması gerçekleştiği izlenimi verilmemeli.
8. Ay'ın yörünge eğikliği gerektiğinde doğru biçimde açıklanmalı ve ölçekli olmadığı belirtilmeli.
9. Güneş ışınlarının yönleri doğru olmalı.
10. Gölge geometrisi fiziksel olarak tutarlı olmalı.
11. Kamera perspektifi gök cisimlerinin sıralamasını yanlış göstermemeli.
12. Dünya'nın gece ve gündüz bölgeleri doğru konumlandırılmalı.
13. Tam Ay tutulmasında Ay'ın tamamen kaybolmak yerine kızıl/bakır tonda gösterildiği doğrulanmalı.
14. Tam, kısmi ve halka şeklinde tutulma ayrımı (umbra/penumbra) doğru gösterilmeli.

Özellikle Güneş ve Ay tutulması sahnelerinde Güneş ışınları, gölge konileri ve gök cisimlerinin konumları birbirleriyle matematiksel olarak tutarlı olmalı. Bu tutarlılığı mümkün olduğunca kod içinde (örneğin ışık yönü ile gölge ekseninin hizalanmasını, gövde konumlarının doğrusal sıralamasını kontrol eden birim testleriyle) otomatik doğrula.

Bir animasyon görsel olarak güzel olsa bile bilimsel açıdan yanlışsa kabul edilmemeli.

Gerekirse sahneleri kare kare incele.

---

# 9. TARAYICI ÖNİZLEMESİ VE MP4 DIŞA AKTARMA

**Bu projede ilk aşamada MP4 render işlemi başlatma. Öncelikle çalışan video önizlemesini hazırla ve URL'sini bana sun.**

Üretim süreci aşağıdaki sırayla ilerlemeli:

## Aşama 1 – Video üretimi

- Konu anlatımını hazırla.
- Sahne planını oluştur.
- Animasyonları oluştur.
- Gemini API üzerinden seslendirmeyi üret.
- Seslendirme ve animasyonları senkronize et.
- Video zaman çizelgesini tamamla.
- Tüm sahneleri mevcut video stüdyosu altyapısında birleştir.

Video süresini önceden belirleme. Toplam süre, konunun kapsamına ve öğrenme hedeflerine göre kendiliğinden oluşmalı.

## Aşama 2 – Tarayıcı önizlemesi

MP4 render işlemine geçmeden önce mevcut Remotion ve video stüdyosu altyapısını kullanarak tarayıcıda oynatılabilir bir önizleme oluştur.

Önizleme:

- Videonun tamamını içermeli.
- Seslendirme çalışmalı. Tarayıcılar kullanıcı etkileşimi olmadan sesi engellediği için önizleme sayfasında belirgin bir "Oynat" butonu bulunmalı; ses bu butona basıldıktan sonra başlamalı.
- Animasyonlar seslendirmeyle senkronize olmalı.
- Sahne geçişleri doğru çalışmalı.
- Kamera hareketleri ve 3D görseller doğru görüntülenmeli.
- Video baştan sona oynatılabilmeli.
- Kullanılan bütün kaynaklar erişilebilir olmalı.

**Bana verdiğin URL, yalnızca bir proje sayfasına veya statik görsele değil, videonun gerçekten oynatılabildiği önizleme ekranına yönlendirmeli.**

URL, benim yerel bilgisayarımda çalışan Ders Takip geliştirme ortamından erişilebilir olmalı.

Gerekirse mevcut Next.js uygulamasında veya AI Video Studio içerisinde önizleme için uygun bir route oluştur.

Önizleme sistemini mevcut mimariye entegre et. Gereksiz yere ayrı bir video stüdyosu oluşturma.

Önizleme sırasında MP4 dosyası oluşturma zorunluluğu bulunmamalı. Mevcut sahne ve animasyon bileşenleri doğrudan tarayıcıda oynatılabilmeli.

## Aşama 3 – Önizleme öncesi otomatik kalite kontrolü

**Önizleme URL'sini bana vermeden önce yapabildiğin kontrolleri kendin yap.**

Sadece kodun derlenmesi veya sayfanın açılması yeterli değildir.

Bir tarayıcı otomasyon aracı (örneğin Playwright) kullanarak önizlemeyi aç, belirli kare/zaman noktalarında ekran görüntüsü al ve incele. Videoyu insan gibi izleyemeyeceğini ve sesi dinleyemeyeceğini unutma; kontrolleri aşağıdaki gibi iki gruba ayır ve raporda hangisini nasıl yaptığını açıkça belirt.

**A. Senin otomatik doğrulayabileceklerin:**

1. Bütün sahneler eksiksiz yükleniyor mu?
2. Sahne geçişlerinde görsel bozulma var mı? (geçiş noktalarından alınan kareler üzerinden)
3. Animasyonlar gerçekten hareket ediyor mu? (farklı zaman noktalarındaki karelerin karşılaştırılması)
4. 3D modeller doğru görüntüleniyor mu? (örnek karelerde gözle inceleme)
5. Güneş, Dünya ve Ay'ın konumları ve gölge geometrisi, sahne verisi ve birim testleriyle bilimsel olarak tutarlı mı?
6. Seslendirme dosyalarının hepsi mevcut ve süreleri zaman çizelgesiyle uyumlu mu? (dosya süresi ile sahne süresi karşılaştırması)
7. Zaman çizelgesindeki sahne başlangıç/bitişleri ve animasyon olayları, ses zamanlamalarından hesaplanan değerlerle eşleşiyor mu?
8. Görsel açıklamalar ve yazılar okunabilir mi? (örnek karelerde boyut ve kontrast kontrolü)
9. Tarayıcı konsolunda hata var mı?
10. Ağ isteklerinde başarısız kaynak yüklemeleri var mı?
11. Önizleme başlatıldıktan sonra video baştan sona hata vermeden ilerliyor mu? (oynatma zamanı sonuna kadar ilerlemesi ve konsol hatası olmaması)
12. Seçili karelerin `remotion still` çıktısı ile önizleme karesi arasında fark var mı?

**B. Yalnızca benim (kullanıcının) kulakla/gözle doğrulayabileceklerim:**

- Seslendirmenin doğal ve akıcı olması, Türkçe telaffuzun doğruluğu.
- Sesle animasyonun algısal olarak uyumlu hissettirmesi.
- Kamera hareketlerinin akıcılığı ve genel görsel kalite.

Bu B grubu maddeleri için "doğrulandı" deme; "kullanıcı incelemesi bekleniyor" olarak listele.

Hata tespit edersen önce düzelt, ardından ilgili kontrolleri tekrar gerçekleştir.

A grubundaki kalite kontrolü başarısızsa önizlemeyi tamamlanmış gibi sunma.

Kontrollerin sonuçlarını gerçek test sonuçlarına göre raporla. Yapılmamış testleri yapılmış gibi gösterme.

## Aşama 4 – Önizleme URL'sinin teslim edilmesi

A grubu kontroller başarılı olduğunda bana:

- Önizleme URL'sini.
- Videonun toplam süresini.
- Oluşturulan sahne sayısını.
- Seslendirme ve senkronizasyon kontrolünün sonucunu (hangi kısmı otomatik doğrulandı, hangisi benim incelememe kaldı).
- Bilimsel doğruluk kontrollerinin sonucunu.
- Tarayıcı testlerinin sonucunu.

sun.

**Bu aşamada MP4 render başlatma.**

Önizleme URL'sini bana ver ve incelemem için bekle.

Ben videoyu tarayıcıda izledikten sonra gerekli düzeltmeleri isteyebilirim.

Düzeltme istediğimde mevcut projeyi ve sahne bileşenlerini kullanarak gerekli değişiklikleri gerçekleştir. Ardından kalite kontrolünü yeniden yap ve güncel önizleme URL'sini sun.

## Aşama 5 – Kullanıcı onayı ve MP4 render

**MP4 render işlemi yalnızca benim açık onayımı verdikten sonra başlatılmalı.**

Ben onay vermeden:

- MP4 render başlatma.
- FFmpeg ile nihai video birleştirme işlemi yapma.
- Nihai video dosyasını oluşturmaya çalışma.
- Render işleminin tamamlandığını iddia etme.

(Kalite kontrolü için tek kare görüntüsü almak bu yasağın dışındadır.)

Onay sonrasında mevcut render altyapısını kullanarak şu özelliklerde MP4 üret:

- MP4 dışa aktarma.
- 1920x1080 çözünürlük.
- 30 FPS.
- Ses ve animasyonun birleştirilmesi.
- Render ilerleme göstergesi.
- Render tamamlandığında videonun oynatılması.
- Videonun yerel bilgisayara kaydedilmesi.

Üç boyutlu animasyonlar video render sırasında da doğru görünmeli.

Tarayıcı önizlemesi ile dışa aktarılan video arasında görsel farklılık olmamalı.

**Önizleme ve nihai MP4 aynı sahne bileşenlerini, aynı ses dosyalarını ve aynı zaman çizelgesini kullanmalı.**

---

# 10. GELİŞTİRME KURALLARI

- Önce mevcut mimariyi incele.
- Mevcut sahne kütüphanesini değerlendir.
- Gereksiz yeni sahneler oluşturma.
- Mevcut bileşenleri mümkün olduğunca yeniden kullan.
- Mevcut çalışan özellikleri bozma.
- Sadece statik görsellerle video oluşturma.
- Gerçek hareketli animasyonlar oluştur.
- Kamera hareketlerini kullan.
- Gök cisimlerinin hareketlerini gerçekçi şekilde göster.
- Bilimsel doğruluğu koru.
- Gemini seslendirmesi ile animasyon senkronizasyonunu test et (Bölüm 9, Aşama 3'teki A grubu yöntemleriyle).
- Önizlemeyi baştan sona test et.
- MP4 render işlemini kullanıcı onayı olmadan başlatma.
- Kullanılmayan veya gereksiz kod bırakma.
- TypeScript tiplerini koru.
- Gereksiz bağımlılık ekleme; eklediğin her bağımlılığı gerekçesiyle raporla.
- Eksik entegrasyonları açıkça belirt.
- Sahte çalışıyormuş gibi gösterme.

Özellikle mevcut sahne sisteminin mimarisini bozmadan ilerle.

---

# 11. KABUL KRİTERLERİ

## 11.1 Önizleme teslimi için (onaydan önce kontrol edilecekler)

1. Güneş, Dünya ve Ay gerçekçi biçimde görselleştiriliyor.
2. Üç gök cismi arasındaki konum ilişkileri doğru.
3. Güneş tutulması animasyonu çalışıyor.
4. Ay tutulması animasyonu çalışıyor.
5. Ay'ın gölgesi Dünya üzerine doğru düşüyor.
6. Dünya'nın gölgesi Ay üzerine doğru düşüyor.
7. Güneş tutulmasının gündüz gerçekleştiği açıklanıyor.
8. Ay tutulmasının gece gözlemlendiği açıklanıyor.
9. Yeni ay ve dolunay evreleri doğru gösteriliyor.
10. Her yeni ay ve dolunayda tutulma oluşmadığı açıklanıyor.
11. Yörünge eğikliği görselleştiriliyor ve ölçekli olmadığı belirtiliyor.
12. İki tutulma karşılaştırmalı olarak gösteriliyor (süre farkı dahil).
13. Tutulma modelleri oluşturulabiliyor (yanlış model ve düzeltme animasyonu dahil).
14. Fergani ve Bettânî'nin çalışmaları doğru aktarılıyor.
15. Tutulma türleri (tam, kısmi, halka) ve güvenli gözlem yöntemleri anlatılıyor.
16. Kamera hareketleri düzgün çalışıyor.
17. Seslendirme ile animasyonlar zaman çizelgesi verisine göre senkronize.
18. Zaman çizelgesi doğru çalışıyor.
19. Gemini API üzerinden seslendirme üretiliyor.
20. Tarayıcı önizlemesi baştan sona hatasız oynatılıyor.
21. Önizleme ve MP4 aynı sahne, ses ve zaman çizelgesini kullanacak şekilde kurulmuş.
22. Bilimsel doğruluk kontrolleri gerçekleştiriliyor.
23. Tarayıcı konsolunda kritik hata bulunmuyor.
24. Önizleme URL'si erişilebilir ve çalışır durumda.
25. Kullanıcı onayı olmadan MP4 render başlatılmıyor.
26. Doku kaynakları ve lisansları `ATTRIBUTION.md` dosyasında belgelenmiş.

## 11.2 Yalnızca kullanıcı onayından sonra kontrol edilecekler

27. Video 1920x1080 ve 30 FPS olarak render edilebiliyor.
28. Nihai MP4 dosyası hatasız oynatılabiliyor.
29. Video yerel bilgisayara kaydedilebiliyor.
30. Önizleme ile MP4 arasında görsel fark yok.

---

# SON TALİMAT

Öncelikle mevcut AI Video Studio mimarisini ve bu konuya ait Ders Takip sayfasını incele.

Ardından Bölüm 0'daki evrelere göre, onay beklemeden baştan sona ilerle: önce Sahne 2 ile 3D görsel, Gemini sesi ve senkron hattını doğrula, sonra kalan sahneleri aynı sisteme uygun şekilde planla ve uygula.

Sadece mimari öneri, sahne listesi veya yapılacaklar listesi sunma.

Gerçekten çalışan, hareketli, seslendirmeyle senkronize ve profesyonel görsel kaliteye sahip bir eğitim videosu oluştur.

**Önceliğin sahne sayısını artırmak değil, her sahnenin görsel anlatım kalitesini yükseltmek olsun.**

Bir sahne, öğrencinin ilgili bilimsel olayı gerçekten anlamasını sağlamalı.

Aynı kamera açısını, aynı küre dizilimini ve aynı animasyon şablonunu bütün sahnelerde tekrarlama.

Her sahnenin anlatmak istediği bilimsel olaya uygun bağımsız bir görsel tasarım dili olsun.

**Önemli çalışma sırası: İncele → Planla → Sahne 2 ile hattı doğrula → Kalan sahneleri üret → Seslendir → Senkronize et → Tarayıcı önizlemesini hazırla → Kalite kontrolü yap → Önizleme URL'sini sun → Onayımı bekle → Onaydan sonra MP4 render et.**

İş bittiğinde (önizleme hazır olduğunda) şunları bildir:

- Oluşturulan sahneleri listele.
- Kullanılan mevcut ve yeni bileşenleri belirt.
- Bilimsel doğruluk kontrollerini açıkla.
- Gemini seslendirme entegrasyonunu ve testlerini bildir.
- Ses senkronizasyonu testlerini bildir (otomatik doğrulananlar ve kullanıcı incelemesine kalanlar ayrı ayrı).
- Tarayıcı önizlemesi kalite kontrolünün sonuçlarını bildir.
- Çalışan önizleme URL'sini sun.
- MP4 render işlemini başlatma; kullanıcı onayını bekle.
- Eksik veya tamamlanmamış özellikleri ve mimaride bulunamayan bileşenleri açıkça belirt.

**Nihai hedef: Ders Takip öğrencilerine Güneş ve Ay tutulmalarını profesyonel astronomi animasyonlarıyla öğreten, bilimsel olarak doğru, Gemini seslendirmesiyle senkronize, tarayıcıda önizlenebilen ve onay sonrasında MP4 olarak dışa aktarılabilen, yeniden kullanılabilir sahnelerden oluşan bir eğitim videosu üretmek.**
