import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '12. Sınıf · Fizik';
const BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';

function segs(...items: PreviewNarrationSegment[]): PreviewNarrationSegment[] {
  return items;
}

function estimateDurationSec(segments: PreviewNarrationSegment[]): number {
  const words = segments
    .map((s) => s.text.trim())
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + Math.max(0, s.pauseAfterSec ?? 0), 0);
  return Math.max(12, Math.ceil(words / 2.15 + pauses + 1.8));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor' | 'durationSec'
  > & {
    accentColor?: string;
    durationSec?: number;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#0D9488',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const basitHarmonikHareketChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-temel-kavramlar',
    title: '1. Salınım ve Temel Kavramlar',
    subtitle: 'Denge noktası, genlik, uzanım, periyot ve frekans',
    sceneIds: [
      'scene-01-neden-geri-donuyor',
      'scene-02-salinim-ve-denge',
      'scene-03-genlik-ve-uzanim',
      'scene-04-periyot-ve-frekans',
      'scene-05-esit-olmayan-sureler',
    ],
  },
  {
    id: 'bolum-2-dinamik-ve-izdusum',
    title: '2. Vektörler ve Çembersel İzdüşüm',
    subtitle: 'Hız, ivme, geri çağırıcı kuvvet ve izdüşüm modeli',
    sceneIds: [
      'scene-06-hiz-ivme-kuvvet',
      'scene-07-cembersel-izdusum',
    ],
  },
  {
    id: 'bolum-3-yay-ve-sarkac',
    title: '3. Yay Sarkacı ve Basit Sarkaç',
    subtitle: 'Hooke yasası, seri-paralel yaylar ve sarkaç periyodu',
    sceneIds: [
      'scene-08-yay-sarkaci-hooke',
      'scene-09-seri-paralel-yaylar',
      'scene-10-basit-sarkac',
    ],
  },
  {
    id: 'bolum-4-sonum-ve-rezonans',
    title: '4. Sönümlü Hareket ve Rezonans',
    subtitle: 'Enerji kaybı, doğal frekans ve sistem karşılaştırması',
    sceneIds: [
      'scene-11-sonumlu-hareket',
      'scene-12-rezonans',
      'scene-13-sistem-karsilastirma',
    ],
  },
  {
    id: 'bolum-5-test-ve-buyuk-resim',
    title: '5. Kontrol Soruları ve Mühendislik',
    subtitle: 'Uygulama soruları, büyük resim ve özet',
    sceneIds: [
      'scene-14-kontrol-sorulari',
      'scene-15-buyuk-resim-ozet',
    ],
  },
];

