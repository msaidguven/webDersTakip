import type { PreviewLessonProject } from '../types';

const SPACE_SLATE_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '6. Sınıf · Fen Bilimleri · 14. Hafta';

export const gunesVeAyTutulmalariProject: PreviewLessonProject = {
  id: 'preview-gunes-ve-ay-tutulmalari',
  slug: 'gunes-ve-ay-tutulmalari',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Güneş Sistemi ve Tutulmalar',
  topicTitle: 'Güneş ve Ay Tutulmaları',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari',
  outcomes: [
    'FB.6.1.3 — Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme',
    'FB.6.1.4 — Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme',
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Güneş ve Ay Tutulmaları',
      subtitle: 'Neler öğreneceğiz ve nereden başlıyoruz?',
      learningObjective:
        'Dersin konusunu, temel öğrenme hedeflerini ve tutulma yolculuğuna hangi merak uyandıran olayla başlanacağını görmek.',
      curriculumOutcome: 'FB.6.1.3 & FB.6.1.4 — Güneş ve Ay tutulmaları',
      phase: 'giris',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: 'Giriş • Ders Başlangıcı',
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Ders başlığı kartı, üç temel öğrenme hedefi kartı ve başlangıç adımını gösteren yol haritası.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a0-1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Ders başlığı belirir.' },
        { id: 'a0-2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Üç öğrenme hedefi görünür.' },
        { id: 'a0-3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı gösterilir.' },
      ],
      onScreenTexts: [
        'Güneş ve Ay Tutulmaları',
        'Bu Derste Neler Öğreneceğiz?',
        'Nereden Başlıyoruz?',
      ],
      narrationScript:
        'Merhaba! Bugün Fen Bilimleri dersimizde Güneş ve Ay tutulmalarını keşfedeceğiz. Güneş, Dünya ve Ay’ın uzaydaki sıralanışını, gölge oluşumunu, yörünge eğikliğini ve kendi bilimsel tutulma modelimizi nasıl kuracağımızı öğreneceğiz. Hazırsan gökyüzündeki gizemli bir olayla başlayalım!',
    },
    {
      id: 'ge-scene-01-gunduz-karariyor',
      order: 1,
      title: 'Gündüz Neden Kararıyor?',
      subtitle: 'Merak uyandıran gökyüzü olayı',
      learningObjective:
        'Gündüz vakti gökyüzünün aniden kararmasının Güneş ışığının bir gök cismi tarafından engellenmesiyle oluştuğunu merak etmek.',
      curriculumOutcome: 'FB.6.1.3 — Güneş tutulmasına giriş',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Aydınlık şehir ve doğa manzarası yavaşça kararır, kuşlar yuvasına yönelir; Ay silueti Güneş’in önünden geçerken kamera uzaya yükselip Güneş–Ay–Dünya dizilimini gösterir.',
      visualElements: [
        { id: 'day-landscape', label: 'Aydınlık şehir ve doğa manzarası', role: 'hero' },
        { id: 'sun-moon-siluet', label: 'Güneş önünden geçen Ay silueti', role: 'effect' },
        { id: 'space-reveal', label: 'Güneş–Ay–Dünya hizalanması', role: 'diagram' },
      ],
      animations: [
        { id: 'a1-1', target: 'day-landscape', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Ortam aydınlıktan alacakaranlığa döner.' },
        { id: 'a1-2', target: 'sun-moon-siluet', type: 'move', startRatio: 0.2, endRatio: 0.65, description: 'Ay silueti Güneş’in bir kısmını kapatır.' },
        { id: 'a1-3', target: 'space-reveal', type: 'camera-zoom', startRatio: 0.65, endRatio: 1, description: 'Uzay görünümüne geçilir ve konu başlığı belirir.' },
      ],
      onScreenTexts: ['Gündüz neden kararıyor?', 'GÜNEŞ VE AY TUTULMALARI'],
      narrationSegments: [
        {
          text: 'Bir an düşün... Her şey normal. Güneş parlıyor, etraf aydınlık. Ama birkaç dakika içinde gündüz vakti gökyüzü kararmaya başlıyor. Sence Güneş’in ışığını ne engelliyor olabilir?',
          pauseAfterSec: 2,
        },
        {
          text: 'İşte bu büyüleyici doğa olayı: Güneş ve Ay tutulmaları!',
        },
      ],
      narrationScript:
        'Bir an düşün... Her şey normal. Güneş parlıyor, etraf aydınlık. Ama birkaç dakika içinde gündüz vakti gökyüzü kararmaya başlıyor. Sence Güneş’in ışığını ne engelliyor olabilir? İşte bu büyüleyici doğa olayı: Güneş ve Ay tutulmaları!',
    },
    {
      id: 'ge-scene-02-uc-gok-cismi',
      order: 2,
      title: 'Üç Gök Cismi, İki Farklı Olay',
      subtitle: 'Güneş, Dünya ve Ay’ın rolleri',
      learningObjective:
        'Güneş’in ışık kaynağı, Dünya’nın gezegenimiz ve Ay’ın Dünya’nın doğal uydusu olduğunu; uzaydaki sıralanışın tutulma türünü belirlediğini kavramak.',
      curriculumOutcome: 'FB.6.1.3 & FB.6.1.4 — Gök cisimlerinin rolleri ve büyüklük ilişkisi',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Uzay sahnesinde sırayla beliren büyük parlak Güneş, orta büyüklükte Dünya ve küçük Ay küreleri.',
      visualElements: [
        { id: 'sun-sphere', label: 'Güneş (Işık kaynağı)', role: 'hero' },
        { id: 'earth-sphere', label: 'Dünya (Gezegenimiz)', role: 'hero' },
        { id: 'moon-sphere', label: 'Ay (Doğal uydu)', role: 'hero' },
      ],
      animations: [
        { id: 'a2-1', target: 'sun-sphere', type: 'reveal', startRatio: 0.05, endRatio: 0.35, description: 'Büyük ve parlak Güneş belirir.' },
        { id: 'a2-2', target: 'earth-sphere', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Orta büyüklükte Dünya yerleşir.' },
        { id: 'a2-3', target: 'moon-sphere', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Küçük Ay uydusu görünür.' },
      ],
      onScreenTexts: ['Güneş – Dünya – Ay', 'Eğitim amaçlı temsili model'],
      narrationScript:
        'Güneş ve Ay tutulmalarını anlayabilmek için önce üç gök cismini tanıyalım. Güneş ışık kaynağımızdır. Dünya üzerinde yaşadığımız gezegendir. Ay ise Dünya’nın doğal uydusudur. Bu üç cismin uzaydaki sıralanışı, hangi tutulmanın gerçekleşeceğini belirler.',
    },
    {
      id: 'ge-scene-03-gunes-tutulmasi',
      order: 3,
      title: 'Güneş Tutulması Nasıl Oluşur?',
      subtitle: 'Güneş – Ay – Dünya sıralaması',
      learningObjective:
        'Ay’ın Güneş ile Dünya arasına girmesiyle ışınları engellediğini ve gölgesinin Dünya üzerinde sınırlı bir alana düştüğünü açıklamak.',
      curriculumOutcome: 'FB.6.1.3 — Güneş tutulmasının oluşumu',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Solda Güneş, sağda Dünya. Ay yörüngesinde hareket ederek Güneş ile Dünya arasına girer, ışınlar Ay’da kesilir ve konik gölge Dünya yüzeyindeki dar bir bölgeye düşer.',
      visualElements: [
        { id: 'sun-rays', label: 'Güneş ve ilerleyen ışık ışınları', role: 'input' },
        { id: 'moon-orbiting', label: 'Araya giren Ay', role: 'hero' },
        { id: 'shadow-cone', label: 'Dünya’ya düşen gölge konisi', role: 'effect' },
      ],
      animations: [
        { id: 'a3-1', target: 'moon-orbiting', type: 'move', startRatio: 0.05, endRatio: 0.45, description: 'Ay Güneş ile Dünya arasına ilerler.' },
        { id: 'a3-2', target: 'sun-rays', type: 'travel', startRatio: 0.35, endRatio: 0.7, description: 'Işınlar Ay tarafından engellenir.' },
        { id: 'a3-3', target: 'shadow-cone', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Gölge konisi Dünya üzerindeki dar alana düşer.' },
      ],
      onScreenTexts: ['GÜNEŞ – AY – DÜNYA', 'Ay’ın gölgesi Dünya’ya düşer.'],
      narrationScript:
        'Güneş ile Dünya’nın arasına Ay girdiğinde Güneş tutulması meydana gelir. Ay, Dünya’ya Güneş’ten daha yakın olduğu için Güneş’ten gelen ışığın bir bölümünü engeller ve gölgesi Dünya üzerine düşer. Ancak bu gölge Dünya’nın tamamını kaplamaz. Bu nedenle Güneş tutulması yalnızca gölgenin ulaştığı sınırlı bölgelerden gözlemlenebilir.',
    },
    {
      id: 'ge-scene-04-golge-alani',
      order: 4,
      title: 'Gölgenin İçinde ve Dışında',
      subtitle: 'Neden dar bir alanda gözlemlenir?',
      learningObjective:
        'Ay’ın gölgesi Dünya üzerinde dar bir alana düştüğü için tutulmanın aynı anda her yerden izlenemediğini çıkarım olarak ifade etmek.',
      curriculumOutcome: 'FB.6.1.3 — Gözlem alanı karşılaştırması',
      phase: 'kavram-ayrimi',
      durationSec: 17,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Dünya küresi üzerinde küçük koyu gölge alanı. Gölge içindeki gözlemci tutulmayı görürken gölge dışındaki gözlemci Güneş’i normal görür.',
      visualElements: [
        { id: 'earth-closeup', label: 'Dünya yüzeyi ve gölge konisi', role: 'hero' },
        { id: 'observer-inside', label: 'Gölge içindeki gözlemci', role: 'comparison' },
        { id: 'observer-outside', label: 'Gölge dışındaki gözlemci', role: 'comparison' },
      ],
      animations: [
        { id: 'a4-1', target: 'earth-closeup', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Gölge bölgesi belirginleşir.' },
        { id: 'a4-2', target: 'observer-inside', type: 'highlight', startRatio: 0.35, endRatio: 0.7, description: 'Gölge içindeki gözlemci Güneş’in kapandığını görür.' },
        { id: 'a4-3', target: 'observer-outside', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Gölge dışındaki gözlemci Güneş’i normal görür.' },
      ],
      onScreenTexts: ['Dar gözlem alanı', 'Gölge içi: Tutulma görünür', 'Gölge dışı: Güneş normal görünür'],
      narrationScript:
        'Aynı anda Dünya’nın her yerindeki insanlar Güneş tutulmasını göremez. Çünkü Ay’ın gölgesi Dünya üzerinde sınırlı bir alana ulaşır. Gölgenin dışında kalan yerlerde ise Güneş normal şekilde görülmeye devam eder.',
    },
    {
      id: 'ge-scene-05-yeni-ay',
      order: 5,
      title: 'Yeni Ay ve Güneş Tutulması',
      subtitle: 'Hangi Ay evresinde gerçekleşir?',
      learningObjective:
        'Güneş tutulmasının Ay’ın yeni ay evresinde gerçekleştiğini nedenleriyle ilişkilendirmek.',
      curriculumOutcome: 'FB.6.1.3 — Ay evresi ilişkisi',
      phase: 'kavram-ogretimi',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Ay’ın Güneş ile Dünya arasında duruşu; Güneş’e bakan yüzü aydınlık, Dünya’ya bakan yüzü karanlık görünür ve Yeni Ay etiketi belirir.',
      visualElements: [
        { id: 'moon-phases-view', label: 'Ay’ın aydınlık ve karanlık yüzü', role: 'hero' },
        { id: 'new-moon-badge', label: 'Yeni Ay görünümü', role: 'concept' },
      ],
      animations: [
        { id: 'a5-1', target: 'moon-phases-view', type: 'reveal', startRatio: 0.05, endRatio: 0.55, description: 'Ay’ın Dünya’ya bakan karanlık yüzü gösterilir.' },
        { id: 'a5-2', target: 'new-moon-badge', type: 'highlight', startRatio: 0.3, endRatio: 0.9, description: 'Yeni Ay evresi vurgulanır.' },
      ],
      onScreenTexts: ['Yeni Ay', 'Dünya’ya bakan yüzü karanlıktır'],
      narrationScript:
        'Güneş tutulması, Ay’ın yeni ay evresinde gerçekleşir. Çünkü bu evrede Ay, Güneş ile Dünya arasındadır. Ancak önemli bir ayrıntı var: Her yeni ayda Güneş tutulması yaşanmaz.',
    },
    {
      id: 'ge-scene-06-yorunge-egikligi',
      order: 6,
      title: 'Her Yeni Ayda Neden Tutulma Olmaz?',
      subtitle: 'Ay’ın yaklaşık 5° yörünge eğikliği',
      learningObjective:
        'Ay’ın yörünge düzleminin Dünya’nın yörünge düzlemine göre yaklaşık 5° eğik olması nedeniyle her yeni ayda tutulma gerçekleşmediğini modelle açıklamak.',
      curriculumOutcome: 'FB.6.1.3 & FB.6.1.4 — Yörünge eğikliği modeli',
      phase: 'yanilgi-giderme',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'İki yörünge düzlemi (Dünya yörünge düzlemi ve yaklaşık 5° eğik Ay yörünge düzlemi) ile iki yeni ay durumunun karşılaştırması: tam hizada gölge Dünya’ya ulaşır, eğik konumda gölge Dünya’nın üstünden/altından geçer.',
      visualElements: [
        { id: 'orbital-planes', label: 'Dünya ve Ay yörünge düzlemleri', role: 'diagram' },
        { id: 'tilt-angle', label: 'Yaklaşık 5° eğim göstergesi', role: 'annotation' },
        { id: 'two-new-moons', label: 'Hizalı ve hizasız yeni ay karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a6-1', target: 'orbital-planes', type: 'draw', startRatio: 0.05, endRatio: 0.45, description: 'İki yörünge düzlemi ve 5 derecelik açı çizilir.' },
        { id: 'a6-2', target: 'two-new-moons', type: 'compare', startRatio: 0.45, endRatio: 0.95, description: 'Gölgenin Dünya’yı ıskaladığı ve vurduğu konumlar karşılaştırılır.' },
      ],
      onScreenTexts: ['Yörünge eğikliği: Yaklaşık 5°', 'Her yeni ayda tutulma olmaz.'],
      narrationScript:
        'Peki, her yeni ayda neden tutulma yaşanmıyor? Çünkü Ay’ın Dünya çevresindeki yörüngesi, Dünya’nın Güneş çevresindeki yörünge düzlemine göre yaklaşık beş derece eğiktir. Bu yüzden Ay çoğu zaman Güneş ile Dünya’nın tam hizasında bulunmaz ve gölgesi Dünya’ya ulaşmaz. Yalnızca gerekli hizalanma oluştuğunda tutulma gerçekleşebilir.',
    },
    {
      id: 'ge-scene-07-guvenli-gozlem',
      order: 7,
      title: 'Güneş Tutulmasını Güvenli İzlemek',
      subtitle: 'Göz sağlığımızı nasıl koruruz?',
      learningObjective:
        'Güneş’e çıplak gözle veya normal güneş gözlüğüyle bakmanın zararlı olduğunu; yalnızca özel tutulma gözlüğü ya da uygun filtreli araçların güvenli olduğunu açıklamak.',
      curriculumOutcome: 'FB.6.1.3 — Güvenli gözlem koşulları',
      phase: 'etik-guvenlik',
      durationSec: 17,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#DC2626',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Güneş’e doğrudan bakmak isteyen gözlemci için kırmızı uyarı; normal güneş gözlüğünün yetersizliği ve özel filtreli tutulma gözlüğünün güvenli kullanımı.',
      visualElements: [
        { id: 'warning-direct', label: 'Çıplak gözle bakma uyarısı', role: 'warning' },
        { id: 'normal-sunglasses', label: 'Normal güneş gözlüğü (Güvenli değil)', role: 'comparison' },
        { id: 'eclipse-glasses', label: 'Özel tutulma gözlüğü / filtreli araç', role: 'tool' },
      ],
      animations: [
        { id: 'a7-1', target: 'warning-direct', type: 'reveal', startRatio: 0.05, endRatio: 0.35, description: 'Doğrudan bakma uyarısı belirir.' },
        { id: 'a7-2', target: 'normal-sunglasses', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Normal güneş gözlüğünün korumadığı gösterilir.' },
        { id: 'a7-3', target: 'eclipse-glasses', type: 'highlight', startRatio: 0.65, endRatio: 0.95, description: 'Özel tutulma gözlüğü öne çıkar.' },
      ],
      onScreenTexts: ['Güneş’e doğrudan bakma!', 'Özel filtre kullan.'],
      narrationScript:
        'Güneş tutulması heyecan verici olsa da Güneş’e çıplak gözle doğrudan bakmak gözlerimize ciddi zarar verebilir. Normal güneş gözlükleri de yeterli koruma sağlamaz. Gözlem için özel olarak üretilmiş tutulma gözlükleri veya uygun filtreli araçlar kullanılmalıdır.',
    },
    {
      id: 'ge-scene-08-ay-tutulmasi',
      order: 8,
      title: 'Ay Tutulması Nasıl Oluşur?',
      subtitle: 'Güneş – Dünya – Ay sıralaması',
      learningObjective:
        'Dünya’nın Güneş ile Ay arasına girmesiyle Ay’ın Dünya’nın gölge konisine girdiğini ve tam Ay tutulmasında tam gölgede kaldığını açıklamak.',
      curriculumOutcome: 'FB.6.1.3 — Ay tutulmasının oluşumu',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Solda Güneş, ortada Dünya, sağda Ay. Dünya’nın arkasında oluşan gölge konisine giren Ay’ın parlaklığı azalır ve tam gölge bölgesinde bakır-kızıl ton alır.',
      visualElements: [
        { id: 'earth-center', label: 'Ortada Dünya', role: 'hero' },
        { id: 'earth-shadow-cone', label: 'Dünya’nın gölge konisi', role: 'effect' },
        { id: 'moon-entering-umbra', label: 'Gölgeye giren Ay', role: 'hero' },
      ],
      animations: [
        { id: 'a8-1', target: 'earth-shadow-cone', type: 'draw', startRatio: 0.1, endRatio: 0.45, description: 'Dünya’nın arkasında gölge konisi oluşur.' },
        { id: 'a8-2', target: 'moon-entering-umbra', type: 'move', startRatio: 0.35, endRatio: 0.85, description: 'Ay yörüngesinde ilerleyip tam gölgeye girer.' },
      ],
      onScreenTexts: ['GÜNEŞ – DÜNYA – AY', 'Dünya’nın gölgesi Ay’a düşer.'],
      narrationScript:
        'Şimdi diğer tutulmaya bakalım. Güneş ile Ay’ın arasına Dünya girdiğinde Ay tutulması meydana gelir. Dünya, Güneş ışığının Ay’a ulaşmasını engeller. Böylece Ay, Dünya’nın gölge konisine girer. Tam Ay tutulmasında Ay’ın tamamı Dünya’nın tam gölge bölgesinde kalır.',
    },
    {
      id: 'ge-scene-09-dolunay',
      order: 9,
      title: 'Dolunay ve Ay Tutulması',
      subtitle: 'Hangi Ay evresinde gerçekleşir?',
      learningObjective:
        'Ay tutulmasının dolunay evresinde gerçekleştiğini ve yine yörünge eğikliği nedeniyle her dolunayda yaşanmadığını kavramak.',
      curriculumOutcome: 'FB.6.1.3 — Dolunay ve yörünge eğikliği ilişkisi',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Parlak dolunay görünümünden Dünya gölgesine girerek kararan Ay görünümüne geçiş ve 5° eğik yörünge hatırlatması.',
      visualElements: [
        { id: 'full-moon-bright', label: 'Parlak dolunay', role: 'hero' },
        { id: 'eclipsed-moon', label: 'Gölgeye girmiş Ay', role: 'effect' },
      ],
      animations: [
        { id: 'a9-1', target: 'full-moon-bright', type: 'reveal', startRatio: 0.05, endRatio: 0.35, description: 'Parlak dolunay belirir.' },
        { id: 'a9-2', target: 'eclipsed-moon', type: 'transform', startRatio: 0.35, endRatio: 0.85, description: 'Ay gölgeye girdikçe parlaklığı azalır.' },
      ],
      onScreenTexts: ['Dolunay', 'Her dolunayda tutulma olmaz.'],
      narrationScript:
        'Ay tutulması, dolunay evresinde gerçekleşir. Çünkü bu evrede Dünya, Güneş ile Ay arasındadır. Ay, Dünya’nın gölgesine girdiğinde parlak görünümünü kaybeder. Ancak her dolunayda Ay tutulması gerçekleşmez. Bunun nedeni de Ay’ın yörüngesinin eğik olmasıdır.',
    },
    {
      id: 'ge-scene-10-karsilastirma',
      order: 10,
      title: 'İki Tutulma, İki Farklı Dizilim',
      subtitle: 'Güneş tutulması ile Ay tutulmasının farkları',
      learningObjective:
        'İki tutulmayı ortadaki gök cismi, Ay evresi ve gerçekleştiği zaman dilimi (gündüz/gece) bakımından karşılaştırmak.',
      curriculumOutcome: 'FB.6.1.3 — İki tutulmanın karşılaştırılması',
      phase: 'karsilastirma',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Ekran ikiye bölünür: solda Güneş tutulması (Güneş–Ay–Dünya, Gündüz, Yeni Ay), sağda Ay tutulması (Güneş–Dünya–Ay, Gece, Dolunay) animasyonları.',
      visualElements: [
        { id: 'solar-panel', label: 'Güneş tutulması modeli', role: 'comparison' },
        { id: 'lunar-panel', label: 'Ay tutulması modeli', role: 'comparison' },
      ],
      animations: [
        { id: 'a10-1', target: 'solar-panel', type: 'move', startRatio: 0.1, endRatio: 0.55, description: 'Sol panelde Güneş tutulması hareketlenir.' },
        { id: 'a10-2', target: 'lunar-panel', type: 'move', startRatio: 0.45, endRatio: 0.9, description: 'Sağ panelde Ay tutulması hareketlenir.' },
      ],
      onScreenTexts: ['Ay ortada · Gündüz', 'Dünya ortada · Gece'],
      narrationScript:
        'İki tutulma arasındaki en önemli fark, gök cisimlerinin sıralanışıdır. Güneş tutulmasında Ay ortadadır. Ay tutulmasında ise Dünya ortada bulunur. Güneş tutulması gündüz ve yeni ay evresinde, Ay tutulması ise gece ve dolunay evresinde gözlemlenir.',
    },
    {
      id: 'ge-scene-11-gozlem-alani-sure',
      order: 11,
      title: 'Nereden ve Ne Kadar Süreyle İzlenir?',
      subtitle: 'Gözlem alanı ve süre farkı',
      learningObjective:
        'Güneş tutulmasının dar alanda ve daha kısa, Ay tutulmasının ise gece tarafındaki geniş alanda ve daha uzun süre gözlemlendiğini açıklamak.',
      curriculumOutcome: 'FB.6.1.3 — Gözlem alanı ve süre karşılaştırması',
      phase: 'kavram-ayrimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Solda Dünya üzerinde dar Güneş tutulması gölge izi, sağda Dünya’nın tüm gece yarımküresini kapsayan geniş Ay tutulması gözlem alanı ve süre karşılaştırma çubukları.',
      visualElements: [
        { id: 'narrow-path', label: 'Güneş tutulması dar gözlem izi', role: 'diagram' },
        { id: 'wide-night', label: 'Ay tutulması geniş gece alanı', role: 'diagram' },
        { id: 'duration-bars', label: 'Süre karşılaştırma göstergesi', role: 'comparison' },
      ],
      animations: [
        { id: 'a11-1', target: 'narrow-path', type: 'travel', startRatio: 0.05, endRatio: 0.5, description: 'Dar gölge izi Dünya üzerinde ilerler.' },
        { id: 'a11-2', target: 'wide-night', type: 'highlight', startRatio: 0.45, endRatio: 0.85, description: 'Gece yarımküresi vurgulanır.' },
        { id: 'a11-3', target: 'duration-bars', type: 'draw', startRatio: 0.6, endRatio: 0.95, description: 'Ay tutulmasının daha uzun sürdüğü gösterilir.' },
      ],
      onScreenTexts: ['Güneş: Dar alan, daha kısa', 'Ay: Geniş alan, daha uzun'],
      narrationScript:
        'Güneş tutulması Dünya üzerinde daha dar bir bölgede gözlemlenebilir. Ay tutulması ise Dünya’nın Ay’ı görebilen gece tarafındaki çok daha geniş bir alandan izlenebilir. Ayrıca Ay tutulması genellikle Güneş tutulmasına göre daha uzun sürer.',
    },
    {
      id: 'ge-scene-12-turkiye-tutulmalari',
      order: 12,
      title: 'Türkiye’den Gözlemlenen Tutulmalar',
      subtitle: '1999 ve 2006 tam Güneş tutulmaları',
      learningObjective:
        'Türkiye’de 11 Ağustos 1999 ve 29 Mart 2006 tarihlerinde tam Güneş tutulmalarının gözlemlendiğini bilerek astronomiyi günlük yaşamla ilişkilendirmek.',
      curriculumOutcome: 'FB.6.1.3 — Gerçek gözlem verilerinden çıkarım',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Türkiye haritası üzerinde 11 Ağustos 1999 ve 29 Mart 2006 tam Güneş tutulmalarının tarih kartları ve 29 Mart 2006 tutulma hattının güneybatıdan kuzeydoğuya ilerleyişi.',
      visualElements: [
        { id: 'turkey-map', label: 'Türkiye haritası', role: 'hero' },
        { id: 'eclipse-track-2006', label: '29 Mart 2006 gözlem hattı', role: 'diagram' },
        { id: 'timeline-dates', label: '11 Ağustos 1999 ve 29 Mart 2006', role: 'annotation' },
      ],
      animations: [
        { id: 'a12-1', target: 'turkey-map', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Türkiye haritası açılır.' },
        { id: 'a12-2', target: 'eclipse-track-2006', type: 'travel', startRatio: 0.35, endRatio: 0.85, description: 'Tutulma hattı üzerinde hareketli ışık izi ilerler.' },
      ],
      onScreenTexts: ['11 Ağustos 1999 · 29 Mart 2006', 'Türkiye’de gözlemlenen tam Güneş tutulmaları'],
      narrationScript:
        'Güneş tutulmaları yalnızca kitaplarda gördüğümüz olaylar değildir. Türkiye’de de geçmişte tam Güneş tutulmaları gözlemlenmiştir. Örneğin 11 Ağustos 1999 ve 29 Mart 2006 tarihlerinde ülkemizden izlenebilen tam tutulmalar gerçekleşmiştir. Bu olaylar, astronominin günlük yaşamla nasıl bağlantılı olduğunu gösterir.',
    },
    {
      id: 'ge-scene-13-fergani-ve-bettani',
      order: 13,
      title: 'Geçmişten Günümüze Astronomi',
      subtitle: 'Ferganî ve Bettânî’nin katkıları',
      learningObjective:
        'Ferganî’nin tutulma zamanlarını belirleme yöntemlerini, Bettânî’nin ise Ay yörünge hesaplamalarını ve halkalı Güneş tutulmasını hesapladığını tanımak.',
      curriculumOutcome: 'FB.6.1.3 — Bilim tarihi katkıları',
      phase: 'derinlestirme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Solda Ferganî’nin tutulma zamanı ve gök cismi konum çizimleri, sağda Bettânî’nin yörünge hesaplamaları ve halkalı Güneş tutulması geometrisi.',
      visualElements: [
        { id: 'fergani-card', label: 'Ferganî – Tutulma zamanları', role: 'concept' },
        { id: 'bettani-card', label: 'Bettânî – Yörünge ve halkalı tutulma hesabı', role: 'concept' },
      ],
      animations: [
        { id: 'a13-1', target: 'fergani-card', type: 'draw', startRatio: 0.1, endRatio: 0.5, description: 'Ferganî’nin tutulma zamanlama çizimleri belirir.' },
        { id: 'a13-2', target: 'bettani-card', type: 'draw', startRatio: 0.5, endRatio: 0.92, description: 'Bettânî’nin yörünge ve halkalı tutulma modeli çizilir.' },
      ],
      onScreenTexts: ['FERGANÎ – Tutulma zamanları', 'BETTÂNÎ – Astronomik hesaplamalar'],
      narrationScript:
        'Geçmişte bilim insanları gökyüzünü dikkatle gözlemleyerek önemli çalışmalar yaptı. Ferganî, Güneş ve Ay tutulmalarının zamanlarını belirlemeye yönelik yöntemler geliştirdi. Bettânî ise Ay’ın yörünge hesaplamalarını geliştirdi ve Güneş tutulmasının halka şeklinde de gerçekleşebileceğini hesapladı. Bu çalışmalar astronomi biliminin ilerlemesine katkı sağladı.',
    },
    {
      id: 'ge-scene-14-halkali-tutulma',
      order: 14,
      title: 'Halka Şeklinde Güneş Tutulması',
      subtitle: 'Bettânî’nin hesapladığı görünüm',
      learningObjective:
        'Ay’ın görünen boyutunun Güneş’i tamamen kapatmaya yetmediği durumlarda çevrede parlak bir halka oluştuğunu ve buna halkalı Güneş tutulması dendiğini açıklamak.',
      curriculumOutcome: 'FB.6.1.3 — Halkalı Güneş tutulması',
      phase: 'kavram-ogretimi',
      durationSec: 15,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Ay diski Güneş diskinin önünden geçerken merkezi kapatır ancak görünen boyutu daha küçük kaldığı için Güneş’in çevresinde parlak bir halka kalır.',
      visualElements: [
        { id: 'sun-disc', label: 'Güneş diski', role: 'hero' },
        { id: 'moon-annular', label: 'Merkezi kapatan Ay diski', role: 'effect' },
      ],
      animations: [
        { id: 'a14-1', target: 'moon-annular', type: 'move', startRatio: 0.1, endRatio: 0.75, description: 'Ay Güneş’in merkezine hizalanır ve parlak halka oluşur.' },
      ],
      onScreenTexts: ['Halkalı Güneş Tutulması', 'Merkez kapanır, çevrede parlak halka kalır'],
      narrationScript:
        'Bazı Güneş tutulmalarında Ay, Güneş’i tamamen kapatamaz. Bu durumda Güneş’in çevresinde parlak bir halka görünür. Buna halkalı Güneş tutulması denir. Bettânî’nin astronomi çalışmalarında bu olayın hesaplanması önemli bir yere sahiptir.',
    },
    {
      id: 'ge-scene-15-model-olustur',
      order: 15,
      title: 'Kendi Tutulma Modelini Oluştur',
      subtitle: 'Farklı büyüklükte üç küre ile modelleme',
      learningObjective:
        'Güneş (büyük), Dünya (orta) ve Ay’ı (küçük) temsil eden nesnelerle Güneş ve Ay tutulması modellerini doğru sırayla kurmak.',
      curriculumOutcome: 'FB.6.1.4 — Bilimsel model oluşturma',
      phase: 'uygulama',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Bir masa üzerinde büyük küre (Güneş / el feneri), orta küre (Dünya) ve küçük küre (Ay). Önce Güneş tutulması (Büyük – Küçük – Orta), ardından Ay tutulması (Büyük – Orta – Küçük) dizilir.',
      visualElements: [
        { id: 'model-table', label: 'Eğitim maketi masası', role: 'background' },
        { id: 'three-spheres', label: 'Büyük, orta ve küçük küreler', role: 'hero' },
        { id: 'model-shadows', label: 'Işık ve gölge oluşumu', role: 'effect' },
      ],
      animations: [
        { id: 'a15-1', target: 'three-spheres', type: 'move', startRatio: 0.25, endRatio: 0.55, description: 'Güneş tutulması modeli (Büyük–Küçük–Orta) kurulur.' },
        { id: 'a15-2', target: 'three-spheres', type: 'move', startRatio: 0.6, endRatio: 0.92, description: 'Ay tutulması modeli (Büyük–Orta–Küçük) kurulur.' },
      ],
      onScreenTexts: ['Model oluştur!', 'Güneş (Büyük) · Dünya (Orta) · Ay (Küçük)'],
      narrationScript:
        'Şimdi sıra sende. Güneş, Dünya ve Ay’ı temsil eden üç farklı büyüklükte nesne düşün. En büyük nesne Güneş’i, orta büyüklükteki Dünya’yı, en küçük nesne ise Ay’ı temsil etsin. Güneş tutulmasında küçük nesneyi ortaya, Ay tutulmasında orta büyüklükteki nesneyi ortaya yerleştirmelisin.',
    },
    {
      id: 'ge-scene-16-hatali-model',
      order: 16,
      title: 'Hatalı Modeli Düzelt',
      subtitle: 'Modeldeki hatayı bul ve kanıtla güncelle',
      learningObjective:
        'Yanlış kurulmuş bir tutulma modelindeki sıralama hatasını fark edip bilimsel kanıtlara göre doğru dizilime güncellemek.',
      curriculumOutcome: 'FB.6.1.4 — Yanlış modeli belirleme ve güncelleme',
      phase: 'yanilgi-giderme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#DC2626',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Üç küre yanlış sırayla yerleştirilmiştir (Ay ortada iken Ay Tutulması etiketi). Düşünme süresinden sonra hata vurgulanır ve Dünya ile Ay yer değiştirerek doğru Ay Tutulması modeli kurulur.',
      visualElements: [
        { id: 'wrong-model', label: 'Hatalı dizilmiş küreler', role: 'warning' },
        { id: 'corrected-model', label: 'Düzeltilmiş Ay tutulması modeli', role: 'feedback' },
      ],
      animations: [
        { id: 'a16-1', target: 'wrong-model', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Hatalı model sabit gösterilir.' },
        { id: 'a16-2', target: 'corrected-model', type: 'transform', startRatio: 0.55, endRatio: 0.95, description: 'Cisimler doğru konuma hareket eder ve gölge konisi oluşur.' },
      ],
      onScreenTexts: ['Hata nerede?', 'Bu model hangi tutulmayı gösteriyor?'],
      narrationSegments: [
        {
          text: 'Bir bilim insanı model oluşturduğunda modelini yeni bilgilerle kontrol eder. Peki, bu modelde hangi cismin yeri yanlış? Biraz düşün.',
          pauseAfterSec: 3,
        },
        {
          text: 'Güneş tutulması için Ay’ın Güneş ile Dünya arasında olması gerekir. Ay tutulmasında ise Dünya, Güneş ile Ay’ın arasında yer almalıdır.',
        },
      ],
      narrationScript:
        'Bir bilim insanı model oluşturduğunda modelini yeni bilgilerle kontrol eder. Peki, bu modelde hangi cismin yeri yanlış? Biraz düşün. Güneş tutulması için Ay’ın Güneş ile Dünya arasında olması gerekir. Ay tutulmasında ise Dünya, Güneş ile Ay’ın arasında yer almalıdır.',
    },
    {
      id: 'ge-scene-17a-soru-1',
      order: 17,
      title: 'Hızlı Bilgi Kontrolü · Soru 1',
      subtitle: 'Düşün ve cevabı bul',
      learningObjective: 'Güneş tutulmasında ortadaki gök cisminin Ay olduğunu pekiştirmek.',
      curriculumOutcome: 'FB.6.1.3 — Değerlendirme',
      phase: 'degerlendirme',
      durationSec: 14,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Soru 1 kartı ve üç gök cismi seçeneği. Kısa düşünme süresinin ardından doğru cevap olan Ay vurgulanır.',
      visualElements: [
        { id: 'q1-card', label: 'Soru 1 kartı', role: 'hero' },
        { id: 'q1-answer', label: 'Doğru cevap: Ay', role: 'feedback' },
      ],
      animations: [
        { id: 'a17a-1', target: 'q1-card', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Soru ve seçenekler görünür.' },
        { id: 'a17a-2', target: 'q1-answer', type: 'highlight', startRatio: 0.55, endRatio: 0.95, description: 'Doğru cevap vurgulanır.' },
      ],
      onScreenTexts: ['Güneş tutulmasında ortada hangi gök cismi bulunur?', 'Cevap: Ay'],
      narrationSegments: [
        {
          text: 'Hızlı bilgi kontrolü! İlk soru: Güneş tutulmasında ortada hangi gök cismi bulunur?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap: Ay! Güneş ile Dünya’nın arasına Ay girer.',
        },
      ],
      narrationScript:
        'Hızlı bilgi kontrolü! İlk soru: Güneş tutulmasında ortada hangi gök cismi bulunur? Doğru cevap: Ay! Güneş ile Dünya’nın arasına Ay girer.',
    },
    {
      id: 'ge-scene-17b-soru-2',
      order: 18,
      title: 'Hızlı Bilgi Kontrolü · Soru 2',
      subtitle: 'Düşün ve cevabı bul',
      learningObjective: 'Ay tutulmasının dolunay evresinde gerçekleştiğini pekiştirmek.',
      curriculumOutcome: 'FB.6.1.3 — Değerlendirme',
      phase: 'degerlendirme',
      durationSec: 14,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Soru 2 kartı ve Ay evreleri seçenekleri. Düşünme süresinin ardından Dolunay vurgulanır.',
      visualElements: [
        { id: 'q2-card', label: 'Soru 2 kartı', role: 'hero' },
        { id: 'q2-answer', label: 'Doğru cevap: Dolunay', role: 'feedback' },
      ],
      animations: [
        { id: 'a17b-1', target: 'q2-card', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Soru görünür.' },
        { id: 'a17b-2', target: 'q2-answer', type: 'highlight', startRatio: 0.55, endRatio: 0.95, description: 'Dolunay cevabı açılır.' },
      ],
      onScreenTexts: ['Ay tutulması hangi Ay evresinde gerçekleşir?', 'Cevap: Dolunay'],
      narrationSegments: [
        {
          text: 'İkinci soru: Ay tutulması hangi Ay evresinde gerçekleşir?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap: Dolunay! Dünya, Güneş ile Ay’ın arasındadır.',
        },
      ],
      narrationScript:
        'İkinci soru: Ay tutulması hangi Ay evresinde gerçekleşir? Doğru cevap: Dolunay! Dünya, Güneş ile Ay’ın arasındadır.',
    },
    {
      id: 'ge-scene-17c-soru-3',
      order: 19,
      title: 'Hızlı Bilgi Kontrolü · Soru 3',
      subtitle: 'Düşün ve cevabı bul',
      learningObjective: 'Yörünge eğikliği nedeniyle her dolunayda Ay tutulması olmadığını pekiştirmek.',
      curriculumOutcome: 'FB.6.1.3 — Değerlendirme',
      phase: 'degerlendirme',
      durationSec: 15,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Soru 3 kartı ve Evet/Hayır seçenekleri. Düşünme süresinin ardından Hayır ve ~5° yörünge eğikliği gerekçesi vurgulanır.',
      visualElements: [
        { id: 'q3-card', label: 'Soru 3 kartı', role: 'hero' },
        { id: 'q3-answer', label: 'Doğru cevap: Hayır', role: 'feedback' },
      ],
      animations: [
        { id: 'a17c-1', target: 'q3-card', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Soru görünür.' },
        { id: 'a17c-2', target: 'q3-answer', type: 'highlight', startRatio: 0.55, endRatio: 0.95, description: 'Hayır cevabı ve 5° eğim açıklaması açılır.' },
      ],
      onScreenTexts: ['Her dolunayda Ay tutulması olur mu?', 'Cevap: Hayır'],
      narrationSegments: [
        {
          text: 'Üçüncü soru: Her dolunayda Ay tutulması olur mu?',
          pauseAfterSec: 3,
        },
        {
          text: 'Doğru cevap: Hayır! Ay’ın yörüngesi yaklaşık beş derece eğik olduğu için her dolunayda tutulma olmaz.',
        },
      ],
      narrationScript:
        'Üçüncü soru: Her dolunayda Ay tutulması olur mu? Doğru cevap: Hayır! Ay’ın yörüngesi yaklaşık beş derece eğik olduğu için her dolunayda tutulma olmaz.',
    },
    {
      id: 'ge-scene-18-konu-ozeti',
      order: 20,
      title: 'Konunun Özeti',
      subtitle: 'Üç temel fikirle kalıcı özet',
      learningObjective:
        'Güneş tutulması, Ay tutulması ve yörünge eğikliği bilgilerini bütüncül olarak özetlemek.',
      curriculumOutcome: 'FB.6.1.3 & FB.6.1.4 — Bütüncül özet',
      phase: 'ozet',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Üç ana görsel odak kartı: 1) Güneş tutulması modeli, 2) Ay tutulması modeli, 3) Yörünge eğikliği (~5°). Her görselin yanında en fazla iki kısa ifade.',
      visualElements: [
        { id: 'summary-solar', label: 'Güneş tutulması modeli', role: 'concept' },
        { id: 'summary-lunar', label: 'Ay tutulması modeli', role: 'concept' },
        { id: 'summary-tilt', label: 'Yörünge eğikliği', role: 'concept' },
      ],
      animations: [
        { id: 'a18-1', target: 'summary-solar', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Güneş tutulması özeti vurgulanır.' },
        { id: 'a18-2', target: 'summary-lunar', type: 'reveal', startRatio: 0.35, endRatio: 0.7, description: 'Ay tutulması özeti vurgulanır.' },
        { id: 'a18-3', target: 'summary-tilt', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Yörünge eğikliği özeti vurgulanır.' },
      ],
      onScreenTexts: [
        'Güneş Tutulması: Ay ortada · Yeni Ay',
        'Ay Tutulması: Dünya ortada · Dolunay',
        'Yörünge Eğikliği: ~5° · Her ay olmaz',
      ],
      narrationScript:
        'Artık iki tutulmanın nasıl oluştuğunu biliyorsun. Güneş tutulmasında Ay, Güneş ile Dünya arasına girer. Ay tutulmasında ise Dünya, Güneş ile Ay arasındadır. Güneş tutulması yeni ayda, Ay tutulması dolunayda gerçekleşir. Ancak yörünge eğikliği nedeniyle her yeni ayda veya dolunayda tutulma yaşanmaz. Unutma, doğru bilimsel modeller gözlem ve kanıtlarla geliştirilir.',
    },
    {
      id: 'ge-scene-19-dusun-ve-yorumla',
      order: 21,
      title: 'Düşün ve Yorumla',
      subtitle: 'Gündüz aniden kararsaydı ne olurdu?',
      learningObjective:
        'Güneş tutulmasının doğadaki canlılar ve insanlar üzerindeki olası etkilerini bilimsel gözlem temelinde yorumlamak.',
      curriculumOutcome: 'FB.6.1.3 — Bilimsel gözlem ve yorumlama',
      phase: 'kapanis',
      durationSec: 17,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: SPACE_SLATE_BG,
      visualDescription:
        'Gündüz vakti Güneş tutulması yaşanan doğal bir ortamda insanlar özel gözlükle gözlem yapar, kuşlar sakinleşip yuvasına yönelir; ardından sahne sakin bir uzay görüntüsüyle tamamlanır.',
      visualElements: [
        { id: 'nature-eclipse', label: 'Doğal ortamda tutulma gözlemi', role: 'hero' },
        { id: 'calm-space', label: 'Sakin uzay kapanışı', role: 'background' },
      ],
      animations: [
        { id: 'a19-1', target: 'nature-eclipse', type: 'reveal', startRatio: 0, endRatio: 0.65, description: 'Doğal ortamda ışık değişimi ve canlı tepkileri gösterilir.' },
        { id: 'a19-2', target: 'calm-space', type: 'crossfade', startRatio: 0.65, endRatio: 1, description: 'Sakin uzay görüntüsüyle kapanış yapılır.' },
      ],
      onScreenTexts: ['Gündüz aniden kararsaydı ne olurdu?'],
      narrationScript:
        'Son bir soru: Gündüz vakti aniden hava kararmaya başlasaydı çevrendeki insanlar ve hayvanlar nasıl tepki verebilirdi? Sence böyle bir olayın doğadaki canlıların davranışları üzerinde nasıl bir etkisi olurdu? Bu soruyu düşün ve kendi yorumunu oluştur.',
    },
  ],
};
