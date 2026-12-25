import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const TURKISTAN_ORTAK_MIRAS_SLUG =
  'turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-ortak-mirasi';

export const TURKISTAN_ORTAK_MIRAS_TOPIC_ROUTE =
  '/6-sinif/sosyal-bilgiler/ortak-mirasimiz/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari';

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

export const TURKISTAN_ORTAK_MIRAS_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-turkistan-cografyasi',
    title: 'Türkistan: İlk Türk Devletlerinin Coğrafyası',
    learningObjective: 'SB.6.3.1 — Türkistan coğrafyasını ve ilk Türk devletlerinin tarihî konumunu kavrama.',
    archetype: 'spatial-transformation',
    narrationScript:
      "Bir devletin kurduğu hukuk düzeni, başka bir toplumun bilim merkezinde yeniden gelişebilir mi? Türklerin tarih sahnesinde kurduğu ilk devletlerin merkezi, geniş bir coğrafyaya yayılan Türkistan bölgesiydi. Bu bölge, doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne kadar uzanıyordu. Ötüken ise ilk Türk devletlerinin tarihinde önemli bir merkezdi.",
    narrationSegments: [
      {
        id: 's01-hook',
        text: 'Bir devletin kurduğu hukuk düzeni, başka bir toplumun bilim merkezinde yeniden gelişebilir mi?',
        pauseAfterSec: 1.2,
      },
      {
        id: 's01-1',
        text: 'Türklerin tarih sahnesinde kurduğu ilk devletlerin merkezi, geniş bir coğrafyaya yayılan Türkistan bölgesiydi.',
      },
      {
        id: 's01-2',
        text: "Bu bölge, doğuda Kingan Dağları'ndan batıda Hazar Denizi'ne kadar uzanıyordu.",
      },
      {
        id: 's01-3',
        text: 'Ötüken ise ilk Türk devletlerinin tarihinde önemli bir merkezdi.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda Türkistan harita alanı, sağda el yazması bilim eseri alanı birbirinden uzak ve bağlantısız durur.',
      action: 'Kanca sorusuyla iki alan arasında tarihî bilgi aktarım hattı çizilir, 1,8 sn lower-third başlık bandı geçer; ardından EurasiaAtlasMap Asya içlerine yaklaşır, Türkistan alanı, Kingan Dağları, Hazar Denizi ve Ötüken belirginleşir.',
      finalState: 'Sınırları işaretlenmiş Türkistan coğrafyası üzerinde Ötüken merkezi vurgulanır.',
      physicalMovement: 'İki alan arası aktarım hattı çizimi, lower-third kayışı, harita kamera push-in ve sınır yayılımı.',
      educationalMeaning: 'Öğrencinin tarihî olayları gerçek coğrafyayla ilişkilendirmesini sağlar.',
    },
    cueBeats: [
      { id: 'c01-1', phrase: 'Türkistan bölgesiydi', visualAction: 'Harita Asya içlerine yaklaşır ve Türkistan alanı belirginleşir.', animationId: 'map-focus', learningPurpose: 'Ana coğrafi alanı tanımlamak.' },
      { id: 'c01-2', phrase: 'Kingan Dağları', visualAction: 'Doğu sınırı Kingan Dağları işaretlenir.', animationId: 'east-border', learningPurpose: 'Doğu sınırını göstermek.' },
      { id: 'c01-3', phrase: 'Hazar Denizi', visualAction: 'Batı sınırı Hazar Denizi işaretlenir ve bağlantı yayı çizilir.', animationId: 'west-border', learningPurpose: 'Coğrafyanın genişliğini kavratmak.' },
      { id: 'c01-4', phrase: 'Ötüken', visualAction: 'Ötüken merkez halkası vurgulanır.', animationId: 'otuken-pin', learningPurpose: 'Yönetim merkezini konumlandırmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal) sıcak arşiv dokusu.',
      primaryVisual: 'EurasiaAtlasMap + kanca bölünmüş sahne.',
      secondaryVisual: 'Lower-third başlık bandı: ORTAK MİRASIMIZ • 6. SINIF • SOSYAL BİLGİLER.',
      cameraBehavior: 'Geniş Asya açısından Türkistan merkezine kontrollü push-in.',
    },
    typography: {
      headline: 'Türkistan Coğrafyası',
      labels: ['Türkistan', 'Kingan Dağları', 'Hazar Denizi', 'Ötüken'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Harita sınır yayılımı ve kamera yakınlaşması',
      supportingAnimations: ['Bilgi aktarım hattı', 'Lower-third bandı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Harita üzerindeki merkezden zaman çizelgesine yaklaşılır.',
    accessibilityNotes: ['Minimum 18px yüksek kontrast etiketler'],
  },
  {
    sceneId: 'scene-02-asya-hun-mete-han',
    title: 'Asya Hun Devleti ve Mete Han',
    learningObjective: 'SB.6.3.1 — Asya Hun Devleti’nin kuruluşunu ve Mete Han’ın siyasi katkılarını öğrenme.',
    archetype: 'timeline-map',
    narrationScript:
      'Tarihte bilinen ilk Türk devleti olarak kabul edilen Asya Hun Devleti, geleneksel tarih anlatımına göre MÖ 220 yılında Teoman tarafından kuruldu. Mete Han döneminde Türk boyları birleştirildi. Çin üzerinde kurulan siyasi ve askerî baskı, ekonomik üstünlük elde edilmesine de katkı sağladı.',
    narrationSegments: [
      { id: 's02-1', text: 'Tarihte bilinen ilk Türk devleti olarak kabul edilen Asya Hun Devleti, geleneksel tarih anlatımına göre MÖ 220 yılında Teoman tarafından kuruldu.' },
      { id: 's02-2', text: 'Mete Han döneminde Türk boyları birleştirildi.' },
      { id: 's02-3', text: 'Çin üzerinde kurulan siyasi ve askerî baskı, ekonomik üstünlük elde edilmesine de katkı sağladı.' },
    ],
    visualTransformation: {
      initialState: 'Türkistan haritası ve boş yatay zaman ekseni.',
      action: 'Zaman ekseni MÖ 220 noktasına ilerler, Teoman kuruluş işareti belirir; Mete Han’a geçilince ayrı Türk boy düğümleri merkezî ağda birleşir, ardından Çin yönünde ekonomik/siyasi etki okları çizilir.',
      finalState: 'Birleşmiş boy ağı ve Çin ile kurulan ticari-siyasi denge hatları görünür.',
      physicalMovement: 'Zaman imleci ilerleyişi, düğüm birleşmesi, yönlü etki çizgisi çizimi.',
      educationalMeaning: 'Teoman ile Mete Han dönemlerini ayırır, boy birliğinin ekonomik etkisini gösterir.',
    },
    cueBeats: [
      { id: 'c02-1', phrase: 'MÖ 220 yılında', visualAction: 'Zaman ekseninde MÖ 220 işareti belirir.', animationId: 'timeline-220', learningPurpose: 'Geleneksel kuruluş tarihini konumlandırmak.' },
      { id: 'c02-2', phrase: 'Teoman tarafından kuruldu', visualAction: 'Teoman düğümü kuruluş noktasıyla eşleşir.', animationId: 'teoman-node', learningPurpose: 'Kurucu hükümdarı tanıtmak.' },
      { id: 'c02-3', phrase: 'Türk boyları birleştirildi', visualAction: 'Dağınık boy noktaları Mete Han merkezinde birleşir.', animationId: 'unite-tribes', learningPurpose: 'Siyasi birliği görselleştirmek.' },
      { id: 'c02-4', phrase: 'ekonomik üstünlük', visualAction: 'Çin yönünde ticaret ve siyasi etki hatları çizilir.', animationId: 'china-influence', learningPurpose: 'Ekonomik sonucun nedenini göstermek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'EurasiaAtlasMap + yatay zaman ekseni.',
      cameraBehavior: 'Orta Asya ile Çin sınır hattına odaklanma.',
    },
    typography: {
      headline: 'Asya Hun Devleti',
      labels: ['MÖ 220 • Teoman', 'Mete Han', 'Boy Birliği', 'Ekonomik Etki'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Zaman ekseni ve ağ birleşmesi',
      supportingAnimations: ['Ticaret etki çizgileri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Zaman çizelgesi Göktürk dönemine ilerler.',
    accessibilityNotes: ['Çin işgal edilmiş gibi gösterilmez, etki hatları kullanılır'],
  },
  {
    sceneId: 'scene-03-gokturkler-orhun',
    title: 'Göktürkler ve Orhun Kitabeleri',
    learningObjective: 'SB.6.3.1 — Göktürklerin siyasi ve kültürel katkılarını kavrama.',
    archetype: 'macro-focus',
    narrationScript:
      'Türk adını resmî devlet adı olarak kullanan ilk devlet Göktürklerdi. Bumin Kağan tarafından kurulan devlet, Mukan Kağan döneminde İpek Yolu üzerinde etkili oldu. II. Göktürk döneminde dikilen Orhun Kitabeleri ise Türk tarihinin günümüze ulaşan en önemli ilk yazılı belgeleri arasındadır.',
    narrationSegments: [
      { id: 's03-1', text: 'Türk adını resmî devlet adı olarak kullanan ilk devlet Göktürklerdi.' },
      { id: 's03-2', text: 'Bumin Kağan tarafından kurulan devlet, Mukan Kağan döneminde İpek Yolu üzerinde etkili oldu.' },
      { id: 's03-3', text: 'II. Göktürk döneminde dikilen Orhun Kitabeleri ise Türk tarihinin günümüze ulaşan en önemli ilk yazılı belgeleri arasındadır.' },
    ],
    visualTransformation: {
      initialState: 'Haritada Göktürk etki alanı ve yanında dikili taş yazıt şematik çerçevesi.',
      action: 'TÜRK tipografisi belirginleşir, Bumin Kağan kuruluş noktası ve Mukan Kağan İpek Yolu güzergâhı çizilir; ardından kamera II. Göktürk dönemindeki Orhun yazıtı yüzeyine yakınlaşarak satır çizgilerini görünür kılar.',
      finalState: 'İpek Yolu hattı ile yakınlaşmış Orhun yazıt satırları netleşir.',
      physicalMovement: 'Güzergâh çizimi ve yazıt yüzeyine makro kamera zoomu.',
      educationalMeaning: 'Siyasi kimlik, ticaret yolu hâkimiyeti ve yazılı kültür mirasını birleştirir.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'Türk adını resmî devlet adı olarak', visualAction: 'Göktürk ve TÜRK tipografisi vurgulanır.', animationId: 'turk-name', learningPurpose: 'Millî devlet adını vurgulamak.' },
      { id: 'c03-2', phrase: 'Bumin Kağan', visualAction: 'Kuruluş noktası ve zaman işareti belirir.', animationId: 'bumin-node', learningPurpose: 'Kurucuyu tanıtmak.' },
      { id: 'c03-3', phrase: 'İpek Yolu', visualAction: 'Harita üzerinde İpek Yolu ticaret güzergâhı çizilir.', animationId: 'silk-road', learningPurpose: 'Mukan Kağan dönemi ekonomik gücünü göstermek.' },
      { id: 'c03-4', phrase: 'Orhun Kitabeleri', visualAction: 'Kamera yazıt yüzeyine yaklaşır ve satırlar belirir.', animationId: 'orhun-zoom', learningPurpose: 'İlk yazılı belgeleri incelemek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'EurasiaAtlasMap + Orhun yazıt yüzeyi makro paneli.',
      cameraBehavior: 'Genel haritadan yazıt yüzeyine makro zoom.',
    },
    typography: {
      headline: 'Göktürkler ve Orhun Kitabeleri',
      labels: ['Bumin Kağan', 'Mukan Kağan • İpek Yolu', 'Orhun Kitabeleri'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'İpek Yolu çizimi ve makro yazıt zoomu',
      supportingAnimations: ['Satır aydınlatma'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Yazıt yüzeyinden Uygur yerleşik düzenine geçilir.',
    accessibilityNotes: ['Kontrastlı taş doku ve koyu metin'],
  },
  {
    sceneId: 'scene-04-uygurlar-yerlesik',
    title: 'Uygurlar: Yerleşik Yaşam ve Kültür',
    learningObjective: 'SB.6.3.1 — Uygurların yerleşik yaşama geçişinin sonuçlarını kavrama.',
    archetype: 'before-after',
    narrationScript:
      'Uygurlar, Kutluk Bilge Kül Kağan tarafından kuruldu. Bögü Kağan döneminde Manihaizm dinini benimsediler. Bu dinin beslenme alışkanlıkları üzerindeki etkileri ve diğer tarihî koşullar, Uygurların yerleşik yaşamla ilişkisini güçlendirdi. Kalıcı yerleşimler, tapınaklar ve şehirler gelişti. Minyatür sanatı da önemli eserler verdi.',
    narrationSegments: [
      { id: 's04-1', text: 'Uygurlar, Kutluk Bilge Kül Kağan tarafından kuruldu. Bögü Kağan döneminde Manihaizm dinini benimsediler.' },
      { id: 's04-2', text: 'Bu dinin beslenme alışkanlıkları üzerindeki etkileri ve diğer tarihî koşullar, Uygurların yerleşik yaşamla ilişkisini güçlendirdi.' },
      { id: 's04-3', text: 'Kalıcı yerleşimler, tapınaklar ve şehirler gelişti. Minyatür sanatı da önemli eserler verdi.' },
    ],
    visualTransformation: {
      initialState: 'Solda bozkır fotoğrafı (konargöçer yaşam referansı), sağda dönüşmeye hazır şehir planı çerçevesi.',
      action: 'Zaman çizgisi Bögü Kağan ve Manihaizm kavramına gelir; dönüşüm perdesi kayarak konargöçer alandan geometrik şehir planı, tarım parselleri, tapınak planı ve Bezeklik minyatür çerçevesine dönüşür.',
      finalState: 'Yerleşik şehir planı ve Uygur minyatür sanatı detayı belirginleşir.',
      physicalMovement: 'Clip-path dönüşüm perdesi, geometrik kent ızgarasının açılışı ve minyatür odaklanması.',
      educationalMeaning: 'Yerleşik hayata geçişin dinî, ekonomik ve kültürel boyutlarını gösterir.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: 'Bögü Kağan döneminde', visualAction: 'Zaman işareti Bögü Kağan dönemine ulaşır.', animationId: 'bogu-time', learningPurpose: 'Dönemi konumlandırmak.' },
      { id: 'c04-2', phrase: 'Manihaizm dinini', visualAction: 'Manihaizm ve beslenme/yaşam dönüşümü vurgulanır.', animationId: 'manihaizm-tag', learningPurpose: 'Kültürel değişim etkenini tanıtmak.' },
      { id: 'c04-3', phrase: 'yerleşik yaşam', visualAction: 'Dönüşüm perdesi açılarak şehir planı ızgarası ortaya çıkar.', animationId: 'urban-grid', learningPurpose: 'Konargöçerden yerleşiğe geçişi göstermek.' },
      { id: 'c04-4', phrase: 'Minyatür sanatı', visualAction: 'Bezeklik minyatür sanatı paneli yakınlaşır.', animationId: 'miniature-focus', learningPurpose: 'Sanatsal sonucu vurgulamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Bozkır fotoğrafı + geometrik yerleşim planı dönüşümü.',
      cameraBehavior: 'Şehir planından minyatür detayına kayma.',
    },
    typography: {
      headline: 'Uygurlar ve Yerleşik Yaşam',
      labels: ['Kutluk Bilge Kül Kağan', 'Bögü Kağan • Manihaizm', 'Şehir Planı', 'Minyatür'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Before/After yerleşim planı dönüşümü',
      supportingAnimations: ['Tarım parseli açılımı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Şehir planı küçülerek devlet yönetimi şemasına dönüşür.',
    accessibilityNotes: ['Sıfır ham SVG çadır/bina clipartı; fotoğraf + geometrik plan'],
  },
  {
    sceneId: 'scene-05-kut-kurultay-tore',
    title: 'Kut, Kurultay ve Töre',
    learningObjective: 'SB.6.3.1 — İlk Türk devletlerindeki yönetim ve hukuk anlayışını birbirinden ayırabilme.',
    archetype: 'process-flow',
    narrationScript:
      'İlk Türk devletlerinde hükümdarın yönetme yetkisinin Gök Tanrı tarafından verildiğine inanılırdı. Buna kut anlayışı denirdi. Devlet işlerinin görüşüldüğü meclise kurultay veya toy adı verilirdi. Hükümdarın eşi hatun da bu meclise katılabilirdi. Töre ise herkesin uyması gereken yazısız hukuk kurallarıydı ve hükümdarın yetkilerini de sınırlandırırdı.',
    narrationSegments: [
      { id: 's05-1', text: 'İlk Türk devletlerinde hükümdarın yönetme yetkisinin Gök Tanrı tarafından verildiğine inanılırdı. Buna kut anlayışı denirdi.' },
      { id: 's05-2', text: 'Devlet işlerinin görüşüldüğü meclise kurultay veya toy adı verilirdi. Hükümdarın eşi hatun da bu meclise katılabilirdi.' },
      { id: 's05-3', text: 'Töre ise herkesin uyması gereken yazısız hukuk kurallarıydı ve hükümdarın yetkilerini de sınırlandırırdı.' },
    ],
    visualTransformation: {
      initialState: 'Ortada hükümdarlık makamını simgeleyen geometrik odak.',
      action: 'Üstten Kut yetki akışı merkeze iner; sağda Kurultay/Toy halkası ve Hatun bağlantısı kurulur; ardından Töre hukuk sınırı tüm hükümdarlık alanını çevreleyerek yetkiyi sınırlar.',
      finalState: 'Kut (yetki kaynağı) ile Töre (yetkiyi sınırlayan hukuk) farkı net bir sistem şemasında görünür.',
      physicalMovement: 'Yetki akışı çizgisi, meclis düğümlerinin açılması, koruyucu hukuk çemberinin kapanması.',
      educationalMeaning: 'Kut ile Töre kavramlarının birbirinden farklı işlevlerini somutlaştırır.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'kut anlayışı', visualAction: 'Üstten yönetme yetkisi bağlantısı hükümdar odağına iner.', animationId: 'kut-flow', learningPurpose: 'Yetkinin kaynağını göstermek.' },
      { id: 'c05-2', phrase: 'kurultay veya toy', visualAction: 'Kurultay danışma halkası açılır.', animationId: 'kurultay-ring', learningPurpose: 'Karar mekanizmasını göstermek.' },
      { id: 'c05-3', phrase: 'hatun', visualAction: 'Hatun düğümü kurultaya bağlanır.', animationId: 'hatun-link', learningPurpose: 'Kadının yönetimdeki yerini göstermek.' },
      { id: 'c05-4', phrase: 'yetkilerini de sınırlandırırdı', visualAction: 'Töre hukuk çemberi hükümdarlık alanını çevreler.', animationId: 'tore-bound', learningPurpose: 'Hukukun üstünlüğünü ve sınırı vurgulamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Geometrik yönetim şeması.',
      cameraBehavior: 'Merkezden çevreye dengeli açılım.',
    },
    typography: {
      headline: 'Kut, Kurultay ve Töre',
      labels: ['Kut = Yetki Kaynağı', 'Kurultay / Toy', 'Hatun', 'Töre = Hukuk Sınırı'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Sistem akışı ve sınır çemberi çizimi',
      supportingAnimations: ['Meclis bağlantıları'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 29,
    },
    soundDesign: { sfx: ['soft-pop', 'soft-impact'], ambientMusic: false },
    transitionToNextScene: 'Kurultay bağlantıları askerî birliklerin hiyerarşik düzenine dönüşür.',
    accessibilityNotes: ['Kut ve Töre karşılaştırma etiketi yüksek kontrastlı'],
  },
  {
    sceneId: 'scene-06a-onluk-sistem',
    title: 'Onluk Sistem: Düzenli Ordu',
    learningObjective: 'SB.6.3.1 — Türk ordusunun hiyerarşik teşkilatlanmasını öğrenme.',
    archetype: 'data-visualization',
    narrationScript:
      'Mete Han’la ilişkilendirilen onluk sistemde ordu, on, yüz, bin ve tümen gibi birliklere ayrılıyordu. Böylece askerî yönetim ve komuta kolaylaşıyordu.',
    narrationSegments: [
      { id: 's06a-1', text: 'Mete Han’la ilişkilendirilen onluk sistemde ordu, on, yüz, bin ve tümen gibi birliklere ayrılıyordu.' },
      { id: 's06a-2', text: 'Böylece askerî yönetim ve komuta kolaylaşıyordu.' },
    ],
    visualTransformation: {
      initialState: 'Onluk sistem hiyerarşi panosu.',
      action: 'Geometrik 10 birimlik grup sırayla 100, 1.000 ve 10.000 (Tümen) hiyerarşisine dönüşür.',
      finalState: 'Onluk komuta zincirinin tamamı netleşir.',
      physicalMovement: 'Hiyerarşik birim bloklarının katmanlı genişlemesi.',
      educationalMeaning: 'Askerî teşkilatlanmanın düzenli komuta yapısını öğretir.',
    },
    cueBeats: [
      { id: 'c06a-1', phrase: 'on, yüz, bin', visualAction: 'Geometrik birimler 10-100-1000 düzeninde gruplanır.', animationId: 'decimal-group', learningPurpose: 'Hiyerarşik düzeni göstermek.' },
      { id: 'c06a-2', phrase: 'tümen', visualAction: '10.000 kişilik tümen bloku tamamlanır.', animationId: 'tumen-block', learningPurpose: 'En büyük birimi somutlaştırmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Açık stüdyo panelinde Onluk Sistem birim piramidi.',
      cameraBehavior: 'Yukarıdan aşağıya birim ölçek vurgusu.',
    },
    typography: {
      headline: 'Onluk Sistem: Düzenli Ordu',
      labels: ['10 • 100 • 1.000', 'Tümen (10.000)'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Hiyerarşik birim dönüşümü',
      supportingAnimations: ['Komuta çizgileri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 13,
    },
    soundDesign: { sfx: ['tick'], ambientMusic: false },
    transitionToNextScene: 'Düzenli birlikler savaş alanı manevrasına geçer.',
    accessibilityNotes: ['Tek ekran = tek kavram: yalnızca Onluk Sistem'],
  },
  {
    sceneId: 'scene-06b-turan-taktigi',
    title: 'Turan Taktiği: Sahte Geri Çekilme',
    learningObjective: 'SB.6.3.1 — Türk ordusunun manevra ve savaş taktiğini kavrama.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Türklerin uyguladığı Turan taktiğinde ise birlikler sahte geri çekilmeyle karşı tarafı uygun bir alana çekerek pusu kurabiliyordu.',
    narrationSegments: [
      { id: 's06b-1', text: 'Türklerin uyguladığı Turan taktiğinde ise birlikler sahte geri çekilmeyle karşı tarafı uygun bir alana çekerek pusu kurabiliyordu.' },
    ],
    visualTransformation: {
      initialState: 'Açık taktik harita üzerinde merkez ve kanat konumları.',
      action: 'Merkez vektör oku sahte geri çekilme çizer; ardından iki kanat oku hilal şeklinde kapanarak pusu alanını çevreler.',
      finalState: 'Çevreleme manevrası tamamlanır.',
      physicalMovement: 'Taktik vektör oklarının geri çekilme ve hilal kapanma hareketi.',
      educationalMeaning: 'İnsan figürü olmadan manevra mantığını somutlaştırır.',
    },
    cueBeats: [
      { id: 'c06b-1', phrase: 'sahte geri çekilmeyle', visualAction: 'Merkez vektör oku geri çekilme yönünü çizer.', animationId: 'feigned-retreat', learningPurpose: 'Taktik manevrayı göstermek.' },
      { id: 'c06b-2', phrase: 'pusu kurabiliyordu', visualAction: 'Kanat okları hilal şeklinde kapanır.', animationId: 'pincer-close', learningPurpose: 'Kuşatma mantığını açıklamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Açık taktik grid üzerinde manevra okları ve pusu alanı.',
      cameraBehavior: 'Pusu merkezine odaklanma.',
    },
    typography: {
      headline: 'Turan Taktiği: Sahte Geri Çekilme',
      labels: ['Sahte Geri Çekilme', 'Pusu Alanı'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Vektör manevrası ve çevreleme',
      supportingAnimations: ['Pusu alanı vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 12,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Ordu düzeni, toplumsal örgütlenme halkalarına dönüşür.',
    accessibilityNotes: ['Tek ekran = tek kavram: yalnızca Turan Taktiği'],
  },
  {
    sceneId: 'scene-07a-toplumsal-yapi',
    title: 'Toplumsal Örgütlenme ve Ekonomi',
    learningObjective: 'SB.6.3.1 — İlk Türk toplumlarının sosyal ve ekonomik yapısını kavrama.',
    archetype: 'macro-focus',
    narrationScript:
      'İlk Türk toplumlarında ailenin adı oguştu. Aileler birleşerek sülaleleri, sülaleler boyları, boylar ise milleti oluşturuyordu. Bozkır yaşamında hayvancılık önemli bir geçim kaynağıydı. Türkler demircilik ve madencilikte de gelişmişti.',
    narrationSegments: [
      { id: 's07a-1', text: 'İlk Türk toplumlarında ailenin adı oguştu. Aileler birleşerek sülaleleri, sülaleler boyları, boylar ise milleti oluşturuyordu.' },
      { id: 's07a-2', text: 'Bozkır yaşamında hayvancılık önemli bir geçim kaynağıydı. Türkler demircilik ve madencilikte de gelişmişti.' },
    ],
    visualTransformation: {
      initialState: 'Eşmerkezli Oguş → Sülale → Boy → Millet halkaları.',
      action: 'Halkalar vurgulanırken sağda bozkır ekonomisi (hayvancılık ve demircilik) bağlantısı açılır.',
      finalState: 'Aileden millete uzanan toplumsal ve ekonomik düzen netleşir.',
      physicalMovement: 'Halka vurgusu ve zanaat bağlantısı.',
      educationalMeaning: 'Toplumsal bütünlük ve bozkır ekonomisini birlikte kavratır.',
    },
    cueBeats: [
      { id: 'c07a-1', phrase: 'oguştu', visualAction: 'Merkezde Oguş halkası vurgulanır.', animationId: 'ogus-core', learningPurpose: 'Toplumsal temeli göstermek.' },
      { id: 'c07a-2', phrase: 'boyları', visualAction: 'Urug, Boy ve Millet halkaları vurgulanır.', animationId: 'social-rings', learningPurpose: 'Sosyal örgütlenme sırasını göstermek.' },
      { id: 'c07a-3', phrase: 'hayvancılık', visualAction: 'Hayvancılık, ticaret ve demircilik paneli vurgulanır.', animationId: 'economy-panel', learningPurpose: 'Geçim ve zanaat ilişkisini kurmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Eşmerkezli sosyal yapı + bozkır ekonomisi kartı.',
      cameraBehavior: 'Sosyal yapıdan ekonomi bağlantısına odak.',
    },
    typography: {
      headline: 'Toplumsal Örgütlenme ve Ekonomi',
      labels: ['Oguş → Sülale → Boy → Millet', 'Hayvancılık & Demircilik'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Eşmerkezli halka vurgusu',
      supportingAnimations: ['Ekonomi kartı vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Bozkır kültürü taş anıt ve sanat eserlerine uzanır.',
    accessibilityNotes: ['Halka etiketleri çizgilerle çakışmaz'],
  },
  {
    sceneId: 'scene-07b-balbal-ve-sanat',
    title: 'Balbal Geleneği ve Uygur Minyatürü',
    learningObjective: 'SB.6.3.1 — Eski Türklerde taş anıt ve minyatür sanatı mirasını tanıma.',
    archetype: 'before-after',
    narrationScript:
      'Ölen savaşçıların anısına dikilen balballar, eski Türk taş anıt geleneğinin örnekleriydi. Uygurlarda ise minyatür sanatı gelişti.',
    narrationSegments: [
      { id: 's07b-1', text: 'Ölen savaşçıların anısına dikilen balballar, eski Türk taş anıt geleneğinin örnekleriydi. Uygurlarda ise minyatür sanatı gelişti.' },
    ],
    visualTransformation: {
      initialState: 'Bozkır taş anıtı (Balbal) ve Uygur duvar resmi (Bezeklik) yan yana sergilenir.',
      action: 'Önce Balbal anıtı vurgulanır, ardından Bezeklik minyatür sanatı öne çıkar.',
      finalState: 'Göçebe taş işçiliğinden yerleşik kitap/duvar sanatına uzanan miras tamamlanır.',
      physicalMovement: 'Eser çerçevelerinin odak ve yakınlaşma hareketi.',
      educationalMeaning: 'Gerçek müze/tarihî fotoğraflarla sanatsal mirası somutlaştırır.',
    },
    cueBeats: [
      { id: 'c07b-1', phrase: 'balballar', visualAction: 'Balbal taş anıtı fotoğrafı vurgulanır.', animationId: 'balbal-focus', learningPurpose: 'Anıt taş geleneğini tanıtmak.' },
      { id: 'c07b-2', phrase: 'minyatür sanatı', visualAction: 'Bezeklik duvar resmi fotoğrafı vurgulanır.', animationId: 'uygur-art', learningPurpose: 'Sanatsal dönüşümü göstermek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Wikimedia telifsiz Balbal ve Bezeklik gerçek fotoğrafları.',
      cameraBehavior: 'Soldan sağa sanat eserleri odağı.',
    },
    typography: {
      headline: 'Balbal Geleneği ve Uygur Minyatürü',
      labels: ['Balbal', 'Bezeklik & Minyatür'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Görsel odak ve yumuşak yakınlaşma',
      supportingAnimations: ['Kenarlık vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 13,
    },
    soundDesign: { sfx: ['tick'], ambientMusic: false },
    transitionToNextScene: 'Taş anıtın dokusu Anadolu haritasındaki yerleşim izlerine dönüşür.',
    accessibilityNotes: ['Gerçek tarihî fotoğraflar kullanılır'],
  },
  {
    sceneId: 'scene-08-turk-mirasindan-gunumuze',
    title: 'Türk Mirasından Günümüze',
    learningObjective: 'SB.6.3.1 — İlk Türk devletlerinin kültürel mirasının günümüzdeki izlerini yorumlama.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Bugün bir Anadolu köyünün adı, binlerce yıllık bir tarihî mirasın izini taşıyabilir mi? Anadolu’daki bazı yerleşim adları, geçmişteki Türk boylarının isimlerini günümüze taşır. Kınık, Bayat ve Çiğil bunlara örnektir. Bu durum, tarihî kültürün yalnızca kitaplarda kalmadığını, günlük yaşamda da izlerini sürdürebildiğini gösterir.',
    narrationSegments: [
      {
        id: 's08-q',
        text: 'Bugün bir Anadolu köyünün adı, binlerce yıllık bir tarihî mirasın izini taşıyabilir mi?',
        pauseAfterSec: 3.2,
      },
      {
        id: 's08-a1',
        text: 'Anadolu’daki bazı yerleşim adları, geçmişteki Türk boylarının isimlerini günümüze taşır.',
      },
      {
        id: 's08-a2',
        text: 'Kınık, Bayat ve Çiğil bunlara örnektir.',
      },
      {
        id: 's08-a3',
        text: 'Bu durum, tarihî kültürün yalnızca kitaplarda kalmadığını, günlük yaşamda da izlerini sürdürebildiğini gösterir.',
      },
    ],
    visualTransformation: {
      initialState: 'EurasiaAtlasMap Anadolu odağı ve üstte düşünme sorusu + 3 saniyelik ThinkTimer.',
      action: '3 saniyelik düşünme sayacı tamamlanır; cevap segmenti başladığında Anadolu üzerinde Kınık, Bayat ve Çiğil noktaları işaretlenir ve tarihî boy adlarıyla bağlantı çizgileri kurulur.',
      finalState: 'Geçmişteki boy adları ile günümüz Anadolu yerleşimleri arasındaki süreklilik ağı görünür.',
      physicalMovement: 'Geri sayım halkası, harita nokta işaretlemesi ve kültürel süreklilik yaylarının çizilmesi.',
      educationalMeaning: 'Öğrencinin kültürel mirasın günlük hayattaki devamlılığını keşfetmesini sağlar.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'Anadolu’daki bazı yerleşim adları', visualAction: 'Düşünme süresi biter, cevap bağlantısı açılır.', animationId: 'reveal-answer', learningPurpose: 'Sorunun cevabını düşünme sonrası açmak.' },
      { id: 'c08-2', phrase: 'Kınık, Bayat ve Çiğil', visualAction: 'Harita üzerinde Kınık, Bayat ve Çiğil noktaları belirir.', animationId: 'anatolia-pins', learningPurpose: 'Somut örnekleri göstermek.' },
      { id: 'c08-3', phrase: 'günümüze taşır', visualAction: 'Tarihî boylardan günümüze zaman yayı çizilir.', animationId: 'continuity-arc', learningPurpose: 'Süreklilik fikrini vurgulamak.' },
      { id: 'c08-4', phrase: 'izlerini sürdürebildiğini', visualAction: 'Kültürel devamlılık özeti tamamlanır.', animationId: 'heritage-seal', learningPurpose: 'Çıkarımı pekiştirmek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'EurasiaAtlasMap Anadolu zoom + boy bağlantıları.',
      secondaryVisual: 'ThinkTimer (y=588).',
      cameraBehavior: 'Anadolu yarımadasına yakın kadraj.',
    },
    typography: {
      headline: 'Türk Mirasından Günümüze',
      labels: ['Kınık', 'Bayat', 'Çiğil', 'Kültürel Süreklilik'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Harita işaretleme ve bağlantı yayı çizimi',
      supportingAnimations: ['3-2-1 ThinkTimer'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['tick', 'victory'], ambientMusic: false },
    transitionToNextScene: 'Harita üzerinden Medine’ye doğru yeni tarihî döneme geçilir.',
    accessibilityNotes: ['Cevap ThinkTimer bitmeden açılmaz'],
  },
  {
    sceneId: 'scene-09a-suffe',
    title: 'Suffe: Mescid-i Nebevî’de Eğitim',
    learningObjective: 'SB.6.3.2 — Suffe’nin eğitim ve barınma kurumu olarak işlevini tanıma.',
    archetype: 'macro-focus',
    narrationScript:
      'İslam medeniyetinde eğitim faaliyetleri erken dönemden itibaren önem kazandı. Mescid-i Nebevî’nin arka kısmındaki Suffe, eğitim ve barınma amacıyla kullanılan önemli bir merkezdi.',
    narrationSegments: [
      { id: 's09a-1', text: 'İslam medeniyetinde eğitim faaliyetleri erken dönemden itibaren önem kazandı.' },
      { id: 's09a-2', text: 'Mescid-i Nebevî’nin arka kısmındaki Suffe, eğitim ve barınma amacıyla kullanılan önemli bir merkezdi.' },
    ],
    visualTransformation: {
      initialState: 'Mescid-i Nebevî Suffe bölümü fotoğrafı ve iki işlev kartı.',
      action: 'Suffe fotoğrafı ve eğitim/barınma kartları sırayla vurgulanır.',
      finalState: 'Suffe’nin hem eğitim hem barınma merkezi olduğu netleşir.',
      physicalMovement: 'Fotoğraf üzerinde yumuşak odaklanma ve kart vurgusu.',
      educationalMeaning: 'Eğitimin erken dönemden itibaren kurumsal yapı kazandığını gösterir.',
    },
    cueBeats: [
      { id: 'c09a-1', phrase: 'Suffe', visualAction: 'Mescid-i Nebevî Suffe fotoğrafı vurgulanır.', animationId: 'suffe-focus', learningPurpose: 'Suffe’nin konumunu göstermek.' },
      { id: 'c09a-2', phrase: 'eğitim ve barınma', visualAction: 'Eğitim Merkezi ve Barınma İmkânı kartları öne çıkar.', animationId: 'suffe-roles', learningPurpose: 'Çok yönlü işlevi kavratmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Mescid-i Nebevî Suffe gerçek fotoğrafı + Eğitim ve Barınma kartları.',
      cameraBehavior: 'Fotoğrafa yumuşak odak.',
    },
    typography: {
      headline: 'Suffe: Mescid-i Nebevî’de Eğitim',
      labels: ['Mescid-i Nebevî • Suffe', 'Eğitim Merkezi', 'Barınma İmkânı'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Fotoğraf odağı ve işlev kartı vurgusu',
      supportingAnimations: ['Kenarlık vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Çocuklara yönelik ilk öğretim kurumu olan Küttâb’a geçilir.',
    accessibilityNotes: ['Tek ekran = yalnızca Suffe'],
  },
  {
    sceneId: 'scene-09b-kuttab',
    title: 'Küttâb: İlk Öğretim Kurumu',
    learningObjective: 'SB.6.3.2 — Küttâb kurumlarının okuma yazma eğitimindeki rolünü tanıma.',
    archetype: 'interface-simulation',
    narrationScript:
      'Çocuklara ilk dinî bilgilerin ve okuma yazmanın öğretildiği kurumlara ise küttâb denirdi.',
    narrationSegments: [
      { id: 's09b-1', text: 'Çocuklara ilk dinî bilgilerin ve okuma yazmanın öğretildiği kurumlara ise küttâb denirdi.' },
    ],
    visualTransformation: {
      initialState: 'Tarihî Küttâb fotoğrafı ve temel öğretim maddeleri.',
      action: 'Okuma yazma, ilk dinî bilgiler ve okuryazarlık maddeleri sırayla vurgulanır.',
      finalState: 'Küttâb’ın temel öğretim işlevi tam sahne boyunca pekişir.',
      physicalMovement: 'Öğretim maddelerinin satır satır vurgulanması.',
      educationalMeaning: 'Çocuklara yönelik ilk öğretim kurumunu bağımsız sahnede öğretir.',
    },
    cueBeats: [
      { id: 'c09b-1', phrase: 'okuma yazmanın', visualAction: 'Okuma ve yazma becerileri satırı vurgulanır.', animationId: 'kuttab-lines', learningPurpose: 'Temel eğitimi somutlaştırmak.' },
      { id: 'c09b-2', phrase: 'küttâb', visualAction: 'Küttâb fotoğrafı ve başlığı vurgulanır.', animationId: 'kuttab-focus', learningPurpose: 'Kurum adını pekiştirmek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Tarihî Küttâb gerçek fotoğrafı + öğretim maddeleri.',
      cameraBehavior: 'Sabit sahne içinde net odak.',
    },
    typography: {
      headline: 'Küttâb: İlk Öğretim Kurumu',
      labels: ['Tarihî Küttâb', 'Okuma & Yazma', 'İlk Dinî Bilgiler'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Madde vurgusu ve fotoğraf odağı',
      supportingAnimations: ['Kenarlık vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 10,
    },
    soundDesign: { sfx: ['tick'], ambientMusic: false },
    transitionToNextScene: 'Yazılı metin Medine Vesikası belge görünümüne dönüşür.',
    accessibilityNotes: ['Tek ekran = yalnızca Küttâb; tüm sahne boyunca ekranda kalır'],
  },
  {
    sceneId: 'scene-10-medine-vesikasi',
    title: 'Medine Vesikası ve Toplumsal Barış',
    learningObjective: 'SB.6.3.2 — Medine Vesikası’nın farklı toplumsal gruplar arasındaki ilişkileri düzenleme işlevini kavrama.',
    archetype: 'before-after',
    narrationScript:
      'Medine’de farklı toplumsal ve dinî grupların birlikte yaşaması için ortak kurallara ihtiyaç vardı. Medine Vesikası, bu gruplar arasındaki ilişkileri ve sorumlulukları düzenleyen önemli bir belgeydi. Böylece toplumsal barışın ve birlikte yaşama anlayışının güçlendirilmesi hedeflendi.',
    narrationSegments: [
      { id: 's10-1', text: 'Medine’de farklı toplumsal ve dinî grupların birlikte yaşaması için ortak kurallara ihtiyaç vardı.' },
      { id: 's10-2', text: 'Medine Vesikası, bu gruplar arasındaki ilişkileri ve sorumlulukları düzenleyen önemli bir belgeydi.' },
      { id: 's10-3', text: 'Böylece toplumsal barışın ve birlikte yaşama anlayışının güçlendirilmesi hedeflendi.' },
    ],
    visualTransformation: {
      initialState: 'Birbirinden ayrı ve bağlantısız duran farklı toplumsal grup halkaları.',
      action: 'Ortada Medine Vesikası belgesi açılır; belgeden çıkan ortak kural ve sorumluluk çizgileri ayrı grupları ortak bir toplumsal barış çemberinde birleştirir.',
      finalState: 'Ayrık gruplar ortak yazılı kurallar etrafında birleşmiş toplumsal düzen şemasına dönüşür.',
      physicalMovement: 'Belge açılışı, bağlantı hatlarının çizilmesi ve halkaların merkezî düzene yaklaşması.',
      educationalMeaning: 'Yazılı hukuk belgesinin toplumsal barışı nasıl kurduğunu görselleştirir.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'farklı toplumsal ve dinî grupların', visualAction: 'Ayrı duran toplumsal grup alanları belirir.', animationId: 'groups-apart', learningPurpose: 'Çoklu toplumsal yapıyı göstermek.' },
      { id: 'c10-2', phrase: 'Medine Vesikası', visualAction: 'Ortada tarihî belge çerçevesi açılır.', animationId: 'vesika-open', learningPurpose: 'Düzenleyici belgeyi tanıtmak.' },
      { id: 'c10-3', phrase: 'ilişkileri ve sorumlulukları', visualAction: 'Gruplar arasında karşılıklı hak-sorumluluk çizgileri kurulur.', animationId: 'rule-links', learningPurpose: 'Hukuki bağları göstermek.' },
      { id: 'c10-4', phrase: 'toplumsal barışın', visualAction: 'Ayrı alanlar ortak barış çemberinde birleşir.', animationId: 'peace-circle', learningPurpose: 'Birlikte yaşama sonucunu vurgulamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Ayrı topluluklar → Ortak düzen şeması dönüşümü.',
      cameraBehavior: 'Merkez belgeye odaklanma ve bütünleşmeye açılma.',
    },
    typography: {
      headline: 'Medine Vesikası',
      labels: ['Farklı Gruplar', 'Medine Vesikası', 'Ortak Sorumluluk', 'Toplumsal Barış'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Ayrık düğümlerin ortak çemberde birleşmesi',
      supportingAnimations: ['Belge mührü açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: { sfx: ['soft-whoosh', 'soft-impact'], ambientMusic: false },
    transitionToNextScene: 'Belgedeki hukuk çizgileri devlet kurumlarına dönüşür.',
    accessibilityNotes: ['Belgeye uydurma maddeler yazılmaz'],
  },
  {
    sceneId: 'scene-11-tip-hukuk-kurumlar',
    title: 'Tıp, Hukuk ve Devlet Kurumları',
    learningObjective: 'SB.6.3.2 — Hz. Muhammed ve Dört Halife dönemindeki sağlık, hukuk ve yönetim gelişmelerini ilişkilendirme.',
    archetype: 'process-flow',
    narrationScript:
      'Bu dönemde sağlık, hukuk ve devlet yönetimi alanlarında da önemli gelişmeler yaşandı. Hz. Muhammed’in sağlıkla ilgili tavsiyeleri Tıbb-ı Nebevî olarak anıldı. Dört Halife döneminde devlet işleri geliştikçe kadılık makamı ve Beytülmal gibi kurumlar oluşturuldu. Kur’an-ı Kerim Hz. Ebu Bekir döneminde kitap hâline getirildi, Hz. Osman döneminde çoğaltıldı. Hicri takvim ise Hz. Ömer döneminde uygulanmaya başlandı.',
    narrationSegments: [
      { id: 's11-1', text: 'Bu dönemde sağlık, hukuk ve devlet yönetimi alanlarında da önemli gelişmeler yaşandı. Hz. Muhammed’in sağlıkla ilgili tavsiyeleri Tıbb-ı Nebevî olarak anıldı.' },
      { id: 's11-2', text: 'Dört Halife döneminde devlet işleri geliştikçe kadılık makamı ve Beytülmal gibi kurumlar oluşturuldu.' },
      { id: 's11-3', text: 'Kur’an-ı Kerim Hz. Ebu Bekir döneminde kitap hâline getirildi, Hz. Osman döneminde çoğaltıldı. Hicri takvim ise Hz. Ömer döneminde uygulanmaya başlandı.' },
    ],
    visualTransformation: {
      initialState: 'Üç aşamalı kurumsal gelişim akış hattı.',
      action: '1. aşamada Tıbb-ı Nebevî ve erken sağlık alanı belirir; 2. aşamada Kadılık (hukuk) ve Beytülmal (hazine) bağlantısı kurulur; 3. aşamada zaman çizelgesinde Hz. Ebu Bekir (kitaplaştırma), Hz. Osman (çoğaltma) ve Hz. Ömer (Hicri takvim) noktaları sırayla açılır.',
      finalState: 'Sağlık, hukuk-maliye ve yazılı miras kurumları zaman noktalarıyla bütünleşir.',
      physicalMovement: 'Üç aşamalı akış çizgisi, kurum düğümlerinin açılması ve kronolojik işaretler.',
      educationalMeaning: 'Dört Halife dönemindeki kurumsallaşmayı alanlarıyla birlikte öğretir.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'Tıbb-ı Nebevî', visualAction: 'Sağlık aşaması ve koruyucu sağlık simgesi açılır.', animationId: 'health-stage', learningPurpose: 'Erken sağlık anlayışını tanıtmak.' },
      { id: 'c11-2', phrase: 'kadılık makamı', visualAction: 'Hukuk ve adalet mekanizması bağlantısı kurulur.', animationId: 'kadi-node', learningPurpose: 'Yargı kurumunu göstermek.' },
      { id: 'c11-3', phrase: 'Beytülmal', visualAction: 'Devlet hazinesi akış modeli açılır.', animationId: 'beytulmal-node', learningPurpose: 'Maliye kurumunu göstermek.' },
      { id: 'c11-4', phrase: 'Hz. Ebu Bekir döneminde', visualAction: 'Kitaplaştırma zaman noktası işaretlenir.', animationId: 'ebubekir-step', learningPurpose: 'İlk yazılı derlemeyi konumlandırmak.' },
      { id: 'c11-5', phrase: 'Hz. Osman döneminde', visualAction: 'Çoğaltma ve yayılım bağlantısı çizilir.', animationId: 'osman-step', learningPurpose: 'Metnin korunmasını göstermek.' },
      { id: 'c11-6', phrase: 'Hz. Ömer döneminde', visualAction: 'Hicri takvim başlangıç noktası belirir.', animationId: 'omer-step', learningPurpose: 'Takvim düzenlemesini bağlamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Üç aşamalı kurumsal süreç akışı.',
      cameraBehavior: 'Aşamalar arası yumuşak odak geçişi.',
    },
    typography: {
      headline: 'Sağlık, Hukuk ve Devlet Kurumları',
      labels: ['Tıbb-ı Nebevî', 'Kadılık & Beytülmal', 'Hz. Ebu Bekir', 'Hz. Osman', 'Hz. Ömer • Hicri Takvim'],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'Çok aşamalı süreç ve zaman çizgisi akışı',
      supportingAnimations: ['Kurum bağlantı çizgileri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 34,
    },
    soundDesign: { sfx: ['tick', 'soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Zaman çizelgesi Emevî dönemine ilerler.',
    accessibilityNotes: ['Erken sağlık çadırı modern hastaneyle eşitlenmez'],
  },
  {
    sceneId: 'scene-12-emeviler-endulus',
    title: 'Emevîler ve Endülüs',
    learningObjective: 'SB.6.3.2 — Emevî dönemindeki siyasi ve kültürel gelişmeleri kavrama.',
    archetype: 'timeline-map',
    narrationScript:
      'Emevîler döneminde Abdülmelik zamanında İslam parasının standartlaştırılması ve Arapçanın resmî yönetim dili hâline getirilmesi önemli gelişmelerdi. İspanya’da kurulan Endülüs Emevî Devleti ise kütüphaneleri, bilimsel faaliyetleri ve Kurtuba Ulu Camii gibi eserleriyle tanındı. Ancak Emevî yönetiminde Arap olmayan Müslümanlara yönelik mevali politikası toplumsal eşitsizliklere neden oldu.',
    narrationSegments: [
      { id: 's12-1', text: 'Emevîler döneminde Abdülmelik zamanında İslam parasının standartlaştırılması ve Arapçanın resmî yönetim dili hâline getirilmesi önemli gelişmelerdi.' },
      { id: 's12-2', text: 'İspanya’da kurulan Endülüs Emevî Devleti ise kütüphaneleri, bilimsel faaliyetleri ve Kurtuba Ulu Camii gibi eserleriyle tanındı.' },
      { id: 's12-3', text: 'Ancak Emevî yönetiminde Arap olmayan Müslümanlara yönelik mevali politikası toplumsal eşitsizliklere neden oldu.' },
    ],
    visualTransformation: {
      initialState: 'Emevî dönemi zaman ekseni ve Batı Akdeniz / İberya şematik harita alanı.',
      action: 'Abdülmelik döneminde para standardizasyonu ve resmî dil belgesi belirginleşir; harita İspanya/Endülüs ve Kurtuba’ya kayar, kütüphane-bilim aktarım çizgileri oluşur; son bölümde mevali politikasının toplumsal eşitsizlik dengesizliği şematik terazi/katmanla gösterilir.',
      finalState: 'Yönetim, Endülüs bilim mirası ve mevali eşitsizliği dengeli biçimde özetlenir.',
      physicalMovement: 'Para standartlaşma dönüşümü, harita/bölge kayışı ve eşitsizlik karşılaştırma şeması.',
      educationalMeaning: 'Emevî dönemini hem kurumsal/bilimsel katkılarıyla hem toplumsal sorunlarıyla dengeli kavratır.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'İslam parasının standartlaştırılması', visualAction: 'Dinar standartlaşma dönüşümü görünür.', animationId: 'coin-std', learningPurpose: 'Ekonomik birliği göstermek.' },
      { id: 'c12-2', phrase: 'Arapçanın resmî yönetim dili', visualAction: 'Yönetim belgesi üzerinde resmî dil vurgulanır.', animationId: 'official-lang', learningPurpose: 'İdari birliği göstermek.' },
      { id: 'c12-3', phrase: 'Endülüs Emevî Devleti', visualAction: 'Batı Akdeniz ve İspanya/Endülüs bölgesi vurgulanır.', animationId: 'andalusia-map', learningPurpose: 'Coğrafi yayılımı göstermek.' },
      { id: 'c12-4', phrase: 'Kurtuba Ulu Camii', visualAction: 'Kurtuba Ulu Camii ve kütüphane bilim hatları belirir.', animationId: 'cordoba-focus', learningPurpose: 'Kültürel ve bilimsel mirası tanıtmak.' },
      { id: 'c12-5', phrase: 'mevali politikası', visualAction: 'Toplumsal eşitsizlik karşılaştırma şeması açılır.', animationId: 'mevali-compare', learningPurpose: 'Eleştirel tarihî değerlendirme yapmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Zaman ekseni + Batı Akdeniz şematik harita & mevali karşılaştırması.',
      cameraBehavior: 'Şam/yönetim odağından İspanya Endülüs bölgesine pan.',
    },
    typography: {
      headline: 'Emevîler ve Endülüs',
      labels: ['Abdülmelik • Para & Dil', 'Endülüs • Kurtuba', 'Kütüphaneler', 'Mevali Politikası'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Zaman ekseni, harita panı ve karşılaştırma dönüşümü',
      supportingAnimations: ['Bilgi aktarım çizgileri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: { sfx: ['soft-whoosh', 'tick'], ambientMusic: false },
    transitionToNextScene: 'Endülüs’ten Bağdat’a doğru hareket edilir.',
    accessibilityNotes: ['Mevali politikası dengeli tarihsel bağlamda sunulur'],
  },
  {
    sceneId: 'scene-13-beytulhikme',
    title: 'Beytülhikme: Bilginin Yolculuğu',
    learningObjective: 'SB.6.3.2 — Abbâsî döneminde tercüme faaliyetlerinin insanlığın ortak mirasına katkısını kavrama.',
    archetype: 'interface-simulation',
    narrationScript:
      'Abbâsîler döneminde Bağdat’ta kurulan Beytülhikme, bilim ve tercüme faaliyetlerinin önemli merkezlerinden biriydi. Farklı medeniyetlerin oluşturduğu eserler Arapçaya çevrildi. Böylece eski bilgiler korundu, incelendi ve yeni çalışmalar için temel oluşturdu. Bilgi, bir toplumdan diğerine aktarılarak gelişmeye devam etti.',
    narrationSegments: [
      { id: 's13-1', text: 'Abbâsîler döneminde Bağdat’ta kurulan Beytülhikme, bilim ve tercüme faaliyetlerinin önemli merkezlerinden biriydi.' },
      { id: 's13-2', text: 'Farklı medeniyetlerin oluşturduğu eserler Arapçaya çevrildi.' },
      { id: 's13-3', text: 'Böylece eski bilgiler korundu, incelendi ve yeni çalışmalar için temel oluşturdu. Bilgi, bir toplumdan diğerine aktarılarak gelişmeye devam etti.' },
    ],
    visualTransformation: {
      initialState: 'Bağdat konumu ve koyu renkli dijital arşiv/tercüme simülasyon penceresi.',
      action: 'Antik Yunan, Hint ve diğer geleneklerden kaynak eserler seçilir; sayfa açılır ve tercüme katmanı Arapça bilgi arşivine dönüşür; ardından matematik, tıp ve felsefe dallarına bilgi ağı yayılır.',
      finalState: 'Bilginin korunup çevrilerek geliştirildiği canlı bilgi ağı bütünüyle görünür.',
      physicalMovement: 'Kaynak seçimi, satır tercüme dönüşümü ve bilgi ağının dallanması.',
      educationalMeaning: 'Bilginin tek bir medeniyete ait olmadığını, aktarımla büyüdüğünü öğretir.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: 'Bağdat’ta kurulan Beytülhikme', visualAction: 'Haritada Bağdat konumu ve simülasyon penceresi açılır.', animationId: 'baghdad-open', learningPurpose: 'Merkezi konumlandırmak.' },
      { id: 'c13-2', phrase: 'Farklı medeniyetlerin oluşturduğu eserler', visualAction: 'Antik Yunan ve Hint kaynak eserleri arşiv alanına girer.', animationId: 'source-books', learningPurpose: 'Çoklu bilgi kaynaklarını göstermek.' },
      { id: 'c13-3', phrase: 'Arapçaya çevrildi', visualAction: 'Metin satırları tercüme katmanına dönüşür.', animationId: 'translate-flow', learningPurpose: 'Tercüme sürecini somutlaştırmak.' },
      { id: 'c13-4', phrase: 'yeni çalışmalar için temel oluşturdu', visualAction: 'Matematik, tıp ve felsefe düğümlerine ağ çizilir.', animationId: 'science-network', learningPurpose: 'Bilimsel üretimi göstermek.' },
      { id: 'c13-5', phrase: 'aktarılarak gelişmeye devam etti', visualAction: 'Açılıştaki medeniyetler arası bağlantı hattı yeniden parlar.', animationId: 'heritage-link', learningPurpose: 'Ana fikri bağlamak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Koyu (#0F172A) dijital kütüphane tercüme simülasyonu + StagePointerCursor.',
      cameraBehavior: 'Kaynak kitaptan bilgi ağının bütününe geri çekilme.',
    },
    typography: {
      headline: 'Beytülhikme: Bilginin Yolculuğu',
      labels: ['Bağdat • Beytülhikme', 'Yunan & Hint Kaynakları', 'Tercüme Süreci', 'Matematik • Tıp • Felsefe'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Eser tercüme dönüşümü ve bilgi ağı yayılımı',
      supportingAnimations: ['İmleç seçimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 30,
    },
    soundDesign: { sfx: ['soft-pop', 'soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Bilgi ağı içindeki tıp bağlantısı büyüyerek İbn-i Sina’ya geçer.',
    accessibilityNotes: ['Beytülhikme tek merkez değil, önemli merkezlerden biri olarak anlatılır'],
  },
  {
    sceneId: 'scene-14-ibni-sina',
    title: 'İbn-i Sina ve Tıp Bilimi',
    learningObjective: 'SB.6.3.2 — İbn-i Sina’nın tıp bilimine katkısını ve eserinin etkisini öğrenme.',
    archetype: 'macro-focus',
    narrationScript:
      'İslam medeniyetinin yetiştirdiği önemli bilim insanlarından biri İbn-i Sina’ydı. 980 ile 1037 yılları arasında yaşayan İbn-i Sina, el-Kânûn fi’t-Tıbb adlı eserinde tıp bilgilerini sistemli biçimde ele aldı. Bu eser farklı dillere çevrildi ve Avrupa’daki tıp eğitimini uzun süre etkiledi.',
    narrationSegments: [
      { id: 's14-1', text: 'İslam medeniyetinin yetiştirdiği önemli bilim insanlarından biri İbn-i Sina’ydı.' },
      { id: 's14-2', text: '980 ile 1037 yılları arasında yaşayan İbn-i Sina, el-Kânûn fi’t-Tıbb adlı eserinde tıp bilgilerini sistemli biçimde ele aldı.' },
      { id: 's14-3', text: 'Bu eser farklı dillere çevrildi ve Avrupa’daki tıp eğitimini uzun süre etkiledi.' },
    ],
    visualTransformation: {
      initialState: 'El-Kânûn fi’t-Tıbb eser kapağı ve 980–1037 zaman şeridi.',
      action: 'Eser kapağına yaklaşılır, sayfalar açılarak sistemli tıp şeması katmanları görünür; ardından eserin Latince ve farklı dillere çevrilerek Avrupa tıp eğitimine uzanan coğrafi aktarım hatları çizilir.',
      finalState: 'Eserin sistemli yapısı ve kıtalararası bilimsel etkisi netleşir.',
      physicalMovement: 'Kitap sayfası açılışı, katmanlı şema belirginleşmesi ve yayılım çizgileri.',
      educationalMeaning: 'Bilimsel bir eserin nasıl sistemleştirilip dünyaya aktarıldığını gösterir.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'İbn-i Sina’ydı', visualAction: 'İbn-i Sina başlık kartı ve eser çerçevesi belirir.', animationId: 'ibnisina-intro', learningPurpose: 'Bilim insanını tanıtmak.' },
      { id: 'c14-2', phrase: '980 ile 1037 yılları', visualAction: '980–1037 zaman aralığı çizilir.', animationId: 'lifespan-bar', learningPurpose: 'Tarihî dönemi yerleştirmek.' },
      { id: 'c14-3', phrase: 'el-Kânûn fi’t-Tıbb', visualAction: 'Eser kapağı açılarak sistemli tıp katmanları görünür.', animationId: 'canon-open', learningPurpose: 'Temel eseri incelemek.' },
      { id: 'c14-4', phrase: 'farklı dillere çevrildi', visualAction: 'Çeviri halkaları ve aktarım okları çıkar.', animationId: 'canon-translate', learningPurpose: 'Bilginin yayılımını göstermek.' },
      { id: 'c14-5', phrase: 'tıp eğitimini uzun süre etkiledi', visualAction: 'Avrupa üniversite merkezlerine bağlantı çizilir.', animationId: 'europe-impact', learningPurpose: 'Evrensel etkiyi göstermek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'El-Kânûn fi’t-Tıbb şematik kitap açılımı + aktarım ağı.',
      cameraBehavior: 'Eser kapağına makro yaklaşım.',
    },
    typography: {
      headline: 'İbn-i Sina ve Tıp Bilimi',
      labels: ['980–1037', 'el-Kânûn fi’t-Tıbb', 'Çeviri & Yayılım', 'Avrupa Tıp Eğitimi'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Kitap açılımı ve coğrafi aktarım çizimi',
      supportingAnimations: ['Zaman aralığı çizgisi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Kitap sayfası süsleme sanatlarına dönüşür.',
    accessibilityNotes: ['Sahte anatomi veya tarih dışı tıp aleti çizilmez'],
  },
  {
    sceneId: 'scene-15a-kitap-sanatlari',
    title: 'Kitap Sanatları: Hüsn-ü Hat ve Tezhip',
    learningObjective: 'SB.6.3.2 — İslam medeniyetinin kitap ve süsleme sanatlarını tanıma.',
    archetype: 'spatial-transformation',
    narrationScript:
      'İslam medeniyetinde kitap ve süsleme sanatları da gelişti. Güzel yazı sanatına hüsn-ü hat, el yazması eserleri altın ve çeşitli bezemelerle süsleme sanatına ise tezhip denildi.',
    narrationSegments: [
      { id: 's15a-1', text: 'İslam medeniyetinde kitap ve süsleme sanatları da gelişti.' },
      { id: 's15a-2', text: 'Güzel yazı sanatına hüsn-ü hat, el yazması eserleri altın ve çeşitli bezemelerle süsleme sanatına ise tezhip denildi.' },
    ],
    visualTransformation: {
      initialState: 'Hüsn-ü Hat ve Tezhip eserleri yan yana sergilenir.',
      action: 'Önce Hüsn-ü Hat levhası vurgulanır, ardından altın yaldızlı Tezhip eseri yakınlaşır.',
      finalState: 'Kitap sanatlarının iki temel dalı gerçek örneklerle pekişir.',
      physicalMovement: 'Eser çerçevelerinin odak ve yakınlaşma hareketi.',
      educationalMeaning: 'Gerçek müze örnekleriyle güzel yazı ve süsleme sanatını ayırır.',
    },
    cueBeats: [
      { id: 'c15a-1', phrase: 'hüsn-ü hat', visualAction: 'Hüsn-ü Hat levhası vurgulanır ve yakınlaşır.', animationId: 'hat-focus', learningPurpose: 'Güzel yazı sanatını tanıtmak.' },
      { id: 'c15a-2', phrase: 'tezhip', visualAction: 'Altın yaldızlı Tezhip eseri vurgulanır.', animationId: 'tezhip-focus', learningPurpose: 'Süsleme sanatını göstermek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Wikimedia telifsiz Hüsn-ü Hat ve Tezhip gerçek fotoğrafları.',
      cameraBehavior: 'Soldan sağa sanat eserleri odak geçişi.',
    },
    typography: {
      headline: 'Kitap Sanatları: Hüsn-ü Hat ve Tezhip',
      labels: ['Hüsn-ü Hat', 'Tezhip'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Görsel odak ve yakınlaşma',
      supportingAnimations: ['Kenarlık vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: { sfx: ['soft-whoosh'], ambientMusic: false },
    transitionToNextScene: 'Kitap sanatlarından mimari anıta geçilir.',
    accessibilityNotes: ['Tek ekran = kitap sanatları; dikey levha object-contain ile sığdırılır'],
  },
  {
    sceneId: 'scene-15b-samerra-mimari',
    title: 'İslam Mimarisi: Samerra Ulu Camii',
    learningObjective: 'SB.6.3.2 — Abbâsî dönemi mimari mirasını Samerra Ulu Camii örneğiyle tanıma.',
    archetype: 'macro-focus',
    narrationScript:
      'Mimari alanda Abbâsî döneminde inşa edilen Samerra Ulu Camii, sarmal minaresiyle dikkat çeken önemli bir eserdir.',
    narrationSegments: [
      { id: 's15b-1', text: 'Mimari alanda Abbâsî döneminde inşa edilen Samerra Ulu Camii, sarmal minaresiyle dikkat çeken önemli bir eserdir.' },
    ],
    visualTransformation: {
      initialState: 'Samerra Ulu Camii ve Malviya sarmal minaresi fotoğrafı.',
      action: 'Kamera sarmal minareye yavaşça yakınlaşır ve mimari bilgi kartı vurgulanır.',
      finalState: 'Sarmal minare formu net biçimde kavranır.',
      physicalMovement: 'Fotoğraf üzerinde kontrollü detail zoom.',
      educationalMeaning: 'Ham bina çizimi yerine gerçek fotoğraf ile mimari özgünlüğü gösterir.',
    },
    cueBeats: [
      { id: 'c15b-1', phrase: 'Samerra Ulu Camii', visualAction: 'Samerra Ulu Camii bilgi kartı vurgulanır.', animationId: 'samarra-card', learningPurpose: 'Abbâsî eserini tanıtmak.' },
      { id: 'c15b-2', phrase: 'sarmal minaresiyle', visualAction: 'Sarmal minare fotoğrafı yakınlaşır.', animationId: 'spiral-zoom', learningPurpose: 'Mimari formu kavratmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Samerra Ulu Camii gerçek fotoğrafı + mimari özellik kartı.',
      cameraBehavior: 'Sarmal minareye detail zoom.',
    },
    typography: {
      headline: 'İslam Mimarisi: Samerra Ulu Camii',
      labels: ['Abbâsî Dönemi', 'Sarmal Minare'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Kontrollü yakınlaşma',
      supportingAnimations: ['Mimari özellik vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 11,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Sanat ve mimari eserleri ortak miras kompozisyonunda birleşir.',
    accessibilityNotes: ['Tek ekran = tek mimari eser'],
  },
  {
    sceneId: 'scene-16-ortak-miras-katkisi',
    title: 'Ortak Miras: Medeniyetlerin Birbirine Katkısı',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — Türk ve İslam medeniyetinin katkılarını ortak miras kavramıyla ilişkilendirme.',
    archetype: 'process-flow',
    narrationScript:
      'Türkistan’daki ilk Türk devletleri yönetim, hukuk, askerî teşkilatlanma ve kültür alanlarında önemli miras bıraktı. İslam medeniyeti ise eğitim, bilim, sağlık, hukuk, sanat ve mimari alanlarında insanlığın bilgi birikimine katkı sağladı. Farklı toplumların bu birikimleri koruması ve geliştirmesiyle ortak medeniyet mirası oluştu.',
    narrationSegments: [
      { id: 's16-1', text: 'Türkistan’daki ilk Türk devletleri yönetim, hukuk, askerî teşkilatlanma ve kültür alanlarında önemli miras bıraktı.' },
      { id: 's16-2', text: 'İslam medeniyeti ise eğitim, bilim, sağlık, hukuk, sanat ve mimari alanlarında insanlığın bilgi birikimine katkı sağladı.' },
      { id: 's16-3', text: 'Farklı toplumların bu birikimleri koruması ve geliştirmesiyle ortak medeniyet mirası oluştu.' },
    ],
    visualTransformation: {
      initialState: 'Solda Türkistan birikim alanı, sağda İslam medeniyeti birikim alanı.',
      action: 'Her iki alanın temel katkıları belirir; ardından iki alan arasında tarihî aktarım ve etkileşim çizgileri örülerek ortada Ortak İnsanlık Mirası çekirdeğinde birleşir.',
      finalState: 'İki farklı birikimin birbirini tamamlayarak ortak mirası büyüttüğü bütüncül ağ.',
      physicalMovement: 'İki taraftan merkeze akan bilgi hatları ve birleşen miras çekirdeği.',
      educationalMeaning: 'Videonun ana fikrini (ortak insanlık mirası) zirve noktasında somutlaştırır.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: 'yönetim, hukuk, askerî teşkilatlanma', visualAction: 'Solda Türkistan miras alanı düğümleri açılır.', animationId: 'turkistan-pool', learningPurpose: 'İlk Türk devletlerinin katkılarını özetlemek.' },
      { id: 'c16-2', phrase: 'eğitim, bilim, sağlık', visualAction: 'Sağda İslam medeniyeti alanı düğümleri açılır.', animationId: 'islam-pool', learningPurpose: 'İslam medeniyetinin katkılarını özetlemek.' },
      { id: 'c16-3', phrase: 'koruması ve geliştirmesiyle', visualAction: 'İki alan arasında aktarım hatları çizilir.', animationId: 'bridge-streams', learningPurpose: 'Etkileşimi ve aktarımı göstermek.' },
      { id: 'c16-4', phrase: 'ortak medeniyet mirası', visualAction: 'Ortada Ortak İnsanlık Mirası çekirdeği tamamlanır.', animationId: 'common-heritage', learningPurpose: 'Bütüncül ana fikre ulaşmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'İki kaynaktan merkeze akan etkileşim ağı.',
      cameraBehavior: 'İki kanattan merkez senteze odaklanma.',
    },
    typography: {
      headline: 'İnsanlığın Ortak Mirası',
      labels: ['Türkistan Mirası', 'İslam Medeniyeti Mirası', 'Ortak Medeniyet Mirası'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Çift yönlü bilgi akışı ve sentez birleşmesi',
      supportingAnimations: ['Alan etiketleri'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: { sfx: ['soft-impact', 'victory'], ambientMusic: false },
    transitionToNextScene: 'Kompozisyon sadeleşerek özet bilgi haritasına geçer.',
    accessibilityNotes: ['İki medeniyet eşitlenmez, birbirini tamamlayan katkılar olarak gösterilir'],
  },
  {
    sceneId: 'scene-17-bilgileri-hatirlayalim',
    title: 'Bilgileri Hatırlayalım',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — Ana kavramları ilişkilendirerek hatırlama.',
    archetype: 'data-visualization',
    narrationScript:
      'Hatırlayalım: Hunlar, Göktürkler ve Uygurlar Türk tarihinin önemli devletleridir. Kut, kurultay ve töre Türk devlet yönetiminin temel kavramlarındandır. Uygurların yerleşik yaşamı sanat ve mimariyi geliştirmiştir. İslam medeniyetinde ise eğitim, hukuk, bilim ve sanat alanlarında önemli eserler ve kurumlar ortaya çıkmıştır.',
    narrationSegments: [
      { id: 's17-1', text: 'Hatırlayalım: Hunlar, Göktürkler ve Uygurlar Türk tarihinin önemli devletleridir.' },
      { id: 's17-2', text: 'Kut, kurultay ve töre Türk devlet yönetiminin temel kavramlarındandır. Uygurların yerleşik yaşamı sanat ve mimariyi geliştirmiştir.' },
      { id: 's17-3', text: 'İslam medeniyetinde ise eğitim, hukuk, bilim ve sanat alanlarında önemli eserler ve kurumlar ortaya çıkmıştır.' },
    ],
    visualTransformation: {
      initialState: 'İlişkisel kavram haritası düğüm iskeleti.',
      action: 'Devletler, yönetim kavramları, yerleşik kültür ve İslam medeniyeti kurumları birbiriyle bağlantılı bilgi grafiği/ağı olarak çizilir; altta ana mesaj belirir.',
      finalState: 'PowerPoint kutuları yerine canlı ilişkisel kavram ağı tamamlanır.',
      physicalMovement: 'Kavram düğümlerinin ve bağlantı dallarının sırayla çizilmesi.',
      educationalMeaning: 'Kavramları ezber yerine ilişki ağı içinde hatırlatır.',
    },
    cueBeats: [
      { id: 'c17-1', phrase: 'Hunlar, Göktürkler ve Uygurlar', visualAction: 'Devletler dalı sırayla çizilir.', animationId: 'branch-states', learningPurpose: 'Kronolojik devletleri hatırlatmak.' },
      { id: 'c17-2', phrase: 'Kut, kurultay ve töre', visualAction: 'Yönetim kavramları düğümleri bağlanır.', animationId: 'branch-gov', learningPurpose: 'Devlet yönetimini hatırlatmak.' },
      { id: 'c17-3', phrase: 'sanat ve mimariyi', visualAction: 'Yerleşik yaşam ve kültür bağlantısı açılır.', animationId: 'branch-culture', learningPurpose: 'Kültürel dönüşümü pekiştirmek.' },
      { id: 'c17-4', phrase: 'eğitim, hukuk, bilim ve sanat', visualAction: 'Suffe, Medine Vesikası, Beytülhikme ve İbn-i Sina dalları tamamlanır.', animationId: 'branch-islam', learningPurpose: 'İslam medeniyeti katkılarını özetlemek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'İlişkisel kavram ağı (mind-map grafiği).',
      cameraBehavior: 'Merkezden dallara dengeli görünüm.',
    },
    typography: {
      headline: 'Bilgileri Hatırlayalım',
      labels: ['Medeniyet, birikimin kuşaktan kuşağa aktarılmasıyla gelişir.'],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'Bilgi haritası dallanma çizimi',
      supportingAnimations: ['Ana mesaj bandı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: { sfx: ['soft-pop'], ambientMusic: false },
    transitionToNextScene: 'Ana mesaj küçülerek 3 soruluk kontrol alanına geçer.',
    accessibilityNotes: ['PowerPoint kart düzeni değil, bağlantılı bilgi ağı'],
  },
  {
    sceneId: 'scene-18-ogrenmeyi-kontrol-edelim',
    title: 'Öğrenmeyi Kontrol Edelim',
    learningObjective: 'SB.6.3.1 ve SB.6.3.2 kazanımlarına ilişkin çıkarım yapabilme.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi öğrendiklerimizi üç kısa soruyla kontrol edelim. Birinci soru: Türk devletlerinde hükümdarın yetkilerini sınırlandıran yazısız hukuk kurallarına ne ad verilirdi? Doğru cevap töre. Töre, hükümdarın da uymak zorunda olduğu hukuk düzeniydi. İkinci soru: Uygurların yerleşik hayata geçmesi hangi kültürel gelişmeyi desteklemiştir? Doğru cevap kalıcı mimari eserlerin ve minyatür sanatının gelişmesini. Şehirleşme ile birlikte kalıcı yapılar ve sanat gelişti. Üçüncü soru: Farklı medeniyetlere ait eserlerin çevrilerek korunması ve geliştirilmesi hangi insanlık değerine katkı sağlar? Doğru cevap insanlığın ortak bilimsel ve kültürel mirasına. Bilgi paylaşıldıkça büyür.',
    narrationSegments: [
      { id: 's18-intro', text: 'Şimdi öğrendiklerimizi üç kısa soruyla kontrol edelim.' },
      {
        id: 's18-q1',
        text: 'Birinci soru: Türk devletlerinde hükümdarın yetkilerini sınırlandıran yazısız hukuk kurallarına ne ad verilirdi?',
        pauseAfterSec: 3.2,
      },
      { id: 's18-a1', text: 'Doğru cevap töre. Töre, hükümdarın da uymak zorunda olduğu hukuk düzeniydi.' },
      {
        id: 's18-q2',
        text: 'İkinci soru: Uygurların yerleşik hayata geçmesi hangi kültürel gelişmeyi desteklemiştir?',
        pauseAfterSec: 3.2,
      },
      { id: 's18-a2', text: 'Doğru cevap kalıcı mimari eserlerin ve minyatür sanatının gelişmesini. Şehirleşme ile birlikte kalıcı yapılar ve sanat gelişti.' },
      {
        id: 's18-q3',
        text: 'Üçüncü soru: Farklı medeniyetlere ait eserlerin çevrilerek korunması ve geliştirilmesi hangi insanlık değerine katkı sağlar?',
        pauseAfterSec: 3.2,
      },
      { id: 's18-a3', text: 'Doğru cevap insanlığın ortak bilimsel ve kültürel mirasına. Bilgi paylaşıldıkça büyür.' },
    ],
    visualTransformation: {
      initialState: 'Tek seferde yalnızca 1. soru alanı ve 3 saniyelik ThinkTimer görünür.',
      action: 'Her soru için önce soru + 3-2-1 sayacı çalışır; yalnızca cevap segmenti başladığında cevap ve görsel mantığı açılır; ardından sonraki soruya geçilir.',
      finalState: 'Üç soru da düşünme süresi korunarak aşamalı yanıtlanır.',
      physicalMovement: 'Aşama geçişleri, 3-2-1 sayaç ilerleyişi ve cevabın görsel mantık diyagramıyla açılması.',
      educationalMeaning: 'Öğrencinin düşünme alanını koruyarak aktif çıkarım yapmasını sağlar.',
    },
    cueBeats: [
      { id: 'c18-1', phrase: 'Doğru cevap töre', visualAction: '1. sorunun cevabı ve yetki sınırı şeması açılır.', animationId: 'q1-ans', learningPurpose: 'Töre kavramını doğrulamak.' },
      { id: 'c18-2', phrase: 'İkinci soru', visualAction: '2. soru sahnesine geçilir.', animationId: 'q2-stage', learningPurpose: 'İkinci soruyu sunmak.' },
      { id: 'c18-3', phrase: 'Doğru cevap kalıcı mimari', visualAction: '2. sorunun cevabı ve şehir-minyatür mantığı açılır.', animationId: 'q2-ans', learningPurpose: 'Yerleşik yaşam sonucunu doğrulamak.' },
      { id: 'c18-4', phrase: 'Üçüncü soru', visualAction: '3. soru sahnesine geçilir.', animationId: 'q3-stage', learningPurpose: 'Üçüncü soruyu sunmak.' },
      { id: 'c18-5', phrase: 'Doğru cevap insanlığın ortak', visualAction: '3. sorunun cevabı ve bilgi aktarım ağı açılır.', animationId: 'q3-ans', learningPurpose: 'Ortak miras çıkarımını pekiştirmek.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Tekil soru aşaması + görsel mantık diyagramı.',
      secondaryVisual: 'ThinkTimer (y=588).',
      cameraBehavior: 'Sorular arası temiz aşama geçişi.',
    },
    typography: {
      headline: 'Öğrenmeyi Kontrol Edelim',
      labels: ['Soru 1 / 3', 'Soru 2 / 3', 'Soru 3 / 3'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Aşamalı soru-cevap ve görsel mantık açılımı',
      supportingAnimations: ['3-2-1 ThinkTimer'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 54,
    },
    soundDesign: { sfx: ['tick', 'victory'], ambientMusic: false },
    transitionToNextScene: 'Soru alanı kapanış kompozisyonuna geçer.',
    accessibilityNotes: ['3 soru aynı anda gösterilmez; cevap süre bitmeden açılmaz'],
  },
  {
    sceneId: 'scene-19-kapanis-ortak-miras',
    title: 'Kapanış: Geçmişten Geleceğe Ortak Miras',
    learningObjective: 'SB.6.3.1 & SB.6.3.2 — Ortak miras kavramı üzerine düşünme ve çıkarım yapma.',
    archetype: 'before-after',
    narrationScript:
      'Geçmişte oluşturulan her bilgi, her eser ve her kurum gelecek nesillere bir miras bırakır. Peki, bugün biz hangi bilgileri koruyup geliştirerek geleceğe aktaracağız? Unutma, insanlığın ortak mirası birlikte üretilen ve paylaşılan bilgilerle büyür.',
    narrationSegments: [
      { id: 's19-1', text: 'Geçmişte oluşturulan her bilgi, her eser ve her kurum gelecek nesillere bir miras bırakır.' },
      { id: 's19-2', text: 'Peki, bugün biz hangi bilgileri koruyup geliştirerek geleceğe aktaracağız?', pauseAfterSec: 1.0 },
      { id: 's19-3', text: 'Unutma, insanlığın ortak mirası birlikte üretilen ve paylaşılan bilgilerle büyür.' },
    ],
    visualTransformation: {
      initialState: 'Açılıştaki Türkistan harita alanı ile el yazması bilim eseri alanı.',
      action: 'Bu kez iki alan arasındaki bağlantı hattı güçlüdür; Türkistan birikimi ve İslam medeniyeti katkıları geleceğe uzanan ortak miras çizgisinde birleşir ve son mesaj belirir.',
      finalState: 'Geçmişin birikimi, geleceğin temelidir mesajıyla sade ve güçlü kapanış.',
      physicalMovement: 'İki kaynağın birleşerek geleceğe doğru çizgi uzatması.',
      educationalMeaning: 'Açılıştaki soruyu kapatarak öğrenciyi bugünkü sorumluluğu üzerine düşündürür.',
    },
    cueBeats: [
      { id: 'c19-1', phrase: 'miras bırakır', visualAction: 'Türkistan ve İslam medeniyeti kaynakları birleşir.', animationId: 'merge-sources', learningPurpose: 'Açılıştaki bağı tamamlamak.' },
      { id: 'c19-2', phrase: 'geleceğe aktaracağız', visualAction: 'Bilgi bağlantıları geleceğe doğru uzanır.', animationId: 'future-ray', learningPurpose: 'Gelecek sorumluluğunu düşündürmek.' },
      { id: 'c19-3', phrase: 'birlikte üretilen', visualAction: 'Son mesaj: Geçmişin birikimi, geleceğin temelidir.', animationId: 'final-quote', learningPurpose: 'Ana düşünceyle kapatmak.' },
    ],
    visualLayers: {
      background: 'VideoStageFrame (sosyal).',
      primaryVisual: 'Birleşen harita + el yazması ortak miras kompozisyonu.',
      cameraBehavior: 'Sakin, geniş final kadrajı.',
    },
    typography: {
      headline: 'Geçmişten Geleceğe Ortak Miras',
      labels: ['Geçmişin birikimi, geleceğin temelidir.'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Kaynak birleşimi ve gelecek hattı uzaması',
      supportingAnimations: ['Final mesajı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: { sfx: ['victory'], ambientMusic: false },
    transitionToNextScene: 'Yumuşak geçişle sonlanır.',
    accessibilityNotes: ['Yüksek kontrastlı sade kapanış'],
  },
];

const scenes: PreviewSceneDefinition[] = TURKISTAN_ORTAK_MIRAS_PLANS.map((plan, idx) => ({
  id: plan.sceneId,
  order: idx + 1,
  title: plan.title,
  subtitle: plan.learningObjective.replace(/^SB\.6\.3\.[12](?:\s*&\s*SB\.6\.3\.[12])?\s*—\s*/i, ''),
  learningObjective: plan.learningObjective,
  curriculumOutcome: idx < 8 ? 'SB.6.3.1' : idx < 15 ? 'SB.6.3.2' : 'SB.6.3.1 & SB.6.3.2',
  phase:
    idx === 0
      ? 'merak-uyandirma'
      : plan.archetype === 'knowledge-challenge'
        ? 'degerlendirme'
        : idx === 16
          ? 'ozet'
          : idx === 18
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
  accentColor: '#0F766E',
  backgroundGradient: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 100%)',
  badgeLabel: `${String(idx + 1).padStart(2, '0')} • ${plan.title}`,
}));

export const turkistanOrtakMirasProject: PreviewLessonProject = {
  id: 'preview-turkistan-ortak-miras-v2',
  slug: TURKISTAN_ORTAK_MIRAS_SLUG,
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Ortak Mirasımız • 14. Hafta',
  topicTitle: "Türkistan'dan İslam Medeniyetine: İnsanlığın Ortak Mirası",
  sourceRoute: TURKISTAN_ORTAK_MIRAS_TOPIC_ROUTE,
  outcomes: [
    "SB.6.3.1 — Türkistan'da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme.",
    'SB.6.3.2 — VII-XIII. yüzyıllar arasında İslam medeniyetinin insanlığın ortak mirasına katkılarını ilişkilendirebilme.',
  ],
  chapters: [
    {
      id: 'ch-1-turkistan',
      title: '1. Bölüm: Türkistan ve İlk Türk Devletleri',
      subtitle: 'Coğrafya, devletler, yönetim, ordu ve kültür',
      sceneIds: scenes.slice(0, 10).map((s) => s.id),
    },
    {
      id: 'ch-2-islam',
      title: '2. Bölüm: İslam Medeniyetinin Kurumları ve Bilimi',
      subtitle: 'Eğitim, hukuk, Emevîler, Beytülhikme, tıp ve sanat',
      sceneIds: scenes.slice(10, 19).map((s) => s.id),
    },
    {
      id: 'ch-3-ortak-miras',
      title: '3. Bölüm: Ortak Miras ve Değerlendirme',
      subtitle: 'Sentez, hatırlatma ve kontrol soruları',
      sceneIds: scenes.slice(19).map((s) => s.id),
    },
  ],
  scenes,
};
