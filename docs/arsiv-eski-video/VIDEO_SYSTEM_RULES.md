# Ders Takip – Kalıcı Eğitim Videosu Üretim Standardı

**Dosya:** `docs/VIDEO_SYSTEM_RULES.md`  
**Sürüm:** 2.2 (Hikâyeli, Hareketli ve Sinematik Anlatım Standardı + Sıfır Kota & Sıfır Clipart + 4 Ders Temalı Sahne Çerçevesi)  
**Hedef:** 5–12. sınıf MEB / Türkiye Yüzyılı Maarif Modeli uyumlu eğitim videoları  
**Görsel format:** 16:9 ana ders videosu, 9:16 dikey kısa video  
**Teknik altyapı:** Next.js 16, React 19, TypeScript, Tailwind CSS, HTML/CSS Motion Graphics, SVG  
**Seslendirme:** Gemini TTS ve Azure Speech HD

> **Öncelik sırası:**
> 1. Kullanıcının mevcut oturumda verdiği açık görev.
> 2. Bu dosyadaki kalıcı kurallar.
> 3. Projenin mevcut mimarisi ve çalışan kodun gereklilikleri.

---

# BÖLÜM 1 – VİDEO SİSTEMİNİN TASARIM FELSEFESİ

## 1.1. Temel hedef

Ders Takip videoları çizgi film, animasyonlu sunum veya PowerPoint benzeri slayt gösterileri değildir.

Hedef, modern eğitim teknolojisi platformlarının ve kaliteli bilimsel anlatım kanallarının görsel diline sahip, profesyonel motion graphics eğitim videoları üretmektir.

Görsel referans alınabilecek yaklaşım:

- **Vox:** Bilgiyi görselleştirme ve veri anlatımı.
- **Coursera:** Temiz, akademik ve anlaşılır görsel dil.
- **Modern EdTech kanalları:** Hareketli diyagramlar, ekran simülasyonları ve infografikler.
- **Profesyonel motion design:** Derinlik, kamera hareketleri, kontrollü geçişler ve ritmik animasyon.

Bu referanslar birebir kopyalanmayacak, yalnızca görsel kalite standardını belirleyecektir.

## 1.2. Değiştirilemez tasarım ilkeleri

1. Konu, karakterden daha önemlidir.
2. Görsel, seslendirmeyi tekrar etmek yerine açıklamalıdır; **ekrana konan her resim, harita öğesi, şema ve her madde seslendirmede tek tek açıklanır** (ekranda kısa 3–7 kelimelik anahtar ifade, seste ise detaylı öğretmen açıklaması; sesin değinmediği hiçbir öğe ekranda bırakılmaz).
3. Her sahne bir öğretim hedefi taşımalıdır.
4. Her sahnede en az bir anlamlı görsel dönüşüm gerçekleşmelidir.
5. Animasyonlar dekorasyon amacıyla değil, öğrenmeyi kolaylaştırmak amacıyla kullanılmalıdır.
6. Gereksiz metin, kart, kutu ve ikon kullanılmamalıdır.
7. **Tek Ekran = Tek Bilgi (Katı Kural):** Bir sahnede yalnızca **tek bir ana fikir ve tek bir görsel odak** bulunmalıdır. İki veya üç farklı kavramı (ör. toplumsal yapı + ekonomi + sanat) tek ekrana sığdırmaya çalışmak yasaktır; farklı konular mutlaka ayrı sahnelere bölünür.
8. Görsel hareket, seslendirmedeki anlamlı ifadelerle senkronize olmalıdır.
9. Öğrencinin dikkati sürekli konu üzerinde tutulmalıdır.
10. Sahneler birbirinin farklı renklerle hazırlanmış kopyaları olmamalıdır.
11. Video süresi önceden sabitlenmez (5 dk / 10 dk gibi yapay hedefler konmaz); önce eksiksiz öğretim planı hazırlanır, gerçek seslendirme süresi esas alınır.

## 1.3. Hikâyeli, Hareketli ve Sinematik Eğitim Videosu Standardı (v2.2)

Ders Takip videoları yalnızca konuyu sıralayan durağan sunumlar değil; öğrencinin izlemek isteyeceği, merak edeceği, keşfedeceği ve öğrenirken bağ kuracağı **hikâyeli, hareketli ve sinematik eğitim deneyimleridir**.

### Dersin Doğasına Uygun Hikâye ve Keşif Seçimi (Zorlama Karakter Yok)

Her video mümkün olduğunca küçük bir hikâye, somut problem veya keşif süreci üzerine kurulur; ancak her konuya zorla karakter veya yapay diyalog eklenmez:

- **Matematik:** Günlük yaşam problemi, keşif, geometrik modelleme ve deneyerek çözme.
- **Fen Bilimleri:** Deney, doğa olayı, bilimsel keşif, laboratuvar ve mikro/makro gözlem.
- **Sosyal Bilgiler / Tarih / Coğrafya:** Tarihî canlandırma, geçmişte yaşanan dönüm noktası, coğrafi keşif ve hareketli harita yolculuğu.
- **Türkçe:** Kısa hikâye, karakter/diyalog veya metin üzerinden anlam keşfi.
- **Bilişim Teknolojileri:** Dijital ortam, veri yolculuğu, canlı arayüz ve teknoloji simülasyonu.
- **İngilizce:** Günlük yaşam senaryoları ve karakterler arası kısa diyaloglar.

*Kural:* Hikâye asla dersin ve MEB kazanımının önüne geçmez; her sahne öğrenme kazanımına doğrudan hizmet eder.

### 5 Aşamalı Esnek Senaryo ve Keşif Akışı

Her video, konunun kapsamına göre esnek uzunluklarda şu anlatım akışını esas alır:

1. **A — Merak Uyandıran Açılış (İlk 10–20 sn):** Bir problem, ilginç olay veya merak uyandıran soruyla doğrudan anlatımın içine gir. İlk saniyelerde uzun tanımlar, kavram listeleri veya *"Merhaba arkadaşlar / Bugün ... öğreneceğiz"* kalıpları kullanma. Öğrencinin zihninde *"Acaba bunun cevabı ne?"* sorusu oluşmalı.
2. **B — Problemi veya Konuyu Keşfetme:** Ortamı, nesneleri ve bilinmeyen noktayı görsel olarak ortaya koy; kamera hareketleriyle kritik ayrıntılara dikkat çek.
3. **C — Bilginin Görselleştirilmesi:** Temel bilgiyi durağan metinlerle değil, ekranda fiziksel olarak gerçekleşen hareketli animasyonlarla (nesne gruplandırma, şekil dönüşümü, ışın/parçacık hareketi, harita canlandırma, veri yolculuğu) göster.
4. **D — Çözüm ve Keşif:** Açılış sorusunun cevabına adım adım ulaş; formül, işlem veya neden-sonuç bağını anlamlı görsel dönüşümle kanıtla.
5. **E — Pekiştirme:** Kısa bir soru veya yeni bir örnek sun; düşünme süresi (`pauseAfterSec`) bırak, cevabı görsel olarak açıkla ve öğrenilen bilgiyi yeni bir duruma uygula.

### Görsel Çeşitlilik ve Sinematik Akış Kuralı

- Her sahne için önce şu soruyu yanıtla: **"Bu sahneyi öğrenci sadece dinlemek yerine görerek nasıl daha iyi anlayabilir?"**
- Aynı dikdörtgen, kart, formül, metin kutusu ve basit şekil animasyonlarını video boyunca tekrarlama. Aynı bileşen farklı sahnelerde kullanılacaksa görsel bağlamı, kadrajı ve kullanım amacı değişmelidir.
- Her sahnede aynı geçişi kullanma; anlatımın akışına göre kamera hareketiyle geçiş (`camera-pan`, `zoom-through`), hareketli maskeleme (`masked-reveal`, `iris-reveal`), ölçek/dönüşüm (`scale-morph`), katmanlı geçiş (`layered-slide`) ve görsel devamlılık sağlayan `match-cut` geçişlerini çeşitlendir.

