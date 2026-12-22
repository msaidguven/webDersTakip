# VIDEO_SYSTEM_RULES.md
# DERS TAKİP — YAPAY ZEKÂ DESTEKLİ VİDEO ÜRETİM SİSTEMİ

## 1. DOSYANIN AMACI VE ÖNCELİĞİ

Bu dosya, Ders Takip projesindeki yapay zekâ destekli eğitim videosu üretim sisteminin kalıcı geliştirme ve çalışma kurallarını tanımlar.

Bu dosyayı okuyan yapay zekâ asistanı, video sistemiyle ilgili herhangi bir göreve başlamadan önce aşağıdaki kuralları dikkate almak zorundadır.

Bu dosya bir görev listesi değildir. Projenin mimari yaklaşımını, kalite standartlarını, teknik sınırlarını ve çalışma prensiplerini belirler.

**Öncelik sırası:**
1. Kullanıcının mevcut oturumda verdiği açık görev.
2. Bu dosyadaki kalıcı kurallar.
3. Projenin mevcut mimarisi ve çalışan kodun gereklilikleri.

Kullanıcının açıkça talep etmediği işlemleri kendiliğinden yapma.

## 2. PROJENİN AMACI

Ders Takip için MEB öğretim programına ve Türkiye Yüzyılı Maarif Modeli'ne uygun, pedagojik açıdan güçlü, görsel açıdan kaliteli ve öğrencinin gerçekten öğrenmesini sağlayan eğitim videoları oluşturmak.

Hedef yalnızca bir metni seslendirmek veya slaytları hareketlendirmek değildir.

Her video:
- Konunun bütün önemli noktalarını öğretmeli.
- İlgili öğrenme kazanımlarını karşılamalı.
- Öğrencinin yaş ve sınıf seviyesine uygun olmalı.
- Doğal, akıcı ve öğretmen anlatımına yakın bir seslendirmeye sahip olmalı.
- Görselleri yalnızca süs olarak değil, öğretim aracı olarak kullanmalı.
- Gerektiğinde örnek, karşılaştırma, problem, deney, senaryo ve günlük yaşam bağlantıları içermeli.
- Öğrencinin öğrendiğini kontrol edebileceği kısa düşünme ve değerlendirme bölümleri barındırmalı.

## 3. MEVCUT SİSTEMİ KORUMA ZORUNLULUĞU

Geliştirmeye başlamadan önce mevcut video üretim mimarisini incele.

Özellikle:
- Mevcut video üretim akışını,
- SceneRegistry yapısını,
- Hazır sahne bileşenlerini,
- Animasyon ve geçiş sistemlerini,
- Seslendirme altyapısını,
- Zaman çizelgesi (timeline) yapısını,
- Video oynatıcıyı,
- Video kayıt ve izleme takibini,
- Konu sayfalarıyla entegrasyonu,
- Mevcut API ve veri modellerini incele.

Projede bulunan yaklaşık 70 hazır sahne bileşenini değerlendir.

Bu bileşenler için şu yaklaşımı uygula:
- İşe yarayanları yeniden kullan.
- Küçük eksiklikleri olanları geliştir.
- İhtiyaca göre yeni sahneler oluştur.
- Kullanılmayan veya gereksiz bileşenleri mevcut sistemden kendiliğinden silme.

**Kesinlikle:**
- Çalışan sistemi incelemeden değiştirme.
- Mevcut video altyapısını gerekçesiz biçimde sıfırdan yazma.
- Kullanıcı onayı olmadan çalışan özellikleri kaldırma.
- Mevcut video oynatıcısını ve izleme takibini bozma.
- Konu sayfalarının mevcut işleyişini bozma.
- Görevle ilgisi olmayan dosyalarda değişiklik yapma.

Yeni mimari gerekiyorsa önce mevcut sistemle ilişkisini analiz et ve mümkün olduğunca geriye dönük uyumluluğu koru.

## 4. EĞİTİM VE PEDAGOJİ KALİTESİ

