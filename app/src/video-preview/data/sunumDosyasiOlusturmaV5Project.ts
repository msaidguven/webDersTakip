import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım';

export const sunumDosyasiOlusturmaV5Project: PreviewLessonProject = {
  id: 'preview-sunum-dosyasi-olusturma-v5',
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
  scenes: [
    // SCENE 01 — Açılış & Merak Kancası (before-after)
    {
      id: 's5-01-merak-kancasi',
      order: 0,
      title: 'Sorun Nerede?',
      subtitle: 'Dağınık slayttan temiz çalışma alanına',
      learningObjective:
        'Doğru bilginin bile kötü tasarım ve düzensizlik nedeniyle anlaşılamayacağını fark etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'merak-uyandirma',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İlk karede tasarım hataları barındıran bir slayt belirir: uyumsuz renkler, küçük metin, sündürülmüş görsel ve kaynakçası olmayan fotoğraf. Focus shift ile sorunlu bölgeler işaretlenir. Kısa düşünme aralığının ardından slayt sade ve boş bir sunum çalışma alanına dönüşür; kısa konu başlığı bandı görünüp çekilir.',
      visualElements: [
        { id: 'broken-slide', label: 'Tasarım sorunlu slayt', role: 'hero' },
        { id: 'issue-highlights', label: 'Sorun odak halkaları', role: 'warning' },
        { id: 'clean-workspace', label: 'Boş sunum çalışma alanı', role: 'output' },
      ],
      animations: [
        { id: 'a1-1', target: 'broken-slide', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Sorunlu slayt ekranda açılır.' },
        { id: 'a1-2', target: 'issue-highlights', type: 'highlight', startRatio: 0.25, endRatio: 0.6, description: 'Küçük metin ve oransız görsel odaklanır.' },
        { id: 'a1-3', target: 'clean-workspace', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Slayt boş çalışma alanına dönüşür.' },
      ],
      onScreenTexts: ['Sorun nerede?', 'Sunum Dosyası Oluşturma'],
      narrationScript:
        'Bir sunum hazırladığını düşün. Bütün bilgiler doğru ama slaytlarına bakan hiç kimse ne anlatmak istediğini anlayamıyor. Peki, sorun nerede? Gel, bu boş çalışma alanından başlayarak nitelikli bir sunum dosyasını adım adım oluşturalım.',
      narrationSegments: [
        { text: 'Bir sunum hazırladığını düşün. Bütün bilgiler doğru ama slaytlarına bakan hiç kimse ne anlatmak istediğini anlayamıyor.' },
        { text: 'Peki, sorun nerede?', pauseAfterSec: 1.8 },
        { text: 'Gel, bu boş çalışma alanından başlayarak nitelikli bir sunum dosyasını adım adım oluşturalım.' },
      ],
    },

    // SCENE 02 — Sunum mu, Sunum Dosyası mı? (spatial-transformation)
    {
      id: 's5-02-sunum-ve-dosya',
      order: 1,
      title: 'Sunum mu, Sunum Dosyası mı?',
      subtitle: 'Anlatım süreci ve dijital kayıt',
      learningObjective: 'Sunum ile sunum dosyası kavramlarını birbirinden ayırmak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda sırayla ilerleyen bir slayt akışı (sunum anlatımı) gösterilir. Sayfalar bir araya toplanarak sağdaki tek bir dijital dosya simgesine dönüşür.',
      visualElements: [
        { id: 'slide-sequence', label: 'İlerleyen slayt dizisi', role: 'hero' },
        { id: 'file-bundle', label: 'Birleşen sunum dosyası', role: 'output' },
      ],
      animations: [
        { id: 'a2-1', target: 'slide-sequence', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Slaytlar akış hâlinde ilerler.' },
        { id: 'a2-2', target: 'file-bundle', type: 'transform', startRatio: 0.45, endRatio: 1, description: 'Slaytlar tek dijital dosyada paketlenir.' },
      ],
      onScreenTexts: ['Sunum: Anlatım', 'Sunum Dosyası: Dijital kayıt'],
      narrationScript:
        'Sunum, bir konuyu başkalarına anlatmak için hazırlanan slayt ve görsellerin bütünüdür. Bu çalışmanın bilgisayarda kayıtlı hâline ise sunum dosyası denir. Yani sunum anlatımın kendisidir; sunum dosyası ise bu çalışmanın dijital kaydıdır.',
      narrationSegments: [
        { text: 'Sunum, bir konuyu başkalarına anlatmak için hazırlanan slayt ve görsellerin bütünüdür.' },
        { text: 'Bu çalışmanın bilgisayarda kayıtlı hâline ise sunum dosyası denir.' },
        { text: 'Yani sunum anlatımın kendisidir; sunum dosyası ise bu çalışmanın dijital kaydıdır.' },
      ],
    },

    // SCENE 03 — Planlama ve Hedef Kitle (process-flow)
    {
      id: 's5-03-planlama-ve-hedef-kitle',
      order: 2,
      title: 'Sunumdan Önce Planlama',
      subtitle: 'Konu, amaç ve hedef kitle',
      learningObjective: 'Sunum oluşturmadan önce konu, amaç ve hedef kitle belirlemenin önemini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Boş sunum çalışma alanında konu (Çevre bilinci), amaç ve hedef kitle aşamaları akış çizgisiyle bağlanır. Ardından aynı konu 5. sınıf öğrencisi ve okul müdürü için iki farklı slayt görünümüne dönüşür.',
      visualElements: [
        { id: 'planning-flow', label: 'Konu-Amaç-Hedef Kitle akışı', role: 'process' },
        { id: 'audience-split', label: 'Hedef kitleye göre değişen slaytlar', role: 'comparison' },
      ],
      animations: [
        { id: 'a3-1', target: 'planning-flow', type: 'draw', startRatio: 0, endRatio: 0.48, description: 'Üç karar adımı birbirine bağlanır.' },
        { id: 'a3-2', target: 'audience-split', type: 'transform', startRatio: 0.48, endRatio: 1, description: 'Aynı konu iki farklı hedef kitleye uyarlanır.' },
      ],
      onScreenTexts: ['Konu', 'Amaç', 'Hedef kitle', '5. Sınıf', 'Okul Müdürü'],
      narrationScript:
        'Sunuma hemen slayt hazırlayarak başlamayız. Önce konuya, amaca ve hedef kitleye karar veririz. Örneğin çevre bilinci konusu, beşinci sınıf öğrencileri için kısa ve anlaşılır örneklerle hazırlanır. Aynı konu okul müdürü için sunulduğunda ise daha resmî bir anlatım ve ayrıntılı bilgiler kullanılır.',
      narrationSegments: [
        { text: 'Sunuma hemen slayt hazırlayarak başlamayız. Önce konuya, amaca ve hedef kitleye karar veririz.' },
        { text: 'Örneğin çevre bilinci konusu, beşinci sınıf öğrencileri için kısa ve anlaşılır örneklerle hazırlanır.' },
        { text: 'Aynı konu okul müdürü için sunulduğunda ise daha resmî bir anlatım ve ayrıntılı bilgiler kullanılır.' },
      ],
    },

    // SCENE 04 — Beş Temel Sunum Bölümü (timeline-map)
    {
      id: 's5-04-bes-temel-bolum',
      order: 3,
      title: 'Beş Temel Sunum Bölümü',
      subtitle: 'Bilgi ve zaman akışı',
      learningObjective: 'Sunumun başlık, giriş, gelişme, özet ve kaynakça sırasını kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'sistem-mantigi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dağınık taslak parçaları yatay bir bilgi akışı eksenine sırayla yerleşir: Başlık, Giriş, Gelişme, Özet ve Kaynakça. Her durakta canlı bir slayt sayfası belirir.',
      visualElements: [
        { id: 'draft-pieces', label: 'Dağınık taslak parçaları', role: 'input' },
        { id: 'section-axis', label: '5 aşamalı sunum akış ekseni', role: 'diagram' },
      ],
      animations: [
        { id: 'a4-1', target: 'draft-pieces', type: 'move', startRatio: 0, endRatio: 0.35, description: 'Taslak parçaları sıraya girmeye başlar.' },
        { id: 'a4-2', target: 'section-axis', type: 'draw', startRatio: 0.2, endRatio: 1, description: 'Akış ekseni ve beş slayt aşaması tamamlanır.' },
      ],
      onScreenTexts: ['Başlık', 'Giriş', 'Gelişme', 'Özet', 'Kaynakça'],
      narrationScript:
        'Planımızı hazırladıktan sonra bilgileri belirli bir sıraya koyarız. Nitelikli bir sunum başlık slaydıyla başlar. Ardından konuya giriş yapılır, gelişme bölümünde bilgiler açıklanır, sonunda kısa bir özet verilir ve yararlanılan kaynakça belirtilir.',
      narrationSegments: [
        { text: 'Planımızı hazırladıktan sonra bilgileri belirli bir sıraya koyarız.' },
        { text: 'Nitelikli bir sunum başlık slaydıyla başlar.' },
        { text: 'Ardından konuya giriş yapılır, gelişme bölümünde bilgiler açıklanır,' },
        { text: 'sonunda kısa bir özet verilir ve yararlanılan kaynakça belirtilir.' },
      ],
    },

    // SCENE 05 — Tema ve Şablonun Farkı (before-after)
    {
      id: 's5-05-sablon-ve-tema',
      order: 4,
      title: 'Tema ve Şablonun Farkı',
      subtitle: 'Yerleşim düzeni mi, genel görünüm mü?',
      learningObjective: 'Şablon ve tema kavramlarını birbirinden ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Aynı içerik üzerinde önce şablon değişir ve metin-görsel yerleşimi yeniden konumlanır. Ardından yerleşim sabit kalırken tema uygulanır ve tüm slaytların arka plan, renk ve yazı tipi eş zamanlı değişir.',
      visualElements: [
        { id: 'layout-preview', label: 'Canlı slayt yerleşimi', role: 'hero' },
        { id: 'theme-strip', label: 'Tema renk ve font bandı', role: 'tool' },
      ],
      animations: [
        { id: 'a5-1', target: 'layout-preview', type: 'transform', startRatio: 0, endRatio: 0.5, description: 'Şablon yerleşimi yeniden düzenler.' },
        { id: 'a5-2', target: 'theme-strip', type: 'highlight', startRatio: 0.5, endRatio: 1, description: 'Tema tüm slaytların görünümünü değiştirir.' },
      ],
      onScreenTexts: ['Şablon: Yerleşim', 'Tema: Görünüm', 'Tek tema'],
      narrationScript:
        'Şablon, slaytların nasıl yerleştirileceğini belirleyen hazır düzendir. Tema ise arka planı, renkleri ve yazı tiplerini belirler. Yani şablon yerleşimi, tek bir tema ise bütün sunumun genel görünümünü düzenler.',
      narrationSegments: [
        { text: 'Şablon, slaytların nasıl yerleştirileceğini belirleyen hazır düzendir.' },
        { text: 'Tema ise arka planı, renkleri ve yazı tiplerini belirler.' },
        { text: 'Yani şablon yerleşimi, tek bir tema ise bütün sunumun genel görünümünü düzenler.' },
      ],
    },

    // SCENE 06 — Okunabilir Metin ve Renk Karşıtlığı (interface-simulation)
    {
      id: 's5-06-kontrast-ve-tipografi',
      order: 5,
      title: 'Okunabilir Metin ve Karşıtlık',
      subtitle: 'Renk karşıtlığı, punto ve yazı tipi',
      learningObjective: 'Kontrast, başlık 32 pt, içerik 24 pt ve en fazla iki yazı tipi kurallarını uygulamak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Özgün sunum arayüzünde önce açık sarı zemin üzerinde beyaz yazının zor okunduğu gösterilir. Ardından lacivert zemin ve beyaz yazıyla yüksek kontrast elde edilir. Başlık 32 puntoya, içerik 24 puntoya ayarlanır ve yazı tipi sayısı Arial, Calibri, Verdana, Tahoma arasından en fazla iki ile sınırlandırılır.',
      visualElements: [
        { id: 'editor-window', label: 'Özgün sunum arayüzü', role: 'hero' },
        { id: 'contrast-check', label: 'Renk karşıtlığı testi', role: 'comparison' },
      ],
      animations: [
        { id: 'a6-1', target: 'contrast-check', type: 'compare', startRatio: 0, endRatio: 0.45, description: 'Açık sarı ve lacivert zemin karşılaştırılır.' },
        { id: 'a6-2', target: 'editor-window', type: 'transform', startRatio: 0.45, endRatio: 1, description: 'Punto ve yazı tipi ayarları uygulanır.' },
      ],
      onScreenTexts: ['Renk karşıtlığı', '32 punto', '24 punto', 'En fazla 2 yazı tipi'],
      narrationScript:
        'Metinlerin kolay okunabilmesi için arka planla yazı rengi arasında belirgin bir karşıtlık olmalıdır. Beyaz yazı, açık sarı zeminde zor seçilirken lacivert zeminde çok daha rahat okunur. Başlıklar en az otuz iki, içerik metinleri yaklaşık yirmi dört punto seçilebilir. Arial, Calibri, Verdana veya Tahoma gibi en fazla iki okunaklı yazı tipi kullanmak yeterlidir.',
      narrationSegments: [
        { text: 'Metinlerin kolay okunabilmesi için arka planla yazı rengi arasında belirgin bir karşıtlık olmalıdır.' },
        { text: 'Beyaz yazı, açık sarı zeminde zor seçilirken lacivert zeminde çok daha rahat okunur.' },
        { text: 'Başlıklar en az otuz iki, içerik metinleri yaklaşık yirmi dört punto seçilebilir.' },
        { text: 'Arial, Calibri, Verdana veya Tahoma gibi en fazla iki okunaklı yazı tipi kullanmak yeterlidir.' },
      ],
    },

    // SCENE 07 — Metin Kutusu ve Yazım Denetimi (macro-focus)
    {
      id: 's5-07-metin-kutusu-ve-yazim',
      order: 6,
      title: 'Metin Kutusu ve Yazım Denetimi',
      subtitle: 'Ekleme, Türkçe karakterler ve son kontrol',
      learningObjective: 'Metin kutusu ekleyip Türkçe karakter uyumu ve yazım denetimi yapabilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ekle menüsü açılır, Metin Kutusu seçilir ve slayt üzerinde alan çizilir. Türkçe karakterler doğru görüntülenir. Bilerek yazılan bir imla hatası kırmızı alt çizgiyle yakalanıp düzeltilir ve gözle son kontrol simgelenir.',
      visualElements: [
        { id: 'insert-menu', label: 'Ekle menüsü ve Metin Kutusu', role: 'tool' },
        { id: 'spell-check', label: 'Yazım denetimi odak alanı', role: 'detail' },
      ],
      animations: [
        { id: 'a7-1', target: 'insert-menu', type: 'draw', startRatio: 0, endRatio: 0.4, description: 'Metin kutusu slayt üzerinde çizilir.' },
        { id: 'a7-2', target: 'spell-check', type: 'highlight', startRatio: 0.4, endRatio: 1, description: 'Türkçe karakterler ve yazım denetimi uygulanır.' },
      ],
      onScreenTexts: ['Metin Kutusu', 'ı İ ş Ş ğ Ğ ü Ü ö Ö ç Ç', 'Yazım denetimi'],
      narrationScript:
        'Slayta metin eklemek için Ekle menüsündeki Metin Kutusu aracını kullanırız. Seçtiğimiz yazı tipinin tüm Türkçe karakterleri doğru gösterdiğini kontrol ederiz. Sunum tamamlandığında yazım denetimini çalıştırır, hatayı düzeltir ve metinleri gözümüzle tekrar kontrol ederiz.',
      narrationSegments: [
        { text: 'Slayta metin eklemek için Ekle menüsündeki Metin Kutusu aracını kullanırız.' },
        { text: 'Seçtiğimiz yazı tipinin tüm Türkçe karakterleri doğru gösterdiğini kontrol ederiz.' },
        { text: 'Sunum tamamlandığında yazım denetimini çalıştırır, hatayı düzeltir ve metinleri gözümüzle tekrar kontrol ederiz.' },
      ],
    },

    // SCENE 08 — Görsel Yerleştirme ve Hizalama (interface-simulation)
    {
      id: 's5-08-coklu-ortam-ve-hizalama',
      order: 7,
      title: 'Görsel Yerleştirme ve Hizalama',
      subtitle: 'Çoklu ortam ve düzenli yerleşim',
      learningObjective: 'Fotoğraf, şekil, tablo, ses ve video ögelerini hizalama çizgileriyle düzenli yerleştirmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 25,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Arayüzde Ekle menüsünden fotoğraf, bilgiyi gruplayan şekil ve sayısal verileri düzenleyen tablo slayda akışla yerleşir. Ses ve video simgesi menüden eklenir. Hizalama çizgileri etkinleşir ve slayt dışına taşan görsel uygun konuma taşınır.',
      visualElements: [
        { id: 'media-flow', label: 'Çoklu ortam ekleme akışı', role: 'hero' },
        { id: 'align-guides', label: 'Kılavuz hizalama çizgileri', role: 'annotation' },
      ],
      animations: [
        { id: 'a8-1', target: 'media-flow', type: 'slide-in', startRatio: 0, endRatio: 0.55, description: 'Fotoğraf, şekil, tablo ve medya sırayla yerleşir.' },
        { id: 'a8-2', target: 'align-guides', type: 'draw', startRatio: 0.55, endRatio: 1, description: 'Kılavuz çizgileriyle ögeler hizalanır.' },
      ],
      onScreenTexts: ['Fotoğraf', 'Şekil', 'Tablo', 'Ses ve Video', 'Hizalama'],
      narrationScript:
        'Sunumu desteklemek için fotoğraf, bilgileri gruplayan şekiller ve sayısal verileri düzenleyen tablolar kullanabiliriz. Ekle menüsünden ses ve video da ekleyebiliriz. Hizalama çizgileri sayesinde ögeleri düzenli konumlandırır, slayt dışına taşmalarını önleriz.',
      narrationSegments: [
        { text: 'Sunumu desteklemek için fotoğraf, bilgileri gruplayan şekiller ve sayısal verileri düzenleyen tablolar kullanabiliriz.' },
        { text: 'Ekle menüsünden ses ve video da ekleyebiliriz.' },
        { text: 'Hizalama çizgileri sayesinde ögeleri düzenli konumlandırır, slayt dışına taşmalarını önleriz.' },
      ],
    },

    // SCENE 09 — En-Boy Oranını Koru (spatial-transformation)
    {
      id: 's5-09-en-boy-orani',
      order: 8,
      title: 'En-Boy Oranını Koru',
      subtitle: 'Köşe tutamacı ve görsel kalitesi',
      learningObjective: 'Görselleri köşe tutamaçlarıyla orantılı büyütmek ve bulanıklaşmayı önlemek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Doğal oranlı bir doğa fotoğrafı önce kenar tutamacından çekilip sündürülür. İşlem geri alınır. Sonra köşe tutamacından büyütülür ve doğal oran korunur. Ardından düşük kaliteli görselin büyütülünce bulanıklaştığı kısa bir odakla gösterilir.',
      visualElements: [
        { id: 'photo-frame', label: 'Boyutlandırılan fotoğraf çerçevesi', role: 'hero' },
        { id: 'handles', label: 'Kenar ve köşe tutamaçları', role: 'tool' },
        { id: 'quality-badge', label: 'Görsel kalitesi karşılaştırması', role: 'detail' },
      ],
      animations: [
        { id: 'a9-1', target: 'photo-frame', type: 'transform', startRatio: 0, endRatio: 0.45, description: 'Kenardan çekilince sündürülür ve geri alınır.' },
        { id: 'a9-2', target: 'handles', type: 'highlight', startRatio: 0.45, endRatio: 0.78, description: 'Köşe tutamacıyla orantılı büyür.' },
        { id: 'a9-3', target: 'quality-badge', type: 'compare', startRatio: 0.78, endRatio: 1, description: 'Düşük kaliteli görselde bulanıklaşma görülür.' },
      ],
      onScreenTexts: ['Kenar tutamacı', 'Köşe tutamacı', 'En-boy oranı', 'Bulanıklaşma'],
      narrationScript:
        'Görselleri boyutlandırırken en-boy oranını korumalıyız. Yan kenar tutamacından çekmek görseli sündürür. Geri alıp köşe tutamacından çektiğimizde ise genişlik ve yükseklik birlikte değişir, şekil bozulmaz. Ayrıca düşük kaliteli bir görseli fazla büyütürsek görüntü bulanıklaşır.',
      narrationSegments: [
        { text: 'Görselleri boyutlandırırken en-boy oranını korumalıyız.' },
        { text: 'Yan kenar tutamacından çekmek görseli sündürür.' },
        { text: 'Geri alıp köşe tutamacından çektiğimizde ise genişlik ve yükseklik birlikte değişir, şekil bozulmaz.' },
        { text: 'Ayrıca düşük kaliteli bir görseli fazla büyütürsek görüntü bulanıklaşır.' },
      ],
    },

    // SCENE 10 — Geçiş ve Animasyon Farkı (before-after)
    {
      id: 's5-10-gecis-ve-animasyon',
      order: 9,
      title: 'Geçiş ve Animasyon Farkı',
      subtitle: 'Sayfalar arası mı, sayfa içi mi?',
      learningObjective: 'Slayt geçişi ile nesne animasyonunu ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce tüm slayt alanı A sayfasından B sayfasına kayarak değişir (slayt geçişi). Ardından B sayfası sabit kalır ve yalnızca içindeki metin nesnesi kontrollü biçimde kayarak görünür (nesne animasyonu).',
      visualElements: [
        { id: 'slide-transition', label: 'A → B slayt geçişi', role: 'comparison' },
        { id: 'object-animation', label: 'Slayt içi nesne animasyonu', role: 'comparison' },
      ],
      animations: [
        { id: 'a10-1', target: 'slide-transition', type: 'slide-in', startRatio: 0, endRatio: 0.5, description: 'Tüm slayt alanı diğer slayta geçer.' },
        { id: 'a10-2', target: 'object-animation', type: 'move', startRatio: 0.5, endRatio: 1, description: 'Tek bir metin nesnesi slayt içinde hareket eder.' },
      ],
      onScreenTexts: ['Slayt geçişi', 'Nesne animasyonu'],
      narrationScript:
        'Bir slayttan diğerine geçerken gerçekleşen harekete slayt geçişi denir. Slaytın içindeki metin, resim veya şekil gibi nesnelerin hareket etmesine ise animasyon denir. Biri sayfalar arasında, diğeri aynı sayfanın içindeki ögelerde gerçekleşir.',
      narrationSegments: [
        { text: 'Bir slayttan diğerine geçerken gerçekleşen harekete slayt geçişi denir.' },
        { text: 'Slaytın içindeki metin, resim veya şekil gibi nesnelerin hareket etmesine ise animasyon denir.' },
        { text: 'Biri sayfalar arasında, diğeri aynı sayfanın içindeki ögelerde gerçekleşir.' },
      ],
    },

    // SCENE 11 — Efektleri Ölçülü Kullan (knowledge-challenge)
    {
      id: 's5-11-efektleri-olculu-kullan',
      order: 10,
      title: 'Efektleri Ölçülü Kullan',
      subtitle: 'Dikkat yönetimi ve sade tasarım',
      learningObjective: 'Aşırı efektlerin dikkati dağıttığını ve sade animasyonların mesajı güçlendirdiğini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'yanilgi-giderme',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Aşırı hareketli yazılar ve dönen şekiller içeren slayt üzerinden öğrenciye soru sorulur. 3-2-1 düşünme sayacı tamamlanır. Cevap başladığında gereksiz hareketler durur ve sade bir slayta dönüşülür.',
      visualElements: [
        { id: 'busy-slide', label: 'Aşırı efektli slayt', role: 'warning' },
        { id: 'calm-slide', label: 'Sade ve odaklanmış slayt', role: 'output' },
      ],
      animations: [
        { id: 'a11-1', target: 'busy-slide', type: 'move', startRatio: 0, endRatio: 0.55, description: 'Aşırı hareketler dikkati dağıtır.' },
        { id: 'a11-2', target: 'calm-slide', type: 'transform', startRatio: 0.68, endRatio: 1, description: 'Sade efektli slayta dönüş yapılır.' },
      ],
      onScreenTexts: ['Sade efekt', 'Dikkat yönetimi'],
      narrationScript:
        'Her kelimenin hareket ettiği bir sunumu takip etmek kolay olur mu? Bir düşün. Hayır. Sürekli zıplayan ve dönen nesneler dikkatimizi dağıtabilir. Efektleri süsleme için değil, anlatılan bilgiyi desteklemek için sade biçimde kullanmalıyız.',
      narrationSegments: [
        { text: 'Her kelimenin hareket ettiği bir sunumu takip etmek kolay olur mu?' },
        { text: 'Bir düşün.', pauseAfterSec: 3.4 },
        { text: 'Hayır. Sürekli zıplayan ve dönen nesneler dikkatimizi dağıtabilir. Efektleri süsleme için değil, anlatılan bilgiyi desteklemek için sade biçimde kullanmalıyız.' },
      ],
    },

    // SCENE 12 — Telif Hakkı ve Dijital Etik (process-flow)
    {
      id: 's5-12-telif-ve-etik',
      order: 11,
      title: 'Telif Hakkı ve Dijital Etik',
      subtitle: 'Lisans kontrolü ve emeğe saygı',
      learningObjective: 'Telif hakkının manevi ve mali hakları kapsadığını, Creative Commons ve kamu malı ayrımını kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'etik-guvenlik',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sunumdaki kaynağı belirsiz görsel incelenir. Lisans tarama akışı sırayla manevi ve mali hakları, ardından Creative Commons, kamu malı ve kişisel fotoğraf seçeneklerini ayırt eder. Uygun lisanslı görsel onaylanır ve kaynak bilgisi kaydedilir.',
      visualElements: [
        { id: 'source-check', label: 'Görsel lisans kontrol akışı', role: 'process' },
        { id: 'license-types', label: 'Lisans ve kullanım türleri', role: 'concept' },
      ],
      animations: [
        { id: 'a12-1', target: 'source-check', type: 'scan', startRatio: 0, endRatio: 0.45, description: 'Görselin kaynağı ve telif durumu taranır.' },
        { id: 'a12-2', target: 'license-types', type: 'highlight', startRatio: 0.45, endRatio: 1, description: 'Uygun kullanım koşulları belirlenir.' },
      ],
      onScreenTexts: ['Telif hakkı', 'Manevi ve mali haklar', 'Creative Commons', 'Kamu malı'],
      narrationScript:
        'İnternette gördüğümüz her görseli izin almadan kullanamayız. Telif hakkı, eser sahibinin manevi ve mali haklarını korur. Creative Commons farklı kullanım koşulları sunarken kamu malı eserlerin kullanım sınırları daha geniştir; kendi çektiğimiz fotoğrafları da güvenle kullanabiliriz. Her durumda lisans bilgisini kontrol edip kaynağı belirtmeliyiz.',
      narrationSegments: [
        { text: 'İnternette gördüğümüz her görseli izin almadan kullanamayız.' },
        { text: 'Telif hakkı, eser sahibinin manevi ve mali haklarını korur.' },
        { text: 'Creative Commons farklı kullanım koşulları sunarken kamu malı eserlerin kullanım sınırları daha geniştir; kendi çektiğimiz fotoğrafları da güvenle kullanabiliriz.' },
        { text: 'Her durumda lisans bilgisini kontrol edip kaynağı belirtmeliyiz.' },
      ],
    },

    // SCENE 13 — Kaynakça Slaydı (macro-focus)
    {
      id: 's5-13-kaynakca-slaydi',
      order: 12,
      title: 'Kaynakça Slaydı',
      subtitle: 'Emeğe saygı ve güvenilirlik',
      learningObjective: 'Yararlanılan bilgi ve görsellerin kaynaklarını kaynakça slaydında düzenlemek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'etik-guvenlik',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sunumun sonundaki boş kaynakça slaydına daha önce kullanılan kitap, web sayfası ve görsel kaynakları düzenli bir liste hâlinde yerleşir.',
      visualElements: [
        { id: 'bibliography-slide', label: 'Kaynakça slayt alanı', role: 'hero' },
        { id: 'citation-lines', label: 'Düzenlenen kaynak satırları', role: 'output' },
      ],
      animations: [
        { id: 'a13-1', target: 'bibliography-slide', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Boş kaynakça slaydına yaklaşılır.' },
        { id: 'a13-2', target: 'citation-lines', type: 'slide-in', startRatio: 0.3, endRatio: 1, description: 'Kaynak bilgileri sırayla yerine yerleşir.' },
      ],
      onScreenTexts: ['Kaynakça', 'Emeğe saygı'],
      narrationScript:
        'Sunumumuzun sonunda yararlandığımız kitapları, internet sitelerini ve görsellerin kaynaklarını belirtiriz. Kaynakça, bilgilerin nereden geldiğini gösterir ve başkalarının emeğine saygı duyduğumuzu ortaya koyar.',
      narrationSegments: [
        { text: 'Sunumumuzun sonunda yararlandığımız kitapları, internet sitelerini ve görsellerin kaynaklarını belirtiriz.' },
        { text: 'Kaynakça, bilgilerin nereden geldiğini gösterir ve başkalarının emeğine saygı duyduğumuzu ortaya koyar.' },
      ],
    },

    // SCENE 14 — Dosya Formatları (before-after)
    {
      id: 's5-14-dosya-formatlari',
      order: 13,
      title: 'Dosya Formatları',
      subtitle: 'PPTX, ODP ve PDF farkı',
      learningObjective: 'Düzenlenebilir sunum formatları ile sabit PDF çıktısını ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'veri-duzenleme',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tamamlanan sunum kaydedilirken kullanım amacına göre sırayla üç çıktıya dönüşür: düzenlenebilir .pptx, açık belge olarak düzenlenebilir .odp ve sabit görüntüleme/yazdırma için .pdf (animasyonlar çalışmaz).',
      visualElements: [
        { id: 'export-window', label: 'Dışa aktarma simülasyonu', role: 'hero' },
        { id: 'format-state', label: 'Düzenlenebilir / sabit durum', role: 'comparison' },
      ],
      animations: [
        { id: 'a14-1', target: 'export-window', type: 'transform', startRatio: 0, endRatio: 0.6, description: 'Dosya .pptx ve .odp olarak düzenlenebilir açılır.' },
        { id: 'a14-2', target: 'format-state', type: 'compare', startRatio: 0.6, endRatio: 1, description: '.pdf çıktısında sayfa sabitlenir, animasyon durur.' },
      ],
      onScreenTexts: ['.pptx', '.odp', '.pdf', 'Düzenlenebilir', 'Sabit belge'],
      narrationScript:
        'Sunumlarımızı farklı dosya biçimlerinde kaydedebiliriz. Nokta PPTX ve açık belge olan nokta ODP biçimlerinde sunum üzerinde yeniden düzenleme yapılabilir. PDF ise sayfaların düzenini korumak ve yazdırmak için tercih edilen sabit belge biçimidir. PDF içinde sunum animasyonları çalışmaz.',
      narrationSegments: [
        { text: 'Sunumlarımızı farklı dosya biçimlerinde kaydedebiliriz.' },
        { text: 'Nokta PPTX ve açık belge olan nokta ODP biçimlerinde sunum üzerinde yeniden düzenleme yapılabilir.' },
        { text: 'PDF ise sayfaların düzenini korumak ve yazdırmak için tercih edilen sabit belge biçimidir. PDF içinde sunum animasyonları çalışmaz.' },
      ],
    },

    // SCENE 15 — Kaydetme ve Yedekleme (process-flow)
    {
      id: 's5-15-kaydetme-ve-yedekleme',
      order: 14,
      title: 'Kaydetme ve Yedekleme',
      subtitle: 'Anlamlı dosya adı ve güvenli kopya',
      learningObjective: 'Anlamlı dosya adı verip ayrı bir konumda yedekleme alışkanlığı kazanmak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İsimsiz sunum dosyasının adı Cevre_Bilinci_Sunumu olarak güncellenir, kaydedilir ve ikinci bir kopyası ayrı bir yedek klasörüne aktarılır.',
      visualElements: [
        { id: 'save-dialog', label: 'Dosya adlandırma alanı', role: 'tool' },
        { id: 'backup-transfer', label: 'Yedek konuma kopyalama yolu', role: 'process' },
      ],
      animations: [
        { id: 'a15-1', target: 'save-dialog', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Anlamlı dosya adı yazılır.' },
        { id: 'a15-2', target: 'backup-transfer', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'Yedek kopya ayrı konuma aktarılır.' },
      ],
      onScreenTexts: ['Cevre_Bilinci_Sunumu', 'Yedekleme'],
      narrationScript:
        'Dosyamıza içeriğini anlatan anlamlı bir isim vermeliyiz; örneğin Cevre_Bilinci_Sunumu. Önemli çalışmalarımızı kaydettikten sonra ikinci bir kopyasını farklı bir konumda yedeklemek, olası veri kayıplarına karşı bizi korur.',
      narrationSegments: [
        { text: 'Dosyamıza içeriğini anlatan anlamlı bir isim vermeliyiz; örneğin Cevre_Bilinci_Sunumu.' },
        { text: 'Önemli çalışmalarımızı kaydettikten sonra ikinci bir kopyasını farklı bir konumda yedeklemek, olası veri kayıplarına karşı bizi korur.' },
      ],
    },

    // SCENE 16 — Sunumu Değerlendir (data-visualization)
    {
      id: 's5-16-sunumu-degerlendir',
      order: 15,
      title: 'Sunumu Değerlendir',
      subtitle: 'Belirlenen ölçütlere göre inceleme',
      learningObjective: 'Hazırlanan sunum dosyasını belirlenen ölçütler açısından değerlendirmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'degerlendirme',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tamamlanan çevre bilinci sunumu ekranda açılır. Canlı tarama çizgisi 9 değerlendirme ölçütünü sırayla kontrol eder ve ilgili slayt bölgesini vurgulayarak ilerleme göstergesini doldurur.',
      visualElements: [
        { id: 'evaluated-deck', label: 'Değerlendirilen sunum önizlemesi', role: 'hero' },
        { id: 'criteria-meter', label: 'Ölçüt tarama grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a16-1', target: 'evaluated-deck', type: 'scan', startRatio: 0, endRatio: 0.85, description: 'Sunumun ilgili bölgeleri tek tek taranır.' },
        { id: 'a16-2', target: 'criteria-meter', type: 'draw', startRatio: 0.1, endRatio: 1, description: 'Değerlendirme göstergesi aşamalı dolar.' },
      ],
      onScreenTexts: ['İçerik uyumu', 'Görsel-metin dengesi', 'Tema tutarlılığı', 'Kaynakça'],
      narrationScript:
        'Sunumumuzu tamamladığımızda hemen bitmiş saymayız. İçerik uyumu, görsel-metin dengesi, tema tutarlılığı ve mesajın açıklığını kontrol ederiz. Animasyonların uygunluğuna, Türkçe karakter ve yazım denetimine, görsel oranlarına, kaynakçaya ve dosya formatının amacına uygun olduğuna bakarız.',
      narrationSegments: [
        { text: 'Sunumumuzu tamamladığımızda hemen bitmiş saymayız.' },
        { text: 'İçerik uyumu, görsel-metin dengesi, tema tutarlılığı ve mesajın açıklığını kontrol ederiz.' },
        { text: 'Animasyonların uygunluğuna, Türkçe karakter ve yazım denetimine, görsel oranlarına, kaynakçaya ve dosya formatının amacına uygun olduğuna bakarız.' },
      ],
    },

    // SCENE 17 — Yapıcı Geri Bildirim (before-after)
    {
      id: 's5-17-yapici-geri-bildirim',
      order: 16,
      title: 'Yapıcı Geri Bildirim',
      subtitle: 'Güçlü yönler ve geliştirme önerisi',
      learningObjective: 'Bir sunumu değerlendirirken önce güçlü yönleri, ardından geliştirici öneriyi belirtmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce yalnızca eksiklere odaklanan sert eleştiri görünümü yerini iki adımlı yapıcı geri bildirime bırakır: güçlü yön onaylanır, ardından nazik geliştirme önerisi eklenir ve kaynakça slaydı güncellenerek güçlenir.',
      visualElements: [
        { id: 'feedback-flow', label: 'Yapıcı geri bildirim dönüşümü', role: 'hero' },
        { id: 'improved-slide', label: 'İyileştirilen sunum', role: 'output' },
      ],
      animations: [
        { id: 'a17-1', target: 'feedback-flow', type: 'compare', startRatio: 0, endRatio: 0.55, description: 'Güçlü yön ve öneri sırayla belirir.' },
        { id: 'a17-2', target: 'improved-slide', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'Kaynakçası tamamlanmış sunum oluşur.' },
      ],
      onScreenTexts: ['Güçlü yön', 'Geliştirme önerisi', 'Yapıcı geri bildirim'],
      narrationScript:
        'Bir arkadaşının sunumunu değerlendirirken yalnızca eksiklere odaklanmayız. Önce güçlü yönü söyleriz: Sunumunda görselleri anlaşılır ve düzenli kullanmışsın. Ardından geliştirme önerisi sunarız: Kaynakça bölümüne görsellerin adreslerini de eklersen çalışman daha güvenilir olur.',
      narrationSegments: [
        { text: 'Bir arkadaşının sunumunu değerlendirirken yalnızca eksiklere odaklanmayız.' },
        { text: 'Önce güçlü yönü söyleriz: Sunumunda görselleri anlaşılır ve düzenli kullanmışsın.' },
        { text: 'Ardından geliştirme önerisi sunarız: Kaynakça bölümüne görsellerin adreslerini de eklersen çalışman daha güvenilir olur.' },
      ],
    },

    // SCENE 18 — Son Kontrol: Tasarım, Hareket ve Oran (knowledge-challenge)
    {
      id: 's5-18-son-kontrol-1',
      order: 17,
      title: 'Kısa Kontrol',
      subtitle: 'Tema, slayt geçişi ve köşe tutamacı',
      learningObjective: 'Tema, slayt geçişi ve köşe tutamacı kavramlarını pekiştirmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'pekiştirme',
      durationSec: 34,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Görsel ipuçları eşliğinde üç hızlı kontrol sorusu sorulur: renk-yazı tipini belirleyen tasarım (Tema), slayttan slayta geçiş (Slayt geçişi) ve görsel oranını koruyan tutamaç (Köşe tutamacı). Her soru için kısa düşünme molası sonrası doğru cevap görsel üzerinde açılır.',
      visualElements: [
        { id: 'quiz-visual', label: 'Görsel kontrol sahnesi', role: 'hero' },
        { id: 'answer-reveal', label: 'Doğru yanıt vurgusu', role: 'feedback' },
      ],
      animations: [
        { id: 'a18-1', target: 'quiz-visual', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Birinci görsel soru ve cevap.' },
        { id: 'a18-2', target: 'quiz-visual', type: 'move', startRatio: 0.35, endRatio: 0.68, description: 'İkinci görsel soru ve cevap.' },
        { id: 'a18-3', target: 'answer-reveal', type: 'highlight', startRatio: 0.68, endRatio: 1, description: 'Üçüncü görsel soru ve cevap.' },
      ],
      onScreenTexts: ['Tema', 'Slayt geçişi', 'Köşe tutamacı'],
      narrationScript:
        'Öğrendiklerimizi kısaca kontrol edelim. İlk soru: Slaytların arka planını, renklerini ve yazı tiplerini birlikte belirleyen tasarım hangisidir? Bir düşün. Doğru cevap Tema. İkinci soru: Bir slayttan diğerine geçerken gerçekleşen harekete ne denir? Düşün. Doğru cevap Slayt geçişi. Üçüncü soru: Bir görselin oranını koruyarak büyütmek için hangi tutamaç kullanılır? Düşün. Doğru cevap Köşe tutamacı.',
      narrationSegments: [
        { text: 'Öğrendiklerimizi kısaca kontrol edelim. İlk soru: Slaytların arka planını, renklerini ve yazı tiplerini birlikte belirleyen tasarım hangisidir?' },
        { text: 'Bir düşün.', pauseAfterSec: 2.2 },
        { text: 'Doğru cevap Tema.' },
        { text: 'İkinci soru: Bir slayttan diğerine geçerken gerçekleşen harekete ne denir?' },
        { text: 'Düşün.', pauseAfterSec: 2.2 },
        { text: 'Doğru cevap Slayt geçişi.' },
        { text: 'Üçüncü soru: Bir görselin oranını koruyarak büyütmek için hangi tutamaç kullanılır?' },
        { text: 'Düşün.', pauseAfterSec: 2.2 },
        { text: 'Doğru cevap Köşe tutamacı.' },
      ],
    },

    // SCENE 19 — Son Kontrol: PDF, Etik ve Kapanış (spatial-transformation)
    {
      id: 's5-19-son-kontrol-2',
      order: 18,
      title: 'Format, Etik ve Ana Fikir',
      subtitle: 'PDF, kaynakça ve etkili sunum',
      learningObjective: 'PDF formatını, lisans-kaynak kontrolünü ve etkili sunumun özünü pekiştirmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'kapanis',
      durationSec: 29,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dördüncü soru olarak sabit çıktı ve animasyonsuz format (PDF) görsel olarak doğrulanır; beşinci soru olarak lisans ve kaynakça kontrolü onaylanır. Son adımda tüm sunum temiz, düzenli bir dijital ürün olarak kapanır.',
      visualElements: [
        { id: 'final-checks', label: 'PDF ve telif kontrolü', role: 'comparison' },
        { id: 'final-product', label: 'Tamamlanan sunum dosyası', role: 'output' },
      ],
      animations: [
        { id: 'a19-1', target: 'final-checks', type: 'compare', startRatio: 0, endRatio: 0.62, description: 'PDF ve kaynakça kontrolü doğrulanır.' },
        { id: 'a19-2', target: 'final-product', type: 'transform', startRatio: 0.62, endRatio: 1, description: 'Nitelikli sunum kapanış görseli belirir.' },
      ],
      onScreenTexts: ['PDF', 'Lisans ve kaynakça', 'Açık ve anlaşılır'],
      narrationScript:
        'İki kısa kontrol daha yapalım. Animasyonların çalışmadığı ve sayfa düzeninin sabit kaldığı çıktı formatı hangisidir? Evet, PDF. Başkasına ait bir görseli kullanırken ne yapmalıyız? Lisans ve kullanım koşullarını kontrol etmeli, kaynak bilgisini belirtmeliyiz. Unutma: En iyi sunum, gereksiz süslemelerden uzak, bilgiyi doğru ve anlaşılır biçimde aktaran sunumdur.',
      narrationSegments: [
        { text: 'İki kısa kontrol daha yapalım. Animasyonların çalışmadığı ve sayfa düzeninin sabit kaldığı çıktı formatı hangisidir?', pauseAfterSec: 1.8 },
        { text: 'Evet, PDF.' },
        { text: 'Başkasına ait bir görseli kullanırken ne yapmalıyız?', pauseAfterSec: 1.8 },
        { text: 'Lisans ve kullanım koşullarını kontrol etmeli, kaynak bilgisini belirtmeliyiz.' },
        { text: 'Unutma: En iyi sunum, gereksiz süslemelerden uzak, bilgiyi doğru ve anlaşılır biçimde aktaran sunumdur.' },
      ],
    },
  ],
};
