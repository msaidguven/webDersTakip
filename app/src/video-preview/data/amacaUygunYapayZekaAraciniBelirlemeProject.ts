import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewSceneDefinition,
  SceneTransitionType,
} from '../types';

export const AMACA_UYGUN_YAPAY_ZEKA_SLUG = 'amaca-uygun-yapay-zeka-aracini-belirleme';

export const AMACA_UYGUN_YAPAY_ZEKA_TOPIC_ROUTE =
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

export const AMACA_UYGUN_YAPAY_ZEKA_PLANS: SceneVisualPlan[] = [
  // SAHNE 01 – Önceki Bölümden Yeni Bir Soruna
  {
    sceneId: 'ai-tool-selection-01',
    title: 'Her İş İçin Aynı Araç mı?',
    learningObjective:
      'Önceki bölümle bağlantı kurarak her yapay zekâ aracının aynı işi yapmadığını ve ihtiyacımıza göre seçim yapmamız gerektiğini fark ettirmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir önceki bölümde yapay zekâ araçlarının nasıl geliştiğini ve farklı alanlarda kullanıldığını gördük. Peki, bir işi yaparken hangi yapay zekâ aracını seçmeliyiz? Çünkü her araç aynı işi yapmaz.',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir önceki bölümde yapay zekâ araçlarının nasıl geliştiğini ve farklı alanlarda kullanıldığını gördük.',
        pauseAfterSec: 0.5,
      },
      {
        id: 's01-2',
        text: 'Peki, bir işi yaparken hangi yapay zekâ aracını seçmeliyiz?',
        pauseAfterSec: 0.4,
      },
      {
        id: 's01-3',
        text: 'Çünkü her araç aynı işi yapmaz.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Dijital araç kutusu ve öğrenci karar ekranı açık temada net görünür.',
      action: 'Araç kutusundan metin, resim, ses ve veri simgeleri çıkarak farklı görev alanlarına ayrılır.',
      finalState: 'Her iş için aynı aracın kullanılamayacağı sorusu ve 4 farklı araç yönü belirginleşir.',
      physicalMovement: 'Kutu kapağının açılması, simgelerin dışa dağılması ve görev kartlarına bağlanması.',
      educationalMeaning: 'Doğru sonuç için ihtiyaca uygun araç seçilmelidir.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'Bir önceki bölümde', visualAction: 'Araç kutusu açılır', animationId: 'toolbox-open', learningPurpose: 'Bağlantı' },
      { id: 'c01-2', phrase: 'farklı alanlarda kullanıldığını', visualAction: 'Metin, resim, ses ve veri simgeleri belirir', animationId: 'icons-emerge', learningPurpose: 'Çeşitlilik' },
      { id: 'c01-3', phrase: 'hangi yapay zekâ aracını seçmeliyiz', visualAction: 'Öğrencinin önünde seçim sorusu açılır', animationId: 'question-pop', learningPurpose: 'Merak' },
      { id: 'c01-4', phrase: 'her araç aynı işi yapmaz', visualAction: 'Simgeler farklı görev kutularına ayrılır', animationId: 'icons-split', learningPurpose: 'Ana fikir' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Dijital araç kutusu ve dört görev simgesi',
      secondaryVisual: 'Öğrenci seçim rozeti',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Her İş İçin Aynı Araç mı?',
      labels: ['Her iş için aynı araç mı?', 'İhtiyacımıza göre seçim yapmalıyız.'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Araç kutusundan çıkan simgelerin görev kutularına ayrışması',
      supportingAnimations: ['Öğrenci seçim balonunun belirmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: { sfx: ['soft-pop', 'whoosh'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Yüksek kontrastlı açık kartlar ve 18px+ etiketler'],
  },

  // SAHNE 02 – Yapay Zekâ Araçlarının Görevleri
  {
    sceneId: 'ai-tool-selection-02',
    title: 'Farklı Görevler, Farklı Araçlar',
    learningObjective:
      'Yapay zekâ araçlarının kullanım amaçlarına göre ses, öneri, metin, görsel, çeviri, seslendirme, müzik ve veri analizi gibi türlere ayrıldığını kavramak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Yapay zekâ araçları, kullanım amaçlarına göre farklı türlere ayrılır. Konuşmak, içerik keşfetmek, yazı yazmak, resim oluşturmak veya verileri incelemek için farklı araçlardan yararlanırız.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Yapay zekâ araçları, kullanım amaçlarına göre farklı türlere ayrılır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's02-2',
        text: 'Konuşmak, içerik keşfetmek, yazı yazmak, resim oluşturmak veya verileri incelemek için farklı araçlardan yararlanırız.',
        pauseAfterSec: 0.4,
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde yapay zekâ çekirdek düğümü yer alır.',
      action: 'Sekiz bağlantı çizgisi dışa doğru çizilir ve sekiz araç türü düğümü sırayla belirginleşir.',
      finalState: 'Tüm yapay zekâ araç ailesi dengeli radyal bir harita olarak görünür.',
      physicalMovement: 'Radyal SVG hatlarının çizilmesi ve düğümlerin vurgulanması.',
      educationalMeaning: 'Araçlar kullanım amaçlarına göre 8 ana türde gruplanır.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: 'farklı türlere ayrılır', visualAction: 'Merkezden 8 kola ayrılan ağ açılır', animationId: 'radial-expand', learningPurpose: 'Sınıflandırma' },
      { id: 'c02-2', phrase: 'Konuşmak', visualAction: 'Sesli asistan düğümü vurgulanır', animationId: 'node-voice', learningPurpose: 'Ses' },
      { id: 'c02-3', phrase: 'içerik keşfetmek', visualAction: 'Öneri düğümü vurgulanır', animationId: 'node-rec', learningPurpose: 'Öneri' },
      { id: 'c02-4', phrase: 'yazı yazmak', visualAction: 'Metin düğümü vurgulanır', animationId: 'node-text', learningPurpose: 'Metin' },
      { id: 'c02-5', phrase: 'resim oluşturmak', visualAction: 'Görsel düğümü vurgulanır', animationId: 'node-image', learningPurpose: 'Görsel' },
      { id: 'c02-6', phrase: 'verileri incelemek', visualAction: 'Veri analizi düğümü vurgulanır', animationId: 'node-data', learningPurpose: 'Veri analizi' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: '8 kollu radyal yapay zekâ araç ağı',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Farklı Görevler, Farklı Araçlar',
      labels: ['Ses', 'Öneri', 'Metin', 'Görsel', 'Çeviri', 'Seslendirme', 'Müzik', 'Veri analizi'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: '8 kolun merkezden dışa çizilmesi ve kelime bazlı düğüm vurgusu',
      supportingAnimations: ['Ağ çizgilerinde ilerleyen sinyal noktaları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Metinler çizgilerin üzerine binmeden kutu içinde konumlandırılır'],
  },

  // SAHNE 03 – Sesli Asistanlar ve Öneri Sistemleri
  {
    sceneId: 'ai-tool-selection-03',
    title: 'Sesli Asistanlar ve Öneri Sistemleri',
    learningObjective:
      'Sesli asistanların konuşma komutlarını yerine getirmesini ve öneri sistemlerinin geçmiş tercihlerden yeni içerik önermesini ayırt etmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Sesli asistanlar, konuşarak verdiğimiz komutları algılar ve yerine getirir. Örneğin bir sesli asistandan alarm kurmasını isteyebiliriz. Öneri sistemleri ise izlediğimiz veya dinlediğimiz içeriklerden yola çıkarak bize yeni içerikler önerir.',
    narrationSegments: [
      {
        id: 's03-1',
        text: 'Sesli asistanlar, konuşarak verdiğimiz komutları algılar ve yerine getirir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's03-2',
        text: 'Örneğin bir sesli asistandan alarm kurmasını isteyebiliriz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's03-3',
        text: 'Öneri sistemleri ise izlediğimiz veya dinlediğimiz içeriklerden yola çıkarak bize yeni içerikler önerir.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Sol panelde sesli asistan, sağ panelde öneri sistemi hazır konumda görünür.',
      action: 'Solda ses dalgaları mikrofona gidip 07:30 alarmını kurar; sağda geçmiş dinleme kartları analiz edilip yeni öneriler kayar.',
      finalState: 'İki farklı yapay zekâ aracı yan yana somut sonuçlarıyla karşılaştırılır.',
      physicalMovement: 'Ses çubuğu titreşimi, alarm anahtarının açılması ve öneri kartlarının sırayla kayması.',
      educationalMeaning: 'Sesli asistan komut uygular, öneri sistemi tercihe göre içerik sunar.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'konuşarak verdiğimiz komutları', visualAction: 'Mikrofon çevresinde ses dalgaları oluşur', animationId: 'voice-waves', learningPurpose: 'Ses algılama' },
      { id: 'c03-2', phrase: 'alarm kurmasını', visualAction: '07:30 alarmı etkinleşir', animationId: 'alarm-set', learningPurpose: 'Somut örnek' },
      { id: 'c03-3', phrase: 'izlediğimiz veya dinlediğimiz içeriklerden', visualAction: 'Geçmiş içerik kartları bir araya gelir', animationId: 'history-cards', learningPurpose: 'Tercih analizi' },
      { id: 'c03-4', phrase: 'yeni içerikler önerir', visualAction: 'Yeni öneri kartları ekranda belirir', animationId: 'new-recs', learningPurpose: 'Öneri çıktısı' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İki bölmeli canlı uygulama arayüzü',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Sesli Asistanlar ve Öneri Sistemleri',
      labels: ['Sesli asistan', 'Konuşarak komut ver', 'Öneri sistemi', 'Tercihlere göre önerir'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Solda alarm kurulumu, sağda öneri akışı',
      supportingAnimations: ['Ses dalgası genlik animasyonu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['İki sütun dengeli genişlikte ve 18px+ metinlerle hazırlanır'],
  },

  // SAHNE 04 – Metin Üreticiler
  {
    sceneId: 'ai-tool-selection-04',
    title: 'Metin Üreticiler',
    learningObjective:
      'Metin üreticilerin yazı yazma, uzun metinleri özetleme ve yeni fikir geliştirme amaçlarıyla kullanıldığını öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Metin üreticiler, yazı yazmak, uzun metinleri özetlemek ve yeni fikirler geliştirmek için kullanılır. Örneğin bir konu hakkında bilgilendirici bir paragraf hazırlamak istediğimizde metin üreticilerden destek alabiliriz.',
    narrationSegments: [
      {
        id: 's04-1',
        text: 'Metin üreticiler, yazı yazmak, uzun metinleri özetlemek ve yeni fikirler geliştirmek için kullanılır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's04-2',
        text: 'Örneğin bir konu hakkında bilgilendirici bir paragraf hazırlamak istediğimizde metin üreticilerden destek alabiliriz.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Açık belge ekranında başlık ve yazma alanı yer alır.',
      action: 'Gerçek metin satırları daktilo efektiyle yazılır, özet kartına kısalır ve ardından fikir baloncukları belirir.',
      finalState: 'Üç işlev etiketi (Yazı yazma, Özet çıkarma, Fikir geliştirme) tamamlanmış belge altında birleşir.',
      physicalMovement: 'Canlı metin yazımı, belge sıkışıp özete dönüşme ve fikir balonlarının açılması.',
      educationalMeaning: 'Metin üreticiler yazılı içerik oluşturma, özetleme ve fikir üretmede kullanılır.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: 'yazı yazmak', visualAction: 'Belgeye okunabilir satırlar yazılır', animationId: 'doc-type', learningPurpose: 'Yazı yazma' },
      { id: 'c04-2', phrase: 'özetlemek', visualAction: 'Uzun paragraf kısa özet kartına dönüşür', animationId: 'doc-summary', learningPurpose: 'Özetleme' },
      { id: 'c04-3', phrase: 'yeni fikirler geliştirmek', visualAction: 'Üç fikir baloncuğu açılır', animationId: 'idea-bubbles', learningPurpose: 'Fikir geliştirme' },
      { id: 'c04-4', phrase: 'bilgilendirici bir paragraf', visualAction: 'Düzenli paragraf vurgulanır', animationId: 'doc-highlight', learningPurpose: 'Örnek kullanım' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Canlı metin belgesi editörü',
      secondaryVisual: '3 işlev etiketi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Metin Üreticiler',
      labels: ['Metin üreticiler', 'Yazı yazma', 'Özet çıkarma', 'Fikir geliştirme'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'TypewriterText ile yazı yazımı ve özet dönüşümü',
      supportingAnimations: ['Fikir baloncuklarının sıralı açılışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: false },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Sahte metin çubuğu yerine gerçek okunabilir Türkçe metin kullanılır'],
  },

  // SAHNE 05 – Görsel Üreticiler
  {
    sceneId: 'ai-tool-selection-05',
    title: 'Görsel Üreticiler',
    learningObjective:
      'Görsel üreticilerin yazılı tarifleri aşamalı olarak dijital görsellere dönüştürdüğünü kavramak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Görsel üreticiler, yazıyla tarif ettiğimiz fikirleri dijital resimlere dönüştürür. Örneğin yeşil ağaçların ve bir nehrin bulunduğu doğa manzarasını tarif ettiğimizde yapay zekâ bu tarife uygun bir görsel oluşturabilir.',
    narrationSegments: [
      {
        id: 's05-1',
        text: 'Görsel üreticiler, yazıyla tarif ettiğimiz fikirleri dijital resimlere dönüştürür.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's05-2',
        text: 'Örneğin yeşil ağaçların ve bir nehrin bulunduğu doğa manzarasını tarif ettiğimizde yapay zekâ bu tarife uygun bir görsel oluşturabilir.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Solda yazılı tarif kartı, sağda boş dijital tuval görünür.',
      action: 'Tarif yazılır; sağdaki tuvalde katman katman gökyüzü, dağlar, yeşil ağaçlar ve nehir belirir.',
      finalState: 'Yazılı tarifin tamamlanmış dijital bir doğa manzarasına dönüştüğü gösterilir.',
      physicalMovement: 'Tarif daktilosu, akış oku ve katmanlı görsel oluşum.',
      educationalMeaning: 'Görsel üreticiler metin tarifinden dijital resim üretir.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'yazıyla tarif ettiğimiz fikirleri', visualAction: 'Tarif kartında metin yazılır', animationId: 'prompt-type', learningPurpose: 'Metin girişi' },
      { id: 'c05-2', phrase: 'dijital resimlere dönüştürür', visualAction: 'Tuvalde gökyüzü ve dağ katmanı belirir', animationId: 'canvas-base', learningPurpose: 'Dönüşüm başlangıcı' },
      { id: 'c05-3', phrase: 'yeşil ağaçların', visualAction: 'Ağaç katmanı tuvale eklenir', animationId: 'canvas-trees', learningPurpose: 'Ayrıntı ekleme' },
      { id: 'c05-4', phrase: 'bir nehrin', visualAction: 'Nehir katmanı çizilir', animationId: 'canvas-river', learningPurpose: 'Ayrıntı tamamlama' },
      { id: 'c05-5', phrase: 'bir görsel oluşturabilir', visualAction: 'Tamamlandı rozeti parlar', animationId: 'canvas-done', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Tarif kartı ve katmanlı dijital resim tuvali',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Görsel Üreticiler',
      labels: ['Görsel üreticiler', 'Yazıyla tarif et', 'Dijital resim oluştur'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Katmanlı tuval çizimi (gökyüzü → dağ → ağaç → nehir)',
      supportingAnimations: ['Akış çizgisi ve veri noktası'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Metin-görsel dönüşümü net okunur aşamalarla ilerler'],
  },

  // SAHNE 06 – Çeviri Araçları
  {
    sceneId: 'ai-tool-selection-06',
    title: 'Çeviri Araçları ve Kontrol',
    learningObjective:
      'Çeviri araçlarının diller arasında aktarım yaparken özellikle deyimlerde hata yapabileceğini ve çıktıların mutlaka kontrol edilmesi gerektiğini kavramak.',
    archetype: 'before-after',
    narrationScript:
      'Çeviri araçları, yabancı dildeki metinleri başka bir dile aktarır. Ancak her çeviri sonucu doğru olmayabilir. Özellikle deyimlerin anlamı kelimelerden farklı olabileceği için çevirileri kontrol etmeliyiz.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Çeviri araçları, yabancı dildeki metinleri başka bir dile aktarır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's06-2',
        text: 'Ancak her çeviri sonucu doğru olmayabilir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's06-3',
        text: 'Özellikle deyimlerin anlamı kelimelerden farklı olabileceği için çevirileri kontrol etmeliyiz.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Solda İngilizce ifade balonu, ortada çeviri motoru, sağda hedef balon görünür.',
      action: 'Önce basit cümle aktarılır; ardından deyim geldiğinde kelime çevirisi yanında dikkat uyarısı ve gerçek anlam karşılaştırması açılır.',
      finalState: 'Deyimlerde kontrol etmenin önemi net bir uyarı kartıyla pekişir.',
      physicalMovement: 'Metin akış okunun hareketi ve deyim karşılaştırma bandının açılması.',
      educationalMeaning: 'Çeviri araçları yararlıdır ama deyimler mutlaka kontrol edilmelidir.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'başka bir dile aktarır', visualAction: 'Metin soldan sağa çeviri okundan geçer', animationId: 'translate-flow', learningPurpose: 'Çeviri süreci' },
      { id: 'c06-2', phrase: 'her çeviri sonucu doğru olmayabilir', visualAction: 'Sonuç balonunda dikkat işareti belirir', animationId: 'translate-warn', learningPurpose: 'Eleştirel bakış' },
      { id: 'c06-3', phrase: 'deyimlerin anlamı', visualAction: 'Kelime anlamı ve gerçek anlam yan yana ayrılır', animationId: 'idiom-split', learningPurpose: 'Deyim farkı' },
      { id: 'c06-4', phrase: 'çevirileri kontrol etmeliyiz', visualAction: 'Kontrol et onay bandı açılır', animationId: 'check-badge', learningPurpose: 'Doğrulama alışkanlığı' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'İki dilli konuşma balonu ve deyim karşılaştırması',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Çeviri Araçları ve Kontrol',
      labels: ['Çeviri araçları', 'Metinleri diller arasında aktarır', 'Deyimleri kontrol et!'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Kaynak metnin çeviri motorundan hedef balona akışı',
      supportingAnimations: ['Deyim uyarısı ve düzeltme kartının açılışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Uyarı kartları yüksek kontrastlı kehribar tonundadır'],
  },

  // SAHNE 07 – Seslendirme ve Müzik Araçları
  {
    sceneId: 'ai-tool-selection-07',
    title: 'Seslendirme ve Müzik Araçları',
    learningObjective:
      'Yazılı metni sese dönüştüren seslendirme araçları ile melodi taslağı üreten müzik araçlarının farkını anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Seslendirme araçları, yazılı metinleri sese dönüştürür. Böylece bir metni dinleyebiliriz. Müzik araçları ise melodi ve şarkı taslakları hazırlamamıza yardımcı olur.',
    narrationSegments: [
      {
        id: 's07-1',
        text: 'Seslendirme araçları, yazılı metinleri sese dönüştürür.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's07-2',
        text: 'Böylece bir metni dinleyebiliriz.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's07-3',
        text: 'Müzik araçları ise melodi ve şarkı taslakları hazırlamamıza yardımcı olur.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'İki ayrı panelde seslendirme ve müzik üretim alanları yer alır.',
      action: 'Solda yazı kutusundan çıkan sinyal ses dalgalarına ve hoparlöre dönüşür; sağda notalar dizek üzerinde birleşip melodi çizgisi oluşturur.',
      finalState: 'Seslendirme ve müziğin farklı amaçlara hizmet ettiği açıkça görülür.',
      physicalMovement: 'Dalga çubuklarının salınımı ve notaların dizekte çizilmesi.',
      educationalMeaning: 'Seslendirme metni okutur, müzik araçları melodi üretir.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'yazılı metinleri sese dönüştürür', visualAction: 'Metin kutusu ses dalgalarına dönüşür', animationId: 'tts-wave', learningPurpose: 'Metinden sese' },
      { id: 'c07-2', phrase: 'bir metni dinleyebiliriz', visualAction: 'Hoparlör dalga halkaları yayar', animationId: 'speaker-pulse', learningPurpose: 'Dinleme çıktısı' },
      { id: 'c07-3', phrase: 'melodi ve şarkı taslakları', visualAction: 'Notalar dizekte birleşerek melodi oluşturur', animationId: 'music-notes', learningPurpose: 'Müzik üretimi' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Seslendirme dalga paneli ve müzik dizeği',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Seslendirme ve Müzik Araçları',
      labels: ['Seslendirme araçları', 'Yazıyı sese dönüştürür', 'Müzik araçları', 'Melodi ve şarkı taslakları'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Harf-dalga dönüşümü ve animasyonlu nota dizeği',
      supportingAnimations: ['Hoparlör ses halkaları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki araç ayrı renk aksanlarıyla net ayrılır'],
  },

  // SAHNE 08 – Veri Analizi Araçları
  {
    sceneId: 'ai-tool-selection-08',
    title: 'Veri Analizi Araçları',
    learningObjective:
      'Veri analizi araçlarının sayısal verileri inceleyerek ilişkileri ve dikkat çekici sonuçları grafiklerle ortaya çıkardığını kavramak.',
    archetype: 'data-visualization',
    narrationScript:
      'Veri analizi araçları, sayısal verileri inceleyerek aralarındaki ilişkileri ve dikkat çekici sonuçları ortaya çıkarır. Örneğin bir tablodaki sayıların hangi alanlarda yoğunlaştığını grafiklerle görebiliriz.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Veri analizi araçları, sayısal verileri inceleyerek aralarındaki ilişkileri ve dikkat çekici sonuçları ortaya çıkarır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's08-2',
        text: 'Örneğin bir tablodaki sayıların hangi alanlarda yoğunlaştığını grafiklerle görebiliriz.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Solda 4 satırlı sade bir okul kulübü/etkinlik veri tablosu görünür.',
      action: 'Sayılar analiz okundan geçerek sağda yükselen sütun grafiğine dönüşür; bağlantı çizgisi ve en yüksek değer vurgulanır.',
      finalState: 'Sayısal ilişkiler görsel olarak tek bakışta okunabilir hâle gelir.',
      physicalMovement: 'Grafik sütunlarının büyümesi ve trend çizgisinin çizilmesi.',
      educationalMeaning: 'Veri analizi araçları tablodaki örüntü ve yoğunlaşmaları görünür kılar.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'sayısal verileri inceleyerek', visualAction: 'Tablo satırları sırayla taranır', animationId: 'table-scan', learningPurpose: 'Veri girişi' },
      { id: 'c08-2', phrase: 'aralarındaki ilişkileri', visualAction: 'Bağlantı çizgisi sütun tepelerini birleştirir', animationId: 'trend-line', learningPurpose: 'İlişki kurma' },
      { id: 'c08-3', phrase: 'dikkat çekici sonuçları', visualAction: 'En yüksek sütun belirginleşir', animationId: 'peak-highlight', learningPurpose: 'Önemli bulgu' },
      { id: 'c08-4', phrase: 'grafiklerle görebiliriz', visualAction: 'Tüm sütun grafiği netleşir', animationId: 'chart-done', learningPurpose: 'Görselleştirme' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Sayısal tablo ve canlı sütun grafiği dönüşümü',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Veri Analizi Araçları',
      labels: ['Veri analizi', 'Sayıları incele', 'İlişkileri ortaya çıkar'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Tablo verilerinden büyüyen sütun grafiği',
      supportingAnimations: ['İlişki çizgisinin çizilmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Grafik etiketleri ve değerler net okunur boyuttadır'],
  },

  // SAHNE 09 – İhtiyacını Doğru Belirle
  {
    sceneId: 'ai-tool-selection-09',
    title: 'Önce İhtiyacını Belirle',
    learningObjective:
      'Yapay zekâ aracı seçmeden önce rastgele hareket etmek yerine yapılacak ihtiyacı net biçimde tanımlamak gerektiğini öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Başarılı bir çalışmanın ilk adımı ihtiyacımızı doğru belirlemektir. Ne yapmak istediğimizi bilmeden araç seçmek doğru değildir. Çünkü seçtiğimiz araç, gerçekleştirmek istediğimiz göreve uygun olmalıdır.',
    narrationSegments: [
      {
        id: 's09-1',
        text: 'Başarılı bir çalışmanın ilk adımı ihtiyacımızı doğru belirlemektir.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's09-2',
        text: 'Ne yapmak istediğimizi bilmeden araç seçmek doğru değildir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's09-3',
        text: 'Çünkü seçtiğimiz araç, gerçekleştirmek istediğimiz göreve uygun olmalıdır.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Öğrencinin önünde bir proje görev kartı yer alır.',
      action: 'Görev kartından iki ayrı ihtiyaç yolu çizilir: "Bilgi edinmek" ve "Afiş tasarlamak"; rastgele seçim uyarısı geri çekilir.',
      finalState: 'Her ihtiyacın kendi uygun aracına bağlandığı karar şeması tamamlanır.',
      physicalMovement: 'SVG akış yollarının çizilmesi ve uygun araç kartlarının vurgulanması.',
      educationalMeaning: 'Araç seçiminde ilk adım daima ihtiyacı doğru tanımlamaktır.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'ilk adımı', visualAction: 'Öğrenci ve proje görev kartı vurgulanır', animationId: 'task-card', learningPurpose: 'Başlangıç adımı' },
      { id: 'c09-2', phrase: 'ihtiyacımızı doğru belirlemektir', visualAction: 'Görev kartı iki ihtiyaca ayrılır', animationId: 'need-split', learningPurpose: 'İhtiyaç analizi' },
      { id: 'c09-3', phrase: 'araç seçmek doğru değildir', visualAction: 'Rastgele seçim kartı soluklaşıp çekilir', animationId: 'random-off', learningPurpose: 'Kavram yanılgısı' },
      { id: 'c09-4', phrase: 'göreve uygun olmalıdır', visualAction: 'İki doğru eşleşme yolu netleşir', animationId: 'match-paths', learningPurpose: 'Karar ilkesi' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Öğrenci karar şeması (Görev → İhtiyaç → Uygun Araç)',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Önce İhtiyacını Belirle',
      labels: ['Önce ihtiyacını belirle', 'Bilgi edinmek', 'Afiş tasarlamak', 'İhtiyaca uygun araç'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Karar dallarının çizilerek araçlara bağlanması',
      supportingAnimations: ['Rastgele seçim uyarısının geri çekilmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Akış çizgileri etiketlerin altından geçer'],
  },

  // SAHNE 10 – Aynı Konu, İki Farklı İhtiyaç
  {
    sceneId: 'ai-tool-selection-10',
    title: 'Aynı Konu, Farklı Araç',
    learningObjective:
      'Konu aynı olsa bile (Güneş Sistemi) ihtiyaca göre seçilen yapay zekâ aracının değiştiğini somut örnekle açıklamak.',
    archetype: 'before-after',
    narrationScript:
      'Şimdi önemli bir örneğe bakalım. Güneş Sistemi hakkında bilgi edinmek isteyen bir öğrenci metin aracını seçmelidir. Ancak aynı konuyla ilgili bir afiş tasarlamak isteyen öğrenci görsel üretici kullanmalıdır. Konu aynı olsa da ihtiyaç farklı olduğu için seçilen araç da farklıdır.',
    narrationSegments: [
      {
        id: 's10-1',
        text: 'Şimdi önemli bir örneğe bakalım.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's10-2',
        text: 'Güneş Sistemi hakkında bilgi edinmek isteyen bir öğrenci metin aracını seçmelidir.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's10-3',
        text: 'Ancak aynı konuyla ilgili bir afiş tasarlamak isteyen öğrenci görsel üretici kullanmalıdır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's10-4',
        text: 'Konu aynı olsa da ihtiyaç farklı olduğu için seçilen araç da farklıdır.',
        pauseAfterSec: 0.6,
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde sade Güneş Sistemi tema rozeti ve yörünge halkası bulunur.',
      action: 'Sol tarafta bilgi edinme kartı ve metin aracı çıktısı, sağ tarafta afiş kartı ve görsel üretici taslağı açılır.',
      finalState: 'Aynı konu, iki farklı ihtiyaç ve iki farklı araç yan yana özetlenir.',
      physicalMovement: 'Yörünge halkası etrafında gezegen noktasının dönmesi ve iki araç kartının açılması.',
      educationalMeaning: 'İhtiyaç değiştiğinde kullanılacak araç da değişir.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'Güneş Sistemi hakkında bilgi edinmek', visualAction: 'Sol öğrenci soru kartı açılır', animationId: 'left-need', learningPurpose: 'İhtiyaç 1' },
      { id: 'c10-2', phrase: 'metin aracını seçmelidir', visualAction: 'Metin üretici çıktısı oluşur', animationId: 'left-tool', learningPurpose: 'Araç 1' },
      { id: 'c10-3', phrase: 'afiş tasarlamak isteyen', visualAction: 'Sağ öğrenci afiş kartı açılır', animationId: 'right-need', learningPurpose: 'İhtiyaç 2' },
      { id: 'c10-4', phrase: 'görsel üretici kullanmalıdır', visualAction: 'Görsel üretici afiş taslağı açılır', animationId: 'right-tool', learningPurpose: 'Araç 2' },
      { id: 'c10-5', phrase: 'ihtiyaç farklı olduğu için', visualAction: 'Alt karşılaştırma bandı vurgulanır', animationId: 'compare-band', learningPurpose: 'Genelleme' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Güneş Sistemi merkezinde iki farklı araç seçimi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Aynı Konu, Farklı Araç',
      labels: ['Güneş Sistemi', 'Bilgi edinmek → Metin aracı', 'Afiş hazırlamak → Görsel aracı', 'İhtiyaç değişirse araç da değişir.'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Merkez yörünge hareketi ve iki ayrı araç sonucunun açılması',
      supportingAnimations: ['Karşılaştırma bandının belirginleşmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Gezegen şeması koyu deney penceresi içinde sade vektör olarak sunulur'],
  },

  // SAHNE 11 – Popüler Olan Her Zaman Doğru Seçim Değildir
  {
    sceneId: 'ai-tool-selection-11',
    title: 'Popülerlik Yeterli mi?',
    learningObjective:
      'Bir yapay zekâ aracının çok popüler olmasının her iş için doğru seçim anlamına gelmediğini kavramak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir yapay zekâ aracının çok popüler olması, onu her iş için doğru seçenek yapmaz. Önemli olan aracın ne kadar tanındığı değil, yapmak istediğimiz işe ne kadar uygun olduğudur.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Bir yapay zekâ aracının çok popüler olması, onu her iş için doğru seçenek yapmaz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's11-2',
        text: 'Önemli olan aracın ne kadar tanındığı değil, yapmak istediğimiz işe ne kadar uygun olduğudur.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'İki kart yan yana durur: "Çok Popüler" (yıldızlı) ve "Göreve Uygun" (hedefli).',
      action: 'Popüler kart görevle eşleşmeyince geri çekilir ve soluklaşır; göreve uygun kart öne çıkar.',
      finalState: 'Popüler olmak ≠ Uygun olmak ilkesi net biçimde vurgulanır.',
      physicalMovement: 'Kartların derinlik/ölçek değişimi ve uyarı bandının açılması.',
      educationalMeaning: 'Seçim ölçütü popülerlik değil işe uygunluktur.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'çok popüler olması', visualAction: 'Popülerlik yıldızları vurgulanır', animationId: 'popular-star', learningPurpose: 'Yanıltıcı ölçüt' },
      { id: 'c11-2', phrase: 'her iş için doğru seçenek yapmaz', visualAction: 'Popüler kart geri çekilir', animationId: 'popular-back', learningPurpose: 'Uyarı' },
      { id: 'c11-3', phrase: 'ne kadar uygun olduğudur', visualAction: 'Göreve uygun kart öne çıkar ve onaylanır', animationId: 'fit-forward', learningPurpose: 'Doğru ilke' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Popülerlik vs Uygunluk karşılaştırma kartları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Popülerlik Yeterli mi?',
      labels: ['Popüler olmak ≠ Uygun olmak', 'Göreve uygun aracı seç!'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Yanlış ölçüt kartının geri çekilip doğru kartın öne çıkması',
      supportingAnimations: ['Alt uyarı rozetinin açılışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['whoosh', 'correct'], ambientMusic: false },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Renklerin yanı sıra ikon ve metinle de fark vurgulanır'],
  },

  // SAHNE 12 – Doğru Araç İçin Altı Ölçüt
  {
    sceneId: 'ai-tool-selection-12',
    title: 'Doğru Araç İçin Altı Ölçüt',
    learningObjective:
      'Yapay zekâ aracı seçerken kullanım kolaylığı, hız, doğruluk, dil desteği, yaş sınırı ve veri saklama koşullarını değerlendirmeyi öğrenmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Bir yapay zekâ aracı seçerken yalnızca ne yaptığına bakmak yeterli değildir. Kullanımının kolay olup olmadığını, ne kadar hızlı çalıştığını ve verdiği bilgilerin doğruluğunu değerlendirmeliyiz. Ayrıca Türkçe gibi ihtiyaç duyduğumuz dilleri destekleyip desteklemediğine, yaş sınırına ve verilerimizi nasıl sakladığına da dikkat etmeliyiz. Böylece ihtiyacımıza uygun ve güvenli bir seçim yapabiliriz.',
    narrationSegments: [
      {
        id: 's12-1',
        text: 'Bir yapay zekâ aracı seçerken yalnızca ne yaptığına bakmak yeterli değildir.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's12-2',
        text: 'Kullanımının kolay olup olmadığını, ne kadar hızlı çalıştığını ve verdiği bilgilerin doğruluğunu değerlendirmeliyiz.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's12-3',
        text: 'Ayrıca Türkçe gibi ihtiyaç duyduğumuz dilleri destekleyip desteklemediğine, yaş sınırına ve verilerimizi nasıl sakladığına da dikkat etmeliyiz.',
        pauseAfterSec: 0.5,
      },
      {
        id: 's12-4',
        text: 'Böylece ihtiyacımıza uygun ve güvenli bir seçim yapabiliriz.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde değerlendirilmeyi bekleyen yapay zekâ aracı kartı bulunur.',
      action: 'Altı ölçüt kartı sol ve sağ sütunlarda seslendirme sırasıyla tek tek açılır ve onaylanır.',
      finalState: '6 ölçüt tamamlandığında merkezdeki araç kartı "Güvenli ve Uygun" onayı alır.',
      physicalMovement: 'Sıralı kart açılışları, ilerleme çubuğu ve merkez onay mührü.',
      educationalMeaning: 'Güvenli seçim için 6 temel ölçüt birlikte kontrol edilir.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'Kullanımının kolay', visualAction: '1. Kullanım kolaylığı kartı açılır', animationId: 'crit-1', learningPurpose: 'Ölçüt 1' },
      { id: 'c12-2', phrase: 'ne kadar hızlı', visualAction: '2. Hız kartı açılır', animationId: 'crit-2', learningPurpose: 'Ölçüt 2' },
      { id: 'c12-3', phrase: 'bilgilerin doğruluğunu', visualAction: '3. Doğruluk kartı açılır', animationId: 'crit-3', learningPurpose: 'Ölçüt 3' },
      { id: 'c12-4', phrase: 'ihtiyaç duyduğumuz dilleri', visualAction: '4. Dil desteği kartı açılır', animationId: 'crit-4', learningPurpose: 'Ölçüt 4' },
      { id: 'c12-5', phrase: 'yaş sınırına', visualAction: '5. Yaş sınırı kartı açılır', animationId: 'crit-5', learningPurpose: 'Ölçüt 5' },
      { id: 'c12-6', phrase: 'verilerimizi nasıl sakladığına', visualAction: '6. Veri saklama koşulları kartı açılır', animationId: 'crit-6', learningPurpose: 'Ölçüt 6' },
      { id: 'c12-7', phrase: 'güvenli bir seçim', visualAction: 'Merkez araç kartı onaylanır', animationId: 'crit-done', learningPurpose: 'Sonuç' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Merkez araç kartı ve 6 değerlendirme ölçütü',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Doğru Araç İçin Altı Ölçüt',
      labels: ['Kullanım kolaylığı', 'Hız', 'Doğruluk', 'Dil desteği', 'Yaş sınırı', 'Veri saklama koşulları'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Altı ölçüt kartının ritmik sıralı açılışı ve ilerleme çubuğu',
      supportingAnimations: ['Merkez onay rozetinin belirginleşmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 29,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Her ölçüt ferah boşluk ve net ikonlarla ayrılır'],
  },

  // SAHNE 13 – Çevre Kirliliği Projesi: İki Farklı Araç
  {
    sceneId: 'ai-tool-selection-13',
    title: 'Çevre Kirliliği Projesini Hazırlayalım',
    learningObjective:
      'Bir okul panosu projesinde bilgilendirici yazı için metin üretici, görsel için görsel üretici seçerek öğrendiklerini uygulamak.',
    archetype: 'process-flow',
    narrationScript:
      'Bir örnek daha düşünelim. Çevre kirliliği konusunda okul panosu hazırlayan bir öğrenci, önce temel bilgileri düzenli paragraflar hâline getirmek ister. Bunun için metin üretici seçer. Ardından panoda ilgi uyandıracak özgün bir doğa manzarası hazırlamak ister. Bu kez görsel üretici kullanır. Böylece iki farklı ihtiyacını iki farklı araçla karşılar.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Bir örnek daha düşünelim.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's13-2',
        text: 'Çevre kirliliği konusunda okul panosu hazırlayan bir öğrenci, önce temel bilgileri düzenli paragraflar hâline getirmek ister.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's13-3',
        text: 'Bunun için metin üretici seçer.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's13-4',
        text: 'Ardından panoda ilgi uyandıracak özgün bir doğa manzarası hazırlamak ister.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's13-5',
        text: 'Bu kez görsel üretici kullanır.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's13-6',
        text: 'Böylece iki farklı ihtiyacını iki farklı araçla karşılar.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Ortada "Çevre Kirliliği Okul Panosu" yer alır; yazı ve görsel alanları hazırdır.',
      action: 'Soldan metin üretici düzenli paragrafı, sağdan görsel üretici doğa görselini panoya aktarır.',
      finalState: 'Tamamlanmış okul panosu iki farklı aracın ortak ürünü olarak görünür.',
      physicalMovement: 'Akış hatları ve pano bölmelerinin canlı doldurulması.',
      educationalMeaning: 'Aynı projede farklı görevler için farklı araçlar birlikte kullanılır.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: 'okul panosu hazırlayan bir öğrenci', visualAction: 'Okul panosu sahnesi odaklanır', animationId: 'board-focus', learningPurpose: 'Görev bağlamı' },
      { id: 'c13-2', phrase: 'düzenli paragraflar hâline getirmek', visualAction: 'Metin üretici paneli açılır', animationId: 'text-tool-open', learningPurpose: 'Metin ihtiyacı' },
      { id: 'c13-3', phrase: 'metin üretici seçer', visualAction: 'Düzenli paragraf panoya yerleşir', animationId: 'text-to-board', learningPurpose: 'Araç 1 uygulaması' },
      { id: 'c13-4', phrase: 'özgün bir doğa manzarası', visualAction: 'Görsel üretici paneli açılır', animationId: 'img-tool-open', learningPurpose: 'Görsel ihtiyacı' },
      { id: 'c13-5', phrase: 'görsel üretici kullanır', visualAction: 'Doğa görseli panoya yerleşir', animationId: 'img-to-board', learningPurpose: 'Araç 2 uygulaması' },
      { id: 'c13-6', phrase: 'iki farklı ihtiyacını', visualAction: 'Tamamlandı rozeti vurgulanır', animationId: 'board-done', learningPurpose: 'Sentez' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Metin üretici + Görsel üretici → Ortak okul panosu',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Çevre Kirliliği Projesini Hazırlayalım',
      labels: ['Çevre kirliliği projesi', 'Bilgilendirici yazı → Metin üretici', 'Dikkat çekici resim → Görsel üretici', 'İki ihtiyaç, iki uygun araç'],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'İki aracın çıktısının ortak panoya sırayla yerleşmesi',
      supportingAnimations: ['Akış çizgileri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Panodaki yazı gerçek okunabilir kısa bilgilendirme içerir'],
  },

  // SAHNE 14 – Sen Olsan? ve Sonraki Bölüme Geçiş
  {
    sceneId: 'ai-tool-selection-14',
    title: 'Sen Olsan Hangi Araçları Seçerdin?',
    learningObjective:
      'Öğrencinin verilen ikili görevde uygun araçları seçerek gerekçelendirmesini sağlamak ve bir sonraki bölüm olan komut (prompt) yazımına geçiş yapmak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi sıra sende! Çevre kirliliği konusunda bir okul panosu hazırladığını düşün. Hem bilgilendirici bir yazı hem de dikkat çekici bir resim üretmek istiyorsun. Hangi araçları, hangi gerekçeyle seçerdin? Yazı için metin üreticiyi, resim için görsel üreticiyi tercih edebilirsin. Peki, seçtiğimiz yapay zekâ aracından istediğimiz sonucu alabilmek için ona nasıl komut vermeliyiz? Şimdi de bunu öğrenelim.',
    narrationSegments: [
      {
        id: 's14-1',
        text: 'Şimdi sıra sende!',
        pauseAfterSec: 0.5,
      },
      {
        id: 's14-2',
        text: 'Çevre kirliliği konusunda bir okul panosu hazırladığını düşün.',
        pauseAfterSec: 0.3,
      },
      {
        id: 's14-3',
        text: 'Hem bilgilendirici bir yazı hem de dikkat çekici bir resim üretmek istiyorsun.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's14-4',
        text: 'Hangi araçları, hangi gerekçeyle seçerdin?',
        pauseAfterSec: 2.0,
      },
      {
        id: 's14-5',
        text: 'Yazı için metin üreticiyi, resim için görsel üreticiyi tercih edebilirsin.',
        pauseAfterSec: 0.4,
      },
      {
        id: 's14-6',
        text: 'Peki, seçtiğimiz yapay zekâ aracından istediğimiz sonucu alabilmek için ona nasıl komut vermeliyiz?',
        pauseAfterSec: 0.5,
      },
      {
        id: 's14-7',
        text: 'Şimdi de bunu öğrenelim.',
        pauseAfterSec: 0.5,
      },
    ],
    visualTransformation: {
      initialState: 'Öğrenci ve iki görevli soru kartı ("Yazı" ve "Resim") görünür.',
      action: '2 saniyelik düşünme sayacı çalışır; süre bitince doğru eşleşme açılır ve ardından sonraki bölümün komut yazma alanı belirir.',
      finalState: 'Sırada: Doğru komut (prompt) yazmak köprü kartıyla Bölüm 3’e geçiş yapılır.',
      physicalMovement: 'ThinkTimer geri sayımı, eşleşme kartlarının açılışı ve komut giriş alanının belirmesi.',
      educationalMeaning: 'Doğru araç seçimi pekiştirilir ve sonraki konuya merak uyandırılır.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'Şimdi sıra sende', visualAction: 'Soru balonu ve öğrenci vurgulanır', animationId: 'challenge-start', learningPurpose: 'Etkinlik başlangıcı' },
      { id: 'c14-2', phrase: 'bir okul panosu', visualAction: 'Yazı ve resim görev kutuları açılır', animationId: 'task-slots', learningPurpose: 'Görev tanımı' },
      { id: 'c14-3', phrase: 'hangi araçları', visualAction: 'Araç seçenek simgeleri görünür', animationId: 'tool-choices', learningPurpose: 'Seçenekler' },
      { id: 'c14-4', phrase: 'hangi gerekçeyle seçerdin', visualAction: 'Düşünme sayacı başlar', animationId: 'think-timer', learningPurpose: 'Düşünme süresi' },
      { id: 'c14-5', phrase: 'metin üreticiyi', visualAction: 'Yazı → Metin üretici eşleşmesi açılır', animationId: 'ans-text', learningPurpose: 'Doğru cevap 1' },
      { id: 'c14-6', phrase: 'görsel üreticiyi', visualAction: 'Resim → Görsel üretici eşleşmesi açılır', animationId: 'ans-image', learningPurpose: 'Doğru cevap 2' },
      { id: 'c14-7', phrase: 'nasıl komut vermeliyiz', visualAction: 'Komut (prompt) giriş kutusu açılır', animationId: 'prompt-bridge', learningPurpose: 'Sonraki bölüme köprü' },
    ],
    visualLayers: {
      background: 'Modern açık bilişim stüdyosu',
      primaryVisual: 'Sen Olsan? etkinliği ve komut yazımı geçiş kartı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Sen Olsan Hangi Araçları Seçerdin?',
      labels: ['Sen olsan?', 'Metin üretici', 'Görsel üretici', 'Sırada: Doğru komut yazmak!'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Düşünme sayacı, eşleşme açılışı ve komut giriş alanı geçişi',
      supportingAnimations: ['Sıradaki bölüm rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Cevap yalnızca düşünme süresi bitince açılır'],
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

const scenes: PreviewSceneDefinition[] = AMACA_UYGUN_YAPAY_ZEKA_PLANS.map((plan, idx) => ({
  id: plan.sceneId,
  order: idx + 1,
  title: plan.title,
  subtitle: plan.learningObjective,
  learningObjective: plan.learningObjective,
  curriculumOutcome: 'BTY.6.5.2 — Yapay zekâ araç ve teknolojileri ile çalışabilme.',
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
  id: AMACA_UYGUN_YAPAY_ZEKA_SLUG,
  order: 2,
  sectionId: 3382,
  title: 'Amaca Uygun Yapay Zekâ Aracını Belirleme',
  sceneIds: AMACA_UYGUN_YAPAY_ZEKA_PLANS.map((p) => p.sceneId),
};

export const amacaUygunYapayZekaAraciniBelirlemeProject: PreviewLessonProject = {
  id: 'preview-amaca-uygun-yapay-zeka-aracini-belirleme',
  slug: AMACA_UYGUN_YAPAY_ZEKA_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Amaca Uygun Yapay Zekâ Aracını Belirleme',
  sourceRoute: `https://www.derstakip.net${AMACA_UYGUN_YAPAY_ZEKA_TOPIC_ROUTE}`,
  outcomes: [
    'Farklı yapay zekâ araçlarının hangi görevlerde kullanıldığını tanır ve verilen ihtiyaca uygun aracı seçer.',
    'Yapay zekâ aracı seçerken kullanım kolaylığı, hız, doğruluk, dil desteği, yaş sınırı ve veri saklama koşullarını değerlendirir.',
  ],
  chapters: [chapter],
  scenes,
};