Her video için öncelikle kaynak içeriği ve öğrenme kazanımlarını analiz et.

Video planını hazırlarken:

1. Öğrenme kazanımlarını ayrı ayrı belirle.
2. Her kazanımın hangi sahnelerde öğretileceğini eşleştir.
3. Her kazanımın gerçekten öğretilmesini sağla.
4. Kaynak metindeki önemli bilgileri atlama.
5. Öğrencinin ön bilgilerini ve yaş seviyesini dikkate al.
6. Öğrenmeyi kolaylaştıracak örnekler ve görsel anlatımlar tasarla.
7. Gerektiğinde konuyu küçük öğrenme adımlarına böl.
8. Öğrencinin öğrendiğini kontrol edecek etkinlikler ekle.

Bir kazanımın yalnızca adının anlatımda geçmesi, o kazanımın karşılandığı anlamına gelmez.

Her kazanım için öğrencinin neyi öğrenmiş olması gerektiği açıkça tanımlanmalıdır.

### Anlatım standartları

- Öğretmen gibi anlat; ansiklopedi gibi madde sıralama.
- Öğrenciye doğrudan hitap et.
- Gereksiz akademik ifadelerden kaçın.
- Yeni kavramları ilk kullanıldıkları yerde açıkla.
- Günlük yaşamdan gerçekçi örnekler ver.
- Konuyu gereksiz tekrarlarla uzatma.
- Kaynak içeriğin anlamını değiştirme.
- Bilimsel ve teknik doğruluğu koru.
- Öğrencinin seviyesinin üzerinde bilgi yükleme.

## 5. VİDEO SÜRESİ

Video süresi hiçbir aşamada önceden sabitlenmemelidir.

5 dakika, 10 dakika veya 15 dakika gibi zorunlu süre hedefleri koyma.

Süreyi belirleyen unsurlar:
- Öğrenme kazanımlarının kapsamı,
- Kaynak içeriğin uzunluğu,
- Konunun zorluk seviyesi,
- Gerekli örnek ve açıklamalar,
- Görsel anlatım ihtiyacı,
- Öğrenme kontrolü için gereken süre.

Önce eksiksiz ve kaliteli bir öğretim planı hazırla. Süreyi en son hesapla.

Gereksiz tekrarlarla süreyi uzatma. Ancak kısa video elde etmek amacıyla önemli bilgileri de çıkarma.

Seslendirme metnini yapay bir süre sınırına sığdırmaya çalışma.

## 6. SAHNE VE GÖRSEL TASARIM

Her sahne, o sahnede öğretilen içeriğe göre özel olarak tasarlanmalıdır.

Görseller yalnızca dekoratif olmamalıdır. Öğrencinin konuyu anlamasına katkı sağlamalıdır.

Kullanılabilecek anlatım biçimleri:
- Kavram görselleştirmeleri,
- Süreç animasyonları,
- Karşılaştırma sahneleri,
- Şemalar ve diyagramlar,
- Günlük yaşam senaryoları,
- Karakterli anlatımlar,
- Örnek olaylar,
- Deney ve uygulama canlandırmaları,
- Grafik ve tablolar,
- Adım adım açıklamalar.

### Görsel kalite kuralları

