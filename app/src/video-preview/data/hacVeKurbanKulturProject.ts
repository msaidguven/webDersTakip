import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const HAC_KURBAN_KULTUR_SLUG = 'hac-ve-kurban-ibadetinin-kulturumuze-yansimalari';

export const HAC_KURBAN_KULTUR_TOPIC_ROUTE =
  '/7-sinif/din-kulturu-ve-ahlak-bilgisi/hac-umre-ve-kurban/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari';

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

export const HAC_KURBAN_KULTUR_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'hac-kultur-acilis',
    title: 'Bir İbadet, Birçok Gelenek',
    learningObjective:
      'Hac ve kurban ibadetlerinin toplum kültürüne yansımalarını fark etmeye başlamak.',
    archetype: 'before-after',
    narrationScript:
      'Bir komşunuzun evinin kapısında farklı süslemeler gördüğünüzü düşünün. Aynı mahallede hacdan dönen bir aileyi ziyaret ettiğinizi de hayal edin. Peki, bir ibadet nasıl olur da bir toplumun geleneklerine dönüşür? Bugün hac ve kurban ibadetlerinin kültürümüzde bıraktığı izleri keşfedeceğiz.',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir komşunuzun evinin kapısında farklı süslemeler gördüğünüzü düşünün.',
      },
      {
        id: 's01-2',
        text: 'Aynı mahallede hacdan dönen bir aileyi ziyaret ettiğinizi de hayal edin.',
      },
      {
        id: 's01-3',
        text: 'Peki, bir ibadet nasıl olur da bir toplumun geleneklerine dönüşür?',
        pauseAfterSec: 2.5,
      },
      {
        id: 's01-4',
        text: 'Bugün hac ve kurban ibadetlerinin kültürümüzde bıraktığı izleri keşfedeceğiz.',
      },
    ],
    visualTransformation: {
      initialState: 'Geleneksel bir Türk evinin dış kapısı tam görünür.',
      action:
        'Kamera kapıya yaklaşır; zemzem ve hurma ikramı ile iki görüntü yan yana gelir, merak sorusu ve başlık bandı açılır.',
      finalState:
        'Hac ve Kurban İbadetinin Kültürümüze Yansımaları başlık bandı ve kültürel görüntüler netleşir.',
      physicalMovement: 'Kamera yaklaşması, yan yana görüntü açılımı ve başlık bandı kayması.',
      educationalMeaning:
        'İbadetlerin toplumun gündelik yaşamına ve geleneklerine yansıdığını sezdirir.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'kapısında farklı süslemeler',
        visualAction: 'Kapı fotoğrafına yumuşak kamera yaklaşması yapılır.',
        animationId: 'door-push-in',
        learningPurpose: 'Gündelik mahalle gözleminden merak uyandırmak.',
      },
      {
        id: 'c01-2',
        phrase: 'hacdan dönen bir aileyi',
        visualAction: 'Zemzem ve hac kalabalığı fotoğrafı yan sütunda açılır.',
        animationId: 'ikram-panel-reveal',
        learningPurpose: 'İbadet ve ziyaret geleneğini bağlamak.',
      },
      {
        id: 'c01-3',
        phrase: 'geleneklerine dönüşür',
        visualAction: 'Ana merak sorusu bandı merkezde belirginleşir.',
        animationId: 'question-band-reveal',
        learningPurpose: 'Temel soruyu öğrenciye yöneltmek.',
      },
      {
        id: 'c01-4',
        phrase: 'kültürümüzde bıraktığı izleri',
        visualAction: 'Konu başlık bandı alt kenarda açılır.',
        animationId: 'title-band-slide',
        learningPurpose: 'Konu başlığını tanıtmak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık taş-krem stüdyo çerçevesi.',
      primaryVisual: 'Geleneksel Türk evi kapısı ve hac ziyareti fotoğrafı.',
      secondaryVisual: 'Merak sorusu ve konu başlığı bandı.',
      cameraBehavior: 'Slow push-in ve yatay açılım.',
    },
    typography: {
      headline: 'Bir ibadet, bir toplumun geleneklerini nasıl değiştirir?',
      labels: ['Hac ve Kurban İbadetinin Kültürümüze Yansımaları'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Kamera yaklaşması ve yan yana kültürel karşılaştırma açılımı.',
      supportingAnimations: ['Başlık bandı kayması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: true,
      notes: 'Hafif belgesel atmosferi.',
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı açık zemin ve koyu metin'],
  },
  {
    sceneId: 'hac-yolculugu-hazirlik',
    title: 'Hacca Gitmek İçin Hazırlık',
    learningObjective:
      'Hacı adaylarının kura, eğitim ve sağlık kontrolü aşamalarını öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Hacca gitmek isteyen vatandaşlarımızın sayısı, ayrılan kontenjandan fazla olabiliyor. Bu nedenle hacı adayları kura yöntemiyle belirleniyor. İsmi çıkan adaylar, yolculuktan önce müftülükler tarafından düzenlenen uygulamalı hac eğitimlerine katılıyor. Ayrıca sağlık kontrollerinden geçerek yolculuğa hazırlanıyor.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Hacca gitmek isteyen vatandaşlarımızın sayısı, ayrılan kontenjandan fazla olabiliyor.',
      },
      {
        id: 's02-2',
        text: 'Bu nedenle hacı adayları kura yöntemiyle belirleniyor.',
      },
      {
        id: 's02-3',
        text: 'İsmi çıkan adaylar, yolculuktan önce müftülükler tarafından düzenlenen uygulamalı hac eğitimlerine katılıyor.',
      },
      {
        id: 's02-4',
        text: 'Ayrıca sağlık kontrollerinden geçerek yolculuğa hazırlanıyor.',
      },
    ],
    visualTransformation: {
      initialState: 'Hac başvurularını ve kontenjan sınırını gösteren sade başvuru paneli.',
      action:
        'Başvuru göstergesi artar, kura çarkı dönerek seçim yapar, ardından eğitim ve sağlık kontrolü fotoğrafları yatay akışta açılır.',
      finalState: 'Kura, uygulamalı hac eğitimi ve sağlık kontrolü 3 adımlı süreç olarak görünür.',
      physicalMovement: 'Sayaç artışı, kura küresi dönüşü ve akış çizgisi ilerlemesi.',
      educationalMeaning: 'Hac yolculuğunun planlı bir hazırlık süreci olduğunu kavratır.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'kontenjandan fazla olabiliyor',
        visualAction: 'Başvuru göstergesi kontenjan sınırını aşacak biçimde dolar.',
        animationId: 'quota-bar-fill',
        learningPurpose: 'Kura ihtiyacının nedenini göstermek.',
      },
      {
        id: 'c02-2',
        phrase: 'kura yöntemiyle belirleniyor',
        visualAction: 'Kura küresi döner ve seçilen aday numarası belirginleşir.',
        animationId: 'lottery-draw',
        learningPurpose: 'Adil seçim yöntemini somutlaştırmak.',
      },
      {
        id: 'c02-3',
        phrase: 'hac eğitimlerine katılıyor',
        visualAction: 'Uygulamalı hac eğitimi fotoğraf kartı açılır.',
        animationId: 'training-card-reveal',
        learningPurpose: 'Müftülük eğitimini göstermek.',
      },
      {
        id: 'c02-4',
        phrase: 'sağlık kontrollerinden geçerek',
        visualAction: 'Sağlık kontrolü fotoğraf kartı açılır ve akış tamamlanır.',
        animationId: 'health-card-reveal',
        learningPurpose: 'Sağlık hazırlığını vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '3 adımlı süreç akışı: Kura, Eğitim, Sağlık.',
      cameraBehavior: 'Soldan sağa akış odağı.',
    },
    typography: {
      headline: 'Hac Yolculuğuna Hazırlık',
      labels: ['Kura ile belirlenir', 'Uygulamalı hac eğitimi', 'Sağlık kontrolleri'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Kura dönüşü ve akış çizgisi ilerlemesi.',
      supportingAnimations: ['Kartların sırayla açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Net adım numaraları ve yüksek kontrastlı etiketler'],
  },
  {
    sceneId: 'hac-helallik-ugurlama',
    title: 'Dualarla Uğurlanma',
    learningObjective:
      'Hacı adaylarının yolculuk öncesi helallik alma ve uğurlanma geleneğini açıklamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Hac yolculuğu öncesinde adaylar, akrabaları ve komşularıyla bir araya gelir. Geçmişte yaşanmış kırgınlıklar varsa helallik istenir. Yakınlar bir araya gelerek dua eder. Ardından hacı adayları, kalabalık toplulukların katıldığı uğurlama merasimleriyle kutsal topraklara doğru yola çıkar.',
    narrationSegments: [
      {
        id: 's03-1',
        text: 'Hac yolculuğu öncesinde adaylar, akrabaları ve komşularıyla bir araya gelir.',
      },
      {
        id: 's03-2',
        text: 'Geçmişte yaşanmış kırgınlıklar varsa helallik istenir.',
      },
      {
        id: 's03-3',
        text: 'Yakınlar bir araya gelerek dua eder.',
      },
      {
        id: 's03-4',
        text: 'Ardından hacı adayları, kalabalık toplulukların katıldığı uğurlama merasimleriyle kutsal topraklara doğru yola çıkar.',
      },
    ],
    visualTransformation: {
      initialState: 'Aile ve komşuların bir araya geldiği ziyaret fotoğrafı.',
      action:
        'Helallik kavramı vurgulanır, ardından dua eden topluluk ve uğurlama kalabalığı fotoğrafları bağlantı yaylarıyla birleşir.',
      finalState: 'Helallik • Dua • Uğurlama toplumsal bağı netleşir.',
      physicalMovement: 'Kamera yaklaşması, fotoğraf kartlarının açılması ve bağlantı çizgisi.',
      educationalMeaning: 'Hac yolculuğunun toplumsal bağları güçlendirdiğini göstermek.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'akrabaları ve komşularıyla',
        visualAction: 'Aile ve komşu buluşması ana kartı belirginleşir.',
        animationId: 'family-gathering-focus',
        learningPurpose: 'Yakın çevre buluşmasını göstermek.',
      },
      {
        id: 'c03-2',
        phrase: 'helallik istenir',
        visualAction: 'Helallik rozeti ve bağ çizgisi belirir.',
        animationId: 'helallik-link-draw',
        learningPurpose: 'Kırgınlıkların giderilmesini vurgulamak.',
      },
      {
        id: 'c03-3',
        phrase: 'dua eder',
        visualAction: 'Dua eden topluluk fotoğrafı açılır.',
        animationId: 'dua-card-reveal',
        learningPurpose: 'Birlikte dua etme geleneğini göstermek.',
      },
      {
        id: 'c03-4',
        phrase: 'uğurlama merasimleriyle',
        visualAction: 'Uğurlama kalabalığı fotoğrafı tam odak kazanır.',
        animationId: 'farewell-focus',
        learningPurpose: 'Toplu uğurlama coşkusunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Buluşma, dua ve uğurlama fotoğrafları.',
      cameraBehavior: 'Bağlantı odaklı uzamsal düzen.',
    },
    typography: {
      headline: 'Dualarla Uğurlanma',
      labels: ['Helallik • Dua • Uğurlama'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Uzamsal fotoğraf düğümleri ve SVG bağ yayları.',
      supportingAnimations: ['Yumuşak kamera yaklaşması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Saygılı ve sakin görsel sunum'],
  },
  {
    sceneId: 'haci-kapisi-gelenegi',
    title: 'Hacı Kapısı Nedir?',
    learningObjective:
      'Hacı kapısı geleneğini tanımak ve toplumsal anlamını açıklamak.',
    archetype: 'before-after',
    narrationScript:
      'Türk kültüründe hac yolculuğuna çıkan kişinin evinde özel bir gelenek yaşatılır. Aile, evin dış kapısını boyayarak dinî motiflerle süsleyebilir. Bu uygulamaya hacı kapısı geleneği denir. Böylece evin bir ferdinin hac ibadetini yerine getirmek üzere kutsal beldelere gittiği çevre tarafından anlaşılır.',
    narrationSegments: [
      {
        id: 's04-1',
        text: 'Türk kültüründe hac yolculuğuna çıkan kişinin evinde özel bir gelenek yaşatılır.',
      },
      {
        id: 's04-2',
        text: 'Aile, evin dış kapısını boyayarak dinî motiflerle süsleyebilir.',
      },
      {
        id: 's04-3',
        text: 'Bu uygulamaya hacı kapısı geleneği denir.',
      },
      {
        id: 's04-4',
        text: 'Böylece evin bir ferdinin hac ibadetini yerine getirmek üzere kutsal beldelere gittiği çevre tarafından anlaşılır.',
      },
    ],
    visualTransformation: {
      initialState: 'Sade geleneksel Türk evinin dış kapısı sol tarafta net görünür; sağda süslü kapı önizlemesi bekler.',
      action: 'Süslü geleneksel kapı fotoğrafı netleşir, dönüşüm oku tamamlanır ve Hacı Kapısı kavramı açılır.',
      finalState: 'Hacı Kapısı tanımı ve iki gerçek kapı karşılaştırması görünür.',
      physicalMovement: 'Yatay dönüşüm oku ve ikinci kapı fotoğrafının netleşmesi.',
      educationalMeaning: 'Hacı kapısının kültürel bir işaret ve simge olduğunu öğretmek.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'özel bir gelenek',
        visualAction: 'İlk geleneksel ev kapısı fotoğrafı vurgulanır.',
        animationId: 'plain-door-focus',
        learningPurpose: 'Başlangıç durumunu göstermek.',
      },
      {
        id: 'c04-2',
        phrase: 'dış kapısını boyayarak',
        visualAction: 'Dönüşüm oku ilerler ve süslü kapı fotoğrafı tam netleşir.',
        animationId: 'decorated-door-reveal',
        learningPurpose: 'Süsleme dönüşümünü göstermek.',
      },
      {
        id: 'c04-3',
        phrase: 'hacı kapısı geleneği',
        visualAction: 'Hacı Kapısı kavram rozeti belirginleşir.',
        animationId: 'concept-badge-pop',
        learningPurpose: 'Kavram adını pekiştirmek.',
      },
      {
        id: 'c04-4',
        phrase: 'çevre tarafından anlaşılır',
        visualAction: 'Alt açıklama bandı ve mahalle simgesi açılır.',
        animationId: 'caption-reveal',
        learningPurpose: 'Toplumsal anlamı açıklamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Sade ve süslü geleneksel Türk evi dış kapıları.',
      cameraBehavior: 'Karşılaştırmalı yatay geçiş.',
    },
    typography: {
      headline: 'Hacı Kapısı',
      labels: ['Hacca giden kişinin evinin süslenen dış kapısı'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Before-after kapı karşılaştırması ve ok ilerlemesi.',
      supportingAnimations: ['Kavram etiketi girişi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Dikey kapı fotoğrafında object-contain ile kesilme önlenir'],
  },
  {
    sceneId: 'hac-donus-ikram',
    title: 'Hacdan Dönen Misafirlere İkram',
    learningObjective:
      'Zemzem ve hurmanın hac dönüşü ziyaretlerindeki kültürel yerini öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Hac ibadetini tamamlayan kişiler memleketlerine döndüğünde akrabaları, komşuları ve tanıdıkları tarafından ziyaret edilir. Bu ziyaretlerde hacılar, kutsal topraklardan getirdikleri zemzem suyunu misafirlerine ikram eder. Hurma da bu ziyaretlerin önemli ikramları arasındadır. Böylece ziyaretler, hem sevinci hem de kutsal yolculuğa ait hatıraları paylaşma fırsatına dönüşür.',
    narrationSegments: [
      {
        id: 's05-1',
        text: 'Hac ibadetini tamamlayan kişiler memleketlerine döndüğünde akrabaları, komşuları ve tanıdıkları tarafından ziyaret edilir.',
      },
      {
        id: 's05-2',
        text: 'Bu ziyaretlerde hacılar, kutsal topraklardan getirdikleri zemzem suyunu misafirlerine ikram eder.',
      },
      {
        id: 's05-3',
        text: 'Hurma da bu ziyaretlerin önemli ikramları arasındadır.',
      },
      {
        id: 's05-4',
        text: 'Böylece ziyaretler, hem sevinci hem de kutsal yolculuğa ait hatıraları paylaşma fırsatına dönüşür.',
      },
    ],
    visualTransformation: {
      initialState: 'Misafir ağırlama ve ikram fotoğrafı sol tarafta görünür.',
      action: 'Zemzem şişesi yakın plana gelir, ardından Medine hurması fotoğrafı açılır ve birlikte paylaşma bandı oluşur.',
      finalState: 'Zemzem, hurma ve misafirperverlik birlikte sunulur.',
      physicalMovement: 'Makro odak kayması ve kartların sıralı açılması.',
      educationalMeaning: 'Hac dönüşü ikramlarının paylaşma kültürünü beslediğini göstermek.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'ziyaret edilir',
        visualAction: 'Misafirlik sofrası fotoğrafı odaklanır.',
        animationId: 'visit-focus',
        learningPurpose: 'Ziyaret geleneğini tanıtmak.',
      },
      {
        id: 'c05-2',
        phrase: 'zemzem suyunu',
        visualAction: 'Zemzem suyu fotoğrafı makro yakınlaşma ile açılır.',
        animationId: 'zamzam-macro',
        learningPurpose: 'Zemzem ikramını göstermek.',
      },
      {
        id: 'c05-3',
        phrase: 'Hurma da',
        visualAction: 'Medine hurması fotoğrafı makro kartta açılır.',
        animationId: 'dates-macro',
        learningPurpose: 'Hurma ikramını göstermek.',
      },
      {
        id: 'c05-4',
        phrase: 'hatıraları paylaşma',
        visualAction: 'Alt paylaşma bandı iki ikramı birleştirir.',
        animationId: 'hospitality-band',
        learningPurpose: 'Misafirperverlik ve paylaşmayı vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Ziyaret sofrası, zemzem suyu ve Medine hurması fotoğrafları.',
      cameraBehavior: 'Makro yakınlaşma.',
    },
    typography: {
      headline: 'Hacdan Dönen Misafirlere İkram',
      labels: ['Zemzem', 'Hurma', 'Misafirperverlik ve paylaşma'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Makro kart yakınlaşması.',
      supportingAnimations: ['Sıralı ikram açılımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Net etiketler ve kesintisiz kontrast'],
  },
  {
    sceneId: 'hac-toplumsal-kazanımlar',
    title: 'Hac Kültürümüze Ne Katar?',
    learningObjective:
      'Hac ibadetinin birlik, beraberlik, sabır ve müsamaha duygularına katkısını fark etmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Hac ibadetinin etkisi yalnızca yolculukla sınırlı değildir. Bu ibadet, insanların birbirini anlamasına ve farklılıklara karşı daha hoşgörülü olmasına katkı sağlayabilir. Hacdan dönen kişiler, yaşadıkları deneyimleri çevreleriyle paylaşır. Böylece birlik, beraberlik, sabır ve müsamaha gibi değerler toplumsal hayatta daha fazla önem kazanır.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Hac ibadetinin etkisi yalnızca yolculukla sınırlı değildir.',
      },
      {
        id: 's06-2',
        text: 'Bu ibadet, insanların birbirini anlamasına ve farklılıklara karşı daha hoşgörülü olmasına katkı sağlayabilir.',
      },
      {
        id: 's06-3',
        text: 'Hacdan dönen kişiler, yaşadıkları deneyimleri çevreleriyle paylaşır.',
      },
      {
        id: 's06-4',
        text: 'Böylece birlik, beraberlik, sabır ve müsamaha gibi değerler toplumsal hayatta daha fazla önem kazanır.',
      },
    ],
    visualTransformation: {
      initialState: 'Kâbe ve hacı topluluğu fotoğrafı merkezde görünür.',
      action: 'Merkez fotoğraftan dışarı doğru bağ çizgileri çizilir ve 4 değer düğümü (Birlik, Beraberlik, Sabır, Müsamaha) sırayla açılır.',
      finalState: 'Dört toplumsal değer merkezdeki hac deneyimine bağlanır.',
      physicalMovement: 'Radyal SVG bağlantı çizgileri ve 4 değer kartının açılması.',
      educationalMeaning: 'Haccın bireyden topluma yayılan değerlerini somutlaştırmak.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'yalnızca yolculukla sınırlı değildir',
        visualAction: 'Merkez hac topluluğu fotoğrafı odaklanır.',
        animationId: 'center-community-zoom',
        learningPurpose: 'İbadetin geniş etkisini başlatmak.',
      },
      {
        id: 'c06-2',
        phrase: 'hoşgörülü olmasına',
        visualAction: 'Üst değer bağları ve hoşgörü göstergesi açılır.',
        animationId: 'tolerance-links',
        learningPurpose: 'Farklılıklara saygıyı vurgulamak.',
      },
      {
        id: 'c06-3',
        phrase: 'deneyimleri çevreleriyle paylaşır',
        visualAction: 'Merkezden dört köşeye uzanan bağlantı yolları çizilir.',
        animationId: 'radial-paths-draw',
        learningPurpose: 'Değer aktarımını göstermek.',
      },
      {
        id: 'c06-4',
        phrase: 'birlik, beraberlik, sabır ve müsamaha',
        visualAction: 'Birlik, Beraberlik, Sabır ve Müsamaha düğümleri sırayla açılır.',
        animationId: 'four-values-reveal',
        learningPurpose: 'Dört temel değeri netleştirmek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Merkez hac fotoğrafı ve 4 değer düğümü.',
      cameraBehavior: 'Merkezden dışa açılım.',
    },
    typography: {
      headline: 'Hac Kültürümüze Ne Katar?',
      labels: ['Birlik', 'Beraberlik', 'Sabır', 'Müsamaha'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Radyal bağlantı çizgilerinin çizimi.',
      supportingAnimations: ['Dört değer rozetinin açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Çakışmayan köşe yerleşimi'],
  },
  {
    sceneId: 'tesrik-tekbiri-zaman',
    title: 'Teşrik Tekbirinin Zamanı',
    learningObjective:
      'Teşrik tekbirinin başlangıç ve bitiş zamanını doğru öğrenmek.',
    archetype: 'timeline-map',
    narrationScript:
      "Kurban Bayramı'nın önemli dinî uygulamalarından biri teşrik tekbiridir. Teşrik tekbirleri Arife Günü sabah namazıyla başlar. Bayramın dördüncü günü ikindi namazına kadar devam eder. Bu süre içinde her farz namazın ardından tekbir getirilir. Yani tekbirler yalnızca bayramın ilk günüyle sınırlı değildir.",
    narrationSegments: [
      {
        id: 's07-1',
        text: "Kurban Bayramı'nın önemli dinî uygulamalarından biri teşrik tekbiridir.",
      },
      {
        id: 's07-2',
        text: 'Teşrik tekbirleri Arife Günü sabah namazıyla başlar.',
      },
      {
        id: 's07-3',
        text: 'Bayramın dördüncü günü ikindi namazına kadar devam eder.',
      },
      {
        id: 's07-4',
        text: 'Bu süre içinde her farz namazın ardından tekbir getirilir.',
      },
      {
        id: 's07-5',
        text: 'Yani tekbirler yalnızca bayramın ilk günüyle sınırlı değildir.',
      },
    ],
    visualTransformation: {
      initialState: 'Arife Günü ve 4 bayram gününü gösteren yatay zaman ekseni.',
      action:
        'Zaman çizgisi Arife Günü sabah namazından başlar, 1–4. günler boyunca ilerler, her farz namaz noktası işaretlenir ve 4. gün ikindi namazında durur.',
      finalState: '23 vakitlik teşrik tekbiri zaman aralığı netleşir.',
      physicalMovement: 'Soldan sağa zaman çizgisi ilerlemesi ve vakit işaretçilerinin açılması.',
      educationalMeaning: 'Başlangıç ve bitiş zamanını karıştırmadan öğretmek.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'teşrik tekbiridir',
        visualAction: 'Zaman çizelgesi ekseni ve başlık belirginleşir.',
        animationId: 'timeline-init',
        learningPurpose: 'Kavramı tanıtmak.',
      },
      {
        id: 'c07-2',
        phrase: 'Arife Günü sabah namazıyla',
        visualAction: 'Arife Günü sabah namazı başlangıç noktası yanar.',
        animationId: 'arife-start-pin',
        learningPurpose: 'Başlangıç vaktini vurgulamak.',
      },
      {
        id: 'c07-3',
        phrase: 'dördüncü günü ikindi namazına',
        visualAction: 'Çizgi 4. gün ikindi namazına kadar uzanır.',
        animationId: 'day4-end-draw',
        learningPurpose: 'Bitiş vaktini göstermek.',
      },
      {
        id: 'c07-4',
        phrase: 'her farz namazın ardından',
        visualAction: 'Günler üzerindeki farz namaz noktaları sırayla işaretlenir.',
        animationId: 'fard-markers-pop',
        learningPurpose: 'Her farz namaz sonrası okunduğunu göstermek.',
      },
      {
        id: 'c07-5',
        phrase: 'ilk günüyle sınırlı değildir',
        visualAction: '2., 3. ve 4. gün aralığı dikkat bandıyla vurgulanır.',
        animationId: 'multi-day-highlight',
        learningPurpose: 'Yaygın kavram yanılgısını önlemek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '5 sütunlu etkileşimli zaman çizelgesi (Arife + 4 Bayram Günü).',
      cameraBehavior: 'Yatay ilerleme takibi.',
    },
    typography: {
      headline: 'Teşrik Tekbirinin Zamanı',
      labels: [
        'Başlangıç: Arife sabah namazı',
        'Bitiş: 4. gün ikindi namazı',
        'Her farz namazın ardından',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizgisi progresif çizimi.',
      supportingAnimations: ['Vakit işaretçilerinin dolması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['tick'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Arife ve 4. gün sınırları yüksek kontrastla ayrılır'],
  },
  {
    sceneId: 'tesrik-tekbiri-anlam',
    title: 'Ortak Bir Manevi Atmosfer',
    learningObjective:
      'Teşrik tekbirlerinin bayram atmosferine kattığı birlik duygusunu anlamak ve tekbir metnini tanımak.',
    archetype: 'macro-focus',
    narrationScript:
      "Müslümanlar, farz namazların ardından teşrik tekbirini getirir. Tekbirin sözleri şöyledir: Allahu ekber Allahu ekber, Lâ ilahe illallahu vallahu ekber. Allahu ekber ve lillahi'l-hamd. Aynı sözlerin toplumda birlikte tekrarlanması, ortak bir manevi atmosferin oluşmasına katkı sağlar. Bu birlik duygusu namaz vakitlerinden günlük hayata da yansır.",
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Müslümanlar, farz namazların ardından teşrik tekbirini getirir.',
      },
      {
        id: 's08-2',
        text: "Tekbirin sözleri şöyledir: Allahu ekber Allahu ekber, Lâ ilahe illallahu vallahu ekber. Allahu ekber ve lillahi'l-hamd.",
      },
      {
        id: 's08-3',
        text: 'Aynı sözlerin toplumda birlikte tekrarlanması, ortak bir manevi atmosferin oluşmasına katkı sağlar.',
      },
      {
        id: 's08-4',
        text: 'Bu birlik duygusu namaz vakitlerinden günlük hayata da yansır.',
      },
    ],
    visualTransformation: {
      initialState: 'Süleymaniye Camii iç mekân fotoğrafı sol sütunda görünür.',
      action: 'Tekbir metni üç satır hâlinde saygılı ve okunaklı biçimde açılır; ardından cemaat birlik fotoğrafı belirginleşir.',
      finalState: 'Tekbirin tam metni ve ortak manevi atmosfer birlikteliği sunulur.',
      physicalMovement: 'Cami fotoğrafına yavaş yaklaşma ve metin satırlarının sıralı açılması.',
      educationalMeaning: 'Tekbir sözlerini ve toplumsal birlik yönünü kavratmak.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'teşrik tekbirini getirir',
        visualAction: 'Cami iç mekân fotoğrafı net biçimde odaklanır.',
        animationId: 'mosque-focus',
        learningPurpose: 'İbadet mekânını göstermek.',
      },
      {
        id: 'c08-2',
        phrase: 'Allahu ekber Allahu ekber',
        visualAction: 'Tekbir metninin ilk satırı açılır.',
        animationId: 'tekbir-line-1',
        learningPurpose: 'İlk bölümü okunaklı sunmak.',
      },
      {
        id: 'c08-3',
        phrase: 'Lâ ilahe illallahu vallahu ekber',
        visualAction: 'Tekbir metninin ikinci satırı açılır.',
        animationId: 'tekbir-line-2',
        learningPurpose: 'İkinci bölümü sunmak.',
      },
      {
        id: 'c08-4',
        phrase: 'Allahu ekber ve lillahi',
        visualAction: 'Tekbir metninin son satırı açılır.',
        animationId: 'tekbir-line-3',
        learningPurpose: 'Tam metni tamamlamak.',
      },
      {
        id: 'c08-5',
        phrase: 'ortak bir manevi atmosfer',
        visualAction: 'Birlik vurgusu rozeti ve toplum yansıması açılır.',
        animationId: 'unity-atmosphere',
        learningPurpose: 'Toplumsal birlik duygusunu vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Cami iç mekân fotoğrafı ve okunaklı tekbir kartı.',
      cameraBehavior: 'Sakin odak.',
    },
    typography: {
      headline: 'Ortak Bir Manevi Atmosfer',
      labels: [
        'Allahu ekber Allahu ekber',
        'Lâ ilahe illallahu vallahu ekber',
        "Allahu ekber ve lillahi'l-hamd",
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Metin satırlarının saygılı sıralı açılımı.',
      supportingAnimations: ['Hafif fotoğraf yaklaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: [],
      ambientMusic: false,
      notes: 'Dinî ifadeler sırasında müzik kapalı/minimum ve sade.',
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Büyük punto ve yüksek kontrastlı metin'],
  },
  {
    sceneId: 'bayram-namazi-bayramlasma',
    title: 'Bayram Sabahı Gelenekleri',
    learningObjective:
      'Bayram namazının toplumsal yönünü ve bayramlaşma geleneklerini öğrenmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Kurban Bayramı sabahı Müslümanlar camilerde bayram namazı için bir araya gelir. Bayram namazı erkekler için vacip hükmündedir; kadınlar ve çocuklar da namaza katılabilir. Namazdan sonra cemaat bayramlaşır. Daha sonra aile büyükleri ve akrabalar ziyaret edilir. Bayram sabahı esans sürünmek ve camiye tekbirlerle yürümek de kültürümüzde yaşatılan geleneklerdendir.',
    narrationSegments: [
      {
        id: 's09-1',
        text: 'Kurban Bayramı sabahı Müslümanlar camilerde bayram namazı için bir araya gelir.',
      },
      {
        id: 's09-2',
        text: 'Bayram namazı erkekler için vacip hükmündedir; kadınlar ve çocuklar da namaza katılabilir.',
      },
      {
        id: 's09-3',
        text: 'Namazdan sonra cemaat bayramlaşır.',
      },
      {
        id: 's09-4',
        text: 'Daha sonra aile büyükleri ve akrabalar ziyaret edilir.',
      },
      {
        id: 's09-5',
        text: 'Bayram sabahı esans sürünmek ve camiye tekbirlerle yürümek de kültürümüzde yaşatılan geleneklerdendir.',
      },
    ],
    visualTransformation: {
      initialState: 'Bayram namazı cemaat fotoğrafı ana odakta görünür.',
      action:
        'Vacip/katılım bilgisi açılır, ardından bayramlaşma, aile ziyareti ve esans sürünme/tekbirle yürüme kartları sırayla açılır.',
      finalState: 'Bayram sabahının dört geleneği uyumlu bir kompozisyonda birleşir.',
      physicalMovement: 'Fotoğraf kartlarının sırayla açılması ve yön çizgileri.',
      educationalMeaning: 'Bayram sabahının ibadet ve kaynaşma boyutunu öğretmek.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'bayram namazı için bir araya gelir',
        visualAction: 'Bayram namazı cemaat fotoğrafı odaklanır.',
        animationId: 'eid-prayer-focus',
        learningPurpose: 'Cemaatle namazı göstermek.',
      },
      {
        id: 'c09-2',
        phrase: 'kadınlar ve çocuklar da',
        visualAction: 'Erkeklere vacip, kadın ve çocukların katılımı rozeti açılır.',
        animationId: 'hukum-badge-reveal',
        learningPurpose: 'Bayram namazının hükmünü öğretmek.',
      },
      {
        id: 'c09-3',
        phrase: 'cemaat bayramlaşır',
        visualAction: 'Bayramlaşma adımı vurgulanır.',
        animationId: 'bayramlasma-reveal',
        learningPurpose: 'Cami içi kaynaşmayı göstermek.',
      },
      {
        id: 'c09-4',
        phrase: 'aile büyükleri ve akrabalar',
        visualAction: 'Aile ziyareti fotoğraf kartı açılır.',
        animationId: 'family-visit-reveal',
        learningPurpose: 'Büyükleri ziyaret geleneğini göstermek.',
      },
      {
        id: 'c09-5',
        phrase: 'esans sürünmek',
        visualAction: 'Esans şişesi ve tekbirlerle yürüyüş kartı açılır.',
        animationId: 'esans-tekbir-reveal',
        learningPurpose: 'Sabah hazırlık sünnet/geleneklerini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Bayram namazı cemaati, aile ziyareti ve esans şişesi fotoğrafları.',
      cameraBehavior: 'Sıralı kart odağı.',
    },
    typography: {
      headline: 'Bayram Sabahı Gelenekleri',
      labels: ['Bayram namazı', 'Bayramlaşma', 'Büyükleri ziyaret', 'Esans ve tekbir'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Sabah akışı kart açılımları.',
      supportingAnimations: ['Hafif ölçek geçişi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Esans şişesi kare olduğu için object-contain kullanılır'],
  },
  {
    sceneId: 'arife-cicegi',
    title: 'Arife Çiçeği Kimdir?',
    learningObjective:
      'Arife çiçeği kavramını öğrenmek ve bayramlık giyme geleneğiyle ilişkilendirmek.',
    archetype: 'before-after',
    narrationScript:
      "Bayram yaklaşırken çocuklar yeni kıyafetlerini giymek için sabırsızlanır. Bazı çocuklar bayramlıklarını bekleyemeyip daha Arife Günü'nden giyer. Kültürümüzde bu çocuklara arife çiçeği denir. Bu gelenek, bayram heyecanının çocukların dünyasında nasıl yaşandığını gösterir.",
    narrationSegments: [
      {
        id: 's10-1',
        text: 'Bayram yaklaşırken çocuklar yeni kıyafetlerini giymek için sabırsızlanır.',
      },
      {
        id: 's10-2',
        text: "Bazı çocuklar bayramlıklarını bekleyemeyip daha Arife Günü'nden giyer.",
      },
      {
        id: 's10-3',
        text: 'Kültürümüzde bu çocuklara arife çiçeği denir.',
      },
      {
        id: 's10-4',
        text: 'Bu gelenek, bayram heyecanının çocukların dünyasında nasıl yaşandığını gösterir.',
      },
    ],
    visualTransformation: {
      initialState: 'Geleneksel bayramlık kıyafetli çocuk fotoğrafı ve Arife/Bayram takvim karşılaştırması.',
      action: 'Takvim ibresi Bayram gününden Arife Günü’ne gelir, Arife Çiçeği kavram kartı ve tanım açılır.',
      finalState: 'Arife Çiçeği kavramı çocukların bayram sevinciyle eşleşir.',
      physicalMovement: 'Takvim geçişi, fotoğraf yaklaşması ve kavram kartı açılımı.',
      educationalMeaning: 'Arife çiçeği deyimini günlük yaşamla ilişkilendirmek.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'yeni kıyafetlerini',
        visualAction: 'Bayramlık kıyafetli çocuk fotoğrafı odaklanır.',
        animationId: 'clothes-focus',
        learningPurpose: 'Bayramlık hazırlığını göstermek.',
      },
      {
        id: 'c10-2',
        phrase: 'Arife Günü',
        visualAction: 'Takvim kartında Arife Günü vurgulanır.',
        animationId: 'arife-day-highlight',
        learningPurpose: 'Zamanlamayı göstermek.',
      },
      {
        id: 'c10-3',
        phrase: 'arife çiçeği denir',
        visualAction: 'Arife Çiçeği kavram başlığı ve tanımı açılır.',
        animationId: 'arife-cicegi-reveal',
        learningPurpose: 'Kavramı netleştirmek.',
      },
      {
        id: 'c10-4',
        phrase: 'bayram heyecanının',
        visualAction: 'Fotoğraf hafifçe yakınlaşarak neşe vurgusu tamamlanır.',
        animationId: 'joy-push-in',
        learningPurpose: 'Kültürel duyguyu pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Geleneksel bayramlık giymiş çocuk fotoğrafı ve takvim göstergesi.',
      cameraBehavior: 'Yumuşak odak.',
    },
    typography: {
      headline: 'Arife Çiçeği',
      labels: ['Bayramlığını arife gününden giyen çocuk'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Takvim gün geçişi ve kavram açılımı.',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Sade, saygılı ve çocuksu efektsiz sunum'],
  },
  {
    sceneId: 'bayram-paylasma-yardimlasma',
    title: 'Bayramın Paylaşma Ruhu',
    learningObjective:
      'Kurban Bayramı’ndaki paylaşma ve yardımlaşma geleneklerini açıklamak.',
    archetype: 'process-flow',
    narrationScript:
      'Kurban Bayramı yalnızca namaz ve bayramlaşmayla sınırlı değildir. Çocuklara harçlık ve şeker verilir, evlerde baklavalar hazırlanır ve bayram yemekleri paylaşılır. Kurban etleri de ihtiyaç sahiplerine, komşulara ve akrabalara ulaştırılır. Kurban bağışları, Kızılay gibi yardım kuruluşları aracılığıyla da ihtiyaç sahiplerine destek olabilir.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Kurban Bayramı yalnızca namaz ve bayramlaşmayla sınırlı değildir.',
      },
      {
        id: 's11-2',
        text: 'Çocuklara harçlık ve şeker verilir.',
      },
      {
        id: 's11-3',
        text: 'Evlerde baklavalar hazırlanır ve bayram yemekleri paylaşılır.',
      },
      {
        id: 's11-4',
        text: 'Kurban etleri de ihtiyaç sahiplerine, komşulara ve akrabalara ulaştırılır.',
      },
      {
        id: 's11-5',
        text: 'Kurban bağışları, Kızılay gibi yardım kuruluşları aracılığıyla da ihtiyaç sahiplerine destek olabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'İlk paylaşma kartı (bayram ikramı/çay) sol tarafta görünür.',
      action: 'Baklava, et paylaşımı ve Kızılay yardım kuruluşu fotoğrafları yatay akış çizgisiyle sırayla açılır.',
      finalState: 'Bayram ikramlarından kurumsal yardımlaşmaya uzanan 4 halkalı paylaşım zinciri oluşur.',
      physicalMovement: 'Yatay akış oku ve 4 gerçek fotoğraf kartının sıralı açılması.',
      educationalMeaning: 'Kurban Bayramı’nın toplumsal dayanışma boyutunu göstermek.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'harçlık ve şeker',
        visualAction: 'İlk kart (harçlık ve bayram ikramı) vurgulanır.',
        animationId: 'treat-card-focus',
        learningPurpose: 'Çocuklara yönelik ikramı göstermek.',
      },
      {
        id: 'c11-2',
        phrase: 'baklavalar hazırlanır',
        visualAction: 'Türk baklavası ve bayram sofrası kartı açılır.',
        animationId: 'baklava-card-reveal',
        learningPurpose: 'Bayram tatlısı ve yemek paylaşımını göstermek.',
      },
      {
        id: 'c11-3',
        phrase: 'ihtiyaç sahiplerine, komşulara',
        visualAction: 'Kurban eti paylaşımı kartı açılır.',
        animationId: 'meat-sharing-reveal',
        learningPurpose: 'Et paylaşımını göstermek.',
      },
      {
        id: 'c11-4',
        phrase: 'Kızılay gibi yardım kuruluşları',
        visualAction: 'Yardım kuruluşu gönüllüleri fotoğrafı açılır.',
        animationId: 'charity-org-reveal',
        learningPurpose: 'Kurumsal dayanışmayı göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '4 gerçek fotoğraflı paylaşım akışı.',
      cameraBehavior: 'Yatay süreç akışı.',
    },
    typography: {
      headline: 'Bayramın Paylaşma Ruhu',
      labels: ['Harçlık ve şeker', 'Bayram yemekleri', 'Et paylaşımı', 'Yardım kuruluşları'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Akış çizgisi ve 4 kartlı yatay geçiş.',
      supportingAnimations: ['Sıralı kart girişleri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Tüm kartlarda gerçek fotoğraf kullanılır'],
  },
  {
    sceneId: 'akika-kurbani',
    title: 'Akika Kurbanı Nedir?',
    learningObjective:
      'Akika kurbanının amacını, hükmünü ve etinin kimler tarafından tüketilebileceğini öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      "Yeni bir bebeğin dünyaya gelmesi aile için büyük bir sevinçtir. İslam kültüründe yeni doğan çocuk için Allah'a şükür amacıyla kesilen kurbana akika kurbanı denir. Akika kurbanının hükmü sünnettir. Bu kurbanın etinden aile fertleri de dâhil olmak üzere herkes yiyebilir.",
    narrationSegments: [
      {
        id: 's12-1',
        text: 'Yeni bir bebeğin dünyaya gelmesi aile için büyük bir sevinçtir.',
      },
      {
        id: 's12-2',
        text: "İslam kültüründe yeni doğan çocuk için Allah'a şükür amacıyla kesilen kurbana akika kurbanı denir.",
      },
      {
        id: 's12-3',
        text: 'Akika kurbanının hükmü sünnettir.',
      },
      {
        id: 's12-4',
        text: 'Bu kurbanın etinden aile fertleri de dâhil olmak üzere herkes yiyebilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Yeni doğan bebek ve anne fotoğrafı sol tarafta görünür.',
      action: 'Şükür ve Akika Kurbanı başlığı, Sünnet hükmü ve herkesin yiyebileceği kuralı sağdaki bilgi kartlarında sırayla açılır.',
      finalState: 'Akika kurbanının amacı, hükmü ve tüketim kuralı netleşir.',
      physicalMovement: 'Fotoğrafa yumuşak yaklaşma ve sağ bilgi kartlarının sıralı açılması.',
      educationalMeaning: 'Akika kurbanını diğer kurbanlardan ayıran temel bilgileri öğretmek.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'yeni bir bebeğin',
        visualAction: 'Yeni doğan bebek fotoğrafı odaklanır.',
        animationId: 'baby-photo-zoom',
        learningPurpose: 'Sebebi somutlaştırmak.',
      },
      {
        id: 'c12-2',
        phrase: 'akika kurbanı denir',
        visualAction: 'Akika Kurbanı tanım ve şükür kartı açılır.',
        animationId: 'akika-title-reveal',
        learningPurpose: 'Kavram adını ve amacını vermek.',
      },
      {
        id: 'c12-3',
        phrase: 'hükmü sünnettir',
        visualAction: 'Hükmü: Sünnet rozeti açılır.',
        animationId: 'sunnet-badge-reveal',
        learningPurpose: 'Dinî hükmünü öğretmek.',
      },
      {
        id: 'c12-4',
        phrase: 'herkes yiyebilir',
        visualAction: 'Aile ve ihtiyaç sahipleri dahil herkesin yiyebileceği kural kartı açılır.',
        animationId: 'everyone-can-eat-reveal',
        learningPurpose: 'Et tüketim kuralını öğretmek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Yeni doğan bebek fotoğrafı ve 3 maddelik bilgi paneli.',
      cameraBehavior: 'Yumuşak yaklaşma.',
    },
    typography: {
      headline: 'Akika Kurbanı',
      labels: ['Hükmü: Sünnet', 'Etini herkes yiyebilir'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Makro fotoğraf odağı ve sıralı bilgi açılımı.',
      supportingAnimations: ['Rozet vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Sıcak ve net kontrast'],
  },
  {
    sceneId: 'adak-kurbani',
    title: 'Adak Kurbanı Nedir?',
    learningObjective:
      'Adak kurbanının şartını, vacip hükmünü ve etinin tüketilmesiyle ilgili kuralı öğrenmek.',
    archetype: 'process-flow',
    narrationScript:
      'Bir kişi, bir dileğinin veya şartının gerçekleşmesi durumunda kurban keseceğine söz verebilir. Bu kurbana adak kurbanı denir. Şart gerçekleştiğinde adak kurbanının kesilmesi vacip hâle gelir. Ancak burada çok önemli bir kural vardır: Adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu kurbanın etinden yiyemez. Etin tamamı ihtiyaç sahiplerine dağıtılır.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Bir kişi, bir dileğinin veya şartının gerçekleşmesi durumunda kurban keseceğine söz verebilir.',
      },
      {
        id: 's13-2',
        text: 'Bu kurbana adak kurbanı denir.',
      },
      {
        id: 's13-3',
        text: 'Şart gerçekleştiğinde adak kurbanının kesilmesi vacip hâle gelir.',
      },
      {
        id: 's13-4',
        text: 'Ancak burada çok önemli bir kural vardır: Adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu kurbanın etinden yiyemez.',
      },
      {
        id: 's13-5',
        text: 'Etin tamamı ihtiyaç sahiplerine dağıtılır.',
      },
    ],
    visualTransformation: {
      initialState: 'Şart/söz verme göstergesi sol tarafta görünür.',
      action:
        'Şart tamamlanır → Adak Kurbanı (Vacip) belirir → Adak sahibi tarafında yiyememe uyarısı ve ihtiyaç sahiplerine yönelen dağıtım akışı çizilir.',
      finalState: 'Vacip hükmü ve etin tamamının ihtiyaç sahiplerine verilmesi kuralı netleşir.',
      physicalMovement: 'Şart onay işareti, dağıtım oku animasyonu ve kural kartı.',
      educationalMeaning: 'Adak kurbanının en ayırt edici kuralını kavratmak.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'şartının gerçekleşmesi',
        visualAction: 'Şart gerçekleşti onay göstergesi tamamlanır.',
        animationId: 'condition-met',
        learningPurpose: 'Adağın şarta bağlı olduğunu göstermek.',
      },
      {
        id: 'c13-2',
        phrase: 'adak kurbanı denir',
        visualAction: 'Adak Kurbanı başlığı belirginleşir.',
        animationId: 'adak-title-pop',
        learningPurpose: 'Kavram adını vermek.',
      },
      {
        id: 'c13-3',
        phrase: 'vacip hâle gelir',
        visualAction: 'Hükmü: Vacip rozeti açılır.',
        animationId: 'vacip-badge-reveal',
        learningPurpose: 'Dinî hükmünü öğretmek.',
      },
      {
        id: 'c13-4',
        phrase: 'etinden yiyemez',
        visualAction: 'Adak sahibi ve bakmakla yükümlü olduğu ailesi için yasak uyarısı açılır.',
        animationId: 'no-eat-warning',
        learningPurpose: 'Kritik istisna kuralını öğretmek.',
      },
      {
        id: 'c13-5',
        phrase: 'ihtiyaç sahiplerine dağıtılır',
        visualAction: 'Tamamının ihtiyaç sahiplerine dağıtım oku ve fotoğrafı açılır.',
        animationId: 'distribute-all-flow',
        learningPurpose: 'Dağıtım kuralını somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Şart-Hüküm-Dağıtım süreç diyagramı ve yardım fotoğrafı.',
      cameraBehavior: 'Soldan sağa kural akışı.',
    },
    typography: {
      headline: 'Adak Kurbanı',
      labels: [
        'Hükmü: Vacip',
        'Adak sahibi yiyemez',
        'Etin tamamı ihtiyaç sahiplerine dağıtılır',
      ],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Şarttan dağıtıma akan yönlü oklar.',
      supportingAnimations: ['Yasak ve dağıtım vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['soft-impact'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Uyarı rengi koyu gül/kırmızı tonunda yüksek kontrastlıdır'],
  },
  {
    sceneId: 'sukur-kurbani',
    title: 'Şükür Kurbanı Nedir?',
    learningObjective:
      'Şükür kurbanının amacını, hükmünü ve etinin tüketilme kuralını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      "İnsan bazen güzel bir haber alır, önemli bir nimete kavuşur veya sevindirici bir gelişme yaşar. Böyle durumlarda Allah'a şükretmek amacıyla kesilen kurbana şükür kurbanı denir. Şükür kurbanının hükmü müstehaptır. Etinden kurbanı kesen kişi ve ailesi de dâhil olmak üzere herkes faydalanabilir.",
    narrationSegments: [
      {
        id: 's14-1',
        text: 'İnsan bazen güzel bir haber alır, önemli bir nimete kavuşur veya sevindirici bir gelişme yaşar.',
      },
      {
        id: 's14-2',
        text: "Böyle durumlarda Allah'a şükretmek amacıyla kesilen kurbana şükür kurbanı denir.",
      },
      {
        id: 's14-3',
        text: 'Şükür kurbanının hükmü müstehaptır.',
      },
      {
        id: 's14-4',
        text: 'Etinden kurbanı kesen kişi ve ailesi de dâhil olmak üzere herkes faydalanabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Sevinçli haber ve nimet fotoğrafı sol tarafta görünür.',
      action: 'Şükür Kurbanı kavramı, Müstehap hükmü ve paylaşım fotoğrafı sağda sırayla açılır.',
      finalState: 'Şükür kurbanının amacı, hükmü ve tüketim kuralı netleşir.',
      physicalMovement: 'Fotoğraftan paylaşım aşamasına geçiş ve bilgi kartlarının açılması.',
      educationalMeaning: 'Şükür kurbanının nimet karşısında gönüllü şükür ifadesi olduğunu öğretmek.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'güzel bir haber alır',
        visualAction: 'Aile sevinci ve şükür fotoğrafı odaklanır.',
        animationId: 'good-news-focus',
        learningPurpose: 'Şükür sebebini göstermek.',
      },
      {
        id: 'c14-2',
        phrase: 'şükür kurbanı denir',
        visualAction: 'Şükür Kurbanı başlığı açılır.',
        animationId: 'sukur-title-reveal',
        learningPurpose: 'Kavramı adlandırmak.',
      },
      {
        id: 'c14-3',
        phrase: 'hükmü müstehaptır',
        visualAction: 'Hükmü: Müstehap rozeti görünür.',
        animationId: 'mustehap-badge-reveal',
        learningPurpose: 'Hükmünü öğretmek.',
      },
      {
        id: 'c14-4',
        phrase: 'herkes faydalanabilir',
        visualAction: 'Herkesin faydalanabileceği paylaşım kartı açılır.',
        animationId: 'sukur-share-reveal',
        learningPurpose: 'Tüketim kuralını netleştirmek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Nimet/sofra fotoğrafı ve Şükür Kurbanı bilgi kartları.',
      cameraBehavior: 'Yumuşak geçiş.',
    },
    typography: {
      headline: 'Şükür Kurbanı',
      labels: ['Hükmü: Müstehap', 'Etini herkes yiyebilir'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Nimetten şükür paylaşımına geçiş.',
      supportingAnimations: ['Rozet ve kart açılımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı rozetler'],
  },
  {
    sceneId: 'kurban-turleri-karsilastirma',
    title: 'Akika, Adak ve Şükür',
    learningObjective:
      'Üç kurban türünü amaç, hüküm ve et tüketimi açısından karşılaştırmak.',
    archetype: 'data-visualization',
    narrationScript:
      'Şimdi üç kurban türünü birbirinden ayıralım. İlk olarak akika kurbanı, yeni doğan çocuk için Allah’a şükretmek amacıyla kesilir ve sünnettir. Etini herkes yiyebilir. İkinci olarak adak kurbanı, bir şartın gerçekleşmesine bağlanır ve vaciptir. Adak sahibi ile bakmakla yükümlü olduğu ailesi etinden yiyemez. Son olarak şükür kurbanı, kavuşulan bir nimet için kesilir ve müstehaptır. Bunun etinden de herkes faydalanabilir.',
    narrationSegments: [
      {
        id: 's15-1',
        text: 'Şimdi üç kurban türünü birbirinden ayıralım.',
      },
      {
        id: 's15-2',
        text: 'İlk olarak akika kurbanı, yeni doğan çocuk için Allah’a şükretmek amacıyla kesilir ve sünnettir.',
      },
      {
        id: 's15-3',
        text: 'Etini herkes yiyebilir.',
      },
      {
        id: 's15-4',
        text: 'İkinci olarak adak kurbanı, bir şartın gerçekleşmesine bağlanır ve vaciptir.',
      },
      {
        id: 's15-5',
        text: 'Adak sahibi ile bakmakla yükümlü olduğu ailesi etinden yiyemez.',
      },
      {
        id: 's15-6',
        text: 'Son olarak şükür kurbanı, kavuşulan bir nimet için kesilir ve müstehaptır.',
      },
      {
        id: 's15-7',
        text: 'Bunun etinden de herkes faydalanabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Üç sütunlu karşılaştırma matrisi; ilk aşamada Akika sütunu odaklanır.',
      action: 'Akika, Adak ve Şükür sütunları ile Amaç, Hüküm ve Et Tüketimi satırları seslendirmeyle eş zamanlı sırayla açılır.',
      finalState: 'Üç kurban türünün karşılaştırma tablosu eksiksiz görünür.',
      physicalMovement: 'Sütunların ve hücrelerin sırayla genişleyip açılması.',
      educationalMeaning: 'Karşılaştırmalı öğrenme ile kavram karışıklığını önlemek.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'akika kurbanı',
        visualAction: 'Akika sütunu ve amacı açılır.',
        animationId: 'col-akika',
        learningPurpose: 'Akika başlangıcı.',
      },
      {
        id: 'c15-2',
        phrase: 'sünnettir',
        visualAction: 'Akika hükmü (Sünnet) görünür.',
        animationId: 'akika-hukum',
        learningPurpose: 'Akika hükmü.',
      },
      {
        id: 'c15-3',
        phrase: 'Etini herkes yiyebilir',
        visualAction: 'Akika tüketim satırı açılır.',
        animationId: 'akika-eat',
        learningPurpose: 'Akika tüketim kuralı.',
      },
      {
        id: 'c15-4',
        phrase: 'adak kurbanı',
        visualAction: 'Adak sütunu ve amacı açılır.',
        animationId: 'col-adak',
        learningPurpose: 'Adak başlangıcı.',
      },
      {
        id: 'c15-5',
        phrase: 'vaciptir',
        visualAction: 'Adak hükmü (Vacip) görünür.',
        animationId: 'adak-hukum',
        learningPurpose: 'Adak hükmü.',
      },
      {
        id: 'c15-6',
        phrase: 'etinden yiyemez',
        visualAction: 'Adak tüketim uyarısı açılır.',
        animationId: 'adak-eat',
        learningPurpose: 'Adak tüketim kuralı.',
      },
      {
        id: 'c15-7',
        phrase: 'şükür kurbanı',
        visualAction: 'Şükür sütunu ve amacı açılır.',
        animationId: 'col-sukur',
        learningPurpose: 'Şükür başlangıcı.',
      },
      {
        id: 'c15-8',
        phrase: 'müstehaptır',
        visualAction: 'Şükür hükmü (Müstehap) görünür.',
        animationId: 'sukur-hukum',
        learningPurpose: 'Şükür hükmü.',
      },
      {
        id: 'c15-9',
        phrase: 'herkes faydalanabilir',
        visualAction: 'Şükür tüketim satırı açılır.',
        animationId: 'sukur-eat',
        learningPurpose: 'Şükür tüketim kuralı.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '3 sütunlu karşılaştırma matrisi.',
      cameraBehavior: 'Sütun bazlı odak.',
    },
    typography: {
      headline: 'Akika, Adak ve Şükür',
      labels: ['Amaç', 'Hüküm', 'Etini kimler yiyebilir?'],
      estimatedWordCount: 24,
    },
    motionDesign: {
      primaryAnimation: 'Sütun ve satırların aşamalı matris açılımı.',
      supportingAnimations: ['Vurgu çerçevesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: {
      sfx: ['tick'],
      ambientMusic: true,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Büyük font ve renk kodlu sütunlar'],
  },
  {
    sceneId: 'sosyal-hayatta-kurban',
    title: 'Özel Günlerde Kurban Geleneği',
    learningObjective:
      'Toplumda kurban kesilen farklı sosyal merasimleri tanımak ve bu geleneğin anlamını açıklamak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Kurban kesme geleneği yalnızca Kurban Bayramı’yla sınırlı değildir. Toplumumuzda bazı önemli dönüm noktalarında da kurban kesilerek dualar edilir. Vatani görevini yapmak üzere yola çıkan gençler için düzenlenen asker uğurlamalarında bu gelenek yaşatılır. Düğünlerde ve sünnet törenlerinde de kurban kesilebilir. Ayrıca yeni iş yeri veya kamu binası açılışlarında hayırlı olması temennisiyle kurban kesme uygulaması görülür.',
    narrationSegments: [
      {
        id: 's16-1',
        text: 'Kurban kesme geleneği yalnızca Kurban Bayramı’yla sınırlı değildir.',
      },
      {
        id: 's16-2',
        text: 'Toplumumuzda bazı önemli dönüm noktalarında da kurban kesilerek dualar edilir.',
      },
      {
        id: 's16-3',
        text: 'Vatani görevini yapmak üzere yola çıkan gençler için düzenlenen asker uğurlamalarında bu gelenek yaşatılır.',
      },
      {
        id: 's16-4',
        text: 'Düğünlerde ve sünnet törenlerinde de kurban kesilebilir.',
      },
      {
        id: 's16-5',
        text: 'Ayrıca yeni iş yeri veya kamu binası açılışlarında hayırlı olması temennisiyle kurban kesme uygulaması görülür.',
      },
    ],
    visualTransformation: {
      initialState: 'Etkileşimli kültürel merasim seçici arayüzü; ilk odakta toplumsal merasim girişi.',
      action:
        'Asker uğurlama, Düğün, Sünnet töreni, İş yeri ve Kamu binası açılışı sekmeleri ve gerçek fotoğrafları sırayla ana pencerede açılır.',
      finalState: 'Beş sosyal merasim örneği tamamlanır.',
      physicalMovement: 'Arayüz sekme geçişi ve odak penceresinde fotoğraf değişimi.',
      educationalMeaning: 'Kurban geleneğinin yaşamın dönüm noktalarındaki yerini göstermek.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'önemli dönüm noktalarında',
        visualAction: 'Arayüz başlık listesi açılır.',
        animationId: 'milestones-init',
        learningPurpose: 'Dönüm noktalarını tanıtmak.',
      },
      {
        id: 'c16-2',
        phrase: 'asker uğurlamalarında',
        visualAction: 'Asker uğurlama fotoğrafı ana odakta açılır.',
        animationId: 'soldier-farewell-tab',
        learningPurpose: 'Asker uğurlama örneğini göstermek.',
      },
      {
        id: 'c16-3',
        phrase: 'Düğünlerde',
        visualAction: 'Düğün fotoğrafı ana odakta açılır.',
        animationId: 'wedding-tab',
        learningPurpose: 'Düğün örneğini göstermek.',
      },
      {
        id: 'c16-4',
        phrase: 'sünnet törenlerinde',
        visualAction: 'Sünnet töreni fotoğrafı ana odakta açılır.',
        animationId: 'sunnet-tab',
        learningPurpose: 'Sünnet töreni örneğini göstermek.',
      },
      {
        id: 'c16-5',
        phrase: 'iş yeri veya kamu binası açılışlarında',
        visualAction: 'Açılış töreni fotoğrafı ana odakta açılır.',
        animationId: 'opening-tab',
        learningPurpose: 'Açılış merasimlerini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: 'Etkileşimli merasim arayüzü ve gerçek fotoğraflar.',
      cameraBehavior: 'Sekme bazlı odak değişimi.',
    },
    typography: {
      headline: 'Özel Günlerde Kurban Geleneği',
      labels: ['Asker uğurlama', 'Düğün', 'Sünnet töreni', 'İş yeri ve kamu binası açılışı'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Arayüz sekme geçişi ve fotoğraf odağı.',
      supportingAnimations: ['Seçili sekme vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 29,
    },
    soundDesign: {
      sfx: ['tick'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Her sekme tek bir gerçek fotoğrafla eşleşir'],
  },
  {
    sceneId: 'sosyal-merasim-anlami',
    title: 'Hayır ve Korunma Temennisi',
    learningObjective:
      'Sosyal merasimlerde kurban kesme uygulamasının kültürel anlamını kavramak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Asker uğurlama, düğün, sünnet ve açılış gibi merasimlerde kurban kesilmesinin ortak bir anlamı vardır. İnsanlar yapılan işlerin hayırla sonuçlanmasını ve belalardan korunmayı temenni eder. Bu uygulamalar, toplumumuzda dinî inançlarla kültürel geleneklerin nasıl iç içe geçtiğini gösterir.',
    narrationSegments: [
      {
        id: 's17-1',
        text: 'Asker uğurlama, düğün, sünnet ve açılış gibi merasimlerde kurban kesilmesinin ortak bir anlamı vardır.',
      },
      {
        id: 's17-2',
        text: 'İnsanlar yapılan işlerin hayırla sonuçlanmasını ve belalardan korunmayı temenni eder.',
      },
      {
        id: 's17-3',
        text: 'Bu uygulamalar, toplumumuzda dinî inançlarla kültürel geleneklerin nasıl iç içe geçtiğini gösterir.',
      },
    ],
    visualTransformation: {
      initialState: 'Dört merasim fotoğrafı dört köşede görünür.',
      action: 'Dört fotoğraf merkeze doğru yaklaşır ve ortak anlam rozetleri (Hayırla sonuçlanma, Korunma temennisi, Dinî inanç ve kültür) merkezde açılır.',
      finalState: 'Dört uygulamanın ortak anlamı merkezde birleşir.',
      physicalMovement: 'Fotoğrafların merkeze yaklaşması ve bağlantı çizgilerinin birleşmesi.',
      educationalMeaning: 'Farklı uygulamaların ortak niyetini kavratmak.',
    },
    cueBeats: [
      {
        id: 'c17-1',
        phrase: 'ortak bir anlamı vardır',
        visualAction: 'Dört merasim fotoğrafı merkeze yönelir.',
        animationId: 'converge-four',
        learningPurpose: 'Ortak noktayı sezdirmek.',
      },
      {
        id: 'c17-2',
        phrase: 'hayırla sonuçlanmasını',
        visualAction: 'Hayırla sonuçlanma ifadesi merkezde açılır.',
        animationId: 'hayir-reveal',
        learningPurpose: 'İlk temenniyi göstermek.',
      },
      {
        id: 'c17-3',
        phrase: 'belalardan korunmayı',
        visualAction: 'Korunma temennisi ifadesi merkezde açılır.',
        animationId: 'korunma-reveal',
        learningPurpose: 'İkinci temenniyi göstermek.',
      },
      {
        id: 'c17-4',
        phrase: 'dinî inançlarla kültürel geleneklerin',
        visualAction: 'Dinî inanç ve kültür sentezi bandı tamamlanır.',
        animationId: 'synthesis-band',
        learningPurpose: 'Kültür-din etkileşimini vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '4 köşe merasim fotoğrafı ve merkez anlam bileşeni.',
      cameraBehavior: 'Merkeze yakınsama.',
    },
    typography: {
      headline: 'Hayır ve Korunma Temennisi',
      labels: ['Hayırla sonuçlanma', 'Korunma temennisi', 'Dinî inanç ve kültür'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: '4 fotoğrafın merkez değerde birleşmesi.',
      supportingAnimations: ['SVG bağlantı çizgileri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-impact'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Sade merkez vurgu'],
  },
  {
    sceneId: 'kurban-et-paylasim-dikkat',
    title: 'Önemli Bir Fark!',
    learningObjective:
      'Akika, adak ve şükür kurbanlarının et tüketimiyle ilgili temel ayrımı doğru hatırlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi önemli bir ayrımı tekrar hatırlayalım. Akika kurbanının etinden herkes yiyebilir. Şükür kurbanının etinden de herkes faydalanabilir. Ancak adak kurbanında farklı bir kural vardır. Adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu etten yiyemez. Etin tamamı ihtiyaç sahiplerine dağıtılır. Bu üç kurban arasındaki en önemli farklardan biri budur.',
    narrationSegments: [
      {
        id: 's18-1',
        text: 'Şimdi önemli bir ayrımı tekrar hatırlayalım.',
      },
      {
        id: 's18-2',
        text: 'Akika kurbanının etinden herkes yiyebilir.',
      },
      {
        id: 's18-3',
        text: 'Şükür kurbanının etinden de herkes faydalanabilir.',
      },
      {
        id: 's18-4',
        text: 'Ancak adak kurbanında farklı bir kural vardır.',
      },
      {
        id: 's18-5',
        text: 'Adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu etten yiyemez.',
      },
      {
        id: 's18-6',
        text: 'Etin tamamı ihtiyaç sahiplerine dağıtılır.',
      },
      {
        id: 's18-7',
        text: 'Bu üç kurban arasındaki en önemli farklardan biri budur.',
      },
    ],
    visualTransformation: {
      initialState: 'Üç kurban türü başlığı görünür; ilk olarak Akika kuralı açılır.',
      action:
        'Akika (Herkes yiyebilir) ve Şükür (Herkes yiyebilir) onaylanır; ardından Adak kartı öne çıkar, aile tüketim yasağı ve ihtiyaç sahiplerine dağıtım akışı çizilir.',
      finalState: 'Adak kurbanındaki tüketim farkı net biçimde ayrışır.',
      physicalMovement: 'Üç kartın sıralı doğrulaması ve Adak dağıtım yönü animasyonu.',
      educationalMeaning: 'Sık karıştırılan kuralı pekiştirmek.',
    },
    cueBeats: [
      {
        id: 'c18-1',
        phrase: 'Akika kurbanının',
        visualAction: 'Akika kartında Herkes yiyebilir onayı açılır.',
        animationId: 'akika-check',
        learningPurpose: 'Akika kuralını hatırlatmak.',
      },
      {
        id: 'c18-2',
        phrase: 'Şükür kurbanının',
        visualAction: 'Şükür kartında Herkes yiyebilir onayı açılır.',
        animationId: 'sukur-check',
        learningPurpose: 'Şükür kuralını hatırlatmak.',
      },
      {
        id: 'c18-3',
        phrase: 'adak kurbanında',
        visualAction: 'Adak kartı öne çıkar ve çerçevesi vurgulanır.',
        animationId: 'adak-highlight',
        learningPurpose: 'Farklı kurala dikkat çekmek.',
      },
      {
        id: 'c18-4',
        phrase: 'yiyemez',
        visualAction: 'Adak sahibi ve bakmakla yükümlü olduğu ailesi için yasak simgesi açılır.',
        animationId: 'adak-ban',
        learningPurpose: 'Yasağı pekiştirmek.',
      },
      {
        id: 'c18-5',
        phrase: 'ihtiyaç sahiplerine dağıtılır',
        visualAction: 'Tamamının ihtiyaç sahiplerine dağıtım akışı görünür.',
        animationId: 'adak-distribute',
        learningPurpose: 'Dağıtım yönünü göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '3 kurban tüketim kuralı kartları ve dağıtım fotoğrafı.',
      cameraBehavior: 'Vurgu geçişi.',
    },
    typography: {
      headline: 'Önemli Bir Fark!',
      labels: [
        'Akika: Herkes yiyebilir',
        'Şükür: Herkes yiyebilir',
        'Adak: Adak sahibi yiyemez',
      ],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Kural kartlarının karşılaştırmalı vurgusu.',
      supportingAnimations: ['Dağıtım yönü animasyonu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['correct', 'soft-alert'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Renk + ikon ile çift kodlama'],
  },
  {
    sceneId: 'genel-konu-ozeti',
    title: 'Öğrendiklerimizi Birleştirelim',
    learningObjective:
      'Konudaki bütün ana kavramları sentezleyerek hac ve kurban ibadetlerinin kültürel yansımalarını açıklamak.',
    archetype: 'data-visualization',
    narrationScript:
      "Artık hac ve kurban ibadetlerinin kültürümüzde oluşturduğu gelenekleri bir araya getirebiliriz. Hac yolculuğu öncesinde kura, eğitim, sağlık kontrolü ve helallik alma gibi hazırlıklar yapılır. Hacı kapısı, zemzem ve hurma ikramı hac ibadetinin kültürel yansımalarındandır. Kurban Bayramı'nda teşrik tekbirleri, bayram namazı, bayramlaşma ve arife çiçeği geleneği yaşatılır. Kurban ibadeti ise akika, adak ve şükür gibi farklı türleriyle ve toplumsal dayanışmayla hayatımızda yer bulur. Bütün bu geleneklerin ortak noktası, paylaşma, birlik ve beraberlik duygularını güçlendirmeleridir.",
    narrationSegments: [
      {
        id: 's19-1',
        text: 'Artık hac ve kurban ibadetlerinin kültürümüzde oluşturduğu gelenekleri bir araya getirebiliriz.',
      },
      {
        id: 's19-2',
        text: 'Hac yolculuğu öncesinde kura, eğitim, sağlık kontrolü ve helallik alma gibi hazırlıklar yapılır.',
      },
      {
        id: 's19-3',
        text: 'Hacı kapısı, zemzem ve hurma ikramı hac ibadetinin kültürel yansımalarındandır.',
      },
      {
        id: 's19-4',
        text: "Kurban Bayramı'nda teşrik tekbirleri, bayram namazı, bayramlaşma ve arife çiçeği geleneği yaşatılır.",
      },
      {
        id: 's19-5',
        text: 'Kurban ibadeti ise akika, adak ve şükür gibi farklı türleriyle ve toplumsal dayanışmayla hayatımızda yer bulur.',
      },
      {
        id: 's19-6',
        text: 'Bütün bu geleneklerin ortak noktası, paylaşma, birlik ve beraberlik duygularını güçlendirmeleridir.',
      },
    ],
    visualTransformation: {
      initialState: 'Üç ana sütun çerçevesi: Hac, Kurban Bayramı ve Diğer Kurban Çeşitleri (ilk sütun görünür).',
      action: 'Seslendirme ilerledikçe Hac, Kurban Bayramı ve Kurban Çeşitleri maddeleri sırayla açılır; en sonda altta ortak değerler bandı birleşir.',
      finalState: 'Tüm konu kavramları ve ortak değerler (Paylaşma • Birlik • Beraberlik • Dayanışma) bütünleşir.',
      physicalMovement: 'Üç sütunun ve maddelerin sırayla açılması, ortak değer bağının çizilmesi.',
      educationalMeaning: 'Öğrenilen tüm kavramları tek bütüncül haritada birleştirmek.',
    },
    cueBeats: [
      {
        id: 'c19-1',
        phrase: 'kura, eğitim, sağlık kontrolü',
        visualAction: 'Hac hazırlık maddeleri (Kura, Eğitim, Sağlık, Helallik) açılır.',
        animationId: 'summary-hac-prep',
        learningPurpose: 'Hac hazırlıklarını özetlemek.',
      },
      {
        id: 'c19-2',
        phrase: 'Hacı kapısı, zemzem ve hurma',
        visualAction: 'Hacı kapısı, zemzem ve hurma maddeleri açılır.',
        animationId: 'summary-hac-trad',
        learningPurpose: 'Hac geleneklerini özetlemek.',
      },
      {
        id: 'c19-3',
        phrase: 'teşrik tekbirleri, bayram namazı',
        visualAction: 'Kurban Bayramı sütunu ve maddeleri açılır.',
        animationId: 'summary-bayram',
        learningPurpose: 'Bayram geleneklerini özetlemek.',
      },
      {
        id: 'c19-4',
        phrase: 'akika, adak ve şükür',
        visualAction: 'Kurban Çeşitleri sütunu (Akika, Adak, Şükür, Sosyal Merasimler) açılır.',
        animationId: 'summary-kurban',
        learningPurpose: 'Kurban çeşitlerini özetlemek.',
      },
      {
        id: 'c19-5',
        phrase: 'paylaşma, birlik ve beraberlik',
        visualAction: 'Ortak değerler bandı merkez altta belirginleşir.',
        animationId: 'summary-values',
        learningPurpose: 'Ana kazanımı sentezlemek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '3 sütunlu kavram sentezi ve ortak değerler bandı.',
      cameraBehavior: 'Sıralı sütun açılımı.',
    },
    typography: {
      headline: 'Öğrendiklerimizi Birleştirelim',
      labels: ['Paylaşma', 'Birlik', 'Beraberlik', 'Dayanışma'],
      estimatedWordCount: 24,
    },
    motionDesign: {
      primaryAnimation: '3 ana sütun ve alt sentez bandının açılması.',
      supportingAnimations: ['Madde girişleri'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 36,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Ferah grid aralığı, taşma yok'],
  },
  {
    sceneId: 'cozumlu-kontrol-etkinligi',
    title: 'Kendini Değerlendir',
    learningObjective:
      'Öğrencinin DKAB.7.2.3 öğrenme çıktısına ulaşıp ulaşmadığını değerlendirmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi öğrendiklerimizi üç soruyla kontrol edelim. İlk soru: Hacdan dönen bir kişinin misafirlerine zemzem ve hurma ikram etmesi hangi kültürel gelenekle ilişkilidir? Biraz düşün. Evet, bu hac dönüşü ziyaret ve ikram geleneğidir. İkinci soru: Teşrik tekbirleri ne zaman başlar? Düşünelim. Doğru cevap, Arife Günü sabah namazıdır. Üçüncü soru: Adak kurbanının etinden kimler yiyemez? Evet, adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu etten yiyemez. Son olarak düşün: Sence hac ve kurban ibadetleri etrafında oluşan gelenekler insanların kaynaşmasına en güçlü katkıyı hangi uygulamayla sağlar? Örneğin, ihtiyaç sahipleriyle kurban etinin paylaşılması, komşuların birbirini ziyaret etmesi ve hac dönüşünde yapılan ikramlar toplumsal bağları güçlendirir. Çünkü bu gelenekler insanları yardımlaşma ve paylaşma etrafında buluşturur.',
    narrationSegments: [
      {
        id: 's20-1',
        text: 'Şimdi öğrendiklerimizi üç soruyla kontrol edelim.',
      },
      {
        id: 's20-2',
        text: 'İlk soru: Hacdan dönen bir kişinin misafirlerine zemzem ve hurma ikram etmesi hangi kültürel gelenekle ilişkilidir?',
      },
      {
        id: 's20-3',
        text: 'Biraz düşün.',
        pauseAfterSec: 3,
      },
      {
        id: 's20-4',
        text: 'Evet, bu hac dönüşü ziyaret ve ikram geleneğidir.',
      },
      {
        id: 's20-5',
        text: 'İkinci soru: Teşrik tekbirleri ne zaman başlar?',
      },
      {
        id: 's20-6',
        text: 'Düşünelim.',
        pauseAfterSec: 3,
      },
      {
        id: 's20-7',
        text: 'Doğru cevap, Arife Günü sabah namazıdır.',
      },
      {
        id: 's20-8',
        text: 'Üçüncü soru: Adak kurbanının etinden kimler yiyemez?',
        pauseAfterSec: 3,
      },
      {
        id: 's20-9',
        text: 'Evet, adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu etten yiyemez.',
      },
      {
        id: 's20-10',
        text: 'Son olarak düşün: Sence hac ve kurban ibadetleri etrafında oluşan gelenekler insanların kaynaşmasına en güçlü katkıyı hangi uygulamayla sağlar?',
        pauseAfterSec: 4,
      },
      {
        id: 's20-11',
        text: 'Örneğin, ihtiyaç sahipleriyle kurban etinin paylaşılması, komşuların birbirini ziyaret etmesi ve hac dönüşünde yapılan ikramlar toplumsal bağları güçlendirir.',
      },
      {
        id: 's20-12',
        text: 'Çünkü bu gelenekler insanları yardımlaşma ve paylaşma etrafında buluşturur.',
      },
    ],
    visualTransformation: {
      initialState: 'İlk kontrol sorusu alanı ve düşünme sayacı.',
      action:
        '3 soru sırayla sorulur, her biri düşünme süresi dolduktan sonra cevabını açar; ardından kapanış etkinliği sorusu, 4 sn düşünme süresi ve 3 paylaşım örneği fotoğrafıyla kapanış mesajı görünür.',
      finalState: 'Paylaşmak, yardımlaşmak ve birlikte olmak mesajı ile video tamamlanır.',
      physicalMovement: 'Soru fazlarının geçişi, düşünme geri sayımı ve cevap kartı açılımı.',
      educationalMeaning: 'Kazanımı ölçmek ve günlük yaşamla bağlamak.',
    },
    cueBeats: [
      {
        id: 'c20-1',
        phrase: 'İlk soru',
        visualAction: '1. soru ekranı ve görseli açılır.',
        animationId: 'q1-show',
        learningPurpose: 'İlk kontrol sorusu.',
      },
      {
        id: 'c20-2',
        phrase: 'Evet, bu hac dönüşü ziyaret',
        visualAction: '1. sorunun cevabı düşünme süresi sonrası açılır.',
        animationId: 'q1-answer',
        learningPurpose: 'İlk cevabı açıklamak.',
      },
      {
        id: 'c20-3',
        phrase: 'İkinci soru',
        visualAction: '2. soru ekranı ve zaman çizelgesi açılır.',
        animationId: 'q2-show',
        learningPurpose: 'İkinci kontrol sorusu.',
      },
      {
        id: 'c20-4',
        phrase: 'Doğru cevap, Arife Günü',
        visualAction: '2. sorunun cevabı düşünme süresi sonrası açılır.',
        animationId: 'q2-answer',
        learningPurpose: 'İkinci cevabı açıklamak.',
      },
      {
        id: 'c20-5',
        phrase: 'Üçüncü soru',
        visualAction: '3. soru ekranı açılır.',
        animationId: 'q3-show',
        learningPurpose: 'Üçüncü kontrol sorusu.',
      },
      {
        id: 'c20-6',
        phrase: 'Evet, adak sahibi ve bakmakla yükümlü',
        visualAction: '3. sorunun cevabı düşünme süresi sonrası açılır.',
        animationId: 'q3-answer',
        learningPurpose: 'Üçüncü cevabı açıklamak.',
      },
      {
        id: 'c20-7',
        phrase: 'Son olarak düşün',
        visualAction: 'Kapanış sorusu ve 4 sn düşünme sayacı açılır.',
        animationId: 'closing-q-show',
        learningPurpose: 'Yansıtıcı düşünme sorusu.',
      },
      {
        id: 'c20-8',
        phrase: 'Örneğin, ihtiyaç sahipleriyle',
        visualAction: 'Et paylaşımı, komşu ziyareti ve ikram örnekleri sırayla açılır.',
        animationId: 'closing-examples-reveal',
        learningPurpose: 'Toplumsal kaynaşma örneklerini göstermek.',
      },
      {
        id: 'c20-9',
        phrase: 'yardımlaşma ve paylaşma etrafında',
        visualAction: 'Kapanış mesajı bandı açılır.',
        animationId: 'closing-message',
        learningPurpose: 'Dersi ana değerle tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık zemin.',
      primaryVisual: '4 aşamalı değerlendirme sahnesi, ThinkTimerPill ve gerçek fotoğraflar.',
      cameraBehavior: 'Faz bazlı odak.',
    },
    typography: {
      headline: 'Kendini Değerlendir',
      labels: [
        'Zemzem ve hurma',
        'Arife Günü sabah namazında',
        'Adak sahibi ve bakmakla yükümlü olduğu ailesi',
      ],
      estimatedWordCount: 28,
    },
    motionDesign: {
      primaryAnimation: 'Çok fazlı soru-düşünme-cevap akışı.',
      supportingAnimations: ['Geri sayım çubuğu ve örnek kart açılımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 65,
    },
    soundDesign: {
      sfx: ['correct', 'subtle-chime'],
      ambientMusic: false,
      notes: 'Düşünme aralarında sessizliğe yakın atmosfer.',
    },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Cevaplar kesinlikle pauseAfterSec bitmeden açılmaz'],
  },
];

function buildScenesFromPlans(plans: SceneVisualPlan[]): PreviewSceneDefinition[] {
  const phases: PreviewSceneDefinition['phase'][] = [
    'merak-uyandirma',
    'konu-anlatimi',
    'konu-anlatimi',
    'kavram-ogretimi',
    'kavram-ogretimi',
    'konu-anlatimi',
    'kavram-ogretimi',
    'konu-anlatimi',
    'konu-anlatimi',
    'kavram-ogretimi',
    'uygulama',
    'kavram-ogretimi',
    'kavram-ogretimi',
    'kavram-ogretimi',
    'karsilastirma',
    'uygulama',
    'konu-anlatimi',
    'yanilgi-giderme',
    'konu-ozeti',
    'degerlendirme',
  ];

  const badgeLabels = [
    '01 • Merak Uyandırma',
    '02 • Hac Hazırlığı',
    '03 • Helallik ve Uğurlama',
    '04 • Hacı Kapısı',
    '05 • Hac Dönüşü İkram',
    '06 • Toplumsal Değerler',
    '07 • Teşrik Tekbiri Zamanı',
    '08 • Teşrik Tekbiri',
    '09 • Bayram Sabahı',
    '10 • Arife Çiçeği',
    '11 • Paylaşma Ruhu',
    '12 • Akika Kurbanı',
    '13 • Adak Kurbanı',
    '14 • Şükür Kurbanı',
    '15 • Kurban Karşılaştırması',
    '16 • Sosyal Merasimler',
    '17 • Ortak Anlam',
    '18 • Önemli Bir Fark',
    '19 • Genel Özet',
    '20 • Kendini Değerlendir',
  ];

  return plans.map((plan, index) => ({
    id: plan.sceneId,
    order: index + 1,
    title: plan.title,
    subtitle: plan.typography.labels[0] || plan.title,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'DKAB.7.2.3',
    phase: phases[index] || 'konu-anlatimi',
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition:
      (plan.transitionToNextScene as PreviewSceneDefinition['transition']) || 'crossfade',
    badgeLabel: badgeLabels[index] || `${index + 1}`,
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
    ],
    animations: plan.cueBeats.map((beat, bIdx) => ({
      id: beat.animationId,
      target: beat.id,
      type: 'reveal',
      startRatio: Number((bIdx / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((bIdx + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: beat.visualAction,
    })),
    onScreenTexts: plan.typography.labels,
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments.map((seg) => ({
      text: seg.text,
      ...(typeof seg.pauseAfterSec === 'number' ? { pauseAfterSec: seg.pauseAfterSec } : {}),
    })),
  }));
}

export const hacVeKurbanKulturProject: PreviewLessonProject = {
  id: 'preview-hac-ve-kurban-ibadetinin-kulturumuze-yansimalari',
  slug: HAC_KURBAN_KULTUR_SLUG,
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Hac, Umre ve Kurban',
  topicTitle: 'Hac ve Kurban İbadetinin Kültürümüze Yansımaları',
  sourceRoute: `https://www.derstakip.net${HAC_KURBAN_KULTUR_TOPIC_ROUTE}`,
  outcomes: [
    'DKAB.7.2.3 — Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme.',
  ],
  scenes: buildScenesFromPlans(HAC_KURBAN_KULTUR_PLANS),
};
