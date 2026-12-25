import type { PreviewLessonProject, PreviewNarrationSegment, PreviewSceneDefinition } from '../types';

const LAB_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '7. Sınıf • Fen Bilimleri';

const C = {
  rich: '#E5484D',
  poor: '#4C8DFF',
  accent: '#FFC857',
  ink: '#0F172A',
  success: '#10B981',
  violet: '#7C3AED',
  teal: '#0D9488',
} as const;

function joinSegments(segments: PreviewNarrationSegment[]): string {
  return segments.map((s) => s.text.trim()).filter(Boolean).join(' ');
}

function estimateDurationSec(segments: PreviewNarrationSegment[], minSec = 14): number {
  const text = joinSegments(segments);
  const words = text.split(/\s+/).filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + (s.pauseAfterSec ?? 0), 0);
  // Natural Turkish teaching pace ~2.1 words/sec + pauses + tiny buffer
  return Math.max(minSec, Math.ceil(words / 2.05 + pauses + 2));
}

function makeScene(
  def: Omit<PreviewSceneDefinition, 'narrationScript' | 'durationSec' | 'backgroundGradient' | 'badgeLabel'> & {
    narrationSegments: PreviewNarrationSegment[];
    durationSec?: number;
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE_LABEL,
    backgroundGradient: LAB_BG,
    narrationScript: joinSegments(def.narrationSegments),
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
  };
}

