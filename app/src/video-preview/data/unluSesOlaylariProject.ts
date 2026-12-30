import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '6. Sınıf · Türkçe';
const BG = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)';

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
  return Math.max(10, Math.ceil(words / 2.05 + pauses + 1.5));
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
    accentColor: def.accentColor ?? '#0284C7',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const unluSesOlaylariChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-unlu-dusmesi',
    title: 'Ünlü Düşmesi',
    subtitle: 'İkinci hecedeki dar ünlünün düşmesi, yazım ve ikilemeler',
    sceneIds: ['unlu-ses-01', 'unlu-ses-02', 'unlu-ses-03', 'unlu-ses-04'],
  },
  {
    id: 'bolum-2-unlu-daralmasi',
    title: 'Ünlü Daralması',
    subtitle: 'Geniş ünlünün daralması, -yor istisnası ve demek/yemek',
    sceneIds: ['unlu-ses-05', 'unlu-ses-06', 'unlu-ses-07'],
  },
  {
    id: 'bolum-3-unlu-turemesi',
    title: 'Ünlü Türemesi',
    subtitle: 'Küçültme ekinde yeni ünlü ve ünsüz düşmesi ayrımı',
    sceneIds: ['unlu-ses-08', 'unlu-ses-09'],
  },
  {
    id: 'bolum-4-karsilastirma-ve-sorular',
    title: 'Karşılaştırma, Sorular ve Özet',
    subtitle: 'Üç ses olayının ayrımı, kontrol soruları ve kapanış',
    sceneIds: ['unlu-ses-10', 'unlu-ses-11', 'unlu-ses-12', 'unlu-ses-13', 'unlu-ses-14'],
  },
];

