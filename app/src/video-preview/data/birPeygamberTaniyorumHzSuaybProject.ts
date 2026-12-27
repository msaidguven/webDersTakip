import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const HZ_SUAYB_SLUG = 'bir-peygamber-taniyorum-hz-suayb-a-s';

export const HZ_SUAYB_TOPIC_ROUTE =
  '/8-sinif/din-kulturu-ve-ahlak-bilgisi/zekat-ve-sadaka/bir-peygamber-taniyorum-hz-suayb-a-s';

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

export const HZ_SUAYB_PLANS: SceneVisualPlan[] = [
  // SAHNE 01 — İKİ TERAZİ, İKİ FARKLI SONUÇ (knowledge-challenge)
  {
    sceneId: 'iki-terazi-iki-sonuc',
    title: 'İki Terazi, İki Sonuç',
    learningObjective:
      'Ticarette dürüstlük ve ölçü-tartı adaletinin önemini merak uyandırarak keşfetmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bir pazarda aynı miktarda ürün aldığını düşün. İki farklı terazide tartıldığında farklı sonuçlarla karşılaşsan ne hissederdin? Sence bunun nedeni ne olabilir? İşte Hz. Şuayb’ın mücadelesinde de insanların haklarını korumak ve ticarette dürüst davranmak çok önemliydi.',
    narrationSegments: [
      { id: 's01-1', text: 'Bir pazarda aynı miktarda ürün aldığını düşün.' },
      {
        id: 's01-2',
        text: 'İki farklı terazide tartıldığında farklı sonuçlarla karşılaşsan ne hissederdin?',
      },
      { id: 's01-3', text: 'Sence bunun nedeni ne olabilir?', pauseAfterSec: 3.0 },
      {
        id: 's01-4',
        text: 'İşte Hz. Şuayb’ın mücadelesinde de insanların haklarını korumak ve ticarette dürüst davranmak çok önemliydi.',
      },
    ],
    visualTransformation: {
      initialState:
        'İlk karede iki geleneksel terazi ve eşit ürün kutuları yüksek kontrastla tam görünür.',
      action:
        'Kamera iki terazi arasına yaklaşır, ikinci terazinin kefesi eksik ölçümü gösterir, 3 saniyelik düşünme sorusu belirir ve ardından teraziler dengelenir.',
      finalState:
        'Dengelenmiş terazi ve "Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)" başlık bandı netleşir.',
      physicalMovement:
        'Kamera push-in, terazi kolunun eğilip tekrar dengelenmesi ve başlık bandının açılması.',
      educationalMeaning:
        'Öğrenciye tartıda haksızlık problemini somutlaştırarak konuya merakla giriş yaptırır.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'aynı miktarda ürün',
        visualAction: 'İki terazide eşit ürün miktarı gösterilir.',
        animationId: 'equal-product-load',
        learningPurpose: 'Başlangıçtaki eşitliği kurmak.',
      },
      {
        id: 'c01-2',
        phrase: 'farklı sonuçlarla',
        visualAction: 'İkinci terazinin göstergesi eksik tartım yönüne eğilir.',
        animationId: 'scale-mismatch-tilt',
        learningPurpose: 'Ölçüdeki tutarsızlığı somutlaştırmak.',
      },
      {
        id: 'c01-3',
        phrase: 'ne hissederdin',
        visualAction: 'Görüntü duraklar ve düşünme sorusu ile sayaç açılır.',
        animationId: 'challenge-question-reveal',
        learningPurpose: 'Öğrenciyi empati ve sorgulamaya yöneltmek.',
      },
      {
        id: 'c01-4',
        phrase: 'insanların haklarını korumak',
        visualAction: 'Teraziler dengelenir ve konu başlık bandı belirir.',
        animationId: 'scale-rebalance-title',
        learningPurpose: 'Adalet ve Hz. Şuayb’ın mücadelesini bağlamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo Sosyal/DKAB çerçevesi (VideoStageFrame)',
      primaryVisual: 'Geleneksel terazi fotoğrafı ve dinamik denge kolu simülasyonu',
      secondaryVisual: '3 saniyelik düşünme sayacı ve konu başlık bandı',
      cameraBehavior: 'Merkeze kontrollü push-in ve kapanışta dengeli kadraj',
    },
    typography: {
      headline: 'İki Terazi, İki Sonuç',
      labels: ['İki Terazi, İki Sonuç', 'Hangisi Adil?'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Terazi kefelerinin eğilip dengelenmesi',
      supportingAnimations: ['Kamera yakınlaşması', 'Soru ve başlık bandı geçişi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı açık zemin, alt altyazı alanı temiz.'],
  },

  // SAHNE 02 — HZ. ŞUAYB (A.S.) VE MEDYEN (timeline-map)
  {
    sceneId: 'hz-suayb-ve-medyen',
    title: 'Hz. Şuayb (a.s.) ve Medyen',
    learningObjective: 'Hz. Şuayb’ın (a.s.) Medyen halkına gönderildiğini öğrenmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Hz. Şuayb aleyhisselam, Kuzeybatı Arabistan’da, Akabe Körfezi’nin doğu kıyılarında bulunan Medyen halkına peygamber olarak gönderilmiştir.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Hz. Şuayb aleyhisselam, Kuzeybatı Arabistan’da, Akabe Körfezi’nin doğu kıyılarında bulunan Medyen halkına peygamber olarak gönderilmiştir.',
      },
    ],
    visualTransformation: {
      initialState: 'CenteredAtlasMap üzerinde Arap Yarımadası ve Kızıldeniz çevresi görünür.',
      action:
        'Kamera Kuzeybatı Arabistan’a odaklanır, Akabe Körfezi vurgulanır ve doğu kıyısındaki Medyen bölgesi işaretlenir; yanında gerçek bölge fotoğrafları açılır.',
      finalState: 'Medyen konumu, Akabe Körfezi ve Kuzeybatı Arabistan bağlamı netleşir.',
      physicalMovement: 'Haritada odak daralması, konum halkası ve bölge fotoğraf kartlarının açılması.',
      educationalMeaning: 'Medyen’in gerçek coğrafi yerini zihinde somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'Kuzeybatı Arabistan’da',
        visualAction: 'Harita kuzeybatı bölgesine odaklanır ve Kuzeybatı Arabistan fotoğrafı açılır.',
        animationId: 'nw-arabia-focus',
        learningPurpose: 'Bölgesel coğrafi bağlamı kurmak.',
      },
      {
        id: 'c02-2',
        phrase: 'Akabe Körfezi’nin doğu kıyılarında',
        visualAction: 'Akabe Körfezi ve doğu kıyısı işaretlenir, körfez fotoğrafı belirir.',
        animationId: 'aqaba-highlight',
        learningPurpose: 'Körfezin konumunu göstermek.',
      },
      {
        id: 'c02-3',
        phrase: 'Medyen halkına',
        visualAction: 'Medyen yerleşim noktası ve bilgi kartı belirginleşir.',
        animationId: 'midian-pin-reveal',
        learningPurpose: 'Gönderildiği toplumu konumlandırmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'CenteredAtlasMap (35.0°E, 28.5°N merkezli)',
      secondaryVisual: 'akabe-korfezi.jpg ve kuzeybati-arabistan.jpg fotoğraf kartları',
      cameraBehavior: 'Bölgeye kontrollü harita yakınlaşması',
    },
    typography: {
      headline: 'Hz. Şuayb (a.s.) ve Medyen',
      labels: ['Hz. Şuayb (a.s.)', 'Medyen', 'Kuzeybatı Arabistan'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Haritada Akabe Körfezi ve Medyen işaretçisinin belirginleşmesi',
      supportingAnimations: ['Bölge fotoğraf kartlarının sırayla açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Peygamber temsili için hiçbir insan figürü kullanılmaz.'],
  },

  // SAHNE 03 — MEDYEN BİR TİCARET MERKEZİYDİ (spatial-transformation)
  {
    sceneId: 'medyen-ticaret-merkezi',
    title: 'Medyen Bir Ticaret Merkeziydi',
    learningObjective: 'Medyen’in ticaret yolları üzerindeki konumunu ve ekonomik yapısını anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Medyen, önemli ticaret yolları üzerinde bulunuyordu. Bu nedenle halkın temel geçim kaynağı ticaretti. İnsanlar alışveriş yapıyor, ürünlerini satıyor ve ticaret sayesinde yaşamlarını sürdürüyorlardı.',
    narrationSegments: [
      { id: 's03-1', text: 'Medyen, önemli ticaret yolları üzerinde bulunuyordu.' },
      { id: 's03-2', text: 'Bu nedenle halkın temel geçim kaynağı ticaretti.' },
      {
        id: 's03-3',
        text: 'İnsanlar alışveriş yapıyor, ürünlerini satıyor ve ticaret sayesinde yaşamlarını sürdürüyorlardı.',
      },
    ],
    visualTransformation: {
      initialState: 'Harita üzerinde Medyen ve çevresindeki ticaret güzergâhları görünür.',
      action:
        'Ticaret rotaları çizilerek Medyen düğümünde birleşir; ardından kervan yolları ve geleneksel çarşı atmosferine görsel dönüşüm yapılır.',
      finalState: 'Ticaret yolları ağı ile pazar ekonomisi bağlantısı net biçimde sergilenir.',
      physicalMovement: 'SVG rota çizgilerinin Medyen’e akışı ve çarşı fotoğrafının açılması.',
      educationalMeaning: 'Coğrafi konumun halkın geçim kaynağını nasıl belirlediğini gösterir.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'önemli ticaret yolları',
        visualAction: 'Harita üzerinde kuzey-güney ve doğu-batı ticaret rotaları çizilir.',
        animationId: 'trade-routes-draw',
        learningPurpose: 'Ulaşım ağını göstermek.',
      },
      {
        id: 'c03-2',
        phrase: 'temel geçim kaynağı ticaretti',
        visualAction: 'Rotalar Medyen’de birleşir ve kervan fotoğrafı öne çıkar.',
        animationId: 'midian-hub-merge',
        learningPurpose: 'Ticaret merkezi niteliğini vurgulamak.',
      },
      {
        id: 'c03-3',
        phrase: 'ürünlerini satıyor',
        visualAction: 'Geleneksel pazar ve çarşı fotoğrafı açılır.',
        animationId: 'bazaar-reveal',
        learningPurpose: 'Ticari hayatı somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'CenteredAtlasMap üzerinde çizilen kervan rotaları',
      secondaryVisual: 'tarihi-kervan-yollari.jpg ve geleneksel-pazar-carsi.jpg',
      cameraBehavior: 'Haritadan pazar atmosferine dengeli odak kayması',
    },
    typography: {
      headline: 'Ticaret Yollarının Üzerinde',
      labels: ['Ticaret Yollarının Üzerinde', 'Temel Geçim: Ticaret'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Ticaret rotalarının stroke-dashoffset ile Medyen’de birleşmesi',
      supportingAnimations: ['Kervan ve çarşı kartlarının açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['whoosh', 'soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Fotoğraflar object-contain ile kesilmeden gösterilir.'],
  },

  // SAHNE 04 — MEDYEN HALKININ İNANÇ DURUMU (before-after)
  {
    sceneId: 'medyen-inanc-durumu',
    title: 'Tevhitten Uzaklaşma',
    learningObjective: 'Medyen halkının tevhit inancından uzaklaşmasını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      'Medyen halkı zamanla Hz. İbrahim tarafından tebliğ edilen tevhit inancından uzaklaşmıştı. Yalnızca Allah’a kulluk etmek yerine sahte ilahlara yönelmişlerdi.',
    narrationSegments: [
      {
        id: 's04-1',
        text: 'Medyen halkı zamanla Hz. İbrahim tarafından tebliğ edilen tevhit inancından uzaklaşmıştı.',
      },
      {
        id: 's04-2',
        text: 'Yalnızca Allah’a kulluk etmek yerine sahte ilahlara yönelmişlerdi.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda tevhit inancını simgeleyen sade, tek merkezli birlik halkası tam net görünür.',
      action:
        'Birlik çizgisi kırılıp sağda parçalanmış, çoklu sahte ilah/put simgelerine dönüşür.',
      finalState: 'Tevhit (birlik) ile şirk/sahte ilahlar (dağınıklık) kavramsal olarak ayrışır.',
      physicalMovement: 'Tek merkezli geometrik halkadan dağınık çoklu odaklara dönüşüm.',
      educationalMeaning: 'İnançtaki sapmayı soyut, saygılı ve görsel olarak anlaşılır kılar.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'tevhit inancından uzaklaşmıştı',
        visualAction: 'Sol taraftaki birlik halkası geri çekilir ve dönüşüm oku çizilir.',
        animationId: 'tawhid-recede',
        learningPurpose: 'Başlangıçtaki tevhit mirasını hatırlatmak.',
      },
      {
        id: 'c04-2',
        phrase: 'sahte ilahlara yönelmişlerdi',
        visualAction: 'Sağ tarafta farklı yönlere dağılan sahte ilah simgeleri belirginleşir.',
        animationId: 'false-idols-appear',
        learningPurpose: 'İnanç sapmasını kavramsallaştırmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Öncesi/Sonrası kavramsal SVG diyagram (Tek merkez vs Dağınık odaklar)',
      secondaryVisual: 'Kavram etiketleri ve dönüşüm oku',
      cameraBehavior: 'Soldan sağa kavramsal akış',
    },
    typography: {
      headline: 'İnançtaki Değişim',
      labels: ['Tevhitten Uzaklaşma', 'Sahte İlahlar'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Birlik halkasından dağınık çoklu simgelere kavramsal dönüşüm',
      supportingAnimations: ['Dönüşüm okunun çizilmesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-alert'],
      ambientMusic: false,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Dinî figür veya peygamber tasviri kesinlikle kullanılmaz.'],
  },

  // SAHNE 05 — TİCARETTE HİLE VE ADALETSİZLİK (macro-focus)
  {
    sceneId: 'ticarette-hile-ve-adaletsizlik',
    title: 'Ticarette Hile ve Adaletsizlik',
    learningObjective: 'Medyen halkının ticarette yalan ve hileye başvurduğunu anlamak.',
    archetype: 'macro-focus',
    narrationScript:
      'Medyen halkının önemli sorunlarından biri de ticarette dürüstlükten uzaklaşmalarıydı. Bazı insanlar tartıda hile yapıyor, sattıkları ürünün miktarını eksik gösteriyor ve insanların haklarını yiyorlardı.',
    narrationSegments: [
      {
        id: 's05-1',
        text: 'Medyen halkının önemli sorunlarından biri de ticarette dürüstlükten uzaklaşmalarıydı.',
      },
      {
        id: 's05-2',
        text: 'Bazı insanlar tartıda hile yapıyor, sattıkları ürünün miktarını eksik gösteriyor ve insanların haklarını yiyorlardı.',
      },
    ],
    visualTransformation: {
      initialState: 'Eski ağırlık taşları fotoğrafı ve terazi yakın planı görünür.',
      action:
        'Ağırlık taşına yakınlaşılır, eksik tartım mekanizması görselleştirilir ve terazi kolu belirgin biçimde dengesiz kalır.',
      finalState: 'Ticarette hile, eksik tartı ve kul hakkı kavramları netleşir.',
      physicalMovement: 'Ağırlık taşlarına makro yakınlaşma ve terazi kefesinin aşağı eğilmesi.',
      educationalMeaning: 'Hileli tartının alıcının hakkını nasıl eksilttiğini somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'ticarette dürüstlükten uzaklaşmaları',
        visualAction: 'Eski ağırlık taşları fotoğrafına makro yakınlaşma başlar.',
        animationId: 'weights-macro-zoom',
        learningPurpose: 'Ölçü araçlarına dikkat çekmek.',
      },
      {
        id: 'c05-2',
        phrase: 'tartıda hile yapıyor',
        visualAction: 'Ağırlık dengesi bilinçli olarak bozulur.',
        animationId: 'cheat-weight-shift',
        learningPurpose: 'Hile davranışını göstermek.',
      },
      {
        id: 'c05-3',
        phrase: 'miktarını eksik gösteriyor',
        visualAction: 'Ürün kefesindeki miktar göstergesi düşer.',
        animationId: 'product-deficit',
        learningPurpose: 'Eksik ölçümü vurgulamak.',
      },
      {
        id: 'c05-4',
        phrase: 'insanların haklarını yiyorlardı',
        visualAction: 'Terazi dengesiz kalır ve "Kul Hakkı" uyarısı açılır.',
        animationId: 'kul-hakki-warning',
        learningPurpose: 'Hilenin ahlaki sonucunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'eski-agirlik-taslari.jpg makro kartı + dengesiz terazi diyagramı',
      secondaryVisual: 'Eksik tartı ölçüm göstergesi',
      cameraBehavior: 'Ağırlık taşlarına makro push-in',
    },
    typography: {
      headline: 'Ticarette Hile',
      labels: ['Ticarette Hile', 'Eksik Tartı', 'Kul Hakkı'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Makro yakınlaşma ve terazi kefesinin dengesiz eğilmesi',
      supportingAnimations: ['Eksik miktar göstergesinin düşmesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['wrong'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı uyarı rengi (#991B1B) ile net okunurluk.'],
  },

  // SAHNE 06 — HZ. ŞUAYB'IN TEVHİT ÇAĞRISI (process-flow)
  {
    sceneId: 'hz-suayb-tevhit-cagrisi',
    title: 'Hz. Şuayb’ın Tevhit Çağrısı',
    learningObjective:
      'Hz. Şuayb’ın (a.s.) insanları yalnızca Allah’a kulluk etmeye çağırdığını öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Hz. Şuayb aleyhisselam, halkını öncelikle yalnızca Allah’a kulluk etmeye çağırdı. İnsanların sahte ilahlardan uzaklaşmasını ve tevhit inancına yeniden dönmesini istedi.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Hz. Şuayb aleyhisselam, halkını öncelikle yalnızca Allah’a kulluk etmeye çağırdı.',
      },
      {
        id: 's06-2',
        text: 'İnsanların sahte ilahlardan uzaklaşmasını ve tevhit inancına yeniden dönmesini istedi.',
      },
    ],
    visualTransformation: {
      initialState: 'Arka planda dağınık sahte ilah simgeleri ve merkezde tevhit çağrısı akışı görünür.',
      action:
        'Sahte ilah simgeleri sahneden çekilir, akış çizgileri merkezdeki "Tevhit" kavramında birleşir.',
      finalState: 'Yalnızca Allah’a kulluk ilkesi merkezde sade ve net biçimde parlar.',
      physicalMovement: 'Dağınık öğelerin geri çekilmesi ve akış oklarının merkezde toplanması.',
      educationalMeaning: 'Peygamberin ilk çağrısının tevhit olduğunu vurgular.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'yalnızca Allah’a kulluk etmeye',
        visualAction: 'Merkezdeki Tevhit odak halkası belirginleşir.',
        animationId: 'tawhid-center-glow',
        learningPurpose: 'Çağrının temelini göstermek.',
      },
      {
        id: 'c06-2',
        phrase: 'sahte ilahlardan uzaklaşmasını',
        visualAction: 'Çevredeki sahte ilah simgeleri dışa doğru kaybolur.',
        animationId: 'idols-clear-out',
        learningPurpose: 'Şirkten arınmayı göstermek.',
      },
      {
        id: 'c06-3',
        phrase: 'tevhit inancına yeniden dönmesini',
        visualAction: 'Akış çizgileri merkezdeki Tevhit kavramına bağlanır.',
        animationId: 'tawhid-flow-converge',
        learningPurpose: 'Tevhide dönüş sürecini tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Temiz geometrik SVG akış diyagramı (dağınıklıktan birliğe)',
      secondaryVisual: 'Tevhit ve Yalnızca Allah’a Kulluk odak paneli',
      cameraBehavior: 'Merkeze sakin odaklanma',
    },
    typography: {
      headline: 'Tevhit Çağrısı',
      labels: ['Tevhit', 'Yalnızca Allah’a Kulluk'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Sahte sembollerin geri çekilip akış çizgilerinin merkezde birleşmesi',
      supportingAnimations: ['Merkez halkanın netleşmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Peygamberin hiçbir görsel tasviri yapılmaz.'],
  },

  // SAHNE 07 — ÖLÇÜ VE TARTIDA ADALET (interface-simulation)
  {
    sceneId: 'olcu-ve-tartida-adalet',
    title: 'Ölçü ve Tartıda Adalet',
    learningObjective: 'Hz. Şuayb’ın ticari adalet çağrısını öğrenmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Hz. Şuayb, insanlardan ölçü ve tartıda adaletli olmalarını istedi. Satılan ürünün miktarını eksiltmemelerini, alışverişte dürüst davranmalarını ve kimsenin hakkına girmemelerini öğütledi.',
    narrationSegments: [
      {
        id: 's07-1',
        text: 'Hz. Şuayb, insanlardan ölçü ve tartıda adaletli olmalarını istedi.',
      },
      {
        id: 's07-2',
        text: 'Satılan ürünün miktarını eksiltmemelerini, alışverişte dürüst davranmalarını ve kimsenin hakkına girmemelerini öğütledi.',
      },
    ],
    visualTransformation: {
      initialState: 'Tarihî ticaret terazisi fotoğrafı ve etkileşimli ölçüm paneli görünür.',
      action:
        'Bir kefeye ürün, diğerine doğru ağırlık yerleştirilir; gösterge tam 0° dengeye oturur ve adalet onayı açılır.',
      finalState: 'Doğru ölçü, adil tartı ve kul hakkını koruma ilkeleri dengeli terazide sabitlenir.',
      physicalMovement: 'Kefelere yük yerleştirilmesi, kolun 0°’ye dengelenmesi ve onay ibresi.',
      educationalMeaning: 'Adil tartım davranışının somut karşılığını gösterir.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'ölçü ve tartıda adaletli',
        visualAction: 'Terazi kefelerine ürün ve doğru ağırlık yerleştirilir.',
        animationId: 'fair-load-place',
        learningPurpose: 'Doğru tartım başlangıcını göstermek.',
      },
      {
        id: 'c07-2',
        phrase: 'ürünün miktarını eksiltmemelerini',
        visualAction: 'Miktar göstergesi tam 1000 g değerinde sabitlenir.',
        animationId: 'exact-measure-lock',
        learningPurpose: 'Tam ölçüyü vurgulamak.',
      },
      {
        id: 'c07-3',
        phrase: 'dürüst davranmalarını',
        visualAction: 'Terazi kolu tam yatay dengeye gelir.',
        animationId: 'balance-level',
        learningPurpose: 'Dürüstlük dengesini göstermek.',
      },
      {
        id: 'c07-4',
        phrase: 'kimsenin hakkına girmemelerini',
        visualAction: 'Kul Hakkını Koru onay rozeti açılır.',
        animationId: 'justice-badge-reveal',
        learningPurpose: 'Toplumsal hak bilincini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'tarihi-ticaret-terazisi.jpg + canlı denge göstergesi arayüzü',
      secondaryVisual: 'Doğru Ölçü / Adil Tartı / Kul Hakkını Koru kontrol paneli',
      cameraBehavior: 'Sabit stüdyo paneli içinde gösterge hareketi',
    },
    typography: {
      headline: 'Ölçü ve Tartıda Adalet',
      labels: ['Doğru Ölçü', 'Adil Tartı', 'Kul Hakkını Koru'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Terazi ibresinin tam dengeye oturması',
      supportingAnimations: ['Ölçüm sayacının sabitlenmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['tick', 'correct'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı yeşil onay göstergesi (#059669).'],
  },

  // SAHNE 08 — YERYÜZÜNDE BOZGUNCULUK YAPMAMAK (data-visualization)
  {
    sceneId: 'yeryuzunde-bozgunculuk-yapmamak',
    title: 'Toplumsal Düzen ve Islah',
    learningObjective: 'Hz. Şuayb’ın toplumsal düzen ve ıslah çağrısını anlamak.',
    archetype: 'data-visualization',
    narrationScript:
      'Hz. Şuayb yalnızca inanç konusunda değil, toplumun düzeni konusunda da uyarılarda bulundu. İnsanların haklarını korumalarını ve yeryüzünde bozgunculuk yapmamalarını istedi. Çünkü haksızlık, toplumdaki güveni ve huzuru zedeler.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Hz. Şuayb yalnızca inanç konusunda değil, toplumun düzeni konusunda da uyarılarda bulundu.',
      },
      {
        id: 's08-2',
        text: 'İnsanların haklarını korumalarını ve yeryüzünde bozgunculuk yapmamalarını istedi.',
      },
      {
        id: 's08-3',
        text: 'Çünkü haksızlık, toplumdaki güveni ve huzuru zedeler.',
      },
    ],
    visualTransformation: {
      initialState: 'Güven ve huzur göstergeleri düşük, düzensizlik çubuğu yüksek bir grafik görünür.',
      action:
        'Haksızlık göstergesi azalırken dürüstlük, güven ve toplumsal huzur çubukları yükselir.',
      finalState: 'Bozgunculuktan uzaklaşıldığında toplumsal güven ve huzurun arttığı görülür.',
      physicalMovement: 'Canlı karşılaştırmalı çubuk grafiklerin yukarı/aşağı dönüşümü.',
      educationalMeaning: 'Adaletin toplumsal huzurla doğrudan ilişkisini veri gibi somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'toplumun düzeni',
        visualAction: 'Toplumsal düzen grafiği açılır.',
        animationId: 'order-chart-init',
        learningPurpose: 'Düzen kavramını göstermek.',
      },
      {
        id: 'c08-2',
        phrase: 'haklarını korumalarını',
        visualAction: 'Haksızlık/bozgunculuk çubuğu aşağı iner.',
        animationId: 'injustice-bar-drop',
        learningPurpose: 'Haksızlığın azaltılmasını göstermek.',
      },
      {
        id: 'c08-3',
        phrase: 'bozgunculuk yapmamalarını',
        visualAction: 'Toplumsal ıslah göstergesi yükselir.',
        animationId: 'islah-bar-rise',
        learningPurpose: 'Islah kavramını vurgulamak.',
      },
      {
        id: 'c08-4',
        phrase: 'güveni ve huzuru zedeler',
        visualAction: 'Güven ve huzur endeksi tam seviyeye ulaşır.',
        animationId: 'trust-index-complete',
        learningPurpose: 'Güven ve huzur ilişkisini kurmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Canlı SVG karşılaştırmalı çubuk grafik (Bozgunculuk vs Islah & Güven)',
      secondaryVisual: 'Güven ve Huzur sonuç kartı',
      cameraBehavior: 'Grafik çubuklarına net odak',
    },
    typography: {
      headline: 'Toplumsal Islah',
      labels: ['Toplumsal Islah', 'Güven ve Huzur'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Karşılaştırmalı güven ve düzen çubuklarının animasyonu',
      supportingAnimations: ['Sonuç kartının açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Tüm çubuk değerleri metinle desteklenir.'],
  },

  // SAHNE 09 — MUTAFFİFİN SURESİ VE TARTIDA HİLE (macro-focus)
  {
    sceneId: 'mutaffifin-suresi-ve-hile',
    title: 'Mutaffifin Suresi ve Tartıda Hile',
    learningObjective:
      'Mutaffifin suresinin ölçü ve tartıda hile yapanlarla ilgili uyarısını öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Kur’an-ı Kerim’de bulunan Mutaffifin suresinde de ölçü ve tartıda hile yapanlar uyarılır. Bu kişilere, ahirette yeniden diriltilecekleri ve yaptıklarından dolayı sorumlu olacakları hatırlatılır.',
    narrationSegments: [
      {
        id: 's09-1',
        text: 'Kur’an-ı Kerim’de bulunan Mutaffifin suresinde de ölçü ve tartıda hile yapanlar uyarılır.',
      },
      {
        id: 's09-2',
        text: 'Bu kişilere, ahirette yeniden diriltilecekleri ve yaptıklarından dolayı sorumlu olacakları hatırlatılır.',
      },
    ],
    visualTransformation: {
      initialState: 'Mutaffifin Suresi bilgi kartı ve geleneksel terazi fotoğrafı tam net görünür.',
      action:
        'Terazi detayına yaklaşılırken surenin temel uyarısı, ahiret dirilişi ve sorumluluk vurgusu sırayla belirginleşir.',
      finalState: 'Ölçüde hile uyarısının ahiret sorumluluğu ile bağı netleşir.',
      physicalMovement: 'Terazi kadrajına makro zoom ve üç aşamalı uyarı kartlarının açılması.',
      educationalMeaning: 'Ticari ahlakın Kur’an’daki ahiret sorumluluğuyla bağını öğretir.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'Mutaffifin suresinde',
        visualAction: 'Mutaffifin Suresi başlık ve referans kartı belirginleşir.',
        animationId: 'mutaffifin-title-show',
        learningPurpose: 'Surenin adını tanıtmak.',
      },
      {
        id: 'c09-2',
        phrase: 'ölçü ve tartıda hile yapanlar',
        visualAction: 'Geleneksel terazi görseline makro yaklaşma uygulanır.',
        animationId: 'scale-macro-focus',
        learningPurpose: 'Uyarılan davranışı somutlaştırmak.',
      },
      {
        id: 'c09-3',
        phrase: 'ahirette yeniden diriltilecekleri',
        visualAction: 'Ahiret Dirilişi kartı açılır.',
        animationId: 'hereafter-card-reveal',
        learningPurpose: 'Diriliş hatırlatmasını göstermek.',
      },
      {
        id: 'c09-4',
        phrase: 'sorumlu olacakları',
        visualAction: 'Ahiret Sorumluluğu vurgusu tamamlanır.',
        animationId: 'accountability-highlight',
        learningPurpose: 'Bireysel sorumluluğu vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'geleneksel-terazi.jpg makro çerçevesi',
      secondaryVisual: 'Mutaffifin Suresi ve Ahiret Sorumluluğu kartları',
      cameraBehavior: 'Terazi detayına kontrollü makro zoom',
    },
    typography: {
      headline: 'Mutaffifin Suresi',
      labels: ['Mutaffifin Suresi', 'Ölçüde ve Tartıda Hile', 'Ahiret Sorumluluğu'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'Terazi fotoğrafına makro yakınlaşma',
      supportingAnimations: ['Sure ve ahiret sorumluluğu kartlarının açılışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-impact'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Kaynakta bulunmayan ayet numarası veya uydurma metin eklenmez.'],
  },

  // SAHNE 10 — GÜNLÜK HAYATTA TİCARİ DÜRÜSTLÜK (knowledge-challenge)
  {
    sceneId: 'gunluk-hayatta-ticari-durustluk',
    title: 'Günlük Hayatta Dürüst Alışveriş',
    learningObjective: 'Ticari dürüstlüğün günlük yaşamda neden önemli olduğunu kavramak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi günlük yaşamdan düşünelim. Bir alışverişte tartının doğru tartması ve satılan ürünün kusurlarının gizlenmemesi neden önemlidir? Dürüst davranıldığında ne kazanırız? Doğru cevap şu: Dürüst ticaret, insanlar arasında güven oluşturur ve toplumsal huzura katkı sağlar.',
    narrationSegments: [
      { id: 's10-1', text: 'Şimdi günlük yaşamdan düşünelim.' },
      {
        id: 's10-2',
        text: 'Bir alışverişte tartının doğru tartması ve satılan ürünün kusurlarının gizlenmemesi neden önemlidir?',
      },
      { id: 's10-3', text: 'Dürüst davranıldığında ne kazanırız?', pauseAfterSec: 3.0 },
      {
        id: 's10-4',
        text: 'Doğru cevap şu: Dürüst ticaret, insanlar arasında güven oluşturur ve toplumsal huzura katkı sağlar.',
      },
    ],
    visualTransformation: {
      initialState: 'Okul kantini alışveriş tezgâhı ve doğru tartım göstergesi görünür.',
      action:
        '3 saniyelik düşünme sayacı çalışır; ardından doğru cevap açılır ve alıcı-satıcı arasındaki güven bağı birleşir.',
      finalState: 'Dürüst alışverişin güven ve toplumsal huzur ürettiği görselleşir.',
      physicalMovement: 'Tartı göstergesinin sabitlenmesi, sayaç geri sayımı ve güven köprüsünün çizilmesi.',
      educationalMeaning: 'Öğrencinin kendi günlük okul hayatıyla ticari dürüstlüğü ilişkilendirir.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'tartının doğru tartması',
        visualAction: 'Kantin tartısı doğru ölçümü gösterir.',
        animationId: 'canteen-scale-correct',
        learningPurpose: 'Doğru tartımı göstermek.',
      },
      {
        id: 'c10-2',
        phrase: 'ürünün kusurlarının gizlenmemesi',
        visualAction: 'Şeffaf ürün kontrol etiketi netleşir.',
        animationId: 'transparent-product-check',
        learningPurpose: 'Açıklık ve dürüstlüğü vurgulamak.',
      },
      {
        id: 'c10-3',
        phrase: 'Dürüst davranıldığında',
        visualAction: '3 saniyelik düşünme sayacı açılır.',
        animationId: 'daily-challenge-timer',
        learningPurpose: 'Öğrenciye düşünme alanı tanımak.',
      },
      {
        id: 'c10-4',
        phrase: 'Doğru cevap şu',
        visualAction: 'Güven ve toplumsal huzur cevap kartı açılır.',
        animationId: 'daily-answer-reveal',
        learningPurpose: 'Cevabı net biçimde açıklamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Okul kantini alışveriş & tartım şeması (figürsüz, ürün ve tartı odaklı)',
      secondaryVisual: '3 sn ThinkTimerPill ve Doğru Cevap kartı',
      cameraBehavior: 'Dengeli stüdyo yakınlaşması',
    },
    typography: {
      headline: 'Dürüst Alışveriş',
      labels: ['Dürüst Alışveriş', 'Güven ve Huzur'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Kantin tartısının dengelenmesi ve güven köprüsünün çizilmesi',
      supportingAnimations: ['ThinkTimerPill geri sayımı ve cevap kartı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['tick', 'correct'],
      ambientMusic: false,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Öğrenci yüzü veya çizgi karakter kullanılmaz.'],
  },

  // SAHNE 11 — MEDYEN HALKININ TEPKİSİ (timeline-map)
  {
    sceneId: 'medyen-halkinin-tepkisi',
    title: 'Medyen Halkının Tepkisi',
    learningObjective: 'Medyen halkının Hz. Şuayb’ın çağrısına karşı çıktığını öğrenmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Hz. Şuayb’ın çağrısına Medyen halkının tamamı olumlu cevap vermedi. Bazı insanlar onun anlattıklarını kabul etmedi ve inananlara engel olmaya çalıştı.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Hz. Şuayb’ın çağrısına Medyen halkının tamamı olumlu cevap vermedi.',
      },
      {
        id: 's11-2',
        text: 'Bazı insanlar onun anlattıklarını kabul etmedi ve inananlara engel olmaya çalıştı.',
      },
    ],
    visualTransformation: {
      initialState: 'Çöl yerleşimi (col-yerlesimi.jpg) ve yerleşim şeması görünür.',
      action:
        'Yerleşim içinde iki toplumsal tutum ayrışır: inananlar sakin tarafta kalırken karşı çıkanların baskı çizgisi belirginleşir.',
      finalState: 'Davete karşı çıkış ve inananlara baskı durumu netleşir.',
      physicalMovement: 'Yerleşim haritasında iki grubun ayrışması ve baskı bariyerinin çizilmesi.',
      educationalMeaning: 'Tebliğ sürecindeki toplumsal direnci somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'tamamı olumlu cevap vermedi',
        visualAction: 'Yerleşim üzerinde iki grup şematik olarak ayrılır.',
        animationId: 'groups-split',
        learningPurpose: 'Toplumsal ayrışmayı göstermek.',
      },
      {
        id: 'c11-2',
        phrase: 'kabul etmedi',
        visualAction: 'Karşı çıkan grup alanı kırmızı vurguyla belirginleşir.',
        animationId: 'opposing-group-highlight',
        learningPurpose: 'İnkârcı tutumu işaretlemek.',
      },
      {
        id: 'c11-3',
        phrase: 'inananlara engel olmaya çalıştı',
        visualAction: 'İnananlar grubuna yönelen baskı bariyeri çizilir.',
        animationId: 'pressure-barrier-draw',
        learningPurpose: 'İnananlara yapılan engellemeyi göstermek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'col-yerlesimi.jpg + toplumsal ayrışma şeması',
      secondaryVisual: 'Davete Karşı Çıkış ve İnananlara Baskı kartları',
      cameraBehavior: 'Yerleşim fotoğrafına yavaş odaklanma',
    },
    typography: {
      headline: 'Medyen Halkının Tepkisi',
      labels: ['Davete Karşı Çıkış', 'İnananlara Baskı'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'İki toplumsal grubun ayrışması ve baskı bariyerinin çizilmesi',
      supportingAnimations: ['Durum kartlarının sırayla açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-alert'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Peygamber veya kutsal şahsiyet figürü kullanılmaz.'],
  },

  // SAHNE 12 — ALAY VE İNKÂRCILARIN TUTUMU (before-after)
  {
    sceneId: 'alay-ve-inkarcilarin-tutumu',
    title: 'Alay ve İnkârcıların Tutumu',
    learningObjective:
      'İnkârcıların Hz. Şuayb’ın ibadetleriyle alay ettiğini ve onu yalancılıkla suçladığını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      'İnkârcılar, Hz. Şuayb’ı yalancılıkla suçladılar. Onun kıldığı namaz ve yaptığı ibadetlerle alay ettiler. Böylece yalnızca peygamberin çağrısına değil, inanan insanların değerlerine de saygısızlık gösterdiler.',
    narrationSegments: [
      { id: 's12-1', text: 'İnkârcılar, Hz. Şuayb’ı yalancılıkla suçladılar.' },
      { id: 's12-2', text: 'Onun kıldığı namaz ve yaptığı ibadetlerle alay ettiler.' },
      {
        id: 's12-3',
        text: 'Böylece yalnızca peygamberin çağrısına değil, inanan insanların değerlerine de saygısızlık gösterdiler.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda İnanç ve İbadet değerleri paneli yüksek kontrastla görünür.',
      action:
        'Sağda inkârcıların yalancılık suçlaması, alay ve değerlere saygısızlık tutumu karşıt bloklar hâlinde açılır.',
      finalState: 'Saygılı inanç duruşu ile inkâr ve alay tutumu arasındaki keskin fark ortaya konur.',
      physicalMovement: 'Soldan sağa karşıtlık köprüsünün kurulması ve tutum kartlarının açılışı.',
      educationalMeaning: 'İbadetlerle alay etmenin başkalarının değerlerine saygısızlık olduğunu öğretir.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'yalancılıkla suçladılar',
        visualAction: 'Yalancılıkla Suçlama kartı sağ üstte açılır.',
        animationId: 'false-accusation-reveal',
        learningPurpose: 'İnkârcıların ilk tepkisini göstermek.',
      },
      {
        id: 'c12-2',
        phrase: 'namaz ve yaptığı ibadetlerle',
        visualAction: 'Sol taraftaki İbadet ve Namaz değeri vurgulanır.',
        animationId: 'worship-value-focus',
        learningPurpose: 'İbadet kavramını öne çıkarmak.',
      },
      {
        id: 'c12-3',
        phrase: 'alay ettiler',
        visualAction: 'Alay Etme tutum kartı belirir.',
        animationId: 'mockery-reveal',
        learningPurpose: 'Alay davranışını işaretlemek.',
      },
      {
        id: 'c12-4',
        phrase: 'inanan insanların değerlerine',
        visualAction: 'Değerlere Saygısızlık özet şeridi açılır.',
        animationId: 'values-disrespect-banner',
        learningPurpose: 'Değerlere saygı bilincini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Karşılaştırmalı SVG tutum diyagramı (Değerler vs İnkâr ve Alay)',
      secondaryVisual: 'İnkâr, Alay, Saygısızlık etiketleri',
      cameraBehavior: 'Karşıt sütunlar arası odak geçişi',
    },
    typography: {
      headline: 'İnkârcıların Tutumu',
      labels: ['İnkâr', 'Alay', 'Saygısızlık'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Karşıt tutum sütunlarının senkron açılışı',
      supportingAnimations: ['Değerler bağlantısının vurgulanması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['wrong'],
      ambientMusic: false,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Soyut semboller kullanılır, kişileştirme yapılmaz.'],
  },

  // SAHNE 13 — ATALARIN GELENEĞİ VE MALLAR ÜZERİNDEKİ İDDİA (process-flow)
  {
    sceneId: 'atalarin-gelenegi-ve-mallar',
    title: 'Ataların Geleneği ve Mal İddiası',
    learningObjective:
      'İnkârcıların putperest geleneklerini ve mallarını istedikleri gibi kullanma iddialarını anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Medyen halkındaki inkârcılar, atalarının taptığı putlardan vazgeçmek istemiyordu. Ayrıca mallarını diledikleri gibi harcayabileceklerini savunuyorlardı. Hz. Şuayb ise insanların davranışlarında inanç ve ahlak ilkelerine uyması gerektiğini anlatıyordu.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Medyen halkındaki inkârcılar, atalarının taptığı putlardan vazgeçmek istemiyordu.',
      },
      {
        id: 's13-2',
        text: 'Ayrıca mallarını diledikleri gibi harcayabileceklerini savunuyorlardı.',
      },
      {
        id: 's13-3',
        text: 'Hz. Şuayb ise insanların davranışlarında inanç ve ahlak ilkelerine uyması gerektiğini anlatıyordu.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda Ataların Geleneği düğümü ve geleneksel pazar görseli yer alır.',
      action:
        'Mallar Üzerinde Sınırsız İddia düğümü açılır; ikisinin karşısına Ahlaki Sorumluluk ilkesi akış çizgisiyle yerleşir.',
      finalState: 'Sınırsız özgürlük iddiası ile ahlaki sorumluluk arasındaki çatışma netleşir.',
      physicalMovement: 'Üç aşamalı akış diyagramının soldan sağa çizilmesi.',
      educationalMeaning: 'Mülkiyetin ahlak ve hak sınırları içinde kullanılması gerektiğini gösterir.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'atalarının taptığı putlardan',
        visualAction: 'Ataların Geleneği düğümü vurgulanır.',
        animationId: 'ancestors-tradition-node',
        learningPurpose: 'Kör taklit engelini göstermek.',
      },
      {
        id: 'c13-2',
        phrase: 'mallarını diledikleri gibi harcayabileceklerini',
        visualAction: 'Mallar Üzerinde İddia düğümü açılır.',
        animationId: 'wealth-claim-node',
        learningPurpose: 'Ekonomik sorumsuzluk iddiasını göstermek.',
      },
      {
        id: 'c13-3',
        phrase: 'inanç ve ahlak ilkelerine',
        visualAction: 'Ahlaki Sorumluluk ilkesi karşı denge olarak çizilir.',
        animationId: 'moral-responsibility-flow',
        learningPurpose: 'Ahlaki sınırı vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Üç düğümlü SVG süreç akışı + Medyen kalıntıları görseli (medyen-kalintilari.jpg)',
      secondaryVisual: 'Ataların Geleneği / Mallar Üzerinde İddia / Ahlaki Sorumluluk',
      cameraBehavior: 'Düğümler boyunca soldan sağa akış',
    },
    typography: {
      headline: 'Gelenek ve Sorumluluk',
      labels: ['Ataların Geleneği', 'Mallar Üzerinde İddia', 'Ahlaki Sorumluluk'],
      estimatedWordCount: 13,
    },
    motionDesign: {
      primaryAnimation: 'Akış çizgilerinin düğümler arasında çizilmesi',
      supportingAnimations: ['Ahlaki sorumluluk dengesinin açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Her kavram 2-4 kelimelik net etiketlerle sunulur.'],
  },

  // SAHNE 14 — TOPLUMSAL ISLAH VE SABIRLI MÜCADELE (spatial-transformation)
  {
    sceneId: 'toplumsal-islah-ve-sabir',
    title: 'Toplumsal Islah ve Sabır',
    learningObjective:
      'Hz. Şuayb’ın (a.s.) amacının toplumu gücü yettiğince düzeltmek olduğunu anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Hz. Şuayb, insanlarla tartışmayı veya onlardan bir çıkar elde etmeyi amaçlamıyordu. Onun amacı, gücü yettiğince toplumdaki yanlışları düzeltmek ve insanları iyiliğe yönlendirmekti. Bu çaba toplumsal ıslah olarak adlandırılır.',
    narrationSegments: [
      {
        id: 's14-1',
        text: 'Hz. Şuayb, insanlarla tartışmayı veya onlardan bir çıkar elde etmeyi amaçlamıyordu.',
      },
      {
        id: 's14-2',
        text: 'Onun amacı, gücü yettiğince toplumdaki yanlışları düzeltmek ve insanları iyiliğe yönlendirmekti.',
      },
      {
        id: 's14-3',
        text: 'Bu çaba toplumsal ıslah olarak adlandırılır.',
      },
    ],
    visualTransformation: {
      initialState: 'Düzensiz, dağınık noktalar hâlindeki toplumsal alan görünür.',
      action:
        'Yanlışlar azaldıkça noktalar düzenli bir geometrik ağa dönüşür ve merkezde "Toplumsal Islah" kavramı belirginleşir.',
      finalState: 'Düzensizlikten iyilik ve adalet düzenine dönüşüm tamamlanır.',
      physicalMovement: 'Dağınık düğümlerin düzenli bir şebekeye hizalanması.',
      educationalMeaning: 'Toplumsal ıslah kavramını dağınıklıktan düzene geçişle somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'yanlışları düzeltmek',
        visualAction: 'Düzensiz düğümler merkeze doğru toparlanır.',
        animationId: 'chaos-align',
        learningPurpose: 'Düzeltme çabasını göstermek.',
      },
      {
        id: 'c14-2',
        phrase: 'iyiliğe yönlendirmek',
        visualAction: 'Adalet ve iyilik bağlantıları çizilir.',
        animationId: 'goodness-links-draw',
        learningPurpose: 'İyiliğe yönelişi göstermek.',
      },
      {
        id: 'c14-3',
        phrase: 'toplumsal ıslah',
        visualAction: 'Toplumsal Islah kavram kartı merkezde netleşir.',
        animationId: 'islah-concept-focus',
        learningPurpose: 'Kavram adını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Dağınıktan düzenli ağa dönüşen SVG düğüm sistemi',
      secondaryVisual: 'Toplumsal Islah / Yanlışı Düzeltmek / İyiliğe Yönelmek',
      cameraBehavior: 'Düğümler hizalanırken hafif zoom-out',
    },
    typography: {
      headline: 'Toplumsal Islah',
      labels: ['Toplumsal Islah', 'Yanlışı Düzeltmek', 'İyiliğe Yönelmek'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Dağınık noktaların düzenli geometrik ızgaraya dönüşmesi',
      supportingAnimations: ['Kavram etiketinin açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Yüksek kontrastlı açık panel.'],
  },

  // SAHNE 15 — HATÎBU'L-ENBİYA UNVANI (data-visualization)
  {
    sceneId: 'hatibul-enbiya-unvani',
    title: 'Hatîbu’l-Enbiya Unvanı',
    learningObjective:
      'Hz. Şuayb’ın etkili ve güzel konuşması nedeniyle Hatîbu’l-Enbiya unvanıyla tanındığını öğrenmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Hz. Şuayb aleyhisselam, güzel ve etkili konuşma yeteneğiyle tanınırdı. Bu özelliğinden dolayı ona Hatîbu’l-Enbiya denilmiştir. Bu ifade, peygamberlerin hatibi anlamına gelir.',
    narrationSegments: [
      {
        id: 's15-1',
        text: 'Hz. Şuayb aleyhisselam, güzel ve etkili konuşma yeteneğiyle tanınırdı.',
      },
      {
        id: 's15-2',
        text: 'Bu özelliğinden dolayı ona Hatîbu’l-Enbiya denilmiştir.',
      },
      {
        id: 's15-3',
        text: 'Bu ifade, peygamberlerin hatibi anlamına gelir.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde akıcı ses dalgası çubukları ve hitabet göstergesi görünür.',
      action:
        'Ses dalgaları genişlerken "Hatîbu’l-Enbiya" unvanı ve "Peygamberlerin Hatibi" anlamı sırayla birleşir.',
      finalState: 'Unvan ve anlamı kalıcı ve net biçimde ekranda yer alır.',
      physicalMovement: 'Harmonik ses dalgası çubuklarının yükselip alçalması ve unvan kartının açılışı.',
      educationalMeaning: 'Etkili hitabet ile unvan arasındaki anlam bağını görselleştirir.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'güzel ve etkili konuşma',
        visualAction: 'Ses dalgaları ritmik olarak genişler.',
        animationId: 'speech-wave-expand',
        learningPurpose: 'Etkili konuşmayı görselleştirmek.',
      },
      {
        id: 'c15-2',
        phrase: 'Hatîbu’l-Enbiya',
        visualAction: 'Hatîbu’l-Enbiya unvanı merkezde açılır.',
        animationId: 'title-unvan-reveal',
        learningPurpose: 'Unvanı öğretmek.',
      },
      {
        id: 'c15-3',
        phrase: 'peygamberlerin hatibi',
        visualAction: 'Anlam kartı unvanla birleşir.',
        animationId: 'meaning-merge',
        learningPurpose: 'Unvanın anlamını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Harmonik SVG ses dalgası görselleştirmesi',
      secondaryVisual: 'Hatîbu’l-Enbiya — Peygamberlerin Hatibi kartı',
      cameraBehavior: 'Dengeli stüdyo kadrajı',
    },
    typography: {
      headline: 'Hatîbu’l-Enbiya',
      labels: ['Hatîbu’l-Enbiya', 'Peygamberlerin Hatibi'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Deterministik harmonik ses dalgası animasyonu',
      supportingAnimations: ['Unvan ve anlam kartlarının birleşmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yuvarlanmış trigonometrik dalga değerleri (SSR güvenli).'],
  },

  // SAHNE 16 — TAŞLAMA VE YURTTAN ÇIKARMA TEHDİTLERİ (interface-simulation)
  {
    sceneId: 'taslama-ve-surgun-tehditleri',
    title: 'Tehditler ve Kararlılık',
    learningObjective: 'Hz. Şuayb’ın karşılaştığı tehditleri ve kararlılığını öğrenmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Medyen’in inkârcıları, Hz. Şuayb’ı taşlayarak öldürmekle ve onu memleketinden çıkarmakla tehdit ettiler. Ancak Hz. Şuayb bütün bu baskılara rağmen tevhit mücadelesinden vazgeçmedi.',
    narrationSegments: [
      {
        id: 's16-1',
        text: 'Medyen’in inkârcıları, Hz. Şuayb’ı taşlayarak öldürmekle ve onu memleketinden çıkarmakla tehdit ettiler.',
      },
      {
        id: 's16-2',
        text: 'Ancak Hz. Şuayb bütün bu baskılara rağmen tevhit mücadelesinden vazgeçmedi.',
      },
    ],
    visualTransformation: {
      initialState: 'Medyen yerleşimi ve durum izleme paneli görünür.',
      action:
        'Taşlama ve sürgün tehdit uyarıları belirir; ardından yerleşim sınırı vurgulanır ve son adımda baskılar geride kalarak Kararlılık göstergesi sabitlenir.',
      finalState: 'Tehditlere karşı sarsılmayan kararlılık ilkesi öne çıkar.',
      physicalMovement: 'Durum panelinde uyarıların açılıp yerini kararlılık göstergesine bırakması.',
      educationalMeaning: 'Baskı karşısında haklı mücadeleden vazgeçmeme duruşunu öğretir.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'taşlayarak öldürmekle',
        visualAction: 'Taşlama Tehdidi uyarı satırı açılır.',
        animationId: 'stoning-threat-alert',
        learningPurpose: 'Karşılaşılan fiziksel tehdidi belirtmek.',
      },
      {
        id: 'c16-2',
        phrase: 'memleketinden çıkarmakla',
        visualAction: 'Sürgün Tehdidi ve yerleşim sınırı vurgulanır.',
        animationId: 'exile-threat-border',
        learningPurpose: 'Sürgün tehdidini göstermek.',
      },
      {
        id: 'c16-3',
        phrase: 'baskılara rağmen',
        visualAction: 'Uyarı paneli sakinleşir.',
        animationId: 'pressure-calm',
        learningPurpose: 'Duruş değişimini hazırlamak.',
      },
      {
        id: 'c16-4',
        phrase: 'mücadelesinden vazgeçmedi',
        visualAction: 'Kararlılık göstergesi yeşil onay ile sabitlenir.',
        animationId: 'steadfastness-lock',
        learningPurpose: 'Kararlılık mesajını vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Durum izleme arayüzü + col-yerlesimi.jpg sınır vurgusu',
      secondaryVisual: 'Taşlama Tehdidi / Sürgün Tehdidi / Kararlılık satırları',
      cameraBehavior: 'Sakin odak geçişi',
    },
    typography: {
      headline: 'Tehditler ve Kararlılık',
      labels: ['Taşlama Tehdidi', 'Sürgün Tehdidi', 'Kararlılık'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Durum panelinde uyarıların yerini kararlılık göstergesine bırakması',
      supportingAnimations: ['Sınır çizgisinin vurgulanması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-alert', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Şiddet içeren görsel kesinlikle kullanılmaz, yalnızca kavramsal uyarı.'],
  },

  // SAHNE 17 — GEÇMİŞ KAVİMLERDEN ÖRNEKLER VE MEDYEN'İN SONU (timeline-map)
  {
    sceneId: 'gecmis-kavimler-ve-medyenin-sonu',
    title: 'Geçmiş Kavimler ve Medyen’in Sonu',
    learningObjective:
      'Hz. Şuayb’ın geçmiş kavimlerin sonunu hatırlatarak Medyen halkını uyardığını ve inkârcıların korkunç sesle helak edildiğini öğrenmek.',
    archetype: 'timeline-map',
    narrationScript:
      'Hz. Şuayb, kavmini uyarırken geçmişte helak olan toplulukları hatırlattı. Nuh, Hud, Salih ve Lut kavimlerinin yaşadıklarını örnek gösterdi. Ancak Medyen halkındaki inkârcılar uyarılara aldırış etmedi. Sonunda Yüce Allah’ın gönderdiği korkunç bir sesle Medyen halkının inkârcıları helak edildi. Hz. Şuayb ve ona inananlar ise kurtarıldı.',
    narrationSegments: [
      {
        id: 's17-1',
        text: 'Hz. Şuayb, kavmini uyarırken geçmişte helak olan toplulukları hatırlattı.',
      },
      {
        id: 's17-2',
        text: 'Nuh, Hud, Salih ve Lut kavimlerinin yaşadıklarını örnek gösterdi.',
      },
      {
        id: 's17-3',
        text: 'Ancak Medyen halkındaki inkârcılar uyarılara aldırış etmedi.',
      },
      {
        id: 's17-4',
        text: 'Sonunda Yüce Allah’ın gönderdiği korkunç bir sesle Medyen halkının inkârcıları helak edildi.',
      },
      {
        id: 's17-5',
        text: 'Hz. Şuayb ve ona inananlar ise kurtarıldı.',
      },
    ],
    visualTransformation: {
      initialState: 'Sade tarihî zaman çizelgesi ve çöl kaya oluşumları fotoğrafı görünür.',
      action:
        'Nuh, Hud, Salih ve Lut kavimleri sırayla açılır; ardından Medyen uyarısı, sembolik ses dalgası ve inananların kurtuluşu gösterilir.',
      finalState: 'Uyarıyı dinlemeyenlerin sonu ve inananların kurtuluşu saygılı biçimde tamamlanır.',
      physicalMovement: 'Zaman çizelgesi düğümlerinin sırayla açılması ve sembolik ses dalgası.',
      educationalMeaning: 'Geçmişten ibret alma ve ilahi adalet sonucunu öğretir.',
    },
    cueBeats: [
      {
        id: 'c17-1',
        phrase: 'Nuh',
        visualAction: 'Zaman çizelgesinde Nuh Kavmi açılır.',
        animationId: 'nuh-reveal',
        learningPurpose: 'İlk örnek kavmi göstermek.',
      },
      {
        id: 'c17-2',
        phrase: 'Hud',
        visualAction: 'Hud Kavmi açılır.',
        animationId: 'hud-reveal',
        learningPurpose: 'İkinci örnek kavmi göstermek.',
      },
      {
        id: 'c17-3',
        phrase: 'Salih',
        visualAction: 'Salih Kavmi açılır.',
        animationId: 'salih-reveal',
        learningPurpose: 'Üçüncü örnek kavmi göstermek.',
      },
      {
        id: 'c17-4',
        phrase: 'Lut',
        visualAction: 'Lut Kavmi açılır.',
        animationId: 'lut-reveal',
        learningPurpose: 'Dördüncü örnek kavmi göstermek.',
      },
      {
        id: 'c17-5',
        phrase: 'uyarılara aldırış etmedi',
        visualAction: 'Çöl ve kaya oluşumları fotoğrafı öne çıkar.',
        animationId: 'midian-desert-focus',
        learningPurpose: 'Medyen’in uyarılara direncini göstermek.',
      },
      {
        id: 'c17-6',
        phrase: 'korkunç bir sesle',
        visualAction: 'Sarsıntısız, sembolik ses dalgası halkaları yayılır.',
        animationId: 'symbolic-sound-wave',
        learningPurpose: 'İlahi uyarıyı çocuklara uygun biçimde temsil etmek.',
      },
      {
        id: 'c17-7',
        phrase: 'kurtarıldı',
        visualAction: 'İnananlar Kurtarıldı onay bandı açılır.',
        animationId: 'believers-saved-reveal',
        learningPurpose: 'İnananların kurtuluşunu vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Zaman çizelgesi + col-kaya-olusumlari.jpg',
      secondaryVisual: 'Sembolik ses dalgası ve İnananlar Kurtarıldı kartı',
      cameraBehavior: 'Zaman çizelgesinden çöl atmosferine yumuşak geçiş',
    },
    typography: {
      headline: 'Geçmiş Kavimler ve Medyen',
      labels: ['Nuh Kavmi', 'Hud Kavmi', 'Salih Kavmi', 'Lut Kavmi', 'İnananlar Kurtarıldı'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: '4 kavmin zaman çizelgesinde sırayla açılışı ve sembolik ses halkası',
      supportingAnimations: ['Kurtuluş bandının açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-impact', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Korku veya şiddet görüntüsü yoktur, sarsıntı yapılmaz.'],
  },

  // SAHNE 18 — KONU ÖZETİ: HZ. ŞUAYB'IN MÜCADELESİ (process-flow)
  {
    sceneId: 'konu-ozeti-hz-suaybin-mucadelesi',
    title: 'Konu Özeti: Hz. Şuayb’ın Mücadelesi',
    learningObjective: 'Konunun temel kavramlarını birbiriyle ilişkilendirerek hatırlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Şimdi öğrendiklerimizi hatırlayalım. Medyen, Hz. Şuayb’ın gönderildiği ticaret bölgesiydi. Hz. Şuayb halkını yalnızca Allah’a kulluk etmeye çağırdı. Ticarette ölçü ve tartıda adaletli olunmasını istedi. İnsanların haklarının korunmasını ve toplumsal ıslahı savundu. Güzel ve etkili konuşması nedeniyle Hatîbu’l-Enbiya olarak tanındı. Bütün tehditlere rağmen sabırla mücadelesini sürdürdü. Uyarıları dikkate almayan inkârcılar helak edilirken Hz. Şuayb ve inananlar kurtarıldı.',
    narrationSegments: [
      { id: 's18-1', text: 'Şimdi öğrendiklerimizi hatırlayalım.' },
      { id: 's18-2', text: 'Medyen, Hz. Şuayb’ın gönderildiği ticaret bölgesiydi.' },
      { id: 's18-3', text: 'Hz. Şuayb halkını yalnızca Allah’a kulluk etmeye çağırdı.' },
      { id: 's18-4', text: 'Ticarette ölçü ve tartıda adaletli olunmasını istedi.' },
      { id: 's18-5', text: 'İnsanların haklarının korunmasını ve toplumsal ıslahı savundu.' },
      {
        id: 's18-6',
        text: 'Güzel ve etkili konuşması nedeniyle Hatîbu’l-Enbiya olarak tanındı.',
      },
      { id: 's18-7', text: 'Bütün tehditlere rağmen sabırla mücadelesini sürdürdü.' },
      {
        id: 's18-8',
        text: 'Uyarıları dikkate almayan inkârcılar helak edilirken Hz. Şuayb ve inananlar kurtarıldı.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde konu özeti akış yolu ve ilk düğüm (Medyen & Ticaret) hazır görünür.',
      action:
        '7 temel kavram kendi cümlesiyle eş zamanlı olarak akış yolu boyunca sırayla aydınlanıp bağlanır.',
      finalState: 'Tüm konu kavramları tek bir bütüncül zincirde birleşir.',
      physicalMovement: 'Akış zincirinin düğüm düğüm ilerlemesi ve bağlantı çizgilerinin çizilmesi.',
      educationalMeaning: 'Öğrencinin öğrendiklerini kronolojik ve tematik bütünlükle pekiştirir.',
    },
    cueBeats: [
      {
        id: 'c18-1',
        phrase: 'ticaret bölgesiydi',
        visualAction: 'Medyen ve Ticaret adımı aktifleşir.',
        animationId: 'sum-1',
        learningPurpose: 'Mekân ve ekonomiyi hatırlamak.',
      },
      {
        id: 'c18-2',
        phrase: 'yalnızca Allah’a kulluk',
        visualAction: 'Tevhit adımı aktifleşir.',
        animationId: 'sum-2',
        learningPurpose: 'İnanç çağrısını hatırlamak.',
      },
      {
        id: 'c18-3',
        phrase: 'ölçü ve tartıda adaletli',
        visualAction: 'Adalet adımı aktifleşir.',
        animationId: 'sum-3',
        learningPurpose: 'Ticari adaleti hatırlamak.',
      },
      {
        id: 'c18-4',
        phrase: 'toplumsal ıslahı',
        visualAction: 'Toplumsal Islah adımı aktifleşir.',
        animationId: 'sum-4',
        learningPurpose: 'Islah kavramını hatırlamak.',
      },
      {
        id: 'c18-5',
        phrase: 'Hatîbu’l-Enbiya',
        visualAction: 'Hatîbu’l-Enbiya adımı aktifleşir.',
        animationId: 'sum-5',
        learningPurpose: 'Unvanı hatırlamak.',
      },
      {
        id: 'c18-6',
        phrase: 'sabırla mücadelesini',
        visualAction: 'Sabır ve Kararlılık adımı aktifleşir.',
        animationId: 'sum-6',
        learningPurpose: 'Kararlılığı hatırlamak.',
      },
      {
        id: 'c18-7',
        phrase: 'inananlar kurtarıldı',
        visualAction: 'Kurtuluş adımı aktifleşir.',
        animationId: 'sum-7',
        learningPurpose: 'Sonucu hatırlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: '7 adımlı yatay/kademeli SVG kavram akışı',
      secondaryVisual: 'Her adım için kısa 1-2 kelimelik etiketler',
      cameraBehavior: 'Tüm akışı kapsayan temiz panoramik düzen',
    },
    typography: {
      headline: 'Konu Özeti',
      labels: ['Medyen', 'Tevhit', 'Adalet', 'Islah', 'Hatîbu’l-Enbiya', 'Sabır', 'Kurtuluş'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Bağlantı çizgilerinin ve 7 kavram düğümünün sırayla açılması',
      supportingAnimations: ['Aktif adım vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Önceki kavramlar okunabilir kalır, yeni kavramın önüne geçmez.'],
  },

  // SAHNE 19 — ADIM ADIM ÇÖZÜMLÜ KONTROL VE KAPANIŞ (knowledge-challenge)
  {
    sceneId: 'adim-adim-kontrol-ve-kapanis',
    title: 'Kontrol Soruları ve Kapanış',
    learningObjective: 'Öğrencinin temel kazanımları ne ölçüde kavradığını kontrol etmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'İlk sorumuz: Hz. Şuayb hangi topluma gönderilmiştir? A Âd, B Medyen, C Semûd, D Nuh kavmi. Biraz düşünelim. Doğru cevap B, Medyen halkıdır. Hz. Şuayb, Kuzeybatı Arabistan’daki Medyen halkına peygamber olarak gönderilmiştir. İkinci sorumuz: Hatîbu’l-Enbiya unvanı hangi özelliğiyle ilgilidir? A Güzel ve etkili konuşması, B Ticaret yapması, C Harita bilgisi, D Çok zengin olması. Düşünelim. Doğru cevap A, güzel ve etkili konuşmasıdır. Hatîbu’l-Enbiya, peygamberlerin hatibi anlamına gelir. Son sorumuz: Hz. Şuayb ticarette hangi ilkeyi özellikle vurgulamıştır? A Daha fazla kazanç elde etmek, B Ölçü ve tartıda adaletli olmak, C Malları saklamak, D Alışveriş yapmamak. Düşünelim. Doğru cevap B, ölçü ve tartıda adaletli olmaktır. Çünkü dürüst ticaret insanların haklarını korur ve toplumda güven oluşturur. Şimdi son bir soru üzerinde düşünelim. Ticarette dürüstlük ve adalet, toplumda barışı ve güveni nasıl güçlendirir? Çünkü insanlar birbirlerinin haklarına saygı duyduğunda güven artar, haksızlıklar azalır ve toplumsal huzur güçlenir. Dürüstlük ve adalet, güvenli bir toplumun temelidir.',
    narrationSegments: [
      { id: 's19-1', text: 'İlk sorumuz: Hz. Şuayb hangi topluma gönderilmiştir?' },
      { id: 's19-2', text: 'A Âd, B Medyen, C Semûd, D Nuh kavmi.' },
      { id: 's19-3', text: 'Biraz düşünelim.', pauseAfterSec: 3.0 },
      {
        id: 's19-4',
        text: 'Doğru cevap B, Medyen halkıdır. Hz. Şuayb, Kuzeybatı Arabistan’daki Medyen halkına peygamber olarak gönderilmiştir.',
      },
      {
        id: 's19-5',
        text: 'İkinci sorumuz: Hatîbu’l-Enbiya unvanı hangi özelliğiyle ilgilidir?',
      },
      {
        id: 's19-6',
        text: 'A Güzel ve etkili konuşması, B Ticaret yapması, C Harita bilgisi, D Çok zengin olması.',
      },
      { id: 's19-7', text: 'Düşünelim.', pauseAfterSec: 3.0 },
      {
        id: 's19-8',
        text: 'Doğru cevap A, güzel ve etkili konuşmasıdır. Hatîbu’l-Enbiya, peygamberlerin hatibi anlamına gelir.',
      },
      {
        id: 's19-9',
        text: 'Son sorumuz: Hz. Şuayb ticarette hangi ilkeyi özellikle vurgulamıştır?',
      },
      {
        id: 's19-10',
        text: 'A Daha fazla kazanç elde etmek, B Ölçü ve tartıda adaletli olmak, C Malları saklamak, D Alışveriş yapmamak.',
      },
      { id: 's19-11', text: 'Düşünelim.', pauseAfterSec: 3.0 },
      {
        id: 's19-12',
        text: 'Doğru cevap B, ölçü ve tartıda adaletli olmaktır. Çünkü dürüst ticaret insanların haklarını korur ve toplumda güven oluşturur.',
      },
      { id: 's19-13', text: 'Şimdi son bir soru üzerinde düşünelim.' },
      {
        id: 's19-14',
        text: 'Ticarette dürüstlük ve adalet, toplumda barışı ve güveni nasıl güçlendirir?',
      },
      {
        id: 's19-15',
        text: 'Çünkü insanlar birbirlerinin haklarına saygı duyduğunda güven artar, haksızlıklar azalır ve toplumsal huzur güçlenir.',
      },
      { id: 's19-16', text: 'Dürüstlük ve adalet, güvenli bir toplumun temelidir.' },
    ],
    visualTransformation: {
      initialState: '1. kontrol sorusu ve 4 seçenek net biçimde görünür.',
      action:
        '3 soru sırayla açılır, her biri için 3 saniye düşünme süresi verilir, ardından doğru cevap ve görsel kanıt (harita/unvan/terazi) gösterilir; finalde dengede terazi ile kapanış mesajı belirir.',
      finalState: 'Dengede terazi ve "Dürüstlük ve adalet, güvenli bir toplumun temelidir." kapanışı.',
      physicalMovement: 'Soru fazları arasında temiz geçiş, geri sayım ve finalde teraziden zoom-out.',
      educationalMeaning: 'Öğrencinin kazanımları kendi başına test etmesini ve değerle kapanmasını sağlar.',
    },
    cueBeats: [
      {
        id: 'c19-1',
        phrase: 'Doğru cevap B, Medyen',
        visualAction: '1. soruda B seçeneği vurgulanır ve Medyen harita özeti açılır.',
        animationId: 'q1-answer',
        learningPurpose: '1. soruyu doğrulamak.',
      },
      {
        id: 'c19-2',
        phrase: 'İkinci sorumuz',
        visualAction: '2. soru ekranına geçilir.',
        animationId: 'q2-enter',
        learningPurpose: '2. soruyu başlatmak.',
      },
      {
        id: 'c19-3',
        phrase: 'Doğru cevap A, güzel',
        visualAction: '2. soruda A seçeneği vurgulanır ve unvan anlamı açıklanır.',
        animationId: 'q2-answer',
        learningPurpose: '2. soruyu doğrulamak.',
      },
      {
        id: 'c19-4',
        phrase: 'Son sorumuz',
        visualAction: '3. soru ekranına geçilir.',
        animationId: 'q3-enter',
        learningPurpose: '3. soruyu başlatmak.',
      },
      {
        id: 'c19-5',
        phrase: 'Doğru cevap B, ölçü',
        visualAction: '3. soruda B seçeneği vurgulanır ve dengeli terazi görünür.',
        animationId: 'q3-answer',
        learningPurpose: '3. soruyu doğrulamak.',
      },
      {
        id: 'c19-6',
        phrase: 'Şimdi son bir soru',
        visualAction: 'Kapanış düşünme sorusu ve dengede terazi açılır.',
        animationId: 'closing-question',
        learningPurpose: 'Değer temelli kapanış sorusunu sormak.',
      },
      {
        id: 'c19-7',
        phrase: 'güvenli bir toplumun temelidir',
        visualAction: 'Teraziden yavaşça uzaklaşılır ve final cümlesi sabitlenir.',
        animationId: 'closing-scale-zoomout',
        learningPurpose: 'Dersi kalıcı mesajla kapatmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal)',
      primaryVisual: 'Adım adım 3 soru paneli + harita / unvan / dengede terazi kanıtları',
      secondaryVisual: '3 sn ThinkTimerPill ve kapanış mesajı',
      cameraBehavior: 'Finalde dengeli teraziden yavaş pull-back',
    },
    typography: {
      headline: 'Kendini Değerlendir',
      labels: ['Soru 1', 'Soru 2', 'Soru 3', 'Dürüstlük ve adalet, güvenli bir toplumun temelidir.'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '4 fazlı adım adım soru-cevap ve kapanış geçişi',
      supportingAnimations: ['ThinkTimerPill geri sayımı', 'Terazi pull-back'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 68,
    },
    soundDesign: {
      sfx: ['tick', 'correct', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Her soru tek tek açılır, cevap düşünme süresi bitmeden görünmez.'],
  },
];

const SCENE_META_OVERRIDES: Record<
  string,
  { subtitle: string; phase: PreviewSceneDefinition['phase']; badgeLabel: string }
> = {
  'iki-terazi-iki-sonuc': {
    subtitle: 'Merak Uyandırma • Ticarette Adalet',
    phase: 'merak-uyandirma',
    badgeLabel: '01 • İki Terazi',
  },
  'hz-suayb-ve-medyen': {
    subtitle: 'Kuzeybatı Arabistan • Akabe Körfezi',
    phase: 'konu-anlatimi',
    badgeLabel: '02 • Medyen',
  },
  'medyen-ticaret-merkezi': {
    subtitle: 'Tarihî Kervan Yolları ve Çarşı',
    phase: 'konu-anlatimi',
    badgeLabel: '03 • Ticaret Merkezi',
  },
  'medyen-inanc-durumu': {
    subtitle: 'Tevhitten Uzaklaşma',
    phase: 'kavram-ayrimi',
    badgeLabel: '04 • İnanç Durumu',
  },
  'ticarette-hile-ve-adaletsizlik': {
    subtitle: 'Eksik Tartı ve Kul Hakkı',
    phase: 'konu-anlatimi',
    badgeLabel: '05 • Ticarette Hile',
  },
  'hz-suayb-tevhit-cagrisi': {
    subtitle: 'Yalnızca Allah’a Kulluk',
    phase: 'kavram-ogretimi',
    badgeLabel: '06 • Tevhit Çağrısı',
  },
  'olcu-ve-tartida-adalet': {
    subtitle: 'Doğru Ölçü ve Adil Tartı',
    phase: 'uygulama',
    badgeLabel: '07 • Adil Tartı',
  },
  'yeryuzunde-bozgunculuk-yapmamak': {
    subtitle: 'Toplumsal Islah, Güven ve Huzur',
    phase: 'kavram-ogretimi',
    badgeLabel: '08 • Toplumsal Düzen',
  },
  'mutaffifin-suresi-ve-hile': {
    subtitle: 'Ölçüde Hile ve Ahiret Sorumluluğu',
    phase: 'derinlestirme',
    badgeLabel: '09 • Mutaffifin Suresi',
  },
  'gunluk-hayatta-ticari-durustluk': {
    subtitle: 'Düşünme Etkinliği • Güven ve Huzur',
    phase: 'dusunme-ve-degerlendirme',
    badgeLabel: '10 • Günlük Hayat',
  },
  'medyen-halkinin-tepkisi': {
    subtitle: 'Davete Karşı Çıkış ve Baskı',
    phase: 'konu-anlatimi',
    badgeLabel: '11 • Halkın Tepkisi',
  },
  'alay-ve-inkarcilarin-tutumu': {
    subtitle: 'İnkâr, Alay ve Saygısızlık',
    phase: 'tutumlarin-karsilastirilmasi',
    badgeLabel: '12 • İnkârcıların Tutumu',
  },
  'atalarin-gelenegi-ve-mallar': {
    subtitle: 'Putperest Gelenek ve Ahlaki Sorumluluk',
    phase: 'kavram-ayrimi',
    badgeLabel: '13 • Gelenek ve Mal',
  },
  'toplumsal-islah-ve-sabir': {
    subtitle: 'Yanlışı Düzeltmek ve İyiliğe Yönelmek',
    phase: 'kavram-ogretimi',
    badgeLabel: '14 • Toplumsal Islah',
  },
  'hatibul-enbiya-unvani': {
    subtitle: 'Peygamberlerin Hatibi',
    phase: 'kavram-ogretimi',
    badgeLabel: '15 • Hatîbu’l-Enbiya',
  },
  'taslama-ve-surgun-tehditleri': {
    subtitle: 'Baskılara Karşı Kararlılık',
    phase: 'konu-anlatimi',
    badgeLabel: '16 • Kararlılık',
  },
  'gecmis-kavimler-ve-medyenin-sonu': {
    subtitle: 'Nuh, Hud, Salih, Lut Kavimleri ve Medyen',
    phase: 'konu-anlatimi',
    badgeLabel: '17 • Medyen’in Sonu',
  },
  'konu-ozeti-hz-suaybin-mucadelesi': {
    subtitle: 'Bütüncül Kavram Akışı',
    phase: 'konu-ozeti',
    badgeLabel: '18 • Konu Özeti',
  },
  'adim-adim-kontrol-ve-kapanis': {
    subtitle: '3 Çözümlü Soru ve Değer Kapanışı',
    phase: 'degerlendirme',
    badgeLabel: '19 • Değerlendirme',
  },
};

const scenes: PreviewSceneDefinition[] = HZ_SUAYB_PLANS.map((plan, index) => {
  const ov = SCENE_META_OVERRIDES[plan.sceneId] ?? {
    subtitle: plan.learningObjective,
    phase: 'konu-anlatimi' as const,
    badgeLabel: `${String(index + 1).padStart(2, '0')} • ${plan.title}`,
  };

  return {
    id: plan.sceneId,
    order: index + 1,
    title: plan.title,
    subtitle: ov.subtitle,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'DKAB.8.2.4',
    phase: ov.phase,
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition:
      (plan.transitionToNextScene as PreviewSceneDefinition['transition']) || 'crossfade',
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
      ...(plan.visualLayers.secondaryVisual
        ? [
            {
              id: `${plan.sceneId}-secondary`,
              label: plan.visualLayers.secondaryVisual,
              role: 'supporting' as const,
            },
          ]
        : []),
    ],
    animations: plan.cueBeats.map((beat, bIdx) => ({
      id: beat.id,
      target: `${plan.sceneId}-primary`,
      type: 'transform',
      startRatio: Number((bIdx / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((bIdx + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: beat.visualAction,
    })),
    onScreenTexts: plan.typography.labels,
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments.map((s) => ({
      text: s.text,
      pauseAfterSec: s.pauseAfterSec,
    })),
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel: ov.badgeLabel,
  };
});

export const birPeygamberTaniyorumHzSuaybProject: PreviewLessonProject = {
  id: 'preview-bir-peygamber-taniyorum-hz-suayb-a-s',
  slug: HZ_SUAYB_SLUG,
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Zekât ve Sadaka',
  topicTitle: 'Bir Peygamber Tanıyorum: Hz. Şuayb (a.s.)',
  sourceRoute: HZ_SUAYB_TOPIC_ROUTE,
  outcomes: [
    'DKAB.8.2.4 — Hz. Şuayb’ın (a.s.) hayatını, tevhit çağrısını ve ölçü-tartıda adalet mücadelesini ana hatlarıyla tanır.',
  ],
  chapters: [
    {
      id: 'bolum-1-medyen-ve-cagri',
      title: '1. Medyen ve Hz. Şuayb’ın Çağrısı',
      subtitle: 'Coğrafi konum, ticaret, inanç durumu, tevhit ve ölçü-tartı adaleti',
      sceneIds: [
        'iki-terazi-iki-sonuc',
        'hz-suayb-ve-medyen',
        'medyen-ticaret-merkezi',
        'medyen-inanc-durumu',
        'ticarette-hile-ve-adaletsizlik',
        'hz-suayb-tevhit-cagrisi',
        'olcu-ve-tartida-adalet',
        'yeryuzunde-bozgunculuk-yapmamak',
        'mutaffifin-suresi-ve-hile',
        'gunluk-hayatta-ticari-durustluk',
      ],
    },
    {
      id: 'bolum-2-tepki-ve-islah',
      title: '2. İnkârcıların Tutumu ve Toplumsal Islah',
      subtitle: 'Alay, ataların geleneği, ıslah, Hatîbu’l-Enbiya ve tehditlere karşı kararlılık',
      sceneIds: [
        'medyen-halkinin-tepkisi',
        'alay-ve-inkarcilarin-tutumu',
        'atalarin-gelenegi-ve-mallar',
        'toplumsal-islah-ve-sabir',
        'hatibul-enbiya-unvani',
        'taslama-ve-surgun-tehditleri',
      ],
    },
    {
      id: 'bolum-3-uyari-ozet-ve-kontrol',
      title: '3. Geçmiş Kavimler, Özet ve Değerlendirme',
      subtitle: 'Medyen’in sonu, bütüncül özet ve 3 çözümlü kontrol sorusu',
      sceneIds: [
        'gecmis-kavimler-ve-medyenin-sonu',
        'konu-ozeti-hz-suaybin-mucadelesi',
        'adim-adim-kontrol-ve-kapanis',
      ],
    },
  ],
  scenes,
};