- Aynı arka planı ve aynı sahne düzenini sürekli tekrarlama.
- Her sahneye konuya uygun özgün bir kompozisyon oluştur.
- Görsel kalabalıktan kaçın.
- Yazıları okunabilir büyüklükte tut.
- Görsel ve anlatım arasında doğrudan ilişki kur.
- Animasyonları öğrenmeyi destekleyecek şekilde kullan.
- Gereksiz hareket ve efektlerden kaçın.
- Sahne geçişlerini doğal ve tutarlı tasarla.
- Kartları ve ana görsel öğeleri sahne başında uzun süre düşük opaklıkta (`0.2–0.3` gibi soluk/hayalet gri) bekletme; öğeler ya baştan net (`opacity: 1`) olmalı ya da sırası geldiğinde hızlı ve keskin bir hareketle (`scale` / kayma / yüksek kontrast) belirmelidir. Açık arka plan üzerinde düşük `fillOpacity` ile beyaz metin kullanma.
- **Standart Ders Giriş Sahnesi (`scene-00` Zorunlu):** Her yeni canlı video önizleme projesinde, mevcut `app/src/video-preview/components/LessonIntroScene.tsx` (`createLessonIntroScene`) bileşeni en başa `scene-00-giris-ve-hedefler` (`order: 0`) olarak eklenir. JSON'da `scene-1` olsa bile bu giriş sahnesi atlanmaz; ders başlığı, 3 öğrenme hedefi ve başlangıç adımı bu ortak şablonla sunulur.
- **Sabit Netlik (`opacity: 1`) + Parlama / Büyüme Yasağı (Kalıcı Standart):** Aynı sahnede yan yana/birlikte duran bilgi kartları, öncü kartları, araç türleri, seçim ölçütleri, süreç adımları ve özet kartları **en baştan `opacity: 1`** ile net ve okunur olmalıdır (`opacity: 0.2 / 0.25 / 0.3 / 0.35` gibi soluk bekletme yasaktır). **Tahmini zaman oranlarına (`progress` aralıklarına) göre kartlarda parlama (halo çerçeve), kenarlık kalınlaşması veya büyüme (`scale(1.02–1.07)`) uygulanmaz** — sesle birebir zaman damgası senkronu yoksa bu efektler dikkat dağıttığı için tüm kartlar baştan sona sabit netlikte, sabit boyutta (`scale(1)`) ve tutarlı kenarlıkla (`strokeWidth: 2.5–3`) sunulur. *(Tek istisna: Öğrencinin düşünmesi için bekleme yapılan "Düşünme Zamanı / Sen Olsan?" sahnelerindeki **cevap** kartları pedagojik olarak düşünme süresi bitene kadar gizli tutulur.)*
- **Açık / Gündüz Tema + Soft Steel Slate Arka Plan Standardı (Kalıcı Standart — Promptta Koyu Renk Olsa Bile Geçerlidir):**
  - Kullanıcı promptunda koyu lacivert veya koyu arka plan geçse dahi, gündüz/sınıf ekranlarında yansıma (glare) ve okunabilirlik kaybı yaşandığı için **saf beyaz (`#FFFFFF`) olmayan, koyu da olmayan arada bir profesyonel EdTech tonu olan Soft Steel Slate** arka plan kullanılır: `linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)` (ve SVG arka planlarda aynı gradyan).
  - Açık zeminli sahnelerde koyu lacivert/siyah kart (`#0f172a`, `#172554`, `#1e1b33`, `#064e3b`, `#7f1d1d` vb.) kullanma. Tüm kartlar mat kırık-mavi/pastel yüzeylerden (`#F8FBFF` veya vurgu rengine uyumlu pastel dolgu, `fillOpacity: 0.96`), net doygun kenarlıklardan ve koyu okunabilir yazılardan (`#0F172A` / `#334155`) oluşmalıdır:
  - **Görsel Taşma (Overflow) Sıfır Tolerans Kontrolü:** İlerleme çubukları, sayısal değerler, çok satırlı sorular ve bilgi şeritleri hiçbir zaman kart/kutu kenarına taşmamalı veya kenarlığa bitişmemelidir; uzun soru cümleleri gerekirse iki satıra bölünmeli ve çubuk genişlikleri sağdaki etiket için yeterli boşluk bırakmalıdır.
  - Genel / Nötr kart: yüzey `#f8fafc`, kenarlık `#94a3b8` / `#cbd5e1`, metin `#0f172a` / `#334155`
  - Mavi / Bilgi: yüzey `#f0f9ff` (`#eff6ff`), kenarlık `#0284c7` (`#2563eb`), başlık `#0369a1` (`#1e40af`)
  - Mor / Etiketleme: yüzey `#f8f7ff` (`#f5f3ff`), kenarlık `#7c3aed` (`#8b5cf6`), başlık `#5b21b6` (`#4c1d95`)
  - Olumlu / Doğrulandı (`✓`): yüzey `#ecfdf5`, kenarlık `#10b981`, başlık `#047857`, gövde `#065f46`
  - Olumsuz / Hatalı (`✕`): yüzey `#fef2f2`, kenarlık `#ef4444`, başlık `#b91c1c`, gövde `#7f1d1d`
  - Uyarı / Vurgu (`⚠`): yüzey `#fffbeb` (`#fff7ed`), kenarlık `#d97706` (`#ea580c`), başlık `#b45309` (`#c2410c`), gövde `#78350f`
  - Açık zemin üzerinde açık pastel alt başlık (`#7dd3fc`, `#67e8f9`, `#e9d5ff`, `#bfdbfe` vb.) kullanma; alt başlıklar mutlaka koyu kontrastlı (`#0369a1`, `#1e3a5f`, `#5b21b6`, `#0e7490` vb.) olmalıdır.
  - Vurgu rozetleri ve sonuç butonları (örn. `Etiket: Kaktüs`, `Sonuç: Doğru Tanıma`) doygun koyu renk dolgu + `#ffffff` yazı ile ayrıştırılabilir.
  - SVG katman sırası (z-order): Hareket eden kartlar/öğeler her zaman altındaki sabit kartlardan **sonra** render edilmeli ve diğer kartların metin/simge alanıyla çakışmamalıdır.
