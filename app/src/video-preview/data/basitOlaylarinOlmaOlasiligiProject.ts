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
  return Math.max(8, Math.ceil(words / 2.15 + pauses + 1.5));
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

export const basitOlaylarinOlmaOlasiligiChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-a-giris',
    title: 'A. Merak Uyandıran Açılış',
    subtitle: 'Çekilişte kazanma şansı',
    sceneIds: ['probability-hook'],
  },
  {
    id: 'bolum-b-temel-kavramlar',
    title: 'B. Deney, Olay, Çıktı ve Olası Durumlar',
    subtitle: 'Temel kavramlar ve bilye örneği',
    sceneIds: [
      'experiment-definition',
      'event-definition',
      'outcome-definition',
      'possible-outcomes',
      'coin-dice-comparison',
      'event-outcome-distinction',
      'marble-total-count',
      'marble-not-yellow',
      'event-warning',
    ],
  },
  {
    id: 'bolum-c-karsilastirma',
    title: 'C. Olasılıkları Karşılaştırma',
    subtitle: 'Daha fazla, daha az ve eşit olasılık',
    sceneIds: [
      'probability-comparison',
      'equal-probability',
      'comparison-summary',
      'candy-problem',
      'candy-inequality',
      'candy-solution',
      'class-president',
    ],
  },
  {
    id: 'bolum-d-esit-sans-birim',
    title: 'D. Eşit Şans ve Birim Olasılık',
    subtitle: '1/n kuralı ve günlük hayat örnekleri',
    sceneIds: [
      'equal-chance',
      'unit-probability-formula',
      'four-choice-example',
      'dice-unit-probability',
      'smallest-three-digit',
      'digit-selection',
      'student-lottery',
    ],
  },
  {
    id: 'bolum-e-sinirlar-ve-turler',
    title: 'E. Olasılık Değeri, İmkânsız ve Kesin Olay',
    subtitle: '0–1 aralığı ve olmama olasılığı',
    sceneIds: [
      'probability-range',
      'impossible-event',
      'certain-event',
      'complement-probability',
      'yellow-complement-problem',
      'yellow-complement-solution',
      'probability-fraction-warning',
    ],
  },
  {
    id: 'bolum-f-basit-olay-ve-ozet',
    title: 'F. Basit Olay Olasılığı, Özet ve Kapanış',
    subtitle: 'Formül, çözümlü örnekler ve kapanış etkinliği',
    sceneIds: [
      'simple-probability-formula',
      'probability-calculation-steps',
      'prime-dice-probability',
      'prime-dice-solution',
      'number-cards-problem',
      'number-cards-solution',
      'bus-seat-problem',
      'bus-seat-solution',
      'probability-final-summary',
      'probability-closing-challenge',
    ],
  },
];

