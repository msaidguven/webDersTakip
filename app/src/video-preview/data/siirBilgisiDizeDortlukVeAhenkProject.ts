import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '6. Sınıf · Türkçe';
const BG = 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)';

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
  return Math.max(12, Math.ceil(words / 2.0 + pauses + 1.5));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor' | 'durationSec'
  > & {
    accentColor?: string;
    durationSec?: number;
    narrationSegments: PreviewNarrationSegment[];
  },
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#B45309',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const siirBilgisiDizeDortlukVeAhenkChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-dize-ve-dortluk',
    title: 'Dize ve Dörtlük',
    subtitle: 'Dört satırın sırrı, dize ve dörtlük yapısı, Ova Çocuk örneği',
    sceneIds: [
      'poem-mystery-opening',
      'poem-line-definition',
      'poem-quatrain-formation',
      'poem-five-quatrains',
      'poem-eight-lines-question',
    ],
  },
  {
    id: 'bolum-2-ahenk-ve-tekrar',
    title: 'Ahenk ve Kelime Tekrarları',
    subtitle: 'Şiirin müziği, ritim ve "Bir elleri..." örneği',
    sceneIds: [
      'poem-harmony-discovery',
      'poem-word-repetition',
      'poem-repetition-example',
    ],
  },
  {
    id: 'bolum-3-siir-ve-duzyazi',
    title: 'Şiir mi, Düzyazı mı?',
    subtitle: 'Biçimsel farklar, özet, kontrol sorusu ve yorum',
    sceneIds: [
      'poem-prose-comparison',
      'poem-prose-structure',
      'poem-concept-summary',
      'poem-final-knowledge-check',
      'poem-reflection-ending',
    ],
  },
];

