import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım';
const ACCENT = '#0284C7';

export const sunumProgramlarinaGirisProject: PreviewLessonProject = {
  id: 'preview-sunum-programlarina-giris',
  slug: 'sunum-programlarina-giris',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Sunum Programlarına Giriş',
  sourceRoute:
    'https://www.derstakip.net/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-programlarina-giris',
  outcomes: ['BTY.5.2.6 – Sunum programlarından yararlanabilme'],
  chapters: [
    {
      id: 'ch-1-temel-kavramlar',
      title: '1. Sunum ve Slayt Temelleri',
      subtitle: 'Sunum nedir, slayt ve etkili tasarım ilkeleri',
      sceneIds: [
        'presentation-problem-opening',
        'presentation-definition',
        'slide-definition',
        'word-processor-vs-presentation',
        'effective-presentation',
      ],
    },
    {
      id: 'ch-2-icerik-tasarim-efekt',
      title: '2. İçerik, Tema ve Efektler',
      subtitle: 'Metin kutusu, tema, geçiş ve animasyon farkı',
      sceneIds: [
        'slide-elements',
        'presentation-theme',
        'slide-transition',
        'object-animation',
        'transition-animation-comparison',
      ],
    },
    {
      id: 'ch-3-arayuz-kisayollar',
      title: '3. Arayüz ve Çalışma Ortamı',
      subtitle: 'Menü şeridi, slayt paneli, çalışma alanı ve kaydetme',
      sceneIds: [
        'interface-overview',
        'interface-toolbar-and-panel',
        'interface-workspace-status',
        'shortcuts-and-save',
      ],
    },
    {
      id: 'ch-4-araclar-formatlar',
      title: '4. Programlar, Yapay Zekâ ve Biçimler',
      subtitle: 'Geleneksel araçlar, yapay zekâ, seçim ve dosya uzantıları',
      sceneIds: [
        'traditional-presentation-tools',
        'ai-presentation-tools',
        'presentation-software-selection',
        'presentation-file-formats',
        'presentation-use-cases',
      ],
    },
    {
      id: 'ch-5-ozet-kontrol',
      title: '5. Genel Özet ve Kontrol',
      subtitle: 'Öğrendiklerimizi kontrol edelim',
      sceneIds: ['presentation-final-review'],
    },
  ],
  scenes: [
    // SAHNE 01 — before-after
    {
      id: 'presentation-problem-opening',
      order: 0,
      title: 'Her Bilgi Slayta Sığmaz',
      subtitle: 'Kompozisyon neden sunum değildir?',
      learningObjective: 'Öğrenci, uzun metin ile sunum arasındaki temel farkı sezgisel olarak fark eder.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'merak-uyandirma',
      durationSec: 27,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Bilgisayar ekranında önce uzun kompozisyon metni slayta dolar ve okunamaz hâle gelir; ardından metin temizlenip üç anahtar ifade ve anlamlı bir gezegen görseli yerleşir.',
      visualElements: [
        { id: 'crowded-slide', label: 'Aşırı metinli slayt', role: 'warning' },
        { id: 'clean-slide', label: 'Düzenli özet slayt', role: 'hero' },
      ],
      animations: [
        { id: 's01-a1', target: 'crowded-slide', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.45, description: 'Metin yoğunluğuna yaklaşır.' },
        { id: 's01-a2', target: 'clean-slide', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'Düzenli slayda dönüşür.' },
      ],
      onScreenTexts: ['Her Bilgi Slayta Sığmaz', 'Az metin, güçlü görsel'],
      narrationScript:
        'Bir okul projesi hazırladığını düşün. Öğretmeninin verdiği konuyu anlatmak için bütün kompozisyonunu tek bir slayta yerleştirdin. Peki arkadaşların bu yazıların hepsini okuyabilir mi? Büyük ihtimalle hayır! Çünkü sunum hazırlamak, uzun yazıları ekrana doldurmak değildir. Önemli bilgileri seçmek ve onları anlaşılır görsellerle anlatmaktır.',
      narrationSegments: [
        { text: 'Bir okul projesi hazırladığını düşün.' },
        { text: 'Öğretmeninin verdiği konuyu anlatmak için bütün kompozisyonunu tek bir slayta yerleştirdin.' },
        { text: 'Peki arkadaşların bu yazıların hepsini okuyabilir mi?', pauseAfterSec: 2.5 },
        { text: 'Büyük ihtimalle hayır!' },
        { text: 'Çünkü sunum hazırlamak, uzun yazıları ekrana doldurmak değildir.' },
        { text: 'Önemli bilgileri seçmek ve onları anlaşılır görsellerle anlatmaktır.' },
      ],
    },

    // SAHNE 02 — spatial-transformation
    {
      id: 'presentation-definition',
      order: 1,
      title: 'Sunumun Anlamı',
      subtitle: 'Slaytlar ve görseller bütünü',
      learningObjective: 'Sunumun bir konuyu etkili anlatmak için hazırlanan slayt ve görseller bütünü olduğunu kavrar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Güneş Sistemi konusunu anlatan üç bağlantılı slayt yatay yönde sırayla oluşur; gezegen görseli yerleşir ve sınıf sunumu gösterilir.',
      visualElements: [
        { id: 'slide-sequence', label: 'Üç bağlantılı slayt', role: 'hero' },
        { id: 'planet-photo', label: 'Güneş Sistemi görseli', role: 'example' },
      ],
      animations: [
        { id: 's02-a1', target: 'slide-sequence', type: 'slide-in', startRatio: 0.1, endRatio: 0.6, description: 'Üç slayt sırayla oluşur.' },
        { id: 's02-a2', target: 'planet-photo', type: 'reveal', startRatio: 0.55, endRatio: 0.9, description: 'Gezegen görseli yerleşir.' },
      ],
      onScreenTexts: ['Sunum = Slaytlar + Görseller + Anlatım'],
      narrationScript:
        "Sunum, bir konuyu, düşünceyi veya mesajı başkalarına etkili şekilde anlatmak için hazırlanan slaytlar ve görseller bütünüdür. Örneğin sınıfta Güneş Sistemi'ni anlatırken gezegenlerin resimlerini ve kısa bilgileri kullanabilirsin. Böylece arkadaşların anlattıklarını hem dinler hem de görerek takip eder.",
      narrationSegments: [
        { text: 'Sunum, bir konuyu, düşünceyi veya mesajı başkalarına etkili şekilde anlatmak için hazırlanan slaytlar ve görseller bütünüdür.' },
        { text: "Örneğin sınıfta Güneş Sistemi'ni anlatırken gezegenlerin resimlerini ve kısa bilgileri kullanabilirsin." },
        { text: 'Böylece arkadaşların anlattıklarını hem dinler hem de görerek takip eder.' },
      ],
    },

    // SAHNE 03 — macro-focus
    {
      id: 'slide-definition',
      order: 2,
      title: 'Sunumun Sayfaları',
      subtitle: 'Her slayt tek bir ana fikir içerir',
      learningObjective: 'Slaytın sunumun her bir sayfası olduğunu ve tek bir ana fikir içerdiğini öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Açılan kitap sayfaları sunum slaytlarına dönüşür; önce gezegenler slaydı, ardından Dünya özellikleri slaydı tek ana fikirle açılır.',
      visualElements: [
        { id: 'book-pages', label: 'Kitap sayfaları', role: 'source' },
        { id: 'single-idea-slides', label: 'Tek ana fikirli slaytlar', role: 'hero' },
      ],
      animations: [
        { id: 's03-a1', target: 'book-pages', type: 'transform', startRatio: 0, endRatio: 0.45, description: 'Kitap sayfası slayta dönüşür.' },
        { id: 's03-a2', target: 'single-idea-slides', type: 'slide-in', startRatio: 0.5, endRatio: 1, description: 'Gezegenler ve Dünya slaytları açılır.' },
      ],
      onScreenTexts: ['Slayt = Sunumun Bir Sayfası'],
      narrationScript:
        "Bir kitabın sayfaları olduğu gibi, bir sunumun da sayfaları vardır. Sunumun her bir sayfasına slayt denir. İyi hazırlanmış bir slayt genellikle tek bir ana fikri anlatır. Örneğin Güneş Sistemi sunumunda bir slayt gezegenleri, başka bir slayt ise Dünya'nın özelliklerini anlatabilir.",
      narrationSegments: [
        { text: 'Bir kitabın sayfaları olduğu gibi, bir sunumun da sayfaları vardır.' },
        { text: 'Sunumun her bir sayfasına slayt denir.' },
        { text: 'İyi hazırlanmış bir slayt genellikle tek bir ana fikri anlatır.' },
        { text: "Örneğin Güneş Sistemi sunumunda bir slayt gezegenleri, başka bir slayt ise Dünya'nın özelliklerini anlatabilir." },
      ],
    },

    // SAHNE 04 — before-after
    {
      id: 'word-processor-vs-presentation',
      order: 3,
      title: 'İki Program, İki Farklı Amaç',
      subtitle: 'Kelime işlemci ve sunum programı farkı',
      learningObjective: 'Kelime işlemci ve sunum programları arasındaki farkı açıklar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ayrimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda uzun paragraflı kelime işlemci belgesi, sağda özet anahtar kelimeler ve görsel içeren sunum programı çalışma alanı karşılaştırılır.',
      visualElements: [
        { id: 'word-doc', label: 'Kelime işlemci belgesi', role: 'comparison' },
        { id: 'presentation-doc', label: 'Sunum çalışma alanı', role: 'hero' },
      ],
      animations: [
        { id: 's04-a1', target: 'word-doc', type: 'reveal', startRatio: 0.15, endRatio: 0.5, description: 'Uzun metin belgesi görünür.' },
        { id: 's04-a2', target: 'presentation-doc', type: 'transform', startRatio: 0.5, endRatio: 0.95, description: 'Özet ve görselli slayta dönüşür.' },
      ],
      onScreenTexts: ['Kelime İşlemci: Uzun Metin', 'Sunum Programı: Özet ve Görsel'],
      narrationScript:
        'Şimdi iki farklı program düşünelim. Birincisi, uzun bir kompozisyon veya rapor hazırlamak için kullandığımız kelime işlemci programı. İkincisi ise bilgileri kısaltıp görsellerle destekleyerek anlattığımız sunum programı. Kelime işlemci uzun metinler için, sunum programı ise dinleyicilere görsel destekli anlatım yapmak için kullanılır.',
      narrationSegments: [
        { text: 'Şimdi iki farklı program düşünelim.' },
        { text: 'Birincisi, uzun bir kompozisyon veya rapor hazırlamak için kullandığımız kelime işlemci programı.' },
        { text: 'İkincisi ise bilgileri kısaltıp görsellerle destekleyerek anlattığımız sunum programı.' },
        { text: 'Kelime işlemci uzun metinler için, sunum programı ise dinleyicilere görsel destekli anlatım yapmak için kullanılır.' },
      ],
    },

    // SAHNE 05 — knowledge-challenge
    {
      id: 'effective-presentation',
      order: 4,
      title: 'Az Metin, Doğru Görsel',
      subtitle: 'Etkili sunumun temel özellikleri',
      learningObjective: 'İyi bir sunumda kısa metin, anahtar kelime, güçlü görsel ve yeterli renk kontrastı kullanılması gerektiğini kavrar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Karışık ve düşük kontrastlı bir slayt adım adım temizlenir: uzun metin kısalır, görsel yerleşir, renk kontrastı düzelir ve tutarlı düzen oluşur.',
      visualElements: [
        { id: 'cluttered-slide', label: 'Karmaşık slayt', role: 'warning' },
        { id: 'refined-slide', label: 'Sade ve yüksek kontrastlı slayt', role: 'hero' },
      ],
      animations: [
        { id: 's05-a1', target: 'cluttered-slide', type: 'transform', startRatio: 0.2, endRatio: 0.7, description: 'Metin kısalır ve görsel yerleşir.' },
        { id: 's05-a2', target: 'refined-slide', type: 'highlight', startRatio: 0.7, endRatio: 1, description: 'Yüksek kontrastlı uyumlu görünüm oluşur.' },
      ],
      onScreenTexts: ['Sadelik + Okunabilirlik + Tutarlılık'],
      narrationScript:
        'Bir sunumu etkili yapan şey, slaytların yazılarla doldurulması değildir. Öncelikle uzun cümleler yerine önemli anahtar kelimeler seçmeliyiz. Ardından konuyu açıklayan uygun bir görsel kullanmalıyız. Yazıların arka planla kolayca ayırt edilmesi de önemlidir. Bütün slaytlarda benzer yazı ve renk düzeni kullanmak sunuma bütünlük kazandırır.',
      narrationSegments: [
        { text: 'Bir sunumu etkili yapan şey, slaytların yazılarla doldurulması değildir.' },
        { text: 'Öncelikle uzun cümleler yerine önemli anahtar kelimeler seçmeliyiz.' },
        { text: 'Ardından konuyu açıklayan uygun bir görsel kullanmalıyız.' },
        { text: 'Yazıların arka planla kolayca ayırt edilmesi de önemlidir.' },
        { text: 'Bütün slaytlarda benzer yazı ve renk düzeni kullanmak sunuma bütünlük kazandırır.' },
      ],
    },

    // SAHNE 06 — interface-simulation
    {
      id: 'slide-elements',
      order: 5,
      title: 'Slayta İçerik Eklemek',
      subtitle: 'Metin kutusu, görsel ve çoklu ortam ögeleri',
      learningObjective: 'Metin kutusu ve görsel gibi temel sunum ögelerini tanır.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'uygulama',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sunum programında imleç Metin Kutusu aracına tıklar, Güneş Sistemi başlığı yazılır, ardından gezegen fotoğrafı yerleştirilir ve grafik, tablo, ses, video ögeleri sırayla belirir.',
      visualElements: [
        { id: 'textbox-tool', label: 'Metin kutusu aracı', role: 'tool' },
        { id: 'media-elements', label: 'Görsel, grafik, tablo, ses, video', role: 'supporting' },
      ],
      animations: [
        { id: 's06-a1', target: 'textbox-tool', type: 'move', startRatio: 0.1, endRatio: 0.45, description: 'İmleç metin kutusuna tıklar ve başlık yazar.' },
        { id: 's06-a2', target: 'media-elements', type: 'reveal', startRatio: 0.5, endRatio: 0.95, description: 'Görsel ve ek ögeler sırayla eklenir.' },
      ],
      onScreenTexts: ['Metin Kutusu', 'Görsel', 'Grafik', 'Tablo', 'Ses', 'Video'],
      narrationScript:
        'Bir slayta başlık veya açıklama yazmak istediğimizde metin kutusunu kullanırız. Örneğin slaydımıza Güneş Sistemi başlığını ekleyebiliriz. Daha sonra bir gezegen fotoğrafı veya çizimi yerleştirebiliriz. Metin, fotoğraf, çizim, grafik, tablo, ses ve video gibi farklı ögeler sunumumuzu zenginleştirebilir.',
      narrationSegments: [
        { text: 'Bir slayta başlık veya açıklama yazmak istediğimizde metin kutusunu kullanırız.' },
        { text: 'Örneğin slaydımıza Güneş Sistemi başlığını ekleyebiliriz.' },
        { text: 'Daha sonra bir gezegen fotoğrafı veya çizimi yerleştirebiliriz.' },
        { text: 'Metin, fotoğraf, çizim, grafik, tablo, ses ve video gibi farklı ögeler sunumumuzu zenginleştirebilir.' },
      ],
    },

    // SAHNE 07 — before-after
    {
      id: 'presentation-theme',
      order: 6,
      title: 'Bütün Slaytlarda Ortak Görünüm',
      subtitle: 'Tema ile tutarlı tasarım',
      learningObjective: 'Temanın slaytlara ortak renk ve görünüm kazandıran hazır tasarım paketi olduğunu öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Üç uyumsuz slayt yan yana görünür; Tasarım sekmesinden tek bir tema seçilince üç slayt da aynı renk, başlık ve arka plan düzenine dönüşür.',
      visualElements: [
        { id: 'mismatched-slides', label: 'Uyumsuz slaytlar', role: 'warning' },
        { id: 'theme-gallery', label: 'Tema seçenekleri', role: 'tool' },
      ],
      animations: [
        { id: 's07-a1', target: 'theme-gallery', type: 'highlight', startRatio: 0.3, endRatio: 0.65, description: 'Tema seçilir.' },
        { id: 's07-a2', target: 'mismatched-slides', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Tüm slaytlar ortak temaya geçer.' },
      ],
      onScreenTexts: ['Tema = Ortak Tasarım'],
      narrationScript:
        'Bir sunumda her slaytın farklı renk ve yazı tipinde olması karışıklığa neden olabilir. İşte tema bu sorunu çözmemize yardımcı olur. Tema, sunumdaki slaytlara ortak renk ve görünüm kazandıran hazır tasarım paketidir. Bir tema seçtiğimizde başlıklar, renkler ve arka planlar uyumlu hâle gelir.',
      narrationSegments: [
        { text: 'Bir sunumda her slaytın farklı renk ve yazı tipinde olması karışıklığa neden olabilir.' },
        { text: 'İşte tema bu sorunu çözmemize yardımcı olur.' },
        { text: 'Tema, sunumdaki slaytlara ortak renk ve görünüm kazandıran hazır tasarım paketidir.' },
        { text: 'Bir tema seçtiğimizde başlıklar, renkler ve arka planlar uyumlu hâle gelir.' },
      ],
    },

    // SAHNE 08 — spatial-transformation
    {
      id: 'slide-transition',
      order: 7,
      title: 'Slaytlar Arasındaki Değişim',
      subtitle: 'Geçiş efekti nedir?',
      learningObjective: 'Geçiş efektinin bir slayttan diğerine geçerken görülen görsel etki olduğunu kavrar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Birinci slayt tam görünürken geçiş efekti başlar; birinci slayt yatay olarak kaybolur ve ikinci slayt akıcı biçimde ekrana yerleşir.',
      visualElements: [
        { id: 'slide-one', label: 'Birinci slayt', role: 'source' },
        { id: 'slide-two', label: 'İkinci slayt', role: 'output' },
      ],
      animations: [
        { id: 's08-a1', target: 'slide-one', type: 'slide-in', startRatio: 0.25, endRatio: 0.7, description: 'Birinci slayttan ikinci slayda geçiş yapılır.' },
      ],
      onScreenTexts: ['Geçiş = Slaytlar Arası Efekt'],
      narrationScript:
        'Sunum sırasında bir slayttan diğerine geçerken farklı görsel etkiler oluşabilir. Bu etkilere geçiş denir. Örneğin ilk slayt yavaşça kaybolurken ikinci slayt ekrana gelebilir. Geçiş efekti, slaytlar arasındaki değişimi düzenler. Böylece sunum daha akıcı görünür.',
      narrationSegments: [
        { text: 'Sunum sırasında bir slayttan diğerine geçerken farklı görsel etkiler oluşabilir.' },
        { text: 'Bu etkilere geçiş denir.' },
        { text: 'Örneğin ilk slayt yavaşça kaybolurken ikinci slayt ekrana gelebilir.' },
        { text: 'Geçiş efekti, slaytlar arasındaki değişimi düzenler.' },
        { text: 'Böylece sunum daha akıcı görünür.' },
      ],
    },

    // SAHNE 09 — interface-simulation
    {
      id: 'object-animation',
      order: 8,
      title: 'Slayt İçindeki Hareket',
      subtitle: 'Animasyon nesnelere uygulanır',
      learningObjective: 'Animasyonun slayt içindeki nesnelere uygulanan hareket efekti olduğunu öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tek slayt içinde başlık, gezegen fotoğrafı ve şekil sırayla hareket ederek gelir; ardından aşırı efekt uyarısı gösterilip sade görünüme dönülür.',
      visualElements: [
        { id: 'slide-objects', label: 'Yazı, görsel ve şekil', role: 'hero' },
        { id: 'overuse-warning', label: 'Ölçülü animasyon uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 's09-a1', target: 'slide-objects', type: 'move', startRatio: 0.15, endRatio: 0.7, description: 'Nesneler sırayla hareket eder.' },
        { id: 's09-a2', target: 'overuse-warning', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Aşırı efekt durdurulur.' },
      ],
      onScreenTexts: ['Animasyon = Nesne Hareketi'],
      narrationScript:
        'Şimdi slaydın içindeki bir nesneye bakalım. Bir başlığın veya fotoğrafın ekrana hareket ederek geldiğini düşün. İşte bu hareketli görünüme animasyon denir. Animasyon, slaytın tamamını değil, içindeki yazı, görsel veya şekil gibi nesneleri etkiler. Çok fazla hareket kullanmak ise izleyicilerin dikkatini dağıtabilir.',
      narrationSegments: [
        { text: 'Şimdi slaydın içindeki bir nesneye bakalım.' },
        { text: 'Bir başlığın veya fotoğrafın ekrana hareket ederek geldiğini düşün.' },
        { text: 'İşte bu hareketli görünüme animasyon denir.' },
        { text: 'Animasyon, slaytın tamamını değil, içindeki yazı, görsel veya şekil gibi nesneleri etkiler.' },
        { text: 'Çok fazla hareket kullanmak ise izleyicilerin dikkatini dağıtabilir.' },
      ],
    },

    // SAHNE 10 — data-visualization
    {
      id: 'transition-animation-comparison',
      order: 9,
      title: 'Birbirinden Farklı İki Efekt',
      subtitle: 'Geçiş ve animasyon karşılaştırması',
      learningObjective: 'Geçiş ile animasyon arasındaki farkı örnek üzerinden açıklar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sol panelde iki slayt arasında gerçekleşen geçiş hareketi, sağ panelde tek slayt içindeki başlık/görselin animasyon hareketi yan yana gösterilir.',
      visualElements: [
        { id: 'transition-panel', label: 'Geçiş: Slaytlar arası', role: 'comparison' },
        { id: 'animation-panel', label: 'Animasyon: Slayt içi', role: 'comparison' },
      ],
      animations: [
        { id: 's10-a1', target: 'transition-panel', type: 'slide-in', startRatio: 0.15, endRatio: 0.5, description: 'Slayt değişimi gösterilir.' },
        { id: 's10-a2', target: 'animation-panel', type: 'move', startRatio: 0.5, endRatio: 0.9, description: 'Nesne hareketi gösterilir.' },
      ],
      onScreenTexts: ['Geçiş: Slaytlar Arası', 'Animasyon: Slayt İçi'],
      narrationScript:
        'Bu iki kavramı karıştırmamak için dikkat edelim. Geçiş, bir slayttan diğerine geçerken ortaya çıkar. Animasyon ise aynı slaydın içindeki yazı veya görseli hareket ettirir. Yani geçiş slaytlar arasındadır, animasyon ise slaydın içindeki nesnelerdedir.',
      narrationSegments: [
        { text: 'Bu iki kavramı karıştırmamak için dikkat edelim.' },
        { text: 'Geçiş, bir slayttan diğerine geçerken ortaya çıkar.' },
        { text: 'Animasyon ise aynı slaydın içindeki yazı veya görseli hareket ettirir.' },
        { text: 'Yani geçiş slaytlar arasındadır, animasyon ise slaydın içindeki nesnelerdedir.' },
      ],
    },

    // SAHNE 11 — macro-focus
    {
      id: 'interface-overview',
      order: 10,
      title: 'Programın Ekranını Tanıyalım',
      subtitle: 'Arayüz nedir?',
      learningObjective: 'Arayüzün kullanıcı ile program arasındaki etkileşimi sağlayan ekran bölümleri olduğunu kavrar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Gerçekçi sunum programı penceresi açılır; üst menü şeridi, sol slayt paneli, orta çalışma alanı ve alt durum çubuğu sırayla vurgulanır.',
      visualElements: [
        { id: 'app-window', label: 'Sunum programı arayüzü', role: 'hero' },
        { id: 'region-highlights', label: 'Ekran bölümleri', role: 'annotation' },
      ],
      animations: [
        { id: 's11-a1', target: 'app-window', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Program penceresi açılır.' },
        { id: 's11-a2', target: 'region-highlights', type: 'highlight', startRatio: 0.35, endRatio: 1, description: 'Bölümler sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Arayüz = Programın Çalışma Ekranı'],
      narrationScript:
        'Bir programı açtığımızda karşımıza çıkan ve araçları kullanmamızı sağlayan ekran bölümlerine arayüz denir. Sunum programının arayüzünü tanımak işimizi kolaylaştırır. Çünkü hangi aracın nerede bulunduğunu bilirsek sunumumuzu daha hızlı hazırlayabiliriz.',
      narrationSegments: [
        { text: 'Bir programı açtığımızda karşımıza çıkan ve araçları kullanmamızı sağlayan ekran bölümlerine arayüz denir.' },
        { text: 'Sunum programının arayüzünü tanımak işimizi kolaylaştırır.' },
        { text: 'Çünkü hangi aracın nerede bulunduğunu bilirsek sunumumuzu daha hızlı hazırlayabiliriz.' },
      ],
    },

    // SAHNE 12 — process-flow
    {
      id: 'interface-toolbar-and-panel',
      order: 11,
      title: 'Araçlar ve Slaytlar Nerede?',
      subtitle: 'Menü şeridi ve slayt paneli',
      learningObjective: 'Menü şeridi ve sol taraftaki slayt panelinin görevlerini öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'sistem-mantigi',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce üstteki menü şeridine yaklaşılır; Giriş, Ekle, Tasarım ve Animasyonlar sekmeleri vurgulanır. Ardından sol slayt paneline odaklanılarak küçük resimler gösterilir.',
      visualElements: [
        { id: 'ribbon-tabs', label: 'Menü şeridi sekmeleri', role: 'tool' },
        { id: 'slide-thumbnails', label: 'Slayt paneli küçük resimleri', role: 'supporting' },
      ],
      animations: [
        { id: 's12-a1', target: 'ribbon-tabs', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.55, description: 'Üst menü sekmeleri vurgulanır.' },
        { id: 's12-a2', target: 'slide-thumbnails', type: 'camera-pan', startRatio: 0.55, endRatio: 1, description: 'Sol slayt paneline geçilir.' },
      ],
      onScreenTexts: ['Menü Şeridi', 'Slayt Paneli'],
      narrationScript:
        'Programın üst kısmında Giriş, Ekle, Tasarım ve Animasyonlar gibi sekmeler bulunur. Bu sekmelerin yer aldığı bölüme menü şeridi denir. Buradan farklı araçlara ulaşabiliriz. Ekranın sol tarafında ise slayt paneli bulunur. Bu panel, sunumumuzdaki slaytları küçük resimler hâlinde ve sırasıyla gösterir.',
      narrationSegments: [
        { text: 'Programın üst kısmında Giriş, Ekle, Tasarım ve Animasyonlar gibi sekmeler bulunur.' },
        { text: 'Bu sekmelerin yer aldığı bölüme menü şeridi denir.' },
        { text: 'Buradan farklı araçlara ulaşabiliriz.' },
        { text: 'Ekranın sol tarafında ise slayt paneli bulunur.' },
        { text: 'Bu panel, sunumumuzdaki slaytları küçük resimler hâlinde ve sırasıyla gösterir.' },
      ],
    },

    // SAHNE 13 — interface-simulation
    {
      id: 'interface-workspace-status',
      order: 12,
      title: 'Slayt Nerede Düzenlenir?',
      subtitle: 'Çalışma alanı, konuşmacı notları ve durum çubuğu',
      learningObjective: 'Çalışma alanı, konuşmacı notları ve durum çubuğunun görevlerini tanır.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'uygulama',
      durationSec: 29,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Orta çalışma alanına başlık ve görsel eklenir, ardından alttaki konuşmacı notları alanına hatırlatma notu yazılır ve en alttaki durum çubuğu yakınlaştırılır.',
      visualElements: [
        { id: 'workspace-canvas', label: 'Çalışma alanı', role: 'hero' },
        { id: 'speaker-notes', label: 'Konuşmacı notları', role: 'supporting' },
        { id: 'status-bar', label: 'Durum çubuğu', role: 'detail' },
      ],
      animations: [
        { id: 's13-a1', target: 'workspace-canvas', type: 'highlight', startRatio: 0.05, endRatio: 0.4, description: 'Çalışma alanına başlık ve görsel eklenir.' },
        { id: 's13-a2', target: 'speaker-notes', type: 'reveal', startRatio: 0.42, endRatio: 0.72, description: 'Konuşmacı notu yazılır.' },
        { id: 's13-a3', target: 'status-bar', type: 'highlight', startRatio: 0.74, endRatio: 1, description: 'Durum çubuğu vurgulanır.' },
      ],
      onScreenTexts: ['Çalışma Alanı', 'Konuşmacı Notları', 'Durum Çubuğu'],
      narrationScript:
        'Ortadaki geniş bölüm, seçtiğimiz slaytı düzenlediğimiz çalışma alanıdır. Burada başlıkları yazabilir ve görselleri yerleştirebiliriz. Çalışma alanının altında konuşmacı notları bölümü bulunabilir. Bu alana sunum sırasında hatırlamak istediğimiz bilgileri yazabiliriz. Ekranın en altında bulunan durum çubuğu ise slayt sayısını, görünüm seçeneklerini ve yakınlaştırma araçlarını gösterir.',
      narrationSegments: [
        { text: 'Ortadaki geniş bölüm, seçtiğimiz slaytı düzenlediğimiz çalışma alanıdır.' },
        { text: 'Burada başlıkları yazabilir ve görselleri yerleştirebiliriz.' },
        { text: 'Çalışma alanının altında konuşmacı notları bölümü bulunabilir.' },
        { text: 'Bu alana sunum sırasında hatırlamak istediğimiz bilgileri yazabiliriz.' },
        { text: 'Ekranın en altında bulunan durum çubuğu ise slayt sayısını, görünüm seçeneklerini ve yakınlaştırma araçlarını gösterir.' },
      ],
    },

    // SAHNE 14 — knowledge-challenge
    {
      id: 'shortcuts-and-save',
      order: 13,
      title: 'Çalışmanı Güvende Tut',
      subtitle: 'Klavye kısayolları ve düzenli kaydetme',
      learningObjective: 'Arayüzü ve klavye kısayollarını tanımanın hazırlık sürecini hızlandırdığını ve düzenli kaydetmenin önemli olduğunu kavrar.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'uygulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Düzenlenen sunumun önünde Ctrl + S tuşlarına basılır; Kaydet penceresi açılır, dosya adı girilir ve çalışma güvenle kaydedilir.',
      visualElements: [
        { id: 'shortcut-keys', label: 'Ctrl + S tuşları', role: 'input' },
        { id: 'save-dialog', label: 'Kaydetme penceresi', role: 'output' },
      ],
      animations: [
        { id: 's14-a1', target: 'shortcut-keys', type: 'pulse', startRatio: 0.25, endRatio: 0.6, description: 'Ctrl + S tuşlarına basılır.' },
        { id: 's14-a2', target: 'save-dialog', type: 'reveal', startRatio: 0.6, endRatio: 1, description: 'Dosya kaydedilir.' },
      ],
      onScreenTexts: ['Ctrl + S = Kaydet'],
      narrationScript:
        'Sunum hazırlarken araçların yerini bilmek ve klavye kısayollarından yararlanmak bize zaman kazandırır. Ayrıca çalışmamızı kaybetmemek için dosyamızı sık sık kaydetmeliyiz. Örneğin klavyedeki kontrol ve S tuşlarına birlikte basarak birçok sunum programında kaydetme işlemini gerçekleştirebiliriz.',
      narrationSegments: [
        { text: 'Sunum hazırlarken araçların yerini bilmek ve klavye kısayollarından yararlanmak bize zaman kazandırır.' },
        { text: 'Ayrıca çalışmamızı kaybetmemek için dosyamızı sık sık kaydetmeliyiz.' },
        { text: 'Örneğin klavyedeki kontrol ve S tuşlarına birlikte basarak birçok sunum programında kaydetme işlemini gerçekleştirebiliriz.' },
      ],
    },

    // SAHNE 15 — data-visualization
    {
      id: 'traditional-presentation-tools',
      order: 14,
      title: 'Sunumu Kendin Tasarla',
      subtitle: 'Geleneksel sunum programları',
      learningObjective: 'Geleneksel sunum yazılımlarını ve temel özelliklerini tanır.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'arac-turleri',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kullanıcı boş slaytta tasarım yaparken Microsoft PowerPoint, LibreOffice Impress ve Google Slaytlar logoları sırayla ekrana gelir ve özelleştirme denetimi gösterilir.',
      visualElements: [
        { id: 'powerpoint-card', label: 'Microsoft PowerPoint', role: 'example' },
        { id: 'impress-card', label: 'LibreOffice Impress', role: 'example' },
        { id: 'slides-card', label: 'Google Slaytlar', role: 'example' },
      ],
      animations: [
        { id: 's15-a1', target: 'powerpoint-card', type: 'reveal', startRatio: 0.25, endRatio: 0.45, description: 'PowerPoint gösterilir.' },
        { id: 's15-a2', target: 'impress-card', type: 'reveal', startRatio: 0.45, endRatio: 0.65, description: 'LibreOffice Impress gösterilir.' },
        { id: 's15-a3', target: 'slides-card', type: 'reveal', startRatio: 0.65, endRatio: 0.85, description: 'Google Slaytlar gösterilir.' },
      ],
      onScreenTexts: ['PowerPoint', 'LibreOffice Impress', 'Google Slaytlar'],
      narrationScript:
        'Geleneksel sunum programlarında slaytların düzenini ve içeriğini kullanıcı kendisi oluşturur. Microsoft PowerPoint, LibreOffice Impress ve Google Slaytlar bu gruba örnektir. Bu araçlarda renkleri, yazıları, görselleri ve slayt düzenini ihtiyacımıza göre değiştirebiliriz. Böylece tasarım üzerinde geniş bir denetime sahip oluruz.',
      narrationSegments: [
        { text: 'Geleneksel sunum programlarında slaytların düzenini ve içeriğini kullanıcı kendisi oluşturur.' },
        { text: 'Microsoft PowerPoint, LibreOffice Impress ve Google Slaytlar bu gruba örnektir.' },
        { text: 'Bu araçlarda renkleri, yazıları, görselleri ve slayt düzenini ihtiyacımıza göre değiştirebiliriz.' },
        { text: 'Böylece tasarım üzerinde geniş bir denetime sahip oluruz.' },
      ],
    },

    // SAHNE 16 — process-flow
    {
      id: 'ai-presentation-tools',
      order: 15,
      title: 'Yapay Zekâ Sunum Hazırlamaya Nasıl Yardımcı Olur?',
      subtitle: 'Taslak üretimi ve doğruluk kontrolü',
      learningObjective: 'Yapay zekâ araçlarının otomatik tasarım ve içerik taslağı oluşturarak zaman kazandırdığını ancak üretilen içeriğin kontrol edilmesi gerektiğini öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'etik-guvenlik',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Yapay zekâ aracına Güneş Sistemi yazılır ve taslak slaytlar oluşur; ardından şüpheli bir bilgi işaretlenir, güvenilir ders kaynağıyla karşılaştırılıp düzeltilir.',
      visualElements: [
        { id: 'ai-prompt-box', label: 'Yapay zekâ taslak arayüzü', role: 'tool' },
        { id: 'fact-check', label: 'Güvenilir kaynakla doğrulama', role: 'warning' },
      ],
      animations: [
        { id: 's16-a1', target: 'ai-prompt-box', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Taslak slaytlar oluşturulur.' },
        { id: 's16-a2', target: 'fact-check', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'Hatalı bilgi kaynakla düzeltilir.' },
      ],
      onScreenTexts: ['Yapay Zekâ = Yardımcı Araç', 'Kontrol Et, Düzelt, Geliştir'],
      narrationScript:
        'Sunum hazırlarken yapay zekâ araçlarından da yararlanabiliriz. Örneğin hazırlayacağımız konuyu yazdığımızda yapay zekâ bize bir sunum taslağı ve tasarım önerileri sunabilir. Böylece başlangıçta zaman kazanabiliriz. Ancak dikkat! Yapay zekânın verdiği bilgiler her zaman doğru olmayabilir. Hazırladığımız sunumu güvenilir kaynaklarla karşılaştırmalı, yanlışları düzeltmeli ve kendi anlatımımızla geliştirmeliyiz.',
      narrationSegments: [
        { text: 'Sunum hazırlarken yapay zekâ araçlarından da yararlanabiliriz.' },
        { text: 'Örneğin hazırlayacağımız konuyu yazdığımızda yapay zekâ bize bir sunum taslağı ve tasarım önerileri sunabilir.' },
        { text: 'Böylece başlangıçta zaman kazanabiliriz.' },
        { text: 'Ancak dikkat!' },
        { text: 'Yapay zekânın verdiği bilgiler her zaman doğru olmayabilir.' },
        { text: 'Hazırladığımız sunumu güvenilir kaynaklarla karşılaştırmalı, yanlışları düzeltmeli ve kendi anlatımımızla geliştirmeliyiz.' },
      ],
    },

    // SAHNE 17 — knowledge-challenge
    {
      id: 'presentation-software-selection',
      order: 16,
      title: 'İhtiyacına Uygun Programı Seç',
      subtitle: 'Sunum programı seçme ölçütleri',
      learningObjective: 'Erişilebilirlik, kullanım kolaylığı, ortak çalışma, tasarım seçenekleri ve amaca uygunluk ölçütlerini tanır.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'karar-verme',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Öğrencinin bilgisayar çalışma ortamı yanında 5 seçim ölçütü (erişilebilirlik, kullanım kolaylığı, ortak çalışma, tasarım seçenekleri, amaca uygunluk) sırayla açılır ve uygun program seçilir.',
      visualElements: [
        { id: 'workstation-photo', label: 'Bilgisayar çalışma ortamı', role: 'source' },
        { id: 'criteria-checklist', label: 'Program seçim ölçütleri', role: 'hero' },
      ],
      animations: [
        { id: 's17-a1', target: 'criteria-checklist', type: 'reveal', startRatio: 0.15, endRatio: 0.9, description: 'Seçim ölçütleri sırayla açılır.' },
      ],
      onScreenTexts: ['Erişilebilirlik', 'Kullanım Kolaylığı', 'Ortak Çalışma', 'Tasarım Seçenekleri', 'Amaca Uygunluk'],
      narrationScript:
        'Her sunum programı herkes için en iyi seçenek olmayabilir. Program seçerken önce erişilebilirliğe bakmalıyız. Kullandığımız cihazda çalışıyor mu, internet gerekiyor mu ve ücretli mi? Bunları değerlendirmeliyiz. Sonra kullanım kolaylığını düşünmeliyiz. Araçlar kolay bulunuyor mu? Grup projesi hazırlıyorsak ortak çalışma desteği var mı? Hazır tema ve tasarım seçenekleri yeterli mi? Bütün bu sorulara sunumumuzun amacını da ekleyerek doğru programı seçebiliriz.',
      narrationSegments: [
        { text: 'Her sunum programı herkes için en iyi seçenek olmayabilir.' },
        { text: 'Program seçerken önce erişilebilirliğe bakmalıyız.' },
        { text: 'Kullandığımız cihazda çalışıyor mu, internet gerekiyor mu ve ücretli mi?' },
        { text: 'Bunları değerlendirmeliyiz.' },
        { text: 'Sonra kullanım kolaylığını düşünmeliyiz.' },
        { text: 'Araçlar kolay bulunuyor mu?' },
        { text: 'Grup projesi hazırlıyorsak ortak çalışma desteği var mı?' },
        { text: 'Hazır tema ve tasarım seçenekleri yeterli mi?' },
        { text: 'Bütün bu sorulara sunumumuzun amacını da ekleyerek doğru programı seçebiliriz.' },
      ],
    },

    // SAHNE 18 — spatial-transformation
    {
      id: 'presentation-file-formats',
      order: 17,
      title: 'PPTX, ODP ve PDF',
      subtitle: 'Dosya uzantıları ve kaydetme biçimleri',
      learningObjective: 'Düzenlenebilir sunum biçimleri ile sabit görünümlü PDF biçimi arasındaki farkı öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'kavram-ayrimi',
      durationSec: 29,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kaydetme penceresinde .pptx ve .odp düzenlenebilir biçimleri gösterilir, ardından PDF olarak dışa aktarılıp sayfa görünümü kilitlenir.',
      visualElements: [
        { id: 'editable-formats', label: '.pptx ve .odp biçimleri', role: 'comparison' },
        { id: 'pdf-locked', label: '.pdf sabit görünüm', role: 'output' },
      ],
      animations: [
        { id: 's18-a1', target: 'editable-formats', type: 'reveal', startRatio: 0.15, endRatio: 0.65, description: 'PPTX ve ODP düzenlenebilir olarak gösterilir.' },
        { id: 's18-a2', target: 'pdf-locked', type: 'transform', startRatio: 0.68, endRatio: 1, description: 'PDF dışa aktarımıyla sayfa sabitlenir.' },
      ],
      onScreenTexts: ['.pptx – Düzenlenebilir', '.odp – Düzenlenebilir', '.pdf – Sabit Görünüm'],
      narrationScript:
        "Sunumumuzu kaydederken hangi dosya biçimini seçtiğimiz önemlidir. PPTX, Microsoft PowerPoint'in kullandığı düzenlenebilir sunum biçimidir. ODP ise LibreOffice Impress tarafından kullanılan düzenlenebilir bir biçimdir. Bu dosyalarda daha sonra değişiklik yapabiliriz. PDF biçiminde ise slaytların görünümü korunur. Başkalarıyla paylaşacağımız ve tasarımının değişmesini istemediğimiz sunumlar için PDF tercih edebiliriz.",
      narrationSegments: [
        { text: 'Sunumumuzu kaydederken hangi dosya biçimini seçtiğimiz önemlidir.' },
        { text: "PPTX, Microsoft PowerPoint'in kullandığı düzenlenebilir sunum biçimidir." },
        { text: 'ODP ise LibreOffice Impress tarafından kullanılan düzenlenebilir bir biçimdir.' },
        { text: 'Bu dosyalarda daha sonra değişiklik yapabiliriz.' },
        { text: 'PDF biçiminde ise slaytların görünümü korunur.' },
        { text: 'Başkalarıyla paylaşacağımız ve tasarımının değişmesini istemediğimiz sunumlar için PDF tercih edebiliriz.' },
      ],
    },

    // SAHNE 19 — timeline-map
    {
      id: 'presentation-use-cases',
      order: 18,
      title: 'Sunum Programları Nerelerde Kullanılır?',
      subtitle: 'Kullanım alanları ve verimlilik değerlendirmesi',
      learningObjective: 'Sunum programlarının farklı kullanım alanlarını ve verimlilik değerlendirme ölçütlerini öğrenir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'derinlestirme',
      durationSec: 34,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sınıfta sunum yapan öğrenci ve projeksiyon cihazı fotoğraflarıyla kullanım alanları (okul, ürün tanıtımı, seminer, duyuru/davetiye) ve verimlilik ölçütleri aşamalı gösterilir.',
      visualElements: [
        { id: 'use-cases-flow', label: 'Kullanım alanları', role: 'hero' },
        { id: 'efficiency-metrics', label: 'Verimlilik değerlendirmesi', role: 'supporting' },
      ],
      animations: [
        { id: 's19-a1', target: 'use-cases-flow', type: 'slide-in', startRatio: 0.05, endRatio: 0.55, description: 'Kullanım alanları sırayla görünür.' },
        { id: 's19-a2', target: 'efficiency-metrics', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Verimlilik ölçütleri açılır.' },
      ],
      onScreenTexts: ['Eğitim', 'Proje', 'Ürün Tanıtımı', 'Seminer', 'Duyuru ve Davetiye'],
      narrationScript:
        'Sunum programlarını yalnızca okul ödevlerinde kullanmayız. Ders anlatımlarında, okul projelerinde, ürün tanıtımlarında ve seminerlerde de yararlanabiliriz. Ayrıca duyuru ve basit davetiyeler hazırlamak için de kullanılabilirler. Bir programı değerlendirirken bize zaman kazandırıp kazandırmadığına, aradığımız araçları kolay bulup bulmadığımıza ve ihtiyacımız olan dosya biçimlerini destekleyip desteklemediğine bakmalıyız. Bir proje için yetersiz olan program, başka bir çalışma için çok uygun olabilir.',
      narrationSegments: [
        { text: 'Sunum programlarını yalnızca okul ödevlerinde kullanmayız.' },
        { text: 'Ders anlatımlarında, okul projelerinde, ürün tanıtımlarında ve seminerlerde de yararlanabiliriz.' },
        { text: 'Ayrıca duyuru ve basit davetiyeler hazırlamak için de kullanılabilirler.' },
        { text: 'Bir programı değerlendirirken bize zaman kazandırıp kazandırmadığına bakmalıyız.' },
        { text: 'Aradığımız araçları kolay bulup bulmadığımıza ve ihtiyacımız olan dosya biçimlerini destekleyip desteklemediğine bakmalıyız.' },
        { text: 'Bir proje için yetersiz olan program, başka bir çalışma için çok uygun olabilir.' },
      ],
    },

    // SAHNE 20 — knowledge-challenge
    {
      id: 'presentation-final-review',
      order: 19,
      title: 'Öğrendiklerimizi Kontrol Edelim',
      subtitle: 'Genel özet, çözümlü sorular ve kapanış',
      learningObjective: 'Öğrenci sunum kavramını, temel özellikleri, arayüzü, yazılım seçim ölçütlerini ve dosya biçimlerini bütüncül şekilde değerlendirir.',
      curriculumOutcome: 'BTY.5.2.6',
      phase: 'butuncul-ozet',
      durationSec: 122,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce temel kavramlar sırayla hatırlatılır; ardından 3 ayrı kontrol sorusu düşünme süresiyle birlikte tek tek ekrana gelir, cevaplar süre dolunca açılır ve kapanış mesajıyla tamamlanır.',
      visualElements: [
        { id: 'summary-strip', label: 'Kavram özeti', role: 'concept' },
        { id: 'quiz-questions', label: 'Üç çözümlü kontrol sorusu', role: 'hero' },
        { id: 'closing-card', label: 'Kapanış mesajı', role: 'output' },
      ],
      animations: [
        { id: 's20-a1', target: 'summary-strip', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Özet kavramlar sırayla hatırlatılır.' },
        { id: 's20-a2', target: 'quiz-questions', type: 'compare', startRatio: 0.35, endRatio: 0.88, description: 'Üç kontrol sorusu sırayla çözülür.' },
        { id: 's20-a3', target: 'closing-card', type: 'reveal', startRatio: 0.89, endRatio: 1, description: 'Kapanış mesajı görünür.' },
      ],
      onScreenTexts: [
        'Sunum = Etkili Anlatım',
        'Slayt = Tek Ana Fikir',
        'Tema = Ortak Tasarım',
        'Geçiş = Slaytlar Arası',
        'Animasyon = Nesne Hareketi',
        'PPTX / ODP / PDF',
        'İyi Sunum = Doğru Bilgi + Sade Tasarım + Etkili Anlatım',
      ],
      narrationScript:
        "Şimdi öğrendiklerimizi birlikte hatırlayalım. Sunum, bilgileri slaytlar ve görsellerle etkili biçimde anlatmamızı sağlar. Slaytlar tek bir ana fikri içerir. Tema ortak tasarımı oluşturur. Geçiş slaytlar arasında, animasyon ise slayt içindeki nesnelerde gerçekleşir. Menü şeridi araçlara ulaşmamızı, slayt paneli sayfalar arasında gezinmemizi sağlar. Yapay zekâ taslak hazırlamaya yardımcı olabilir ancak bilgileri kontrol etmeliyiz. Düzenlenebilir dosyalar için PPTX veya ODP, görünümü korumak için PDF kullanabiliriz. Birinci sorumuz geliyor. Bir sunumda bir slayttan diğerine geçerken ekranın kayarak değişmesi hangi özelliktir? Doğru cevap geçiştir. Çünkü burada hareket eden şey slaytın kendisidir. Animasyon ise slaytın içindeki bir yazı veya görselin hareket etmesidir. İkinci sorumuz. Hazırladığın sunumu arkadaşına gönderirken görünümünün korunmasını istiyorsun. Hangi dosya biçimini seçmelisin? Doğru cevap PDF'dir. Çünkü PDF biçiminde slaytların görünümü korunur. PPTX ve ODP ise sonradan düzenleme yapılabilen dosya biçimleridir. Son sorumuz. Yapay zekâ ile hazırladığın sunumda bir bilginin yanlış olduğunu fark ettin. Ne yapmalısın? Öncelikle bilgiyi güvenilir bir kaynakla karşılaştırmalısın. Yanlış ifadeyi düzeltmeli ve kendi anlatımınla yeniden düzenlemelisin. Unutma, yapay zekâ yardımcı olabilir ama sunumun doğruluğundan hazırlayan kişi sorumludur. Harika! Artık sunum programlarının temel özelliklerini, arayüzünü, dosya biçimlerini ve doğru program seçimini biliyorsun. Unutma, etkili bir sunum çok fazla efekt kullanmakla değil, bilgiyi sade ve anlaşılır biçimde anlatmakla hazırlanır.",
      narrationSegments: [
        // Özet
        { text: 'Şimdi öğrendiklerimizi birlikte hatırlayalım.' },
        { text: 'Sunum, bilgileri slaytlar ve görsellerle etkili biçimde anlatmamızı sağlar.' },
        { text: 'Slaytlar tek bir ana fikri içerir.' },
        { text: 'Tema ortak tasarımı oluşturur.' },
        { text: 'Geçiş slaytlar arasında, animasyon ise slayt içindeki nesnelerde gerçekleşir.' },
        { text: 'Menü şeridi araçlara ulaşmamızı, slayt paneli sayfalar arasında gezinmemizi sağlar.' },
        { text: 'Yapay zekâ taslak hazırlamaya yardımcı olabilir ancak bilgileri kontrol etmeliyiz.' },
        { text: 'Düzenlenebilir dosyalar için PPTX veya ODP, görünümü korumak için PDF kullanabiliriz.' },
        // Soru 1
        {
          text: 'Birinci sorumuz geliyor. Bir sunumda bir slayttan diğerine geçerken ekranın kayarak değişmesi hangi özelliktir?',
          pauseAfterSec: 3,
        },
        { text: 'Doğru cevap geçiştir. Çünkü burada hareket eden şey slaytın kendisidir.' },
        { text: 'Animasyon ise slaytın içindeki bir yazı veya görselin hareket etmesidir.' },
        // Soru 2
        {
          text: 'İkinci sorumuz. Hazırladığın sunumu arkadaşına gönderirken görünümünün korunmasını istiyorsun. Hangi dosya biçimini seçmelisin?',
          pauseAfterSec: 3,
        },
        { text: "Doğru cevap PDF'dir." },
        { text: 'Çünkü PDF biçiminde slaytların görünümü korunur.' },
        { text: 'PPTX ve ODP ise sonradan düzenleme yapılabilen dosya biçimleridir.' },
        // Soru 3
        {
          text: 'Son sorumuz. Yapay zekâ ile hazırladığın sunumda bir bilginin yanlış olduğunu fark ettin. Ne yapmalısın?',
          pauseAfterSec: 3,
        },
        { text: 'Öncelikle bilgiyi güvenilir bir kaynakla karşılaştırmalısın.' },
        { text: 'Yanlış ifadeyi düzeltmeli ve kendi anlatımınla yeniden düzenlemelisin.' },
        { text: 'Unutma, yapay zekâ yardımcı olabilir ama sunumun doğruluğundan hazırlayan kişi sorumludur.' },
        // Kapanış
        {
          text: 'Harika! Artık sunum programlarının temel özelliklerini, arayüzünü, dosya biçimlerini ve doğru program seçimini biliyorsun.',
        },
        {
          text: 'Unutma, etkili bir sunum çok fazla efekt kullanmakla değil, bilgiyi sade ve anlaşılır biçimde anlatmakla hazırlanır.',
        },
      ],
    },
  ],
};
