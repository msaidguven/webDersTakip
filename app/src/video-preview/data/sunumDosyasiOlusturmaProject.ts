import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım • 14. Hafta';

export const sunumDosyasiOlusturmaProject: PreviewLessonProject = {
  id: 'preview-sunum-dosyasi-olusturma',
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
    // SCENE 00 — Ortak LessonIntroScene (Zorunlu)
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Sunum Dosyası Oluşturma',
      subtitle: '5. Sınıf | Bilişim Teknolojileri ve Yazılım',
      learningObjective:
        'Konu başlığını, üç öğrenme hedefini ve hikâyeye kötü hazırlanmış bir sunum problemiyle başlanacağını görmek.',
      curriculumOutcome: 'BTY.5.2-7',
      phase: 'giris',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: '5. Sınıf • Bilişim Teknolojileri ve Yazılım',
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Standart ders giriş sahnesi: konu başlığı, üç öğrenme hedefi ve başlangıç noktası olarak kötü hazırlanmış sunum problemi.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a0-1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Başlık belirir.' },
        { id: 'a0-2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Hedefler gösterilir.' },
        { id: 'a0-3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı vurgulanır.' },
      ],
      onScreenTexts: [
        'SUNUM DOSYASI OLUŞTURMA',
        '5. Sınıf | Bilişim Teknolojileri ve Yazılım',
        'Bu Derste Neler Öğreneceğiz?',
      ],
      narrationScript:
        'Arkadaşların için bir sunum hazırladın. Ama ekrana baktığında bir şeylerin yanlış olduğunu fark ettin. Yazılar okunmuyor, görseller birbirine girmiş, her şey hareket ediyor! Peki, gerçekten etkileyici bir sunum nasıl hazırlanır? Gel, Çevremizi Koruyalım sunumunu sıfırdan birlikte tasarlayalım.',
    },

    // SCENE 01 — Kötü Sunum Problemi
    {
      id: 'scene-01-kotu-sunum-problemi',
      order: 1,
      title: 'Kötü Sunum Problemi',
      subtitle: 'Tasarım ve planlama olmadan neler olur?',
      learningObjective: 'İyi bir sunumun rastgele yazı ve resim eklemekten ibaret olmadığını fark etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'merak-uyandirma',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#d97706',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Tam ekran kötü sunum canlandırması: renkler düzensiz değişir, yazılar üst üste biner, ağaç görseli slayt dışına taşar ve gereksiz animasyonlar aynı anda çalışır. Ardından görüntü donar ve soru belirir.',
      visualElements: [
        { id: 'bad-slide', label: 'Karmaşık sunum tuvali', role: 'hero' },
        { id: 'confused-student', label: 'Şaşıran öğrenci', role: 'supporting' },
        { id: 'freeze-question', label: 'Düşünme sorusu', role: 'concept' },
      ],
      animations: [
        { id: 'a1-1', target: 'bad-slide', type: 'move', startRatio: 0, endRatio: 0.55, description: 'Renk, yazı ve görseller düzensiz hareket eder.' },
        { id: 'a1-2', target: 'freeze-question', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Görüntü donar ve nasıl düzeltiriz sorusu belirir.' },
      ],
      onScreenTexts: ['Her şey karışmış!', 'Bu karışıklığı nasıl düzeltebiliriz?'],
      narrationScript:
        'İşte başlangıçtaki o karışık sunum! Farklı renkler, uyumsuz yazı tipleri ve kenardan taşan görseller bir arada. Bir sunum hazırlamak yalnızca slaytlara yazı ve resim eklemek değildir. Peki, bu karışıklığı nasıl düzeltebiliriz?',
    },

    // SCENE 02 — Sunum ve Sunum Dosyası
    {
      id: 'scene-02-sunum-ve-dosya',
      order: 2,
      title: 'Sunum ve Sunum Dosyası',
      subtitle: 'Anlatım süreci ile dijital belge farkı',
      learningObjective: 'Sunum ve sunum dosyası kavramlarını birbirinden ayırt edebilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Split-screen karşılaştırma: solda sınıfta arkadaşlarına anlatım yapan öğrenci ve sırayla değişen slaytlar; sağda bilgisayarda kayıtlı dijital sunum dosyası.',
      visualElements: [
        { id: 'live-presentation', label: 'Sınıf içi anlatım', role: 'comparison' },
        { id: 'digital-file', label: 'Dijital dosya belgesi', role: 'comparison' },
      ],
      animations: [
        { id: 'a2-1', target: 'live-presentation', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Öğrenci konuşurken slaytlar değişir.' },
        { id: 'a2-2', target: 'digital-file', type: 'reveal', startRatio: 0.45, endRatio: 0.85, description: 'Dijital belge ayrışır.' },
        { id: 'a2-3', target: 'live-presentation', type: 'compare', startRatio: 0.85, endRatio: 1, description: 'Bağlantı çizgisi oluşur.' },
      ],
      onScreenTexts: ['SUNUM = Anlatım', 'SUNUM DOSYASI = Dijital belge'],
      narrationScript:
        'Bir konuyu başkalarına anlatmak için hazırladığımız slayt ve görsellerin bütününe sunum denir. Bu çalışmanın bilgisayarda kayıtlı hâline ise sunum dosyası adı verilir. Yani sunum, anlatım sürecidir; sunum dosyası ise bu çalışmanın dijital belgesidir.',
    },

    // SCENE 03 — Amaç ve Hedef Kitle
    {
      id: 'scene-03-amac-ve-hedef-kitle',
      order: 3,
      title: 'Amaç ve Hedef Kitle',
      subtitle: 'Kime anlatıyorsak tasarım ona göre değişir',
      learningObjective: 'Amaç ve hedef kitle analizinin sunumun dilini ve görsellerini nasıl etkilediğini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Aynı çevre konusunun 5. sınıf öğrencileri ve okul müdürü için iki ayrı slaytta nasıl farklılaştığını canlı gösteren split-screen karşılaştırma.',
      visualElements: [
        { id: 'student-slide', label: '5. sınıf öğrencileri için slayt', role: 'comparison' },
        { id: 'principal-slide', label: 'Okul müdürü için slayt', role: 'comparison' },
      ],
      animations: [
        { id: 'a3-1', target: 'student-slide', type: 'transform', startRatio: 0.25, endRatio: 0.65, description: 'Öğrenci slaytında kısa dil ve renkli çizimler belirir.' },
        { id: 'a3-2', target: 'principal-slide', type: 'transform', startRatio: 0.55, endRatio: 0.95, description: 'Müdür slaytında resmî dil ve açıklayıcı şema belirir.' },
      ],
      onScreenTexts: ['Önce hedef kitleni tanı.', '5. Sınıf Öğrencileri', 'Okul Müdürü'],
      narrationScript:
        'Bir sunuma başlamadan önce konumuzu, amacımızı ve kime anlatacağımızı belirlemeliyiz. Çünkü beşinci sınıf arkadaşlarımıza hazırladığımız sunum ile okul müdürüne hazırladığımız sunum aynı olmayabilir. Hedef kitle değiştikçe kullandığımız dil ve görseller de değişir.',
    },

    // SCENE 04 — İçerik Taslağı ve Beş Temel Bölüm
    {
      id: 'scene-04-icerik-taslagi-bes-bolum',
      order: 4,
      title: 'İçerik Taslağı ve Beş Temel Bölüm',
      subtitle: 'Önce planla, sonra slaytları oluştur',
      learningObjective: 'Sunumun başlık, giriş, gelişme, özet ve kaynakça bölümlerini planlı bir akışta sıralamak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Plan kâğıdı üzerine yazılan beş bölümün (Başlık, Giriş, Gelişme, Özet, Kaynakça) sırayla küçük slayt kartlarına dönüşerek ilerleme çizgisini doldurması.',
      visualElements: [
        { id: 'outline-paper', label: 'Plan kâğıdı', role: 'source' },
        { id: 'five-thumbs', label: 'Beş slayt küçük resmi', role: 'hero' },
      ],
      animations: [
        { id: 'a4-1', target: 'outline-paper', type: 'draw', startRatio: 0, endRatio: 0.35, description: 'Taslak maddeleri yazılır.' },
        { id: 'a4-2', target: 'five-thumbs', type: 'slide-in', startRatio: 0.35, endRatio: 1, description: 'Beş slayt soldan sağa dizilir.' },
      ],
      onScreenTexts: ['Önce planla, sonra oluştur.', 'Başlık • Giriş • Gelişme • Özet • Kaynakça'],
      narrationScript:
        'Slaytları hazırlamadan önce bir içerik taslağı oluşturmak işimizi kolaylaştırır. Böylece hangi bilgiyi nerede anlatacağımızı biliriz. Nitelikli bir sunum genellikle beş temel bölümden oluşur: Başlık, giriş, gelişme, özet ve kaynakça.',
    },

    // SCENE 05 — Şablon ve Tema Farkı
    {
      id: 'scene-05-sablon-ve-tema',
      order: 5,
      title: 'Şablon ve Tema Farkı',
      subtitle: 'Yerleşim düzeni ile genel görünüm',
      learningObjective: 'Şablon ve tema kavramlarını birbirine karıştırmadan ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7c3aed',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Canlı sunum penceresinde şablon seçildiğinde başlık ve içerik kutularının yeri değişir; tema seçildiğinde arka plan, renk ve yazı tipleri güncellenir.',
      visualElements: [
        { id: 'template-panel', label: 'Şablon yerleşim değişikliği', role: 'comparison' },
        { id: 'theme-panel', label: 'Tema renk ve yazı güncellemesi', role: 'comparison' },
      ],
      animations: [
        { id: 'a5-1', target: 'template-panel', type: 'transform', startRatio: 0, endRatio: 0.5, description: 'Kutuların yeri değişir.' },
        { id: 'a5-2', target: 'theme-panel', type: 'transform', startRatio: 0.5, endRatio: 1, description: 'Renk ve yazı tipi güncellenir.' },
      ],
      onScreenTexts: ['ŞABLON = Yerleşim', 'TEMA = Genel görünüm'],
      narrationScript:
        'Şablon, önceden hazırlanmış slayt düzenidir. Tema ise arka plan renklerini ve yazı tiplerini belirleyen genel tasarımdır. Şablon slaytların yerleşimini, tema ise sunumun genel görünümünü düzenler.',
    },

    // SCENE 06 — Doğru Tema ve Renk Kontrastı
    {
      id: 'scene-06-renk-kontrasti',
      order: 6,
      title: 'Doğru Tema ve Renk Kontrastı',
      subtitle: 'Yüksek karşıtlık, kolay okuma',
      learningObjective: 'Renk karşıtlığının okunabilirliğe ve tema tutarlılığının görsel bütünlüğe etkisini anlamak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Split-screen görsel deney: solda açık sarı zemin üzerinde okunması zor beyaz yazı ve gözünü kısan öğrenci; sağda koyu lacivert zemin üzerinde net beyaz yazı ve tema tutarlılığı göstergesi.',
      visualElements: [
        { id: 'low-contrast', label: 'Açık sarı + beyaz yazı', role: 'warning' },
        { id: 'high-contrast', label: 'Lacivert + beyaz yazı', role: 'hero' },
      ],
      animations: [
        { id: 'a6-1', target: 'low-contrast', type: 'highlight', startRatio: 0.1, endRatio: 0.45, description: 'Okuması zor metin vurgulanır.' },
        { id: 'a6-2', target: 'high-contrast', type: 'reveal', startRatio: 0.45, endRatio: 0.85, description: 'Yüksek kontrastlı slayt netleşir.' },
      ],
      onScreenTexts: ['Yüksek karşıtlık, kolay okuma.', 'Tutarlı tema = Bütünlük'],
      narrationScript:
        'Bir sunumda yazı ile arka plan arasında yeterli renk karşıtlığı olmalıdır. Sarı zemin üzerindeki beyaz yazıyı okumak zordur. Koyu lacivert zemin üzerindeki beyaz yazı ise çok daha kolay fark edilir. Ayrıca sunum boyunca aynı temayı korumak görsel bütünlük sağlar.',
    },

    // SCENE 07 — Metin Kutusu, Punto ve Yazı Tipi
    {
      id: 'scene-07-metin-kutusu-punto',
      order: 7,
      title: 'Metin Kutusu, Punto ve Yazı Tipi',
      subtitle: 'Başlık en az 32 pt, içerik yaklaşık 24 pt',
      learningObjective: 'Ekle menüsünden metin kutusu ekleyip uygun punto ve en fazla iki yazı tipi seçmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Canlı tasarım simülasyonunda imleç Ekle menüsünden Metin Kutusu seçer; başlık 32 pt ve içerik 24 pt olarak ayarlanır, Arial ve Verdana örnekleri gösterilir.',
      visualElements: [
        { id: 'app-window', label: 'Sunum düzenleme penceresi', role: 'hero' },
        { id: 'cursor', label: 'Fare imleci', role: 'tool' },
        { id: 'font-badge', label: 'Punto ve yazı tipi göstergesi', role: 'annotation' },
      ],
      animations: [
        { id: 'a7-1', target: 'cursor', type: 'move', startRatio: 0, endRatio: 0.3, description: 'İmleç Ekle > Metin Kutusu seçer.' },
        { id: 'a7-2', target: 'font-badge', type: 'transform', startRatio: 0.3, endRatio: 0.75, description: 'Başlık 32 pt, içerik 24 pt olur.' },
        { id: 'a7-3', target: 'app-window', type: 'compare', startRatio: 0.75, endRatio: 1, description: 'Üçüncü yazı tipi geri alınır.' },
      ],
      onScreenTexts: ['Başlık: En az 32 punto', 'İçerik: Yaklaşık 24 punto', 'En fazla 2 yazı tipi'],
      narrationScript:
        'Slayta yazı eklemek için Ekle menüsündeki Metin Kutusu aracını kullanabiliriz. Başlıklar en az 32 punto, içerik metinleri ise yaklaşık 24 punto olmalıdır. Böylece yazılar uzaktan da rahat okunur. Sunum boyunca en fazla iki farklı yazı tipi kullanmak yeterlidir.',
    },

    // SCENE 08 — Yazım Denetimi
    {
      id: 'scene-08-yazim-denetimi',
      order: 8,
      title: 'Yazım Denetimi',
      subtitle: 'Kontrol et, düzelt, tekrar oku',
      learningObjective: 'Otomatik yazım denetiminin yanında Türkçe karakter ve gözle kontrolün önemini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Slaytta "Dogayı korumak hepimizin gorevidir." cümlesindeki hatalar kırmızı çizgiyle işaretlenir, otomatik düzeltme uygulanır ve büyüteçle gözle son kontrol yapılır.',
      visualElements: [
        { id: 'spell-window', label: 'Yazım denetimi aracı', role: 'hero' },
        { id: 'eye-check', label: 'Gözle son kontrol', role: 'feedback' },
      ],
      animations: [
        { id: 'a8-1', target: 'spell-window', type: 'scan', startRatio: 0.1, endRatio: 0.55, description: 'Hatalı kelimeler bulunur ve düzeltilir.' },
        { id: 'a8-2', target: 'eye-check', type: 'highlight', startRatio: 0.55, endRatio: 1, description: 'Türkçe karakterler gözle kontrol edilir.' },
      ],
      onScreenTexts: ['Kontrol et, düzelt, tekrar oku.', 'Doğayı korumak hepimizin görevidir.'],
      narrationScript:
        'Sunum tamamlandığında yazım denetimi aracını çalıştırmalıyız. Böylece yazım hatalarını fark edebiliriz. Ancak yalnızca otomatik denetime güvenmemeliyiz. Metinleri kendimiz de dikkatlice kontrol etmeliyiz.',
    },

    // SCENE 09 — Görsel ve Çoklu Ortam Kullanımı
    {
      id: 'scene-09-gorsel-coklu-ortam',
      order: 9,
      title: 'Görsel ve Çoklu Ortam Kullanımı',
      subtitle: 'Görsel, şekil, tablo ve medya',
      learningObjective: 'Fotoğraf, şekil, tablo, ses ve videonun sunumdaki işlevlerini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'arac-turleri',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ekle menüsünden slayt tuvaline sırasıyla fotoğraf, şekil grubu, örnek tablo ve ses-video simgeleri gelir; sahne her adımda temiz kalarak tek odağa sahiptir.',
      visualElements: [
        { id: 'media-canvas', label: 'Sunum tuvali', role: 'hero' },
        { id: 'insert-menu', label: 'Ekle menüsü', role: 'tool' },
      ],
      animations: [
        { id: 'a9-1', target: 'media-canvas', type: 'slide-in', startRatio: 0.1, endRatio: 0.4, description: 'Fotoğraf slayta sürüklenir.' },
        { id: 'a9-2', target: 'media-canvas', type: 'transform', startRatio: 0.4, endRatio: 0.72, description: 'Şekil ve tablo örnekleri gösterilir.' },
        { id: 'a9-3', target: 'media-canvas', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Ses ve video simgeleri belirir.' },
      ],
      onScreenTexts: ['Görsel, şekil, tablo ve medya.'],
      narrationScript:
        'Sunumumuzu desteklemek için fotoğraf, şekil, tablo, ses ve videolardan yararlanabiliriz. Fotoğraflar konuyu görselleştirir, şekiller bilgileri gruplandırır, tablolar ise sayısal bilgileri düzenli biçimde sunmamızı sağlar.',
    },

    // SCENE 10 — Hizalama ve Düzen
    {
      id: 'scene-10-hizalama-ve-duzen',
      order: 10,
      title: 'Hizalama ve Düzen',
      subtitle: 'Dengeli yerleşim, temiz tasarım',
      learningObjective: 'Hizalama kılavuzlarıyla nesneleri düzenli konumlandırmayı öğrenmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Önce dağınık, kenardan taşan ve yazının üstünü kapatan görsel ile metin kutuları; hizalama kılavuzları açılınca aynı çizgiye oturup temiz bir düzene dönüşür.',
      visualElements: [
        { id: 'align-guides', label: 'Hizalama kılavuzları', role: 'diagram' },
        { id: 'slide-items', label: 'Metin ve görsel kutuları', role: 'hero' },
      ],
      animations: [
        { id: 'a10-1', target: 'align-guides', type: 'draw', startRatio: 0.25, endRatio: 0.55, description: 'Hizalama çizgileri görünür.' },
        { id: 'a10-2', target: 'slide-items', type: 'move', startRatio: 0.45, endRatio: 0.9, description: 'Öğeler düzgün hizalanır.' },
      ],
      onScreenTexts: ['Dengeli yerleşim, temiz tasarım.'],
      narrationScript:
        'Görselleri ve metinleri slayda rastgele yerleştirmemeliyiz. Hizalama araçları sayesinde ögeleri düzenli bir şekilde konumlandırabiliriz. Görseller slayt kenarından taşmamalı ve yazıların üzerini kapatmamalıdır.',
    },

    // SCENE 11 — En-Boy Oranı ve Boyutlandırma
    {
      id: 'scene-11-en-boy-orani',
      order: 11,
      title: 'En-Boy Oranı ve Boyutlandırma',
      subtitle: 'Köşe tutamacından orantılı büyüt',
      learningObjective: 'Görsellerin genişlik ve yükseklik dengesini koruyarak boyutlandırma yapmak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#ea580c',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ağaç görseli önce yan kenar tutamacından çekilip yatay sündürülür, geri alınır, ardından köşe tutamacından orantılı büyütülerek iki sonuç karşılaştırılır.',
      visualElements: [
        { id: 'tree-photo', label: 'Ağaç görseli', role: 'hero' },
        { id: 'resize-handles', label: 'Kenar ve köşe tutamaçları', role: 'tool' },
        { id: 'cursor', label: 'Fare imleci', role: 'tool' },
      ],
      animations: [
        { id: 'a11-1', target: 'tree-photo', type: 'transform', startRatio: 0.15, endRatio: 0.5, description: 'Yan kenardan sündürülür.' },
        { id: 'a11-2', target: 'tree-photo', type: 'transform', startRatio: 0.5, endRatio: 0.9, description: 'Köşeden orantılı büyütülür.' },
      ],
      onScreenTexts: ['Yan kenar: Şekil bozulur.', 'Köşe: Oran korunur.'],
      narrationScript:
        'Görselleri büyütüp küçültürken en-boy oranını korumalıyız. Kenar tutamaçlarından çekmek görseli sündürebilir. Köşe tutamaçlarını kullanmak ise genişlik ve yükseklik dengesini koruyarak görselin doğal görünmesini sağlar.',
    },

    // SCENE 12 — Geçiş ve Animasyon Farkı
    {
      id: 'scene-12-gecis-ve-animasyon',
      order: 12,
      title: 'Geçiş ve Animasyon Farkı',
      subtitle: 'Slaytlar arası vs nesne hareketi',
      learningObjective: 'Geçiş ile animasyon kavramlarını net biçimde ayırt etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Split-screen hareketli karşılaştırma: solda birinci slayt kayarak ikinci slayta dönüşür; sağda slayt sabit kalırken içindeki başlık ve ağaç şekli yumuşakça belirir.',
      visualElements: [
        { id: 'slide-transition', label: 'Slaytlar arası geçiş', role: 'comparison' },
        { id: 'object-anim', label: 'Nesne animasyonu', role: 'comparison' },
      ],
      animations: [
        { id: 'a12-1', target: 'slide-transition', type: 'move', startRatio: 0.1, endRatio: 0.55, description: 'İki slayt arası geçiş.' },
        { id: 'a12-2', target: 'object-anim', type: 'slide-in', startRatio: 0.45, endRatio: 0.95, description: 'Metin ve şekil hareketi.' },
      ],
      onScreenTexts: ['GEÇİŞ = Slaytlar arası', 'ANİMASYON = Nesne hareketi'],
      narrationScript:
        'Bir slayttan diğerine geçerken gerçekleşen harekete geçiş denir. Slaytın içindeki yazı, resim veya şekillere uygulanan hareketlere ise animasyon denir. Yani geçiş sayfalar arasında, animasyon ise sayfanın içindeki nesnelerde gerçekleşir.',
    },

    // SCENE 13 — Ölçülü Efekt Kullanımı
    {
      id: 'scene-13-olculu-efekt',
      order: 13,
      title: 'Ölçülü Efekt Kullanımı',
      subtitle: 'Az efekt, daha güçlü anlatım',
      learningObjective: 'Aşırı animasyonun dikkati dağıttığını, sade ve sıralı efektin anlaşılırlığı artırdığını kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'yanilgi-giderme',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#dc2626',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda sürekli dönen ve zıplayan aşırı hareketli öğeler; sağda maddelerin konuşmacı anlattıkça sırayla ve sakince belirdiği düzenli slayt.',
      visualElements: [
        { id: 'noisy-slide', label: 'Aşırı efektli slayt', role: 'warning' },
        { id: 'calm-slide', label: 'Ölçülü animasyonlu slayt', role: 'hero' },
      ],
      animations: [
        { id: 'a13-1', target: 'noisy-slide', type: 'move', startRatio: 0, endRatio: 0.5, description: 'Karmaşık hareketler.' },
        { id: 'a13-2', target: 'calm-slide', type: 'reveal', startRatio: 0.45, endRatio: 0.95, description: 'Maddeler sırayla gelir.' },
      ],
      onScreenTexts: ['Az efekt, daha güçlü anlatım.'],
      narrationScript:
        'Çok fazla animasyon kullanmak sunumu daha kaliteli yapmaz. Sürekli hareket eden yazılar izleyicinin dikkatini dağıtabilir. Efektleri süsleme amacıyla değil, önemli bilgileri vurgulamak için kullanmalıyız.',
    },

    // SCENE 14 — Telif Hakkı ve Dijital Etik
    {
      id: 'scene-14-telif-hakki-etik',
      order: 14,
      title: 'Telif Hakkı ve Dijital Etik',
      subtitle: 'Her görsel serbestçe kullanılamaz',
      learningObjective:
        'Telif hakkı, Creative Commons lisans koşulları, kamu malı ve kişisel fotoğraf ayrımını doğru karar vererek uygulamak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'etik-guvenlik',
      durationSec: 29,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0f766e',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Üç görsel seçeneği arasından öğrenci lisans durumunu kontrol eder: uygun Creative Commons lisanslı görsel ve kamu malı eser onaylanır; kullanım izni bilinmeyen görsel uyarıyla reddedilir.',
      visualElements: [
        { id: 'option-cc', label: 'Lisanslı görsel', role: 'source' },
        { id: 'option-public', label: 'Kamu malı görsel', role: 'source' },
        { id: 'option-unknown', label: 'İzinsiz bilinmeyen görsel', role: 'warning' },
      ],
      animations: [
        { id: 'a14-1', target: 'option-cc', type: 'highlight', startRatio: 0.2, endRatio: 0.5, description: 'Lisans şartları kontrol edilir.' },
        { id: 'a14-2', target: 'option-unknown', type: 'highlight', startRatio: 0.55, endRatio: 0.9, description: 'Bilinmeyen görsel uyarılır.' },
      ],
      onScreenTexts: ['Her görsel serbestçe kullanılamaz.', 'Lisans şartlarını mutlaka kontrol et.'],
      narrationScript:
        'İnternette gördüğümüz her görseli istediğimiz gibi kullanamayız. Bir eseri oluşturan kişinin o eser üzerindeki haklarına telif hakkı denir. Sunum hazırlarken görselin kullanım koşullarını kontrol etmeliyiz. Creative Commons lisanslarının farklı şartları olabileceğini unutma. Uygun lisansa sahip içerikleri, kamu malı eserleri veya kendi çektiğimiz fotoğrafları tercih edebiliriz.',
    },

    // SCENE 15 — Kaynakça Slaydı
    {
      id: 'scene-15-kaynakca-slaydi',
      order: 15,
      title: 'Kaynakça Slaydı',
      subtitle: 'Kaynakça: Emeğe saygı',
      learningObjective: 'Kullanılan bilgi ve görsellerin kaynaklarının son slaytta nasıl belirtileceğini görmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sunumun son slaydı olan Kaynakça açılır; kitap, internet sayfası ve görsel kaynak bilgileri (örnek kaynak bilgisi olarak işaretli) bağlantı çizgisiyle yerleşir.',
      visualElements: [
        { id: 'bib-slide', label: 'Kaynakça slaydı', role: 'hero' },
        { id: 'source-link', label: 'Görsel kaynak bağlantısı', role: 'diagram' },
      ],
      animations: [
        { id: 'a15-1', target: 'bib-slide', type: 'slide-in', startRatio: 0.1, endRatio: 0.6, description: 'Kaynak satırları yerleşir.' },
        { id: 'a15-2', target: 'source-link', type: 'draw', startRatio: 0.6, endRatio: 1, description: 'Görsel kaynakça listesine bağlanır.' },
      ],
      onScreenTexts: ['Kaynakça: Emeğe saygı.', 'Örnek kaynak bilgisi'],
      narrationScript:
        'Sunumda kullandığımız bilgi ve görsellerin kaynaklarını belirtmeliyiz. Bunun için en son slayta kaynakça ekleriz. Kaynak göstermek, yararlandığımız bilgilerin izlenebilmesini sağlar ve başkalarının emeğine saygı duyduğumuzu gösterir.',
    },

    // SCENE 16 — Dosya Formatları
    {
      id: 'scene-16-dosya-formatlari',
      order: 16,
      title: 'Dosya Formatları',
      subtitle: '.PPTX, .ODP ve .PDF karşılaştırması',
      learningObjective: 'Düzenlenebilir (.PPTX, .ODP) ve sabit belge (.PDF) formatlarını amaca göre seçmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Dosya kaydet penceresinde cevremizi-koruyalim adı altında üç format dönüşümü canlanır: PPTX ve ODP düzenlenebilir kalırken PDF sabit sayfalara dönüşür ve animasyonlar çalışmaz.',
      visualElements: [
        { id: 'pptx-card', label: 'PPTX düzenlenebilir', role: 'comparison' },
        { id: 'odp-card', label: 'ODP açık belge', role: 'comparison' },
        { id: 'pdf-card', label: 'PDF sabit belge', role: 'comparison' },
      ],
      animations: [
        { id: 'a16-1', target: 'pptx-card', type: 'transform', startRatio: 0.1, endRatio: 0.45, description: 'PPTX ve ODP düzenlenebilir.' },
        { id: 'a16-2', target: 'pdf-card', type: 'transform', startRatio: 0.5, endRatio: 0.9, description: 'PDF sabit sayfaya dönüşür.' },
      ],
      onScreenTexts: ['.PPTX – Düzenlenebilir', '.ODP – Düzenlenebilir', '.PDF – Sabit belge'],
      narrationScript:
        'Sunumumuzu düzenlenebilir olarak saklamak istiyorsak PPTX veya açık belge biçimi olan ODP uzantısını kullanabiliriz. Sunumu başka bilgisayarlarda düzeni bozulmadan görüntülemek ya da yazdırmak istiyorsak PDF tercih edebiliriz. Ancak PDF biçiminde sunum animasyonları çalışmaz ve içerik normal sunum dosyası gibi düzenlenemez.',
    },

    // SCENE 17 — Kaydetme ve Yedekleme
    {
      id: 'scene-17-kaydetme-ve-yedekleme',
      order: 17,
      title: 'Kaydetme ve Yedekleme',
      subtitle: 'Anlamlı isim ver, yedekle',
      learningObjective: 'Anlamlı dosya isimlendirmesi ve yedekleme alışkanlığı kazanmak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Anlamsız "sunumsonson2" dosya adı düzenlenerek "cevremizi-koruyalim.pptx" yapılır, kayıt konumu seçilir ve ikinci konuma yedek kopya oluşturulur.',
      visualElements: [
        { id: 'rename-box', label: 'Dosya adı düzenleme', role: 'tool' },
        { id: 'backup-copy', label: 'Yedek kopya bağlantısı', role: 'process' },
      ],
      animations: [
        { id: 'a17-1', target: 'rename-box', type: 'transform', startRatio: 0.1, endRatio: 0.5, description: 'Anlamlı isim yazılır.' },
        { id: 'a17-2', target: 'backup-copy', type: 'travel', startRatio: 0.5, endRatio: 1, description: 'Yedek kopya oluşturulur.' },
      ],
      onScreenTexts: ['Anlamlı isim ver, yedekle.', 'cevremizi-koruyalim.pptx'],
      narrationScript:
        'Dosyalarımıza içeriğini anlatan anlamlı isimler vermeliyiz. Önemli çalışmalarımızı kaybetmemek için yedek kopyalarını da saklamalıyız. Böylece bir sorun yaşandığında çalışmamızı yeniden kullanabiliriz.',
    },

    // SCENE 18 — Sunumun Değerlendirilmesi
    {
      id: 'scene-18-sunumun-degerlendirilmesi',
      order: 18,
      title: 'Sunumun Değerlendirilmesi',
      subtitle: 'Kontrol etmeden teslim etme',
      learningObjective: 'Hazırlanan sunum dosyasını belirlenen 8 ölçüt açısından kontrol edip geliştirmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'degerlendirme',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Hazırlanan çevre sunumunun yanında 8 maddelik dijital kontrol listesi sırayla işaretlenir; bir eksik nokta tespit edilip düzeltilerek yeniden onaylanır.',
      visualElements: [
        { id: 'final-preview', label: 'Çevre sunumu önizlemesi', role: 'hero' },
        { id: 'checklist', label: '8 ölçüt kontrol listesi', role: 'diagram' },
      ],
      animations: [
        { id: 'a18-1', target: 'checklist', type: 'draw', startRatio: 0.05, endRatio: 0.85, description: 'Ölçütler sırayla kontrol edilir.' },
        { id: 'a18-2', target: 'final-preview', type: 'highlight', startRatio: 0.6, endRatio: 1, description: 'Eksik alan düzeltilir.' },
      ],
      onScreenTexts: ['Kontrol etmeden teslim etme.'],
      narrationScript:
        'Sunumumuzu bitirdiğimizde hemen teslim etmemeliyiz. Önce belirli ölçütlere göre kontrol etmeliyiz. İçerik konuya uygun mu, yazılar okunuyor mu, görseller dengeli mi, tema tutarlı mı, animasyonlar ölçülü mü, Türkçe karakterler doğru mu, kaynakça var mı, dosya formatı uygun mu? Bütün bu soruları cevaplayarak sunumumuzu geliştirebiliriz.',
    },

    // SCENE 19 — Yapıcı Geri Bildirim
    {
      id: 'scene-19-yapici-geri-bildirim',
      order: 19,
      title: 'Yapıcı Geri Bildirim',
      subtitle: 'Önce güçlü yönler, sonra öneriler',
      learningObjective: 'Kırıcı yorum ile yapıcı geri bildirim arasındaki farkı kavramak.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'tutumlarin-karsilastirilmasi',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İki öğrenci arasında konuşma balonu karşılaştırması: ilk yorumda motivasyon düşer, yapıcı geri bildirimde öğrenci gülümseyerek sunumunu geliştirir.',
      visualElements: [
        { id: 'bad-comment', label: 'Olumsuz yorum balonu', role: 'warning' },
        { id: 'good-comment', label: 'Yapıcı geri bildirim balonu', role: 'feedback' },
      ],
      animations: [
        { id: 'a19-1', target: 'bad-comment', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Olumsuz cümle görünür.' },
        { id: 'a19-2', target: 'good-comment', type: 'transform', startRatio: 0.45, endRatio: 1, description: 'Yapıcı öneriye dönüşür.' },
      ],
      onScreenTexts: ['Önce güçlü yönler, sonra öneriler.'],
      narrationScript:
        'Bir arkadaşımızın sunumunu değerlendirirken yalnızca hatalara odaklanmamalıyız. Önce başarılı yönlerini söylemeli, sonra geliştirebileceği noktaları nazikçe belirtmeliyiz. Buna yapıcı geri bildirim denir.',
    },

    // SCENE 20 — Etkileşimli Düşünme Sorusu
    {
      id: 'scene-20-etkilesimli-soru',
      order: 20,
      title: 'Sıra Sende!',
      subtitle: 'Düşün ve en doğru cevabı seç',
      learningObjective: 'Etkili bir sunumun temel amacının sade ve anlaşılır bilgi aktarmak olduğunu doğrulamak.',
      curriculumOutcome: 'BTY.5.2-7.a & BTY.5.2-7.b',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Aşırı efektli ve sade iki mini sunum ile üç seçenek gösterilir. 3-2-1 dairesel düşünme sayacı tamamlandıktan sonra doğru cevap B vurgulanır ve açıklanır.',
      visualElements: [
        { id: 'mini-compare', label: 'A ve B mini sunumları', role: 'comparison' },
        { id: 'choices', label: 'Üç seçenek kartı', role: 'concept' },
        { id: 'timer', label: '3-2-1 geri sayım', role: 'tool' },
      ],
      animations: [
        { id: 'a20-1', target: 'choices', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Soru ve seçenekler okunur.' },
        { id: 'a20-2', target: 'timer', type: 'pulse', startRatio: 0.45, endRatio: 0.65, description: '3-2-1 dairesel sayaç.' },
        { id: 'a20-3', target: 'choices', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Doğru cevap B açılır.' },
      ],
      onScreenTexts: [
        'Bir sunumun başarılı olmasını sağlayan şey hangisidir?',
        'A) Çok fazla efekt kullanmak.',
        'B) Bilgiyi sade ve anlaşılır anlatmak.',
        'C) Her yazıyı farklı renkte göstermek.',
      ],
      narrationScript:
        'Şimdi sıra sende! Bir sunumun başarılı olmasını sağlayan şey hangisidir? A, çok fazla efekt kullanmak. B, bilgiyi sade ve anlaşılır anlatmak. C, her yazıyı farklı renkte göstermek. Biraz düşün... Doğru cevap B! Bilgiyi sade ve anlaşılır anlatmak. Çünkü sunumun temel amacı izleyiciye bilgi aktarmaktır. Görseller ve efektler bu amaca yardımcı olmalıdır.',
      narrationSegments: [
        {
          text: 'Şimdi sıra sende! Bir sunumun başarılı olmasını sağlayan şey hangisidir? A, çok fazla efekt kullanmak. B, bilgiyi sade ve anlaşılır anlatmak. C, her yazıyı farklı renkte göstermek. Biraz düşün...',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B! Bilgiyi sade ve anlaşılır anlatmak. Çünkü sunumun temel amacı izleyiciye bilgi aktarmaktır. Görseller ve efektler bu amaca yardımcı olmalıdır.',
        },
      ],
    },

    // SCENE 21 — Genel Özet
    {
      id: 'scene-21-genel-ozet',
      order: 21,
      title: 'Genel Özet',
      subtitle: 'Planla. Tasarla. Kontrol et.',
      learningObjective: 'Sunum oluşturma ve değerlendirme sürecinin tüm adımlarını baştan sona birleştirmek.',
      curriculumOutcome: 'BTY.5.2-7',
      phase: 'butuncul-ozet',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Başlangıçtaki kötü sunum ile tüm adımlardan geçerek tamamlanmış profesyonel Çevremizi Koruyalım sunumunun yan yana öncesi-sonrası dönüşümü.',
      visualElements: [
        { id: 'before-slide', label: 'Başlangıçtaki kötü sunum', role: 'warning' },
        { id: 'after-slide', label: 'Tamamlanmış iyi sunum', role: 'hero' },
        { id: 'roadmap', label: '7 adımlık yolculuk', role: 'process' },
      ],
      animations: [
        { id: 'a21-1', target: 'roadmap', type: 'travel', startRatio: 0.1, endRatio: 0.75, description: 'Yedi süreç adımı ilerler.' },
        { id: 'a21-2', target: 'after-slide', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Öncesi ve sonrası karşılaştırılır.' },
      ],
      onScreenTexts: ['Planla. Tasarla. Kontrol et.'],
      narrationScript:
        'Artık etkili bir sunum hazırlamak için neler yapmamız gerektiğini biliyoruz. Önce hedefimizi ve dinleyicilerimizi belirleriz. İçerik taslağımızı hazırlarız. Uygun tema, okunabilir metin ve dengeli görseller kullanırız. Efektleri ölçülü seçer, telif haklarına dikkat eder, kaynakçamızı ekleriz. Son olarak dosyamızı uygun biçimde kaydedip değerlendiririz.',
    },
  ],
  chapters: [
    {
      id: 'ch-1-problem-ve-planlama',
      title: 'Problem ve Planlama',
      subtitle: 'Kötü sunum, kavram farkı, hedef kitle ve 5 bölüm',
      sceneIds: [
        'scene-00-giris-ve-hedefler',
        'scene-01-kotu-sunum-problemi',
        'scene-02-sunum-ve-dosya',
        'scene-03-amac-ve-hedef-kitle',
        'scene-04-icerik-taslagi-bes-bolum',
      ],
    },
    {
      id: 'ch-2-tasarim-ve-metin',
      title: 'Tasarım ve Metin',
      subtitle: 'Şablon, tema, renk kontrastı, punto ve yazım denetimi',
      sceneIds: [
        'scene-05-sablon-ve-tema',
        'scene-06-renk-kontrasti',
        'scene-07-metin-kutusu-punto',
        'scene-08-yazim-denetimi',
      ],
    },
    {
      id: 'ch-3-gorsel-ve-hareket',
      title: 'Görsel ve Hareket',
      subtitle: 'Çoklu ortam, hizalama, en-boy oranı, geçiş ve animasyon',
      sceneIds: [
        'scene-09-gorsel-coklu-ortam',
        'scene-10-hizalama-ve-duzen',
        'scene-11-en-boy-orani',
        'scene-12-gecis-ve-animasyon',
        'scene-13-olculu-efekt',
      ],
    },
    {
      id: 'ch-4-etik-kayit-degerlendirme',
      title: 'Etik, Kayıt ve Değerlendirme',
      subtitle: 'Telif, kaynakça, formatlar, yedekleme, kontrol ve özet',
      sceneIds: [
        'scene-14-telif-hakki-etik',
        'scene-15-kaynakca-slaydi',
        'scene-16-dosya-formatlari',
        'scene-17-kaydetme-ve-yedekleme',
        'scene-18-sunumun-degerlendirilmesi',
        'scene-19-yapici-geri-bildirim',
        'scene-20-etkilesimli-soru',
        'scene-21-genel-ozet',
      ],
    },
  ],
};