- 16:9 video oranını koru.
- Profesyonel, modern ve öğrenci dostu bir görsel dil kullan.

Görsel tasarımda mevcut SceneRegistry bileşenlerinden uygun olanları değerlendir. Her konu için aynı sahne şablonlarını zorunlu olarak kullanma.

## 7. SESLENDİRME

Seslendirme için mevcut projedeki Azure Speech altyapısını kullan.

Seslendirme metinleri:
- Doğal Türkçe olmalı.
- Öğretmen anlatımına yakın olmalı.
- Akıcı ve anlaşılır olmalı.
- Öğrenciye doğrudan hitap etmeli.
- Noktalama ve duraklamalar doğru kullanılmalı.
- Matematiksel ve teknik ifadeler konuşma diline uygun biçimde yazılmalı.

Seslendirme metni, ekranda görünen metnin birebir okunmasından ibaret olmamalıdır.

Ekranda kısa ifadeler gösterilirken seslendirme konuyu açıklayabilir, örneklendirebilir ve derinleştirebilir.

Gerektiğinde ekranda görünen metin ile seslendirme metnini ayrı tut.

### Ses süresi

Sahne sürelerini tahmin ederek kesinleştirme.

Gerçek Azure Speech çıktısı üretildikten sonra ses dosyalarının gerçek sürelerini esas al.

Seslendirme metnini:
- Süreyi kısaltmak için kesme.
- Hızlandırarak anlaşılmaz hâle getirme.
- Öğretim kalitesini düşürecek şekilde sıkıştırma.

Gerçek ses süresi, animasyon zamanlaması ve öğrenme amaçlı beklemeler birlikte değerlendirilmelidir.

## 8. SES VE ANİMASYON SENKRONİZASYONU

Ses ve animasyon aynı zaman çizelgesi üzerinde uyumlu çalışmalıdır.

Her sahnede:
- Sesin başlangıcı,
- Sesin bitişi,
- Görsel öğelerin ortaya çıkışı,
- Animasyonların başlangıç ve bitişi,
- Metinlerin ekranda kalma süresi,
- Geçişler

birbiriyle senkronize olmalıdır.

Anlatımda henüz söylenmemiş bir kavramı ekranda erkenden gösterme.

Anlatılan kavramı görsel olarak destekle.

Ses tamamlanmadan sahneyi bitirme. Gereksiz uzun sessizlikler oluşturma.

