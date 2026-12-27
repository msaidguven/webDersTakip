import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const IFTAR_DUASI_SLUG = 'bir-dua-ogreniyorum-iftar-duasi';

export const IFTAR_DUASI_TOPIC_ROUTE =
  '/6-sinif/din-kulturu-ve-ahlak-bilgisi/ramazan-ve-oruc/bir-dua-ogreniyorum-iftar-duasi';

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

export const IFTAR_DUASI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'iftar-opening',
    title: 'İftar Vakti',
    learningObjective: 'Öğrencinin iftar anındaki dua ihtiyacını fark etmesini sağlamak.',
    archetype: 'before-after',
    narrationScript:
      'Bir an düşün! Bütün gün oruç tuttun. Akşam ezanı okundu ve önünde bir bardak su var. Tam suyu içecekken neden önce dua ediyoruz? İşte bugün bu sorunun cevabını ve iftar duasının anlamını öğreneceğiz.',
    narrationSegments: [
      { id: 's01-1', text: 'Bir an düşün! Bütün gün oruç tuttun.' },
      { id: 's01-2', text: 'Akşam ezanı okundu ve önünde bir bardak su var.' },
      { id: 's01-3', text: 'Tam suyu içecekken neden önce dua ediyoruz?' },
      { id: 's01-4', text: 'İşte bugün bu sorunun cevabını ve iftar duasının anlamını öğreneceğiz.' },
    ],
    visualTransformation: {
      initialState: 'İlk karede akşam vakti kurulan gerçek iftar sofrası tam net ve yüksek kontrastlı görünür.',
      action:
        'Akşam atmosferi derinleşirken kamera hurma ve su bardağına yaklaşır, soru belirir ve üst kısımda küçük başlık bandı açılır.',
      finalState: 'Soru ve "Bir Dua Öğreniyorum: İftar Duası" başlık bandı netleşerek sonraki sahneye bağlanır.',
      physicalMovement: 'Sofradan su bardağına slow push-in, clip-path ile gün batımı geçişi ve başlık bandı açılımı.',
      educationalMeaning: 'Oruç açma anındaki duraksama ve dua etme bilincini uyandırır.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'Bir an düşün!',
        visualAction: 'Kamera iftar sofrasına yumuşakça yaklaşır.',
        animationId: 'table-push-in',
        learningPurpose: 'İftar anına odaklanmak.',
      },
      {
        id: 'c01-2',
        phrase: 'Akşam ezanı okundu',
        visualAction: 'Gün batımından akşam atmosferine geçiş görülür.',
        animationId: 'sunset-evening-shift',
        learningPurpose: 'İftar vaktini somutlaştırmak.',
      },
      {
        id: 'c01-3',
        phrase: 'bir bardak su var',
        visualAction: 'Hurma ve su bardağı yakın plana gelir.',
        animationId: 'water-focus-zoom',
        learningPurpose: 'Oruç açma anındaki odağı göstermek.',
      },
      {
        id: 'c01-4',
        phrase: 'neden önce dua ediyoruz?',
        visualAction: 'Merak uyandıran soru ve başlık bandı belirir.',
        animationId: 'question-title-reveal',
        learningPurpose: 'Dersin temel sorusunu sormak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal) krem-altın stüdyo çerçevesi.',
      primaryVisual: 'iftar-sofrasi.jpg, ramazan-gun-batimi.jpg ve hurma-ve-su.jpg.',
      secondaryVisual: 'Neden önce dua ediyoruz? sorusu ve başlık bandı.',
      cameraBehavior: 'Slow push-in ve odak kaydırma.',
    },
    typography: {
      headline: 'Bir Dua Öğreniyorum: İftar Duası',
      labels: ['Neden önce dua ediyoruz?', 'Bir Dua Öğreniyorum: İftar Duası'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'İftar sofrasından hurma-su yakın planına odak geçişi',
      supportingAnimations: ['Gün batımı perde açılımı', 'Başlık bandı girişi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: false,
      notes: 'Hafif akşam atmosferi, soru anında sakin vurgu.',
    },
    transitionToNextScene: 'Yakın plan su ve hurma görüntüsü İftar Duası tanımı sahnesine bağlanır.',
    accessibilityNotes: ['Açık zemin üzerinde yüksek kontrastlı koyu metin kullanılır.'],
  },
  {
    sceneId: 'iftar-prayer-definition',
    title: 'İftar Duası Nedir?',
    learningObjective: 'İftar duasının tanımını kavramak.',
    archetype: 'macro-focus',
    narrationScript:
      'İftar, Ramazan ayında orucun açıldığı vakittir. İftar duası ise orucumuzu açarken Allah’a yönelerek yaptığımız duadır. Bu dua, sadece bir söz söylemek değildir. Aynı zamanda tuttuğumuz orucun ve bize verilen nimetlerin farkında olduğumuzu ifade eder.',
    narrationSegments: [
      { id: 's02-1', text: 'İftar, Ramazan ayında orucun açıldığı vakittir.' },
      { id: 's02-2', text: 'İftar duası ise orucumuzu açarken Allah’a yönelerek yaptığımız duadır.' },
      { id: 's02-3', text: 'Bu dua, sadece bir söz söylemek değildir.' },
      {
        id: 's02-4',
        text: 'Aynı zamanda tuttuğumuz orucun ve bize verilen nimetlerin farkında olduğumuzu ifade eder.',
      },
    ],
    visualTransformation: {
      initialState: 'Gerçek iftar sofrası fotoğrafı tam net görünür.',
      action: 'Kamera sofranın üzerinden yavaşça ilerleyip su ve hurmaya odaklanırken sade tanım bandı açılır.',
      finalState: 'Tanım özeti ve nimet farkındalığı görsel olarak netleşir.',
      physicalMovement: 'Sofra üzerinde yatay pan ve odak halkası yakınlaşması.',
      educationalMeaning: 'İftar duasının yalnızca söz değil, bilinçli bir yöneliş ve şükür ifadesi olduğunu gösterir.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'orucun açıldığı vakittir',
        visualAction: 'İftar sofrası tam net görünür ve yavaşça kayar.',
        animationId: 'table-pan',
        learningPurpose: 'İftar vaktini tanıtmak.',
      },
      {
        id: 'c02-2',
        phrase: 'yaptığımız duadır',
        visualAction: 'Orucu açarken yapılan dua tanım etiketi açılır.',
        animationId: 'definition-pill',
        learningPurpose: 'İftar duasının tanımını vermek.',
      },
      {
        id: 'c02-3',
        phrase: 'sadece bir söz söylemek değildir',
        visualAction: 'Tanım bandı küçülerek odak sofradaki nimetlere kayar.',
        animationId: 'focus-shift-table',
        learningPurpose: 'Duanın derin anlamını vurgulamak.',
      },
      {
        id: 'c02-4',
        phrase: 'nimetlerin farkında',
        visualAction: 'Hurma ve su odağı belirginleşir.',
        animationId: 'niyamat-zoom',
        learningPurpose: 'Nimet farkındalığını somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'iftar-sofrasi.jpg ve hurma-ve-su.jpg.',
      secondaryVisual: 'Orucu açarken yapılan dua bilgi bandı.',
      cameraBehavior: 'Pan ve macro focus.',
    },
    typography: {
      headline: 'İftar Duası Nedir?',
      labels: ['Orucu açarken yapılan dua'],
      estimatedWordCount: 5,
    },
    motionDesign: {
      primaryAnimation: 'Sofra üzerinde kamera kaydırması ve nimet odağına geçiş',
      supportingAnimations: ['Bilgi kartı açılımı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'İftar vakti kavramı zaman çizelgesine dönüşür.',
    accessibilityNotes: ['Yazı fotoğrafın ana odağını kapatmaz.'],
  },
  {
    sceneId: 'iftar-sunnah',
    title: "Hz. Peygamber'in Sünneti",
    learningObjective: "İftar duasının Hz. Peygamber'in sünnetindeki yerini kavramak.",
    archetype: 'timeline-map',
    narrationScript:
      "İftar vaktinde dua etmek, Hz. Peygamber'in sünnetleri arasında yer alır. Hz. Peygamber, oruçlu kişinin iftar anında yaptığı duanın kabul edileceğini müjdelemiştir. Bu nedenle iftar anı, dua etmek ve Allah'a yönelmek için önemli bir zamandır.",
    narrationSegments: [
      { id: 's03-1', text: "İftar vaktinde dua etmek, Hz. Peygamber'in sünnetleri arasında yer alır." },
      {
        id: 's03-2',
        text: 'Hz. Peygamber, oruçlu kişinin iftar anında yaptığı duanın kabul edileceğini müjdelemiştir.',
      },
      {
        id: 's03-3',
        text: "Bu nedenle iftar anı, dua etmek ve Allah'a yönelmek için önemli bir zamandır.",
      },
    ],
    visualTransformation: {
      initialState: 'Ramazan akşamı gökyüzü arka planında üç aşamalı zaman akışının ilk durağı görünür.',
      action: 'Zaman çizgisi soldan sağa çizilerek "Sünnet → İftar anında dua → Manevi değer" adımlarını sırayla açar.',
      finalState: 'Üç aşama bağlantı çizgisiyle tamamlanır.',
      physicalMovement: 'Soldan sağa SVG akış çizgisi çizimi ve durak kartlarının sırayla açılması.',
      educationalMeaning: 'İftar duasının sünnet temelli değerini adım adım gösterir.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: "Hz. Peygamber'in sünnetleri",
        visualAction: 'İlk aşama olan Sünnet durağı belirginleşir.',
        animationId: 'timeline-step-1',
        learningPurpose: 'Sünnet kavramını vurgulamak.',
      },
      {
        id: 'c03-2',
        phrase: 'iftar anında yaptığı duanın kabul edileceğini',
        visualAction: 'Akış çizgisi ilerler ve İftar anında dua durağı açılır.',
        animationId: 'timeline-step-2',
        learningPurpose: 'Müjdeyi göstermek.',
      },
      {
        id: 'c03-3',
        phrase: 'önemli bir zamandır',
        visualAction: 'Üçüncü durak olan Manevi değer tamamlanır.',
        animationId: 'timeline-step-3',
        learningPurpose: 'İftar anının kıymetini özetlemek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'ramazan-gun-batimi.jpg ve 3 aşamalı yatay zaman çizgisi.',
      cameraBehavior: 'Akış boyunca soldan sağa odak kayması.',
    },
    typography: {
      headline: "Hz. Peygamber'in Sünneti",
      labels: ['Sünnet', 'İftar anında dua', 'Manevi değer'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Soldan sağa çizilen zaman çizgisi ve adım açılımları',
      supportingAnimations: ['Gün batımı arka plan derinliği'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: { sfx: ['tick'], ambientMusic: false },
    transitionToNextScene: 'Manevi değer vurgusu Arapça okunuş kartına geçer.',
    accessibilityNotes: ['Tüm adımlar yüksek kontrastlı kartlarda gösterilir.'],
  },
  {
    sceneId: 'iftar-arabic-recitation',
    title: 'İftar Duasını Öğrenelim',
    learningObjective: 'İftar duasının Arapça okunuşunu doğru tanımak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Şimdi iftar duasının okunuşunu öğrenelim. Allâhümme leke sumtü. Ve bike âmentü. Ve aleyke tevekkeltü. Ve alâ rızķike eftartü. Duayı bölümler hâlinde okuyarak ezberlemeyi kolaylaştırabilirsin.',
    narrationSegments: [
      { id: 's04-1', text: 'Şimdi iftar duasının okunuşunu öğrenelim.' },
      { id: 's04-2', text: 'Allâhümme leke sumtü.' },
      { id: 's04-3', text: 'Ve bike âmentü.' },
      { id: 's04-4', text: 'Ve aleyke tevekkeltü.' },
      { id: 's04-5', text: 'Ve alâ rızķike eftartü.' },
      { id: 's04-6', text: 'Duayı bölümler hâlinde okuyarak ezberlemeyi kolaylaştırabilirsin.' },
    ],
    visualTransformation: {
      initialState: 'Açık krem zemin üzerinde Kufi hat görseli eşliğinde ilk dua bölümü okunaklı biçimde görünür.',
      action: 'Dua dört bölüme ayrılarak seslendirmedeki sıraya göre tek tek aktifleşir ve okunuş vurgulanır.',
      finalState: 'Dört bölümün tamamı düzenli ve yüksek kontrastlı biçimde görünür.',
      physicalMovement: 'Bölüm kartlarının aktif okunuş imleciyle sırayla aydınlanması.',
      educationalMeaning: 'Uzun bir duayı parçalara bölerek ezberlemeyi ve doğru telaffuzu kolaylaştırır.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'iftar duasının okunuşunu',
        visualAction: 'Dua paneli ve ilk bölüm alanı açılır.',
        animationId: 'recite-panel-open',
        learningPurpose: 'Dua okuma ekranına geçmek.',
      },
      {
        id: 'c04-2',
        phrase: 'Allâhümme leke sumtü',
        visualAction: '1. bölüm Arapça ve Türkçe okunuşuyla vurgulanır.',
        animationId: 'recite-part-1',
        learningPurpose: 'İlk bölümü öğretmek.',
      },
      {
        id: 'c04-3',
        phrase: 'Ve bike âmentü',
        visualAction: '2. bölüm açılır ve aktif odak buraya geçer.',
        animationId: 'recite-part-2',
        learningPurpose: 'İkinci bölümü öğretmek.',
      },
      {
        id: 'c04-4',
        phrase: 'Ve aleyke tevekkeltü',
        visualAction: '3. bölüm açılır ve aktif odak buraya geçer.',
        animationId: 'recite-part-3',
        learningPurpose: 'Üçüncü bölümü öğretmek.',
      },
      {
        id: 'c04-5',
        phrase: 'Ve alâ rızķike eftartü',
        visualAction: '4. bölüm açılır ve dua tamamlanır.',
        animationId: 'recite-part-4',
        learningPurpose: 'Dördüncü bölümü öğretmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: '4 parçalı Arapça (RTL) ve Türkçe okunuş arayüzü + arapca-hat-sanati.jpg.',
      cameraBehavior: 'Aktif okunan bölüme hafif vurgu odağı.',
    },
    typography: {
      headline: 'İftar Duasını Öğrenelim',
      labels: [
        'Allâhümme leke sumtü',
        've bike âmentü',
        've aleyke tevekkeltü',
        've alâ rızķike eftartü',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '4 bölümlü etkileşimli okuma şeridinin sırayla vurgulanması',
      supportingAnimations: ['Okuma ilerleme çubuğu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: [], ambientMusic: false, notes: 'Telaffuz sırasında sessiz ve net seslendirme.' },
    transitionToNextScene: 'Arapça okunuşun ardından Türkçe anlam sahnesine geçilir.',
    accessibilityNotes: ['Arapça metin dir="rtl" ve ARABIC_FONT_STACK ile net gösterilir.'],
  },
  {
    sceneId: 'iftar-prayer-translation',
    title: 'Duamız Ne Anlama Geliyor?',
    learningObjective: 'Duanın Türkçe anlamını eksiksiz kavramak.',
    archetype: 'process-flow',
    narrationScript:
      "İftar duasının Türkçe anlamını birlikte inceleyelim. Allah'ım! Senin rızan için oruç tuttum. Sana inandım. Sana güvendim. Senin rızkınla orucumu açtım. Bu kısa dua, oruç ibadetinin ardındaki önemli düşünceleri bize anlatır.",
    narrationSegments: [
      { id: 's05-1', text: 'İftar duasının Türkçe anlamını birlikte inceleyelim.' },
      { id: 's05-2', text: "Allah'ım! Senin rızan için oruç tuttum." },
      { id: 's05-3', text: 'Sana inandım.' },
      { id: 's05-4', text: 'Sana güvendim.' },
      { id: 's05-5', text: 'Senin rızkınla orucumu açtım.' },
      {
        id: 's05-6',
        text: 'Bu kısa dua, oruç ibadetinin ardındaki önemli düşünceleri bize anlatır.',
      },
    ],
    visualTransformation: {
      initialState: 'Türkçe anlam alanının ilk satırı görünür.',
      action: 'Dört Türkçe anlam cümlesi akış çizgileriyle sırayla bağlanarak açılır.',
      finalState: 'Duanın tam Türkçe anlamı bütüncül bir akışta görülür.',
      physicalMovement: 'Arapça referanstan Türkçe anlam bloklarına akış oku çizimi ve sırayla açılım.',
      educationalMeaning: 'Her Arapça bölümün Türkçe karşılığını netleştirir.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'Türkçe anlamını',
        visualAction: 'Türkçe çeviri alanı belirginleşir.',
        animationId: 'translation-open',
        learningPurpose: 'Anlam çözümlemesine başlamak.',
      },
      {
        id: 'c05-2',
        phrase: 'Senin rızan için oruç tuttum',
        visualAction: '1. anlam cümlesi vurgulanır.',
        animationId: 'trans-1',
        learningPurpose: 'İlk cümleyi öğretmek.',
      },
      {
        id: 'c05-3',
        phrase: 'Sana inandım',
        visualAction: '2. anlam cümlesi açılır.',
        animationId: 'trans-2',
        learningPurpose: 'İkinci cümleyi öğretmek.',
      },
      {
        id: 'c05-4',
        phrase: 'Sana güvendim',
        visualAction: '3. anlam cümlesi açılır.',
        animationId: 'trans-3',
        learningPurpose: 'Üçüncü cümleyi öğretmek.',
      },
      {
        id: 'c05-5',
        phrase: 'Senin rızkınla orucumu açtım',
        visualAction: '4. anlam cümlesi açılır ve bütünlük kurulur.',
        animationId: 'trans-4',
        learningPurpose: 'Dördüncü cümleyi öğretmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: '4 adımlı Türkçe dua anlamı akış kartları.',
      cameraBehavior: 'Yukarıdan aşağıya akış takibi.',
    },
    typography: {
      headline: 'Duamız Ne Anlama Geliyor?',
      labels: [
        'Senin rızan için oruç tuttum',
        'Sana inandım',
        'Sana güvendim',
        'Senin rızkınla orucumu açtım',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '4 anlam cümlesinin bağlantı oklarıyla sırayla açılması',
      supportingAnimations: ['Vurgu bandı kayışı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'İlk cümle olan "Senin rızan için oruç tuttum" yakın plana alınır.',
    accessibilityNotes: ['Büyük punto ve sade renk ayrımı kullanılır.'],
  },
  {
    sceneId: 'intention-and-sincerity',
    title: "Allah'ın Rızasını Gözetmek",
    learningObjective: "Oruç ibadetinin Allah'ın rızasını kazanma niyetiyle yapıldığını anlamak.",
    archetype: 'before-after',
    narrationScript:
      "Duadaki 'Senin rızan için oruç tuttum' ifadesi, oruç ibadetini hangi amaçla yaptığımızı anlatır. Bir insan ibadetini başkalarına gösteriş yapmak için değil, Allah'ın rızasını kazanmak amacıyla yapmalıdır. Oruç tutarken önemli olan, yalnızca aç kalmak değil, bu ibadeti samimi bir niyetle yerine getirmektir.",
    narrationSegments: [
      {
        id: 's06-1',
        text: "Duadaki 'Senin rızan için oruç tuttum' ifadesi, oruç ibadetini hangi amaçla yaptığımızı anlatır.",
      },
      {
        id: 's06-2',
        text: "Bir insan ibadetini başkalarına gösteriş yapmak için değil, Allah'ın rızasını kazanmak amacıyla yapmalıdır.",
      },
      {
        id: 's06-3',
        text: 'Oruç tutarken önemli olan, yalnızca aç kalmak değil, bu ibadeti samimi bir niyetle yerine getirmektir.',
      },
    ],
    visualTransformation: {
      initialState: 'İftar öncesi sakin aile sofrası fotoğrafı ve dua cümlesi görünür.',
      action: 'Gösteriş gibi dış etkenler ekrandan çekilirken samimi niyet odağı belirginleşir.',
      finalState: 'Samimi niyet mesajı yüksek kontrastla öne çıkar.',
      physicalMovement: 'Dikkat dağıtıcı etiketlerin kenara çekilip kaybolması ve ana odağın merkeze oturması.',
      educationalMeaning: 'İbadette gösterişten uzak, samimi niyetin önemini kavratır.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'Senin rızan için oruç tuttum',
        visualAction: 'Dua ifadesi ve aile sofrası görünür.',
        animationId: 'sincerity-base',
        learningPurpose: 'Niyet cümlesini hatırlatmak.',
      },
      {
        id: 'c06-2',
        phrase: 'gösteriş yapmak için değil',
        visualAction: 'Dış etken rozetleri geri çekilerek elenir.',
        animationId: 'distractions-clear',
        learningPurpose: 'Gösterişten uzak durmayı göstermek.',
      },
      {
        id: 'c06-3',
        phrase: "Allah'ın rızasını kazanmak",
        visualAction: 'Ana görsel odak netleşir ve çerçeve vurgulanır.',
        animationId: 'rida-focus',
        learningPurpose: 'Asıl amacı vurgulamak.',
      },
      {
        id: 'c06-4',
        phrase: 'samimi bir niyetle',
        visualAction: 'Samimi niyet sonuç bandı açılır.',
        animationId: 'sincere-intention-badge',
        learningPurpose: 'Samimiyet kavramını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'aile-iftari.jpg ve niyet dönüşüm kartı.',
      cameraBehavior: 'Yavaş merkezleme ve odak daraltma.',
    },
    typography: {
      headline: "Allah'ın Rızasını Gözetmek",
      labels: ['Senin rızan için oruç tuttum', 'Samimi niyet'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Dış etkenlerin çekilip samimi niyet odağının netleşmesi',
      supportingAnimations: ['Çerçeve vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'İkinci dua ifadesi olan "Sana inandım" sahnesine geçilir.',
    accessibilityNotes: ['Metinler kısa ve nettir.'],
  },
  {
    sceneId: 'faith-concept',
    title: 'İman',
    learningObjective: 'İman kavramının iftar duasındaki anlamını kavramak.',
    archetype: 'macro-focus',
    narrationScript:
      "Duada geçen 'Sana inandım' sözü, Allah'a duyulan samimi inancı ifade eder. İman, Allah'ın varlığına ve birliğine gönülden inanmayı anlatır. Bu ifadeyle kişi, oruç ibadetini Allah'a olan inancının bir gereği olarak yerine getirdiğini dile getirir.",
    narrationSegments: [
      { id: 's07-1', text: "Duada geçen 'Sana inandım' sözü, Allah'a duyulan samimi inancı ifade eder." },
      { id: 's07-2', text: "İman, Allah'ın varlığına ve birliğine gönülden inanmayı anlatır." },
      {
        id: 's07-3',
        text: "Bu ifadeyle kişi, oruç ibadetini Allah'a olan inancının bir gereği olarak yerine getirdiğini dile getirir.",
      },
    ],
    visualTransformation: {
      initialState: 'Dua metnindeki "Sana inandım" ifadesi hat sanatı arka planıyla tam net görünür.',
      action: 'İfade merkeze doğru büyür ve "İman = Gönülden inanmak" tanımı açılır.',
      finalState: 'İman kavramı ve dua ifadesi bütünleşik görünür.',
      physicalMovement: 'Merkeze büyüme ve sıcak ışık halesi genişlemesi.',
      educationalMeaning: 'Oruç ibadetinin temelinde imanın yer aldığını gösterir.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'Sana inandım',
        visualAction: 'İlgili dua ifadesi merkeze doğru büyür.',
        animationId: 'faith-phrase-zoom',
        learningPurpose: 'Dua bölümünü vurgulamak.',
      },
      {
        id: 'c07-2',
        phrase: 'samimi inancı',
        visualAction: 'İman kavram başlığı belirir.',
        animationId: 'faith-title-reveal',
        learningPurpose: 'İman kelimesini tanıtmak.',
      },
      {
        id: 'c07-3',
        phrase: "Allah'ın varlığına ve birliğine",
        visualAction: 'İman = Gönülden inanmak tanımı açılır.',
        animationId: 'faith-definition-open',
        learningPurpose: 'İmanın tanımını netleştirmek.',
      },
      {
        id: 'c07-4',
        phrase: 'inancının bir gereği',
        visualAction: 'İbadet ve iman bağı tamamlanır.',
        animationId: 'faith-link-complete',
        learningPurpose: 'İnanç–ibadet ilişkisini kurmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'arapca-hat-sanati.jpg ve merkez İman kartı.',
      cameraBehavior: 'Yumuşak merkeze yaklaşma.',
    },
    typography: {
      headline: 'İman',
      labels: ['Sana inandım', 'İman = Gönülden inanmak'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'İfadenin merkeze doğru büyümesi ve tanım kartının açılması',
      supportingAnimations: ['Yumuşak ışık geçişi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Üçüncü ifade olan "Sana güvendim" sahnesine geçilir.',
    accessibilityNotes: ['Dikkat dağıtıcı süsleme kullanılmaz.'],
  },
  {
    sceneId: 'trust-and-tawakkul',
    title: 'Tevekkül',
    learningObjective: 'Tevekkül kavramını doğru anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      "Tevekkül, Allah'a güvenmek ve O'na dayanmaktır. Ancak tevekkül, hiçbir şey yapmadan sonucu beklemek değildir. Örneğin bir öğrenci sınavına hazırlanır, elinden gelen gayreti gösterir ve ardından Allah'a güvenir. İftar duasındaki 'Sana güvendim' ifadesi de Allah'a duyulan bu güveni anlatır.",
    narrationSegments: [
      { id: 's08-1', text: "Tevekkül, Allah'a güvenmek ve O'na dayanmaktır." },
      { id: 's08-2', text: 'Ancak tevekkül, hiçbir şey yapmadan sonucu beklemek değildir.' },
      {
        id: 's08-3',
        text: "Örneğin bir öğrenci sınavına hazırlanır, elinden gelen gayreti gösterir ve ardından Allah'a güvenir.",
      },
      {
        id: 's08-4',
        text: "İftar duasındaki 'Sana güvendim' ifadesi de Allah'a duyulan bu güveni anlatır.",
      },
    ],
    visualTransformation: {
      initialState: '"Sana güvendim" ifadesi ve Tevekkül tanımı görünür.',
      action:
        'Yanlış anlam elenir; öğrencinin sınava hazırlık süreci ile dua/güven aşaması "Gayret + Güven = Tevekkül" denkleminde birleşir.',
      finalState: 'Denklem ve dua ifadesi netleşir.',
      physicalMovement: 'İki aşamalı kartın birleşerek denkleme dönüşmesi.',
      educationalMeaning: 'Tevekkülün pasif bekleyiş değil, çaba sonrası güven olduğunu öğretir.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: "Allah'a güvenmek",
        visualAction: 'Tevekkül tanımı ve Sana güvendim ifadesi açılır.',
        animationId: 'tawakkul-open',
        learningPurpose: 'Tevekkülü tanımlamak.',
      },
      {
        id: 'c08-2',
        phrase: 'hiçbir şey yapmadan',
        visualAction: 'Pasif bekleyiş yanılgısı kırmızı çarpıyla elenir.',
        animationId: 'misconception-cross',
        learningPurpose: 'Yanlış tevekkül anlayışını düzeltmek.',
      },
      {
        id: 'c08-3',
        phrase: 'sınavına hazırlanır',
        visualAction: 'Öğrencinin sınıf/çalışma görseli açılır.',
        animationId: 'student-effort-reveal',
        learningPurpose: 'Öğrenci dünyasından somut örnek vermek.',
      },
      {
        id: 'c08-4',
        phrase: 'elinden gelen gayreti gösterir',
        visualAction: 'Gayret + Güven = Tevekkül denklemi kurulur.',
        animationId: 'tawakkul-equation',
        learningPurpose: 'Çaba ve güven dengesini göstermek.',
      },
      {
        id: 'c08-5',
        phrase: 'Sana güvendim',
        visualAction: 'Dua ifadesi yeniden vurgulanır.',
        animationId: 'tawakkul-return',
        learningPurpose: 'Kavramı duaya bağlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'okul-sinif.jpg ve Gayret + Güven = Tevekkül dönüşüm şeması.',
      cameraBehavior: 'Adımlar arası odak kaydırma.',
    },
    typography: {
      headline: 'Tevekkül',
      labels: ['Sana güvendim', 'Gayret + Güven = Tevekkül'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Yanlış anlayışın elenip Gayret + Güven denkleminin birleşmesi',
      supportingAnimations: ['Okul görseli açılımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'Rızık kavramı sahnesine geçilir.',
    accessibilityNotes: ['Renk körlüğü için hem simge hem metin kullanılır.'],
  },
  {
    sceneId: 'rizq-concept',
    title: 'Rızık Nedir?',
    learningObjective: 'Rızık kavramının anlamını kavramak.',
    archetype: 'data-visualization',
    narrationScript:
      "Rızık, Allah'ın insanlara verdiği nimetleri ifade eder. İftar soframızdaki ekmek de bir nimettir. İçtiğimiz su da bir nimettir. Yediğimiz hurma ve diğer yiyecekler de Allah'ın bize sunduğu rızıklardandır. Duadaki 'Senin rızkınla orucumu açtım' ifadesi, bu nimetlerin Allah tarafından verildiğini hatırlatır.",
    narrationSegments: [
      { id: 's09-1', text: "Rızık, Allah'ın insanlara verdiği nimetleri ifade eder." },
      { id: 's09-2', text: 'İftar soframızdaki ekmek de bir nimettir.' },
      { id: 's09-3', text: 'İçtiğimiz su da bir nimettir.' },
      {
        id: 's09-4',
        text: "Yediğimiz hurma ve diğer yiyecekler de Allah'ın bize sunduğu rızıklardandır.",
      },
      {
        id: 's09-5',
        text: "Duadaki 'Senin rızkınla orucumu açtım' ifadesi, bu nimetlerin Allah tarafından verildiğini hatırlatır.",
      },
    ],
    visualTransformation: {
      initialState: 'Rızık başlığı ve ilk nimet odağı görünür.',
      action: 'Ekmek, su, hurma ve diğer yiyecek fotoğrafları seslendirme sırasıyla açılarak sofra bütünlüğüne bağlanır.',
      finalState: 'Dört nimet kartı ve "Rızık = Allah\'ın verdiği nimetler" özeti tamamlanır.',
      physicalMovement: '4 gerçek nimet fotoğrafının sırayla ortaya çıkışı ve merkez bağlantı çizgisi.',
      educationalMeaning: 'Rızkın günlük sofradaki somut karşılıklarını gösterir.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'Rızık',
        visualAction: 'Rızık kavram başlığı açılır.',
        animationId: 'rizq-title',
        learningPurpose: 'Kavramı tanıtmak.',
      },
      {
        id: 'c09-2',
        phrase: 'ekmek de bir nimettir',
        visualAction: 'Ekmek fotoğrafı odaklanır.',
        animationId: 'rizq-bread',
        learningPurpose: 'Ekmek nimetini göstermek.',
      },
      {
        id: 'c09-3',
        phrase: 'su da bir nimettir',
        visualAction: 'Su bardağı fotoğrafı açılır.',
        animationId: 'rizq-water',
        learningPurpose: 'Su nimetini göstermek.',
      },
      {
        id: 'c09-4',
        phrase: 'hurma ve diğer yiyecekler',
        visualAction: 'Hurma ve nimetler fotoğrafları sırayla açılır.',
        animationId: 'rizq-dates-food',
        learningPurpose: 'Diğer nimetleri tamamlamak.',
      },
      {
        id: 'c09-5',
        phrase: 'Allah tarafından verildiğini',
        visualAction: 'Alt özet bandı belirginleşir.',
        animationId: 'rizq-summary',
        learningPurpose: 'Nimetlerin kaynağını hatırlatmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'ekmek.jpg, su-bardagi.jpg, hurma-ve-su.jpg, nimetler.jpg.',
      cameraBehavior: 'Karttan karta sırayla odaklanma.',
    },
    typography: {
      headline: 'Rızık Nedir?',
      labels: ['Ekmek', 'Su', 'Hurma', 'Rızık = Allah’ın verdiği nimetler'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: '4 nimet fotoğrafının ses sırasıyla kademeli açılımı',
      supportingAnimations: ['Bağlantı çizgisi ilerlemesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Nimetlerden şükür kavramına geçilir.',
    accessibilityNotes: ['Her kartta kendi gerçek fotoğrafı yer alır.'],
  },
  {
    sceneId: 'gratitude-concept',
    title: 'Şükür',
    learningObjective: 'Şükür kavramını günlük yaşamla ilişkilendirmek.',
    archetype: 'process-flow',
    narrationScript:
      "Şükür, sahip olduğumuz nimetler için Allah'a teşekkür etmek ve bu nimetlerin değerini bilmektir. Yalnızca soframızdaki yiyecekler için değil, sağlığımız için de şükretmeliyiz. Ailemizin huzuru da önemli bir nimettir. Güvenli bir ortamda yaşayabilmek de şükretmemiz gereken nimetler arasındadır. İftar duası, bize sahip olduklarımızın kıymetini hatırlatır.",
    narrationSegments: [
      {
        id: 's10-1',
        text: "Şükür, sahip olduğumuz nimetler için Allah'a teşekkür etmek ve bu nimetlerin değerini bilmektir.",
      },
      {
        id: 's10-2',
        text: 'Yalnızca soframızdaki yiyecekler için değil, sağlığımız için de şükretmeliyiz.',
      },
      { id: 's10-3', text: 'Ailemizin huzuru da önemli bir nimettir.' },
      {
        id: 's10-4',
        text: 'Güvenli bir ortamda yaşayabilmek de şükretmemiz gereken nimetler arasındadır.',
      },
      { id: 's10-5', text: 'İftar duası, bize sahip olduklarımızın kıymetini hatırlatır.' },
    ],
    visualTransformation: {
      initialState: 'Şükür kavram başlığı ve ilk odak görünür.',
      action: 'Sağlık, aile huzuru ve güvenli yaşam ortamı fotoğrafları sırayla açılarak bir araya gelir.',
      finalState: 'Üç yaşam nimeti ve "Şükür = Nimetlerin değerini bilmek" mesajı bütünleşir.',
      physicalMovement: 'Sofradan genişleyip 3 yaşam nimeti kartının sırayla bağlanması.',
      educationalMeaning: 'Şükrün yalnızca yiyeceklerle sınırlı olmadığını öğretir.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'Şükür',
        visualAction: 'Şükür kavram başlığı açılır.',
        animationId: 'gratitude-title',
        learningPurpose: 'Kavramı başlatmak.',
      },
      {
        id: 'c10-2',
        phrase: 'sağlığımız için',
        visualAction: 'Sağlıklı yaşam görseli açılır.',
        animationId: 'gratitude-health',
        learningPurpose: 'Sağlık nimetini göstermek.',
      },
      {
        id: 'c10-3',
        phrase: 'Ailemizin huzuru',
        visualAction: 'Aile fotoğrafı açılır.',
        animationId: 'gratitude-family',
        learningPurpose: 'Aile nimetini göstermek.',
      },
      {
        id: 'c10-4',
        phrase: 'Güvenli bir ortamda',
        visualAction: 'Güvenli okul/yaşam ortamı görseli açılır.',
        animationId: 'gratitude-safe',
        learningPurpose: 'Güvenli ortamı vurgulamak.',
      },
      {
        id: 'c10-5',
        phrase: 'kıymetini hatırlatır',
        visualAction: 'Sonuç bandı üç kartı birleştirir.',
        animationId: 'gratitude-summary',
        learningPurpose: 'Şükür bilincini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'ogrenci-arkadaslik.jpg, aile-iftari.jpg, okul-sinif.jpg.',
      cameraBehavior: 'Genişleyen akış kadrajı.',
    },
    typography: {
      headline: 'Şükür',
      labels: ['Sağlık', 'Aile Huzuru', 'Güvenli Ortam', 'Şükür = Nimetlerin değerini bilmek'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '3 yaşam nimeti fotoğrafının sırayla bağlanıp özetlenmesi',
      supportingAnimations: ['Alt sonuç bandı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Manevi anlam sahnesine geçilir.',
    accessibilityNotes: ['Her kartta gerçek ve uyumlu fotoğraf bulunur.'],
  },
  {
    sceneId: 'spiritual-meaning',
    title: 'İftarın Manevi Anlamı',
    learningObjective: 'Dua etmenin sabır, farkındalık ve manevi huzurla ilişkisini anlamak.',
    archetype: 'before-after',
    narrationScript:
      "Gün boyunca sabrettikten sonra iftar vakti gelir. İnsan bu anda çok acıkmış olabilir. Ancak dua etmek için kısa bir süre ayırmak, sabrını ve sahip olduğu nimetlerin farkında olmasını sağlar. İnsan, hemen yemeğe başlamak yerine Allah'a yönelir ve içtenlikle şükreder. Bu davranış, kişiye manevi huzur ve tatmin kazandırabilir.",
    narrationSegments: [
      { id: 's11-1', text: 'Gün boyunca sabrettikten sonra iftar vakti gelir.' },
      { id: 's11-2', text: 'İnsan bu anda çok acıkmış olabilir.' },
      {
        id: 's11-3',
        text: 'Ancak dua etmek için kısa bir süre ayırmak, sabrını ve sahip olduğu nimetlerin farkında olmasını sağlar.',
      },
      {
        id: 's11-4',
        text: "İnsan, hemen yemeğe başlamak yerine Allah'a yönelir ve içtenlikle şükreder.",
      },
      { id: 's11-5', text: 'Bu davranış, kişiye manevi huzur ve tatmin kazandırabilir.' },
    ],
    visualTransformation: {
      initialState: 'İftar öncesi bekleyişi temsil eden hurma ve su fotoğrafı tam net görünür.',
      action: 'Sabır – Dua – Şükür üçlü adımı ilerleyerek sakin iftar sofrası kapanışına dönüşür.',
      finalState: 'Sabır – Dua – Şükür dengesi ve manevi huzur vurgusu oturur.',
      physicalMovement: 'Yakın plandan geniş iftar sofrasına clip-path geçişi ve adım ilerlemesi.',
      educationalMeaning: 'İftar öncesi kısa dua duraksamasının manevi huzur sağladığını gösterir.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'Gün boyunca sabrettikten sonra',
        visualAction: 'İftar öncesi bekleme adımı vurgulanır.',
        animationId: 'spiritual-wait',
        learningPurpose: 'Sabır sürecini göstermek.',
      },
      {
        id: 'c11-2',
        phrase: 'çok acıkmış olabilir',
        visualAction: 'Hurma ve su yakın plana gelir.',
        animationId: 'spiritual-food-zoom',
        learningPurpose: 'İftar anındaki isteği hissettirmek.',
      },
      {
        id: 'c11-3',
        phrase: 'kısa bir süre ayırmak',
        visualAction: 'Dua adımı açılır ve duraksama vurgulanır.',
        animationId: 'spiritual-pause-pray',
        learningPurpose: 'Dua için durmayı göstermek.',
      },
      {
        id: 'c11-4',
        phrase: 'içtenlikle şükreder',
        visualAction: 'İftar sofrası tam kadrajla açılır.',
        animationId: 'spiritual-table-reveal',
        learningPurpose: 'Şükürle iftarı göstermek.',
      },
      {
        id: 'c11-5',
        phrase: 'manevi huzur',
        visualAction: 'Sabır – Dua – Şükür sonuç bandı tamamlanır.',
        animationId: 'spiritual-peace',
        learningPurpose: 'Manevi huzur sonucunu özetlemek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'hurma-ve-su.jpg ve iftar-sofrasi.jpg.',
      cameraBehavior: 'Yakın plandan sakin açılma.',
    },
    typography: {
      headline: 'İftarın Manevi Anlamı',
      labels: ['Sabır', 'Dua', 'Şükür', 'Sabır – Dua – Şükür'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'Sabır-Dua-Şükür adımları eşliğinde yakın plandan sofraya açılım',
      supportingAnimations: ['Yumuşak odak geçişi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Önemli bir ayrıntı soru sahnesine geçilir.',
    accessibilityNotes: ['Sakin, abartısız görsel geçişler kullanılır.'],
  },
  {
    sceneId: 'important-distinction',
    title: 'Önemli Bir Ayrıntı',
    learningObjective: 'İftar duasının anlamından yanlış bir dinî hüküm çıkarılmasını önlemek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Şimdi önemli bir ayrıntıya dikkat edelim. Bu duadan Ramazan orucunun farz olduğu hükmü çıkarılabilir mi? Biraz düşün. İftar duasında Allah'a olan inanç, güven ve şükür ifade edilir. Ancak bu duadan Ramazan orucunun farz olduğu hükmü çıkarılamaz. Duanın asıl mesajı, orucun Allah'ın rızası gözetilerek tutulduğunu ve verilen nimetler için şükredildiğini anlatmaktır.",
    narrationSegments: [
      { id: 's12-1', text: 'Şimdi önemli bir ayrıntıya dikkat edelim.' },
      { id: 's12-2', text: 'Bu duadan Ramazan orucunun farz olduğu hükmü çıkarılabilir mi?' },
      { id: 's12-3', text: 'Biraz düşün.', pauseAfterSec: 4 },
      {
        id: 's12-4',
        text: "İftar duasında Allah'a olan inanç, güven ve şükür ifade edilir. Ancak bu duadan Ramazan orucunun farz olduğu hükmü çıkarılamaz.",
      },
      {
        id: 's12-5',
        text: "Duanın asıl mesajı, orucun Allah'ın rızası gözetilerek tutulduğunu ve verilen nimetler için şükredildiğini anlatmaktır.",
      },
    ],
    visualTransformation: {
      initialState: 'Ekranda "Senin rızan için oruç tuttum" ifadesi ve soru kartı görünür.',
      action: '4 saniyelik düşünme sayacı çalışır; süre bitiminde yanlış çıkarım reddedilir ve doğru açıklama açılır.',
      finalState: '"Önemli: Dua, farz hükmünü açıklamaz." sonucu netleşir.',
      physicalMovement: 'Düşünme sayacı ilerlemesi ve sonrasında açıklama kartının açılması.',
      educationalMeaning: 'Metinden çıkarılabilecek ve çıkarılamayacak hükümleri ayırt ettirir.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'önemli bir ayrıntıya',
        visualAction: 'Dikkat başlığı ve dua ifadesi açılır.',
        animationId: 'distinction-open',
        learningPurpose: 'Kritik ayrıma dikkat çekmek.',
      },
      {
        id: 'c12-2',
        phrase: 'Biraz düşün',
        visualAction: 'Düşünme süresi geri sayımı başlar.',
        animationId: 'distinction-timer',
        learningPurpose: 'Öğrenciye düşünme zamanı tanımak.',
      },
      {
        id: 'c12-3',
        phrase: 'çıkarılamaz',
        visualAction: 'Yanlış çıkarım reddedilir ve doğru açıklama açılır.',
        animationId: 'distinction-answer',
        learningPurpose: 'Yanlış hükmü önlemek.',
      },
      {
        id: 'c12-4',
        phrase: 'Duanın asıl mesajı',
        visualAction: 'Niyet ve şükür özeti vurgulanır.',
        animationId: 'distinction-summary',
        learningPurpose: 'Asıl mesajı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Soru kartı, ThinkTimerPill ve açıklama kartı.',
      cameraBehavior: 'Sabit yüksek kontrastlı inceleme kadrajı.',
    },
    typography: {
      headline: 'Önemli Bir Ayrıntı',
      labels: ['Senin rızan için oruç tuttum', 'Önemli: Dua, farz hükmünü açıklamaz.'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Geri sayım sonrası doğru açıklamanın açılması',
      supportingAnimations: ['Vurgu işareti animasyonu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'Günlük hayatta şükür sahnesine geçilir.',
    accessibilityNotes: ['Cevap düşünme süresi bitmeden asla açılmaz.'],
  },
  {
    sceneId: 'daily-life-gratitude',
    title: 'Hayatımızdaki Nimetler',
    learningObjective: 'İftar duasının anlamını kendi yaşamıyla ilişkilendirmek.',
    archetype: 'data-visualization',
    narrationScript:
      "Şimdi kendine bir soru sor. 'Senin rızkınla orucumu açtım' dediğimizde yalnızca soframızdaki yiyecekleri mi düşünmeliyiz? Elbette hayır. Sağlığımız da bir nimettir. Ailemizin huzuru da bir nimettir. Okulda öğrenme imkânına sahip olmak ve arkadaşlarımızla güzel zaman geçirmek de hayatımızdaki nimetlerdendir. Bu nedenle şükür, günlük hayatımızın her anında hatırlamamız gereken bir davranıştır.",
    narrationSegments: [
      { id: 's13-1', text: 'Şimdi kendine bir soru sor.' },
      {
        id: 's13-2',
        text: "'Senin rızkınla orucumu açtım' dediğimizde yalnızca soframızdaki yiyecekleri mi düşünmeliyiz?",
      },
      { id: 's13-3', text: 'Elbette hayır.' },
      { id: 's13-4', text: 'Sağlığımız da bir nimettir.' },
      { id: 's13-5', text: 'Ailemizin huzuru da bir nimettir.' },
      {
        id: 's13-6',
        text: 'Okulda öğrenme imkânına sahip olmak ve arkadaşlarımızla güzel zaman geçirmek de hayatımızdaki nimetlerdendir.',
      },
      {
        id: 's13-7',
        text: 'Bu nedenle şükür, günlük hayatımızın her anında hatırlamamız gereken bir davranıştır.',
      },
    ],
    visualTransformation: {
      initialState: 'Soru ve iftar sofrası referansı tam net görünür.',
      action: 'Sağlık, aile huzuru ve okul/arkadaşlık fotoğrafları seslendirme sırasıyla açılır.',
      finalState: '"Şükür, hayatın her alanında." sonucu tüm yaşam alanlarını birleştirir.',
      physicalMovement: 'Sofra referansından 3 günlük yaşam alanına kademeli genişleme.',
      educationalMeaning: '6. sınıf öğrencisinin kendi hayatındaki nimetleri fark etmesini sağlar.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'kendine bir soru sor',
        visualAction: 'Yönlendirici soru bandı açılır.',
        animationId: 'daily-question',
        learningPurpose: 'Düşünmeyi başlatmak.',
      },
      {
        id: 'c13-2',
        phrase: 'Elbette hayır',
        visualAction: 'Sofra odağı günlük yaşam alanlarına genişler.',
        animationId: 'daily-expand',
        learningPurpose: 'Geniş bakış açısı kazandırmak.',
      },
      {
        id: 'c13-3',
        phrase: 'Sağlığımız da bir nimettir',
        visualAction: 'Sağlıklı yaşam fotoğrafı açılır.',
        animationId: 'daily-health',
        learningPurpose: 'Sağlık nimetini göstermek.',
      },
      {
        id: 'c13-4',
        phrase: 'Ailemizin huzuru',
        visualAction: 'Aile fotoğrafı açılır.',
        animationId: 'daily-family',
        learningPurpose: 'Aile nimetini göstermek.',
      },
      {
        id: 'c13-5',
        phrase: 'Okulda öğrenme imkânına',
        visualAction: 'Okul ve sınıf fotoğrafı açılır.',
        animationId: 'daily-school',
        learningPurpose: 'Okul ve arkadaşlık nimetini göstermek.',
      },
      {
        id: 'c13-6',
        phrase: 'hatırlamamız gereken bir davranıştır',
        visualAction: 'Şükür, hayatın her alanında sonucu belirir.',
        animationId: 'daily-summary',
        learningPurpose: 'Günlük yaşam bağını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'ogrenci-arkadaslik.jpg, aile-iftari.jpg, okul-sinif.jpg.',
      cameraBehavior: 'Kademeli kart açılımı.',
    },
    typography: {
      headline: 'Hayatımızdaki Nimetler',
      labels: ['Sağlık', 'Aile', 'Okul ve Arkadaşlık', 'Şükür, hayatın her alanında.'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '3 günlük yaşam nimetinin ses sırasıyla açılması',
      supportingAnimations: ['Üst soru bandı geçişi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Beş temel mesaj özet sahnesine geçilir.',
    accessibilityNotes: ['Tüm kartlarda kendi gerçek fotoğrafları yer alır.'],
  },
  {
    sceneId: 'concept-summary',
    title: 'İftar Duasını Hatırlayalım',
    learningObjective: 'Öğrenilen temel kavramları doğru bir sentez içinde birleştirmek.',
    archetype: 'process-flow',
    narrationScript:
      'Şimdi öğrendiklerimizi kısaca hatırlayalım. Senin rızan için oruç tuttum ifadesi, samimi niyeti anlatır. Sana inandım sözü, imanı ifade eder. Sana güvendim ifadesi, tevekkülü anlatır. Senin rızkınla orucumu açtım sözü, Allah’ın verdiği nimetleri hatırlatır. Bu nimetlerin değerini bilmek ise şükürdür. İşte iftar duası, bu önemli anlamları bir araya getirir.',
    narrationSegments: [
      { id: 's14-1', text: 'Şimdi öğrendiklerimizi kısaca hatırlayalım.' },
      { id: 's14-2', text: 'Senin rızan için oruç tuttum ifadesi, samimi niyeti anlatır.' },
      { id: 's14-3', text: 'Sana inandım sözü, imanı ifade eder.' },
      { id: 's14-4', text: 'Sana güvendim ifadesi, tevekkülü anlatır.' },
      {
        id: 's14-5',
        text: 'Senin rızkınla orucumu açtım sözü, Allah’ın verdiği nimetleri hatırlatır.',
      },
      { id: 's14-6', text: 'Bu nimetlerin değerini bilmek ise şükürdür.' },
      { id: 's14-7', text: 'İşte iftar duası, bu önemli anlamları bir araya getirir.' },
    ],
    visualTransformation: {
      initialState: 'Niyet kavramının ilk halkası ve dua referansı görünür.',
      action: 'Niyet, İman, Tevekkül, Rızık ve Şükür kavramları sırayla açılarak tek bir bütünleşik akışta birleşir.',
      finalState: 'Beş temel kavram eksiksiz bir sentez olarak ekranda yer alır.',
      physicalMovement: '5 kavram basamağının bağlantı çizgisiyle sırayla açılıp merkezde birleşmesi.',
      educationalMeaning: 'Duanın tüm mesajlarını tek bir zihinsel şemada toplar.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'samimi niyeti anlatır',
        visualAction: '1. kavram: Niyet açılır.',
        animationId: 'sum-niyyah',
        learningPurpose: 'Niyeti hatırlatmak.',
      },
      {
        id: 'c14-2',
        phrase: 'imanı ifade eder',
        visualAction: '2. kavram: İman açılır.',
        animationId: 'sum-iman',
        learningPurpose: 'İmanı hatırlatmak.',
      },
      {
        id: 'c14-3',
        phrase: 'tevekkülü anlatır',
        visualAction: '3. kavram: Tevekkül açılır.',
        animationId: 'sum-tawakkul',
        learningPurpose: 'Tevekkülü hatırlatmak.',
      },
      {
        id: 'c14-4',
        phrase: 'verdiği nimetleri',
        visualAction: '4. kavram: Rızık açılır.',
        animationId: 'sum-rizq',
        learningPurpose: 'Rızkı hatırlatmak.',
      },
      {
        id: 'c14-5',
        phrase: 'şükürdür',
        visualAction: '5. kavram: Şükür açılır.',
        animationId: 'sum-shukr',
        learningPurpose: 'Şükrü hatırlatmak.',
      },
      {
        id: 'c14-6',
        phrase: 'bir araya getirir',
        visualAction: 'Tüm kavramlar bütünleşik çerçevede birleşir.',
        animationId: 'sum-unify',
        learningPurpose: 'Bütüncül özeti tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: '5 adımlı kavram sentez diyagramı.',
      cameraBehavior: 'Soldan sağa akış takibi.',
    },
    typography: {
      headline: 'İftar Duasını Hatırlayalım',
      labels: ['Niyet', 'İman', 'Tevekkül', 'Rızık', 'Şükür'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: '5 kavramın ses sırasıyla akış çizgisi üzerinde açılması',
      supportingAnimations: ['Merkez bütünleşme vurgusu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Kontrol sorusu 1 sahnesine geçilir.',
    accessibilityNotes: ['Her kavram tek seferde değil, ses sırasıyla açılır.'],
  },
  {
    sceneId: 'knowledge-check-one',
    title: 'Kendini Dene',
    learningObjective: 'İftar duasındaki kavramların anlamını kontrol etmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Şimdi öğrendiklerini kontrol edelim. İftar duasında geçen 'Sana güvendim' ifadesi hangi kavramı anlatır? A şıkkı Şükür, B şıkkı Tevekkül, C şıkkı Rızık, D şıkkı İman. Biraz düşün. Doğru cevap B şıkkı, tevekkül. Çünkü tevekkül, Allah'a güvenmek ve O'na dayanmaktır.",
    narrationSegments: [
      { id: 's15-1', text: 'Şimdi öğrendiklerini kontrol edelim.' },
      {
        id: 's15-2',
        text: "İftar duasında geçen 'Sana güvendim' ifadesi hangi kavramı anlatır?",
      },
      { id: 's15-3', text: 'A şıkkı Şükür, B şıkkı Tevekkül, C şıkkı Rızık, D şıkkı İman.' },
      { id: 's15-4', text: 'Biraz düşün.', pauseAfterSec: 4 },
      { id: 's15-5', text: 'Doğru cevap B şıkkı, tevekkül.' },
      { id: 's15-6', text: "Çünkü tevekkül, Allah'a güvenmek ve O'na dayanmaktır." },
    ],
    visualTransformation: {
      initialState: 'Soru metni ve A-B-C-D seçenekleri temiz bir düzende görünür.',
      action: '4 saniyelik düşünme sayacı işler; süre dolduktan sonra B seçeneği doğru cevap olarak vurgulanır ve açıklama açılır.',
      finalState: 'B) Tevekkül doğru cevap olarak belirginleşir.',
      physicalMovement: 'Seçeneklerin sırayla aydınlanması, geri sayım ve doğru seçeneğin vurgulanması.',
      educationalMeaning: 'Kavram bilgisini ölçer ve anında geri bildirim verir.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'Sana güvendim',
        visualAction: 'Soru alanı ve ifade vurgulanır.',
        animationId: 'q1-open',
        learningPurpose: 'Soruyu sunmak.',
      },
      {
        id: 'c15-2',
        phrase: 'Biraz düşün',
        visualAction: '4 saniyelik düşünme sayacı başlar.',
        animationId: 'q1-timer',
        learningPurpose: 'Düşünme süresi tanımak.',
      },
      {
        id: 'c15-3',
        phrase: 'Doğru cevap B şıkkı',
        visualAction: 'B) Tevekkül seçeneği onaylanır ve açıklama açılır.',
        animationId: 'q1-answer',
        learningPurpose: 'Doğru cevabı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Soru kartı, 4 seçenek ve ThinkTimerPill.',
      cameraBehavior: 'Sabit net sınav arayüzü.',
    },
    typography: {
      headline: 'Kendini Dene',
      labels: ['A) Şükür', 'B) Tevekkül', 'C) Rızık', 'D) İman'],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'Geri sayım sonrası B seçeneğinin onaylanması',
      supportingAnimations: ['Açıklama kutusu açılımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'Son kontrol sorusu ve kapanış sahnesine geçilir.',
    accessibilityNotes: ['Doğru cevap 4 saniyelik bekleme bitmeden asla gösterilmez.'],
  },
  {
    sceneId: 'knowledge-check-two',
    title: 'Öğrendiklerini Yorumla',
    learningObjective: 'Öğrencinin iftar duasının mesajını günlük yaşamına aktarabilmesi.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Son bir sorumuz var. Bir insanın iftar öncesinde dua edip şükretmesi günlük yaşamında hangi davranışı geliştirmesine yardımcı olabilir? A şıkkı sahip olduğu nimetleri önemsememeye, B şıkkı yalnızca kendi ihtiyaçlarını düşünmeye, C şıkkı nimetlerin değerini bilmeye ve insanlara karşı daha duyarlı olmaya, D şıkkı başkalarının sahip olduklarını kıskanmaya. Biraz düşün. Doğru cevap C seçeneği. Çünkü şükretmek, sahip olduğumuz nimetlerin değerini bilmemize ve çevremizdeki insanlara karşı daha duyarlı olmamıza yardımcı olur. Unutma, iftar duası bize iman etmeyi, Allah'a güvenmeyi ve nimetler için şükretmeyi hatırlatır.",
    narrationSegments: [
      { id: 's16-1', text: 'Son bir sorumuz var.' },
      {
        id: 's16-2',
        text: 'Bir insanın iftar öncesinde dua edip şükretmesi günlük yaşamında hangi davranışı geliştirmesine yardımcı olabilir?',
      },
      {
        id: 's16-3',
        text: 'A şıkkı sahip olduğu nimetleri önemsememeye, B şıkkı yalnızca kendi ihtiyaçlarını düşünmeye, C şıkkı nimetlerin değerini bilmeye ve insanlara karşı daha duyarlı olmaya, D şıkkı başkalarının sahip olduklarını kıskanmaya.',
      },
      { id: 's16-4', text: 'Biraz düşün.', pauseAfterSec: 5 },
      { id: 's16-5', text: 'Doğru cevap C seçeneği.' },
      {
        id: 's16-6',
        text: 'Çünkü şükretmek, sahip olduğumuz nimetlerin değerini bilmemize ve çevremizdeki insanlara karşı daha duyarlı olmamıza yardımcı olur.',
      },
      {
        id: 's16-7',
        text: "Unutma, iftar duası bize iman etmeyi, Allah'a güvenmeyi ve nimetler için şükretmeyi hatırlatır.",
      },
    ],
    visualTransformation: {
      initialState: 'Soru metni ve dört seçenek sade, okunaklı biçimde görünür.',
      action:
        '5 saniyelik düşünme sayacının ardından C seçeneği onaylanır; nimet ve dayanışma görselleriyle birlikte iftar sofrası kapanışına geçilir.',
      finalState: 'İftar sofrası üzerinde "İftar Duası: İman, Tevekkül ve Şükür" ve Ders Takip rozeti görünür.',
      physicalMovement: 'Seçenek onayı, görsel kapanış kartına yumuşak geçiş ve kamera uzaklaşması.',
      educationalMeaning: 'Öğrenilen değerleri günlük yaşam duyarlılığıyla birleştirerek dersi tamamlar.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'Son bir sorumuz var',
        visualAction: 'Soru alanı açılır.',
        animationId: 'q2-open',
        learningPurpose: 'Son soruyu sunmak.',
      },
      {
        id: 'c16-2',
        phrase: 'Biraz düşün',
        visualAction: '5 saniyelik düşünme süresi başlar.',
        animationId: 'q2-timer',
        learningPurpose: 'Düşünme zamanı tanımak.',
      },
      {
        id: 'c16-3',
        phrase: 'Doğru cevap C seçeneği',
        visualAction: 'C seçeneği vurgulanır.',
        animationId: 'q2-answer',
        learningPurpose: 'Doğru cevabı göstermek.',
      },
      {
        id: 'c16-4',
        phrase: 'daha duyarlı olmamıza',
        visualAction: 'Öğrenci dayanışma ve nimet görseli belirir.',
        animationId: 'q2-empathy-visual',
        learningPurpose: 'Duyarlılığı somutlaştırmak.',
      },
      {
        id: 'c16-5',
        phrase: 'nimetler için şükretmeyi',
        visualAction: 'İftar sofrası kapanışına dönüş yapılır ve Ders Takip rozeti belirir.',
        animationId: 'q2-closing',
        learningPurpose: 'Dersi kalıcı mesajla kapatmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Soru kartı, ogrenci-arkadaslik.jpg, iftar-sofrasi.jpg ve kapanış rozeti.',
      cameraBehavior: 'Soru odağından kapanış sofrasına pull-back.',
    },
    typography: {
      headline: 'Öğrendiklerini Yorumla',
      labels: ['İman – Güven – Şükür', 'İftar Duası: İman, Tevekkül ve Şükür'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Geri sayım sonrası cevap onayı ve iftar sofrası kapanış geçişi',
      supportingAnimations: ['Kamera pull-back'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: { sfx: ['tick', 'correct', 'soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Ders sonu.',
    accessibilityNotes: ['Cevap 5 saniyelik düşünme süresi bitmeden açılmaz.'],
  },
];

const SCENE_OVERRIDES: Record<
  string,
  {
    subtitle: string;
    phase: PreviewSceneDefinition['phase'];
    curriculumOutcome: string;
    badgeLabel: string;
    transition: PreviewSceneDefinition['transition'];
  }
> = {
  'iftar-opening': {
    subtitle: 'Tam suyu içecekken neden önce dua ediyoruz?',
    phase: 'merak-uyandirma',
    curriculumOutcome: 'DKAB.6.2.4',
    badgeLabel: '01 • İftar Vakti',
    transition: 'crossfade',
  },
  'iftar-prayer-definition': {
    subtitle: 'Orucu açarken yapılan dua',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '02 • Tanım',
    transition: 'slide-left',
  },
  'iftar-sunnah': {
    subtitle: 'Ramazan → İftar vakti → Dua',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '03 • Sünnet',
    transition: 'crossfade',
  },
  'iftar-arabic-recitation': {
    subtitle: 'Bölümler hâlinde Arapça okunuş',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '04 • Okunuş',
    transition: 'slide-left',
  },
  'iftar-prayer-translation': {
    subtitle: 'Dört bölümde Türkçe anlam',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '05 • Türkçe Anlam',
    transition: 'crossfade',
  },
  'intention-and-sincerity': {
    subtitle: 'Gösteriş değil, samimi niyet',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '06 • Samimi Niyet',
    transition: 'slide-left',
  },
  'faith-concept': {
    subtitle: 'Allah’ın varlığına ve birliğine gönülden inanmak',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '07 • İman',
    transition: 'crossfade',
  },
  'trust-and-tawakkul': {
    subtitle: 'Gayret + Güven = Tevekkül',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '08 • Tevekkül',
    transition: 'slide-left',
  },
  'rizq-concept': {
    subtitle: 'Allah’ın insanlara verdiği nimetler',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '09 • Rızık',
    transition: 'crossfade',
  },
  'gratitude-concept': {
    subtitle: 'Nimetlerin değerini bilmek',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '10 • Şükür',
    transition: 'slide-left',
  },
  'spiritual-meaning': {
    subtitle: 'Sabır – Dua – Şükür',
    phase: 'derinlestirme',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '11 • Manevi Huzur',
    transition: 'crossfade',
  },
  'important-distinction': {
    subtitle: 'Dua, farz hükmünü açıklamaz',
    phase: 'yanilgi-giderme',
    curriculumOutcome: 'DKAB.6.2.4.c',
    badgeLabel: '12 • Önemli Ayrıntı',
    transition: 'slide-left',
  },
  'daily-life-gratitude': {
    subtitle: 'Şükür, hayatın her alanında',
    phase: 'uygulama',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '13 • Günlük Hayat',
    transition: 'crossfade',
  },
  'concept-summary': {
    subtitle: 'Duanın beş temel mesajı',
    phase: 'butuncul-ozet',
    curriculumOutcome: 'DKAB.6.2.4.c',
    badgeLabel: '14 • Özet',
    transition: 'slide-left',
  },
  'knowledge-check-one': {
    subtitle: 'Kavramları anlama sorusu',
    phase: 'degerlendirme',
    curriculumOutcome: 'DKAB.6.2.4.a',
    badgeLabel: '15 • Kontrol 1',
    transition: 'crossfade',
  },
  'knowledge-check-two': {
    subtitle: 'Öğrendiklerini yorumla ve kapat',
    phase: 'kapanis',
    curriculumOutcome: 'DKAB.6.2.4.b',
    badgeLabel: '16 • Kontrol 2 & Kapanış',
    transition: 'crossfade',
  },
};

const scenes: PreviewSceneDefinition[] = IFTAR_DUASI_PLANS.map((plan, index) => {
  const ov = SCENE_OVERRIDES[plan.sceneId];
  return {
    id: plan.sceneId,
    order: index + 1,
    title: plan.title,
    subtitle: ov.subtitle,
    learningObjective: plan.learningObjective,
    curriculumOutcome: ov.curriculumOutcome,
    phase: ov.phase,
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition: ov.transition,
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action} ${plan.visualTransformation.finalState}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
      { id: `${plan.sceneId}-motion`, label: plan.motionDesign.primaryAnimation, role: 'process' },
    ],
    animations: plan.cueBeats.map((beat, bIdx) => ({
      id: beat.animationId,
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

export const birDuaOgreniyorumIftarDuasiProject: PreviewLessonProject = {
  id: 'preview-bir-dua-ogreniyorum-iftar-duasi',
  slug: IFTAR_DUASI_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Ramazan ve Oruç',
  topicTitle: 'Bir Dua Öğreniyorum: İftar Duası',
  sourceRoute: IFTAR_DUASI_TOPIC_ROUTE,
  outcomes: [
    'DKAB.6.2.4 — İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme (a: okur, b: hayatı için anlamlı hâle getirir, c: anlamını değiştirmeden özetler).',
  ],
  chapters: [
    {
      id: 'bolum-1-iftar-ve-dua-okunusu',
      title: '1. İftar Duası ve Okunuşu',
      subtitle: 'İftar vakti, sünnet, Arapça okunuş ve Türkçe anlam',
      sceneIds: [
        'iftar-opening',
        'iftar-prayer-definition',
        'iftar-sunnah',
        'iftar-arabic-recitation',
        'iftar-prayer-translation',
      ],
    },
    {
      id: 'bolum-2-temel-kavramlar',
      title: '2. Duadaki Temel Kavramlar',
      subtitle: 'Samimi niyet, iman, tevekkül, rızık ve şükür',
      sceneIds: [
        'intention-and-sincerity',
        'faith-concept',
        'trust-and-tawakkul',
        'rizq-concept',
        'gratitude-concept',
        'spiritual-meaning',
      ],
    },
    {
      id: 'bolum-3-yorum-ozet-ve-kontrol',
      title: '3. Ayrıntı, Günlük Hayat ve Değerlendirme',
      subtitle: 'Farz hükmü ayrımı, günlük hayat, özet ve sorular',
      sceneIds: [
        'important-distinction',
        'daily-life-gratitude',
        'concept-summary',
        'knowledge-check-one',
        'knowledge-check-two',
      ],
    },
  ],
  scenes,
};