---

# BÖLÜM 2 – KESİN YASAKLAR

Kodlama ajanı aşağıdaki kuralları istisnasız uygulamalıdır.

## 2.1. Karakter ve figür kullanım kuralı (Konu Odaklı Esneklik)

Gereksiz çizgi film maskotu, chibi karakter, konuşan nesne veya sırf ekranı doldurmak için konulan süs karakterleri kullanılmaz *(9:16 Short formatı bu kısıtın dışındadır)*.

**İzin verilen ve teşvik edilen kullanımlar:** Karakter veya insan figürü **konuyu doğrudan somutlaştırıyorsa** kullanılabilir:
- **Fen / Fizik / Matematik örnekleri:** Aynalar konusunda bir çocuğun/kişinin aynadaki yansımasını göstermek, kuvvet ve hareket konusunda iten/çeken kişi çizmek, gölge veya perspektif deneyinde gözlemci konumunu göstermek.
- **Günlük hayat / Sosyal / Türkçe senaryoları:** Özellikle 5–6. sınıfta kısa bir diyalog, problem durumu veya tarihî/kültürel sahne canlandırmak.
- **Tarihî şahsiyetler:** Portre, fotoğraf, belge veya sade illüstrasyon.

Kullanılan karakter sade, profesyonel ve konunun önüne geçmeyen modern illüstrasyon/vektör stilinde olmalıdır; abartılı çizgi film tepkileri ve dikkat dağıtan sürekli zıplama hareketleri yapılmaz.

## 2.2. PowerPoint ve statik kutu tasarımı yasağı

Şu tasarım alışkanlıkları yasaktır:

- Tüm videoyu yalnızca başlıklı metin kutularını sırayla ekrana getirerek anlatmak.
- Ekranı 5 veya daha fazla eşit kutuya bölüp sıkışık metin yığmak.
- Bütün sahnelerde aynı arka plan ve yerleşimi kopyalamak.
- Sadece `opacity` ile giriş yapan, görsel dönüşüm içermeyen statik slaytlar.
- Hareket ediyor gibi görünen fakat bilgiyi değiştirmeyen dekoratif nesneler.

**Kural:** Özet, karşılaştırma veya özellik sayma sahnelerinde 3–4 kartlı temiz bir düzen kullanılabilir. Ancak kartlar tek başına videonun ana anlatım dili olamaz; **Tek Ekran = Tek Bilgi** ilkesiyle aynı sahnede bağımsız alt konular birleştirilmez ve içerik sahneleri görsel dönüşümle desteklenir.

**Geriye dönük netlik kuralı (mevcut kart kullanan sahneler):** Yan yana/birlikte duran kartlarda `opacity: 0.2–0.35` soluk bekletme, tahmini `progress` aralıklarına bağlı parlama (halo `rect`), kenarlık kalınlaşması veya büyüme (`scale(1.02–1.07)`) yapılmaz *(düşünme sorularının cevap kartları hariç)*.

## 2.3. Sahte hareket yasağı

Aşağıdakiler tek başına animasyon kabul edilmez:

- Sadece `opacity: 0 → 1`.
- Sadece `translateY`.
- Sadece kartların sırayla görünmesi.
- Bütün sahneye sürekli `scale` uygulanması.
- Rastgele floating ikonlar.
- Sürekli dönen dekoratif daireler.
- Sadece arka planın renk değiştirmesi.

Bunlar gerektiğinde yardımcı hareket olarak kullanılabilir; ancak her sahnede mutlaka en az bir **gerçek görsel dönüşüm** bulunmalıdır:

- Bir ışık ışını kaynağından çıkar ve yüzeye ulaşır.
- Bir veri akışı ham veriyi işlenmiş bilgiye dönüştürür.
- Bir grafik, veri geldikçe çizilir.
- Bir devre, bağlantılar tamamlandıkça çalışmaya başlar.
- Bir uygulama arayüzünde kullanıcı işlemi yapılır ve sonuç oluşur.
- Bir haritada bölgeler sırayla belirginleşir.
- Bir geometrik şekil dönüşerek yeni bir şekle ulaşır.

## 2.4. Sabit progress bölme yasağı

Şu tarz zamanlama kesinlikle kullanılmayacaktır:

```ts
const revealAt = durationSec * 0.48;
const answerAt = durationSec * 0.75;
const animationTime = progress * 12;
```

Bunlar seslendirmeden bağımsız tahminlerdir ve senkron kaymasına neden olur. Bunun yerine:

- `narrationScript`
- `narrationSegments`
- `cueStage`
- `hasReachedCue`
- `cueProgress`
- `cueBeats`

kullanılmalıdır. Her önemli görsel olayın seslendirmede karşılık geldiği belirli bir kelime veya ifade bulunmalıdır.

## 2.5. Görsel Seçim Kuralları, Sıfır-Kota ve Sıfır-Clipart Standardı

Yüzlerce videoyu kotaya takılmadan tutarlı kalitede üretebilmek için **AI görsel kotasına bağımlı sahne tasarımı yapılmaz** ve **elle yazılmış ham SVG clipart çizimleri kesinlikle yasaktır**.

**Temel İlke (Sıfır Süs):** Her görsel, sahnede anlatılan bir bilgiyi taşımalıdır. Taşımıyorsa koyma; süs amaçlı görsel veya gereksiz stok fotoğraf kullanma.

**Tür Seçimi (4 Katmanlı Kural):**
- **Gerçek fotoğraf (telifsiz, doğrulanmış):** Öğrenci nesnenin **gerçek görünümünü** tanıyacaksa (tarihî/kültürel eser, mimari yapı, coğrafi oluşum, gerçek donanım/sensör, mikroskobik görüntü) Wikimedia Commons vb. CC0 / Public Domain / CC-BY-SA kaynaklı gerçek fotoğrafı `public/video-assets/<konu-slug>/` klasörüne indirip `videoAssetUrl('<konu-slug>/...')` ile kullan. Kaynağını, lisansını ve gerçekten doğru nesneyi gösterdiğini `SOURCES.md` içinde doğrula; kontrol edemiyorsan bunu belirt.
- **Gerçek harita:** Konum veya coğrafya anlatılıyorsa yamuk SVG yerine projede yerleşik **Natural Earth 50m gerçek vektör haritası** (`EurasiaAtlasMap` / `eurasiaGeoData.ts`) kullan. Tarihî sınırlar için döneme ait doğrulanmış harita kullan.
- **Sade ve tutarlı SVG:** Öğrenci **işleyişi veya ilişkiyi** anlayacaksa (süreç, sistem, akış, grafik, diyagram, optik/bilimsel düzenek veya öğrencinin zaten bildiği basit günlük nesne — ör. kaktüs, bitki, top, kalem vb.) gerçek fotoğraf arama; sade geometrik primitifler (`rect`, `circle`, `line`, `rx`), palet uyumu ve tutarlı `strokeWidth` ile temiz SVG kullan *(aynalar konusunda kişinin yansımasını göstermek veya kısa diyalog canlandırmak gibi doğrudan konuya hizmet eden sade figürler kontrollü olarak kullanılabilir)*.
- **Marka ve uygulama ikonları:** Genel arayüz ikonları için **`lucide-react`**; Chrome, WhatsApp gibi bilinen marka/uygulama ikonları için hazır ikon kütüphanesi veya resmî SVG dosyası kullan. **Elle veya hafızadan çizme.**