### Otomatik Zamanlama ve Çapraz Kontrol Standartları (Kalıcı)

- **Sabit `progress` Bölme Yasağı:** Sahne içi aşama geçişlerinde, özet maddelerinde ve özellikle soru/cevap (`pauseAfterSec` içeren) sahnelerde sabit `progress` kesimleri (`progress < 0.30`, `Math.floor(progress * 8)`, `localT > 0.62` vb.) kullanma. Tüm zamanlamaları `app/src/video-preview/timeline.ts` içindeki `cueStage`, `hasReachedCue` ve `cueProgress` yardımcılarıyla `narrationScript` içindeki gerçek sözcüklere bağla; `wordTimings` geldiğinde tam konuşma anıyla eşleşsin.
- **Ölü İpucu Yasağı:** `cueStage`, `hasReachedCue` ve `cueProgress` içinde verilen her sözcük/ifade, o sahnenin `narrationScript` (veya `narrationSegments`) metninde birebir geçmelidir.
- **Teslim Öncesi Otomatik Doğrulama:** Yeni bir video önizlemesi oluşturulduğunda veya mevcut sahneler güncellendiğinde `npm run validate:video` komutunu çalıştırıp tüm zamanlama/ipucu kontrollerini geçir.
- **Çapraz Video Hata Tarama Kuralı:** Kullanıcı herhangi bir videoda bir zamanlama, görsel veya pedagojik hata bildirdiğinde, yalnızca o videoyu değil `TOPIC_VIDEO_PREVIEW_REGISTRY` içindeki diğer aktif videoları da aynı hata kalıbına karşı tara, varsa düzelt ve kuralı/doğrulayıcıyı güncelle.

## 9. CANLI ÖNİZLEME VE GERÇEK VİDEO ÜRETİMİ

Bu iki işlem birbirinden kesinlikle ayrı tutulmalıdır.

### A. Canlı önizleme

Normal geliştirme görevlerinde öncelik canlı önizlemedir.

Canlı önizleme:
- Tarayıcıda çalışmalı.
- Sahne animasyonlarını göstermeli.
- Seslendirmeyi oynatabilmeli.
- Ses ve animasyonu senkronize etmelidir.
- Sahne geçişlerini gerçek zamanlı göstermelidir.
- Kullanıcının videoyu baştan sona izlemesine imkân sağlamalıdır.

Önizleme sırasında gerçek video dosyası üretmek zorunlu değildir.

### B. Gerçek video üretimi

MP4, WebM veya başka bir video dosyası üretimi ayrı bir görevdir.

Kullanıcı açıkça istemedikçe:
- FFmpeg çalıştırma.
- MP4 oluşturma.
- WebM oluşturma.
- Render işlemi başlatma.
- Video dosyası dışa aktarma.

Kullanıcı yalnızca canlı önizleme istiyorsa bu işlemlerin hiçbirini yapma.

## 10. MEVCUT OYNATICI VE İZLEME TAKİBİ

Ders Takip'in mevcut video oynatıcısı ve izleme takibi korunmalıdır.

Gelecekteki geliştirmelerde aşağıdaki özelliklerin zarar görmemesi gerekir:
- Öğrencinin videoyu oynatması ve duraklatması,
- Videoda ileri ve geri gitmesi,
- İzlediği süre ve konumun takip edilmesi,
- Videoyu tamamlayıp tamamlamadığının belirlenmesi,
- Konu sayfasıyla video arasındaki bağlantı.

Yeni video sistemi mevcut oynatıcıyla uyumlu tasarlanmalıdır.

Kullanıcı istemedikçe yeni bir oynatıcıya geçme.

## 11. TEKNİK ÇALIŞMA PRENSİPLERİ

Her görevde önce ilgili kodları ve bağımlılıkları incele.

Kod değişikliğine başlamadan önce:
- Mevcut yapıyı anla.
- İlgili bileşenleri belirle.
- Veri akışını takip et.
- Değişikliğin etkileyeceği alanları tespit et.

