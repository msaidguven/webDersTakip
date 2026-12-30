import type { PreviewLessonProject, PreviewSceneDefinition, SceneTransitionType } from '../types';

export const DIN_ANLAYISI_SLUG = 'din-anlayisindaki-yorum-farkliliklari';

export const DIN_ANLAYISI_TOPIC_ROUTE =
  '/7-sinif/din-kulturu-ve-ahlak-bilgisi/islam-dusuncesinde-yorumlar/din-anlayisindaki-yorum-farkliliklari';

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
  transitionToNextScene: SceneTransitionType;
  accessibilityNotes: string[];
}

export const DIN_ANLAYISI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-elephant-mystery',
    title: 'Aynı Fil, Farklı Cevaplar',
    learningObjective:
      'Öğrencinin aynı gerçeğin farklı bakış açılarından farklı algılanabileceğini fark etmesi.',
    archetype: 'macro-focus',
    narrationScript:
      'Bir grup insanın karanlık bir odada bulunduğunu düşün. Odada daha önce hiç görmedikleri kocaman bir fil var. İçlerinden biri filin kulağına dokunuyor. Diğeri bacağına, bir başkası da hortumuna... Peki sence hepsi aynı hayvanı tanımlarken neden farklı şeyler söylüyor?',
    narrationSegments: [
      { id: 's01-1', text: 'Bir grup insanın karanlık bir odada bulunduğunu düşün.' },
      { id: 's01-2', text: 'Odada daha önce hiç görmedikleri kocaman bir fil var.' },
      { id: 's01-3', text: 'İçlerinden biri filin kulağına dokunuyor.' },
      { id: 's01-4', text: 'Diğeri bacağına, bir başkası da hortumuna...' },
      {
        id: 's01-5',
        text: 'Peki sence hepsi aynı hayvanı tanımlarken neden farklı şeyler söylüyor?',
        pauseAfterSec: 3,
      },
    ],
    visualTransformation: {
      initialState: 'Loş odak penceresinde fil silüeti ve çevresinde üç gözlemci net görünür.',
      action: 'Kulak, bacak ve hortum bölgeleri sırayla ışıkla aydınlanır; kamera odakları kayar.',
      finalState: 'Üç farklı dokunma noktası vurgulanır ve merak sorusu belirir.',
      physicalMovement: 'Dokunma ışık halkaları ve kamera yakınlaşması.',
      educationalMeaning: 'İnsanlar aynı bütünü farklı noktalardan algılayabilir.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'karanlık bir odada',
        visualAction: 'Odak sahnesi ve başlık bandı yerleşir.',
        animationId: 'dark-room-focus',
        learningPurpose: 'Merak uyandıran sahne atmosferini kurmak.',
      },
      {
        id: 'c01-2',
        phrase: 'kocaman bir fil',
        visualAction: 'Fil silüeti ve üç gözlemci belirginleşir.',
        animationId: 'elephant-silhouette',
        learningPurpose: 'Ortak nesneyi tanıtmak.',
      },
      {
        id: 'c01-3',
        phrase: 'filin kulağına dokunuyor',
        visualAction: 'Kulak bölgesi altın ışıkla aydınlanır.',
        animationId: 'ear-highlight',
        learningPurpose: 'İlk bakış açısını göstermek.',
      },
      {
        id: 'c01-4',
        phrase: 'bacağına',
        visualAction: 'Bacak bölgesi ışıkla vurgulanır.',
        animationId: 'leg-highlight',
        learningPurpose: 'İkinci bakış açısını göstermek.',
      },
      {
        id: 'c01-5',
        phrase: 'hortumuna',
        visualAction: 'Hortum bölgesi ışıkla vurgulanır.',
        animationId: 'trunk-highlight',
        learningPurpose: 'Üçüncü bakış açısını göstermek.',
      },
      {
        id: 'c01-6',
        phrase: 'neden farklı şeyler',
        visualAction: 'Merak sorusu kartı açılır.',
        animationId: 'mystery-question',
        learningPurpose: 'Öğrenciyi düşünmeye yöneltmek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler açık tema çerçevesi + loş deney odak penceresi',
      primaryVisual: 'Fil silüeti ve üç farklı dokunma noktası',
      secondaryVisual: 'Işık vurguları ve merak sorusu',
      cameraBehavior: 'tracking + zoom-in',
    },
    typography: {
      headline: 'Aynı şey, neden farklı algılanır?',
      labels: ['Farklı bakış açıları', 'Aynı gerçek, farklı yorumlar'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Karanlık odada sırayla aydınlanan üç dokunma bölgesi',
      supportingAnimations: ['Kamera takibi', 'Başlık bandı açılışı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-pop', 'soft-impact'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Yüksek kontrastlı ışık vurguları ve net Türkçe etiketler.'],
  },
  {
    sceneId: 'scene-02-whole-truth',
    title: 'Parçalar ve Bütün',
    learningObjective: 'Kişisel algı ile bütünsel bilgi arasındaki farkı kavratmak.',
    archetype: 'before-after',
    narrationScript:
      'Filin kulağına dokunan kişi onu büyük bir yelpazeye benzetebilir. Bacağına dokunan ise kalın bir sütun gibi düşünebilir. Hortumuna dokunan kişi de uzun bir boruya benzediğini söyleyebilir. Aslında hiçbiri dokunduğu bölümü yanlış algılamamıştır. Ancak filin tamamını görmedikleri için bütünü tanımlayamamışlardır.',
    narrationSegments: [
      { id: 's02-1', text: 'Filin kulağına dokunan kişi onu büyük bir yelpazeye benzetebilir.' },
      { id: 's02-2', text: 'Bacağına dokunan ise kalın bir sütun gibi düşünebilir.' },
      { id: 's02-3', text: 'Hortumuna dokunan kişi de uzun bir boruya benzediğini söyleyebilir.' },
      { id: 's02-4', text: 'Aslında hiçbiri dokunduğu bölümü yanlış algılamamıştır.' },
      { id: 's02-5', text: 'Ancak filin tamamını görmedikleri için bütünü tanımlayamamışlardır.' },
    ],
    visualTransformation: {
      initialState: 'Üç ayrı algı kartı: kulak (yelpaze), bacak (sütun), hortum (boru).',
      action: 'Her benzetme sırayla vurgulanır, ardından parçalar birleşerek filin bütününü oluşturur.',
      finalState: 'Aydınlık alanda filin tamamı ve üç parçanın bütünle ilişkisi görünür.',
      physicalMovement: 'Kamera zoom-out ve üç parçanın bütün üzerinde birleşmesi.',
      educationalMeaning: 'Bir konunun yalnızca bir yönünü bilmek, bütünü anlamak için yeterli olmayabilir.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'yelpazeye',
        visualAction: 'Kulak → Yelpaze eşleşmesi belirginleşir.',
        animationId: 'fan-match',
        learningPurpose: 'İlk kısmi algıyı somutlaştırmak.',
      },
      {
        id: 'c02-2',
        phrase: 'kalın bir sütun',
        visualAction: 'Bacak → Sütun eşleşmesi belirginleşir.',
        animationId: 'pillar-match',
        learningPurpose: 'İkinci kısmi algıyı somutlaştırmak.',
      },
      {
        id: 'c02-3',
        phrase: 'uzun bir boruya',
        visualAction: 'Hortum → Boru eşleşmesi belirginleşir.',
        animationId: 'pipe-match',
        learningPurpose: 'Üçüncü kısmi algıyı somutlaştırmak.',
      },
      {
        id: 'c02-4',
        phrase: 'filin tamamını',
        visualAction: 'Parçalar birleşir, filin bütünü aydınlanır.',
        animationId: 'whole-elephant-reveal',
        learningPurpose: 'Parça-bütün ilişkisini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Üç parça benzetmesi ve birleşen fil diyagramı',
      cameraBehavior: 'zoom-out + parallax',
    },
    typography: {
      headline: 'Parçayı bilmek, bütünü bilmek değildir.',
      labels: ['Kulak → Yelpaze', 'Bacak → Sütun', 'Hortum → Boru'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Üç kısmi benzetmenin tek bütün üzerinde birleşmesi',
      supportingAnimations: ['Kamera geri çekilmesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Her benzetme kısa etiket ve net ikon/vektörle eşleştirilmiştir.'],
  },
  {
    sceneId: 'scene-03-revelation-and-understanding',
    title: 'Din ve Din Anlayışı',
    learningObjective: 'Din ve din anlayışının temel tanımlarını öğrenmek.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Din, Allah’ın peygamberleri aracılığıyla insanlara ilettiği ilahi kurallar bütünüdür. Din anlayışı ise insanların bu ilahi mesajı anlama ve yorumlama biçimidir. Yani din ilahi vahye dayanır. Din anlayışı ise insanın aklına, bilgisine ve kavrayışına dayanır.',
    narrationSegments: [
      { id: 's03-1', text: 'Din, Allah’ın peygamberleri aracılığıyla insanlara ilettiği ilahi kurallar bütünüdür.' },
      { id: 's03-2', text: 'Din anlayışı ise insanların bu ilahi mesajı anlama ve yorumlama biçimidir.' },
      { id: 's03-3', text: 'Yani din ilahi vahye dayanır.' },
      { id: 's03-4', text: 'Din anlayışı ise insanın aklına, bilgisine ve kavrayışına dayanır.' },
    ],
    visualTransformation: {
      initialState: 'Merkezde sade bir kitap sembolü ve ilahi vahiy kaynağı.',
      action: 'Vahiy ışık yolu ve insan düşünce ağı iki ayrı katman olarak kurulur.',
      finalState: 'Din (İlahi kaynak) ve Din Anlayışı (İnsan yorumu) ayrımı netleşir.',
      physicalMovement: 'Akış çizgisi çizimi ve iki katmanlı ayrım.',
      educationalMeaning: 'Dinin kaynağı ile insanların dini anlama biçimi farklı kavramlardır.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'ilahi kurallar bütünüdür',
        visualAction: 'Din katmanı ve Vahiy ışığı açılır.',
        animationId: 'din-layer-open',
        learningPurpose: 'Dinin tanımını vermek.',
      },
      {
        id: 'c03-2',
        phrase: 'anlama ve yorumlama',
        visualAction: 'Din anlayışı katmanı ve düşünce ağı açılır.',
        animationId: 'understanding-layer-open',
        learningPurpose: 'Din anlayışının tanımını vermek.',
      },
      {
        id: 'c03-3',
        phrase: 'ilahi vahye',
        visualAction: 'Vahiy kaynağı vurgulanır.',
        animationId: 'revelation-focus',
        learningPurpose: 'Kaynak farkını pekiştirmek.',
      },
      {
        id: 'c03-4',
        phrase: 'insanın aklına',
        visualAction: 'İnsan aklı ve kavrayışı vurgulanır.',
        animationId: 'reason-focus',
        learningPurpose: 'Yorumun insani boyutunu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Kitap sembolü, ışık yolu ve düşünce ağı diyagramı',
      cameraBehavior: 'perspective-shift',
    },
    typography: {
      headline: 'Din: İlahi kaynak • Din anlayışı: İnsan yorumu',
      labels: ['VAHİY', 'ANLAMA VE YORUMLAMA'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'İki katmanlı kaynak-yorum akış diyagramı',
      supportingAnimations: ['Perspektif kayması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop', 'soft-impact'],
      ambientMusic: false,
    },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Saygılı soyut kitap ve ışık çizimi kullanılmıştır; temsili kişi çizimi yoktur.'],
  },
  {
    sceneId: 'scene-04-constant-and-variable',
    title: 'Din Değişir mi?',
    learningObjective: 'Dinin değişmez ilkeleri ile din anlayışının değişebilir yapısını ayırt etmek.',
    archetype: 'before-after',
    narrationScript:
      'İslam’ın temel inanç ve ibadet ilkeleri vahiy ve sünnete dayanır. Bu ilkeler evrenseldir ve zamanla değişmez. Din anlayışı ise insanların kavrayışına bağlıdır. Bu nedenle zamana, yaşanılan çevreye ve topluma göre farklılaşabilir. İşte en önemli fark budur: Din değişmez, din anlayışı değişebilir.',
    narrationSegments: [
      { id: 's04-1', text: 'İslam’ın temel inanç ve ibadet ilkeleri vahiy ve sünnete dayanır.' },
      { id: 's04-2', text: 'Bu ilkeler evrenseldir ve zamanla değişmez.' },
      { id: 's04-3', text: 'Din anlayışı ise insanların kavrayışına bağlıdır.' },
      { id: 's04-4', text: 'Bu nedenle zamana, yaşanılan çevreye ve topluma göre farklılaşabilir.' },
      { id: 's04-5', text: 'İşte en önemli fark budur: Din değişmez, din anlayışı değişebilir.' },
    ],
    visualTransformation: {
      initialState: 'Solda sabit kaya gibi temel sütun, sağda boş yorum alanı.',
      action: 'Zaman çizgisi ilerlerken sabit temel aynı kalır; sağda dallanan yorum çizgileri uzanır.',
      finalState: 'Değişmez temel ve değişebilir yorumlar yan yana netleşir.',
      physicalMovement: 'Zaman göstergesi kayması ve dallanan çizgilerin çizilmesi.',
      educationalMeaning: 'Din ile din anlayışının geçerlilik ve değişebilirlik özellikleri farklıdır.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'vahiy ve sünnete',
        visualAction: 'Sol sabit temel sütun yerleşir.',
        animationId: 'constant-pillar',
        learningPurpose: 'Dinin dayanağını göstermek.',
      },
      {
        id: 'c04-2',
        phrase: 'zamanla değişmez',
        visualAction: 'Zaman oku ilerlerken temel sabit kalır.',
        animationId: 'timeline-constant',
        learningPurpose: 'Değişmezliği vurgulamak.',
      },
      {
        id: 'c04-3',
        phrase: 'insanların kavrayışına',
        visualAction: 'Sağda yorum katmanı açılır.',
        animationId: 'variable-layer',
        learningPurpose: 'İnsan kavrayışını tanıtmak.',
      },
      {
        id: 'c04-4',
        phrase: 'farklılaşabilir',
        visualAction: 'Üç farklı yöne dallanan yorum çizgileri çizilir.',
        animationId: 'branching-lines',
        learningPurpose: 'Zaman ve çevreye göre çeşitlenmeyi göstermek.',
      },
      {
        id: 'c04-5',
        phrase: 'Din değişmez',
        visualAction: 'Özet karşılaştırma vurgusu belirir.',
        animationId: 'final-distinction',
        learningPurpose: 'Ana farkı özetlemek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Sabit temel sütun ve dallanan yorum yolları SVG',
      cameraBehavior: 'pan + zoom-in',
    },
    typography: {
      headline: 'Din: Değişmez • Din anlayışı: Değişebilir',
      labels: ['Vahiy ve Sünnet', 'Zaman • Çevre • Toplum'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Sabit blok vs. dallanan çizgiler animasyonu',
      supportingAnimations: ['Zaman çizgisi ilerlemesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: {
      sfx: ['soft-impact', 'soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Değişmez ve değişebilir kavramları renk ve şekille ayrıştırılmıştır.'],
  },
  {
    sceneId: 'scene-05-reflection',
    title: 'Kur’an Üzerinde Düşünmek',
    learningObjective: 'Sad suresi 29. ayetin düşünme ve anlama sürecindeki önemini kavratmak.',
    archetype: 'macro-focus',
    narrationScript:
      'Kur’an-ı Kerim, ayetleri üzerinde düşünmeye de önem verir. Sad suresinin 29. ayetinde Kur’an’ın ayetlerinin düşünüp anlaşılması ve akıl sahiplerinin öğüt alması vurgulanır. Bu ayet, dinî mesajları anlamaya çalışırken düşünmenin ve aklı kullanmanın önemini gösterir.',
    narrationSegments: [
      { id: 's05-1', text: 'Kur’an-ı Kerim, ayetleri üzerinde düşünmeye de önem verir.' },
      {
        id: 's05-2',
        text: 'Sad suresinin 29. ayetinde Kur’an’ın ayetlerinin düşünüp anlaşılması ve akıl sahiplerinin öğüt alması vurgulanır.',
      },
      {
        id: 's05-3',
        text: 'Bu ayet, dinî mesajları anlamaya çalışırken düşünmenin ve aklı kullanmanın önemini gösterir.',
      },
    ],
    visualTransformation: {
      initialState: 'Saygılı açık kitap sayfası kompozisyonu.',
      action: 'Kamera sayfa merkezine yaklaşır; Sad suresi 29. ayet referansı ve düşünme-anlama bağlantısı açılır.',
      finalState: 'Ayet referansı ile düşünme/akıl kullanma kavramları birlikte görünür.',
      physicalMovement: 'Kamera yaklaşması ve bağlantı çizgilerinin açılması.',
      educationalMeaning: 'Kur’an ayetleri üzerinde düşünmek ve anlamaya çalışmak önemlidir.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'ayetleri üzerinde düşünmeye',
        visualAction: 'Kitap kompozisyonu odaklanır.',
        animationId: 'book-focus',
        learningPurpose: 'Düşünme vurgusunu başlatmak.',
      },
      {
        id: 'c05-2',
        phrase: 'Sad suresinin 29. ayetinde',
        visualAction: 'Sad suresi, 29. ayet kartı ve metin vurgusu açılır.',
        animationId: 'sad-29-reveal',
        learningPurpose: 'Kur’an referansını göstermek.',
      },
      {
        id: 'c05-3',
        phrase: 'düşünmenin ve aklı kullanmanın',
        visualAction: 'Düşünme, anlama ve öğüt alma bağlantıları çizilir.',
        animationId: 'reflection-links',
        learningPurpose: 'Aklı kullanmanın önemini vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık sıcak parşömen/kağıt tonlu panel',
      primaryVisual: 'Saygılı kitap sayfası ve Sad suresi 29. ayet kompozisyonu',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Sad suresi, 29. ayet',
      labels: ['Anlamak için düşünmek gerekir', 'Akıl sahipleri öğüt alır'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Sayfaya yaklaşma ve anlam bağlantılarının açılması',
      supportingAnimations: ['Yumuşak odak'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Saygılı hat ve açık okunabilir Türkçe metin.'],
  },
  {
    sceneId: 'scene-06-masnavi-elephant',
    title: 'Farklı Bakış Açıları',
    learningObjective:
      'Mevlâna’nın fil kıssası üzerinden yorum farklılıklarının bireysel algıyla ilişkisini anlamak.',
    archetype: 'process-flow',
    narrationScript:
      'Mevlâna Celaleddin Rumi, Mesnevi adlı eserinde karanlıkta fil kıssasını anlatır. İnsanlar karanlıkta dokundukları bölümlere göre fil hakkında farklı düşüncelere ulaşır. Bu kıssa bize insanların bilgi ve kavrayışlarının farklı olabileceğini anlatır. Bir konuyu anlamak için farklı yönlerden bakmak ve düşünmek önemlidir.',
    narrationSegments: [
      { id: 's06-1', text: 'Mevlâna Celaleddin Rumi, Mesnevi adlı eserinde karanlıkta fil kıssasını anlatır.' },
      {
        id: 's06-2',
        text: 'İnsanlar karanlıkta dokundukları bölümlere göre fil hakkında farklı düşüncelere ulaşır.',
      },
      { id: 's06-3', text: 'Bu kıssa bize insanların bilgi ve kavrayışlarının farklı olabileceğini anlatır.' },
      { id: 's06-4', text: 'Bir konuyu anlamak için farklı yönlerden bakmak ve düşünmek önemlidir.' },
    ],
    visualTransformation: {
      initialState: 'Gerçek Mesnevi el yazması fotoğrafı tam net görünür.',
      action: 'El yazmasından fil kıssası şemasına akış kurulur; dokunma ve bütüne bakış açılır.',
      finalState: 'Mesnevi eseri ve farklı bakış açılarının bütünle ilişkisi görünür.',
      physicalMovement: 'Fotoğrafa yumuşak zoom ve şematik geçiş.',
      educationalMeaning: 'İnsanların sınırlı bilgi ve bakış açıları farklı yorumlar oluşturabilir.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'Mesnevi adlı eserinde',
        visualAction: 'Mesnevi el yazması fotoğrafı öne çıkar.',
        animationId: 'masnavi-photo-focus',
        learningPurpose: 'Tarihî eseri tanıtmak.',
      },
      {
        id: 'c06-2',
        phrase: 'karanlıkta dokundukları',
        visualAction: 'Kıssa şeması ve dokunma noktaları açılır.',
        animationId: 'story-schema-open',
        learningPurpose: 'Kıssayı görselleştirmek.',
      },
      {
        id: 'c06-3',
        phrase: 'farklı düşüncelere',
        visualAction: 'Farklı algı baloncukları belirir.',
        animationId: 'different-thoughts',
        learningPurpose: 'Algı farkını göstermek.',
      },
      {
        id: 'c06-4',
        phrase: 'farklı yönlerden bakmak',
        visualAction: 'Bütün fil görünümü ve ortak çerçeve vurgulanır.',
        animationId: 'multi-perspective',
        learningPurpose: 'Çok yönlü düşünmeyi vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Gerçek Mesnevi el yazması fotoğrafı (Public Domain)',
      secondaryVisual: 'Fil kıssası şematik akışı',
      cameraBehavior: 'zoom-through + tracking',
    },
    typography: {
      headline: 'Her bakış, farklı bir yönü gösterir.',
      labels: ['Mevlâna • Mesnevî', 'Karanlıkta Fil Kıssası'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'El yazmasından kıssa şemasına bağlantılı geçiş',
      supportingAnimations: ['Bakış açısı okları'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Fotoğrafın üstüne etiket bindirilmez; alt/üst başlık alanında gösterilir.'],
  },
  {
    sceneId: 'scene-07-historical-expansion',
    title: 'İslam Dünyası Genişliyor',
    learningObjective:
      'İslam’ın tarihsel yayılmasının farklı toplumlarla karşılaşmaya zemin hazırladığını anlamak.',
    archetype: 'timeline-map',
    narrationScript:
      'Hz. Muhammed hayattayken Müslümanlar dinî konulardaki sorularını doğrudan kendisine sorabiliyordu. Anlaşmazlıklar onun açıklamalarıyla çözüme kavuşuyordu. Ancak Hz. Muhammed’in vefatından sonra İslam dini geniş coğrafyalara yayıldı. Yedinci ve dokuzuncu yüzyıllar arasında Arap Yarımadası’ndan Kuzey Afrika’ya, Endülüs’e, Maveraünnehir’e ve Hazar çevresine kadar uzanan geniş bir coğrafyada farklı toplumlarla karşılaşıldı.',
    narrationSegments: [
      {
        id: 's07-1',
        text: 'Hz. Muhammed hayattayken Müslümanlar dinî konulardaki sorularını doğrudan kendisine sorabiliyordu.',
      },
      { id: 's07-2', text: 'Anlaşmazlıklar onun açıklamalarıyla çözüme kavuşuyordu.' },
      { id: 's07-3', text: 'Ancak Hz. Muhammed’in vefatından sonra İslam dini geniş coğrafyalara yayıldı.' },
      {
        id: 's07-4',
        text: 'Yedinci ve dokuzuncu yüzyıllar arasında Arap Yarımadası’ndan Kuzey Afrika’ya...',
      },
      {
        id: 's07-5',
        text: 'Endülüs’e, Maveraünnehir’e ve Hazar çevresine kadar uzanan geniş bir coğrafyada farklı toplumlarla karşılaşıldı.',
      },
    ],
    visualTransformation: {
      initialState: 'EurasiaAtlasMap üzerinde Arap Yarımadası görünür.',
      action: 'Kuzey Afrika, Endülüs, Maveraünnehir ve Hazar çevresi rotaları sırayla çizilir.',
      finalState: '7–9. yüzyıllar arası geniş İslam coğrafyası haritada belirginleşir.',
      physicalMovement: 'Harita üzerinde yayılma rotalarının çizilmesi ve bölge işaretçileri.',
      educationalMeaning: 'Farklı toplumlarla karşılaşılması yeni sorular ve yorum ihtiyaçları oluşturmuştur.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'Arap Yarımadası',
        visualAction: 'Arap Yarımadası merkez noktası açılır.',
        animationId: 'map-arabia',
        learningPurpose: 'Başlangıç coğrafyasını göstermek.',
      },
      {
        id: 'c07-2',
        phrase: 'Kuzey Afrika',
        visualAction: 'Kuzey Afrika rotası ve işaretçisi açılır.',
        animationId: 'map-north-africa',
        learningPurpose: 'Batıya yayılımı göstermek.',
      },
      {
        id: 'c07-3',
        phrase: 'Endülüs',
        visualAction: 'Endülüs rotası ve işaretçisi açılır.',
        animationId: 'map-andalusia',
        learningPurpose: 'İber Yarımadası’na ulaşımı göstermek.',
      },
      {
        id: 'c07-4',
        phrase: 'Maveraünnehir',
        visualAction: 'Maveraünnehir rotası açılır.',
        animationId: 'map-transoxiana',
        learningPurpose: 'Orta Asya’ya yayılımı göstermek.',
      },
      {
        id: 'c07-5',
        phrase: 'Hazar çevresine',
        visualAction: 'Hazar çevresi işaretlenir.',
        animationId: 'map-caspian',
        learningPurpose: 'Kuzeydoğu sınırlarını göstermek.',
      },
    ],
    visualLayers: {
      background: 'Sosyal bilgiler çerçevesi',
      primaryVisual: 'EurasiaAtlasMap (Natural Earth 50m)',
      secondaryVisual: 'Tarihsel yayılma rotaları',
      cameraBehavior: 'pan + zoom-in',
    },
    typography: {
      headline: '7–9. yüzyıllar • Farklı coğrafyalar, farklı toplumlar',
      labels: ['Arap Yarımadası', 'Kuzey Afrika', 'Endülüs', 'Maveraünnehir', 'Hazar Çevresi'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Harita üzerinde aşamalı rota çizimi',
      supportingAnimations: ['Kamera kaydırma'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: {
      sfx: ['soft-pop', 'tick'],
      ambientMusic: false,
    },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Gerçek coğrafi koordinatlarla EurasiaAtlasMap kullanılmıştır.'],
  },
  {
    sceneId: 'scene-08-cultural-interaction',
    title: 'Kültürel Etkileşim',
    learningObjective:
      'İslam’ın farklı coğrafyalara yayılmasının yeni kültürel ve toplumsal ihtiyaçlar oluşturduğunu anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'İslam’ın yayıldığı bölgelerde insanlar farklı geleneklere, alışkanlıklara ve yaşam koşullarına sahipti. Müslümanlar yeni toplumlarla karşılaştıkça daha önce karşılaşmadıkları sorularla da karşılaştılar. Bu yeni durumlarda sahabilere ve İslam âlimlerine danışıldı. Âlimler Kur’an ve sünneti esas alarak yeni sorunlara çözümler üretti.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'İslam’ın yayıldığı bölgelerde insanlar farklı geleneklere, alışkanlıklara ve yaşam koşullarına sahipti.',
      },
      {
        id: 's08-2',
        text: 'Müslümanlar yeni toplumlarla karşılaştıkça daha önce karşılaşmadıkları sorularla da karşılaştılar.',
      },
      { id: 's08-3', text: 'Bu yeni durumlarda sahabilere ve İslam âlimlerine danışıldı.' },
      { id: 's08-4', text: 'Âlimler Kur’an ve sünneti esas alarak yeni sorunlara çözümler üretti.' },
    ],
    visualTransformation: {
      initialState: 'Üç farklı kültürel yaşam çevresi temsilî şeması.',
      action: 'Yeni toplumsal sorular belirir ve Kur’an-sünnet merkezine bağlanarak çözüm yolları oluşur.',
      finalState: 'Yeni ihtiyaç → Danışma → Kur’an ve Sünnet temelli çözüm akışı.',
      physicalMovement: 'Soru simgelerinden çözüm merkezine akan bağlantı çizgileri.',
      educationalMeaning: 'Yeni toplumlarla karşılaşılması yeni soruların ortaya çıkmasına yol açmıştır.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'farklı geleneklere',
        visualAction: 'Farklı yaşam koşulları alanları açılır.',
        animationId: 'cultural-zones',
        learningPurpose: 'Kültürel çeşitliliği göstermek.',
      },
      {
        id: 'c08-2',
        phrase: 'karşılaşmadıkları sorularla',
        visualAction: 'Yeni soru düğümleri belirir.',
        animationId: 'new-questions',
        learningPurpose: 'Yeni ihtiyaçları göstermek.',
      },
      {
        id: 'c08-3',
        phrase: 'âlimlerine danışıldı',
        visualAction: 'Danışma akışı kurulur.',
        animationId: 'consultation-flow',
        learningPurpose: 'İlim insanlarına başvuruyu göstermek.',
      },
      {
        id: 'c08-4',
        phrase: 'Kur’an ve sünneti esas alarak',
        visualAction: 'Kur’an ve Sünnet kaynak merkezinden çözümler üretilir.',
        animationId: 'solution-output',
        learningPurpose: 'Çözümün temel kaynağını vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Kültürel ortamlar ve soru-çözüm akış şeması',
      cameraBehavior: 'parallax + tracking',
    },
    typography: {
      headline: 'Yeni toplumlar, yeni sorular',
      labels: ['Farklı Gelenekler', 'Yeni Sorular', 'Kur’an ve Sünnet'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Sorudan kaynağa ve çözüme akan düğüm diyagramı',
      supportingAnimations: ['Paralaks derinlik'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Sade ikonlar ve okunaklı akış bağlantıları.'],
  },
  {
    sceneId: 'scene-09-human-differences',
    title: 'İnsanların Yapısı Farklıdır',
    learningObjective:
      'Bilgi, meslek ve yetenek farklılıklarının yorumları etkileyebileceğini kavratmak.',
    archetype: 'interface-simulation',
    narrationScript:
      'İnsanların bilgi birikimleri, yetenekleri ve meslekleri birbirinden farklıdır. Bu farklılıklar olayları değerlendirme biçimlerini de etkiler. Örneğin tıp eğitimi almış bir uzman, yaratılışla ilgili bir ayeti incelerken kendi bilimsel bilgi birikiminden de yararlanabilir. Başka bir kişi ise aynı konuyu farklı bir bilgi ve deneyim düzeyinden değerlendirebilir.',
    narrationSegments: [
      { id: 's09-1', text: 'İnsanların bilgi birikimleri, yetenekleri ve meslekleri birbirinden farklıdır.' },
      { id: 's09-2', text: 'Bu farklılıklar olayları değerlendirme biçimlerini de etkiler.' },
      {
        id: 's09-3',
        text: 'Örneğin tıp eğitimi almış bir uzman, yaratılışla ilgili bir ayeti incelerken kendi bilimsel bilgi birikiminden de yararlanabilir.',
      },
      {
        id: 's09-4',
        text: 'Başka bir kişi ise aynı konuyu farklı bir bilgi ve deneyim düzeyinden değerlendirebilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Ortak inceleme konusu ve iki farklı uzmanlık/deneyim profili paneli.',
      action: 'Tıp uzmanı profilinde bilimsel inceleme notları, diğer profilde farklı deneyim katmanı açılır.',
      finalState: 'Aynı konuya iki farklı bilgi birikiminden ulaşan değerlendirme yolları görünür.',
      physicalMovement: 'Profil kartlarının açılması ve ortak konuya bağlanan oklar.',
      educationalMeaning: 'İnsanların bilgi birikimi ve yetenekleri yorumlama biçimlerini etkileyebilir.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'bilgi birikimleri',
        visualAction: 'Bilgi ve yetenek başlıkları açılır.',
        animationId: 'knowledge-headers',
        learningPurpose: 'Bireysel farklılıkları tanıtmak.',
      },
      {
        id: 'c09-2',
        phrase: 'tıp eğitimi almış',
        visualAction: 'Tıp uzmanı profili ve mikroskop/notlar açılır.',
        animationId: 'medical-profile',
        learningPurpose: 'Somut meslek örneği vermek.',
      },
      {
        id: 'c09-3',
        phrase: 'bilimsel bilgi birikiminden',
        visualAction: 'Bilimsel değerlendirme yolu ortak konuya bağlanır.',
        animationId: 'scientific-link',
        learningPurpose: 'Bilgi birikiminin etkisini göstermek.',
      },
      {
        id: 'c09-4',
        phrase: 'farklı bir bilgi ve deneyim',
        visualAction: 'İkinci profil ve alternatif değerlendirme yolu açılır.',
        animationId: 'second-profile',
        learningPurpose: 'Deneyim farkını tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'İki inceleme profili arayüz simülasyonu',
      cameraBehavior: 'tracking + zoom-in',
    },
    typography: {
      headline: 'Bilgi ve deneyim farklılığı',
      labels: ['Tıp Uzmanı', 'Farklı Deneyim', 'Ortak Konu'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'İki ayrı profil penceresinin ortak konuya bağlanması',
      supportingAnimations: ['İkon ve not açılımları'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Her profilde `lucide-react` ikonları ve net kontrast kullanılmıştır.'],
  },
  {
    sceneId: 'scene-10-geography-architecture',
    title: 'Coğrafya Mimariyi Etkiler',
    learningObjective:
      'Coğrafi ve kültürel koşulların dinî mekânların mimarisine yansıyabileceğini anlamak.',
    archetype: 'before-after',
    narrationScript:
      'İslam’ın yayıldığı bölgelerde iklim ve yerel mimari gelenekler birbirinden farklıydı. Bu farklılıklar camilerin yapımında da etkili oldu. Sıcak bölgelerde açık avlular ve gölgelikli alanlar tercih edilebilirken soğuk bölgelerde kapalı ve kalın taş duvarlı yapılar öne çıkabilir. Burada değişen İslam’ın temel ilkeleri değil, coğrafi koşullara uygun mimari tercihlerdir.',
    narrationSegments: [
      {
        id: 's10-1',
        text: 'İslam’ın yayıldığı bölgelerde iklim ve yerel mimari gelenekler birbirinden farklıydı.',
      },
      { id: 's10-2', text: 'Bu farklılıklar camilerin yapımında da etkili oldu.' },
      { id: 's10-3', text: 'Sıcak bölgelerde açık avlular ve gölgelikli alanlar tercih edilebilirken...' },
      { id: 's10-4', text: 'Soğuk bölgelerde kapalı ve kalın taş duvarlı yapılar öne çıkabilir.' },
      {
        id: 's10-5',
        text: 'Burada değişen İslam’ın temel ilkeleri değil, coğrafi koşullara uygun mimari tercihlerdir.',
      },
    ],
    visualTransformation: {
      initialState: 'Sıcak iklim (Şam Emeviyye Camii avlusu) fotoğrafı tam net görünür.',
      action: 'Soğuk iklim (Divriği Ulu Camii taş yapısı) fotoğrafı açılır; iki mimari özellik karşılaştırılır.',
      finalState: 'İki gerçek cami fotoğrafı ve ortak temel ilke vurgusu yan yana görünür.',
      physicalMovement: 'Fotoğraflar arası kamera kaydırması ve mimari etiket açılımı.',
      educationalMeaning:
        'Coğrafi şartlar dinî mekânların mimari biçimini etkileyebilir; bu, dinin temel ilkelerinin değiştiği anlamına gelmez.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'açık avlular',
        visualAction: 'Sıcak iklim açık avlulu cami vurgulanır.',
        animationId: 'warm-mosque-focus',
        learningPurpose: 'Sıcak iklim mimarisini göstermek.',
      },
      {
        id: 'c10-2',
        phrase: 'kalın taş duvarlı',
        visualAction: 'Soğuk iklim taş duvarlı cami fotoğrafı tam açılır.',
        animationId: 'cold-mosque-reveal',
        learningPurpose: 'Soğuk iklim mimarisini göstermek.',
      },
      {
        id: 'c10-3',
        phrase: 'temel ilkeleri değil',
        visualAction: 'Temel ilkeler sabit, mimari biçim coğrafyaya uyumlu bandı açılır.',
        animationId: 'core-vs-form',
        learningPurpose: 'İlkelerin değişmediğini vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Gerçek cami fotoğrafları (Emeviyye Camii & Divriği Ulu Camii)',
      cameraBehavior: 'zoom-in + pan',
    },
    typography: {
      headline: 'Coğrafya, mimariyi etkiler.',
      labels: ['Sıcak İklim • Açık Avlu', 'Soğuk İklim • Kalın Taş Duvar'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'İki iklim mimarisinin gerçek fotoğraflarla karşılaştırılması',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Fotoğraflar Wikimedia Commons CC BY lisanslıdır ve kırpılmadan gösterilir.'],
  },
  {
    sceneId: 'scene-11-textual-interpretation',
    title: 'Metinler Nasıl Yorumlanır?',
    learningObjective:
      'Bazı ayet ve hadis ifadelerinin dilsel özellikleri sebebiyle farklı yorumlanabileceğini anlamak.',
    archetype: 'macro-focus',
    narrationScript:
      'Yorum farklılıklarının bir başka nedeni de dinî metinlerin yapısıdır. Kur’an-ı Kerim ve hadislerdeki bazı ifadeler, dilin zenginliği nedeniyle birden fazla anlamı düşündürebilir. Âlimler bu ifadeleri incelerken dil bilgisi, bağlam ve diğer dinî kaynaklardan yararlanarak açıklamalar yapabilir.',
    narrationSegments: [
      { id: 's11-1', text: 'Yorum farklılıklarının bir başka nedeni de dinî metinlerin yapısıdır.' },
      {
        id: 's11-2',
        text: 'Kur’an-ı Kerim ve hadislerdeki bazı ifadeler, dilin zenginliği nedeniyle birden fazla anlamı düşündürebilir.',
      },
      {
        id: 's11-3',
        text: 'Âlimler bu ifadeleri incelerken dil bilgisi, bağlam ve diğer dinî kaynaklardan yararlanarak açıklamalar yapabilir.',
      },
    ],
    visualTransformation: {
      initialState: 'Metin inceleme alanı ve merkez ifade kutusu.',
      action: 'Dilin zenginliğiyle çoklu anlam kolları açılır; dil bilgisi, bağlam ve kaynak katmanları eklenir.',
      finalState: 'Metin + Dil Bilgisi + Bağlam ilişki ağı görünür.',
      physicalMovement: 'Metin alanına zoom ve anlam yollarının çizilmesi.',
      educationalMeaning: 'Metinlerin dilsel zenginliği ve bağlamı farklı yorumlara zemin hazırlayabilir.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'dinî metinlerin yapısıdır',
        visualAction: 'Metin sayfası alanı odaklanır.',
        animationId: 'text-focus',
        learningPurpose: 'Metin yapısına dikkat çekmek.',
      },
      {
        id: 'c11-2',
        phrase: 'dilin zenginliği',
        visualAction: 'Çoklu anlam dalları çizilmeye başlar.',
        animationId: 'meaning-branches',
        learningPurpose: 'Dilin zenginliğini göstermek.',
      },
      {
        id: 'c11-3',
        phrase: 'dil bilgisi, bağlam',
        visualAction: 'Dil bilgisi, bağlam ve diğer kaynaklar katmanları açılır.',
        animationId: 'context-layers',
        learningPurpose: 'İnceleme yöntemlerini göstermek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Metin sayfası ve anlam ilişkileri diyagramı',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Metin + Dil + Bağlam',
      labels: ['Dilin Zenginliği', 'Dil Bilgisi', 'Bağlam', 'Diğer Kaynaklar'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Anlam yollarının ve bağlam katmanlarının açılması',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['Net tipografi ve yüksek kontrastlı bağlantı çizgileri.'],
  },
  {
    sceneId: 'scene-12-social-political-events',
    title: 'Toplumdaki Değişimler',
    learningObjective: 'Siyasi ve toplumsal olayların dinî yorumlara etkisini kavratmak.',
    archetype: 'process-flow',
    narrationScript:
      'Yorum farklılıklarının oluşmasında siyasi ve toplumsal gelişmeler de etkili olmuştur. Toplumlarda zamanla yeni sorunlar ve ihtiyaçlar ortaya çıkabilir. Bu gelişmeler karşısında âlimler dinî kaynakları inceleyerek farklı açıklamalar ve çözümler geliştirebilir. Böylece din anlayışında yorum çeşitliliği ortaya çıkabilir.',
    narrationSegments: [
      { id: 's12-1', text: 'Yorum farklılıklarının oluşmasında siyasi ve toplumsal gelişmeler de etkili olmuştur.' },
      { id: 's12-2', text: 'Toplumlarda zamanla yeni sorunlar ve ihtiyaçlar ortaya çıkabilir.' },
      {
        id: 's12-3',
        text: 'Bu gelişmeler karşısında âlimler dinî kaynakları inceleyerek farklı açıklamalar ve çözümler geliştirebilir.',
      },
      { id: 's12-4', text: 'Böylece din anlayışında yorum çeşitliliği ortaya çıkabilir.' },
    ],
    visualTransformation: {
      initialState: 'Tarihsel süreç zaman çizgisi ve ilk adım: Siyasi ve Toplumsal Gelişmeler.',
      action: 'Yeni Sorunlar → Kaynak İncelemesi → Yorum Çeşitliliği adımları sırayla çizilir.',
      finalState: 'Dört aşamalı neden-sonuç akışı tamamlanır.',
      physicalMovement: 'Zaman çizgisi ilerlemesi ve akış oklarının dolması.',
      educationalMeaning: 'Siyasi ve toplumsal gelişmeler yorum çeşitliliğinin sebeplerinden biridir.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'siyasi ve toplumsal',
        visualAction: 'İlk aşama düğümü vurgulanır.',
        animationId: 'socio-political-node',
        learningPurpose: 'Başlangıç etkenini göstermek.',
      },
      {
        id: 'c12-2',
        phrase: 'yeni sorunlar ve ihtiyaçlar',
        visualAction: 'İkinci aşama ve bağlantı çizgisi açılır.',
        animationId: 'new-needs-node',
        learningPurpose: 'Toplumsal ihtiyacı göstermek.',
      },
      {
        id: 'c12-3',
        phrase: 'dinî kaynakları inceleyerek',
        visualAction: 'Üçüncü aşama (kaynak incelemesi) açılır.',
        animationId: 'source-study-node',
        learningPurpose: 'Âlimlerin yöntemini göstermek.',
      },
      {
        id: 'c12-4',
        phrase: 'yorum çeşitliliği',
        visualAction: 'Sonuç düğümü ve dallanan çözümler açılır.',
        animationId: 'diversity-output',
        learningPurpose: 'Sonucu göstermek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Zaman çizgisi ve 4 aşamalı süreç akışı',
      cameraBehavior: 'tracking',
    },
    typography: {
      headline: 'Toplumsal gelişmeler, yeni sorular doğurur.',
      labels: ['Gelişmeler', 'Yeni İhtiyaçlar', 'Kaynak İncelemesi', 'Yorum Çeşitliliği'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Aşamalı akış hattı ve düğüm aktivasyonu',
      supportingAnimations: ['Kamera takibi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Sıralı numaralandırılmış süreç adımları.'],
  },
  {
    sceneId: 'scene-13-islamic-sciences',
    title: 'Yorumlardan İlimlere',
    learningObjective:
      'Yorum zenginliğinin tefsir, hadis, fıkıh ve kelam gibi ilimlerin gelişmesine katkısını öğrenmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Din anlayışındaki yorum zenginliği, İslam dünyasında ilimlerin gelişmesine de katkı sağlamıştır. Ayetler üzerinde yapılan çalışmalar tefsir ilminin gelişmesini sağlamıştır. Hadislerin incelenmesi hadis ilmini geliştirmiştir. Dinî hükümleri anlama ve açıklama çalışmaları fıkıh ilminin, inanç konularını inceleme çalışmaları ise kelam ilminin gelişmesine katkıda bulunmuştur.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Din anlayışındaki yorum zenginliği, İslam dünyasında ilimlerin gelişmesine de katkı sağlamıştır.',
      },
      { id: 's13-2', text: 'Ayetler üzerinde yapılan çalışmalar tefsir ilminin gelişmesini sağlamıştır.' },
      { id: 's13-3', text: 'Hadislerin incelenmesi hadis ilmini geliştirmiştir.' },
      { id: 's13-4', text: 'Dinî hükümleri anlama ve açıklama çalışmaları fıkıh ilminin...' },
      { id: 's13-5', text: 'İnanç konularını inceleme çalışmaları ise kelam ilminin gelişmesine katkıda bulunmuştur.' },
    ],
    visualTransformation: {
      initialState: 'Merkezde Kur’an ve Hadis temel kaynak düğümü.',
      action: 'Tefsir, Hadis, Fıkıh ve Kelam dalları kendi cümlelerinde merkezden dışa doğru açılır.',
      finalState: 'Dört temel İslam ilmi dengeli bir bilgi haritasında görünür.',
      physicalMovement: 'Merkezden dört dala uzanan animasyonlu bağlantılar.',
      educationalMeaning: 'Dinî metinlerin incelenmesi farklı İslam ilimlerinin gelişmesini sağlamıştır.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'tefsir ilminin',
        visualAction: 'Tefsir dalı ve açıklaması açılır.',
        animationId: 'tefsir-open',
        learningPurpose: 'Tefsir ilmini tanıtmak.',
      },
      {
        id: 'c13-2',
        phrase: 'hadis ilmini',
        visualAction: 'Hadis dalı ve açıklaması açılır.',
        animationId: 'hadis-open',
        learningPurpose: 'Hadis ilmini tanıtmak.',
      },
      {
        id: 'c13-3',
        phrase: 'fıkıh ilminin',
        visualAction: 'Fıkıh dalı ve açıklaması açılır.',
        animationId: 'fikih-open',
        learningPurpose: 'Fıkıh ilmini tanıtmak.',
      },
      {
        id: 'c13-4',
        phrase: 'kelam ilminin',
        visualAction: 'Kelam dalı ve açıklaması açılır.',
        animationId: 'kelam-open',
        learningPurpose: 'Kelam ilmini tanıtmak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Kaynak merkezi ve 4 İslam ilmi diyagramı',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Tefsir • Hadis • Fıkıh • Kelam',
      labels: ['Tefsir', 'Hadis', 'Fıkıh', 'Kelam'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Merkezden dört ilim dalına sıralı akış',
      supportingAnimations: ['Kamera genişlemesi'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Dört ilim kısa tanımlarıyla açıkça ayrılmıştır.'],
  },
  {
    sceneId: 'scene-14-cultural-richness',
    title: 'Farklılıklar Bir Zenginliktir',
    learningObjective: 'Yorum farklılıklarının kültürel zenginliğe katkısını anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Din anlayışındaki farklılıklar yalnızca farklı görüşlerin ortaya çıkmasını sağlamamıştır. Aynı zamanda İslam medeniyetinde düşünce, sanat ve kültür alanlarının gelişmesine katkıda bulunmuştur. Farklı toplumların bilgi birikimi ve gelenekleri, ortak medeniyetin zenginleşmesine yardımcı olmuştur.',
    narrationSegments: [
      {
        id: 's14-1',
        text: 'Din anlayışındaki farklılıklar yalnızca farklı görüşlerin ortaya çıkmasını sağlamamıştır.',
      },
      {
        id: 's14-2',
        text: 'Aynı zamanda İslam medeniyetinde düşünce, sanat ve kültür alanlarının gelişmesine katkıda bulunmuştur.',
      },
      {
        id: 's14-3',
        text: 'Farklı toplumların bilgi birikimi ve gelenekleri, ortak medeniyetin zenginleşmesine yardımcı olmuştur.',
      },
    ],
    visualTransformation: {
      initialState: 'Düşünce, Sanat ve Kültür alanlarını temsil eden üç geometrik motif.',
      action: 'Üç motif merkeze yaklaşarak birbirini tamamlayan ortak bir medeniyet rozeti oluşturur.',
      finalState: 'Ortak medeniyet panoraması ve üç alanın uyumu görünür.',
      physicalMovement: 'Geometrik motiflerin birleşerek tek desen oluşturması.',
      educationalMeaning: 'Farklılıklar ortak kültürel zenginliğe katkıda bulunabilir.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: 'düşünce, sanat ve kültür',
        visualAction: 'Üç motif alanı belirginleşir.',
        animationId: 'three-motifs',
        learningPurpose: 'Üç medeniyet alanını göstermek.',
      },
      {
        id: 'c14-2',
        phrase: 'ortak medeniyetin zenginleşmesine',
        visualAction: 'Motifler birleşerek ortak yıldız/medeniyet kompozisyonunu kurar.',
        animationId: 'mosaic-merge',
        learningPurpose: 'Ortak zenginliği somutlaştırmak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Birleşen üç geometrik kültür motifi SVG',
      cameraBehavior: 'parallax',
    },
    typography: {
      headline: 'Farklılıklar, ortak zenginliktir.',
      labels: ['Düşünce', 'Sanat', 'Kültür', 'Ortak Medeniyet'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Üç parçalı geometrik mozaik birleşimi',
      supportingAnimations: ['Paralaks derinlik'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 22,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Geometrik motifler yüksek kontrastlı renklerle ayrıştırılmıştır.'],
  },
  {
    sceneId: 'scene-15-tolerance',
    title: 'Farklılıklarla Birlikte Yaşamak',
    learningObjective: 'Yorum farklılıklarının hoşgörü ve toplumsal barışla ilişkisini kavratmak.',
    archetype: 'interface-simulation',
    narrationScript:
      'Din anlayışındaki farklılıklar bir ayrılık veya çatışma nedeni olmak zorunda değildir. İnsanlar birbirlerinin düşüncelerine saygı duyduğunda farklı yorumlar toplumsal bir zenginliğe dönüşebilir. Bu yaklaşım düşünce özgürlüğünü destekler ve insanların barış içinde birlikte yaşamasına yardımcı olur.',
    narrationSegments: [
      {
        id: 's15-1',
        text: 'Din anlayışındaki farklılıklar bir ayrılık veya çatışma nedeni olmak zorunda değildir.',
      },
      {
        id: 's15-2',
        text: 'İnsanlar birbirlerinin düşüncelerine saygı duyduğunda farklı yorumlar toplumsal bir zenginliğe dönüşebilir.',
      },
      {
        id: 's15-3',
        text: 'Bu yaklaşım düşünce özgürlüğünü destekler ve insanların barış içinde birlikte yaşamasına yardımcı olur.',
      },
    ],
    visualTransformation: {
      initialState: 'Farklı görüşleri temsil eden üç iletişim düğümü.',
      action: 'Ayrışan çizgiler saygı halkasında birleşir; düşünce özgürlüğü ve barış alanı açılır.',
      finalState: 'Ortak iletişim ve hoşgörü çemberi görünür.',
      physicalMovement: 'Görüş çizgilerinin ortak iletişim merkezinde buluşması.',
      educationalMeaning: 'Farklı yorumlar saygı ve hoşgörüyle toplumsal barışı destekleyebilir.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'ayrılık veya çatışma',
        visualAction: 'Başlangıçtaki farklı görüş hatları görünür.',
        animationId: 'divergent-lines',
        learningPurpose: 'Farklı görüşleri göstermek.',
      },
      {
        id: 'c15-2',
        phrase: 'saygı duyduğunda',
        visualAction: 'Hatlar ortak saygı halkasına yönelir.',
        animationId: 'respect-bridge',
        learningPurpose: 'Saygının birleştirici etkisini göstermek.',
      },
      {
        id: 'c15-3',
        phrase: 'barış içinde birlikte',
        visualAction: 'Düşünce özgürlüğü ve toplumsal barış vurgusu açılır.',
        animationId: 'peace-circle',
        learningPurpose: 'Toplumsal barışı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Üç görüş düğümü ve ortak iletişim ağı',
      cameraBehavior: 'tracking + zoom-out',
    },
    typography: {
      headline: 'Farklı düşün, saygıyla yaşa.',
      labels: ['Karşılıklı Saygı', 'Düşünce Özgürlüğü', 'Toplumsal Barış'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Ayrık görüş çizgilerinin ortak iletişim halkasında birleşmesi',
      supportingAnimations: ['Kamera genişlemesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Sade iletişim düğümleri ve net etiketler.'],
  },
  {
    sceneId: 'scene-16-local-traditions',
    title: 'Ortak Değer, Farklı Gelenek',
    learningObjective:
      'Dinî değerlerin yerel kültüre göre farklı uygulamalarla yaşatılabileceğini örnekle açıklamak.',
    archetype: 'before-after',
    narrationScript:
      'Bu durumu günlük hayattan bir örnekle düşünelim. Kandil gecelerinde bazı bölgelerde helva dağıtılırken başka yörelerde lokma tatlısı ikram edilebilir. Burada farklılaşan şey paylaşma ve ikram etme geleneğinin biçimidir. İnsanların paylaşma ve ikram gibi değerlere verdiği önem ise ortaktır.',
    narrationSegments: [
      { id: 's16-1', text: 'Bu durumu günlük hayattan bir örnekle düşünelim.' },
      { id: 's16-2', text: 'Kandil gecelerinde bazı bölgelerde helva dağıtılırken...' },
      { id: 's16-3', text: 'Başka yörelerde lokma tatlısı ikram edilebilir.' },
      { id: 's16-4', text: 'Burada farklılaşan şey paylaşma ve ikram etme geleneğinin biçimidir.' },
      { id: 's16-5', text: 'İnsanların paylaşma ve ikram gibi değerlere verdiği önem ise ortaktır.' },
    ],
    visualTransformation: {
      initialState: 'Sol alanda helva ikramı şeması, sağda lokma ikramı alanı.',
      action: 'İki yerel uygulama sırayla açılır, ardından ikisi ortak "Paylaşma ve İkram" merkezinde birleşir.',
      finalState: 'Farklı ikram biçimleri ve ortak değer bağı görünür.',
      physicalMovement: 'İki uygulamadan ortak değer merkezine uzanan birleştirici oklar.',
      educationalMeaning: 'Yerel uygulamalar farklı olabilir; ortak değer korunabilir.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'helva dağıtılırken',
        visualAction: 'Helva ikramı kartı vurgulanır.',
        animationId: 'helva-card',
        learningPurpose: 'İlk yerel örneği göstermek.',
      },
      {
        id: 'c16-2',
        phrase: 'lokma tatlısı',
        visualAction: 'Lokma ikramı kartı açılır.',
        animationId: 'lokma-card',
        learningPurpose: 'İkinci yerel örneği göstermek.',
      },
      {
        id: 'c16-3',
        phrase: 'paylaşma ve ikram gibi değerlere',
        visualAction: 'Ortak değer köprüsü aydınlanır.',
        animationId: 'shared-value-bridge',
        learningPurpose: 'Ortak değeri vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'İki yerel ikram şeması ve ortak paylaşma köprüsü',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Biçimler farklı, değer ortak.',
      labels: ['Helva İkramı', 'Lokma İkramı', 'Ortak Değer: Paylaşma'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'İki farklı uygulamanın ortak değer merkezinde buluşması',
      supportingAnimations: ['Yatay kamera kaydırması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 23,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Sade ikram tabakları ve yüksek kontrastlı etiketler.'],
  },
  {
    sceneId: 'scene-17-thinking-question',
    title: 'Birlik ve Beraberlik',
    learningObjective:
      'Dinî metinlerin farklı yorumlanmasının toplumsal birlik üzerindeki etkisini sorgulamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi sıra sende. Bir toplumda dinî metinlerin farklı biçimlerde yorumlanabilmesi, o toplumun birlik ve beraberliğini nasıl etkiler? Sence farklı düşünceler insanları birbirinden uzaklaştırmak zorunda mıdır? Yoksa karşılıklı saygı sayesinde ortak bir zenginliğe dönüşebilir mi?',
    narrationSegments: [
      { id: 's17-1', text: 'Şimdi sıra sende.' },
      {
        id: 's17-2',
        text: 'Bir toplumda dinî metinlerin farklı biçimlerde yorumlanabilmesi, o toplumun birlik ve beraberliğini nasıl etkiler?',
        pauseAfterSec: 5,
      },
      { id: 's17-3', text: 'Sence farklı düşünceler insanları birbirinden uzaklaştırmak zorunda mıdır?' },
      { id: 's17-4', text: 'Yoksa karşılıklı saygı sayesinde ortak bir zenginliğe dönüşebilir mi?' },
    ],
    visualTransformation: {
      initialState: 'Merkezde ana düşünme sorusu ve düşünme sayacı alanı.',
      action: 'Düşünme süresi sonrası iki olası yol (Ayrışma vs. Saygı ve Zenginlik) açılır; ikinci yol vurgulanır.',
      finalState: 'Karşılıklı saygının ortak zenginliğe dönüştüğü yol vurgulanır.',
      physicalMovement: 'İki yolun ayrılması ve olumlu yolun aydınlanması.',
      educationalMeaning: 'Farklı yorumların toplumsal etkisi, insanların birbirlerine yaklaşımına bağlıdır.',
    },
    cueBeats: [
      {
        id: 'c17-1',
        phrase: 'nasıl etkiler',
        visualAction: 'Düşünme sayacı başlar.',
        animationId: 'think-timer-17',
        learningPurpose: 'Öğrenciye düşünme zamanı tanımak.',
      },
      {
        id: 'c17-2',
        phrase: 'uzaklaştırmak zorunda mıdır',
        visualAction: 'Birinci olası yol (saygısızlık/ayrışma) gösterilir.',
        animationId: 'path-division',
        learningPurpose: 'Olumsuz tutumu sorgulamak.',
      },
      {
        id: 'c17-3',
        phrase: 'ortak bir zenginliğe',
        visualAction: 'İkinci yol (karşılıklı saygı ve zenginlik) vurgulanır.',
        animationId: 'path-unity',
        learningPurpose: 'Olumlu yaklaşımı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Düşünme sorusu, ThinkTimerPill ve iki tutum yolu',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Farklılıklar bizi ayırır mı, yoksa zenginleştirir mi?',
      labels: ['Saygısızlık → Ayrışma', 'Karşılıklı Saygı → Zenginlik'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Düşünme sayacı sonrası iki yolun karşılaştırılması',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['ThinkTimerPill altyazı bölgesinin üstünde güvenli konumda yer alır.'],
  },
  {
    sceneId: 'scene-18-comparison',
    title: 'İki Kavramı Ayırt Edelim',
    learningObjective:
      'Din ve din anlayışının kaynak, geçerlilik ve bağlayıcılık bakımından farklarını pekiştirmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Şimdi öğrendiklerimizi karşılaştıralım. Din, ilahi vahye dayanır. Evrenseldir, değişmez ve tüm inananlar için bağlayıcıdır. Din anlayışı ise insanın anlama ve yorumlama biçimine dayanır. Bu nedenle zamana ve çevreye göre değişebilir, diğer insanlar için bağlayıcı değildir.',
    narrationSegments: [
      { id: 's18-1', text: 'Şimdi öğrendiklerimizi karşılaştıralım.' },
      { id: 's18-2', text: 'Din, ilahi vahye dayanır.' },
      { id: 's18-3', text: 'Evrenseldir, değişmez ve tüm inananlar için bağlayıcıdır.' },
      { id: 's18-4', text: 'Din anlayışı ise insanın anlama ve yorumlama biçimine dayanır.' },
      { id: 's18-5', text: 'Bu nedenle zamana ve çevreye göre değişebilir, diğer insanlar için bağlayıcı değildir.' },
    ],
    visualTransformation: {
      initialState: 'İki sütunlu karşılaştırma çerçevesi: Din vs. Din Anlayışı.',
      action: 'Her özellik ilgili cümle söylendiğinde sırayla satır satır açılır.',
      finalState: 'Kaynak, Evrensellik, Değişmezlik ve Bağlayıcılık farkları netleşir.',
      physicalMovement: 'Satırların sesle senkron açılması ve karşılaştırma çizgisi.',
      educationalMeaning: 'Temel kavramlar arasındaki farkı netleştirmek.',
    },
    cueBeats: [
      {
        id: 'c18-1',
        phrase: 'ilahi vahye dayanır',
        visualAction: 'Din sütununda Kaynak: İlahi vahiy açılır.',
        animationId: 'din-source',
        learningPurpose: 'Dinin kaynağını vurgulamak.',
      },
      {
        id: 'c18-2',
        phrase: 'Evrenseldir, değişmez',
        visualAction: 'Din sütununda Evrensel, Değişmez, Bağlayıcı satırları açılır.',
        animationId: 'din-traits',
        learningPurpose: 'Dinin özelliklerini sıralamak.',
      },
      {
        id: 'c18-3',
        phrase: 'anlama ve yorumlama biçimine',
        visualAction: 'Din anlayışı sütununda Kaynak: İnsan aklı ve yorumu açılır.',
        animationId: 'understanding-source',
        learningPurpose: 'Din anlayışının kaynağını göstermek.',
      },
      {
        id: 'c18-4',
        phrase: 'zamana ve çevreye göre değişebilir',
        visualAction: 'Din anlayışı sütununda Değişebilir ve Bağlayıcı değil satırları açılır.',
        animationId: 'understanding-traits',
        learningPurpose: 'Din anlayışının özelliklerini tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'İki sütunlu Din / Din Anlayışı karşılaştırma matrisi',
      cameraBehavior: 'pan-right',
    },
    typography: {
      headline: 'Din: İlahi ve değişmez • Din anlayışı: İnsan yorumu',
      labels: ['İlahi Vahiy', 'Evrensel', 'Değişmez', 'İnsan Yorumu', 'Değişebilir'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Karşılaştırma satırlarının sesle senkron açılımı',
      supportingAnimations: ['Kamera kaydırması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Yüksek kontrastlı iki sütunlu tablo düzeni.'],
  },
  {
    sceneId: 'scene-19-summary',
    title: 'Büyük Resmi Görelim',
    learningObjective: 'Konunun temel sebeplerini ve toplumsal katkılarını sentezlemek.',
    archetype: 'process-flow',
    narrationScript:
      'Din anlayışındaki yorum farklılıklarının birçok nedeni vardır. Tarihsel süreç ve coğrafi yayılma, insanların bilgi ve yetenek farklılıkları, kültürel koşullar, dinî metinlerin yapısı ve siyasi gelişmeler bu nedenler arasındadır. Bu çeşitlilik İslam ilimlerinin gelişmesine, kültürel zenginliğin artmasına ve hoşgörü kültürünün güçlenmesine katkı sağlamıştır.',
    narrationSegments: [
      { id: 's19-1', text: 'Din anlayışındaki yorum farklılıklarının birçok nedeni vardır.' },
      { id: 's19-2', text: 'Tarihsel süreç ve coğrafi yayılma...' },
      { id: 's19-3', text: 'İnsanların bilgi ve yetenek farklılıkları...' },
      { id: 's19-4', text: 'Kültürel koşullar, dinî metinlerin yapısı ve siyasi gelişmeler...' },
      { id: 's19-5', text: 'Bu çeşitlilik İslam ilimlerinin gelişmesine...' },
      {
        id: 's19-6',
        text: 'Kültürel zenginliğin artmasına ve hoşgörü kültürünün güçlenmesine katkı sağlamıştır.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde "Yorum Çeşitliliği" düğümü.',
      action: 'Soldan 5 neden merkeze bağlanır; merkezden sağa 3 katkı kolu uzanır.',
      finalState: 'Nedenler → Yorum Çeşitliliği → Katkılar bütün şeması tamamlanır.',
      physicalMovement: 'Akış hatlarının soldan merkeze ve merkezden sağa çizilmesi.',
      educationalMeaning: 'Yorum farklılıklarının hem nedenlerini hem de katkılarını bütün olarak anlamak.',
    },
    cueBeats: [
      {
        id: 'c19-1',
        phrase: 'Tarihsel süreç ve coğrafi',
        visualAction: 'Tarih ve coğrafya nedeni açılır.',
        animationId: 'reason-history',
        learningPurpose: 'İlk nedeni hatırlatmak.',
      },
      {
        id: 'c19-2',
        phrase: 'bilgi ve yetenek',
        visualAction: 'İnsan yapısı nedeni açılır.',
        animationId: 'reason-human',
        learningPurpose: 'İkinci nedeni hatırlatmak.',
      },
      {
        id: 'c19-3',
        phrase: 'Kültürel koşullar',
        visualAction: 'Kültür, metin yapısı ve siyasi gelişmeler nedenleri açılır.',
        animationId: 'reason-culture-text',
        learningPurpose: 'Diğer nedenleri tamamlamak.',
      },
      {
        id: 'c19-4',
        phrase: 'İslam ilimlerinin',
        visualAction: 'İslam ilimleri katkısı sağa doğru bağlanır.',
        animationId: 'contrib-sciences',
        learningPurpose: 'İlk katkıyı göstermek.',
      },
      {
        id: 'c19-5',
        phrase: 'hoşgörü kültürünün',
        visualAction: 'Kültürel zenginlik ve hoşgörü katkıları tamamlanır.',
        animationId: 'contrib-tolerance',
        learningPurpose: 'Toplumsal katkıyı vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Nedenler → Merkez → Katkılar akış şeması',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Nedenler → Yorum çeşitliliği → Katkılar',
      labels: ['Tarih ve Coğrafya', 'İnsan Yapısı', 'Kültür', 'Dinî Metinler', 'Siyasi Gelişmeler'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Soldan sağa neden-sonuç akış şeması çizimi',
      supportingAnimations: ['Kamera genişlemesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Her madde kendi ses ifadesiyle senkron açılır.'],
  },
  {
    sceneId: 'scene-20-final-challenge',
    title: 'Şimdi Kendini Dene',
    learningObjective:
      'Öğrencinin temel kavramları ve yorum farklılıklarının nedenlerini yeni örnekler üzerinde uygulayabilmesi.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Son bir soruyla öğrendiklerimizi kontrol edelim. Bir öğrenci, farklı bölgelerdeki camilerin mimarisinin birbirinden farklı olduğunu görüyor. Bu farklılığın temel sebebi aşağıdakilerden hangisi olabilir? Biraz düşün. Doğru cevap B seçeneğidir. Farklı bölgelerdeki coğrafi şartlar ve yerel mimari gelenekler, camilerin yapısını etkiler.',
    narrationSegments: [
      { id: 's20-1', text: 'Son bir soruyla öğrendiklerimizi kontrol edelim.' },
      {
        id: 's20-2',
        text: 'Bir öğrenci, farklı bölgelerdeki camilerin mimarisinin birbirinden farklı olduğunu görüyor.',
      },
      { id: 's20-3', text: 'Bu farklılığın temel sebebi aşağıdakilerden hangisi olabilir?' },
      { id: 's20-4', text: 'Biraz düşün.', pauseAfterSec: 5 },
      {
        id: 's20-5',
        text: 'Doğru cevap B seçeneğidir. Farklı bölgelerdeki coğrafi şartlar ve yerel mimari gelenekler, camilerin yapısını etkiler.',
      },
    ],
    visualTransformation: {
      initialState: 'İki farklı cami fotoğrafı ve soru kartı görünür.',
      action: 'Şıklar açılır, 5 sn düşünme sayacı çalışır; süre sonunda B seçeneği vurgulanır.',
      finalState: 'B seçeneği yeşil onay ile vurgulanmış ve açıklama görünür.',
      physicalMovement: 'Düşünme sayacı, seçenek vurgusu ve doğru cevaba odaklanma.',
      educationalMeaning:
        'Coğrafi koşulların dinî mekânların mimarisine etkisini kavradığını kontrol etmek.',
    },
    cueBeats: [
      {
        id: 'c20-1',
        phrase: 'farklı bölgelerdeki camilerin',
        visualAction: 'İki cami fotoğrafı referansı vurgulanır.',
        animationId: 'mosque-refs',
        learningPurpose: 'Soru bağlamını kurmak.',
      },
      {
        id: 'c20-2',
        phrase: 'temel sebebi',
        visualAction: 'Soru metni ve şıklar belirginleşir.',
        animationId: 'question-focus',
        learningPurpose: 'Soruyu netleştirmek.',
      },
      {
        id: 'c20-3',
        phrase: 'Biraz düşün',
        visualAction: '5 saniyelik düşünme sayacı başlar.',
        animationId: 'think-timer-20',
        learningPurpose: 'Cevap öncesi düşünme süresi vermek.',
      },
      {
        id: 'c20-4',
        phrase: 'Doğru cevap B',
        visualAction: 'B seçeneği yeşil onay ile vurgulanır.',
        animationId: 'answer-b-reveal',
        learningPurpose: 'Doğru cevabı pekiştirmek.',
      },
      {
        id: 'c20-5',
        phrase: 'coğrafi şartlar',
        visualAction: 'Coğrafya ve yerel mimari açıklaması açılır.',
        animationId: 'explanation-reveal',
        learningPurpose: 'Gerekçeyi özetlemek.',
      },
    ],
    visualLayers: {
      background: 'Açık stüdyo paneli',
      primaryVisual: 'Soru kartı, 4 şık ve ThinkTimerPill',
      secondaryVisual: 'İki cami küçük önizleme fotoğrafları',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Şimdi kendini dene! • Doğru cevap: B',
      labels: ['A', 'B', 'C', 'D', 'Coğrafi şartlar ve yerel mimari gelenekler'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '5 saniye düşünme sayacı sonrası doğru şıkkın vurgulanması',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['tick', 'correct'],
      ambientMusic: false,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Doğru cevap yalnızca pauseAfterSec tamamlandıktan sonra açılır.'],
  },
];

function buildScenesFromPlans(plans: SceneVisualPlan[]): PreviewSceneDefinition[] {
  const phases: PreviewSceneDefinition['phase'][] = [
    'merak-uyandirma',
    'kavram-ogretimi',
    'kavram-ayrimi',
    'karsilastirma',
    'derinlestirme',
    'konu-anlatimi',
    'konu-anlatimi',
    'konu-anlatimi',
    'konu-anlatimi',
    'uygulamali-karsilastirma',
    'konu-anlatimi',
    'konu-anlatimi',
    'kavram-ogretimi',
    'konu-anlatimi',
    'tutumlarin-karsilastirilmasi',
    'uygulama',
    'dusunme-ve-degerlendirme',
    'karsilastirma',
    'konu-ozeti',
    'degerlendirme',
  ];

  const badgeLabels = [
    '01 • Merak Uyandırma',
    '02 • Parçalar ve Bütün',
    '03 • Din ve Din Anlayışı',
    '04 • Değişmeyen ve Değişebilen',
    '05 • Düşünmek ve Anlamak',
    '06 • Mesnevî’de Fil Kıssası',
    '07 • İslam Coğrafyası',
    '08 • Kültürel Etkileşim',
    '09 • Bilgi ve Yetenek',
    '10 • Coğrafya ve Mimari',
    '11 • Dinî Metinlerin Yapısı',
    '12 • Toplumsal Gelişmeler',
    '13 • İslam İlimleri',
    '14 • Kültürel Zenginlik',
    '15 • Hoşgörü ve Barış',
    '16 • Yerel Gelenekler',
    '17 • Düşün ve Yorumla',
    '18 • Kavram Karşılaştırması',
    '19 • Büyük Resim',
    '20 • Öğrenme Kontrolü',
  ];

  return plans.map((plan, index) => ({
    id: plan.sceneId,
    order: index + 1,
    title: plan.title,
    subtitle: plan.typography.labels[0] || plan.title,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'DKAB.7.3.1',
    phase: phases[index] || 'konu-anlatimi',
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition: plan.transitionToNextScene || 'crossfade',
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

export const dinAnlayisindakiYorumFarkliliklariProject: PreviewLessonProject = {
  id: 'preview-din-anlayisindaki-yorum-farkliliklari',
  slug: DIN_ANLAYISI_SLUG,
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'İslam Düşüncesinde Yorumlar',
  topicTitle: 'Din Anlayışındaki Yorum Farklılıkları',
  sourceRoute: `https://www.derstakip.net${DIN_ANLAYISI_TOPIC_ROUTE}`,
  outcomes: [
    'DKAB.7.3.1 — Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme.',
  ],
  scenes: buildScenesFromPlans(DIN_ANLAYISI_PLANS),
};
