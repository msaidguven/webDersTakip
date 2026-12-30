import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewSceneDefinition,
  SceneTransitionType,
} from '../types';

export const YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SLUG = 'yapay-zeka-araclari-ve-gelisimi';

export const YAPAY_ZEKA_ARACLARI_VE_GELISIMI_TOPIC_ROUTE =
  '/6-sinif/bilisim-teknolojileri-ve-yazilim/yapay-zeka/yapay-zeka-araclari';

export type SceneArchetype =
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

export const YAPAY_ZEKA_ARACLARI_VE_GELISIMI_PLANS: SceneVisualPlan[] = [
  // SAHNE 1 – Bir Uygulama Nasıl Akıllı Olur?
  {
    sceneId: 'ai-tools-opening-question',
    title: 'Bir Uygulama Nasıl Akıllı Olur?',
    learningObjective:
      'Öğrencinin günlük hayatta karşılaşabileceği bir durum üzerinden merak uyandırmak ve farklı yapay zekâ araçlarının farklı görevler yaptığını fark ettirmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir tablete bir cümle yazdığını ve birkaç saniye sonra istediğin resmin ekranda belirdiğini düşün. Başka bir uygulama ise konuşmanı yazıya dönüştürebiliyor. Peki, bu uygulamaların hepsi aynı işi mi yapıyor? Aslında hayır! Çünkü yapay zekâ araçları, farklı görevleri yerine getirmek için geliştirilir.',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir tablete bir cümle yazdığını ve birkaç saniye sonra istediğin resmin ekranda belirdiğini düşün.',
      },
      {
        id: 's01-2',
        text: 'Başka bir uygulama ise konuşmanı yazıya dönüştürebiliyor.',
      },
      {
        id: 's01-3',
        text: 'Peki, bu uygulamaların hepsi aynı işi mi yapıyor?',
        pauseAfterSec: 1.5,
      },
      {
        id: 's01-4',
        text: 'Aslında hayır! Çünkü yapay zekâ araçları, farklı görevleri yerine getirmek için geliştirilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Açık stüdyo zemininde temiz bir tablet arayüzü ve prompt giriş alanı yer alır.',
      action:
        'Prompt yazılır, işlem çubuğu tarayarak kedi görseli kartını oluşturur; yanında ses dalgaları yazıya dönüşür ve iki uygulama iki ayrı görev kartına ayrılır.',
      finalState: 'Görsel oluşturma ve ses-metin uygulamaları iki farklı uzman görev olarak yan yana görünür.',
      physicalMovement: 'Daktilo yazımı, tarama çizgisi, ses dalgası genliği ve kartların ayrışması.',
      educationalMeaning: 'Farklı yapay zekâ uygulamaları farklı görevleri yerine getirir.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'Bir tablete bir cümle yazdığını', visualAction: 'Tablet ekranında komut yazılır', animationId: 'tablet-prompt', learningPurpose: 'Merak kancası' },
      { id: 'c01-2', phrase: 'istediğin resmin ekranda belirdiğini', visualAction: 'Tarama animasyonuyla kedi görseli oluşur', animationId: 'cat-image-reveal', learningPurpose: 'Görsel üretimi' },
      { id: 'c01-3', phrase: 'konuşmanı yazıya dönüştürebiliyor', visualAction: 'İkinci uygulamada ses dalgaları metne dönüşür', animationId: 'voice-to-text', learningPurpose: 'Farklı görev örneği' },
      { id: 'c01-4', phrase: 'farklı görevleri yerine getirmek', visualAction: 'İki uygulama net biçimde ayrışır', animationId: 'apps-separate', learningPurpose: 'Ana fikir' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Tablet görsel oluşturma simülasyonu',
      secondaryVisual: 'Ses-metin dönüşüm uygulaması',
      cameraBehavior: 'zoom-in ve dengeli odak kayması',
    },
    typography: {
      headline: 'Bir uygulama nasıl akıllı olur?',
      labels: ['Görsel oluşturma', 'Ses ve metin'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Tablet içinde prompt → işlem → görsel dönüşümü ve ses → metin akışı',
      supportingAnimations: ['Kamera zoom-in', 'İşaretçi hareketi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop', 'whoosh'], ambientMusic: true },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['İlk karede tablet tam net ve okunabilir görünür.'],
  },

  // SAHNE 2 – Yapay Zekâ Araçları Nedir?
  {
    sceneId: 'ai-tools-definition',
    title: 'Yapay Zekâ Araçları Nedir?',
    learningObjective:
      'Yapay zekâ araçlarının tanımını, beş temel kullanım alanını ve hangi cihazlardan kullanılabildiğini kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Yapay zekâ araçları; metin, görsel, ses, çeviri veya veri analizi gibi belirli görevleri yerine getirmek üzere geliştirilmiş yapay zekâ tabanlı dijital uygulamalardır. Bu uygulamaları bilgisayar, tablet veya telefon gibi cihazlarda internet bağlantısıyla kullanabiliriz. Yani yapay zekâ araçları, farklı ihtiyaçlarımız için geliştirilmiş özel dijital yardımcılardır.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Yapay zekâ araçları; metin, görsel, ses, çeviri veya veri analizi gibi belirli görevleri yerine getirmek üzere geliştirilmiş yapay zekâ tabanlı dijital uygulamalardır.',
      },
      {
        id: 's02-2',
        text: 'Bu uygulamaları bilgisayar, tablet veya telefon gibi cihazlarda internet bağlantısıyla kullanabiliriz.',
      },
      {
        id: 's02-3',
        text: 'Yani yapay zekâ araçları, farklı ihtiyaçlarımız için geliştirilmiş özel dijital yardımcılardır.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde yapay zekâ simgesi ve etrafında beş bağlantı yolu bulunur.',
      action:
        'Seslendirmedeki sırayla metin, görsel, ses, çeviri ve veri analizi düğümleri bağlantı çizgileriyle canlanır; ardından alt şeritte bilgisayar, tablet ve telefon cihazları bağlanır.',
      finalState: 'Beş uzman alan ve üç cihazın birbirine bağlı olduğu bütüncül bir uygulama ağı.',
      physicalMovement: 'Sıralı çizgi akışı, mini simülasyon hareketleri ve cihaz bağlantıları.',
      educationalMeaning: 'Yapay zekâ araçları belirli görevler için geliştirilmiş dijital uygulamalardır.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: 'metin', visualAction: 'Metin uygulaması canlanır', animationId: 'node-text', learningPurpose: 'Metin alanı' },
      { id: 'c02-2', phrase: 'görsel', visualAction: 'Görsel uygulaması canlanır', animationId: 'node-image', learningPurpose: 'Görsel alanı' },
      { id: 'c02-3', phrase: 'ses', visualAction: 'Ses dalgası hareket eder', animationId: 'node-audio', learningPurpose: 'Ses alanı' },
      { id: 'c02-4', phrase: 'çeviri', visualAction: 'İki dil arası dönüşüm yapılır', animationId: 'node-translate', learningPurpose: 'Çeviri alanı' },
      { id: 'c02-5', phrase: 'veri analizi', visualAction: 'Grafik çubukları yükselir', animationId: 'node-data', learningPurpose: 'Veri analizi alanı' },
      { id: 'c02-6', phrase: 'bilgisayar, tablet veya telefon', visualAction: 'Üç cihaz sırayla bağlanır', animationId: 'devices-row', learningPurpose: 'Erişim cihazları' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Merkez AI düğümü ve 5 uygulama ağı',
      secondaryVisual: 'Bilgisayar, tablet ve telefon şeridi',
      cameraBehavior: 'dengeli genel kadraj',
    },
    typography: {
      headline: 'Yapay zekâ araçları nedir?',
      labels: ['Metin', 'Görsel', 'Ses', 'Çeviri', 'Veri analizi', 'Bilgisayar · Tablet · Telefon'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Merkezden beş alana sıralı akış çizgileri ve alt cihaz bağlantıları',
      supportingAnimations: ['Her kartta aktif mikro hareket'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Beş araç aynı anda değil, seslendirme sırasıyla etkinleşir.'],
  },

  // SAHNE 3 – Teknoloji Başka, Araç Başka!
  {
    sceneId: 'ai-technology-vs-tool',
    title: 'Teknoloji Başka, Araç Başka!',
    learningObjective:
      'Yapay zekâ teknolojisi (altyapı) ile yapay zekâ aracı (kullanıcının doğrudan kullandığı uygulama) arasındaki temel farkı kavratmak.',
    archetype: 'before-after',
    narrationScript:
      'Burada önemli bir ayrım var. Yapay zekâ teknolojileri, sistemin çalışmasını sağlayan temel altyapıyı oluşturur. Yapay zekâ araçları ise bu altyapının üzerine kurulan ve kullanıcıların doğrudan kullandığı uygulamalardır. Yani teknoloji, sistemin nasıl çalıştığını sağlayan temel yapı; araç ise bu teknolojiden yararlanarak belirli bir işi yapan programdır.',
    narrationSegments: [
      { id: 's03-1', text: 'Burada önemli bir ayrım var.' },
      { id: 's03-2', text: 'Yapay zekâ teknolojileri, sistemin çalışmasını sağlayan temel altyapıyı oluşturur.' },
      { id: 's03-3', text: 'Yapay zekâ araçları ise bu altyapının üzerine kurulan ve kullanıcıların doğrudan kullandığı uygulamalardır.' },
      { id: 's03-4', text: 'Yani teknoloji, sistemin nasıl çalıştığını sağlayan temel yapı; araç ise bu teknolojiden yararlanarak belirli bir işi yapan programdır.' },
    ],
    visualTransformation: {
      initialState: 'Sol tarafta veri noktaları ve işlem düğümleriyle altyapı paneli görünür.',
      action:
        'Ayrım çizgisi çekilir, solda düğümler ve model bağlantıları akar; sağda kullanıcı arayüzü açılır ve ortadan veri bağlantısı kurulur.',
      finalState: 'Teknoloji (Altyapı) ve Araç (Uygulama) net biçimde karşılaştırılmış hâlde görünür.',
      physicalMovement: 'Ağ düğümleri arası veri nabzı, panel bölünmesi ve bağlantı akışı.',
      educationalMeaning: 'Teknoloji arka plandaki altyapıdır, araç doğrudan kullanılan uygulamadır.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'önemli bir ayrım var', visualAction: 'Sahne iki alana ayrılır', animationId: 'split-stage', learningPurpose: 'Kavram ayrımı vurgusu' },
      { id: 'c03-2', phrase: 'temel altyapıyı oluşturur', visualAction: 'Sol tarafta sistem düğümleri bağlanır', animationId: 'infra-graph', learningPurpose: 'Altyapı tanımı' },
      { id: 'c03-3', phrase: 'doğrudan kullandığı uygulamalar', visualAction: 'Sağ tarafta uygulama arayüzü açılır', animationId: 'tool-ui', learningPurpose: 'Araç tanımı' },
      { id: 'c03-4', phrase: 'Yani teknoloji', visualAction: 'Sol taraf çerçeveyle vurgulanır', animationId: 'focus-tech', learningPurpose: 'Teknoloji pekiştirme' },
      { id: 'c03-5', phrase: 'araç ise', visualAction: 'Sağ taraf çerçeveyle vurgulanır', animationId: 'focus-tool', learningPurpose: 'Araç pekiştirme' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Sol: Altyapı düğüm ağı',
      secondaryVisual: 'Sağ: Kullanıcı uygulama arayüzü',
      cameraBehavior: 'dengeli iki sütun karşılaştırma',
    },
    typography: {
      headline: 'Teknoloji başka, araç başka!',
      labels: ['Yapay zekâ teknolojisi', 'Altyapı', 'Yapay zekâ aracı', 'Uygulama'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Bölünen sahnede altyapı ağının bağlanması ve uygulama arayüzünün açılması',
      supportingAnimations: ['Sıralı odak vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 35,
    },
    soundDesign: { sfx: ['whoosh', 'soft-pop'], ambientMusic: true },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Teknoloji ve araç etiketleri yüksek kontrastlı ve sabit konumdadır.'],
  },

  // SAHNE 4 – Yapay Zekâ Sistemleri Nasıl Ortaya Çıkar?
  {
    sceneId: 'ai-system-development',
    title: 'Yapay Zekâ Sistemleri Nasıl Ortaya Çıkar?',
    learningObjective:
      'Yapay zekâ sistemlerinin kendiliğinden değil; veri seçme, model tasarlama, eğitme ve sınama aşamalarından oluşan sistemli insan çalışmasıyla geliştirildiğini öğretmek.',
    archetype: 'process-flow',
    narrationScript:
      'Bu sistemler kendiliğinden ortaya çıkmaz. İnsanlar, öncelikle kullanılacak verileri seçer. Daha sonra yapay zekâ modelini tasarlar, seçilen verilerle modeli eğitir ve son olarak sınar. Bilim insanlarının ve mühendislerin bu sistemli çalışmaları sayesinde yapay zekâ teknolojileri geliştirilir.',
    narrationSegments: [
      { id: 's04-1', text: 'Bu sistemler kendiliğinden ortaya çıkmaz.' },
      { id: 's04-2', text: 'İnsanlar, öncelikle kullanılacak verileri seçer.' },
      { id: 's04-3', text: 'Daha sonra yapay zekâ modelini tasarlar, seçilen verilerle modeli eğitir ve son olarak sınar.' },
      { id: 's04-4', text: 'Bilim insanlarının ve mühendislerin bu sistemli çalışmaları sayesinde yapay zekâ teknolojileri geliştirilir.' },
    ],
    visualTransformation: {
      initialState: 'Dört aşamalı sürecin ilk adımı olan Veri Seçme alanı tam net görünür.',
      action:
        'Aşamalar sırasıyla oklarla bağlanır: veriler seçilir → model ağı kurulur → eğitim bağlantıları güçlenir → test ekranı doğrular → alt şeritte sonuç uygulaması oluşur.',
      finalState: 'Dört aşamalı sistemli geliştirme hattı tek bir bütün olarak görünür.',
      physicalMovement: 'AnimatedFlowLine ile ilerleyen veri nabzı, model ağının dolması ve test onayı.',
      educationalMeaning: 'Yapay zekâ sistemleri planlı ve aşamalı mühendislik sürecinin ürünüdür.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: 'verileri seçer', visualAction: 'Veri kartları seçilip onaylanır', animationId: 'step-data', learningPurpose: 'Veri seçme' },
      { id: 'c04-2', phrase: 'modelini tasarlar', visualAction: 'Model katman şeması kurulur', animationId: 'step-design', learningPurpose: 'Model tasarlama' },
      { id: 'c04-3', phrase: 'modeli eğitir', visualAction: 'Bağlantılar aşamalı olarak hareket eder', animationId: 'step-train', learningPurpose: 'Eğitme' },
      { id: 'c04-4', phrase: 'son olarak sınar', visualAction: 'Test ekranı sonuçları kontrol eder', animationId: 'step-test', learningPurpose: 'Sınama' },
      { id: 'c04-5', phrase: 'sistemli çalışmaları sayesinde', visualAction: 'Dört aşama alt sonuç bandında birleşir', animationId: 'pipeline-complete', learningPurpose: 'Bütünlük' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: '4 aşamalı süreç hattı',
      secondaryVisual: 'Alt sonuç bandı (Geliştirilen AI Teknolojisi)',
      cameraBehavior: 'yatay akış takibi',
    },
    typography: {
      headline: 'Yapay zekâ sistemleri nasıl ortaya çıkar?',
      labels: ['Veriyi seç', 'Modeli tasarla', 'Eğit', 'Sına'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: '4 adım arasında akan veri bağlantıları ve aşamalı eğitim dönüşümü',
      supportingAnimations: ['Sıralı kart vurgusu', 'Test onay çubuğu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['tick', 'soft-pop', 'correct'], ambientMusic: true },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Eğitim adımı anlık değil aşamalı animasyonla gösterilir.'],
  },

  // SAHNE 5 – Alan Turing: Makineler Düşünebilir mi?
  {
    sceneId: 'alan-turing-1950',
    title: 'Alan Turing: Makineler Düşünebilir mi?',
    learningObjective:
      'Alan Turing’in 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu ve taklit oyunu fikrini ortaya attığını öğretmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Yapay zekânın gelişimi, birçok bilim insanının önemli çalışmalarıyla ilerledi. Bunlardan biri Alan Turing’dir. Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu ortaya attı. Bu soruyu incelemek için taklit oyunu fikrini geliştirdi. Böylece makinelerin insan benzeri düşünme becerilerinin nasıl değerlendirilebileceği üzerine önemli bir tartışma başlattı.',
    narrationSegments: [
      { id: 's05-1', text: 'Yapay zekânın gelişimi, birçok bilim insanının önemli çalışmalarıyla ilerledi.' },
      { id: 's05-2', text: 'Bunlardan biri Alan Turing’dir.' },
      { id: 's05-3', text: 'Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu ortaya attı.' },
      { id: 's05-4', text: 'Bu soruyu incelemek için taklit oyunu fikrini geliştirdi.' },
      { id: 's05-5', text: 'Böylece makinelerin insan benzeri düşünme becerilerinin nasıl değerlendirilebileceği üzerine önemli bir tartışma başlattı.' },
    ],
    visualTransformation: {
      initialState: 'Solda Alan Turing’in gerçek portresi ve altta 1950 zaman çizelgesi yer alır.',
      action:
        '1950 noktası çizelgede aydınlanır; sağda İnsan ve Bilgisayar karşılıklı belirir, yazılı mesaj balonları taklit oyunu akışını canlandırır.',
      finalState: 'Tarihsel portre, 1950 zaman çizelgesi ve yazılı değerlendirme oyunu tek sahnede birleşir.',
      physicalMovement: 'Zaman çizgisi ilerlemesi ve karşılıklı mesaj balonlarının akışı.',
      educationalMeaning: 'Turing’in katkısı bir kanıt değil, değerlendirme ve iletişim fikridir.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'Alan Turing’dir', visualAction: 'Turing portresi vurgulanır', animationId: 'turing-portrait', learningPurpose: 'Öncüyü tanıma' },
      { id: 'c05-2', phrase: '1950 yılında', visualAction: 'Zaman çizgisinde 1950 noktası yanar', animationId: 'timeline-1950', learningPurpose: 'Tarihsel bağlam' },
      { id: 'c05-3', phrase: 'makinelerin düşünüp düşünemeyeceği', visualAction: 'Soru etiketi ve iki taraf görünür', animationId: 'turing-question', learningPurpose: 'Temel soru' },
      { id: 'c05-4', phrase: 'taklit oyunu fikrini geliştirdi', visualAction: 'İnsan ve bilgisayar arası yazılı iletişim akar', animationId: 'imitation-game', learningPurpose: 'Taklit oyunu' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Alan Turing portresi ve 1950 zaman çizelgesi',
      secondaryVisual: 'Taklit oyunu iletişim simülasyonu',
      cameraBehavior: 'dengeli tarihî odak',
    },
    typography: {
      headline: 'Alan Turing ve 1950',
      labels: ['Alan Turing', '1950', 'Makineler düşünebilir mi?', 'Taklit oyunu'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizgisinde 1950 vurgusu ve karşılıklı mesajlaşma animasyonu',
      supportingAnimations: ['Soru kartı açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: true },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Taklit oyunu kesin kanıt olarak değil değerlendirme fikri olarak sunulur.'],
  },

  // SAHNE 6 – John McCarthy: Yapay Zekâ Adı Nasıl Ortaya Çıktı?
  {
    sceneId: 'john-mccarthy-1956',
    title: 'John McCarthy: Yapay Zekâ Adı Nasıl Ortaya Çıktı?',
    learningObjective:
      'John McCarthy’nin 1956 Dartmouth Konferansı hazırlık sürecinde yapay zekâ terimini ilk kez kullandığını öğretmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Bir diğer önemli isim John McCarthy’dir. McCarthy, 1956 yılında Dartmouth Konferansı’nın hazırlık sürecinde yapay zekâ terimini ilk kez kullandı. Böylece makinelerin zekâya benzer becerilerini inceleyen bu alan, yapay zekâ adıyla anılmaya başladı.',
    narrationSegments: [
      { id: 's06-1', text: 'Bir diğer önemli isim John McCarthy’dir.' },
      { id: 's06-2', text: 'McCarthy, 1956 yılında Dartmouth Konferansı’nın hazırlık sürecinde yapay zekâ terimini ilk kez kullandı.' },
      { id: 's06-3', text: 'Böylece makinelerin zekâya benzer becerilerini inceleyen bu alan, yapay zekâ adıyla anılmaya başladı.' },
    ],
    visualTransformation: {
      initialState: '1950’den 1956’ya ilerleyen zaman çizelgesi ve solda John McCarthy portresi.',
      action:
        'Zaman çizgisi 1956’ya ulaşır, Dartmouth College fotoğrafı belirir ve sağda "Artificial Intelligence → Yapay Zekâ" kavram etiketi açılır.',
      finalState: 'McCarthy portresi, 1956 Dartmouth süreci ve terimin doğuşu bütüncül biçimde görünür.',
      physicalMovement: 'Zaman çizgisi çizimi, konferans kartı ve terim dönüşümü.',
      educationalMeaning: '"Yapay zekâ" terimi 1956’da Dartmouth Konferansı hazırlık sürecinde ortaya çıktı.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'John McCarthy’dir', visualAction: 'McCarthy portresi vurgulanır', animationId: 'mccarthy-portrait', learningPurpose: 'Öncüyü tanıma' },
      { id: 'c06-2', phrase: '1956 yılında', visualAction: 'Zaman çizgisi 1956’ya ilerler', animationId: 'timeline-1956', learningPurpose: 'Tarihsel sıçrama' },
      { id: 'c06-3', phrase: 'Dartmouth Konferansı', visualAction: 'Dartmouth fotoğraf kartı açılır', animationId: 'dartmouth-card', learningPurpose: 'Tarihî bağlam' },
      { id: 'c06-4', phrase: 'yapay zekâ terimini ilk kez kullandı', visualAction: 'Artificial Intelligence → Yapay Zekâ etiketi açılır', animationId: 'ai-term-reveal', learningPurpose: 'Terimin doğuşu' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'John McCarthy portresi ve Dartmouth fotoğrafı',
      secondaryVisual: '1950–1956 zaman çizelgesi ve terim etiketi',
      cameraBehavior: 'yumuşak sağa kayma',
    },
    typography: {
      headline: 'Yapay zekâ adı nasıl ortaya çıktı?',
      labels: ['John McCarthy', '1956', 'Dartmouth Konferansı', 'Artificial Intelligence', 'Yapay Zekâ'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: '1950→1956 çizelge ilerlemesi ve kavram etiketinin belirmesi',
      supportingAnimations: ['Dartmouth görsel açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['whoosh', 'soft-pop'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Fotoğraflarda object-contain / uygun en-boy oranı ve dış başlık kullanılır.'],
  },

  // SAHNE 7 – Fei-Fei Li: Bilgisayarlar Görselleri Nasıl Tanır?
  {
    sceneId: 'fei-fei-li-imagenet',
    title: 'Fei-Fei Li: Bilgisayarlar Görselleri Nasıl Tanır?',
    learningObjective:
      'Fei-Fei Li’nin ImageNet gibi büyük görsel veri kümeleriyle bilgisayarla görme çalışmalarına katkı sağladığını öğretmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Yapay zekânın gelişimine katkı sağlayan bir diğer önemli isim Fei-Fei Li’dir. Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasını sağlayarak bilgisayarların görüntüleri tanımasının önünü açtı. Böylece bilgisayarların farklı görselleri tanıma ve sınıflandırma çalışmalarının gelişmesine önemli katkıda bulundu.',
    narrationSegments: [
      { id: 's07-1', text: 'Yapay zekânın gelişimine katkı sağlayan bir diğer önemli isim Fei-Fei Li’dir.' },
      { id: 's07-2', text: 'Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasını sağlayarak bilgisayarların görüntüleri tanımasının önünü açtı.' },
      { id: 's07-3', text: 'Böylece bilgisayarların farklı görselleri tanıma ve sınıflandırma çalışmalarının gelişmesine önemli katkıda bulundu.' },
    ],
    visualTransformation: {
      initialState: 'Solda Fei-Fei Li portresi ve sağda etiketli veri kartı şablonu bulunur.',
      action:
        'Kedi, köpek, araba, ağaç ve kuş etiketli veri kartları çoğalarak ImageNet veri kümesini oluşturur; bilgisayar sınıflandırma paneline akıp etiketlenir.',
      finalState: 'Veri kümesi ve bilgisayar görüntü tanıma akışı tek kompozisyonda birleşir.',
      physicalMovement: 'Veri kartlarının ızgaraya yayılması ve bilgisayara bağlantı akışı.',
      educationalMeaning: 'ImageNet bir uygulama değil, büyük bir görsel veri kümesidir.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'Fei-Fei Li’dir', visualAction: 'Portre belirir', animationId: 'feifei-portrait', learningPurpose: 'Öncüyü tanıma' },
      { id: 'c07-2', phrase: 'ImageNet gibi büyük görsel veri kümelerinin', visualAction: 'Etiketli veri kartları çoğalır', animationId: 'imagenet-grid', learningPurpose: 'Veri kümesi kavramı' },
      { id: 'c07-3', phrase: 'bilgisayarların görüntüleri tanımasının', visualAction: 'Bilgisayar ekranında sınıflandırma başlar', animationId: 'vision-classify', learningPurpose: 'Görüntü tanıma' },
      { id: 'c07-4', phrase: 'önünü açtı', visualAction: 'Veri kümesi ve bilgisayar bağlantısı tamamlanır', animationId: 'vision-link', learningPurpose: 'Tarihsel katkı' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Fei-Fei Li portresi',
      secondaryVisual: 'ImageNet veri kartları ve sınıflandırma paneli',
      cameraBehavior: 'kontrollü veri odaklı kadraj',
    },
    typography: {
      headline: 'Fei-Fei Li ve ImageNet',
      labels: ['Fei-Fei Li', 'ImageNet', 'Görsel veri kümeleri', 'Görüntü tanıma'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Etiketli görsel veri kartlarının çoğalması ve sınıflandırma bağlantısı',
      supportingAnimations: ['Sıralı kategori etiketleri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: true },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['ImageNet açıkça "Görsel veri kümesi" olarak etiketlenir.'],
  },

  // SAHNE 8 – Her Yapay Zekâ Aracı Her İşi Yapabilir mi?
  {
    sceneId: 'ai-tools-specialization',
    title: 'Her Araç Her İşi Yapabilir mi?',
    learningObjective:
      'Her yapay zekâ aracının her işi yapamayacağını, göreve uygun uzman aracı seçmenin gerekliliğini pekiştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi önemli bir noktayı hatırlayalım: Her yapay zekâ aracı her işi yapamaz. Bazı araçlar metin oluşturmak, bazıları görsel hazırlamak, bazıları ses işlemek veya verileri analiz etmek için geliştirilmiştir. Bu nedenle bir yapay zekâ aracını kullanırken hangi görev için tasarlandığını bilmek gerekir.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Şimdi önemli bir noktayı hatırlayalım: Her yapay zekâ aracı her işi yapamaz.',
      },
      {
        id: 's08-2',
        text: 'Bazı araçlar metin oluşturmak, bazıları görsel hazırlamak, bazıları ses işlemek veya verileri analiz etmek için geliştirilmiştir.',
      },
      {
        id: 's08-3',
        text: 'Bu nedenle bir yapay zekâ aracını kullanırken hangi görev için tasarlandığını bilmek gerekir.',
      },
    ],
    visualTransformation: {
      initialState: 'Beş görev kartı üstte, beş uzman yapay zekâ aracı altta hazır bekler.',
      action:
        'Seslendirme sırasına göre her görev kendi doğru uzman aracına akış çizgisiyle bağlanır; kırmızı çarpı kullanılmadan doğru eşleşme tamamlanır.',
      finalState: 'Beş görev ve beş uzman araç birebir eşleşmiş hâlde görünür.',
      physicalMovement: 'AnimatedFlowLine ile yönlendirme ve hedef kart aktivasyonu.',
      educationalMeaning: 'Doğru sonuç için göreve uygun yapay zekâ aracı seçilmelidir.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'Her yapay zekâ aracı her işi yapamaz', visualAction: 'Araçlar birbirinden ayrışır', animationId: 'split-tools', learningPurpose: 'Kavram yanılgısını önleme' },
      { id: 'c08-2', phrase: 'metin oluşturmak', visualAction: 'Metin görevi metin aracına bağlanır', animationId: 'match-text', learningPurpose: 'Metin eşleşmesi' },
      { id: 'c08-3', phrase: 'görsel hazırlamak', visualAction: 'Görsel görevi görsel aracına bağlanır', animationId: 'match-image', learningPurpose: 'Görsel eşleşmesi' },
      { id: 'c08-4', phrase: 'ses işlemek', visualAction: 'Ses görevi ses aracına bağlanır', animationId: 'match-audio', learningPurpose: 'Ses eşleşmesi' },
      { id: 'c08-5', phrase: 'verileri analiz etmek', visualAction: 'Veri görevi veri aracına bağlanır', animationId: 'match-data', learningPurpose: 'Veri eşleşmesi' },
      { id: 'c08-6', phrase: 'hangi görev için tasarlandığını', visualAction: 'Çeviri ve görev etiketleri vurgulanır', animationId: 'match-summary', learningPurpose: 'Seçim ilkesi' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Görev kartları ve uzman araç satırı',
      secondaryVisual: 'Alt ilke bandı: Göreve uygun araç seç!',
      cameraBehavior: 'dengeli genel görünüm',
    },
    typography: {
      headline: 'Her araç her işi yapar mı?',
      labels: ['Her araç farklı bir görev için geliştirilir.', 'Göreve uygun araç seç!'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Beş görev kartının sırayla kendi uzman aracına bağlanması',
      supportingAnimations: ['Alt ilke bandı açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'soft-pop', 'correct'], ambientMusic: true },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Kırmızı çarpı yerine olumlu yönlendirme çizgileri kullanılır.'],
  },

  // SAHNE 9 – Elektrik Altyapısı ve Ev Aletleri Benzetmesi
  {
    sceneId: 'infrastructure-appliance-analogy',
    title: 'Elektrik Altyapısı ve Ev Aletleri Benzetmesi',
    learningObjective:
      'Günlük hayat benzetmesiyle teknoloji (altyapı) ve araç (uygulama) ayrımını somutlaştırmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bunu günlük hayattan bir örnekle düşünelim. Yapay zekâ teknolojisi, bir şehrin elektrik altyapısına benzer. Elektrik şebekesi, evlerdeki cihazların çalışmasını sağlayan temel sistemdir. Tost makinesi veya elektrikli süpürge ise bu altyapıyı kullanarak belirli bir işi yapan cihazlardır. Yapay zekâda da durum benzerdir: Teknoloji altyapıyı oluşturur, araçlar ise bu altyapıyı kullanarak görevlerini yerine getirir.',
    narrationSegments: [
      { id: 's09-1', text: 'Bunu günlük hayattan bir örnekle düşünelim.' },
      { id: 's09-2', text: 'Yapay zekâ teknolojisi, bir şehrin elektrik altyapısına benzer.' },
      { id: 's09-3', text: 'Elektrik şebekesi, evlerdeki cihazların çalışmasını sağlayan temel sistemdir.' },
      { id: 's09-4', text: 'Tost makinesi veya elektrikli süpürge ise bu altyapıyı kullanarak belirli bir işi yapan cihazlardır.' },
      { id: 's09-5', text: 'Yapay zekâda da durum benzerdir: Teknoloji altyapıyı oluşturur, araçlar ise bu altyapıyı kullanarak görevlerini yerine getirir.' },
    ],
    visualTransformation: {
      initialState: 'Solda şematik elektrik şebekesi ve enerji hattı görünür.',
      action:
        'Enerji akışı şebekeden sağdaki ev aletlerine (tost makinesi ve elektrikli süpürge) ulaşır; altta iki tarafın yapay zekâ karşılıkları eşleşir.',
      finalState: 'Elektrik şebekesi = AI Teknolojisi ve Ev aletleri = AI Araçları karşılaştırması tamamlanır.',
      physicalMovement: 'Hat boyunca ilerleyen enerji nabızları ve cihazların çalışması.',
      educationalMeaning: 'Benzetme, teknoloji ile araç arasındaki farkı somutlaştırır.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'bir şehrin elektrik altyapısına benzer', visualAction: 'Elektrik şebekesi hattı canlanır', animationId: 'grid-activate', learningPurpose: 'Altyapı benzetmesi' },
      { id: 'c09-2', phrase: 'evlerdeki cihazların çalışmasını', visualAction: 'Enerji hattı eve ulaşır', animationId: 'power-flow', learningPurpose: 'Altyapıdan araca bağ' },
      { id: 'c09-3', phrase: 'Tost makinesi', visualAction: 'Tost makinesi kartı çalışır', animationId: 'toaster-on', learningPurpose: 'Somut araç örneği 1' },
      { id: 'c09-4', phrase: 'elektrikli süpürge', visualAction: 'Elektrikli süpürge kartı çalışır', animationId: 'vacuum-on', learningPurpose: 'Somut araç örneği 2' },
      { id: 'c09-5', phrase: 'Teknoloji altyapıyı oluşturur', visualAction: 'Sol alt AI Teknolojisi etiketi açılır', animationId: 'label-ai-tech', learningPurpose: 'Eşleştirme 1' },
      { id: 'c09-6', phrase: 'araçlar ise bu altyapıyı kullanarak', visualAction: 'Sağ alt AI Araçları etiketi açılır', animationId: 'label-ai-tools', learningPurpose: 'Eşleştirme 2' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Sol: Elektrik şebekesi şeması',
      secondaryVisual: 'Sağ: Tost makinesi ve elektrikli süpürge + AI eşleşmesi',
      cameraBehavior: 'iki kutup arası akış',
    },
    typography: {
      headline: 'Elektrik altyapısı ve ev aletleri',
      labels: ['Elektrik altyapısı', 'Ev aletleri', 'Yapay zekâ teknolojisi', 'Yapay zekâ araçları'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Şebekeden ev aletlerine akan enerji ve alttaki AI karşılık etiketleri',
      supportingAnimations: ['Cihaz çalışma vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 35,
    },
    soundDesign: { sfx: ['whoosh', 'soft-pop'], ambientMusic: true },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Benzetmenin açıklayıcı bir örnek olduğu net biçimde belirtilir.'],
  },

  // SAHNE 10 – Şimdi Sen Düşün: Altyapı mı, Araç mı?
  {
    sceneId: 'ai-tools-comparison-activity',
    title: 'Şimdi Sen Düşün: Altyapı mı, Araç mı?',
    learningObjective:
      'Öğrencinin altyapı ve araç kavramlarını pekiştirip bir sonraki bölüme ("Amaca Uygun Yapay Zekâ Aracını Belirleme") bağlanmasını sağlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi öğrendiklerimizi düşünelim. Elektrik şebekesi, ev aletlerinin çalışmasını sağlayan altyapıdır. Tost makinesi ve süpürge ise doğrudan kullandığımız araçlardır. Yapay zekâda da teknoloji altyapıyı, araçlar ise bu altyapıyı kullanan uygulamaları temsil eder. Peki, bir görevimiz olduğunda hangi yapay zekâ aracını seçmeliyiz? Bunun için önce amacımızı belirlememiz gerekir.',
    narrationSegments: [
      { id: 's10-1', text: 'Şimdi öğrendiklerimizi düşünelim.', pauseAfterSec: 4 },
      { id: 's10-2', text: 'Elektrik şebekesi, ev aletlerinin çalışmasını sağlayan altyapıdır.' },
      { id: 's10-3', text: 'Tost makinesi ve süpürge ise doğrudan kullandığımız araçlardır.' },
      { id: 's10-4', text: 'Yapay zekâda da teknoloji altyapıyı, araçlar ise bu altyapıyı kullanan uygulamaları temsil eder.' },
      { id: 's10-5', text: 'Peki, bir görevimiz olduğunda hangi yapay zekâ aracını seçmeliyiz?' },
      { id: 's10-6', text: 'Bunun için önce amacımızı belirlememiz gerekir.' },
    ],
    visualTransformation: {
      initialState: 'Elektrik şebekesi ve ev aletleri kartları ve iki soru altta görünür; 4 sn düşünme sayacı çalışır.',
      action:
        'Düşünme süresi bitince kartlar doğru eşleşmeyle (Altyapı / Araç) tamamlanır ve sonraki bölüm (Bölüm 2 / 5) geçiş bandı yumuşakça açılır.',
      finalState: 'Doğru eşleşme özeti ve "Amaca Uygun Yapay Zekâ Aracını Belirleme" sonraki bölüm kartı.',
      physicalMovement: 'Geri sayım halkası, eşleştirme bağlantıları ve bölüm geçiş kartının açılması.',
      educationalMeaning: 'Kavram pekiştirmesi ve bir sonraki bölüme kesintisiz geçiş.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'Şimdi öğrendiklerimizi düşünelim', visualAction: 'İki kart ve düşünme sayacı görünür', animationId: 'activity-start', learningPurpose: 'Düşünme fırsatı' },
      { id: 'c10-2', phrase: 'Elektrik şebekesi', visualAction: 'Sol kart Altyapı olarak eşleşir', animationId: 'answer-infra', learningPurpose: 'Altyapı onayı' },
      { id: 'c10-3', phrase: 'Tost makinesi ve süpürge', visualAction: 'Sağ kart Araç olarak eşleşir', animationId: 'answer-tool', learningPurpose: 'Araç onayı' },
      { id: 'c10-4', phrase: 'teknoloji altyapıyı', visualAction: 'Sol kart AI teknolojisine bağlanır', animationId: 'link-tech', learningPurpose: 'Transfer' },
      { id: 'c10-5', phrase: 'araçlar ise bu altyapıyı kullanan uygulamaları', visualAction: 'Sağ kart AI araçlarına bağlanır', animationId: 'link-tools', learningPurpose: 'Transfer' },
      { id: 'c10-6', phrase: 'hangi yapay zekâ aracını seçmeliyiz', visualAction: 'Yeni merak sorusu açılır', animationId: 'next-question', learningPurpose: 'Bölüm 2 kancası' },
      { id: 'c10-7', phrase: 'önce amacımızı belirlememiz gerekir', visualAction: 'Sonraki bölüm kartı görünür', animationId: 'next-chapter-banner', learningPurpose: 'Süreklilik' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İki karşılaştırma kartı ve düşünme sayacı',
      secondaryVisual: 'Sonraki bölüm geçiş bandı',
      cameraBehavior: 'sakin kapanış ve ileri yönlendirme',
    },
    typography: {
      headline: 'Şimdi sen düşün!',
      labels: [
        'Elektrik şebekesi = Altyapı',
        'Ev aletleri = Araçlar',
        'Peki, hangi yapay zekâ aracını seçmeliyiz?',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '4 sn düşünme sayacı, eşleştirme onayı ve Bölüm 2/5 geçiş kartı',
      supportingAnimations: ['Soru vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 35,
    },
    soundDesign: { sfx: ['tick', 'correct', 'whoosh'], ambientMusic: true },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Eşleştirme cevapları 4 sn düşünme süresi bitmeden açılmaz; kapanış ifadesi yoktur.'],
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

const scenes: PreviewSceneDefinition[] = YAPAY_ZEKA_ARACLARI_VE_GELISIMI_PLANS.map((plan, idx) => ({
  id: plan.sceneId,
  order: idx + 1,
  title: plan.title,
  subtitle: plan.learningObjective,
  learningObjective: plan.learningObjective,
  curriculumOutcome: 'BTY.6.5.2 — Yapay zekâ araç ve teknolojileri ile çalışabilme.',
  phase:
    idx === 0
      ? 'merak-uyandirma'
      : idx === 9
        ? 'dusunme-ve-degerlendirme'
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

export const chapter: PreviewChapterDefinition = {
  id: 'yapay-zeka-araclari-ve-gelisimi',
  order: 1,
  sectionId: 3381,
  title: 'Yapay Zekâ Araçları ve Gelişimi',
  sceneIds: [
    'ai-tools-opening-question',
    'ai-tools-definition',
    'ai-technology-vs-tool',
    'ai-system-development',
    'alan-turing-1950',
    'john-mccarthy-1956',
    'fei-fei-li-imagenet',
    'ai-tools-specialization',
    'infrastructure-appliance-analogy',
    'ai-tools-comparison-activity',
  ],
};

export const yapayZekaAraclariVeGelisimiProject: PreviewLessonProject = {
  id: 'preview-yapay-zeka-araclari-ve-gelisimi',
  slug: YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâ Araçları ve Gelişimi',
  sourceRoute: `https://www.derstakip.net${YAPAY_ZEKA_ARACLARI_VE_GELISIMI_TOPIC_ROUTE}`,
  outcomes: [
    'BTY.6.5.2.a: Yapay zekâ araçlarının ne olduğunu, hangi görevler için geliştirildiğini ve yapay zekâ teknolojisi ile arasındaki farkı açıklar.',
    'Alan Turing, John McCarthy ve Fei-Fei Li’nin yapay zekâ gelişimine katkılarını tanır.',
  ],
  chapters: [chapter],
  scenes,
};
