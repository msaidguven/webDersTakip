import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewSceneDefinition,
  SceneTransitionType,
} from '../types';

export const PROMPT_YAZIMI_SLUG =
  'yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi';

export const PROMPT_YAZIMI_TOPIC_ROUTE =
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

export const PROMPT_YAZIMI_PLANS: SceneVisualPlan[] = [
  // SAHNE 1 – Araç Seçiminden Kullanıma
  {
    sceneId: 'prompt-01-arac-seciminden-kullanima',
    title: 'Araç Seçiminden Kullanıma',
    learningObjective:
      'Önceki bölümle bağlantı kurarak öğrenciyi yeni alt konuya hazırlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Bir önceki bölümde yapacağımız işe uygun yapay zekâ aracını seçmeyi öğrendik. Peki, doğru aracı seçtikten sonra istediğimiz sonucu nasıl elde edeceğiz? Bunun için önce araca ne söylememiz gerektiğini öğrenmeliyiz.',
    narrationSegments: [
      {
        id: 'p01-1',
        text: 'Bir önceki bölümde yapacağımız işe uygun yapay zekâ aracını seçmeyi öğrendik.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p01-2',
        text: 'Peki, doğru aracı seçtikten sonra istediğimiz sonucu nasıl elde edeceğiz?',
        pauseAfterSec: 0.5,
      },
      {
        id: 'p01-3',
        text: 'Bunun için önce araca ne söylememiz gerektiğini öğrenmeliyiz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState:
        'Solda metin, görsel ve ses yapay zekâ araçları net biçimde görünür.',
      action:
        'İşaretçi görsel üretim aracını seçer; araç büyüyerek merkeze yerleşir ve yanında boş komut kutusu açılır.',
      finalState:
        'Komut alanında yanıp sönen imleçle araç kullanım aşamasına geçilir.',
      physicalMovement:
        'İmleç hareketi, seçilen aracın odak büyümesi ve komut kutusu açılımı.',
      educationalMeaning:
        'Doğru aracı seçmenin ardından araca ne istediğimizi anlatmamız gerekir.',
    },
    cueBeats: [
      {
        id: 'cp01-1',
        phrase: 'uygun yapay zekâ aracını seçmeyi',
        visualAction: 'Araç simgeleri belirir ve görsel üretim aracı vurgulanır',
        animationId: 'tool-select',
        learningPurpose: 'Önceki bölümle köprü',
      },
      {
        id: 'cp01-2',
        phrase: 'istediğimiz sonucu nasıl elde edeceğiz',
        visualAction: 'Seçilen araç yanında boş komut alanı açılır',
        animationId: 'prompt-box-open',
        learningPurpose: 'Merak ve geçiş',
      },
      {
        id: 'cp01-3',
        phrase: 'ne söylememiz gerektiğini',
        visualAction: 'Komut alanında yanıp sönen imleç belirir',
        animationId: 'cursor-blink',
        learningPurpose: 'Komut kavramına hazırlık',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Üç yapay zekâ aracı ve seçilen görsel üretim aracı',
      secondaryVisual: 'Boş komut kutusu',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Doğru aracı seçtik. Şimdi kullanalım!',
      labels: ['Doğru aracı seçtik.', 'Şimdi onu kullanalım!'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Araç seçimi, odak büyümesi ve komut kutusu açılımı',
      supportingAnimations: ['İmleç hareketi ve yanıp sönen yazı çizgisi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Komut kutusu ve imleç yüksek kontrastlıdır'],
  },

  // SAHNE 2 – Girdi ve Çıktı Nedir?
  {
    sceneId: 'prompt-02-girdi-ve-cikti',
    title: 'Girdi ve Çıktı Nedir?',
    learningObjective:
      'Girdi ve çıktı kavramlarını somut bir örnekle öğretmek.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ araçları, kullanıcıdan aldıkları girdilere göre çıktı üretir. Girdi; araca verdiğimiz komut, metin, görsel veya ses verisidir. Yapay zekâ bu girdiyi işler ve bize bir sonuç sunar. İşte bu sonuca çıktı denir. Yani girdi bizim verdiğimiz, çıktı ise aracın ürettiğidir.',
    narrationSegments: [
      {
        id: 'p02-1',
        text: 'Yapay zekâ araçları, kullanıcıdan aldıkları girdilere göre çıktı üretir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p02-2',
        text: 'Girdi; araca verdiğimiz komut, metin, görsel veya ses verisidir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p02-3',
        text: 'Yapay zekâ bu girdiyi işler ve bize bir sonuç sunar.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p02-4',
        text: 'İşte bu sonuca çıktı denir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p02-5',
        text: 'Yani girdi bizim verdiğimiz, çıktı ise aracın ürettiğidir.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Solda öğrenci ve komut kartı, ortada yapay zekâ işlem merkezi.',
      action:
        'Dört girdi türü sırayla belirir; veri akışı merkeze gider ve sağda uzay manzarası çıktısı oluşur.',
      finalState: 'Girdi bizim verdiğimiz, çıktı aracın ürettiği etiketleri vurgulanır.',
      physicalMovement: 'Veri akış çizgisi, işlem darbesi ve çıktı tarama açılımı.',
      educationalMeaning: 'Girdi ve çıktı ayrımı net biçimde kavranır.',
    },
    cueBeats: [
      {
        id: 'cp02-1',
        phrase: 'girdilere göre çıktı üretir',
        visualAction: 'Girdi kartından çıktı alanına akış çizgisi başlar',
        animationId: 'flow-start',
        learningPurpose: 'Girdi-çıktı ilişkisi',
      },
      {
        id: 'cp02-2',
        phrase: 'komut, metin, görsel veya ses',
        visualAction: 'Dört girdi türü simgesi sırayla açılır',
        animationId: 'input-types',
        learningPurpose: 'Girdi çeşitleri',
      },
      {
        id: 'cp02-3',
        phrase: 'bu girdiyi işler',
        visualAction: 'Yapay zekâ merkezinde işlem halkası canlanır',
        animationId: 'ai-process',
        learningPurpose: 'İşleme aşaması',
      },
      {
        id: 'cp02-4',
        phrase: 'sonuca çıktı denir',
        visualAction: 'Sağda uzay manzarası çıktısı taranarak belirir',
        animationId: 'output-reveal',
        learningPurpose: 'Çıktı tanımı',
      },
      {
        id: 'cp02-5',
        phrase: 'girdi bizim verdiğimiz',
        visualAction: 'Girdi etiketi vurgulanır',
        animationId: 'label-input',
        learningPurpose: 'Özet vurgu 1',
      },
      {
        id: 'cp02-6',
        phrase: 'çıktı ise aracın ürettiğidir',
        visualAction: 'Çıktı etiketi vurgulanır',
        animationId: 'label-output',
        learningPurpose: 'Özet vurgu 2',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Girdi → Yapay Zekâ → Çıktı akış diyagramı',
      secondaryVisual: 'Uzay manzarası odak penceresi',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Girdi ve Çıktı Nedir?',
      labels: ['GİRDİ', 'Yapay Zekâ', 'ÇIKTI', 'Araca verilen veri', 'Aracın ürettiği sonuç'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Üç aşamalı veri akışı ve uzay manzarası tarama açılımı',
      supportingAnimations: ['Girdi türü rozetleri ve etiket vurguları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Her aşama açık renk ve kalın kenarlıkla ayrılır'],
  },

  // SAHNE 3 – Girdi Ne Kadar İyiyse Çıktı da O Kadar İşe Yarar
  {
    sceneId: 'prompt-03-girdi-isleme-sureci',
    title: 'Girdi Kalitesi ve Çıktı Niteliği',
    learningObjective:
      'Girdi kalitesi ile çıktı niteliği arasındaki ilişkiyi anlatmak.',
    archetype: 'before-after',
    narrationScript:
      'Burada önemli bir ayrıntı var. Yapay zekâdan aldığımız sonuç, verdiğimiz girdinin niteliğiyle yakından ilişkilidir. Ne istediğimizi açıkça anlatırsak aracın amacımıza uygun bir sonuç üretmesine yardımcı oluruz. Belirsiz ifadeler ise beklediğimizden farklı sonuçlara yol açabilir.',
    narrationSegments: [
      { id: 'p03-1', text: 'Burada önemli bir ayrıntı var.', pauseAfterSec: 0.3 },
      {
        id: 'p03-2',
        text: 'Yapay zekâdan aldığımız sonuç, verdiğimiz girdinin niteliğiyle yakından ilişkilidir.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p03-3',
        text: 'Ne istediğimizi açıkça anlatırsak aracın amacımıza uygun bir sonuç üretmesine yardımcı oluruz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p03-4',
        text: 'Belirsiz ifadeler ise beklediğimizden farklı sonuçlara yol açabilir.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'İki paralel girdi kanalı ekranda yer alır.',
      action:
        'Her iki komut aynı anda işlenir; net komut yeşil vurguyla amaca uygun sonuç, belirsiz komut soru işaretli farklı sonuç üretir.',
      finalState: 'Çıktının niteliğinin girdiye göre değiştiği net biçimde görünür.',
      physicalMovement: 'Paralel akış çizgileri ve sonuç karşılaştırması.',
      educationalMeaning: 'Açık ve ayrıntılı girdi daha kullanışlı çıktı üretir.',
    },
    cueBeats: [
      {
        id: 'cp03-1',
        phrase: 'verdiğimiz girdinin niteliğiyle',
        visualAction: 'Belirsiz ve net komut kutuları belirginleşir',
        animationId: 'boxes-show',
        learningPurpose: 'Karşılaştırma kurulumu',
      },
      {
        id: 'cp03-2',
        phrase: 'açıkça anlatırsak',
        visualAction: 'Net komut yeşil vurgu kazanır ve çıktısı oluşur',
        animationId: 'clear-highlight',
        learningPurpose: 'Olumlu örnek',
      },
      {
        id: 'cp03-3',
        phrase: 'Belirsiz ifadeler',
        visualAction: 'Soldaki sonuçta soru işareti belirir',
        animationId: 'vague-question',
        learningPurpose: 'Sorun tespiti',
      },
      {
        id: 'cp03-4',
        phrase: 'farklı sonuçlara yol açabilir',
        visualAction: 'İki görsel arasındaki fark vurgulanır',
        animationId: 'compare-badge',
        learningPurpose: 'Ana çıkarım',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Belirsiz ve net girdi karşılaştırma panelleri',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Girdi Ne Kadar İyiyse Çıktı da O Kadar İşe Yarar',
      labels: ['Belirsiz girdi', 'Net girdi', 'Çıktının niteliği değişir.'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Paralel veri akışı ve sonuç karşılaştırma dönüşümü',
      supportingAnimations: ['Renk vurgusu ve soru işareti belirme'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Renk dışında metin ve simgeyle de ayrım yapılır'],
  },

  // SAHNE 4 – Komut (Prompt) Nedir?
  {
    sceneId: 'prompt-04-prompt-kavrami',
    title: 'Komut (Prompt) Nedir?',
    learningObjective: 'Prompt kavramının doğru tanımını öğretmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Yapay zekâ aracına istediğimiz sonucu üretmesi için verdiğimiz yönlendirme metnine komut, yani prompt denir. İyi bir komut açık, net ve tanımlayıcı olmalıdır. Böylece yapay zekâdan ne istediğimizi daha kolay anlatabiliriz.',
    narrationSegments: [
      {
        id: 'p04-1',
        text: 'Yapay zekâ aracına istediğimiz sonucu üretmesi için verdiğimiz yönlendirme metnine komut, yani prompt denir.',
        pauseAfterSec: 0.5,
      },
      {
        id: 'p04-2',
        text: 'İyi bir komut açık, net ve tanımlayıcı olmalıdır.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p04-3',
        text: 'Böylece yapay zekâdan ne istediğimizi daha kolay anlatabiliriz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Odaklanmış boş yapay zekâ arayüzü.',
      action:
        'Yönlendirme metni satır satır yazılır; PROMPT etiketi ve üç temel özellik sırayla vurgulanır.',
      finalState: 'Açık, Net ve Tanımlayıcı rozetleri komut kutusuyla bağlanır.',
      physicalMovement: 'Daktilo yazım animasyonu, rozet açılımı ve akış bağlantısı.',
      educationalMeaning: 'Prompt tanımı ve üç temel özelliği öğrenilir.',
    },
    cueBeats: [
      {
        id: 'cp04-1',
        phrase: 'yönlendirme metnine',
        visualAction: 'Komut kutusu ve yazım alanı odaklanır',
        animationId: 'prompt-focus',
        learningPurpose: 'Kavram odağı',
      },
      {
        id: 'cp04-2',
        phrase: 'komut, yani prompt denir',
        visualAction: 'KOMUT (PROMPT) başlık rozeti belirir',
        animationId: 'prompt-badge',
        learningPurpose: 'Terim tanımı',
      },
      {
        id: 'cp04-3',
        phrase: 'açık, net ve tanımlayıcı',
        visualAction: 'Üç özellik kartı sırayla vurgulanır',
        animationId: 'three-traits',
        learningPurpose: 'Temel nitelikler',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Yakın plan komut (prompt) yazım penceresi',
      secondaryVisual: 'Açık / Net / Tanımlayıcı özellik rozetleri',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Komut (Prompt) Nedir?',
      labels: ['KOMUT (PROMPT)', 'Açık', 'Net', 'Tanımlayıcı'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Yakın plan daktilo yazımı ve rozet eşleşmesi',
      supportingAnimations: ['İlerleyen bağlantı çizgisi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Büyük punto ve net kontrast'],
  },

  // SAHNE 5 – Belirsiz Komut: Şehir Çiz
  {
    sceneId: 'prompt-05-belirsiz-komut',
    title: 'Belirsiz Komut: Şehir Çiz',
    learningObjective:
      'Belirsiz komutun neden yetersiz olabileceğini göstermek.',
    archetype: 'interface-simulation',
    narrationScript:
      "Örneğin bir görsel üretim aracına sadece 'Şehir çiz' yazdığımızı düşünelim. Yapay zekâ bir şehir görseli oluşturabilir. Ancak yüksek binalar mı istiyoruz, tarihi yapılar mı? Hangi renkleri kullanmalı? Bunları belirtmediğimiz için ortaya çıkan görsel tam olarak hayal ettiğimiz gibi olmayabilir.",
    narrationSegments: [
      {
        id: 'p05-1',
        text: "Örneğin bir görsel üretim aracına sadece 'Şehir çiz' yazdığımızı düşünelim.",
        pauseAfterSec: 0.3,
      },
      {
        id: 'p05-2',
        text: 'Yapay zekâ bir şehir görseli oluşturabilir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p05-3',
        text: 'Ancak yüksek binalar mı istiyoruz, tarihi yapılar mı?',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p05-4',
        text: 'Hangi renkleri kullanmalı?',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p05-5',
        text: 'Bunları belirtmediğimiz için ortaya çıkan görsel tam olarak hayal ettiğimiz gibi olmayabilir.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Görsel üretim aracı arayüzü ve boş komut kutusu.',
      action:
        'Kullanıcı "Şehir çiz." yazar; genel bir şehir görseli taranarak belirir ve eksik kalan üç soru etiketi açılır.',
      finalState: 'Görselin üzerinde belirsizlik rozeti belirir.',
      physicalMovement: 'Yazım animasyonu, tarama açılımı ve soru kartları.',
      educationalMeaning: 'Ayrıntı verilmezse çıktı genel kalır.',
    },
    cueBeats: [
      {
        id: 'cp05-1',
        phrase: "'Şehir çiz' yazdığımızı",
        visualAction: 'Komut kutusuna Şehir çiz yazılır',
        animationId: 'type-vague',
        learningPurpose: 'Örnek girdi',
      },
      {
        id: 'cp05-2',
        phrase: 'bir şehir görseli oluşturabilir',
        visualAction: 'Genel şehir görseli taranarak ortaya çıkar',
        animationId: 'city-generic',
        learningPurpose: 'Genel çıktı',
      },
      {
        id: 'cp05-3',
        phrase: 'yüksek binalar mı',
        visualAction: 'Yüksek binalar soru rozeti belirir',
        animationId: 'q-highrise',
        learningPurpose: 'Eksik ayrıntı 1',
      },
      {
        id: 'cp05-4',
        phrase: 'tarihi yapılar mı',
        visualAction: 'Tarihi yapılar soru rozeti belirir',
        animationId: 'q-historic',
        learningPurpose: 'Eksik ayrıntı 2',
      },
      {
        id: 'cp05-5',
        phrase: 'Hangi renkleri kullanmalı',
        visualAction: 'Renk paleti soru rozeti belirir',
        animationId: 'q-colors',
        learningPurpose: 'Eksik ayrıntı 3',
      },
      {
        id: 'cp05-6',
        phrase: 'hayal ettiğimiz gibi olmayabilir',
        visualAction: 'Belirsizlik etiketi vurgulanır',
        animationId: 'badge-uncertain',
        learningPurpose: 'Çıkarım',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Görsel üretim arayüzü ve genel şehir tuvali',
      secondaryVisual: 'Eksik ayrıntı soruları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Belirsiz Komut: Şehir Çiz',
      labels: ['Şehir çiz.', 'Ama nasıl bir şehir?', 'Yüksek bina?', 'Tarihi yapı?', 'Renkler?'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'Arayüzde komut yazımı ve taramalı şehir üretimi',
      supportingAnimations: ['Üç belirsizlik sorusunun sırayla açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Genel şehir kötü değil, sadece belirsiz olarak sunulur'],
  },

  // SAHNE 6 – Net Komut: Geleceğin Şehri
  {
    sceneId: 'prompt-06-net-komut',
    title: 'Net Komut: Geleceğin Şehri',
    learningObjective:
      'Aynı isteğin daha ayrıntılı komutla nasıl geliştirilebileceğini göstermek.',
    archetype: 'before-after',
    narrationScript:
      "Şimdi komutumuzu geliştirelim. 'Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et' diyelim. Bu kez nasıl bir şehir istediğimizi daha açık anlatmış olduk. Yüksek binaları, uçan araçları ve renkleri belirttik. Böylece yapay zekâya istediğimiz görsel hakkında daha fazla bilgi verdik.",
    narrationSegments: [
      { id: 'p06-1', text: 'Şimdi komutumuzu geliştirelim.', pauseAfterSec: 0.3 },
      {
        id: 'p06-2',
        text: 'Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et diyelim.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p06-3',
        text: 'Bu kez nasıl bir şehir istediğimizi daha açık anlatmış olduk.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p06-4',
        text: 'Yüksek binaları, uçan araçları ve renkleri belirttik.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p06-5',
        text: 'Böylece yapay zekâya istediğimiz görsel hakkında daha fazla bilgi verdik.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Solda önceki genel şehir ve komut kutusu.',
      action:
        'Yeni ayrıntılı komut yazılır; sağda yüksek binalar, uçan araçlar ve parlak renkler sırayla sahneye eklenir.',
      finalState: 'Girdi ile çıktı arasındaki üç bağlantı vurgulanır.',
      physicalMovement:
        'Binaların yükselmesi, uçan araçların hareketi ve gökyüzü renk dönüşümü.',
      educationalMeaning: 'Ayrıntılı komut hedefe uygun çıktı üretir.',
    },
    cueBeats: [
      {
        id: 'cp06-1',
        phrase: 'komutumuzu geliştirelim',
        visualAction: 'Yeni komut alanı açılır ve yazım başlar',
        animationId: 'upgrade-prompt',
        learningPurpose: 'Dönüşüm başlangıcı',
      },
      {
        id: 'cp06-2',
        phrase: 'yüksek binalar',
        visualAction: 'Gelecek şehrinin yüksek binaları yükselir',
        animationId: 'add-towers',
        learningPurpose: 'Unsur 1',
      },
      {
        id: 'cp06-3',
        phrase: 'uçan araçlarla',
        visualAction: 'Uçan araçlar hareket ederek sahneye girer',
        animationId: 'add-vehicles',
        learningPurpose: 'Unsur 2',
      },
      {
        id: 'cp06-4',
        phrase: 'parlak renklerde',
        visualAction: 'Gökyüzü ve binalar parlak renklere bürünür',
        animationId: 'add-colors',
        learningPurpose: 'Unsur 3',
      },
      {
        id: 'cp06-5',
        phrase: 'daha fazla bilgi verdik',
        visualAction: 'Girdi ve çıktı bağlantısı vurgulanır',
        animationId: 'link-complete',
        learningPurpose: 'Sonuç bağı',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Önce-sonra şehir karşılaştırması',
      secondaryVisual: 'Vurgulu ayrıntılı komut kutusu',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Net Komut: Geleceğin Şehri',
      labels: ['Gelecekteki şehir', 'Yüksek binalar', 'Uçan araçlar', 'Parlak renkler'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Yüksek binaların yükselmesi, uçan araçlar ve renk geçişi',
      supportingAnimations: ['Komut içi unsur vurguları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Önceki ve yeni şehir yan yana net görünür'],
  },

  // SAHNE 7 – İyi Bir Komutun Bileşenleri
  {
    sceneId: 'prompt-07-komutun-bilesenleri',
    title: 'İyi Bir Komutun Bileşenleri',
    learningObjective:
      'İyi bir komutta konunun, istenen biçimin, tonun ve sınırlamaların belirtilmesi gerektiğini öğretmek.',
    archetype: 'data-visualization',
    narrationScript:
      'İyi bir komut hazırlarken birkaç noktaya dikkat etmeliyiz. Öncelikle konunun ne olduğunu belirtmeliyiz. Ardından istediğimiz biçimi, kullanılması gereken özellikleri ve tonu açıklamalıyız. Ayrıca varsa sınırlamalarımızı da söylemeliyiz. Böylece komutumuz daha anlaşılır ve amacımıza uygun hâle gelir.',
    narrationSegments: [
      {
        id: 'p07-1',
        text: 'İyi bir komut hazırlarken birkaç noktaya dikkat etmeliyiz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p07-2',
        text: 'Öncelikle konunun ne olduğunu belirtmeliyiz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p07-3',
        text: 'Ardından istediğimiz biçimi, kullanılması gereken özellikleri ve tonu açıklamalıyız.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p07-4',
        text: 'Ayrıca varsa sınırlamalarımızı da söylemeliyiz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p07-5',
        text: 'Böylece komutumuz daha anlaşılır ve amacımıza uygun hâle gelir.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Üstte gelecekteki şehir komut cümlesi parçalara ayrılmaya hazır.',
      action:
        'Dört ana bileşen kartı (Konu, İstenen biçim, Ton, Sınırlamalar) sırayla açılır ve renkli bağlantılarla birleşir.',
      finalState: 'Örnek komutun bileşenleri ve genel sınırlama/çelişkisizlik uyarısı görünür.',
      physicalMovement: 'Komut ayrıştırma çizgileri ve kart birleşme hareketi.',
      educationalMeaning: 'İyi bir komutun dört temel yapı taşı kavranır.',
    },
    cueBeats: [
      {
        id: 'cp07-1',
        phrase: 'konunun ne olduğunu',
        visualAction: 'Konu kartı açılır',
        animationId: 'part-topic',
        learningPurpose: 'Bileşen 1',
      },
      {
        id: 'cp07-2',
        phrase: 'istediğimiz biçimi',
        visualAction: 'İstenen biçim kartı belirir',
        animationId: 'part-format',
        learningPurpose: 'Bileşen 2',
      },
      {
        id: 'cp07-3',
        phrase: 'özellikleri ve tonu',
        visualAction: 'Görsel özellik ve ton kartı belirir',
        animationId: 'part-tone',
        learningPurpose: 'Bileşen 3',
      },
      {
        id: 'cp07-4',
        phrase: 'sınırlamalarımızı',
        visualAction: 'Sınırlamalar kartı görünür',
        animationId: 'part-limits',
        learningPurpose: 'Bileşen 4',
      },
      {
        id: 'cp07-5',
        phrase: 'daha anlaşılır',
        visualAction: 'Dört kart bütünlüklü komut çerçevesinde birleşir',
        animationId: 'parts-merge',
        learningPurpose: 'Bütünlük',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Örnek komut ve dört bileşen kartı',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'İyi Bir Komutun Bileşenleri',
      labels: ['Konu', 'İstenen biçim', 'Ton', 'Sınırlamalar'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Komutun parçalara ayrılması ve 4 kartla eşleşmesi',
      supportingAnimations: ['Renkli bağlantı çizgileri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Ton ve sınırlamalar kaynak dışına çıkılmadan genel kavram olarak verilir'],
  },

  // SAHNE 8 – Örnek Komut: Uzay Araştırma Üssü
  {
    sceneId: 'prompt-08-uzay-ussu-uygulamasi',
    title: 'Örnek Komut: Uzay Araştırma Üssü',
    learningObjective:
      'Kaynakta verilen örnek komutun bileşenlerini somut olarak incelemek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Şimdi daha ayrıntılı bir komut örneğine bakalım. Halkalı bir gezegenin yüzeyinde duran cam fanuslu bir araştırma üssünü, mor ve turuncu gökyüzü ışıkları altında detaylı olarak çizmesini istiyoruz. Bu komutta yalnızca uzay resmi demiyoruz. Gezegenin nasıl olduğunu, üssün nerede bulunduğunu, yapısını ve kullanılacak renkleri açıklıyoruz. Böylece istediğimiz sahneyi çok daha iyi tarif etmiş oluyoruz.',
    narrationSegments: [
      {
        id: 'p08-1',
        text: 'Şimdi daha ayrıntılı bir komut örneğine bakalım.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p08-2',
        text: 'Halkalı bir gezegenin yüzeyinde duran cam fanuslu bir araştırma üssünü, mor ve turuncu gökyüzü ışıkları altında detaylı olarak çizmesini istiyoruz.',
        pauseAfterSec: 0.5,
      },
      {
        id: 'p08-3',
        text: 'Bu komutta yalnızca uzay resmi demiyoruz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p08-4',
        text: 'Gezegenin nasıl olduğunu, üssün nerede bulunduğunu, yapısını ve kullanılacak renkleri açıklıyoruz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p08-5',
        text: 'Böylece istediğimiz sahneyi çok daha iyi tarif etmiş oluyoruz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Solda komut kutusu, sağda karanlık uzay odak penceresi.',
      action:
        'Komut yazılırken halkalı gezegen, araştırma üssü, cam fanus ve mor-turuncu ışıklar sırayla tuvalde oluşur.',
      finalState: 'Dört etiketle birleşmiş tam uzay sahnesi görünür.',
      physicalMovement:
        'Gezegenin oluşumu, üssün yüzeye yerleşmesi, cam fanusun kapanması ve atmosfer ışığı değişimi.',
      educationalMeaning: 'Ayrıntılı tarif her katmanın netleşmesini sağlar.',
    },
    cueBeats: [
      {
        id: 'cp08-1',
        phrase: 'ayrıntılı bir komut örneğine',
        visualAction: 'Komut kutusu açılır ve yazım başlar',
        animationId: 'space-prompt-open',
        learningPurpose: 'Uygulama başlangıcı',
      },
      {
        id: 'cp08-2',
        phrase: 'Halkalı bir gezegenin',
        visualAction: 'Halkalı gezegen uzay penceresinde belirir',
        animationId: 'ringed-planet',
        learningPurpose: 'Öge 1',
      },
      {
        id: 'cp08-3',
        phrase: 'araştırma üssünü',
        visualAction: 'Araştırma üssü gezegen yüzeyine yerleşir',
        animationId: 'research-base',
        learningPurpose: 'Öge 2',
      },
      {
        id: 'cp08-4',
        phrase: 'cam fanuslu',
        visualAction: 'Saydam cam fanus üssün üzerine kapanır',
        animationId: 'glass-dome',
        learningPurpose: 'Öge 3',
      },
      {
        id: 'cp08-5',
        phrase: 'mor ve turuncu',
        visualAction: 'Gökyüzü ışıkları mor ve turuncuya dönüşür',
        animationId: 'atmosphere-lights',
        learningPurpose: 'Öge 4',
      },
      {
        id: 'cp08-6',
        phrase: 'daha iyi tarif etmiş oluyoruz',
        visualAction: 'Tüm sahne ve dört etiket birleşerek vurgulanır',
        animationId: 'space-complete',
        learningPurpose: 'Bütünleşme',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Karanlık uzay odak penceresinde katmanlı üs sahnesi',
      secondaryVisual: 'Ayrıntılı komut kutusu ve 4 etiket',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Örnek Komut: Uzay Araştırma Üssü',
      labels: ['Halkalı gezegen', 'Araştırma üssü', 'Cam fanus', 'Mor ve turuncu ışıklar'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Uzay araştırma üssünün 4 katmanda oluşması',
      supportingAnimations: ['Daktilo komut metni ve etiket vurguları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-pop', 'tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Koyu pencere yalnızca fiziksel uzay manzarası içindir'],
  },

  // SAHNE 9 – İlk Çıktı Her Zaman Sonuç Değildir
  {
    sceneId: 'prompt-09-ilk-cikti',
    title: 'İlk Çıktı Her Zaman Sonuç Değildir',
    learningObjective:
      'İlk üretilen sonucun son hâl olmak zorunda olmadığını öğretmek.',
    archetype: 'process-flow',
    narrationScript:
      'Peki, yapay zekâ ilk denemede tam istediğimiz sonucu üretmezse ne yapmalıyız? Hemen vazgeçmemize gerek yok. Önce ortaya çıkan sonucu inceleyebilir, ardından eksik veya değiştirmek istediğimiz bölümleri yeni komutlarla düzeltebiliriz.',
    narrationSegments: [
      {
        id: 'p09-1',
        text: 'Peki, yapay zekâ ilk denemede tam istediğimiz sonucu üretmezse ne yapmalıyız?',
        pauseAfterSec: 0.4,
      },
      { id: 'p09-2', text: 'Hemen vazgeçmemize gerek yok.', pauseAfterSec: 0.3 },
      {
        id: 'p09-3',
        text: 'Önce ortaya çıkan sonucu inceleyebilir, ardından eksik veya değiştirmek istediğimiz bölümleri yeni komutlarla düzeltebiliriz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'İlk çıktı kartı ekranda görünür.',
      action:
        'Büyüteç görsel üzerinde tarama yapar; ardından düzeltme komutu kutusu açılır.',
      finalState: 'İlk çıktı → İncele → Geliştir döngüsü netleşir.',
      physicalMovement: 'Büyüteç taraması ve yeni komut kutusu açılımı.',
      educationalMeaning: 'Çıktıyı silmek yerine inceleyip geliştiririz.',
    },
    cueBeats: [
      {
        id: 'cp09-1',
        phrase: 'ilk denemede',
        visualAction: 'İlk çıktı kartı vurgulanır',
        animationId: 'first-output',
        learningPurpose: 'Başlangıç noktası',
      },
      {
        id: 'cp09-2',
        phrase: 'Hemen vazgeçmemize gerek yok',
        visualAction: 'İlk çıktı ekranda korunur ve devam rozeti belirir',
        animationId: 'keep-output',
        learningPurpose: 'Tutum mesajı',
      },
      {
        id: 'cp09-3',
        phrase: 'sonucu inceleyebilir',
        visualAction: 'Büyüteç görsel üzerinde hareket eder',
        animationId: 'magnifier-scan',
        learningPurpose: 'İnceleme adımı',
      },
      {
        id: 'cp09-4',
        phrase: 'yeni komutlarla düzeltebiliriz',
        visualAction: 'Düzeltme komutu kutusu açılır',
        animationId: 'refine-box',
        learningPurpose: 'Geliştirme adımı',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İlk çıktı → İncele → Geliştir akışı',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'İlk Çıktı Her Zaman Sonuç Değildir',
      labels: ['İlk çıktı', 'İncele', 'Geliştir'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Büyüteç inceleme hareketi ve düzeltme kutusu açılımı',
      supportingAnimations: ['Aşamalı akış oku'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['İlk çıktı silinmeden görünür kalır'],
  },

  // SAHNE 10 – Aşamalı Geliştirme: Metni Yarıya İndir
  {
    sceneId: 'prompt-10-asamali-gelistirme',
    title: 'Aşamalı Geliştirme: Metni Yarıya İndir',
    learningObjective:
      'Aşamalı düzeltme komutlarının nasıl kullanılacağını göstermek.',
    archetype: 'before-after',
    narrationScript:
      "Örneğin yapay zekâdan uzun bir metin aldığımızı düşünelim. Bu metni daha kısa istiyorsak yeni bir komut verebiliriz: 'Metni yarıya indir.' Yapay zekâ bu yönlendirmeye göre metni yeniden düzenler. Böylece tek bir komutla yetinmek yerine, istediğimiz sonuca ulaşana kadar çıktıyı aşamalı olarak geliştirebiliriz.",
    narrationSegments: [
      {
        id: 'p10-1',
        text: 'Örneğin yapay zekâdan uzun bir metin aldığımızı düşünelim.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p10-2',
        text: 'Bu metni daha kısa istiyorsak yeni bir komut verebiliriz.',
        pauseAfterSec: 0.3,
      },
      { id: 'p10-3', text: "'Metni yarıya indir.'", pauseAfterSec: 0.5 },
      {
        id: 'p10-4',
        text: 'Yapay zekâ bu yönlendirmeye göre metni yeniden düzenler.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p10-5',
        text: 'Böylece tek bir komutla yetinmek yerine, istediğimiz sonuca ulaşana kadar çıktıyı aşamalı olarak geliştirebiliriz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: '6 satırlık okunabilir gerçek Türkçe metin görünür.',
      action:
        '"Metni yarıya indir." komutu yazılır; fazla satırlar kayarak çıkar ve kalan 3 satır düzenli biçimde yeniden yerleşir.',
      finalState: 'İlk çıktı ve geliştirilmiş kısa çıktı arasında gelişim oku belirir.',
      physicalMovement:
        'Satırların kayarak silinmesi ve kalan metnin yeniden düzenlenmesi.',
      educationalMeaning: 'Aşamalı komutlar çıktıyı istediğimiz biçime getirir.',
    },
    cueBeats: [
      {
        id: 'cp10-1',
        phrase: 'uzun bir metin aldığımızı',
        visualAction: '6 satırlık ilk çıktı görünür',
        animationId: 'long-text',
        learningPurpose: 'Başlangıç çıktısı',
      },
      {
        id: 'cp10-2',
        phrase: 'yeni bir komut verebiliriz',
        visualAction: 'Düzeltme komut kutusu açılır',
        animationId: 'refine-prompt-open',
        learningPurpose: 'İkinci adım',
      },
      {
        id: 'cp10-3',
        phrase: 'Metni yarıya indir',
        visualAction: 'Komut yazılır',
        animationId: 'type-shorten',
        learningPurpose: 'Düzeltme komutu',
      },
      {
        id: 'cp10-4',
        phrase: 'yeniden düzenler',
        visualAction: 'Satırların yarısı kayarak çıkar, kalan metin yerleşir',
        animationId: 'lines-reflow',
        learningPurpose: 'Görsel dönüşüm',
      },
      {
        id: 'cp10-5',
        phrase: 'aşamalı olarak geliştirebiliriz',
        visualAction: 'İlk ve geliştirilmiş çıktı arasında gelişim oku belirir',
        animationId: 'arrow-growth',
        learningPurpose: 'Genelleme',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Gerçek okunabilir metin düzenleme animasyonu',
      secondaryVisual: 'Düzeltme komutu kutusu',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Aşamalı Geliştirme: Metni Yarıya İndir',
      labels: ['İlk çıktı', 'Metni yarıya indir.', 'Geliştirilmiş çıktı'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Metin satırlarının kayarak kısalması ve yeniden yerleşmesi',
      supportingAnimations: ['Gelişim oku ve komut yazımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Sahte gri çubuk yerine gerçek okunabilir Türkçe cümleler kullanılır'],
  },

  // SAHNE 11 – Komut Yazarken Kişisel Verileri Koruyalım
  {
    sceneId: 'prompt-11-guvenli-komut',
    title: 'Komut Yazarken Kişisel Verileri Koruyalım',
    learningObjective:
      'Yapay zekâ komutlarına kişisel veri eklenmemesi gerektiğini öğretmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Komut hazırlarken güvenliğimizi de düşünmeliyiz. Yapay zekâ araçlarına yazdığımız yönlendirmelere kişisel verilerimizi eklememeliyiz. Özel bilgilerimizi korumak, yapay zekâ araçlarını bilinçli kullanmanın önemli bir parçasıdır.',
    narrationSegments: [
      {
        id: 'p11-1',
        text: 'Komut hazırlarken güvenliğimizi de düşünmeliyiz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p11-2',
        text: 'Yapay zekâ araçlarına yazdığımız yönlendirmelere kişisel verilerimizi eklememeliyiz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p11-3',
        text: 'Özel bilgilerimizi korumak, yapay zekâ araçlarını bilinçli kullanmanın önemli bir parçasıdır.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'Komut yazma alanı ve yanında soyut kişisel veri kartı.',
      action:
        'Kişisel veri kartı komut alanına yaklaşırken kilit belirir ve kart güvenli biçimde geri çekilir.',
      finalState: 'Komut alanında yalnızca gerekli, kişisel olmayan bilgiler kalır.',
      physicalMovement: 'Kişisel veri kartının geri çekilmesi ve kilit kapanması.',
      educationalMeaning: 'Gizliliği korumak için kişisel veri paylaşılmaz.',
    },
    cueBeats: [
      {
        id: 'cp11-1',
        phrase: 'güvenliğimizi de düşünmeliyiz',
        visualAction: 'Kilit simgesi ve güvenlik kalkanı belirir',
        animationId: 'shield-appear',
        learningPurpose: 'Güvenlik odağı',
      },
      {
        id: 'cp11-2',
        phrase: 'kişisel verilerimizi eklememeliyiz',
        visualAction: 'Kişisel veri kartı komut alanından geri çekilir',
        animationId: 'card-reject',
        learningPurpose: 'Temel kural',
      },
      {
        id: 'cp11-3',
        phrase: 'özel bilgilerimizi korumak',
        visualAction: 'Kilit kapanır ve güvenli komut onaylanır',
        animationId: 'lock-secure',
        learningPurpose: 'Bilinçli kullanım',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Komut alanı ve geri çekilen kişisel veri kartı',
      secondaryVisual: 'Güvenlik kilidi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Komut Yazarken Kişisel Verileri Koruyalım',
      labels: ['Kişisel veri ekleme!', 'Gizliliğini koru.', 'Gerekli bilgileri paylaş.'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Kişisel veri kartının geri çekilmesi ve kilidin kapanması',
      supportingAnimations: ['Çelişkiden kaçınma / gizlilik uyarısı rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Gerçek isim, adres, telefon veya kimlik numarası asla gösterilmez'],
  },

  // SAHNE 12 – Yapay Zekâ ile Yaratıcı Görseller
  {
    sceneId: 'prompt-12-yaratici-gorsel',
    title: 'Yapay Zekâ ile Yaratıcı Görseller',
    learningObjective:
      'Kaynakta belirtilen yaratıcı görsel örneklerini göstermek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Yapay zekâ araçlarıyla yalnızca gerçekçi görüntüler değil, hayal gücümüzü yansıtan fantastik görseller de oluşturabiliriz. Örneğin bir robotun rüya gördüğü anı veya doğada yaşayan fantastik bir tavşanı hayal edip yapay zekâdan bu sahneleri oluşturmasını isteyebiliriz.',
    narrationSegments: [
      {
        id: 'p12-1',
        text: 'Yapay zekâ araçlarıyla yalnızca gerçekçi görüntüler değil, hayal gücümüzü yansıtan fantastik görseller de oluşturabiliriz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p12-2',
        text: 'Örneğin bir robotun rüya gördüğü anı veya doğada yaşayan fantastik bir tavşanı hayal edip yapay zekâdan bu sahneleri oluşturmasını isteyebiliriz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'İki bağımsız yaratıcı görsel penceresi.',
      action:
        'Birinci pencerede robot ve renkli rüya balonu, ikinci pencerede doğa ortamı ve fantastik tavşan canlanır.',
      finalState: 'Hayal et. Tarif et. Üret. etiketiyle iki fantastik sahne tamamlanır.',
      physicalMovement: 'Rüya balonunun büyümesi ve fantastik ışıkların parlaması.',
      educationalMeaning: 'Hayal gücümüzü ayrıntılı komutlarla görselleştirebiliriz.',
    },
    cueBeats: [
      {
        id: 'cp12-1',
        phrase: 'fantastik görseller',
        visualAction: 'Renkli yaratıcı çerçeveler canlanır',
        animationId: 'frames-glow',
        learningPurpose: 'Yaratıcılık odağı',
      },
      {
        id: 'cp12-2',
        phrase: 'bir robotun rüya gördüğü anı',
        visualAction: 'Robot ve rüya balonu belirir',
        animationId: 'robot-dream',
        learningPurpose: 'Örnek 1',
      },
      {
        id: 'cp12-3',
        phrase: 'fantastik bir tavşanı',
        visualAction: 'Doğa ortamında fantastik tavşan sahnesi oluşur',
        animationId: 'fantasy-rabbit',
        learningPurpose: 'Örnek 2',
      },
      {
        id: 'cp12-4',
        phrase: 'bu sahneleri oluşturmasını',
        visualAction: 'Hayal et. Tarif et. Üret. bandı belirir',
        animationId: 'tagline-reveal',
        learningPurpose: 'Özet',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İki bağımsız fantastik görsel penceresi',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Yapay Zekâ ile Yaratıcı Görseller',
      labels: ['Bir robotun rüyası', 'Doğada fantastik bir tavşan', 'Hayal et. Tarif et. Üret.'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'İki yaratıcı sahnenin aşamalı oluşumu',
      supportingAnimations: ['Rüya balonu ve doğa parıltıları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki sahne birbirinden ayrı pencerelerde net biçimde gösterilir'],
  },

  // SAHNE 13 – Yaratıcı Sürecin Sahibi Kim?
  {
    sceneId: 'prompt-13-insanin-rolu',
    title: 'Yaratıcı Sürecin Sahibi Kim?',
    learningObjective:
      'Yapay zekânın destekleyici bir araç, insanın ise yaratıcı sürecin asıl yöneticisi olduğunu öğretmek.',
    archetype: 'process-flow',
    narrationScript:
      'Burada unutmamamız gereken çok önemli bir nokta var. Yapay zekâ bizim yerimize hikâyenin asıl fikrini oluşturan kişi değildir. Örneğin robotun rüya gördüğü bir hikâyeyi tasarlayan biziz. Yapay zekâ ise bu fikri görselleştirmemize yardımcı olur. Karakterleri, olay akışını ve ana fikri tasarlayan, karar veren ve süreci yöneten yine insandır.',
    narrationSegments: [
      {
        id: 'p13-1',
        text: 'Burada unutmamamız gereken çok önemli bir nokta var.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p13-2',
        text: 'Yapay zekâ bizim yerimize hikâyenin asıl fikrini oluşturan kişi değildir.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p13-3',
        text: 'Örneğin robotun rüya gördüğü bir hikâyeyi tasarlayan biziz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p13-4',
        text: 'Yapay zekâ ise bu fikri görselleştirmemize yardımcı olur.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p13-5',
        text: 'Karakterleri, olay akışını ve ana fikri tasarlayan, karar veren ve süreci yöneten yine insandır.',
        pauseAfterSec: 0.3,
      },
    ],
    visualTransformation: {
      initialState: 'İnsan (karar merkezi) üst/ana konumda, yapay zekâ alt/yardımcı konumda.',
      action:
        'Öğrenci hikâye defterinde fikri oluşturur, komut olarak gönderir, yapay zekâ görselleştirir ve öğrenci son onayı verir.',
      finalState: 'Yaratıcı sürecin sahibi sensin! mesajı vurgulanır.',
      physicalMovement: 'Fikir akış oku, görsel dönüşüm ve onay mührü.',
      educationalMeaning: 'Asıl yaratıcı ve karar verici insandır.',
    },
    cueBeats: [
      {
        id: 'cp13-1',
        phrase: 'önemli bir nokta',
        visualAction: 'İnsan ve yapay zekâ hiyerarşik konumu belirginleşir',
        animationId: 'hierarchy-show',
        learningPurpose: 'Temel çerçeve',
      },
      {
        id: 'cp13-2',
        phrase: 'asıl fikrini oluşturan kişi değildir',
        visualAction: 'Yapay zekâ yardımcı araç rozetiyle konumlanır',
        animationId: 'ai-support-role',
        learningPurpose: 'Doğru rol',
      },
      {
        id: 'cp13-3',
        phrase: 'hikâyeyi tasarlayan biziz',
        visualAction: 'Öğrencinin hikâye defterindeki fikir kartı açılır',
        animationId: 'student-notebook',
        learningPurpose: 'İnsan katkısı',
      },
      {
        id: 'cp13-4',
        phrase: 'görselleştirmemize yardımcı olur',
        visualAction: 'Fikir yapay zekâya gider ve görsel olarak döner',
        animationId: 'ai-visualize',
        learningPurpose: 'Destek rolü',
      },
      {
        id: 'cp13-5',
        phrase: 'süreci yöneten yine insandır',
        visualAction: 'Öğrenci onay rozeti ve ana mesaj vurgulanır',
        animationId: 'human-approves',
        learningPurpose: 'Ana öğretim mesajı',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İnsan merkezli yaratıcı süreç diyagramı',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Yaratıcı Sürecin Sahibi Kim?',
      labels: ['Fikir: İnsan', 'Destek: Yapay zekâ', 'Yaratıcı sürecin sahibi sensin!'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Hiyerarşik fikir → komut → görsel → onay akışı',
      supportingAnimations: ['Karar rozeti ve onay animasyonu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['İnsan ve yapay zekâ eşit düzlemde değil, lider-destekçi düzenindedir'],
  },

  // SAHNE 14 – Dene: Kendi Uzay Manzaranı Tasarla
  {
    sceneId: 'prompt-14-dene-ve-gecis',
    title: 'Dene: Kendi Uzay Manzaranı Tasarla',
    learningObjective:
      'Öğrencinin öğrendiği komut yazma ilkelerini kendi üretimine aktarmasını sağlamak ve sonraki alt konuya geçiş hazırlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi sıra sende! Bir yapay zekâ görsel üreticisine verilmek üzere fantastik bir uzay manzarası tarif et. Konuyu belirle, kullanmak istediğin nesneleri seç ve renkleri ayrıntılı olarak açıkla. Unutma, iyi bir komut açık ve anlaşılır olmalıdır. Üstelik yaratıcılığın ve verdiğin kararlar sana aittir. Bir sonraki bölümde ise yapay zekâ araçlarından aldığımız sonuçları nasıl değerlendireceğimizi ve karşılaşabileceğimiz yanılgıları öğreneceğiz.',
    narrationSegments: [
      { id: 'p14-1', text: 'Şimdi sıra sende!', pauseAfterSec: 0.5 },
      {
        id: 'p14-2',
        text: 'Bir yapay zekâ görsel üreticisine verilmek üzere fantastik bir uzay manzarası tarif et.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p14-3',
        text: 'Konuyu belirle, kullanmak istediğin nesneleri seç ve renkleri ayrıntılı olarak açıkla.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p14-4',
        text: 'Unutma, iyi bir komut açık ve anlaşılır olmalıdır.',
        pauseAfterSec: 0.3,
      },
      {
        id: 'p14-5',
        text: 'Üstelik yaratıcılığın ve verdiğin kararlar sana aittir.',
        pauseAfterSec: 0.4,
      },
      {
        id: 'p14-6',
        text: 'Bir sonraki bölümde ise yapay zekâ araçlarından aldığımız sonuçları nasıl değerlendireceğimizi ve karşılaşabileceğimiz yanılgıları öğreneceğiz.',
        pauseAfterSec: 0.2,
      },
    ],
    visualTransformation: {
      initialState: 'DENE! başlığı ve boş uzay manzarası tuvali.',
      action:
        'Gezegen, uzay gemisi, yıldızlar ve renk paleti sırayla komut satırına ve uzay tuvaline eklenir.',
      finalState: 'Sonraki bölüm başlığı yumuşak geçişle görünür.',
      physicalMovement:
        'Unsurların uzay tuvaline yerleşmesi ve sonraki bölüm bandının açılması.',
      educationalMeaning: 'Öğrenci komut yazma ilkelerini kendi tasarımında kullanır.',
    },
    cueBeats: [
      {
        id: 'cp14-1',
        phrase: 'Şimdi sıra sende',
        visualAction: 'DENE! başlık rozeti belirir',
        animationId: 'try-badge',
        learningPurpose: 'Etkinlik başlangıcı',
      },
      {
        id: 'cp14-2',
        phrase: 'fantastik bir uzay manzarası',
        visualAction: 'Boş uzay tuvali odaklanır',
        animationId: 'space-canvas',
        learningPurpose: 'Görev alanı',
      },
      {
        id: 'cp14-3',
        phrase: 'Konuyu belirle',
        visualAction: 'Gezegen unsuru tuvale eklenir',
        animationId: 'add-planet',
        learningPurpose: 'Adım 1',
      },
      {
        id: 'cp14-4',
        phrase: 'nesneleri seç',
        visualAction: 'Uzay gemisi ve yıldızlar eklenir',
        animationId: 'add-ship-stars',
        learningPurpose: 'Adım 2',
      },
      {
        id: 'cp14-5',
        phrase: 'renkleri ayrıntılı olarak açıkla',
        visualAction: 'Renk paleti canlanır ve tuvali renklendirir',
        animationId: 'add-palette',
        learningPurpose: 'Adım 3',
      },
      {
        id: 'cp14-6',
        phrase: 'açık ve anlaşılır',
        visualAction: 'Komut satırı netleşir',
        animationId: 'prompt-line-ready',
        learningPurpose: 'İlke hatırlatması',
      },
      {
        id: 'cp14-7',
        phrase: 'yaratıcılığın ve verdiğin kararlar sana aittir',
        visualAction: 'Öğrenci sahneyi yöneten rozet vurgulanır',
        animationId: 'student-owns',
        learningPurpose: 'Ana mesaj',
      },
      {
        id: 'cp14-8',
        phrase: 'Bir sonraki bölümde',
        visualAction: 'Sonraki bölüm geçiş bandı açılır',
        animationId: 'next-chapter',
        learningPurpose: 'Bölüm köprüsü',
      },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Etkileşimli uzay manzarası tasarım tuvali',
      secondaryVisual: 'Seçilebilir unsurlar ve sonraki bölüm bandı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Dene: Kendi Uzay Manzaranı Tasarla',
      labels: [
        'DENE!',
        'Konuyu belirt.',
        'Nesneleri ekle.',
        'Renkleri açıkla.',
        'Hayal gücünü kullan!',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Gezegen, uzay gemisi, yıldızlar ve renk paleti yerleşimi',
      supportingAnimations: ['Sonraki bölüm geçiş bandı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Gereksiz kapanış veya abonelik çağrısı yoktur'],
  },
];

function mapTransition(t: string): SceneTransitionType {
  switch (t) {
    case 'slide-left':
      return 'slide-left';
    case 'scale-morph':
      return 'scale-morph';
    case 'iris-reveal':
      return 'iris-reveal';
    case 'fade':
      return 'fade';
    default:
      return 'crossfade';
  }
}

const scenes: PreviewSceneDefinition[] = PROMPT_YAZIMI_PLANS.map((plan, idx) => ({
  id: plan.sceneId,
  order: idx + 1,
  title: plan.title,
  subtitle: plan.learningObjective,
  learningObjective: plan.learningObjective,
  curriculumOutcome:
    'BTY.6.5.2 — Yapay zekâ araçlarını etkili komutlarla kullanabilme.',
  phase:
    idx === 0
      ? 'merak-uyandirma'
      : idx === 13
        ? 'dusunme-ve-degerlendirme'
        : 'konu-anlatimi',
  durationSec: plan.motionDesign.estimatedDurationSec,
  transition: mapTransition(plan.transitionToNextScene),
  visualDescription: plan.visualTransformation.action,
  visualElements: [
    {
      id: `${plan.sceneId}-primary`,
      label: plan.visualLayers.primaryVisual,
      role: 'hero',
    },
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
  backgroundGradient:
    'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
  badgeLabel: `${String(idx + 1).padStart(2, '0')} • ${plan.title}`,
}));

export const chapter: PreviewChapterDefinition = {
  id: 'yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi',
  order: 3,
  sectionId: 3383,
  title: 'Yapay Zekâ Araçlarını Kullanma ve Komut (Prompt) Yazımı',
  sceneIds: [
    'prompt-01-arac-seciminden-kullanima',
    'prompt-02-girdi-ve-cikti',
    'prompt-03-girdi-isleme-sureci',
    'prompt-04-prompt-kavrami',
    'prompt-05-belirsiz-komut',
    'prompt-06-net-komut',
    'prompt-07-komutun-bilesenleri',
    'prompt-08-uzay-ussu-uygulamasi',
    'prompt-09-ilk-cikti',
    'prompt-10-asamali-gelistirme',
    'prompt-11-guvenli-komut',
    'prompt-12-yaratici-gorsel',
    'prompt-13-insanin-rolu',
    'prompt-14-dene-ve-gecis',
  ],
};

export const yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject: PreviewLessonProject =
  {
    id: 'preview-yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi',
    slug: PROMPT_YAZIMI_SLUG,
    gradeLabel: '6. Sınıf',
    subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
    unitLabel: 'Yapay Zekâ',
    topicTitle: 'Yapay Zekâ Araçlarını Kullanma ve Komut (Prompt) Yazımı',
    sourceRoute: `https://www.derstakip.net${PROMPT_YAZIMI_TOPIC_ROUTE}`,
    outcomes: [
      'Yapay zekâ araçlarının girdi-çıktı mantığını açıklar ve etkili komut (prompt) yazar.',
      'İlk çıktıyı aşamalı komutlarla geliştirir, kişisel verilerini korur ve yaratıcı süreçte insanın rolünü kavrar.',
    ],
    chapters: [chapter],
    scenes,
  };