export const dolasimSistemiProject: PreviewLessonProject = {
  id: 'preview-dolasim-sistemi',
  slug: 'dolasim-sistemi',
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Vücudumuzdaki Sistemler',
  topicTitle: 'Dolaşım Sistemi',
  sourceRoute:
    'https://www.derstakip.net/7-sinif/fen-bilimleri/vucudumuzdaki-sistemler/dolasim-sistemi',
  outcomes: [
    'FB.7.3.3a — Dolaşım sistemini oluşturan yapı ve organların niteliklerini tanımlar.',
    'FB.7.3.3b — Model üzerinde dolaşım sistemini inceleyip gözlem verisi kaydeder.',
    'FB.7.3.3c — Kalp, damarlar ve kanın görevlerini açıklar.',
    'FB.7.3.4a–c — Kan ve organ bağışına yönelik mantıksal temellendirme yapar, çelişkiyi tespit eder ve geçerli fikir oluşturur.',
    'FB.7.3.5a–ç — Güvenilir sağlık bilgisi için araç belirler, bilgi bulur, doğrular ve kaydeder.',
  ],
  chapters: [
    {
      id: 'ch-giris-kalp',
      title: 'Giriş ve Kalbin Çalışması',
      sceneIds: [
        'scene-00-giris-ve-hedefler',
        'ds-scene-01-merdiven-sirri',
        'ds-scene-02-tasima-agi',
        'ds-scene-03-kalp-pompa',
        'ds-scene-04-nabzini-bul',
        'ds-scene-05-merdiven-cevabi',
      ],
    },
    {
      id: 'ch-damar-dolasim',
      title: 'Damarlar ve Kan Dolaşımı',
      sceneIds: [
        'ds-scene-06-uc-damar',
        'ds-scene-07-model-laboratuvari',
        'ds-scene-08-kucuk-dolasim',
        'ds-scene-09-buyuk-dolasim',
      ],
    },
    {
      id: 'ch-kan-bilesenleri',
      title: 'Kanın Yapısı ve Görevleri',
      sceneIds: [
        'ds-scene-10-plazma',
        'ds-scene-11-alyuvar',
        'ds-scene-12-akyuvar',
        'ds-scene-13-kan-pulcuklari',
      ],
    },
    {
      id: 'ch-bagis',
      title: 'Kan ve Organ Bağışı',
      sceneIds: [
        'ds-scene-14-bir-unite-umut',
        'ds-scene-15-dayanisma-zinciri',
        'ds-scene-16-celiskiyi-yakala',
        'ds-scene-17-organ-bagisi',
      ],
    },
    {
      id: 'ch-saglik-kapanis',
      title: 'Sağlık, Bilgi Okuryazarlığı ve Özet',
      sceneIds: [
        'ds-scene-18-kalp-dostu-gun',
        'ds-scene-19-hareket-zamani',
        'ds-scene-20-bilgi-dedektifi',
        'ds-scene-21-buyuk-resim',
        'ds-scene-22-son-gorev',
      ],
    },
  ],
  scenes: [
    makeScene({
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Dolaşım Sistemi',
      subtitle: 'Kalp, damarlar ve kan nasıl çalışır?',
      learningObjective:
        'Dersin başlığını, üç temel öğrenme hedefini ve konuya hangi merak sorusuyla başlayacağımızı görmek.',
      curriculumOutcome: 'FB.7.3.3 — Dolaşım sistemini oluşturan yapı ve organlar',
      phase: 'giris',
      transition: 'crossfade',
      accentColor: C.rich,
      visualDescription:
        'Ders başlığı, üç öğrenme hedefi kartı ve başlangıç adımını gösteren yol haritası.',
      visualElements: [
        { id: 'lesson-title', label: 'Dolaşım Sistemi başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Üç öğrenme hedefi', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Başlık belirir.' },
        { id: 'a2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Hedef kartları görünür.' },
        { id: 'a3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı vurgulanır.' },
      ],
      onScreenTexts: ['Dolaşım Sistemi', '7. Sınıf • Fen Bilimleri', 'Bu Derste Neler Öğreneceğiz?'],
      narrationSegments: [
        {
          text: 'Merhaba! Bu dersimizin konusu dolaşım sistemi. Kalbin, damarların ve kanın vücudumuzda nasıl çalıştığını, küçük ve büyük dolaşımı ve kalbimizi nasıl koruyacağımızı birlikte keşfedeceğiz. Hazırsanız merak uyandıran bir soruyla başlayalım.',
        },
      ],
      durationSec: 18,
    }),

    makeScene({
      id: 'ds-scene-01-merdiven-sirri',
      order: 1,
      title: 'Merdivenin Sırrı',
      subtitle: 'Kalbin neden birden hızlandı?',
      learningObjective: 'Günlük yaşam olayıyla ön bilgileri harekete geçirip tahmin oluşturmak.',
      curriculumOutcome: 'FB.7.3.3',
      phase: 'merak-uyandirma',
      transition: 'crossfade',
      accentColor: C.rich,
      visualDescription:
        'Merdivenleri koşarak çıkan bir öğrenci, göğsünde atan kalp ve ardından açılan ders başlığı.',
      visualElements: [
        { id: 'student-stairs', label: 'Merdiven çıkan öğrenci', role: 'hero' },
        { id: 'beating-heart', label: 'Göğüste atan kalp', role: 'effect' },
        { id: 'title-card', label: 'Dolaşım Sistemi başlığı', role: 'label' },
      ],
      animations: [
        { id: 'a1', target: 'student-stairs', type: 'move', startRatio: 0, endRatio: 0.35, description: 'Öğrenci basamakları çıkar.' },
        { id: 'a2', target: 'beating-heart', type: 'pulse', startRatio: 0.25, endRatio: 0.75, description: 'Kalp hızlı atar.' },
        { id: 'a3', target: 'title-card', type: 'reveal', startRatio: 0.78, endRatio: 1, description: 'Başlık görünür.' },
      ],
      onScreenTexts: ['Güm güm güm! Neden?', 'Dolaşım Sistemi'],
      narrationSegments: [
        {
          text: 'Merdivenleri koşarak çıktın. Göğsünde güm güm sesi! Az önce sakin olan kalbin neden birden hızlandı? Aklında bir tahmin tut.',
          pauseAfterSec: 4,
        },
        {
          text: 'Cevabı birlikte bulacağız. Konumuz: dolaşım sistemi.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-02-tasima-agi',
      order: 2,
      title: 'Vücudun Taşıma Ağı',
      subtitle: 'Hücrelere gelir, hücrelerden gider',
      learningObjective: 'Dolaşım sisteminin görevini ve kalp, damar, kan olmak üzere üç parçasını açıklamak.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      accentColor: C.poor,
      visualDescription:
        'Sade vücut silüeti ve damar ağı, büyütülmüş tek hücreye giren/çıkan maddeler ve üç ana yapı.',
      visualElements: [
        { id: 'body-silhouette', label: 'Vücut silüeti ve damar ağı', role: 'diagram' },
        { id: 'single-cell', label: 'Büyütülmüş hücre', role: 'hero' },
        { id: 'system-parts', label: 'Kalp • Damar • Kan', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'single-cell', type: 'travel', startRatio: 0, endRatio: 0.35, description: 'Oksijen, besin ve hormon girer.' },
        { id: 'a2', target: 'single-cell', type: 'travel', startRatio: 0.35, endRatio: 0.65, description: 'Karbondioksit ve atıklar çıkar.' },
        { id: 'a3', target: 'system-parts', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Kalp, damar ve kan vurgulanır.' },
      ],
      onScreenTexts: [
        'Getirir: oksijen, besin, hormon',
        'Götürür: karbondioksit, atık',
        'Kalp • Damar • Kan',
      ],
      narrationSegments: [
        {
          text: 'Hücrelerine sürekli oksijen, besin ve hormon gerekir. Oluşan karbondioksit ve zararlı atıkların da uzaklaştırılması gerekir. Bu taşıma işini kalp, damarlar ve kandan oluşan dolaşım sistemi yapar.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-03-kalp-pompa',
      order: 3,
      title: 'Kalp: Durmayan Pompa',
      subtitle: 'Özel kas dokusu ve ritmik çalışma',
      learningObjective: 'Kalbin konumunu, özel kas dokusundan oluştuğunu ve kasılıp gevşeyerek kan pompaladığını tanımlamak.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      accentColor: C.rich,
      visualDescription:
        'Göğüs boşluğunda akciğerler arasında hafif sola yakın kalp, kas dokusu büyüteci ve kasılma–gevşeme döngüsü.',
      visualElements: [
        { id: 'thorax', label: 'Göğüs kafesi ve akciğerler', role: 'background' },
        { id: 'heart-muscle', label: 'Özel kas dokusu büyüteci', role: 'detail' },
        { id: 'pump-cycle', label: 'Kasıl → pompala / Gevşe → dol', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'thorax', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Kalbin yeri gösterilir.' },
        { id: 'a2', target: 'heart-muscle', type: 'pulse', startRatio: 0.35, endRatio: 0.68, description: 'Kasılma ile kan pompalanır.' },
        { id: 'a3', target: 'pump-cycle', type: 'pulse', startRatio: 0.68, endRatio: 1, description: 'Gevşeme ile kalp dolar.' },
      ],
      onScreenTexts: ['Özel kas dokusu', 'Kasıl → pompala', 'Gevşe → dol'],
      narrationSegments: [
        {
          text: 'Kalp, göğüs boşluğunda bulunan, özel kas dokusundan yapılmış hayati bir organdır. Kasıldığında kanı damarlara pompalar. Gevşediğinde içine yeniden kan dolar. Böylece kan kesintisiz dolaşır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-04-nabzini-bul',
      order: 4,
      title: 'Nabzını Bul',
      subtitle: 'Kanın atardamar duvarına vuru etkisi',
      learningObjective: 'Nabzı tanımlamak ve sağlıklı yetişkinde dinlenme aralığını bilmek.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'uygulama',
      transition: 'slide-left',
      accentColor: C.rich,
      visualDescription:
        'Bilek yakın planında işaret ve orta parmak, atardamar kesitinde basınç dalgası ve 60–100 etiketi.',
      visualElements: [
        { id: 'wrist', label: 'Bilek yakın planı ve parmaklar', role: 'hero' },
        { id: 'artery-wave', label: 'Atardamar dalgası', role: 'diagram' },
        { id: 'bpm-label', label: 'Yetişkin, dinlenme: 60–100', role: 'label' },
      ],
      animations: [
        { id: 'a1', target: 'wrist', type: 'slide-in', startRatio: 0, endRatio: 0.3, description: 'Parmaklar bileğe iner.' },
        { id: 'a2', target: 'artery-wave', type: 'pulse', startRatio: 0.3, endRatio: 0.65, description: 'Dalga ilerler.' },
        { id: 'a3', target: 'bpm-label', type: 'reveal', startRatio: 0.65, endRatio: 1, description: '60–100 aralığı görünür.' },
      ],
      onScreenTexts: ['Nabız', 'Yetişkin, dinlenme: dakikada 60–100', 'Şimdi sen dene'],
      narrationSegments: [
        {
          text: 'İşaret ve orta parmağını bileğinin iç kısmına hafifçe bastır. Hissettiğin vuruş nabızdır: kanın atardamar duvarına yaptığı vuru etkisi. Sağlıklı bir yetişkinde dinlenirken nabız genellikle dakikada altmış ile yüz arasındadır.',
          pauseAfterSec: 6,
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-05-merdiven-cevabi',
      order: 5,
      title: 'Merdivenin Cevabı',
      subtitle: 'Kaslar daha çok oksijen ister',
      learningObjective: 'Hareket sırasında kasların oksijen ve enerji ihtiyacının artmasının kalp atışını hızlandırdığını açıklamak.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: C.rich,
      visualDescription:
        'Oturan ve merdiven çıkan öğrenci karşılaştırması ile altta sakin ritimden hızlı ritme geçen nabız çizgisi.',
      visualElements: [
        { id: 'rest-vs-stairs', label: 'Dinlenme ve merdiven panelleri', role: 'comparison' },
        { id: 'pulse-line', label: 'Nabız ritim çizgisi', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'rest-vs-stairs', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Soru ve iki durum görünür.' },
        { id: 'a2', target: 'pulse-line', type: 'travel', startRatio: 0.35, endRatio: 0.72, description: 'Ritim hızlanır.' },
        { id: 'a3', target: 'rest-vs-stairs', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Cevap vurgulanır.' },
      ],
      onScreenTexts: ['Kaslar daha çok oksijen ister → kalp hızlanır'],
      narrationSegments: [
        {
          text: 'Dinlenirken mi, merdivenden sonra mı nabız daha hızlı?',
          pauseAfterSec: 4,
        },
        {
          text: 'Merdivenden sonra. Çünkü kasların daha fazla oksijene ve enerjiye ihtiyaç duyar. Kalbin de bunu yetiştirmek için hızlanır. İlk sorumuzun cevabı buydu!',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-06-uc-damar',
      order: 6,
      title: 'Üç Damar, Üç Görev',
      subtitle: 'Atardamar, toplardamar ve kılcal damar',
      learningObjective: 'Atardamar, toplardamar ve kılcal damarların yön ve görevlerini, Malpighi katkısını tanımlamak.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      accentColor: C.poor,
      visualDescription:
        'Kalp → doku → kalp yönünde üç damar türü, kılcal damar alışveriş büyüteci ve mikroskop simgesiyle Malpighi.',
      visualElements: [
        { id: 'artery', label: 'Atardamar: kalpten', role: 'diagram' },
        { id: 'vein', label: 'Toplardamar: kalbe', role: 'diagram' },
        { id: 'capillary', label: 'Kılcal damar: alışveriş', role: 'detail' },
      ],
      animations: [
        { id: 'a1', target: 'artery', type: 'travel', startRatio: 0, endRatio: 0.4, description: 'Atar ve toplardamar yönleri.' },
        { id: 'a2', target: 'capillary', type: 'camera-zoom', startRatio: 0.4, endRatio: 0.75, description: 'Kılcal damar alışverişi.' },
        { id: 'a3', target: 'capillary', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'Malpighi mikroskop notu.' },
      ],
      onScreenTexts: [
        'Atardamar: kalpten',
        'Toplardamar: kalbe',
        'Kılcal: alışveriş',
        'Malpighi',
      ],
      narrationSegments: [
        {
          text: 'Kanı kalpten organlara götüren damar atardamardır. Vücuttan kalbe getiren damar toplardamardır. İkisini çok ince kılcal damarlar bağlar. Madde ve gaz alışverişi burada olur. Marcello Malpighi, kılcal damarları mikroskopla gözlemledi.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-07-model-laboratuvari',
      order: 7,
      title: 'Model Laboratuvarı',
      subtitle: 'Gözlem yap ve veriyi kaydet',
      learningObjective: 'Model üzerinde akış yönlerini inceleyip gözlem tablosuna kaydetmek.',
      curriculumOutcome: 'FB.7.3.3b',
      phase: 'uygulama',
      transition: 'slide-left',
      accentColor: C.teal,
      visualDescription:
        'Sade kalp–damar modeli ve üç satırlı gözlem tablosu: Damar | Akış yönü | Görevi.',
      visualElements: [
        { id: 'heart-model', label: 'Sade kalp–damar modeli', role: 'diagram' },
        { id: 'observation-table', label: 'Gözlem tablosu', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'heart-model', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Oklar incelenir.' },
        { id: 'a2', target: 'observation-table', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Tablo satırları dolar.' },
      ],
      onScreenTexts: ['Damar | Akış yönü | Görevi', 'Oklara bakarak kaydet'],
      narrationSegments: [
        {
          text: 'Şimdi sen gözlemcisin. Defterine üç sütun çiz: damar, akış yönü, görevi. Oklara bakarak kaydet.',
          pauseAfterSec: 6,
        },
        {
          text: 'Atardamarda kan kalpten uzaklaşır. Toplardamarda kalbe döner. Kılcal damarda ise madde alışverişi olur.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-08-kucuk-dolasim',
      order: 8,
      title: 'Küçük Kan Dolaşımı',
      subtitle: 'Kalbin sağı → akciğer → kalbin solu',
      learningObjective: 'Küçük dolaşımın yolunu, gaz değişimini ve İbnü’n Nefîs’in keşfini açıklamak.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      accentColor: C.poor,
      visualDescription:
        'Kalp ve akciğer şeması; mavi parçacıklar akciğerde CO₂ bırakıp O₂ alır ve yalnız orada kırmızıya döner.',
      visualElements: [
        { id: 'pulmonary-loop', label: 'Kalp–akciğer döngüsü', role: 'diagram' },
        { id: 'gas-exchange', label: 'CO₂ çıkışı, O₂ girişi', role: 'effect' },
        { id: 'ibn-nafis', label: 'İbnü’n Nefîs notu', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'pulmonary-loop', type: 'travel', startRatio: 0, endRatio: 0.35, description: 'Oksijence fakir kan akciğere gider.' },
        { id: 'a2', target: 'gas-exchange', type: 'transform', startRatio: 0.35, endRatio: 0.68, description: 'Akciğerde O₂ alır, kırmızıya döner.' },
        { id: 'a3', target: 'ibn-nafis', type: 'reveal', startRatio: 0.68, endRatio: 1, description: 'Sol tarafa döner ve İbnü’n Nefîs görünür.' },
      ],
      onScreenTexts: [
        'Küçük dolaşım: kalp → akciğer → kalp',
        'İbnü’n Nefîs',
        'Mavi = oksijence fakir (şema rengi)',
      ],
      narrationSegments: [
        {
          text: 'Oksijence fakir kan, kalbin sağ tarafından akciğer atardamarıyla akciğerlere gider. Burada karbondioksit bırakır, oksijen alır. Akciğer toplardamarıyla kalbin sol tarafına döner. Bu yolu tıp tarihinde ilk kez İbnü’n Nefîs keşfetti.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-09-buyuk-dolasim',
      order: 9,
      title: 'Büyük Dolaşım ve Karşılaştırma',
      subtitle: 'Harvey (1628) ve akciğer damarı istisnası',
      learningObjective: 'Büyük dolaşımı açıklamak, iki dolaşımı karşılaştırmak ve akciğer damarı yanılgısını gidermek.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'karsilastirma',
      transition: 'crossfade',
      accentColor: C.rich,
      visualDescription:
        'Adım 1: büyük döngü ve Harvey 1628. Adım 2: küçük ve büyük dolaşım karşılaştırması. Adım 3: akciğer damarı istisnası.',
      visualElements: [
        { id: 'systemic-loop', label: 'Büyük dolaşım döngüsü', role: 'diagram' },
        { id: 'comparison-card', label: 'Küçük ve büyük karşılaştırma', role: 'comparison' },
        { id: 'warning-card', label: 'Akciğer damarı istisnası', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'systemic-loop', type: 'travel', startRatio: 0, endRatio: 0.36, description: 'Kırmızı kan vücuda gider, mavi döner.' },
        { id: 'a2', target: 'comparison-card', type: 'compare', startRatio: 0.36, endRatio: 0.72, description: 'Düşünme sonrası karşılaştırma açılır.' },
        { id: 'a3', target: 'warning-card', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Akciğer damarları vurgulanır.' },
      ],
      onScreenTexts: [
        'Büyük: sol → vücut → sağ',
        'Harvey, 1628',
        'Dikkat: Akciğer atardamarı O₂ fakir, toplardamarı O₂ zengin',
      ],
      narrationSegments: [
        {
          text: 'Büyük kan dolaşımında oksijence zengin kan, kalbin solundan bütün vücuda gider. Dokulara besin ve oksijen ulaştırır, sonra kalbin sağına döner. William Harvey kan dolaşımını bin altı yüz yirmi sekizde açıkladı. Peki iki dolaşım nerede başlar, nerede biter, amaçları nedir?',
          pauseAfterSec: 6,
        },
        {
          text: 'Küçük dolaşım sağda başlar, solda biter; kana oksijen kazandırır. Büyük dolaşım solda başlar, sağda biter; dokuları besler. Dikkat! Akciğer atardamarı oksijence fakir, akciğer toplardamarı oksijence zengin kan taşır. Diğer atardamar ve toplardamarlarda durum bunun tersidir.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-10-plazma',
      order: 10,
      title: 'Plazma: Kanın Sıvı Kısmı',
      subtitle: 'Yaklaşık %90 su',
      learningObjective: 'Kanın sıvı kısmının plazma olduğunu ve çözünmüş maddelerle bir kısım karbondioksiti taşıdığını açıklamak.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      accentColor: C.accent,
      visualDescription:
        'Damar içinde sıvı zemin vurgulanır; çözünmüş besin, atık ve bir miktar karbondioksit tanecikleri akar; %90 su damlası.',
      visualElements: [
        { id: 'vessel-plasma', label: 'Damar içi plazma akışı', role: 'diagram' },
        { id: 'water-drop', label: 'Yaklaşık %90 su damlası', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'vessel-plasma', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Sıvı zemin vurgulanır.' },
        { id: 'a2', target: 'water-drop', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Damla %90 dolar.' },
        { id: 'a3', target: 'vessel-plasma', type: 'travel', startRatio: 0.65, endRatio: 1, description: 'Çözünmüş maddeler akar.' },
      ],
      onScreenTexts: ['Plazma: yaklaşık %90 su', 'Çözünmüş besin, atık ve bir miktar CO₂'],
      narrationSegments: [
        {
          text: 'Kanın sıvı kısmına plazma denir. Yaklaşık yüzde doksanı sudur. Çözünmüş besinler ve atıklar plazmada taşınır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-11-alyuvar',
      order: 11,
      title: 'Alyuvar: Taşıyıcı',
      subtitle: 'En kalabalık kan hücresi',
      learningObjective: 'Alyuvarın çekirdeksiz, iki yüzü çukur yapısını ve O₂ ile CO₂ taşınmasındaki görevini açıklamak.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      accentColor: C.rich,
      visualDescription:
        'Tek büyük çekirdeksiz bikonkav disk, arkada çok sayıda küçük alyuvar; O₂ bağlanması ve bırakılması.',
      visualElements: [
        { id: 'rbc-hero', label: 'Büyük alyuvar modeli', role: 'hero' },
        { id: 'gas-dots', label: 'O₂ ve CO₂ tanecikleri', role: 'effect' },
      ],
      animations: [
        { id: 'a1', target: 'rbc-hero', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Alyuvar belirir.' },
        { id: 'a2', target: 'gas-dots', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'O₂ ve CO₂ taşınır.' },
      ],
      onScreenTexts: ['Alyuvar: en kalabalık hücre', 'O₂ ve CO₂ taşınması'],
      narrationSegments: [
        {
          text: 'Kana kırmızı rengini veren, sayıca en fazla olan hücre alyuvardır. Oksijenin ve karbondioksitin taşınmasında görev alır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-12-akyuvar',
      order: 12,
      title: 'Akyuvar: Savunmacı',
      subtitle: 'Çekirdekli savunma hücresi',
      learningObjective: 'Akyuvarın çekirdekli yapısını ve özellikle enfeksiyonlarda sayıca artarak mikroplarla savaştığını açıklamak.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      accentColor: C.violet,
      visualDescription:
        'Belirgin çekirdekli akyuvar, mikrobu sarıp etkisizleştirir ve sayıları özellikle enfeksiyon sırasında artar.',
      visualElements: [
        { id: 'wbc-hero', label: 'Belirgin çekirdekli akyuvar', role: 'hero' },
        { id: 'microbes', label: 'Mikrop simgeleri', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'microbes', type: 'slide-in', startRatio: 0, endRatio: 0.25, description: 'Mikrop girer.' },
        { id: 'a2', target: 'wbc-hero', type: 'move', startRatio: 0.25, endRatio: 0.65, description: 'Akyuvar mikrobu sarar.' },
        { id: 'a3', target: 'wbc-hero', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Akyuvar sayısı artar.' },
      ],
      onScreenTexts: ['Akyuvar: savunma', 'Çekirdekli', 'Özellikle enfeksiyonlarda artar'],
      narrationSegments: [
        {
          text: 'Mikrop var! Belirgin çekirdeği olan akyuvarlar vücudu mikroplara ve enfeksiyonlara karşı korur. Özellikle enfeksiyon sırasında sayıları belirgin biçimde artar.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-13-kan-pulcuklari',
      order: 13,
      title: 'Kan Pulcukları ve Görev Paylaşımı',
      subtitle: 'Pıhtı oluşturma ve savunma ayrımı',
      learningObjective: 'Kan pulcuklarının pıhtılaşma göreviyle akyuvarların savunma görevini ayırt etmek.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'yanilgi-giderme',
      transition: 'slide-left',
      accentColor: C.accent,
      visualDescription:
        'Damar duvarı kesitinde küçük zedelenme; pulcuklar kümelenip tıkaç kurarken akyuvarlar mikroplara yönelir.',
      visualElements: [
        { id: 'vessel-cut', label: 'Damar duvarı kesiti', role: 'diagram' },
        { id: 'platelets', label: 'Kan pulcukları tıkacı', role: 'hero' },
        { id: 'wbc-defense', label: 'Savunmaya giden akyuvar', role: 'supporting' },
      ],
      animations: [
        { id: 'a1', target: 'vessel-cut', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Soru sorulur.' },
        { id: 'a2', target: 'platelets', type: 'move', startRatio: 0.45, endRatio: 0.78, description: 'Pulcuklar tıkaç oluşturur.' },
        { id: 'a3', target: 'wbc-defense', type: 'move', startRatio: 0.78, endRatio: 1, description: 'Akyuvarlar mikroba yönelir.' },
      ],
      onScreenTexts: ['Pulcuk: pıhtı', 'Akyuvar: savunma'],
      narrationSegments: [
        {
          text: 'Bir iğne battı ve damar zedelendi. Kanamayı kim durdurur, mikrobu kim durdurur?',
          pauseAfterSec: 5,
        },
        {
          text: 'Hücre parçaları olan kan pulcukları kümelenir, pıhtı oluşturur ve kan kaybını önler. Akyuvarlar ise mikroplarla savaşır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-14-bir-unite-umut',
      order: 14,
      title: 'Bir Ünite Umut',
      subtitle: 'Gönüllü kan bağışı ve koşullar',
      learningObjective: 'Kan bağışının önemini, Türk Kızılay’ın rolünü ve temel bağış koşullarını açıklamak.',
      curriculumOutcome: 'FB.7.3.4',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      accentColor: C.rich,
      visualDescription:
        'Özgün bağış koltuğu, gönüllü ve kan torbası çizimi; ameliyat, kaza, kan hastalığı simgeleri ve üç koşul kartı.',
      visualElements: [
        { id: 'donation-scene', label: 'Bağış koltuğu ve gönüllü', role: 'hero' },
        { id: 'need-icons', label: 'Ameliyat, kaza, kan hastalığı', role: 'supporting' },
        { id: 'criteria-cards', label: 'Bağış koşulları kartları', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'need-icons', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'İhtiyaç durumları görünür.' },
        { id: 'a2', target: 'donation-scene', type: 'highlight', startRatio: 0.35, endRatio: 0.55, description: 'Türk Kızılay vurgulanır.' },
        { id: 'a3', target: 'criteria-cards', type: 'slide-in', startRatio: 0.55, endRatio: 1, description: 'Üç koşul kartı açılır.' },
      ],
      onScreenTexts: [
        'Gönüllü kan bağışı',
        'Türk Kızılay',
        '18–65 yaş • en az 50 kg • sağlıklı',
      ],
      narrationSegments: [
        {
          text: 'Ameliyat, kaza veya kan hastalığı yaşayan biri acil kana ihtiyaç duyabilir. Sağlıklı bireylerin gönüllü kan vermesine kan bağışı denir. Ülkemizde bunu Türk Kızılay yürütür. Bağışçı on sekiz ile altmış beş yaş arasında, en az elli kilo olmalı; bulaşıcı veya ağır bir sağlık sorunu bulunmamalıdır. İlk bağışta üst sınır daha düşüktür. Son karar sağlık kontrolüyle verilir.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-15-dayanisma-zinciri',
      order: 15,
      title: 'Dayanışma Zinciri',
      subtitle: 'Mantıksal temellendirme',
      learningObjective: 'Kan bağışının toplumsal dayanışmayı nasıl güçlendirdiğini neden–sonuç zinciriyle temellendirmek.',
      curriculumOutcome: 'FB.7.3.4a',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: C.success,
      visualDescription:
        'Üç halkalı neden–sonuç zinciri sırayla birbirine bağlanır.',
      visualElements: [
        { id: 'chain-1', label: 'Kanın kaynağı insan', role: 'concept' },
        { id: 'chain-2', label: 'Gönüllü bağış', role: 'process' },
        { id: 'chain-3', label: 'Güçlü dayanışma', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'chain-1', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'İlk halka görünür.' },
        { id: 'a2', target: 'chain-2', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: 'İkinci halka bağlanır.' },
        { id: 'a3', target: 'chain-3', type: 'reveal', startRatio: 0.67, endRatio: 1, description: 'Üçüncü halka tamamlanır.' },
      ],
      onScreenTexts: ['Kanın kaynağı insan', 'Gönüllü bağış', 'Güçlü dayanışma'],
      narrationSegments: [
        {
          text: 'Kan fabrikada üretilemez; kaynağı insandır. O halde ihtiyaç duyan kişi, gönüllü bağışçılara güvenir. Tanımadığımız insanlara yardım etmek, toplumdaki dayanışmayı güçlendirir.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-16-celiskiyi-yakala',
      order: 16,
      title: 'Çelişkiyi Yakala',
      subtitle: 'Tutarlı fikir ve kampanya çağrısı',
      learningObjective: 'Konuşmadaki mantıksal çelişkiyi tespit edip geçerli ve özgün bir fikir oluşturmak.',
      curriculumOutcome: 'FB.7.3.4b, FB.7.3.4c',
      phase: 'dusunme-ve-degerlendirme',
      transition: 'crossfade',
      accentColor: C.violet,
      visualDescription:
        'Kurgusal bir karakter ve konuşma balonundaki iki çelişkili ifade ayrışır; ardından düzeltilmiş fikir ve kampanya çağrısı açılır.',
      visualElements: [
        { id: 'character-bubble', label: 'Konuşma balonu', role: 'hero' },
        { id: 'contradiction-fix', label: 'Düzeltilmiş fikir', role: 'feedback' },
        { id: 'campaign-card', label: 'Kampanya çağrısı', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'character-bubble', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'İki ifade ayrışır.' },
        { id: 'a2', target: 'contradiction-fix', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Çelişki çözülür.' },
        { id: 'a3', target: 'campaign-card', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Örnek çağrı açılır.' },
      ],
      onScreenTexts: [
        'Herkes bağış yapsın.',
        'Sağlıklıyım, yetişkinim ama ben yapmam.',
        'Çelişki nerede?',
      ],
      narrationSegments: [
        {
          text: 'Biri şöyle diyor: Herkes kan bağışlamalı. Ben de yetişkin ve uygunum ama benim vermeme gerek yok. Çelişkiyi bul.',
          pauseAfterSec: 6,
        },
        {
          text: 'Herkesten beklediği davranışın dışında kendini tutuyor. Tutarlı fikir şu olabilir: Uygunsam ben de sorumluluk alabilirim. Bağış gönüllüdür. Sen bir kampanya ekibinin başında olsan nasıl çağrı yapardın?',
          pauseAfterSec: 7,
        },
        {
          text: 'Örneğin: Bugünkü bağışın, yarın tanımadığın birine umut olsun.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-17-organ-bagisi',
      order: 17,
      title: 'Organ Bağışı',
      subtitle: 'Kim, nasıl onay, nakilde ölçüt',
      learningObjective: 'Organ bağışının temel koşullarını ve nakildeki etik ölçütleri açıklamak.',
      curriculumOutcome: 'FB.7.3.4',
      phase: 'etik-guvenlik',
      transition: 'crossfade',
      accentColor: C.teal,
      visualDescription:
        'Sade onay kartı ve iki insanı bağlayan ışık; kim, nasıl onay ve nakilde ölçüt adımları.',
      visualElements: [
        { id: 'who-card', label: '18+ ve akli dengesi yerinde', role: 'concept' },
        { id: 'consent-card', label: 'Kendi iradesi veya aile onayı', role: 'concept' },
        { id: 'ethics-card', label: 'Aciliyet, kan ve doku uyumu', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'who-card', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Kim bağışçı olabilir.' },
        { id: 'a2', target: 'consent-card', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: 'Onay şekli.' },
        { id: 'a3', target: 'ethics-card', type: 'reveal', startRatio: 0.67, endRatio: 1, description: 'Etik ölçütler.' },
      ],
      onScreenTexts: [
        '18+ ve akli dengesi yerinde',
        'Kendi iradesi veya vefat sonrası aile onayı',
        'Aciliyet • kan ve doku uyumu',
      ],
      narrationSegments: [
        {
          text: 'On sekiz yaşını doldurmuş, akli dengesi yerinde olan herkes organ bağışçısı olabilir. Bağış, kişinin kendi iradesiyle veya vefatından sonra ailesinin onayıyla yapılır. Nakilde cinsiyet, ırk, din ve maddi durum ayrımı yapılmaz; tıbbi aciliyet, kan ve doku uyumu dikkate alınır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-18-kalp-dostu-gun',
      order: 18,
      title: 'Kalp Dostu Gün',
      subtitle: 'Uyku, su ve dengeli beslenme',
      learningObjective: 'Uyku, su ve dengeli beslenmenin kalp–damar sağlığıyla ilişkisini açıklamak.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      accentColor: C.success,
      visualDescription:
        'Uyku saati, su bardağı ve dengeli tabak; fazla şeker, tuz ve doymuş yağın daralan damara etkisi temsilî gösterilir.',
      visualElements: [
        { id: 'sleep', label: 'Uyku kartı', role: 'concept' },
        { id: 'water', label: 'Su bardağı', role: 'concept' },
        { id: 'plate', label: 'Dengeli tabak', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'sleep', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Uyku süresi.' },
        { id: 'a2', target: 'water', type: 'reveal', startRatio: 0.35, endRatio: 0.55, description: 'Su tüketimi.' },
        { id: 'a3', target: 'plate', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Dengeli tabak ve uyarı.' },
      ],
      onScreenTexts: [
        'Uyku (önerilen yaklaşık): çocuk 8–10, yetişkin 7–9 saat',
        'Yeterli su',
        'Dengeli tabak',
      ],
      narrationSegments: [
        {
          text: 'Kalp ve damarların için düzenli uyu. Önerilen süre çocuklarda yaklaşık sekiz ile on, yetişkinlerde yedi ile dokuz saattir. Yeterince su iç. Sebze, meyve, tam tahıl ve zeytinyağını tercih et. Aşırı şeker, tuz ve doymuş yağ; tansiyon ve kalp rahatsızlıklarına zemin hazırlayabilir.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-19-hareket-zamani',
      order: 19,
      title: 'Hareket Zamanı',
      subtitle: 'Hareketsizlikten egzersize ve zararlı alışkanlıklardan kaçınma',
      learningObjective: 'Düzenli egzersizin olumlu, sigara ve alkolün olumsuz etkilerini değerlendirmek.',
      curriculumOutcome: 'FB.7.3.3c',
      phase: 'uygulama',
      transition: 'slide-left',
      accentColor: C.accent,
      visualDescription:
        'Ekran başında öğrenci; mola sonrası yürüyüş/merdiven; ayrı alanda çizgiyle iptal edilmiş sigara ve alkol simgeleri.',
      visualElements: [
        { id: 'screen-student', label: 'Ekran başında öğrenci', role: 'hero' },
        { id: 'exercise', label: 'Yürüyüş ve merdiven', role: 'example' },
        { id: 'harm-icons', label: 'İptal edilmiş sigara ve alkol', role: 'warning' },
      ],
      animations: [
        { id: 'a1', target: 'screen-student', type: 'reveal', startRatio: 0, endRatio: 0.32, description: 'Soru sorulur.' },
        { id: 'a2', target: 'exercise', type: 'move', startRatio: 0.36, endRatio: 0.72, description: 'Hareket başlar.' },
        { id: 'a3', target: 'harm-icons', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Zararlı alışkanlıklar uyarısı.' },
      ],
      onScreenTexts: ['Mola ver, hareket et', 'Sigara ve alkol damarlara zarar verir'],
      narrationSegments: [
        {
          text: 'Saatlerce ekran başındasın. Bunun yerine hangi küçük adımı atabilirsin?',
          pauseAfterSec: 5,
        },
        {
          text: 'Örneğin kırk beş dakikada bir kalkıp yürüyebilir, merdiveni seçebilirsin. Düzenli egzersiz kan akışını hızlandırır, organlara giden oksijeni artırır ve stresi azaltır. Sigara ve alkol ise damar duvarlarına zarar verir, kalp rahatsızlığı riskini artırır.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-20-bilgi-dedektifi',
      order: 20,
      title: 'Bilgi Dedektifi',
      subtitle: 'Araç seç → Bul → Doğrula → Kaydet',
      learningObjective: 'Sağlık bilgisini güvenilir araçlarla bulmak, çapraz doğrulamak ve kaynağıyla kaydetmek.',
      curriculumOutcome: 'FB.7.3.5a, FB.7.3.5b, FB.7.3.5c, FB.7.3.5ç',
      phase: 'dogrulama',
      transition: 'crossfade',
      accentColor: C.poor,
      visualDescription:
        'Özgün arayüz simülasyonuyla dört adım: araç seçimi, bilgi arama, ikinci kaynakla doğrulama, not kartı kaydı.',
      visualElements: [
        { id: 'tool-select', label: 'Araç seçimi', role: 'tool' },
        { id: 'search-step', label: 'Bilgi bulma', role: 'process' },
        { id: 'verify-step', label: 'Doğrulama', role: 'feedback' },
        { id: 'save-step', label: 'Kaynak ve tarihle kaydetme', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'tool-select', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Araç seçilir.' },
        { id: 'a2', target: 'verify-step', type: 'reveal', startRatio: 0.34, endRatio: 0.72, description: 'İkinci kaynakla karşılaştırılır.' },
        { id: 'a3', target: 'save-step', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Not kartına kaydedilir.' },
      ],
      onScreenTexts: ['Araç seç → Bul → Doğrula → Kaydet', 'Bilgi • Kaynak • Tarih'],
      narrationSegments: [
        {
          text: 'Bir mesaj bu içecek damarları hemen temizler diyor. Önce aracını seç: ders kitabı, resmî sağlık sitesi veya sağlık çalışanı. Bilgiyi bul, en az bir güvenilir kaynakla daha karşılaştır. Kanıt yoksa doğru kabul etme, paylaşma. Doğruladığın bilgiyi kaynağı ve tarihiyle kaydet.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-21-buyuk-resim',
      order: 21,
      title: 'Büyük Resim',
      subtitle: 'Üç adımlı özet',
      learningObjective: 'Dolaşım sistemi yapılarını, iki dolaşımı ve kan bileşenlerini bütüncül olarak özetlemek.',
      curriculumOutcome: 'FB.7.3.3a, FB.7.3.3c',
      phase: 'butuncul-ozet',
      transition: 'crossfade',
      accentColor: C.teal,
      visualDescription:
        'Üç adımlı hareketli özet: yapı → iki dolaşım → kan bileşenleri; her adımda tek grup.',
      visualElements: [
        { id: 'sum-1', label: 'Kalp, damar ve kan', role: 'concept' },
        { id: 'sum-2', label: 'Küçük ve büyük dolaşım', role: 'concept' },
        { id: 'sum-3', label: 'Plazma ve kan hücreleri', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'sum-1', type: 'reveal', startRatio: 0, endRatio: 0.34, description: 'Yapılar özetlenir.' },
        { id: 'a2', target: 'sum-2', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: 'İki dolaşım özetlenir.' },
        { id: 'a3', target: 'sum-3', type: 'reveal', startRatio: 0.67, endRatio: 1, description: 'Kan bileşenleri özetlenir.' },
      ],
      onScreenTexts: [
        'Kalp • damar • kan',
        'Küçük • büyük',
        'Plazma ve hücresel öğeler',
      ],
      narrationSegments: [
        {
          text: 'Kalp pompalar; atardamar götürür, toplardamar getirir, kılcal damarda alışveriş olur. Küçük dolaşım kana oksijen kazandırır, büyük dolaşım dokuları besler. Alyuvar taşır, akyuvar savunur, pulcuk pıhtılaştırır, plazma sıvı zemindir.',
        },
      ],
    }),

    makeScene({
      id: 'ds-scene-22-son-gorev',
      order: 22,
      title: 'Son Görev',
      subtitle: 'Dört kontrol sorusu ve kapanış',
      learningObjective: 'Temel kavramları pekiştirip kan bağışı hakkında gerekçeli görüş oluşturmak.',
      curriculumOutcome: 'FB.7.3.3c, FB.7.3.4c',
      phase: 'degerlendirme',
      transition: 'fade',
      accentColor: C.rich,
      visualDescription:
        'Her seferde tek soru kartı; düşünme süresi bitince cevap ve küçük model açılır. Kapanışta insan zinciri kalp biçimini alır.',
      visualElements: [
        { id: 'quiz-card', label: 'Tekil soru kartı', role: 'hero' },
        { id: 'heart-chain', label: 'Kalp biçimli insan zinciri', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.85, description: 'Sorular ve cevaplar sırayla açılır.' },
        { id: 'a2', target: 'heart-chain', type: 'transform', startRatio: 0.85, endRatio: 1, description: 'Kapanış kalp zinciri.' },
      ],
      onScreenTexts: [
        'Akciğer toplardamarı nasıl kan taşır?',
        'Kanamayı durdurmada hangi yapı görevlidir?',
        'Büyük dolaşım kalbin neresinden başlar?',
      ],
      narrationSegments: [
        {
          text: 'Akciğer toplardamarı nasıl kan taşır?',
          pauseAfterSec: 4,
        },
        {
          text: 'Oksijence zengin.',
        },
        {
          text: 'Kanamayı durdurmada hangi yapı görevlidir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Kan pulcukları.',
        },
        {
          text: 'Büyük dolaşım kalbin neresinden başlar?',
          pauseAfterSec: 4,
        },
        {
          text: 'Sol tarafından.',
        },
        {
          text: 'Sence kan bağışının dayanışma ve güven duygusunu güçlendirmesindeki en belirleyici etken nedir?',
          pauseAfterSec: 7,
        },
        {
          text: 'Bir yanıt şu olabilir: Tanımadığın birine karşılık beklemeden yardım etmek. Gerekçeni sen de söyle.',
        },
      ],
    }),
  ],
};