export const basitHarmonikHareketScenes: PreviewSceneDefinition[] = [
  makeScene({
    id: 'scene-01-neden-geri-donuyor',
    order: 1,
    title: 'Bir Cisim Neden Sürekli Geri Dönüyor?',
    subtitle: 'Merak kancası ve laboratuvar gözlemi',
    learningObjective: 'Salınım hareketine merak uyandırmak ve konuya günlük bir deneyle giriş yapmak.',
    curriculumOutcome: '12.1.1. Basit harmonik hareketi günlük yaşam örnekleriyle açıklar.',
    phase: 'merak-uyandirma',
    transition: 'zoom-through',
    visualDescription:
      'Aydınlık bir fizik laboratuvarında yatay yay düzeneğine bağlı turuncu kütle çekilip serbest bırakılır; kamera düzeneğe yaklaşır ve merak sorusu ile konu başlığı belirir.',
    visualElements: [
      { id: 'lab-spring', label: 'Yatay yay ve kütle', role: 'hero' },
      { id: 'curiosity-q', label: 'Merak sorusu bandı', role: 'overlay' },
      { id: 'topic-title', label: 'Basit Harmonik Hareket başlık bandı', role: 'label' },
    ],
    animations: [
      { id: 'a1', target: 'lab-spring', type: 'move', startRatio: 0, endRatio: 1, description: 'Yay sıkışıp uzayarak kütleyi salındırır.' },
      { id: 'a2', target: 'curiosity-q', type: 'reveal', startRatio: 0.35, endRatio: 0.6, description: 'Merak sorusu belirir.' },
    ],
    onScreenTexts: [
      'Bir cisim neden sürekli geri döner?',
      'BASİT HARMONİK HAREKET',
    ],
    narrationSegments: segs(
      { text: 'Bir yayı çekip bıraktığımızda ucundaki cisim ileri geri hareket etmeye başlar.' },
      { text: 'İlginç olan şu: Cisim bir süre sonra yeniden aynı hareketi yapar.' },
      { text: 'Peki, onu sürekli geri döndüren şey ne?', pauseAfterSec: 0.5 },
      { text: 'Üstelik neden uç noktalarda yavaşlıyor, ortadan geçerken hızlanıyor?' },
      { text: 'İşte fizikte bu düzenli gidip gelme hareketine basit harmonik hareket diyoruz.' },
    ),
  }),

  makeScene({
    id: 'scene-02-salinim-ve-denge',
    order: 2,
    title: 'Salınım Hareketi ve Denge Noktası',
    subtitle: 'Uç noktalar K–L ve denge konumu O',
    learningObjective: 'Salınım hareketini ve denge noktasını açıklamak.',
    curriculumOutcome: '12.1.1. Salınım hareketi ve denge konumunu tanımlar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Yatay yay düzeneği genişletilir; K ve L uç noktaları ile O denge noktası işaretlenir. Kütle K’den L’ye ve geri dönerek bir tam salınımı tamamlar.',
    visualElements: [
      { id: 'axis', label: 'K-O-L salınım ekseni', role: 'diagram' },
      { id: 'spring-body', label: 'Hareketli yay-kütle', role: 'hero' },
      { id: 'net-force-zero', label: 'O noktasında net kuvvet = 0', role: 'annotation' },
    ],
    animations: [
      { id: 'a1', target: 'spring-body', type: 'move', startRatio: 0, endRatio: 1, description: 'Kütle K ve L arasında salınır.' },
      { id: 'a2', target: 'net-force-zero', type: 'highlight', startRatio: 0.4, endRatio: 0.7, description: 'Denge noktasında net kuvvet sıfır vurgulanır.' },
    ],
    onScreenTexts: ['Salınım hareketi', 'Denge noktası: O', 'Uç noktalar: K ve L'],
    narrationSegments: segs(
      { text: 'Bir cismin sabit bir nokta çevresinde eşit zaman aralıklarıyla tekrarladığı gidip gelme hareketine salınım hareketi denir.' },
      { text: 'Cismin net kuvvetin sıfır olduğu ve hareketsiz kalabildiği konum ise denge noktasıdır.' },
      { text: 'Bu örnekte O noktası denge konumudur; burada net kuvvet sıfırdır.' },
      { text: 'K ve L ise cismin ulaşabildiği en uç konumlardır.' },
    ),
  }),

  makeScene({
    id: 'scene-03-genlik-ve-uzanim',
    order: 3,
    title: 'Genlik ve Uzanım Aynı Şey mi?',
    subtitle: 'Sabit genlik (r) ile değişken uzanım (x)',
    learningObjective: 'Genlik ve uzanım kavramlarını birbirinden ayırmak.',
    curriculumOutcome: '12.1.2. Genlik ve uzanım kavramlarını ayırt eder.',
    phase: 'kavram-ayrimi',
    transition: 'scale-morph',
    visualDescription:
      'Denge noktasından sağ uç noktaya sabit r genlik ölçüm çizgisi çizilir. Kütle hareket ettikçe anlık yönlü x uzanım oku büyüyüp küçülür ve yön değiştirir.',
    visualElements: [
      { id: 'amplitude-bar', label: 'Sabit genlik r', role: 'comparison' },
      { id: 'displacement-bar', label: 'Değişken uzanım x', role: 'hero' },
    ],
    animations: [
      { id: 'a1', target: 'amplitude-bar', type: 'draw', startRatio: 0.15, endRatio: 0.45, description: 'Genlik ölçüsü O’dan L’ye çizilir.' },
      { id: 'a2', target: 'displacement-bar', type: 'move', startRatio: 0, endRatio: 1, description: 'Uzanım oku kütleyi canlı takip eder.' },
    ],
    onScreenTexts: [
      'Genlik (r): Maksimum uzaklık',
      'Uzanım (x): Anlık yönlü uzaklık',
    ],
    narrationSegments: segs(
      { text: 'Genlik ve uzanım birbirine benzese de aynı şey değildir.' },
      { text: 'Genlik, cismin denge noktasından ulaşabileceği en büyük uzaklıktır ve r harfiyle gösterilir.' },
      { text: 'Uzanım ise hareketin herhangi bir anında denge noktasına olan yönlü uzaklıktır ve x ile ifade edilir.' },
      { text: 'Cisim hareket ettikçe uzanımı sürekli değişir; O noktasında sıfır olur.' },
      { text: 'Ancak aynı salınımın genliği sabit kalır ve uç noktalarda uzanım genliğe ulaşır.' },
    ),
  }),

  makeScene({
    id: 'scene-04-periyot-ve-frekans',
    order: 4,
    title: 'Periyot ve Frekans',
    subtitle: 'Ters orantılı zaman ve sıklık göstergeleri',
    learningObjective: 'Periyot ve frekans arasındaki ters orantılı ilişkiyi öğretmek.',
    curriculumOutcome: '12.1.2. Periyot ve frekans kavramlarını ilişkilendirir.',
    phase: 'kavram-ogretimi',
    transition: 'wipe-up',
    visualDescription:
      'Kütle bir tam salınım yaparken lacivert kronometre T süresini ölçer. Yanında bir saniyelik zaman penceresinde frekans sayacı salınım sayısını sayar ve T · f = 1 bağıntısı oluşur.',
    visualElements: [
      { id: 'period-timer', label: 'Kronometre T', role: 'hero' },
      { id: 'freq-counter', label: 'Frekans sayacı f', role: 'comparison' },
      { id: 'formula', label: 'T · f = 1', role: 'output' },
    ],
    animations: [
      { id: 'a1', target: 'period-timer', type: 'move', startRatio: 0, endRatio: 1, description: 'Kronometre ibresi salınımla eş zamanlı döner.' },
      { id: 'a2', target: 'freq-counter', type: 'pulse', startRatio: 0.35, endRatio: 0.85, description: '1 saniyede gerçekleşen salınım sayısı artar.' },
    ],
    onScreenTexts: ['Periyot: T (s)', 'Frekans: f (Hz)', 'T · f = 1'],
    narrationSegments: segs(
      { text: 'Bir cismin bir tam salınımı tamamlaması için geçen süreye periyot denir ve T harfiyle gösterilir.' },
      { text: 'Bir saniyede gerçekleştirilen salınım sayısı ise frekanstır ve f harfiyle ifade edilir.' },
      { text: 'Periyot arttığında frekans azalır; frekans arttığında ise periyot küçülür.' },
      { text: 'Aralarındaki bu ters orantılı ilişkiyi T çarpı f eşittir bir bağıntısıyla gösterebiliriz.' },
    ),
  }),

  makeScene({
    id: 'scene-05-esit-olmayan-sureler',
    order: 5,
    title: 'Cisim Neden Her Yerde Aynı Sürede Hareket Etmiyor?',
    subtitle: 'K–P–O–R–L aralıklarında T/6 ve T/12 dağılımı',
    learningObjective: 'Basit harmonik harekette eşit uzunluktaki yolların eşit sürelerde alınmadığını göstermek.',
    curriculumOutcome: '12.1.3. BHH’de zaman aralıklarını konumla ilişkilendirir.',
    phase: 'sistem-mantigi',
    transition: 'slide-left',
    visualDescription:
      'K-P-O-R-L eşit uzunluklu yol aralıkları üzerinde cisim hareket eder. Hız göstergesi ortada yükselir, uçlarda düşer. Uç aralıklar T/6, orta aralıklar T/12 etiketiyle vurgulanır.',
    visualElements: [
      { id: 'track', label: 'K-P-O-R-L yörüngesi', role: 'hero' },
      { id: 'time-labels', label: 'T/6 ve T/12 etiketleri', role: 'annotation' },
      { id: 'speed-meter', label: 'Anlık hız göstergesi', role: 'output' },
    ],
    animations: [
      { id: 'a1', target: 'track', type: 'move', startRatio: 0, endRatio: 1, description: 'Cisim gerçek BHH hız profiliyle ilerler.' },
      { id: 'a2', target: 'time-labels', type: 'reveal', startRatio: 0.4, endRatio: 0.85, description: 'Uç ve orta zaman etiketleri açılır.' },
    ],
    onScreenTexts: ['Uç aralık: T/6', 'Orta aralık: T/12', 'Hız değişkendir'],
    narrationSegments: segs(
      { text: 'Basit harmonik hareket yapan cisim sabit hızla ilerlemez.' },
      { text: 'Denge noktasına yaklaştıkça hızlanır, uç noktalara yaklaştıkça yavaşlar.' },
      { text: 'Bu nedenle eşit uzunluktaki yolları eşit sürelerde tamamlamaz.' },
      { text: 'K ile P ve R ile L gibi uç bölgelere yakın aralıklar T bölü 6 sürede alınırken, denge noktasına yakın orta aralıklar T bölü 12 sürede tamamlanır.' },
    ),
  }),

  makeScene({
    id: 'scene-06-hiz-ivme-kuvvet',
    order: 6,
    title: 'Hız, İvme ve Geri Çağırıcı Kuvvet',
    subtitle: 'Denge noktası ve genlik noktalarında vektörler',
    learningObjective: 'Denge noktasında ve genlik noktalarında hız, kuvvet ve ivmenin durumunu açıklamak.',
    curriculumOutcome: '12.1.3. Konum, hız, ivme ve geri çağırıcı kuvvet vektörlerini analiz eder.',
    phase: 'sistem-mantigi',
    transition: 'masked-reveal',
    visualDescription:
      'Yay düzeneği üzerinde cisim üç kritik konumda incelenir: O denge noktasında v maksimum, F ve a sıfır; sağ ve sol uçlarda v sıfır, F ve a maksimum ve denge noktasına yönelir.',
    visualElements: [
      { id: 'vectors', label: 'Hız, ivme ve kuvvet vektörleri', role: 'hero' },
      { id: 'formulas', label: 'v ve a bağıntıları', role: 'output' },
    ],
    animations: [
      { id: 'a1', target: 'vectors', type: 'transform', startRatio: 0, endRatio: 1, description: 'Vektörler konuma göre büyüyüp yön değiştirir.' },
    ],
    onScreenTexts: [
      'Denge: v max, F = 0, a = 0',
      'Genlik: v = 0, F max, a max',
      'v = ω√(r² − x²)',
      'a = ω²x',
    ],
    narrationSegments: segs(
      { text: 'Şimdi hareketin en önemli ayrıntılarından birine bakalım.' },
      { text: 'Cisim denge noktasından geçerken hızı maksimumdur.' },
      { text: 'Ancak bu noktada geri çağırıcı kuvvet ve ivme sıfırdır. Çünkü net kuvvet sıfır olduğunda ivme de sıfır olur.' },
      { text: 'Cisim sağ ya da sol uç noktalara ulaştığında ise anlık hızı sıfırlanır.' },
      { text: 'Buna karşılık geri çağırıcı kuvvet ve ivme maksimum büyüklüğe ulaşır ve her zaman denge noktasına yönelir.' },
    ),
  }),

  makeScene({
    id: 'scene-07-cembersel-izdusum',
    order: 7,
    title: 'Düzgün Çembersel Hareketin İzdüşümü',
    subtitle: 'Çemberden doğrusal salınıma geometrik köprü',
    learningObjective: 'Basit harmonik hareketin düzgün çembersel hareketin bir çap üzerindeki izdüşümü olduğunu açıklamak.',
    curriculumOutcome: '12.1.4. BHH ile düzgün çembersel hareketi ilişkilendirir.',
    phase: 'konu-anlatimi',
    transition: 'zoom-through',
    visualDescription:
      'Sol/üst alanda sabit açısal hızla dönen nokta ve ondan yatay çapa inen kesikli izdüşüm çizgisi gösterilir. Doğrusal eksendeki izdüşüm noktası aynı periyotla salınır; x = r cos(ωt) ve y = r sin(ωt) formülleri belirir.',
    visualElements: [
      { id: 'circle', label: 'Düzgün çembersel hareket', role: 'hero' },
      { id: 'projection', label: 'Doğrusal izdüşüm ekseni', role: 'diagram' },
      { id: 'formulas', label: 'x ve y konum bağıntıları', role: 'output' },
    ],
    animations: [
      { id: 'a1', target: 'circle', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Nokta çember üzerinde sabit hızla döner.' },
      { id: 'a2', target: 'projection', type: 'move', startRatio: 0, endRatio: 1, description: 'İzdüşüm noktası yatayda salınır.' },
    ],
    onScreenTexts: ['Aynı periyot: T', 'x = r·cos(ωt)', 'y = r·sin(ωt)'],
    narrationSegments: segs(
      { text: 'Basit harmonik hareketin arkasında çok ilginç bir geometrik ilişki bulunur.' },
      { text: 'Düzgün çembersel hareket yapan bir noktanın bir çap üzerindeki izdüşümü basit harmonik hareket gerçekleştirir.' },
      { text: 'Çember üzerinde dönen noktanın yatay eksendeki görüntüsü, ileri geri salınan bir cisim gibi hareket eder.' },
      { text: 'İki hareketin periyodu birbirine eşittir; yatay bileşeni x eşittir r kosinüs omega t, düşey bileşeni ise y eşittir r sinüs omega t olarak ifade edilir.' },
    ),
  }),

  makeScene({
    id: 'scene-08-yay-sarkaci-hooke',
    order: 8,
    title: 'Yay Sarkacı ve Hooke Yasası',
    subtitle: 'Geri çağırıcı kuvvet F = −kx ve periyot modeli',
    learningObjective: 'Yay sarkacının yapısını, geri çağırıcı kuvveti ve periyot modelini öğretmek.',
    curriculumOutcome: '12.1.5. Yay sarkacının periyodunu etkileyen değişkenleri açıklar.',
    phase: 'konu-anlatimi',
    transition: 'scale-morph',
    visualDescription:
      'Dikey bir yaya bağlı kütle salınır; uzanım x ile kuvvet F zıt oklarla gösterilir. Sağ panelde kütle ve yay sabiti değiştikçe periyot çubuğu canlı güncellenir; genlik ve yer çekiminin etkilemediği vurgulanır.',
    visualElements: [
      { id: 'vertical-spring', label: 'Dikey yay sarkacı', role: 'hero' },
      { id: 'force-vs-x', label: 'Zıt yönlü F ve x okları', role: 'diagram' },
      { id: 'period-sim', label: 'm ve k periyot etkisi', role: 'comparison' },
    ],
    animations: [
      { id: 'a1', target: 'vertical-spring', type: 'move', startRatio: 0, endRatio: 1, description: 'Dikey yay uzayıp sıkışır.' },
      { id: 'a2', target: 'period-sim', type: 'transform', startRatio: 0.45, endRatio: 0.9, description: 'Kütle ve k değişimine göre periyot göstergesi değişir.' },
    ],
    onScreenTexts: [
      'F = −k·x',
      'T = 2π√(m / k)',
      'm artarsa T artar',
      'k artarsa T azalır',
      'Genlik ve g etkilemez',
    ],
    narrationSegments: segs(
      { text: 'Yay sarkacı, esnek bir yayın ucuna bağlanan kütlenin tek boyutta salınım yaptığı sistemdir.' },
      { text: 'Yayın oluşturduğu geri çağırıcı kuvvet Hooke Yasası ile açıklanır ve yönü cismin uzanım yönüne zıttır.' },
      { text: 'Yay sarkacının periyodu yalnızca kütleye ve yayın yay sabitine bağlıdır.' },
      { text: 'Kütle arttığında periyot büyür; yay sabiti arttığında ise periyot küçülür.' },
      { text: 'İlginç olan, ideal yay sarkacının periyodunun yer çekimi ivmesine ve genliğe bağlı olmamasıdır.' },
    ),
  }),

  makeScene({
    id: 'scene-09-seri-paralel-yaylar',
    order: 9,
    title: 'Yayları Seri ve Paralel Bağlarsak Ne Olur?',
    subtitle: 'Eş değer yay sabiti ve paket lastiği benzetmesi',
    learningObjective: 'Seri ve paralel bağlı yaylarda eş değer yay sabitini hesaplamak.',
    curriculumOutcome: '12.1.5. Seri ve paralel bağlı yay sistemlerinde eş değer yay sabitini yorumlar.',
    phase: 'karsilastirma',
    transition: 'layered-slide',
    visualDescription:
      'Sol yarıda uç uca seri bağlı iki yay daha fazla uzar ve yumuşak salınır; sağ yarıda yan yana paralel bağlı iki yay yükü paylaşarak daha az uzar ve sert salınır. Alt şeritte iki kat lastik benzetmesi yer alır.',
    visualElements: [
      { id: 'series', label: 'Seri bağlı yaylar', role: 'comparison' },
      { id: 'parallel', label: 'Paralel bağlı yaylar', role: 'comparison' },
      { id: 'band-analogy', label: 'İki kat paket lastiği örneği', role: 'example' },
    ],
    animations: [
      { id: 'a1', target: 'series', type: 'move', startRatio: 0, endRatio: 1, description: 'Seri yaylar daha büyük uzama ile salınır.' },
      { id: 'a2', target: 'parallel', type: 'move', startRatio: 0, endRatio: 1, description: 'Paralel yaylar yükü paylaşarak daha sıkı salınır.' },
    ],
    onScreenTexts: [
      'Seri: 1/k_eş = 1/k₁ + 1/k₂',
      'Paralel: k_eş = k₁ + k₂',
      'Seri yumuşatır, paralel sertleştirir',
    ],
    narrationSegments: segs(
      { text: 'Yayları nasıl bağladığımız sistemin sertliğini değiştirir.' },
      { text: 'Yayları uç uca eklediğimizde seri bağlantı elde ederiz. Her yaya aynı kuvvet etki eder, toplam uzama ise uzamaların toplamıdır; bu yüzden eş değer yay sabiti küçülür ve en küçük yay sabitinden bile küçük olur.' },
      { text: 'Yayları yan yana bağladığımızda ise paralel bağlantı oluşur. Yayların uzama miktarları eşit olur, yük paylaşılır ve eş değer yay sabiti yay sabitlerinin toplamına eşittir.' },
      { text: 'Bunu iki kat yapılmış bir paket lastiği gibi düşünebilirsin: iki kat olduğunda sistem tek kat hâline göre çok daha serttir.' },
    ),
  }),

  makeScene({
    id: 'scene-10-basit-sarkac',
    order: 10,
    title: 'Basit Sarkaç ve Periyodu',
    subtitle: 'İp uzunluğu L, yer çekimi g ve saniyeleri vuran sarkaç',
    learningObjective: 'Basit sarkaç modelini ve periyodunu etkileyen değişkenleri açıklamak.',
    curriculumOutcome: '12.1.6. Basit sarkacın periyodunu etkileyen değişkenleri analiz eder.',
    phase: 'konu-anlatimi',
    transition: 'camera-pan',
    visualDescription:
      'Küçük açıyla (α ≤ 5°) salınan iki basit sarkaç karşılaştırılır. Dünya ve Ay yer çekimi ortamlarında aynı ip uzunluğunun farklı periyotlarla salındığı canlı gösterilir; periyodu 2 saniye olan saniyeleri vuran sarkaç tanıtılır.',
    visualElements: [
      { id: 'pendulum-earth', label: 'Dünya sarkacı', role: 'hero' },
      { id: 'pendulum-moon', label: 'Ay sarkacı', role: 'comparison' },
      { id: 'seconds-pendulum', label: 'Saniyeleri vuran sarkaç (T = 2 s)', role: 'annotation' },
    ],
    animations: [
      { id: 'a1', target: 'pendulum-earth', type: 'move', startRatio: 0, endRatio: 1, description: 'Dünya sarkacı daha hızlı salınır.' },
      { id: 'a2', target: 'pendulum-moon', type: 'move', startRatio: 0.35, endRatio: 1, description: 'Ay sarkacı daha yavaş salınır.' },
    ],
    onScreenTexts: [
      'F = m·g·sinα (α < 5°)',
      'T = 2π√(L / g)',
      'Dünya vs Ay karşılaştırması',
      'Saniyeleri vuran sarkaç: T = 2 s',
    ],
    narrationSegments: segs(
      { text: 'Basit sarkaç, ağırlığı ihmal edilen bir ipin ucuna bağlanan noktasal cismin küçük açılarla, yaklaşık beş dereceden küçük açılarla salınmasıyla oluşturulur.' },
      { text: 'Sarkacı denge noktasına döndüren kuvvet, ağırlığın yörüngeye teğet olan bileşenidir.' },
      { text: 'Periyodu ipin uzunluğuna ve yer çekimi ivmesine bağlıdır: ip uzarsa periyot büyür, yer çekimi artarsa periyot küçülür; ancak kütle periyodu değiştirmez.' },
      { text: 'Aynı sarkacı Ay’a götürdüğümüzde yer çekimi daha küçük olduğu için periyot büyür ve sarkaç daha yavaş salınır.' },
      { text: 'Periyodu iki saniye olan özel sarkaçlara ise saniyeleri vuran sarkaç adı verilir.' },
    ),
  }),

  makeScene({
    id: 'scene-11-sonumlu-hareket',
    order: 11,
    title: 'Sönümlü Basit Harmonik Hareket',
    subtitle: 'Sürtünme, enerji kaybı ve azalan genlik',
    learningObjective: 'Sürtünme, enerji kaybı ve genlik azalmasını açıklamak.',
    curriculumOutcome: '12.1.7. Sönümlü salınım hareketini enerji dönüşümüyle açıklar.',
    phase: 'sistem-mantigi',
    transition: 'iris-reveal',
    visualDescription:
      'Sol alanda salınan bir sarkaç/yay sürtünme nedeniyle giderek daha küçük genlikle hareket eder ve termal enerji göstergesi yükselir. Sağda zamanla daralan zarf eğrisiyle x–t grafiği canlı çizilir.',
    visualElements: [
      { id: 'damped-osc', label: 'Sönümlü salınım düzeneği', role: 'hero' },
      { id: 'decay-graph', label: 'Azalan genlik grafiği', role: 'visualization' },
      { id: 'heat-meter', label: 'Isı enerjisi kaybı', role: 'effect' },
    ],
    animations: [
      { id: 'a1', target: 'damped-osc', type: 'move', startRatio: 0, endRatio: 1, description: 'Genlik her salınımda küçülür.' },
      { id: 'a2', target: 'decay-graph', type: 'draw', startRatio: 0, endRatio: 1, description: 'Zaman–uzanım eğrisi çizilir.' },
    ],
    onScreenTexts: ['Sürtünme ve hava direnci', 'Azalan genlik', 'Enerji kaybı (ısı)', 'Periyot yaklaşık sabit'],
    narrationSegments: segs(
      { text: 'Gerçek hayatta salınan cisimler sonsuza kadar aynı genlikle hareket etmez.' },
      { text: 'Çünkü hava direnci ve sürtünme gibi etkiler sistemin mekanik enerjisini azaltarak ısı enerjisine dönüştürür.' },
      { text: 'Bu enerji kaybı sonucunda salınımın genliği giderek küçülür ve sonunda cisim durur.' },
      { text: 'Bu harekete sönümlü basit harmonik hareket denir. Burada periyot ve frekans büyük ölçüde sabit kalırken doğrudan azalan büyüklükler genlik ve mekanik enerjidir.' },
    ),
  }),

  makeScene({
    id: 'scene-12-rezonans',
    order: 12,
    title: 'Rezonans: Küçük Bir Etki Nasıl Büyük Bir Salınım Oluşturur?',
    subtitle: 'Doğal frekans eşleşmesi ve genlik artışı',
    learningObjective: 'Doğal frekans ve rezonans ilişkisini öğretmek.',
    curriculumOutcome: '12.1.7. Rezonans olayını günlük yaşam örnekleriyle açıklar.',
    phase: 'karsilastirma',
    transition: 'zoom-through',
    visualDescription:
      'Solda uyumsuz dış frekansla küçük kalan salıncak salınımı, sağda dış frekansın doğal frekansla eşleştiği rezonans durumunda giderek büyüyen salınım ve genlik göstergesi. Altta temsilî köprü ve müzik aleti örnek rozeti yer alır.',
    visualElements: [
      { id: 'non-resonant', label: 'Uyumsuz frekans salınımı', role: 'comparison' },
      { id: 'resonant', label: 'Rezonans (f_dış = f_doğal)', role: 'hero' },
      { id: 'examples', label: 'Temsilî köprü ve akustik rezonans', role: 'example' },
    ],
    animations: [
      { id: 'a1', target: 'non-resonant', type: 'move', startRatio: 0, endRatio: 1, description: 'Düzensiz itmelerle genlik küçük kalır.' },
      { id: 'a2', target: 'resonant', type: 'move', startRatio: 0, endRatio: 1, description: 'Eşleşen frekansta genlik hızla büyür.' },
    ],
    onScreenTexts: [
      'f_dış = f_doğal → REZONANS',
      'Frekanslar eşleşir, genlik büyür',
      'Temsilî köprü simülasyonu',
    ],
    narrationSegments: segs(
      { text: 'Her salınım sisteminin yapısına bağlı kendine özgü bir titreşim sıklığı vardır; buna doğal frekans denir.' },
      { text: 'Bir salıncağı düzensiz zamanlarda ittiğimizde genlik çok fazla büyümez.' },
      { text: 'Ancak dış kuvvetin frekansı doğal frekansla eşitlendiğinde rezonans meydana gelir ve salınım genliği çok büyük değerlere ulaşır.' },
      { text: 'Bu olay müzik aletlerinde sesi güçlendirmek için kullanılırken, köprü gibi mühendislik yapılarında ise dikkatle kontrol edilmesi gereken bir etki oluşturur.' },
    ),
  }),

  makeScene({
    id: 'scene-13-sistem-karsilastirma',
    order: 13,
    title: 'Bütün Sistemleri Karşılaştıralım',
    subtitle: 'Yay sarkacı ve basit sarkacın periyot değişkenleri',
    learningObjective: 'Yay sarkacı ve basit sarkacın periyot özelliklerini karşılaştırmak ve temel kavramları pekiştirmek.',
    curriculumOutcome: '12.1.6. Yay ve basit sarkacın periyot bağıntılarını karşılaştırır.',
    phase: 'karsilastirma',
    transition: 'scale-morph',
    visualDescription:
      'Solda yay sarkacı ve sağda basit sarkaç canlı salınırken ortada sade, net karşılaştırma matrisi satır satır açılır: kütle, yay sabiti, ip uzunluğu, yer çekimi ve genlik.',
    visualElements: [
      { id: 'both-systems', label: 'Yay ve basit sarkaç', role: 'hero' },
      { id: 'matrix', label: 'Değişken karşılaştırma tablosu', role: 'comparison' },
    ],
    animations: [
      { id: 'a1', target: 'both-systems', type: 'move', startRatio: 0, endRatio: 1, description: 'İki sistem aynı anda salınır.' },
      { id: 'a2', target: 'matrix', type: 'reveal', startRatio: 0.2, endRatio: 0.85, description: 'Karşılaştırma satırları sesle birlikte açılır.' },
    ],
    onScreenTexts: [
      'Yay: T = 2π√(m/k)',
      'Sarkaç: T = 2π√(L/g)',
    ],
    narrationSegments: segs(
      { text: 'Artık iki önemli salınım sistemini yan yana karşılaştırabiliriz.' },
      { text: 'Yay sarkacının periyodu kütleye ve yay sabitine bağlıdır; ip uzunluğu yoktur.' },
      { text: 'Basit sarkacın periyodu ise ipin uzunluğuna ve yer çekimi ivmesine bağlıdır; kütle ve yay sabiti onu etkilemez.' },
      { text: 'Yay sarkacında yer çekimi periyodu değiştirmezken basit sarkaçta çok önemlidir. Genlik ise yayda hiç etkilemez, basit sarkaçta küçük açılarda etkilemez.' },
    ),
  }),

  makeScene({
    id: 'scene-14-kontrol-sorulari',
    order: 14,
    title: 'Öğrendiklerimizi Test Edelim',
    subtitle: '3 aşamalı etkileşimli kontrol soruları',
    learningObjective: 'Temel kavramları ve matematiksel ilişkileri uygulayabilmek.',
    curriculumOutcome: '12.1.6. BHH kavram ve periyot ilişkilerini sorular üzerinde uygular.',
    phase: 'degerlendirme',
    transition: 'masked-reveal',
    visualDescription:
      'Üç ardışık kontrol sorusu tek sabit sahnede akar. Her soru okunur, düşünme süresi (pauseAfterSec) sayacı çalışır, ardından doğru cevap ve kısa görsel açıklama açılır.',
    visualElements: [
      { id: 'q-panel', label: 'Soru ve şık alanı', role: 'hero' },
      { id: 'q-visual', label: 'Eşlik eden fiziksel düzenek', role: 'diagram' },
      { id: 'timer', label: 'Düşünme sayacı', role: 'feedback' },
    ],
    animations: [
      { id: 'a1', target: 'q-visual', type: 'move', startRatio: 0, endRatio: 1, description: 'Soruya uygun fizik düzeneği canlı çalışır.' },
      { id: 'a2', target: 'q-panel', type: 'highlight', startRatio: 0.25, endRatio: 0.95, description: 'Doğru cevaplar yalnızca düşünme süresinden sonra vurgulanır.' },
    ],
    onScreenTexts: [
      'Soru 1: Denge noktasında hangisi doğrudur?',
      'Soru 2: Kütle artarsa yay sarkacının periyodu?',
      'Soru 3: İp uzarsa basit sarkacın periyodu?',
    ],
    narrationSegments: segs(
      { text: 'İlk soruyla başlayalım. Bir cisim basit harmonik hareket yaparken denge noktasından geçiyor. Bu noktada aşağıdakilerden hangisi doğrudur? A şıkkı, hız sıfırdır. B şıkkı, ivme maksimumdur. C şıkkı, geri çağırıcı kuvvet sıfırdır. D şıkkı, genlik sıfırdır. Düşünmek için birkaç saniye.', pauseAfterSec: 4 },
      { text: 'Doğru cevap C şıkkıdır. Denge noktasında net geri çağırıcı kuvvet sıfırdır, bu nedenle ivme de sıfırdır; ancak hız maksimum büyüklüğündedir.' },
      { text: 'İkinci soru. Bir yay sarkacının kütlesi artırılırsa periyodu nasıl değişir? Formülü hatırla ve düşün.', pauseAfterSec: 3.5 },
      { text: 'İkinci sorunun cevabı: artar. Çünkü T eşittir iki pi karekök m bölü k bağıntısında kütle pay kısmındadır.' },
      { text: 'Son soru. Bir basit sarkacın ip uzunluğu artırılırsa periyodu nasıl değişir? Kısa bir düşünme süresi.', pauseAfterSec: 3.5 },
      { text: 'Üçüncü sorunun cevabı da: artar. Çünkü T eşittir iki pi karekök L bölü g bağıntısında ip uzunluğu arttıkça periyot büyür.' },
    ),
  }),

  makeScene({
    id: 'scene-15-buyuk-resim-ozet',
    order: 15,
    title: 'Büyük Resim: Rezonans ve Mühendislik',
    subtitle: 'Titreşim kontrolü ve 9 maddelik görsel özet',
    learningObjective: 'Rezonansın mühendislik açısından önemini kavramak ve konuyu özetlemek.',
    curriculumOutcome: '12.1.7. Rezonansın teknolojik ve mühendislik uygulamalarını değerlendirir.',
    phase: 'ozet',
    transition: 'fade',
    visualDescription:
      'Solda rüzgâr etkisindeki temsilî gökdelen içinde sarkaçlı sönümleyici ve amortisör şeması salınımı azaltır; sağda 9 maddelik kısa kavram özeti ses sırasıyla tek tek açılır. Kapanış cümlesi ekranda belirir.',
    visualElements: [
      { id: 'tmd-building', label: 'Sarkaçlı sönümleyici ve amortisör', role: 'hero' },
      { id: 'summary-list', label: '9 maddelik kavram özeti', role: 'output' },
    ],
    animations: [
      { id: 'a1', target: 'tmd-building', type: 'move', startRatio: 0, endRatio: 1, description: 'Sarkaç binanın salınımını zıt fazda sönümler.' },
      { id: 'a2', target: 'summary-list', type: 'reveal', startRatio: 0.35, endRatio: 0.95, description: 'Özet maddeleri sesle eş zamanlı açılır.' },
    ],
    onScreenTexts: [
      'Temsilî titreşim kontrol simülasyonu',
      'Bir hareketi anlamak, doğayı anlamaktır.',
    ],
    narrationSegments: segs(
      { text: 'Basit harmonik hareket yalnızca fizik laboratuvarlarında karşımıza çıkmaz.' },
      { text: 'Köprüler, gökdelenler ve mühendislik yapıları da titreşimlere maruz kalabilir. Sarkaçlı sönümleyiciler ve amortisörler, rezonansın oluşturduğu istenmeyen salınımları azaltır.' },
      { text: 'Kısa bir özetle noktalayalım: Denge noktası net kuvvetin sıfır olduğu konum, genlik maksimum uzaklık, uzanım ise anlık yönlü uzaklıktır.' },
      { text: 'Periyot bir tam salınım süresi, frekans birim zamandaki salınım sayısıdır.' },
      { text: 'Yay sarkacı kütleye ve yay sabitine, basit sarkaç ise ip uzunluğuna ve yer çekimine bağlıdır.' },
      { text: 'Sönümlü harekette genlik zamanla azalır; rezonansta ise dış ve doğal frekans eşleşir. Bir hareketi anlamak, doğayı anlamaktır.' },
    ),
  }),
];

export const basitHarmonikHareketProject: PreviewLessonProject = {
  id: 'preview-basit-harmonik-hareket',
  slug: 'basit-harmonik-hareket',
  gradeLabel: '12. Sınıf',
  subjectLabel: 'Fizik',
  unitLabel: 'Basit Harmonik Hareket • 13. Hafta',
  topicTitle: 'Basit Harmonik Hareket',
  sourceRoute: '/12-sinif/fizik/basit-harmonik-hareket/basit-harmonik-hareket',
  outcomes: [
    'Basit harmonik hareketi salınım ve denge konumu üzerinden tanımlar.',
    'Genlik (r), uzanım (x), periyot (T) ve frekans (f) kavramlarını ilişkilendirir.',
    'Konum, hız, ivme ve geri çağırıcı kuvvet vektörlerini analiz eder.',
    'Basit harmonik hareketin düzgün çembersel hareketle ilişkisini kurar.',
    'Yay sarkacı ve basit sarkacın periyot bağıntılarını açıklar ve karşılaştırır.',
    'Sönümlü hareket ve rezonans olaylarını günlük yaşam ve mühendislikle ilişkilendirir.',
  ],
  chapters: basitHarmonikHareketChapters,
  scenes: basitHarmonikHareketScenes,
};