const scenes: PreviewSceneDefinition[] = [
  // SAHNE 1 — MERAK UYANDIRAN AÇILIŞ
  makeScene({
    id: 'poem-mystery-opening',
    order: 1,
    title: 'Dört Satırın Sırrı',
    subtitle: 'Dört satır nasıl şiire dönüşür?',
    learningObjective:
      'Şiirin dizelerden oluştuğunu ve bu dizelerin belirli bir düzen içinde bir araya geldiğini fark ettirmek.',
    curriculumOutcome: 'T.O.6.18 / Şiirin Biçimsel Özellikleri',
    phase: 'merak-uyandirma',
    transition: 'zoom-through',
    durationSec: 17,
    visualDescription:
      'Boş, hafif perspektifli şiir kâğıdı üzerinde mürekkep damlası hareket ederek ilk satırı oluşturur; ardından diğer üç satır farklı yönlerden süzülerek yerleşir ve dört satırın bütünlüğü ortaya çıkar.',
    visualElements: [
      { id: 'paper-sheet', label: 'Perspektifli Şiir Kâğıdı', role: 'hero' },
      { id: 'ink-drop', label: 'Mürekkep Damlası ve Akış', role: 'process' },
      { id: 'four-lines', label: 'Dört Şiir Satırı', role: 'output' },
    ],
    animations: [
      {
        id: 'ink-writes-line1',
        target: 'ink-drop',
        type: 'draw',
        startRatio: 0.14,
        endRatio: 0.42,
        description: 'Mürekkep damlası hareket ederek ilk satırı çizer.',
      },
      {
        id: 'lines-converge',
        target: 'four-lines',
        type: 'move',
        startRatio: 0.25,
        endRatio: 0.65,
        description: 'Diğer üç satır farklı yönlerden kâğıda yerleşir.',
      },
      {
        id: 'camera-focus-first',
        target: 'paper-sheet',
        type: 'camera-zoom',
        startRatio: 0.72,
        endRatio: 1.0,
        description: 'Kamera ilk satıra yaklaşarak sonraki sahneye hazırlanır.',
      },
    ],
    onScreenTexts: ['Dört Satırın Sırrı'],
    narrationSegments: segs(
      { text: 'Bir kâğıt düşün...' },
      { text: 'Üzerine birkaç satır yazılıyor.' },
      { text: 'Ama bu satırlar sıradan cümleler gibi görünmüyor.' },
      { text: 'Bir araya geldiklerinde bir duygu anlatıyor, kulağımıza hoş gelen bir ritim oluşturuyor.' },
      { text: 'Peki bu satırların her birine ne deniyor?' },
    ),
  }),

  // SAHNE 2 — DİZE NEDİR?
  makeScene({
    id: 'poem-line-definition',
    order: 2,
    title: 'Her Satır Bir Dize',
    subtitle: 'Dize (mısra) kavramı',
    learningObjective: 'Dize (mısra) kavramını öğrenmek.',
    curriculumOutcome: 'T.O.6.18 / Dize (Mısra)',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    durationSec: 16,
    visualDescription:
      'Dört satırlık şiir ekranda görünür. Her satır seslendirmeyle eş zamanlı olarak renkli mürekkep çerçevesiyle sırayla vurgulanır ve numaralandırılır.',
    visualElements: [
      { id: 'poem-stanza', label: 'Dört Satırlı Şiir', role: 'hero' },
      { id: 'line-highlights', label: 'Sıralı Dize Vurgu Çizgileri', role: 'annotation' },
      { id: 'dize-badge', label: 'Dize = Şiirin Her Bir Satırı', role: 'concept' },
    ],
    animations: [
      {
        id: 'highlight-line-1',
        target: 'line-highlights',
        type: 'draw',
        startRatio: 0.34,
        endRatio: 0.5,
        description: 'Birinci satır çerçevelenir.',
      },
      {
        id: 'highlight-line-2',
        target: 'line-highlights',
        type: 'draw',
        startRatio: 0.5,
        endRatio: 0.68,
        description: 'İkinci satır çerçevelenir.',
      },
      {
        id: 'highlight-line-3-4',
        target: 'line-highlights',
        type: 'draw',
        startRatio: 0.68,
        endRatio: 0.94,
        description: 'Üçüncü ve dördüncü satırlar sırayla vurgulanır.',
      },
    ],
    onScreenTexts: ['Dize = Şiirin Her Bir Satırı', 'Dize 1', 'Dize 2', 'Dize 3', 'Dize 4'],
    narrationSegments: segs(
      { text: 'Şiiri oluşturan satırların her birine dize, yani mısra denir.' },
      { text: 'Örneğin burada dört ayrı satır görüyoruz.' },
      { text: 'İlk satır bir dizedir.' },
      { text: 'İkinci satır da bir dizedir.' },
      { text: 'Aynı şekilde üçüncü ve dördüncü satırlar da ayrı birer dizedir.' },
    ),
  }),

  // SAHNE 3 — DÖRTLÜK NEDİR?
  makeScene({
    id: 'poem-quatrain-formation',
    order: 3,
    title: 'Dört Dize Bir Dörtlük',
    subtitle: '4 dizenin tek grup çerçevesinde birleşmesi',
    learningObjective: 'Dörtlük kavramını ve dört dizenin bir araya gelmesiyle oluştuğunu kavratmak.',
    curriculumOutcome: 'T.O.6.18 / Dörtlük',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    durationSec: 16,
    visualDescription:
      'Dört ayrı dize arasındaki boşluk hafifçe kapanır, kamera uzaklaşır ve dört satırın çevresinde tek bir dörtlük çerçevesi çizilerek 1 Dörtlük = 4 Dize eşitliği belirir.',
    visualElements: [
      { id: 'four-dizeler', label: 'Dört Ayrı Dize', role: 'hero' },
      { id: 'quatrain-frame', label: 'Birleştirici Dörtlük Çerçevesi', role: 'diagram' },
      { id: 'quatrain-eq', label: '1 Dörtlük = 4 Dize', role: 'concept' },
    ],
    animations: [
      {
        id: 'group-lines',
        target: 'four-dizeler',
        type: 'transform',
        startRatio: 0.2,
        endRatio: 0.55,
        description: 'Dört dize birleşerek tek bir bölüm hâline gelir.',
      },
      {
        id: 'draw-quatrain-frame',
        target: 'quatrain-frame',
        type: 'draw',
        startRatio: 0.4,
        endRatio: 0.78,
        description: 'Ortak dörtlük çerçevesi satırları çevreler.',
      },
    ],
    onScreenTexts: ['1 Dörtlük = 4 Dize', '4 Dize = 1 Dörtlük'],
    narrationSegments: segs(
      { text: 'Şimdi dört dizeye birlikte bakalım.' },
      { text: 'Bu dört satır, şiirin bir bölümünü oluşturuyor.' },
      { text: 'Şiirde dörder dizeden oluşan bu gruplara dörtlük denir.' },
      { text: 'Yani dört dize bir araya geldiğinde bir dörtlük oluşur.' },
    ),
  }),

  // SAHNE 4 — OVA ÇOCUK ŞİİRİ: 20 DİZE VE 5 DÖRTLÜK
  makeScene({
    id: 'poem-five-quatrains',
    order: 4,
    title: 'Şiirin İçindeki Beş Grup',
    subtitle: 'Ova Çocuk: 20 dize, 5 dörtlük',
    learningObjective: 'Uzun bir şiirde dize ve dörtlük sayısını ilişkilendirmek.',
    curriculumOutcome: 'T.O.6.18 / Dize–Dörtlük İlişkisi',
    phase: 'uygulama',
    transition: 'crossfade',
    durationSec: 17,
    visualDescription:
      'Büyük bir şiir sayfasında 20 satırı temsil eden 5 ayrı dörtlük grubu yukarıdan aşağı sırayla vurgulanır; sağ tarafta 20 dize ve 5 dörtlük sayaçları artarak tamamlanır.',
    visualElements: [
      { id: 'five-groups', label: 'Beş Dörtlük Grubu', role: 'hero' },
      { id: 'counter-panel', label: '20 Dize – 5 Dörtlük Sayacı', role: 'visualization' },
    ],
    animations: [
      {
        id: 'vertical-scan',
        target: 'five-groups',
        type: 'camera-pan',
        startRatio: 0.0,
        endRatio: 0.9,
        description: 'Kamera beş dörtlük grubu boyunca yukarıdan aşağı kayar.',
      },
      {
        id: 'count-up',
        target: 'counter-panel',
        type: 'reveal',
        startRatio: 0.45,
        endRatio: 0.85,
        description: 'Her grup vurgulandıkça dize ve dörtlük sayıları güncellenir.',
      },
    ],
    onScreenTexts: ['Ova Çocuk', '20 Dize – 5 Dörtlük'],
    narrationSegments: segs(
      { text: 'Ders kitabındaki Ova Çocuk şiirini düşünelim.' },
      { text: 'Bu şiir toplam yirmi dizeden oluşuyor.' },
      { text: 'Dört dize bir dörtlük oluşturduğuna göre,' },
      { text: 'şiirde beş ayrı dörtlük bulunuyor.' },
      { text: 'Böylece şiirin biçimsel yapısını sayarak anlayabiliyoruz.' },
    ),
  }),

  // SAHNE 5 — DÜŞÜN: SEKİZ DİZE KAÇ DÖRTLÜK?
  makeScene({
    id: 'poem-eight-lines-question',
    order: 5,
    title: 'Şimdi Sen Say!',
    subtitle: '8 dize kaç dörtlük oluşturur?',
    learningObjective: 'Dize ve dörtlük bilgisini uygulamak.',
    curriculumOutcome: 'T.O.6.18 / Uygulama',
    phase: 'degerlendirme',
    transition: 'zoom-through',
    durationSec: 19,
    visualDescription:
      'Sekiz ayrı şiir satırı numaralandırılmadan gösterilir. 4 saniyelik düşünme süresi sonrasında satırlar fiziksel olarak iki gruba ayrılır ve her grup 1 dörtlük çerçevesiyle işaretlenir.',
    visualElements: [
      { id: 'eight-lines', label: 'Sekiz Şiir Satırı', role: 'hero' },
      { id: 'think-timer', label: 'Düşünme Sayacı (4 sn)', role: 'overlay' },
      { id: 'two-quatrains', label: 'İki Dörtlük Çerçevesi', role: 'output' },
    ],
    animations: [
      {
        id: 'split-into-two',
        target: 'eight-lines',
        type: 'transform',
        startRatio: 0.72,
        endRatio: 0.94,
        description: 'Düşünme süresi bittikten sonra satırlar iki ayrı dörtlüğe ayrılır.',
      },
    ],
    onScreenTexts: ['8 Dize = ? Dörtlük', '2 Dörtlük'],
    narrationSegments: segs(
      { text: 'Şimdi sıra sende!' },
      { text: 'Sekiz satırdan oluşan bir şiir parçası düşün.' },
      { text: 'Bu şiirde kaç dize vardır?' },
      { text: 'Peki bu dizeler dörderli gruplandığında kaç dörtlük oluşur?', pauseAfterSec: 4 },
      { text: 'Evet! Sekiz dize, iki dörtlük oluşturur.' },
    ),
  }),

  // SAHNE 6 — ŞİİRDE AHENK
  makeScene({
    id: 'poem-harmony-discovery',
    order: 6,
    title: 'Şiirin Müziği: Ahenk',
    subtitle: 'Ses uyumu ve ritmik akış',
    learningObjective: 'Ahenk kavramını ses uyumu, ritim ve akıcılık üzerinden açıklamak.',
    curriculumOutcome: 'T.O.6.18 / Ahenk Unsurları',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    durationSec: 17,
    visualDescription:
      'Şiir okuyan sade stilize öğrenci figüründen çıkan düzenli ses dalgaları şiir satırlarıyla uyumlu biçimde dalgalanır ve ahenk kavramını somutlaştırır.',
    visualElements: [
      { id: 'reader-figure', label: 'Şiir Okuyan Öğrenci', role: 'hero' },
      { id: 'sound-waves', label: 'Ritmik Ses Dalgaları', role: 'visualization' },
      { id: 'ahenk-label', label: 'Ahenk = Ses Uyumu + Ritim', role: 'concept' },
    ],
    animations: [
      {
        id: 'wave-motion',
        target: 'sound-waves',
        type: 'pulse',
        startRatio: 0.0,
        endRatio: 1.0,
        description: 'Ses dalgaları düzenli ve ritmik biçimde hareket eder.',
      },
      {
        id: 'lines-sync',
        target: 'reader-figure',
        type: 'highlight',
        startRatio: 0.3,
        endRatio: 0.85,
        description: 'Şiir satırları ritim dalgalarıyla uyumlu şekilde vurgulanır.',
      },
    ],
    onScreenTexts: ['Ahenk = Ses Uyumu + Ritim'],
    narrationSegments: segs(
      { text: 'Bir şiiri sesli okuduğunda kulağına hoş gelen bir ritim hissedebilirsin.' },
      { text: 'Kelimelerin ve seslerin oluşturduğu bu uyum,' },
      { text: 'şiirin akıcı ve müzikal duyulmasını sağlar.' },
      { text: 'İşte şiirdeki bu ses uyumuna ve ritmik yapıya ahenk denir.' },
    ),
  }),

  // SAHNE 7 — KELİME TEKRARLARI AHENK OLUŞTURUR
  makeScene({
    id: 'poem-word-repetition',
    order: 7,
    title: 'Tekrarlar Şiire Ritim Katar',
    subtitle: 'Kelime tekrarının ritim ve vurgu etkisi',
    learningObjective: 'Kelime tekrarlarının şiirde ahenk ve vurgu oluşturduğunu kavratmak.',
    curriculumOutcome: 'T.O.6.18 / Kelime Tekrarı',
    phase: 'kavram-ogretimi',
    transition: 'crossfade',
    durationSec: 17,
    visualDescription:
      'Önce sade dizeler görünür; seslendirme ilerledikçe farklı satırlarda tekrarlanan "Bir" kelimesi aynı renkle ritmik biçimde vurgulanır ve üstte bağlantı yayları çizilerek görsel ritim kurulur.',
    visualElements: [
      { id: 'repetition-lines', label: 'Şiir Dizeleri', role: 'hero' },
      { id: 'repeated-tokens', label: 'Vurgulanan Tekrar Kelimeleri', role: 'annotation' },
      { id: 'rhythm-arcs', label: 'Ritim Bağlantı Yayları', role: 'diagram' },
    ],
    animations: [
      {
        id: 'pulse-repeated',
        target: 'repeated-tokens',
        type: 'highlight',
        startRatio: 0.2,
        endRatio: 0.9,
        description: 'Tekrarlanan kelimeler sırayla aynı renkle belirginleşir.',
      },
      {
        id: 'draw-rhythm-arcs',
        target: 'rhythm-arcs',
        type: 'draw',
        startRatio: 0.48,
        endRatio: 0.85,
        description: 'Tekrarlar arasında ritim yayları çizilir.',
      },
    ],
    onScreenTexts: ['Kelime Tekrarı = Ritim + Vurgu', 'Bir...'],
    narrationSegments: segs(
      { text: 'Şiirde ahenk oluşturan önemli unsurlardan biri de kelime tekrarlarıdır.' },
      { text: 'Bazı kelimeler veya ifadeler birden fazla kez kullanılır.' },
      { text: 'Bu tekrarlar şiire ritim kazandırır.' },
      { text: 'Aynı zamanda anlatılmak istenen duyguyu ve düşünceyi daha güçlü biçimde öne çıkarır.' },
    ),
  }),

  // SAHNE 8 — "BİR ELLERİ..." ŞİİR ÖRNEĞİ
  makeScene({
    id: 'poem-repetition-example',
    order: 8,
    title: 'Tekrarın Gücünü Keşfet',
    subtitle: '"Bir elleri..." örneği ve anlam katkısı',
    learningObjective:
      'Kelime tekrarının ritim oluşturduğunu ve bolluk-bereket düşüncesini pekiştirdiğini göstermek.',
    curriculumOutcome: 'T.O.6.18 / Ahenk ve Anlam',
    phase: 'uygulama',
    transition: 'layered-slide',
    durationSec: 21,
    visualDescription:
      'Dört dizelik şiirde ikinci dizedeki "Bir elleri süt olur" ve dördüncü dizedeki "Bir elleri peynir olur" ifadeleri sırayla vurgulanır, aralarında bağlantı çizgisi oluşur ve sonunda bolluk-bereket anlamı açılır.',
    visualElements: [
      { id: 'bir-elleri-poem', label: 'Dört Dizelik Şiir', role: 'hero' },
      { id: 'link-connector', label: 'Tekrar Bağlantı Çizgisi', role: 'diagram' },
      { id: 'meaning-note', label: 'Bolluk ve Bereket Vurgusu', role: 'concept' },
    ],
    animations: [
      {
        id: 'highlight-dize2',
        target: 'bir-elleri-poem',
        type: 'highlight',
        startRatio: 0.16,
        endRatio: 0.36,
        description: 'İkinci dizedeki "Bir elleri süt olur" vurgulanır.',
      },
      {
        id: 'highlight-dize4',
        target: 'bir-elleri-poem',
        type: 'highlight',
        startRatio: 0.36,
        endRatio: 0.56,
        description: 'Dördüncü dizedeki "Bir elleri peynir olur" vurgulanır.',
      },
      {
        id: 'connect-phrases',
        target: 'link-connector',
        type: 'draw',
        startRatio: 0.54,
        endRatio: 0.78,
        description: 'İki tekrar arasında bağlantı oku çizilir.',
      },
    ],
    onScreenTexts: ['"Bir elleri..." Tekrarı', 'Bolluk ve Bereket'],
    narrationSegments: segs(
      { text: 'Şimdi bu şiire dikkatle bakalım.' },
      { text: 'İkinci dizede "Bir elleri süt olur" ifadesini görüyoruz.' },
      { text: 'Dördüncü dizede ise "Bir elleri peynir olur" ifadesi tekrar ediyor.' },
      { text: 'Her iki dize de aynı sözlerle başlıyor.' },
      { text: 'Bu tekrar, şiirde ritim oluşturuyor.' },
      { text: 'Ayrıca bolluk ve bereket düşüncesini güçlendiriyor.' },
    ),
  }),

  // SAHNE 9 — ŞİİR VE DÜZYAZI
  makeScene({
    id: 'poem-prose-comparison',
    order: 9,
    title: 'Şiir mi, Düzyazı mı?',
    subtitle: 'Dizeler ve paragraf karşılaştırması',
    learningObjective: 'Şiir ve düzyazının biçimsel özelliklerini ayırt etmek.',
    curriculumOutcome: 'T.O.6.18 / Şiir ve Düzyazı',
    phase: 'karsilastirma',
    transition: 'camera-pan',
    durationSec: 17,
    visualDescription:
      'Solda şiir satırları alt alta açılırken sağda düzyazı cümlesi tek parça paragraf hâlinde belirir; iki metin türünün biçimsel farkı yan yana gösterilir.',
    visualElements: [
      { id: 'poem-column', label: 'Şiir Örneği', role: 'comparison' },
      { id: 'prose-column', label: 'Düzyazı Örneği', role: 'comparison' },
    ],
    animations: [
      {
        id: 'reveal-poem-side',
        target: 'poem-column',
        type: 'reveal',
        startRatio: 0.12,
        endRatio: 0.55,
        description: 'Şiir satırları ritmik vurguyla açılır.',
      },
      {
        id: 'reveal-prose-side',
        target: 'prose-column',
        type: 'reveal',
        startRatio: 0.62,
        endRatio: 0.92,
        description: 'Düzyazı tek parça hâlinde vurgulanır.',
      },
    ],
    onScreenTexts: ['Şiir: Dizeler ve Ahenk', 'Düzyazı: Cümleler ve Paragraflar'],
    narrationSegments: segs(
      { text: 'Şiir ve düzyazı, anlatım biçimleri bakımından birbirinden farklıdır.' },
      { text: 'Şiirde duygu ve hayaller dizelerle anlatılır.' },
      { text: 'Ahenk ve ritim önemli bir yer tutar.' },
      { text: 'Düzyazıda ise düşünce, bilgi veya olaylar tamamlanmış cümlelerle aktarılır.' },
    ),
  }),

  // SAHNE 10 — BİÇİMSEL FARKLARI DERİNLEŞTİRME
  makeScene({
    id: 'poem-prose-structure',
    order: 10,
    title: 'İki Metnin Yapısı',
    subtitle: 'Dikey dizilim mi, yatay paragraf mı?',
    learningObjective: 'Şiir ve düzyazının biçimsel özelliklerini karşılaştırmak.',
    curriculumOutcome: 'T.O.6.18 / Biçimsel Yapı',
    phase: 'kavram-ayrimi',
    transition: 'masked-reveal',
    durationSec: 18,
    visualDescription:
      'Düzyazı tarafında cümlelerin yatay paragraf akışı, şiir tarafında ise dizelerin alt alta dikey dizilimi ve dörtlük çerçevesi perspektif hareketiyle karşılaştırılır.',
    visualElements: [
      { id: 'prose-flow', label: 'Yatay Cümle–Paragraf Akışı', role: 'diagram' },
      { id: 'poem-stack', label: 'Dikey Dize–Dörtlük Düzeni', role: 'diagram' },
    ],
    animations: [
      {
        id: 'horizontal-prose-line',
        target: 'prose-flow',
        type: 'draw',
        startRatio: 0.14,
        endRatio: 0.42,
        description: 'Yatay cümle akışı çizilir.',
      },
      {
        id: 'vertical-poem-brackets',
        target: 'poem-stack',
        type: 'draw',
        startRatio: 0.42,
        endRatio: 0.78,
        description: 'Dikey dize sıralaması ve dörtlük çerçevesi oluşur.',
      },
    ],
    onScreenTexts: ['Şiir: Dize – Dörtlük', 'Düzyazı: Cümle – Paragraf'],
    narrationSegments: segs(
      { text: 'Bir gezi yazısından alınan paragrafı düşündüğümüzde' },
      { text: 'cümlelerin paragraf içinde yan yana ilerlediğini görürüz.' },
      { text: 'Şiirde ise dizeler alt alta sıralanır' },
      { text: 've çoğu zaman dörtlük gibi gruplar oluşturur.' },
      { text: 'Yani şiirde biçim ve ahenk,' },
      { text: 'düzyazıda ise cümle ve paragraf düzeni ön plana çıkar.' },
    ),
  }),

  // SAHNE 11 — BÜYÜK ÖZET
  makeScene({
    id: 'poem-concept-summary',
    order: 11,
    title: 'Şiirin Üç Önemli Özelliği',
    subtitle: 'Dize, dörtlük ve ahenk bağlantısı',
    learningObjective: 'Dize, dörtlük ve ahenk kavramlarını birbiriyle ilişkilendirmek.',
    curriculumOutcome: 'T.O.6.18 / Özet',
    phase: 'ozet',
    transition: 'zoom-through',
    durationSec: 17,
    visualDescription:
      'Üç kavram sırayla açılır: 1. Tek şiir satırı (Dize), 2. Dört satırın gruplanması (Dörtlük), 3. Ritmik ses dalgaları ve kelime tekrarı (Ahenk). Aralarında akış bağlantıları çizilir.',
    visualElements: [
      { id: 'sum-dize', label: 'Dize', role: 'concept' },
      { id: 'sum-dortluk', label: 'Dörtlük', role: 'concept' },
      { id: 'sum-ahenk', label: 'Ahenk', role: 'concept' },
    ],
    animations: [
      {
        id: 'connect-summary',
        target: 'sum-dortluk',
        type: 'draw',
        startRatio: 0.25,
        endRatio: 0.85,
        description: 'Üç kavram akış çizgileriyle tek kompozisyonda birleşir.',
      },
    ],
    onScreenTexts: ['Dize – Dörtlük – Ahenk'],
    narrationSegments: segs(
      { text: 'Şimdi öğrendiklerimizi hatırlayalım.' },
      { text: 'Şiiri oluşturan her satıra dize denir.' },
      { text: 'Dört dize bir araya gelerek dörtlüğü oluşturur.' },
      { text: 'Şiire ses uyumu, ritim ve akıcılık kazandıran özelliğe ise ahenk denir.' },
      { text: 'Kelime tekrarları da ahenk oluşmasına katkı sağlar.' },
    ),
  }),

  // SAHNE 12 — KONTROL SORUSU
  makeScene({
    id: 'poem-final-knowledge-check',
    order: 12,
    title: 'Öğrendiklerini Uygula',
    subtitle: 'Bu şiir kaç dize ve kaç dörtlükten oluşur?',
    learningObjective: 'Şiirin biçimsel özelliklerini belirleyebilmek.',
    curriculumOutcome: 'T.O.6.18 / Değerlendirme',
    phase: 'degerlendirme',
    transition: 'crossfade',
    durationSec: 21,
    visualDescription:
      'Yeni bir dört dizelik şiir gösterilir. 4 saniyelik düşünme süresinin ardından dört satır tek tek sayılıp dörtlük çerçevesi içine alınır ve 4 Dize – 1 Dörtlük sonucu belirir.',
    visualElements: [
      { id: 'final-poem', label: 'Sabah Güneşi Şiiri', role: 'hero' },
      { id: 'final-timer', label: 'Düşünme Sayacı (4 sn)', role: 'overlay' },
      { id: 'final-answer', label: '4 Dize – 1 Dörtlük', role: 'output' },
    ],
    animations: [
      {
        id: 'reveal-final-frame',
        target: 'final-answer',
        type: 'draw',
        startRatio: 0.62,
        endRatio: 0.92,
        description: 'Düşünme süresi bittikten sonra satırlar sayılıp çerçevelenir.',
      },
    ],
    onScreenTexts: ['Kaç Dize? Kaç Dörtlük?', '4 Dize – 1 Dörtlük'],
    narrationSegments: segs(
      { text: 'Şimdi kendini deneyelim.' },
      { text: 'Ekrandaki şiir parçasına dikkatlice bak.' },
      { text: 'Kaç dize görüyorsun?' },
      { text: 'Bu dizeler kaç dörtlük oluşturuyor?', pauseAfterSec: 4 },
      { text: 'Evet, dört dize ve bir dörtlük!' },
      { text: 'Çünkü şiirde dört ayrı satır bulunuyor ve bu satırlar bir dörtlük meydana getiriyor.' },
    ),
  }),

  // SAHNE 13 — KAPANIŞ: DÜŞÜN VE YORUMLA
  makeScene({
    id: 'poem-reflection-ending',
    order: 13,
    title: 'Şiir mi, Düzyazı mı?',
    subtitle: 'Düşün ve kendi fikrini oluştur',
    learningObjective:
      'Öğrencinin şiir ve düzyazının okuyucu üzerindeki etkisini düşünmesini sağlamak.',
    curriculumOutcome: 'T.O.6.18 / Yorumlama',
    phase: 'dusunme-ve-degerlendirme',
    transition: 'fade',
    durationSec: 17,
    visualDescription:
      'Şiir kâğıdı ve düzyazı sayfası eşit ağırlıkta yan yana yer alır. Kamera iki metin arasında yavaşça hareket ederken merkezde açık uçlu düşünme sorusu kalır.',
    visualElements: [
      { id: 'ending-poem', label: 'Şiir Sayfası', role: 'comparison' },
      { id: 'ending-prose', label: 'Düzyazı Sayfası', role: 'comparison' },
      { id: 'ending-question', label: 'Düşünme Sorusu', role: 'hero' },
    ],
    animations: [
      {
        id: 'camera-drift',
        target: 'ending-question',
        type: 'parallax',
        startRatio: 0.0,
        endRatio: 1.0,
        description: 'Kamera iki metin arasında yumuşak derinlik hareketi yapar.',
      },
    ],
    onScreenTexts: ['Şiir mi, Düzyazı mı?', 'Bir duyguyu şiirle mi, düzyazıyla mı anlatmak daha etkili?'],
    narrationSegments: segs(
      { text: 'Son olarak sana bir soru bırakalım.' },
      { text: 'Sence bir duyguyu veya düşünceyi şiirle anlatmak mı,' },
      { text: 'yoksa düzyazıyla anlatmak mı okuyucu üzerinde daha güçlü bir etki bırakır?' },
      { text: 'İki anlatım biçimini düşün ve kendi fikrini oluştur.' },
      { text: 'Çünkü bazen aynı duygu, farklı anlatım biçimleriyle bambaşka etkiler oluşturabilir.' },
    ),
  }),
];

export const siirBilgisiDizeDortlukVeAhenkProject: PreviewLessonProject = {
  id: 'siir-bilgisi-dize-dortluk-ve-ahenk',
  slug: 'siir-bilgisi-dize-dortluk-ve-ahenk',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Türkçe',
  unitLabel: 'Farklı Dünyalar',
  topicTitle: 'Şiir Bilgisi: Dize, Dörtlük ve Ahenk',
  sourceRoute: '/6-sinif/turkce/farkli-dunyalar/siir-bilgisi-dize-dortluk-ve-ahenk',
  outcomes: [
    'Şiiri oluşturan her bir satıra dize (mısra) dendiğini kavrar.',
    'Dörder dizelik bölümlere dörtlük dendiğini belirler ve dize–dörtlük sayısını ilişkilendirir.',
    'Şiirde ses uyumu, ritim ve kelime tekrarlarının ahenk oluşturduğunu fark eder.',
    'Şiir ve düzyazının biçimsel özelliklerini karşılaştırır.',
  ],
  chapters: siirBilgisiDizeDortlukVeAhenkChapters,
  scenes,
};