const scenes: PreviewSceneDefinition[] = [
  // SAHNE 01
  makeScene({
    id: 'unlu-ses-01',
    order: 1,
    title: 'Kelimelerin Gizemli Değişimi',
    subtitle: 'Bir harf kaybolursa ne olur?',
    learningObjective:
      'Öğrencinin kelimelerde ek alırken ses değişimleri olabileceğini fark etmesi.',
    curriculumOutcome: 'T.6.3.12 / Ses Olayları',
    phase: 'merak-uyandirma',
    transition: 'zoom-through',
    visualDescription:
      'AKIL kelimesine +IMIZ eki yaklaşır; ortadaki I harfi kırmızıya dönüp küçülerek kaybolur ve harfler AKLIMIZ olarak birleşir.',
    visualElements: [
      { id: 'word-akil', label: 'AKIL Kelimesi', role: 'hero' },
      { id: 'suffix-imiz', label: '+ IMIZ Eki', role: 'input' },
      { id: 'word-aklimiz', label: 'AKLIMIZ Sonucu', role: 'output' },
    ],
    animations: [
      {
        id: 'suffix-approach',
        target: 'suffix-imiz',
        type: 'move',
        startRatio: 0.18,
        endRatio: 0.42,
        description: '+IMIZ eki AKIL kelimesine yaklaşır.',
      },
      {
        id: 'vowel-drop-intro',
        target: 'word-aklimiz',
        type: 'transform',
        startRatio: 0.42,
        endRatio: 0.72,
        description: 'I harfi kırmızı renkte küçülerek kaybolur ve AKLIMIZ oluşur.',
      },
    ],
    onScreenTexts: ['Bir harf kaybolursa ne olur?'],
    narrationSegments: segs(
      { text: 'Bir kelimenin sonuna ek geldiğinde içindeki harfler her zaman aynı kalır mı?', pauseAfterSec: 0.3 },
      { text: 'Bakın, akıl kelimesine bir ek getirdiğimizde kelimenin içindeki bir ses kayboldu.', pauseAfterSec: 0.25 },
      { text: 'Akıl kelimesi aklımız oldu. Peki, bir harf neden kayboldu?', pauseAfterSec: 0.25 },
      { text: 'Türkçede buna ünlü düşmesi diyoruz. Şimdi bu ses değişimlerinin nasıl gerçekleştiğini birlikte keşfedelim.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 02
  makeScene({
    id: 'unlu-ses-02',
    order: 2,
    title: 'Kaybolan Ünlü Harf',
    subtitle: 'İkinci hecedeki dar ünlü kaybolur',
    learningObjective:
      'İki heceli bazı sözcüklerin ünlüyle başlayan ek aldığında son hecedeki dar ünlünün düşmesini öğrenmek.',
    curriculumOutcome: 'Ünlü Düşmesi',
    phase: 'kavram-ogretimi',
    transition: 'masked-reveal',
    visualDescription:
      'AKIL hecelerine ayrılır (A | KIL), +IMIZ eki gelince I harfi düşerek AKLIMIZ olur; ardından BURUN, ALIN ve GÖNÜL örnekleri sırayla dönüşür.',
    visualElements: [
      { id: 'akil-syllables', label: 'A | KIL + IMIZ → AKLIMIZ', role: 'hero' },
      { id: 'ex-burun', label: 'BURUN + UNU → BURNUNU', role: 'example' },
      { id: 'ex-alin', label: 'ALIN + INDAN → ALNINDAN', role: 'example' },
      { id: 'ex-gonul', label: 'GÖNÜL + ÜMCE → GÖNLÜMCE', role: 'example' },
    ],
    animations: [
      {
        id: 'akil-drop',
        target: 'akil-syllables',
        type: 'transform',
        startRatio: 0.16,
        endRatio: 0.38,
        description: 'A | KIL heceleri ayrılır, I düşer ve AKLIMIZ oluşur.',
      },
      {
        id: 'examples-seq',
        target: 'ex-burun',
        type: 'reveal',
        startRatio: 0.42,
        endRatio: 0.95,
        description: 'Burun, alın ve gönül örnekleri sırayla dönüşür.',
      },
    ],
    onScreenTexts: ['İkinci hecedeki dar ünlü kaybolur.'],
    narrationSegments: segs(
      { text: 'Ünlü düşmesinde bazı iki heceli kelimelere ünlüyle başlayan bir ek geldiğinde son hecedeki dar ünlü kaybolur.', pauseAfterSec: 0.25 },
      { text: 'Akıl kelimesine ımız eki geldiğinde ikinci hecedeki ı sesi düşer ve aklımız kelimesi oluşur.', pauseAfterSec: 0.25 },
      { text: 'Burun kelimesine ek geldiğinde ikinci hecedeki u sesi kaybolur ve burnunu kelimesi oluşur.', pauseAfterSec: 0.2 },
      { text: 'Alın kelimesine ek geldiğinde ı sesi düşer ve alnından kelimesi oluşur.', pauseAfterSec: 0.2 },
      { text: 'Gönül kelimesi de ek aldığında ü sesi düşerek gönlümce biçimine dönüşür.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 03
  makeScene({
    id: 'unlu-ses-03',
    order: 3,
    title: 'Kelimeyi Doğru Yazalım',
    subtitle: 'Gönlümce doğru yazımdır',
    learningObjective: 'Ünlü düşmesinin doğru yazım üzerindeki etkisini kavramak.',
    curriculumOutcome: 'Ünlü Düşmesinde Yazım',
    phase: 'yanilgi-giderme',
    transition: 'scale-morph',
    visualDescription:
      'GÖNÜLÜMCE hatalı yazımında fazla Ü harfi kırmızıyla işaretlenip çıkarılır ve harfler hizalanarak GÖNLÜMCE doğru yazımı parlar.',
    visualElements: [
      { id: 'wrong-gonulumce', label: 'GÖNÜLÜMCE ❌', role: 'warning' },
      { id: 'right-gonlumce', label: 'GÖNLÜMCE ✓', role: 'output' },
    ],
    animations: [
      {
        id: 'extract-extra-u',
        target: 'wrong-gonulumce',
        type: 'transform',
        startRatio: 0.25,
        endRatio: 0.68,
        description: 'Gereksiz Ü harfi kırmızıyla çıkarılır, doğru yazım hizalanır.',
      },
    ],
    onScreenTexts: ['Gönlümce doğru yazımdır.'],
    narrationSegments: segs(
      { text: 'Şimdi doğru yazımı bulalım. Gönül kelimesine ek geldiğinde ünlü düşmesi gerçekleşir.', pauseAfterSec: 0.25 },
      { text: 'Bu nedenle gönülümce değil, gönlümce yazarız.', pauseAfterSec: 0.25 },
      { text: 'Dikkat et! Düşen ünlüyü yazmaya devam edersen kelimenin yazımı yanlış olur.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 04
  makeScene({
    id: 'unlu-ses-04',
    order: 4,
    title: 'İkilemelerde Kural Değişiyor',
    subtitle: 'İkilemelerde ünlü düşmesi olmaz',
    learningObjective: 'İkilemelerde ünlü düşmesi gerçekleşmediğini öğretmek.',
    curriculumOutcome: 'İkilemeler İstisnası',
    phase: 'karsilastirma',
    transition: 'camera-pan',
    visualDescription:
      'OMUZ + OMUZA kelimeleri birbirine yaklaşır ancak U harfi kalkanla korunur; ardından OMUZ OMZA yanlış yazımı gösterilir.',
    visualElements: [
      { id: 'omuz-omuza', label: 'OMUZ OMUZA ✓', role: 'hero' },
      { id: 'omuz-omza', label: 'OMUZ OMZA ❌', role: 'warning' },
    ],
    animations: [
      {
        id: 'protect-u',
        target: 'omuz-omuza',
        type: 'highlight',
        startRatio: 0.25,
        endRatio: 0.65,
        description: 'Omuz omuza ifadesindeki U harfi korunur.',
      },
    ],
    onScreenTexts: ['İkilemelerde ünlü düşmesi olmaz.'],
    narrationSegments: segs(
      { text: 'Ünlü düşmesiyle ilgili önemli bir istisna var. İkilemelerde ünlü düşmesi gerçekleşmez.', pauseAfterSec: 0.25 },
      { text: 'Örneğin omuz omuza ifadesine bakalım. Omuz kelimesindeki u harfi korunur.', pauseAfterSec: 0.25 },
      { text: 'Omuz omza yazımı ise yanlıştır. İkilemelerde kelimelerin doğru biçimlerini korumalıyız.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 05
  makeScene({
    id: 'unlu-ses-05',
    order: 5,
    title: 'Geniş Ünlüler Daralıyor',
    subtitle: 'Geniş ünlü → Dar ünlü',
    learningObjective:
      'Sonu a veya e geniş ünlüsüyle biten fiillere -yor eki geldiğinde ünlü daralmasını öğrenmek.',
    curriculumOutcome: 'Ünlü Daralması',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'İZLE kelimesinin sonundaki E harfi +YOR ekiyle mor İ harfine daralır; ardından ARA → ARIYOR, İSTE → İSTİYOR, BEKLE → BEKLİYOR dönüşümleri sırayla oynar.',
    visualElements: [
      { id: 'izle-transform', label: 'İZLE + YOR → İZLİYOR', role: 'hero' },
      { id: 'daralma-examples', label: 'ARA / İSTE / BEKLE', role: 'example' },
    ],
    animations: [
      {
        id: 'narrow-e-to-i',
        target: 'izle-transform',
        type: 'transform',
        startRatio: 0.25,
        endRatio: 0.55,
        description: 'E harfi daralarak mor İ harfine dönüşür.',
      },
    ],
    onScreenTexts: ['Geniş ünlü → Dar ünlü'],
    narrationSegments: segs(
      { text: 'Şimdi başka bir ses olayına geçiyoruz. Ünlü daralması!', pauseAfterSec: 0.2 },
      { text: 'Sonu a veya e geniş ünlüsüyle biten bazı fiillere yor eki geldiğinde geniş ünlü daralarak ı, i, u veya ü seslerinden birine dönüşür.', pauseAfterSec: 0.25 },
      { text: 'İzle kelimesine yor eki geldiğinde e sesi i sesine dönüşür ve izliyor kelimesini elde ederiz.', pauseAfterSec: 0.25 },
      { text: 'Ara kelimesine yor eki geldiğinde a sesi ı sesine dönüşür ve arıyor kelimesi oluşur.', pauseAfterSec: 0.2 },
      { text: 'İste kelimesine yor eki geldiğinde e sesi i sesine dönüşür.', pauseAfterSec: 0.2 },
      { text: 'Bekle kelimesinde de e sesi daralarak i sesine dönüşür.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 06
  makeScene({
    id: 'unlu-ses-06',
    order: 6,
    title: 'Her -yor Daralma Oluşturmaz',
    subtitle: 'Kökün son harfine dikkat et!',
    learningObjective:
      'Kökü ünsüzle biten fiillerde -yor ekinin kendiliğinden ünlü daralması sayılmadığını öğretmek.',
    curriculumOutcome: 'Ünlü Daralması İstisnası',
    phase: 'kavram-ayrimi',
    transition: 'layered-slide',
    visualDescription:
      'SÖYLE → SÖYLÜYOR (daralma var, E → Ü mor) ile GEL → GELİYOR (ünsüz kök L korunur, daralma yok) yan yana karşılaştırılır.',
    visualElements: [
      { id: 'soyle-daralma', label: 'SÖYLE → SÖYLÜYOR', role: 'comparison' },
      { id: 'gel-no-daralma', label: 'GEL → GELİYOR', role: 'comparison' },
    ],
    animations: [
      {
        id: 'compare-yor',
        target: 'soyle-daralma',
        type: 'compare',
        startRatio: 0.2,
        endRatio: 0.85,
        description: 'İki fiil kökü karşılaştırılarak daralma farkı gösterilir.',
      },
    ],
    onScreenTexts: ['Kökün son harfine dikkat et!'],
    narrationSegments: segs(
      { text: 'Burada çok önemli bir ayrıntı var. Her yor eki alan kelimede ünlü daralması gerçekleşmez.', pauseAfterSec: 0.25 },
      { text: 'Söyle kelimesinin sonundaki e geniş ünlüsü daralarak ü olur. Bu nedenle söylüyor kelimesinde ünlü daralması vardır.', pauseAfterSec: 0.25 },
      { text: 'Ancak gel kelimesinin kökü ünsüzle biter. Geliyor kelimesindeki i, yor ekinin kendi ünlüsüdür. Bu nedenle burada ünlü daralması yoktur.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 07
  makeScene({
    id: 'unlu-ses-07',
    order: 7,
    title: 'Demek ve Yemek Fiillerinin Özelliği',
    subtitle: 'Demek ve yemek fiillerine dikkat!',
    learningObjective: 'Demek ve yemek fiillerindeki özel ses değişimlerini öğrenmek.',
    curriculumOutcome: 'Özel Daralma Örnekleri',
    phase: 'derinlestirme',
    transition: 'iris-reveal',
    visualDescription:
      'DE + y + e → DİYE ve YE + y + en → YİYEN akışlarında y kaynaştırma harfinin etkisiyle E sesinin mor İ sesine daralması gösterilir.',
    visualElements: [
      { id: 'de-diye', label: 'DE → DİYE', role: 'process' },
      { id: 'ye-yiyen', label: 'YE → YİYEN', role: 'process' },
    ],
    animations: [
      {
        id: 'de-ye-flow',
        target: 'de-diye',
        type: 'transform',
        startRatio: 0.25,
        endRatio: 0.8,
        description: 'y kaynaştırma harfiyle E harfi İ harfine daralır.',
      },
    ],
    onScreenTexts: ['Demek ve yemek fiillerine dikkat!'],
    narrationSegments: segs(
      { text: 'Demek ve yemek fiillerinde de özel bir durum vardır.', pauseAfterSec: 0.2 },
      { text: 'Demek fiilinden diye, yemek fiilinden ise yiyen biçimi oluşurken y kaynaştırma harfinin etkisiyle ünlü daralması görülür.', pauseAfterSec: 0.25 },
      { text: 'Bu iki fiili diğer örneklerden ayrı olarak hatırlamalıyız.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 08
  makeScene({
    id: 'unlu-ses-08',
    order: 8,
    title: 'Kelimenin İçine Yeni Ses Geliyor',
    subtitle: 'Kelimenin arasına yeni ünlü eklenir',
    learningObjective:
      'Tek heceli bazı kelimelere küçültme eki geldiğinde araya yeni ünlü ses gelmesini öğrenmek.',
    curriculumOutcome: 'Ünlü Türemesi',
    phase: 'kavram-ogretimi',
    transition: 'iris-reveal',
    visualDescription:
      'DAR + CIK birleşirken araya yeşil A harfi girer ve DARACIK oluşur; ardından AZ → AZICIK, BİR → BİRİCİK, GENÇ → GENCECİK örnekleri sırayla açılır.',
    visualElements: [
      { id: 'dar-daracik', label: 'DAR + CIK → DARACIK', role: 'hero' },
      { id: 'tureme-examples', label: 'AZICIK / BİRİCİK / GENCECİK', role: 'example' },
    ],
    animations: [
      {
        id: 'insert-a',
        target: 'dar-daracik',
        type: 'transform',
        startRatio: 0.28,
        endRatio: 0.55,
        description: 'DAR ve CIK ayrılır, araya yeşil A harfi yerleşir.',
      },
    ],
    onScreenTexts: ['Kelimenin arasına yeni ünlü eklenir.'],
    narrationSegments: segs(
      { text: 'Şimdi de kelimenin içine yeni bir sesin eklendiği durumu keşfedelim. Buna ünlü türemesi denir.', pauseAfterSec: 0.2 },
      { text: 'Tek heceli bazı kelimelere küçültme eki olan cik getirildiğinde kelimeyle ek arasına yeni bir ünlü girebilir.', pauseAfterSec: 0.25 },
      { text: 'Dar kelimesine cik eki geldiğinde araya a sesi girer ve daracık kelimesi oluşur.', pauseAfterSec: 0.25 },
      { text: 'Az kelimesine küçültme eki geldiğinde araya ı sesi girer ve azıcık olur.', pauseAfterSec: 0.2 },
      { text: 'Bir kelimesine ek geldiğinde i sesi türeyerek biricik kelimesi oluşur.', pauseAfterSec: 0.2 },
      { text: 'Genç kelimesi de araya e sesi alarak gencecik biçimine dönüşür.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 09
  makeScene({
    id: 'unlu-ses-09',
    order: 9,
    title: 'Küçücük Kelimesine Dikkat',
    subtitle: 'Her -cik eki ünlü türetmez',
    learningObjective: 'Ünlü türemesi ile ünsüz düşmesini birbirinden ayırmak.',
    curriculumOutcome: 'Ünlü Türemesi vs Ünsüz Düşmesi',
    phase: 'yanilgi-giderme',
    transition: 'masked-reveal',
    visualDescription:
      'KÜÇÜK + CÜK birleşiminde K ünsüzü kırmızıyla düşer ve KÜÇÜCÜK oluşur; bunun ünlü türemesi değil ünsüz düşmesi olduğu vurgulanır.',
    visualElements: [
      { id: 'kucuk-cuk', label: 'KÜÇÜK + CÜK → KÜÇÜCÜK', role: 'hero' },
      { id: 'k-drop-note', label: 'K Ünsüzü Düşer', role: 'warning' },
    ],
    animations: [
      {
        id: 'drop-k',
        target: 'kucuk-cuk',
        type: 'transform',
        startRatio: 0.25,
        endRatio: 0.72,
        description: 'K harfi kırmızıyla kaybolur ve KÜÇÜCÜK kelimesi oluşur.',
      },
    ],
    onScreenTexts: ['Her -cik eki ünlü türetmez.'],
    narrationSegments: segs(
      { text: 'Ancak dikkat! Küçültme eki alan her kelimede ünlü türemesi gerçekleşmez.', pauseAfterSec: 0.2 },
      { text: 'Küçük kelimesine cük eki geldiğinde küçücük kelimesi oluşur.', pauseAfterSec: 0.25 },
      { text: 'Burada k sesi düşmüştür. Araya yeni bir ünlü türemesi gerçekleştiğini düşünmemeliyiz. Yani her kelimeyi aynı kuralla açıklayamayız.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 10
  makeScene({
    id: 'unlu-ses-10',
    order: 10,
    title: 'Üç Farklı Ses Değişimi',
    subtitle: 'Düşme – Daralma – Türeme',
    learningObjective: 'Ünlü düşmesi, daralması ve türemesini karşılaştırmak.',
    curriculumOutcome: 'Ses Olaylarını Ayırt Etme',
    phase: 'karsilastirma',
    transition: 'slide-left',
    visualDescription:
      'Üç sütunda AKIL→AKLIMIZ (Düşme), İZLE→İZLİYOR (Daralma) ve DAR→DARACIK (Türeme) dönüşümleri seslendirmeyle sırayla açılır.',
    visualElements: [
      { id: 'col-dusme', label: 'Ünlü Düşmesi', role: 'comparison' },
      { id: 'col-daralma', label: 'Ünlü Daralması', role: 'comparison' },
      { id: 'col-tureme', label: 'Ünlü Türemesi', role: 'comparison' },
    ],
    animations: [
      {
        id: 'three-pillars',
        target: 'col-dusme',
        type: 'compare',
        startRatio: 0.15,
        endRatio: 0.85,
        description: 'Üç ses olayı sırayla açılır ve dönüşümlerini tekrarlar.',
      },
    ],
    onScreenTexts: ['Düşme – Daralma – Türeme'],
    narrationSegments: segs(
      { text: 'Şimdi öğrendiklerimizi bir araya getirelim.', pauseAfterSec: 0.2 },
      { text: 'Ünlü düşmesinde kelimenin içindeki bir ünlü kaybolur.', pauseAfterSec: 0.25 },
      { text: 'Ünlü daralmasında geniş ünlü dar ünlüye dönüşür.', pauseAfterSec: 0.25 },
      { text: 'Ünlü türemesinde ise kelimenin arasına yeni bir ünlü eklenir.', pauseAfterSec: 0.25 },
      { text: 'Üç ses olayını ayırt etmek için kelimedeki değişimin ne olduğuna dikkat etmeliyiz.', pauseAfterSec: 0.2 }
    ),
  }),

  // SAHNE 11
  makeScene({
    id: 'unlu-ses-11',
    order: 11,
    title: 'Şimdi Sıra Sende',
    subtitle: 'Hatalı kelimeyi bul!',
    learningObjective: 'Ünlü düşmesi kuralını yeni bir cümleye uygulamak.',
    curriculumOutcome: 'Ünlü Düşmesi Uygulama',
    phase: 'degerlendirme',
    transition: 'zoom-through',
    visualDescription:
      'Örnek cümle ve ZİHİNİ kelimesi gösterilir; 5 saniyelik düşünme süresinin ardından İ harfi düşerek ZİHNİ doğru yazımı açılır.',
    visualElements: [
      { id: 'quiz-sentence-1', label: 'Örnek Cümle', role: 'hero' },
      { id: 'quiz-zihini', label: 'ZİHİNİ → ZİHNİ', role: 'output' },
    ],
    animations: [
      {
        id: 'zihini-drop',
        target: 'quiz-zihini',
        type: 'transform',
        startRatio: 0.65,
        endRatio: 0.9,
        description: 'Düşünme süresi sonrası İ harfi düşer ve ZİHNİ görünür.',
      },
    ],
    onScreenTexts: ['Hatalı kelimeyi bul!'],
    narrationSegments: segs(
      { text: 'Şimdi öğrendiklerimizi deneyelim. Sibirya’daki göçebe okulda okuyan çocukların zihini çok berraktı.', pauseAfterSec: 0.3 },
      { text: 'Cümleyi dikkatlice incele ve hatalı kelimeyi bul.', pauseAfterSec: 5 },
      { text: 'Doğru yazımı zihni şeklindedir. Çünkü zihin kelimesi ünlüyle başlayan ek aldığında son hecedeki i sesi düşer.', pauseAfterSec: 0.3 }
    ),
  }),

  // SAHNE 12
  makeScene({
    id: 'unlu-ses-12',
    order: 12,
    title: 'Doğru Kelimeyi Bul',
    subtitle: 'Azıcık doğru yazımdır',
    learningObjective: 'Ünlü türemesi kuralını cümle içinde uygulamak.',
    curriculumOutcome: 'Ünlü Türemesi Uygulama',
    phase: 'degerlendirme',
    transition: 'wipe-up',
    visualDescription:
      'Örnek cümle ve AZCIK kelimesi gösterilir; 5 saniyelik düşünme süresinin ardından araya yeşil I harfi girerek AZICIK doğru yazımı oluşur.',
    visualElements: [
      { id: 'quiz-sentence-2', label: 'Örnek Cümle', role: 'hero' },
      { id: 'quiz-azcik', label: 'AZCIK → AZICIK', role: 'output' },
    ],
    animations: [
      {
        id: 'azcik-insert',
        target: 'quiz-azcik',
        type: 'transform',
        startRatio: 0.65,
        endRatio: 0.9,
        description: 'Düşünme süresi sonrası yeşil I harfi yerleşir ve AZICIK oluşur.',
      },
    ],
    onScreenTexts: ['Azıcık doğru yazımdır.'],
    narrationSegments: segs(
      { text: 'Bir soru daha! Sıcak çorbadan azcık içince içi ısındı.', pauseAfterSec: 0.3 },
      { text: 'Buradaki azcık kelimesi doğru yazılmış mı? Düşün bakalım.', pauseAfterSec: 5 },
      { text: 'Doğru yazım azıcık şeklindedir. Çünkü az kelimesine küçültme eki geldiğinde araya ı ünlüsü girer. İşte bu ses olayına ünlü türemesi denir.', pauseAfterSec: 0.3 }
    ),
  }),

  // SAHNE 13
  makeScene({
    id: 'unlu-ses-13',
    order: 13,
    title: 'Öğrendiklerimizi Hatırlayalım',
    subtitle: 'Üç ses olayı, üç farklı değişim',
    learningObjective: 'Üç ses olayını ve temel istisnaları kısa ve kalıcı biçimde özetlemek.',
    curriculumOutcome: 'Bütüncül Özet',
    phase: 'ozet',
    transition: 'layered-slide',
    visualDescription:
      'Üç ses olayının özeti ve iki kritik istisna notu seslendirmeyle senkronize olarak sırayla açılır.',
    visualElements: [
      { id: 'sum-cards', label: 'Üç Ses Olayı Özeti', role: 'hero' },
      { id: 'sum-exceptions', label: 'İki Kritik İstisna', role: 'annotation' },
    ],
    animations: [
      {
        id: 'summary-reveal',
        target: 'sum-cards',
        type: 'reveal',
        startRatio: 0.12,
        endRatio: 0.9,
        description: 'Üç ses olayı ve istisnalar sırayla görünür.',
      },
    ],
    onScreenTexts: ['Üç ses olayı, üç farklı değişim.'],
    narrationSegments: segs(
      { text: 'Artık üç ses olayını biliyoruz.', pauseAfterSec: 0.2 },
      { text: 'Ünlü düşmesinde bir ünlü kaybolur.', pauseAfterSec: 0.2 },
      { text: 'Ünlü daralmasında geniş ünlü dar ünlüye dönüşür.', pauseAfterSec: 0.2 },
      { text: 'Ünlü türemesinde ise kelimenin arasına yeni bir ünlü gelir.', pauseAfterSec: 0.25 },
      { text: 'Ayrıca ikilemelerde ünlü düşmesi olmadığını ve her yor ekinin daralma oluşturmadığını unutma.', pauseAfterSec: 0.25 }
    ),
  }),

  // SAHNE 14
  makeScene({
    id: 'unlu-ses-14',
    order: 14,
    title: 'Türkçeyi Daha İyi Anlamak',
    subtitle: 'Türkçeyi keşfetmeye devam et!',
    learningObjective: 'Ses olaylarının dilin kullanımındaki ve iletişimdeki işlevi üzerine düşünmek.',
    curriculumOutcome: 'Dilin İşlevi ve Kapanış',
    phase: 'kapanis',
    transition: 'fade',
    visualDescription:
      'Kelime dönüşümleri yumuşakça tekrarlanırken kamera uzaklaşır ve üç temel kavram dengeli biçimde ekranda kalır.',
    visualElements: [
      { id: 'closing-words', label: 'Ses Olayları Laboratuvarı', role: 'hero' },
      { id: 'closing-pillars', label: 'Düşme · Daralma · Türeme', role: 'output' },
    ],
    animations: [
      {
        id: 'closing-zoom-out',
        target: 'closing-words',
        type: 'camera-zoom',
        startRatio: 0,
        endRatio: 1,
        description: 'Kamera yavaşça uzaklaşarak üç kavramı dengeler.',
      },
    ],
    onScreenTexts: ['Türkçeyi keşfetmeye devam et!'],
    narrationSegments: segs(
      { text: 'Bugün kelimelerin içinde gerçekleşen üç önemli ses olayını keşfettik.', pauseAfterSec: 0.25 },
      { text: 'Peki sence dildeki ses olayları yalnızca konuşmayı kolaylaştırmakla mı kalır? İnsanların birbirini daha hızlı ve anlaşılır biçimde anlamasına nasıl katkı sağlar?', pauseAfterSec: 0.35 },
      { text: 'Bunu düşün ve öğrendiklerini günlük konuşmalarında fark etmeye çalış. Unutma, Türkçeyi doğru kullanmak kelimeleri doğru tanımakla başlar.', pauseAfterSec: 0.3 }
    ),
  }),
];

export const unluSesOlaylariProject: PreviewLessonProject = {
  id: 'unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi',
  slug: 'unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Türkçe',
  unitLabel: 'Farklı Dünyalar',
  topicTitle: 'Ünlü Ses Olayları – Ünlü Düşmesi, Daralması ve Türemesi',
  sourceRoute:
    '/6-sinif/turkce/farkli-dunyalar/unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi',
  outcomes: [
    'İki heceli bazı sözcüklere ünlüyle başlayan ek geldiğinde oluşan ünlü düşmesini ayırt eder.',
    'İkilemelerde ünlü düşmesi gerçekleşmediğini fark eder.',
    'Sonu a/e geniş ünlüsüyle biten fiillere -yor eki geldiğinde oluşan ünlü daralmasını kavrar.',
    'Tek heceli bazı sözcüklere küçültme eki geldiğinde oluşan ünlü türemesini ayırt eder.',
  ],
  chapters: unluSesOlaylariChapters,
  scenes,
};
