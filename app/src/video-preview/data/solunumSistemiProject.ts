import type {
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const LAB_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '';

const C = {
  o2: '#0284C7',
  co2: '#EA580C',
  teal: '#0D9488',
  amber: '#D97706',
  green: '#059669',
  rose: '#E11D48',
  indigo: '#4F46E5',
} as const;

function joinSegments(segments: PreviewNarrationSegment[]): string {
  return segments
    .map((s) => s.text.trim())
    .filter(Boolean)
    .join(' ');
}

function estimateDurationSec(segments: PreviewNarrationSegment[], minSec = 14): number {
  const text = joinSegments(segments);
  const words = text.split(/\s+/).filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + (s.pauseAfterSec ?? 0), 0);
  return Math.max(minSec, Math.ceil(words / 2.05 + pauses + 2));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'narrationScript' | 'durationSec' | 'backgroundGradient' | 'badgeLabel'
  > & {
    narrationSegments: PreviewNarrationSegment[];
    durationSec?: number;
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE_LABEL,
    backgroundGradient: LAB_BG,
    narrationScript: joinSegments(def.narrationSegments),
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
  };
}

export const solunumSistemiProject: PreviewLessonProject = {
  id: 'preview-solunum-sistemi',
  slug: 'solunum-sistemi',
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Vücudumuzdaki Sistemler',
  topicTitle: 'Solunum Sistemi',
  sourceRoute:
    'https://www.derstakip.net/7-sinif/fen-bilimleri/vucudumuzdaki-sistemler/solunum-sistemi',
  outcomes: [
    'FB.7.3.6 — Solunum sisteminin yapı ve organlarını, gaz değişimini ve soluk alıp verme mekanizmasını açıklar.',
    'FB.7.3.7 — Solunum sistemi sağlığını koruma yollarını ve bağımlılıkla mücadele kaynaklarını değerlendirir.',
  ],
  chapters: [
    {
      id: 'ch-yolculuk',
      title: 'Bölüm 1: Bir Nefesin Yolculuğu',
      subtitle: 'Burundan alveollere havanın izlediği yol ve gaz değişimi',
      sceneIds: [
        'breathing-mystery',
        'respiratory-system-overview',
        'nose-protection',
        'upper-airway-route',
        'trachea-cartilage',
        'bronchi-branching',
        'bronchiole-network',
        'alveoli-anatomy',
        'gas-exchange',
        'tree-analogy',
        'lung-lobes',
      ],
    },
    {
      id: 'ch-mekanizma',
      title: 'Bölüm 2: Nasıl Nefes Alıp Veriyoruz?',
      subtitle: 'Diyafram, kaburga kasları ve akciğer hacmi değişimi',
      sceneIds: [
        'diaphragm-location',
        'inhalation-mechanism',
        'exhalation-mechanism',
        'breathing-comparison',
      ],
    },
    {
      id: 'ch-saglik',
      title: 'Bölüm 3: Solunum Sağlığımızı Koruyalım',
      subtitle: 'Günlük alışkanlıklar, tütünün zararları ve destek kaynakları',
      sceneIds: [
        'healthy-weight',
        'clean-air-exercise',
        'nose-vs-mouth',
        'smoking-harm',
        'addiction-definition',
        'green-crescent-support',
      ],
    },
    {
      id: 'ch-arastirma-final',
      title: 'Bölüm 4: Bilgiyi Doğrulama ve Pekiştirme',
      subtitle: 'Araştırma adımları, Yeşil Dedektör ve kontrol soruları',
      sceneIds: ['health-information-research', 'green-detector', 'final-review'],
    },
  ],
  scenes: [
    makeScene({
      id: 'breathing-mystery',
      order: 1,
      title: 'Bir Nefesin Yolculuğu',
      subtitle: 'Oksijen içeri, karbondioksit dışarı',
      learningObjective:
        'Solunum sisteminin temel görevini ve oksijen-karbondioksit ilişkisini kavramak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'merak-uyandirma',
      transition: 'zoom-through',
      accentColor: C.o2,
      visualDescription:
        'Açık mavi bilimsel ortamda insan vücudunun yarı saydam silüeti. Mavi oksijen parçacıkları burundan içeri girer, göğüs kafesi genişler ve turuncu karbondioksit parçacıkları dışarı çıkar.',
      visualElements: [
        { id: 'silhouette', label: 'İnsan silüeti', role: 'hero' },
        { id: 'o2-stream', label: 'Oksijen akımı', role: 'input' },
        { id: 'co2-stream', label: 'Karbondioksit çıkışı', role: 'output' },
      ],
      animations: [
        {
          id: 'zoom-inhale',
          target: 'silhouette',
          type: 'camera-zoom',
          startRatio: 0,
          endRatio: 1,
          description: 'Kamera göğüs bölgesine yaklaşır ve akciğerler nefes ritmiyle genişler.',
        },
      ],
      onScreenTexts: ['Bir Nefesin Yolculuğu', 'Oksijen içeri, karbondioksit dışarı'],
      narrationSegments: [
        { text: 'Şimdi derin bir nefes al.' },
        { text: 'Peki, dışarıdan aldığın bu hava vücudunun içinde nereye gidiyor?' },
        { text: 'Akciğerlerine ulaştıktan sonra neler oluyor?' },
        {
          text: 'Üstelik vücudumuz yalnızca oksijen almıyor, aynı zamanda oluşan karbondioksidi de dışarı atıyor.',
        },
        { text: 'Gel, bir nefesin vücudumuzdaki yolculuğunu birlikte keşfedelim.' },
      ],
    }),
    makeScene({
      id: 'respiratory-system-overview',
      order: 2,
      title: 'Solunum Organları',
      subtitle: 'Burundan akciğerlere sıralı hava yolu',
      learningObjective:
        'Solunum sisteminin organlarını ve vücut içindeki genel konumlarını tanımlamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'kavram-ogretimi',
      transition: 'camera-pan',
      accentColor: C.teal,
      visualDescription:
        'İnsan gövdesinin anatomik modeli üzerinde burun, yutak, gırtlak, soluk borusu ve akciğerler sırayla aydınlanır.',
      visualElements: [
        { id: 'body-map', label: 'Solunum sistemi modeli', role: 'hero' },
        { id: 'organ-labels', label: 'Organ etiketleri', role: 'label' },
      ],
      animations: [
        {
          id: 'route-reveal',
          target: 'body-map',
          type: 'draw',
          startRatio: 0,
          endRatio: 1,
          description: 'Hava akım rotası burundan akciğerlere doğru ilerler.',
        },
      ],
      onScreenTexts: ['Burun', 'Yutak', 'Gırtlak', 'Soluk borusu', 'Akciğerler'],
      narrationSegments: [
        {
          text: 'Solunum sistemimiz, havanın vücudumuza girdiği burundan başlayarak akciğerlere kadar uzanan bir yol oluşturur.',
        },
        { text: 'Bu yol üzerinde burun, yutak, gırtlak, soluk borusu ve akciğerler görev yapar.' },
        { text: 'Şimdi havanın izleyeceği bu yolu yakından inceleyelim.' },
      ],
    }),
    makeScene({
      id: 'nose-protection',
      order: 3,
      title: 'Burunun Üç Görevi',
      subtitle: 'Temizler, nemlendirir ve ısıtır',
      learningObjective:
        'Burunun havayı nemlendirme, ısıtma ve süzme görevlerini açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'kavram-ogretimi',
      transition: 'masked-reveal',
      accentColor: C.o2,
      visualDescription:
        'Yandan burun kesitinde burun kıllarının tozları tutması, mukus sıvısının nemlendirmesi ve kılcal damarların ısıtması canlandırılır.',
      visualElements: [
        { id: 'nose-section', label: 'Burun anatomik kesiti', role: 'diagram' },
        { id: 'tasks', label: 'Üç koruyucu görev', role: 'supporting' },
      ],
      animations: [
        {
          id: 'filter-anim',
          target: 'nose-section',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Toz parçacıkları kıllarda tutulur, temiz hava ilerler.',
        },
      ],
      onScreenTexts: ['Temizler', 'Nemlendirir', 'Isıtır'],
      narrationSegments: [
        { text: 'Havanın vücudumuza girdiği ilk solunum organı burundur.' },
        { text: 'Ancak burnumuz yalnızca havanın geçmesini sağlamaz.' },
        { text: 'İçindeki kıllar tozları ve mikropları tutar.' },
        { text: 'Mukus adı verilen sıvı havayı nemlendirir.' },
        { text: 'Burundaki kılcal damarlar ise havanın ısınmasına yardımcı olur.' },
        { text: 'Böylece akciğerlerimize ulaşan hava hazırlanmış olur.' },
      ],
    }),
    makeScene({
      id: 'upper-airway-route',
      order: 4,
      title: 'Yutak, Gırtlak ve Soluk Borusu',
      subtitle: 'Üst solunum yollarındaki geçiş sırası',
      learningObjective:
        'Yutak, gırtlak ve soluk borusunun yapı ve görevlerini açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'konu-anlatimi',
      transition: 'zoom-through',
      accentColor: C.teal,
      visualDescription:
        'Boğaz anatomik kesitinde hava burundan yutağa, ardından ses tellerinin titreştiği gırtlağa ve soluk borusuna ilerler.',
      visualElements: [
        { id: 'upper-airway', label: 'Üst solunum yolu kesiti', role: 'diagram' },
        { id: 'vocal-cords', label: 'Ses telleri', role: 'detail' },
      ],
      animations: [
        {
          id: 'airway-flow',
          target: 'upper-airway',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Hava parçacıkları aşağı ilerlerken ses telleri titreşir.',
        },
      ],
      onScreenTexts: ['Yutak: Geçiş', 'Gırtlak: Ses telleri', 'Soluk borusu: Hava yolu'],
      narrationSegments: [
        { text: 'Burundan geçen hava önce yutağa ulaşır.' },
        { text: 'Yutak, havanın ilerlemesini sağlayan geçiş bölgesidir.' },
        { text: 'Ardından esnek kıkırdak yapılı gırtlağa gelir.' },
        { text: 'Gırtlağın içinde ses telleri bulunur.' },
        { text: 'Hava buradan soluk borusuna aktarılır ve akciğerlere doğru ilerlemeye devam eder.' },
      ],
    }),
    makeScene({
      id: 'trachea-cartilage',
      order: 5,
      title: 'Kıkırdak Halkaların Görevi',
      subtitle: 'Soluk borusunu açık tutan yapı',
      learningObjective:
        'Soluk borusundaki kıkırdak halkaların yapısal işlevini anlamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'kavram-ogretimi',
      transition: 'scale-morph',
      accentColor: C.indigo,
      visualDescription:
        'Soluk borusuna yakından bakılır; çevresindeki C şekilli kıkırdak halkalar ve borunun açık kalan iç boşluğu vurgulanır.',
      visualElements: [
        { id: 'trachea-rings', label: 'Kıkırdak halkalar', role: 'hero' },
        { id: 'lumen', label: 'Açık hava kanalı', role: 'detail' },
      ],
      animations: [
        {
          id: 'rings-highlight',
          target: 'trachea-rings',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Kıkırdak halkalar katmanlı biçimde belirginleşir.',
        },
      ],
      onScreenTexts: ['Kıkırdak halkalar', 'Hava yolunu açık tutar'],
      narrationSegments: [
        { text: 'Soluk borusuna biraz daha yakından bakalım.' },
        { text: 'Dışarıdan bakıldığında düz bir boruya benzese de çevresinde kıkırdak halkalar bulunur.' },
        { text: 'Bu halkalar soluk borusunun açık kalmasına yardımcı olur.' },
        { text: 'Böylece hava akışı kesintiye uğramadan akciğerlere doğru ilerleyebilir.' },
      ],
    }),
    makeScene({
      id: 'bronchi-branching',
      order: 6,
      title: 'Bronşların Oluşumu',
      subtitle: 'Havanın iki akciğere dağıtılması',
      learningObjective:
        'Soluk borusunun iki bronşa ayrılmasını ve bronşların akciğerlerle bağlantısını kavramak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'konu-anlatimi',
      transition: 'camera-pan',
      accentColor: C.o2,
      visualDescription:
        'Soluk borusu iki kola (bronşlara) ayrılır ve mavi hava akımı sağ ve sol akciğere yönlendirilir.',
      visualElements: [
        { id: 'bronchi', label: 'Sağ ve sol bronşlar', role: 'diagram' },
        { id: 'lungs', label: 'Akciğerler', role: 'supporting' },
      ],
      animations: [
        {
          id: 'split-flow',
          target: 'bronchi',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Hava akımı iki bronşa ayrılarak akciğerlere dağılır.',
        },
      ],
      onScreenTexts: ['Bronş', 'Sağ akciğer', 'Sol akciğer'],
      narrationSegments: [
        { text: 'Soluk borusu akciğerlere ulaşırken iki kola ayrılır.' },
        { text: 'Bu kollara bronş adı verilir.' },
        { text: 'Bronşlardan biri sağ akciğere, diğeri sol akciğere ilerler.' },
        { text: 'Böylece soluk borusundan gelen hava iki akciğere dağıtılmış olur.' },
      ],
    }),
    makeScene({
      id: 'bronchiole-network',
      order: 7,
      title: 'Bronşçuklar',
      subtitle: 'Akciğer içindeki ince dallanma ağı',
      learningObjective:
        'Bronşların akciğer içinde daha küçük bronşçuklara ayrıldığını anlamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'derinlestirme',
      transition: 'zoom-through',
      accentColor: C.teal,
      visualDescription:
        'Kamera akciğer içine girer; bronşların ince bronşçuklara ayrılması ve uçlardaki alveol kümelerinin belirmesi gösterilir.',
      visualElements: [
        { id: 'bronchiole-tree', label: 'Bronşçuk ağı', role: 'diagram' },
        { id: 'alveoli-preview', label: 'Alveol uçları', role: 'detail' },
      ],
      animations: [
        {
          id: 'branch-draw',
          target: 'bronchiole-tree',
          type: 'draw',
          startRatio: 0,
          endRatio: 1,
          description: 'Dallar uçlara doğru çizilerek alveollere ulaşır.',
        },
      ],
      onScreenTexts: ['Bronş', 'Bronşçuk', 'Alveole doğru'],
      narrationSegments: [
        { text: 'Şimdi akciğerin içine doğru ilerleyelim.' },
        { text: 'Bronşlar burada giderek daha küçük kanallara ayrılır.' },
        { text: 'Bu ince hava yollarına bronşçuk adı verilir.' },
        { text: 'Bronşçuklar, havanın akciğerin derin bölgelerine ulaşmasını sağlar.' },
        { text: 'Uç kısımlarında ise birazdan inceleyeceğimiz alveoller bulunur.' },
      ],
    }),
    makeScene({
      id: 'alveoli-anatomy',
      order: 8,
      title: 'Alveoller',
      subtitle: 'Kılcal damarlarla sarılı hava kesecikleri',
      learningObjective:
        'Alveollerin yapısını ve kılcal damarlarla çevrili olduğunu tanımlamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'kavram-ogretimi',
      transition: 'iris-reveal',
      accentColor: C.o2,
      visualDescription:
        'Bronşçuk ucundaki alveol kümesine ve tek bir alveolü saran kılcal damar ağına makro yakınlaşma yapılır.',
      visualElements: [
        { id: 'alveolus', label: 'Alveol keseciği', role: 'hero' },
        { id: 'capillary', label: 'Kılcal damar ağı', role: 'supporting' },
      ],
      animations: [
        {
          id: 'alveolus-zoom',
          target: 'alveolus',
          type: 'camera-zoom',
          startRatio: 0,
          endRatio: 1,
          description: 'Tek alveol ve çevresindeki ince damar ağı büyütülür.',
        },
      ],
      onScreenTexts: ['Alveol', 'Kılcal damar', 'Gaz değişimi'],
      narrationSegments: [
        { text: 'İşte solunum sisteminin en önemli noktalarından biri!' },
        { text: 'Bronşçukların uçlarında alveol adı verilen küçük hava kesecikleri bulunur.' },
        { text: 'Bu keseciklerin çevresi çok ince kılcal damarlarla sarılmıştır.' },
        {
          text: 'Havanın içindeki oksijenin kana geçtiği ve kandaki karbondioksidin alveole ulaştığı yer tam olarak burasıdır.',
        },
      ],
    }),
    makeScene({
      id: 'gas-exchange',
      order: 9,
      title: 'Alveollerde Gaz Değişimi',
      subtitle: 'Oksijen kana, karbondioksit alveole',
      learningObjective:
        'Oksijenin alveollerden kana, karbondioksidin kandan alveollere geçişini açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'sistem-mantigi',
      transition: 'layered-slide',
      accentColor: C.co2,
      visualDescription:
        'Alveol ve kılcal damar kesitinde önce mavi oksijen parçacıkları kana geçer, ardından turuncu karbondioksit parçacıkları ters yönde alveole girer.',
      visualElements: [
        { id: 'wall', label: 'Alveol duvarı', role: 'diagram' },
        { id: 'o2-transfer', label: 'Oksijen geçişi', role: 'input' },
        { id: 'co2-transfer', label: 'Karbondioksit geçişi', role: 'output' },
      ],
      animations: [
        {
          id: 'two-way-exchange',
          target: 'wall',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Gazlar anlatım sırasıyla ince duvardan zıt yönlerde geçer.',
        },
      ],
      onScreenTexts: ['Oksijen → Kan', 'Karbondioksit → Alveol'],
      narrationSegments: [
        { text: 'Şimdi gerçek gaz değişimini izleyelim.' },
        { text: 'Alveolün içindeki oksijen, ince duvarı geçerek çevresindeki kılcal damarlara ve kana geçer.' },
        { text: 'Kanda taşınan karbondioksit ise ters yönde ilerleyerek alveole ulaşır.' },
        { text: 'Böylece oksijen kana alınırken karbondioksit dışarı atılmak üzere hazırlanır.' },
      ],
    }),
    makeScene({
      id: 'tree-analogy',
      order: 10,
      title: 'Ağaç Gibi Dallanan Yapı',
      subtitle: 'Temsilî benzetim: gövde, dallar ve yapraklar',
      learningObjective:
        'Soluk borusu, bronşlar ve alveoller arasındaki dallanma ilişkisini benzetimle pekiştirmek.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'karsilastirma',
      transition: 'scale-morph',
      accentColor: C.green,
      visualDescription:
        'Temsilî bir ağaç modeli ile solunum sistemi yan yana eşleştirilir: gövde soluk borusu, dallar bronş, yaprak kümeleri alveol.',
      visualElements: [
        { id: 'tree', label: 'Ağaç modeli (temsilî)', role: 'comparison' },
        { id: 'airway-match', label: 'Solunum eşleştirmesi', role: 'diagram' },
      ],
      animations: [
        {
          id: 'match-lines',
          target: 'airway-match',
          type: 'draw',
          startRatio: 0,
          endRatio: 1,
          description: 'İki yapı arasında eşleştirme çizgileri sırayla belirir.',
        },
      ],
      onScreenTexts: ['Gövde = Soluk borusu', 'Dallar = Bronş', 'Yapraklar = Alveol'],
      narrationSegments: [
        { text: 'Solunum sistemindeki dallanmayı anlamak için bir ağacı düşün.' },
        { text: 'Ağacın gövdesi soluk borusuna benzer.' },
        { text: 'Gövdeden ayrılan dallar bronşları temsil eder.' },
        { text: 'Dalların uçlarında bulunan yapraklar ise alveollere benzetilebilir.' },
        { text: 'Büyük kanaldan küçük yapılara doğru nasıl dağıldığını kolayca hatırlayabilirsin.' },
      ],
    }),
    makeScene({
      id: 'lung-lobes',
      order: 11,
      title: 'Akciğerlerin Yapısı',
      subtitle: 'Sağ akciğer 3 lop, sol akciğer 2 lop',
      learningObjective:
        'Sağ ve sol akciğerin lop sayısını ve boyut farkını açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'karsilastirma',
      transition: 'camera-pan',
      accentColor: C.rose,
      visualDescription:
        'Sağ akciğer 3 lopuyla daha büyük, sol akciğer kalbin yerleşimi nedeniyle 2 lopuyla daha küçük olarak karşılaştırılır.',
      visualElements: [
        { id: 'right-lung', label: 'Sağ akciğer (3 lop)', role: 'comparison' },
        { id: 'left-lung', label: 'Sol akciğer (2 lop)', role: 'comparison' },
        { id: 'heart-pos', label: 'Kalp konumu', role: 'detail' },
      ],
      animations: [
        {
          id: 'lobe-highlight',
          target: 'right-lung',
          type: 'highlight',
          startRatio: 0,
          endRatio: 1,
          description: 'Loplar sırayla vurgulanır ve kalp görünür olur.',
        },
      ],
      onScreenTexts: ['Sağ: 3 lop', 'Sol: 2 lop'],
      narrationSegments: [
        { text: 'Akciğerlerimiz göğüs kafesimizin içinde bulunur ve süngerimsi bir yapıya sahiptir.' },
        { text: 'Fakat sağ ve sol akciğerimiz tamamen aynı değildir.' },
        { text: 'Sağ akciğer üç lopludur ve daha büyüktür.' },
        { text: 'Sol akciğer ise kalbin yerleştiği alan nedeniyle iki lopludur.' },
        { text: 'Bu nedenle iki akciğer arasında yapısal bir fark bulunur.' },
      ],
    }),
    makeScene({
      id: 'diaphragm-location',
      order: 12,
      title: 'Diyafram Kasının Konumu',
      subtitle: 'Göğüs ve karın boşluğu arasındaki kas',
      learningObjective:
        'Diyaframın anatomik konumunu ve solunumdaki temel görevini tanımlamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'kavram-ogretimi',
      transition: 'layered-slide',
      accentColor: C.amber,
      visualDescription:
        'Göğüs ve karın boşluğu kesitinde akciğerlerin hemen altında yer alan diyafram kası vurgulanır ve hafifçe hareket eder.',
      visualElements: [
        { id: 'diaphragm', label: 'Diyafram kası', role: 'hero' },
        { id: 'cavities', label: 'Göğüs ve karın boşlukları', role: 'diagram' },
      ],
      animations: [
        {
          id: 'diaphragm-focus',
          target: 'diaphragm',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Diyafram aydınlanır ve nefes hareketini gösterir.',
        },
      ],
      onScreenTexts: ['Diyafram', 'Göğüs ve karın boşluğu arasındaki kas'],
      narrationSegments: [
        { text: 'Akciğerlerimizin alt tarafında önemli bir kas bulunur: Diyafram.' },
        { text: 'Diyafram, göğüs boşluğu ile karın boşluğunu birbirinden ayırır.' },
        { text: 'Soluk alıp verirken şekli değişir.' },
        {
          text: 'Bu hareket sayesinde göğüs boşluğunun hacmi değişir ve akciğerlerimizin hava alıp vermesi sağlanır.',
        },
      ],
    }),
    makeScene({
      id: 'inhalation-mechanism',
      order: 13,
      title: 'Soluk Alma',
      subtitle: 'Diyafram düzleşir, göğüs kafesi genişler',
      learningObjective:
        'Soluk alma sırasında diyafram, kaburga kasları, göğüs kafesi ve akciğer hacmindeki değişimleri açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'sistem-mantigi',
      transition: 'crossfade',
      accentColor: C.o2,
      visualDescription:
        'Kubbe hâlindeki diyafram kasılarak aşağı düzleşir, kaburgalar dışa açılır, akciğer hacmi büyür ve mavi hava parçacıkları içeri dolar.',
      visualElements: [
        { id: 'ribcage-in', label: 'Göğüs kafesi', role: 'diagram' },
        { id: 'diaphragm-in', label: 'Diyafram düzleşmesi', role: 'hero' },
      ],
      animations: [
        {
          id: 'inhale-motion',
          target: 'diaphragm-in',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Diyafram aşağı iner, akciğer genişler ve hava girer.',
        },
      ],
      onScreenTexts: ['Diyafram düzleşir', 'Göğüs kafesi genişler', 'Hava içeri girer'],
      narrationSegments: [
        { text: 'Şimdi nefes alırken vücudumuzda neler olduğuna bakalım.' },
        { text: 'Diyafram kası kasılır ve aşağı doğru düzleşir.' },
        { text: 'Kaburga kasları da kasılarak göğüs kafesinin genişlemesini sağlar.' },
        { text: 'Göğüs boşluğunun hacmi artınca akciğerler genişler ve içeri hava dolar.' },
        { text: 'İşte soluk alma böyle gerçekleşir.' },
      ],
    }),
    makeScene({
      id: 'exhalation-mechanism',
      order: 14,
      title: 'Soluk Verme',
      subtitle: 'Diyafram kubbeleşir, göğüs kafesi daralır',
      learningObjective:
        'Soluk verme sırasında diyafram, kaburga kasları ve akciğer hacmindeki değişimleri açıklamak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'sistem-mantigi',
      transition: 'scale-morph',
      accentColor: C.co2,
      visualDescription:
        'Genişlemiş göğüs kafesinde diyafram gevşeyerek yukarı doğru kubbeleşir, kaburgalar içe kapanır ve turuncu karbondioksit parçacıkları dışarı çıkar.',
      visualElements: [
        { id: 'ribcage-out', label: 'Göğüs kafesi', role: 'diagram' },
        { id: 'diaphragm-out', label: 'Diyafram kubbeleşmesi', role: 'hero' },
      ],
      animations: [
        {
          id: 'exhale-motion',
          target: 'diaphragm-out',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Diyafram yukarı kubbeleşir, akciğer daralır ve hava çıkar.',
        },
      ],
      onScreenTexts: ['Diyafram kubbeleşir', 'Göğüs kafesi daralır', 'Hava dışarı çıkar'],
      narrationSegments: [
        { text: 'Şimdi nefesimizi dışarı verelim.' },
        { text: 'Bu sırada diyafram kası gevşer ve yeniden kubbe şeklini alır.' },
        { text: 'Kaburga kasları gevşer ve göğüs kafesi daralır.' },
        { text: 'Akciğerlerin hacmi azalır.' },
        { text: 'Böylece içindeki hava, karbondioksitle birlikte dışarı atılır.' },
      ],
    }),
    makeScene({
      id: 'breathing-comparison',
      order: 15,
      title: 'Soluk Alma ve Soluk Verme',
      subtitle: 'Birbirinin tersi iki mekanik hareket',
      learningObjective:
        'İki solunum hareketini diyafram şekli ve akciğer hacmi bakımından karşılaştırmak.',
      curriculumOutcome: 'FB.7.3.6',
      phase: 'karsilastirma',
      transition: 'wipe-up',
      accentColor: C.teal,
      visualDescription:
        'Sol tarafta soluk alma, sağ tarafta önce soluk önizleme sonra netleşen soluk verme modeli diyafram ve hacim farklarıyla karşılaştırılır.',
      visualElements: [
        { id: 'inhale-panel', label: 'Soluk alma modeli', role: 'comparison' },
        { id: 'exhale-panel', label: 'Soluk verme modeli', role: 'comparison' },
      ],
      animations: [
        {
          id: 'compare-motion',
          target: 'exhale-panel',
          type: 'compare',
          startRatio: 0,
          endRatio: 1,
          description: 'Önce soluk alma, ardından soluk verme mekanizması vurgulanır.',
        },
      ],
      onScreenTexts: ['SOLUK ALMA: Düzleşme / Genişleme', 'SOLUK VERME: Kubbeleşme / Daralma'],
      narrationSegments: [
        { text: 'Şimdi iki hareketi karşılaştıralım.' },
        { text: 'Soluk alırken diyafram kasılır ve düzleşir.' },
        { text: 'Göğüs kafesi genişler, akciğer hacmi artar.' },
        { text: 'Soluk verirken ise diyafram gevşer ve kubbeleşir.' },
        { text: 'Göğüs kafesi daralır, akciğer hacmi azalır.' },
        { text: 'Kısacası bu iki hareket birbirinin tersidir.' },
      ],
    }),
    makeScene({
      id: 'healthy-weight',
      order: 16,
      title: 'Sağlıklı Beslenmenin Önemi',
      subtitle: 'Dengeli beslenme ve rahat diyafram hareketi',
      learningObjective:
        'Dengeli beslenme ve aşırı kilodan kaçınmanın diyafram hareketine katkısını açıklamak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'konu-anlatimi',
      transition: 'layered-slide',
      accentColor: C.green,
      visualDescription:
        'Dengeli besin gruplarından oluşan tabak şeması ile diyaframın rahat hareket etmesini gösteren göğüs kesiti birlikte sunulur.',
      visualElements: [
        { id: 'plate', label: 'Dengeli tabak', role: 'supporting' },
        { id: 'diaphragm-health', label: 'Rahat diyafram hareketi', role: 'diagram' },
      ],
      animations: [
        {
          id: 'healthy-reveal',
          target: 'diaphragm-health',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Besin grupları açılır, ardından diyafram rahatça hareket eder.',
        },
      ],
      onScreenTexts: ['Dengeli beslen', 'Sağlıklı kilonu koru'],
      narrationSegments: [
        { text: 'Solunum sistemimizi korumak için vücudumuzun genel sağlığına da dikkat etmeliyiz.' },
        { text: 'Dengeli beslenmek ve aşırı kilodan kaçınmak önemlidir.' },
        { text: 'Çünkü aşırı kilo, diyaframın rahat hareket etmesini zorlaştırabilir.' },
        {
          text: 'Sağlıklı beslenme alışkanlıkları ise solunum hareketlerinin daha rahat gerçekleşmesine katkı sağlar.',
        },
      ],
    }),
    makeScene({
      id: 'clean-air-exercise',
      order: 17,
      title: 'Temiz Hava ve Egzersiz',
      subtitle: 'Temiz ortam, düzenli hareket ve havalandırma',
      learningObjective:
        'Temiz havada egzersiz yapmanın ve kirli ortamlardan uzak durmanın önemini kavramak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'konu-anlatimi',
      transition: 'camera-pan',
      accentColor: C.o2,
      visualDescription:
        'Açık havada yürüyüş ve egzersiz paneli ile tozlu kapalı odanın penceresinin açılıp havalandırılması canlandırılır.',
      visualElements: [
        { id: 'outdoor', label: 'Temiz hava ve egzersiz', role: 'hero' },
        { id: 'window', label: 'Oda havalandırma', role: 'process' },
      ],
      animations: [
        {
          id: 'ventilate',
          target: 'window',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Pencere açılır, tozlu hava yerini temiz hava akımına bırakır.',
        },
      ],
      onScreenTexts: ['Temiz hava', 'Düzenli egzersiz', 'Havalandırma'],
      narrationSegments: [
        { text: 'Solunum sağlığımız için temiz havada yürüyüş yapmak ve egzersiz yapmak önemlidir.' },
        { text: 'Kirli ve tozlu ortamlardan uzak durmalıyız.' },
        { text: 'Bulunduğumuz ortamları düzenli olarak havalandırmalıyız.' },
        { text: 'Böylece soluduğumuz havanın daha temiz olmasına yardımcı oluruz.' },
      ],
    }),
    makeScene({
      id: 'nose-vs-mouth',
      order: 18,
      title: 'Burundan Nefes Almanın Önemi',
      subtitle: 'Soğuk havada burnun üçlü koruması',
      learningObjective:
        'Burundan nefes almanın havayı ısıtma, nemlendirme ve süzme bakımından önemini açıklamak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'karsilastirma',
      transition: 'masked-reveal',
      accentColor: C.o2,
      visualDescription:
        'Soğuk kış havasında ağızdan ve burundan alınan havanın karşılaştırılması; burun yolunda ısıtma, nemlendirme ve süzme aşamaları vurgulanır.',
      visualElements: [
        { id: 'winter-compare', label: 'Burun ve ağız karşılaştırması', role: 'comparison' },
        { id: 'triple-shield', label: 'Üçlü koruma', role: 'detail' },
      ],
      animations: [
        {
          id: 'nose-shield',
          target: 'triple-shield',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Soğuk hava burunda ısınır, nemlenir ve süzülür.',
        },
      ],
      onScreenTexts: ['Isıtır', 'Nemlendirir', 'Süzerek temizler'],
      narrationSegments: [
        { text: 'Soğuk bir kış gününde dışarı çıktığını düşün.' },
        { text: 'Neden ağzın yerine burnunu kullanmalısın?' },
        { text: 'Çünkü burun, havayı akciğerlere ulaşmadan önce hazırlar.' },
        { text: 'Kılcal damarları havayı ısıtır, mukus sıvısı nemlendirir ve kıllar tozları tutar.' },
        { text: 'Böylece solunum yollarımızın korunmasına yardımcı olur.' },
      ],
    }),
    makeScene({
      id: 'smoking-harm',
      order: 19,
      title: 'Tütünün Solunum Sistemine Zararı',
      subtitle: 'Temsilî anatomik etki ve korunma',
      learningObjective:
        'Tütün ve sigara kullanımının solunum yollarına ve akciğerlere zarar verdiğini kavramak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'kavram-ogretimi',
      transition: 'scale-morph',
      accentColor: C.rose,
      visualDescription:
        'Temsilî akciğer modeli üzerinde sigara dumanındaki zararlı maddelerin solunum yollarına etkisi sade ve korkutucu olmayan biçimde gösterilir.',
      visualElements: [
        { id: 'lung-model', label: 'Temsilî akciğer modeli', role: 'diagram' },
        { id: 'smoke-warning', label: 'Duman uyarısı', role: 'warning' },
      ],
      animations: [
        {
          id: 'smoke-effect',
          target: 'lung-model',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Duman parçacıkları temsilî etki oluşturur, ardından temiz uyarı görünür.',
        },
      ],
      onScreenTexts: ['Tütün ve sigara', 'Akciğerlere zarar verir'],
      narrationSegments: [
        { text: 'Solunum sistemimizin en önemli düşmanlarından biri tütün ve sigara kullanımıdır.' },
        { text: 'Sigara dumanındaki zararlı maddeler solunum yollarına ve akciğerlere doğrudan zarar verir.' },
        {
          text: 'Bu nedenle sigaradan uzak durmak, solunum sağlığımızı korumanın önemli yollarından biridir.',
        },
      ],
    }),
    makeScene({
      id: 'addiction-definition',
      order: 20,
      title: 'Bağımlılık Kavramı',
      subtitle: 'Zararlı olmasına rağmen bırakamama durumu',
      learningObjective:
        'Bağımlılığı bilimsel ve yaş grubuna uygun biçimde tanımlamak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'kavram-ogretimi',
      transition: 'wipe-up',
      accentColor: C.amber,
      visualDescription:
        'Zararlı sonuç uyarısı ile kullanımın devam etmesi arasındaki döngü kırılması gereken bir durum olarak gösterilir ve bağımlılık tanımı açılır.',
      visualElements: [
        { id: 'cycle-diagram', label: 'Bağımlılık döngüsü', role: 'diagram' },
        { id: 'definition', label: 'Bağımlılık tanımı', role: 'concept' },
      ],
      animations: [
        {
          id: 'cycle-reveal',
          target: 'cycle-diagram',
          type: 'draw',
          startRatio: 0,
          endRatio: 1,
          description: 'Zarar ve devam eden kullanım ilişkisi netleşir.',
        },
      ],
      onScreenTexts: ['Bağımlılık', 'Zararlı olmasına rağmen bırakamama'],
      narrationSegments: [
        {
          text: 'Bir madde sağlığımıza zarar verdiğini bildiğimiz hâlde onu kullanmaya devam ediyorsak burada önemli bir sorun vardır.',
        },
        { text: 'Olumsuz sonuçlarına rağmen madde kullanımının bırakılamaması durumuna bağımlılık denir.' },
        { text: 'Tütün ve sigara da bağımlılık yapabilen maddeler arasındadır.' },
      ],
    }),
    makeScene({
      id: 'green-crescent-support',
      order: 21,
      title: 'Yeşilay ve Destek Hizmetleri',
      subtitle: 'YEDAM, ALO 171 ve Yeşil Dedektör',
      learningObjective:
        "Yeşilay, YEDAM ve ALO 171'in bağımlılıkla mücadeledeki rollerini tanımak.",
      curriculumOutcome: 'FB.7.3.7',
      phase: 'konu-anlatimi',
      transition: 'layered-slide',
      accentColor: C.green,
      visualDescription:
        'Logo taklidi yapmadan tipografik olarak Yeşilay, YEDAM, ALO 171 danışma hattı ve Yeşil Dedektör destek kartları sırayla açılır.',
      visualElements: [
        { id: 'yesilay', label: 'Yeşilay', role: 'source' },
        { id: 'yedam', label: 'YEDAM', role: 'tool' },
        { id: 'alo171', label: 'ALO 171', role: 'tool' },
      ],
      animations: [
        {
          id: 'support-cards',
          target: 'yedam',
          type: 'slide-in',
          startRatio: 0,
          endRatio: 1,
          description: 'Her destek kaynağı anlatım sırasıyla ekrana gelir.',
        },
      ],
      onScreenTexts: [
        'Yeşilay',
        'YEDAM: Ücretsiz destek',
        'ALO 171: Danışma hattı',
        'Yeşil Dedektör: Bildirim',
      ],
      narrationSegments: [
        { text: 'Bağımlılıkla mücadelede yalnız değiliz.' },
        { text: 'Ülkemizde bu konuda çalışan önemli kuruluşlardan biri Yeşilaydır.' },
        { text: 'Yeşilay bünyesindeki YEDAM ücretsiz destek sunar.' },
        { text: 'Sigarayı bırakmak isteyen kişiler ise ALO 171 danışma hattından yardım alabilir.' },
        {
          text: 'Ayrıca kapalı alanlarda tütün kullanımını Yeşil Dedektör uygulamasıyla bildirmek mümkündür.',
        },
      ],
    }),
    makeScene({
      id: 'health-information-research',
      order: 22,
      title: 'Doğru Bilgiye Ulaşmak',
      subtitle: 'Araştır, karşılaştır, doğrula ve kaydet',
      learningObjective:
        'Solunum sağlığı konusunda bilgiye ulaşma, araştırma araçlarını belirleme, doğrulama ve kaydetme süreçlerini kavramak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'bilgi-arama',
      transition: 'camera-pan',
      accentColor: C.indigo,
      visualDescription:
        'Dijital araştırma ekranında kaynak seçimi, güvenilir kaynak inceleme, bilgileri karşılaştırıp doğrulama ve not defterine kaydetme akışı gösterilir.',
      visualElements: [
        { id: 'flow-steps', label: 'Araştırma adımları', role: 'process' },
        { id: 'notebook', label: 'Düzenli kayıt', role: 'output' },
      ],
      animations: [
        {
          id: 'research-flow',
          target: 'flow-steps',
          type: 'travel',
          startRatio: 0,
          endRatio: 1,
          description: 'Veri akış çizgisi dört doğrulama basamağını birbirine bağlar.',
        },
      ],
      onScreenTexts: ['Araştır', 'Karşılaştır', 'Doğrula', 'Kaydet'],
      narrationSegments: [
        { text: 'Sağlığımızla ilgili bir bilgiye ulaştığımızda hemen doğru kabul etmemeliyiz.' },
        { text: 'Önce hangi kaynaklardan araştırma yapacağımıza karar vermeliyiz.' },
        { text: 'Güvenilir sağlık kuruluşlarının yayınlarını incelemeliyiz.' },
        { text: 'Bulduğumuz bilgileri farklı güvenilir kaynaklarla karşılaştırarak doğrulamalıyız.' },
        { text: 'Son olarak öğrendiğimiz bilgileri düzenli şekilde kaydetmeliyiz.' },
      ],
    }),
    makeScene({
      id: 'green-detector',
      order: 23,
      title: 'Yeşil Dedektör Uygulaması',
      subtitle: 'Temsilî bildirim arayüzü ve toplumsal farkındalık',
      learningObjective:
        'Dijital uygulamaların tütün kullanımıyla mücadelede toplumsal farkındalık ve bildirim aracı olabileceğini kavramak.',
      curriculumOutcome: 'FB.7.3.7',
      phase: 'uygulama',
      transition: 'zoom-through',
      accentColor: C.green,
      visualDescription:
        'Akıllı telefon üzerinde kişisel bilgi içermeyen temsilî Yeşil Dedektör bildirim akışı ve toplumsal farkındalık simgesi gösterilir.',
      visualElements: [
        { id: 'phone-ui', label: 'Temsilî telefon ekranı', role: 'tool' },
        { id: 'awareness', label: 'Toplumsal farkındalık', role: 'effect' },
      ],
      animations: [
        {
          id: 'ui-interaction',
          target: 'phone-ui',
          type: 'move',
          startRatio: 0,
          endRatio: 1,
          description: 'İmleç temsilî bildirim düğmesine ilerler ve onay görünür.',
        },
      ],
      onScreenTexts: ['Dijital farkındalık', 'Yeşil Dedektör', 'Toplum sağlığı'],
      narrationSegments: [
        { text: 'Şimdi düşünelim: Akıllı telefonlar toplum sağlığını korumaya nasıl yardımcı olabilir?' },
        { text: 'Yeşil Dedektör gibi uygulamalar, kapalı alanlarda tütün kullanımının bildirilmesini sağlar.' },
        {
          text: 'Bu tür dijital araçlar, insanların kurallara uyulmasına katkıda bulunmasına ve toplumsal farkındalığın artmasına yardımcı olabilir.',
        },
      ],
    }),
    makeScene({
      id: 'final-review',
      order: 24,
      title: 'Solunum Sistemi Kontrolü',
      subtitle: 'Büyük özet ve 3 kontrol sorusu',
      learningObjective:
        'Solunum sistemi organlarını, gaz değişimini, soluk alma-verme mekanizmasını ve sağlığı koruma yollarını pekiştirmek.',
      curriculumOutcome: 'FB.7.3.6 • FB.7.3.7',
      phase: 'degerlendirme',
      transition: 'fade',
      accentColor: C.teal,
      visualDescription:
        'Önce solunum sistemi genel modeli üzerinde hava yolu özetlenir; ardından üç kontrol sorusu düşünme süreleriyle ayrı ayrı ekrana gelir ve görsel olarak açıklanır.',
      visualElements: [
        { id: 'summary-map', label: 'Genel model', role: 'hero' },
        { id: 'quiz-panel', label: 'Üç kontrol sorusu', role: 'feedback' },
      ],
      animations: [
        {
          id: 'final-quiz-flow',
          target: 'quiz-panel',
          type: 'transform',
          startRatio: 0,
          endRatio: 1,
          description: 'Özetin ardından her soru kendi düşünme süresi sonunda görselle açıklanır.',
        },
      ],
      onScreenTexts: ['Solunum sistemi', 'Gaz değişimi', 'Diyafram', 'Sağlıklı yaşam'],
      narrationSegments: [
        { text: 'Bir nefesin yolculuğunu tamamladık. Şimdi öğrendiklerimizi hatırlayalım.' },
        {
          text: 'Hava burundan girer, yutak, gırtlak ve soluk borusundan geçerek bronşlara ve alveollere ulaşır.',
        },
        { text: 'Alveollerde gaz değişimi gerçekleşir. Diyaframın hareketiyle nefes alıp veririz.' },
        {
          text: 'Solunum sağlığımızı korumak için temiz hava, dengeli beslenme, egzersiz ve tütünden uzak durmak önemlidir.',
        },
        {
          text: 'Soru bir. Oksijen ve karbondioksit gazlarının değişimi nerede gerçekleşir? A bronş, B alveol, C yutak, D gırtlak.',
          pauseAfterSec: 5,
        },
        {
          text: 'Doğru cevap B, alveol. Alveollerde oksijen kana geçer, karbondioksit alveole ulaşır.',
        },
        {
          text: 'Soru iki. Soluk alırken diyafram nasıl hareket eder? A gevşeyip kubbeleşir, B kasılıp düzleşir, C yukarı doğru yükselir, D hareket etmez.',
          pauseAfterSec: 5,
        },
        {
          text: 'Doğru cevap B, kasılıp düzleşir. Böylece göğüs hacmi artar ve akciğerlere hava dolar.',
        },
        {
          text: 'Soru üç. Soğuk havalarda neden burundan nefes almalıyız?',
          pauseAfterSec: 6,
        },
        {
          text: 'Çünkü burun havayı ısıtır, nemlendirir ve tozlardan arındırır. Harika bir iş çıkardın!',
        },
      ],
    }),
  ],
};