Kodlama sırasında:
- Modüler ve sürdürülebilir yapı kullan.
- Gereksiz bağımlılık ekleme.
- Tekrarlanan kodları azalt.
- Mevcut proje standartlarını takip et.
- Hata yönetimini ihmal etme.
- Mevcut API sözleşmelerini koru.
- Kullanılmayan kodları yalnızca görev kapsamındaysa temizle.

Ücretli servisleri, yeni API'leri veya ek maliyet oluşturabilecek altyapıları kullanıcı onayı olmadan devreye alma.

## 12. KALİTE KONTROL

Bir video önizlemesi hazır olduğunda aşağıdaki kontrolleri gerçekleştir:

### Eğitim kontrolü
- Bütün kazanımlar karşılanıyor mu?
- Kaynak içeriğin önemli bölümleri eksiksiz mi?
- Anlatım yaş seviyesine uygun mu?
- Bilgi ve örnekler doğru mu?
- Gereksiz tekrar var mı?
- Öğrencinin öğrenmesini kontrol eden bölümler mevcut mu?

### Görsel kontrol
- Görseller anlatımla uyumlu mu?
- Sahne tasarımları yeterince çeşitli mi?
- Yazılar okunabilir mi?
- Animasyonlar doğru çalışıyor mu?
- Geçişlerde bozulma var mı?

### Ses kontrolü
- Türkçe seslendirme doğal mı?
- Telaffuz hataları var mı?
- Ses dosyaları eksiksiz mi?
- Ses ve animasyon senkronize mi?
- Gereksiz sessizlik veya kesilme var mı?

### Teknik kontrol
- Önizleme baştan sona çalışıyor mu?
- Tarayıcı konsolunda hata var mı?
- Sahne geçişlerinde sorun var mı?
- Mevcut sistemin diğer özellikleri etkilenmiş mi?

Tespit edilen sorunları gizleme. Çözülemeyen sorunları açıkça raporla.

## 13. KULLANICIYLA ÇALIŞMA ŞEKLİ

Kullanıcı her oturumda belirli bir görev verecektir.

Görevi yerine getirmek için yeterli bilgi mevcutsa gereksiz sorular sorma.

Eksik bilgi varsa önce proje dosyalarını incele. Cevabı kodda veya mevcut verilerde bulabiliyorsan kullanıcıdan tekrar isteme.

Kullanıcı açıkça istemedikçe:
- Görevin kapsamını genişletme.
- Alternatif sistemler kurma.
- İlgisiz iyileştirmeler yapma.
- Büyük çaplı refaktör gerçekleştirme.
- Mevcut özellikleri değiştirme.

Görev açık ve uygulanabilir olduğunda doğrudan çalışmaya başla.

## 14. GÖREV SONU RAPORU

Her görev sonunda kısa ve somut bir rapor hazırla.

Raporda:
1. Yapılan işlemler,
2. Değiştirilen dosyalar,
3. Kullanılan veya geliştirilen sahne bileşenleri,
4. Oluşturulan sahne sayısı,
5. Gerçek seslendirme süresi (varsa),
6. Canlı önizleme durumu,
7. Gerçekleştirilen testler,
8. Bilinen eksiklikler ve çözülemeyen sorunlar

belirtilmelidir.

Yapılmamış bir testi yapılmış gibi gösterme.

Önizleme oluşturulmadıysa oluşturulduğunu söyleme.

Gerçek video dosyası üretilmediyse üretilmiş gibi raporlama.

---

# SON TALİMAT

Bu dosya, Ders Takip video sistemi için kalıcı çalışma standardıdır.

Her video geliştirme görevinde bu kurallara uy.

Önce mevcut sistemi anla, sonra görevi uygula.

**Önceliğin hızlıca kod üretmek değil; çalışan sistemi koruyarak pedagojik açıdan güçlü, görsel olarak kaliteli ve teknik açıdan güvenilir bir eğitim videosu deneyimi oluşturmaktır.**