**Sınırlar ve Yasaklar:**
- **Tek kavram = tek fotoğraf:** Bir kavram için tek fotoğraf kullan. Birden fazla fotoğrafı yalnızca kazanım **karşılaştırma veya ayırt etme** gerektiriyorsa (ör. farklı açı/çeşit öğretiliyorsa) kullan.
- **Ham SVG Clipart Yasağı:** LLM'in koordinat tahminiyle tarihî/mimari/doğa sahnelerini (çadır/yurt, dağ, cami, medrese, şehir silueti, hayvan, kalabalık vb.) `<path>` / `<polygon>` ile clipart gibi çizmesi kesinlikle yasaktır.
- **Fotoğraf bulunamazsa:** Clipart çizme; etiketli sade şema veya metin kartı kullan ve eksiği kullanıcıya bildir.
- **Temsilî içerik dürüstlüğü:** Gerçek görüntüsü olmayan kişi veya eseri gerçekmiş gibi üretme; temsilî görseli açıkça **"temsilî"** diye etiketle.
- **Sahte metin çubuğu (bar-placeholder) yasağı:** Kitabe, mektup, ferman, belge veya yazılı metin öğeleri gösterilirken yatay siyah/gri çubuklarla (`h-2.5 rounded-full` vb.) grafik/iskelet benzeri sahte satırlar çizilmez; parşömen/belge yüzeyinde gerçek okunabilir metin veya kısa tarihî alıntı satırları (`clip-path`/belirme animasyonuyla) gösterilir.
- **Ortak Ders Temalı Sahne Çerçevesi (`app/src/video-preview/kit/VideoStageFrame.tsx`):** Yeni videolarda 4 ders temalı standart arka plan ve zarif kenarlık sistemi kullanılır (`fen`, `sosyal`, `bilisim`, `matematik`). Ekranın içi tıka basa kutuyla doldurulmaz; **ferah ve boş nefes alanları** bırakılır.
- **Çoklu Kartlarda Eşit Görsel Standardı & İkon+Hap Yasağı (`CARD_MEDIA_MISSING`):** Bir sahnede birden fazla örnek/kavram kartı (`grid-cols-2..5` vb.) yer alıyorsa ve kartlardan en az birinde `<img>` fotoğraf kullanılıyorsa, **tüm kartlarda** kendi konusunu gösteren gerçek `<img>` bulunmalıdır. Bir kartta gerçek fotoğraf varken diğer kartın görsel alanını boş renkli kutu + `lucide-react` ikonlu hareketli hap (`placeholder pill`) ile geçiştirmek kesinlikle yasaktır.
- **Görsel–Başlık Anlamsal Uyumu (Alakasız Stok Görsel Yasağı):** Her fotoğraf, bulunduğu kartın başlığı ve alt metniyle doğrudan ve somut biçimde örtüşmelidir.
- **Zorunlu Kod Öncesi Kontrol Tablosu:** Koda başlamadan önce her sahne için `| Sahne | Görsel | Neyi öğretiyor? | Tür (fotoğraf / SVG / ikon / harita / yok) |` tablosu çıkarılır. **"Neyi öğretiyor?"** sorusuna net cevap verilemeyen görsel eklenmez/silinir.
- **Zorunlu Öğrenci-Odaklı Örnek Seçimi (Pedagojik Uyum):** Günlük yaşam örnekleri seçerken yetişkin/ev tamiri dünyasına ait uzak örnekler (matkap, merdiven, mutfak gereci vb.) yerine **hedef sınıf düzeyindeki öğrencinin kendi okul, sınıf ve arkadaşlık dünyasından** somut örnekler seçilir (ör. kalem/silgi paylaşımı, ders notu/kitap verme, zorda kalan arkadaşına destek olma).
- **SVG Diyagramlarda Etiket–Çizgi, Metin–Metin ve Şekil–Metin Çakışması Yasağı:** İç içe halkalar, oklar ve diyagramlarda metin etiketleri asla kenar çizgilerinin (`stroke`), başka metinlerin (`TEXT_TEXT_OVERLAP`) veya hareketli/yabancı şekillerin (`SHAPE_TEXT_OVERLAP`, ör. su hapının monomer dairesi üstüne binmesi) üzerine basılmaz; hap/rozet kutularının genişliği içindeki metni taşmayacak kadar geniş tutulur (`TEXT_EXCEEDS_PILL`), bantlar arasında yeterli boşluk bırakılır ve etiketler güvenli yörüngeye/bandın tam ortasına yerleştirilir.

## 2.6. Çocuksu efekt yasağı

Aşağıdaki efektler kullanılmayacaktır:

- Sürekli zıplayan nesneler.
- Aşırı elastik hareketler.
- Emoji patlamaları.
- Konfeti yağmuru.
- Çizgi film patlamaları.
- Sürekli titreyen yazılar.
- Gereksiz ekran sallama.
- Her nesneye ayrı pop sesi.
- Yapay ve rahatsız edici elektronik bip sesleri.

Motion tasarım dili profesyonel, kontrollü ve modern olmalıdır.

---

# BÖLÜM 3 – GÖRSEL TASARIM SİSTEMİ

## 3.1. Modern açık tema kimliği

Varsayılan görünüm **modern, ferah ve yüksek kontrastlı açık temadır** (gündüz/sınıf ekranlarında yansıma yapmayan, saf `#FFFFFF` olmayan zarif açık-nötr estetik):

- **Taban arka plan:** Kırık beyaz / buz grisi nötr yüzey (`#F4F6FA` → `#EDF1F7` çok hafif gradyan veya çok düşük opaklıklı mimari grid / ince nokta dokusu).
- **Yüzeyler:** Temiz beyaz/cam etkili paneller (`#FFFFFF` / `rgba(255,255,255,0.92)`), zarif ince kenarlık (`#E2E8F0`), kontrollü yumuşak gölge.
- **Konuya özel vurgu rengi:** Her derste tek bir ana vurgu rengi; ikincil renkler yalnızca anlam ayrımı gerektiğinde.
- **Sahne içi yüksek kontrast odak alanı (istisna):** Optik/ışık, uzay veya devre gibi *yalnızca fiziksel olarak karanlıkta daha net görünen* fen deneylerinde *tüm sahneyi koyulaştırmak yerine* açık zemin üzerinde bir koyu deney penceresi (`#0F172A`) kullanılabilir. Tarih, sosyal bilgiler, kültür, edebiyat, matematik veya arşiv simülasyonu sahnelerinde **kesinlikle koyu/lacivert (`bg-slate-900`) blok kullanılmaz**; her zaman açık, ferah stüdyo panelleri kullanılır.
- **Rastgele renk değişimi yasağı:** Her sahnede rastgele tema/palet değiştirilmez.

Önerilen modern açık palet:

| Kullanım | Renk |
|---|---|
| Ana açık arka plan | `#F4F6FA` → `#EDF1F7` |
| Yükseltilmiş yüzey / panel | `#FFFFFF` (`border: #E2E8F0`) |
| İkincil yumuşak yüzey | `#EBF0F7` |
| Ana metin | `#0F172A` |
| İkincil metin | `#475569` |
| Bilgi vurgusu | `#0284C7` (yumuşak zemin: `#E0F2FE`) |
| Başarı / sonuç | `#059669` (yumuşak zemin: `#ECFDF5`) |
| Uyarı / vurgu | `#D97706` (yumuşak zemin: `#FFFBEB`) |
| Hata / yanlış | `#E11D48` (yumuşak zemin: `#FFF1F2`) |
| Koyu deney odak penceresi *(yalnızca gerektiğinde)* | `#0F172A` |

