import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım';
const ACCENT = '#4F46E5';

export const sunumDosyasiOlusturmaV21Project: PreviewLessonProject = {
  id: 'preview-sunum-dosyasi-olusturma-v21',
  slug: 'sunum-dosyasi-olusturma',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Sunum Dosyası Oluşturma',
  sourceRoute:
    'https://www.derstakip.net/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
  outcomes: [
    'BTY.5.2-7.a — Sunum dosyası oluşturur.',
    'BTY.5.2-7.b — Oluşturulan sunum dosyasını belirlenen ölçütler açısından değerlendirir.',
  ],
  chapters: [
    {
      id: 'ch-1-planlama',
      title: '1. Merak ve Planlama',
      subtitle: 'Sorunu gör, amacı ve taslağı kur',
      sceneIds: ['s01-okunmayan-slayt', 's02-sunum-ve-dosyasi', 's03-hedef-kitle', 's04-taslak-ve-bolumler'],
    },
    {
      id: 'ch-2-tasarim-metin',
      title: '2. Tema, Kontrast ve Metin',
      subtitle: 'Okunaklı düzen ve tipografi',
      sceneIds: ['s05-tema-sablon', 's06-kontrast', 's07-metin-punto', 's08-yazi-tipi-denetim'],
    },
    {
      id: 'ch-3-medya-efekt',
      title: '3. Medya, Oran ve Efekt',
      subtitle: 'Çoklu ortam, tablo ve ölçülü hareket',
      sceneIds: ['s09-medya-ekleme', 's10-en-boy-orani', 's11-sekil-tablo', 's12-gecis-animasyon', 's13-olculu-efekt'],
    },
    {
      id: 'ch-4-etik-paylasim',
      title: '4. Telif, Kaynakça ve Kayıt',
      subtitle: 'Lisans, kaynakça, biçim ve yedek',
      sceneIds: ['s14-telif-lisans', 's15-kaynakca', 's16-format-sorusu', 's17-ad-ve-yedek'],
    },
    {
      id: 'ch-5-degerlendirme',
      title: '5. Değerlendirme ve Özet',
      subtitle: 'Ölçütler, geri bildirim ve kontrol',
      sceneIds: ['s18-degerlendir', 's19-geri-bildirim', 's20-ozet', 's21-kontrol-1', 's22-kontrol-2', 's23-kapanis'],
    },
  ],
  scenes: [
    // s01 — macro-focus
    {
      id: 's01-okunmayan-slayt',
      order: 0,
      title: 'Bu slaytta ne ters gidiyor?',
      subtitle: 'Sorunları fark et',
      learningObjective: 'BTY.5.2 (b): sorunları fark eder (merak kancası)',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'merak-uyandirma',
      durationSec: 15,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Açık sarı zeminde beyaz yazı ve yatay sündürülmüş geometrik görsel içeren tek büyük slayt. Kamera yazıya ve görsele yaklaşır, bir metin satırı slayt içinde döner, ardından geri çekilince kısa başlık bandı belirir.',
      visualElements: [
        { id: 'broken-slide', label: 'Sorunlu açılış slaydına odak', role: 'hero' },
        { id: 'stretched-graphic', label: 'Yatay sündürülmüş görsel', role: 'warning' },
        { id: 'title-ribbon', label: 'Kısa başlık bandı', role: 'overlay' },
      ],
      animations: [
        { id: 's01-a1', target: 'broken-slide', type: 'camera-zoom', startRatio: 0, endRatio: 0.35, description: 'Soluk yazıya yaklaşır.' },
        { id: 's01-a2', target: 'stretched-graphic', type: 'camera-pan', startRatio: 0.35, endRatio: 0.65, description: 'Sündürülmüş görsele pan yapar.' },
        { id: 's01-a3', target: 'title-ribbon', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Geri çekilince başlık bandı görünür.' },
      ],
      onScreenTexts: ['Bu slaytta ne ters gidiyor?', 'Sunum Dosyası Oluşturma', '5. Sınıf', 'Bilişim'],
      narrationScript:
        'Bilgi ekranda duruyor, ama neden okuyamıyoruz? Fotoğraf da tuhaf biçimde yayılmış. Sence bu slaytta neler ters gidiyor? Tahminini aklında tut; birlikte onaracağız.',
      narrationSegments: [
        { text: 'Bilgi ekranda duruyor, ama neden okuyamıyoruz?' },
        { text: 'Fotoğraf da tuhaf biçimde yayılmış.' },
        { text: 'Sence bu slaytta neler ters gidiyor?' },
        { text: 'Tahminini aklında tut; birlikte onaracağız.' },
      ],
    },

    // s02 — process-flow
    {
      id: 's02-sunum-ve-dosyasi',
      order: 1,
      title: 'Sunum mu, sunum dosyası mı?',
      subtitle: 'Süreç ile kayıtlı belge farkı',
      learningObjective: 'BTY.5.2 (a): sunum ve sunum dosyası',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dağınık üç boş slayt sıraya girip anlatım akışına akar, ardından Kaydet işlemiyle birleşip sağda kayıtlı sunum dosyası simgesine dönüşür.',
      visualElements: [
        { id: 'slide-stream', label: 'Anlatım akışı', role: 'process' },
        { id: 'saved-file', label: 'Kayıtlı sunum dosyası', role: 'output' },
      ],
      animations: [
        { id: 's02-a1', target: 'slide-stream', type: 'travel', startRatio: 0, endRatio: 0.4, description: 'Slaytlar sıraya girer.' },
        { id: 's02-a2', target: 'saved-file', type: 'transform', startRatio: 0.4, endRatio: 1, description: 'Kaydet ile dosya paketlenir.' },
      ],
      onScreenTexts: ['Sunum: anlatım', 'Sunum dosyası: kayıtlı belge', 'Dikkat'],
      narrationScript:
        'Bir konuyu başkalarına anlatmak için hazırladığımız slaytların veya görsellerin bütününe sunum denir. Bu çalışmayı bilgisayara kaydettiğimizde ise elimizde bir sunum dosyası olur. Dikkat: Sunum anlatma sürecinin bütününü, sunum dosyası kayıtlı belgeyi ifade eder.',
      narrationSegments: [
        { text: 'Bir konuyu başkalarına anlatmak için hazırladığımız slaytların veya görsellerin bütününe sunum denir.' },
        { text: 'Bu çalışmayı bilgisayara kaydettiğimizde ise elimizde bir sunum dosyası olur.' },
        { text: 'Dikkat: Sunum anlatma sürecinin bütününü, sunum dosyası kayıtlı belgeyi ifade eder.' },
      ],
    },

    // s03 — before-after
    {
      id: 's03-hedef-kitle',
      order: 2,
      title: 'Kime anlatıyorsun?',
      subtitle: 'Konu, amaç, hedef kitle',
      learningObjective: 'BTY.5.2 (a): konu, amaç, hedef kitle (Hayal Et)',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ortada Çevre başlıklı slayt; hedef kitle seçici Arkadaşların konumundan Okul müdürü konumuna kaydıkça renkli kısa maddeler resmî ve ayrıntılı düzene dönüşür.',
      visualElements: [
        { id: 'audience-switch', label: 'Hedef kitle seçici', role: 'tool' },
        { id: 'env-slide', label: 'Dönüşen Çevre slaydımız', role: 'hero' },
      ],
      animations: [
        { id: 's03-a1', target: 'audience-switch', type: 'move', startRatio: 0.25, endRatio: 0.85, description: 'Seçici iki kitle arasında kayar.' },
      ],
      onScreenTexts: ['Konu · Amaç · Kitle', 'Arkadaşların', 'Okul müdürü'],
      narrationScript:
        'Sunuma başlamadan önce konu, amaç ve hedef kitle belirlenir. Konumuz çevre bilinci olsun. Beşinci sınıf arkadaşların için renkli çizimler ve kısa maddeler daha uygundur. Aynı konuyu okul müdürüne sunacaksan daha resmî bir dil ve ayrıntılı açıklamalar seçersin.',
      narrationSegments: [
        { text: 'Sunuma başlamadan önce konu, amaç ve hedef kitle belirlenir.' },
        { text: 'Konumuz çevre bilinci olsun.' },
        { text: 'Beşinci sınıf arkadaşların için renkli çizimler ve kısa maddeler daha uygundur.' },
        { text: 'Aynı konuyu okul müdürüne sunacaksan daha resmî bir dil ve ayrıntılı açıklamalar seçersin.' },
      ],
    },

    // s04 — timeline-map
    {
      id: 's04-taslak-ve-bolumler',
      order: 3,
      title: 'Önce taslak, sonra slayt',
      subtitle: 'İçerik taslağı ve beş bölüm',
      learningObjective: 'BTY.5.2 (a): içerik taslağı ve beş bölüm',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kâğıtta kalem çizgileriyle içerik taslağı yazılır; ardından notlar ince yatay zaman çizgisindeki beş durağa taşınır ve etkin durak büyür.',
      visualElements: [
        { id: 'outline-paper', label: 'İçerik taslağı', role: 'input' },
        { id: 'five-stops', label: 'Beş duraklı akış', role: 'diagram' },
      ],
      animations: [
        { id: 's04-a1', target: 'outline-paper', type: 'draw', startRatio: 0, endRatio: 0.35, description: 'Taslak satırları çizilir.' },
        { id: 's04-a2', target: 'five-stops', type: 'travel', startRatio: 0.35, endRatio: 1, description: 'Odak beş durakta ilerler.' },
      ],
      onScreenTexts: ['Taslak', 'Başlık', 'Giriş', 'Gelişme', 'Özet', 'Kaynakça'],
      narrationScript:
        'Slaytlardan önce bilgileri kâğıda not ederek bir içerik taslağı hazırlarız. İyi bir sunumda genellikle beş bölüm bulunur. Önce başlık slaydı gelir. Ardından giriş ve gelişme ilerler. Sonunda kısa bir özet ve kaynakça yer alır.',
      narrationSegments: [
        { text: 'Slaytlardan önce bilgileri kâğıda not ederek bir içerik taslağı hazırlarız.' },
        { text: 'İyi bir sunumda genellikle beş bölüm bulunur.' },
        { text: 'Önce başlık slaydı gelir.' },
        { text: 'Ardından giriş ve gelişme ilerler.' },
        { text: 'Sonunda kısa bir özet ve kaynakça yer alır.' },
      ],
    },

    // s05 — interface-simulation
    {
      id: 's05-tema-sablon',
      order: 4,
      title: 'Şablon ve tema',
      subtitle: 'Düzen ve genel görünüm',
      learningObjective: 'BTY.5.2 (a): tema, şablon, tutarlılık',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sade sunum arayüzünde işaretçi önce şablon düzenini seçer, ardından tema uygulanır ve üç küçük slayt tek uyumlu görünüme geçer.',
      visualElements: [
        { id: 'editor-ui', label: 'Sunum tasarım arayüzü', role: 'hero' },
        { id: 'cursor', label: 'İşaretçi etkileşimi', role: 'tool' },
      ],
      animations: [
        { id: 's05-a1', target: 'editor-ui', type: 'transform', startRatio: 0.1, endRatio: 0.9, description: 'Düzen ve tema uygulanır.' },
      ],
      onScreenTexts: ['Şablon: düzen', 'Tema: görünüm'],
      narrationScript:
        'Şablon, belirli bir düzeni olan hazır slayt yapısıdır. Tema ise arka planı, renkleri ve yazı tiplerini birlikte belirler. Tek bir temayı seçtiğimizde bütün slaytlar uyumlu görünür. Dikkat: Şablonu düzen için, temayı genel görünüm için düşün.',
      narrationSegments: [
        { text: 'Şablon, belirli bir düzeni olan hazır slayt yapısıdır.' },
        { text: 'Tema ise arka planı, renkleri ve yazı tiplerini birlikte belirler.' },
        { text: 'Tek bir temayı seçtiğimizde bütün slaytlar uyumlu görünür.' },
        { text: 'Dikkat: Şablonu düzen için, temayı genel görünüm için düşün.' },
      ],
    },

    // s06 — knowledge-challenge
    {
      id: 's06-kontrast',
      order: 5,
      title: 'Hangisi okunur?',
      subtitle: 'Metin ve arka plan karşıtlığı',
      learningObjective: 'BTY.5.2 (b): metin ve arka plan karşıtlığı',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Aynı metni taşıyan sarı zemin-beyaz yazı ve lacivert zemin-beyaz yazı slaytları; 3-2-1 düşünme sayacı bitince lacivert öne çıkar, sarıdaki yazı koyulaşarak onarılır.',
      visualElements: [
        { id: 'contrast-pair', label: 'İki slayt karşılaştırması', role: 'comparison' },
        { id: 'think-timer', label: 'Düşünme sayacı', role: 'overlay' },
      ],
      animations: [
        { id: 's06-a1', target: 'contrast-pair', type: 'compare', startRatio: 0, endRatio: 0.9, description: 'Karşıtlık farkı gösterilir ve onarılır.' },
      ],
      onScreenTexts: ['Hangisi okunur?', 'A', 'B', 'Karşıtlık'],
      narrationScript:
        'Sence hangi slayttaki yazı daha rahat okunur: açık sarı üzerindeki beyaz yazı mı, lacivert üzerindeki beyaz yazı mı? Üç saniye düşün. Cevap lacivert zemin. Açık ve koyu renk arasındaki belirgin karşıtlık okumayı kolaylaştırır. Açık zeminde ise koyu yazı seçmelisin.',
      narrationSegments: [
        {
          text: 'Sence hangi slayttaki yazı daha rahat okunur: açık sarı üzerindeki beyaz yazı mı, lacivert üzerindeki beyaz yazı mı? Üç saniye düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap lacivert zemin. Açık ve koyu renk arasındaki belirgin karşıtlık okumayı kolaylaştırır. Açık zeminde ise koyu yazı seçmelisin.',
        },
      ],
    },

    // s07 — interface-simulation
    {
      id: 's07-metin-punto',
      order: 6,
      title: 'Kısa metin, büyük punto',
      subtitle: 'Metin kutusu ve hiyerarşi',
      learningObjective: 'BTY.5.2 (a): metin kutusu, sade metin, punto',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ekle menüsünden Metin Kutusu seçilip çizilir; uzun paragraf üç kısa maddeye sadeleşir, başlık en az 32 ve içerik yaklaşık 24 puntoya ayarlanır.',
      visualElements: [
        { id: 'textbox-tool', label: 'Metin Kutusu aracı', role: 'tool' },
        { id: 'hierarchy-slide', label: 'Başlık-içerik hiyerarşisi', role: 'hero' },
      ],
      animations: [
        { id: 's07-a1', target: 'textbox-tool', type: 'draw', startRatio: 0.1, endRatio: 0.4, description: 'Metin kutusu çizilir.' },
        { id: 's07-a2', target: 'hierarchy-slide', type: 'transform', startRatio: 0.4, endRatio: 0.95, description: 'Metin sadeleşir ve punto ayarlanır.' },
      ],
      onScreenTexts: ['Ekle → Metin Kutusu', 'Bu derste önerilen:', 'Başlık ≥ 32 pt', 'İçerik ~ 24 pt'],
      narrationScript:
        'Ekle bölümünden Metin Kutusu aracını seç. Uzun paragraf yerine kısa ve öz ifadeler yaz. Bu derste başlık için en az 32, içerik için yaklaşık 24 punto kullanıyoruz. Başlığın daha büyük olması, önce nereye bakacağımızı gösterir.',
      narrationSegments: [
        { text: 'Ekle bölümünden Metin Kutusu aracını seç.' },
        { text: 'Uzun paragraf yerine kısa ve öz ifadeler yaz.' },
        { text: 'Bu derste başlık için en az 32, içerik için yaklaşık 24 punto kullanıyoruz.' },
        { text: 'Başlığın daha büyük olması, önce nereye bakacağımızı gösterir.' },
      ],
    },

    // s08 — macro-focus
    {
      id: 's08-yazi-tipi-denetim',
      order: 7,
      title: 'Yazını kontrol et',
      subtitle: 'Yazı tipi ve yazım denetimi',
      learningObjective: 'BTY.5.2 (a, b): yazı tipi, Türkçe karakter, yazım denetimi',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'dogrulama',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Yakın planda Türkçe karakterler incelenir, en fazla iki yazı tipi eşleşir, yazım denetimi hatalı sözcükleri düzeltir ve son göz taraması çizgisi satırı geçer.',
      visualElements: [
        { id: 'typo-zoom', label: 'Türkçe karakter ve yazım denetimi', role: 'hero' },
        { id: 'eye-scan', label: 'Son kontrol taraması', role: 'annotation' },
      ],
      animations: [
        { id: 's08-a1', target: 'typo-zoom', type: 'camera-zoom', startRatio: 0, endRatio: 0.75, description: 'Harfler ve yazım hataları düzeltilir.' },
        { id: 's08-a2', target: 'eye-scan', type: 'scan', startRatio: 0.75, endRatio: 1, description: 'Tarama çizgisi satırı kontrol eder.' },
      ],
      onScreenTexts: ['ç ğ ı İ ö ş ü', 'En fazla 2 yazı tipi', 'Yazım denetimi'],
      narrationScript:
        'Arial, Calibri, Verdana veya Tahoma gibi Türkçe karakterleri düzgün gösteren yazı tipleri seç. Sunumun tamamında en fazla iki yazı tipi yeterlidir. Sonra yazım denetimini çalıştır. Son olarak metni bir de kendi gözünle oku.',
      narrationSegments: [
        { text: 'Arial, Calibri, Verdana veya Tahoma gibi Türkçe karakterleri düzgün gösteren yazı tipleri seç.' },
        { text: 'Sunumun tamamında en fazla iki yazı tipi yeterlidir.' },
        { text: 'Sonra yazım denetimini çalıştır.' },
        { text: 'Son olarak metni bir de kendi gözünle oku.' },
      ],
    },

    // s09 — interface-simulation
    {
      id: 's09-medya-ekleme',
      order: 8,
      title: 'Slayda çoklu ortam ekle',
      subtitle: 'Ekle menüsü ve hizalama',
      learningObjective: 'BTY.5.2 (a): medya ekleme, hizalama, taşma',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'arac-turleri',
      durationSec: 19,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ekle menüsünde fotoğraf, şekil, tablo, ses ve video simgeleri sırayla etkinleşir; taşan ve yazıyı örten görsel hizalama kılavuzlarıyla yerine oturur.',
      visualElements: [
        { id: 'insert-menu', label: 'Ekle menüsü ortamları', role: 'tool' },
        { id: 'align-guides', label: 'Hizalama kılavuzları', role: 'diagram' },
      ],
      animations: [
        { id: 's09-a1', target: 'insert-menu', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Ortam simgeleri sırayla vurgulanır.' },
        { id: 's09-a2', target: 'align-guides', type: 'move', startRatio: 0.4, endRatio: 1, description: 'Görsel içeri çekilip hizalanır.' },
      ],
      onScreenTexts: ['Ekle', 'Hizala', 'Taşma yok'],
      narrationScript:
        'Fotoğraf, şekil, tablo, ses ve videoyu Ekle menüsünden slayda yerleştirebilirsin. Her ögeyi gerçekten ihtiyaç varsa kullan. Hizalama araçlarıyla düzen kur. Görseller kenardan taşmasın ve yazıların üstünü kapatmasın.',
      narrationSegments: [
        { text: 'Fotoğraf, şekil, tablo, ses ve videoyu Ekle menüsünden slayda yerleştirebilirsin.' },
        { text: 'Her ögeyi gerçekten ihtiyaç varsa kullan.' },
        { text: 'Hizalama araçlarıyla düzen kur.' },
        { text: 'Görseller kenardan taşmasın ve yazıların üstünü kapatmasın.' },
      ],
    },

    // s10 — spatial-transformation
    {
      id: 's10-en-boy-orani',
      order: 9,
      title: 'Köşeden mi, kenardan mı?',
      subtitle: 'En-boy oranı ve çözünürlük',
      learningObjective: 'BTY.5.2 (a, b): en-boy oranı, görsel kalitesi',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'yanilgi-giderme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İçinde daire olan geometrik görsel önce yan kenardan çekilip sündürülür, geri alınır, ardından köşe tutamacından oran korunarak büyütülür; aşırı büyütmede pikselleşme gösterilir.',
      visualElements: [
        { id: 'ratio-box', label: 'Daireli geometrik görsel', role: 'hero' },
        { id: 'pixel-zoom', label: 'Çözünürlük detayı', role: 'detail' },
      ],
      animations: [
        { id: 's10-a1', target: 'ratio-box', type: 'transform', startRatio: 0.1, endRatio: 0.75, description: 'Kenar ve köşe boyutlandırma farkı.' },
        { id: 's10-a2', target: 'pixel-zoom', type: 'camera-zoom', startRatio: 0.75, endRatio: 1, description: 'Aşırı büyütmede bulanıklık.' },
      ],
      onScreenTexts: ['Kenar: oran bozulur', 'Köşe: oranı koru'],
      narrationScript:
        'Bir görseli yan kenarından çekersen ne olur? Daire ovale dönüşür; görsel sündürülür. Geri alalım. Köşe tutamacından, en-boy oranını koruyarak büyütünce daire yine daire kalır. Küçük bir fotoğrafı aşırı büyütmek ise onu bulanıklaştırabilir.',
      narrationSegments: [
        { text: 'Bir görseli yan kenarından çekersen ne olur?' },
        { text: 'Daire ovale dönüşür; görsel sündürülür.' },
        { text: 'Geri alalım.' },
        { text: 'Köşe tutamacından, en-boy oranını koruyarak büyütünce daire yine daire kalır.' },
        { text: 'Küçük bir fotoğrafı aşırı büyütmek ise onu bulanıklaştırabilir.' },
      ],
    },

    // s11 — before-after
    {
      id: 's11-sekil-tablo',
      order: 10,
      title: 'Grupla ve düzenle',
      subtitle: 'Şekil ve tablo kullanımı',
      learningObjective: 'BTY.5.2 (a): şekil ve tablo',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'veri-duzenleme',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dağınık kelimeler iki şekil grubuna akar, örnek sayılar çizilen tablo satırlarına yerleşir ve Örnek veri etiketi görünür.',
      visualElements: [
        { id: 'shape-groups', label: 'Şekil grupları', role: 'hero' },
        { id: 'data-table', label: 'Örnek veri tablosu', role: 'output' },
      ],
      animations: [
        { id: 's11-a1', target: 'shape-groups', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Kelimeler şekillerde gruplanır.' },
        { id: 's11-a2', target: 'data-table', type: 'draw', startRatio: 0.45, endRatio: 1, description: 'Tablo çizilir ve sayılar yerleşir.' },
      ],
      onScreenTexts: ['Kâğıt', 'Plastik', 'Örnek veri'],
      narrationScript:
        'Dağınık bilgileri şekillerle gruplayabiliriz. Sayısal verileri ise tabloyla düzenleriz. Örneğin sınıfta topladığımız atıkları anlatırken, kâğıt ve plastiği ayırıp örnek sayıları satırlara yerleştirebiliriz.',
      narrationSegments: [
        { text: 'Dağınık bilgileri şekillerle gruplayabiliriz.' },
        { text: 'Sayısal verileri ise tabloyla düzenleriz.' },
        { text: 'Örneğin sınıfta topladığımız atıkları anlatırken, kâğıt ve plastiği ayırıp örnek sayıları satırlara yerleştirebiliriz.' },
      ],
    },

    // s12 — spatial-transformation
    {
      id: 's12-gecis-animasyon',
      order: 11,
      title: 'Geçiş mi, animasyon mu?',
      subtitle: 'Kapsam farkı ve dikkat yönetimi',
      learningObjective: 'BTY.5.2 (a): geçiş ve animasyon',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce tüm slayt kayarak geçiş yapar; ardından slayt sabitken yalnız içindeki nesne ve maddeler sırayla hareket eder.',
      visualElements: [
        { id: 'slide-transition', label: 'Slayt geçişi', role: 'hero' },
        { id: 'object-anim', label: 'Nesne animasyonu', role: 'effect' },
      ],
      animations: [
        { id: 's12-a1', target: 'slide-transition', type: 'slide-in', startRatio: 0, endRatio: 0.4, description: 'Tüm slayt kayar.' },
        { id: 's12-a2', target: 'object-anim', type: 'move', startRatio: 0.4, endRatio: 1, description: 'İç nesne ve maddeler açılır.' },
      ],
      onScreenTexts: ['Geçiş: slaytlar arası', 'Animasyon: nesneler'],
      narrationScript:
        'Bir slayttan diğerine geçerken gördüğümüz harekete geçiş denir. Slaydın içindeki yazıya, resme veya şekle verilen hareket ise animasyondur. Maddeler anlattıkça gelirse dinleyici sıradaki bilgiye odaklanır.',
      narrationSegments: [
        { text: 'Bir slayttan diğerine geçerken gördüğümüz harekete geçiş denir.' },
        { text: 'Slaydın içindeki yazıya, resme veya şekle verilen hareket ise animasyondur.' },
        { text: 'Maddeler anlattıkça gelirse dinleyici sıradaki bilgiye odaklanır.' },
      ],
    },

    // s13 — before-after
    {
      id: 's13-olculu-efekt',
      order: 12,
      title: 'Daha çok efekt, daha iyi mi?',
      subtitle: 'Ölçülü animasyon',
      learningObjective: 'BTY.5.2 (b): animasyonların uygunluğu',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'yanilgi-giderme',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tahta benzeri slayt penceresinde kelimeler 2-3 sn dönerek göz yoran kötü örneği gösterir; sonra hareket durur ve kelimeler tek sade düzende hizalanır.',
      visualElements: [
        { id: 'chaos-slide', label: 'Aşırı efektli slayt', role: 'warning' },
        { id: 'calm-slide', label: 'Ölçülü sade slayt', role: 'output' },
      ],
      animations: [
        { id: 's13-a1', target: 'chaos-slide', type: 'orbit', startRatio: 0, endRatio: 0.35, description: 'Kelimeler kısa süre döner.' },
        { id: 's13-a2', target: 'calm-slide', type: 'transform', startRatio: 0.35, endRatio: 1, description: 'Sade hizalı düzene geçer.' },
      ],
      onScreenTexts: ['Aşırı', 'Ölçülü'],
      narrationScript:
        'Öğretmeninin tahtasındaki her kelime takla atsaydı dersi takip edebilir miydin? Çok efekt, sunumu daha kaliteli yapmaz. Sürekli hareket gözü yorar ve asıl mesajı kaçırtır. Az sayıda, sade ve birbirine benzer efekt seç.',
      narrationSegments: [
        { text: 'Öğretmeninin tahtasındaki her kelime takla atsaydı dersi takip edebilir miydin?' },
        { text: 'Çok efekt, sunumu daha kaliteli yapmaz.' },
        { text: 'Sürekli hareket gözü yorar ve asıl mesajı kaçırtır.' },
        { text: 'Az sayıda, sade ve birbirine benzer efekt seç.' },
      ],
    },

    // s14 — process-flow
    {
      id: 's14-telif-lisans',
      order: 13,
      title: 'Bu resmi kullanabilir miyim?',
      subtitle: 'Telif hakkı ve lisans kontrolü',
      learningObjective: 'BTY.5.2 (a, b): telif hakkı ve lisans',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'etik-guvenlik',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kilitli görsel lisans kontrol kapısından geçerek üç yola ayrılır: Kamu malı, Creative Commons (koşullara uy) ve Kişisel fotoğraf (tanınan kişilerden izin al).',
      visualElements: [
        { id: 'license-gate', label: 'Lisans kontrol noktası', role: 'process' },
        { id: 'three-paths', label: 'Üç yasal kullanım yolu', role: 'diagram' },
      ],
      animations: [
        { id: 's14-a1', target: 'license-gate', type: 'scan', startRatio: 0, endRatio: 0.38, description: 'Kopya durdurulur, lisans taranır.' },
        { id: 's14-a2', target: 'three-paths', type: 'draw', startRatio: 0.38, endRatio: 1, description: 'Üç kullanım yolu açılır.' },
      ],
      onScreenTexts: ['Lisansı kontrol et', 'Kamu malı', 'CC: koşullara uy', 'İzin al'],
      narrationScript:
        'İnternette gördüğün her eser serbestçe kopyalanamaz. Telif hakkı, eser sahibinin eseri üzerindeki manevi ve mali haklarıdır. Önce lisansı kontrol et. Kamu malı içerikleri kullanabilirsin. Creative Commons lisanslarında ise o lisansın koşullarına uymalısın. Kendi çektiğin fotoğrafta tanınan biri varsa iznini de al.',
      narrationSegments: [
        { text: 'İnternette gördüğün her eser serbestçe kopyalanamaz.' },
        { text: 'Telif hakkı, eser sahibinin eseri üzerindeki manevi ve mali haklarıdır.' },
        { text: 'Önce lisansı kontrol et.' },
        { text: 'Kamu malı içerikleri kullanabilirsin.' },
        { text: 'Creative Commons lisanslarında ise o lisansın koşullarına uymalısın.' },
        { text: 'Kendi çektiğin fotoğrafta tanınan biri varsa iznini de al.' },
      ],
    },

    // s15 — interface-simulation
    {
      id: 's15-kaynakca',
      order: 14,
      title: 'Kaynağını göster',
      subtitle: 'Kaynakça slaydı (Sen Olsan)',
      learningObjective: 'BTY.5.2 (a, b): kaynakça (Sen Olsan)',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'karar-verme',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sen Olsan sorusu ve 3-2-1 düşünme sayacı; ardından işaretçi Yeni slayt ekleyip kaynakça satırlarını oluşturur ve kaynak-görsel bağını çizer.',
      visualElements: [
        { id: 'think-timer', label: 'Düşünme sayacı', role: 'overlay' },
        { id: 'bib-slide', label: 'Kaynakça slaydı', role: 'output' },
      ],
      animations: [
        { id: 's15-a1', target: 'bib-slide', type: 'reveal', startRatio: 0.4, endRatio: 1, description: 'Kaynakça slaydı oluşturulur.' },
      ],
      onScreenTexts: ['Sen olsan?', 'Kaynakça', 'Site · Kitap · Görsel'],
      narrationScript:
        'İnternetten bulduğun bir resmin sahibini yazmak konusunda kararsız kaldın. Ne yaparsın? Kullanım iznini kontrol eder, sahibini ve adresini belirtirsin. Sunumun en sonuna kaynakça slaydı ekle. Yararlandığın siteleri, kitapları ve görsel adreslerini yaz. Böylece hem emeğe saygı gösterir hem de bilginin nereden geldiğini kanıtlarsın.',
      narrationSegments: [
        {
          text: 'İnternetten bulduğun bir resmin sahibini yazmak konusunda kararsız kaldın. Ne yaparsın?',
          pauseAfterSec: 3,
        },
        {
          text: 'Kullanım iznini kontrol eder, sahibini ve adresini belirtirsin. Sunumun en sonuna kaynakça slaydı ekle. Yararlandığın siteleri, kitapları ve görsel adreslerini yaz. Böylece hem emeğe saygı gösterir hem de bilginin nereden geldiğini kanıtlarsın.',
        },
      ],
    },

    // s16 — knowledge-challenge
    {
      id: 's16-format-sorusu',
      order: 15,
      title: 'Hangi biçimde gönderirsin?',
      subtitle: 'PPTX, ODP ve PDF seçimi',
      learningObjective: 'BTY.5.2 (a, b): pptx, odp, pdf',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'karar-verme',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Üç dosya biçimi seçeneği (.pptx, .odp, .pdf) ve 3-2-1 düşünme sayacı; süre bitince PDF yolu açılıp karşı cihazda düzeni korur, düzenlenebilir kopyalar ayrılır.',
      visualElements: [
        { id: 'format-options', label: 'Biçim seçenekleri', role: 'comparison' },
        { id: 'target-device', label: 'Karşı cihazda PDF görünümü', role: 'output' },
      ],
      animations: [
        { id: 's16-a1', target: 'target-device', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'PDF karşı cihazda açılır.' },
      ],
      onScreenTexts: ['.pptx', '.odp', '.pdf'],
      narrationScript:
        "Arkadaşında sunum programı yok ve sayfa düzeni bozulmamalı. PPTX, ODP, PDF: hangisini gönderirsin? Üç saniye düşün. En uygun seçim PDF. PDF düzeni korur, fakat animasyonlar genellikle çalışmaz ve düzenlemek için tasarlanmamıştır. Sonradan değiştirmek için PowerPoint'te PPTX, Impress'te ODP dosyanı sakla.",
      narrationSegments: [
        {
          text: 'Arkadaşında sunum programı yok ve sayfa düzeni bozulmamalı. PPTX, ODP, PDF: hangisini gönderirsin? Üç saniye düşün.',
          pauseAfterSec: 3,
        },
        {
          text: "En uygun seçim PDF. PDF düzeni korur, fakat animasyonlar genellikle çalışmaz ve düzenlemek için tasarlanmamıştır. Sonradan değiştirmek için PowerPoint'te PPTX, Impress'te ODP dosyanı sakla.",
        },
      ],
    },

    // s17 — process-flow
    {
      id: 's17-ad-ve-yedek',
      order: 16,
      title: 'Adlandır ve yedekle',
      subtitle: 'Anlamlı dosya adı ve güvenli yedek',
      learningObjective: 'BTY.5.2 (a): anlamlı ad ve yedek',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'yeni-sunum-3 adı anlamlı cevre-bilinci-sunumu adına dönüşür, dosya ikinci depolamaya yedeklenir; asıl dosya solunca yedek açılır.',
      visualElements: [
        { id: 'rename-box', label: 'Dosya adlandırma', role: 'process' },
        { id: 'backup-flow', label: 'İkinci konuma yedekleme', role: 'output' },
      ],
      animations: [
        { id: 's17-a1', target: 'rename-box', type: 'transform', startRatio: 0, endRatio: 0.45, description: 'Dosya adı yeniden yazılır.' },
        { id: 's17-a2', target: 'backup-flow', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'Yedek ikinci konuma gider.' },
      ],
      onScreenTexts: ['cevre-bilinci-sunumu', 'Yedek'],
      narrationScript:
        'Dosyana yeni sunum gibi belirsiz bir ad verme. İçeriği anlatan bir ad seç. Örneğin çevre bilinci sunumu. Önemli çalışmanın bir yedeğini de başka bir yerde sakla. Böylece bir kopya kaybolursa diğerine ulaşabilirsin.',
      narrationSegments: [
        { text: 'Dosyana yeni sunum gibi belirsiz bir ad verme.' },
        { text: 'İçeriği anlatan bir ad seç.' },
        { text: 'Örneğin çevre bilinci sunumu.' },
        { text: 'Önemli çalışmanın bir yedeğini de başka bir yerde sakla.' },
        { text: 'Böylece bir kopya kaybolursa diğerine ulaşabilirsin.' },
      ],
    },

    // s18 — macro-focus
    {
      id: 's18-degerlendir',
      order: 17,
      title: 'Slaydını denetle',
      subtitle: 'Değerlendirme ölçütleri',
      learningObjective: 'BTY.5.2 (b): ölçütlerle değerlendirme',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Açılıştaki sorunlu slayt ile onarılmış slayt; inceleme merceği içerik, tasarım/oran, ölçülü efekt ve kaynak/biçim bölgelerini tek tek tarayıp onaylar.',
      visualElements: [
        { id: 'inspect-lens', label: 'Ölçüt merceği', role: 'tool' },
        { id: 'repaired-slide', label: 'Onarılmış slayt', role: 'hero' },
      ],
      animations: [
        { id: 's18-a1', target: 'inspect-lens', type: 'scan', startRatio: 0, endRatio: 0.9, description: 'Mercek dört ölçüt bölgesini tarar.' },
      ],
      onScreenTexts: ['İçerik ve mesaj', 'Tasarım', 'Kaynak ve biçim'],
      narrationScript:
        'Şimdi açılıştaki slaydı denetleyelim. İçerik konuya uygun mu, mesaj açık mı? Görsel ve metin dengeli, tema okunaklı mı? Animasyonlar ölçülü mü? Türkçe karakterler ve yazım doğru, görseller orantılı mı? Kaynakça var mı, dosya biçimi amaca uygun mu?',
      narrationSegments: [
        { text: 'Şimdi açılıştaki slaydı denetleyelim.' },
        { text: 'İçerik konuya uygun mu, mesaj açık mı?' },
        { text: 'Görsel ve metin dengeli, tema okunaklı mı?' },
        { text: 'Animasyonlar ölçülü mü?' },
        { text: 'Türkçe karakterler ve yazım doğru, görseller orantılı mı?' },
        { text: 'Kaynakça var mı, dosya biçimi amaca uygun mu?' },
      ],
    },

    // s19 — before-after
    {
      id: 's19-geri-bildirim',
      order: 18,
      title: 'Kırmadan geliştir',
      subtitle: 'Yapıcı geri bildirim',
      learningObjective: 'BTY.5.2 (b): yapıcı geri bildirim',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Slayt üzerindeki Kötü olmuş notu silinir; önce güçlü yön işaretlenir, sonra açık öneri uygulanınca slayt yazısı büyüyüp gelişir.',
      visualElements: [
        { id: 'feedback-note', label: 'Geri bildirim dönüşümü', role: 'feedback' },
        { id: 'improved-slide', label: 'Geliştirilen slayt', role: 'output' },
      ],
      animations: [
        { id: 's19-a1', target: 'feedback-note', type: 'transform', startRatio: 0, endRatio: 0.9, description: 'Belirsiz eleştiri yapıcı öneriye dönüşür.' },
      ],
      onScreenTexts: ['Güçlü yön', 'Açık öneri'],
      narrationScript:
        'Bir arkadaşına yalnızca slaydın kötü olmuş demek hevesini kırabilir ve ne yapacağını göstermez. Önce güçlü yönünü söyle: Görselin konuya çok uygun. Sonra açık bir öneri ver: Yazıyı büyütürsen daha rahat okunur. Buna yapıcı geri bildirim denir.',
      narrationSegments: [
        { text: 'Bir arkadaşına yalnızca slaydın kötü olmuş demek hevesini kırabilir ve ne yapacağını göstermez.' },
        { text: 'Önce güçlü yönünü söyle: Görselin konuya çok uygun.' },
        { text: 'Sonra açık bir öneri ver: Yazıyı büyütürsen daha rahat okunur.' },
        { text: 'Buna yapıcı geri bildirim denir.' },
      ],
    },

    // s20 — timeline-map
    {
      id: 's20-ozet',
      order: 19,
      title: 'Sunum yolculuğu',
      subtitle: 'Baştan sona süreç özeti',
      learningObjective: 'BTY.5.2 (a, b): özet',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'butuncul-ozet',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Yolculuk rotası çizilir; tek hareketli slayt Planla, Tasarla, Destekle, Kaynak göster, Kaydet ve Değerlendir duraklarından geçerek dönüşür.',
      visualElements: [
        { id: 'journey-route', label: 'Sunum yolculuğu rotası', role: 'diagram' },
        { id: 'traveling-slide', label: 'Dönüşen slayt', role: 'hero' },
      ],
      animations: [
        { id: 's20-a1', target: 'journey-route', type: 'draw', startRatio: 0, endRatio: 0.9, description: 'Rota çizilir ve slayt duraklarda dönüşür.' },
      ],
      onScreenTexts: ['Planla', 'Tasarla', 'Destekle', 'Kaynak göster', 'Kaydet', 'Değerlendir'],
      narrationScript:
        'Yolculuğu toparlayalım. Amacını ve kitleni belirle, taslak çıkar. Okunaklı bir tema ve sade metin kullan. Görselleri orantılı, efektleri ölçülü tut. Lisansı kontrol et, kaynakçanı ekle. Doğru biçimde kaydet, yedekle ve değerlendir.',
      narrationSegments: [
        { text: 'Yolculuğu toparlayalım.' },
        { text: 'Amacını ve kitleni belirle, taslak çıkar.' },
        { text: 'Okunaklı bir tema ve sade metin kullan.' },
        { text: 'Görselleri orantılı, efektleri ölçülü tut.' },
        { text: 'Lisansı kontrol et, kaynakçanı ekle.' },
        { text: 'Doğru biçimde kaydet, yedekle ve değerlendir.' },
      ],
    },

    // s21 — knowledge-challenge
    {
      id: 's21-kontrol-1',
      order: 20,
      title: 'Kontrol: oran',
      subtitle: 'Görsel boyutlandırma sorusu',
      learningObjective: 'BTY.5.2 (b): kontrol sorusu',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'pekiştirme',
      durationSec: 13,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tutamaçlı görsel ve 3 sn düşünme sayacı; süre bitince köşe tutamacı seçilip görsel en-boy oranını koruyarak büyür.',
      visualElements: [
        { id: 'handles-box', label: 'Tutamaçlı görsel', role: 'hero' },
        { id: 'think-timer', label: 'Düşünme sayacı', role: 'overlay' },
      ],
      animations: [
        { id: 's21-a1', target: 'handles-box', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Köşe tutamacından orantılı büyür.' },
      ],
      onScreenTexts: ['Neresinden?', 'Köşe'],
      narrationScript:
        'İlk soru: Görselin şekli bozulmasın diye neresinden büyütürsün? Düşün. Cevap: en-boy oranını koruyarak köşe tutamacından.',
      narrationSegments: [
        {
          text: 'İlk soru: Görselin şekli bozulmasın diye neresinden büyütürsün? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap: en-boy oranını koruyarak köşe tutamacından.',
        },
      ],
    },

    // s22 — spatial-transformation
    {
      id: 's22-kontrol-2',
      order: 21,
      title: 'Kontrol: hareket',
      subtitle: 'Geçiş ve animasyon sorusu',
      learningObjective: 'BTY.5.2 (a): kontrol sorusu',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'pekiştirme',
      durationSec: 14,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Etiketsiz slayt kayması oynar, 3 sn düşünme sayacı ilerler; ardından Geçiş etiketi açılır ve iç nesne hareketiyle Animasyon karşılaştırılır.',
      visualElements: [
        { id: 'motion-quiz', label: 'Geçiş ve animasyon karşılaştırması', role: 'hero' },
        { id: 'think-timer', label: 'Düşünme sayacı', role: 'overlay' },
      ],
      animations: [
        { id: 's22-a1', target: 'motion-quiz', type: 'move', startRatio: 0, endRatio: 1, description: 'Önce geçiş, cevapta nesne hareketi gösterilir.' },
      ],
      onScreenTexts: ['Bu hareket ne?', 'Geçiş', 'Animasyon'],
      narrationScript:
        'İkinci soru: Bir slayttan diğerine geçerken görülen harekete ne denir? Düşün. Cevap: geçiş. Slayt içindeki nesnenin hareketi ise animasyondur.',
      narrationSegments: [
        {
          text: 'İkinci soru: Bir slayttan diğerine geçerken görülen harekete ne denir? Düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Cevap: geçiş. Slayt içindeki nesnenin hareketi ise animasyondur.',
        },
      ],
    },

    // s23 — before-after
    {
      id: 's23-kapanis',
      order: 22,
      title: 'Bolluk mu, sadelik mi?',
      subtitle: 'Düşün ve Yorumla',
      learningObjective: 'BTY.5.2 (b): Düşün ve Yorumla',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'kapanis',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: ACCENT,
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kalabalık ögelerle dolu slayt; 3 sn düşünme sayacının ardından mesaja hizmet etmeyen fazla ögeler çekilir ve tek mesajlı temiz slayt merkeze oturur.',
      visualElements: [
        { id: 'cluttered-slide', label: 'Kalabalık slayt', role: 'warning' },
        { id: 'clean-final', label: 'Tek mesajlı temiz slayt', role: 'output' },
      ],
      animations: [
        { id: 's23-a1', target: 'clean-final', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Fazlalıklar çekilir, temiz slayt kalır.' },
      ],
      onScreenTexts: ['Bolluk mu?', 'Sadelik mi?'],
      narrationScript:
        'Sence izleyiciyi daha çok ne etkiler: bol görsel ve efekt mi, yoksa sade bilgi mi? Kendi cevabını bir nedenle açıkla. Unutma, güçlü bir sunumda her öge mesajı anlamaya yardım eder.',
      narrationSegments: [
        {
          text: 'Sence izleyiciyi daha çok ne etkiler: bol görsel ve efekt mi, yoksa sade bilgi mi? Kendi cevabını bir nedenle açıkla.',
          pauseAfterSec: 3,
        },
        {
          text: 'Unutma, güçlü bir sunumda her öge mesajı anlamaya yardım eder.',
        },
      ],
    },
  ],
};
