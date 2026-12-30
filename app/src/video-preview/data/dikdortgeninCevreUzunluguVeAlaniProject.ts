import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '5. Sınıf · Matematik';
const BG = 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)';

function segs(...items: PreviewNarrationSegment[]): PreviewNarrationSegment[] {
  return items;
}

function estimateDurationSec(segments: PreviewNarrationSegment[]): number {
  const words = segments
    .map((s) => s.text.trim())
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + Math.max(0, s.pauseAfterSec ?? 0), 0);
  return Math.max(10, Math.ceil(words / 2.1 + pauses + 1.5));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor' | 'durationSec'
  > & {
    accentColor?: string;
    durationSec?: number;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#2563EB',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const dikdortgeninCevreUzunluguVeAlaniChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-cevre',
    title: 'Çevre Uzunluğunu Keşfetme',
    subtitle: 'Kenar toplamı, çift sayı kuralı ve kare',
    sceneIds: [
      'rectangle-intro',
      'perimeter-definition',
      'perimeter-even-rule',
      'same-perimeter-different-rectangles',
      'square-special-rectangle',
      'minimum-side-example',
    ],
  },
  {
    id: 'bolum-2-alan',
    title: 'Dikdörtgenin Alanını Keşfetme',
    subtitle: 'Birim kareler, alan bağıntısı ve eksik kenar',
    sceneIds: [
      'area-definition',
      'area-formula',
      'garden-area-example',
      'unknown-side-calculation',
      'unit-square-reason',
    ],
  },
  {
    id: 'bolum-3-iliski',
    title: 'Çevre ve Alan İlişkisi',
    subtitle: 'Aynı alanda çevre, aynı çevrede en büyük alan',
    sceneIds: [
      'same-area-different-perimeter',
      'same-area-36',
      'same-perimeter-different-area',
      'wire-maximum-area',
      'maximum-area-example',
    ],
  },
  {
    id: 'bolum-4-problemler',
    title: 'Günlük Yaşam Problemleri ve Özet',
    subtitle: 'Fayans kaplama, çit maliyeti ve iç içe alanlar',
    sceneIds: [
      'floor-tiling-intro',
      'tile-cost-example',
      'fence-minimum-perimeter',
      'nested-area-problem',
      'concept-summary',
    ],
  },
  {
    id: 'bolum-5-kontrol',
    title: 'Çözümlü Kontrol Soruları ve Kapanış',
    subtitle: 'Çevre, alan, eksik kenar ve maksimum alan',
    sceneIds: [
      'quiz-perimeter',
      'quiz-area',
      'quiz-unknown-side',
      'quiz-maximum-area',
      'closing-discussion',
    ],
  },
];

