import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const YAPAY_ZEKA_ARACLARI_SLUG = 'yapay-zeka-araclari';

export const YAPAY_ZEKA_ARACLARI_TOPIC_ROUTE =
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

export const YAPAY_ZEKA_ARACLARI_PLANS: SceneVisualPlan[] = [
  // BÖLÜM 1 – YAPAY ZEKÂ ARAÇLARI VE GELİŞİMİ
  {
    sceneId: 'ai-tools-intro',
    title: 'Her Yapay Zekâ Her İşi Yapabilir mi?',
    learningObjective: 'Yapay zekâ araçlarının farklı görevler için uzmanlaştığını fark etmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir bilgisayardan hem resim çizmesini, hem şarkı oluşturmasını hem de uzun bir metni çevirmesini isteyebilir miyiz? Yapay zekâ araçları bütün işleri aynı şekilde yapmaz. Her biri belirli görevleri gerçekleştirmek üzere geliştirilmiştir. Peki, hangi iş için hangi aracı seçmeliyiz?',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir bilgisayardan hem resim çizmesini, hem şarkı oluşturmasını hem de uzun bir metni çevirmesini isteyebilir miyiz?',
        pauseAfterSec: 0.8,
      },
      {
        id: 's01-2',
        text: 'Yapay zekâ araçları bütün işleri aynı şekilde yapmaz. Her biri belirli görevleri gerçekleştirmek üzere geliştirilmiştir.',
      },
      {
        id: 's01-3',
        text: 'Peki, hangi iş için hangi aracı seçmeliyiz?',
      },
    ],
    visualTransformation: {
      initialState: 'Bilgisayar ekranında dört farklı görev talebi tek bir merkezde toplanmış görünür.',
      action: 'Talepler sırayla farklı uzmanlaşmış dijital uygulama arayüzlerine doğru hareket eder ve eşleşir.',
      finalState: 'Her görev kendi uzmanlaşmış yapay zekâ aracıyla eşleşmiş şekilde netleşir.',
      physicalMovement: 'Görev kartlarının merkezden dört ayrı uygulama penceresine akış hatları boyunca kayması.',
      educationalMeaning: 'Tek bir yapay zekâ her işi yapmaz; her araç belirli bir görev için tasarlanır.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'resim çizmesini',
        visualAction: 'Görsel talep kartları ekranda belirginleşir.',
        animationId: 'a01-1',
        learningPurpose: 'Farklı görev türlerini somutlaştırmak.',
      },
      {
        id: 'c01-2',
        phrase: 'aynı şekilde yapmaz',
        visualAction: 'Talepler dört ayrı uzman araca doğru ayrışıp taşınır.',
        animationId: 'a01-2',
        learningPurpose: 'Uzmanlaşma fikrini göstermek.',
      },
      {
        id: 'c01-3',
        phrase: 'hangi aracı seçmeliyiz',
        visualAction: 'Alt başlık bandı ve seçim sorusu vurgulanır.',
        animationId: 'a01-3',
        learningPurpose: 'Dersin ana sorusunu kurmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim temalı açık noktalı stüdyo zemini',
      primaryVisual: 'Merkezi bilgisayar ekranı ve dört uzmanlaşmış araç arayüzü',
      secondaryVisual: 'Kısa lower-third konu başlık bandı',
      cameraBehavior: 'Geniş ekrandan eşleşme alanına hafif odak yaklaşması',
    },
    typography: {
      headline: 'Her Yapay Zekâ Her İşi Yapabilir mi?',
      labels: ['Metin Yaz', 'Resim Çiz', 'Sesi Yazıya Çevir', 'Dil Çevirisi'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Görevlerin dört ayrı uygulama arayüzüne ayrışması',
      supportingAnimations: ['Lower-third başlık bandı', 'Bağlantı çizgisi çizimi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['soft-pop', 'soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Yüksek kontrastlı açık panel ve net görev etiketleri'],
  },
  {
    sceneId: 'ai-tools-definition',
    title: 'Yapay Zekâ Araçları Nedir?',
    learningObjective: 'Yapay zekâ araçlarının tanımını kavramak.',
    archetype: 'macro-focus',
    narrationScript:
      'Yapay zekâ araçları, metin, görsel, ses, çeviri veya veri analizi gibi belirli görevleri gerçekleştirmek için geliştirilen dijital uygulamalardır. Bu araçları bilgisayar, tablet veya telefon gibi cihazlarda kullanabiliriz. Ancak her araç her işi yapamaz.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Yapay zekâ araçları, metin, görsel, ses, çeviri veya veri analizi gibi belirli görevleri gerçekleştirmek için geliştirilen dijital uygulamalardır.',
      },
      {
        id: 's02-2',
        text: 'Bu araçları bilgisayar, tablet veya telefon gibi cihazlarda kullanabiliriz. Ancak her araç her işi yapamaz.',
      },
    ],
    visualTransformation: {
      initialState: 'Yakın planda bir tablet ekranında farklı dijital uygulamaların arayüzleri görünür.',
      action: 'Seçilen uygulamaya odaklanılır; metin, görsel ve ses çıktısı üretilir, diğerleri geri planda kalır.',
      finalState: 'Tablet, bilgisayar ve telefon cihazlarında çalışan uzmanlaşmış uygulama tanımı netleşir.',
      physicalMovement: 'Tablet ekranında seçilen uygulamanın öne çıkması ve çıktı akışının oluşması.',
      educationalMeaning: 'Yapay zekâ aracı, belirli bir görevi yapan somut dijital uygulamadır.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'belirli görevleri',
        visualAction: 'Tablet ekranındaki uygulama seçilir ve aktifleşir.',
        animationId: 'a02-1',
        learningPurpose: 'Göreve özel uygulama kavramını göstermek.',
      },
      {
        id: 'c02-2',
        phrase: 'bilgisayar, tablet veya telefon',
        visualAction: 'Tablet yanında bilgisayar ve telefon cihaz rozetleri belirginleşir.',
        animationId: 'a02-2',
        learningPurpose: 'Çoklu cihaz erişimini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Yakın plan tablet arayüzü ve canlı çıktı önizlemesi',
      cameraBehavior: 'Tablet ekranına kontrollü macro yaklaşma',
    },
    typography: {
      headline: 'Yapay Zekâ Araçları Nedir?',
      labels: ['Metin', 'Görsel', 'Ses', 'Belirli Görev Uygulaması'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Seçili uygulamanın büyümesi ve çıktı üretmesi',
      supportingAnimations: ['Cihaz uyumluluk göstergeleri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Büyük cihaz çerçevesi ve okunaklı etiketler'],
  },
  {
    sceneId: 'technology-vs-tool',
    title: 'Teknoloji ile Araç Arasındaki Fark',
    learningObjective: 'Yapay zekâ teknolojisinin altyapı, aracın ise bu altyapıyı kullanan uygulama olduğunu anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Yapay zekâ teknolojisi ile yapay zekâ aracı aynı şey değildir. Teknoloji, uygulamaların üzerinde çalıştığı temel altyapıdır. Bunu elektrik şebekesine benzetebiliriz. Elektrik şebekesi altyapıyı oluştururken tost makinesi veya süpürge elektriği kullanarak belirli bir işi yapar. Yapay zekâ araçları da temel teknolojiyi kullanarak belirli görevleri gerçekleştirir.',
    narrationSegments: [
      {
        id: 's03-1',
        text: 'Yapay zekâ teknolojisi ile yapay zekâ aracı aynı şey değildir. Teknoloji, uygulamaların üzerinde çalıştığı temel altyapıdır.',
      },
      {
        id: 's03-2',
        text: 'Bunu elektrik şebekesine benzetebiliriz. Elektrik şebekesi altyapıyı oluştururken tost makinesi veya süpürge elektriği kullanarak belirli bir işi yapar.',
      },
      {
        id: 's03-3',
        text: 'Yapay zekâ araçları da temel teknolojiyi kullanarak belirli görevleri gerçekleştirir.',
      },
    ],
    visualTransformation: {
      initialState: 'Şehir elektrik şebekesi hatları ve bağlı bir ev şeması görünür.',
      action: 'Enerji hatlardan eve akar, ev aletleri çalışır; ardından şema dijital altyapı ve araçlara dönüşür.',
      finalState: 'Elektrik şebekesi → Yapay zekâ teknolojisi; Ev aleti → Yapay zekâ aracı eşleşmesi kurulur.',
      physicalMovement: 'Enerji akışının kablolar boyunca hareket edip ev aletlerinden dijital uygulamalara dönüşmesi.',
      educationalMeaning: 'Altyapı (teknoloji) ile son kullanıcı uygulaması (araç) arasındaki ayrım.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'elektrik şebekesine',
        visualAction: 'Şebeke hatlarından eve doğru enerji akışı başlar.',
        animationId: 'a03-1',
        learningPurpose: 'Altyapı analojisini başlatmak.',
      },
      {
        id: 'c03-2',
        phrase: 'tost makinesi',
        visualAction: 'Ev içindeki cihazlar enerjiyle aktifleşir.',
        animationId: 'a03-2',
        learningPurpose: 'Somut araç örneği vermek.',
      },
      {
        id: 'c03-3',
        phrase: 'temel teknolojiyi kullanarak',
        visualAction: 'Analoji dijital katmana dönüşür: Altyapı → Yapay Zekâ Araçları.',
        animationId: 'a03-3',
        learningPurpose: 'Analojiyi kavrama aktarmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Şebeke → Ev aleti → Dijital altyapı → Yapay zekâ aracı dönüşüm şeması',
      cameraBehavior: 'Şebekeden eve yaklaşma ve dijital katmana dönüşüm',
    },
    typography: {
      headline: 'Teknoloji ve Araç Farkı',
      labels: ['Elektrik Şebekesi = Altyapı', 'Ev Aleti = Araç', 'YZ Teknolojisi', 'YZ Aracı'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Enerji akışı ve analojinin dijital eşleşmeye dönüşmesi',
      supportingAnimations: ['Cihaz çalışma göstergeleri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Net oklar ve renk kodlu altyapı/araç ayrımı'],
  },
  {
    sceneId: 'ai-development-human-work',
    title: 'Yapay Zekânın Gelişiminde İnsan Emeği',
    learningObjective: 'Yapay zekâ sistemlerinin insanların sistemli çalışmalarıyla geliştirildiğini anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ sistemleri kendiliğinden ortaya çıkmaz. İnsanlar önce verileri seçer, ardından modeli tasarlar, eğitir ve sınar. Bilim insanlarının ve mühendislerin çalışmaları sonucunda bugün kullandığımız yapay zekâ teknolojileri geliştirilmiştir.',
    narrationSegments: [
      {
        id: 's04-1',
        text: 'Yapay zekâ sistemleri kendiliğinden ortaya çıkmaz. İnsanlar önce verileri seçer, ardından modeli tasarlar, eğitir ve sınar.',
      },
      {
        id: 's04-2',
        text: 'Bilim insanlarının ve mühendislerin çalışmaları sonucunda bugün kullandığımız yapay zekâ teknolojileri geliştirilmiştir.',
      },
    ],
    visualTransformation: {
      initialState: 'Çalışma alanında ham veri kümeleri görünür.',
      action: 'Veri seçimi, model tasarımı, eğitim ve sınama aşamaları akış hattı boyunca sırayla tamamlanır.',
      finalState: 'İnsan emeğiyle çalışan bir yapay zekâ sistemi ortaya çıkar.',
      physicalMovement: 'Veri bloklarının dört aşamalı üretim hattından geçerek çalışan sisteme dönüşmesi.',
      educationalMeaning: 'Yapay zekâ sihir değil; insan mühendisliği ve veri çalışmasının ürünüdür.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'verileri seçer',
        visualAction: 'Veri seçimi aşaması aktifleşir ve veri paketleri ilerler.',
        animationId: 'a04-1',
        learningPurpose: 'İlk insan müdahalesini göstermek.',
      },
      {
        id: 'c04-2',
        phrase: 'eğitir ve sınar',
        visualAction: 'Model tasarımı, eğitim ve sınama adımları sırayla tamamlanır.',
        animationId: 'a04-2',
        learningPurpose: 'Sistemli geliştirme sürecini göstermek.',
      },
      {
        id: 'c04-3',
        phrase: 'mühendislerin çalışmaları',
        visualAction: 'Çalışan yapay zekâ sistemi sonucu yanar.',
        animationId: 'a04-3',
        learningPurpose: 'İnsan emeği vurgusunu pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: '4 aşamalı geliştirme hattı (Veri Seç → Tasarla → Eğit → Sına)',
      cameraBehavior: 'Süreç boyunca soldan sağa takip',
    },
    typography: {
      headline: 'Yapay Zekâ Nasıl Geliştirilir?',
      labels: ['Veri Seçimi', 'Model Tasarımı', 'Eğitim', 'Sınama', 'Çalışan Sistem'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Veri paketlerinin 4 aşamalı hattan geçişi',
      supportingAnimations: ['İlerleme çubuğu ve doğrulama işareti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Adımlar numaralı ve yüksek kontrastlı'],
  },
  {
    sceneId: 'alan-turing',
    title: 'Alan Turing ve Taklit Oyunu',
    learningObjective: 'Alan Turing’in 1950 yılındaki katkısını öğrenmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Yapay zekâ düşüncesinin önemli öncülerinden biri Alan Turing’dir. Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu gündeme getirdi. Bu soruyu incelemek için taklit oyunu fikrini geliştirdi.',
    narrationSegments: [
      {
        id: 's05-1',
        text: 'Yapay zekâ düşüncesinin önemli öncülerinden biri Alan Turing’dir. Turing, 1950 yılında makinelerin düşünüp düşünemeyeceği sorusunu gündeme getirdi.',
      },
      {
        id: 's05-2',
        text: 'Bu soruyu incelemek için taklit oyunu fikrini geliştirdi.',
      },
    ],
    visualTransformation: {
      initialState: 'Alan Turing’in gerçek tarihî portresi (1951) ve 1950 tarih ekseni görünür.',
      action: 'Portreden tarihî belgeye geçilir; insan ve makine arasında metin tabanlı iletişim şeması çizilir.',
      finalState: '1950 Taklit Oyunu iletişim şeması netleşir.',
      physicalMovement: 'Zaman çizelgesi imlecinin 1950’ye kayması ve mesaj paketlerinin insan-makine arasında akması.',
      educationalMeaning: 'Alan Turing’in 1950’de yapay zekâ düşüncesinin temel sorusunu sorması.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: '1950 yılında',
        visualAction: '1950 tarih etiketi ve tarihî belge kartı öne çıkar.',
        animationId: 'a05-1',
        learningPurpose: 'Tarihsel bağlamı sabitlemek.',
      },
      {
        id: 'c05-2',
        phrase: 'taklit oyunu',
        visualAction: 'İnsan ve makine arasında metin tabanlı soru-cevap akışı başlar.',
        animationId: 'a05-2',
        learningPurpose: 'Turing testinin mantığını somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Alan Turing portresi (/video-assets/yapay-zeka-araclari/alan-turing.jpg) ve Taklit Oyunu şeması',
      cameraBehavior: 'Portreye yavaş yaklaşma',
    },
    typography: {
      headline: 'Alan Turing (1950)',
      labels: ['1950', 'Makineler Düşünebilir mi?', 'Taklit Oyunu'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Portre odaklı zaman çizelgesi ve metin iletişim akışı',
      supportingAnimations: ['Tarih rozeti vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Portre object-contain ile kesilmeden gösterilir'],
  },
  {
    sceneId: 'john-mccarthy',
    title: 'John McCarthy ve Yapay Zekâ Kavramı',
    learningObjective: 'John McCarthy’nin 1956 yılındaki katkısını öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Bir diğer önemli bilim insanı John McCarthy’dir. McCarthy, 1956 yılında Dartmouth Konferansı hazırlıkları sırasında yapay zekâ terimini ilk kez kullandı. Böylece yapay zekâ alanının isimlendirilmesinde önemli bir adım atıldı.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Bir diğer önemli bilim insanı John McCarthy’dir. McCarthy, 1956 yılında Dartmouth Konferansı hazırlıkları sırasında yapay zekâ terimini ilk kez kullandı.',
      },
      {
        id: 's06-2',
        text: 'Böylece yapay zekâ alanının isimlendirilmesinde önemli bir adım atıldı.',
      },
    ],
    visualTransformation: {
      initialState: 'John McCarthy portresi ve Dartmouth College tarihî görseli yan yana görünür.',
      action: '1956 Dartmouth Konferansı belgesi odaklanır ve "Artificial Intelligence" terimi belirginleşir.',
      finalState: '1956 yılı yapay zekâ kavramının doğuş noktası olarak vurgulanır.',
      physicalMovement: 'Dartmouth görselinden 1956 belgesine odak kayması ve terimin açılması.',
      educationalMeaning: 'Yapay zekâ kavramının 1956’da bilimsel bir alan olarak adlandırılması.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'Dartmouth Konferansı',
        visualAction: 'Dartmouth College tarihî görseli ve 1956 belgesi odaklanır.',
        animationId: 'a06-1',
        learningPurpose: 'Tarihî mekân ve yılı bağlamak.',
      },
      {
        id: 'c06-2',
        phrase: 'yapay zekâ terimini',
        visualAction: '"Artificial Intelligence" / "Yapay Zekâ" terimi belgede vurgulanır.',
        animationId: 'a06-2',
        learningPurpose: 'Terimin kökenini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'John McCarthy portresi ve Dartmouth College fotoğrafı',
      cameraBehavior: 'Portreden belge ve terime macro odak',
    },
    typography: {
      headline: 'John McCarthy (1956)',
      labels: ['1956', 'Dartmouth Konferansı', 'Artificial Intelligence'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Tarihî görselden terim vurgusuna odak geçişi',
      supportingAnimations: ['Belge mühür/tarih açılışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Gerçek fotoğraflar net çerçevede korunur'],
  },
  {
    sceneId: 'fei-fei-li-imagenet',
    title: 'Fei-Fei Li ve ImageNet',
    learningObjective: 'Görsel veri kümelerinin görüntü tanıma çalışmalarındaki önemini kavramak.',
    archetype: 'data-visualization',
    narrationScript:
      'Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasına öncülük etti. Bu çalışmalar, bilgisayarların görüntülerdeki nesneleri tanıma becerisinin gelişmesine katkı sağladı.',
    narrationSegments: [
      {
        id: 's07-1',
        text: 'Fei-Fei Li, ImageNet gibi büyük görsel veri kümelerinin oluşturulmasına öncülük etti.',
      },
      {
        id: 's07-2',
        text: 'Bu çalışmalar, bilgisayarların görüntülerdeki nesneleri tanıma becerisinin gelişmesine katkı sağladı.',
      },
    ],
    visualTransformation: {
      initialState: 'Fei-Fei Li fotoğrafı yanında dağınık nesne kartları ve ImageNet grafiği görünür.',
      action: 'Nesne kartları kategorilere ayrılır; ImageNet hata oranının yıllar içinde düşüşü öne çıkar.',
      finalState: 'Büyük veri kümesi → Nesne tanıma başarısı ilişkisi netleşir.',
      physicalMovement: 'Görsellerin düzenli sınıflara yerleşmesi ve ImageNet başarı grafiğine odaklanılması.',
      educationalMeaning: 'Büyük ve etiketli görsel veri kümeleri görüntü tanımayı güçlendirir.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'ImageNet',
        visualAction: 'Görsel kartlar sınıflara ayrılır ve ImageNet grafiği öne çıkar.',
        animationId: 'a07-1',
        learningPurpose: 'Veri kümesi düzenini göstermek.',
      },
      {
        id: 'c07-2',
        phrase: 'nesneleri tanıma',
        visualAction: 'Bilgisayar tanıma doğruluğu artışı vurgulanır.',
        animationId: 'a07-2',
        learningPurpose: 'Görüntü tanıma katkısını göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Fei-Fei Li fotoğrafı + ImageNet grafiği + sınıflanan nesne örnekleri',
      cameraBehavior: 'Portreden veri kümesi ve grafiğe kayma',
    },
    typography: {
      headline: 'Fei-Fei Li ve ImageNet',
      labels: ['Görsel Veri Kümesi', 'Sınıflandırma', 'Nesne Tanıma'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Dağınık görsellerin kategorilere ayrılması',
      supportingAnimations: ['ImageNet grafik vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Fotoğraf ve SVG grafik birbirini kesmez'],
  },
  {
    sceneId: 'technology-tool-check',
    title: 'İlk Bölümün Kontrolü',
    learningObjective: 'Teknoloji ve araç ayrımını pekiştirmek.',
    archetype: 'before-after',
    narrationScript:
      'Şimdi öğrendiklerimizi düşünelim. Yapay zekâ teknolojisi, araçların çalışmasını sağlayan altyapıdır. Yapay zekâ aracı ise bu teknolojiyi kullanarak doğrudan bir işi gerçekleştiren uygulamadır. İkisi birbiriyle bağlantılıdır ancak aynı anlama gelmez.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Şimdi öğrendiklerimizi düşünelim. Yapay zekâ teknolojisi, araçların çalışmasını sağlayan altyapıdır.',
      },
      {
        id: 's08-2',
        text: 'Yapay zekâ aracı ise bu teknolojiyi kullanarak doğrudan bir işi gerçekleştiren uygulamadır. İkisi birbiriyle bağlantılıdır ancak aynı anlama gelmez.',
      },
    ],
    visualTransformation: {
      initialState: 'Teknoloji ve araç kavramları karışık konumda durur.',
      action: 'İki sütun açılır: Altyapı (Elektrik şebekesi / YZ Teknolojisi) ve Uygulama (Ev aleti / YZ Aracı) ayrışır.',
      finalState: 'Bağlantılı ama farklı iki katman net biçimde karşılaştırılır.',
      physicalMovement: 'Karışık kartların iki düzenli sütuna kayarak yerleşmesi.',
      educationalMeaning: 'Bölüm 1 sentez kontrolü.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'sağlayan altyapıdır',
        visualAction: 'Sol sütunda Altyapı / Teknoloji katmanı yerleşir.',
        animationId: 'a08-1',
        learningPurpose: 'Teknoloji katmanını ayırmak.',
      },
      {
        id: 'c08-2',
        phrase: 'gerçekleştiren uygulamadır',
        visualAction: 'Sağ sütunda Uygulama / Araç katmanı yerleşir ve bağlantı oku kurulur.',
        animationId: 'a08-2',
        learningPurpose: 'Araç katmanını ayırmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Karışık kavramların iki sütunlu karşılaştırmaya dönüşmesi',
      cameraBehavior: 'Sabit dengeli karşılaştırma kadrajı',
    },
    typography: {
      headline: 'Teknoloji ve Araç Karşılaştırması',
      labels: ['Yapay Zekâ Teknolojisi = Altyapı', 'Yapay Zekâ Aracı = Uygulama'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Karışık öğelerin iki sütuna ayrışması',
      supportingAnimations: ['Altyapı-uygulama bağlantı oku'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-whoosh', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['İki sütun net renk ayrımına sahip'],
  },

  // BÖLÜM 2 – AMACA UYGUN YAPAY ZEKÂ ARACINI BELİRLEME
  {
    sceneId: 'voice-assistants',
    title: 'Sesli Asistanlar',
    learningObjective: 'Sesli asistanların görevini tanımak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Sesli asistanlar, konuşarak verdiğimiz komutları algılayan yapay zekâ araçlarıdır. Örneğin telefonumuza yarın sabah saat yedide alarm kurmasını söyleyebiliriz. Asistan komutumuzu algılar ve ilgili işlemi gerçekleştirir.',
    narrationSegments: [
      {
        id: 's09-1',
        text: 'Sesli asistanlar, konuşarak verdiğimiz komutları algılayan yapay zekâ araçlarıdır.',
      },
      {
        id: 's09-2',
        text: 'Örneğin telefonumuza yarın sabah saat yedide alarm kurmasını söyleyebiliriz. Asistan komutumuzu algılar ve ilgili işlemi gerçekleştirir.',
      },
    ],
    visualTransformation: {
      initialState: 'Telefon ekranında mikrofon simgesi görünür.',
      action: 'Ses dalgaları mikrofona ulaşır, komut metnine dönüşür ve 07:00 alarmı kurulur.',
      finalState: 'Alarm 07:00 aktif kartı ekranda onaylanır.',
      physicalMovement: 'Ses dalgası hareketi, yazıya dönüşüm ve alarm anahtarının açılması.',
      educationalMeaning: 'Sesli asistanın konuşma → algılama → işlem akışını göstermek.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'saat yedide',
        visualAction: 'Ses dalgaları mikrofona akar ve "07:00 alarm kur" metnine dönüşür.',
        animationId: 'a09-1',
        learningPurpose: 'Sesli komut algılamayı göstermek.',
      },
      {
        id: 'c09-2',
        phrase: 'ilgili işlemi gerçekleştirir',
        visualAction: 'Alarm anahtarı açılır ve 07:00 onaylanır.',
        animationId: 'a09-2',
        learningPurpose: 'İşlem sonucunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Telefon arayüzü: mikrofon + ses dalgası + alarm kartı',
      cameraBehavior: 'Telefon ekranına hafif odak',
    },
    typography: {
      headline: 'Sesli Asistanlar',
      labels: ['Sesli Komut', '07:00 Alarm Kuruldu'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'Ses dalgasının komuta ve aktif alarma dönüşmesi',
      supportingAnimations: ['Mikrofon nabız halkası'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Büyük telefon simülasyonu'],
  },
  {
    sceneId: 'recommendation-systems',
    title: 'Öneri Sistemleri',
    learningObjective: 'Öneri sistemlerinin geçmiş tercihlerden yararlanmasını anlamak.',
    archetype: 'data-visualization',
    narrationScript:
      'Öneri sistemleri, daha önce izlediğimiz veya dinlediğimiz içeriklerden yararlanarak bize yeni içerikler önerir. Örneğin bir müzik platformunda dinlediğimiz şarkılara benzer parçalar karşımıza çıkabilir.',
    narrationSegments: [
      {
        id: 's10-1',
        text: 'Öneri sistemleri, daha önce izlediğimiz veya dinlediğimiz içeriklerden yararlanarak bize yeni içerikler önerir.',
      },
      {
        id: 's10-2',
        text: 'Örneğin bir müzik platformunda dinlediğimiz şarkılara benzer parçalar karşımıza çıkabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Platformda geçmiş dinlenen/izlenen içerikler görünür.',
      action: 'Geçmiş tercihler veri noktalarına dönüşür ve benzer öneri listesini oluşturur.',
      finalState: 'Kişiselleştirilmiş öneri listesi aktifleşir.',
      physicalMovement: 'Geçmiş kartların veri noktalarına dönüşerek sağdaki öneri listesine akması.',
      educationalMeaning: 'Öneri sistemleri geçmiş davranış örüntülerini kullanır.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'izlediğimiz veya dinlediğimiz',
        visualAction: 'Geçmiş içerikler veri noktalarına dönüşür.',
        animationId: 'a10-1',
        learningPurpose: 'Geçmiş veriyi görselleştirmek.',
      },
      {
        id: 'c10-2',
        phrase: 'benzer parçalar',
        visualAction: 'Benzer şarkı öneri listesi oluşturulur.',
        animationId: 'a10-2',
        learningPurpose: 'Benzerlik tabanlı öneriyi göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Geçmiş içerikler → Veri noktaları → Öneri listesi',
      cameraBehavior: 'Soldan sağa veri akışı takibi',
    },
    typography: {
      headline: 'Öneri Sistemleri',
      labels: ['Geçmiş Tercihler', 'Veri Analizi', 'Benzer Öneriler'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Veri noktalarının benzerlik kümesinde birleşmesi',
      supportingAnimations: ['Öneri listesi satırlarının açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Net veri noktası ve öneri ayrımı'],
  },
  {
    sceneId: 'text-generators',
    title: 'Metin Üreticiler',
    learningObjective: 'Metin üreticilerin kullanım alanlarını öğrenmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Metin üreticiler, yazı yazma, özet çıkarma ve fikir geliştirme gibi görevlerde kullanılabilir. Örneğin Güneş Sistemi hakkında bilgi edinmek isteyen bir öğrenci, bir metin üreticisinden açıklama hazırlamasını isteyebilir.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Metin üreticiler, yazı yazma, özet çıkarma ve fikir geliştirme gibi görevlerde kullanılabilir.',
      },
      {
        id: 's11-2',
        text: 'Örneğin Güneş Sistemi hakkında bilgi edinmek isteyen bir öğrenci, bir metin üreticisinden açıklama hazırlamasını isteyebilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Boş bir metin üretici arayüzü görünür.',
      action: 'Konu başlığı yazılır, kısa açıklama üretilir ve ardından özet hâline düzenlenir.',
      finalState: 'Okunabilir, düzenli özet metin oluşur.',
      physicalMovement: 'Yazım imleci hareketi, paragraf üretimi ve özet sıkıştırması.',
      educationalMeaning: 'Metin üreticilerin yazma ve özetleme işlevi.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'özet çıkarma',
        visualAction: 'Konu başlığı girilir ve metin üretimi başlar.',
        animationId: 'a11-1',
        learningPurpose: 'Yazma ve özetleme görevini göstermek.',
      },
      {
        id: 'c11-2',
        phrase: 'Güneş Sistemi',
        visualAction: 'Güneş Sistemi açıklaması ve kısa özet kartı tamamlanır.',
        animationId: 'a11-2',
        learningPurpose: 'Öğrenci örneğini somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Metin üretici arayüzü (Girdi → Açıklama → Özet)',
      cameraBehavior: 'Arayüze hafif odak',
    },
    typography: {
      headline: 'Metin Üreticiler',
      labels: ['Yazı Yazma', 'Özet Çıkarma', 'Güneş Sistemi Açıklaması'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Komut girişi ve metnin özet forma dönüşmesi',
      supportingAnimations: ['İmleç hareketi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Gerçek okunabilir Türkçe metin, sahte çubuk yok'],
  },
  {
    sceneId: 'image-generators',
    title: 'Görsel Üreticiler',
    learningObjective: 'Metinsel tariflerden görsel üretilebildiğini anlamak.',
    archetype: 'before-after',
    narrationScript:
      'Görsel üreticiler, yazıyla tarif ettiğimiz özelliklere göre dijital resimler oluşturabilir. Örneğin gelecekteki bir şehri yüksek binalar ve uçan araçlarla tasvir etmesini isteyebiliriz.',
    narrationSegments: [
      {
        id: 's12-1',
        text: 'Görsel üreticiler, yazıyla tarif ettiğimiz özelliklere göre dijital resimler oluşturabilir.',
      },
      {
        id: 's12-2',
        text: 'Örneğin gelecekteki bir şehri yüksek binalar ve uçan araçlarla tasvir etmesini isteyebiliriz.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda metin komutu, sağda boş dijital tuval görünür.',
      action: 'Komut girildikçe tuvalde katman katman gökdelenler, ışık yolları ve uçan araçlar oluşur.',
      finalState: 'Yazılı tarif dijital bir gelecek şehri görseline dönüşmüştür.',
      physicalMovement: 'Boş tuvalin aşamalı katmanlarla tam bir sahneye dönüşmesi.',
      educationalMeaning: 'Yazılı tarifin görsel çıktıya dönüşmesi.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'yazıyla tarif',
        visualAction: 'Komut kutusuna tarif yazılır.',
        animationId: 'a12-1',
        learningPurpose: 'Metin girdisini göstermek.',
      },
      {
        id: 'c12-2',
        phrase: 'yüksek binalar ve uçan araçlarla',
        visualAction: 'Tuvalde yüksek binalar ve hareketli uçan araçlar belirir.',
        animationId: 'a12-2',
        learningPurpose: 'Görsel üretimi somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Metin komutu → Dijital tuval dönüşümü',
      cameraBehavior: 'Tuvale hafif yaklaşma',
    },
    typography: {
      headline: 'Görsel Üreticiler',
      labels: ['Yazılı Tarif', 'Dijital Tuval', 'Yüksek Binalar • Uçan Araçlar'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Boş tuvalin katman katman görsele dönüşmesi',
      supportingAnimations: ['Uçan araçların hareketi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Tuval modern HTML/CSS illüstrasyon ile temiz sunulur'],
  },
  {
    sceneId: 'translation-tools',
    title: 'Çeviri Araçları',
    learningObjective: 'Çeviri araçlarının işlevini ve kontrol gerekliliğini öğrenmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Çeviri araçları, bir dildeki metni başka bir dile aktarır. Ancak özellikle deyimlerde veya özel ifadelerde hata yapabilirler. Bu nedenle çeviri sonucunu mutlaka kontrol etmeliyiz.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Çeviri araçları, bir dildeki metni başka bir dile aktarır.',
      },
      {
        id: 's13-2',
        text: 'Ancak özellikle deyimlerde veya özel ifadelerde hata yapabilirler. Bu nedenle çeviri sonucunu mutlaka kontrol etmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda İngilizce kısa metin ve deyim kartı görünür.',
      action: 'Metin çeviri köprüsünden geçerek Türkçeye dönüşür; deyim örneğinde anlam kontrol uyarısı açılır.',
      finalState: 'Doğrudan çeviri ile anlamlı/kontrollü çeviri yan yana gösterilir.',
      physicalMovement: 'Metnin dil köprüsünden geçip dönüşmesi ve deyim kontrol rozetinin açılması.',
      educationalMeaning: 'Çeviri araçları hızlıdır ama deyimlerde insan kontrolü şarttır.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'başka bir dile aktarır',
        visualAction: 'İngilizce metin çeviri arayüzünden geçip Türkçeye dönüşür.',
        animationId: 'a13-1',
        learningPurpose: 'Çeviri işlevini göstermek.',
      },
      {
        id: 'c13-2',
        phrase: 'deyimlerde',
        visualAction: 'Deyim örneğinde hatalı kelime çevirisi ile doğru anlam karşılaştırılır.',
        animationId: 'a13-2',
        learningPurpose: 'Kontrol gerekliliğini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'İki dilli çeviri dönüşüm arayüzü ve deyim kontrol paneli',
      cameraBehavior: 'Deyim karşılaştırmasına odak',
    },
    typography: {
      headline: 'Çeviri Araçları',
      labels: ['Kaynak Dil', 'Hedef Dil', 'Deyim Kontrolü Gerekli'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Metnin dil köprüsünden geçerek dönüşmesi',
      supportingAnimations: ['Kontrol uyarısı vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['soft-whoosh', 'wrong'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı uyarı rozeti'],
  },
  {
    sceneId: 'voice-generation-tools',
    title: 'Seslendirme Araçları',
    learningObjective: 'Yazılı metnin sese dönüştürülebilmesini kavramak.',
    archetype: 'macro-focus',
    narrationScript:
      'Seslendirme araçları, yazılı metinleri sese dönüştürür. Böylece bir metni okumak yerine sesli olarak dinleyebiliriz.',
    narrationSegments: [
      {
        id: 's14-1',
        text: 'Seslendirme araçları, yazılı metinleri sese dönüştürür. Böylece bir metni okumak yerine sesli olarak dinleyebiliriz.',
      },
    ],
    visualTransformation: {
      initialState: 'Metin kutusunda okunacak Türkçe bir cümle yer alır.',
      action: 'Kelimeler sırayla taranır, ses dalgasına dönüşür ve hoparlörden ses çıktısı yayılır.',
      finalState: 'Yazılı metin → Ses dalgası → Dinleme çıktısı döngüsü netleşir.',
      physicalMovement: 'Metin tarama imlecinin ses dalgası çubuklarını harekete geçirmesi.',
      educationalMeaning: 'Metinden sese (TTS) dönüşüm süreci.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'yazılı metinleri sese dönüştürür',
        visualAction: 'Metin taranır ve ses dalgaları oluşur.',
        animationId: 'a14-1',
        learningPurpose: 'Dönüşümü göstermek.',
      },
      {
        id: 'c14-2',
        phrase: 'sesli olarak dinleyebiliriz',
        visualAction: 'Hoparlör dalgaları yayılır ve dinleme göstergesi aktifleşir.',
        animationId: 'a14-2',
        learningPurpose: 'Kullanım kolaylığını göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Metin kartı → Ses dalgası → Hoparlör çıkışı',
      cameraBehavior: 'Dalga formuna yakın odak',
    },
    typography: {
      headline: 'Seslendirme Araçları',
      labels: ['Yazılı Metin', 'Ses Dalgası', 'Sesli Çıktı'],
      estimatedWordCount: 6,
    },
    motionDesign: {
      primaryAnimation: 'Metnin ses dalgasına dönüşmesi',
      supportingAnimations: ['Hoparlör dalga halkaları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 12,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Net ses dalgası kontrastı'],
  },
  {
    sceneId: 'music-tools',
    title: 'Müzik Araçları',
    learningObjective: 'Yapay zekâ müzik araçlarının işlevini öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Müzik üretim araçları, melodi ve şarkı taslakları hazırlayabilir. Bu araçlar müzik oluşturma sürecinde fikir geliştirmek için kullanılabilir.',
    narrationSegments: [
      {
        id: 's15-1',
        text: 'Müzik üretim araçları, melodi ve şarkı taslakları hazırlayabilir. Bu araçlar müzik oluşturma sürecinde fikir geliştirmek için kullanılabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Boş bir müzik zaman çizelgesi (timeline) görünür.',
      action: 'Nota blokları ve ritim çizgileri zaman çizelgesine yerleşerek melodi taslağını oluşturur.',
      finalState: 'Çalan bir melodi taslağı zaman çizelgesi tamamlanır.',
      physicalMovement: 'Oynatma çubuğunun ilerlemesi ve nota bloklarının sırayla yerleşmesi.',
      educationalMeaning: 'Müzik araçları beste fikri ve taslak geliştirmede yardımcıdır.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'melodi ve şarkı taslakları',
        visualAction: 'Nota blokları zaman çizelgesine yerleşir.',
        animationId: 'a15-1',
        learningPurpose: 'Taslak üretimini göstermek.',
      },
      {
        id: 'c15-2',
        phrase: 'fikir geliştirmek',
        visualAction: 'Oynatma çubuğu ilerler ve ritim kanalları aktifleşir.',
        animationId: 'a15-2',
        learningPurpose: 'Yaratıcı destek rolünü göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Dijital müzik zaman çizelgesi (Melodi + Ritim kanalları)',
      cameraBehavior: 'Zaman çizelgesi boyunca hafif kayma',
    },
    typography: {
      headline: 'Müzik Üretim Araçları',
      labels: ['Melodi Kanalı', 'Ritim Kanalı', 'Şarkı Taslağı'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'Nota bloklarının çizelgeye yerleşmesi ve oynatma çubuğu',
      supportingAnimations: ['Tempo göstergesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 14,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Renkli ama yüksek kontrastlı kanal etiketleri'],
  },
  {
    sceneId: 'data-analysis-tools',
    title: 'Veri Analizi Araçları',
    learningObjective: 'Veriler arasındaki ilişkilerin analiz edilebildiğini anlamak.',
    archetype: 'data-visualization',
    narrationScript:
      'Veri analizi araçları, sayısal veriler arasındaki ilişkileri inceleyerek dikkat çekici sonuçları ortaya çıkarabilir. Böylece büyük miktardaki verileri anlamlandırmamıza yardımcı olur.',
    narrationSegments: [
      {
        id: 's16-1',
        text: 'Veri analizi araçları, sayısal veriler arasındaki ilişkileri inceleyerek dikkat çekici sonuçları ortaya çıkarabilir.',
      },
      {
        id: 's16-2',
        text: 'Böylece büyük miktardaki verileri anlamlandırmamıza yardımcı olur.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda sayısal değerlerden oluşan bir veri tablosu görünür.',
      action: 'Tablodaki satırlar sağdaki sütun/çizgi grafiğine dönüşür ve en yüksek artış noktası vurgulanır.',
      finalState: 'Ham sayılar anlamlı bir grafik ve eğilim çıkarımına dönüşmüştür.',
      physicalMovement: 'Tablo değerlerinin grafik çubuklarına yükselerek dönüşmesi.',
      educationalMeaning: 'Veri analizi ham sayıları anlaşılır ilişkilere dönüştürür.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'sayısal veriler',
        visualAction: 'Tablodaki veriler grafiğe aktarılmaya başlar.',
        animationId: 'a16-1',
        learningPurpose: 'Veri kaynağını göstermek.',
      },
      {
        id: 'c16-2',
        phrase: 'dikkat çekici sonuçları',
        visualAction: 'Grafikte tepe noktası ve eğilim çizgisi vurgulanır.',
        animationId: 'a16-2',
        learningPurpose: 'Analiz sonucunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Sayısal tablo → Canlı büyüyen grafik',
      cameraBehavior: 'Grafik tepe noktasına odak',
    },
    typography: {
      headline: 'Veri Analizi Araçları',
      labels: ['Ham Veri Tablosu', 'Eğilim Grafiği', 'Anlamlı Sonuç'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Tablo verilerinin yükselen grafik çubuklarına dönüşmesi',
      supportingAnimations: ['Eğilim çizgisi çizimi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Grafik etiketleri en az 18px'],
  },
  {
    sceneId: 'tool-selection',
    title: 'İhtiyaca Uygun Araç Seçimi',
    learningObjective: 'Araç seçimini görevin amacına göre yapabilmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir araç seçerken önce ne yapmak istediğimizi belirlemeliyiz. Güneş Sistemi hakkında bilgi edinmek için metin üreticisi uygundur. Aynı konuda dikkat çekici bir afiş hazırlamak istiyorsak görsel üreticisini seçmeliyiz. En popüler araç her zaman en doğru araç değildir.',
    narrationSegments: [
      {
        id: 's17-1',
        text: 'Bir araç seçerken önce ne yapmak istediğimizi belirlemeliyiz. Güneş Sistemi hakkında bilgi edinmek için metin üreticisi uygundur.',
      },
      {
        id: 's17-2',
        text: 'Aynı konuda dikkat çekici bir afiş hazırlamak istiyorsak görsel üreticisini seçmeliyiz. En popüler araç her zaman en doğru araç değildir.',
      },
    ],
    visualTransformation: {
      initialState: 'Öğrenci ekranında Güneş Sistemi çalışması için iki farklı ihtiyaç belirir.',
      action: 'Bilgi edinme talebi Metin Üreticisine, afiş hazırlama talebi Görsel Üreticisine yönlenir.',
      finalState: 'Görev–araç eşleşmesi netleşir ve popülerlik tuzağı uyarısı görünür.',
      physicalMovement: 'İki ihtiyaç kartının iki ayrı uzman araca doğru yönelmesi.',
      educationalMeaning: 'Araç seçimi popülerliğe değil, yapılacak işin amacına göre yapılır.',
    },
    cueBeats: [
      {
        id: 'c17-1',
        phrase: 'bilgi edinmek için',
        visualAction: 'Bilgi edinme ihtiyacı Metin Üreticisi ile eşleşir.',
        animationId: 'a17-1',
        learningPurpose: 'Metin görevi eşleşmesini göstermek.',
      },
      {
        id: 'c17-2',
        phrase: 'afiş hazırlamak istiyorsak',
        visualAction: 'Afiş ihtiyacı Görsel Üreticisi ile eşleşir.',
        animationId: 'a17-2',
        learningPurpose: 'Görsel görevi eşleşmesini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'İki ihtiyaç dalı → İki farklı araç seçimi',
      cameraBehavior: 'Dengeli yönlendirme kadrajı',
    },
    typography: {
      headline: 'İhtiyaca Uygun Araç Seçimi',
      labels: ['Bilgi Edinme → Metin Üreticisi', 'Afiş Hazırlama → Görsel Üreticisi'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'İhtiyaç kartlarının doğru araca yönelmesi',
      supportingAnimations: ['Seçim onay rozetleri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki seçenek net oklarla ayrılmış'],
  },
  {
    sceneId: 'tool-selection-criteria',
    title: 'Araç Seçiminde Dikkat Edilecekler',
    learningObjective: 'Araç seçiminde kullanım kolaylığı, hız, doğruluk, dil, yaş sınırı ve veri saklama koşullarını değerlendirmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir yapay zekâ aracını seçerken yalnızca popülerliğine bakmamalıyız. Kullanımının kolay olup olmadığını, ne kadar hızlı çalıştığını ve doğru sonuç üretip üretmediğini incelemeliyiz. Desteklediği dilleri, yaş sınırını ve verilerimizi nasıl sakladığını da değerlendirmeliyiz.',
    narrationSegments: [
      {
        id: 's18-1',
        text: 'Bir yapay zekâ aracını seçerken yalnızca popülerliğine bakmamalıyız.',
      },
      {
        id: 's18-2',
        text: 'Kullanımının kolay olup olmadığını, ne kadar hızlı çalıştığını ve doğru sonuç üretip üretmediğini incelemeliyiz.',
      },
      {
        id: 's18-3',
        text: 'Desteklediği dilleri, yaş sınırını ve verilerimizi nasıl sakladığını da değerlendirmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Uygulama değerlendirme ekranında 6 kontrol ölçütü hazır bekler.',
      action: 'İnceleme imleci sırayla 6 ölçütü (Kolaylık, Hız, Doğruluk, Dil, Yaş Sınırı, Veri Saklama) kontrol eder.',
      finalState: 'Tüm 6 ölçüt onaylanarak uygunluk puanı tamamlanır.',
      physicalMovement: 'Kontrol imlecinin 6 satırı tek tek tarayıp onaylaması.',
      educationalMeaning: 'Araç seçimi çok boyutlu bir değerlendirme gerektirir.',
    },
    cueBeats: [
      {
        id: 'c18-1',
        phrase: 'kolay olup olmadığını',
        visualAction: 'İlk üç ölçüt (Kullanım Kolaylığı, Hız, Doğruluk) sırayla taranır.',
        animationId: 'a18-1',
        learningPurpose: 'Performans ölçütlerini göstermek.',
      },
      {
        id: 'c18-2',
        phrase: 'Desteklediği dilleri',
        visualAction: 'Son üç ölçüt (Dil Desteği, Yaş Sınırı, Veri Saklama) taranır.',
        animationId: 'a18-2',
        learningPurpose: 'Güvenlik ve erişim ölçütlerini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Uygulama değerlendirme paneli (6 kontrol ölçütü)',
      cameraBehavior: 'Liste üzerinde yukarıdan aşağı tarama',
    },
    typography: {
      headline: 'Araç Seçim Ölçütleri',
      labels: ['Kullanım Kolaylığı', 'Hız', 'Doğruluk', 'Dil Desteği', 'Yaş Sınırı', 'Veri Saklama'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Tarama çubuğunun 6 ölçütü sırayla kontrol etmesi',
      supportingAnimations: ['Uygunluk onay rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['6 ölçüt 2x3 ferah grid düzeninde'],
  },

  // BÖLÜM 3 – KOMUT (PROMPT) YAZIMI VE KULLANIM
  {
    sceneId: 'input-output',
    title: 'Girdi ve Çıktı İlişkisi',
    learningObjective: 'Girdi ve çıktı kavramlarını anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ araçları, kullanıcıdan aldıkları girdileri işleyerek çıktı oluşturur. Girdi; yazdığımız komut, verdiğimiz metin, görsel veya ses olabilir. Çıktı ise aracın bu girdiyi işleyerek bize sunduğu sonuçtur. Girdi ne kadar açık olursa sonuç da genellikle amacımıza o kadar yaklaşır.',
    narrationSegments: [
      {
        id: 's19-1',
        text: 'Yapay zekâ araçları, kullanıcıdan aldıkları girdileri işleyerek çıktı oluşturur. Girdi; yazdığımız komut, verdiğimiz metin, görsel veya ses olabilir.',
      },
      {
        id: 's19-2',
        text: 'Çıktı ise aracın bu girdiyi işleyerek bize sunduğu sonuçtur. Girdi ne kadar açık olursa sonuç da genellikle amacımıza o kadar yaklaşır.',
      },
    ],
    visualTransformation: {
      initialState: 'Boş komut alanı, işlem motoru ve sonuç ekranı yan yana görünür.',
      action: 'Girdi paketi (komut/metin/görsel/ses) işlem motorundan geçer ve sağda çıktı oluşur.',
      finalState: 'Girdi → İşleme → Çıktı akışı netleşir.',
      physicalMovement: 'Girdi kartının işlem merkezine girip çıktı kartı olarak çıkması.',
      educationalMeaning: 'Açık girdi, kaliteli çıktının temelidir.',
    },
    cueBeats: [
      {
        id: 'c19-1',
        phrase: 'aldıkları girdileri',
        visualAction: 'Girdi türleri (komut, metin, görsel, ses) işlem alanına taşınır.',
        animationId: 'a19-1',
        learningPurpose: 'Girdi çeşitliliğini göstermek.',
      },
      {
        id: 'c19-2',
        phrase: 'sunduğu sonuçtur',
        visualAction: 'İşlem merkezinden çıktı sonucu üretilir.',
        animationId: 'a19-2',
        learningPurpose: 'Çıktı kavramını somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Girdi → Yapay Zekâ İşlemi → Çıktı akış diyagramı',
      cameraBehavior: 'Soldan sağa akış takibi',
    },
    typography: {
      headline: 'Girdi ve Çıktı İlişkisi',
      labels: ['Girdi (Komut, Metin, Görsel, Ses)', 'İşleme', 'Çıktı (Sonuç)'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Girdi paketlerinin işlem motorundan geçip çıktıya dönüşmesi',
      supportingAnimations: ['İşlem dişlisi/halkası hareketi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Girdi ve çıktı okunaklı etiketlerle ayrılır'],
  },
  {
    sceneId: 'prompt-definition',
    title: 'İyi Bir Komut Nasıl Yazılır?',
    learningObjective: 'Komutun tanımını ve temel özelliklerini kavramak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Komut veya İngilizce adıyla prompt, yapay zekâ aracından istediğimiz sonucu elde etmek için yazdığımız yönlendirme metnidir. İyi bir komutta konuyu, istediğimiz biçimi, anlatım tonunu ve sınırlamaları açıkça belirtmeliyiz.',
    narrationSegments: [
      {
        id: 's20-1',
        text: 'Komut veya İngilizce adıyla prompt, yapay zekâ aracından istediğimiz sonucu elde etmek için yazdığımız yönlendirme metnidir.',
      },
      {
        id: 's20-2',
        text: 'İyi bir komutta konuyu, istediğimiz biçimi, anlatım tonunu ve sınırlamaları açıkça belirtmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Yapay zekâ arayüzünde boş komut alanı görünür.',
      action: 'Yönlendirme metni yazılırken Konu, Biçim, Ton ve Sınırlama bileşenleri renkli etiketlerle belirginleşir.',
      finalState: '4 bileşenli eksiksiz bir komut (prompt) yapısı oluşur.',
      physicalMovement: 'Komut içindeki parçaların tek tek etiketlenip vurgulanması.',
      educationalMeaning: 'İyi bir promptun 4 temel yapı taşı.',
    },
    cueBeats: [
      {
        id: 'c20-1',
        phrase: 'yönlendirme metnidir',
        visualAction: 'Komut kutusuna örnek yönlendirme metni yazılır.',
        animationId: 'a20-1',
        learningPurpose: 'Prompt tanımını göstermek.',
      },
      {
        id: 'c20-2',
        phrase: 'konuyu, istediğimiz biçimi',
        visualAction: 'Konu, Biçim, Anlatım Tonu ve Sınırlamalar rozetleri sırayla vurgulanır.',
        animationId: 'a20-2',
        learningPurpose: 'İyi komutun 4 öğesini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Komut (Prompt) yazım arayüzü ve 4 yapı taşı',
      cameraBehavior: 'Komut kutusuna hafif yaklaşma',
    },
    typography: {
      headline: 'Komut (Prompt) Yazımı',
      labels: ['Konu', 'Biçim', 'Anlatım Tonu', 'Sınırlamalar'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'Komut metninin yazılması ve 4 bileşenin vurgulanması',
      supportingAnimations: ['Bileşen rozetleri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['soft-pop', 'tick'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Her bileşen farklı renkte ama koyu metinli'],
  },
  {
    sceneId: 'prompt-before-after',
    title: 'Belirsiz ve Açık Komut Karşılaştırması',
    learningObjective: 'Açık ve ayrıntılı komutların önemini kavramak.',
    archetype: 'before-after',
    narrationScript:
      'Yapay zekâya yalnızca "Şehir çiz." dersek nasıl bir şehir istediğimizi tam olarak anlatmamış oluruz. Ancak gelecekteki bir şehri, yüksek binalar ve uçan araçlarla parlak renklerde tasvir etmesini istersek beklentimizi daha açık ifade etmiş oluruz. Açık komutlar, istediğimiz sonuca ulaşmamızı kolaylaştırır.',
    narrationSegments: [
      {
        id: 's21-1',
        text: 'Yapay zekâya yalnızca "Şehir çiz." dersek nasıl bir şehir istediğimizi tam olarak anlatmamış oluruz.',
      },
      {
        id: 's21-2',
        text: 'Ancak gelecekteki bir şehri, yüksek binalar ve uçan araçlarla parlak renklerde tasvir etmesini istersek beklentimizi daha açık ifade etmiş oluruz. Açık komutlar, istediğimiz sonuca ulaşmamızı kolaylaştırır.',
      },
    ],
    visualTransformation: {
      initialState: 'İki ayrı görsel üretim komutu alanı yan yana görünür.',
      action: 'Solda "Şehir çiz." belirsiz bir siluet üretirken sağda ayrıntılı komutla parlak yüksek binalar ve uçan araçlar oluşur.',
      finalState: 'Belirsiz ve açık komut çıktıları arasındaki kalite farkı netleşir.',
      physicalMovement: 'Sağdaki şehirde gökdelenlerin yükselmesi ve uçan araçların hareket etmesi.',
      educationalMeaning: 'Ayrıntılı komut, sonucu doğrudan iyileştirir.',
    },
    cueBeats: [
      {
        id: 'c21-1',
        phrase: 'Şehir çiz',
        visualAction: 'Solda belirsiz, sade gri şehir taslağı oluşur.',
        animationId: 'a21-1',
        learningPurpose: 'Belirsiz komutun zayıf sonucunu göstermek.',
      },
      {
        id: 'c21-2',
        phrase: 'yüksek binalar ve uçan araçlarla',
        visualAction: 'Sağda parlak renkli yüksek binalar ve uçan araçlar ortaya çıkar.',
        animationId: 'a21-2',
        learningPurpose: 'Açık komutun zengin sonucunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Yan yana Belirsiz Komut vs Açık Komut önizleme ekranları',
      cameraBehavior: 'Sağdaki zengin çıktıya hafif odak',
    },
    typography: {
      headline: 'Belirsiz ve Açık Komut',
      labels: ['Belirsiz: "Şehir çiz."', 'Açık: Yüksek binalar, uçan araçlar, parlak renkler'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Sağdaki şehir katmanlarının ve uçan araçların canlanması',
      supportingAnimations: ['Karşılaştırma onay rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki ekran net etiketli'],
  },
  {
    sceneId: 'prompt-iteration',
    title: 'Aşamalı Komut Geliştirme',
    learningObjective: 'İlk çıktının geliştirilmesi için düzeltme komutları kullanılabileceğini öğrenmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'İstediğimiz sonuca her zaman ilk komutta ulaşamayabiliriz. Bu durumda ilk çıktıyı inceler ve yeni komutlar vererek geliştiririz. Örneğin "Metni yarıya indir." diyerek daha kısa bir sonuç isteyebiliriz. Böylece çalışmamızı aşamalı olarak iyileştiririz.',
    narrationSegments: [
      {
        id: 's22-1',
        text: 'İstediğimiz sonuca her zaman ilk komutta ulaşamayabiliriz. Bu durumda ilk çıktıyı inceler ve yeni komutlar vererek geliştiririz.',
      },
      {
        id: 's22-2',
        text: 'Örneğin "Metni yarıya indir." diyerek daha kısa bir sonuç isteyebiliriz. Böylece çalışmamızı aşamalı olarak iyileştiririz.',
      },
    ],
    visualTransformation: {
      initialState: 'Ekranda uzun, yoğun bir ilk metin çıktısı görünür.',
      action: '"Metni yarıya indir." komutu girilince metin görsel olarak kısalır ve düzenli özet kartına dönüşür.',
      finalState: 'Kısa, öz ve düzenli ikinci çıktı görünür.',
      physicalMovement: 'Uzun metin blokunun sıkışıp kısalması ve düzenli maddelere dönüşmesi.',
      educationalMeaning: 'Komut yazımı tek seferlik değil, yinelemeli (iteratif) bir süreçtir.',
    },
    cueBeats: [
      {
        id: 'c22-1',
        phrase: 'Metni yarıya indir',
        visualAction: 'Düzeltme komutu girilir ve uzun metin daralır.',
        animationId: 'a22-1',
        learningPurpose: 'Geliştirme komutunu göstermek.',
      },
      {
        id: 'c22-2',
        phrase: 'aşamalı olarak iyileştiririz',
        visualAction: 'Kısa ve düzenli çıktı kartı onaylanır.',
        animationId: 'a22-2',
        learningPurpose: 'Aşamalı iyileştirmeyi pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Uzun metin → Düzeltme komutu → Kısa düzenli metin dönüşümü',
      cameraBehavior: 'Dönüşen metin alanına odak',
    },
    typography: {
      headline: 'Aşamalı Komut Geliştirme',
      labels: ['İlk Çıktı (Uzun)', 'Komut: "Metni yarıya indir."', 'İyileştirilmiş Çıktı'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Metin kutusunun yarıya küçülüp düzenlenmesi',
      supportingAnimations: ['Adım 1 → Adım 2 göstergesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-whoosh', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Gerçek okunabilir metin küçülür'],
  },
  {
    sceneId: 'prompt-safety-creativity',
    title: 'Güvenli Komut Yazımı ve İnsan Yaratıcılığı',
    learningObjective: 'Kişisel veri paylaşmamak ve yaratıcı süreçte insanın rolünü anlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Komut yazarken kişisel bilgilerimizi paylaşmamalı ve birbiriyle çelişen ifadeler kullanmamalıyız. Ayrıca yapay zekâ bizim yerimize yaratıcı sürecin sahibi değildir. Örneğin bir robotun rüya gördüğü bir hikâyeyi kurgulayan, olayları belirleyen ve ana fikri oluşturan insandır. Yapay zekâ ise bu süreçte yardımcı olabilir.',
    narrationSegments: [
      {
        id: 's23-1',
        text: 'Komut yazarken kişisel bilgilerimizi paylaşmamalı ve birbiriyle çelişen ifadeler kullanmamalıyız.',
      },
      {
        id: 's23-2',
        text: 'Ayrıca yapay zekâ bizim yerimize yaratıcı sürecin sahibi değildir. Örneğin bir robotun rüya gördüğü bir hikâyeyi kurgulayan, olayları belirleyen ve ana fikri oluşturan insandır. Yapay zekâ ise bu süreçte yardımcı olabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Komut giriş alanında ad, adres ve telefon bilgileri içeren güvensiz örnek görünür.',
      action: 'Kişisel veri alanları temizlenir; ardından insanın kurguladığı hikâye fikri yapay zekâ desteğiyle tamamlanır.',
      finalState: 'Güvenli komut + insan yaratıcılığı merkezi netleşir.',
      physicalMovement: 'Kişisel verilerin silinmesi ve insan fikrinden yardımcı araca bağ kurulması.',
      educationalMeaning: 'Kişisel veriyi koru, yaratıcılığın sahibi insan kal.',
    },
    cueBeats: [
      {
        id: 'c23-1',
        phrase: 'kişisel bilgilerimizi',
        visualAction: 'Ad, adres ve telefon alanları kırmızıyla işaretlenip silinir.',
        animationId: 'a23-1',
        learningPurpose: 'Kişisel veri riskini göstermek.',
      },
      {
        id: 'c23-2',
        phrase: 'ana fikri oluşturan insandır',
        visualAction: 'İnsan hikâye kurgusu öne çıkar, yapay zekâ yardımcı araç olarak bağlanır.',
        animationId: 'a23-2',
        learningPurpose: 'İnsan yaratıcılığını vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Güvenli komut filtresi + İnsan kurgusu / Yardımcı YZ şeması',
      cameraBehavior: 'Temizleme işleminden yaratıcılık şemasına odak',
    },
    typography: {
      headline: 'Güvenli Komut ve Yaratıcılık',
      labels: ['Kişisel Veri Paylaşma', 'Kurgu ve Ana Fikir: İnsan', 'Yardımcı: Yapay Zekâ'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Kişisel verilerin silinmesi ve insan-YZ rol ayrımı',
      supportingAnimations: ['Güvenlik kalkanı onayı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Silinen alanlar yüksek kontrastla netleştirilir'],
  },

  // BÖLÜM 4 – DEĞERLENDİRME, VERİMLİLİK VE YANILGILAR
  {
    sceneId: 'efficiency-definition',
    title: 'Verimlilik Sadece Hız Değildir',
    learningObjective: 'Verimliliğin hız, doğruluk ve düzeltme ihtiyacıyla ilişkisini anlamak.',
    archetype: 'before-after',
    narrationScript:
      'Yapay zekâ araçlarını değerlendirirken yalnızca ne kadar hızlı çalıştıklarına bakamayız. Verimlilik, doğru ve amaca uygun sonuca makul sürede ve az düzeltmeyle ulaşmaktır. Çok hızlı hazırlanan ancak birçok hata içeren bir metin verimli değildir.',
    narrationSegments: [
      {
        id: 's24-1',
        text: 'Yapay zekâ araçlarını değerlendirirken yalnızca ne kadar hızlı çalıştıklarına bakamayız.',
      },
      {
        id: 's24-2',
        text: 'Verimlilik, doğru ve amaca uygun sonuca makul sürede ve az düzeltmeyle ulaşmaktır. Çok hızlı hazırlanan ancak birçok hata içeren bir metin verimli değildir.',
      },
    ],
    visualTransformation: {
      initialState: 'Yan yana iki çalışma ekranı: Araç A (Çok Hızlı) ve Araç B (Dengeli).',
      action: 'Araç A hemen biter ama çok sayıda hata düzeltme çubuğu eklenir; Araç B kısa sürede doğru sonuç verir.',
      finalState: 'Toplam süre + doğruluk kıyaslamasında Araç B verimli olarak öne çıkar.',
      physicalMovement: 'Zaman çubuklarının dolması ve Araç A’da düzeltme süresinin uzaması.',
      educationalMeaning: 'Verimlilik = Hız + Doğruluk + Az Düzeltme.',
    },
    cueBeats: [
      {
        id: 'c24-1',
        phrase: 'doğru ve amaca uygun',
        visualAction: 'Araç B doğru ve az düzeltmeli çıktıyı tamamlar.',
        animationId: 'a24-1',
        learningPurpose: 'Doğruluk ölçütünü göstermek.',
      },
      {
        id: 'c24-2',
        phrase: 'birçok hata içeren',
        visualAction: 'Araç A’da hata işaretleri ve uzun düzeltme çubuğu belirir.',
        animationId: 'a24-2',
        learningPurpose: 'Hatalı hızın verimsizliğini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Araç A (Hızlı ama hatalı) vs Araç B (Makul süre, doğru) zaman çubukları',
      cameraBehavior: 'İki ekran arası karşılaştırma',
    },
    typography: {
      headline: 'Verimlilik Nedir?',
      labels: ['Hızlı + Çok Hata = Verimsiz', 'Makul Süre + Az Düzeltme = Verimli'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İki zaman ve düzeltme çubuğunun canlı dolması',
      supportingAnimations: ['Hata sayaçları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Renk ve ikonlarla net verimlilik ayrımı'],
  },
  {
    sceneId: 'output-verification',
    title: 'Yapay Zekâ Çıktısını Denetleme',
    learningObjective: 'Yapay zekâ çıktılarının eleştirel biçimde incelenmesi gerektiğini kavramak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Yapay zekânın oluşturduğu ilk sonucu doğrudan kabul etmemeliyiz. Bir metin hazırladığında bilgilerin doğru olup olmadığını, güvenilir kaynaklardan kontrol etmeliyiz. Görsel oluşturduğunda ise istediğimiz ayrıntıların eksiksiz bulunup bulunmadığını incelemeliyiz.',
    narrationSegments: [
      {
        id: 's25-1',
        text: 'Yapay zekânın oluşturduğu ilk sonucu doğrudan kabul etmemeliyiz.',
      },
      {
        id: 's25-2',
        text: 'Bir metin hazırladığında bilgilerin doğru olup olmadığını, güvenilir kaynaklardan kontrol etmeliyiz. Görsel oluşturduğunda ise istediğimiz ayrıntıların eksiksiz bulunup bulunmadığını incelemeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Yapay zekânın ürettiği bir fen bilgisi açıklaması ekranda görünür.',
      action: 'Denetim merceği metni tarar; güvenilir ders kaynağıyla karşılaştırıp doğru ve hatalı ifadeleri ayırır.',
      finalState: 'Denetlenmiş ve düzeltilmiş metin kartı oluşur.',
      physicalMovement: 'Tarama merceğinin metin satırları üzerinde kayması ve kaynak eşleştirmesi.',
      educationalMeaning: 'Çıktılar güvenilir kaynaklardan doğrulanmalıdır.',
    },
    cueBeats: [
      {
        id: 'c25-1',
        phrase: 'doğrudan kabul etmemeliyiz',
        visualAction: 'Denetim merceği metin üzerinde taramaya başlar.',
        animationId: 'a25-1',
        learningPurpose: 'Eleştirel bakışı başlatmak.',
      },
      {
        id: 'c25-2',
        phrase: 'güvenilir kaynaklardan kontrol',
        visualAction: 'Güvenilir ders kaynağı penceresi açılır ve ifadeler karşılaştırılır.',
        animationId: 'a25-2',
        learningPurpose: 'Kaynak doğrulamayı göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Üretilen fen açıklaması + Güvenilir kaynak doğrulama penceresi',
      cameraBehavior: 'Karşılaştırma satırına hafif yaklaşma',
    },
    typography: {
      headline: 'Çıktıyı Denetleme',
      labels: ['YZ Çıktısı', 'Güvenilir Kaynak', 'Doğrulama'],
      estimatedWordCount: 6,
    },
    motionDesign: {
      primaryAnimation: 'Tarama merceği ve kaynak karşılaştırma çizgileri',
      supportingAnimations: ['Doğru/hatalı ifade işaretlemesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Metinler net ve yüksek kontrastlı'],
  },
  {
    sceneId: 'ai-accuracy-myth',
    title: 'Birinci Yanılgı: Yapay Zekâ Her Zaman Doğrudur',
    learningObjective: 'Yapay zekâ çıktılarının yüzde 100 doğru ve tarafsız olmadığını anlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Yaygın yanılgılardan biri, yapay zekânın her zaman yüzde yüz doğru ve tarafsız sonuçlar verdiğini düşünmektir. Oysa bu sistemler insan verileriyle eğitilir. Bu nedenle önyargılı sonuçlar üretebilir veya gerçekte var olmayan bilgileri doğruymuş gibi sunabilir. Bu yüzden bilgileri güvenilir kaynaklardan teyit etmeliyiz.',
    narrationSegments: [
      {
        id: 's26-1',
        text: 'Yaygın yanılgılardan biri, yapay zekânın her zaman yüzde yüz doğru ve tarafsız sonuçlar verdiğini düşünmektir.',
      },
      {
        id: 's26-2',
        text: 'Oysa bu sistemler insan verileriyle eğitilir. Bu nedenle önyargılı sonuçlar üretebilir veya gerçekte var olmayan bilgileri doğruymuş gibi sunabilir. Bu yüzden bilgileri güvenilir kaynaklardan teyit etmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Yapay zekâ ekranında kesinmiş gibi sunulan bir bilgi kartı görünür.',
      action: 'Kaynak kontrolü yapıldığında bilgiyle gerçek veri arasında tutarsızlık ortaya çıkar ve yanılgı etiketi açılır.',
      finalState: 'Yanılgı çürütülür: "İnsan verisi → Hata/Önyargı olabilir → Teyit et".',
      physicalMovement: 'Kesin görünen kartın kaynak kontrolüyle uyarılıp düzeltilmesi.',
      educationalMeaning: 'Yapay zekâ yanılabilir ve halüsinasyon/önyargı üretebilir.',
    },
    cueBeats: [
      {
        id: 'c26-1',
        phrase: 'yüzde yüz doğru',
        visualAction: 'Yanılgı iddiası kartı ekranda belirir.',
        animationId: 'a26-1',
        learningPurpose: 'Yaygın yanılgıyı göstermek.',
      },
      {
        id: 'c26-2',
        phrase: 'var olmayan bilgileri',
        visualAction: 'Tutarsızlık alarmı ve teyit gereksinimi vurgulanır.',
        animationId: 'a26-2',
        learningPurpose: 'Yanılgının nedenini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Yanıt kartı ↔ Gerçek kaynak tutarsızlık kontrolü',
      cameraBehavior: 'Tutarsızlık noktasına yaklaşma',
    },
    typography: {
      headline: 'Yanılgı 1: Her Zaman Doğru mu?',
      labels: ['Yanılgı: %100 Doğru', 'Gerçek: Önyargı ve Hata Olabilir', 'Kaynaklardan Teyit Et'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Yanıtın kaynakla çarpıştırılıp tutarsızlığın açılması',
      supportingAnimations: ['Uyarı rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['wrong', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Uyarılar net ve korkutucu olmayan renklerde'],
  },
  {
    sceneId: 'human-creativity-myth',
    title: 'İkinci Yanılgı: Yapay Zekâ İnsan Yaratıcılığının Yerini Alır',
    learningObjective: 'İnsan yaratıcılığının ve denetiminin önemini kavramak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Bir diğer yanılgı da yapay zekânın insan yaratıcılığının tamamen yerini alabileceğini düşünmektir. Oysa hangi içeriğin üretileceğine karar veren, komutu yazan ve ortaya çıkan sonucu denetleyen insandır. Yapay zekâ, insanın yaratıcılığını destekleyen bir araçtır.',
    narrationSegments: [
      {
        id: 's27-1',
        text: 'Bir diğer yanılgı da yapay zekânın insan yaratıcılığının tamamen yerini alabileceğini düşünmektir.',
      },
      {
        id: 's27-2',
        text: 'Oysa hangi içeriğin üretileceğine karar veren, komutu yazan ve ortaya çıkan sonucu denetleyen insandır. Yapay zekâ, insanın yaratıcılığını destekleyen bir araçtır.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir hikâye hazırlama çalışma alanında insan fikri ve yapay zekâ taslağı görünür.',
      action: 'İnsan fikirleri komuta dönüşür, yapay zekâ taslak üretir, insan taslağı düzenleyip son hâlini verir.',
      finalState: 'Yönetici ve denetleyici merkezde insan, yardımcı konumda yapay zekâ netleşir.',
      physicalMovement: 'Fikirden taslağa, taslaktan insan düzenlemesiyle son esere dönüşüm döngüsü.',
      educationalMeaning: 'Yaratıcılık ve son karar insana aittir.',
    },
    cueBeats: [
      {
        id: 'c27-1',
        phrase: 'komutu yazan',
        visualAction: 'İnsan fikri komut alanına aktarılır ve taslak oluşur.',
        animationId: 'a27-1',
        learningPurpose: 'Başlatıcı insan rolünü göstermek.',
      },
      {
        id: 'c27-2',
        phrase: 'destekleyen bir araçtır',
        visualAction: 'İnsan taslağı düzenler ve son eseri tamamlar.',
        animationId: 'a27-2',
        learningPurpose: 'Denetleyici ve yaratıcı insan rolünü göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'İnsan Fikri → YZ Taslağı → İnsan Düzenlemesi → Son Eser',
      cameraBehavior: 'Döngü boyunca yumuşak takip',
    },
    typography: {
      headline: 'Yanılgı 2: Yaratıcılık Kimde?',
      labels: ['Fikir: İnsan', 'Taslak: Yapay Zekâ', 'Denetim ve Son Hâl: İnsan'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Taslak belgesinin insan düzenlemesiyle son esere dönüşmesi',
      supportingAnimations: ['Rol halkalarının bağlanması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İnsan rolü vurgulu'],
  },

  // BÖLÜM 5 – YAPAY ZEKÂ, ETİK VE HUKUK
  {
    sceneId: 'privacy-protection',
    title: 'Kişisel Veriler ve Mahremiyet',
    learningObjective: 'Kişisel verilerin korunmasının önemini kavramak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Yapay zekâ araçlarını kullanırken adımızı, adresimizi, telefon numaramızı ve kişisel fotoğraflarımızı gelişigüzel paylaşmamalıyız. Başkalarına ait görüntü ve bilgileri izinsiz kullanmak da mahremiyet ihlaline neden olabilir.',
    narrationSegments: [
      {
        id: 's28-1',
        text: 'Yapay zekâ araçlarını kullanırken adımızı, adresimizi, telefon numaramızı ve kişisel fotoğraflarımızı gelişigüzel paylaşmamalıyız.',
      },
      {
        id: 's28-2',
        text: 'Başkalarına ait görüntü ve bilgileri izinsiz kullanmak da mahremiyet ihlaline neden olabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Komut giriş kutusunda ad, adres, telefon ve kişisel fotoğraf kartları görünür.',
      action: 'Kullanıcı bu hassas verileri tek tek kaldırır ve yerini güvenli anonim komut alır.',
      finalState: 'Kişisel veriden arındırılmış güvenli komut onaylanır.',
      physicalMovement: 'Hassas veri etiketlerinin kilitlenip kutudan çıkarılması.',
      educationalMeaning: 'Kişisel veri ve başkalarının mahremiyeti korunmalıdır.',
    },
    cueBeats: [
      {
        id: 'c28-1',
        phrase: 'adımızı, adresimizi',
        visualAction: 'Ad, adres, telefon ve fotoğraf etiketleri uyarı alır ve kaldırılır.',
        animationId: 'a28-1',
        learningPurpose: 'Kişisel veri örneklerini göstermek.',
      },
      {
        id: 'c28-2',
        phrase: 'mahremiyet ihlaline',
        visualAction: 'Başkalarının görüntüsü uyarısı ve güvenli komut onayı görünür.',
        animationId: 'a28-2',
        learningPurpose: 'Mahremiyet ilkesini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Komut güvenliği simülasyonu (Hassas veriyi çıkar → Güvenli komut)',
      cameraBehavior: 'Komut alanına yakın odak',
    },
    typography: {
      headline: 'Kişisel Veriler ve Mahremiyet',
      labels: ['Ad • Adres • Telefon • Fotoğraf', 'Paylaşma!', 'Güvenli Komut'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Hassas bilgilerin kaldırılıp güvenli komutun oluşması',
      supportingAnimations: ['Mahremiyet kalkanı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Örnek veriler temsili (gerçek kişi bilgisi değil)'],
  },
  {
    sceneId: 'copyright-responsibility',
    title: 'Telif Hakkı ve Emeğe Saygı',
    learningObjective: 'Başkalarının eserlerine saygı gösterilmesi ve yapay zekâ desteğinin dürüstçe belirtilmesi gerektiğini anlamak.',
    archetype: 'before-after',
    narrationScript:
      'Yapay zekâ ile hazırladığımız çalışmalarda telif haklarına saygı göstermeliyiz. Başkasının eserini izinsiz kullanmak veya yapay zekâ desteğiyle oluşturduğumuz bir çalışmayı tamamen kendi emeğimizmiş gibi sunmak doğru değildir. Eserlerin kullanım izinlerini kontrol etmeli ve yararlandığımız yapay zekâ desteğini belirtmeliyiz.',
    narrationSegments: [
      {
        id: 's29-1',
        text: 'Yapay zekâ ile hazırladığımız çalışmalarda telif haklarına saygı göstermeliyiz.',
      },
      {
        id: 's29-2',
        text: 'Başkasının eserini izinsiz kullanmak veya yapay zekâ desteğiyle oluşturduğumuz bir çalışmayı tamamen kendi emeğimizmiş gibi sunmak doğru değildir. Eserlerin kullanım izinlerini kontrol etmeli ve yararlandığımız yapay zekâ desteğini belirtmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir öğrencinin hazırladığı dijital posterde kaynaksız bir görsel yer alır.',
      action: 'Kullanım izni kontrol edilir, kaynak eklenir ve çalışmanın altına "Yapay zekâ desteğiyle hazırlandı" notu eklenir.',
      finalState: 'Telife saygılı ve şeffaf kaynaklı poster tamamlanır.',
      physicalMovement: 'Eksik izin rozetinin kaynak ve şeffaflık etiketine dönüşmesi.',
      educationalMeaning: 'Emeğe saygı, izin kontrolü ve dürüst beyan.',
    },
    cueBeats: [
      {
        id: 'c29-1',
        phrase: 'izinsiz kullanmak',
        visualAction: 'Poster içindeki eserin izin kontrolü açılır.',
        animationId: 'a29-1',
        learningPurpose: 'Telif kontrolünü göstermek.',
      },
      {
        id: 'c29-2',
        phrase: 'desteğini belirtmeliyiz',
        visualAction: 'Kaynak bilgisi ve "YZ desteği belirtildi" etiketi postere eklenir.',
        animationId: 'a29-2',
        learningPurpose: 'Dürüstlük ve şeffaflığı göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Dijital poster öncesi (kaynaksız) → sonrası (izinli ve şeffaf)',
      cameraBehavior: 'Poster alt bilgi bandına yaklaşma',
    },
    typography: {
      headline: 'Telif Hakkı ve Emeğe Saygı',
      labels: ['İzin Kontrolü', 'Kaynak Gösterimi', 'YZ Desteğini Belirt'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Posterin izin ve şeffaflık etiketiyle güncellenmesi',
      supportingAnimations: ['Kaynak doğrulama işareti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Net şeffaflık etiketi'],
  },
  {
    sceneId: 'deepfake-definition',
    title: 'Deepfake Nedir?',
    learningObjective: 'Deepfake kavramını öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Deepfake, yapay zekâ kullanılarak gerçek kişilerin yüzlerinin veya seslerinin taklit edilmesiyle oluşturulan sahte içeriklerdir. Bu içerikler, bir kişinin gerçekte söylemediği sözleri söylemiş veya yapmadığı bir şeyi yapmış gibi görünmesine neden olabilir.',
    narrationSegments: [
      {
        id: 's30-1',
        text: 'Deepfake, yapay zekâ kullanılarak gerçek kişilerin yüzlerinin veya seslerinin taklit edilmesiyle oluşturulan sahte içeriklerdir.',
      },
      {
        id: 's30-2',
        text: 'Bu içerikler, bir kişinin gerçekte söylemediği sözleri söylemiş veya yapmadığı bir şeyi yapmış gibi görünmesine neden olabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Temsili ve kurgu olduğu açıkça belirtilen bir video karesi ile ses dalgası görünür.',
      action: 'Sentetik katman yüz ve ses dalgası üzerine yerleşerek taklit içerik oluşturur ve "SENTETİK / SAHTE" damgası belirir.',
      finalState: 'Deepfake’in yüz ve ses taklidi mekanizması netleşir.',
      physicalMovement: 'Sentetik maske ızgarasının yüz şemasına yerleşmesi ve ses dalgasının biçim değiştirmesi.',
      educationalMeaning: 'Deepfake, gerçek kişi taklidine dayanan sahte dijital içeriktir.',
    },
    cueBeats: [
      {
        id: 'c30-1',
        phrase: 'yüzlerinin veya seslerinin taklit',
        visualAction: 'Temsili yüz şeması ve ses dalgası üzerinde sentetik katman aktifleşir.',
        animationId: 'a30-1',
        learningPurpose: 'Yüz ve ses taklidini göstermek.',
      },
      {
        id: 'c30-2',
        phrase: 'söylemediği sözleri',
        visualAction: 'Sahte içerik uyarı etiketi belirginleşir.',
        animationId: 'a30-2',
        learningPurpose: 'Yanıltıcı etkiyi göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Temsili video karesi + yüz/ses sentetik katman şeması',
      cameraBehavior: 'Temsili yüz/ses katmanına kontrollü odak',
    },
    typography: {
      headline: 'Deepfake Nedir?',
      labels: ['Temsili Örnek', 'Yüz ve Ses Taklidi', 'Sahte İçerik'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Sentetik katmanın yüz ve ses dalgasını dönüştürmesi',
      supportingAnimations: ['Temsili uyarı bandı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: { sfx: ['soft-whoosh', 'wrong'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Gerçek kişi yüzü kullanılmaz, açıkça temsili şema kullanılır'],
  },
  {
    sceneId: 'manipulation',
    title: 'Manipülasyon ve Sahte İçerikler',
    learningObjective: 'Manipülasyon kavramını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      'Manipülasyon, insanların düşüncelerini ve kararlarını etkilemek için bilgilerin yanıltıcı biçimde sunulmasıdır. Sahte içerikler insanların yanlış kararlar vermesine veya bir kişinin itibarının zarar görmesine neden olabilir. Şüpheli içerikleri hemen paylaşmamalı, güvenilir kaynaklardan araştırmalı ve gerektiğinde bir yetişkine bildirmeliyiz.',
    narrationSegments: [
      {
        id: 's31-1',
        text: 'Manipülasyon, insanların düşüncelerini ve kararlarını etkilemek için bilgilerin yanıltıcı biçimde sunulmasıdır.',
      },
      {
        id: 's31-2',
        text: 'Sahte içerikler insanların yanlış kararlar vermesine veya bir kişinin itibarının zarar görmesine neden olabilir. Şüpheli içerikleri hemen paylaşmamalı, güvenilir kaynaklardan araştırmalı ve gerektiğinde bir yetişkine bildirmeliyiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Orijinal bir haber başlığı ve görseli görünür.',
      action: 'Bilginin bir kısmı değiştirilerek yanıltıcı başlığa dönüşür; ardından orijinal ile karşılaştırılıp "Paylaşma • Araştır • Bildir" adımları açılır.',
      finalState: 'Manipülasyonun mekanizması ve doğru öğrenci davranışı netleşir.',
      physicalMovement: 'Başlıktaki kelimenin değişip çarpıtılması ve doğrulama kalkanının açılması.',
      educationalMeaning: 'Manipülasyona karşı dur: Paylaşma, araştır, yetişkine bildir.',
    },
    cueBeats: [
      {
        id: 'c31-1',
        phrase: 'yanıltıcı biçimde sunulmasıdır',
        visualAction: 'Haber başlığı yanıltıcı biçime dönüşür ve orijinalle karşılaştırılır.',
        animationId: 'a31-1',
        learningPurpose: 'Manipülasyonu somutlaştırmak.',
      },
      {
        id: 'c31-2',
        phrase: 'hemen paylaşmamalı',
        visualAction: 'Paylaşma / Araştır / Yetişkine Bildir adımları belirir.',
        animationId: 'a31-2',
        learningPurpose: 'Doğru tepkiyi göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Orijinal haber ↔ Manipüle edilmiş başlık karşılaştırması',
      cameraBehavior: 'Başlık değişimine odak',
    },
    typography: {
      headline: 'Manipülasyon ve Sahte İçerik',
      labels: ['Orijinal Bilgi', 'Yanıltıcı Başlık', 'Paylaşma • Araştır • Bildir'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Haber başlığının çarpıtılması ve 3 koruyucu adımın açılması',
      supportingAnimations: ['Karşılaştırma çizgisi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Haber kartı gerçek okunabilir Türkçe metin içerir'],
  },
  {
    sceneId: 'deepfake-detection',
    title: 'Deepfake İçerikleri Nasıl Fark Edebiliriz?',
    learningObjective: 'Sahte video ve seslerde dikkat edilebilecek işaretleri tanımak.',
    archetype: 'macro-focus',
    narrationScript:
      'Şüpheli videoları incelerken bazı ayrıntılara dikkat edebiliriz. Konuşan kişinin dudak hareketleriyle ses arasında uyumsuzluk var mı? Göz kırpma hareketleri doğal mı? Yüzün çevresindeki gölgelerde gariplikler bulunuyor mu? Bu işaretler içeriği sorgulamamıza yardımcı olabilir. Ancak tek bir işaret, videonun kesinlikle sahte olduğunu kanıtlamaz.',
    narrationSegments: [
      {
        id: 's32-1',
        text: 'Şüpheli videoları incelerken bazı ayrıntılara dikkat edebiliriz. Konuşan kişinin dudak hareketleriyle ses arasında uyumsuzluk var mı?',
      },
      {
        id: 's32-2',
        text: 'Göz kırpma hareketleri doğal mı? Yüzün çevresindeki gölgelerde gariplikler bulunuyor mu?',
      },
      {
        id: 's32-3',
        text: 'Bu işaretler içeriği sorgulamamıza yardımcı olabilir. Ancak tek bir işaret, videonun kesinlikle sahte olduğunu kanıtlamaz.',
      },
    ],
    visualTransformation: {
      initialState: 'Temsili bir video karesi genel planda görünür.',
      action: 'İnceleme merceği sırayla 1) Dudak–ses uyumu, 2) Göz kırpma, 3) Yüz çevresi gölgelerine yakınlaşır.',
      finalState: '3 ipucu listelenir ve "Tek işaret kesin kanıt değildir" uyarısı vurgulanır.',
      physicalMovement: 'Yakın plan merceğinin üç bölge arasında sırayla kayması.',
      educationalMeaning: 'Şüpheli işaretler sorgulama başlatır ama tek başına kesin kanıt sayılmaz.',
    },
    cueBeats: [
      {
        id: 'c32-1',
        phrase: 'dudak hareketleriyle ses',
        visualAction: 'Mercek dudak–ses eşleşme bölgesine yakınlaşır.',
        animationId: 'a32-1',
        learningPurpose: 'İlk ipucunu göstermek.',
      },
      {
        id: 'c32-2',
        phrase: 'Göz kırpma',
        visualAction: 'Mercek göz ve yüz çevresi gölgelerine kayar.',
        animationId: 'a32-2',
        learningPurpose: 'Diğer iki ipucunu göstermek.',
      },
      {
        id: 'c32-3',
        phrase: 'kesinlikle sahte olduğunu kanıtlamaz',
        visualAction: 'Alt uyarı bandı belirir: Tek işaret kesin kanıt değildir.',
        animationId: 'a32-3',
        learningPurpose: 'Bilimsel/eleştirel ihtiyatı vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Temsili video karesi ve hareketli macro inceleme merceği',
      cameraBehavior: 'Üç bölgeye sırayla yakın plan kaydırma',
    },
    typography: {
      headline: 'Deepfake İpuçlarını İnceleme',
      labels: ['Dudak–Ses Uyumu', 'Göz Kırpma', 'Yüz Çevresi Gölgeleri', 'Tek İşaret Kesin Kanıt Değildir'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İnceleme merceğinin 3 noktaya kayarak yaklaşması',
      supportingAnimations: ['İpucu rozetleri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Temsili vektör portre şeması, gerçek kişi değil'],
  },
  {
    sceneId: 'ai-legal-responsibility',
    title: 'Yapay Zekâ ve Hukuki Sorumluluk',
    learningObjective: 'Yapay zekâ kullanımında adalet, telif ve sorumluluk ilişkisini anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Yapay zekâ ve hukuk, bu sistemlerin kullanımında ortaya çıkan adalet, telif ve sorumluluk konularını inceler. Örneğin bir sağlık uygulaması yanlış öneride bulunursa teknoloji şirketinin güvenli bir sistem geliştirme, kullanıcının ise öneriyi kontrol etme sorumluluğu vardır. Bilgisayarın böyle söylediğini belirtmek, kişinin sorumluluğunu ortadan kaldırmaz.',
    narrationSegments: [
      {
        id: 's33-1',
        text: 'Yapay zekâ ve hukuk, bu sistemlerin kullanımında ortaya çıkan adalet, telif ve sorumluluk konularını inceler.',
      },
      {
        id: 's33-2',
        text: 'Örneğin bir sağlık uygulaması yanlış öneride bulunursa teknoloji şirketinin güvenli bir sistem geliştirme, kullanıcının ise öneriyi kontrol etme sorumluluğu vardır. Bilgisayarın böyle söylediğini belirtmek, kişinin sorumluluğunu ortadan kaldırmaz.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir sağlık uygulamasının yanlış öneri verdiği temsili senaryo görünür.',
      action: 'Sorumluluk akışı sırayla 4 unsuru gösterir: Teknoloji Şirketi → Kullanıcı → Yasa Koyucu → Mağdur.',
      finalState: 'Sorumluluğun paylaşılan ve denetlenebilir yapısı netleşir.',
      physicalMovement: '4 sorumluluk kartının akış çizgisi boyunca sırayla bağlanması.',
      educationalMeaning: '"Bilgisayar söyledi" demek sorumluluğu ortadan kaldırmaz.',
    },
    cueBeats: [
      {
        id: 'c33-1',
        phrase: 'sağlık uygulaması',
        visualAction: 'Sağlık uygulaması yanlış öneri senaryosu açılır.',
        animationId: 'a33-1',
        learningPurpose: 'Somut senaryoyu kurmak.',
      },
      {
        id: 'c33-2',
        phrase: 'teknoloji şirketinin',
        visualAction: 'Şirket, Kullanıcı, Yasa Koyucu ve Mağdur sorumluluk akışı tamamlanır.',
        animationId: 'a33-2',
        learningPurpose: 'Çok paydaşlı hukuki sorumluluğu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Sağlık senaryosu + 4 aşamalı sorumluluk akışı',
      cameraBehavior: 'Akış boyunca soldan sağa takip',
    },
    typography: {
      headline: 'Yapay Zekâ ve Hukuki Sorumluluk',
      labels: ['Teknoloji Şirketi', 'Kullanıcı', 'Yasa Koyucu', 'Mağdur'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: '4 unsurun sırayla akış çizgisiyle bağlanması',
      supportingAnimations: ['Sorumluluk notu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['4 unsur ferah tek sıra akışta'],
  },
  {
    sceneId: 'ethics-summary',
    title: 'Etik ve Hukuk Kontrolü',
    learningObjective: 'Kişisel veri, telif, deepfake ve sorumluluk kavramlarını pekiştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir yapay zekâ çalışmasını paylaşmadan önce kendimize bazı sorular sormalıyız. Kişisel bilgileri korudum mu? Kullandığım eserin izinlerini kontrol ettim mi? İçeriğin doğruluğundan emin miyim? Bu sorulara dikkat etmek, teknolojiyi daha güvenli ve sorumlu kullanmamızı sağlar.',
    narrationSegments: [
      {
        id: 's34-1',
        text: 'Bir yapay zekâ çalışmasını paylaşmadan önce kendimize bazı sorular sormalıyız.',
      },
      {
        id: 's34-2',
        text: 'Kişisel bilgileri korudum mu? Kullandığım eserin izinlerini kontrol ettim mi? İçeriğin doğruluğundan emin miyim? Bu sorulara dikkat etmek, teknolojiyi daha güvenli ve sorumlu kullanmamızı sağlar.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir dijital paylaşım ekranı ve "Paylaş" düğmesi hazır bekler.',
      action: 'Paylaşım öncesi 4 kontrol sorusu sırayla taranıp onaylanır; ardından güvenli paylaşım açılır.',
      finalState: 'Güvenli ve sorumlu paylaşım onaylanır.',
      physicalMovement: '4 kontrol sorusunun sırayla işaretlenip paylaşım kilidini açması.',
      educationalMeaning: 'Paylaşmadan önce 4 etik/hukuk kontrolü.',
    },
    cueBeats: [
      {
        id: 'c34-1',
        phrase: 'Kişisel bilgileri',
        visualAction: 'Kişisel veri ve telif izni soruları kontrol edilip onaylanır.',
        animationId: 'a34-1',
        learningPurpose: 'İlk iki kontrolü göstermek.',
      },
      {
        id: 'c34-2',
        phrase: 'İçeriğin doğruluğundan',
        visualAction: 'Gerçeklik/doğruluk soruları onaylanır ve güvenli paylaşım açılır.',
        animationId: 'a34-2',
        learningPurpose: 'Doğruluk ve güvenli paylaşımı tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Paylaşım öncesi 4 soruluk etik kontrol listesi',
      cameraBehavior: 'Paylaşım onayına odak',
    },
    typography: {
      headline: 'Paylaşmadan Önce Kontrol Et',
      labels: ['Kişisel Veri Yok', 'Eser İzni Var', 'İçerik Gerçek', 'Bilgi Doğrulandı'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: '4 sorunun sırayla onaylanıp paylaşım kilidini açması',
      supportingAnimations: ['Güvenli paylaşım rozeti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Büyük onay işaretleri'],
  },

  // BÖLÜM 4 KAPANIŞ – SENTEZ VE ÖĞRENME KONTROLÜ
  {
    sceneId: 'ai-tools-summary',
    title: 'Konu Özeti',
    learningObjective: 'Konunun temel kavramlarını birbirleriyle ilişkilendirmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Artık yapay zekâ araçlarını daha yakından tanıyoruz. Her araç farklı bir görev için geliştirilir. Bu nedenle önce ihtiyacımızı belirlemeli, sonra uygun aracı seçmeliyiz. Açık ve anlaşılır komutlar vermeli, ortaya çıkan sonuçları mutlaka kontrol etmeliyiz. Kişisel verilerimizi korumalı, telif haklarına saygı göstermeli ve teknolojiyi sorumlu kullanmalıyız.',
    narrationSegments: [
      {
        id: 's35-1',
        text: 'Artık yapay zekâ araçlarını daha yakından tanıyoruz. Her araç farklı bir görev için geliştirilir. Bu nedenle önce ihtiyacımızı belirlemeli, sonra uygun aracı seçmeliyiz.',
      },
      {
        id: 's35-2',
        text: 'Açık ve anlaşılır komutlar vermeli, ortaya çıkan sonuçları mutlaka kontrol etmeliyiz. Kişisel verilerimizi korumalı, telif haklarına saygı göstermeli ve teknolojiyi sorumlu kullanmalıyız.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde yapay zekâ çalışma döngüsü halkası görünür.',
      action: 'Sırasıyla 5 temel kavram (Teknoloji/Araç, Araç Seçimi, Açık Komut, Çıktı Kontrolü, Etik & Sorumluluk) döngüye bağlanır.',
      finalState: 'Bütüncül 5 adımlı bilinçli kullanım döngüsü tamamlanır.',
      physicalMovement: 'Döngü kolunun 5 aşamayı sırayla bağlayarak ilerlemesi.',
      educationalMeaning: 'Tüm ünite kazanımlarının tek bir çalışma döngüsünde birleşmesi.',
    },
    cueBeats: [
      {
        id: 'c35-1',
        phrase: 'uygun aracı seçmeliyiz',
        visualAction: '1. Teknoloji/Araç ve 2. Uygun Araç Seçimi adımları döngüde yanar.',
        animationId: 'a35-1',
        learningPurpose: 'Seçim aşamasını özetlemek.',
      },
      {
        id: 'c35-2',
        phrase: 'mutlaka kontrol etmeliyiz',
        visualAction: '3. Açık Komut ve 4. Çıktı Kontrolü adımları bağlanır.',
        animationId: 'a35-2',
        learningPurpose: 'Kullanım ve kontrol aşamasını özetlemek.',
      },
      {
        id: 'c35-3',
        phrase: 'sorumlu kullanmalıyız',
        visualAction: '5. Etik ve Sorumluluk adımı döngüyü tamamlar.',
        animationId: 'a35-3',
        learningPurpose: 'Etik sorumluluğu vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: '5 adımlı dairesel bilinçli kullanım döngüsü',
      cameraBehavior: 'Döngü etrafında yumuşak takip',
    },
    typography: {
      headline: 'Bilinçli Kullanım Döngüsü',
      labels: ['Teknoloji vs Araç', 'Araç Seç', 'Açık Komut', 'Kontrol Et', 'Sorumlu Kullan'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '5 adımlı dairesel döngünün sırayla kurulması',
      supportingAnimations: ['Bağlantı yayı çizimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['soft-whoosh', 'correct'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Döngü okları belirgin'],
  },
  {
    sceneId: 'quiz-tool-selection',
    title: 'Kontrol Sorusu 1: Araç Seçimi',
    learningObjective: 'Araç seçimi bilgisini uygulamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi öğrendiklerimizi kullanalım. Çevre kirliliği hakkında bir okul panosu hazırlayacağız. Hem bilgilendirici bir yazıya hem de dikkat çekici bir resme ihtiyacımız var. Hangi araçları seçmeliyiz? Biraz düşünelim. Yazıyı hazırlamak için metin üreticisi, dikkat çekici resmi oluşturmak için ise görsel üreticisi seçmeliyiz. Çünkü her araç farklı bir görevi yerine getirir.',
    narrationSegments: [
      {
        id: 's36-q',
        text: 'Şimdi öğrendiklerimizi kullanalım. Çevre kirliliği hakkında bir okul panosu hazırlayacağız. Hem bilgilendirici bir yazıya hem de dikkat çekici bir resme ihtiyacımız var. Hangi araçları seçmeliyiz? Biraz düşünelim.',
        pauseAfterSec: 4,
      },
      {
        id: 's36-a',
        text: 'Yazıyı hazırlamak için metin üreticisi, dikkat çekici resmi oluşturmak için ise görsel üreticisi seçmeliyiz. Çünkü her araç farklı bir görevi yerine getirir.',
      },
    ],
    visualTransformation: {
      initialState: 'Okul panosu sorusu ve iki görev (Yazı + Resim) ile 4 saniyelik düşünme sayacı görünür.',
      action: '4 saniye düşünme süresi dolduktan sonra Metin Üreticisi ve Görsel Üreticisi eşleşmesi açılır.',
      finalState: 'Doğru araç eşleşmeleri onaylanır.',
      physicalMovement: 'Düşünme sayacı geri sayımı ve ardından görevlerin araçlara bağlanması.',
      educationalMeaning: 'Çoklu görevlerde birden fazla uzman araç seçilir.',
    },
    cueBeats: [
      {
        id: 'c36-1',
        phrase: 'Biraz düşünelim',
        visualAction: '4 saniyelik düşünme sayacı aktifleşir.',
        animationId: 'a36-1',
        learningPurpose: 'Düşünme süresi tanımak.',
      },
      {
        id: 'c36-2',
        phrase: 'Yazıyı hazırlamak',
        visualAction: 'Cevap açılır: Yazı → Metin Üreticisi, Resim → Görsel Üreticisi.',
        animationId: 'a36-2',
        learningPurpose: 'Cevabı düşünme süresinden sonra göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Soru kartı + ThinkTimer + iki görev eşleşme cevabı',
      cameraBehavior: 'Sabit net soru kadrajı',
    },
    typography: {
      headline: 'Kontrol Sorusu 1',
      labels: ['Okul Panosu: Yazı + Resim', 'Metin Üreticisi', 'Görsel Üreticisi'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'ThinkTimer geri sayımı ve cevap eşleşme okları',
      supportingAnimations: ['Doğru seçenek onayı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['ThinkTimer açıklama metninin en az 48px altında'],
  },
  {
    sceneId: 'quiz-efficiency',
    title: 'Kontrol Sorusu 2: Verimlilik',
    learningObjective: 'Verimliliğin yalnızca hız olmadığını kavramak.',
    archetype: 'before-after',
    narrationScript:
      'Bir araç fen ödevini yalnızca on saniyede hazırlamış. Fakat metinde birçok hata var. Sizce bu araç verimli çalışmış mıdır? Düşünelim. Hayır. Çünkü hatalı bilgileri bulmak ve düzeltmek zaman alır. Verimlilik yalnızca hız değil, doğru sonuca az düzeltmeyle ve makul sürede ulaşmaktır.',
    narrationSegments: [
      {
        id: 's37-q',
        text: 'Bir araç fen ödevini yalnızca on saniyede hazırlamış. Fakat metinde birçok hata var. Sizce bu araç verimli çalışmış mıdır? Düşünelim.',
        pauseAfterSec: 4,
      },
      {
        id: 's37-a',
        text: 'Hayır. Çünkü hatalı bilgileri bulmak ve düzeltmek zaman alır. Verimlilik yalnızca hız değil, doğru sonuca az düzeltmeyle ve makul sürede ulaşmaktır.',
      },
    ],
    visualTransformation: {
      initialState: '10 saniyede üretilmiş ancak hatalı fen ödevi kartı ve 4 saniyelik düşünme sayacı görünür.',
      action: 'Düşünme süresi sonrası hatalar işaretlenir ve düzeltme süresinin toplam emeği uzattığı gösterilir.',
      finalState: 'Verimlilik = Hız + Doğruluk + Az Düzeltme cevabı açılır.',
      physicalMovement: '10 sn çubuğunun yanına uzun düzeltme çubuğunun eklenmesi.',
      educationalMeaning: 'Hatalı hızlı çıktı verimli değildir.',
    },
    cueBeats: [
      {
        id: 'c37-1',
        phrase: 'Düşünelim',
        visualAction: '4 saniyelik düşünme sayacı çalışır.',
        animationId: 'a37-1',
        learningPurpose: 'Düşünme süresi tanımak.',
      },
      {
        id: 'c37-2',
        phrase: 'Hayır',
        visualAction: 'Cevap açılır ve uzun düzeltme süresi çubuğu görünür.',
        animationId: 'a37-2',
        learningPurpose: 'Cevabı süreden sonra göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: '10 sn hızlı çıktı + ThinkTimer + düzeltme süresi cevabı',
      cameraBehavior: 'Sabit net soru kadrajı',
    },
    typography: {
      headline: 'Kontrol Sorusu 2',
      labels: ['10 Saniye + Birçok Hata', 'Verimli mi?', 'Hayır: Düzeltmek Zaman Alır'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'ThinkTimer ve düzeltme süresi çubuğunun açılması',
      supportingAnimations: ['Hata işaretlemeleri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'wrong'], ambientMusic: false },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['ThinkTimer çakışma yok'],
  },
  {
    sceneId: 'quiz-responsibility',
    title: 'Kontrol Sorusu 3: Sorumluluk',
    learningObjective: 'İnsan denetimi ve sorumluluk bilincini pekiştirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Son bir düşünme sorusu. Bir yapay zekâ aracının önerisi nedeniyle bir kişi mağdur oldu. Sorumluluk yalnızca aracı geliştiren şirkete mi aittir, yoksa çıktıyı kontrol etmeden uygulayan kişinin de sorumluluğu var mıdır? Siz ne düşünüyorsunuz? Bu tür durumlarda sorumluluk, olayın koşullarına göre değerlendirilir. Teknoloji şirketinin güvenli sistem geliştirme, kullanıcının ise önerileri kontrol etme sorumluluğu bulunur. Yapay zekâ çıktısını sorgulamadan uygulamak doğru değildir.',
    narrationSegments: [
      {
        id: 's38-q',
        text: 'Son bir düşünme sorusu. Bir yapay zekâ aracının önerisi nedeniyle bir kişi mağdur oldu. Sorumluluk yalnızca aracı geliştiren şirkete mi aittir, yoksa çıktıyı kontrol etmeden uygulayan kişinin de sorumluluğu var mıdır? Siz ne düşünüyorsunuz?',
        pauseAfterSec: 5,
      },
      {
        id: 's38-a',
        text: 'Bu tür durumlarda sorumluluk, olayın koşullarına göre değerlendirilir. Teknoloji şirketinin güvenli sistem geliştirme, kullanıcının ise önerileri kontrol etme sorumluluğu bulunur. Yapay zekâ çıktısını sorgulamadan uygulamak doğru değildir.',
      },
    ],
    visualTransformation: {
      initialState: 'Sağlık önerisi mağduriyeti sorusu, Şirket / Kullanıcı kartları ve 5 saniyelik düşünme sayacı görünür.',
      action: '5 saniye düşünme süresi bitince her iki tarafın sorumluluğu ve insan denetimi cevabı açılır.',
      finalState: 'Ortak sorumluluk ve sorgulama ilkesi onaylanır.',
      physicalMovement: 'ThinkTimer geri sayımı ardından şirket ve kullanıcı sorumluluk kartlarının bağlanması.',
      educationalMeaning: 'Kullanıcı da çıktıyı kontrol etmekten sorumludur.',
    },
    cueBeats: [
      {
        id: 'c38-1',
        phrase: 'Siz ne düşünüyorsunuz',
        visualAction: '5 saniyelik düşünme sayacı aktifleşir.',
        animationId: 'a38-1',
        learningPurpose: '5 saniye düşünme süresi vermek.',
      },
      {
        id: 'c38-2',
        phrase: 'Bu tür durumlarda',
        visualAction: 'Şirket ve kullanıcı sorumluluk açıklaması açılır.',
        animationId: 'a38-2',
        learningPurpose: 'Cevabı düşünme sonrası göstermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Sorumluluk sorusu + ThinkTimer (5 sn) + Şirket/Kullanıcı cevabı',
      cameraBehavior: 'Sabit net soru kadrajı',
    },
    typography: {
      headline: 'Kontrol Sorusu 3',
      labels: ['Şirket: Güvenli Sistem', 'Kullanıcı: Çıktıyı Kontrol', 'Sorgulamadan Uygulama'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'ThinkTimer 5 sn ve sorumluluk kartlarının açılması',
      supportingAnimations: ['Onay vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 33,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['ThinkTimer ve cevap alanı güvenli bölgede'],
  },
  {
    sceneId: 'ai-tools-final',
    title: 'Son Mesaj',
    learningObjective: 'Bilinçli ve sorumlu teknoloji kullanımını pekiştirmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Unutma, yapay zekâ araçlarını etkili kullanmanın yolu doğru aracı seçmekten, açık komutlar vermekten ve sonuçları sorgulamaktan geçer. Teknolojiyi bilinçli ve sorumlu kullanan kişi, yapay zekâdan daha iyi yararlanır.',
    narrationSegments: [
      {
        id: 's39-1',
        text: 'Unutma, yapay zekâ araçlarını etkili kullanmanın yolu doğru aracı seçmekten, açık komutlar vermekten ve sonuçları sorgulamaktan geçer.',
      },
      {
        id: 's39-2',
        text: 'Teknolojiyi bilinçli ve sorumlu kullanan kişi, yapay zekâdan daha iyi yararlanır.',
      },
    ],
    visualTransformation: {
      initialState: 'Modern dijital çalışma alanında araç seçimi, komut, kontrol ve güvenlik adımları görünür.',
      action: 'Adımlar tamamlanarak merkeze yaklaşılır ve tek net kapanış ilkesi ekranda kalır.',
      finalState: '"Doğru aracı seç. Açık komut ver. Sonucu kontrol et. Sorumlu kullan." mesajı öne çıkar.',
      physicalMovement: '4 adımın tamamlanıp final ilke bandına dönüşmesi.',
      educationalMeaning: 'Dersin kalıcı kapanış mesajı.',
    },
    cueBeats: [
      {
        id: 'c39-1',
        phrase: 'doğru aracı seçmekten',
        visualAction: 'Çalışma alanındaki adımlar sırayla tamamlanır.',
        animationId: 'a39-1',
        learningPurpose: 'Etkili kullanım adımlarını tamamlamak.',
      },
      {
        id: 'c39-2',
        phrase: 'bilinçli ve sorumlu',
        visualAction: 'Final ilke mesajı net biçimde ekranda merkezlenir.',
        animationId: 'a39-2',
        learningPurpose: 'Kalıcı son mesajı vermek.',
      },
    ],
    visualLayers: {
      background: 'Bilişim açık stüdyo',
      primaryVisual: 'Çalışma alanı döngüsü → Final kapanış mesajı',
      cameraBehavior: 'Son mesaja yavaş yaklaşma',
    },
    typography: {
      headline: 'Bilinçli Kullanım',
      labels: ['Doğru aracı seç. Açık komut ver. Sonucu kontrol et. Sorumlu kullan.'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '4 adımın birleşip final ilke kartına dönüşmesi',
      supportingAnimations: ['Onay işareti'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: { sfx: ['correct'], ambientMusic: false },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Son mesaj büyük ve yüksek kontrastlı'],
  },
];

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
      : idx >= 35 && idx <= 37
        ? 'dusunme-ve-degerlendirme'
        : idx === 38
          ? 'kapanis'
          : 'konu-anlatimi',
  durationSec: plan.motionDesign.estimatedDurationSec,
  transition: idx === 0 ? 'fade' : idx % 3 === 0 ? 'zoom-through' : 'crossfade',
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
      id: 'ch-1-araclar-ve-gelisim',
      title: '1. Bölüm: Yapay Zekâ Araçları ve Gelişimi',
      subtitle: 'Tanım, teknoloji-araç farkı ve tarihî öncüler',
      sceneIds: scenes.slice(0, 8).map((s) => s.id),
    },
    {
      id: 'ch-2-arac-turleri-ve-secim',
      title: '2. Bölüm: Amaca Uygun Araç Belirleme',
      subtitle: '8 araç türü ve seçim ölçütleri',
      sceneIds: scenes.slice(8, 18).map((s) => s.id),
    },
    {
      id: 'ch-3-komut-yazimi',
      title: '3. Bölüm: Komut (Prompt) Yazımı ve Kullanım',
      subtitle: 'Girdi-çıktı, açık komut, aşamalı geliştirme ve güvenlik',
      sceneIds: scenes.slice(18, 23).map((s) => s.id),
    },
    {
      id: 'ch-4-degerlendirme-yanilgilar',
      title: '4. Bölüm: Değerlendirme, Verimlilik ve Yanılgılar',
      subtitle: 'Verimlilik, çıktı denetimi ve 2 yaygın yanılgı',
      sceneIds: scenes.slice(23, 27).map((s) => s.id),
    },
    {
      id: 'ch-5-etik-hukuk',
      title: '5. Bölüm: Yapay Zekâ, Etik ve Hukuk',
      subtitle: 'Mahremiyet, telif, deepfake, manipülasyon ve sorumluluk',
      sceneIds: scenes.slice(27, 34).map((s) => s.id),
    },
    {
      id: 'ch-6-kapanis-kontrol',
      title: '6. Bölüm: Sentez ve Öğrenme Kontrolü',
      subtitle: 'Özet, 3 kontrol sorusu ve son mesaj',
      sceneIds: scenes.slice(34).map((s) => s.id),
    },
  ],
  scenes,
};
