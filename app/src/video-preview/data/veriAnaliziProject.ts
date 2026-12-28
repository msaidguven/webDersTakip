import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '8. Sınıf · Matematik';
const BG = 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)';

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
  return Math.max(10, Math.ceil(words / 2.15 + pauses + 1.5));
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
    accentColor: def.accentColor ?? '#2563EB',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const veriAnaliziChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-a-giris-ve-gruplar',
    title: 'A. Merak Uyandıran Açılış ve Veri Grupları',
    subtitle: 'Grafiklerin amacı ve çoklu veri grupları',
    sceneIds: ['data-analysis-opening', 'multiple-data-groups'],
  },
  {
    id: 'bolum-b-sutun-ve-cizgi',
    title: 'B. Sütun ve Çizgi Grafikleri',
    subtitle: 'Tanımlar, çoklu grafikler ve karşılaştırma',
    sceneIds: [
      'column-chart-definition',
      'line-chart-definition',
      'dual-triple-charts',
      'baby-weight-example',
      'baby-weight-solution',
      'column-line-comparison',
      'chart-selection',
    ],
  },
  {
    id: 'bolum-c-daire-grafigi',
    title: 'C. Daire Grafiği ve Merkez Açı',
    subtitle: 'Bütün-parça ilişkisi ve açı hesaplama',
    sceneIds: [
      'pie-chart-definition',
      'central-angle',
      'training-angle-example',
      'reading-angle-example',
    ],
  },
  {
    id: 'bolum-d-donusum-ve-kontrol',
    title: 'D. Grafikler Arası Dönüşüm ve Kontrol',
    subtitle: 'Dönüşümler, günlük yaşam ve kapanış soruları',
    sceneIds: [
      'chart-transformation',
      'daily-time-distribution',
      'chart-types-summary',
      'population-closing-question',
      'final-knowledge-check',
    ],
  },
];

