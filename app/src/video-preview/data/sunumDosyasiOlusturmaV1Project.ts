import type { PreviewLessonProject } from '../types';

const STAGE_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '5. Sınıf • Bilişim Teknolojileri ve Yazılım • 14. Hafta';

export const sunumDosyasiOlusturmaV1Project: PreviewLessonProject = {
  id: 'preview-sunum-dosyasi-olusturma-v1',
  slug: 'sunum-dosyasi-olusturma-v1',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Dijital Ürün Tasarımı ve Geliştirme',
  topicTitle: 'Sunum Dosyası Oluşturma (v1 - Eski)',
  sourceRoute:
    'https://www.derstakip.net/5-sinif/bilisim-teknolojileri-ve-yazilim/dijital-urun-tasarimi-ve-gelistirme/sunum-dosyasi-olusturma',
  outcomes: [
    'BTY.5.2-7.a — Sunum dosyası oluşturur.',
    'BTY.5.2-7.b — Oluşturulan sunum dosyasını belirlenen ölçütler açısından değerlendirir.',
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Sunum Dosyası Oluşturma',
      subtitle: 'Neler öğreneceğiz ve nereden başlıyoruz?',
      learningObjective:
        'Dersin başlığını, temel öğrenme hedeflerini ve konuya hangi problemle başlanacağını görmek.',
      curriculumOutcome: 'BTY.5.2-7',
      phase: 'giris',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: 'Giriş • Ders Başlangıcı',
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ders başlığı, üç temel öğrenme hedefi ve başlangıç adımı yol haritası.',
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
        'Sunum Dosyası Oluşturma',
        'Bu Derste Neler Öğreneceğiz?',
        'Nereden Başlıyoruz?',
      ],
      narrationScript:
        'Merhaba! Bugünkü konumuz: Sunum Dosyası Oluşturma. Bu derste bir sunumu nasıl planlayıp tasarlayacağımızı, görsel ve hareketleri doğru kullanmayı, dosyayı kaydetmeyi ve değerlendirmeyi öğreneceğiz. Hazırsan, sınıfta yaşanan ilginç bir sunum anıyla başlayalım!',
    },
    {
      id: 'scene-01-neden-basarisiz',
      order: 1,
      title: 'Bir Sunum Neden Başarısız Olur?',
      subtitle: 'Problem durumu ve merak sorusu',
      learningObjective:
        'Aşırı renk, küçük yazı ve karmaşık efektlerin izleyicinin dikkatini dağıttığını fark etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'merak-uyandirma',
      durationSec: 28,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#d97706',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Sınıfta akıllı tahtada karmaşık bir çevre kirliliği sunumu yapan öğrenci ve anlamakta zorlanan izleyici. Kamera slayta yaklaşır ve düşünme sorusu belirir.',
      visualElements: [
        { id: 'smartboard', label: 'Akıllı tahtadaki karmaşık slayt', role: 'hero' },
        { id: 'presenter', label: 'Sunumu yapan öğrenci', role: 'supporting' },
        { id: 'question-overlay', label: 'Merak sorusu', role: 'concept' },
      ],
      animations: [
        { id: 'a1-1', target: 'smartboard', type: 'move', startRatio: 0, endRatio: 0.55, description: 'Karmaşık slayt ögeleri dikkat dağıtıcı biçimde hareket eder.' },
        { id: 'a1-2', target: 'smartboard', type: 'camera-zoom', startRatio: 0.55, endRatio: 0.78, description: 'Kamera slayta yaklaşır.' },
        { id: 'a1-3', target: 'question-overlay', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'Merak sorusu belirir.' },
      ],
      onScreenTexts: [
        'Bir sunumu güzel yapan şey gerçekten çok fazla görsel ve efekt midir?',
      ],
      narrationScript:
        'Bir arkadaşının hazırladığı sunumu izlediğini düşün. Ekranda sürekli değişen renkler, hareket eden yazılar ve birbirine karışan resimler var. Peki anlatılanları gerçekten anlayabiliyor musun? Yoksa bütün bu hareketler dikkatinizi mi dağıtıyor? İyi bir sunum hazırlamanın bir sırrı var. Gel, birlikte keşfedelim.',
      narrationSegments: [
        {
          text: 'Bir arkadaşının hazırladığı sunumu izlediğini düşün. Ekranda sürekli değişen renkler, hareket eden yazılar ve birbirine karışan resimler var. Peki anlatılanları gerçekten anlayabiliyor musun? Yoksa bütün bu hareketler dikkatinizi mi dağıtıyor?',
          pauseAfterSec: 2,
        },
        {
          text: 'İyi bir sunum hazırlamanın bir sırrı var. Gel, birlikte keşfedelim.',
        },
      ],
    },
    {
      id: 'scene-02-sunum-ve-dosya',
      order: 2,
      title: 'Sunum ve Sunum Dosyası Aynı Şey mi?',
      subtitle: 'Anlatım süreci ve dijital dosya farkı',
      learningObjective: 'Sunum ile sunum dosyası kavramlarını birbirinden ayırt edebilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İkiye bölünmüş sahnede sol tarafta sınıf önünde anlatım yapan öğrenci, sağ tarafta bilgisayarda kayıtlı slayt dosyası açılır.',
      visualElements: [
        { id: 'live-presentation', label: 'Canlı sunum anlatımı', role: 'comparison' },
        { id: 'digital-file', label: 'Bilgisayardaki sunum dosyası', role: 'comparison' },
      ],
      animations: [
        { id: 'a2-1', target: 'live-presentation', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Öğrenci anlatımı canlanır.' },
        { id: 'a2-2', target: 'digital-file', type: 'reveal', startRatio: 0.45, endRatio: 0.85, description: 'Dosya açılır ve slaytlar görünür.' },
        { id: 'a2-3', target: 'live-presentation', type: 'compare', startRatio: 0.85, endRatio: 1, description: 'İki kavram bağlantı okuyla birleşir.' },
      ],
      onScreenTexts: [
        'Sunum: Anlatımın bütünü',
        'Sunum dosyası: Bilgisayarda kayıtlı slaytlar',
      ],
      narrationScript:
        'Sunum, bir konuyu başkalarına anlatmak için hazırlanan slaytlar ve görsellerle gerçekleştirilen anlatımın bütünüdür. Sunum dosyası ise bu çalışmanın bilgisayarda kayıtlı olan dijital hâlidir. Yani biri anlatım sürecini, diğeri bilgisayardaki dosyayı ifade eder.',
    },
    {
      id: 'scene-03-plan-yap',
      order: 3,
      title: 'Sunuma Başlamadan Önce Plan Yap!',
      subtitle: 'Konu, amaç, hedef kitle ve içerik taslağı',
      learningObjective:
        'Sunum hazırlamadan önce konu, amaç ve hedef kitlenin belirlenmesi ile içerik taslağının önemini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Üç soru kartı (Ne anlatacağım?, Kime anlatacağım?, Amacım ne?), ardından kâğıt taslaktan dijital slaytlara dönüşüm ve iki hedef kitle karşılaştırması.',
      visualElements: [
        { id: 'plan-questions', label: 'Üç planlama sorusu', role: 'concept' },
        { id: 'audience-compare', label: 'Hedef kitle karşılaştırması', role: 'comparison' },
        { id: 'paper-outline', label: 'Kâğıt içerik taslağı', role: 'process' },
      ],
      animations: [
        { id: 'a3-1', target: 'plan-questions', type: 'reveal', startRatio: 0.05, endRatio: 0.4, description: 'Üç soru kartı sırayla açılır.' },
        { id: 'a3-2', target: 'audience-compare', type: 'compare', startRatio: 0.4, endRatio: 0.72, description: '5. sınıf ve okul müdürü farkı gösterilir.' },
        { id: 'a3-3', target: 'paper-outline', type: 'transform', startRatio: 0.72, endRatio: 1, description: 'Taslak dijital slaytlara dönüşür.' },
      ],
      onScreenTexts: [
        'Ne anlatacağım?',
        'Kime anlatacağım?',
        'Amacım ne?',
        '5. Sınıf Arkadaşları / Okul Müdürü',
      ],
      narrationScript:
        'Sunum hazırlamaya hemen slayt açarak başlamamalıyız. Önce hangi konuyu anlatacağımızı, amacımızı ve kimlere hitap edeceğimizi belirlemeliyiz. Çünkü beşinci sınıf arkadaşlarına hazırlanan bir sunumla okul müdürüne hazırlanan bir sunum aynı şekilde tasarlanmaz. Bilgileri önceden kâğıda not ederek bir içerik taslağı oluşturmak, sunumun düzenli ilerlemesini sağlar.',
    },
    {
      id: 'scene-04-bes-bolum',
      order: 4,
      title: 'İyi Bir Sunumun Beş Bölümü',
      subtitle: 'Başlık, Giriş, Gelişme, Özet ve Kaynakça',
      learningObjective: 'Sunumun beş temel bölümünü ve her birinin görevini sıralayabilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Çevre bilinci sunumu üzerinden beş minik slayt kartı sırasıyla bağlanarak bütünlüklü bir sunum dosyası oluşturur.',
      visualElements: [
        { id: 'five-slide-cards', label: 'Beş slayt önizleme kartı', role: 'hero' },
        { id: 'connector-line', label: 'Bağlantı akış çizgisi', role: 'diagram' },
      ],
      animations: [
        { id: 'a4-1', target: 'five-slide-cards', type: 'slide-in', startRatio: 0, endRatio: 0.8, description: 'Beş bölüm sırayla bağlanır.' },
        { id: 'a4-2', target: 'connector-line', type: 'draw', startRatio: 0.8, endRatio: 1, description: 'Tek sunum dosyasında birleşir.' },
      ],
      onScreenTexts: ['Başlık Slaydı', 'Giriş', 'Gelişme', 'Özet', 'Kaynakça'],
      narrationScript:
        'Nitelikli bir sunumun genellikle beş temel bölümü vardır. Başlık slaydı konuyu tanıtır. Giriş bölümünde konuya hazırlanırız. Gelişme bölümünde önemli bilgileri açıklarız. Özet bölümünde temel noktaları hatırlarız. Kaynakçada ise yararlandığımız bilgi ve görsellerin kaynaklarını belirtiriz.',
    },
    {
      id: 'scene-05-tema-ve-sablon',
      order: 5,
      title: 'Tema ve Şablon Arasındaki Fark',
      subtitle: 'Yerleşim düzeni ve görsel bütünlük',
      learningObjective: 'Şablon ile tema kavramlarını ayırt edebilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7c3aed',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda yerleşim alanlarını gösteren şablon iskeleti, sağda üç slaydın renk ve yazı tipinin tek seferde uyumlu hâle geldiği tema dönüşümü.',
      visualElements: [
        { id: 'template-wireframe', label: 'Şablon yerleşim yapısı', role: 'diagram' },
        { id: 'theme-slides', label: 'Tema uygulanmış slaytlar', role: 'comparison' },
      ],
      animations: [
        { id: 'a5-1', target: 'template-wireframe', type: 'draw', startRatio: 0, endRatio: 0.45, description: 'Başlık, görsel ve metin alanları çizilir.' },
        { id: 'a5-2', target: 'theme-slides', type: 'transform', startRatio: 0.45, endRatio: 0.9, description: 'Üç slayt tek bir temaya dönüşür.' },
      ],
      onScreenTexts: [
        'Şablon = Slayt düzeni',
        'Tema = Genel görünüm',
      ],
      narrationScript:
        'Şablon, slaytların yerleşim düzenini belirleyen önceden hazırlanmış yapıdır. Tema ise arka plan renklerini, yazı tiplerini ve genel görünümü belirler. Sunum boyunca aynı temayı kullanmak görsel bütünlük sağlar.',
    },
    {
      id: 'scene-06-renk-ve-metin',
      order: 6,
      title: 'Renk Karşıtlığı ve Okunaklı Metin',
      subtitle: 'Kontrast, punto önerileri, yazı tipi ve yazım denetimi',
      learningObjective:
        'Okunaklı metin için renk karşıtlığı, punto, yazı tipi seçimi ve yazım denetiminin önemini uygulayabilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 42,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Açık sarı/beyaz düşük kontrast ile lacivert/beyaz yüksek kontrast karşılaştırması, ardından 32 ve yaklaşık 24 punto örnekleri, metin kutusu çizimi, yazı tipleri ve yazım denetimi simülasyonu.',
      visualElements: [
        { id: 'contrast-pair', label: 'Kontrast karşılaştırması', role: 'comparison' },
        { id: 'font-sizes', label: 'Punto örnekleri', role: 'example' },
        { id: 'textbox-spell', label: 'Metin kutusu ve yazım denetimi', role: 'tool' },
      ],
      animations: [
        { id: 'a6-1', target: 'contrast-pair', type: 'compare', startRatio: 0, endRatio: 0.35, description: 'İki slayt karşılaştırılır.' },
        { id: 'a6-2', target: 'font-sizes', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: '32 pt ve 24 pt önerileri gösterilir.' },
        { id: 'a6-3', target: 'textbox-spell', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Metin kutusu eklenir ve hatalı kelime düzeltilir.' },
      ],
      onScreenTexts: [
        'Düşük karşıtlık / Yüksek karşıtlık',
        'Önerilen: Başlık 32 pt • İçerik ~24 pt',
        'Arial • Calibri • Verdana • Tahoma',
      ],
      narrationScript:
        'Bir sunumun güzel görünmesi kadar kolay okunması da önemlidir. Arka planla yazı rengi arasında belirgin bir karşıtlık bulunmalıdır. Açık sarı üzerine beyaz yazı okumayı zorlaştırırken lacivert üzerine beyaz yazı daha rahat fark edilir. Ders notumuzdaki öneriye göre başlıklar en az 32 punto, içerik metinleri ise yaklaşık 24 punto olmalıdır. Metin kutusu aracıyla kısa ve anlaşılır ifadeler ekleyebiliriz. Arial, Calibri, Verdana ve Tahoma gibi okunaklı yazı tiplerini tercih edebiliriz. Sunumda en fazla iki farklı yazı tipi kullanmak yeterlidir. Son olarak yazım denetimi yapmalı ve metinleri gözümüzle de kontrol etmeliyiz.',
    },
    {
      id: 'scene-07-gorsel-yerlestir',
      order: 7,
      title: 'Görselleri Doğru Yerleştir',
      subtitle: 'Çoklu ortam ögeleri ve hizalama',
      learningObjective:
        'Fotoğraf, şekil, tablo, ses ve video ögelerini hizalı ve dengeli biçimde slayta yerleştirebilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulama',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Ekle menüsünden gelen beş çoklu ortam ögesi önce dağınık ve taşmış durur; ardından hizalama araçlarıyla kılavuz çizgilerine oturup düzenli bir yerleşime kavuşur.',
      visualElements: [
        { id: 'media-icons', label: 'Beş çoklu ortam ögesi', role: 'tool' },
        { id: 'alignment-guides', label: 'Hizalama kılavuzları', role: 'diagram' },
      ],
      animations: [
        { id: 'a7-1', target: 'media-icons', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Beş öge eklenir.' },
        { id: 'a7-2', target: 'media-icons', type: 'move', startRatio: 0.4, endRatio: 0.85, description: 'Dağınık ögeler kılavuz çizgilerine hizalanır.' },
      ],
      onScreenTexts: ['Fotoğraf', 'Şekil', 'Tablo', 'Ses', 'Video', 'Hizala'],
      narrationScript:
        'Sunumlarımızı yalnızca metinlerden oluşturmak zorunda değiliz. Fotoğraflar, şekiller, tablolar, sesler ve videolar kullanabiliriz. Bu ögeleri Ekle menüsünden slayta yerleştirebiliriz. Ancak görsellerin birbirinin üzerine gelmemesine, kenarlardan taşmamasına ve yazıları kapatmamasına dikkat etmeliyiz. Hizalama araçları düzenli bir görünüm oluşturmamıza yardımcı olur. Şekillerle bilgileri gruplandırabilir, tablolarla sayısal verileri düzenleyebiliriz.',
    },
    {
      id: 'scene-08-en-boy-orani',
      order: 8,
      title: 'En-Boy Oranı: Görseli Sündürme!',
      subtitle: 'Köşe tutamaçları ve görüntü kalitesi',
      learningObjective:
        'Görselleri köşe tutamaçlarından boyutlandırarak en-boy oranını korumak ve kalite kaybını fark etmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'uygulamali-karsilastirma',
      durationSec: 28,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#ea580c',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İmleç önce yan kenar tutamacından futbol topunu çekip ovalleştirir; sonra köşe tutamacından orantılı büyütür. İki yöntem yan yana karşılaştırılır ve bulanıklaşma uyarısı gösterilir.',
      visualElements: [
        { id: 'football-stretch', label: 'Sündürülmüş top', role: 'warning' },
        { id: 'football-keep', label: 'Orantılı büyütülmüş top', role: 'hero' },
        { id: 'cursor', label: 'Fare imleci', role: 'tool' },
      ],
      animations: [
        { id: 'a8-1', target: 'football-stretch', type: 'transform', startRatio: 0.15, endRatio: 0.45, description: 'Yan kenardan çekilerek sündürülür.' },
        { id: 'a8-2', target: 'football-keep', type: 'transform', startRatio: 0.5, endRatio: 0.85, description: 'Köşeden çekilerek orantılı büyütülür.' },
      ],
      onScreenTexts: [
        'Kenar tutamacı: Görsel bozulur',
        'Köşe tutamacı: Oran korunur',
      ],
      narrationScript:
        'Bir görseli büyütürken veya küçültürken şeklinin bozulmasını istemeyiz. Bunun için köşe tutamaçlarını kullanarak en-boy oranını korumalıyız. Yan kenardan çektiğimizde görsel yatay veya dikey olarak sündürülebilir. Köşeden boyutlandırdığımızda ise genişlik ve yükseklik dengeli biçimde değişir. Ayrıca çok büyütülen düşük kaliteli fotoğrafların bulanıklaşabileceğini unutmamalıyız.',
    },
    {
      id: 'scene-09-gecis-ve-animasyon',
      order: 9,
      title: 'Geçiş mi, Animasyon mu?',
      subtitle: 'Slaytlar arası vs slayt içi hareket',
      learningObjective: 'Slayt geçişi ile nesne animasyonu arasındaki farkı açıklayabilmek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ayrimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda iki slayt arasında tüm sayfanın kayarak değiştiği geçiş simülasyonu, sağda tek slayt içindeki başlık, resim ve şeklin hareket ettiği nesne animasyonu simülasyonu.',
      visualElements: [
        { id: 'slide-transition', label: 'Slayt geçişi alanı', role: 'comparison' },
        { id: 'object-animation', label: 'Nesne animasyonu alanı', role: 'comparison' },
      ],
      animations: [
        { id: 'a9-1', target: 'slide-transition', type: 'move', startRatio: 0.1, endRatio: 0.5, description: 'Bütün slayt değişir.' },
        { id: 'a9-2', target: 'object-animation', type: 'slide-in', startRatio: 0.5, endRatio: 0.95, description: 'İçindeki ögeler tek tek hareket eder.' },
      ],
      onScreenTexts: [
        'Geçiş: Slayttan slayda',
        'Animasyon: Slayt içindeki nesnelere',
      ],
      narrationScript:
        'Slayt gösterisinde iki farklı hareket türüyle karşılaşırız. Bir slayttan diğerine geçerken gerçekleşen görsel harekete geçiş denir. Slaytın içindeki yazı, resim veya şekillerin hareket etmesine ise animasyon adı verilir. Yani geçiş sayfalar arasında, animasyon ise sayfanın içindeki nesnelerde gerçekleşir.',
    },
    {
      id: 'scene-10-fazla-animasyon',
      order: 10,
      title: 'Fazla Animasyon Sunumu Güzelleştirir mi?',
      subtitle: 'Ölçülü efekt ve dikkat yönetimi',
      learningObjective: 'Animasyonların süs için değil, anlaşılırlık için ölçülü kullanılması gerektiğini kavramak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'yanilgi-giderme',
      durationSec: 32,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#dc2626',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Solda aynı anda zıplayan, dönen ve büyüyüp küçülen dikkat dağıtıcı yazılar; sağda başlığın sabit kalıp maddelerin anlatım sırasıyla sade biçimde geldiği dengeli slayt.',
      visualElements: [
        { id: 'chaotic-motion', label: 'Aşırı animasyonlu slayt', role: 'warning' },
        { id: 'balanced-motion', label: 'Sade ve sıralı slayt', role: 'hero' },
      ],
      animations: [
        { id: 'a10-1', target: 'chaotic-motion', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Karmaşık hareketler oynatılır.' },
        { id: 'a10-2', target: 'balanced-motion', type: 'reveal', startRatio: 0.45, endRatio: 0.95, description: 'Maddeler sade sırayla açılır.' },
      ],
      onScreenTexts: [
        'Aşırı efekt: Dikkat dağıtır',
        'Sade ve sıralı: Anlaşılırlığı artırır',
      ],
      narrationScript:
        'Peki, ne kadar çok animasyon kullanırsak sunumumuz o kadar güzel mi olur? Hayır! Sürekli zıplayan, dönen ve hareket eden yazılar izleyicinin dikkatini dağıtır. Animasyonları süslemek için değil, anlatılan bilgiyi daha anlaşılır hâle getirmek için kullanmalıyız. Örneğin konuşmacı bir maddeyi anlatırken o maddenin ekrana gelmesi, diğer bilgilerin dikkati dağıtmasını önler. Az sayıda, sade ve tutarlı efekt kullanmak çok daha doğrudur.',
    },
    {
      id: 'scene-11-telif-ve-etik',
      order: 11,
      title: 'Dijital Etik ve Telif Hakkı',
      subtitle: 'Lisans kontrolü, kamu malı ve kaynakça',
      learningObjective:
        'Telif hakkı, Creative Commons, kamu malı ve kaynakça kavramlarını doğru biçimde uygulamak.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'etik-guvenlik',
      durationSec: 38,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0f766e',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İnternetten bulunan doğa fotoğrafı eklenmeden önce duraksama sorusu belirir. Ardından © telif simgesi, üç kullanım kartı (Creative Commons, Kamu malı, Kendi fotoğrafın) ve kaynakça slaydı gösterilir.',
      visualElements: [
        { id: 'web-photo', label: 'Doğa fotoğrafı ve sağ tık menüsü', role: 'source' },
        { id: 'license-cards', label: 'Üç lisans/kullanım kartı', role: 'concept' },
        { id: 'bibliography-slide', label: 'Kaynakça slaydı', role: 'output' },
      ],
      animations: [
        { id: 'a11-1', target: 'web-photo', type: 'highlight', startRatio: 0, endRatio: 0.3, description: 'Fotoğraf üzerinde telif sorusu açılır.' },
        { id: 'a11-2', target: 'license-cards', type: 'reveal', startRatio: 0.35, endRatio: 0.78, description: 'Üç lisans kartı açıklanır.' },
        { id: 'a11-3', target: 'bibliography-slide', type: 'slide-in', startRatio: 0.78, endRatio: 1, description: 'Kaynakça slaydı eklenir.' },
      ],
      onScreenTexts: [
        'İnternette bulduğumuz her görseli istediğimiz gibi kullanabilir miyiz?',
        'Creative Commons • Kamu malı • Kendi fotoğrafın',
        'Kaynakça tek başına izin yerine geçmez',
      ],
      narrationScript:
        'İnternette gördüğümüz her görseli veya bilgiyi izinsiz kullanamayız. Bir eseri meydana getiren kişinin o eser üzerindeki manevi ve mali haklarına telif hakkı denir. Sunum hazırlarken kullandığımız içeriklerin lisans durumunu kontrol etmeliyiz. Creative Commons lisanslı eserler, kamu malı içerikler ve kendi çektiğimiz fotoğraflar uygun koşullarla kullanılabilir. Ancak açık lisanslı içeriklerin de kullanım şartları olabilir. Kamu malı ile açık lisans aynı kavram değildir. Yararlanılan bilgi ve görsellerin kaynaklarını sunumun sonundaki kaynakça slaydında belirtmeliyiz. Unutma, kaynakça göstermek tek başına izin yerine geçmez; bu, başkalarının emeğine saygı göstermenin önemli bir yoludur.',
      narrationSegments: [
        {
          text: 'İnternette gördüğümüz her görseli veya bilgiyi izinsiz kullanamayız.',
          pauseAfterSec: 1.5,
        },
        {
          text: 'Bir eseri meydana getiren kişinin o eser üzerindeki manevi ve mali haklarına telif hakkı denir. Sunum hazırlarken kullandığımız içeriklerin lisans durumunu kontrol etmeliyiz. Creative Commons lisanslı eserler, kamu malı içerikler ve kendi çektiğimiz fotoğraflar uygun koşullarla kullanılabilir. Ancak açık lisanslı içeriklerin de kullanım şartları olabilir. Kamu malı ile açık lisans aynı kavram değildir. Yararlanılan bilgi ve görsellerin kaynaklarını sunumun sonundaki kaynakça slaydında belirtmeliyiz. Unutma, kaynakça göstermek tek başına izin yerine geçmez; bu, başkalarının emeğine saygı göstermenin önemli bir yoludur.',
        },
      ],
    },
    {
      id: 'scene-12-dosya-formatlari',
      order: 12,
      title: 'Sunum Dosyası Hangi Formatla Kaydedilir?',
      subtitle: 'PPTX, ODP, PDF, isimlendirme ve yedekleme',
      learningObjective:
        'PPTX, ODP ve PDF dosya formatlarını kullanım amacına göre seçmek ve dosyayı yedeklemek.',
      curriculumOutcome: 'BTY.5.2-7.a',
      phase: 'kavram-ogretimi',
      durationSec: 38,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Kaydetme menüsünde PPTX, ODP ve PDF seçenekleri karşılaştırılır; iki kullanım senaryosu, Cevre_Bilinci_Sunumu isimlendirmesi ve yedekleme kopyası canlandırılır.',
      visualElements: [
        { id: 'format-cards', label: 'PPTX, ODP ve PDF kartları', role: 'comparison' },
        { id: 'scenario-match', label: 'Kullanım senaryosu eşleştirmesi', role: 'diagram' },
        { id: 'backup-flow', label: 'Anlamlı isim ve yedekleme', role: 'process' },
      ],
      animations: [
        { id: 'a12-1', target: 'format-cards', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Üç formatın özelliği gösterilir.' },
        { id: 'a12-2', target: 'scenario-match', type: 'compare', startRatio: 0.55, endRatio: 0.8, description: 'İki senaryo eşleştirilir.' },
        { id: 'a12-3', target: 'backup-flow', type: 'travel', startRatio: 0.8, endRatio: 1, description: 'Dosya yedeklenir.' },
      ],
      onScreenTexts: [
        '.PPTX (Düzenlenebilir)',
        '.ODP (Açık belge biçimi)',
        '.PDF (Sabit belge görünümü)',
        'Cevre_Bilinci_Sunumu',
      ],
      narrationScript:
        'Sunumumuzu kaydederken kullanım amacımıza uygun dosya formatını seçmeliyiz. Düzenlenebilir sunum dosyaları yaygın olarak PPTX veya açık belge biçimi olan ODP uzantısıyla kaydedilir. Bu dosyalarda slaytları ve metinleri daha sonra değiştirebiliriz. Sunumumuzu başka bir bilgisayarda biçimi bozulmadan görüntülemek veya yazdırmak istiyorsak PDF formatını tercih edebiliriz. PDF dosyasında animasyonlar çalışmaz ve içerikler sunum dosyasındaki gibi düzenlenemez. Dosyamıza anlamlı bir isim vermeli ve önemli çalışmalarımızın yedeğini almalıyız.',
    },
    {
      id: 'scene-13-degerlendirme',
      order: 13,
      title: 'Hazırladığımız Sunum Başarılı mı?',
      subtitle: 'Değerlendirme ölçütleri kontrol tablosu',
      learningObjective: 'Oluşturulan sunum dosyasını belirlenen ölçütler açısından değerlendirebilmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'degerlendirme',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0d9488',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Çevre bilinci sunumunun yanında animasyonlu bir değerlendirme tablosu açılır ve içerik, tasarım, okunabilirlik, Türkçe karakter, kaynakça, oran ve format ölçütleri sırayla incelenir.',
      visualElements: [
        { id: 'mini-deck', label: 'İncelenen sunum önizlemesi', role: 'hero' },
        { id: 'criteria-table', label: 'Değerlendirme ölçütleri tablosu', role: 'diagram' },
      ],
      animations: [
        { id: 'a13-1', target: 'criteria-table', type: 'draw', startRatio: 0, endRatio: 0.9, description: 'Ölçüt satırları tek tek incelenir.' },
      ],
      onScreenTexts: [
        'İçerik • Denge • Tema • Mesaj',
        'Animasyon • Kaynakça • Okunabilirlik',
        'Türkçe karakter • Yazım • Oran • Format',
      ],
      narrationScript:
        'Sunumumuzu hazırladıktan sonra hemen bitmiş saymamalıyız. Çalışmamızı belirli ölçütlere göre değerlendirmeliyiz. İçerik konuya uygun mu? Görsel ve metin dengesi iyi mi? Tema tutarlı mı? Anlatılmak istenen mesaj açık mı? Animasyonlar gereğinden fazla mı? Kaynakça eklenmiş mi? Yazılar okunaklı mı? Türkçe karakterler doğru gösteriliyor mu? Yazım denetimi yapıldı mı? Görsellerin oranları korunmuş mu? Seçtiğimiz dosya formatı amacımıza uygun mu? Bütün bu sorular sunumumuzun kalitesini anlamamıza yardımcı olur.',
    },
    {
      id: 'scene-14-yapici-geri-bildirim',
      order: 14,
      title: 'Yapıcı Geri Bildirim',
      subtitle: 'Kırmadan geliştirmeye destek olmak',
      learningObjective: 'Olumlu ve geliştirici geri bildirimin nasıl verileceğini ayırt edebilmek.',
      curriculumOutcome: 'BTY.5.2-7.b',
      phase: 'tutumlarin-karsilastirilmasi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İki öğrenci arasında önce olumsuz bir yorum balonu gösterilir, sahne geri sarılır ve ardından başarılı yönü övüp nazik öneri sunan yapıcı geri bildirim canlandırılır.',
      visualElements: [
        { id: 'students-dialog', label: 'İki öğrenci ve konuşma balonu', role: 'hero' },
        { id: 'feedback-compare', label: 'Olumsuz vs yapıcı örnek', role: 'comparison' },
      ],
      animations: [
        { id: 'a14-1', target: 'students-dialog', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Olumsuz yorum gösterilir.' },
        { id: 'a14-2', target: 'students-dialog', type: 'transform', startRatio: 0.45, endRatio: 0.9, description: 'Yapıcı geri bildirime dönüşür.' },
      ],
      onScreenTexts: [
        '"Sunumun çok kötü olmuş."',
        '"Renk seçimin çok güzel olmuş. Yazıları biraz büyütürsen sunumun daha kolay okunabilir."',
      ],
      narrationScript:
        'Bir arkadaşımızın sunumunu değerlendirirken yalnızca hatalarına odaklanmamalıyız. Önce başarılı yönlerini belirtmeli, sonra geliştirebileceği noktaları nazikçe açıklamalıyız. Bu yaklaşıma yapıcı geri bildirim denir. Yapıcı geri bildirim, arkadaşımızın hevesini kırmadan kendisini geliştirmesine yardımcı olur.',
    },
    {
      id: 'scene-15-buyuk-gorev',
      order: 15,
      title: 'Büyük Görev: Bir Sunum Hazırlayalım!',
      subtitle: '10 adımda baştan sona dijital ürün',
      learningObjective: 'Sunum oluşturma ve değerlendirme sürecinin tüm adımlarını bütünleştirmek.',
      curriculumOutcome: 'BTY.5.2-7.a & BTY.5.2-7.b',
      phase: 'butuncul-ozet',
      durationSec: 36,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563eb',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Canlı bir çalışma alanında 10 adımın sırayla tamamlanmasıyla boş bir tuvalin eksiksiz, değerlendirilmiş ve yedeklenmiş bir çevre bilinci sunumuna dönüşümü.',
      visualElements: [
        { id: 'live-canvas', label: 'Canlı sunum tuvali', role: 'hero' },
        { id: 'pipeline-steps', label: '10 adımlı üretim çizelgesi', role: 'process' },
      ],
      animations: [
        { id: 'a15-1', target: 'pipeline-steps', type: 'travel', startRatio: 0, endRatio: 0.95, description: '10 üretim adımı canlı tamamlanır.' },
      ],
      onScreenTexts: [
        'Planla → Tasarla → Düzenle → Değerlendir → Kaydet & Yedekle',
      ],
      narrationScript:
        'Artık öğrendiklerimizi kullanabiliriz. Önce konumuzu ve hedef kitlemizi belirleriz. İçerik taslağımızı hazırlarız. Başlık, giriş, gelişme, özet ve kaynakça bölümlerimizi oluştururuz. Uyumlu bir tema seçer, okunaklı yazılar kullanırız. Görsellerimizi doğru yerleştirir, en-boy oranlarını koruruz. Animasyonları ölçülü kullanırız. Kaynaklarımızı belirtir, sunumumuzu değerlendirir ve amacımıza uygun formatta kaydedip yedekleriz. İşte başarılı bir sunum dosyası böyle hazırlanır!',
    },
    {
      id: 'scene-16-kontrol-sorulari',
      order: 16,
      title: 'Öğrendiklerimizi Kontrol Edelim',
      subtitle: '5 kısa değerlendirme sorusu',
      learningObjective: 'Videodaki temel kavram ve kuralları hatırlayıp doğrulamak.',
      curriculumOutcome: 'BTY.5.2-7.a & BTY.5.2-7.b',
      phase: 'pekiştirme',
      durationSec: 86,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'Beş kısa çoktan seçmeli soru sırayla tek başına gösterilir. Her sorudan sonra düşünme süresi bırakılır ve ardından doğru seçenek ile kısa açıklama açılır.',
      visualElements: [
        { id: 'quiz-card', label: 'Aktif soru kartı', role: 'hero' },
        { id: 'answer-reveal', label: 'Doğru cevap ve açıklama', role: 'feedback' },
      ],
      animations: [
        { id: 'a16-1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Sorular sırayla gösterilir ve cevaplanır.' },
      ],
      onScreenTexts: [
        'Soru 1: Konu, amaç ve hedef kitle',
        'Soru 2: Geçiş',
        'Soru 3: Köşe tutamacı',
        'Soru 4: PDF',
        'Soru 5: Yapıcı geri bildirim',
      ],
      narrationScript:
        'Şimdi öğrendiklerimizi beş kısa soruyla kontrol edelim. Birinci soru: Sunum hazırlamadan önce aşağıdakilerden hangisi belirlenmelidir? A, yalnızca arka plan rengi. B, konu, amaç ve hedef kitle. C, dosyanın boyutu. Doğru cevap B! Sunumun içeriği ve anlatım biçimi hedef kitleye ve amaca göre belirlenir. İkinci soru: Bir slayttan diğerine geçerken oluşan harekete ne denir? A, animasyon. B, geçiş. C, kaynakça. Doğru cevap B! Geçiş slaytlar arasında, animasyon ise slayt içindeki nesnelerde gerçekleşir. Üçüncü soru: Bir fotoğrafı oranlarını bozmadan büyütmek için nereden tutmalıyız? A, yan kenarından. B, üst kenarından. C, köşe tutamacından. Doğru cevap C! Köşe tutamaçları görselin en-boy oranının korunmasına yardımcı olur. Dördüncü soru: Başka bir bilgisayarda sunumun görünümünün bozulmadan açılmasını istiyorsak hangi formatı tercih edebiliriz? A, PDF. B, PPTX. C, ODP. Doğru cevap A! PDF, sabit belge görünümünü korumak ve yazdırmak için uygundur. Animasyonlar PDF’de çalışmaz. Beşinci soru: Bir arkadaşımızın sunumunu değerlendirirken nasıl davranmalıyız? A, yalnızca hatalarını söylemeliyiz. B, önce başarılı yönlerini belirtip geliştirme önerileri sunmalıyız. C, hiçbir yorum yapmamalıyız. Doğru cevap B! Yapıcı geri bildirim, güçlü yönleri belirterek eksikleri kırmadan ifade etmektir.',
      narrationSegments: [
        {
          text: 'Şimdi öğrendiklerimizi beş kısa soruyla kontrol edelim. Birinci soru: Sunum hazırlamadan önce aşağıdakilerden hangisi belirlenmelidir? A, yalnızca arka plan rengi. B, konu, amaç ve hedef kitle. C, dosyanın boyutu.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B! Sunumun içeriği ve anlatım biçimi hedef kitleye ve amaca göre belirlenir.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'İkinci soru: Bir slayttan diğerine geçerken oluşan harekete ne denir? A, animasyon. B, geçiş. C, kaynakça.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B! Geçiş slaytlar arasında, animasyon ise slayt içindeki nesnelerde gerçekleşir.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Üçüncü soru: Bir fotoğrafı oranlarını bozmadan büyütmek için nereden tutmalıyız? A, yan kenarından. B, üst kenarından. C, köşe tutamacından.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap C! Köşe tutamaçları görselin en-boy oranının korunmasına yardımcı olur.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Dördüncü soru: Başka bir bilgisayarda sunumun görünümünün bozulmadan açılmasını istiyorsak hangi formatı tercih edebiliriz? A, PDF. B, PPTX. C, ODP.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap A! PDF, sabit belge görünümünü korumak ve yazdırmak için uygundur. Animasyonlar PDF’de çalışmaz.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Beşinci soru: Bir arkadaşımızın sunumunu değerlendirirken nasıl davranmalıyız? A, yalnızca hatalarını söylemeliyiz. B, önce başarılı yönlerini belirtip geliştirme önerileri sunmalıyız. C, hiçbir yorum yapmamalıyız.',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap B! Yapıcı geri bildirim, güçlü yönleri belirterek eksikleri kırmadan ifade etmektir.',
        },
      ],
    },
    {
      id: 'scene-17-kapanis',
      order: 17,
      title: 'Kapanış ve Ana Mesaj',
      subtitle: 'Planla, tasarla, düzenle ve değerlendir',
      learningObjective: 'Etkili bir sunumun temel ilkesini özetleyerek dersi tamamlamak.',
      curriculumOutcome: 'BTY.5.2-7',
      phase: 'kapanis',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284c7',
      backgroundGradient: STAGE_BG,
      visualDescription:
        'İlk sahnedeki sınıfa dönüş: bu kez sade ve anlaşılır bir sunumla dikkatli izleyiciler. Ardından ana mesaj kapanış kartında belirir.',
      visualElements: [
        { id: 'clean-classroom', label: 'Düzenli sunum ve dikkatli sınıf', role: 'hero' },
        { id: 'closing-quote', label: 'Ana kapanış mesajı', role: 'concept' },
      ],
      animations: [
        { id: 'a17-1', target: 'clean-classroom', type: 'reveal', startRatio: 0, endRatio: 0.55, description: 'Düzenli sınıf sahnesi gösterilir.' },
        { id: 'a17-2', target: 'closing-quote', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Ana mesaj belirir.' },
      ],
      onScreenTexts: [
        'İyi bir sunum, çok şey göstermek değil; doğru bilgiyi anlaşılır biçimde anlatmaktır.',
      ],
      narrationScript:
        'Unutma, başarılı bir sunumun sırrı ekranı olabildiğince çok renkle ve efektle doldurmak değildir. Önemli olan doğru bilgiyi, doğru kişilere, sade ve anlaşılır bir şekilde aktarabilmektir. Planla, tasarla, düzenle ve değerlendir. Böylece sen de etkili bir sunum dosyası hazırlayabilirsin!',
    },
  ],
  chapters: [
    {
      id: 'ch-1-planlama',
      title: 'Planlama ve Temel Kavramlar',
      subtitle: 'Sunum vs dosya, planlama ve 5 bölüm',
      sceneIds: [
        'scene-00-giris-ve-hedefler',
        'scene-01-neden-basarisiz',
        'scene-02-sunum-ve-dosya',
        'scene-03-plan-yap',
        'scene-04-bes-bolum',
      ],
    },
    {
      id: 'ch-2-tasarim',
      title: 'Tasarım ve Görsel Kuralları',
      subtitle: 'Tema, şablon, renk, metin ve görsel yerleşimi',
      sceneIds: [
        'scene-05-tema-ve-sablon',
        'scene-06-renk-ve-metin',
        'scene-07-gorsel-yerlestir',
        'scene-08-en-boy-orani',
      ],
    },
    {
      id: 'ch-3-hareket-etik-kayit',
      title: 'Hareket, Etik ve Kaydetme',
      subtitle: 'Geçiş, animasyon, telif ve dosya formatları',
      sceneIds: [
        'scene-09-gecis-ve-animasyon',
        'scene-10-fazla-animasyon',
        'scene-11-telif-ve-etik',
        'scene-12-dosya-formatlari',
      ],
    },
    {
      id: 'ch-4-degerlendirme-ozet',
      title: 'Değerlendirme ve Özet',
      subtitle: 'Ölçütler, geri bildirim, büyük görev ve sorular',
      sceneIds: [
        'scene-13-degerlendirme',
        'scene-14-yapici-geri-bildirim',
        'scene-15-buyuk-gorev',
        'scene-16-kontrol-sorulari',
        'scene-17-kapanis',
      ],
    },
  ],
};