> **Kontrast & CSS Güvenlik Kuralları:**
> - Açık zemin üzerinde beyaz, düşük opaklıklı (`opacity < 0.65`) veya açık pastel alt başlık/etiket metni (`#7dd3fc`, `#bfdbfe`, `#e9d5ff` vb.) **kesinlikle kullanılmaz**; her rozet/kart/etikette açıkça yüksek kontrastlı koyu metin rengi (`#0F172A`, `#334155`, `#0369A1`, `#047857`, `#B45309` veya `text-slate-900` / `text-teal-950` / `text-amber-950`) belirtilmelidir.
> - **İlk Kare (`t = 0`) ve Sıralı Gösterim Kuralı:** Sahne açıldığında (`t = 0` / oynatılmadan önceki kare) ana odak (ilk kart, sol/merkez görsel, diyagram veya açılış sahnesi) her zaman tam net ve tam opak (`opacity: 1`) görünür — ana kart veya ilk fotoğraf `opacity-80` gibi değerlerle soluk bekletilmez; hiçbir dış çerçeve/panel `opacity: 0` ile boş beyaz kutu bırakılmaz. Buna karşılık **sağdaki (veya ikincil) bilgi kartları, sonuç kutuları ve madde listeleri** sırası geldiğinde `CueReveal` ile açılır; **karşılaştırma / öncesi-sonrası (`before-after`) sahnelerinde** ise (ortada dönüşüm oku varken sağ tarafın boş kalmaması için) sıradaki hedef görsel sırası gelene kadar soluk önizleme (`opacity-30`) olarak durup kendi cue'sunda `opacity-100`'e geçebilir *(soru/düşünme sahnelerindeki cevap kartları ise yalnızca `pauseAfterSec` sonrası açılır)*. **İlk Cümle–Görsel Eşzamanlılığı & Boş Sütun Yasağı:** Seslendirme tek bir cümlede birden fazla öğeyi/hâli arka arkaya sayıyorsa (ör. *"katı, sıvı ve gaz"*, *"X, Y ve Z"*), her bir öğe **kendi kelimesi söylendiği anda** ekranda açılmalıdır; cümle boyunca ekranın 2/3'ünü boş bırakıp diğer öğeleri sonraki cümlelere ertelemek yasaktır. Ayrıca bir görsel kartta henüz seslendirmede söylenmemiş dönüşüm/sonuç etiketi (`Katı → Sıvı` gibi) erkenden gösterilmez. **Görünüp Kaybolma (Flicker) Yasağı:** İkincil kartlarda `|| props.progress < 0.05` gibi geçici açılış koşulu kesinlikle kullanılmaz (kart ilk saniyede görünüp kaybolup sonra tekrar görünür); her öğe ya baştan sona kalıcı (`visible={true}`) olur ya da yalnızca kendi cue'su geldiğinde monotonik olarak açılır.
> - Aynı elementte `absolute` ve `relative` Tailwind sınıfları **asla birlikte kullanılmaz** (`relative`, `absolute`'ı ezerek `top/bottom` yerleşimini sıfırlar ve sahne içeriğinin kaybolmasına yol açar).

## 3.2. Tipografi ve güvenli yerleşim bölgeleri (`1280×720` — Akıllı Tahta Okunabilirlik Standardı)

`VideoStageFrame` sabit `1280×720` tuvalini kapsayıcı genişliğine göre oranladığı için mobilde orantılı küçülür, akıllı tahtada (ör. `1920×1080` tam ekran) 1.5× büyür. Arkada oturan öğrencilerin net okuyabilmesi için aşağıdaki alt sınırlar zorunludur:

- **Sahne başlıkları (`VideoStageFrame` `title`):** `42 px` (üst rozet `eyebrow`: `16 px`, sağ rozet `rightTag`: `18 px`, alt `caption`: `21 px`).
- **Kart başlıkları / ana odak ve soru metinleri:** `24–34 px`.
- **Açıklayıcı gövde metni:** `19–24 px`.
- **Etiket, rozet, buton ve küçük yardımcı metin:** **Minimum `18 px`** (`13–17 px` gibi küçük sınıf içi okunmayan etiketler kullanılmaz; yalnızca kaynak/lisans dipnotu `14 px` olabilir).
- **Tam ekran altyazı (`VideoPreviewPlayer`):** Normal/mobil görünümde `text-xs sm:text-sm`, tam ekranda (`isFullscreen`) `text-lg sm:text-xl lg:text-2xl` kullanılır.
- Bir sahnede tercihen **15–20 kelimeden fazla ekran metni** kullanılmamalıdır; seslendirmede söylenen bütün cümleler ekrana yazılmamalıdır.
- 16:9 sahnelerde en az **%5 güvenli kenar boşluğu** bırakılmalıdır.

**Zorunlu dikey güvenlik bölgeleri (`1280×720`) — sıfır çakışma:**

- Başlık bandı: `y: 55–125` (üst sol rozetle çakışmamalı)
- Ana görsel / dönüşüm alanı: `y: 140–500`
- Kısa açıklama / eksen etiketi: `y: 500–540`
- Sahne içi alt bant (`VideoStageFrame` `caption`): `top-[590px]` (`y: 590`) konumundadır. `caption` kullanılan sahnelerde ana içerik alanı **`top-[134px]` – `bottom-[144px]`** (`y <= 576`) sınırını aşmamalıdır; `bottom-[106px]` / `bottom-[112px]` gibi daha aşağı inen kapsayıcılar yasaktır.
- **Sabit Yükseklikli Kart Taşması Yasağı:** `h-[400px]` vb. sabit yükseklikli HTML kartlarında iç elementlerin toplam yüksekliği kutuyu aşıp kenarlığın dışına sarkmamalıdır; kartlarda `overflow-hidden`, iç listelerde `min-h-0` ve dengeli `space-y` / `py` boşlukları kullanılır.
- Düşünme sayacı (`ThinkTimer`): açıklama metninden **en az `24–36 px`** aşağıda (kutu yüksekliği `48 px`, yani merkez `y >= metin_y + 48`).
- Alt altyazı güvenlik boşluğu: **`y >= 635`** alanına ana metin, kart veya sayaç yerleştirilmez.
- **Görsel / Fotoğraf Kart Sığdırma, Taşma ve En-Boy Oranı Kuralı:** Kart içinde gerçek fotoğraf (`<img>`) kullanılırken karta `min-h-0 overflow-hidden` ve görsel çerçevesine sabit yükseklik (`h-[260px]–h-[290px] shrink-0`) veya görselle uyumlu `aspect-*` oranı verilir (`flex-1` içinde kontrolsüz `<img>` bırakılmaz). Fotoğraf çerçevenin/ekranın dışına taşmamalı ve çerçeve içinde yarım/boş şeritli kalmamalıdır; dikey fotoğraf yatay kutuya sıkıştırılmak yerine ya çerçeve dikey orana göre (`col-span-4` / `col-span-5`) kurulur (yanına bilgi/alıntı sütunu konur) ya da **webden telifsiz/serbest lisanslı uygun en-boy oranında görsel** bulunup `public/video-assets/<konu-slug>/` altına yüklenir. Yan sütundaki bilgi kartları `justify-between` ile birbirinden uzaklaştırılıp arada boşluk bırakılmaz; **`justify-center gap-4`** ile dengeli ve bütüncül gruplanır. Tarihî eser, anıt, yazıt, tablo ve mimari fotoğraflarında eserin üstünü/yanını kesen `object-cover` yerine eserin tamamını gösteren **`object-contain`** kullanılır (`object-cover` yalnızca arka plan manzara dokuları içindir).
- **Fotoğraf Üstü Etiket / Rozet Yasağı:** Tarihî eser, portre ve arşiv fotoğraflarını gösteren kartlarda (`PhotoFrame` vb.) kategori/kimlik etiketleri (`badge`) **`absolute top-* left-*` ile fotoğrafın üzerine bindirilmez**; fotoğrafın üstünü/detayını kapatmamak için etiket kartın üst başlık alanına (fotoğraf çerçevesinin hemen üstüne) veya alt bilgi bandına yerleştirilir *(yalnızca donanım/diyagram üzerinde belirli bir noktayı ok/kutuyla işaretleyen teknik çağrı etiketleri bu kuralın dışındadır)*.
- **Farklı Fotoğraflarda Yarı Saydam Üst Üste Bindirme (Double-Exposure) Yasağı:** Farklı kadraj veya nesneye sahip iki ayrı `<img>` fotoğrafı aynı kapsayıcı içinde `opacity` geçişiyle üst üste bindirilmez (ara karelerde iki alakasız görüntünün birbirine karışıp hayalet görüntü oluşturmasına yol açar). Farklı iki fotoğraf karşılaştırılacaksa yan yana ayrı kartlar veya `clip-path` perdesi kullanılır; aynı nesnenin zamanla renk/kararma değişimi gösterilecekse tek `<img>` üzerinde kontrollü renk/filtre katmanı uygulanır (`IMAGE_DOUBLE_EXPOSURE_RISK` = 0 hata).
- **Harita & Tam Alan SVG Doluluk Kuralı (Yarım Görünüm / Boş Şerit Yasağı):** Bir kutuyu veya sahneyi tam doldurması gereken harita (`EurasiaAtlasMap` / `CenteredAtlasMap`) ya da arka plan SVG'lerinde `viewBox` en-boy oranı kapsayıcı kutudan farklı olduğunda varsayılan `meet` davranışı kenarlarda boş şeritler ve yarım görünüm oluşturur. Kapsayıcıyı dolduran harita ve arka plan SVG'lerinde mutlaka **`preserveAspectRatio="xMidYMid slice"`** kullanılır; harita üzerindeki işaretçi, rota ve etiketler `slice` sonrası görünür kalan güvenli merkez bölgesinde konumlandırılır ve taşma/yarım kalma yapmaz. Büyük harita kutuları altyazı güvenlik sınırı olan `y >= 635` (`bottom-[92px]`) üstüne kadar dengeli şekilde uzatılır; ekranın altında gereksiz geniş boşluk (`bottom-[154px]` vb.) bırakılmaz. **Ayrıca `EurasiaAtlasMap` / `CenteredAtlasMap` (`absolute inset-0`) bir `grid`/`flex` sütunu (`col-span-*`) içinde kullanılıyorsa kapsayıcı `<div>` mutlaka `relative min-h-0 overflow-hidden` sınıflarını taşımalıdır** (`MAP_CONTAINER_MISSING_RELATIVE` = 0 hata).
- **Harita Merkezleme & Kenar Kilidi Kuralı (Anadolu / Batı Bölgeleri):** `eurasia-physical.jpg` (`24°E–138°E`) üzerinde Anadolu (`26°E–45°E`) gibi sol kenara yakın bölgelere yakınlaşırken ham `EurasiaAtlasMap` (`cameraOriginX`) kullanılmaz (sol kenara sıkışma ve etiket çakışması üretir). Bunun yerine `app/src/video-preview/kit/` içindeki **`CenteredAtlasMap`** + `projectCenteredMap` (`getClampedMapCenter` sınır kilidiyle `cx ∈ [640/zoom, 1280 - 640/zoom]`) kullanılır; böylece hedef bölge ekranın ortasında yer alır ve sol/sağ/üst/alt kenarlarda asla boş mavi şerit (`#D3E5F2`) oluşmaz. Haritanın sol/sağ kenarına yakın etiketlerde `anchor="start"` / `anchor="end"` kullanılır.
- **Askerî / Taktik Manevra Sahnesi Kuralı:** Turan Taktiği gibi askerî manevra sahnelerinde yalnızca iki düz dikdörtgen kutuyu çarpıştırmak yerine stilize süvari/piyade birlik ikonları, yönlü kesikli iz okları ve çakışmayan koordinatlar kullanılır.
- SVG katman sırası (z-order): Hareket eden öğeler her zaman sabit arka katmanlardan **sonra** render edilmeli ve diğer metin/simge alanlarıyla çakışmamalıdır.

## 3.3. HTML/CSS ve React önceliği

Sahne tasarımında temel tercih sırası:

1. React bileşenleri.
2. HTML yapıları.
3. Tailwind CSS.
4. Özel CSS animasyonları.
5. Projede mevcut motion altyapısı.
6. Gerektiğinde SVG.
7. Gerçekten gerektiğinde Three.js / WebGL.

SVG yalnızca grafikler, matematiksel şekiller, bilimsel diyagramlar, harita çizimleri, ışın/akış yolları ve karmaşık geometrik görselleştirmeler için kullanılmalıdır; ekranı dikdörtgen kutularla doldurmak için gerekçe değildir.

## 3.4. Hareket mimarisi

Her sahne en az üç hareket katmanından oluşacak şekilde tasarlanmalıdır:

- **Katman 1 – Ana görsel hareket:** Öğrenme hedefini açıklayan temel dönüşüm (ör. veri noktalarının birleşerek grafiğe dönüşmesi).
- **Katman 2 – Destekleyici hareket:** Ana dönüşümü anlamayı kolaylaştıran ikincil hareket (ör. kritik veri noktasının vurgulanması).
- **Katman 3 – Kamera ve odak hareketi:** Görselin belirli bir bölümüne yaklaşma, uzaklaşma veya odağı değiştirme (ör. kritik kesişim noktasına zoom).

Her katmanın her sahnede sürekli hareket etmesi gerekmez; gereksiz hareketten kaçınılmalıdır.

## 3.5. Hareket araçları

Tercih edilen teknikler: `spring`, `interpolate`, `transform: translate / scale / rotate`, `clip-path`, `stroke-dasharray` / `stroke-dashoffset`, `mask`, CSS 3D transform, kamera ölçekleme/odak geçişleri, CSS grid/flex düzenlerinin canlı dönüşümü ve SVG path morphing.

Animasyonlar zaman çizelgesine bağlı ve **deterministik** olmalıdır. Aynı sahne aynı zaman konumunda her oynatıldığında aynı görsel sonucu üretmelidir. Rastgelelik kullanılacaksa sabit seed kullanılmalıdır.

---

# BÖLÜM 4 – SAHNE ARKETİP KÜTÜPHANESİ

Videolarda monotonluğu önlemek için konunun akışına uygun olarak **birden fazla sahne arketipi** (tercihen 4–6 farklı arketip) bir arada kullanılır. Arka arkaya farklı arketip kullanmak tercih edilir; ancak konu akışı gerektiriyorsa (örneğin art arda iki harita olayı veya iki süreç adımı) aynı arketip farklı kadraj/hareket koreografisiyle arka arkaya kullanılabilir.

1. **A – Live Interface Simulation (`interface-simulation`):** Gerçekçi uygulama, araç veya cihaz arayüzü. Zorunlu: işaretçi/odak hareketi, gerçekleşen işlem, arayüzün değişmesi ve sonucun oluşması. Statik ekran görüntüsü kabul edilmez.
2. **B – Before / After Transformation (`before-after`):** İlk durum → değişimi başlatan işlem → eski yapının dönüşmesi → yeni yapının ortaya çıkması. İki statik kutuyu yan yana koymak yeterli değildir.
3. **C – Process Flow Animation (`process-flow`):** Akış çizgileri çizilir, bağlantılar sırayla kurulur, veri/enerji hareket eder, sonuç oluşur. Kutuların sırayla belirmesi yeterli değildir.
4. **D – Data Visualization (`data-visualization`):** Veriler aşamalı görünür, grafik veriye göre büyür/çizilir, kritik değer vurgulanır ve sonuçla ilişkilendirilir.
5. **E – Macro / Micro Focus (`macro-focus`):** Genel görünüm → kontrollü yaklaşma → detayın belirginleşmesi → gerektiğinde bütüne dönüş.
6. **F – Interactive Knowledge Challenge (`knowledge-challenge`):** Soru ve görsel problem → düşünme süresi (3-2-1 geri sayım uygulanabilir) → cevabın görsel dönüşümle açıklanması. **Cevap, seslendirme açıklamadan önce kesinlikle gösterilmez.**
7. **G – Spatial / Geometric Transformation (`spatial-transformation`):** Gerçek geometrik dönüşüm (döndürme, ışın yönü değişimi, açınım, kesit, katman ayrımı), nedeninin ve sonucunun görsel açıklaması.
8. **H – Timeline / Geographic Reveal (`timeline-map`):** Zaman veya konum ekseni üzerinde ilerleme, olayların/bölgelerin anlamlı sırayla ortaya çıkması ve kritik noktanın vurgulanması.

*Sırf çeşitlilik sağlamak için konuya uymayan sahne tipi kullanılmamalıdır.*

---

# BÖLÜM 5 – SAHNE HAREKET KOREOGRAFİSİ

## 5.1. Her sahne için zorunlu görsel olay

Her sahneyi hazırlamadan önce şu soru cevaplanmalıdır: **"Bu sahnede ekranda fiziksel olarak ne değişiyor?"**

- **Kabul edilebilir:** Işık ışını yüzeye ilerleyip yansıyor; ham veri noktaları işlenip grafiğe dönüşüyor; arayüzde dosya yüklenip sonuç oluşuyor; şekil açılarak açınıma dönüşüyor.
- **Kabul edilemez:** Başlık ekrana geliyor; kartlar sırayla beliriyor; metinler yukarı kayıyor; arka plan renk değiştiriyor.

## 5.2. Saniyelik hareket yoğunluğu

- Her `1–3` saniyede anlamlı bir görsel gelişme.
- Her önemli seslendirme ifadesinde karşılık gelen görsel olay.
- Ortalama `3–5` saniyede bir yeni görsel odak.
- `8` saniyeden uzun süre aynı statik kompozisyonun korunmaması *(karmaşık açıklamalarda iç hareket devam eder)*.

## 5.3. Sinematik kamera hareketleri, geçişler ve derinlik

Kamera hareketleri rastgele değil, anlatılan bilgiyi desteklemek için kullanılır (sürekli amaçsız zoom yasaktır):

- **Zoom in:** Önemli ayrıntıya, kritik açıya veya kilit kavram noktasına yaklaşma.
- **Zoom out:** Parçadan bütüne çıkarak büyük resmi gösterme.
- **Pan:** Yatay veya dikey kamera hareketiyle sahne içinde yön/süreç takip etme.
- **Tracking:** Hareket eden nesneyi, ışını, veri paketini veya rotayı takip etme.
- **Parallax:** Arka plan, orta plan ve ön plan arasında derinlik hissi oluşturma.
- **Perspective shift:** Kontrollü görüş açısı değişimiyle yapı/katman algısını güçlendirme.
- **Scene reveal:** Yeni ortamı, haritayı veya nesneyi maske/perde açılımıyla ortaya çıkarma.

**Sahne geçiş çeşitliliği:** Her sahnede yalnızca `crossfade` kullanma. Konunun bağlamına göre `camera-pan`, `zoom-through`, `masked-reveal`, `iris-reveal`, `scale-morph`, `layered-slide` veya görsel devamlılık sağlayan `match-cut` geçişlerini ölçülü ve profesyonel biçimde çeşitlendir. (`/video-onizleme` sahnelerinde `app/src/video-preview/kit/CinematicStageRig.tsx` içindeki `CinematicCameraLayer`, `ParallaxDepthLayer` ve `SceneRevealMask` kullanılabilir; Remotion sahnelerinde `CinematicCameraRig` + `cameraTimeline` kullanılır.)

Katmanlı derinlik: (1) Temiz sade arka plan, (2) Öğrenme hedefini taşıyan ana görsel/sistem/diyagram, (3) Vurgu, ölçüm çizgisi, etiket veya kritik detay.

---

# BÖLÜM 6 – SES VE SENKRONİZASYON STANDARDI

## 6.1. Seslendirme önceliklidir

Üretim sırası:
1. Öğretim hedefini belirle.
2. Senaryoyu yaz (doğal Türkçe, öğretmen gibi, doğrudan öğrenciye hitap eden).
3. Senaryoyu anlamlı `narrationSegments` parçalarına ayır.
4. Seslendirmeyi oluştur.
5. Mevcut `wordTimings` verisini kontrol et.
6. `wordTimings` yoksa `narrationSegments` üzerinden zamanlamayı kullan.
7. Görsel `cueBeat` olaylarını seslendirme ifadelerine bağla.
8. Animasyonları cue sistemine bağla.
9. Önizlemede senkronu kontrol et.

## 6.2. Mevcut TTS uyumluluğu ve boş `wordTimings` kuralı (KRİTİK)

Desteklenmesi gereken sistemler:
- **Gemini TTS** (`gemini:Kore` dahil).
- **Azure Speech HD** (`MAI-Voice-2.1` dahil).

Her iki sistem de `wordTimings: []` döndürebilir. Bu nedenle:
1. `VideoPreviewPlayer.tsx` içindeki `estimateWordTimingsFromNarration(scene, activeAudio?.durationSec)` yedeği (`narrationSegments` + `pauseAfterSec` + noktalama ağırlıkları) **asla devre dışı bırakılmamalıdır**.
2. Soru/cevap ve düşünme sahnelerinde **hem** `hasReachedCue` ifadesi doğru cevap segmentinin ilk sözcüklerine (`'Doğru cevap B'` gibi, asla soru metninde geçen bir kelime değil) bağlanmalı, **hem de** `fallbackProgress` değeri tahminî değil `narrationSegments` + `pauseAfterSec` ağırlığına göre hesaplanmalıdır.
3. **Sıfır Tolerans — Erken Cevap Yasağı:** Hiçbir çoktan seçmeli soru, bilgi kontrolü veya düşünme sahnesinde cevap kartı / doğru seçenek işareti (`✓`) / açıklama bandı **seçenekler tamamen okunup `pauseAfterSec` bitmeden** görünemez. `fallbackProgress` tahmini konuşma konumundan `0.03`'ten fazla erken ise `validate:video` **`EARLY_ANSWER_FALLBACK`** hatasıyla başarısız olur.

## 6.3. Cue sistemi ve tolerans

- Her `cueBeat.phrase`, `narrationScript` (veya `narrationSegments`) içinde birebir bulunmalıdır (**ölü ipucu yasağı** — `DEAD_CUE`, `CUE_OCCURRENCE`, `PAUSE_WITHOUT_CUE`).
- Cue sırası senaryo sırasıyla aynı olmalı, birden fazla cue aynı anda tetiklenmemelidir.
- `cueStage`: Hangi anlatım aşamasında olunduğunu belirler.
- `hasReachedCue`: İlgili olayın gerçekleşme zamanına ulaşılıp ulaşılmadığını belirler.
- `cueProgress`: Yalnızca ilgili cue olayının kendi zaman aralığındaki ilerlemesini verir (bütün sahnenin süresiyle ilişkilendirmek yasaktır).
- Hedef tolerans: kelime zamanlaması varsa `±150 ms`; yoksa segment bazlı tahmini zamanlama kullanılır ve kesin kelime senkronu olduğu iddia edilmez.

## 6.4. Ses tasarımı

| Ses | Kullanım |
|---|---|
| `soft-whoosh` | Kamera geçişi, büyük görsel geçiş |
| `soft-pop` | Yeni önemli veri veya kavram |
| `tick` | Ölçüm, sıralama, işaretleme |
| `soft-impact` | Önemli sonucun ortaya çıkması |
| `correct` / `subtle-chime` | Onay, doğru cevap, öğretim hedefinin tamamlanması |
| `wrong` / `soft-alert` | Yanlış seçenek, kavram yanılgısı veya hatalı işlem uyarısı (yumuşak, yargılamayan düşük ton) |
| Ambient BGM | Opsiyonel, çok hafif arka plan desteği |

- Ortalama `5–10` saniyede en fazla bir anlamlı SFX.
- Seslendirme her zaman ön planda; BGM seslendirmeyi bastırmamalı.
- Mevcut `sfx.ts` altyapısı korunmalıdır: şimdilik `sfx.ts` içindeki yumuşak Web Audio sentezleri kullanılabilir; sert `square` dalga ve rahatsız edici elektronik bip tonları yasaktır. İleride gerektiğinde gerçek MP3/WAV efekt dosyalarına geçilebilir.
- Onay (`correct`) ve yanlış/uyarı (`wrong`) sesleri özellikle soru/karşılaştırma sahnelerinde kısa, zarif ve öğrenciyi germeyen yumuşak tonda kullanılmalıdır.

---

# BÖLÜM 7 – SAHNE PLANLAMA JSON ŞEMASI

Yeni bir video kodlanmadan önce sahnelerin tamamı aşağıdaki tasarım sözleşmesiyle tanımlanmalıdır:

```ts
type SceneArchetype =
  | "interface-simulation"
  | "before-after"
  | "process-flow"
  | "data-visualization"
  | "macro-focus"
  | "knowledge-challenge"
  | "spatial-transformation"
  | "timeline-map";

interface CueBeat {
  id: string;
  phrase: string;          // narrationScript içinde gerçekten bulunan ifade
  startSec?: number;
  endSec?: number;
  visualAction: string;    // Cue gerçekleştiğinde ne olacak?
  animationId: string;
  learningPurpose: string;
}

interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype: SceneArchetype;
  narrationScript: string;
  narrationSegments: Array<{
    id: string;
    text: string;
    pauseAfterSec?: number;
  }>;
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: CueBeat[];
  visualLayers: {
    background: string;
    primaryVisual: string;
    secondaryVisual?: string;
    cameraBehavior: string;
  };
  typography: {
    headline?: string;
    labels: string[];
    estimatedWordCount: number;
  };
  motionDesign: {
    primaryAnimation: string;
    supportingAnimations: string[];
    easing: string;
    estimatedDurationSec: number;
  };
  soundDesign: {
    sfx: string[];
    ambientMusic: boolean;
    notes?: string;
  };
  transitionToNextScene: string;
  accessibilityNotes: string[];
}
```

Özellikle `visualTransformation` ve `cueBeats` alanları boş bırakılamaz.

---

# BÖLÜM 8 – REACT SAHNE MİMARİSİ VE YENİDEN KULLANILABİLİR MOTION ŞABLONLARI

- Her sahne bağımsız React bileşeni olarak tasarlanır (`app/src/video-preview/` altında mevcut prop sözleşmesine uyumlu biçimde).
- **Ses Zamanına Kilitli Deterministik Hareket (CSS `transition` Yasağı):** Sahne içi animasyonlarda duvar saatine bağlı CSS `transition-all duration-*` kullanılmaz. Tüm konum, ölçek, opaklık, yazma, tarama, akış çizgisi ve imleç hareketleri `props.sceneTime` ve `wordTimings` (`createAudioCueClock` / `findCueTimeSec`) üzerinden deterministik olarak hesaplanır; render sırasında `Math.random()` veya `setInterval` kullanılmaz. Duraklatma, ileri/geri sarma ve hız değişiminde (`0.75x`–`2x`) senkron bozulmamalıdır.
- **Yeniden Kullanılabilir Kit Şablonları (`app/src/video-preview/kit/MotionTemplates.tsx`):** Yeni sahnelerde sıfırdan tekrar yazmak yerine aşağıdaki hazır şablonlar kullanılır:
  - `createAudioCueClock(props)`: Azure `wordBoundary` / `estimateWordTimingsFromNarration` tabanlı `cueTime`, `windowProgress` ve `pointerArc` yardımcıları.
  - `TypewriterText`: Sesle senkron daktilo metin yazımı.
  - `ScanRevealBox`: `t = 0`'da soluk/boş kutu bırakmayan net hazır slot + ses sırası gelince `clipPath` tarama çizgisiyle canlı üretim açılışı.
  - `AnimatedFlowLine`: SSR uyumlu (`round2`) kesikli hat + ilerleyen dolgu çizgisi + hareketli veri noktası.
  - `StagePointerCursor` (`VideoStageFrame.tsx`): `pointerArc` ile eğrisel hareket ve tıklama darbesi.
- **Altyazı Tekrarı Yasağı (`caption` vs Altyazı):** `VideoStageFrame` içindeki `caption` bandı, yalnızca ekranda kısa görsel özet/etiket gerekiyorsa kullanılır; alt altyazıda (`y >= 635`) okunan cümleyi aynı anda veya benzer ifadeyle tekrar eden `caption` eklenmez (bunun yerine sahne içeriği `y: 126..624` alanında dengeli ve dolu kurulur).
- **Her 3–6 Saniyede Anlamlı Görsel Olay & SSR Yuvarlama:** Her sahnede ortalama `3–6` saniyede bir anlamlı görsel olay (yazma, veri akışı, sıralı üretim, imleçle seçim, seçilen öğenin büyüyüp merkeze yerleşmesi) gerçekleşir. SVG/CSS içindeki `Math.sin`/`Math.cos`/`Math.tan` değerleri her zaman `round2` (`.toFixed(2)`) ile yuvarlanır.
- Mevcut `timeline.ts` incelenmeden ikinci bir zamanlama sistemi oluşturulmaz.
- Three.js / React Three Fiber yalnızca gerçek 3D gereksiniminde (gezegen hareketi, 3D geometri, uzamsal bilimsel model) kullanılır; basit grafik/dikdörtgenler için kullanılmaz.

---

# BÖLÜM 9 – VİDEO AÇILIŞI VE RİTİM

## 9.1. İlk 5 saniye ve İlk Kare Kalite Kuralı (Hibrit Açılış Standardı)

Her yeni videonun açılışı iki katmanlı **hibrit** yapıda olur:

1. **`t = 0` İlk Kare ve İlk 3 Saniye Kalitesi (ZORUNLU):** Videonun oynatılmadan önceki ilk karesi (`progress = 0` / poster görünümü) ve açılışın ilk ~3 saniyesi **asla** "yanlış, bozuk, dağınık veya okunmayan tasarım örneği" ile açılmaz. Öğrenci videoyu başlatmadan önce ve ilk birkaç saniyede ekranda mutlaka **şık, yüksek kontrastlı, düzenli ve profesyonel bir eğitim videosu** görmelidir. Pedagojik olarak kötü/hatalı örnek gösterilecekse, bu durum yalnızca ilk ~3 saniye geçtikten sonra kontrollü bir simülasyon/test adımı olarak ekrana getirilir.
2. **`0–5 sn` (Merak Kancası / Cold Open):** Doğrudan çarpıcı bir soru, gerçek bir problem, beklenmedik bir görsel olay veya kısa bir tahminle başlar.
3. **Kısa `1,5–2 sn` Başlık Bandı (Overlay / Lower-third):** Kancanın hemen ardından konu başlığı, sınıf ve ders rozeti hareketle belirip çekilir (tam ekran duraklatılmış slayt yok).

**Yasak açılışlar:**
- *"Merhaba arkadaşlar."*
- *"Bugün şu konuyu öğreneceğiz."*
- Uzun tanımlar veya kazanım listesinin baştan sıralanması.

> **Geriye dönük uyumluluk:** Mevcut `app/src/video-preview/components/LessonIntroScene.tsx` (`createLessonIntroScene`) bileşeni eski çalışan videolarda ve **küçük resim (`thumbnail`)** modunda korunur; yeni nesil videolarda tam ekran zorunlu `scene-00` giriş slaytı olarak kullanılmaz.

## 9.2. Ritim

- Önemli kavramlarda kısa duraklama, karmaşık süreçlerde daha yavaş açıklama, soru sahnelerinde düşünme süresi.
- Her sahne aynı uzunlukta olmak zorunda değildir; süre doldurmak için tekrar sahne üretilmez.

---

# BÖLÜM 10 – CANLI ÖNİZLEME, KALİTE KONTROL VE KABUL KRİTERLERİ

## 10.1. Canlı önizleme vs. gerçek video üretimi

- Normal geliştirme görevlerinde öncelik **canlı önizlemedir** (`/video-onizleme/<slug>`).
- Kullanıcı açıkça istemedikçe **FFmpeg çalıştırma, MP4/WebM oluşturma veya render başlatma**.

## 10.2. Teknik doğrulama ve tek komut kuralı

Teslim öncesinde aşağıdaki komutlar **0 hata** ile geçilmeli ve `docs/VIDEO_QUALITY_CHECKLIST.md` kural sayfasındaki tüm görsel/medya/pedagojik kontroller tamamlanmalıdır:

```bash
npm run validate:video -- --url "<url-veya-slug>"
npm run verify:video -- <slug>
npx tsc --noEmit
npm run lint
```

- **Üretim Sonrası Zorunlu Kalite Kontrolü & URL Taraması:** Her yeni video üretimi bittikten hemen sonra (veya kullanıcı bir video URL'si verip tarama istediğinde) `docs/VIDEO_QUALITY_CHECKLIST.md` adımları eksiksiz uygulanır; özellikle *"resim eklenmesi gerekirken SVG ile geçiştirilmiş mi, `bar-placeholder` / `bg-slate-900` / `t = 0` boş kutu / `object-cover` kırpması / `caption` çakışması var mı"* denetlenir ve hatalar düzeltilir.
- **TTS / MP4 Üretimi Yapılmaz:** Ajan teslim öncesi TTS seslendirmesi (`npm run tts:video`) veya MP4 render yapmaz; yalnızca `/video-onizleme/<slug>` canlı önizlemesini 0 hata ile teslim eder. Seslendirme kullanıcı tarafından tarayıcıdaki **"Tümünü Seslendir"** butonuyla yapılır.

- **MCP Onay Spamı Yasağı:** Canlı önizleme doğrularken her sahne/ölçüm için tekrar tekrar `chrome_devtools/evaluate_script` çağırma; tüm konsol/hydration/HTTP/taşma/oynatma ve ekran görüntüsü kontrollerini tek komutta **`npm run verify:video -- <slug>`** ile çalıştır.
- **Çapraz Video Hata Tarama Kuralı:** Bir videoda zamanlama, görsel çakışma veya pedagojik hata düzeltildiğinde aynı kalıbı `TOPIC_VIDEO_PREVIEW_REGISTRY` içindeki diğer aktif videolarda da tara, varsa düzelt ve doğrulayıcıya ekle.
- Çok fazlı sahnelerde (`DÜŞÜN`, cevap açılışı, ikinci soru vb.) **her faz ayrı ayrı** kontrol edilir.

## 10.3. Kontrol listesi

- **Görsel:** Gereksiz maskot/çocuksu efekt yok (kullanılan karakter/figür varsa konuya hizmet ediyor); yalnızca statik kutulardan oluşan PowerPoint düzeni yok; çoklu kart sahnelerinde görseli eksik/ikon-hapla geçiştirilmiş kart yok (`CARD_MEDIA_MISSING` 0 hata); her fotoğraf kart başlığıyla anlamsal olarak birebir uyumlu; ilk kare (`t = 0`) şık ve yüksek kontrastlı (bozuk/kötü örnek ile açılmaz); sağdaki/ikincil bilgi, kart ve resimler baştan görünmek yerine seslendirme sırası (`cueProgress` / `cueStage`) geldiğinde açılıyor; sahneler arası görsel çeşitlilik sağlanmış; her sahnede gerçek görsel dönüşüm var; modern açık tema ve kontrast uyumlu; `y >= 635` altyazı alanı temiz; `THINK_TIMER_OVERLAP` 0 hata; `1280×720` ve `1920×1080` temiz.
- **Ses/Senkron:** Gemini TTS ve Azure HD uyumlu; boş `wordTimings` fallback çalışıyor; `DEAD_CUE` / `CUE_OCCURRENCE` / `PAUSE_WITHOUT_CUE` / `EARLY_ANSWER_FALLBACK` 0 hata; cevap önceden açılmıyor; SFX ölçülü.
- **Teknik:** `validate:video`, `verify:video` (`svgTextOverlapScenes = 0`, `captionOverlapScenes = 0`, `clippedOverflowScenes = 0`), `tsc --noEmit`, `npm run lint` başarılı; konsol/hydration/ağ hatası yok; geri sarma/duraklatma/yeniden oynatma çalışıyor.
- **Pedagojik:** MEB kazanımı eksiksiz; bilimsel/akademik hata yok; sınıf düzeyine uygun dil; her sahnede tek ana fikir.

---

# BÖLÜM 11 – MEVCUT SİSTEMİ BOZMADAN GEÇİŞ PLANI

Hiçbir dosyayı değiştirmeden önce mevcut mimari incelenmelidir:

```text
app/src/video-preview/components/VideoPreviewPlayer.tsx
app/src/video-preview/timeline.ts
app/src/video-preview/sfx.ts
app/src/video-preview/components/LessonIntroScene.tsx
app/studio/prompts/videoSessionPrompt.ts
app/studio/prompts/shortVideoSessionPrompt.ts
scripts/validate-video-preview.ts
scripts/verify-video-preview.mjs
```

- **Korunacaklar:** 16:9 ve 9:16 oynatıcı, izleme takibi, TTS sağlayıcıları, ses cache, `timeline.ts`, cue yardımcıları, `sfx.ts`, sahne geçişleri, önizleme rotaları, mevcut çalışan videolar ve prompt kopyalama sistemi.
- **Eski videolar:** Zorunlu olarak yeniden yazılmaz; geriye dönük uyumluluk korunur.
- **Pilot yaklaşımı:** Yeni standart önce tek bir pilot konuda (ör. **6. sınıf Fen Bilimleri – Işığın Yansıması**) doğrulanır; pilot başarılı olmadan toplu geçiş yapılmaz.

---

# BÖLÜM 12 – YENİ VİDEO ÜRETİMİ İÇİN ZORUNLU GÖREV ŞABLONU

Yeni bir konu videosu üretileceğinde kodlama ajanı şu sırayı izler:

1. **Kural okuma:** `docs/VIDEO_SYSTEM_RULES.md` dosyasını baştan sona oku.
2. **Mevcut kodu analiz et:** Oynatıcı, timeline, cue, TTS, SFX, registry ve mevcut örnek sahneleri incele.
3. **Pedagojik ve görsel plan:** Sınıf seviyesi, kazanımlar, her sahne için `archetype`, `visualTransformation`, `cueBeats`, kamera ve geçiş planını çıkar. *"Bu sahnede ekranda fiziksel olarak ne hareket ediyor?"* sorusunu somut yanıtla.
4. **Sahne tasarımı & uygulama:** Görsel çeşitliliği koruyarak, modern açık temayla, deterministik ve bağımsız React sahneleri kodla.
5. **Ses ve cue senkronu:** `cueStage`, `hasReachedCue`, `cueProgress` ve `pauseAfterSec` tabanlı `fallbackProgress` ile bağla; sabit `progress` oranı kullanma.
6. **Kendini eleştir:** *"Sadece statik PowerPoint kutuları gibi mi? Gerçekten hareket eden bir sistem var mı? Kullanılan karakter/figür varsa konuya gerçekten hizmet ediyor mu?"* İlk iki sorudan biri evetse yeniden tasarla.
7. **Test ve teslim:** `npm run validate:video`, `npm run verify:video -- <slug>`, `npx tsc --noEmit`, `npm run lint` çalıştır ve `1280×720` / `1920×1080` kontrol et.
8. **Teslim raporu:** (1) İncelenen dosyalar, (2) Değiştirilen dosyalar, (3) Sahne planı ve arketipler, (4) Görsel dönüşümler, (5) Ses senkronu durumu, (6) Doğrulama sonuçları, (7) Kalan sorunlar *(yapılmamış testi yapılmış gibi raporlama)*.

---

# SON VE DEĞİŞTİRİLEMEZ TASARIM PRENSİBİ

Ders Takip videolarında öğrenciye bir bilgiyi anlatırken o bilginin görsel karşılığını da aynı anda göstermeliyiz.

- Işığın yansımasını anlatıyorsak ışık hareket etmeli.
- Verinin işlenmesini anlatıyorsak veri dönüşmeli.
- Sistemin çalışmasını anlatıyorsak sistem çalışmalı.
- Grafiği anlatıyorsak grafik çizilmeli.
- Coğrafi olayı anlatıyorsak harita üzerinde olay gerçekleşmeli.
- Matematiksel dönüşümü anlatıyorsak şekil gerçekten dönüşmeli.

**Ekrana yazı koymak anlatım değildir. Bir kutuyu hareket ettirmek animasyon değildir. Görselin anlattığımız bilgiyi fiziksel olarak temsil etmesi gerçek eğitim animasyonudur.**