export const veriAnaliziProject: PreviewLessonProject = {
  id: 'veri-analizi',
  slug: 'veri-analizi',
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'Veri İşleme',
  topicTitle: 'Veri Analizi',
  sourceRoute: '/8-sinif/matematik/veri-isleme/veri-analizi',
  outcomes: [
    'M.8.4.1.1 — En fazla üç veri grubuna ait çizgi ve sütun grafiklerini yorumlar.',
    'M.8.4.1.2 — Verileri sütun, daire veya çizgi grafiği ile gösterir ve bu gösterimler arasında uygun olan dönüşümleri yapar.',
  ],
  chapters: veriAnaliziChapters,
  scenes: [
    makeScene({
      id: 'data-analysis-opening',
      order: 1,
      title: 'Verilerin Gizli Hikâyesi',
      subtitle: 'Grafikler sayıların anlattığı hikâyeyi görünür kılar',
      learningObjective: 'Grafiklerin verileri anlamlandırmak ve karşılaştırmak için kullanıldığını fark etmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'merak-uyandirma',
      transition: 'fade',
      visualDescription:
        'Açık çalışma alanında üç sınıfa ait soru sayıları görünür; ardından koordinat eksenleri yükselir ve veriler grafik çubuklarına dönüşür.',
      visualElements: [
        { id: 'raw-numbers', label: 'Üç sınıfın soru sayıları', role: 'hero' },
        { id: 'axes-rise', label: 'Koordinat eksenleri', role: 'diagram' },
        { id: 'bars-reveal', label: 'Grafik sütunları', role: 'visualization' },
      ],
      animations: [
        {
          id: 'open-transform',
          target: 'raw-numbers',
          type: 'transform',
          startRatio: 0.45,
          endRatio: 0.95,
          description: 'Sayısal veriler koordinat eksenleri üzerinde görsel sütunlara dönüşür.',
        },
      ],
      onScreenTexts: ['Veriler bize ne anlatıyor?', 'Sayılar mı, grafikler mi?'],
      narrationSegments: segs(
        { text: 'Okulda üç farklı sınıfın bir ay boyunca çözdüğü soru sayılarını karşılaştırmak istiyoruz.' },
        { text: 'Sayıları yan yana yazmak yeterli mi?', pauseAfterSec: 1.5 },
        { text: 'Hangi sınıfın daha başarılı olduğunu bir bakışta anlayabilir miyiz?', pauseAfterSec: 1.5 },
        { text: 'İşte grafikler, sayıların bize anlatmak istediği hikâyeyi görünür hâle getirir.' }
      ),
    }),

    makeScene({
      id: 'multiple-data-groups',
      order: 2,
      title: 'Tek Grafikte Birden Fazla Grup',
      subtitle: 'İkili ve üçlü veri gruplarını aynı ölçekte karşılaştırma',
      learningObjective: 'İkili ve üçlü veri gruplarının aynı grafik üzerinde karşılaştırılabileceğini kavramak.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Tek veri grubundan başlayarak ikinci ve üçüncü sınıfa ait sütun grupları aynı koordinat eksenine sırayla eklenir.',
      visualElements: [
        { id: 'group-1', label: 'Birinci veri grubu', role: 'hero' },
        { id: 'group-2', label: 'İkinci veri grubu', role: 'comparison' },
        { id: 'group-3', label: 'Üçüncü veri grubu', role: 'comparison' },
      ],
      animations: [
        {
          id: 'add-groups',
          target: 'group-2',
          type: 'draw',
          startRatio: 0.25,
          endRatio: 0.85,
          description: 'İkinci ve üçüncü veri grupları aynı grafikte hizalanır.',
        },
      ],
      onScreenTexts: ['Tek grup', 'İkili veri grubu', 'Üçlü veri grubu'],
      narrationSegments: segs(
        { text: 'Bir araştırmada yalnızca bir grubun verilerini incelemek zorunda değiliz.' },
        { text: 'İki farklı sınıfın sonuçlarını aynı grafik üzerinde karşılaştırabiliriz.' },
        { text: 'Üç farklı sınıfın sonuçlarını da aynı grafik üzerinde inceleyebiliriz.' },
        { text: 'Böylece gruplar arasındaki farkları daha kolay görebiliriz.' }
      ),
    }),

    makeScene({
      id: 'column-chart-definition',
      order: 3,
      title: 'Sütun Grafiği Nasıl Çalışır?',
      subtitle: 'Kategorik verilerin sütun yükseklikleriyle karşılaştırılması',
      learningObjective: 'Sütun grafiğinin kategorik verilerin miktarlarını sütun yükseklikleriyle karşılaştırdığını öğrenmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Kitap türleri yatay eksende, sayılar dikey eksende yer alır; Hikâye (40), Bilim (25) ve Macera (35) sütunları sıfırdan yükselir.',
      visualElements: [
        { id: 'category-axes', label: 'Kitap türleri ekseni', role: 'diagram' },
        { id: 'bars', label: 'Sütun yükseklikleri', role: 'visualization' },
      ],
      animations: [
        {
          id: 'grow-bars',
          target: 'bars',
          type: 'draw',
          startRatio: 0.35,
          endRatio: 0.9,
          description: 'Sütunlar sıfırdan başlayarak 40, 25 ve 35 değerlerine yükselir.',
        },
      ],
      onScreenTexts: ['Sütun yüksekliği = Veri miktarı', 'Hikâye: 40', 'Bilim: 25', 'Macera: 35'],
      narrationSegments: segs(
        { text: 'Bir okul kütüphanesinde öğrencilerin en çok tercih ettiği kitap türlerini inceleyelim.' },
        { text: 'Hikâye, bilim ve macera kitaplarının sayıları birbirinden farklı olabilir.' },
        { text: 'Sütun grafiğinde her kategori için bir sütun çizilir.' },
        { text: 'Sütunun yüksekliği, o kategorideki veri miktarını gösterir.' },
        { text: 'Sütun ne kadar yüksekse değer de o kadar büyüktür.' }
      ),
    }),

    makeScene({
      id: 'line-chart-definition',
      order: 4,
      title: 'Değişimin İzini Sür',
      subtitle: 'Zamana bağlı artış ve azalışların çizgi grafiğiyle gösterimi',
      learningObjective: 'Çizgi grafiğinin zamana bağlı değişimi ve artış-azalış eğilimlerini gösterdiğini öğrenmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Dört haftalık soru sayıları (20, 30, 25, 40) koordinat noktaları olarak yerleşir ve soldan sağa çizgiyle birleşir.',
      visualElements: [
        { id: 'week-points', label: 'Haftalık veri noktaları', role: 'hero' },
        { id: 'trend-line', label: 'Bağlantı çizgileri', role: 'visualization' },
      ],
      animations: [
        {
          id: 'draw-line',
          target: 'trend-line',
          type: 'draw',
          startRatio: 0.5,
          endRatio: 0.92,
          description: 'Noktalar sırayla yerleşir ve bağlantı çizgisi soldan sağa çizilir.',
        },
      ],
      onScreenTexts: ['Çizgi grafiği', 'Artış ve azalış', 'Zaman içindeki değişim'],
      narrationSegments: segs(
        { text: 'Bir öğrencinin dört hafta boyunca çözdüğü soru sayısını takip ettiğimizi düşünelim.' },
        { text: 'İlk hafta 20, ikinci hafta 30 soru çözmüş olsun.' },
        { text: 'Üçüncü hafta 25, dördüncü hafta 40 soru çözmüş olsun.' },
        { text: 'Bu değerleri grafik üzerinde noktalarla gösteririz.' },
        { text: 'Sonra noktaları çizgilerle birleştiririz.' },
        { text: 'Böylece soru sayısının hangi haftalarda arttığını veya azaldığını kolayca görürüz.' }
      ),
    }),

    makeScene({
      id: 'dual-triple-charts',
      order: 5,
      title: 'Kaç Veri Grubunu Karşılaştırıyoruz?',
      subtitle: 'İkili ve üçlü sütun grafiklerinin oluşturulması',
      learningObjective: 'Veri grubu sayısına göre ikili veya üçlü grafiklerin nasıl oluşturulduğunu anlamak.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'arac-turleri',
      transition: 'crossfade',
      visualDescription:
        'Önce iki yılı karşılaştıran ikili sütun grafiği, ardından üç ülkeyi karşılaştıran üçlü sütun grafiği oluşturulur.',
      visualElements: [
        { id: 'dual-chart', label: 'İkili sütun grafiği', role: 'comparison' },
        { id: 'triple-chart', label: 'Üçlü sütun grafiği', role: 'comparison' },
      ],
      animations: [
        {
          id: 'group-switch',
          target: 'triple-chart',
          type: 'transform',
          startRatio: 0.45,
          endRatio: 0.9,
          description: 'İkili grafikten üçlü sütun grafiğine geçiş yapılır.',
        },
      ],
      onScreenTexts: ['İkili = 2 veri grubu', 'Üçlü = 3 veri grubu'],
      narrationSegments: segs(
        { text: 'Bir müzenin iki farklı yıldaki ziyaretçi sayılarını karşılaştırdığımızı düşünelim.' },
        { text: 'Her yıl için iki ayrı sütun kullanırız.' },
        { text: 'Buna ikili sütun grafiği denir.' },
        { text: 'Üç farklı ülkeye gönderilen çalışan sayılarını karşılaştırırsak her kategori için üç sütun kullanırız.' },
        { text: 'Bu da üçlü sütun grafiğidir.' },
        { text: 'Önemli olan karşılaştırdığımız veri grubu sayısıdır.' }
      ),
    }),

    makeScene({
      id: 'baby-weight-example',
      order: 6,
      title: 'Kim Daha Fazla Kilo Aldı?',
      subtitle: 'Çizgi grafiğinde değişim miktarını yorumlama',
      learningObjective: 'Çizgi grafiğindeki değişim miktarını yorumlayabilmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'uygulamali-karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'Cemre (3200 g → 5600 g) ve Buğra (4000 g → 4800 g) bebeklerinin başlangıç ve 3. ay kütleleri çizgi grafiğinde gösterilir.',
      visualElements: [
        { id: 'cemre-line', label: 'Cemre çizgisi', role: 'hero' },
        { id: 'bugra-line', label: 'Buğra çizgisi', role: 'comparison' },
      ],
      animations: [
        {
          id: 'plot-babies',
          target: 'cemre-line',
          type: 'draw',
          startRatio: 0.15,
          endRatio: 0.75,
          description: 'İki bebeğin kütle çizgileri başlangıçtan bitişe uzanır.',
        },
      ],
      onScreenTexts: ['Cemre: 3200 g → 5600 g', 'Buğra: 4000 g → 4800 g'],
      narrationSegments: segs(
        { text: 'Aynı gün doğan üç bebeğin kütle değişimini inceleyelim.' },
        { text: 'Cemre bebeğin kütlesi başlangıçta 3200 gram, üç ay sonra 5600 gramdır.' },
        { text: 'Buğra bebeğin kütlesi ise 4000 gramdan 4800 grama çıkmıştır.' },
        { text: 'Peki, üç aylık sürede hangi bebek daha fazla kilo almıştır?', pauseAfterSec: 2 },
        { text: 'Bunu anlamak için başlangıç ve bitiş değerleri arasındaki farka bakmalıyız.' }
      ),
    }),

    makeScene({
      id: 'baby-weight-solution',
      order: 7,
      title: 'Değişim Miktarını Hesaplayalım',
      subtitle: 'Fark alma işlemiyle artış miktarlarını karşılaştırma',
      learningObjective: 'İki veri arasındaki değişimi çıkarma işlemiyle hesaplamak ve sonuçları karşılaştırmak.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Cemre için 5600 - 3200 = 2400 g ve Buğra için 4800 - 4000 = 800 g işlemleri adım adım hesaplanır ve karşılaştırılır.',
      visualElements: [
        { id: 'cemre-calc', label: 'Cemre hesaplaması', role: 'process' },
        { id: 'bugra-calc', label: 'Buğra hesaplaması', role: 'process' },
        { id: 'result-compare', label: 'Sonuç karşılaştırması', role: 'output' },
      ],
      animations: [
        {
          id: 'step-subtraction',
          target: 'cemre-calc',
          type: 'reveal',
          startRatio: 0.15,
          endRatio: 0.9,
          description: 'Çıkarma işlemleri sırayla tamamlanır ve 2400 > 800 vurgulanır.',
        },
      ],
      onScreenTexts: ['5600 − 3200 = 2400 g', '4800 − 4000 = 800 g', '2400 > 800', 'Cevap: Cemre'],
      narrationSegments: segs(
        { text: 'Önce Cemre bebeğin aldığı kiloyu hesaplayalım.' },
        { text: "5600'den 3200'ü çıkarırsak 2400 gram buluruz." },
        { text: 'Şimdi Buğra bebeğe bakalım.' },
        { text: "4800'den 4000'i çıkarınca 800 gram elde ederiz." },
        { text: '2400 gram, 800 gramdan büyüktür.' },
        { text: "Daha fazla kilo alan bebek Cemre'dir." }
      ),
    }),

    makeScene({
      id: 'column-line-comparison',
      order: 8,
      title: 'Hangi Grafik Daha Uygun?',
      subtitle: 'Sütun ve çizgi grafiklerinin kullanım amaçları',
      learningObjective: 'Sütun ve çizgi grafiklerinin kullanım amaçlarını ayırt etmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'Sol tarafta kategorik kitap sayıları sütun grafiğine, sağ tarafta haftalık soru sayıları çizgi grafiğine dönüşür.',
      visualElements: [
        { id: 'col-side', label: 'Sütun grafiği alanı', role: 'comparison' },
        { id: 'line-side', label: 'Çizgi grafiği alanı', role: 'comparison' },
      ],
      animations: [
        {
          id: 'split-compare',
          target: 'col-side',
          type: 'compare',
          startRatio: 0.2,
          endRatio: 0.9,
          description: 'Sol tarafta sütunlar yükselir, sağ tarafta çizgi çizilir.',
        },
      ],
      onScreenTexts: ['Sütun: Kategoriler', 'Çizgi: Zaman', 'Veri türüne uygun grafik seç!'],
      narrationSegments: segs(
        { text: 'Sütun ve çizgi grafikleri birbirine benzeyebilir ama kullanım amaçları farklıdır.' },
        { text: 'Sütun grafiği, birbirinden bağımsız kategorilerin miktarlarını karşılaştırır.' },
        { text: 'Çizgi grafiği ise özellikle zaman içindeki sürekli değişimi gösterir.' },
        { text: 'Kategoriler arasında miktar karşılaştırması yapıyorsak sütun grafiğini tercih ederiz.' },
        { text: 'Zamana bağlı değişimi izliyorsak çizgi grafiğini tercih ederiz.' }
      ),
    }),

    makeScene({
      id: 'chart-selection',
      order: 9,
      title: 'Veriye Uygun Grafik Hangisi?',
      subtitle: 'Üç araştırma sorusunu doğru grafik türüyle eşleştirme',
      learningObjective: 'Sütun, çizgi ve daire grafiklerinin hangi durumlarda kullanılacağını belirlemek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'karar-verme',
      transition: 'crossfade',
      visualDescription:
        'Üç araştırma sorusu sırayla kendi uygun grafik geometrisine (sütun, çizgi, daire) dönüşür.',
      visualElements: [
        { id: 'q-column', label: 'Sevilen dersler → Sütun', role: 'example' },
        { id: 'q-line', label: 'Aylık kitap → Çizgi', role: 'example' },
        { id: 'q-pie', label: 'Süre dağılımı → Daire', role: 'example' },
      ],
      animations: [
        {
          id: 'morph-choices',
          target: 'q-column',
          type: 'transform',
          startRatio: 0.15,
          endRatio: 0.92,
          description: 'Her araştırma durumu kendi grafik türüne dönüşür.',
        },
      ],
      onScreenTexts: ['Sütun = Miktar karşılaştırması', 'Çizgi = Zamana bağlı değişim', 'Daire = Oransal dağılım'],
      narrationSegments: segs(
        { text: 'Bir sınıftaki öğrencilerin sevdiği dersleri karşılaştırmak istiyorsak sütun grafiği kullanabiliriz.' },
        { text: 'Bir öğrencinin aylara göre okuduğu kitap sayısındaki değişimi incelemek istiyorsak çizgi grafiği uygundur.' },
        { text: 'Toplam çalışma süresinin derslere nasıl dağıldığını göstermek istiyorsak daire grafiğini tercih ederiz.' },
        { text: 'Her grafiğin farklı bir amacı vardır.' }
      ),
    }),

    makeScene({
      id: 'pie-chart-definition',
      order: 10,
      title: 'Bir Bütünün Parçaları',
      subtitle: 'Daire grafiğinde 360 derecelik oransal dağılım',
      learningObjective: 'Daire grafiğinin bütünün oransal dağılımını gösterdiğini anlamak.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      visualDescription:
        'Tam bir daire 360° olarak vurgulanır, ardından merkezden çıkan ışınlarla farklı büyüklükte dilimlere ayrılır.',
      visualElements: [
        { id: 'full-circle', label: '360° tam daire', role: 'hero' },
        { id: 'pie-slices', label: 'Oransal dilimler', role: 'visualization' },
      ],
      animations: [
        {
          id: 'divide-circle',
          target: 'pie-slices',
          type: 'transform',
          startRatio: 0.25,
          endRatio: 0.9,
          description: 'Radyal çizgiler daireyi büyük ve küçük dilimlere böler.',
        },
      ],
      onScreenTexts: ['Tam daire = 360°', 'Dilimler = Oransal paylar'],
      narrationSegments: segs(
        { text: 'Bir daireyi tam bir bütün olarak düşünelim.' },
        { text: 'Bu bütünün tamamı 360 derecedir.' },
        { text: 'Her parça, toplam miktar içerisindeki payına göre bir açı kaplar.' },
        { text: 'Büyük miktarlar daha büyük açılarla gösterilir.' },
        { text: 'Böylece bir bütünün nasıl paylaşıldığını kolayca anlayabiliriz.' }
      ),
    }),

    makeScene({
      id: 'central-angle',
      order: 11,
      title: 'Merkez Açıyı Bulalım',
      subtitle: 'Oran ve 360° çarpımıyla merkez açı formülü',
      learningObjective: 'Bir veri miktarının daire grafiğindeki merkez açısını hesaplayan formülü öğrenmek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'sistem-mantigi',
      transition: 'crossfade',
      visualDescription:
        'Daire merkezinden çıkan iki ışın arasında açı yayı genişlerken merkez açı formülü adım adım oluşturulur.',
      visualElements: [
        { id: 'angle-arc', label: 'Merkez açı yayı', role: 'diagram' },
        { id: 'angle-formula', label: 'Merkez açı formülü', role: 'hero' },
      ],
      animations: [
        {
          id: 'open-angle',
          target: 'angle-arc',
          type: 'draw',
          startRatio: 0.15,
          endRatio: 0.85,
          description: 'Merkez açı yayı dinamik olarak açılır ve formül parçaları yerleşir.',
        },
      ],
      onScreenTexts: ['Merkez Açı = (Veri Miktarı / Toplam Miktar) × 360°'],
      narrationSegments: segs(
        { text: 'Daire grafiğinde bir parçanın ne kadar yer kapladığını merkez açı belirler.' },
        { text: 'Önce parçanın toplam içindeki payını buluruz.' },
        { text: 'Sonra bu oranı 360 dereceyle çarparız.' },
        { text: 'Merkez açı, veri miktarının toplam miktara oranının 360 dereceyle çarpılmasıyla bulunur.' }
      ),
    }),

    makeScene({
      id: 'training-angle-example',
      order: 12,
      title: '18 Saatin 4 Saati Kaç Derece?',
      subtitle: 'Merkez açı formülünün adım adım uygulanması',
      learningObjective: 'Merkez açı formülünü gerçek bir veri üzerinde uygulamak.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        '18 saatlik tam daire üzerinde 4 saatlik pay vurgulanır; 4/18 × 360° = 80° hesaplanarak dilim 80° açılır.',
      visualElements: [
        { id: 'training-pie', label: '18 saatlik daire', role: 'visualization' },
        { id: 'training-calc', label: '4/18 × 360° = 80°', role: 'process' },
      ],
      animations: [
        {
          id: 'open-80-deg',
          target: 'training-pie',
          type: 'transform',
          startRatio: 0.55,
          endRatio: 0.92,
          description: 'Daire dilimi 80 derecelik merkez açıya kadar açılır.',
        },
      ],
      onScreenTexts: ['Toplam: 18 saat', 'Veri: 4 saat', 'Merkez açı: 80°'],
      narrationSegments: segs(
        { text: 'Bir öğrencinin toplam 18 saatlik antrenman süresi olduğunu düşünelim.' },
        { text: 'Bunun 4 saati belirli bir antrenmana ayrılmış olsun.' },
        { text: 'Bu 4 saatin daire grafiğinde kaç dereceyle gösterileceğini bulalım.', pauseAfterSec: 1.5 },
        { text: 'Dört saati toplam 18 saate böleriz.' },
        { text: 'Sonucu 360 dereceyle çarparız.' },
        { text: 'Böylece merkez açının 80 derece olduğunu buluruz.' }
      ),
    }),

    makeScene({
      id: 'reading-angle-example',
      order: 13,
      title: '400 Sayfa Kaç Derece?',
      subtitle: 'Kesir sadeleştirmesi ile merkez açı hesaplama',
      learningObjective: 'Merkez açı hesaplamasını kesir sadeleştirmesiyle gerçekleştirmek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '1000 sayfalık bütünde 400 sayfa, 400/1000 kesrinin 2/5’e sadeleştirilmesi ve 2/5 × 360° = 144° diliminin oluşumu.',
      visualElements: [
        { id: 'simplify-step', label: '400/1000 → 2/5 sadeleştirme', role: 'process' },
        { id: 'reading-pie', label: '144° daire dilimi', role: 'visualization' },
      ],
      animations: [
        {
          id: 'simplify-and-slice',
          target: 'reading-pie',
          type: 'transform',
          startRatio: 0.45,
          endRatio: 0.92,
          description: 'Kesir sadeleşir ve 144 derecelik dilim açılır.',
        },
      ],
      onScreenTexts: ['400 / 1000 = 2 / 5', '2 / 5 × 360° = 144°'],
      narrationSegments: segs(
        { text: 'Bir öğrenci beş haftada toplam bin sayfa kitap okumuş olsun.' },
        { text: 'Üçüncü haftada ise dört yüz sayfa okumuş.' },
        { text: 'Bu haftanın daire grafiğinde kaç derecelik bir açıyla gösterileceğini bulalım.', pauseAfterSec: 1.5 },
        { text: 'Önce dört yüzü bin sayfaya böleriz.' },
        { text: 'Bu oranı sadeleştirerek beşte iki elde ederiz.' },
        { text: 'Beşte iki ile 360 dereceyi çarptığımızda 144 derece sonucuna ulaşırız.' }
      ),
    }),

    makeScene({
      id: 'chart-transformation',
      order: 14,
      title: 'Aynı Veri, Farklı Grafik',
      subtitle: 'Sütun grafiği ile daire grafiği arasındaki dönüşüm',
      learningObjective: 'Aynı veri kümesinin amaca uygun biçimde farklı grafik türleriyle gösterilebileceğini öğrenmek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'uygulamali-karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'Ders (4 sa), Kitap (2 sa), Spor (2 sa) sütun grafiğinin toplamı 8 saat olarak bulunur ve 180°, 90°, 90° daire dilimlerine dönüşür.',
      visualElements: [
        { id: 'source-bars', label: 'Sütun grafiği (4, 2, 2)', role: 'input' },
        { id: 'target-pie', label: 'Daire grafiği (180°, 90°, 90°)', role: 'output' },
      ],
      animations: [
        {
          id: 'bars-to-pie',
          target: 'target-pie',
          type: 'transform',
          startRatio: 0.35,
          endRatio: 0.9,
          description: 'Sütun değerleri toplanıp oransal daire dilimlerine dönüşür.',
        },
      ],
      onScreenTexts: ['4 + 2 + 2 = 8 saat', '180° + 90° + 90° = 360°'],
      narrationSegments: segs(
        { text: 'Aynı verileri farklı grafik türlerinde gösterebiliriz.' },
        { text: 'Ancak her grafik farklı bir bilgiyi öne çıkarır.' },
        { text: 'Sütun grafiğindeki değerleri topladığımızda bütünün miktarını buluruz.' },
        { text: 'Her değerin toplam içindeki oranını 360 dereceyle çarparak daire grafiğinin merkez açısını hesaplarız.' },
        { text: 'Daire grafiğinde verilen açı veya yüzde değerlerinden de gerçek miktarlara ulaşabiliriz.' },
        { text: 'Önemli olan verileri doğru oranla dönüştürmektir.' }
      ),
    }),

    makeScene({
      id: 'daily-time-distribution',
      order: 15,
      title: 'Bir Günümüz Nasıl Dağılıyor?',
      subtitle: '24 saatlik örnek zaman dağılımının daire grafiği',
      learningObjective: 'Bir bütünün parçalarının dağılımını göstermek için daire grafiğinin uygunluğunu belirlemek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'derinlestirme',
      transition: 'crossfade',
      visualDescription:
        '24 saatlik tam daire; Uyku (8 sa / 120°), Ders (6 sa / 90°), Oyun (5 sa / 75°) ve Diğer (5 sa / 75°) dilimlerine ayrılır.',
      visualElements: [
        { id: 'day-circle', label: '24 saatlik daire grafiği', role: 'visualization' },
      ],
      animations: [
        {
          id: 'build-day-pie',
          target: 'day-circle',
          type: 'draw',
          startRatio: 0.1,
          endRatio: 0.9,
          description: 'Dört etkinlik dilimi saat ve açı değerleriyle sırayla açılır.',
        },
      ],
      onScreenTexts: ['Bir gün = 24 saat', 'Bütünün parçaları = Daire grafiği'],
      narrationSegments: segs(
        { text: 'Bir gün boyunca uyku, ders çalışma, oyun ve yemek gibi etkinliklere zaman ayırıyoruz.' },
        { text: 'Bu sürelerin toplamı 24 saati oluşturur.' },
        { text: 'Her etkinliğin bir günün tamamındaki payını göstermek istiyorsak daire grafiği kullanmak uygundur.' },
        { text: 'Çünkü daire grafiği bütünün parçalar arasındaki dağılımını gösterir.' }
      ),
    }),

    makeScene({
      id: 'chart-types-summary',
      order: 16,
      title: 'Üç Grafik, Üç Farklı Amaç',
      subtitle: 'Sütun, çizgi ve daire grafiklerinin sentez özeti',
      learningObjective: 'Sütun, çizgi ve daire grafiklerinin kullanım amaçlarını sentezlemek.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'butuncul-ozet',
      transition: 'slide-left',
      visualDescription:
        'Üç grafik türü kendi canlı mikro animasyonlarıyla (yükselen sütun, çizilen trend, dilimlenen daire) aynı ekranda özetlenir.',
      visualElements: [
        { id: 'sum-col', label: 'Sütun: Karşılaştır', role: 'visualization' },
        { id: 'sum-line', label: 'Çizgi: Değişimi izle', role: 'visualization' },
        { id: 'sum-pie', label: 'Daire: Dağılımı gör', role: 'visualization' },
      ],
      animations: [
        {
          id: 'summary-animate',
          target: 'sum-col',
          type: 'draw',
          startRatio: 0.1,
          endRatio: 0.9,
          description: 'Üç grafik sırayla hareketlenir ve dönüşüm ilişkisi vurgulanır.',
        },
      ],
      onScreenTexts: ['Sütun: Karşılaştır', 'Çizgi: Değişimi izle', 'Daire: Dağılımı gör'],
      narrationSegments: segs(
        { text: 'Sütun grafiği bağımsız verilerin miktarlarını karşılaştırır.' },
        { text: 'Çizgi grafiği zaman içindeki artış ve azalışları gösterir.' },
        { text: 'Daire grafiği bir bütünün parçalarının oransal dağılımını anlatır.' },
        { text: 'İki veya üç veri grubunu aynı grafik üzerinde karşılaştırabiliriz.' },
        { text: 'Grafikler arasında dönüşüm yaparken toplam miktarı ve doğru oranı dikkate almalıyız.' }
      ),
    }),

    makeScene({
      id: 'population-closing-question',
      order: 17,
      title: 'Ülke Nüfusu Nasıl Değişiyor?',
      subtitle: 'Zamana bağlı değişim için doğru grafik seçimi',
      learningObjective: 'Zamana bağlı değişim ile bütün içindeki dağılımı ayırt ederek uygun grafik türünü seçmek.',
      curriculumOutcome: 'M.8.4.1.1',
      phase: 'degerlendirme',
      transition: 'crossfade',
      visualDescription:
        'Yıllara göre zaman ekseni ve iki grafik seçeneği (Çizgi vs Daire); 3 saniyelik düşünme süresinin ardından çizgi grafiği vurgulanır.',
      visualElements: [
        { id: 'pop-choices', label: 'Çizgi vs Daire seçenekleri', role: 'comparison' },
        { id: 'pop-answer', label: 'Çizgi grafiği vurgusu', role: 'output' },
      ],
      animations: [
        {
          id: 'pop-reveal',
          target: 'pop-answer',
          type: 'highlight',
          startRatio: 0.6,
          endRatio: 0.95,
          description: 'Düşünme süresi sonrası şematik artış eğrisi ve çizgi grafiği vurgulanır.',
        },
      ],
      onScreenTexts: ['Yıllara göre nüfus değişimi', 'Hangi grafik?', 'Cevap: Çizgi grafiği'],
      narrationSegments: segs(
        { text: 'Bir ülkenin yıllara göre nüfus artışını incelemek istiyoruz.' },
        { text: 'Sence çizgi grafiği mi, daire grafiği mi daha etkili olur?', pauseAfterSec: 3 },
        { text: 'Burada yıllar boyunca meydana gelen değişimi takip ediyoruz.' },
        { text: 'Bu nedenle çizgi grafiği daha uygun bir seçimdir.' },
        { text: 'Çünkü çizgi grafiği zaman içindeki artış ve azalış eğilimini gösterir.' }
      ),
    }),

    makeScene({
      id: 'final-knowledge-check',
      order: 18,
      title: 'Öğrendiklerini Kontrol Et',
      subtitle: 'Üç kontrol sorusuyla genel sentez',
      learningObjective: 'Grafik türlerini seçmek, grafik yorumlamak ve merkez açı hesaplamak.',
      curriculumOutcome: 'M.8.4.1.2',
      phase: 'kapanis',
      transition: 'fade',
      visualDescription:
        'Üç kontrol sorusu sırayla gelir; her sorunun düşünme süresi bittikten sonra cevabı ve ilgili grafik geometrisi açılır.',
      visualElements: [
        { id: 'q1-check', label: 'Soru 1: Zamana bağlı değişim', role: 'hero' },
        { id: 'q2-check', label: 'Soru 2: Bütünün dağılımı', role: 'hero' },
        { id: 'q3-check', label: 'Soru 3: 200/600 × 360° = 120°', role: 'hero' },
      ],
      animations: [
        {
          id: 'quiz-flow',
          target: 'q1-check',
          type: 'reveal',
          startRatio: 0.1,
          endRatio: 0.95,
          description: 'Her soru düşünme süresinden sonra grafik eşleşmesiyle cevaplanır.',
        },
      ],
      onScreenTexts: ['Çizgi = Zaman', 'Daire = Oran', 'Sütun = Miktar', '200 / 600 × 360° = 120°'],
      narrationSegments: segs(
        { text: 'Artık grafiklerin dilini okuyabiliyoruz.' },
        { text: 'Birinci soru: Zamana bağlı değişimi hangi grafik gösterir?', pauseAfterSec: 2 },
        { text: 'Cevap çizgi grafiğidir.' },
        { text: 'İkinci soru: Bir bütünün parçalarının dağılımını hangi grafik gösterir?', pauseAfterSec: 2 },
        { text: 'Cevap daire grafiğidir.' },
        { text: 'Üçüncü soru: Toplam 600 sayfanın 200 sayfası için kaç derecelik açı gerekir?', pauseAfterSec: 2 },
        { text: 'İki yüzü altı yüze böler ve 360 dereceyle çarparız.' },
        { text: 'Sonuç 120 derecedir.' },
        { text: 'Doğru grafik seçimi veriyi doğru yorumlamanın ilk adımıdır.' }
      ),
    }),
  ],
};
