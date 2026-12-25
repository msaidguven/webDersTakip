import type { PreviewLessonProject } from '../types';

export const iklimTurleriProject: PreviewLessonProject = {
  id: 'preview-iklim-turleri',
  slug: 'iklim-turleri',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Coğrafya',
  unitLabel: 'DOĞAL SİSTEMLER VE SÜREÇLER',
  topicTitle: 'İklim Türleri',
  sourceRoute:
    'https://www.derstakip.net/9-sinif/cografya/dogal-sistemler-ve-surecler/iklim-turleri',
  outcomes: [
    'COĞ.9.3.3 — Türkiye ve dünyadaki farklı iklim türlerine sahip yerlerin iklim verilerini kullanarak tablo, grafik, şekil ve/veya diyagram hazırlayabilme (a, b, c, ç, d, e).',
  ],
  scenes: [
    {
      id: 'scene-01-gizemli-vadi',
      order: 1,
      title: 'Soğuk Bölgede Beklenmedik Yeşil Vadi',
      subtitle: 'Aynı bölgede nasıl iki farklı hava şartı oluşur?',
      learningObjective:
        'Öğrenciyi selamlamadan ve tanım vermeden gerçekçi bir coğrafi gizemle konuya çekmek; aynı bölge içinde farklı iklim koşulu olabileceğini sezdirmek.',
      curriculumOutcome: 'COĞ.9.3.3',
      phase: 'merak-uyandirma',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#0284c7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Dağlık ve rüzgârlı bir bölgenin ortasında aşağıya doğru inen korunaklı küçük yeşil vadi kesiti; tahmin sorusunun ardından konu başlığı belirir.',
      visualElements: [
        { id: 'mountain-valley', label: 'Dağlık bölge ve korunaklı yeşil vadi', role: 'hero' },
        { id: 'wind-streams', label: 'Rüzgâr akım çizgileri', role: 'effect' },
        { id: 'topic-title', label: 'İklim Türleri başlığı', role: 'label' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'wind-streams',
          type: 'move',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Rüzgâr akımları yüksek sırtlarda sertçe akar, vadi içinde yavaşlar.',
        },
        {
          id: 'a2',
          target: 'mountain-valley',
          type: 'camera-zoom',
          startRatio: 0.18,
          endRatio: 0.55,
          description: 'Kamera yeşil vadi tabanına yumuşakça yakınlaşır.',
        },
        {
          id: 'a3',
          target: 'topic-title',
          type: 'reveal',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Tahmin sorusu sonrası İklim Türleri başlığı yerleşir.',
        },
      ],
      onScreenTexts: ['Çevresi soğukken bu vadi neden yeşil?', 'İklim Türleri'],
      narrationSegments: [
        {
          text: 'Bak, aynı bölgede rüzgârlı yüksek sırtlar soğuk ve kurak görünüyor. Ama hemen aşağıdaki şu küçük vadiye inince hava yumuşuyor, bitkiler canlanıyor. Nasıl oluyor da birbirine bu kadar yakın iki yer bambaşka hava şartları yaşayabiliyor? Sence bu farkın sebebi ne olabilir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Bir saniye düşün. Bu gizemin cevabını birazdan birlikte çözeceğiz. İşte bugün dünyadaki ve Türkiye\'deki iklim türlerini, bu küçük iklim adalarını ve iklim grafiklerini okumayı keşfediyoruz: İklim Türleri.',
        },
      ],
      narrationScript:
        "Bak, aynı bölgede rüzgârlı yüksek sırtlar soğuk ve kurak görünüyor. Ama hemen aşağıdaki şu küçük vadiye inince hava yumuşuyor, bitkiler canlanıyor. Nasıl oluyor da birbirine bu kadar yakın iki yer bambaşka hava şartları yaşayabiliyor? Sence bu farkın sebebi ne olabilir? Bir saniye düşün. Bu gizemin cevabını birazdan birlikte çözeceğiz. İşte bugün dünyadaki ve Türkiye'deki iklim türlerini, bu küçük iklim adalarını ve iklim grafiklerini okumayı keşfediyoruz: İklim Türleri.",
    },
    {
      id: 'scene-02-makro-mikro',
      order: 2,
      title: 'Makroklima ve Mikroklima',
      subtitle: 'Geniş iklim bölgesi içinde dar alandaki özel iklim',
      learningObjective:
        'Makroklima ve mikroklima kavramlarını alan boyutu ve yerel şart farkıyla ayırt etmek; Dikkat uyarısını ve Karşılaştır etkinliğini işlemek.',
      curriculumOutcome: 'COĞ.9.3.3.ç',
      phase: 'kavram-ayrimi',
      durationSec: 46,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#7c3aed',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'İki ölçekli harita/kesit görünümü: geniş bölgede makroklima halkası, büyüteçle açılan dar vadi kesitinde mikroklima; amber Dikkat uyarısı ve Karşılaştır sorusu.',
      visualElements: [
        { id: 'macro-region', label: 'Makroklima alanı', role: 'hero' },
        { id: 'micro-valley', label: 'Mikroklima vadi kesiti', role: 'detail' },
        { id: 'compare-card', label: 'Karşılaştır etkinliği', role: 'comparison' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'macro-region',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.3,
          description: 'Geniş makroklima bölgesi çizilir.',
        },
        {
          id: 'a2',
          target: 'micro-valley',
          type: 'reveal',
          startRatio: 0.28,
          endRatio: 0.55,
          description: 'Büyüteçle dar mikroklima kesiti açılır.',
        },
        {
          id: 'a3',
          target: 'compare-card',
          type: 'reveal',
          startRatio: 0.62,
          endRatio: 1,
          description: 'Karşılaştır sorusu ve bekleme sonrası fark etiketleri görünür.',
        },
      ],
      onScreenTexts: [
        'Makroklima — Geniş bölgenin genel iklimi',
        'Mikroklima — Dar alanda özel iklim sapması',
        'Dikkat: Mikroklima, genel iklimden belirgin sapar.',
        'Alan boyutu ve yerel şart farkı nedir?',
      ],
      narrationSegments: [
        {
          text: 'Az önceki yeşil vadinin sırrı burada çözülüyor. Coğrafyada iklimleri iki farklı ölçekte düşünürüz. Geniş bir coğrafi bölgenin tamamını etkisi altına alan büyük iklim tipine makroklima denir. Ama bazen dağların koruduğu dar bir vadi ya da özel bir yamaç, çevresindeki genel iklimden belirgin şekilde sapabilir. İşte bu küçük alandaki özel iklime mikroklima diyoruz. Dikkat et, mikroklima alanları içinde bulundukları makroklimanın özellikleriyle birebir örtüşmez. Şimdi kendin karşılaştır: Makroklima ile mikroklima arasındaki en temel fark nedir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Kısaca düşün. Evet, makroklima geniş bir bölgenin genel iklim karakterini anlatırken, mikroklima etrafından ayrışan dar bir alanın özel şartlarını temsil eder.',
        },
      ],
      narrationScript:
        'Az önceki yeşil vadinin sırrı burada çözülüyor. Coğrafyada iklimleri iki farklı ölçekte düşünürüz. Geniş bir coğrafi bölgenin tamamını etkisi altına alan büyük iklim tipine makroklima denir. Ama bazen dağların koruduğu dar bir vadi ya da özel bir yamaç, çevresindeki genel iklimden belirgin şekilde sapabilir. İşte bu küçük alandaki özel iklime mikroklima diyoruz. Dikkat et, mikroklima alanları içinde bulundukları makroklimanın özellikleriyle birebir örtüşmez. Şimdi kendin karşılaştır: Makroklima ile mikroklima arasındaki en temel fark nedir? Kısaca düşün. Evet, makroklima geniş bir bölgenin genel iklim karakterini anlatırken, mikroklima etrafından ayrışan dar bir alanın özel şartlarını temsil eder.',
    },
    {
      id: 'scene-03-dunya-iklim-kusaklari',
      order: 3,
      title: 'Dünyadaki İklim Kuşakları',
      subtitle: 'Sıcak, Ilıman ve Soğuk İklim Grupları',
      learningObjective:
        'Dünyadaki iklimleri sıcaklık ve nem özelliklerine göre sıcak, ılıman ve soğuk kuşaklarda ve alt türleriyle sınıflandırmak.',
      curriculumOutcome: 'COĞ.9.3.3.ç',
      phase: 'kavram-ogretimi',
      durationSec: 44,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#047857',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Enlem çizgilerine sahip sade Dünya şeması; güneş ışını açıları ve 3 sıralı adımda sıcak, ılıman, soğuk iklim gruplarının gösterimi.',
      visualElements: [
        { id: 'world-globe', label: 'Enlem kuşaklı Dünya şeması', role: 'hero' },
        { id: 'sun-rays', label: 'Güneş ışını açısı okları', role: 'effect' },
        { id: 'climate-group', label: 'İklim kuşağı grubu etiketi', role: 'concept' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'sun-rays',
          type: 'move',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Dik güneş ışınlarıyla sıcak kuşak aydınlanır.',
        },
        {
          id: 'a2',
          target: 'world-globe',
          type: 'highlight',
          startRatio: 0.35,
          endRatio: 0.72,
          description: 'Orta kuşak ılıman iklimler gösterilir.',
        },
        {
          id: 'a3',
          target: 'climate-group',
          type: 'reveal',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Kutup ve yüksek dağ soğuk iklimleri gösterilir.',
        },
      ],
      onScreenTexts: [
        'Sıcak İklimler: Ekvatoral • Savan • Çöl • Muson',
        'Ilıman İklimler: Akdeniz • Okyanusal • Ilıman Karasal • Sert Karasal',
        'Soğuk İklimler: Tundra • Kutup • Yüksek Dağ',
      ],
      narrationScript:
        'Dünyadaki iklimleri sıcaklık ve nem özelliklerine göre üç geniş kuşakta toplarız. Önce Ekvator çevresine bak. Güneş ışınları buraya yıl boyunca dik ya da dike yakın açılarla gelir. Bu yüzden burada sıcak iklimler hakimdir: Ekvatoral iklim, savan iklimi, çöl iklimi ve muson iklimi bu grupta yer alır. Şimdi orta kuşağa çıkalım. Sıcaklıkların daha dengeli olduğu ılıman iklimler grubunda Akdeniz iklimi, okyanusal iklim, ılıman karasal iklim ve sert karasal iklim bulunur; sert karasal iklimin kışları diğerlerine göre çok daha uzun ve soğuktur. Kutuplara yaklaştığımızda ve çok yüksek dağlık alanlara çıktığımızda ise soğuk iklimler başlar: tundra, kutup ve yüksek dağ iklimleri bu soğuk kuşağı oluşturur.',
    },
    {
      id: 'scene-04-turkiye-konum-faktorler',
      order: 4,
      title: 'Türkiye Neden Tek İklimli Değil?',
      subtitle: 'Mutlak konum ve iklim çeşitliliğini etkileyen faktörler',
      learningObjective:
        'Türkiye’nin Akdeniz iklim kuşağında olmasına rağmen yükselti, denizellik-karasallık ve dağların uzanışı nedeniyle iklim çeşitliliği ve geçiş bölgeleri oluştuğunu açıklamak.',
      curriculumOutcome: 'COĞ.9.3.3.ç',
      phase: 'yanilgi-giderme',
      durationSec: 40,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#d97706',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Önce Akdeniz iklim kuşağı içinde Türkiye haritası, ardından deniz-dağ-iç ova yeryüzü kesiti ve nemli hava engeli animasyonu.',
      visualElements: [
        { id: 'turkey-belt', label: 'Akdeniz iklim kuşağında Türkiye', role: 'hero' },
        { id: 'relief-section', label: 'Kuzey-güney yeryüzü kesiti', role: 'diagram' },
        { id: 'attention-strip', label: 'Dikkat uyarısı', role: 'warning' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'turkey-belt',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.35,
          description: 'Enlem bandı Türkiye’yi çerçeveler.',
        },
        {
          id: 'a2',
          target: 'relief-section',
          type: 'move',
          startRatio: 0.35,
          endRatio: 0.8,
          description: 'Nemli hava kütlesi dağlara çarpıp kıyıda kalır.',
        },
        {
          id: 'a3',
          target: 'attention-strip',
          type: 'reveal',
          startRatio: 0.78,
          endRatio: 1,
          description: 'İç kesimlerde karasal iklim uyarısı görünür.',
        },
      ],
      onScreenTexts: [
        'Mutlak Konum: Akdeniz İklim Kuşağı',
        'Yükselti • Denizellik–Karasallık • Dağların Uzanışı',
        'Dikkat: Akdeniz kuşağında olsak da iç kesimlerde karasal iklim hakimdir.',
      ],
      narrationScript:
        "Şimdi kameramızı Türkiye'ye çevirelim. Dünya üzerindeki enlem derecelerine ve mutlak konumuna bakarsan, Türkiye aslında Akdeniz iklim kuşağı içinde yer alır. O zaman aklına şu soru gelebilir: Her yerde aynı iklim mi görülüyor? Hayır. Yükselti farkları, denizellik ve karasallık özellikleri ile dağların uzanış doğrultusu bu tabloyu değiştirir. Denizden gelen nemli hava, kıyıya paralel uzanan dağları aşıp iç kesimlere kolayca ulaşamaz. Bu durum kıyı ile iç kesimler arasında belirgin iklim farklarına ve geçiş bölgelerine yol açar. Dikkat et: Mutlak konumumuza göre Akdeniz kuşağında olsak da iç kesimlerde karasal iklim hakimdir.",
    },
    {
      id: 'scene-05-turkiye-ana-iklimler',
      order: 5,
      title: 'Türkiye’nin Ana İklim Türleri',
      subtitle: 'Akdeniz, Karadeniz ve Karasal İklim',
      learningObjective:
        'Türkiye’deki 3 ana iklim türünü harita üzerinde göstermek ve günlük hayat ipucundan iklimi belirlemek.',
      curriculumOutcome: 'COĞ.9.3.3.ç',
      phase: 'konu-anlatimi',
      durationSec: 40,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#0284c7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Gerçek kıyılı Türkiye haritası üzerinde Akdeniz, Karadeniz ve karasal iklim bölgeleri; altta zeytin ağacı ipucu sorusu.',
      visualElements: [
        { id: 'turkey-climates', label: 'Türkiye 3 iklim bölgesi haritası', role: 'hero' },
        { id: 'olive-question', label: 'Günlük hayat ipucu sorusu', role: 'concept' },
        { id: 'olive-answer', label: 'Akdeniz iklimi cevabı', role: 'feedback' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'turkey-climates',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.48,
          description: 'Üç ana iklim bölgesi sırayla haritada dolar.',
        },
        {
          id: 'a2',
          target: 'olive-question',
          type: 'reveal',
          startRatio: 0.55,
          endRatio: 0.8,
          description: 'Zeytin ağacı ipucu sorusu açılır.',
        },
        {
          id: 'a3',
          target: 'olive-answer',
          type: 'reveal',
          startRatio: 0.82,
          endRatio: 1,
          description: 'Düşünme sonrası Akdeniz iklimi cevabı görünür.',
        },
      ],
      onScreenTexts: [
        'Akdeniz İklimi • Karadeniz İklimi • Karasal İklim',
        'Sıcak-kurak yaz, ılık kış ve zeytin ağacı → Hangi iklim?',
        'Akdeniz İklimi',
      ],
      narrationSegments: [
        {
          text: "Bu etkilerin sonucunda Türkiye'de üç büyük iklim türü öne çıkar. Güney ve batı kıyılarında Akdeniz iklimi, kuzey kıyılarında Karadeniz iklimi, iç kesimlerde ise karasal iklim etkilidir. Kıyılarda denizel etkiler hissedilirken iç kesimlere gidildikçe karasallık baskın hale gelir. Şimdi günlük hayattan bir ipucuyla test edelim: Yazları sıcak ve kurak geçen, kışların ılık olduğu ve çevresinde zeytin ağaçlarının görüldüğü bir şehir sence hangi iklimin etkisindedir?",
          pauseAfterSec: 4,
        },
        {
          text: 'Biraz düşün. Evet, doğru tahmin: Bu özellikler Akdeniz ikliminin tipik işaretleridir.',
        },
      ],
      narrationScript:
        "Bu etkilerin sonucunda Türkiye'de üç büyük iklim türü öne çıkar. Güney ve batı kıyılarında Akdeniz iklimi, kuzey kıyılarında Karadeniz iklimi, iç kesimlerde ise karasal iklim etkilidir. Kıyılarda denizel etkiler hissedilirken iç kesimlere gidildikçe karasallık baskın hale gelir. Şimdi günlük hayattan bir ipucuyla test edelim: Yazları sıcak ve kurak geçen, kışların ılık olduğu ve çevresinde zeytin ağaçlarının görüldüğü bir şehir sence hangi iklimin etkisindedir? Biraz düşün. Evet, doğru tahmin: Bu özellikler Akdeniz ikliminin tipik işaretleridir.",
    },
    {
      id: 'scene-06-grafik-amaci-ve-veri',
      order: 6,
      title: 'İklim Verisinden İklim Grafiğine',
      subtitle: 'Grafik oluşturmanın amacı ve veri toplama',
      learningObjective:
        'COĞ.9.3.3.a (amaç belirleme) ve COĞ.9.3.3.c (iklim verilerini toplama) süreç bileşenlerini somutlaştırmak.',
      curriculumOutcome: 'COĞ.9.3.3.a, COĞ.9.3.3.c',
      phase: 'sistem-mantigi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#1e3a5f',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Sol tarafta meteoroloji istasyonu ve uzun yıllar ham aylık veri akışı; sağda 3 kısa grafik amacı etiketi.',
      visualElements: [
        { id: 'weather-station', label: 'Meteoroloji veri kaynağı', role: 'source' },
        { id: 'raw-table', label: 'Uzun yıllar aylık kayıt', role: 'input' },
        { id: 'purpose-tags', label: '3 grafik analiz amacı', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'raw-table',
          type: 'slide-in',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Ham sıcaklık ve yağış verileri sıraya girer.',
        },
        {
          id: 'a2',
          target: 'purpose-tags',
          type: 'reveal',
          startRatio: 0.48,
          endRatio: 1,
          description: 'Genel karakter, mevsimlik rejim ve uç değerler belirir.',
        },
      ],
      onScreenTexts: [
        'Amaç: İklim Verisini Okumak',
        'Genel Karakter • Mevsimlik Rejim • Uç Değerler',
      ],
      narrationScript:
        'Bir şehrin iklimini sadece bakarak değil, sayılarla da analiz ederiz. Bunun için uzun yıllar boyunca kaydedilen aylık sıcaklık ve yağış verileri toplanır. Ancak uzun sayı tablolarını tek tek okumak zordur. İşte iklim grafiğini oluşturmamızın amacı budur: O yerin genel iklim karakterini, mevsimlere göre yağış ve sıcaklık rejimini, bir de en yüksek ve en düşük uç değerlerini tek bakışta görebilmek.',
    },
    {
      id: 'scene-07-grafik-insasi',
      order: 7,
      title: 'İklim Grafiği Nasıl Kurulur?',
      subtitle: 'Çizgi (°C), Sütun (mm) ve Çift Eksen',
      learningObjective:
        'COĞ.9.3.3.b, ç ve d süreç bileşenlerini öğretmek; Dikkat uyarısını ve çizgi/sütun kolaylığı sorusunu işlemek.',
      curriculumOutcome: 'COĞ.9.3.3.b, COĞ.9.3.3.ç, COĞ.9.3.3.d',
      phase: 'uygulama',
      durationSec: 48,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#0284c7',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'KKTC Girne (Temsili Örnek Veri) için adım adım kurulan çift eksenli 12 aylık iklim grafiği, eksen uyarısı ve düşünme sorusu.',
      visualElements: [
        { id: 'climate-chart', label: 'Çift eksenli iklim grafiği', role: 'visualization' },
        { id: 'axis-warning', label: 'Ayrı eksen uyarısı', role: 'warning' },
        { id: 'chart-question', label: 'Çizgi ve sütun sorusu', role: 'feedback' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'climate-chart',
          type: 'draw',
          startRatio: 0,
          endRatio: 0.55,
          description: 'Önce eksenler, sonra sütun yağış ve çizgi sıcaklık çizilir.',
        },
        {
          id: 'a2',
          target: 'axis-warning',
          type: 'reveal',
          startRatio: 0.55,
          endRatio: 0.72,
          description: 'Sol ve sağ eksenlerin ayrı olduğu vurgulanır.',
        },
        {
          id: 'a3',
          target: 'chart-question',
          type: 'reveal',
          startRatio: 0.72,
          endRatio: 1,
          description: 'Düşün sorusu ve bekleme sonrası cevap görünür.',
        },
      ],
      onScreenTexts: [
        'KKTC Girne (Temsili Örnek Veri)',
        'Yağış (mm) • Sütun | Sıcaklık (°C) • Çizgi',
        'Dikkat: Sol ve sağ eksen ölçekleri farklıdır, karıştırma!',
        'Sıcaklık neden çizgi, yağış neden sütunla gösterilir?',
      ],
      narrationSegments: [
        {
          text: 'Şimdi bir iklim grafiğini adım adım kuralım. Örneğimizde KKTC Girne istasyonu için hazırlanmış temsili örnek verileri kullanıyoruz. İlk önce grafiğin ögelerini ayırırız: Aylık yağış miktarı sütun grafiğiyle ve milimetre cinsinden çizilir. Yıllık sıcaklık değişimi ise çizgi grafiğiyle ve santigrat derece cinsinden gösterilir. Burada çok önemli bir nokta var: Dikkat et, sıcaklık ve yağış ölçekleri grafiğin farklı yanlarındaki eksenlerde yer alır; okuma yaparken sakın birbirine karıştırma. Peki sence neden ikisini de sütun ya da ikisini de çizgi yapmadık?',
          pauseAfterSec: 4,
        },
        {
          text: 'Kısaca düşün. Çünkü iki farklı veri türü ayrı grafik ögeleriyle gösterildiğinde, sıcaklık trendi ile yağış miktarı birbirine karışmadan tek bakışta değerlendirilebilir.',
        },
      ],
      narrationScript:
        'Şimdi bir iklim grafiğini adım adım kuralım. Örneğimizde KKTC Girne istasyonu için hazırlanmış temsili örnek verileri kullanıyoruz. İlk önce grafiğin ögelerini ayırırız: Aylık yağış miktarı sütun grafiğiyle ve milimetre cinsinden çizilir. Yıllık sıcaklık değişimi ise çizgi grafiğiyle ve santigrat derece cinsinden gösterilir. Burada çok önemli bir nokta var: Dikkat et, sıcaklık ve yağış ölçekleri grafiğin farklı yanlarındaki eksenlerde yer alır; okuma yaparken sakın birbirine karıştırma. Peki sence neden ikisini de sütun ya da ikisini de çizgi yapmadık? Kısaca düşün. Çünkü iki farklı veri türü ayrı grafik ögeleriyle gösterildiğinde, sıcaklık trendi ile yağış miktarı birbirine karışmadan tek bakışta değerlendirilebilir.',
    },
    {
      id: 'scene-08-grafik-okuma',
      order: 8,
      title: 'Grafik Okuma Uygulaması',
      subtitle: 'Uç değerler, Nisan sıcaklığı ve Mayıs yağışı',
      learningObjective:
        'COĞ.9.3.3.e (grafiği amacına uygun kullanma) bileşenini canlı ölçüm kılavuzlarıyla uygulatmak.',
      curriculumOutcome: 'COĞ.9.3.3.e',
      phase: 'uygulamali-karsilastirma',
      durationSec: 40,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#b91c1c',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Aynı KKTC Girne (Temsili Örnek Veri) grafiği üzerinde 29 °C, 12 °C, Nisan 17 °C ve Mayıs 15 mm kılavuz okları.',
      visualElements: [
        { id: 'reading-chart', label: 'Temsili örnek iklim grafiği', role: 'visualization' },
        { id: 'guide-arrows', label: 'Eksen kılavuz çizgileri', role: 'annotation' },
        { id: 'value-badges', label: 'Okunan değer rozetleri', role: 'output' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'guide-arrows',
          type: 'scan',
          startRatio: 0,
          endRatio: 0.45,
          description: 'Tepe (29 °C) ve dip (12 °C) noktalarından sağ eksene ok çıkar.',
        },
        {
          id: 'a2',
          target: 'value-badges',
          type: 'reveal',
          startRatio: 0.45,
          endRatio: 1,
          description: 'Nisan ortalama sıcaklığı ve Mayıs toplam yağışı okunur.',
        },
      ],
      onScreenTexts: [
        'Temsili Örnek Veri',
        'En Yüksek: 29 °C • En Düşük: 12 °C',
        'Nisan Ort. Sıcaklık: 17 °C',
        'Mayıs Toplam Yağış: 15 mm',
      ],
      narrationScript:
        'Şimdi bu temsili grafiği gerçek bir analist gibi okuyalım. Önce uç değerleri buluruz: Çizgiye bakınca en yüksek sıcaklık ortalamasının yaz aylarında yirmi dokuz derece, en düşük ortalamanın ise kış başında on iki derece olduğunu görüyoruz. Şimdi tek bir aya odaklanalım. Nisan ayı ortalama sıcaklığını öğrenmek için nisan sütunundan çizgiye çık, sonra sağdaki sıcaklık eksenine git: on yedi derece. Peki mayıs ayı toplam yağışı kaç milimetre? Bu kez mayıs sütununun tepesinden soldaki yağış eksenine gidiyoruz: on beş milimetre. İşte doğru eksene gittiğimiz sürece grafiğin bütün bilgisini hatasız okuyabiliriz.',
    },
    {
      id: 'scene-09-ozet',
      order: 9,
      title: 'Kısa Konu Özeti',
      subtitle: 'Üç ana başlıkta İklim Türleri',
      learningObjective:
        'Tüm temel kavramları ve bağlantıları tekrar etmeden 3 odaklı kartta toplamak.',
      curriculumOutcome: 'COĞ.9.3.3',
      phase: 'ozet',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#1e3a5f',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription: 'Yan yana 3 sabit net özet kartı: Ölçek ve Kuşaklar, Türkiye’de İklim, İklim Grafiği.',
      visualElements: [
        { id: 'sum-scale', label: 'Ölçek ve Kuşaklar kartı', role: 'concept' },
        { id: 'sum-turkey', label: 'Türkiye’de İklim kartı', role: 'concept' },
        { id: 'sum-chart', label: 'İklim Grafiği kartı', role: 'concept' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'sum-scale',
          type: 'highlight',
          startRatio: 0,
          endRatio: 0.35,
          description: 'İlk kartın alt bilgi satırı tamamlanır.',
        },
        {
          id: 'a2',
          target: 'sum-turkey',
          type: 'highlight',
          startRatio: 0.35,
          endRatio: 0.7,
          description: 'İkinci kartın alt bilgi satırı tamamlanır.',
        },
        {
          id: 'a3',
          target: 'sum-chart',
          type: 'highlight',
          startRatio: 0.7,
          endRatio: 1,
          description: 'Üçüncü kartın alt bilgi satırı tamamlanır.',
        },
      ],
      onScreenTexts: [
        'Ölçek ve Kuşaklar — Makro / Mikro • Sıcak, Ilıman, Soğuk',
        "Türkiye'de İklim — Akdeniz kuşağı • 3 ana iklim",
        'İklim Grafiği — Çizgi (°C) • Sütun (mm) • Ayrı eksen',
      ],
      narrationScript:
        'Şimdi öğrendiklerimizi üç başlıkta toparlayalım. İlk olarak, iklimler geniş makroklima ve dar mikroklima ölçeklerinde incelenir; dünya ise sıcak, ılıman ve soğuk iklim kuşaklarına ayrılır. İkinci olarak, Türkiye mutlak konumu gereği Akdeniz kuşağında yer alsa da yükselti, denizellik, karasallık ve dağların uzanışı nedeniyle Akdeniz, Karadeniz ve karasal iklimleri bir arada barındırır. Son olarak, iklim grafiklerinde sıcaklık çizgiyle, yağış sütunlarla gösterilir ve iki eksen birbirine karıştırılmadan okunur.',
    },
    {
      id: 'scene-10-degerlendirme-kapanis',
      order: 10,
      title: 'Kontrol Soruları ve Kapanış',
      subtitle: 'Kendini test et, düşün ve yorumla',
      learningObjective:
        'Öğrenilen bilgileri 2 kontrol sorusu ve şehir/mimari malzeme seçimi kapanış etkinliğiyle gerçek yaşama transfer etmek.',
      curriculumOutcome: 'COĞ.9.3.3.e',
      phase: 'kapanis',
      durationSec: 46,
      transition: 'fade',
      badgeLabel: '9. Sınıf • Coğrafya',
      accentColor: '#047857',
      backgroundGradient: 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)',
      visualDescription:
        'Tek seferde tek soru: önce Mikroklima sorusu, sonra yağış grafik/birim sorusu, ardından sade şehir silüetiyle Düşün ve Yorumla kapanış etkinliği.',
      visualElements: [
        { id: 'q1-card', label: 'Kontrol sorusu 1', role: 'feedback' },
        { id: 'q2-card', label: 'Kontrol sorusu 2', role: 'feedback' },
        { id: 'city-closing', label: 'Şehir ve mimari kapanış etkinliği', role: 'hero' },
      ],
      animations: [
        {
          id: 'a1',
          target: 'q1-card',
          type: 'reveal',
          startRatio: 0,
          endRatio: 0.32,
          description: 'İlk soru ve bekleme sonrası Mikroklima cevabı.',
        },
        {
          id: 'a2',
          target: 'q2-card',
          type: 'reveal',
          startRatio: 0.32,
          endRatio: 0.64,
          description: 'İkinci soru ve bekleme sonrası Sütun • mm cevabı.',
        },
        {
          id: 'a3',
          target: 'city-closing',
          type: 'reveal',
          startRatio: 0.64,
          endRatio: 1,
          description: 'Düşün ve Yorumla şehir silüeti açılır.',
        },
      ],
      onScreenTexts: [
        'Dar alandaki özel iklim farkına ne denir? → Mikroklima',
        'Yağış, grafikte neyle ve hangi birimle gösterilir? → Sütun • mm',
        'Düşün ve Yorumla: Bina ve yol malzemesi seçerken iklim grafikleri tasarımı nasıl etkiler?',
      ],
      narrationSegments: [
        {
          text: 'Hadi iki kısa soruyla kendini kontrol et. Birinci soru: Bulunduğu bölgenin genel ikliminden sapma gösteren dar alandaki özel iklime ne ad verilir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Düşün. Doğru, buna mikroklima diyoruz. İkinci soru: İklim grafiğinde aylık yağış miktarı hangi grafik ögesiyle ve hangi birimle gösterilir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Bekliyorum. Harika, sütun grafiğiyle ve milimetre cinsinden gösterilir. Son olarak, videoyu kapatırken şunu düşün ve yorumla: Bir şehirde binaların ve yolların malzemesini seçerken o şehrin iklim verilerini ve grafiklerini incelemek mimari tasarımları nasıl etkiler? Sıcaklık uçları, yağış düzeni ve yalıtım ihtiyacı açısından kendi fikrini oluşturmayı unutma!',
        },
      ],
      narrationScript:
        'Hadi iki kısa soruyla kendini kontrol et. Birinci soru: Bulunduğu bölgenin genel ikliminden sapma gösteren dar alandaki özel iklime ne ad verilir? Düşün. Doğru, buna mikroklima diyoruz. İkinci soru: İklim grafiğinde aylık yağış miktarı hangi grafik ögesiyle ve hangi birimle gösterilir? Bekliyorum. Harika, sütun grafiğiyle ve milimetre cinsinden gösterilir. Son olarak, videoyu kapatırken şunu düşün ve yorumla: Bir şehirde binaların ve yolların malzemesini seçerken o şehrin iklim verilerini ve grafiklerini incelemek mimari tasarımları nasıl etkiler? Sıcaklık uçları, yağış düzeni ve yalıtım ihtiyacı açısından kendi fikrini oluşturmayı unutma!',
    },
  ],
};
