import type { PreviewLessonProject } from '../types';

export const kafirunSuresiProject: PreviewLessonProject = {
  id: 'preview-bir-sure-ogreniyorum-kafirun-suresi',
  slug: 'bir-sure-ogreniyorum-kafirun-suresi',
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Hac, Umre ve Kurban',
  topicTitle: 'Bir Sure Öğreniyorum: Kâfirun Suresi',
  sourceRoute:
    'https://www.derstakip.net/7-sinif/din-kulturu-ve-ahlak-bilgisi/hac-umre-ve-kurban/bir-sure-ogreniyorum-kafirun-suresi',
  outcomes: [
    'DKAB.7.2.4 — Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme.',
    'DKAB.7.2.4.a — Kâfirun suresini ve bu surenin anlamını okur.',
    'DKAB.7.2.4.b — Kâfirun suresinin anlamını kendi hayatı için anlamlı bir hâle getirir.',
    'DKAB.7.2.4.c — Kâfirun suresinin anlamını değiştirmeyecek şekilde özetler.',
  ],
  chapters: [
    {
      id: 'chapter-tarihsel-baglam',
      title: 'Tarihsel Bağlam ve Kavramlar',
      subtitle: 'Teklif, nüzul sebebi ve tevhit',
      sceneIds: [
        'scene-01-bir-teklif-bir-karar',
        'scene-02-nuzul-sebebi',
        'scene-03-kafirun-adi-ve-tevhit',
      ],
    },
    {
      id: 'chapter-sure-okunusu',
      title: 'Kâfirun Suresi ve Mesajı',
      subtitle: 'Altı ayetin okunuşu ve anlamı',
      sceneIds: [
        'scene-04-kafirun-suresi-okunusu',
        'scene-05-inancta-kararlilik',
        'scene-06-son-ayet-ve-saygi',
      ],
    },
    {
      id: 'chapter-hayat-ve-ozet',
      title: 'Günlük Hayat ve Değerlendirme',
      subtitle: 'Örnek olay, özet ve kontrol soruları',
      sceneIds: [
        'scene-07-gunluk-hayat',
        'scene-08-ozet',
        'scene-09-kontrol-sorulari-ve-kapanis',
      ],
    },
  ],
  scenes: [
    {
      id: 'scene-01-bir-teklif-bir-karar',
      order: 1,
      title: 'Bir Teklif, Bir Karar',
      subtitle: 'İnançta uzlaşma mümkün mü?',
      learningObjective:
        'Öğrencinin tarihsel teklif ikilemini fark edip konuya merakla bağlanmasını sağlamak.',
      curriculumOutcome: 'DKAB.7.2.4',
      phase: 'merak-uyandirma',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '01 • Açılış',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Eski Mekke atmosferinde iki farklı ibadet anlayışını temsil eden alanlar ve aralarında dönüşen takvim animasyonu.',
      visualElements: [
        { id: 'makkah-backdrop', label: 'Temsili Mekke atmosferi', role: 'background' },
        { id: 'worship-domains', label: 'İki farklı ibadet alanı', role: 'comparison' },
        { id: 'alternating-calendar', label: 'Dönüşümlü takvim', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'makkah-backdrop', type: 'camera-zoom', startRatio: 0, endRatio: 1, description: 'Mekke silüetine yavaş yaklaşım.' },
        { id: 'a2', target: 'alternating-calendar', type: 'transform', startRatio: 0.12, endRatio: 0.65, description: 'Takvim yaprakları dönüşümlü olarak değişir.' },
        { id: 'a3', target: 'worship-domains', type: 'compare', startRatio: 0.58, endRatio: 1, description: 'Konu başlığı güçlü bir geçişle belirir.' },
      ],
      onScreenTexts: ['Bir Teklif, Bir Karar', 'Bir Sure Öğreniyorum: Kâfirun Suresi'],
      narrationSegments: [
        {
          text: 'Bir grup insan sana şöyle bir teklif sunsa ne yapardın? Bir yıl bizim inancımıza göre, diğer yıl senin inancına göre yaşayalım. Böylece anlaşmış oluruz.',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Peki, inanç konusunda böyle bir uzlaşma mümkün müdür? Bu sorunun cevabını yaklaşık 1400 yıl önce indirilen bir surede buluyoruz: Bir Sure Öğreniyorum, Kâfirun Suresi.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'Bir grup insan sana şöyle bir teklif sunsa ne yapardın? Bir yıl bizim inancımıza göre, diğer yıl senin inancına göre yaşayalım. Böylece anlaşmış oluruz. Peki, inanç konusunda böyle bir uzlaşma mümkün müdür? Bu sorunun cevabını yaklaşık 1400 yıl önce indirilen bir surede buluyoruz: Bir Sure Öğreniyorum, Kâfirun Suresi.',
    },
    {
      id: 'scene-02-nuzul-sebebi',
      order: 2,
      title: 'Kâfirun Suresi Neden İndirildi?',
      subtitle: 'Geleneksel nüzul sebebi rivayeti',
      learningObjective:
        'Surenin indiriliş sebebini ve müşriklerin ibadette ortaklık teklifinin neden reddedildiğini açıklamak.',
      curriculumOutcome: 'DKAB.7.2.4',
      phase: 'konu-anlatimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: '02 • Nüzul Sebebi',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Mekke yerleşim görünümünde iki yıl takvimi, iki ibadet alanı ve ortada kesilen ortaklık çizgisi.',
      visualElements: [
        { id: 'makkah-hills', label: 'Tarihsel Mekke yerleşimi', role: 'background' },
        { id: 'offer-timeline', label: 'İki yıllık teklif takvimi', role: 'diagram' },
        { id: 'cut-bridge', label: 'Kesilen ortaklık çizgisi', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'makkah-hills', type: 'camera-zoom', startRatio: 0, endRatio: 0.5, description: 'Yerleşim alanına yumuşak kamera yaklaşımı.' },
        { id: 'a2', target: 'offer-timeline', type: 'compare', startRatio: 0.15, endRatio: 0.58, description: 'Birinci yıl ve ikinci yıl dönüşümlü vurgulanır.' },
        { id: 'a3', target: 'cut-bridge', type: 'transform', startRatio: 0.58, endRatio: 0.95, description: 'Geçiş çizgisi kesilir ve alanlar ayrılır.' },
      ],
      onScreenTexts: [
        'Müşriklerin teklifi',
        'Bir yıl Allah’a',
        'Bir yıl putlara',
        'İnançta ortaklık reddedildi',
      ],
      narrationSegments: [
        {
          text: 'Geleneksel nüzul sebebi rivayetine göre Mekkeli müşrikler, Hz. Peygamber’e bir teklif sundular. Bir yıl Allah’a, bir yıl da kendi putlarına ibadet edilmesini istediler. Böylece iki inancın dönüşümlü olarak yaşanabileceğini düşündüler.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Kâfirun suresi, bu inançta ortaklık teklifine kesin bir cevap olarak indirildi.',
          pauseAfterSec: 0.6,
        },
        {
          text: 'Şimdi düşün: İbadetin dönüşümlü yapılması, tevhit inancıyla bağdaşır mı?',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Hayır. Çünkü tevhit inancında ibadet yalnızca Allah’a yapılır.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'Geleneksel nüzul sebebi rivayetine göre Mekkeli müşrikler, Hz. Peygamber’e bir teklif sundular. Bir yıl Allah’a, bir yıl da kendi putlarına ibadet edilmesini istediler. Böylece iki inancın dönüşümlü olarak yaşanabileceğini düşündüler. Kâfirun suresi, bu inançta ortaklık teklifine kesin bir cevap olarak indirildi. Şimdi düşün: İbadetin dönüşümlü yapılması, tevhit inancıyla bağdaşır mı? Hayır. Çünkü tevhit inancında ibadet yalnızca Allah’a yapılır.',
    },
    {
      id: 'scene-03-kafirun-adi-ve-tevhit',
      order: 3,
      title: 'Kâfirun Adı ve Tevhit Kavramı',
      subtitle: 'Surenin adı, altı ayet ve birlik inancı',
      learningObjective:
        'Kâfirun kelimesinin anlamını, surenin altı ayetten oluştuğunu ve tevhit kavramını kavramak.',
      curriculumOutcome: 'DKAB.7.2.4',
      phase: 'kavram-ogretimi',
      durationSec: 38,
      transition: 'crossfade',
      badgeLabel: '03 • Temel Kavramlar',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Kâfirun tipografisinden altı ayetlik geometrik sure göstergesine ve tek merkezli tevhit kompozisyonuna geçiş.',
      visualElements: [
        { id: 'kafirun-word', label: 'Kâfirun tipografik vurgusu', role: 'hero' },
        { id: 'six-segments', label: 'Altı ayetlik sure göstergesi', role: 'diagram' },
        { id: 'tevhit-center', label: 'Tek merkezli geometrik tevhit şeması', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'kafirun-word', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Kâfirun kelimesi ve anlamı belirir.' },
        { id: 'a2', target: 'six-segments', type: 'draw', startRatio: 0.3, endRatio: 0.6, description: 'Altı ayetlik bölüm sırayla aydınlanır.' },
        { id: 'a3', target: 'tevhit-center', type: 'orbit', startRatio: 0.6, endRatio: 1, description: 'Tek merkezli geometrik bağlantılar çizilir.' },
      ],
      onScreenTexts: [
        'Kâfirun: İnkârcılar.',
        'Tevhit: Allah’ın bir ve tek olması.',
        '6 Ayet',
      ],
      narrationSegments: [
        {
          text: 'Kâfirun suresi, adını ilk ayetinde geçen Kâfirun kelimesinden alır. Kâfir kelimesi, Allah’ın varlığını ve birliğini inkâr eden kişiyi ifade eder.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Surenin en önemli mesajlarından biri ise tevhit inancıdır. Tevhit, Allah’ın bir ve tek olduğuna inanmaktır.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Unutma, Kâfirun suresi toplam altı ayetten oluşur.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'Kâfirun suresi, adını ilk ayetinde geçen Kâfirun kelimesinden alır. Kâfir kelimesi, Allah’ın varlığını ve birliğini inkâr eden kişiyi ifade eder. Surenin en önemli mesajlarından biri ise tevhit inancıdır. Tevhit, Allah’ın bir ve tek olduğuna inanmaktır. Unutma, Kâfirun suresi toplam altı ayetten oluşur.',
    },
    {
      id: 'scene-04-kafirun-suresi-okunusu',
      order: 4,
      title: 'Kâfirun Suresi’nin Okunuşu ve Anlamı',
      subtitle: 'Altı ayet, Arapça metin, okunuş ve meal',
      learningObjective:
        'Kâfirun suresinin altı ayetini sırasıyla okuyup Türkçe anlamlarıyla ilişkilendirmek.',
      curriculumOutcome: 'DKAB.7.2.4.a',
      phase: 'kavram-ogretimi',
      durationSec: 78,
      transition: 'crossfade',
      badgeLabel: '04 • Sure Okunuşu',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Her ayeti ayrı bir sahne adımında büyük RTL Arapça metin, Latin harfli okunuş ve Türkçe meal ile gösteren tipografik sunum.',
      visualElements: [
        { id: 'arabic-verse', label: 'RTL Arapça ayet metni', role: 'hero' },
        { id: 'transliteration', label: 'Latin harfli okunuş', role: 'label' },
        { id: 'turkish-meal', label: 'Türkçe meal', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'arabic-verse', type: 'reveal', startRatio: 0, endRatio: 0.88, description: 'Ayetler seslendirme sırasına göre tek tek belirir.' },
        { id: 'a2', target: 'transliteration', type: 'highlight', startRatio: 0.05, endRatio: 0.9, description: 'Her ayetin okunuş ve anlam bandı eşleşir.' },
        { id: 'a3', target: 'turkish-meal', type: 'reveal', startRatio: 0.88, endRatio: 1, description: 'Altı bölümlü bütün sure kompozisyonu oluşur.' },
      ],
      onScreenTexts: [
        '1. Ayet: De ki: Ey kâfirler!',
        '2. Ayet: Ben sizin kulluk ettiklerinize kulluk etmem.',
        '3. Ayet: Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
        '4. Ayet: Ben sizin kulluk ettiklerinize kulluk edecek değilim.',
        '5. Ayet: Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
        '6. Ayet: Sizin dininiz size, benim dinim de banadır.',
      ],
      narrationSegments: [
        {
          text: 'Şimdi Kâfirun suresinin altı ayetini sırasıyla okuyalım ve anlamlarını birlikte takip edelim.',
          pauseAfterSec: 0.5,
        },
        {
          text: 'Birinci ayet: Kul yâ eyyühel kâfirûn. Anlamı: De ki: Ey kâfirler!',
          pauseAfterSec: 0.8,
        },
        {
          text: 'İkinci ayet: Lâ a’büdü mâ ta’büdûn. Anlamı: Ben sizin kulluk ettiklerinize kulluk etmem.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Üçüncü ayet: Velâ entüm âbidûne mâ a’büd. Anlamı: Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Dördüncü ayet: Velâ ene âbidümmâ abettüm. Anlamı: Ben sizin kulluk ettiklerinize kulluk edecek değilim.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Beşinci ayet: Velâ entüm âbidûne mâ a’büd. Anlamı: Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Altıncı ayet: Leküm dînüküm veliye dîn. Anlamı: Sizin dininiz size, benim dinim de banadır.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Böylece Kâfirun suresinin altı ayetini okunuşları ve anlamlarıyla tamamlamış olduk.',
          pauseAfterSec: 0.7,
        },
      ],
      narrationScript:
        'Şimdi Kâfirun suresinin altı ayetini sırasıyla okuyalım ve anlamlarını birlikte takip edelim. Birinci ayet: Kul yâ eyyühel kâfirûn. Anlamı: De ki: Ey kâfirler! İkinci ayet: Lâ a’büdü mâ ta’büdûn. Anlamı: Ben sizin kulluk ettiklerinize kulluk etmem. Üçüncü ayet: Velâ entüm âbidûne mâ a’büd. Anlamı: Siz de benim kulluk ettiğime kulluk edecek değilsiniz. Dördüncü ayet: Velâ ene âbidümmâ abettüm. Anlamı: Ben sizin kulluk ettiklerinize kulluk edecek değilim. Beşinci ayet: Velâ entüm âbidûne mâ a’büd. Anlamı: Siz de benim kulluk ettiğime kulluk edecek değilsiniz. Altıncı ayet: Leküm dînüküm veliye dîn. Anlamı: Sizin dininiz size, benim dinim de banadır. Böylece Kâfirun suresinin altı ayetini okunuşları ve anlamlarıyla tamamlamış olduk.',
    },
    {
      id: 'scene-05-inancta-kararlilik',
      order: 5,
      title: 'İnançta Kararlılık',
      subtitle: 'İbadet yalnızca Allah’a yapılır',
      learningObjective:
        'Surenin temel mesajı olan tevhit inancında kararlılığı ve tavizsizliği kavramak.',
      curriculumOutcome: 'DKAB.7.2.4',
      phase: 'kavram-ogretimi',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '05 • Temel Mesaj',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İki farklı inanç alanının arasında ilerleyip duran geçiş çizgisi ve merkezde sade tevhit vurgusu.',
      visualElements: [
        { id: 'two-domains', label: 'İki ayrı inanç alanı', role: 'comparison' },
        { id: 'halted-line', label: 'İlerleyip duran geçiş çizgisi', role: 'effect' },
        { id: 'tevhit-emblem', label: 'Tevhit merkezî vurgusu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'halted-line', type: 'travel', startRatio: 0.1, endRatio: 0.52, description: 'Aralarındaki çizgi hareket edip durur.' },
        { id: 'a2', target: 'tevhit-emblem', type: 'highlight', startRatio: 0.5, endRatio: 0.95, description: 'İbadet yalnızca Allah’a yapılır mesajı belirir.' },
      ],
      onScreenTexts: ['İbadet yalnızca Allah’a yapılır.', 'Tevhit'],
      narrationSegments: [
        {
          text: 'Kâfirun suresi, ibadetin yalnızca Allah’a yapılacağını bildirir. Müminlerin tevhit inancından vazgeçerek başka inançlarla ibadette ortaklık kuramayacağını açıkça ortaya koyar.',
          pauseAfterSec: 0.5,
        },
        {
          text: 'Bu kararlı duruş bir kavga ya da düşmanlık değildir; kişinin kendi inancına sahip çıkmasıdır.',
          pauseAfterSec: 0.7,
        },
      ],
      narrationScript:
        'Kâfirun suresi, ibadetin yalnızca Allah’a yapılacağını bildirir. Müminlerin tevhit inancından vazgeçerek başka inançlarla ibadette ortaklık kuramayacağını açıkça ortaya koyar. Bu kararlı duruş bir kavga ya da düşmanlık değildir; kişinin kendi inancına sahip çıkmasıdır.',
    },
    {
      id: 'scene-06-son-ayet-ve-saygi',
      order: 6,
      title: 'Son Ayet: Sorumluluk ve Saygı',
      subtitle: 'Farklı inançlarla barış içinde yaşamak',
      learningObjective:
        'Son ayetin inançların karıştırılmamasını ve karşılıklı saygı içinde birlikte yaşamayı öğrettiğini yorumlamak.',
      curriculumOutcome: 'DKAB.7.2.4.b',
      phase: 'kavram-ayrimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: '06 • Son Ayet',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Altıncı ayetten modern ve huzurlu bir şehir parkı sahnesine geçiş ve sırayla beliren dört toplumsal değer.',
      visualElements: [
        { id: 'sixth-ayah', label: 'Altıncı ayet ve Türkçe anlamı', role: 'hero' },
        { id: 'peaceful-city', label: 'Huzurlu şehir ve park yaşamı', role: 'background' },
        { id: 'four-values', label: 'Sıralı dört değer vurgusu', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'sixth-ayah', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Altıncı ayet ve anlamı ekrana gelir.' },
        { id: 'a2', target: 'peaceful-city', type: 'crossfade', startRatio: 0.22, endRatio: 0.95, description: 'Modern şehir yaşamına geçiş yapılır.' },
        { id: 'a3', target: 'four-values', type: 'slide-in', startRatio: 0.32, endRatio: 0.92, description: 'Dört kavram anlatım ilerledikçe sırayla belirir.' },
      ],
      onScreenTexts: [
        'Sizin dininiz size, benim dinim de banadır.',
        'İnançta sorumluluk',
        'Karşılıklı saygı',
        'Baskı ve dayatmadan uzak durmak',
        'Birlikte barış içinde yaşamak',
      ],
      narrationSegments: [
        {
          text: 'Altıncı ayet, sizin dininiz size, benim dinim de banadır buyurur. Bu ayet, insanların inançlarının birbirine karıştırılmaması gerektiğini vurgular.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Herkes kendi inancından sorumludur. Farklı inançlara sahip olmak, birbirimize kötü davranmamız için bir sebep değildir. Karşılıklı saygı çok önemlidir.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Baskı ve dayatmadan uzak durmak gerekir. Çünkü farklı inançlara saygı göstermek, bütün inançları aynı kabul etmek anlamına gelmez. Böylece birlikte barış içinde yaşayabiliriz.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'Altıncı ayet, sizin dininiz size, benim dinim de banadır buyurur. Bu ayet, insanların inançlarının birbirine karıştırılmaması gerektiğini vurgular. Herkes kendi inancından sorumludur. Farklı inançlara sahip olmak, birbirimize kötü davranmamız için bir sebep değildir. Karşılıklı saygı çok önemlidir. Baskı ve dayatmadan uzak durmak gerekir. Çünkü farklı inançlara saygı göstermek, bütün inançları aynı kabul etmek anlamına gelmez. Böylece birlikte barış içinde yaşayabiliriz.',
    },
    {
      id: 'scene-07-gunluk-hayat',
      order: 7,
      title: 'Sen Olsan Ne Yapardın?',
      subtitle: 'Günlük hayatla ilişki',
      learningObjective:
        'Kâfirun suresinin kararlılık ve saygı mesajını günlük öğrenci yaşamına uygulamak.',
      curriculumOutcome: 'DKAB.7.2.4.b',
      phase: 'uygulama',
      durationSec: 42,
      transition: 'crossfade',
      badgeLabel: '07 • Günlük Hayat',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Okul ortamında üç öğrencinin yer aldığı temsili sahne; nazik ve kararlı duruş animasyonu.',
      visualElements: [
        { id: 'school-scene', label: 'Okul bahçesi ortamı', role: 'background' },
        { id: 'students', label: 'Üç öğrenci karakter animasyonu', role: 'hero' },
        { id: 'principle-banner', label: 'Kararlı ve saygılı duruş mesajı', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'students', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Öğrenci arkadaş grubunun baskısıyla karşılaşır.' },
        { id: 'a2', target: 'principle-banner', type: 'reveal', startRatio: 0.56, endRatio: 0.95, description: 'Nazik ve kararlı duruş mesajı vurgulanır.' },
      ],
      onScreenTexts: [
        'Doğru bildiğin ilkelerinden vazgeçer miydin?',
        'Kararlı ol. Saygılı ol. Baskıya boyun eğme, başkasına baskı yapma.',
      ],
      narrationSegments: [
        {
          text: 'Şimdi bir de kendi hayatını düşün. Bir arkadaş grubuna katılman karşılığında senden doğru bulmadığın bir davranışı yapmanı isteseler nasıl karar verirdin? Doğru bildiğin ilkelerinden vazgeçer miydin?',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Doğru bildiğimiz temel değerlerden sırf başkalarına uyum sağlamak için vazgeçmemeliyiz. Ancak kendi ilkelerimizi korurken başkalarının düşüncelerine ve inançlarına da saygılı olmalıyız.',
          pauseAfterSec: 0.5,
        },
        {
          text: 'Kararlı ol, saygılı ol. Baskıya boyun eğme, başkasına baskı yapma.',
          pauseAfterSec: 0.7,
        },
      ],
      narrationScript:
        'Şimdi bir de kendi hayatını düşün. Bir arkadaş grubuna katılman karşılığında senden doğru bulmadığın bir davranışı yapmanı isteseler nasıl karar verirdin? Doğru bildiğin ilkelerinden vazgeçer miydin? Doğru bildiğimiz temel değerlerden sırf başkalarına uyum sağlamak için vazgeçmemeliyiz. Ancak kendi ilkelerimizi korurken başkalarının düşüncelerine ve inançlarına da saygılı olmalıyız. Kararlı ol, saygılı ol. Baskıya boyun eğme, başkasına baskı yapma.',
    },
    {
      id: 'scene-08-ozet',
      order: 8,
      title: 'Öğrendiklerimizi Özetleyelim',
      subtitle: 'Altı temel bilgi, altı görsel metafor',
      learningObjective:
        'Surenin temel mesajlarını anlamını değiştirmeyecek biçimde altı adımda özetlemek.',
      curriculumOutcome: 'DKAB.7.2.4.c',
      phase: 'ozet',
      durationSec: 40,
      transition: 'crossfade',
      badgeLabel: '08 • Özet',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Her biri kendi görsel metaforuyla anlatımla eş zamanlı olarak bir araya gelen altı özet öğesi.',
      visualElements: [
        { id: 'summary-icons', label: 'Altı kavram metaforu', role: 'diagram' },
        { id: 'summary-core', label: 'Ana özet cümlesi', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'summary-icons', type: 'reveal', startRatio: 0, endRatio: 0.78, description: 'Altı özet metaforu sırayla görünür.' },
        { id: 'a2', target: 'summary-core', type: 'highlight', startRatio: 0.78, endRatio: 1, description: 'Bütüncül özet mesajı vurgulanır.' },
      ],
      onScreenTexts: [
        '6 ayetten oluşur',
        'Adı: İlk ayetteki Kâfirun',
        'Nüzul: İbadette ortaklık teklifi',
        'Tevhit inancında kararlılık',
        'İbadet yalnızca Allah’adır',
        'Son ayet: İnançta sorumluluk',
      ],
      narrationSegments: [
        {
          text: 'Kâfirun suresi altı ayetten oluşur ve adını ilk ayetindeki Kâfirun kelimesinden alır.',
          pauseAfterSec: 0.3,
        },
        {
          text: 'Müşriklerin ibadette ortaklık teklifi üzerine indirilmiştir. Tevhit inancında kararlılığı vurgular.',
          pauseAfterSec: 0.3,
        },
        {
          text: 'İbadetin yalnızca Allah’a yapılacağını bildirir. Son ayeti ise inanç konusunda ayrılığı ve kişinin kendi inancından sorumluluğunu ifade eder.',
          pauseAfterSec: 0.4,
        },
        {
          text: 'Özetle: Allah’ın birliğine inanmak, ibadeti yalnızca Allah’a sunmak, inançta kararlı olmak ve farklı inançlara saygı çerçevesinde yaşamaktır.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'Kâfirun suresi altı ayetten oluşur ve adını ilk ayetindeki Kâfirun kelimesinden alır. Müşriklerin ibadette ortaklık teklifi üzerine indirilmiştir. Tevhit inancında kararlılığı vurgular. İbadetin yalnızca Allah’a yapılacağını bildirir. Son ayeti ise inanç konusunda ayrılığı ve kişinin kendi inancından sorumluluğunu ifade eder. Özetle: Allah’ın birliğine inanmak, ibadeti yalnızca Allah’a sunmak, inançta kararlı olmak ve farklı inançlara saygı çerçevesinde yaşamaktır.',
    },
    {
      id: 'scene-09-kontrol-sorulari-ve-kapanis',
      order: 9,
      title: 'Kontrol Soruları ve Kapanış',
      subtitle: 'Üç kısa soruyla pekiştirelim',
      learningObjective:
        'Surenin ayet sayısı, temel mesajı ve son ayetinin anlamı hakkındaki kazanımları pekiştirmek.',
      curriculumOutcome: 'DKAB.7.2.4',
      phase: 'degerlendirme',
      durationSec: 72,
      transition: 'crossfade',
      badgeLabel: '09 • Kontrol ve Kapanış',
      accentColor: '#0F766E',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Üç kontrol sorusunu sırayla tek başına gösterip düşünme süresi sonunda doğru cevabı açıklayan değerlendirme ve kapanış sahnesi.',
      visualElements: [
        { id: 'quiz-card', label: 'Tekil soru-cevap kartı', role: 'hero' },
        { id: 'answer-feedback', label: 'Doğru cevap açıklaması', role: 'feedback' },
        { id: 'closing-brand', label: 'Ders Takip kapanış ekranı', role: 'overlay' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.84, description: 'Üç soru sırayla açılır ve yanıtlanır.' },
        { id: 'a2', target: 'closing-brand', type: 'crossfade', startRatio: 0.84, endRatio: 1, description: 'Ders Takip kapanış ekranı belirir.' },
      ],
      onScreenTexts: [
        'Soru 1: Kâfirun suresi kaç ayetten oluşur?',
        'Soru 2: Kâfirun suresinin temel mesajlarından biri hangisidir?',
        'Soru 3: "Sizin dininiz size, benim dinim de banadır." ayeti hangi mesajı vurgular?',
        'Ders Takip – Öğren, Anla, Hayatına Kat.',
      ],
      narrationSegments: [
        {
          text: 'İlk sorumuz geliyor. Kâfirun suresi kaç ayetten oluşur? A: dört. B: beş. C: altı.',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Doğru cevap C şıkkı. Kâfirun suresi altı ayetten oluşur.',
          pauseAfterSec: 0.7,
        },
        {
          text: 'İkinci soru. Kâfirun suresinin temel mesajlarından biri hangisidir? A: İbadetin farklı ilahlar arasında paylaşılması. B: İbadetin yalnızca Allah’a yapılması. C: Herkesin aynı inancı benimsemesi.',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Doğru cevap B şıkkı. Surenin temel mesajı ibadetin yalnızca Allah’a yapılmasıdır.',
          pauseAfterSec: 0.7,
        },
        {
          text: 'Üçüncü soru. Sizin dininiz size, benim dinim de banadır ayeti hangi mesajı vurgular? A: İnançların zorla değiştirilmesini. B: İnsanların inançlarından sorumlu olmasını ve inanç ayrılığını. C: Farklı düşüncelere sahip insanların birbirinden uzak durmasını.',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Doğru cevap B şıkkı. Bu ayet herkesin kendi inancından sorumlu olduğunu ve inançların karıştırılmamasını vurgular.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Kâfirun suresi bize inançta kararlı olmayı, ibadeti yalnızca Allah’a sunmayı ve farklı inançlara sahip insanlarla saygı içinde yaşamayı öğretir. Unutma: Kendi değerlerini korurken başkalarının değerlerine de saygı gösterebilirsin.',
          pauseAfterSec: 0.8,
        },
      ],
      narrationScript:
        'İlk sorumuz geliyor. Kâfirun suresi kaç ayetten oluşur? A: dört. B: beş. C: altı. Doğru cevap C şıkkı. Kâfirun suresi altı ayetten oluşur. İkinci soru. Kâfirun suresinin temel mesajlarından biri hangisidir? A: İbadetin farklı ilahlar arasında paylaşılması. B: İbadetin yalnızca Allah’a yapılması. C: Herkesin aynı inancı benimsemesi. Doğru cevap B şıkkı. Surenin temel mesajı ibadetin yalnızca Allah’a yapılmasıdır. Üçüncü soru. Sizin dininiz size, benim dinim de banadır ayeti hangi mesajı vurgular? A: İnançların zorla değiştirilmesini. B: İnsanların inançlarından sorumlu olmasını ve inanç ayrılığını. C: Farklı düşüncelere sahip insanların birbirinden uzak durmasını. Doğru cevap B şıkkı. Bu ayet herkesin kendi inancından sorumlu olduğunu ve inançların karıştırılmamasını vurgular. Kâfirun suresi bize inançta kararlı olmayı, ibadeti yalnızca Allah’a sunmayı ve farklı inançlara sahip insanlarla saygı içinde yaşamayı öğretir. Unutma: Kendi değerlerini korurken başkalarının değerlerine de saygı gösterebilirsin.',
    },
  ],
};
