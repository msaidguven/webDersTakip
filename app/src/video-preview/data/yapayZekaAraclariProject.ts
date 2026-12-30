import type { PreviewLessonProject, PreviewSceneDefinition, SceneTransitionType } from '../types';

export const YAPAY_ZEKA_ARACLARI_SLUG = 'yapay-zeka-araclari';

export const YAPAY_ZEKA_ARACLARI_TOPIC_ROUTE =
  '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari';

export type SceneArchetype =
  | 'scene-reveal'
  | 'interface-simulation'
  | 'before-after'
  | 'process-flow'
  | 'data-visualization'
  | 'macro-focus'
  | 'knowledge-challenge'
  | 'spatial-transformation'
  | 'timeline-map';

export interface CueBeat {
  id: string;
  phrase: string;
  visualAction: string;
  animationId: string;
  learningPurpose: string;
}

export interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype: SceneArchetype;
  narrationScript: string;
  narrationSegments: Array<{
    id: string;
    text: string;
    pauseAfterSec?: number;
  }>;
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: CueBeat[];
  visualLayers: {
    background: string;
    primaryVisual: string;
    secondaryVisual?: string;
    cameraBehavior: string;
  };
  typography: {
    headline?: string;
    labels: string[];
    estimatedWordCount: number;
  };
  motionDesign: {
    primaryAnimation: string;
    supportingAnimations: string[];
    easing: string;
    estimatedDurationSec: number;
  };
  soundDesign: {
    sfx: string[];
    ambientMusic: boolean;
    notes?: string;
  };
  transitionToNextScene: string;
  accessibilityNotes: string[];
}