export const basitOlaylarinOlmaOlasiligiProject: PreviewLessonProject = {
  id: 'preview-basit-olaylarin-olma-olasiligi',
  slug: 'basit-olaylarin-olma-olasiligi',
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'Olasılık',
  topicTitle: 'Basit Olayların Olma Olasılığı',
  sourceRoute: 'https://www.derstakip.net/8-sinif/matematik/olasilik/basit-olaylarin-olma-olasiligi',
  outcomes: [
    'M.8.5.1.1 — Bir olaya ait olası durumları belirler.',
    'M.8.5.1.2 — "Daha fazla", "eşit", "daha az" olasılıklı olayları ayırt eder, örnek verir.',
    'M.8.5.1.3 — Eşit şansa sahip olan olaylarda her bir çıktının olasılık değerinin eşit olduğunu ve bu değerin 1/n olduğunu açıklar.',
    'M.8.5.1.4 — Olasılık değerinin 0 ile 1 arasında (0 ve 1 dâhil) olduğunu anlar.',
    'M.8.5.1.5 — Basit bir olayın olma olasılığını hesaplar.',
  ],
  chapters: basitOlaylarinOlmaOlasiligiChapters,
  scenes: [
    // Sahne 01 — Çekilişte Kazanma Şansı (knowledge-challenge)
    makeScene({
      id: 'probability-hook',
      order: 1,
      title: 'Bir Çekilişte Kazanma Şansın',
      subtitle: 'Olasılık kavramına günlük hayattan merak uyandırıcı giriş',
      learningObjective: 'Olasılık kavramına günlük hayattan merak uyandırıcı bir giriş yapmak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'merak-uyandirma',
      transition: 'crossfade',
      visualDescription:
        'Numaralandırılmış gerçek çekiliş biletleri mekanizmaya girer; kamera seçilen bilete yaklaşır, 3 saniye düşünme sonrası konu başlığı belirir.',
      visualElements: [
        { id: 'raffle-tickets', label: 'Çekiliş biletleri', role: 'hero' },
        { id: 'title-banner', label: 'Basit Olayların Olma Olasılığı başlığı', role: 'label' },
      ],
      animations: [
        { id: 'a1', target: 'raffle-tickets', type: 'move', startRatio: 0, endRatio: 0.4, description: 'Bilet çekiliş mekanizmasına ilerler ve kamera yaklaşır.' },
        { id: 'a2', target: 'title-banner', type: 'reveal', startRatio: 0.78, endRatio: 1, description: 'Düşünme süresi sonrası konu başlığı belirir.' },
      ],
      onScreenTexts: ['1 Bilet vs Yüzlerce Bilet', 'BASİT OLAYLARIN OLMA OLASILIĞI'],
      narrationSegments: segs(
        { text: 'Bir çekilişe katıldığını düşün.' },
        { text: 'Elinde bir bilet var ama yüzlerce kişi daha aynı çekilişe katılmış.' },
        {
          text: 'Peki kazanma şansını artırmak için ne yapabilirsin? Daha fazla bilet almak mı, yoksa çekilişe katılan kişi sayısının azalmasını beklemek mi?',
          pauseAfterSec: 3,
        },
        { text: 'Basit olayların olma olasılığı.' }
      ),
    }),

    // Sahne 02 — Deney Kavramı (interface-simulation)
    makeScene({
      id: 'experiment-definition',
      order: 2,
      title: 'Deney Nedir?',
      subtitle: 'Sonucu gözlemlemek için yapılan eylem',
      learningObjective: 'Deney kavramını tanımlamak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Gerçek madeni para yatay yüzey üzerinde havaya yükselir, kendi ekseninde döner ve zemine düşer.',
      visualElements: [
        { id: 'coin', label: 'Gerçek 1 TL madeni para', role: 'hero' },
        { id: 'trajectory', label: 'Atış yörüngesi', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'coin', type: 'move', startRatio: 0.25, endRatio: 0.85, description: 'Para havaya yükselip dönerek zemine iner.' },
      ],
      onScreenTexts: ['Deney', 'Sonucu gözlemleme eylemi'],
      narrationSegments: segs(
        { text: 'Bir durumun sonucunu görmek veya gözlemlemek amacıyla yaptığımız eyleme deney denir.' },
        { text: 'Örneğin bir madeni parayı havaya atmak, sonucunu gözlemleyebildiğimiz bir olasılık deneyidir.' }
      ),
    }),

    // Sahne 03 — Olay Kavramı (macro-focus)
    makeScene({
      id: 'event-definition',
      order: 3,
      title: 'Olay Nedir?',
      subtitle: 'Deneyde gerçekleşmesini istediğimiz özel durum',
      learningObjective: 'Olayın deneyden farklı olduğunu açıklamak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Madeni para havaya atılır ve yazı yüzü üste gelecek biçimde odaklanarak durur.',
      visualElements: [
        { id: 'coin-yazi', label: 'Madeni para yazı yüzü', role: 'hero' },
        { id: 'focus-ring', label: 'Olay odak halkası', role: 'overlay' },
      ],
      animations: [
        { id: 'a1', target: 'coin-yazi', type: 'camera-zoom', startRatio: 0.35, endRatio: 0.9, description: 'Yazı yüzü üste gelir ve mercek yaklaşır.' },
      ],
      onScreenTexts: ['Olay', 'Üst yüzün yazı gelmesi'],
      narrationSegments: segs(
        { text: 'Deneyde gerçekleşmesini istediğimiz veya gözlemlemek istediğimiz özel duruma olay denir.' },
        { text: 'Örneğin paranın üst yüzüne yazı gelmesi, bu deneyde tanımlayabileceğimiz bir olaydır.' }
      ),
    }),

    // Sahne 04 — Çıktı Kavramı (before-after)
    makeScene({
      id: 'outcome-definition',
      order: 4,
      title: 'Çıktı Nedir?',
      subtitle: 'Deney sonucunda elde edilebilecek her bir sonuç',
      learningObjective: 'Çıktı kavramını açıklamak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Madeni paranın yazı ve tura yüzleri yan yana gösterilir; önce yazı yüzü, sonra tura yüzü yakınlaştırılır.',
      visualElements: [
        { id: 'coin-yazi', label: 'Yazı çıktısı', role: 'hero' },
        { id: 'coin-tura', label: 'Tura çıktısı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'coin-yazi', type: 'highlight', startRatio: 0.3, endRatio: 0.65, description: 'Yazı çıktısı yakınlaşır.' },
        { id: 'a2', target: 'coin-tura', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Tura çıktısı yakınlaşır.' },
      ],
      onScreenTexts: ['Çıktı', 'Yazı', 'Tura'],
      narrationSegments: segs(
        { text: 'Bir deneyin sonucunda elde edilebilecek sonuçların her birine çıktı denir.' },
        { text: 'Madeni para deneyinde yazı bir çıktıdır.' },
        { text: 'Tura da diğer çıktıdır.' }
      ),
    }),

    // Sahne 05 — Olası Durumlar (process-flow)
    makeScene({
      id: 'possible-outcomes',
      order: 5,
      title: 'Bütün Olası Sonuçlar',
      subtitle: 'Bütün çıktıların oluşturduğu küme',
      learningObjective: 'Olası durumların bütün çıktıları kapsadığını anlamak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Yazı ve tura yüzleri deney başlığı altında akış çizgileriyle birleşerek 2 olası durumu oluşturur.',
      visualElements: [
        { id: 'outcomes-merge', label: 'Yazı ve tura birleşimi', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'outcomes-merge', type: 'draw', startRatio: 0.3, endRatio: 0.9, description: 'İki çıktı tek olası durumlar kümesinde birleşir.' },
      ],
      onScreenTexts: ['Olası Durumlar', 'Yazı + Tura = 2 Durum'],
      narrationSegments: segs(
        { text: 'Bir deney sonucunda ortaya çıkabilecek bütün çıktıların tamamına olası durumlar denir.' },
        { text: 'Yani para deneyinde yazı ve tura birlikte düşünüldüğünde iki olası durum vardır.' }
      ),
    }),

    // Sahne 06 — Para ve Zar Deneyi (data-visualization)
    makeScene({
      id: 'coin-dice-comparison',
      order: 6,
      title: 'İki Deney, Farklı Çıktı Sayıları',
      subtitle: 'Madeni parada 2, zarda 6 olası durum',
      learningObjective: 'Para ve zar deneylerinin çıktı sayılarını belirlemek.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'Önce para deneyinin 2 çıktısı gösterilir; ardından zar ortaya gelir ve 1’den 6’ya kadar yüzler sırayla açılır.',
      visualElements: [
        { id: 'coin-pair', label: 'Para çıktıları', role: 'example' },
        { id: 'dice-faces', label: 'Zar ve 6 yüzü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'coin-pair', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Yazı ve tura görünür.' },
        { id: 'a2', target: 'dice-faces', type: 'reveal', startRatio: 0.35, endRatio: 0.95, description: 'Zar yüzleri 1-6 sırayla açılır.' },
      ],
      onScreenTexts: ['Para: 2 Olası Durum', 'Zar: 6 Olası Durum'],
      narrationSegments: segs(
        { text: 'Hilesiz bir madeni para atıldığında yazı ve tura olmak üzere iki olası durum vardır.' },
        { text: 'Şimdi bir zar düşünelim. Zarın üst yüzüne bir, iki, üç, dört, beş veya altı gelebilir.' },
        { text: 'Bu nedenle paranın iki, zarın ise altı olası durumu bulunur.' }
      ),
    }),

    // Sahne 07 — Olay ve Olası Durum Ayrımı (spatial-transformation)
    makeScene({
      id: 'event-outcome-distinction',
      order: 7,
      title: 'Olay ile Bütün Durumların Farkı',
      subtitle: '0–9 rakam kartlarında tek sayı olayı',
      learningObjective: 'Olayın istenen çıktıları, olası durumların ise bütün çıktıları kapsadığını ayırt etmek.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'kavram-ayrimi',
      transition: 'crossfade',
      visualDescription:
        '0–9 arası 10 kart sıraya dizilir; tek sayı olan 1, 3, 5, 7, 9 kartları öne çıkarken çift sayılar arka planda görünür kalır.',
      visualElements: [
        { id: 'digit-cards', label: '0–9 rakam kartları', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'digit-cards', type: 'move', startRatio: 0.4, endRatio: 0.95, description: 'Tek sayılar yukarı sıraya ayrılır.' },
      ],
      onScreenTexts: ['Olası Durumlar: 10 Kart', 'Tek Sayı Olayı: 5 Kart'],
      narrationSegments: segs(
        { text: 'Şimdi sıfırdan dokuza kadar numaralandırılmış on kartımız olduğunu düşünelim.' },
        { text: 'Bu deneyde bütün kartlar olası durumları oluşturur.' },
        { text: 'Tek sayı gelmesi olayını incelersek yalnızca bir, üç, beş, yedi ve dokuz numaralı kartları seçeriz.' },
        { text: 'Yani olası durumlar on kartın tamamıyken, istediğimiz olay yalnızca beş karttan oluşur.' }
      ),
    }),

    // Sahne 08 — Bilye Örneği: Toplam Durum (macro-focus)
    makeScene({
      id: 'marble-total-count',
      order: 8,
      title: 'Torbadaki Bütün Bilyeler',
      subtitle: '3 mavi, 4 sarı ve 5 kırmızı bilyenin toplamı',
      learningObjective: 'Bir deneydeki toplam çıktı sayısını bulmak.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Gerçek cam bilye görseli ile birlikte 3 mavi, 4 sarı ve 5 kırmızı bilye gruplanarak 3 + 4 + 5 = 12 toplamını oluşturur.',
      visualElements: [
        { id: 'marbles-photo', label: 'Cam bilyeler fotoğrafı', role: 'hero' },
        { id: 'marble-sum', label: '3 + 4 + 5 = 12 sayımı', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'marble-sum', type: 'reveal', startRatio: 0.35, endRatio: 0.95, description: 'Gruplar toplanarak 12 bilye bulunur.' },
      ],
      onScreenTexts: ['3 Mavi + 4 Sarı + 5 Kırmızı', 'Toplam 12 Bilye'],
      narrationSegments: segs(
        { text: 'Bir torbada üç mavi, dört sarı ve beş kırmızı bilye bulunuyor. Öncelikle torbadaki bütün bilyeleri saymalıyız.' },
        { text: 'Üç mavi, dört sarı ve beş kırmızı bilyeyi topladığımızda toplam on iki bilye elde ederiz.' }
      ),
    }),

    // Sahne 09 — Sarı Olmama Olayı (process-flow)
    makeScene({
      id: 'marble-not-yellow',
      order: 9,
      title: 'Sarı Olmama Olayı',
      subtitle: 'Mavi ve kırmızı bilyelerin birleşimi',
      learningObjective: 'İstenen olayın çıktı sayısını belirlemek.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        'Sarı bilyeler kenarda kalırken önce 3 mavi, sonra 5 kırmızı bilye vurgulanır ve birleşerek 8 bilyeyi oluşturur.',
      visualElements: [
        { id: 'non-yellow-flow', label: 'Sarı olmayan bilye akışı', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'non-yellow-flow', type: 'move', startRatio: 0.25, endRatio: 0.95, description: 'Mavi ve kırmızı gruplar birleşerek 3 + 5 = 8 gösterir.' },
      ],
      onScreenTexts: ['Sarı Olmayanlar', '3 + 5 = 8 Bilye'],
      narrationSegments: segs(
        { text: 'Bizden sarı olmama olayının çıktı sayısı isteniyor.' },
        { text: 'Bu durumda mavi bilyeler istediğimiz olayın içindedir. Üç mavi bilyemiz bulunuyor.' },
        { text: 'Kırmızı bilyeler de sarı değildir. Beş kırmızı bilyemiz var.' },
        { text: 'Üç ile beşi topladığımızda sarı olmayan toplam sekiz bilye elde ederiz.' }
      ),
    }),

    // Sahne 10 — Dikkat: Olay ve Olası Durum (before-after)
    makeScene({
      id: 'event-warning',
      order: 10,
      title: 'Önemli Ayrım',
      subtitle: 'Bütün durumlar (12) ve istenen olay (8)',
      learningObjective: 'Olay ve olası durumların kapsam farkını pekiştirmek.',
      curriculumOutcome: 'M.8.5.1.1',
      phase: 'yanilgi-giderme',
      transition: 'crossfade',
      visualDescription:
        'Sol tarafta 12 bilyenin tamamı, sağ tarafta sarı olmayan 8 bilye; ortada filtreleme dönüşüm oku yer alır.',
      visualElements: [
        { id: 'all-vs-event', label: '12 durumdan 8 istenen çıktıya geçiş', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'all-vs-event', type: 'compare', startRatio: 0.35, endRatio: 0.95, description: 'Bütün durumlardan istenen olaya dönüşüm oku aktifleşir.' },
      ],
      onScreenTexts: ['Olası Durumlar: 12', 'İstenen Olay: 8'],
      narrationSegments: segs(
        { text: 'Burada önemli bir ayrıntı var. Olası durumlar deneyde ortaya çıkabilecek bütün sonuçları içerir.' },
        { text: 'İstenen olay ise yalnızca aradığımız sonuçları kapsar. Bu örnekte bütün durumlar on iki, sarı olmama olayının çıktı sayısı sekizdir.' }
      ),
    }),

    // Sahne 11 — Daha Fazla ve Daha Az Olasılık (data-visualization)
    makeScene({
      id: 'probability-comparison',
      order: 11,
      title: 'Hangi Olay Daha Olası?',
      subtitle: '2 mavi, 4 siyah ve 4 turuncu topun karşılaştırılması',
      learningObjective: 'Çıktı sayılarına göre olasılıkları karşılaştırmak.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'Aynı büyüklükteki 2 mavi, 4 siyah ve 4 turuncu top çubuk grafiği gibi sıralanır; çıktı sayısı büyük olan daha olasılıklı vurgulanır.',
      visualElements: [
        { id: 'ball-bars', label: 'Renkli top sütunları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'ball-bars', type: 'draw', startRatio: 0.25, endRatio: 0.95, description: 'Top grupları karşılaştırma grafiğine dönüşür.' },
      ],
      onScreenTexts: ['2 Mavi < 4 Siyah', 'Mavi: Daha Az Olası'],
      narrationSegments: segs(
        { text: 'Bir torbada iki mavi, dört siyah ve dört turuncu top bulunduğunu düşünelim.' },
        { text: 'Mavi top çekilme olayının iki çıktısı vardır. Siyah top çekilme olayının ise dört çıktısı bulunur.' },
        { text: 'Çıktı sayısı daha fazla olan olay, daha fazla olasılıklı olarak ifade edilir.' },
        { text: 'Bu nedenle mavi top çekilmesi, siyah veya turuncu top çekilmesine göre daha az olasılıklıdır.' }
      ),
    }),

    // Sahne 12 — Eşit Olasılıklı Olaylar (spatial-transformation)
    makeScene({
      id: 'equal-probability',
      order: 12,
      title: 'Eşit Olasılık',
      subtitle: 'Çıktı sayıları eşit olan olaylar',
      learningObjective: 'Eşit çıktı sayılarının eşit olasılıkla ilişkisini anlamak.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        '4 siyah ve 4 turuncu top hizalanarak eşit uzunlukta iki paralel sıraya dönüşür.',
      visualElements: [
        { id: 'equal-rows', label: 'Eşit uzunlukta top dizileri', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'equal-rows', type: 'transform', startRatio: 0.3, endRatio: 0.95, description: 'İki grup eşit uzunlukta yan yana hizalanır.' },
      ],
      onScreenTexts: ['Siyah: 4 = Turuncu: 4', 'Eşit Olasılıklı'],
      narrationSegments: segs(
        { text: 'Siyah top sayısı dört, turuncu top sayısı da dörttür.' },
        { text: 'İki olayın çıktı sayıları eşit olduğundan siyah ve turuncu top çekilme olayları eşit olasılıklıdır.' }
      ),
    }),

    // Sahne 13 — Hap Bilgi: Olasılık Karşılaştırması (interface-simulation)
    makeScene({
      id: 'comparison-summary',
      order: 13,
      title: 'Üç Karşılaştırma Kuralı',
      subtitle: 'Aynı torbadaki olayları karşılaştırma',
      learningObjective: 'Daha fazla, daha az ve eşit olasılık kurallarını özetlemek.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'ozet',
      transition: 'crossfade',
      visualDescription:
        'Karşılaştırma panelinde üç kural satırı seslendirmeyle sırayla açılır ve etkileşimli göstergeyle işaretlenir.',
      visualElements: [
        { id: 'rules-panel', label: 'Karşılaştırma kuralları paneli', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'rules-panel', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Üç kural sırayla belirginleşir.' },
      ],
      onScreenTexts: ['Büyük → Daha Fazla', 'Küçük → Daha Az', 'Eşit → Eşit Olasılık'],
      narrationSegments: segs(
        { text: 'Birinci kural: Çıktı sayısı daha büyük olan olay daha fazla olasılıklıdır.' },
        { text: 'İkinci kural: Çıktı sayısı daha küçük olan olay daha az olasılıklıdır.' },
        { text: 'Üçüncü kural: Çıktı sayıları eşit olan olaylar eşit olasılıklıdır.' }
      ),
    }),

    // Sahne 14 — Vişneli, Çilekli ve Limonlu Şeker Problemi (knowledge-challenge)
    makeScene({
      id: 'candy-problem',
      order: 14,
      title: 'Limonlu Şeker Kaç Tane?',
      subtitle: 'Olasılık karşılaştırmasını bilinmeyen sayıya uygulama',
      learningObjective: 'Olasılık karşılaştırmasını bilinmeyen sayıya uygulamak.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        'Gerçek şeker fotoğrafıyla birlikte 6 vişneli ve 9 çilekli şeker gösterilir; limonlu şeker sayısı gizli kutuda (?) bekler.',
      visualElements: [
        { id: 'candy-groups', label: '6 vişneli, 9 çilekli, ? limonlu', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'candy-groups', type: 'compare', startRatio: 0.35, endRatio: 0.95, description: 'Sıralama ilişkisi kurulur.' },
      ],
      onScreenTexts: ['6 Vişneli', '9 Çilekli', '? Limonlu'],
      narrationSegments: segs(
        { text: 'Bir kutuda altı vişneli, dokuz çilekli ve sayısını bilmediğimiz limonlu şekerler var.' },
        { text: 'Limonlu şeker seçilme olasılığı çilekli şekerden az, vişneli şekerden fazla.' },
        { text: 'Peki limonlu şeker sayısı kaç olabilir? Birlikte bulalım.' }
      ),
    }),

    // Sahne 15 — Bilinmeyen Sayıyı Bulma (process-flow)
    makeScene({
      id: 'candy-inequality',
      order: 15,
      title: 'Eşitsizlik Kurma',
      subtitle: '6 < x < 9 matematiksel gösterimi',
      learningObjective: 'Olasılık sıralamasını matematiksel eşitsizliğe dönüştürmek.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Sayı doğrusu üzerinde 6 ve 9 sabitlenir; bilinmeyen x değeri 6 ile 9 arasındaki bölgeye kayarak yerleşir.',
      visualElements: [
        { id: 'inequality-line', label: '6 < x < 9 sayı doğrusu', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'inequality-line', type: 'move', startRatio: 0.25, endRatio: 0.95, description: 'x değeri 6 ve 9 arasına yerleşir.' },
      ],
      onScreenTexts: ['x > 6', 'x < 9', '6 < x < 9'],
      narrationSegments: segs(
        { text: 'Limonlu şeker sayısına x diyelim.' },
        { text: 'Limonlu şeker sayısı altıdan fazla olmalı.' },
        { text: 'Aynı zamanda dokuzdan az olmalı.' },
        { text: 'Bu iki koşulu birlikte yazdığımızda altı küçüktür x küçüktür dokuz eşitsizliğini elde ederiz.' }
      ),
    }),

    // Sahne 16 — Eşitsizliğin Çözümü (data-visualization)
    makeScene({
      id: 'candy-solution',
      order: 16,
      title: 'Olası Tam Sayılar',
      subtitle: 'x = 7 veya x = 8',
      learningObjective: 'Eşitsizliği sağlayan tam sayı değerlerini belirlemek.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '6 ile 9 arasındaki sayı doğrusunda 7 ve 8 noktaları büyüyerek vurgulanır; uç noktalar açık halka olarak kalır.',
      visualElements: [
        { id: 'solution-points', label: '7 ve 8 tam sayıları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'solution-points', type: 'highlight', startRatio: 0.3, endRatio: 0.95, description: '7 ve 8 değerleri sırayla vurgulanır.' },
      ],
      onScreenTexts: ['6 < x < 9', 'x = 7 veya x = 8'],
      narrationSegments: segs(
        { text: 'Altı ile dokuz arasında bulunan tam sayılara bakalım.' },
        { text: 'Yedi, altıdan büyük ve dokuzdan küçüktür.' },
        { text: 'Sekiz de aynı koşulları sağlar.' },
        { text: 'Bu nedenle limonlu şeker sayısı yalnızca yedi veya sekiz olabilir.' }
      ),
    }),

    // Sahne 17 — Sınıf Başkanı Problemi (before-after)
    makeScene({
      id: 'class-president',
      order: 17,
      title: 'Kız ve Erkek Öğrencilerin Şansı',
      subtitle: '12 kız ve 12 erkek öğrenci: Eşit olasılık',
      learningObjective: 'Gerçek yaşamda eşit olasılık örneği kurmak.',
      curriculumOutcome: 'M.8.5.1.2',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        '12 kız ve 12 erkek öğrenci simgesi iki eşit sütun hâlinde gösterilir ve terazi dengesiyle eşitlik vurgulanır.',
      visualElements: [
        { id: 'student-groups', label: '12 kız ve 12 erkek öğrenci', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'student-groups', type: 'compare', startRatio: 0.25, endRatio: 0.95, description: 'İki grup eşit yüksekliğe dengeye gelir.' },
      ],
      onScreenTexts: ['12 Kız = 12 Erkek', 'Eşit Olasılıklı'],
      narrationSegments: segs(
        { text: 'Bir sınıfta on iki kız ve on iki erkek öğrenci bulunuyor.' },
        { text: 'Rastgele seçilecek sınıf başkanının kız olma olayı on iki çıktıya sahiptir.' },
        { text: 'Erkek olma olayı da on iki çıktıya sahiptir.' },
        { text: 'İki olayın çıktı sayıları eşit olduğundan başkanın kız veya erkek olma olasılıkları eşittir.' }
      ),
    }),

    // Sahne 18 — Eşit Şans Kavramı (interface-simulation)
    makeScene({
      id: 'equal-chance',
      order: 18,
      title: 'Her Çıktının Şansı Aynı mı?',
      subtitle: 'Özdeş 4 seçenekli test kâğıdında eşit şans',
      learningObjective: 'Eşit şans kavramını açıklamak.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Gerçek optik test cevap kâğıdı fotoğrafı ve A, B, C, D seçenekleri sırayla eşit vurgulanır.',
      visualElements: [
        { id: 'test-sheet', label: 'Test cevap kâğıdı', role: 'hero' },
        { id: 'options-abcd', label: 'A, B, C, D seçenekleri', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'options-abcd', type: 'scan', startRatio: 0.25, endRatio: 0.95, description: 'A, B, C, D eşit şans göstergesiyle taranır.' },
      ],
      onScreenTexts: ['A · B · C · D', 'Eşit Şansa Sahip'],
      narrationSegments: segs(
        { text: 'Bir deneyde bütün olası durumların gerçekleşme şansı birbirine eşitse bu durum eşit şansa sahip olma olarak adlandırılır.' },
        { text: 'Eşit şansa sahip olaylarda her bir çıktının olasılık değeri de birbirine eşittir.' }
      ),
    }),

    // Sahne 19 — Birim Olasılık Formülü (macro-focus)
    makeScene({
      id: 'unit-probability-formula',
      order: 19,
      title: 'Birim Olasılık',
      subtitle: 'Eşit şanslı n çıktının her biri 1/n olasılıklıdır',
      learningObjective: 'Her eşit şanslı çıktının 1/n olasılığına sahip olduğunu kavramak.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Merkezde büyük kesir çizgisi kurulur; paydaya n, paya 1 yerleşir ve Birim Olasılık etiketi açılır.',
      visualElements: [
        { id: 'unit-fraction', label: '1/n kesir yapısı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'unit-fraction', type: 'reveal', startRatio: 0.15, endRatio: 0.95, description: 'Payda n ve pay 1 sırayla yerleşir.' },
      ],
      onScreenTexts: ['1 / n', 'Birim Olasılık'],
      narrationSegments: segs(
        { text: 'Toplam olası durum sayısı n ise ve bütün çıktılar eşit şansa sahipse her bir çıktının olasılığı bir bölü n olur.' },
        { text: 'Bu değere birim olasılık denir.' }
      ),
    }),

    // Sahne 20 — Dört Seçenekli Test (spatial-transformation)
    makeScene({
      id: 'four-choice-example',
      order: 20,
      title: 'Dört Seçenekten Birini Seçmek',
      subtitle: 'Her seçeneğin işaretlenme olasılığı 1/4',
      learningObjective: 'Birim olasılık formülünü dört seçenek üzerinde uygulamak.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        'A, B, C, D seçeneklerinin her birinin üzerine 1/4 göstergesi gelir ve bir seçenek işaretlenir.',
      visualElements: [
        { id: 'abcd-bars', label: 'A, B, C, D olasılık göstergeleri', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'abcd-bars', type: 'transform', startRatio: 0.3, endRatio: 0.95, description: 'Her seçenek 1/4 etiketi alır ve biri seçilir.' },
      ],
      onScreenTexts: ['4 Seçenek', 'Her Biri 1/4'],
      narrationSegments: segs(
        { text: 'Dört seçenekli bir test sorusunda seçeneklerden birini tamamen rastgele işaretlediğimizi düşünelim.' },
        { text: 'Dört seçeneğin her biri eşit şansa sahiptir.' },
        { text: 'Bu nedenle herhangi bir seçeneğin işaretlenme olasılığı dörtte birdir.' }
      ),
    }),

    // Sahne 21 — Zar Örneği (process-flow)
    makeScene({
      id: 'dice-unit-probability',
      order: 21,
      title: 'Zar Atıldığında Beş Gelmesi',
      subtitle: '6 eşit şanslı yüzden biri: 1/6',
      learningObjective: 'Birim olasılığı altı yüzlü zar üzerinde göstermek.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Gerçek zar fotoğrafı yanında 6 yüz açılır; 5 yüzü vurgulanarak 1/6 kesri oluşturulur.',
      visualElements: [
        { id: 'dice-photo', label: 'Altı yüzlü zar', role: 'hero' },
        { id: 'face-five', label: '5 yüzü ve 1/6 kesri', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'face-five', type: 'highlight', startRatio: 0.4, endRatio: 0.95, description: '5 yüzü seçilir ve 1/6 oluşur.' },
      ],
      onScreenTexts: ['6 Eşit Yüz', '5 Gelme Olasılığı: 1/6'],
      narrationSegments: segs(
        { text: 'Hilesiz bir zarın altı farklı yüzü vardır.' },
        { text: 'Bu yüzlerin her biri eşit şansa sahiptir.' },
        { text: 'Beş gelmesi yalnızca altı olası çıktıdan biridir.' },
        { text: 'Bu nedenle beş gelme olasılığı altıda birdir.' }
      ),
    }),

    // Sahne 22 — En Küçük Üç Basamaklı Sayı (before-after)
    makeScene({
      id: 'smallest-three-digit',
      order: 22,
      title: 'Rakamları Farklı En Küçük Sayı',
      subtitle: '100 ve 101 elenir, 102 seçilir',
      learningObjective: '102 sayısının neden seçildiğini belirlemek.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '100, 101 ve 102 sayıları sırayla test edilir; tekrar eden rakamlar nedeniyle 100 ve 101 elenir, 102 öne çıkar.',
      visualElements: [
        { id: 'three-digit-check', label: '100, 101, 102 eleme akışı', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'three-digit-check', type: 'compare', startRatio: 0.25, endRatio: 0.95, description: '100 ve 101 elenir, 102 onaylanır.' },
      ],
      onScreenTexts: ['100 ✗', '101 ✗', '102 ✓'],
      narrationSegments: segs(
        { text: 'Rakamları birbirinden farklı en küçük üç basamaklı doğal sayıyı bulalım.' },
        { text: 'Yüz sayısında sıfır rakamı tekrar ettiği için bu sayı uygun değildir.' },
        { text: 'Yüz bir sayısında bir rakamı tekrar eder.' },
        { text: 'Bu koşulu sağlayan en küçük sayı yüz ikidir.' }
      ),
    }),

    // Sahne 23 — 102 Sayısında Rakam Seçimi (data-visualization)
    makeScene({
      id: 'digit-selection',
      order: 23,
      title: 'İki Rakamının Olasılığı',
      subtitle: '1, 0 ve 2 rakamları arasından 2 seçilmesi: 1/3',
      learningObjective: 'Birim olasılık formülünü rakam seçme problemine uygulamak.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        '102 sayısı 1, 0 ve 2 kartlarına ayrılır; 2 kartı vurgulanarak 1/3 kesri gösterilir.',
      visualElements: [
        { id: 'digits-102', label: '1, 0, 2 rakam kartları', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'digits-102', type: 'move', startRatio: 0.2, endRatio: 0.95, description: 'Rakamlar ayrılır ve 2 için 1/3 vurgulanır.' },
      ],
      onScreenTexts: ['1 · 0 · 2', '2 Seçilme Olasılığı: 1/3'],
      narrationSegments: segs(
        { text: 'Yüz iki sayısının basamaklarındaki rakamlar bir, sıfır ve ikidir.' },
        { text: 'Toplam üç farklı rakamımız vardır.' },
        { text: 'Rakamların her biri eşit şansa sahip olduğundan iki seçilme olasılığı üçte birdir.' }
      ),
    }),

    // Sahne 24 — 25 Öğrencinin Çekilişi (knowledge-challenge)
    makeScene({
      id: 'student-lottery',
      order: 24,
      title: 'Herkesin Şansı Eşit',
      subtitle: '25 eş kâğıt arasından seçilme olasılığı: 1/25',
      learningObjective: 'Eşit şansın günlük yaşam örneğini açıklamak.',
      curriculumOutcome: 'M.8.5.1.3',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Gerçek çekiliş kâğıtları fotoğrafı ve 25 numaralı kâğıdın torbadan yukarı çıkış simülasyonu; 1/25 sonucu.',
      visualElements: [
        { id: 'lottery-papers', label: '25 eş öğrenci kâğıdı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'lottery-papers', type: 'move', startRatio: 0.3, endRatio: 0.95, description: 'Bir kâğıt yukarı çekilir ve 1/25 belirir.' },
      ],
      onScreenTexts: ['25 Eş Kâğıt', 'Her Öğrenci: 1/25'],
      narrationSegments: segs(
        { text: 'Bir sınıfta yirmi beş öğrencinin numarasının yazılı olduğu eş kâğıtlar bir torbaya konuluyor.' },
        { text: 'Torbadaki bütün kâğıtlar eş olduğundan her öğrencinin seçilme şansı aynıdır.' },
        { text: 'Bu durumda her öğrencinin seçilme olasılığı yirmi beşte birdir.' }
      ),
    }),

    // Sahne 25 — Olasılığın Sınırları (spatial-transformation)
    makeScene({
      id: 'probability-range',
      order: 25,
      title: 'Olasılık 0 ile 1 Arasındadır',
      subtitle: '0 ≤ P(A) ≤ 1 sınırları',
      learningObjective: 'Olasılık değerinin sınırlarını kavramak.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Yatay sayı doğrusu çizilir; 0 ve 1 uç noktaları sabitlenir, aradaki değerler aşamalı olarak dolar.',
      visualElements: [
        { id: 'range-line', label: '0 ile 1 arası sayı doğrusu', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'range-line', type: 'draw', startRatio: 0.15, endRatio: 0.95, description: '0–1 aralığı çizilir ve kırmızı yasak bölgeler gösterilir.' },
      ],
      onScreenTexts: ['0 ≤ P(A) ≤ 1', 'Negatif ve > 1 Olamaz'],
      narrationSegments: segs(
        { text: 'Bir olayın gerçekleşme olasılığı sıfır ile bir arasında bulunur.' },
        { text: 'Sıfır ve bir değerleri de bu aralığa dahildir.' },
        { text: 'Bir olayın olasılığı negatif olamaz ve birden büyük olamaz.' }
      ),
    }),

    // Sahne 26 — İmkânsız Olay (macro-focus)
    makeScene({
      id: 'impossible-event',
      order: 26,
      title: 'İmkânsız Olay',
      subtitle: 'Zarda 7 gelmesi: P(7) = 0',
      learningObjective: 'İmkânsız olayın olasılık değerinin sıfır olduğunu anlamak.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Altı yüzlü zarın tüm yüzleri taranır; 7 yüzü bulunamaz ve 0 değeri belirginleşir.',
      visualElements: [
        { id: 'impossible-dice', label: 'Zar yüzleri ve 7 arayışı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'impossible-dice', type: 'scan', startRatio: 0.3, endRatio: 0.95, description: '6 yüz taranır, 7 bulunamaz, 0 değeri yanar.' },
      ],
      onScreenTexts: ['İmkânsız Olay', 'P(7) = 0'],
      narrationSegments: segs(
        { text: 'Gerçekleşme ihtimali hiç bulunmayan olaylara imkânsız olay denir.' },
        { text: 'Standart bir zarın üzerinde yedi sayısı bulunmaz.' },
        { text: 'Bu nedenle zar atıldığında yedi gelmesi imkânsızdır ve olasılığı sıfırdır.' }
      ),
    }),

    // Sahne 27 — Kesin Olay (interface-simulation)
    makeScene({
      id: 'certain-event',
      order: 27,
      title: 'Kesin Olay',
      subtitle: 'Zarda 7’den küçük sayma sayısı gelmesi: P = 1',
      learningObjective: 'Kesin olayın olasılık değerinin bir olduğunu kavramak.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        '1, 2, 3, 4, 5, 6 yüzlerinin tamamı 7’den küçük koşuluyla tek grupta birleşir ve 1 değeri ortaya çıkar.',
      visualElements: [
        { id: 'certain-dice', label: 'Tüm zar yüzleri kümesi', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'certain-dice', type: 'transform', startRatio: 0.3, endRatio: 0.95, description: '6 yüz tek grupta birleşir ve 1 değeri görünür.' },
      ],
      onScreenTexts: ['Kesin Olay', 'Olasılık = 1'],
      narrationSegments: segs(
        { text: 'Her durumda mutlaka gerçekleşecek olaylara kesin olay denir.' },
        { text: 'Standart bir zarın bütün yüzlerinde yediden küçük sayılar bulunur.' },
        { text: 'Bu nedenle zar atıldığında yediden küçük bir sayma sayısı gelmesi kesin olaydır.' },
        { text: 'Kesin olayın olasılık değeri birdir.' }
      ),
    }),

    // Sahne 28 — Olmama Olasılığı (process-flow)
    makeScene({
      id: 'complement-probability',
      order: 28,
      title: 'Bir Olayın Gerçekleşmemesi',
      subtitle: 'P(A) + P(A olmama) = 1',
      learningObjective: 'Olay ve olmama olasılıklarının toplamının bir olduğunu öğrenmek.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Bir bütün çubuk A ve A olmama olarak iki parçaya ayrılır; birleşince 1 bütününü tamamladığı ve 1 - P(A) formülü gösterilir.',
      visualElements: [
        { id: 'complement-bar', label: 'Bütünlük çubuğu', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'complement-bar', type: 'draw', startRatio: 0.15, endRatio: 0.95, description: 'Bütün çubuk iki parçaya ayrılıp formüle dönüşür.' },
      ],
      onScreenTexts: ['P(A) + P(A′) = 1', '1 − P(A)'],
      narrationSegments: segs(
        { text: 'Bir olayın gerçekleşme olasılığı ile gerçekleşmeme olasılığının toplamı daima birdir.' },
        { text: 'Eğer A olayının olasılığını biliyorsak, gerçekleşmeme olasılığını bulmak için birden A’nın olasılığını çıkarırız.' },
        { text: 'Elde ettiğimiz sonuç, A olayının olmama olasılığıdır.' }
      ),
    }),

    // Sahne 29 — Sarı Olmama Olasılığı Problemi (knowledge-challenge)
    makeScene({
      id: 'yellow-complement-problem',
      order: 29,
      title: 'Sarı Olmama Olasılığı Kaçtır?',
      subtitle: 'Verilen bilgi: P(Sarı) = 4/11',
      learningObjective: 'Tümleyen olasılığı matematiksel kesirle hesaplamak.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Cam bilyeler fotoğrafı yanında yalnızca P(Sarı) = 4/11 bilgisi ve P(Sarı değil) = ? sorusu yer alır.',
      visualElements: [
        { id: 'marble-bag', label: 'Bilye fotoğrafı ve P(Sarı) = 4/11', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'marble-bag', type: 'reveal', startRatio: 0.25, endRatio: 0.9, description: 'Soru ve bütünlük ipucu belirir.' },
      ],
      onScreenTexts: ['P(Sarı) = 4/11', 'P(Sarı değil) = ?'],
      narrationSegments: segs(
        { text: 'Bir torbadan çekilen bilyenin sarı olma olasılığı on birde dörttür.' },
        { text: 'Peki sarı olmama olasılığı kaçtır?' },
        { text: 'Bir olayın olma ve olmama olasılıklarının toplamının bir olduğunu biliyoruz.' }
      ),
    }),

    // Sahne 30 — Sarı Olmama Olasılığının Çözümü (macro-focus)
    makeScene({
      id: 'yellow-complement-solution',
      order: 30,
      title: 'Kesirle Çözüm',
      subtitle: '1 − 4/11 = 11/11 − 4/11 = 7/11',
      learningObjective: 'Tümleyen olasılığını hesaplayıp sonucu sadeleştirmek.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'İşlem satır satır açılır: 1 - 4/11, ardından 11/11 - 4/11, ardından 7/11.',
      visualElements: [
        { id: 'fraction-steps', label: 'Kesir çıkarma adımları', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'fraction-steps', type: 'reveal', startRatio: 0.15, endRatio: 0.95, description: 'Üç işlem satırı sesle eş zamanlı açılır.' },
      ],
      onScreenTexts: ['1 − 4/11', '11/11 − 4/11', '7/11'],
      narrationSegments: segs(
        { text: 'Öncelikle bir sayısını paydası on bir olacak şekilde yazalım. Bir, on bir bölü on birdir.' },
        { text: 'Şimdi paydalar eşit olduğundan payları çıkarabiliriz.' },
        { text: 'On birden dördü çıkardığımızda yedi kalır.' },
        { text: 'Sonuç olarak sarı olmama olasılığı on birde yedidir.' }
      ),
    }),

    // Sahne 31 — Önemli Dikkat: Bileşik Kesir (before-after)
    makeScene({
      id: 'probability-fraction-warning',
      order: 31,
      title: 'Olasılık Değeri Birden Büyük Olamaz',
      subtitle: '0–1 aralığının dışına taşan bileşik kesir uyarısı',
      learningObjective: 'Olasılık değerinin 0–1 sınırını kesir üzerinden pekiştirmek.',
      curriculumOutcome: 'M.8.5.1.4',
      phase: 'yanilgi-giderme',
      transition: 'slide-left',
      visualDescription:
        '0–1 sayı doğrusu üzerinde uygun kesir (ör. 3/4) aralık içinde kalırken bileşik kesir (ör. 5/4) 1 sınırının dışına taşar ve elenir.',
      visualElements: [
        { id: 'fraction-bounds', label: 'Sayı doğrusu üzerinde kesir kontrolü', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'fraction-bounds', type: 'compare', startRatio: 0.25, endRatio: 0.95, description: 'Birden büyük kesir sınır dışına taşar.' },
      ],
      onScreenTexts: ['0 ≤ P(A) ≤ 1', 'Birden Büyük Olamaz'],
      narrationSegments: segs(
        { text: 'Olasılık değeri sıfır ile bir arasında bulunmalıdır.' },
        { text: 'Bu nedenle birden büyük bir kesir, basit bir olayın olasılık değeri olamaz.' },
        { text: 'Bir olayın olasılığını ifade ederken sonucu mutlaka bu sınırlar içinde kontrol etmeliyiz.' }
      ),
    }),

    // Sahne 32 — Olasılık Formülü (macro-focus)
    makeScene({
      id: 'simple-probability-formula',
      order: 32,
      title: 'Basit Olayın Olma Olasılığı',
      subtitle: 'İstenen çıktı sayısı / Tüm çıktıların sayısı',
      learningObjective: 'Olasılık hesaplama formülünü öğrenmek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Ekranın merkezinde P(A) = İstenen çıktı sayısı / Tüm çıktıların sayısı formülü pay ve payda ayrı hareketlerle yerleşerek oluşur.',
      visualElements: [
        { id: 'main-formula', label: 'Basit olay olasılık formülü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'main-formula', type: 'move', startRatio: 0.2, endRatio: 0.95, description: 'Pay ve payda yerlerine oturur.' },
      ],
      onScreenTexts: ['P(A) = İstenen / Tüm Çıktılar'],
      narrationSegments: segs(
        { text: 'Basit bir olayın olma olasılığını hesaplarken iki sayıya ihtiyacımız vardır.' },
        { text: 'Pay kısmına istediğimiz olayın çıktı sayısını yazarız.' },
        { text: 'Payda kısmına deneydeki bütün olası çıktıların sayısını yazarız.' },
        { text: 'Yani basit bir olayın olasılığı, istenen çıktı sayısının bütün çıktıların sayısına bölünmesiyle bulunur.' }
      ),
    }),

    // Sahne 33 — Olasılık Hesaplama Adımları (process-flow)
    makeScene({
      id: 'probability-calculation-steps',
      order: 33,
      title: 'Üç Hesaplama Adımı',
      subtitle: 'Say, böl ve sadeleştir',
      learningObjective: 'Formülün uygulanma sırasını kavramak.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Üç hesaplama adımı akış oklarıyla sırayla açılır: istenen çıktıları say, tüm çıktıları say, kesri yaz ve sadeleştir.',
      visualElements: [
        { id: 'calc-steps', label: 'Hesaplama adımları akışı', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'calc-steps', type: 'draw', startRatio: 0.1, endRatio: 0.95, description: 'Adımlar oklarla birbirine bağlanır.' },
      ],
      onScreenTexts: ['1. İstenen Çıktılar', '2. Tüm Çıktılar', '3. Kesri Sadeleştir'],
      narrationSegments: segs(
        { text: 'Birinci adımda istediğimiz olayın kaç çıktısı olduğunu belirleriz.' },
        { text: 'İkinci adımda deneydeki bütün olası çıktıların sayısını buluruz.' },
        { text: 'Üçüncü adımda istenen çıktı sayısını paya, toplam çıktı sayısını paydaya yazarız.' },
        { text: 'Son olarak kesri mümkünse en sade hâline getiririz.' }
      ),
    }),

    // Sahne 34 — Zar Üzerinde Asal Sayı Gelmesi (spatial-transformation)
    makeScene({
      id: 'prime-dice-probability',
      order: 34,
      title: 'Zarın Üstüne Asal Sayı Gelmesi',
      subtitle: '2, 3 ve 5 asal yüzlerinin seçilmesi',
      learningObjective: 'İstenen olayın çıktılarını belirlemek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        'Zarın 1–6 yüzleri dizilir; asal sayılar 2, 3, 5 öne çıkarılırken 1, 4 ve 6 görünür kalır (1 asal değildir notuyla uyumlu).',
      visualElements: [
        { id: 'prime-faces', label: 'Asal zar yüzleri 2, 3, 5', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'prime-faces', type: 'move', startRatio: 0.3, endRatio: 0.95, description: '2, 3 ve 5 yüzleri öne ayrılır.' },
      ],
      onScreenTexts: ['Tüm Yüzler: 1,2,3,4,5,6', 'Asal Yüzler: 2, 3, 5 (3 Çıktı)'],
      narrationSegments: segs(
        { text: 'Hilesiz bir zar attığımızı düşünelim.' },
        { text: 'Zarın bütün olası çıktıları bir, iki, üç, dört, beş ve altıdır.' },
        { text: 'Bizden asal sayı gelme olasılığı isteniyor.' },
        { text: 'Bu yüzler arasında asal sayılar iki, üç ve beştir.' },
        { text: 'Yani istediğimiz olayın üç farklı çıktısı vardır.' }
      ),
    }),

    // Sahne 35 — Zar Probleminin Çözümü (macro-focus)
    makeScene({
      id: 'prime-dice-solution',
      order: 35,
      title: 'Üç Bölü Altı',
      subtitle: '3/6 = 1/2 sadeleştirmesi',
      learningObjective: 'Olasılık kesrini oluşturup sadeleştirmek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '3/6 kesri oluşur, pay ve payda 3’e bölünür ve 1/2 en sade sonucuna dönüşür.',
      visualElements: [
        { id: 'dice-fraction', label: '3/6 = 1/2 sadeleştirme', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'dice-fraction', type: 'transform', startRatio: 0.25, endRatio: 0.95, description: '3/6 sadeleşerek 1/2 olur.' },
      ],
      onScreenTexts: ['3/6', '3÷3 / 6÷3', '1/2'],
      narrationSegments: segs(
        { text: 'İstenen çıktı sayısı üçtür.' },
        { text: 'Toplam çıktı sayısı altıdır.' },
        { text: 'Bu nedenle olasılığımız altıda üçtür.' },
        { text: 'Payı ve paydayı üçe böldüğümüzde sonuç ikide bir olur.' }
      ),
    }),

    // Sahne 36 — 1'den 18'e Kart Problemi (interface-simulation)
    makeScene({
      id: 'number-cards-problem',
      order: 36,
      title: 'Üçün Katı Olan Sayılar',
      subtitle: '1–18 kartlarında 3, 6, 9, 12, 15, 18',
      learningObjective: 'Sayı kartlarında istenen çıktıların sayısını belirlemek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        '1’den 18’e kadar numaralandırılmış 18 eş kart ızgarada dizilir; 3’ün katları olan 3, 6, 9, 12, 15, 18 sırayla vurgulanır.',
      visualElements: [
        { id: 'cards-18', label: '1–18 sayı kartları', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'cards-18', type: 'scan', startRatio: 0.3, endRatio: 0.95, description: '3’ün katı olan 6 kart vurgulanır.' },
      ],
      onScreenTexts: ['18 Eş Kart', '3’ün Katları: 6 Çıktı'],
      narrationSegments: segs(
        { text: 'Birden on sekize kadar numaralandırılmış on sekiz eş kartımız var.' },
        { text: 'Bu kartlardan rastgele birini çekiyoruz.' },
        { text: 'Üç ile kalansız bölünebilen sayıları arıyoruz.' },
        { text: 'Bu sayılar üç, altı, dokuz, on iki, on beş ve on sekizdir.' },
        { text: 'İstenen olayın altı farklı çıktısı bulunur.' }
      ),
    }),

    // Sahne 37 — Kart Probleminin Çözümü (process-flow)
    makeScene({
      id: 'number-cards-solution',
      order: 37,
      title: 'Altıda Bir Değil, Üçte Bir',
      subtitle: '6/18 = 1/3 sadeleştirmesi',
      learningObjective: 'Kart örneğinde olasılığı hesaplayıp sadeleştirmek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '6/18 kesri kurulur, pay ve payda 6’ya bölünerek 1/3 sonucuna ulaşılır.',
      visualElements: [
        { id: 'cards-fraction', label: '6/18 = 1/3 adımları', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'cards-fraction', type: 'transform', startRatio: 0.25, endRatio: 0.95, description: '6/18 kesri 1/3 olarak sadeleşir.' },
      ],
      onScreenTexts: ['6/18', '÷ 6', '1/3'],
      narrationSegments: segs(
        { text: 'Toplam kart sayımız on sekizdir.' },
        { text: 'İstenen çıktı sayımız altıdır.' },
        { text: 'Bu nedenle olasılık kesrimiz on sekizde altıdır.' },
        { text: 'Payı ve paydayı altıya böldüğümüzde sonuç üçte bir olur.' }
      ),
    }),

    // Sahne 38 — Otobüs Koltuk Problemi (knowledge-challenge)
    makeScene({
      id: 'bus-seat-problem',
      order: 38,
      title: 'Günlük Hayatta Olasılık',
      subtitle: '46 koltuklu otobüste 14 asal numaralı koltuk',
      learningObjective: 'Olasılık formülünü günlük hayat problemine uygulamak.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'slide-left',
      visualDescription:
        'Gerçek otobüs iç görünümü fotoğrafı ve 46 koltuklu oturma planında 14 asal numaralı koltuk vurgulanır.',
      visualElements: [
        { id: 'bus-photo', label: 'Otobüs içi fotoğrafı', role: 'hero' },
        { id: 'bus-seats', label: '46 koltuk ve 14 asal koltuk', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'bus-seats', type: 'highlight', startRatio: 0.25, endRatio: 0.95, description: '14 asal numaralı koltuk vurgulanır.' },
      ],
      onScreenTexts: ['46 Koltuk', '14 Asal Koltuk'],
      narrationSegments: segs(
        { text: 'Kırk altı yolcu kapasiteli bir otobüste on dört koltuğun numarası asal sayıdır.' },
        { text: 'Rastgele bilet alan bir kişinin asal numaralı koltuğa denk gelme olasılığını bulmamız gerekiyor.' },
        { text: 'İstenen durum sayımız on dört, bütün durumların sayısı ise kırk altıdır.' }
      ),
    }),

    // Sahne 39 — Otobüs Probleminin Çözümü (macro-focus)
    makeScene({
      id: 'bus-seat-solution',
      order: 39,
      title: '14/46 Kesrini Sadeleştirelim',
      subtitle: '14/46 = 7/23 sonucu',
      learningObjective: 'Olasılık kesrini sadeleştirmek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        '14/46 kesri oluşturulur, pay ve payda 2’ye bölünür ve 7/23 sonucu belirir.',
      visualElements: [
        { id: 'bus-fraction', label: '14/46 = 7/23 sadeleştirme', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'bus-fraction', type: 'transform', startRatio: 0.25, endRatio: 0.95, description: '14/46 ikiye bölünerek 7/23 olur.' },
      ],
      onScreenTexts: ['14/46', '14÷2 / 46÷2', '7/23'],
      narrationSegments: segs(
        { text: 'İstenen çıktı sayısını paya, bütün koltuk sayısını paydaya yazalım.' },
        { text: 'On dört bölü kırk altı kesrini elde ederiz.' },
        { text: 'Payı ve paydayı ikiye böldüğümüzde sonuç yirmi üçte yedi olur.' },
        { text: 'Bu, asal numaralı bir koltuğa denk gelme olasılığıdır.' }
      ),
    }),

    // Sahne 40 — Olasılık Kavramlarının Özeti (data-visualization)
    makeScene({
      id: 'probability-final-summary',
      order: 40,
      title: 'Öğrendiklerimizi Hatırlayalım',
      subtitle: '10 temel kavramın bütüncül özeti',
      learningObjective: 'Bütün temel kavramları birbiriyle ilişkilendirmek.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'butuncul-ozet',
      transition: 'crossfade',
      visualDescription:
        '10 temel olasılık kavramı seslendirmeyle sırayla açılır ve ilişki ağıyla birbirine bağlanır.',
      visualElements: [
        { id: 'summary-map', label: '10 kavram özet ağı', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'summary-map', type: 'reveal', startRatio: 0.08, endRatio: 0.98, description: '10 kavram ses sırasıyla belirir.' },
      ],
      onScreenTexts: ['Deney · Olay · Çıktı', 'Eşit Şans · 1/n · P(A)'],
      narrationSegments: segs(
        { text: 'Şimdi öğrendiklerimizi kısaca hatırlayalım.' },
        { text: 'Deney, sonucunu gözlemlemek istediğimiz uygulamadır.' },
        { text: 'Olay, bu deneyde gerçekleşmesini istediğimiz özel durumdur.' },
        { text: 'Çıktı, deneyin elde edilebilecek sonuçlarından her biridir.' },
        { text: 'Olası durumlar ise bütün çıktıların tamamıdır.' },
        { text: 'Çıktı sayıları eşitse olaylar eşit olasılıklıdır.' },
        { text: 'Eşit şanslı n durumdan her birinin olasılığı bir bölü n olur.' },
        { text: 'İmkânsız olayın olasılığı sıfır, kesin olayın olasılığı birdir.' },
        { text: 'Bir olayın olma ve olmama olasılıklarının toplamı birdir.' },
        { text: 'Basit olayın olasılığını bulmak için istediğimiz çıktı sayısını bütün çıktıların sayısına böleriz.' }
      ),
    }),

    // Sahne 41 — Kapanış Etkinliği (knowledge-challenge)
    makeScene({
      id: 'probability-closing-challenge',
      order: 41,
      title: 'Kazanma Şansını Nasıl Artırırsın?',
      subtitle: '1/100 ve 2/100 çekiliş senaryolarının karşılaştırılması',
      learningObjective: 'Olasılık bilgisini günlük yaşam problemine aktarmak.',
      curriculumOutcome: 'M.8.5.1.5',
      phase: 'kapanis',
      transition: 'crossfade',
      visualDescription:
        'İki çekiliş senaryosu (1/100 ve 2/100) gösterilir; 4 saniyelik düşünme süresinin ardından ikinci durum ve P(A) formülü vurgulanır.',
      visualElements: [
        { id: 'closing-scenarios', label: '1/100 ve 2/100 senaryoları', role: 'comparison' },
        { id: 'closing-formula', label: 'P(A) kapanış formülü', role: 'label' },
      ],
      animations: [
        { id: 'a1', target: 'closing-scenarios', type: 'compare', startRatio: 0.25, endRatio: 0.65, description: 'İki senaryo kurulur ve 4 sn beklenir.' },
        { id: 'a2', target: 'closing-formula', type: 'reveal', startRatio: 0.68, endRatio: 1, description: 'Düşünme sonrası doğru durum ve formül açılır.' },
      ],
      onScreenTexts: ['1/100 vs 2/100', 'P(A) = İstenen / Tüm Çıktılar'],
      narrationSegments: segs(
        { text: 'Şimdi son bir düşünme sorumuz var.' },
        { text: 'Bir çekilişte kazanma şansını artırmak için bilet sayısını artırmak mı, yoksa çekilişe katılan toplam kişi sayısının az olmasını beklemek mi daha etkilidir?' },
        { text: 'İki farklı durumu düşün. İlkinde bir biletin var ve toplam yüz bilet bulunuyor. İkincisinde iki biletin var ve yine toplam yüz bilet bulunuyor.' },
        { text: 'Hangisinde kazanma olasılığın daha fazladır? Düşün ve cevabını belirle.', pauseAfterSec: 4 },
        { text: 'İkinci durumda iki biletin bulunduğu için istediğimiz olayın çıktı sayısı artmıştır.' },
        { text: 'Toplam bilet sayısı aynı kaldığında iki biletle katılmak kazanma olasılığını artırır.' },
        { text: 'Genel olarak bilet sayısını artırmak da, toplam bilet sayısının azalması da kazanma olasılığını artırabilir. Önemli olan istediğimiz çıktı sayısının bütün çıktıların sayısına oranıdır.' },
        { text: 'Unutma, olasılık hesaplamalarında en önemli şey bütün durumları doğru saymak ve istediğimiz durumları bu toplamla karşılaştırmaktır.' }
      ),
    }),
  ],
};
