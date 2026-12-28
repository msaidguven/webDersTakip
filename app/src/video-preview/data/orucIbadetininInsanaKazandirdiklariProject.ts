import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const ORUC_IBADETI_SLUG = 'oruc-ibadetinin-insana-kazandirdiklari';

export const ORUC_IBADETI_TOPIC_ROUTE =
  '/6-sinif/din-kulturu-ve-ahlak-bilgisi/ramazan-ve-oruc/oruc-ibadetinin-insana-kazandirdiklari';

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

export const ORUC_IBADETI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-acilis-bir-gunluk-aclik',
    title: 'Bir Günlük Açlık Bize Ne Öğretir?',
    learningObjective:
      'Öğrencide merak uyandırmak ve orucun yalnızca aç kalmaktan ibaret olmadığını fark ettirmek.',
    archetype: 'before-after',
    narrationScript:
      'Bir gün boyunca en çok istediğin şeyi beklediğini düşün. Peki bu bekleyiş sana sadece sabretmeyi mi öğretir? Yoksa insanları, sahip olduğun nimetleri ve kendini daha iyi tanımanı da sağlar mı?',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir gün boyunca en çok istediğin şeyi beklediğini düşün.',
      },
      {
        id: 's01-2',
        text: 'Peki bu bekleyiş sana sadece sabretmeyi mi öğretir?',
      },
      {
        id: 's01-3',
        text: 'Yoksa insanları, sahip olduğun nimetleri ve kendini daha iyi tanımanı da sağlar mı?',
      },
    ],
    visualTransformation: {
      initialState:
        'Gerçekçi iftar sofrasında bir bardak su ve hurma görülür; ilk kare yüksek kontrastlı ve doludur.',
      action:
        'Kamera su bardağına sinematik biçimde yaklaşır; su yüzeyindeki yansıma açılırken gün boyunca paylaşılmayı bekleyen gerçek iftar sofrası belirir ve başlık bandı sahneye oturur.',
      finalState:
        'Oruç İbadetinin İnsana Kazandırdıkları başlığı sahnenin görsel bütünlüğü içinde netleşir ve kamera genişleyerek sonraki sahneye bağlanır.',
      physicalMovement:
        'Su bardağına slow push-in, yansıma maskesi açılımı, başlık bandı girişi ve genişleme geçişi.',
      educationalMeaning:
        'Orucun yalnızca aç kalmak değil; sabır, empati, şükür ve öz farkındalık kazandıran bütüncül bir ibadet olduğunu sezdirir.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'beklediğini düşün',
        visualAction: 'Kamera su bardağı ve hurma kadrajına yumuşakça yaklaşır.',
        animationId: 'water-glass-push-in',
        learningPurpose: 'Bekleyiş ve merak duygusunu görselleştirmek.',
      },
      {
        id: 'c01-2',
        phrase: 'sadece sabretmeyi mi',
        visualAction: 'Su yansımasından paylaşılmayı bekleyen iftar sofrası ortaya çıkar.',
        animationId: 'reflection-reveal',
        learningPurpose: 'Bekleyişin ardındaki anlamı sezdirmek.',
      },
      {
        id: 'c01-3',
        phrase: 'kendini daha iyi tanımanı',
        visualAction: 'Başlık bandı belirir ve kamera genişleyerek sonraki sahneye hazırlanır.',
        animationId: 'title-band-pullback',
        learningPurpose: 'Ana konu başlığını ve kazanım çerçevesini netleştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal) sıcak krem-altın stüdyo çerçevesi.',
      primaryVisual: 'iftar-hurma-su.jpg ve temiz-iftar-sofrasi.jpg katmanlı geçişi.',
      secondaryVisual: 'Lower-third başlık bandı: Oruç İbadetinin İnsana Kazandırdıkları.',
      cameraBehavior: 'Su bardağına push-in, ardından genişleyerek pull-back.',
    },
    typography: {
      headline: 'Oruç İbadetinin İnsana Kazandırdıkları',
      labels: ['6. Sınıf', 'DKAB', '14. Hafta'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Su bardağı yansıması üzerinden iftar sofrası açılımı',
      supportingAnimations: ['Kamera push-in', 'Başlık bandı kayışı', 'Pull-back'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Genişleyen iftar sofrası kadrajı sahne 2’deki çoklu sofralara bağlanır.',
    accessibilityNotes: ['Açık zemin üzerinde yüksek kontrastlı koyu metin ve alt başlık güvenlik boşluğu korunur.'],
  },
  {
    sceneId: 'scene-02-toplumsal-dayanisma',
    title: 'Oruç ve Toplumsal Dayanışma',
    learningObjective:
      'Orucun bireysel ibadet olmasının yanında toplumsal ilişkileri de güçlendirdiğini kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Oruç, yalnızca kişinin kendisiyle ilgili bir ibadet değildir. Ramazan ayında insanlar birbirlerine daha fazla destek olur. İftar sofraları paylaşılır, ihtiyaç sahipleri gözetilir ve insanlar arasındaki sevgi bağları güçlenir. Böylece toplumda yardımlaşma ve dayanışma gelişir.',
    narrationSegments: [
      {
        id: 's02-1',
        text: 'Oruç, yalnızca kişinin kendisiyle ilgili bir ibadet değildir.',
      },
      {
        id: 's02-2',
        text: 'Ramazan ayında insanlar birbirlerine daha fazla destek olur.',
      },
      {
        id: 's02-3',
        text: 'İftar sofraları paylaşılır, ihtiyaç sahipleri gözetilir ve insanlar arasındaki sevgi bağları güçlenir.',
      },
      {
        id: 's02-4',
        text: 'Böylece toplumda yardımlaşma ve dayanışma gelişir.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde tek bir iftar sofrası fotoğrafı yer alır.',
      action:
        'Kamera geri çekildikçe çevrede farklı paylaşım ve toplu iftar sofraları belirir; aralarında altın-turkuaz bağlantı hatları çizilerek tek bir toplumsal ağa dönüşür.',
      finalState: 'Birden çok sofranın tek bir toplumsal dayanışma bütününü oluşturduğu görülür.',
      physicalMovement: 'Kameranın geri çekilmesi (pull-back), çevre sofraların yerleşimi ve bağlantı yaylarının çizimi.',
      educationalMeaning: 'Bireysel ibadetin toplumsal bütünleşmeye nasıl dönüştüğünü uzamsal olarak gösterir.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'bir ibadet değildir',
        visualAction: 'Tekil iftar sofrası kadrajı geri çekilmeye başlar.',
        animationId: 'single-table-pullback',
        learningPurpose: 'Bireysellikten toplumsallığa geçişi göstermek.',
      },
      {
        id: 'c02-2',
        phrase: 'daha fazla destek olur',
        visualAction: 'Çevredeki diğer iftar ve komşu sofraları belirir.',
        animationId: 'community-tables-reveal',
        learningPurpose: 'Paylaşımın yaygınlığını göstermek.',
      },
      {
        id: 'c02-3',
        phrase: 'sevgi bağları güçlenir',
        visualAction: 'Sofralar arasında bağlantı yayları ve ışık düğümleri çizilir.',
        animationId: 'solidarity-links-draw',
        learningPurpose: 'Toplumsal bağların güçlenmesini somutlaştırmak.',
      },
      {
        id: 'c02-4',
        phrase: 'yardımlaşma ve dayanışma gelişir',
        visualAction: 'Tüm sofralar tek bir toplumsal dayanışma halkasında birleşir.',
        animationId: 'community-network-complete',
        learningPurpose: 'Ana kavramı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'temiz-iftar-sofrasi.jpg, toplu-iftar-alani.jpg, toplu-iftar-alani.jpg.',
      secondaryVisual: 'SVG bağlantı yayları.',
      cameraBehavior: 'Merkezden geniş plana pull-back.',
    },
    typography: {
      headline: 'Toplumsal dayanışma',
      labels: ['Toplumsal dayanışma'],
      estimatedWordCount: 6,
    },
    motionDesign: {
      primaryAnimation: 'Tek sofradan çoklu toplumsal ağa uzamsal dönüşüm',
      supportingAnimations: ['Kamera pull-back', 'SVG bağlantı çizimi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Bağlantı çizgileri sahne 3’teki paylaşım akışına dönüşür.',
    accessibilityNotes: ['Fotoğraflar min-h-0 overflow-hidden ve net alt etiketlerle sunulur.'],
  },
  {
    sceneId: 'scene-03-iftar-fitre-sadaka',
    title: 'İftar, Fitre ve Sadaka',
    learningObjective:
      'İftar davetleri, fitre ve sadakaların toplumsal yardımlaşmaya katkısını açıklamak.',
    archetype: 'process-flow',
    narrationScript:
      'Ramazan ayında insanlar komşularını iftara davet eder, ihtiyaç sahiplerine fitre ve sadaka verir. Bu davranışlar yalnızca maddi yardım değildir. Aynı zamanda insanlar arasında sevgi, güven ve kardeşlik bağlarını güçlendirir. Paylaşmak, toplumdaki yardımlaşma duygusunu artırır.',
    narrationSegments: [
      {
        id: 's03-1',
        text: 'Ramazan ayında insanlar komşularını iftara davet eder, ihtiyaç sahiplerine fitre ve sadaka verir.',
      },
      {
        id: 's03-2',
        text: 'Bu davranışlar yalnızca maddi yardım değildir.',
      },
      {
        id: 's03-3',
        text: 'Aynı zamanda insanlar arasında sevgi, güven ve kardeşlik bağlarını güçlendirir.',
      },
      {
        id: 's03-4',
        text: 'Paylaşmak, toplumdaki yardımlaşma duygusunu artırır.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda gerçek iftar ve komşu paylaşımı fotoğrafı görülür.',
      action:
        'Hareketli yönlendirme akış çizgisi bir tabağı diğer sofraya taşır; ardından gıda kolileri ihtiyaç sahiplerine ulaştırılır ve üç kavram akış üzerinde birleşir.',
      finalState: 'İftar, fitre ve sadakanın kesintisiz bir paylaşım döngüsü oluşturduğu görülür.',
      physicalMovement: 'Akış çizgilerinin çizimi, hareketli paket/tabak düğümü ve üç aşamalı süreç ilerleyişi.',
      educationalMeaning: 'Yardımlaşmanın yalnızca maddi değil, güven ve kardeşlik üreten bir süreç olduğunu gösterir.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'iftara davet eder',
        visualAction: 'Soldaki iftar fotoğrafından komşu sofrasına akış çizgisi uzanır.',
        animationId: 'iftar-flow-start',
        learningPurpose: 'İftar davetini paylaşım adımı olarak göstermek.',
      },
      {
        id: 'c03-2',
        phrase: 'fitre ve sadaka verir',
        visualAction: 'Orta ve sağ aşamada gıda ve erzak kolisi fotoğrafları akışa bağlanır.',
        animationId: 'fitre-sadaka-flow',
        learningPurpose: 'Fitre ve sadakanın somut karşılığını göstermek.',
      },
      {
        id: 'c03-3',
        phrase: 'sevgi, güven ve kardeşlik',
        visualAction: 'Üç aşamayı birleştiren süreklilik halkası parlar.',
        animationId: 'trust-brotherhood-arc',
        learningPurpose: 'Manevi ve toplumsal etkiyi vurgulamak.',
      },
      {
        id: 'c03-4',
        phrase: 'yardımlaşma duygusunu artırır',
        visualAction: 'Akış döngüsü tamamlanır.',
        animationId: 'process-cycle-complete',
        learningPurpose: 'Sürekliliği pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'komsu-paylasimi.jpg, gida-yardimi-kolisi.jpg, ramazan-erzak-kolisi.jpg.',
      secondaryVisual: 'Hareketli yönlendirme akış çizgileri.',
      cameraBehavior: 'Soldan sağa yatay akış takibi.',
    },
    typography: {
      headline: 'İftar • Fitre • Sadaka',
      labels: ['İftar', 'Fitre', 'Sadaka'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Fotoğraflar arası hareketli yönlendirme akışı',
      supportingAnimations: ['Düğüm transferi', 'Süreklilik yayı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Paylaşım akışı sahne 4’teki iki ayrı görsel alana bağlanır.',
    accessibilityNotes: ['Tüm fotoğraflar sabit yükseklikte ve taşmasız yerleştirilir.'],
  },
  {
    sceneId: 'scene-04-empati-ac-olani-anlamak',
    title: 'Empati: Aç Olanı Anlamak',
    learningObjective:
      'Açlık tecrübesinin ihtiyaç sahiplerini anlamaya nasıl katkı sağladığını açıklamak.',
    archetype: 'before-after',
    narrationScript:
      'Bir insan gün boyunca açlığı tecrübe ettiğinde, yemek bulmakta zorlanan insanların yaşadığı güçlüğü daha iyi anlayabilir. Bu anlayışa empati denir. Empati kuran kişi başkalarının ihtiyaçlarını fark eder. Böylece kibir ve bencillikten uzaklaşarak daha duyarlı davranmayı öğrenir.',
    narrationSegments: [
      {
        id: 's04-1',
        text: 'Bir insan gün boyunca açlığı tecrübe ettiğinde, yemek bulmakta zorlanan insanların yaşadığı güçlüğü daha iyi anlayabilir.',
      },
      {
        id: 's04-2',
        text: 'Bu anlayışa empati denir.',
      },
      {
        id: 's04-3',
        text: 'Empati kuran kişi başkalarının ihtiyaçlarını fark eder.',
      },
      {
        id: 's04-4',
        text: 'Böylece kibir ve bencillikten uzaklaşarak daha duyarlı davranmayı öğrenir.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda dolu iftar sofrası, sağda boş yemek tabağı ayrı iki alan olarak durur.',
      action:
        'Kamera iki alanı birbirine yaklaştırır; ortadaki boşluk kapanarak ortak bir paylaşım sofrasında birleşir ve empati kavramı belirir.',
      finalState: 'Ortak paylaşım sofrası ve Empati = Kendini başkasının yerine koymak ilkesi yerleşir.',
      physicalMovement: 'İki panelin yatay yakınlaşması, boş tabağın paylaşım sofrasına dönüşümü.',
      educationalMeaning: 'Açlık deneyiminin bencillikten duyarlılığa geçişi nasıl sağladığını somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'yaşadığı güçlüğü daha iyi anlayabilir',
        visualAction: 'Dolu sofra ve boş tabak panelleri birbirine doğru kaymaya başlar.',
        animationId: 'panels-converge',
        learningPurpose: 'İki durum arasındaki bağı kurmak.',
      },
      {
        id: 'c04-2',
        phrase: 'empati denir',
        visualAction: 'İki alan merkezde ortak paylaşım sofrasında birleşir.',
        animationId: 'shared-table-merge',
        learningPurpose: 'Empati kavramını görsel birleşmeyle tanımlamak.',
      },
      {
        id: 'c04-3',
        phrase: 'ihtiyaçlarını fark eder',
        visualAction: 'Ortak sofra vurgusu güçlenir.',
        animationId: 'empathy-highlight',
        learningPurpose: 'Farkındalığı vurgulamak.',
      },
      {
        id: 'c04-4',
        phrase: 'daha duyarlı davranmayı öğrenir',
        visualAction: 'Empati tanım bandı netleşir.',
        animationId: 'empathy-badge-final',
        learningPurpose: 'Davranışsal sonucu özetlemek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'temiz-iftar-sofrasi.jpg, boş tabak vektör/HTML modeli, toplu-iftar-alani.jpg.',
      secondaryVisual: 'Birleşme köprüsü.',
      cameraBehavior: 'İki uçtan merkeze odaklanma.',
    },
    typography: {
      headline: 'Empati = Kendini başkasının yerine koymak',
      labels: ['Empati'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Ayrık iki alanın ortak paylaşım sofrasında birleşmesi',
      supportingAnimations: ['Yatay kayma', 'Tabak dönüşümü'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-impact'], ambientMusic: false },
    transitionToNextScene: 'Birleşen mahalle sofrası sahne 5’teki düşünme etkinliğine geçer.',
    accessibilityNotes: ['Boş ve dolu alanlar net etiketli ve yüksek kontrastlıdır.'],
  },
  {
    sceneId: 'scene-05-dusun-gunluk-hayatta-dayanisma',
    title: 'Düşün: Günlük Hayatta Dayanışma',
    learningObjective: 'Öğrencinin günlük yaşamdan dayanışma örneği üretmesini sağlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi düşünelim. Çevrenizde Ramazan ayında insanların birbirine destek olmak için yaptığı hangi davranışları görüyorsunuz? Bir örnek bulmak için birkaç saniye düşün. Örneğin komşuların birbirini iftar sofralarına davet etmesi veya ihtiyaç sahibi ailelere erzak kolileri ve fitre ulaştırılması dayanışmaya güzel birer örnektir.',
    narrationSegments: [
      {
        id: 's05-1',
        text: 'Şimdi düşünelim. Çevrenizde Ramazan ayında insanların birbirine destek olmak için yaptığı hangi davranışları görüyorsunuz?',
      },
      {
        id: 's05-2',
        text: 'Bir örnek bulmak için birkaç saniye düşün.',
        pauseAfterSec: 4,
      },
      {
        id: 's05-3',
        text: 'Örneğin komşuların birbirini iftar sofralarına davet etmesi veya ihtiyaç sahibi ailelere erzak kolileri ve fitre ulaştırılması dayanışmaya güzel birer örnektir.',
      },
    ],
    visualTransformation: {
      initialState: 'Gerçek mahalle iftarı fotoğrafı üzerinde hafif hareketli vurgu alanı görülür.',
      action:
        '4 saniyelik düşünme sayacı işlerken cevap gizli kalır; süre dolup cevap anlatımı başladığında iki somut örnek gerçek fotoğraflarıyla açılır.',
      finalState: 'İki günlük hayat dayanışma örneği ayrı gerçek fotoğraf ve kısa açıklamayla görünür.',
      physicalMovement: 'Vurgu taraması, geri sayım çubuğu ve süre bitiminde çift örnek açılımı.',
      educationalMeaning: 'Öğrencinin kendi gözlemlerini hatırlayıp somut örneklerle karşılaştırmasını sağlar.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'birkaç saniye düşün',
        visualAction: '4 saniyelik düşünme sayacı etkinleşir, örnekler henüz gizlidir.',
        animationId: 'think-timer-start',
        learningPurpose: 'Aktif düşünme süresi tanımak.',
      },
      {
        id: 'c05-2',
        phrase: 'Örneğin komşuların birbirini',
        visualAction: 'İlk örnek (komşuları iftara davet etmek) gerçek fotoğrafla açılır.',
        animationId: 'example-1-reveal',
        learningPurpose: 'İlk somut örneği göstermek.',
      },
      {
        id: 'c05-3',
        phrase: 'erzak kolileri ve fitre',
        visualAction: 'İkinci örnek (erzak kolileri ve fitre) gerçek fotoğrafla açılır.',
        animationId: 'example-2-reveal',
        learningPurpose: 'İkinci somut örneği göstermek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'toplu-iftar-alani.jpg, komsu-paylasimi.jpg, ramazan-erzak-kolisi.jpg.',
      secondaryVisual: 'ThinkTimer geri sayım bileşeni.',
      cameraBehavior: 'Soru alanından çift örnek düzenine geçiş.',
    },
    typography: {
      headline: 'Senin çevrende hangi dayanışma örnekleri var?',
      labels: ['Komşuyu İftara Davet', 'Erzak Kolisi ve Fitre'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Geri sayım sonrası çift gerçek fotoğraf örneği açılımı',
      supportingAnimations: ['Vurgu alanı hareketi', 'Sayaç ilerlemesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 29,
    },
    soundDesign: { sfx: ['tick', 'correct'], ambientMusic: false },
    transitionToNextScene: 'Toplumsal alandan bireysel irade ve iç dünyaya geçiş yapılır.',
    accessibilityNotes: ['ThinkTimer açıklama metninin en az 48px altında, altyazı alanının üzerinde yer alır.'],
  },
  {
    sceneId: 'scene-06-ahlaki-gelisim-ve-irade',
    title: 'Ahlaki Gelişim ve İrade',
    learningObjective:
      'Orucun insanın isteklerini kontrol etmesine ve iradesini geliştirmesine katkısını açıklamak.',
    archetype: 'macro-focus',
    narrationScript:
      'Oruç tutan insan, gün boyunca yeme ve içme gibi temel isteklerini belirli bir süre sınırlar. İsteklerini hemen yerine getirmek yerine beklemeyi öğrenir. Bu süreçte iradesini eğitir. Kendi davranışlarını kontrol edebilme becerisi kazanır. İşte buna öz denetim denir.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Oruç tutan insan, gün boyunca yeme ve içme gibi temel isteklerini belirli bir süre sınırlar.',
      },
      {
        id: 's06-2',
        text: 'İsteklerini hemen yerine getirmek yerine beklemeyi öğrenir.',
      },
      {
        id: 's06-3',
        text: 'Bu süreçte iradesini eğitir. Kendi davranışlarını kontrol edebilme becerisi kazanır.',
      },
      {
        id: 's06-4',
        text: 'İşte buna öz denetim denir.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir bardak su ve hurma yakın planda görülür.',
      action:
        'Zaman göstergesi ilerlerken bekleme hareketi ölçülü bir irade kontrol mekanizmasına (denge kadranına) dönüşür.',
      finalState: 'Öz denetim = Kendini kontrol edebilmek kavramı vurgulanır.',
      physicalMovement: 'Yakın plan fotoğraf odağı, zaman göstergesinin dönüşü ve kontrol kadranının kilitlenmesi.',
      educationalMeaning: 'Orucun içsel kontrol ve irade eğitimindeki rolünü somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'temel isteklerini belirli bir süre sınırlar',
        visualAction: 'Hurma ve su yakın planı üzerinde zaman göstergesi ilerlemeye başlar.',
        animationId: 'macro-focus-water-dates',
        learningPurpose: 'Sınırlama ve bekleme fikrini göstermek.',
      },
      {
        id: 'c06-2',
        phrase: 'beklemeyi öğrenir',
        visualAction: 'Zaman göstergesi irade kontrol mekanizmasına bağlanır.',
        animationId: 'wait-indicator-advance',
        learningPurpose: 'Bekleme sürecini canlandırmak.',
      },
      {
        id: 'c06-3',
        phrase: 'davranışlarını kontrol edebilme',
        visualAction: 'Kontrol mekanizması dengeli konuma geçer.',
        animationId: 'willpower-dial-lock',
        learningPurpose: 'İrade kontrolünü somutlaştırmak.',
      },
      {
        id: 'c06-4',
        phrase: 'öz denetim denir',
        visualAction: 'Öz denetim kavram bandı vurgulanır.',
        animationId: 'self-control-reveal',
        learningPurpose: 'Kavram adını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'iftar-hurma-su.jpg yakın plan + SVG irade kontrol mekanizması.',
      secondaryVisual: 'Zaman göstergesi.',
      cameraBehavior: 'Yakın plan makro odaktan mekanizma görünümüne geçiş.',
    },
    typography: {
      headline: 'Öz denetim = Kendini kontrol edebilmek',
      labels: ['Öz denetim'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Zaman göstergesinin irade kontrol mekanizmasına dönüşümü',
      supportingAnimations: ['Makro kadraj kayması', 'Kadran kilitlenmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 24,
    },
    soundDesign: { sfx: ['tick', 'subtle-chime'], ambientMusic: false },
    transitionToNextScene: 'Zaman göstergesi sahne 7’deki zaman çizelgesine dönüşür.',
    accessibilityNotes: ['Kadran üzerindeki tüm etiketler minimum 18px boyutundadır.'],
  },
  {
    sceneId: 'scene-07-sabir-ve-istekleri-ertelemek',
    title: 'Sabır ve İstekleri Ertelemek',
    learningObjective:
      'İstekleri ertelemenin sabır ve zihinsel disiplinle ilişkisini kavratmak.',
    archetype: 'data-visualization',
    narrationScript:
      'Sabır, istediğimiz bir şey hemen gerçekleşmediğinde bekleyebilme gücüdür. Oruç tutarken insan, yeme ve içme isteğini belirli bir vakte kadar erteler. Bu bekleyiş, iradesini güçlendirerek sabırlı davranma becerisini geliştirir.',
    narrationSegments: [
      {
        id: 's07-1',
        text: 'Sabır, istediğimiz bir şey hemen gerçekleşmediğinde bekleyebilme gücüdür.',
      },
      {
        id: 's07-2',
        text: 'Oruç tutarken insan, yeme ve içme isteğini belirli bir vakte kadar erteler.',
      },
      {
        id: 's07-3',
        text: 'Bu bekleyiş, iradesini güçlendirerek sabırlı davranma becerisini geliştirir.',
      },
    ],
    visualTransformation: {
      initialState: 'İstek, bekleme ve vakit noktalarını gösteren hareketli bir zaman çizelgesi belirir.',
      action:
        'Zaman göstergesi çizelge boyunca ilerlerken irade gücü eğrisi yükselir ve istek ile bekleme arasındaki ilişki grafikte çizilir.',
      finalState: 'Sabır = İstekleri gerektiğinde erteleyebilmek ilkesi grafik tepe noktasıyla birleşir.',
      physicalMovement: 'Zaman çizelgesi çizimi, gösterge imlecinin ilerleyişi ve irade eğrisinin çizilmesi.',
      educationalMeaning: 'Sabrın pasif bir bekleyiş değil, iradeyi güçlendiren aktif bir süreç olduğunu gösterir.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'bekleyebilme gücüdür',
        visualAction: 'Zaman çizelgesi ve başlangıç istek noktası çizilir.',
        animationId: 'timeline-axis-draw',
        learningPurpose: 'Bekleme sürecinin başlangıcını kurmak.',
      },
      {
        id: 'c07-2',
        phrase: 'belirli bir vakte kadar erteler',
        visualAction: 'Zaman göstergesi erteleme aralığı boyunca ilerler.',
        animationId: 'delay-marker-travel',
        learningPurpose: 'Erteleme aralığını görselleştirmek.',
      },
      {
        id: 'c07-3',
        phrase: 'iradesini güçlendirerek',
        visualAction: 'İrade ve zihinsel disiplin eğrisi yukarı doğru çizilir.',
        animationId: 'willpower-curve-grow',
        learningPurpose: 'Beklemenin iradeyi nasıl güçlendirdiğini göstermek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Canlı SVG zaman çizelgesi ve irade gelişim grafiği.',
      secondaryVisual: 'Sabır tanım rozeti.',
      cameraBehavior: 'Soldan sağa grafik çizim takibi.',
    },
    typography: {
      headline: 'Sabır = İstekleri gerektiğinde erteleyebilmek',
      labels: ['İstek Anı', 'Erteleme Süreci', 'Belirlenen Vakit', 'İrade Gücü'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizelgesi ve irade eğrisinin canlı çizimi',
      supportingAnimations: ['İmleç ilerleyişi', 'Tepe noktası vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Zaman çizgisi sahne 8’deki iki davranış akışına bölünür.',
    accessibilityNotes: ['Grafik çizgileri üzerinde metin çakışması yoktur.'],
  },
  {
    sceneId: 'scene-08-karsilastir-aninda-istek-kontrollu-bekleyis',
    title: 'Karşılaştır: Anında İstek ve Kontrollü Bekleyiş',
    learningObjective:
      'İstekleri anında karşılamakla ertelemek arasındaki farkı değerlendirmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Şimdi iki farklı davranışı karşılaştıralım. İlk durumda insan istediği şeyi hemen yapmak ister. İkinci durumda ise isteğini kontrol ederek uygun zamanı bekler. İstekleri sürekli anında karşılamak sabırsızlığa yol açabilir. İstekleri ertelemeyi öğrenmek ise güçlü bir irade ve zihinsel disiplin kazandırır.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Şimdi iki farklı davranışı karşılaştıralım. İlk durumda insan istediği şeyi hemen yapmak ister.',
      },
      {
        id: 's08-2',
        text: 'İkinci durumda ise isteğini kontrol ederek uygun zamanı bekler.',
        pauseAfterSec: 3,
      },
      {
        id: 's08-3',
        text: 'İstekleri sürekli anında karşılamak sabırsızlığa yol açabilir. İstekleri ertelemeyi öğrenmek ise güçlü bir irade ve zihinsel disiplin kazandırır.',
      },
    ],
    visualTransformation: {
      initialState: 'Ekran iki ayrı fiziksel davranış akış simülasyonuna bölünür.',
      action:
        'Üst/sol akışta istek doğrudan davranışa dönüşürken, alt/sağ akışta istek kontrol aşamasından geçip 3 saniyelik değerlendirme sonrasında dengeli davranışa ulaşır.',
      finalState: 'Sabırsızlık ile güçlü irade ve zihinsel disiplin farkı net olarak karşılaştırılır.',
      physicalMovement: 'İki paralel simülasyon hattında sinyal topunun hareketi, kontrol kapısı açılımı.',
      educationalMeaning: 'Karşılaştırmalı düşünme ile öz denetimin avantajını görünür kılar.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'hemen yapmak ister',
        visualAction: 'Birinci akışta sinyal doğrudan davranışa çarpar.',
        animationId: 'flow-instant-action',
        learningPurpose: 'Anında tepkiyi göstermek.',
      },
      {
        id: 'c08-2',
        phrase: 'uygun zamanı bekler',
        visualAction: 'İkinci akışta sinyal kontrol kapısında bekler, 3 sn düşünme sayacı işler.',
        animationId: 'flow-controlled-wait',
        learningPurpose: 'Kontrol ve düşünme aşamasını göstermek.',
      },
      {
        id: 'c08-3',
        phrase: 'sabırsızlığa yol açabilir',
        visualAction: 'Birinci akışın sonucu (Sabırsızlık) işaretlenir.',
        animationId: 'result-impatience',
        learningPurpose: 'Anında isteğin sonucunu belirtmek.',
      },
      {
        id: 'c08-4',
        phrase: 'zihinsel disiplin kazandırır',
        visualAction: 'İkinci akışın sonucu (Güçlü İrade ve Zihinsel Disiplin) dengeli biçimde vurgulanır.',
        animationId: 'result-discipline',
        learningPurpose: 'Kontrollü bekleyişin kazanımını öne çıkarmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Çift hatlı canlı davranış akış simülasyonu.',
      secondaryVisual: 'ThinkTimer (3 sn).',
      cameraBehavior: 'Sabit geniş karşılaştırma kadrajı.',
    },
    typography: {
      headline: 'Anında istek / Kontrollü bekleyiş',
      labels: ['Anında İstek', 'Kontrollü Bekleyiş', 'Sabırsızlık', 'Güçlü İrade'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'İki paralel fiziksel akış simülasyonu',
      supportingAnimations: ['Sinyal ilerleyişi', 'Kontrol kapısı açılımı', 'ThinkTimer'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['wrong', 'correct'], ambientMusic: false },
    transitionToNextScene: 'Dengeli davranış vurgusu sahne 9’daki nimet sofrasına geçer.',
    accessibilityNotes: ['Sonuçlar yalnızca pauseAfterSec (3 sn) tamamlandıktan sonra açılır.'],
  },
  {
    sceneId: 'scene-09-sukretmek-nimetlerin-degeri',
    title: 'Şükretmek ve Nimetlerin Değerini Bilmek',
    learningObjective:
      'Açlık tecrübesinin nimetlerin değerini anlamaya ve şükür duygusuna katkısını açıklamak.',
    archetype: 'macro-focus',
    narrationScript:
      'İnsan bazen her gün sahip olduğu nimetlerin değerini fark etmeyebilir. Oruç sırasında yaşanan açlık, yiyecek ve içeceklerin ne kadar kıymetli olduğunu hatırlatır. İnsan sahip oldukları için Allah’a şükretmeyi öğrenir. Nimetlerin değerini bilen kişi gereksiz harcamalardan ve israftan da kaçınır.',
    narrationSegments: [
      {
        id: 's09-1',
        text: 'İnsan bazen her gün sahip olduğu nimetlerin değerini fark etmeyebilir.',
      },
      {
        id: 's09-2',
        text: 'Oruç sırasında yaşanan açlık, yiyecek ve içeceklerin ne kadar kıymetli olduğunu hatırlatır.',
      },
      {
        id: 's09-3',
        text: 'İnsan sahip oldukları için Allah’a şükretmeyi öğrenir.',
      },
      {
        id: 's09-4',
        text: 'Nimetlerin değerini bilen kişi gereksiz harcamalardan ve israftan da kaçınır.',
      },
    ],
    visualTransformation: {
      initialState: 'Günlük bir yemek sofrasının yakın çekimi görünür.',
      action:
        'Ekmek, su ve hurma/meyve sırayla görsel odağa alınır; ardından sofra bütün olarak görünür ve israf yerine ölçülü paylaşım vurgulanır.',
      finalState: 'Şükür = Nimetlerin değerini bilmek ve israftan kaçınmak ilkesi yerleşir.',
      physicalMovement: 'Nesnelere sırayla makro odak geçişi (pan & zoom) ve ölçülü tüketim dengesi.',
      educationalMeaning: 'Şükrün yalnızca sözle değil, israftan kaçınmakla da gösterildiğini kavratır.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'kıymetli olduğunu hatırlatır',
        visualAction: 'Kadraj su ve hurma detayına yaklaşır.',
        animationId: 'focus-water-dates',
        learningPurpose: 'Temel nimetlerin kıymetini fark ettirmek.',
      },
      {
        id: 'c09-2',
        phrase: 'şükretmeyi öğrenir',
        visualAction: 'Kadraj ekmek ve sofra bütününe genişler.',
        animationId: 'focus-full-table',
        learningPurpose: 'Nimetlerin bütününü ve şükrü göstermek.',
      },
      {
        id: 'c09-3',
        phrase: 'israftan da kaçınır',
        visualAction: 'Ölçülü tüketim ve paylaşım dengesi göstergesi etkinleşir.',
        animationId: 'avoid-waste-balance',
        learningPurpose: 'İsraftan kaçınma bilincini vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'taze-meyve-sebze.jpg ve iftar-hurma-su.jpg.',
      secondaryVisual: 'Ölçülü tüketim denge barı.',
      cameraBehavior: 'Detay yakınlaşmadan çeşit çeşit meyve ve sebzelere pan & zoom-out.',
    },
    typography: {
      headline: 'Şükür = Nimetlerin değerini bilmek',
      labels: ['Su ve Hurma', 'Çeşit Çeşit Meyve ve Sebzeler', 'İsraftan Kaçınmak'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Sofra nimetlerine sıralı makro odak ve ölçülü tüketim dönüşümü',
      supportingAnimations: ['Kamera pan', 'Ölçülü tüketim dengesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Nimetlerin bedene katkısı sahne 10’daki beden sağlığına bağlanır.',
    accessibilityNotes: ['Fotoğraflar taşma olmadan kırpma kurallarına uygun yerleşir.'],
  },
  {
    sceneId: 'scene-10-beden-sagligi-ve-oruc',
    title: 'Beden Sağlığı ve Oruç',
    learningObjective: 'Konu anlatımında verilen bedensel faydaları tanımak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Oruç ibadetinin beden sağlığıyla ilgili faydaları da konu anlatımımızda ele alınmaktadır. Oruç süresince organların dinlenmesi, vücut hücrelerinin yenilenmesi, vücudun hastalıklara karşı direnç kazanması ve beslenme düzeninin sağlıklı bir yapıya kavuşması bu faydalar arasında sayılır.',
    narrationSegments: [
      {
        id: 's10-1',
        text: 'Oruç ibadetinin beden sağlığıyla ilgili faydaları da konu anlatımımızda ele alınmaktadır.',
      },
      {
        id: 's10-2',
        text: 'Oruç süresince organların dinlenmesi,',
      },
      {
        id: 's10-3',
        text: 'vücut hücrelerinin yenilenmesi, vücudun hastalıklara karşı direnç kazanması',
      },
      {
        id: 's10-4',
        text: 've beslenme düzeninin sağlıklı bir yapıya kavuşması bu faydalar arasında sayılır.',
      },
    ],
    visualTransformation: {
      initialState: 'Sade, bilimsel sindirim sistemi anatomik illüstrasyonu belirir.',
      action:
        'Kamera sindirim sisteminden hücre katmanına, ardından bağışıklık hücresi ve beslenme düzeni katmanına geçiş yapar; tüm veriler ders içeriği çerçevesinde sunulur.',
      finalState: 'Dört bedensel fayda başlığı vücut bütünlüğü üzerinde bir araya gelir.',
      physicalMovement: 'Anatomik katman geçişi, hücre yenilenme halkası ve bağışıklık kalkanı animasyonu.',
      educationalMeaning: 'Konu anlatımında yer alan dört bedensel faydayı bilimsel görsellerle düzenli biçimde aktarır.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'organların dinlenmesi',
        visualAction: 'Sindirim sistemi illüstrasyonu odaklanır ve dinlenme göstergesi belirir.',
        animationId: 'digestive-rest',
        learningPurpose: 'Organların dinlenmesi maddesini göstermek.',
      },
      {
        id: 'c10-2',
        phrase: 'vücut hücrelerinin yenilenmesi',
        visualAction: 'İnsan hücresi diyagramı katmanına geçiş yapılır.',
        animationId: 'cell-layer-focus',
        learningPurpose: 'Hücre yenilenmesi maddesini göstermek.',
      },
      {
        id: 'c10-3',
        phrase: 'hastalıklara karşı direnç kazanması',
        visualAction: 'Bağışıklık hücresi ve savunma katmanı öne çıkar.',
        animationId: 'immune-layer-focus',
        learningPurpose: 'Direnç kazanma maddesini göstermek.',
      },
      {
        id: 'c10-4',
        phrase: 'beslenme düzeninin sağlıklı',
        visualAction: 'Dört madde vücut bütünlüğü etrafında tamamlanır.',
        animationId: 'nutrition-balance-complete',
        learningPurpose: 'Beslenme düzeni maddesini tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (fen).',
      primaryVisual: 'sindirim-sistemi.svg, insan-hucresi.svg, bagisiklik-hucresi.svg, bagisiklik-sistemi.svg.',
      secondaryVisual: 'Türkçe bilimsel etiketler.',
      cameraBehavior: 'Sistem -> hücre -> bütünlük katman geçişi.',
    },
    typography: {
      headline: 'Bedensel faydalar',
      labels: [
        'Organların dinlenmesi',
        'Hücrelerin yenilenmesi',
        'Hastalıklara karşı direnç',
        'Sağlıklı beslenme düzeni',
      ],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Anatomik katmanlardan hücreye ve bağışıklık sistemine uzamsal geçiş',
      supportingAnimations: ['Katman kayması', 'Halka vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Beden sağlığı konusu sahne 11’deki Sıhhat Hadisi’ne bağlanır.',
    accessibilityNotes: ['Tıbbi tedavi iddiası olmadan ders içeriğindeki ifadeler birebir aktarılır.'],
  },
  {
    sceneId: 'scene-11-sihhat-hadisi',
    title: 'Sıhhat Hadisi',
    learningObjective:
      "Konu anlatımında yer verilen Hz. Peygamber'in sıhhat hadisi bilgisini tanımak.",
    archetype: 'before-after',
    narrationScript:
      'Konu anlatımımızda Hz. Peygamber’in oruç tutulmasıyla sıhhat bulunacağını bildiren bir hadis-i şerifine de yer verilmektedir. Bu bilgi, orucun beden sağlığıyla ilişkilendirilen yönünü anlamamıza yardımcı olur.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Konu anlatımımızda Hz. Peygamber’in oruç tutulmasıyla sıhhat bulunacağını bildiren bir hadis-i şerifine de yer verilmektedir.',
      },
      {
        id: 's11-2',
        text: 'Bu bilgi, orucun beden sağlığıyla ilişkilendirilen yönünü anlamamıza yardımcı olur.',
      },
    ],
    visualTransformation: {
      initialState: 'Zarif, sade bir kitap sayfası görünümü kapalı/açılış konumunda durur.',
      action:
        'Sayfa yumuşak bir 3D perspektifle açılır; uydurma Arapça metin olmadan ders anlatımındaki bilgi modern tipografiyle ekranda belirir.',
      finalState: 'Sıhhat Hadisi ile beden sağlığı ilişkisi netleşir.',
      physicalMovement: 'Kitap kapağı/sayfa açılma hareketi ve vurgu çizgisi.',
      educationalMeaning: 'Orucun sağlıkla ilişkisini hadis-i şerif bilgisiyle pekiştirir.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'sıhhat bulunacağını bildiren',
        visualAction: 'Kitap sayfası açılır ve sıhhat hadisi bilgisi belirir.',
        animationId: 'book-page-open',
        learningPurpose: 'Hadis bilgisini saygılı ve sade biçimde sunmak.',
      },
      {
        id: 'c11-2',
        phrase: 'beden sağlığıyla ilişkilendirilen',
        visualAction: 'Sağlık ve denge bağlantı çizgisi aydınlanır.',
        animationId: 'health-connection-highlight',
        learningPurpose: 'Sağlık ilişkisini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Zarif kitap sayfası HTML/CSS 3D açılımı.',
      secondaryVisual: 'Sıhhat ve sağlık bağlantı etiketi.',
      cameraBehavior: 'Sayfaya yumuşak yaklaşma.',
    },
    typography: {
      headline: 'Sıhhat Hadisi',
      labels: ['Oruç tutun, sıhhat bulun.', 'Beden Sağlığıyla İlişkisi'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Kitap sayfasının açılması ve bilginin ortaya çıkması',
      supportingAnimations: ['Altın vurgu çizgisi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Kitap sayfasından sahne 12’deki manevi arınma takvimine geçilir.',
    accessibilityNotes: ['Uydurma Arapça lafız veya sahte metin çubuğu kesinlikle kullanılmaz.'],
  },
  {
    sceneId: 'scene-12-manevi-arinma',
    title: 'Manevi Arınma',
    learningObjective:
      "Samimiyetle ve sevabı Allah'tan bekleyerek tutulan orucun manevi arınmayla ilişkisini açıklamak.",
    archetype: 'timeline-map',
    narrationScript:
      'Oruç yalnızca bedensel ve toplumsal kazanımlarla sınırlı değildir. Manevi açıdan da önemli bir yere sahiptir. İnanarak, samimiyetle ve sevabını Allah’tan bekleyerek tutulan Ramazan oruçları, kişinin geçmiş günahlarının bağışlanmasına vesile olur. Bu yönüyle oruç, insanın manevi hayatını da destekler.',
    narrationSegments: [
      {
        id: 's12-1',
        text: 'Oruç yalnızca bedensel ve toplumsal kazanımlarla sınırlı değildir. Manevi açıdan da önemli bir yere sahiptir.',
      },
      {
        id: 's12-2',
        text: 'İnanarak, samimiyetle ve sevabını Allah’tan bekleyerek tutulan Ramazan oruçları,',
      },
      {
        id: 's12-3',
        text: 'kişinin geçmiş günahlarının bağışlanmasına vesile olur. Bu yönüyle oruç, insanın manevi hayatını da destekler.',
      },
    ],
    visualTransformation: {
      initialState: 'Aydınlık, dingin bir ortamda Ramazan ayını temsil eden zaman takvimi görülür.',
      action:
        'Takvim günleri ilerlerken samimiyet ve niyet kavramları aydınlık bir ufuk ışığıyla belirir; mekanik puan/sayaç kullanılmaz.',
      finalState: 'Manevi arınma kavramı huzurlu bir görsel atmosfer içinde görünür.',
      physicalMovement: 'Takvim yapraklarının akışı, hilal/ışık ufuk geçişi.',
      educationalMeaning: 'Orucun samimiyet ve niyetle birleştiğinde manevi arınmaya vesile olduğunu saygılı biçimde anlatır.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'Manevi açıdan da önemli',
        visualAction: 'Ramazan zaman akışı takvimi belirir ve ilerlemeye başlar.',
        animationId: 'ramadan-calendar-start',
        learningPurpose: 'Manevi boyuta geçiş yapmak.',
      },
      {
        id: 'c12-2',
        phrase: 'samimiyetle ve sevabını',
        visualAction: 'Takvim akışı ilerlerken samimiyet ve içtenlik vurgulanır.',
        animationId: 'sincerity-glow',
        learningPurpose: 'Samimiyet ve niyet şartını öne çıkarmak.',
      },
      {
        id: 'c12-3',
        phrase: 'bağışlanmasına vesile olur',
        visualAction: 'Aydınlık ve dingin atmosferde Manevi arınma kavramı netleşir.',
        animationId: 'spiritual-renewal-reveal',
        learningPurpose: 'Manevi arınma kazanımını pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Ramazan zaman akışı takvimi ve sembolik aydınlık ufuk.',
      secondaryVisual: 'Manevi arınma rozeti.',
      cameraBehavior: 'Takvim akışına paralel sakin ilerleyiş.',
    },
    typography: {
      headline: 'Manevi arınma',
      labels: ['İnanç ve Samimiyet', 'Manevi Arınma'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Takvim zaman akışı ve dingin aydınlık dönüşüm',
      supportingAnimations: ['Gün yapraklarının kayması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['subtle-chime'], ambientMusic: false },
    transitionToNextScene: 'Manevi arınma sahne 13’teki 7 kazanım haritasına bağlanır.',
    accessibilityNotes: ['Kutsal varlıklar görselleştirilmez; mekanik puan/sayaç kullanılmaz.'],
  },
  {
    sceneId: 'scene-13-buyuk-ozet-7-kazanim',
    title: 'Büyük Özet: Oruç İnsana Neler Kazandırır?',
    learningObjective:
      'Bütün konu boyunca öğrenilen kavramlar arasında mantıksal ilişkiler kurmak.',
    archetype: 'process-flow',
    narrationScript:
      'Şimdi öğrendiklerimizi bir araya getirelim. Oruç insana sabır ve öz denetim kazandırır. Sahip olduğu nimetlerin değerini anlamasına ve şükretmesine yardımcı olur. Açlığı tecrübe eden insan empati geliştirir. İftar, fitre ve sadaka gibi davranışlar toplumsal dayanışmayı güçlendirir. Konu anlatımımızda beden sağlığı ve manevi arınma da orucun kazanımları arasında ele alınmıştır.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Şimdi öğrendiklerimizi bir araya getirelim. Oruç insana sabır ve öz denetim kazandırır.',
      },
      {
        id: 's13-2',
        text: 'Sahip olduğu nimetlerin değerini anlamasına ve şükretmesine yardımcı olur.',
      },
      {
        id: 's13-3',
        text: 'Açlığı tecrübe eden insan empati geliştirir.',
      },
      {
        id: 's13-4',
        text: 'İftar, fitre ve sadaka gibi davranışlar toplumsal dayanışmayı güçlendirir.',
      },
      {
        id: 's13-5',
        text: 'Konu anlatımımızda beden sağlığı ve manevi arınma da orucun kazanımları arasında ele alınmıştır.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde Oruç İbadeti düğümü yer alır.',
      action:
        'Merkezden 7 ayrı dala doğru bağlantı hatları çizilir ve 7 kazanım sırayla seslendirmeyle yerleşir.',
      finalState: '7 kazanımın mantıksal ilişkilerini gösteren bütünsel öğrenme haritası tamamlanır.',
      physicalMovement: 'Merkezden dışa dal çizimi ve 7 kavram düğümünün sırayla kilitlenmesi.',
      educationalMeaning: 'Öğrencinin tüm kazanımlar arasında bütüncül mantıksal ilişki kurmasını sağlar.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'sabır ve öz denetim',
        visualAction: 'Öz denetim ve Sabır dalları çizilir.',
        animationId: 'branch-1-2',
        learningPurpose: 'İrade kazanımlarını bağlamak.',
      },
      {
        id: 'c13-2',
        phrase: 'şükretmesine yardımcı olur',
        visualAction: 'Şükür dalı çizilir.',
        animationId: 'branch-3',
        learningPurpose: 'Şükür kazanımını bağlamak.',
      },
      {
        id: 'c13-3',
        phrase: 'empati geliştirir',
        visualAction: 'Empati dalı çizilir.',
        animationId: 'branch-4',
        learningPurpose: 'Empati kazanımını bağlamak.',
      },
      {
        id: 'c13-4',
        phrase: 'toplumsal dayanışmayı güçlendirir',
        visualAction: 'Cömertlik ve dayanışma dalı çizilir.',
        animationId: 'branch-5',
        learningPurpose: 'Dayanışma kazanımını bağlamak.',
      },
      {
        id: 'c13-5',
        phrase: 'beden sağlığı ve manevi arınma',
        visualAction: 'Beden sağlığı ve Manevi arınma dalları çizilerek harita tamamlanır.',
        animationId: 'branch-6-7',
        learningPurpose: 'Bütünsel haritayı tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: '7 kollu canlı radyal öğrenme haritası.',
      secondaryVisual: 'Merkez düğüm bağlantıları.',
      cameraBehavior: 'Merkezden bütüne hafif genişleme.',
    },
    typography: {
      headline: 'Orucun 7 önemli kazanımı',
      labels: [
        'Öz denetim',
        'Sabır',
        'Şükür',
        'Empati',
        'Cömertlik ve dayanışma',
        'Beden sağlığı',
        'Manevi arınma',
      ],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'Merkezden 7 kazanıma uzanan bağlantı haritası çizimi',
      supportingAnimations: ['Düğüm vurguları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['soft-pop', 'subtle-chime'], ambientMusic: false },
    transitionToNextScene: 'Öğrenme haritası sahne 14’teki günlük hayat uygulamasına geçer.',
    accessibilityNotes: ['Tüm 7 düğüm ve bağlantı çizgileri çakışmayacak şekilde radyal yerleştirilir.'],
  },
  {
    sceneId: 'scene-14-kapanis-gunluk-hayat',
    title: 'Kapanış Etkinliği: Günlük Hayatına Nasıl Yansır?',
    learningObjective:
      'Öğrencinin sabır ve öz denetim becerisini okul ve günlük hayatla ilişkilendirmesini sağlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Son bir soru düşünelim. Oruç ibadetinin kazandırdığı sabır ve öz denetim becerisi, bir öğrencinin okul ve günlük hayatındaki başarısını nasıl etkiler? Örneğin ders çalışırken dikkatini dağıtan şeyleri ertelemek, zor bir soruyla karşılaştığında hemen vazgeçmemek ve sorumluluklarını zamanında yerine getirmek bu becerilerin günlük yaşamdaki örnekleridir. Peki sen kendi hayatında bu becerileri nasıl kullanabilirsin? Oruç, insana yalnızca beklemeyi değil; kendini kontrol etmeyi, sahip olduklarının değerini bilmeyi ve başkalarını anlamayı da öğretir. Unutma, öğrendiğimiz değerler günlük hayatımıza yansıdığında anlam kazanır.',
    narrationSegments: [
      {
        id: 's14-1',
        text: 'Son bir soru düşünelim. Oruç ibadetinin kazandırdığı sabır ve öz denetim becerisi, bir öğrencinin okul ve günlük hayatındaki başarısını nasıl etkiler?',
      },
      {
        id: 's14-2',
        text: 'Örneğin ders çalışırken dikkatini dağıtan şeyleri ertelemek, zor bir soruyla karşılaştığında hemen vazgeçmemek ve sorumluluklarını zamanında yerine getirmek bu becerilerin günlük yaşamdaki örnekleridir.',
      },
      {
        id: 's14-3',
        text: 'Peki sen kendi hayatında bu becerileri nasıl kullanabilirsin?',
        pauseAfterSec: 5,
      },
      {
        id: 's14-4',
        text: 'Oruç, insana yalnızca beklemeyi değil; kendini kontrol etmeyi, sahip olduklarının değerini bilmeyi ve başkalarını anlamayı da öğretir. Unutma, öğrendiğimiz değerler günlük hayatımıza yansıdığında anlam kazanır.',
      },
    ],
    visualTransformation: {
      initialState: 'Bir öğrencinin çalışma masası, kitap ve dikkat dağıtıcı nesnelerle gösterilir.',
      action:
        'Dikkat dağıtıcı nesneler kontrollü biçimde kenara çekilir, çalışma planı adımları tamamlanır; 5 saniyelik düşünme süresinin ardından kapanış marka kartı belirir.',
      finalState: 'Öğrendiklerini hayatına taşı! mesajı ve Ders Takip marka kimliği ekrana oturur.',
      physicalMovement: 'Dikkat dağıtıcıların kenara kayması, çalışma planı ilerleyişi, ThinkTimer ve kapanış marka bandı.',
      educationalMeaning: 'Kazanılan değerlerin okul ve günlük yaşam başarısına transferini sağlar.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'dikkatini dağıtan şeyleri ertelemek',
        visualAction: 'Çalışma masasındaki dikkat dağıtıcı simgeler kenara çekilir.',
        animationId: 'distractions-move-away',
        learningPurpose: 'Öz denetimin ders çalışmaya etkisini göstermek.',
      },
      {
        id: 'c14-2',
        phrase: 'sorumluluklarını zamanında yerine getirmek',
        visualAction: 'Çalışma planı adımları sırayla tamamlanır.',
        animationId: 'study-plan-complete',
        learningPurpose: 'Sabır ve sorumluluğu somutlaştırmak.',
      },
      {
        id: 'c14-3',
        phrase: 'nasıl kullanabilirsin',
        visualAction: '5 saniyelik düşünme sayacı etkinleşir.',
        animationId: 'closing-think-timer',
        learningPurpose: 'Öğrencinin kendi hayatıyla bağ kurmasını sağlamak.',
      },
      {
        id: 'c14-4',
        phrase: 'günlük hayatımıza yansıdığında anlam kazanır',
        visualAction: 'Video başlığı özeti ve Ders Takip marka kimliği belirir.',
        animationId: 'closing-brand-reveal',
        learningPurpose: 'Dersi anlamlı bir kapanışla tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Çalışma masası ve odak simülasyonu.',
      secondaryVisual: 'ThinkTimer (5 sn) ve Ders Takip kapanış kimliği.',
      cameraBehavior: 'Masadan kapanış marka çerçevesine sakin geçiş.',
    },
    typography: {
      headline: 'Öğrendiklerini hayatına taşı!',
      labels: ['Ders Takip', 'Oruç İbadetinin İnsana Kazandırdıkları'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Çalışma masası odak dönüşümü ve kapanış kimliği',
      supportingAnimations: ['Nesne kayması', 'Plan tamamlama', 'ThinkTimer'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 44,
    },
    soundDesign: { sfx: ['tick', 'subtle-chime'], ambientMusic: false },
    transitionToNextScene: 'Video kapanışı.',
    accessibilityNotes: ['Kapanış mesajı 5 sn düşünme süresi tamamlandıktan sonra açılır.'],
  },
];

const SCENE_OVERRIDES: Record<
  string,
  Pick<PreviewSceneDefinition, 'subtitle' | 'phase' | 'curriculumOutcome' | 'badgeLabel' | 'transition'>
> = {
  'scene-01-acilis-bir-gunluk-aclik': {
    subtitle: 'Oruç İbadetinin İnsana Kazandırdıkları',
    phase: 'merak-uyandirma',
    curriculumOutcome: 'DKAB.6.2.3',
    badgeLabel: '01 • Açılış',
    transition: 'crossfade',
  },
  'scene-02-toplumsal-dayanisma': {
    subtitle: 'Paylaşılan sofralar ve güçlenen bağlar',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '02 • Toplumsal Kazanım',
    transition: 'slide-left',
  },
  'scene-03-iftar-fitre-sadaka': {
    subtitle: 'Yardımlaşmanın sürekliliği',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '03 • Paylaşım',
    transition: 'crossfade',
  },
  'scene-04-empati-ac-olani-anlamak': {
    subtitle: 'Kendini başkasının yerine koymak',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '04 • Empati',
    transition: 'slide-left',
  },
  'scene-05-dusun-gunluk-hayatta-dayanisma': {
    subtitle: 'Çevremizdeki dayanışma örnekleri',
    phase: 'dusunme-ve-degerlendirme',
    curriculumOutcome: 'DKAB.6.2.3.b',
    badgeLabel: '05 • Düşün',
    transition: 'crossfade',
  },
  'scene-06-ahlaki-gelisim-ve-irade': {
    subtitle: 'Öz denetim ve irade eğitimi',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '06 • Öz Denetim',
    transition: 'slide-left',
  },
  'scene-07-sabir-ve-istekleri-ertelemek': {
    subtitle: 'Bekleyebilme gücü ve zihinsel disiplin',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '07 • Sabır',
    transition: 'crossfade',
  },
  'scene-08-karsilastir-aninda-istek-kontrollu-bekleyis': {
    subtitle: 'İki farklı davranışın sonucu',
    phase: 'karsilastirma',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '08 • Karşılaştır',
    transition: 'slide-left',
  },
  'scene-09-sukretmek-nimetlerin-degeri': {
    subtitle: 'Şükür ve israftan kaçınma',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '09 • Şükür',
    transition: 'crossfade',
  },
  'scene-10-beden-sagligi-ve-oruc': {
    subtitle: 'Konu anlatımındaki bedensel faydalar',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '10 • Beden Sağlığı',
    transition: 'slide-left',
  },
  'scene-11-sihhat-hadisi': {
    subtitle: 'Hadis-i şerifte sıhhat vurgusu',
    phase: 'konu-anlatimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '11 • Sıhhat Hadisi',
    transition: 'crossfade',
  },
  'scene-12-manevi-arinma': {
    subtitle: 'İnanç, samimiyet ve manevi yenilenme',
    phase: 'kavram-ogretimi',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '12 • Manevi Arınma',
    transition: 'slide-left',
  },
  'scene-13-buyuk-ozet-7-kazanim': {
    subtitle: 'Orucun 7 önemli kazanımı',
    phase: 'butuncul-ozet',
    curriculumOutcome: 'DKAB.6.2.3.a',
    badgeLabel: '13 • Büyük Özet',
    transition: 'crossfade',
  },
  'scene-14-kapanis-gunluk-hayat': {
    subtitle: 'Öğrendiklerini hayatına taşı!',
    phase: 'kapanis',
    curriculumOutcome: 'DKAB.6.2.3.b',
    badgeLabel: '14 • Kapanış',
    transition: 'crossfade',
  },
};

const scenes: PreviewSceneDefinition[] = ORUC_IBADETI_PLANS.map((plan, index) => {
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

export const orucIbadetininInsanaKazandirdiklariProject: PreviewLessonProject = {
  id: 'preview-oruc-ibadetinin-insana-kazandirdiklari',
  slug: ORUC_IBADETI_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Ramazan ve Oruç',
  topicTitle: 'Oruç İbadetinin İnsana Kazandırdıkları',
  sourceRoute: ORUC_IBADETI_TOPIC_ROUTE,
  outcomes: [
    'DKAB.6.2.3 — Orucun insana kazandırdıkları konusunda analitik düşünebilme (a: mantıksal ilişkiler kurar, b: uyumlu bir bakış açısı geliştirir).',
  ],
  chapters: [
    {
      id: 'bolum-1-toplumsal-kazanimlar',
      title: '1. Toplumsal Dayanışma ve Empati',
      subtitle: 'İftar, fitre, sadaka ve paylaşım',
      sceneIds: [
        'scene-01-acilis-bir-gunluk-aclik',
        'scene-02-toplumsal-dayanisma',
        'scene-03-iftar-fitre-sadaka',
        'scene-04-empati-ac-olani-anlamak',
        'scene-05-dusun-gunluk-hayatta-dayanisma',
      ],
    },
    {
      id: 'bolum-2-irade-ve-sukur',
      title: '2. İrade, Sabır ve Şükür',
      subtitle: 'Öz denetim ve nimetlerin değeri',
      sceneIds: [
        'scene-06-ahlaki-gelisim-ve-irade',
        'scene-07-sabir-ve-istekleri-ertelemek',
        'scene-08-karsilastir-aninda-istek-kontrollu-bekleyis',
        'scene-09-sukretmek-nimetlerin-degeri',
      ],
    },
    {
      id: 'bolum-3-saglik-maneviyat-ozet',
      title: '3. Beden Sağlığı, Manevi Arınma ve Özet',
      subtitle: 'Bütünsel bakış ve günlük hayata yansıma',
      sceneIds: [
        'scene-10-beden-sagligi-ve-oruc',
        'scene-11-sihhat-hadisi',
        'scene-12-manevi-arinma',
        'scene-13-buyuk-ozet-7-kazanim',
        'scene-14-kapanis-gunluk-hayat',
      ],
    },
  ],
  scenes,
};