export const YAPAY_ZEKA_ARACLARI_PLANS: SceneVisualPlan[] = [
  // SAHNE 01 – BİR OKUL PROJESİ, BİR DİJİTAL KEŞİF
  {
    sceneId: 'ai-tools-intro',
    title: 'Bir Fikir, Birçok Araç',
    learningObjective: 'Yapay zekâ araçlarının belirli görevleri gerçekleştirmek için kullanılan dijital uygulamalar olduğunu kavratmak.',
    archetype: 'scene-reveal',
    narrationScript:
      'Okul panosuna çevre kirliliği hakkında etkileyici bir çalışma hazırladığını düşün. Hem doğru bilgiler bulman hem de dikkat çekici bir görsel oluşturman gerekiyor. Peki, bütün bu işleri tek bir program mı yapmalı? Aslında farklı görevler için geliştirilmiş yapay zekâ araçları var.',
    narrationSegments: [
      { id: 's01-1', text: 'Okul panosuna çevre kirliliği hakkında etkileyici bir çalışma hazırladığını düşün.' },
      { id: 's01-2', text: 'Hem doğru bilgiler bulman hem de dikkat çekici bir görsel oluşturman gerekiyor.' },
      { id: 's01-3', text: 'Peki, bütün bu işleri tek bir program mı yapmalı?', pauseAfterSec: 2 },
      { id: 's01-4', text: 'Aslında farklı görevler için geliştirilmiş yapay zekâ araçları var.' },
    ],
    visualTransformation: {
      initialState: 'Öğrencinin okul masasının üzerinde boş bir pano taslağı bulunur.',
      action: 'Boş sayfa büyüyerek dijital çalışma alanına dönüşür; çevresinde metin, görsel, ses ve veri araçları belirir.',
      finalState: 'Ortada okul panosu, çevresinde farklı görevleri temsil eden dört uzman araç bulunur.',
      physicalMovement: 'Sayfanın açılması, dijital yüzeye dönüşmesi, araçların farklı yönlerden sahneye girmesi.',
      educationalMeaning: 'Bir amaç için birden fazla uzmanlaşmış yapay zekâ aracı kullanılabilir.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'Okul panosuna', visualAction: 'Boş pano görünür', animationId: 'board-reveal', learningPurpose: 'Hikâye bağlamı' },
      { id: 'c01-2', phrase: 'doğru bilgiler', visualAction: 'Metin aracı açılır', animationId: 'text-tool', learningPurpose: 'Metin ihtiyacı' },
      { id: 'c01-3', phrase: 'dikkat çekici bir görsel', visualAction: 'Görsel aracı açılır', animationId: 'image-tool', learningPurpose: 'Görsel ihtiyacı' },
      { id: 'c01-4', phrase: 'farklı görevler', visualAction: 'Dört araç ayrışarak görünür', animationId: 'tools-split', learningPurpose: 'Uzmanlaşma' },
    ],
    visualLayers: {
      background: 'Modern okul çalışma ortamı',
      primaryVisual: 'Pano taslağı ve dijital çalışma yüzeyi',
      secondaryVisual: 'Metin, görsel, ses ve veri araç simgeleri',
      cameraBehavior: 'zoom-in, ardından kontrollü parallax',
    },
    typography: {
      headline: 'Bir amaç, farklı yapay zekâ araçları.',
      labels: ['Çevre Kirliliği Panosu', 'Metin', 'Görsel', 'Ses', 'Veri'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Pano taslağının dijital çalışma masasına dönüşmesi ve araçların akış hatlarıyla bağlanması',
      supportingAnimations: ['Kamera zoom-in', 'Parallax derinlik'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['pop', 'whoosh'], ambientMusic: true, notes: 'Hafif dijital ortam' },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['İlk karede pano taslağı tam net görünür.'],
  },

  // SAHNE 02 – YAPAY ZEKÂ ARAÇLARI NE İŞ YAPAR?
  {
    sceneId: 'ai-tools-definition',
    title: 'Her Aracın Bir Görevi Var',
    learningObjective: 'Yapay zekâ araçlarının metin, görsel, ses, çeviri ve veri analizi gibi görevler için geliştirildiğini öğretmek.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ araçları, belirli işleri yapmak üzere geliştirilmiş dijital uygulamalardır. Bazıları metin yazar, bazıları resim oluşturur. Bazıları ses üretir, bazıları diller arasında çeviri yapar. Veri analizi yapan araçlar ise sayılar arasındaki ilişkileri bulmaya yardımcı olur.',
    narrationSegments: [
      { id: 's02-1', text: 'Yapay zekâ araçları, belirli işleri yapmak üzere geliştirilmiş dijital uygulamalardır.' },
      { id: 's02-2', text: 'Bazıları metin yazar.' },
      { id: 's02-3', text: 'Bazıları resim oluşturur.' },
      { id: 's02-4', text: 'Bazıları ses üretir.' },
      { id: 's02-5', text: 'Bazıları diller arasında çeviri yapar.' },
      { id: 's02-6', text: 'Veri analizi yapan araçlar ise sayılar arasındaki ilişkileri bulmaya yardımcı olur.' },
    ],
    visualTransformation: {
      initialState: 'Ortada tek bir dijital araç platformu görünür.',
      action: 'Platformdan sırayla metin belgesi, görsel, ses dalgası, iki dilli metin ve grafik çıkar.',
      finalState: 'Beş farklı görevin görsel olarak ayrıldığı düzen oluşur.',
      physicalMovement: 'Her çıktı seslendirmedeki ilgili cümlede platformdan ayrılarak görünür.',
      educationalMeaning: 'Her yapay zekâ aracının farklı bir kullanım amacı vardır.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: 'dijital uygulamalardır', visualAction: 'Platform görünür', animationId: 'hub-init', learningPurpose: 'Tanım' },
      { id: 'c02-2', phrase: 'metin yazar', visualAction: 'Belge oluşur', animationId: 'out-text', learningPurpose: 'Metin görevi' },
      { id: 'c02-3', phrase: 'resim oluşturur', visualAction: 'Görsel çizilir', animationId: 'out-img', learningPurpose: 'Görsel görevi' },
      { id: 'c02-4', phrase: 'ses üretir', visualAction: 'Ses dalgası hareket eder', animationId: 'out-audio', learningPurpose: 'Ses görevi' },
      { id: 'c02-5', phrase: 'çeviri yapar', visualAction: 'Dil dönüşümü gerçekleşir', animationId: 'out-trans', learningPurpose: 'Çeviri görevi' },
      { id: 'c02-6', phrase: 'Veri analizi', visualAction: 'Grafik oluşur', animationId: 'out-data', learningPurpose: 'Veri görevi' },
    ],
    visualLayers: {
      background: 'Açık bilişim stüdyo zemini',
      primaryVisual: 'Dijital araç platformu',
      secondaryVisual: '5 çıktı modülü',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Her araç, belirli bir görev için.',
      labels: ['Metin', 'Görsel', 'Ses', 'Çeviri', 'Veri Analizi'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Platformdan beş göreve akış çizgilerinin çizilmesi ve çıktıların belirmesi',
      supportingAnimations: ['Tracking kamera'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Her görev sırayla seslendirmeye paralel açılır.'],
  },

  // SAHNE 03 – TEKNOLOJİ ALTYAPISI VE ARAÇ FARKI
  {
    sceneId: 'technology-vs-tool',
    title: 'Altyapı Başka, Araç Başka',
    learningObjective: 'Yapay zekâ teknolojisi ile yapay zekâ aracı arasındaki farkı kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bir elektrik şebekesini düşün. Şehirdeki elektrik altyapısı, evlerdeki cihazların çalışmasını sağlar. Ancak elektrik şebekesi ile tost makinesi aynı şey değildir. Yapay zekâ teknolojisi de temel altyapıya benzer. Yapay zekâ araçları ise bu teknolojiyi kullanarak belirli işleri yapan uygulamalardır.',
    narrationSegments: [
      { id: 's03-1', text: 'Bir elektrik şebekesini düşün.' },
      { id: 's03-2', text: 'Şehirdeki elektrik altyapısı, evlerdeki cihazların çalışmasını sağlar.' },
      { id: 's03-3', text: 'Ancak elektrik şebekesi ile tost makinesi aynı şey değildir.' },
      { id: 's03-4', text: 'Yapay zekâ teknolojisi de temel altyapıya benzer.' },
      { id: 's03-5', text: 'Yapay zekâ araçları ise bu teknolojiyi kullanarak belirli işleri yapan uygulamalardır.' },
    ],
    visualTransformation: {
      initialState: 'Elektrik santrali, şehir ve evler katmanlı olarak görünür.',
      action: 'Elektrik hatları şehirdeki bir eve ulaşır, tost makinesi çalışır; ardından yapay zekâ altyapısı ve uygulamaları eşleştirilir.',
      finalState: 'Altyapı ile son kullanıcı aracı iki ayrı düzlemde karşılaştırılır.',
      physicalMovement: 'Enerji hatları ilerler, cihaz göstergesi yanar, dijital altyapı katmanı belirir.',
      educationalMeaning: 'Altyapı ile son kullanıcı uygulaması farklı kavramlardır.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'elektrik şebekesini', visualAction: 'Şehir altyapısı belirir', animationId: 'grid-init', learningPurpose: 'Altyapı metaforu' },
      { id: 'c03-2', phrase: 'elektrik altyapısı', visualAction: 'Enerji hatları hareket eder', animationId: 'power-flow', learningPurpose: 'Enerji akışı' },
      { id: 'c03-3', phrase: 'tost makinesi', visualAction: 'Cihaz çalışır', animationId: 'toaster-on', learningPurpose: 'Son kullanıcı cihazı' },
      { id: 'c03-4', phrase: 'temel altyapıya', visualAction: 'Yapay zekâ altyapısı görünür', animationId: 'ai-infra', learningPurpose: 'YZ teknolojisi' },
      { id: 'c03-5', phrase: 'belirli işleri yapan uygulamalar', visualAction: 'Dijital uygulamalar açılır', animationId: 'ai-apps', learningPurpose: 'YZ araçları' },
    ],
    visualLayers: {
      background: 'Şehir silüeti ve dijital düzlem',
      primaryVisual: 'Elektrik şebekesi ve tost makinesi',
      secondaryVisual: 'Yapay zekâ altyapısı ve uygulama kartları',
      cameraBehavior: 'zoom-out, ardından perspective-shift',
    },
    typography: {
      headline: 'Teknoloji altyapıdır, araç uygulamadır.',
      labels: ['Elektrik Şebekesi', 'Tost Makinesi', 'YZ Teknolojisi', 'YZ Araçları'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'Enerji akış hatlarının cihazı çalıştırması ve dijital eşleşmeye dönüşmesi',
      supportingAnimations: ['Perspective shift'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['whoosh', 'pop'], ambientMusic: true },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki düzlem arasında yüksek kontrastlı renk ayrımı vardır.'],
  },

  // SAHNE 04 – ALAN TURING
  {
    sceneId: 'alan-turing',
    title: 'Makineler Düşünebilir mi?',
    learningObjective: 'Alan Turing’in yapay zekâ tarihindeki öncü rolünü öğretmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Yapay zekânın geçmişine gidelim. Alan Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu ortaya attı. Taklit oyunu fikriyle bir makinenin insan benzeri cevaplar verebilmesini değerlendirmeyi önerdi. Bu düşünce, yapay zekâ alanının gelişmesinde önemli bir başlangıç oldu.',
    narrationSegments: [
      { id: 's04-1', text: 'Yapay zekânın geçmişine gidelim.' },
      { id: 's04-2', text: 'Alan Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu ortaya attı.' },
      { id: 's04-3', text: 'Taklit oyunu fikriyle bir makinenin insan benzeri cevaplar verebilmesini değerlendirmeyi önerdi.' },
      { id: 's04-4', text: 'Bu düşünce, yapay zekâ alanının gelişmesinde önemli bir başlangıç oldu.' },
    ],
    visualTransformation: {
      initialState: '1950 tarih etiketi ve zaman çizelgesi görünür.',
      action: 'Alan Turing portresi belirir; yanında insan ve makine arasında yazılı iletişim ekranları açılır.',
      finalState: 'İnsan ve makine arasındaki taklit oyunu şeması tamamlanır.',
      physicalMovement: 'Tarih etiketi zaman çizelgesinde ilerler, karşılıklı iletişim mesajları akar.',
      educationalMeaning: 'Turing’in ortaya koyduğu temel soru ve taklit oyunu fikri.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: '1950 yılında', visualAction: 'Tarih etiketi görünür', animationId: 'turing-year', learningPurpose: 'Tarihsel konum' },
      { id: 'c04-2', phrase: 'Alan Turing', visualAction: 'Portre belirir', animationId: 'turing-portrait', learningPurpose: 'Tarihsel kişi' },
      { id: 'c04-3', phrase: 'makinelerin düşünüp', visualAction: 'İnsan ve makine ekranları açılır', animationId: 'turing-screens', learningPurpose: 'Temel soru' },
      { id: 'c04-4', phrase: 'taklit oyunu', visualAction: 'Karşılıklı iletişim animasyonu başlar', animationId: 'imitation-game', learningPurpose: 'Turing testi' },
    ],
    visualLayers: {
      background: 'Açık arşiv ve zaman çizelgesi',
      primaryVisual: 'Alan Turing doğrulanmış portresi (alan-turing.jpg)',
      secondaryVisual: 'Taklit oyunu iletişim ekranları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Alan Turing – 1950',
      labels: ['1950', 'Alan Turing', 'Taklit Oyunu', 'İnsan / Makine'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizelgesi ilerleyişi ve iki ekran arasında mesaj akışı',
      supportingAnimations: ['Portreye nazik zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Gerçek fotoğraf object-contain ile kesilmeden gösterilir.'],
  },

  // SAHNE 05 – JOHN MCCARTHY
  {
    sceneId: 'john-mccarthy',
    title: 'Yapay Zekâ Adını Alıyor',
    learningObjective: 'John McCarthy’nin 1956 Dartmouth Konferansı sürecindeki rolünü öğretmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Şimdi 1956 yılına ilerleyelim. John McCarthy, Dartmouth Konferansı hazırlıkları sırasında yapay zekâ terimini ilk kez kullandı. Böylece makinelerin zekâ benzeri davranışlarını inceleyen bu çalışma alanı, ortak bir isimle anılmaya başladı.',
    narrationSegments: [
      { id: 's05-1', text: 'Şimdi 1956 yılına ilerleyelim.' },
      { id: 's05-2', text: 'John McCarthy, Dartmouth Konferansı hazırlıkları sırasında yapay zekâ terimini ilk kez kullandı.' },
      { id: 's05-3', text: 'Böylece makinelerin zekâ benzeri davranışlarını inceleyen bu çalışma alanı, ortak bir isimle anılmaya başladı.' },
    ],
    visualTransformation: {
      initialState: '1950 tarih çizgisinden 1956’ya doğru ilerleyen zaman göstergesi.',
      action: 'John McCarthy portresi ve konferans belgesi açılır; Yapay Zekâ terimi vurgulanır.',
      finalState: '1956 – Yapay Zekâ terimi zaman çizelgesinde sabitlenir.',
      physicalMovement: 'Tarih göstergesi kayar, terim harfleri sırayla belirir.',
      educationalMeaning: 'Yapay zekâ teriminin tarihsel kökeni.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: '1956 yılına', visualAction: 'Zaman çizgisi 1956’ya ilerler', animationId: 'year-1956', learningPurpose: 'Kronoloji' },
      { id: 'c05-2', phrase: 'John McCarthy', visualAction: 'Portre görünür', animationId: 'mccarthy-portrait', learningPurpose: 'Öncü bilim insanı' },
      { id: 'c05-3', phrase: 'Dartmouth Konferansı', visualAction: 'Konferans etiketi açılır', animationId: 'dartmouth-badge', learningPurpose: 'Tarihî olay' },
      { id: 'c05-4', phrase: 'yapay zekâ terimini', visualAction: 'Terim vurgulanır', animationId: 'ai-term', learningPurpose: 'Kavramın doğuşu' },
    ],
    visualLayers: {
      background: 'Zaman çizelgesi düzlemi',
      primaryVisual: 'John McCarthy doğrulanmış portresi (john-mccarthy.jpg)',
      secondaryVisual: 'Dartmouth Konferansı kartı ve terim vurgusu',
      cameraBehavior: 'tracking, ardından zoom-in',
    },
    typography: {
      headline: '1956 – Yapay Zekâ terimi',
      labels: ['1956', 'John McCarthy', 'Dartmouth Konferansı', 'Yapay Zekâ'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '1950 -> 1956 zaman çizelgesi kayışı ve terim açılışı',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Fotoğraf üzerine rozet bindirilmez.'],
  },

  // SAHNE 06 – FEI-FEI LI VE IMAGENET
  {
    sceneId: 'fei-fei-li',
    title: 'Bilgisayarlar Görmeyi Öğreniyor',
    learningObjective: 'Görsel veri kümelerinin görüntü tanıma teknolojilerindeki önemini kavratmak.',
    archetype: 'data-visualization',
    narrationScript:
      'Bir bilgisayarın kedi ile köpeği birbirinden ayırt edebilmesi için çok sayıda görsel örneğe ihtiyacı vardır. Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasına öncülük etti. Böylece bilgisayarların görüntüleri tanıma çalışmalarında önemli bir ilerleme sağlandı.',
    narrationSegments: [
      { id: 's06-1', text: 'Bir bilgisayarın kedi ile köpeği birbirinden ayırt edebilmesi için çok sayıda görsel örneğe ihtiyacı vardır.' },
      { id: 's06-2', text: 'Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasına öncülük etti.' },
      { id: 's06-3', text: 'Böylece bilgisayarların görüntüleri tanıma çalışmalarında önemli bir ilerleme sağlandı.' },
    ],
    visualTransformation: {
      initialState: 'Tek bir kedi ve köpek etiketi görünür.',
      action: 'Fei-Fei Li portresi açılır; örnekler çoğalarak ImageNet veri havuzuna akar ve sınıflandırılır.',
      finalState: 'Bilgisayarın görsel örnekler üzerinden sınıflandırma yaptığı şema tamamlanır.',
      physicalMovement: 'Görsel kartlar veri havuzuna akar ve Kedi / Köpek kategorilerine ayrılır.',
      educationalMeaning: 'Görsel veri kümelerinin görüntü tanımadaki rolü.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'çok sayıda görsel örneğe', visualAction: 'Görsel örnekler çoğalır', animationId: 'samples-multiply', learningPurpose: 'Veri ihtiyacı' },
      { id: 'c06-2', phrase: 'Fei-Fei Li', visualAction: 'Portre belirir', animationId: 'feifei-portrait', learningPurpose: 'Öncü bilim insanı' },
      { id: 'c06-3', phrase: 'ImageNet', visualAction: 'Veri havuzu açılır', animationId: 'imagenet-pool', learningPurpose: 'Büyük veri kümesi' },
      { id: 'c06-4', phrase: 'görüntüleri tanıma', visualAction: 'Kategorilere ayrılma başlar', animationId: 'classify-anim', learningPurpose: 'Sınıflandırma' },
    ],
    visualLayers: {
      background: 'Veri laboratuvarı zemini',
      primaryVisual: 'Fei-Fei Li portresi (fei-fei-li.jpg) ve ImageNet sınıflandırma şeması',
      secondaryVisual: 'Kedi / Köpek örnek kartları',
      cameraBehavior: 'zoom-in, ardından zoom-out',
    },
    typography: {
      headline: 'ImageNet – Görsel veri kümeleri',
      labels: ['Fei-Fei Li', 'ImageNet', 'Kedi', 'Köpek', 'Görüntü Tanıma'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Örnek kartların veri havuzuna akışı ve iki kategoriye ayrışması',
      supportingAnimations: ['Kamera zoom'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['whoosh', 'pop'], ambientMusic: true },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Temsilî simgeler ve gerçek portre dengeli yerleşir.'],
  },

  // SAHNE 07 – DOĞRU ARACI SEÇME
  {
    sceneId: 'tool-selection',
    title: 'Önce İhtiyacını Belirle',
    learningObjective: 'Yapay zekâ aracının amaca uygun belirlenmesi kazanımını gerçekleştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Okul panosunu hazırlamaya devam edelim. Önce çevre kirliliği hakkında bilgi edinmek istiyorsun. Bunun için hangi aracı seçmelisin? Bir metin üretici. Peki, panoya özgün bir doğa resmi eklemek istiyorsan? Bu kez görsel üretici daha uygun olacaktır. Araç seçerken önce yapmak istediğin işi belirlemelisin.',
    narrationSegments: [
      { id: 's07-1', text: 'Okul panosunu hazırlamaya devam edelim. Önce çevre kirliliği hakkında bilgi edinmek istiyorsun.' },
      { id: 's07-2', text: 'Bunun için hangi aracı seçmelisin?', pauseAfterSec: 2 },
      { id: 's07-3', text: 'Bir metin üretici.' },
      { id: 's07-4', text: 'Peki, panoya özgün bir doğa resmi eklemek istiyorsan?', pauseAfterSec: 2 },
      { id: 's07-5', text: 'Bu kez görsel üretici daha uygun olacaktır.' },
      { id: 's07-6', text: 'Araç seçerken önce yapmak istediğin işi belirlemelisin.' },
    ],
    visualTransformation: {
      initialState: 'Öğrencinin önünde iki pano ihtiyacı alanı yer alır.',
      action: 'İlk alanda bilgi metni ihtiyacı metin üretici ile, ikinci alanda doğa resmi ihtiyacı görsel üretici ile eşleşir.',
      finalState: 'İki ihtiyaç iki farklı uzman araçla eşleşmiş olur.',
      physicalMovement: 'İhtiyaç kartları eşleşen araçlara doğru kayarak bağlanır.',
      educationalMeaning: 'Aynı konu için farklı amaçlarda farklı araçlar seçilir.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'bilgi edinmek', visualAction: 'Metin ihtiyacı belirir', animationId: 'need-text', learningPurpose: '1. ihtiyaç' },
      { id: 'c07-2', phrase: 'hangi aracı', visualAction: 'Seçim ekranı açılır', animationId: 'choice-1', learningPurpose: 'Düşünme' },
      { id: 'c07-3', phrase: 'Bir metin üretici', visualAction: 'Metin aracı eşleşir', animationId: 'match-text', learningPurpose: '1. doğru seçim' },
      { id: 'c07-4', phrase: 'doğa resmi', visualAction: 'Görsel ihtiyacı belirir', animationId: 'need-image', learningPurpose: '2. ihtiyaç' },
      { id: 'c07-5', phrase: 'görsel üretici', visualAction: 'Görsel aracı eşleşir', animationId: 'match-image', learningPurpose: '2. doğru seçim' },
    ],
    visualLayers: {
      background: 'Okul panosu çalışma ekranı',
      primaryVisual: 'İki ihtiyaç-araç eşleşme paneli',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Önce ihtiyacını belirle.',
      labels: ['Bilgi Metni', 'Metin Üretici', 'Doğa Resmi', 'Görsel Üretici'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İki ihtiyacın sırayla doğru araçlarla bağlantı kurması',
      supportingAnimations: ['Seçim vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Cevaplar 2 sn düşünme süresi bitmeden açılmaz.'],
  },

  // SAHNE 08 – SESLİ ASİSTANLAR
  {
    sceneId: 'voice-assistants',
    title: 'Konuşarak Komut Ver',
    learningObjective: 'Sesli asistanların sözlü komutları algılayarak işlem yapmasını öğretmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Telefonuna konuşarak alarm kurduğunu düşün. Sesli asistan, söylediğin komutu algılar ve istenen işlemi gerçekleştirmeye çalışır. Bu araçlar konuşarak verilen komutlarla günlük dijital işlemleri kolaylaştırır.',
    narrationSegments: [
      { id: 's08-1', text: 'Telefonuna konuşarak alarm kurduğunu düşün.' },
      { id: 's08-2', text: 'Sesli asistan, söylediğin komutu algılar.' },
      { id: 's08-3', text: 'Ve istenen işlemi gerçekleştirmeye çalışır.' },
      { id: 's08-4', text: 'Bu araçlar konuşarak verilen komutlarla günlük dijital işlemleri kolaylaştırır.' },
    ],
    visualTransformation: {
      initialState: 'Telefon ekranı ve bekleme durumu.',
      action: 'Ses dalgaları mikrofona ulaşır, komut metne çevrilir ve alarm kurulur.',
      finalState: '07:30 alarmı etkinleşmiş görünür.',
      physicalMovement: 'Ses dalgaları mikrofona akar ve alarm anahtarı açılır.',
      educationalMeaning: 'Sesli komutların dijital işleme dönüşmesi.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'konuşarak alarm', visualAction: 'Konuşma balonu açılır', animationId: 'voice-prompt', learningPurpose: 'Sözlü girdi' },
      { id: 'c08-2', phrase: 'komutu algılar', visualAction: 'Ses dalgaları mikrofona akar', animationId: 'wave-in', learningPurpose: 'Algılama' },
      { id: 'c08-3', phrase: 'istenen işlemi', visualAction: 'Alarm ekranı açılır', animationId: 'alarm-ui', learningPurpose: 'İşlem' },
      { id: 'c08-4', phrase: 'kolaylaştırır', visualAction: 'Alarm etkinleşir', animationId: 'alarm-done', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Açık stüdyo arayüzü',
      primaryVisual: 'Akıllı telefon ekranı ve ses dalgası',
      cameraBehavior: 'zoom-in, ardından tracking',
    },
    typography: {
      headline: 'Sesli komut → Dijital işlem',
      labels: ['Saat 07:30', 'Sesli Asistan', 'Alarm Kuruldu'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Ses dalgası hareketi ve alarm anahtarının aktifleşmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Doğal arayüz akışı kullanılır.'],
  },

  // SAHNE 09 – ÖNERİ SİSTEMLERİ
  {
    sceneId: 'recommendation-systems',
    title: 'Sana Neler Öneriliyor?',
    learningObjective: 'Öneri sistemlerinin geçmiş tercihlerden hareketle yeni içerikler sunmasını öğretmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir video platformunda daha önce izlediğin içerikleri düşün. Platform, izleme tercihlerine bakarak ilgini çekebilecek başka videolar önerebilir. İşte öneri sistemleri, geçmiş tercihleri kullanarak yeni içerik listeleri oluşturur.',
    narrationSegments: [
      { id: 's09-1', text: 'Bir video platformunda daha önce izlediğin içerikleri düşün.' },
      { id: 's09-2', text: 'Platform, izleme tercihlerine bakarak ilgini çekebilecek başka videolar önerebilir.' },
      { id: 's09-3', text: 'İşte öneri sistemleri, geçmiş tercihleri kullanarak yeni içerik listeleri oluşturur.' },
    ],
    visualTransformation: {
      initialState: 'İzleme geçmişi kartları görünür.',
      action: 'Benzer konular analiz edilir ve sağdaki öneri listesi dinamik olarak sıralanır.',
      finalState: 'Geçmiş tercihlerle eşleşen yeni öneri listesi oluşur.',
      physicalMovement: 'Konu etiketleri izleme geçmişinden öneri sırasına doğru akar.',
      educationalMeaning: 'Önerilerin geçmiş tercihlerle ilişkili olması.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'izlediğin içerikleri', visualAction: 'İzleme geçmişi görünür', animationId: 'watch-history', learningPurpose: 'Geçmiş veri' },
      { id: 'c09-2', phrase: 'tercihlerine bakarak', visualAction: 'Konu etiketleri ayrışır', animationId: 'tag-extract', learningPurpose: 'Analiz' },
      { id: 'c09-3', phrase: 'başka videolar', visualAction: 'Öneriler açılır', animationId: 'rec-open', learningPurpose: 'Öneri üretimi' },
      { id: 'c09-4', phrase: 'içerik listeleri', visualAction: 'Sıralı liste tamamlanır', animationId: 'rec-list', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Eğitim video platformu arayüzü',
      primaryVisual: 'Geçmiş ve öneri sütunları',
      cameraBehavior: 'pan',
    },
    typography: {
      headline: 'Geçmiş tercihler, yeni öneriler.',
      labels: ['İzleme Geçmişi', 'Tercih Analizi', 'Sana Özel Öneriler'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İzlenen içerik etiketlerinin öneri kartlarını sıralaması',
      supportingAnimations: ['Yatay pan'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Kartlar sırayla CueReveal ile açılır.'],
  },

  // SAHNE 10 – METİN VE GÖRSEL ÜRETİCİLER
  {
    sceneId: 'text-image-generators',
    title: 'Yazı mı, Görsel mi?',
    learningObjective: 'Metin üreticiler ve görsel üreticilerin farklı görevlerini öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Çevre kirliliği hakkında bir açıklama yazdırmak istiyorsan metin üretici kullanabilirsin. Ancak okul panosu için özgün bir doğa resmi hazırlamak istiyorsan görsel üretici seçmelisin. Aynı konu, farklı amaçlar ve farklı araçlar gerektirebilir.',
    narrationSegments: [
      { id: 's10-1', text: 'Çevre kirliliği hakkında bir açıklama yazdırmak istiyorsan metin üretici kullanabilirsin.' },
      { id: 's10-2', text: 'Ancak okul panosu için özgün bir doğa resmi hazırlamak istiyorsan görsel üretici seçmelisin.' },
      { id: 's10-3', text: 'Aynı konu, farklı amaçlar ve farklı araçlar gerektirebilir.' },
    ],
    visualTransformation: {
      initialState: 'Çevre Kirliliği başlıklı iki amaçlı çalışma alanı.',
      action: 'Sol tarafta bilgilendirici metin satırları yazılır, sağ tarafta doğa kompozisyonu çizilir.',
      finalState: 'Metin üretici ve görsel üretici yan yana farklı işlevleriyle görünür.',
      physicalMovement: 'Metin satırları dolar, ardından görsel katmanları çizilir.',
      educationalMeaning: 'İçerik türüne göre araç seçimi.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'bir açıklama yazdırmak', visualAction: 'Metin satırları oluşur', animationId: 'gen-text', learningPurpose: 'Metin çıktısı' },
      { id: 'c10-2', phrase: 'metin üretici', visualAction: 'Metin aracı etiketi vurgulanır', animationId: 'tag-text', learningPurpose: 'Araç türü' },
      { id: 'c10-3', phrase: 'özgün bir doğa resmi', visualAction: 'Doğa görseli çizilir', animationId: 'gen-img', learningPurpose: 'Görsel çıktısı' },
      { id: 'c10-4', phrase: 'görsel üretici', visualAction: 'Görsel aracı etiketi belirir', animationId: 'tag-img', learningPurpose: 'Araç türü' },
    ],
    visualLayers: {
      background: 'Pano tasarım masası',
      primaryVisual: 'Sol metin belgesi, sağ görsel tuval',
      cameraBehavior: 'perspective-shift',
    },
    typography: {
      headline: 'Metin için metin, görsel için görsel aracı.',
      labels: ['Metin Üretici', 'Görsel Üretici', 'Çevre Kirliliği'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Sol tarafta yazı üretimi, sağ tarafta katmanlı görsel oluşumu',
      supportingAnimations: ['Perspective shift'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Sol ve sağ paneller net kontrastlıdır.'],
  },

  // SAHNE 11 – ÇEVİRİ ARAÇLARI
  {
    sceneId: 'translation-tools',
    title: 'Diller Arasında Köprü',
    learningObjective: 'Çeviri araçlarının işlevini ve deyimlerde hata yapabileceğini öğretmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bir İngilizce metni Türkçeye çevirmek istediğini düşün. Çeviri aracı metni başka bir dile aktarabilir. Ancak bazı deyimler kelimesi kelimesine çevrildiğinde anlamını kaybedebilir. Bu nedenle çeviri sonucunu mutlaka kontrol etmelisin.',
    narrationSegments: [
      { id: 's11-1', text: 'Bir İngilizce metni Türkçeye çevirmek istediğini düşün.' },
      { id: 's11-2', text: 'Çeviri aracı metni başka bir dile aktarabilir.' },
      { id: 's11-3', text: 'Ancak bazı deyimler kelimesi kelimesine çevrildiğinde anlamını kaybedebilir.' },
      { id: 's11-4', text: 'Bu nedenle çeviri sonucunu mutlaka kontrol etmelisin.' },
    ],
    visualTransformation: {
      initialState: 'İngilizce "It is raining cats and dogs." cümlesi.',
      action: 'Kelime kelime çeviri uyarısı çıkar, ardından doğru deyimsel anlam ("Bardaktan boşanırcasına yağıyor") kontrol edilir.',
      finalState: 'Otomatik çevirinin insan kontrolüyle düzeltilmiş hâli.',
      physicalMovement: 'Kelimeler iki dil ekranı arasında taşınır, uyarı rozeti açılır ve anlam düzeltilir.',
      educationalMeaning: 'Otomatik çeviri yararlıdır ancak kontrol edilmelidir.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'İngilizce metni', visualAction: 'Kaynak metin belirir', animationId: 'src-en', learningPurpose: 'Kaynak dil' },
      { id: 'c11-2', phrase: 'Türkçeye çevirmek', visualAction: 'Çeviri dönüşümü başlar', animationId: 'trans-tr', learningPurpose: 'Aktarım' },
      { id: 'c11-3', phrase: 'anlamını kaybedebilir', visualAction: 'Deyim uyarısı görünür', animationId: 'idiom-warn', learningPurpose: 'Sınırlılık' },
      { id: 'c11-4', phrase: 'mutlaka kontrol', visualAction: 'Doğru anlam onaylanır', animationId: 'check-ok', learningPurpose: 'Kontrol gerekliliği' },
    ],
    visualLayers: {
      background: 'Çift dilli çeviri arayüzü',
      primaryVisual: 'EN → TR dil köprüsü ve deyim kontrol kartı',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Çeviriyi kontrol et.',
      labels: ['İngilizce', 'Türkçe', 'Deyim Uyarısı', 'Doğru Anlam'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Kelime köprüsü ve deyim hatasının düzeltilmesi',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop', 'impact'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Deyim örneği 6. sınıf seviyesine uygundur.'],
  },

  // SAHNE 12 – SESLENDİRME VE MÜZİK ARAÇLARI
  {
    sceneId: 'audio-music-tools',
    title: 'Metin Sese Dönüşüyor',
    learningObjective: 'Seslendirme ve müzik araçlarının kullanım amaçlarını ayırt ettirmek.',
    archetype: 'process-flow',
    narrationScript:
      'Bir metni sesli dinlemek istediğinde seslendirme araçları yazıları konuşmaya dönüştürebilir. Müzik araçları ise bir melodi veya şarkı taslağı oluşturabilir. Böylece yazılı içeriklere ses eklemek veya müzik fikri geliştirmek mümkün olur.',
    narrationSegments: [
      { id: 's12-1', text: 'Bir metni sesli dinlemek istediğinde seslendirme araçları yazıları konuşmaya dönüştürebilir.' },
      { id: 's12-2', text: 'Müzik araçları ise bir melodi veya şarkı taslağı oluşturabilir.' },
      { id: 's12-3', text: 'Böylece yazılı içeriklere ses eklemek veya müzik fikri geliştirmek mümkün olur.' },
    ],
    visualTransformation: {
      initialState: 'Yazılı metin ve boş ses kanalı.',
      action: 'Üst kanalda metin konuşma dalgasına dönüşür; alt kanalda melodi notaları ve ritim dalgası oluşur.',
      finalState: 'Seslendirme ve müzik üretimi iki farklı kanalda netleşir.',
      physicalMovement: 'Harfler ses dalgasına dönüşür, notalar zaman çizgisi boyunca ilerler.',
      educationalMeaning: 'Seslendirme ve müzik üretimi arasındaki fark.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'seslendirme araçları', visualAction: 'Metin ekranı görünür', animationId: 'tts-text', learningPurpose: 'Metin girdisi' },
      { id: 'c12-2', phrase: 'konuşmaya dönüştürebilir', visualAction: 'Ses dalgası oluşur', animationId: 'tts-wave', learningPurpose: 'Konuşma sentezi' },
      { id: 'c12-3', phrase: 'melodi veya şarkı taslağı', visualAction: 'Müzik dalgası oluşur', animationId: 'music-wave', learningPurpose: 'Müzik üretimi' },
      { id: 'c12-4', phrase: 'müzik fikri geliştirmek', visualAction: 'İki çıktı karşılaştırılır', animationId: 'audio-compare', learningPurpose: 'Farklı amaçlar' },
    ],
    visualLayers: {
      background: 'Ses stüdyosu arayüzü',
      primaryVisual: 'Konuşma dalgası ve melodi kanalı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Metin, ses ve müzik üretimi.',
      labels: ['Seslendirme Aracı', 'Müzik Aracı', 'Konuşma', 'Melodi'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Deterministik ses dalgası ve nota akışı animasyonu',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Dalga yükseklikleri deterministik sinüs fonksiyonuyla çizilir.'],
  },

  // SAHNE 13 – VERİ ANALİZİ ARAÇLARI
  {
    sceneId: 'data-analysis-tools',
    title: 'Sayıların Anlattıkları',
    learningObjective: 'Veri analizi araçlarının sayısal verilerdeki ilişkileri ortaya çıkardığını öğretmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Okulda yapılan bir ankette öğrencilerin en çok hangi kitap türünü sevdiğini araştırdığını düşün. Elde ettiğin sayıları tek tek incelemek zor olabilir. Veri analizi araçları bu sayılar arasındaki ilişkileri bulabilir ve sonuçları grafiklerle göstermene yardımcı olabilir.',
    narrationSegments: [
      { id: 's13-1', text: 'Okulda yapılan bir ankette öğrencilerin en çok hangi kitap türünü sevdiğini araştırdığını düşün.' },
      { id: 's13-2', text: 'Elde ettiğin sayıları tek tek incelemek zor olabilir.' },
      { id: 's13-3', text: 'Veri analizi araçları bu sayılar arasındaki ilişkileri bulabilir.' },
      { id: 's13-4', text: 'Ve sonuçları grafiklerle göstermene yardımcı olabilir.' },
    ],
    visualTransformation: {
      initialState: 'Kitap türleri için ham anket sayıları tablosu.',
      action: 'Sayılar gruplandırılır ve sütun grafiği dinamik olarak yükselir.',
      finalState: 'En çok tercih edilen kitap türü (Bilim Kurgu) grafik üzerinde vurgulanır.',
      physicalMovement: 'Ham sayılar grafik sütunlarına dönüşerek yükselir.',
      educationalMeaning: 'Veri analizinin sayılardaki ilişkileri görünür kılması.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: 'ankette', visualAction: 'Anket tablosu görünür', animationId: 'survey-init', learningPurpose: 'Veri kaynağı' },
      { id: 'c13-2', phrase: 'sayıları', visualAction: 'Ham sayılar vurgulanır', animationId: 'raw-nums', learningPurpose: 'Ham veri' },
      { id: 'c13-3', phrase: 'ilişkileri bulabilir', visualAction: 'Veriler gruplandırılır', animationId: 'group-data', learningPurpose: 'Analiz' },
      { id: 'c13-4', phrase: 'grafiklerle', visualAction: 'Sütun grafiği çizilir', animationId: 'bar-chart', learningPurpose: 'Görselleştirme' },
    ],
    visualLayers: {
      background: 'Veri panosu zemini',
      primaryVisual: 'Anket sayıları ve büyüyen sütun grafiği',
      cameraBehavior: 'zoom-out, ardından grafiğe yaklaşma',
    },
    typography: {
      headline: 'Veri, analiz ve anlam.',
      labels: ['Anket Verileri', 'Bilim Kurgu: 42', 'Macera: 28', 'Tarih: 18'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Ham tablo verilerinin sütun grafiğine dönüşmesi',
      supportingAnimations: ['Kamera zoom'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Grafik değerleri okunaklı ve yüksek kontrastlıdır.'],
  },

  // SAHNE 14 – POPÜLERLİK DEĞİL, İHTİYAÇ
  {
    sceneId: 'selection-criteria',
    title: 'En Popüler Olan Her Zaman En İyisi Değil',
    learningObjective: 'Araç seçerken popülerlik yerine göreve uygunluğun ve kullanım koşullarının dikkate alınmasını öğretmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir yapay zekâ aracının çok popüler olması, senin işin için en uygun araç olduğu anlamına gelmez. Kullanım kolaylığına, işlem hızına ve doğruluğuna bakmalısın. Ayrıca hangi dilleri desteklediğini, yaş sınırını ve verilerini nasıl sakladığını da incelemelisin.',
    narrationSegments: [
      { id: 's14-1', text: 'Bir yapay zekâ aracının çok popüler olması, senin işin için en uygun araç olduğu anlamına gelmez.' },
      { id: 's14-2', text: 'Kullanım kolaylığına, işlem hızına ve doğruluğuna bakmalısın.' },
      { id: 's14-3', text: 'Ayrıca hangi dilleri desteklediğini, yaş sınırını ve verilerini nasıl sakladığını da incelemelisin.' },
    ],
    visualTransformation: {
      initialState: 'Popülerlik yıldızı yüksek bir araç kartı.',
      action: 'Popülerlik tek başına yetersiz kalır; kolaylık, hız, doğruluk, dil, yaş sınırı ve gizlilik ölçütleri sırayla açılır.',
      finalState: '6 ölçütlü kapsamlı araç değerlendirme paneli.',
      physicalMovement: 'Ölçüt göstergeleri seslendirme sırasıyla açılıp ibreleri hizalanır.',
      educationalMeaning: 'Araç seçiminde birden fazla teknik ve güvenli ölçüt değerlendirilir.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'çok popüler olması', visualAction: 'Popülerlik göstergesi görünür', animationId: 'pop-badge', learningPurpose: 'Yanılgı uyarısı' },
      { id: 'c14-2', phrase: 'kullanım kolaylığına', visualAction: 'Kolaylık ölçütü açılır', animationId: 'crit-ease', learningPurpose: 'Kolaylık' },
      { id: 'c14-3', phrase: 'işlem hızına', visualAction: 'Hız ölçütü açılır', animationId: 'crit-speed', learningPurpose: 'Hız' },
      { id: 'c14-4', phrase: 'doğruluğuna', visualAction: 'Doğruluk ölçütü açılır', animationId: 'crit-acc', learningPurpose: 'Doğruluk' },
      { id: 'c14-5', phrase: 'hangi dilleri', visualAction: 'Dil desteği açılır', animationId: 'crit-lang', learningPurpose: 'Dil' },
      { id: 'c14-6', phrase: 'yaş sınırını', visualAction: 'Yaş sınırı uyarısı açılır', animationId: 'crit-age', learningPurpose: 'Yaş uygunluğu' },
      { id: 'c14-7', phrase: 'verilerini nasıl sakladığını', visualAction: 'Gizlilik ölçütü açılır', animationId: 'crit-priv', learningPurpose: 'Gizlilik' },
    ],
    visualLayers: {
      background: 'Değerlendirme kontrol paneli',
      primaryVisual: 'Popülerlik vs 6 seçim ölçütü',
      cameraBehavior: 'pan',
    },
    typography: {
      headline: 'Popülerlik, uygunluk demek değildir.',
      labels: ['Kolaylık', 'Hız', 'Doğruluk', 'Dil Desteği', 'Yaş Sınırı', 'Gizlilik'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: '6 değerlendirme ölçütünün sırayla dolması',
      supportingAnimations: ['Yatay pan'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Tüm ölçütler ses sırasıyla açılır.'],
  },

  // SAHNE 15 – GİRDİ VE ÇIKTI
  {
    sceneId: 'input-output',
    title: 'Girdi Ne, Çıktı Ne?',
    learningObjective: 'Yapay zekâ araçlarında girdi ve çıktı ilişkisini kavratmak.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ araçları bir girdiyi işleyerek çıktı üretir. Girdi; yazdığın komut, verdiğin metin, görsel veya ses olabilir. Çıktı ise aracın bu bilgileri işleyerek sana sunduğu sonuçtur. Girdi ne kadar açık ve anlaşılır olursa sonuç da amacına o kadar yaklaşabilir.',
    narrationSegments: [
      { id: 's15-1', text: 'Yapay zekâ araçları bir girdiyi işleyerek çıktı üretir.' },
      { id: 's15-2', text: 'Girdi; yazdığın komut, verdiğin metin, görsel veya ses olabilir.' },
      { id: 's15-3', text: 'Çıktı ise aracın bu bilgileri işleyerek sana sunduğu sonuçtur.' },
      { id: 's15-4', text: 'Girdi ne kadar açık ve anlaşılır olursa sonuç da amacına o kadar yaklaşabilir.' },
    ],
    visualTransformation: {
      initialState: 'Girdi, İşlem ve Çıktı boru hattı.',
      action: 'Metin, görsel ve ses girdileri işlem çekirdeğine akar, işlenerek hedef çıktıya dönüşür.',
      finalState: 'Girdi → İşlem → Çıktı modeli netleşir.',
      physicalMovement: 'Veri parçacıkları soldan merkeze girer ve sağdan sonuç olarak çıkar.',
      educationalMeaning: 'Yapay zekâ araçlarının girdi-işlem-çıktı modeli.',
    },
    cueBeats: [
      { id: 'c15-1', phrase: 'girdiyi işleyerek', visualAction: 'Girdi hattı aktifleşir', animationId: 'io-in', learningPurpose: 'Girdi kavramı' },
      { id: 'c15-2', phrase: 'metin, görsel veya ses', visualAction: 'Girdi türleri sırayla açılır', animationId: 'io-types', learningPurpose: 'Girdi çeşitleri' },
      { id: 'c15-3', phrase: 'Çıktı ise', visualAction: 'Sonuç kartı çıkar', animationId: 'io-out', learningPurpose: 'Çıktı kavramı' },
      { id: 'c15-4', phrase: 'amacına o kadar yaklaşabilir', visualAction: 'Hedef eşleşmesi vurgulanır', animationId: 'io-goal', learningPurpose: 'Kalite ilişkisi' },
    ],
    visualLayers: {
      background: 'Dijital veri hattı',
      primaryVisual: 'Girdi → İşlem → Çıktı boru hattı',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Girdi → İşlem → Çıktı',
      labels: ['Girdi', 'İşlem', 'Çıktı', 'Metin • Görsel • Ses'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Veri parçacıklarının işlem çekirdeğinden geçerek çıktıya dönüşmesi',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['whoosh', 'pop'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Akış çizgileri SVG animasyonuyla çizilir.'],
  },

  // SAHNE 16 – KOMUT (PROMPT) NEDİR?
  {
    sceneId: 'prompt-definition',
    title: 'Yapay Zekâya Ne Söylüyorsun?',
    learningObjective: 'Prompt kavramını tanımlamak ve açık komutların önemini öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Yapay zekâya yalnızca bir kelime yazmak yerine, ondan ne istediğini açıklayabilirsin. Komut veya prompt, yapay zekâ aracına istediğin sonucu tarif eden yönlendirme metnidir. Komut ne kadar açık ve tanımlayıcı olursa sonuç da istediğin amaca o kadar yaklaşır.',
    narrationSegments: [
      { id: 's16-1', text: 'Yapay zekâya yalnızca bir kelime yazmak yerine, ondan ne istediğini açıklayabilirsin.' },
      { id: 's16-2', text: 'Komut veya prompt, yapay zekâ aracına istediğin sonucu tarif eden yönlendirme metnidir.' },
      { id: 's16-3', text: 'Komut ne kadar açık ve tanımlayıcı olursa sonuç da istediğin amaca o kadar yaklaşır.' },
    ],
    visualTransformation: {
      initialState: 'Solda "Şehir çiz." kısa komutu ve belirsiz taslak.',
      action: 'Sağda komut genişler ve "Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et." hâline gelir; detaylı şehir görseli oluşur.',
      finalState: 'Belirsiz ve ayrıntılı komutun sonuçları karşılaştırılır.',
      physicalMovement: 'Komut satırları uzar, görsel detaylar katman katman belirginleşir.',
      educationalMeaning: 'Ayrıntılı komutun hedeflenen çıktıyı daha iyi tarif etmesi.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: 'yalnızca bir kelime', visualAction: 'Kısa komut görünür', animationId: 'short-prompt', learningPurpose: 'Yetersiz komut' },
      { id: 'c16-2', phrase: 'ne istediğini', visualAction: 'Komut alanı genişler', animationId: 'expand-prompt', learningPurpose: 'Açıklama' },
      { id: 'c16-3', phrase: 'yönlendirme metnidir', visualAction: 'Prompt tanım etiketi belirir', animationId: 'prompt-badge', learningPurpose: 'Tanım' },
      { id: 'c16-4', phrase: 'açık ve tanımlayıcı', visualAction: 'Ayrıntılı komut tamamlanır', animationId: 'rich-prompt', learningPurpose: 'Detay' },
      { id: 'c16-5', phrase: 'istediğin amaca', visualAction: 'Detaylı şehir görseli belirir', animationId: 'rich-result', learningPurpose: 'Sonuç kalitesi' },
    ],
    visualLayers: {
      background: 'Komut karşılaştırma stüdyosu',
      primaryVisual: 'Kısa komut vs ayrıntılı prompt ve çıktıları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'İyi sonuç, açık komutla başlar.',
      labels: ['"Şehir çiz."', 'Prompt = Yönlendirme Metni', 'Ayrıntılı Komut'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Komutun genişlemesi ve sonuç görselinin detaylanması',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Öncesi-sonrası karşılaştırması sol-sağ dengelidir.'],
  },

  // SAHNE 17 – İYİ PROMPT OLUŞTURMA
  {
    sceneId: 'prompt-structure',
    title: 'Komutunu Nasıl Geliştirirsin?',
    learningObjective: 'Konu, nesne, biçim, ton ve sınırlama gibi komut unsurlarını öğretmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir görsel hazırlatırken önce konuyu belirtmelisin. Ardından hangi nesnelerin bulunacağını açıklamalısın. Renkleri, görünümü ve istediğin tarzı da tarif edebilirsin. Son olarak istemediğin ayrıntıları veya sınırlamaları belirtebilirsin. Böylece yapay zekâdan ne beklediğini daha açık anlatmış olursun.',
    narrationSegments: [
      { id: 's17-1', text: 'Bir görsel hazırlatırken önce konuyu belirtmelisin.' },
      { id: 's17-2', text: 'Ardından hangi nesnelerin bulunacağını açıklamalısın.' },
      { id: 's17-3', text: 'Renkleri, görünümü ve istediğin tarzı da tarif edebilirsin.' },
      { id: 's17-4', text: 'Son olarak istemediğin ayrıntıları veya sınırlamaları belirtebilirsin.' },
      { id: 's17-5', text: 'Böylece yapay zekâdan ne beklediğini daha açık anlatmış olursun.' },
    ],
    visualTransformation: {
      initialState: 'Boş prompt yapılandırıcı ve boş önizleme tuvali.',
      action: 'Konu, nesne, renk/tarz ve sınırlama blokları sırayla komuta eklenirken sağdaki doğa afişi önizlemesi aşamalı oluşur.',
      finalState: '4 bileşenli tamamlanmış prompt ve hedef afiş.',
      physicalMovement: 'Her komut unsuru eklendikçe tuvalde ilgili görsel katman çizilir.',
      educationalMeaning: 'Komutun birden fazla açıklayıcı unsur içerebileceği.',
    },
    cueBeats: [
      { id: 'c17-1', phrase: 'konuyu', visualAction: 'Konu satırı yazılır', animationId: 'p-topic', learningPurpose: 'Konu' },
      { id: 'c17-2', phrase: 'hangi nesnelerin', visualAction: 'Nesneler tuvalde belirir', animationId: 'p-objects', learningPurpose: 'Nesneler' },
      { id: 'c17-3', phrase: 'Renkleri', visualAction: 'Renk paleti uygulanır', animationId: 'p-colors', learningPurpose: 'Renk' },
      { id: 'c17-4', phrase: 'tarzı', visualAction: 'Görsel stili netleşir', animationId: 'p-style', learningPurpose: 'Biçim/tarz' },
      { id: 'c17-5', phrase: 'sınırlamaları', visualAction: 'İstenmeyen öğe dışlanır', animationId: 'p-limit', learningPurpose: 'Sınırlama' },
    ],
    visualLayers: {
      background: 'Prompt oluşturma stüdyosu',
      primaryVisual: '4 aşamalı prompt editörü ve canlı önizleme',
      cameraBehavior: 'zoom-in, ardından tracking',
    },
    typography: {
      headline: 'Konu + Nesne + Biçim + Sınır',
      labels: ['Konu', 'Nesneler', 'Renk & Tarz', 'Sınırlama'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Komut blokları eklendikçe önizleme sahnesinin katmanlı oluşması',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İlk karede Konu bloğu ve temel çerçeve tam görünür.'],
  },

  // SAHNE 18 – KOMUTU AŞAMALI GELİŞTİRME
  {
    sceneId: 'prompt-refinement',
    title: 'İlk Sonuç Son Sonuç Değildir',
    learningObjective: 'İlk çıktının incelenerek düzeltme komutlarıyla geliştirilmesini öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Her zaman ilk denemede istediğin sonucu elde edemeyebilirsin. Önce oluşan çıktıyı incele. Ardından eksik gördüğün bölümleri belirterek yeni bir komut ver. Örneğin, hazırlanan metin çok uzunsa "Metni yarıya indir." diyebilirsin. Böylece sonucu adım adım geliştirebilirsin.',
    narrationSegments: [
      { id: 's18-1', text: 'Her zaman ilk denemede istediğin sonucu elde edemeyebilirsin.' },
      { id: 's18-2', text: 'Önce oluşan çıktıyı incele.' },
      { id: 's18-3', text: 'Ardından eksik gördüğün bölümleri belirterek yeni bir komut ver.' },
      { id: 's18-4', text: 'Örneğin, hazırlanan metin çok uzunsa "Metni yarıya indir." diyebilirsin.' },
      { id: 's18-5', text: 'Böylece sonucu adım adım geliştirebilirsin.' },
    ],
    visualTransformation: {
      initialState: 'Uzun ve pano için fazla yer kaplayan ilk metin çıktısı.',
      action: 'Öğrenci çıktıyı inceler, "Metni yarıya indir." komutunu yazar ve metin özlü hâle kısalır.',
      finalState: 'Okul panosuna sığan net ve kısa metin.',
      physicalMovement: 'Metin satırları kontrollü biçimde azalarak sadeleşir.',
      educationalMeaning: 'Çıktıların tekrar yönlendirilerek iyileştirilebilmesi.',
    },
    cueBeats: [
      { id: 'c18-1', phrase: 'ilk denemede', visualAction: 'İlk uzun çıktı görünür', animationId: 'draft-1', learningPurpose: 'İlk taslak' },
      { id: 'c18-2', phrase: 'incele', visualAction: 'İnceleme büyüteci açılır', animationId: 'inspect', learningPurpose: 'Değerlendirme' },
      { id: 'c18-3', phrase: 'yeni bir komut', visualAction: 'Düzeltme alanı açılır', animationId: 'follow-up', learningPurpose: 'İyileştirme komutu' },
      { id: 'c18-4', phrase: 'Metni yarıya indir', visualAction: 'Metin kısalır', animationId: 'shrink-text', learningPurpose: 'Somut örnek' },
      { id: 'c18-5', phrase: 'adım adım geliştirebilirsin', visualAction: 'Özlü metin onaylanır', animationId: 'draft-2', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Metin düzenleme arayüzü',
      primaryVisual: 'Uzun taslak → Düzeltme komutu → Özlü çıktı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'İncele, düzelt, yeniden dene.',
      labels: ['İlk Çıktı (Uzun)', '"Metni yarıya indir."', 'Geliştirilmiş Çıktı'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Uzun metin bloğunun düzeltme komutuyla kısalıp netleşmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Gerçek okunabilir örnek metin kullanılır.'],
  },

  // SAHNE 19 – KİŞİSEL VERİLERİ KOMUTA EKLEME
  {
    sceneId: 'prompt-privacy',
    title: 'Komut Yazarken Gizliliğini Koru',
    learningObjective: 'Yapay zekâ araçlarına kişisel veri girilmemesi gerektiğini öğretmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Yapay zekâya komut yazarken kendi özel bilgilerini paylaşmamalısın. Adresin, telefon numaran, kişisel fotoğrafların veya şifrelerin buna örnektir. İyi bir komut hazırlamak, gereksiz kişisel bilgileri sisteme vermek anlamına gelmez.',
    narrationSegments: [
      { id: 's19-1', text: 'Yapay zekâya komut yazarken kendi özel bilgilerini paylaşmamalısın.' },
      { id: 's19-2', text: 'Adresin, telefon numaran, kişisel fotoğrafların veya şifrelerin buna örnektir.' },
      { id: 's19-3', text: 'İyi bir komut hazırlamak, gereksiz kişisel bilgileri sisteme vermek anlamına gelmez.' },
    ],
    visualTransformation: {
      initialState: 'Prompt giriş alanı ve gizlilik kalkanı.',
      action: 'Adres, telefon ve şifre rozetleri uyarı kalkanıyla durdurulur; yerlerine güvenli genel komut kalır.',
      finalState: 'Kişisel veri içermeyen güvenli komut.',
      physicalMovement: 'Özel veri rozetleri komut alanından geri çekilir ve kalkan kapanır.',
      educationalMeaning: 'Komut kalitesi kişisel veri paylaşımıyla ölçülmez.',
    },
    cueBeats: [
      { id: 'c19-1', phrase: 'özel bilgilerini', visualAction: 'Gizlilik kalkanı belirir', animationId: 'shield-on', learningPurpose: 'Gizlilik bilinci' },
      { id: 'c19-2', phrase: 'Adresin', visualAction: 'Adres rozeti uyarılır', animationId: 'addr-warn', learningPurpose: 'Adres verisi' },
      { id: 'c19-3', phrase: 'telefon numaran', visualAction: 'Telefon rozeti uyarılır', animationId: 'phone-warn', learningPurpose: 'Telefon verisi' },
      { id: 'c19-4', phrase: 'şifrelerin', visualAction: 'Şifre rozeti uyarılır', animationId: 'pass-warn', learningPurpose: 'Şifre güvenliği' },
      { id: 'c19-5', phrase: 'sisteme vermek', visualAction: 'Veri alanı temizlenir', animationId: 'clean-prompt', learningPurpose: 'Güvenli komut' },
    ],
    visualLayers: {
      background: 'Güvenli komut arayüzü',
      primaryVisual: 'Prompt kutusu ve gizlilik kalkanı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Kişisel verini paylaşma.',
      labels: ['Adres', 'Telefon', 'Kişisel Fotoğraf', 'Şifre', 'Güvenli Komut'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Kişisel veri kartlarının güvenlik kalkanı tarafından durdurulup temizlenmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['impact', 'pop'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Özel veriler temsili maskelenmiş rozetlerle gösterilir.'],
  },

  // SAHNE 20 – YARATICILIKTA İNSANIN ROLÜ
  {
    sceneId: 'human-creativity',
    title: 'Fikrin Sahibi Sensin',
    learningObjective: 'Yapay zekânın yaratıcı süreci desteklediğini, insanın ise fikir ve yönlendirme sahibi olduğunu öğretmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bir hikâye için fantastik bir tavşan resmi oluşturduğunu düşün. Yapay zekâ sana farklı görseller sunabilir. Ancak hikâyenin karakterlerini, olaylarını ve ana fikrini sen tasarlarsın. Yapay zekâ yaratıcı çalışmalarında yardımcı olabilir; fakat fikirleri yönlendiren insanın kendisidir.',
    narrationSegments: [
      { id: 's20-1', text: 'Bir hikâye için fantastik bir tavşan resmi oluşturduğunu düşün.' },
      { id: 's20-2', text: 'Yapay zekâ sana farklı görseller sunabilir.' },
      { id: 's20-3', text: 'Ancak hikâyenin karakterlerini, olaylarını ve ana fikrini sen tasarlarsın.' },
      { id: 's20-4', text: 'Yapay zekâ yaratıcı çalışmalarında yardımcı olabilir.' },
      { id: 's20-5', text: 'Fikirleri yönlendiren insanın kendisidir.' },
    ],
    visualTransformation: {
      initialState: 'Öğrencinin hikâye defteri ve karakter fikri.',
      action: 'Yapay zekâ üç farklı görsel taslak sunar; öğrenci ana fikri ve olay örgüsünü seçip yönlendirir.',
      finalState: 'İnsan fikri merkezde, yapay zekâ destekçi rolde görünür.',
      physicalMovement: 'Fikir defterinden çıkan çizgiler görsel seçenekleri yönlendirir.',
      educationalMeaning: 'Yaratıcı karar ve yönlendirme insana aittir.',
    },
    cueBeats: [
      { id: 'c20-1', phrase: 'fantastik bir tavşan', visualAction: 'Tavşan hikâye taslağı görünür', animationId: 'story-sketch', learningPurpose: 'Örnek konu' },
      { id: 'c20-2', phrase: 'farklı görseller', visualAction: 'Alternatif görsel kartları açılır', animationId: 'alt-cards', learningPurpose: 'YZ desteği' },
      { id: 'c20-3', phrase: 'ana fikrini', visualAction: 'Hikâye planı açılır', animationId: 'plot-plan', learningPurpose: 'İnsan tasarımı' },
      { id: 'c20-4', phrase: 'sen tasarlarsın', visualAction: 'Seçim ve düzenleme yapılır', animationId: 'human-pick', learningPurpose: 'Yönlendirme' },
      { id: 'c20-5', phrase: 'insanın kendisidir', visualAction: 'İnsan yönlendirmesi vurgulanır', animationId: 'human-lead', learningPurpose: 'Ana fikir' },
    ],
    visualLayers: {
      background: 'Yaratıcı tasarım masası',
      primaryVisual: 'Hikâye defteri ve yapay zekâ görsel seçenekleri',
      cameraBehavior: 'parallax',
    },
    typography: {
      headline: 'Yapay zekâ yardımcıdır, fikir insanındır.',
      labels: ['Ana Fikir (İnsan)', 'Görsel Seçenekleri (YZ)', 'Yönlendirme'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Defterdeki fikirden seçeneklerin doğması ve insan seçimiyle birleşmesi',
      supportingAnimations: ['Parallax'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Sade vektör ikonlar ve hikâye kartları kullanılır.'],
  },

  // SAHNE 21 – VERİMLİLİK NEDİR?
  {
    sceneId: 'efficiency',
    title: 'Hızlı Olmak Yeterli mi?',
    learningObjective: 'Verimliliğin yalnızca hız değil, doğruluk ve az düzeltmeyle işe yarar sonuç üretmek olduğunu öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Bir yapay zekâ aracının on saniyede bir fen ödevi hazırladığını düşün. İlk bakışta çok hızlı görünüyor. Ancak ödevde bilimsel hatalar varsa bunları bulup düzeltmen gerekir. Başka bir araç biraz daha uzun sürede doğru ve kullanılabilir bir sonuç hazırlıyorsa daha verimli olabilir. Çünkü verimlilik yalnızca hız değildir.',
    narrationSegments: [
      { id: 's21-1', text: 'Bir yapay zekâ aracının on saniyede bir fen ödevi hazırladığını düşün.' },
      { id: 's21-2', text: 'İlk bakışta çok hızlı görünüyor.' },
      { id: 's21-3', text: 'Ancak ödevde bilimsel hatalar varsa bunları bulup düzeltmen gerekir.' },
      { id: 's21-4', text: 'Başka bir araç biraz daha uzun sürede doğru ve kullanılabilir bir sonuç hazırlıyorsa daha verimli olabilir.' },
      { id: 's21-5', text: 'Çünkü verimlilik yalnızca hız değildir.' },
    ],
    visualTransformation: {
      initialState: 'İki farklı yapay zekâ aracı karşılaştırma ekranı.',
      action: 'Sol araç 10 sn’de bitirir ama 4 hata işareti çıkar; sağ araç biraz daha uzun sürer ama yüksek doğrulukla tamamlanır.',
      finalState: 'Verimlilik = Hız + Doğruluk + Az Düzeltme denklemi netleşir.',
      physicalMovement: 'Zaman sayaçları dolar, hata işaretleri kırmızıya döner, doğru sonuç yeşil onay alır.',
      educationalMeaning: 'Gerçek verimlilik zaman ve kalite birlikte değerlendirilerek belirlenir.',
    },
    cueBeats: [
      { id: 'c21-1', phrase: 'on saniyede', visualAction: 'Hız göstergesi 10 sn gösterir', animationId: 'timer-10s', learningPurpose: 'Hız algısı' },
      { id: 'c21-2', phrase: 'çok hızlı', visualAction: 'İlk sonuç görünür', animationId: 'fast-out', learningPurpose: 'İlk izlenim' },
      { id: 'c21-3', phrase: 'bilimsel hatalar', visualAction: 'Hata işaretleri açılır', animationId: 'errors-show', learningPurpose: 'Düzeltme maliyeti' },
      { id: 'c21-4', phrase: 'doğru ve kullanılabilir', visualAction: 'İkinci sonuç onaylanır', animationId: 'good-out', learningPurpose: 'Kaliteli sonuç' },
      { id: 'c21-5', phrase: 'yalnızca hız değildir', visualAction: 'Karşılaştırma tamamlanır', animationId: 'eff-summary', learningPurpose: 'Verimlilik tanımı' },
    ],
    visualLayers: {
      background: 'Karşılaştırma paneli',
      primaryVisual: 'Araç A (10 sn / Hatalı) vs Araç B (25 sn / Doğru)',
      cameraBehavior: 'perspective-shift',
    },
    typography: {
      headline: 'Verimlilik = Hız + Doğruluk + Az Düzeltme',
      labels: ['Araç A: 10 sn', '4 Hata', 'Araç B: 25 sn', 'Doğru & Kullanılabilir'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'İki aracın süre ve doğruluk çubuklarının dinamik karşılaştırması',
      supportingAnimations: ['Perspective shift'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['pop', 'impact', 'victory'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Hata ve doğruluk renkleri yüksek kontrastlıdır.'],
  },

  // SAHNE 22 – ÇIKTI DOĞRULAMA
  {
    sceneId: 'output-verification',
    title: 'Her Bilgiye Hemen İnanma',
    learningObjective: 'Yapay zekâ çıktılarının güvenilir kaynaklardan doğrulanması gerektiğini öğretmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Yapay zekânın hazırladığı metni doğrudan ödevine ekleme. Önce bilgilerin doğru olup olmadığını kontrol et. Önemli bilgileri güvenilir ders kaynaklarıyla karşılaştır. Görsel ürettirdiysen istediğin ayrıntıların gerçekten bulunup bulunmadığına da bak.',
    narrationSegments: [
      { id: 's22-1', text: 'Yapay zekânın hazırladığı metni doğrudan ödevine ekleme.' },
      { id: 's22-2', text: 'Önce bilgilerin doğru olup olmadığını kontrol et.' },
      { id: 's22-3', text: 'Önemli bilgileri güvenilir ders kaynaklarıyla karşılaştır.' },
      { id: 's22-4', text: 'Görsel ürettirdiysen istediğin ayrıntıların gerçekten bulunup bulunmadığına da bak.' },
    ],
    visualTransformation: {
      initialState: 'Yapay zekâ metni ve bekleyen ödev sayfası.',
      action: 'Metin satırları ders kitabı kaynağıyla yan yana eşleştirilir; görsel ayrıntıları kontrol edilir.',
      finalState: 'Doğrulanmış içerik onay işareti alır.',
      physicalMovement: 'Bilgi satırları kaynak karşılaştırma alanına hareket eder ve onaylanır.',
      educationalMeaning: 'Çıktılar eleştirel biçimde denetlenmelidir.',
    },
    cueBeats: [
      { id: 'c22-1', phrase: 'doğrudan ödevine ekleme', visualAction: 'Metin bekletilir', animationId: 'hold-text', learningPurpose: 'Acele etmeme' },
      { id: 'c22-2', phrase: 'kontrol et', visualAction: 'Kontrol ekranı açılır', animationId: 'verify-ui', learningPurpose: 'Denetim' },
      { id: 'c22-3', phrase: 'ders kaynaklarıyla karşılaştır', visualAction: 'İki kaynak yan yana gelir', animationId: 'compare-book', learningPurpose: 'Kaynak doğrulama' },
      { id: 'c22-4', phrase: 'ayrıntıların', visualAction: 'Görsel denetimi yapılır', animationId: 'visual-check', learningPurpose: 'Görsel kontrol' },
    ],
    visualLayers: {
      background: 'Doğrulama çalışma ekranı',
      primaryVisual: 'YZ Çıktısı vs Güvenilir Ders Kaynağı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Kontrol et, sonra kullan.',
      labels: ['YZ Çıktısı', 'Ders Kaynağı', 'Doğrulama', 'Görsel Denetimi'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Kaynak eşleştirme çizgileri ve doğrulama işaretlerinin açılması',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Metinler kısa ve okunaklıdır.'],
  },

  // SAHNE 23 – YAPAY ZEKÂ HER ZAMAN DOĞRU MU?
  {
    sceneId: 'ai-mistakes',
    title: 'Yapay Zekâ Yanılabilir',
    learningObjective: 'Yapay zekâ çıktılarının hatalı veya önyargılı olabileceğini öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Yapay zekâ sistemlerinin her zaman yüzde yüz doğru ve tarafsız olduğunu düşünmek yanlıştır. Bu sistemler insanların hazırladığı verilerle eğitilir. Bu nedenle bazen hatalı veya önyargılı sonuçlar üretebilir. Hatta gerçekte olmayan bilgileri doğruymuş gibi sunabilirler.',
    narrationSegments: [
      { id: 's23-1', text: 'Yapay zekâ sistemlerinin her zaman yüzde yüz doğru ve tarafsız olduğunu düşünmek yanlıştır.' },
      { id: 's23-2', text: 'Bu sistemler insanların hazırladığı verilerle eğitilir.' },
      { id: 's23-3', text: 'Bu nedenle bazen hatalı veya önyargılı sonuçlar üretebilir.' },
      { id: 's23-4', text: 'Hatta gerçekte olmayan bilgileri doğruymuş gibi sunabilirler.' },
    ],
    visualTransformation: {
      initialState: 'Doğru gibi görünen %100 doğru algısı göstergesi.',
      action: 'İnsan verisi akışı gösterilir; cevaptaki uydurma/hatalı bilgi kırmızıyla işaretlenip düzeltilir.',
      finalState: 'Hatalı bilginin kaynakla düzeltilmiş hâli.',
      physicalMovement: 'Veri akışı modele girer, hatalı satır ayrışıp düzeltilir.',
      educationalMeaning: 'Yapay zekâ çıktıları kesin doğru kabul edilmemelidir.',
    },
    cueBeats: [
      { id: 'c23-1', phrase: 'yüzde yüz doğru', visualAction: '%100 göstergesi sorgulanır', animationId: 'pct-100', learningPurpose: 'Yanılgı' },
      { id: 'c23-2', phrase: 'insanların hazırladığı verilerle', visualAction: 'Veri akışı görünür', animationId: 'human-data', learningPurpose: 'Eğitim verisi' },
      { id: 'c23-3', phrase: 'hatalı veya önyargılı', visualAction: 'Uyarı işareti belirir', animationId: 'bias-warn', learningPurpose: 'Hata riski' },
      { id: 'c23-4', phrase: 'olmayan bilgileri', visualAction: 'Hatalı bilgi örneği düzeltilir', animationId: 'hallucination-fix', learningPurpose: 'Halüsinasyon farkındalığı' },
    ],
    visualLayers: {
      background: 'Veri ve doğrulama ekranı',
      primaryVisual: 'Eğitim verisi → Hatalı çıktı → Düzeltilmiş bilgi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Yapay zekâ yanılabilir.',
      labels: ['%100 Doğru Değil', 'İnsan Verisi', 'Hata / Önyargı', 'Düzeltildi'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Hatalı satırın tespit edilip güvenilir veriyle değiştirilmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['impact', 'pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Yanılgı ve gerçek net biçimde ayrılır.'],
  },

  // SAHNE 24 – İNSAN VE YAPAY ZEKÂ İŞ BİRLİĞİ
  {
    sceneId: 'human-ai-collaboration',
    title: 'Son Kararı İnsan Verir',
    learningObjective: 'Yapay zekânın insan yaratıcılığını tamamen ortadan kaldırmadığını kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bir yapay zekâ aracından yardım aldığında bütün kararları ona bırakmamalısın. Konuyu seçen, komutu yazan, sonucu inceleyen ve gerekli düzeltmeleri yapan sensin. Yapay zekâ işini kolaylaştırabilir; ancak düşünme ve karar verme sorumluluğun devam eder.',
    narrationSegments: [
      { id: 's24-1', text: 'Bir yapay zekâ aracından yardım aldığında bütün kararları ona bırakmamalısın.' },
      { id: 's24-2', text: 'Konuyu seçen, komutu yazan, sonucu inceleyen ve gerekli düzeltmeleri yapan sensin.' },
      { id: 's24-3', text: 'Yapay zekâ işini kolaylaştırabilir.' },
      { id: 's24-4', text: 'Ancak düşünme ve karar verme sorumluluğun devam eder.' },
    ],
    visualTransformation: {
      initialState: 'Öğrenci çalışma masası ve yapay zekâ ekranı.',
      action: 'Konu seçimi → Komut → YZ Çıktısı → İnsan İncelemesi ve Düzenleme döngüsü tamamlanır.',
      finalState: 'Son kararın insanda olduğunu gösteren iş birliği şeması.',
      physicalMovement: 'Fikir ve kontrol adımları insan merkezli döngüde hareket eder.',
      educationalMeaning: 'Yapay zekâ yardımcıdır; insan denetimi esastır.',
    },
    cueBeats: [
      { id: 'c24-1', phrase: 'bütün kararları ona', visualAction: 'YZ ekranı görünür', animationId: 'ai-screen', learningPurpose: 'Sınır' },
      { id: 'c24-2', phrase: 'Konuyu seçen', visualAction: 'İnsan seçim adımı açılır', animationId: 'step-topic', learningPurpose: 'İnsan seçimi' },
      { id: 'c24-3', phrase: 'sonucu inceleyen', visualAction: 'İnceleme hareketi başlar', animationId: 'step-review', learningPurpose: 'Denetim' },
      { id: 'c24-4', phrase: 'düzeltmeleri yapan', visualAction: 'Çıktı düzenlenir', animationId: 'step-edit', learningPurpose: 'Müdahale' },
      { id: 'c24-5', phrase: 'sorumluluğun devam eder', visualAction: 'Son kontrol öğrencidedir', animationId: 'human-crown', learningPurpose: 'Sorumluluk' },
    ],
    visualLayers: {
      background: 'İş birliği stüdyosu',
      primaryVisual: 'İnsan ↔ Yapay Zekâ iş birliği döngüsü',
      cameraBehavior: 'parallax',
    },
    typography: {
      headline: 'Kontrol ve karar insana aittir.',
      labels: ['Konu Seç', 'Komut Yaz', 'İncele & Düzelt', 'Son Karar: İnsan'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '4 adımlı iş birliği akışının insan onayında birleşmesi',
      supportingAnimations: ['Parallax'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Döngü okları çakışmayacak şekilde yerleştirilir.'],
  },

  // SAHNE 25 – KİŞİSEL VERİLER VE MAHREMİYET
  {
    sceneId: 'privacy-security',
    title: 'Özel Bilgilerini Koru',
    learningObjective: 'Kişisel verilerin korunması ve izinsiz paylaşımın mahremiyet ihlali doğurabileceğini öğretmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Yapay zekâ araçlarını kullanırken adını, adresini, telefon numaranı veya kişisel fotoğraflarını gelişigüzel paylaşmamalısın. Başka insanlara ait fotoğrafları ve bilgileri de izin almadan sisteme yüklememelisin. Dijital ortamda mahremiyet, herkesin dikkat etmesi gereken bir sorumluluktur.',
    narrationSegments: [
      { id: 's25-1', text: 'Yapay zekâ araçlarını kullanırken adını, adresini, telefon numaranı veya kişisel fotoğraflarını gelişigüzel paylaşmamalısın.' },
      { id: 's25-2', text: 'Başka insanlara ait fotoğrafları ve bilgileri de izin almadan sisteme yüklememelisin.' },
      { id: 's25-3', text: 'Dijital ortamda mahremiyet, herkesin dikkat etmesi gereken bir sorumluluktur.' },
    ],
    visualTransformation: {
      initialState: 'Dijital veri yükleme ekranı.',
      action: 'Ad, adres, kişisel fotoğraf ve başkasına ait bilgi simgeleri güvenlik duvarında durdurulur.',
      finalState: 'Mahremiyet kalkanı verileri korur.',
      physicalMovement: 'Veri simgeleri paylaşım alanına yaklaşır ve güvenlik katmanında durur.',
      educationalMeaning: 'Özel veriler ve başkalarının bilgileri izinsiz paylaşılmamalıdır.',
    },
    cueBeats: [
      { id: 'c25-1', phrase: 'adını', visualAction: 'Kimlik simgesi belirir', animationId: 'priv-name', learningPurpose: 'Kişisel veri' },
      { id: 'c25-2', phrase: 'adresini', visualAction: 'Adres simgesi belirir', animationId: 'priv-addr', learningPurpose: 'Konum gizliliği' },
      { id: 'c25-3', phrase: 'kişisel fotoğraflarını', visualAction: 'Fotoğraf simgesi durdurulur', animationId: 'priv-photo', learningPurpose: 'Görsel mahremiyet' },
      { id: 'c25-4', phrase: 'izin almadan', visualAction: 'Başkasına ait veri uyarısı açılır', animationId: 'priv-consent', learningPurpose: 'Başkasının hakkı' },
      { id: 'c25-5', phrase: 'mahremiyet', visualAction: 'Güvenlik kalkanı kapanır', animationId: 'priv-shield', learningPurpose: 'Sorumluluk' },
    ],
    visualLayers: {
      background: 'Güvenlik duvarı arayüzü',
      primaryVisual: 'Yükleme ekranı ve mahremiyet kalkanı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Mahremiyetini koru.',
      labels: ['Ad & Adres', 'Telefon', 'Fotoğraf', 'İzinsiz Yükleme Yasak'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Veri paketlerinin kalkan sınırında durdurulup engellenmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['impact', 'pop'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Güvenlik simgeleri lucide-react ile çizilir.'],
  },

  // SAHNE 26 – TELİF HAKKI
  {
    sceneId: 'copyright',
    title: 'Başkasının Eseri, Başkasının Hakkı',
    learningObjective: 'Yapay zekâ ile oluşturulan çalışmalarda telif hakkına ve izinlere saygı gösterilmesini öğretmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Okul panosuna bir görsel veya poster eklediğinde, kullandığın eserin izin durumunu kontrol etmelisin. Başkasına ait bir çalışmayı izinsiz kullanmak doğru değildir. Yapay zekâdan yararlandığın çalışmalarda da kullandığın kaynakları ve gerekli açıklamaları belirtmelisin.',
    narrationSegments: [
      { id: 's26-1', text: 'Okul panosuna bir görsel veya poster eklediğinde, kullandığın eserin izin durumunu kontrol etmelisin.' },
      { id: 's26-2', text: 'Başkasına ait bir çalışmayı izinsiz kullanmak doğru değildir.' },
      { id: 's26-3', text: 'Yapay zekâdan yararlandığın çalışmalarda da kullandığın kaynakları ve gerekli açıklamaları belirtmelisin.' },
    ],
    visualTransformation: {
      initialState: 'Okul panosuna eklenmek üzere bekleyen bir poster.',
      action: 'Posterin telif ve izin durumu incelenir; izinsiz kullanım uyarısı gösterilir ve kaynak/atıf etiketi eklenerek panoya taşınır.',
      finalState: 'Kaynak ve atıf bilgisi eklenmiş onaylı poster.',
      physicalMovement: 'Poster kaynak kontrol alanından geçip pano çerçevesine yerleşir.',
      educationalMeaning: 'Eser kullanımında izin ve telif haklarına dikkat edilmesi.',
    },
    cueBeats: [
      { id: 'c26-1', phrase: 'bir görsel veya poster', visualAction: 'Poster görünür', animationId: 'poster-init', learningPurpose: 'Eser' },
      { id: 'c26-2', phrase: 'izin durumunu', visualAction: 'Lisans kontrol alanı açılır', animationId: 'license-check', learningPurpose: 'İzin kontrolü' },
      { id: 'c26-3', phrase: 'izinsiz kullanmak', visualAction: 'Telif uyarısı belirir', animationId: 'copy-warn', learningPurpose: 'Telif ihlali' },
      { id: 'c26-4', phrase: 'kaynakları', visualAction: 'Kaynak bilgisi görünür', animationId: 'source-tag', learningPurpose: 'Kaynak gösterme' },
      { id: 'c26-5', phrase: 'açıklamaları belirtmelisin', visualAction: 'Atıf etiketiyle panoya yerleşir', animationId: 'poster-placed', learningPurpose: 'Şeffaflık' },
    ],
    visualLayers: {
      background: 'Pano ve telif kontrol masası',
      primaryVisual: 'Poster, telif simgesi ve kaynak etiketi',
      cameraBehavior: 'zoom-in, ardından tracking',
    },
    typography: {
      headline: 'Emeğe ve telife saygı göster.',
      labels: ['İzin Kontrolü', 'Telif Hakkı', 'Kaynak & Atıf'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Posterin kontrol istasyonundan geçip atıf etiketiyle panoya yerleşmesi',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Poster üzerinde gerçek okunabilir metin kullanılır.'],
  },

  // SAHNE 27 – DEEPFAKE
  {
    sceneId: 'deepfake',
    title: 'Gördüğün Her Video Gerçek mi?',
    learningObjective: 'Deepfake kavramını öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'İnternette bir kişinin söylemediği sözleri söylediği bir video gördüğünü düşün. Yapay zekâ, gerçek kişilerin yüzünü veya sesini taklit ederek sahte içerikler oluşturabilir. Bu tür içeriklere deepfake denir. Deepfake videolar insanları yanıltabilir ve kişilerin itibarına zarar verebilir.',
    narrationSegments: [
      { id: 's27-1', text: 'İnternette bir kişinin söylemediği sözleri söylediği bir video gördüğünü düşün.' },
      { id: 's27-2', text: 'Yapay zekâ, gerçek kişilerin yüzünü veya sesini taklit ederek sahte içerikler oluşturabilir.' },
      { id: 's27-3', text: 'Bu tür içeriklere deepfake denir.' },
      { id: 's27-4', text: 'Deepfake videolar insanları yanıltabilir ve kişilerin itibarına zarar verebilir.' },
    ],
    visualTransformation: {
      initialState: 'Temsilî, kimliği belli olmayan bir dijital sunucu video penceresi.',
      action: 'Yüz katmanı ve ses dalgası ayrılarak taklit mekanizması gösterilir; Deepfake etiketi açılır.',
      finalState: 'Doğrulama uyarılı inceleme ekranı.',
      physicalMovement: 'Yüz maskesi katmanı kayar, ses dalgası ile dudak çizgisi uyumsuzlaşır.',
      educationalMeaning: 'Deepfake içeriklerde gerçek kişinin görüntüsü veya sesi taklit edilebilir.',
    },
    cueBeats: [
      { id: 'c27-1', phrase: 'söylemediği sözleri', visualAction: 'Temsilî video penceresi görünür', animationId: 'df-video', learningPurpose: 'Senaryo' },
      { id: 'c27-2', phrase: 'yüzünü veya sesini', visualAction: 'Yüz ve ses katmanı ayrışır', animationId: 'df-layers', learningPurpose: 'Taklit katmanları' },
      { id: 'c27-3', phrase: 'deepfake denir', visualAction: 'Deepfake kavram etiketi açılır', animationId: 'df-badge', learningPurpose: 'Kavram tanımı' },
      { id: 'c27-4', phrase: 'insanları yanıltabilir', visualAction: 'Doğrulama uyarısı belirir', animationId: 'df-warn', learningPurpose: 'Zarar riski' },
    ],
    visualLayers: {
      background: 'Video inceleme ekranı',
      primaryVisual: 'Temsilî dijital sunucu yüzü ve ses dalgası',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Deepfake = Yapay zekâ ile taklit',
      labels: ['Temsilî Video', 'Yüz Katmanı', 'Ses Katmanı', 'Deepfake'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Yüz ve ses katmanlarının ayrışarak taklit uyumsuzluğunu göstermesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['whoosh', 'impact'], ambientMusic: true },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Temsilî olduğu açıkça etiketlenir, korkutucu ton kullanılmaz.'],
  },

  // SAHNE 28 – MANİPÜLASYON
  {
    sceneId: 'manipulation',
    title: 'Bilgi Değişirse Düşünce de Değişebilir',
    learningObjective: 'Manipülasyonun yanıltıcı bilgi sunarak insanları etkileyebileceğini öğretmek.',
    archetype: 'before-after',
    narrationScript:
      'Bir olayla ilgili haberin bazı bölümlerinin bilerek değiştirilerek paylaşıldığını düşün. Böylece insanlar olay hakkında yanlış bir düşünceye yönlendirilebilir. Bilgilerin yanıltıcı biçimde sunularak insanların kararlarını etkilemeye çalışılmasına manipülasyon denir.',
    narrationSegments: [
      { id: 's28-1', text: 'Bir olayla ilgili haberin bazı bölümlerinin bilerek değiştirilerek paylaşıldığını düşün.' },
      { id: 's28-2', text: 'Böylece insanlar olay hakkında yanlış bir düşünceye yönlendirilebilir.' },
      { id: 's28-3', text: 'Bilgilerin yanıltıcı biçimde sunularak insanların kararlarını etkilemeye çalışılmasına manipülasyon denir.' },
    ],
    visualTransformation: {
      initialState: 'Tam ve dengeli bir okul haberi metni.',
      action: 'Metnin önemli bir cümlesi çıkarılır ve anlam tersine döner; iki versiyon yan yana karşılaştırılır.',
      finalState: 'Manipülasyon etiketi ve bağlam uyarısı.',
      physicalMovement: 'Metin parçası yer değiştirir/silinir ve anlam göstergesi sapar.',
      educationalMeaning: 'Bilginin değiştirilmesi veya bağlamından koparılması yanıltıcıdır.',
    },
    cueBeats: [
      { id: 'c28-1', phrase: 'bazı bölümlerinin', visualAction: 'Orijinal haber metni görünür', animationId: 'news-orig', learningPurpose: 'Tam bilgi' },
      { id: 'c28-2', phrase: 'bilerek değiştirilerek', visualAction: 'Kritik cümle çıkarılır', animationId: 'news-cut', learningPurpose: 'Değiştirme' },
      { id: 'c28-3', phrase: 'yanlış bir düşünceye', visualAction: 'Yanıltıcı sonuç vurgulanır', animationId: 'news-skew', learningPurpose: 'Etki' },
      { id: 'c28-4', phrase: 'manipülasyon denir', visualAction: 'Manipülasyon etiketi açılır', animationId: 'manip-badge', learningPurpose: 'Kavram tanımı' },
    ],
    visualLayers: {
      background: 'Haber karşılaştırma ekranı',
      primaryVisual: 'Gerçek Haber vs Kırpılmış/Değiştirilmiş Haber',
      cameraBehavior: 'perspective-shift',
    },
    typography: {
      headline: 'Manipülasyon, yanıltıcı yönlendirmedir.',
      labels: ['Tam Bilgi', 'Eksik / Değiştirilmiş', 'Manipülasyon'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Haber metninden bağlamın koparılmasıyla anlamın değişmesi',
      supportingAnimations: ['Perspective shift'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['pop', 'impact'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Gerçek okunabilir örnek cümleler kullanılır.'],
  },

  // SAHNE 29 – DEEPFAKE NASIL FARK EDİLİR?
  {
    sceneId: 'deepfake-detection',
    title: 'Şüpheli İçeriği İncele',
    learningObjective: 'Deepfake videolarda görülebilecek görsel ve işitsel ipuçlarını öğretmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Şüpheli bir videoyu incelerken bazı ayrıntılara dikkat edebilirsin. Konuşan kişinin dudak hareketleriyle sesi uyuşuyor mu? Göz kırpmaları doğal mı? Yüz çevresindeki gölgeler ve görüntü geçişleri tutarlı mı? Bu işaretler şüphe uyandırabilir. Ancak tek başına kesin kanıt değildir. Şüpheli videoyu paylaşma ve güvenilir kaynaklardan doğrula.',
    narrationSegments: [
      { id: 's29-1', text: 'Şüpheli bir videoyu incelerken bazı ayrıntılara dikkat edebilirsin.' },
      { id: 's29-2', text: 'Konuşan kişinin dudak hareketleriyle sesi uyuşuyor mu?', pauseAfterSec: 2 },
      { id: 's29-3', text: 'Göz kırpmaları doğal mı?', pauseAfterSec: 2 },
      { id: 's29-4', text: 'Yüz çevresindeki gölgeler ve görüntü geçişleri tutarlı mı?', pauseAfterSec: 2 },
      { id: 's29-5', text: 'Bu işaretler şüphe uyandırabilir. Ancak tek başına kesin kanıt değildir.' },
      { id: 's29-6', text: 'Şüpheli videoyu paylaşma ve güvenilir kaynaklardan doğrula.' },
    ],
    visualTransformation: {
      initialState: 'Temsilî video karesi ve inceleme büyüteci.',
      action: 'Büyüteç sırayla dudak-ses senkronuna, göz kırpmasına ve yüz çevresi gölgelerine odaklanır; ardından kaynak doğrulama uyarısı açılır.',
      finalState: '3 ipucu + "Tek başına kesin kanıt değil, doğrula" paneli.',
      physicalMovement: 'Büyüteç odak halkası üç bölge arasında hareket eder.',
      educationalMeaning: 'Deepfake tespitinde birden fazla işaret incelenmeli ve kaynak doğrulanmalıdır.',
    },
    cueBeats: [
      { id: 'c29-1', phrase: 'dudak hareketleriyle sesi', visualAction: 'Dudak-ses uyumu incelenir', animationId: 'check-lip', learningPurpose: '1. ipucu' },
      { id: 'c29-2', phrase: 'Göz kırpmaları', visualAction: 'Göz bölgesine odaklanılır', animationId: 'check-eye', learningPurpose: '2. ipucu' },
      { id: 'c29-3', phrase: 'gölgeler', visualAction: 'Yüz çevresi büyütülür', animationId: 'check-shadow', learningPurpose: '3. ipucu' },
      { id: 'c29-4', phrase: 'kesin kanıt değildir', visualAction: 'Uyarı etiketi belirir', animationId: 'not-proof', learningPurpose: 'Eleştirel sınır' },
      { id: 'c29-5', phrase: 'güvenilir kaynaklardan doğrula', visualAction: 'Doğrulama adımı açılır', animationId: 'verify-src', learningPurpose: 'Doğru davranış' },
    ],
    visualLayers: {
      background: 'Medya doğrulama laboratuvarı',
      primaryVisual: 'Temsilî video yüzü ve hareketli inceleme halkası',
      cameraBehavior: 'zoom-in, tracking',
    },
    typography: {
      headline: 'Şüphelen, incele, doğrula.',
      labels: ['Dudak–Ses', 'Göz Kırpma', 'Gölgeler', 'Paylaşma, Doğrula'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İnceleme halkasının yüzün üç kritik bölgesini sırayla taraması',
      supportingAnimations: ['Kamera tracking'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Üç bekleme süresi de düşünmeye alan bırakır.'],
  },

  // SAHNE 30 – YAPAY ZEKÂ VE HUKUK
  {
    sceneId: 'ai-law',
    title: 'Sorumluluk Kimin?',
    learningObjective: 'Yapay zekâ kullanımında adalet, telif ve sorumluluk konularını öğretmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Yapay zekâ araçlarının kullanılması bazı hukuki soruları da beraberinde getirir. Bir sistem yanlış bir öneri verdiğinde yalnızca bilgisayarı suçlamak yeterli değildir. Sistemi geliştiren şirketin güvenli bir ürün sunma, kullanıcının ise sonucu kontrol etme sorumluluğu bulunabilir. Bu tür olaylarda yasa ve adalet çerçevesinde sorumluluk değerlendirilir.',
    narrationSegments: [
      { id: 's30-1', text: 'Yapay zekâ araçlarının kullanılması bazı hukuki soruları da beraberinde getirir.' },
      { id: 's30-2', text: 'Bir sistem yanlış bir öneri verdiğinde yalnızca bilgisayarı suçlamak yeterli değildir.' },
      { id: 's30-3', text: 'Sistemi geliştiren şirketin güvenli bir ürün sunma sorumluluğu bulunabilir.' },
      { id: 's30-4', text: 'Kullanıcının ise sonucu kontrol etme sorumluluğu bulunabilir.' },
      { id: 's30-5', text: 'Bu tür olaylarda yasa ve adalet çerçevesinde sorumluluk değerlendirilir.' },
    ],
    visualTransformation: {
      initialState: 'Yapay zekâ sistemi ve yanlış öneri uyarısı.',
      action: 'Şirket, kullanıcı ve hukuk düğümleri merkeze bağlanır.',
      finalState: 'Üçlü sorumluluk değerlendirme şeması.',
      physicalMovement: 'Bağlantı çizgileri merkezdeki olay düğümünde birleşir.',
      educationalMeaning: 'Yapay zekâ tek başına yasal sorumlu değildir; insan ve kurumların rolleri vardır.',
    },
    cueBeats: [
      { id: 'c30-1', phrase: 'hukuki soruları', visualAction: 'Hukuk simgesi belirir', animationId: 'law-init', learningPurpose: 'Hukuki boyut' },
      { id: 'c30-2', phrase: 'yanlış bir öneri', visualAction: 'Hata ekranı açılır', animationId: 'bad-advice', learningPurpose: 'Olay' },
      { id: 'c30-3', phrase: 'şirketin', visualAction: 'Şirket düğümü bağlanır', animationId: 'node-company', learningPurpose: 'Geliştirici sorumluluğu' },
      { id: 'c30-4', phrase: 'kullanıcının', visualAction: 'Kullanıcı düğümü bağlanır', animationId: 'node-user', learningPurpose: 'Kullanıcı sorumluluğu' },
      { id: 'c30-5', phrase: 'yasa ve adalet', visualAction: 'Hukuk çerçevesi tamamlanır', animationId: 'node-justice', learningPurpose: 'Adalet değerlendirmesi' },
    ],
    visualLayers: {
      background: 'Hukuk ve sorumluluk şeması',
      primaryVisual: 'Şirket – Kullanıcı – Hukuk bağlantı ağı',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Sorumluluk, insan ve kurumlarla ilgilidir.',
      labels: ['Geliştirici Şirket', 'Kullanıcı', 'Yasa ve Adalet'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Üç sorumluluk düğümünün merkezde bağlantı hatlarıyla birleşmesi',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Metinler kısa ve sade tutulur.'],
  },

  // SAHNE 31 – SAĞLIK UYGULAMASI ÖRNEĞİ
  {
    sceneId: 'responsibility-example',
    title: 'Sistem Öyle Dedi Demek Yeterli mi?',
    learningObjective: 'Yapay zekâ önerilerinin kontrol edilmesi ve sorumluluktan kaçınılamayacağını örnek üzerinden öğretmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir sağlık uygulamasının yanlış bir öneri verdiğini düşün. Uygulamayı geliştiren şirketin güvenli bir sistem oluşturma sorumluluğu vardır. Kullanıcı da önemli kararları yalnızca uygulamanın önerisine göre vermemeli, gerekli kontrolleri yapmalıdır. Bilgisayar öyle söyledi demek sorumluluğu ortadan kaldırmaz.',
    narrationSegments: [
      { id: 's31-1', text: 'Bir sağlık uygulamasının yanlış bir öneri verdiğini düşün.' },
      { id: 's31-2', text: 'Uygulamayı geliştiren şirketin güvenli bir sistem oluşturma sorumluluğu vardır.' },
      { id: 's31-3', text: 'Kullanıcı da önemli kararları yalnızca uygulamanın önerisine göre vermemeli.' },
      { id: 's31-4', text: 'Gerekli kontrolleri yapmalıdır.' },
      { id: 's31-5', text: 'Bilgisayar öyle söyledi demek sorumluluğu ortadan kaldırmaz.' },
    ],
    visualTransformation: {
      initialState: 'Temsilî sağlık uygulaması ekranı.',
      action: 'Yanlış öneri uyarısı çıkar; geliştirici güvenliği ve kullanıcı/uzman kontrolü adımları açılır.',
      finalState: 'Önemli kararların uzman kontrolü gerektirdiğini gösteren ekran.',
      physicalMovement: 'Öneri kartı uyarı moduna geçip kontrol adımlarına bağlanır.',
      educationalMeaning: 'Önemli alanlarda yapay zekâ önerileri mutlaka kontrol edilmelidir.',
    },
    cueBeats: [
      { id: 'c31-1', phrase: 'yanlış bir öneri', visualAction: 'Uygulama uyarısı belirir', animationId: 'health-warn', learningPurpose: 'Riskli durum' },
      { id: 'c31-2', phrase: 'güvenli bir sistem', visualAction: 'Şirket sorumluluğu açılır', animationId: 'dev-duty', learningPurpose: 'Geliştirici görevi' },
      { id: 'c31-3', phrase: 'yalnızca uygulamanın önerisine', visualAction: 'Kullanıcı uyarısı belirir', animationId: 'user-warn', learningPurpose: 'Tek başına güvenmeme' },
      { id: 'c31-4', phrase: 'gerekli kontrolleri', visualAction: 'Uzman kontrol ekranı açılır', animationId: 'expert-check', learningPurpose: 'Uzman doğrulaması' },
      { id: 'c31-5', phrase: 'sorumluluğu ortadan kaldırmaz', visualAction: 'Ana ilke vurgulanır', animationId: 'duty-stays', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Temsilî mobil uygulama arayüzü',
      primaryVisual: 'Sağlık uygulaması uyarısı ve kontrol kartları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Kontrol etmeden karar verme.',
      labels: ['Temsilî Sağlık Uygulaması', 'Güvenli Sistem', 'Uzman Kontrolü'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Uygulama uyarısının kontrol adımlarına dönüşmesi',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['impact', 'pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Temsilî sağlık uygulaması olduğu açıkça belirtilir.'],
  },

  // SAHNE 32 – OKUL PANOSUNU TAMAMLAMA
  {
    sceneId: 'project-completion',
    title: 'Bilgiyi Gerçek Hayatta Kullan',
    learningObjective: 'Yapay zekâ araçlarını amaca uygun seçme, kullanma ve değerlendirme kazanımlarını bütünleştirmek.',
    archetype: 'scene-reveal',
    narrationScript:
      'Şimdi okul panosuna yeniden bakalım. Bilgiler için metin üreticiyi, görsel için görsel üreticiyi seçtin. Açık bir komut hazırladın ve sonucu geliştirdin. Üretilen bilgileri kontrol ettin, kaynaklara ve telif haklarına dikkat ettin. Böylece yapay zekâyı bilinçli ve amacına uygun kullandın.',
    narrationSegments: [
      { id: 's32-1', text: 'Şimdi okul panosuna yeniden bakalım.' },
      { id: 's32-2', text: 'Bilgiler için metin üreticiyi, görsel için görsel üreticiyi seçtin.' },
      { id: 's32-3', text: 'Açık bir komut hazırladın ve sonucu geliştirdin.' },
      { id: 's32-4', text: 'Üretilen bilgileri kontrol ettin.' },
      { id: 's32-5', text: 'Kaynaklara ve telif haklarına dikkat ettin.' },
      { id: 's32-6', text: 'Böylece yapay zekâyı bilinçli ve amacına uygun kullandın.' },
    ],
    visualTransformation: {
      initialState: 'Sahne 01’deki boş okul panosu taslağı.',
      action: 'Doğrulanmış çevre bilgisi metni, özgün doğa görseli, kaynak ve telif etiketi sırayla panoya yerleşir.',
      finalState: 'Tamamlanmış, bilinçli hazırlanmış çevre kirliliği okul panosu.',
      physicalMovement: 'Pano parçaları fiziksel olarak panoya kayarak sabitlenir.',
      educationalMeaning: 'Öğrenilen tüm adımların gerçek bir okul projesinde birleşmesi.',
    },
    cueBeats: [
      { id: 'c32-1', phrase: 'okul panosuna', visualAction: 'Pano çerçevesi görünür', animationId: 'board-back', learningPurpose: 'Hikâye kapanışı' },
      { id: 'c32-2', phrase: 'metin üreticiyi', visualAction: 'Metin bölümü yerleşir', animationId: 'place-text', learningPurpose: 'Metin parçası' },
      { id: 'c32-3', phrase: 'görsel üreticiyi', visualAction: 'Doğa görseli yerleşir', animationId: 'place-img', learningPurpose: 'Görsel parçası' },
      { id: 'c32-4', phrase: 'komut hazırladın', visualAction: 'Prompt rozeti görünür', animationId: 'place-prompt', learningPurpose: 'Açık komut' },
      { id: 'c32-5', phrase: 'bilgileri kontrol ettin', visualAction: 'Doğrulama onayı eklenir', animationId: 'place-verify', learningPurpose: 'Doğruluk' },
      { id: 'c32-6', phrase: 'telif haklarına', visualAction: 'Kaynak ve atıf bilgisi yerleşir', animationId: 'place-copy', learningPurpose: 'Etik' },
      { id: 'c32-7', phrase: 'amacına uygun kullandın', visualAction: 'Tamamlanmış pano parlar', animationId: 'board-done', learningPurpose: 'Bütünleşme' },
    ],
    visualLayers: {
      background: 'Okul koridoru / pano alanı',
      primaryVisual: 'Tamamlanan çevre kirliliği okul panosu',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Doğru araç, doğru komut, bilinçli kullanım.',
      labels: ['Çevre Kirliliği Panosu', 'Metin', 'Görsel', 'Doğrulandı', 'Kaynak & Telif'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Pano bileşenlerinin boş taslağa sırayla yerleşmesi',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Sahne 01 ile görsel devamlılık kurar.'],
  },

  // SAHNE 33 – KONU ÖZETİ
  {
    sceneId: 'lesson-summary',
    title: 'Neler Öğrendik?',
    learningObjective: 'Konunun temel kavramlarını kısa ve anlamlı biçimde tekrar ettirmek.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ araçları belirli görevleri yerine getiren dijital uygulamalardır. Doğru araç, ihtiyaca göre seçilir. Komutlar açık ve anlaşılır yazılır. Çıktılar doğruluk ve verimlilik açısından kontrol edilir. Kişisel veriler, telif hakları ve etik kurallar gözetilir. Unutma, yapay zekâ bir yardımcıdır; son karar ve denetim insandadır.',
    narrationSegments: [
      { id: 's33-1', text: 'Yapay zekâ araçları belirli görevleri yerine getiren dijital uygulamalardır.' },
      { id: 's33-2', text: 'Doğru araç, ihtiyaca göre seçilir.' },
      { id: 's33-3', text: 'Komutlar açık ve anlaşılır yazılır.' },
      { id: 's33-4', text: 'Çıktılar doğruluk ve verimlilik açısından kontrol edilir.' },
      { id: 's33-5', text: 'Kişisel veriler, telif hakları ve etik kurallar gözetilir.' },
      { id: 's33-6', text: 'Unutma, yapay zekâ bir yardımcıdır; son karar ve denetim insandadır.' },
    ],
    visualTransformation: {
      initialState: 'Merkezde BTY.6.5.2 kavram haritası düğümü.',
      action: 'Beş temel kavram düğümü ve insan denetimi merkezle bağlantı kurar.',
      finalState: 'Bütüncül öğrenme haritası tamamlanır.',
      physicalMovement: 'Bağlantı çizgileri merkezden 5 kavrama uzanır.',
      educationalMeaning: 'BTY.6.5.2 öğrenme çıktısının sentezlenmesi.',
    },
    cueBeats: [
      { id: 'c33-1', phrase: 'dijital uygulamalardır', visualAction: 'Araç düğümü açılır', animationId: 'sum-1', learningPurpose: 'Tanım' },
      { id: 'c33-2', phrase: 'ihtiyaca göre seçilir', visualAction: 'Seçim düğümü açılır', animationId: 'sum-2', learningPurpose: 'Seçim' },
      { id: 'c33-3', phrase: 'açık ve anlaşılır', visualAction: 'Komut düğümü açılır', animationId: 'sum-3', learningPurpose: 'Prompt' },
      { id: 'c33-4', phrase: 'doğruluk ve verimlilik', visualAction: 'Kontrol düğümü açılır', animationId: 'sum-4', learningPurpose: 'Değerlendirme' },
      { id: 'c33-5', phrase: 'telif hakları', visualAction: 'Etik düğümü açılır', animationId: 'sum-5', learningPurpose: 'Etik' },
      { id: 'c33-6', phrase: 'insandadır', visualAction: 'İnsan denetimi merkezi vurgulanır', animationId: 'sum-6', learningPurpose: 'İnsan rolü' },
    ],
    visualLayers: {
      background: 'Kavram haritası zemini',
      primaryVisual: '6 düğümlü sentez haritası',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Seç, kullan, değerlendir, sorumluluk al.',
      labels: ['YZ Araçları', 'İhtiyaca Göre Seçim', 'Açık Komut', 'Doğruluk & Verimlilik', 'Etik', 'İnsan Denetimi'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Kavram düğümlerinin bağlantı hatlarıyla merkezde birleşmesi',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['pop'], ambientMusic: true },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Tüm düğümler sırayla açılır.'],
  },

  // SAHNE 34 – ARAÇ SEÇİMİ (PEKİŞTİRME SORUSU 1)
  {
    sceneId: 'quiz-tool-selection',
    title: 'Hangi Aracı Seçmelisin?',
    learningObjective: 'Amaca uygun araç seçimini değerlendirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir okul panosu için çevre kirliliği hakkında bilgilendirici bir yazı hazırlamak istiyorsun. Hangi yapay zekâ aracı daha uygundur? Düşün bakalım. Doğru cevap, metin üretici araçtır. Çünkü bu araçlar yazı yazma, özet çıkarma ve fikir geliştirme amacıyla kullanılır.',
    narrationSegments: [
      { id: 's34-1', text: 'Bir okul panosu için çevre kirliliği hakkında bilgilendirici bir yazı hazırlamak istiyorsun.' },
      { id: 's34-2', text: 'Hangi yapay zekâ aracı daha uygundur? Düşün bakalım.', pauseAfterSec: 5 },
      { id: 's34-3', text: 'Doğru cevap, metin üretici araçtır.' },
      { id: 's34-4', text: 'Çünkü bu araçlar yazı yazma, özet çıkarma ve fikir geliştirme amacıyla kullanılır.' },
    ],
    visualTransformation: {
      initialState: 'Soru ve üç araç seçeneği: Metin Üretici, Görsel Üretici, Ses Aracı.',
      action: '5 sn düşünme süresi ardından Metin Üretici doğru cevap olarak vurgulanır ve gerekçesi açılır.',
      finalState: 'Doğru araç ve kullanım gerekçesi görünür.',
      physicalMovement: 'Düşünme sayacı ilerler, ardından doğru seçenek vurgulanır.',
      educationalMeaning: 'Araç seçimi ihtiyaca dayanır.',
    },
    cueBeats: [
      { id: 'c34-1', phrase: 'bilgilendirici bir yazı', visualAction: 'Yazı ihtiyacı görünür', animationId: 'q1-need', learningPurpose: 'Soru bağlamı' },
      { id: 'c34-2', phrase: 'Hangi yapay zekâ aracı', visualAction: 'Üç seçenek ve sayaç açılır', animationId: 'q1-opts', learningPurpose: 'Düşünme' },
      { id: 'c34-3', phrase: 'Doğru cevap', visualAction: 'Metin üretici vurgulanır', animationId: 'q1-ans', learningPurpose: 'Doğru cevap' },
      { id: 'c34-4', phrase: 'yazı yazma', visualAction: 'Gerekçe kartı açılır', animationId: 'q1-why', learningPurpose: 'Gerekçe' },
    ],
    visualLayers: {
      background: 'Pekiştirme soru sahnesi',
      primaryVisual: 'Soru kartı, 3 araç seçeneği ve ThinkTimer',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Yazı için metin üretici.',
      labels: ['Metin Üretici', 'Görsel Üretici', 'Ses Aracı', 'Doğru Cevap'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '5 saniyelik düşünme sayacı ve doğru seçeneğin öne çıkması',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Cevap pauseAfterSec (5 sn) bitmeden açılmaz.'],
  },

  // SAHNE 35 – PROMPT KALİTESİ (PEKİŞTİRME SORUSU 2)
  {
    sceneId: 'quiz-prompt',
    title: 'Hangi Komut Daha İyi?',
    learningObjective: 'Açık ve ayrıntılı komutun önemini ölçmek.',
    archetype: 'before-after',
    narrationScript:
      'Bir yapay zekâ görsel aracından uzay manzarası oluşturmasını istiyorsun. Sadece "Uzay çiz." demek mi, yoksa "Halkalı bir gezegeni mor ve turuncu gökyüzü altında göster." demek mi daha açıklayıcıdır? Düşün. İkinci komut daha açıklayıcıdır. Çünkü konu, nesne ve renk bilgilerini içerir.',
    narrationSegments: [
      { id: 's35-1', text: 'Bir yapay zekâ görsel aracından uzay manzarası oluşturmasını istiyorsun.' },
      { id: 's35-2', text: 'Sadece "Uzay çiz." demek mi, yoksa "Halkalı bir gezegeni mor ve turuncu gökyüzü altında göster." demek mi daha açıklayıcıdır? Düşün.', pauseAfterSec: 5 },
      { id: 's35-3', text: 'İkinci komut daha açıklayıcıdır.' },
      { id: 's35-4', text: 'Çünkü konu, nesne ve renk bilgilerini içerir.' },
    ],
    visualTransformation: {
      initialState: 'İki komut yan yana: "Uzay çiz." ve "Halkalı bir gezegeni mor ve turuncu gökyüzü altında göster."',
      action: '5 sn düşünme süresi sonrası ikinci komut vurgulanır ve uzay görseli netleşir.',
      finalState: 'Açık komutun konu, nesne ve renk unsurları işaretlenir.',
      physicalMovement: 'İkinci komuttaki unsurlar renklenir ve gezegen görseli çizilir.',
      educationalMeaning: 'Komut kalitesi çıktı niteliğini etkiler.',
    },
    cueBeats: [
      { id: 'c35-1', phrase: 'Uzay manzarası', visualAction: 'Hedef alan görünür', animationId: 'q2-ctx', learningPurpose: 'Hedef' },
      { id: 'c35-2', phrase: 'Uzay çiz', visualAction: 'İlk komut kartı görünür', animationId: 'q2-opt1', learningPurpose: '1. seçenek' },
      { id: 'c35-3', phrase: 'Halkalı bir gezegeni', visualAction: 'İkinci komut kartı görünür', animationId: 'q2-opt2', learningPurpose: '2. seçenek' },
      { id: 'c35-4', phrase: 'İkinci komut', visualAction: 'Doğru cevap vurgulanır', animationId: 'q2-ans', learningPurpose: 'Doğru cevap' },
      { id: 'c35-5', phrase: 'konu, nesne ve renk', visualAction: 'Detay etiketleri ve görsel açılır', animationId: 'q2-why', learningPurpose: 'Gerekçe' },
    ],
    visualLayers: {
      background: 'Prompt değerlendirme ekranı',
      primaryVisual: 'İki komut kartı ve uzay görseli önizlemesi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Açık komut, daha net yönlendirme.',
      labels: ['Uzay çiz.', 'Halkalı gezegen + mor/turuncu gökyüzü', 'Konu • Nesne • Renk'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: '5 sn düşünme sayacı ve ayrıntılı komutun gezegen görselini oluşturması',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Cevap 5 sn düşünme süresi bitmeden açılmaz.'],
  },

  // SAHNE 36 – VERİMLİLİK (PEKİŞTİRME SORUSU 3)
  {
    sceneId: 'quiz-efficiency',
    title: 'Hangi Araç Daha Verimli?',
    learningObjective: 'Hız ve doğruluk arasındaki ilişkiyi değerlendirmek.',
    archetype: 'before-after',
    narrationScript:
      'İki yapay zekâ aracı düşün. Birincisi çok hızlı cevap veriyor ancak birçok hata içeriyor. İkincisi biraz daha yavaş çalışıyor ama doğru ve az düzeltme gerektiren bir sonuç sunuyor. Hangisi daha verimli olabilir? İkinci araç daha verimli olabilir. Çünkü verimlilik yalnızca hız değil, doğru ve işe yarar sonuca az düzeltmeyle ulaşmaktır.',
    narrationSegments: [
      { id: 's36-1', text: 'İki yapay zekâ aracı düşün. Birincisi çok hızlı cevap veriyor ancak birçok hata içeriyor.' },
      { id: 's36-2', text: 'İkincisi biraz daha yavaş çalışıyor ama doğru ve az düzeltme gerektiren bir sonuç sunuyor.' },
      { id: 's36-3', text: 'Hangisi daha verimli olabilir?', pauseAfterSec: 5 },
      { id: 's36-4', text: 'İkinci araç daha verimli olabilir.' },
      { id: 's36-5', text: 'Çünkü verimlilik yalnızca hız değil, doğru ve işe yarar sonuca az düzeltmeyle ulaşmaktır.' },
    ],
    visualTransformation: {
      initialState: '1. Araç ve 2. Araç karşılaştırma kartları.',
      action: 'Hız ve hata/doğruluk göstergeleri dolar; 5 sn düşünme sonrası 2. Araç verimli seçilir.',
      finalState: 'Verimlilik gerekçesi vurgulanır.',
      physicalMovement: 'Hata ve doğruluk çubukları hareket eder, ikinci araç onaylanır.',
      educationalMeaning: 'Verimlilik, hız ve kalite birlikte değerlendirilerek belirlenir.',
    },
    cueBeats: [
      { id: 'c36-1', phrase: 'çok hızlı', visualAction: '1. araç hız göstergesi dolar', animationId: 'q3-fast', learningPurpose: 'Hız' },
      { id: 'c36-2', phrase: 'birçok hata', visualAction: 'Hata göstergesi açılır', animationId: 'q3-err', learningPurpose: 'Hata yükü' },
      { id: 'c36-3', phrase: 'daha yavaş', visualAction: '2. araç kartı açılır', animationId: 'q3-slow', learningPurpose: 'Süre' },
      { id: 'c36-4', phrase: 'doğru ve az düzeltme', visualAction: 'Doğruluk göstergesi yükselir', animationId: 'q3-acc', learningPurpose: 'Kalite' },
      { id: 'c36-5', phrase: 'İkinci araç', visualAction: 'Doğru cevap vurgulanır', animationId: 'q3-ans', learningPurpose: 'Doğru cevap' },
      { id: 'c36-6', phrase: 'az düzeltmeyle ulaşmaktır', visualAction: 'Özet gerekçe açılır', animationId: 'q3-why', learningPurpose: 'Gerekçe' },
    ],
    visualLayers: {
      background: 'Karşılaştırmalı soru ekranı',
      primaryVisual: '1. Araç vs 2. Araç göstergeleri ve ThinkTimer',
      cameraBehavior: 'perspective-shift',
    },
    typography: {
      headline: 'Hız tek başına verimlilik değildir.',
      labels: ['1. Araç: Hızlı + Çok Hata', '2. Araç: Dengeli + Doğru', 'Daha Verimli'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Hata ve doğruluk çubuklarının dolması ve 5 sn sonra cevabın açılması',
      supportingAnimations: ['Perspective shift'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['pop', 'impact', 'victory'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Cevap 5 sn düşünme süresi bitmeden açılmaz.'],
  },

  // SAHNE 37 – ETİK VE DEEPFAKE (PEKİŞTİRME SORUSU 4)
  {
    sceneId: 'quiz-ethics',
    title: 'Şüpheli Bir Video Gördüğünde',
    learningObjective: 'Deepfake ve sorumlu davranış ilkelerini ölçmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'İnternette bir kişinin yüzünün ve sesinin taklit edildiği şüpheli bir video gördün. Ne yapmalısın? Videoyu hemen arkadaşlarına göndermek mi, yoksa paylaşmadan önce güvenilir kaynaklardan doğrulamak mı? Doğru davranış, videoyu paylaşmadan önce doğrulamaktır. Şüpheli içerikler insanları yanıltabilir ve başkalarına zarar verebilir.',
    narrationSegments: [
      { id: 's37-1', text: 'İnternette bir kişinin yüzünün ve sesinin taklit edildiği şüpheli bir video gördün. Ne yapmalısın?' },
      { id: 's37-2', text: 'Videoyu hemen arkadaşlarına göndermek mi, yoksa paylaşmadan önce güvenilir kaynaklardan doğrulamak mı?', pauseAfterSec: 5 },
      { id: 's37-3', text: 'Doğru davranış, videoyu paylaşmadan önce doğrulamaktır.' },
      { id: 's37-4', text: 'Şüpheli içerikler insanları yanıltabilir ve başkalarına zarar verebilir.' },
    ],
    visualTransformation: {
      initialState: 'Şüpheli video kartı ve iki davranış seçeneği.',
      action: '5 sn düşünme süresi sonrası "Hemen Paylaş" pasifleşir, "Güvenilir Kaynaklardan Doğrula" vurgulanır.',
      finalState: 'Sorumlu davranış ilkesi netleşir.',
      physicalMovement: 'Video simgesi inceleme ve doğrulama alanına taşınır.',
      educationalMeaning: 'Şüpheli içerikler kontrol edilmeden paylaşılmamalıdır.',
    },
    cueBeats: [
      { id: 'c37-1', phrase: 'yüzünün ve sesinin', visualAction: 'Taklit uyarısı görünür', animationId: 'q4-fake', learningPurpose: 'Deepfake ipucu' },
      { id: 'c37-2', phrase: 'şüpheli bir video', visualAction: 'Video kartı açılır', animationId: 'q4-vid', learningPurpose: 'Durum' },
      { id: 'c37-3', phrase: 'hemen arkadaşlarına', visualAction: 'Paylaşım seçeneği görünür', animationId: 'q4-share', learningPurpose: 'Yanlış seçenek' },
      { id: 'c37-4', phrase: 'güvenilir kaynaklardan', visualAction: 'Doğrulama seçeneği görünür', animationId: 'q4-verify', learningPurpose: 'Doğru seçenek' },
      { id: 'c37-5', phrase: 'Doğru davranış', visualAction: 'Doğrulama vurgulanır', animationId: 'q4-ans', learningPurpose: 'Doğru cevap' },
    ],
    visualLayers: {
      background: 'Etik karar ekranı',
      primaryVisual: 'Şüpheli video ve 2 davranış seçeneği',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Şüpheli içeriği paylaşma, doğrula.',
      labels: ['Hemen Gönder', 'Güvenilir Kaynaktan Doğrula', 'Doğru Davranış'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: '5 sn düşünme sayacı ve doğru davranış seçeneğinin öne çıkması',
      supportingAnimations: ['Kamera zoom-in'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Cevap 5 sn düşünme süresi bitmeden açılmaz.'],
  },

  // SAHNE 38 – DÜŞÜN VE YORUMLA (KAPANIŞ ETKİNLİĞİ)
  {
    sceneId: 'final-discussion',
    title: 'Sorumluluk Kimin?',
    learningObjective: 'Yapay zekâ kullanımında etik ve hukuki sorumluluk hakkında eleştirel düşünme becerisi geliştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Son olarak sana bir düşünme sorusu. Bir yapay zekâ aracının önerisi nedeniyle bir kişi mağdur olursa en büyük sorumluluk aracı geliştiren şirkete mi, yoksa çıktıyı kontrol etmeden uygulayan kullanıcıya mı aittir? Bu sorunun cevabı her olayda aynı olmayabilir. Çünkü sorumluluk, olayın koşullarına göre değerlendirilir. Önemli olan, yapay zekâ araçlarını bilinçli kullanmak ve sonuçlarını kontrol etmektir.',
    narrationSegments: [
      { id: 's38-1', text: 'Son olarak sana bir düşünme sorusu.' },
      {
        id: 's38-2',
        text: 'Bir yapay zekâ aracının önerisi nedeniyle bir kişi mağdur olursa en büyük sorumluluk aracı geliştiren şirkete mi, yoksa çıktıyı kontrol etmeden uygulayan kullanıcıya mı aittir?',
        pauseAfterSec: 6,
      },
      { id: 's38-3', text: 'Bu sorunun cevabı her olayda aynı olmayabilir.' },
      { id: 's38-4', text: 'Çünkü sorumluluk, olayın koşullarına göre değerlendirilir.' },
      { id: 's38-5', text: 'Önemli olan, yapay zekâ araçlarını bilinçli kullanmak ve sonuçlarını kontrol etmektir.' },
    ],
    visualTransformation: {
      initialState: 'Yapay zekâ sistemi, Şirket ve Kullanıcı düğümleri.',
      action: '6 sn düşünme süresi ardından Hukuk düğümü ve dengeli sorumluluk bağlantıları birleşir.',
      finalState: 'Şirket, kullanıcı ve hukuk arasında dengeli sorumluluk şeması ve kapanış ilkesi.',
      physicalMovement: 'Bağlantı çizgileri merkezde birleşir.',
      educationalMeaning: 'Sorumluluk değerlendirmesi çok boyutludur; bilinçli kullanım esastır.',
    },
    cueBeats: [
      { id: 'c38-1', phrase: 'düşünme sorusu', visualAction: 'Soru ekranı açılır', animationId: 'fin-q', learningPurpose: 'Eleştirel soru' },
      { id: 'c38-2', phrase: 'aracı geliştiren şirkete', visualAction: 'Şirket düğümü vurgulanır', animationId: 'fin-comp', learningPurpose: 'Şirket boyutu' },
      { id: 'c38-3', phrase: 'kullanıcıya mı', visualAction: 'Kullanıcı düğümü vurgulanır', animationId: 'fin-user', learningPurpose: 'Kullanıcı boyutu' },
      { id: 'c38-4', phrase: 'olayın koşullarına', visualAction: 'Dengeli bağlantı şeması oluşur', animationId: 'fin-law', learningPurpose: 'Çok boyutlu değerlendirme' },
      { id: 'c38-5', phrase: 'sonuçlarını kontrol etmektir', visualAction: 'Son mesaj belirir', animationId: 'fin-msg', learningPurpose: 'Kapanış ilkesi' },
    ],
    visualLayers: {
      background: 'Dengeli kapanış sahnesi',
      primaryVisual: 'Şirket – Kullanıcı – Hukuk – Bilinçli Kullanım şeması',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Yapay zekâyı bilinçli kullan.',
      labels: ['Şirket', 'Kullanıcı', 'Olayın Koşulları / Hukuk', 'Bilinçli Kullanım'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: '6 sn düşünme sayacı ve çok boyutlu sorumluluk şemasının birleşmesi',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 29,
    },
    soundDesign: { sfx: ['pop', 'victory'], ambientMusic: true },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['6 sn düşünme süresi bitmeden sonuç yorumu açılmaz.'],
  },
];

function mapTransition(raw: string): SceneTransitionType {
  switch (raw) {
    case 'zoom-through':
      return 'zoom-through';
    case 'scale-morph':
      return 'scale-morph';
    case 'camera-pan':
      return 'camera-pan';
    case 'masked-reveal':
      return 'masked-reveal';
    case 'layered-slide':
      return 'layered-slide';
    case 'slide-left':
      return 'slide-left';
    case 'wipe-up':
      return 'wipe-up';
    case 'iris-reveal':
      return 'iris-reveal';
    case 'fade':
      return 'fade';
    default:
      return 'crossfade';
  }
}

const scenes: PreviewSceneDefinition[] = YAPAY_ZEKA_ARACLARI_PLANS.map((plan, idx) => ({
  id: plan.sceneId,
  order: idx + 1,
  title: plan.title,
  subtitle: plan.learningObjective,
  learningObjective: plan.learningObjective,
  curriculumOutcome: 'BTY.6.5.2 — Yapay zekâ araç ve teknolojileri ile çalışabilme.',
  phase:
    idx === 0
      ? 'merak-uyandirma'
      : idx >= 33 && idx <= 36
        ? 'dusunme-ve-degerlendirme'
        : idx === 37
          ? 'kapanis'
          : 'konu-anlatimi',
  durationSec: plan.motionDesign.estimatedDurationSec,
  transition: mapTransition(plan.transitionToNextScene),
  visualDescription: plan.visualTransformation.action,
  visualElements: [
    { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
  ],
  animations: [
    {
      id: `${plan.sceneId}-main`,
      target: 'primary',
      type: 'transform',
      startRatio: 0,
      endRatio: 1,
      description: plan.motionDesign.primaryAnimation,
    },
  ],
  onScreenTexts: plan.typography.labels,
  narrationScript: plan.narrationScript,
  narrationSegments: plan.narrationSegments.map((s) => ({
    text: s.text,
    ...(s.pauseAfterSec ? { pauseAfterSec: s.pauseAfterSec } : {}),
  })),
  accentColor: '#0284C7',
  backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
  badgeLabel: `${String(idx + 1).padStart(2, '0')} • ${plan.title}`,
}));

export const yapayZekaAraclariProject: PreviewLessonProject = {
  id: 'preview-yapay-zeka-araclari',
  slug: YAPAY_ZEKA_ARACLARI_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâ Araçları',
  sourceRoute: `https://www.derstakip.net${YAPAY_ZEKA_ARACLARI_TOPIC_ROUTE}`,
  outcomes: [
    'BTY.6.5.2.a: Kullanacağı yapay zekâ aracını amacına uygun olarak belirler.',
    'BTY.6.5.2.b: Belirlediği yapay zekâ aracını kullanır.',
    'BTY.6.5.2.c: Kullandığı yapay zekâ aracını uygunluk/verimlilik kapsamında değerlendirir.',
  ],
  chapters: [
    {
      id: 'ch-1-kesif-ve-tarih',
      title: '1. Bölüm: Dijital Keşif, Altyapı ve Tarihçe',
      subtitle: 'Okul panosu hikâyesi, teknoloji-araç farkı ve öncüler',
      sceneIds: scenes.slice(0, 6).map((s) => s.id),
    },
    {
      id: 'ch-2-arac-turleri-ve-secim',
      title: '2. Bölüm: Araç Türleri ve Doğru Seçim',
      subtitle: 'Sesli asistan, öneri, metin, görsel, çeviri, ses, veri ve ölçütler',
      sceneIds: scenes.slice(6, 14).map((s) => s.id),
    },
    {
      id: 'ch-3-girdi-cikti-ve-prompt',
      title: '3. Bölüm: Girdi, Çıktı ve Etkili Prompt',
      subtitle: 'Girdi-işlem-çıktı, açık komut, aşamalı geliştirme ve gizlilik',
      sceneIds: scenes.slice(14, 19).map((s) => s.id),
    },
    {
      id: 'ch-4-degerlendirme-ve-insan-rolu',
      title: '4. Bölüm: Yaratıcılık, Verimlilik ve Doğrulama',
      subtitle: 'İnsan rolü, verimlilik, çıktı denetimi ve hata farkındalığı',
      sceneIds: scenes.slice(19, 24).map((s) => s.id),
    },
    {
      id: 'ch-5-etik-deepfake-ve-hukuk',
      title: '5. Bölüm: Mahremiyet, Telif, Deepfake ve Hukuk',
      subtitle: 'Güvenlik, manipülasyon, deepfake tespiti ve sorumluluk',
      sceneIds: scenes.slice(24, 31).map((s) => s.id),
    },
    {
      id: 'ch-6-tamamlama-ve-kontrol',
      title: '6. Bölüm: Pano Tamamlama, Özet ve Sorular',
      subtitle: 'Okul panosu, özet, 4 kontrol sorusu ve kapanış',
      sceneIds: scenes.slice(31).map((s) => s.id),
    },
  ],
  scenes,
};