const scenes: PreviewSceneDefinition[] = [
  // SAHNE 01
  makeScene({
    id: 'rectangle-intro',
    order: 1,
    title: 'Aynı Büyüklük, Farklı Şekil',
    subtitle: 'Hangisinin etrafına daha fazla çit gerekir?',
    learningObjective:
      'Öğrencinin alan ve çevrenin birbirinden farklı ölçüler olduğunu fark etmesini sağlamak.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'merak-uyandirma',
    transition: 'crossfade',
    visualDescription:
      '2×12 ve 4×6 oranlarında iki dikdörtgen bahçe aynı alan doluluğuyla gösterilir, dış sınırları hareketli çit ışığıyla karşılaştırılır.',
    visualElements: [
      { id: 'garden-a', label: '2 × 12 Bahçe', role: 'comparison' },
      { id: 'garden-b', label: '4 × 6 Bahçe', role: 'comparison' },
    ],
    animations: [
      {
        id: 'intro-highlight',
        target: 'gardens',
        type: 'highlight',
        startRatio: 0,
        endRatio: 1,
        description: 'İç yüzeyler dolar, dış sınırlar ışıkla taranır.',
      },
    ],
    onScreenTexts: ['Aynı alan, farklı çevre olabilir!'],
    narrationSegments: segs(
      { text: 'Okul bahçemizde iki farklı oyun alanı tasarladığımızı düşünelim.', pauseAfterSec: 0.3 },
      { text: 'Bu alanların kapladığı yer aynı olabilir.', pauseAfterSec: 0.3 },
      { text: 'Ancak etraflarına çekilecek çit miktarı farklı olabilir.', pauseAfterSec: 0.4 },
      { text: 'Bunun nedenini birlikte keşfedelim.', pauseAfterSec: 0.3 }
    ),
  }),

  // SAHNE 02
  makeScene({
    id: 'perimeter-definition',
    order: 2,
    title: 'Dikdörtgenin Çevresi',
    subtitle: 'Çevre, dört kenarın toplam uzunluğudur',
    learningObjective: 'Çevre uzunluğunun dört kenarın toplamı olduğunu öğretmek.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'kavram-ogretimi',
    transition: 'slide-left',
    visualDescription:
      'ABCD köşeli dikdörtgenin AB, BC, CD ve DA kenarları sırayla aydınlanır ve toplam formülü oluşur.',
    visualElements: [{ id: 'rect-abcd', label: 'ABCD Dikdörtgeni', role: 'diagram' }],
    animations: [
      {
        id: 'trace-sides',
        target: 'rect-abcd',
        type: 'draw',
        startRatio: 0,
        endRatio: 1,
        description: 'Dört kenar sırayla aydınlanır.',
      },
    ],
    onScreenTexts: ['Ç(ABCD) = |AB| + |BC| + |CD| + |DA|'],
    narrationSegments: segs(
      { text: 'Bir dikdörtgenin çevresi, bütün kenarlarının toplamıdır.', pauseAfterSec: 0.3 },
      { text: 'Dört kenarın tamamını tek tek hesaplarız.', pauseAfterSec: 0.3 },
      { text: 'Çevre uzunluğu Ç parantez içinde ABCD şeklinde gösterilir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 03
  makeScene({
    id: 'perimeter-even-rule',
    order: 3,
    title: 'Çevrede Çift Sayı Kuralı',
    subtitle: 'Doğal sayı kenarlı dikdörtgenin çevresi daima çifttir',
    learningObjective:
      'Doğal sayı kenarlı dikdörtgenlerin çevre uzunluğunun çift sayı olduğunu açıklamak.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'kavram-ogretimi',
    transition: 'crossfade',
    visualDescription:
      '3 cm ve 5 cm kenarlı dikdörtgende karşılıklı kenarlar renklerle eşleştirilir; 3, 13, 25, 37 gibi tek sayılar çevre çizgisinde elenir.',
    visualElements: [
      { id: 'rect-3x5', label: '3 × 5 Dikdörtgeni', role: 'diagram' },
      { id: 'odd-line', label: 'Tek Sayılar Elenir', role: 'warning' },
    ],
    animations: [
      {
        id: 'pair-sides',
        target: 'rect-3x5',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Karşılıklı kenarlar eşleşir ve tek sayılar elenir.',
      },
    ],
    onScreenTexts: ['Ç = 2 × (Kısa + Uzun)'],
    narrationSegments: segs(
      { text: 'Dikdörtgende karşılıklı kenarlar birbirine eşittir.', pauseAfterSec: 0.3 },
      { text: 'Kısa kenar iki kez, uzun kenar da iki kez kullanılır.', pauseAfterSec: 0.3 },
      { text: 'Bu yüzden iki kenarın toplamını ikiyle çarparız.', pauseAfterSec: 0.3 },
      { text: 'Sonuç daima çift sayı olur.', pauseAfterSec: 0.3 },
      { text: 'Üç, on üç, yirmi beş veya otuz yedi santimetre çevre mümkün değildir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 04
  makeScene({
    id: 'same-perimeter-different-rectangles',
    order: 4,
    title: 'Bir Çevre, Üç Dikdörtgen',
    subtitle: 'Çevre = 16 cm → Kısa + Uzun = 8 cm',
    learningObjective:
      'Aynı çevre uzunluğuyla farklı kenar kombinasyonlarının oluşturulabileceğini öğretmek.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'uygulamali-karsilastirma',
    transition: 'slide-left',
    visualDescription:
      '1×7 dikdörtgen fiziksel olarak 2×6 ve 3×5 şekillerine dönüşür; sonunda üç şekil yan yana gösterilir.',
    visualElements: [{ id: 'morph-rect', label: '16 cm Çevreli Şekiller', role: 'diagram' }],
    animations: [
      {
        id: 'morph-16',
        target: 'morph-rect',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: '1×7 şekli 2×6 ve 3×5 şekillerine dönüşür.',
      },
    ],
    onScreenTexts: ['1 + 7 = 2 + 6 = 3 + 5 = 8'],
    narrationSegments: segs(
      { text: 'Çevre uzunluğu 16 santimetre olan dikdörtgenler tasarlayalım.', pauseAfterSec: 0.3 },
      { text: 'Çevreyi ikiye böldüğümüzde kısa ve uzun kenarın toplamının 8 santimetre olması gerekir.', pauseAfterSec: 0.3 },
      { text: 'Birinci dikdörtgenimiz bir ve yedi santimetre olabilir.', pauseAfterSec: 0.3 },
      { text: 'İkincisi iki ve altı santimetre olabilir.', pauseAfterSec: 0.3 },
      { text: 'Üçüncüsü ise üç ve beş santimetre olabilir.', pauseAfterSec: 0.3 },
      { text: 'Üç şeklin çevresi de 16 santimetredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 05
  makeScene({
    id: 'square-special-rectangle',
    order: 5,
    title: 'Kare Neden Özeldir?',
    subtitle: 'Dört kenarı da eşit olan özel dikdörtgen',
    learningObjective:
      'Karenin özel bir dikdörtgen olduğunu ve sabit çevrede tek kare oluşturulabileceğini öğretmek.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'kavram-ayrimi',
    transition: 'crossfade',
    visualDescription:
      '1×5 ve 2×4 dikdörtgenleri ile 3×3 kare karşılaştırılır; kenarlar eşitlenerek karenin tek seçenek olduğu vurgulanır.',
    visualElements: [{ id: 'square-3x3', label: '3 × 3 Kare', role: 'diagram' }],
    animations: [
      {
        id: 'equalize-sides',
        target: 'square-3x3',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Kenarlar eşitlenerek 3×3 kare oluşur.',
      },
    ],
    onScreenTexts: ['12 ÷ 4 = 3 cm'],
    narrationSegments: segs(
      { text: 'Karenin bütün kenarları eşittir.', pauseAfterSec: 0.3 },
      { text: 'Bu nedenle kare, özel bir dikdörtgendir.', pauseAfterSec: 0.3 },
      { text: 'Çevresi 12 santimetre olan bir kare düşünelim.', pauseAfterSec: 0.3 },
      { text: 'Dört kenarı eşit olduğundan her kenarı 3 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'Bir ve beş ile iki ve dört dikdörtgenleri varken yalnızca bir kare oluşturabiliriz.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 06
  makeScene({
    id: 'minimum-side-example',
    order: 6,
    title: 'En Küçük Kenar Kaçtır?',
    subtitle: 'Çevre = 20 cm, kare olmayan dikdörtgen',
    learningObjective: 'Çevre bilgisi kullanılarak kenar uzunluğu yorumlamak.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'dusunme-ve-degerlendirme',
    transition: 'slide-left',
    visualDescription:
      '20 cm çevreli dikdörtgenin yarı çevresi 10 cm bulunur, 5×5 kare seçeneği elenir ve şekil 1×9 dikdörtgene daralır.',
    visualElements: [{ id: 'min-side-rect', label: '1 × 9 Dikdörtgeni', role: 'diagram' }],
    animations: [
      {
        id: 'narrow-to-1x9',
        target: 'min-side-rect',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: '5×5 kare elenir, 1×9 şekli oluşur.',
      },
    ],
    onScreenTexts: ['20 ÷ 2 = 10 → 1 + 9'],
    narrationSegments: segs(
      { text: 'Çevresi 20 santimetre olan kare olmayan bir dikdörtgenin kısa kenarı en az kaç santimetre olabilir?', pauseAfterSec: 3.0 },
      { text: 'Önce çevreyi ikiye bölelim.', pauseAfterSec: 0.3 },
      { text: 'Kısa ve uzun kenarın toplamı 10 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'Kare olamayacağı için beşe beş seçemeyiz.', pauseAfterSec: 0.3 },
      { text: 'Doğal sayı olarak en küçük kenar bir ve dokuz santimetredir.', pauseAfterSec: 0.3 },
      { text: 'Cevabımız bir santimetredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 07
  makeScene({
    id: 'area-definition',
    order: 7,
    title: 'Dikdörtgenin Alanı',
    subtitle: 'Alan, yüzeyin kapladığı düzlemsel büyüklüktür',
    learningObjective:
      'Alanın bir yüzeyin kapladığı düzlemsel büyüklük olduğunu öğretmek.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'kavram-ogretimi',
    transition: 'crossfade',
    visualDescription:
      'Boş dikdörtgen yüzey soldan sağa, yukarıdan aşağıya birim karelerle boşluksuz ve üst üste binmeden kaplanır.',
    visualElements: [{ id: 'unit-grid', label: 'Birim Karelerle Kaplama', role: 'diagram' }],
    animations: [
      {
        id: 'fill-unit-squares',
        target: 'unit-grid',
        type: 'reveal',
        startRatio: 0,
        endRatio: 1,
        description: 'Birim kareler sırayla yüzeye yerleşir.',
      },
    ],
    onScreenTexts: ['A(ABCD)'],
    narrationSegments: segs(
      { text: 'Şimdi çevreden farklı bir kavrama, alan kavramına geçiyoruz.', pauseAfterSec: 0.3 },
      { text: 'Bir dikdörtgenin yüzeyini küçük birim karelerle kaplayalım.', pauseAfterSec: 0.3 },
      { text: 'Kareler arasında boşluk kalmamalı.', pauseAfterSec: 0.3 },
      { text: 'Ve kareler üst üste gelmemeli.', pauseAfterSec: 0.3 },
      { text: 'İşte bu düzlemsel büyüklüğe alan denir ve A parantez içinde ABCD şeklinde gösterilir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 08
  makeScene({
    id: 'area-formula',
    order: 8,
    title: 'Alan Formülü Nasıl Bulunur?',
    subtitle: 'Satır ve sütun sayılarının çarpımı',
    learningObjective:
      'Birim kare sayısı ile iki ardışık kenar uzunluğu arasındaki ilişkiyi keşfetmek.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'kavram-ogretimi',
    transition: 'slide-left',
    visualDescription:
      '5×3 birim kareli dikdörtgende yatay satır ve dikey sütun vurgulanır, ardından 5 × 3 = 15 formülüne dönüşür.',
    visualElements: [{ id: 'grid-5x3', label: '5 × 3 Birim Kareler', role: 'diagram' }],
    animations: [
      {
        id: 'rows-cols-multiply',
        target: 'grid-5x3',
        type: 'highlight',
        startRatio: 0,
        endRatio: 1,
        description: 'Satır ve sütunlar çarpım bağıntısına dönüşür.',
      },
    ],
    onScreenTexts: ['Alan = Uzun Kenar × Kısa Kenar'],
    narrationSegments: segs(
      { text: 'Bu dikdörtgende yatay sırada 5 birim kare var.', pauseAfterSec: 0.3 },
      { text: 'Dikey sütunda ise 3 birim kare bulunuyor.', pauseAfterSec: 0.3 },
      { text: 'Tek tek saymak yerine satır ve sütun sayılarını çarpabiliriz.', pauseAfterSec: 0.3 },
      { text: 'Beş çarpı üç, on beş eder.', pauseAfterSec: 0.3 },
      { text: 'Demek ki alanı bulmak için iki kenar uzunluğunu çarparız.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 09
  makeScene({
    id: 'garden-area-example',
    order: 9,
    title: '7 × 12 Metrelik Bahçe',
    subtitle: 'Alan formülünün gerçek yaşam uygulaması',
    learningObjective: 'Dikdörtgen alan bağıntısını günlük yaşamda kullanmak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'uygulama',
    transition: 'crossfade',
    visualDescription:
      '7 m × 12 m oranlı okul bahçesi birim karelere ayrılır ve toplam 84 m² alanı vurgulanır.',
    visualElements: [{ id: 'garden-7x12', label: '7 × 12 m Bahçe', role: 'diagram' }],
    animations: [
      {
        id: 'grid-garden',
        target: 'garden-7x12',
        type: 'draw',
        startRatio: 0,
        endRatio: 1,
        description: 'Bahçe birim bölgelere ayrılır.',
      },
    ],
    onScreenTexts: ['7 × 12 = 84 m²'],
    narrationSegments: segs(
      { text: 'Okul bahçemizdeki oyun alanının kısa kenarı 7 metre.', pauseAfterSec: 0.3 },
      { text: 'Uzun kenarı ise 12 metre olsun.', pauseAfterSec: 0.3 },
      { text: 'Yüzey büyüklüğünü bulmak için iki kenarı çarparız.', pauseAfterSec: 0.3 },
      { text: 'Yedi çarpı on iki işlemini yapalım.', pauseAfterSec: 0.3 },
      { text: 'Bahçemizin alanı 84 metrekaredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 10
  makeScene({
    id: 'unknown-side-calculation',
    order: 10,
    title: 'Eksik Kenarı Bulalım',
    subtitle: 'Bilinmeyen kenar için çarpmanın tersi: bölme',
    learningObjective:
      'Alanı ve bir kenarı bilinen dikdörtgende diğer kenarı bölmeyle bulmak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'uygulama',
    transition: 'slide-left',
    visualDescription:
      '104 m² alanlı ve 13 m uzun kenarlı salonda bilinmeyen kısa kenar soru işaretinden 8 m etiketine dönüşür.',
    visualElements: [{ id: 'hall-104', label: '104 m² Salon', role: 'diagram' }],
    animations: [
      {
        id: 'divide-for-side',
        target: 'hall-104',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Bölme işlemi adım adım açılır ve 8 m ortaya çıkar.',
      },
    ],
    onScreenTexts: ['104 ÷ 13 = 8 m'],
    narrationSegments: segs(
      { text: 'Alanı 104 metrekare olan bir salon düşünelim.', pauseAfterSec: 0.3 },
      { text: 'Uzun kenarı 13 metre verilmiş.', pauseAfterSec: 0.3 },
      { text: 'Kısa kenarı bulmak için hangi işlemi yapmalıyız?', pauseAfterSec: 0.5 },
      { text: 'Alanı bilinen kenara böleriz.', pauseAfterSec: 0.3 },
      { text: '104 bölü 13, 8 eder. Kısa kenar 8 metredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 11
  makeScene({
    id: 'unit-square-reason',
    order: 11,
    title: 'Neden Kare Kullanılır?',
    subtitle: 'Birim kareler boşluk bırakmadan yüzeyi kaplar',
    learningObjective: 'Karelerin boşluksuz kaplama sağlamasını açıklamak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'kavram-ayrimi',
    transition: 'crossfade',
    visualDescription:
      'Dairelerin bıraktığı boşluklar ve üçgenlerin yön değişimi ile karelerin tam ve boşluksuz kaplaması karşılaştırılır.',
    visualElements: [
      { id: 'circle-tiling', label: 'Dairelerle Kaplama', role: 'comparison' },
      { id: 'triangle-tiling', label: 'Üçgenlerle Kaplama', role: 'comparison' },
      { id: 'square-tiling', label: 'Karelerle Kaplama', role: 'comparison' },
    ],
    animations: [
      {
        id: 'compare-tiles',
        target: 'circle-tiling',
        type: 'compare',
        startRatio: 0,
        endRatio: 1,
        description: 'Dairelerde boşluklar görünür, kareler tam kaplar.',
      },
    ],
    onScreenTexts: ['Birim kare = Boşluksuz kaplama'],
    narrationSegments: segs(
      { text: 'Daireleri yan yana dizdiğimizde aralarında boşluklar kalır.', pauseAfterSec: 0.3 },
      { text: 'Üçgenler ise düzgün kaplamak için yön değiştirerek yerleşmelidir.', pauseAfterSec: 0.3 },
      { text: 'Kareler yan yana geldiğinde arada hiç boşluk bırakmadan kaplar.', pauseAfterSec: 0.3 },
      { text: 'Bu yüzden alan ölçümünde birim kareler kullanılır.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 12
  makeScene({
    id: 'same-area-different-perimeter',
    order: 12,
    title: 'Alan Aynı, Çevre Farklı',
    subtitle: 'Alan = 24 m² iken farklı çevreler oluşur',
    learningObjective:
      'Sabit alanda kenar farkının çevreyi nasıl etkilediğini öğretmek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'karsilastirma',
    transition: 'slide-left',
    visualDescription:
      '2×12 (çevre 28 m) ve 4×6 (çevre 20 m) dikdörtgen halılar eşit alanla karşılaştırılır.',
    visualElements: [
      { id: 'carpet-2x12', label: '2 × 12 Halı', role: 'comparison' },
      { id: 'carpet-4x6', label: '4 × 6 Halı', role: 'comparison' },
    ],
    animations: [
      {
        id: 'compare-perimeters',
        target: 'carpet-2x12',
        type: 'compare',
        startRatio: 0,
        endRatio: 1,
        description: 'Eşit alanlar korunurken çevre uzunlukları farklılaşır.',
      },
    ],
    onScreenTexts: ['24 m² = 24 m²', '28 m ≠ 20 m'],
    narrationSegments: segs(
      { text: 'Alanı 24 metrekare olan iki halıyı karşılaştıralım.', pauseAfterSec: 0.3 },
      { text: 'Birinci halının kenarları iki ve on iki metredir.', pauseAfterSec: 0.3 },
      { text: 'Çevresi 28 metredir.', pauseAfterSec: 0.3 },
      { text: 'İkinci halının kenarları dört ve altı metredir.', pauseAfterSec: 0.3 },
      { text: 'Alanı yine 24 metrekaredir ama çevresi 20 metredir.', pauseAfterSec: 0.3 },
      { text: 'Demek ki aynı alanlı şekillerin çevreleri farklı olabilir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 13
  makeScene({
    id: 'same-area-36',
    order: 13,
    title: 'Kenarlar Yaklaştıkça Çevre',
    subtitle: 'Alan = 36 cm² sabitken kareye dönüşüm',
    learningObjective:
      'Aynı alanlı dikdörtgenlerde kenarların birbirine yaklaşmasıyla çevrenin küçülebileceğini göstermek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'uygulamali-karsilastirma',
    transition: 'crossfade',
    visualDescription:
      '2×18 dikdörtgen fiziksel olarak 6×6 kareye dönüşür; çevre 40 cm değerinden 24 cm değerine düşer.',
    visualElements: [{ id: 'morph-36', label: '36 cm² Dönüşümü', role: 'diagram' }],
    animations: [
      {
        id: 'morph-area-36',
        target: 'morph-36',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: '2×18 şekli 6×6 kareye dönüşür.',
      },
    ],
    onScreenTexts: ['40 cm → 24 cm'],
    narrationSegments: segs(
      { text: 'Alanı 36 santimetrekare olan iki şekle bakalım.', pauseAfterSec: 0.3 },
      { text: 'İlk şeklimiz 2 santimetreye 18 santimetre ölçülerindedir.', pauseAfterSec: 0.3 },
      { text: 'Çevresi 40 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'Kenarlar birbirine yaklaştığında 6 santimetreye 6 santimetre bir kare oluşur.', pauseAfterSec: 0.3 },
      { text: 'Bu karenin çevresi 24 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'Aynı alanda kareye yaklaştıkça çevre küçülmüştür.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 14
  makeScene({
    id: 'same-perimeter-different-area',
    order: 14,
    title: 'Çevre Aynı, Alan Farklı',
    subtitle: 'Çevre = 20 m sabitken alan büyür',
    learningObjective:
      'Aynı çevre uzunluğuna sahip şekillerin farklı alanlara sahip olabileceğini göstermek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'karsilastirma',
    transition: 'slide-left',
    visualDescription:
      'Çevresi 20 m olan 2×8, 3×7 ve 5×5 dikdörtgenleri alanlarıyla (16, 21, 25 m²) çubuk grafikle birlikte büyür.',
    visualElements: [{ id: 'perim-20-set', label: '20 m Çevreli Şekiller', role: 'visualization' }],
    animations: [
      {
        id: 'grow-area-20',
        target: 'perim-20-set',
        type: 'compare',
        startRatio: 0,
        endRatio: 1,
        description: 'Alan 16 m² → 21 m² → 25 m² olarak büyür.',
      },
    ],
    onScreenTexts: ['16 m² → 21 m² → 25 m²'],
    narrationSegments: segs(
      { text: 'Çevre uzunluğu 20 metre olan üç farklı şekil oluşturalım.', pauseAfterSec: 0.3 },
      { text: 'İlki iki ve sekiz metre ölçülerindedir.', pauseAfterSec: 0.3 },
      { text: 'Alanı 16 metrekaredir.', pauseAfterSec: 0.3 },
      { text: 'İkincisi üç ve yedi metredir.', pauseAfterSec: 0.3 },
      { text: 'Alanı 21 metrekaredir.', pauseAfterSec: 0.3 },
      { text: 'Üçüncüsü beş ve beş metre bir karedir.', pauseAfterSec: 0.3 },
      { text: 'Alanı 25 metrekareye ulaşır.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 15
  makeScene({
    id: 'wire-maximum-area',
    order: 15,
    title: 'Aynı Tel, En Büyük Alan',
    subtitle: '40 cm kapalı tel ile maksimum alan',
    learningObjective:
      'Sabit çevrede alanın kare biçiminde maksimum olduğunu öğretmek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'derinlestirme',
    transition: 'crossfade',
    visualDescription:
      '40 cm uzunluğundaki kapalı tel çerçeve 1×19 (19 cm²) halinden 10×10 kare (100 cm²) haline geometrik olarak dönüşür.',
    visualElements: [{ id: 'wire-frame', label: '40 cm Tel Çerçeve', role: 'diagram' }],
    animations: [
      {
        id: 'bend-wire',
        target: 'wire-frame',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Tel çerçeve 1×19 halinden 10×10 kareye açılır.',
      },
    ],
    onScreenTexts: ['19 cm² → 100 cm²'],
    narrationSegments: segs(
      { text: 'Elimizde 40 santimetrelik kapalı bir tel olduğunu düşünelim.', pauseAfterSec: 0.3 },
      { text: 'Önce bir santimetreye 19 santimetre bükelim.', pauseAfterSec: 0.3 },
      { text: 'Alanı yalnızca 19 santimetrekare olur.', pauseAfterSec: 0.3 },
      { text: 'Şimdi kenarları birbirine yaklaştırıyoruz.', pauseAfterSec: 0.3 },
      { text: 'Sonunda 10 santimetreye 10 santimetre bir kare elde ederiz.', pauseAfterSec: 0.3 },
      { text: 'Alanı 100 santimetrekare olur ve en büyük değere ulaşır.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 16
  makeScene({
    id: 'maximum-area-example',
    order: 16,
    title: 'En Büyük Alanı Bulalım',
    subtitle: 'Çevre = 28 cm ise en büyük alan kaç cm²?',
    learningObjective: 'Sabit çevrede maksimum alanı işlem yaparak bulmak.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'dusunme-ve-degerlendirme',
    transition: 'slide-left',
    visualDescription:
      '28 cm çevreli dikdörtgenin yarı çevresi 14 cm hesaplanır; şekil 7×7 kareye dönüşerek 49 cm² bulunur.',
    visualElements: [{ id: 'max-28', label: '7 × 7 Kare', role: 'diagram' }],
    animations: [
      {
        id: 'converge-7x7',
        target: 'max-28',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Şekiller 7×7 kareye yaklaşır.',
      },
    ],
    onScreenTexts: ['28 ÷ 2 = 14 → 7 × 7 = 49 cm²'],
    narrationSegments: segs(
      { text: 'Çevresi 28 santimetre olan bir dikdörtgenin alanı en fazla kaç santimetrekaredir?', pauseAfterSec: 3.0 },
      { text: 'Önce çevreyi ikiye bölelim.', pauseAfterSec: 0.3 },
      { text: 'Kenarların toplamı 14 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'En büyük alan için kenarları birbirine en yakın seçmeliyiz.', pauseAfterSec: 0.3 },
      { text: '7 ve 7 santimetre seçtiğimizde kare elde ederiz.', pauseAfterSec: 0.3 },
      { text: 'Yedi çarpı yedi, 49 santimetrekare eder.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 17
  makeScene({
    id: 'floor-tiling-intro',
    order: 17,
    title: 'Bir Salon Kaç Fayansla Kaplanır?',
    subtitle: 'Kaplama problemlerinde alanların bölümü',
    learningObjective:
      'Kaplama problemlerinde alan ilişkisinin kullanıldığını öğretmek.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'uygulama',
    transition: 'crossfade',
    visualDescription:
      'Boş salon zemini ve tek kare fayans karşılaştırılır; bölme bağıntısı adım adım görünür.',
    visualElements: [
      { id: 'floor-rect', label: 'Salon Zemini', role: 'diagram' },
      { id: 'single-tile', label: 'Tek Fayans', role: 'detail' },
    ],
    animations: [
      {
        id: 'tile-zoom',
        target: 'single-tile',
        type: 'camera-zoom',
        startRatio: 0,
        endRatio: 1,
        description: 'Tek fayans zemine yerleşir ve oran kurulur.',
      },
    ],
    onScreenTexts: ['Fayans sayısı = Zemin alanı ÷ Fayans alanı'],
    narrationSegments: segs(
      { text: 'Bir sınıfın zeminini kare fayanslarla kaplamak istediğimizi düşünelim.', pauseAfterSec: 0.3 },
      { text: 'Önce zeminin toplam alanını bulmalıyız.', pauseAfterSec: 0.3 },
      { text: 'Ardından kullanacağımız bir fayansın alanını hesaplamalıyız.', pauseAfterSec: 0.3 },
      { text: 'Toplam alanı bir fayansın alanına böleriz.', pauseAfterSec: 0.3 },
      { text: 'Böylece kaç fayans gerektiğini öğreniriz.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 18
  makeScene({
    id: 'tile-cost-example',
    order: 18,
    title: 'Fayansların Toplam Fiyatı',
    subtitle: '400×500 cm salon, 20×20 cm fayans',
    learningObjective: 'Alan, adet ve maliyet hesaplarını birleştirmek.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'uygulama',
    transition: 'slide-left',
    visualDescription:
      'Salon alanı 200.000 cm², bir fayans 400 cm², gereken fayans 500 adet ve toplam maliyet 12.000 TL adım adım akışta hesaplanır.',
    visualElements: [{ id: 'tile-calc', label: 'Fayans Maliyet Akışı', role: 'process' }],
    animations: [
      {
        id: 'tile-steps',
        target: 'tile-calc',
        type: 'reveal',
        startRatio: 0,
        endRatio: 1,
        description: 'Alan, adet ve toplam fiyat adımları sırayla açılır.',
      },
    ],
    onScreenTexts: ['500 × 24 = 12.000 TL'],
    narrationSegments: segs(
      { text: 'Salonumuz 400 santimetreye 500 santimetre ölçülerindedir.', pauseAfterSec: 0.3 },
      { text: 'Alanı 200 bin santimetrekaredir.', pauseAfterSec: 0.3 },
      { text: 'Bir fayans 20 çarpı 20, yani 400 santimetrekaredir.', pauseAfterSec: 0.3 },
      { text: '200 bini 400 değerine böldüğümüzde 500 fayans gerekir.', pauseAfterSec: 0.3 },
      { text: 'Bir fayans 24 lira olduğuna göre.', pauseAfterSec: 0.3 },
      { text: 'Toplam 12 bin lira öderiz.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 19
  makeScene({
    id: 'fence-minimum-perimeter',
    order: 19,
    title: 'Daha Az Çit, Daha Az Maliyet',
    subtitle: '30 m² kaykay pisti için çevre karşılaştırması',
    learningObjective:
      'Sabit alanda çevreyi küçülterek sınır maliyetini azaltmayı öğretmek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'uygulamali-karsilastirma',
    transition: 'crossfade',
    visualDescription:
      '30 m² alana sahip 1×30 kaykay pisti (çevre 62 m), 5×6 piste (çevre 22 m) dönüşerek çit uzunluğunu kısaltır.',
    visualElements: [
      { id: 'skate-1x30', label: '1 × 30 Pist', role: 'comparison' },
      { id: 'skate-5x6', label: '5 × 6 Pist', role: 'comparison' },
    ],
    animations: [
      {
        id: 'shorten-fence',
        target: 'skate-5x6',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Çit çizgisi 62 metreden 22 metreye kısalır.',
      },
    ],
    onScreenTexts: ['62 m → 22 m'],
    narrationSegments: segs(
      { text: 'Bahçeye 30 metrekarelik bir kaykay pisti yapıyoruz.', pauseAfterSec: 0.3 },
      { text: 'Birinci seçenekte pist bir metreye 30 metredir.', pauseAfterSec: 0.3 },
      { text: 'Bu pistin çevresi 62 metredir.', pauseAfterSec: 0.3 },
      { text: 'İkinci seçenekte beş metreye altı metre ölçülerini kullanırız.', pauseAfterSec: 0.3 },
      { text: 'Alan aynı kalır ama çevre 22 metre olur.', pauseAfterSec: 0.3 },
      { text: 'Böylece daha az çit kullanır ve maliyeti düşürürüz.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 20
  makeScene({
    id: 'nested-area-problem',
    order: 20,
    title: 'Geriye Ne Kadar Alan Kalır?',
    subtitle: 'İç içe dikdörtgenlerde çıkarma işlemi',
    learningObjective: 'İç içe alanlarda çıkarma işlemini kullanmak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'uygulama',
    transition: 'slide-left',
    visualDescription:
      '15×24 m dış voleybol sahası (360 m²) içindeki 9×18 m oyun alanı (162 m²) ayrılır ve kalan 198 m² dış bölge vurgulanır.',
    visualElements: [{ id: 'volleyball-court', label: 'Voleybol Sahası', role: 'diagram' }],
    animations: [
      {
        id: 'subtract-inner',
        target: 'volleyball-court',
        type: 'highlight',
        startRatio: 0,
        endRatio: 1,
        description: 'Dış bölgeden iç oyun alanı çıkarılır.',
      },
    ],
    onScreenTexts: ['360 − 162 = 198 m²'],
    narrationSegments: segs(
      { text: 'Voleybol sahasının tamamı 15 metreye 24 metre ölçülerindedir.', pauseAfterSec: 0.3 },
      { text: 'Toplam alanı 360 metrekaredir.', pauseAfterSec: 0.3 },
      { text: 'Ortasındaki oyun alanı 9 metreye 18 metredir.', pauseAfterSec: 0.3 },
      { text: 'İç alanın büyüklüğü 162 metrekaredir.', pauseAfterSec: 0.3 },
      { text: 'Geriye kalan bölgeyi bulmak için çıkarma yaparız.', pauseAfterSec: 0.3 },
      { text: 'Kalan serbest alan 198 metrekaredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 21
  makeScene({
    id: 'concept-summary',
    order: 21,
    title: 'Neler Öğrendik?',
    subtitle: 'Çevre ve alan kavramlarının özeti',
    learningObjective: 'Temel kavramları birbirinden ayırarak pekiştirmek.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'konu-ozeti',
    transition: 'crossfade',
    visualDescription:
      'Tek dikdörtgen üzerinde önce dış çevre çizgisi, ardından iç alan yüzeyi vurgulanır; temel kurallar sırayla özetlenir.',
    visualElements: [{ id: 'summary-rect', label: 'Çevre ve Alan Özeti', role: 'diagram' }],
    animations: [
      {
        id: 'summary-separate',
        target: 'summary-rect',
        type: 'highlight',
        startRatio: 0,
        endRatio: 1,
        description: 'Çevre ve alan görsel olarak ayrıştırılır.',
      },
    ],
    onScreenTexts: ['Çevre = Toplama', 'Alan = Çarpma'],
    narrationSegments: segs(
      { text: 'Çevre, bütün kenarların toplamıdır.', pauseAfterSec: 0.3 },
      { text: 'Alan, yüzeyin büyüklüğüdür.', pauseAfterSec: 0.3 },
      { text: 'Çevrede toplama yaparız.', pauseAfterSec: 0.3 },
      { text: 'Alanda çarpma yaparız.', pauseAfterSec: 0.3 },
      { text: 'Eksik kenarda bölme yaparız.', pauseAfterSec: 0.3 },
      { text: 'Sabit çevrede kare en büyük alanı verir.', pauseAfterSec: 0.3 },
      { text: 'Sabit alanda kareye yaklaşmak çevreyi küçültür.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 22
  makeScene({
    id: 'quiz-perimeter',
    order: 22,
    title: 'Çevreyi Sen Bul!',
    subtitle: '6 cm × 4 cm dikdörtgenin çevresi kaç cm?',
    learningObjective: 'Çevre hesaplamasını bağımsız uygulamak.',
    curriculumOutcome: 'MAT.5.4.1',
    phase: 'degerlendirme',
    transition: 'slide-left',
    visualDescription:
      '6×4 cm dikdörtgen ve düşünme sayacı gösterilir; bekleme süresi bitince 2 × (6 + 4) = 20 cm açılır.',
    visualElements: [{ id: 'quiz-p-rect', label: '6 × 4 Dikdörtgeni', role: 'diagram' }],
    animations: [
      {
        id: 'quiz-p-reveal',
        target: 'quiz-p-rect',
        type: 'reveal',
        startRatio: 0,
        endRatio: 1,
        description: 'Bekleme sonrası çevre hesabı açılır.',
      },
    ],
    onScreenTexts: ['2 × (6 + 4) = 20 cm'],
    narrationSegments: segs(
      { text: 'Şimdi sıra sende.', pauseAfterSec: 0.2 },
      { text: 'Kenar uzunlukları 6 ve 4 santimetre olan dikdörtgenin çevresi kaç santimetredir?', pauseAfterSec: 0.2 },
      { text: 'Önce kendin düşün.', pauseAfterSec: 4.0 },
      { text: 'Altı artı dört, 10 eder.', pauseAfterSec: 0.3 },
      { text: 'İkiyle çarpalım.', pauseAfterSec: 0.2 },
      { text: 'Cevap 20 santimetredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 23
  makeScene({
    id: 'quiz-area',
    order: 23,
    title: 'Alanı Sen Hesapla!',
    subtitle: '8 cm × 5 cm dikdörtgenin alanı kaç cm²?',
    learningObjective: 'Alan formülünü bağımsız uygulamak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'degerlendirme',
    transition: 'crossfade',
    visualDescription:
      '8×5 birim kareli dikdörtgen ve düşünme sayacı; bekleme sonrası 8 × 5 = 40 cm² sonucu açılır.',
    visualElements: [{ id: 'quiz-a-grid', label: '8 × 5 Birim Kare', role: 'diagram' }],
    animations: [
      {
        id: 'quiz-a-reveal',
        target: 'quiz-a-grid',
        type: 'reveal',
        startRatio: 0,
        endRatio: 1,
        description: 'Bekleme sonrası alan çarpımı açılır.',
      },
    ],
    onScreenTexts: ['8 × 5 = 40 cm²'],
    narrationSegments: segs(
      { text: 'Bir dikdörtgenin kenar uzunlukları 8 santimetre ve 5 santimetredir.', pauseAfterSec: 0.2 },
      { text: 'Bu dikdörtgenin alanı kaç santimetrekaredir?', pauseAfterSec: 0.2 },
      { text: 'Önce düşün.', pauseAfterSec: 4.0 },
      { text: 'Alanı bulmak için iki kenarı çarpmalıyız.', pauseAfterSec: 0.3 },
      { text: 'Sekiz çarpı beş, 40 eder.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 24
  makeScene({
    id: 'quiz-unknown-side',
    order: 24,
    title: 'Eksik Kenarı Bul!',
    subtitle: 'Alanı 72 cm², bir kenarı 9 cm olan dikdörtgen',
    learningObjective:
      'Alan ve kenar uzunluğundan diğer kenarı bölme işlemiyle bulmak.',
    curriculumOutcome: 'MAT.5.4.2',
    phase: 'degerlendirme',
    transition: 'slide-left',
    visualDescription:
      '72 cm² alanlı ve 9 cm kenarlı dikdörtgen; düşünme süresi sonrası 72 ÷ 9 = 8 cm sonucu açılır.',
    visualElements: [{ id: 'quiz-u-rect', label: '72 cm² Dikdörtgen', role: 'diagram' }],
    animations: [
      {
        id: 'quiz-u-reveal',
        target: 'quiz-u-rect',
        type: 'reveal',
        startRatio: 0,
        endRatio: 1,
        description: 'Bekleme sonrası bölme işlemi açılır.',
      },
    ],
    onScreenTexts: ['72 ÷ 9 = 8 cm'],
    narrationSegments: segs(
      { text: 'Alanı 72 santimetrekare olan dikdörtgenin bir kenarı 9 santimetredir.', pauseAfterSec: 0.2 },
      { text: 'Diğer kenarı nasıl bulabiliriz?', pauseAfterSec: 4.0 },
      { text: 'Alanı bilinen kenara böleriz.', pauseAfterSec: 0.3 },
      { text: '72 bölü 9, 8 eder. Eksik kenar 8 santimetredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 25
  makeScene({
    id: 'quiz-maximum-area',
    order: 25,
    title: 'En Büyük Alan Hangisi?',
    subtitle: 'Çevresi 24 cm olan dikdörtgende maksimum alan',
    learningObjective: 'Sabit çevrede maksimum alan ilkesini uygulamak.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'degerlendirme',
    transition: 'crossfade',
    visualDescription:
      '24 cm çevreli dikdörtgenler düşünme süresi sonrası 6×6 kareye dönüşür ve 36 cm² alanı vurgulanır.',
    visualElements: [{ id: 'quiz-m-rect', label: '24 cm Çevreli Şekil', role: 'diagram' }],
    animations: [
      {
        id: 'quiz-m-reveal',
        target: 'quiz-m-rect',
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: 'Bekleme sonrası şekil 6×6 kareye dönüşür.',
      },
    ],
    onScreenTexts: ['24 ÷ 2 = 12 → 6 × 6 = 36 cm²'],
    narrationSegments: segs(
      { text: 'Çevresi 24 santimetre olan bir dikdörtgenin alanı en fazla kaç santimetrekaredir?', pauseAfterSec: 4.0 },
      { text: 'Önce çevreyi ikiye bölelim.', pauseAfterSec: 0.3 },
      { text: 'Kenarların toplamı 12 santimetredir.', pauseAfterSec: 0.3 },
      { text: 'En büyük alan için kenarları eşit seçmeliyiz.', pauseAfterSec: 0.3 },
      { text: 'Altı çarpı altı, 36 santimetrekaredir.', pauseAfterSec: 0.4 }
    ),
  }),

  // SAHNE 26
  makeScene({
    id: 'closing-discussion',
    order: 26,
    title: 'Sen Olsan Hangisini Seçerdin?',
    subtitle: 'Kareye yakın oda mı, uzun dikdörtgen oda mı?',
    learningObjective:
      'Öğrencinin çevre ve alan ilişkisini günlük yaşam bağlamında değerlendirmesini sağlamak.',
    curriculumOutcome: 'MAT.5.4.3',
    phase: 'kapanis',
    transition: 'fade',
    visualDescription:
      'Aynı alana sahip kareye yakın (4×4) ve uzun dikdörtgen (2×8) odalar yan yana karşılaştırılır.',
    visualElements: [
      { id: 'room-square', label: 'Kareye Yakın Oda', role: 'comparison' },
      { id: 'room-long', label: 'Uzun Dikdörtgen Oda', role: 'comparison' },
    ],
    animations: [
      {
        id: 'closing-compare',
        target: 'room-square',
        type: 'compare',
        startRatio: 0,
        endRatio: 1,
        description: 'İki odanın sınırları ve kullanım özellikleri vurgulanır.',
      },
    ],
    onScreenTexts: ['Matematikle düşün, karşılaştır ve karar ver!'],
    narrationSegments: segs(
      { text: 'Son olarak düşünmeni istediğim bir soru var.', pauseAfterSec: 0.3 },
      { text: 'Kareye yakın odalar mı yoksa uzun dikdörtgen odalar mı daha kullanışlıdır?', pauseAfterSec: 0.3 },
      { text: 'Kareye yakın odalarda çevre daha az olabilir.', pauseAfterSec: 0.3 },
      { text: 'Uzun odalarda ise eşyaları yerleştirmek daha kolay olabilir.', pauseAfterSec: 0.3 },
      { text: 'Sence hangi tasarım daha kullanışlı?', pauseAfterSec: 5.0 }
    ),
  }),
];

export const dikdortgeninCevreUzunluguVeAlaniProject: PreviewLessonProject = {
  id: 'dikdortgenin-cevre-uzunlugu-ve-alani',
  slug: 'dikdortgenin-cevre-uzunlugu-ve-alani',
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'Geometrik Nicelikler',
  topicTitle: 'Dikdörtgenin Çevre Uzunluğu ve Alanı',
  sourceRoute:
    '/5-sinif/matematik/geometrik-nicelikler/dikdortgenin-cevre-uzunlugu-ve-alani',
  outcomes: [
    'MAT.5.4.1 Dikdörtgenin çevre uzunluğunu ve kenar uzunlukları arasındaki ilişkileri açıklar.',
    'MAT.5.4.2 Dikdörtgenin alanını birim karelerle ilişkilendirerek hesaplar ve eksik kenarı bulur.',
    'MAT.5.4.3 Aynı alana sahip farklı çevreleri ve aynı çevreye sahip farklı alanları karşılaştırır.',
  ],
  scenes,
  chapters: dikdortgeninCevreUzunluguVeAlaniChapters,
};
