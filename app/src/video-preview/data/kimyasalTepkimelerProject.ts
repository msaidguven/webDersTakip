import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '8. Sınıf • Fen Bilimleri • 15. Hafta';
const OUTCOME = 'F.8.4.3.1 — Bileşiklerin kimyasal tepkime sonucunda oluştuğunu bilir.';

export const kimyasalTepkimelerProject: PreviewLessonProject = {
  id: 'preview-kimyasal-tepkimeler',
  slug: 'kimyasal-tepkimeler',
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Madde ve Endüstri',
  topicTitle: 'Kimyasal Tepkimeler',
  sourceRoute: '/8-sinif/fen-bilimleri/madde-ve-endustri/kimyasal-tepkimeler',
  outcomes: [OUTCOME],
  chapters: [
    {
      id: 'ch-1-gizem-ve-tanim',
      title: '1. İki Gazdan Suya: Tepkime Nedir?',
      subtitle: 'Reaktifler, ürünler ve yeni bileşik oluşumu',
      sceneIds: [
        'chemical-reaction-hook',
        'reactant-product-intro',
        'compound-formation',
        'chemical-reaction-definition',
      ],
    },
    {
      id: 'ch-2-atomik-mekanizma',
      title: '2. Atomik Dünya: Bağlar ve Yeni Özellikler',
      subtitle: 'Eski bağların kopması, yeni bağların kurulması ve paslanma',
      sceneIds: [
        'molecular-structure',
        'chemical-bond-breaking',
        'chemical-bond-formation',
        'reactant-product-properties',
        'iron-rusting',
      ],
    },
    {
      id: 'ch-3-korunum-kanunlari',
      title: '3. Atom ve Kütlenin Korunumu',
      subtitle: 'Sayısal uygulamalar, açık/kapalı kap ve sentez sorusu',
      sceneIds: [
        'atom-conservation',
        'mass-conservation-intro',
        'sulfur-oxygen-example',
        'unknown-mass-problem',
        'open-closed-container',
        'chemical-reaction-summary',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'chemical-reaction-hook',
      order: 0,
      title: 'İki Gaz, Tek Gizem',
      subtitle: 'İki gaz nasıl suya dönüşür?',
      learningObjective:
        'Öğrencide farklı maddelerin birleşerek yeni bir madde oluşturabileceğine ilişkin merak uyandırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'merak-uyandirma',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Açık tonlu laboratuvar masasında iki şeffaf gaz kabı (H₂ ve O₂) yer alır; kaplar yaklaşır ve ortada büyük bir gizem sorusu belirir.',
      visualElements: [
        { id: 'h2-jar', label: 'Hidrojen gazı kabı', role: 'hero' },
        { id: 'o2-jar', label: 'Oksijen gazı kabı', role: 'hero' },
        { id: 'mystery-slot', label: 'Bilinmeyen dönüşüm alanı', role: 'concept' },
      ],
      animations: [
        { id: 's01-1', target: 'h2-jar', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Hidrojen molekülleri vurgulanır.' },
        { id: 's01-2', target: 'o2-jar', type: 'highlight', startRatio: 0.25, endRatio: 0.55, description: 'Oksijen molekülleri vurgulanır.' },
        { id: 's01-3', target: 'mystery-slot', type: 'camera-zoom', startRatio: 0.55, endRatio: 1, description: 'Kaplar yaklaşır ve soru alanı belirir.' },
      ],
      onScreenTexts: ['İKİ GAZ, TEK GİZEM', 'İki gaz nasıl suya dönüşür?'],
      narrationScript:
        'Bir deney düşün. Önümüzde iki farklı gaz var. Biri hidrojen, diğeri oksijen. Bu iki gaz bir araya geldiğinde ortaya çıkan madde, başlangıçtaki maddelerden tamamen farklı özelliklere sahip oluyor. Peki iki gaz nasıl oluyor da suya dönüşüyor? Bu dönüşüm sırasında maddelerin içindeki atomlara ne oluyor?',
      narrationSegments: [
        { text: 'Bir deney düşün. Önümüzde iki farklı gaz var.' },
        { text: 'Biri hidrojen, diğeri oksijen.' },
        { text: 'Bu iki gaz bir araya geldiğinde ortaya çıkan madde, başlangıçtaki maddelerden tamamen farklı özelliklere sahip oluyor.' },
        { text: 'Peki iki gaz nasıl oluyor da suya dönüşüyor?', pauseAfterSec: 2.5 },
        { text: 'Bu dönüşüm sırasında maddelerin içindeki atomlara ne oluyor?' },
      ],
    },
    // SAHNE 02
    {
      id: 'reactant-product-intro',
      order: 1,
      title: 'Başlangıç Maddeleri ve Yeni Ürün',
      subtitle: 'Reaktif ve ürün kavramları',
      learningObjective: 'Reaktif ve ürün kavramlarını somut olarak ayırt etmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Solda reaktif olarak hidrojen ve oksijen molekülleri yer alır; tepkime oku çizildikçe sağda yeni ürün su molekülleri oluşur.',
      visualElements: [
        { id: 'reactants', label: 'Hidrojen ve oksijen (Reaktifler)', role: 'input' },
        { id: 'arrow', label: 'Tepkime oku', role: 'process' },
        { id: 'product', label: 'Su molekülleri (Ürün)', role: 'output' },
      ],
      animations: [
        { id: 's02-1', target: 'reactants', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Reaktif etiketi açılır.' },
        { id: 's02-2', target: 'arrow', type: 'draw', startRatio: 0.4, endRatio: 0.65, description: 'Tepkime oku çizilir.' },
        { id: 's02-3', target: 'product', type: 'transform', startRatio: 0.6, endRatio: 1, description: 'Ürün su molekülleri ortaya çıkar.' },
      ],
      onScreenTexts: ['REAKTİF = GİRENLER', 'ÜRÜN = ÇIKANLAR'],
      narrationScript:
        'Kimyasal tepkimelerde başlangıçta bulunan maddelere reaktif denir. Yani bunlar tepkimeye giren maddelerdir. Tepkime tamamlandığında ortaya çıkan yeni maddelere ise ürün adı verilir. Örneğimizde hidrojen ve oksijen reaktiflerdir. Oluşan su ise üründür.',
      narrationSegments: [
        { text: 'Kimyasal tepkimelerde başlangıçta bulunan maddelere reaktif denir.' },
        { text: 'Yani bunlar tepkimeye giren maddelerdir.' },
        { text: 'Tepkime tamamlandığında ortaya çıkan yeni maddelere ise ürün adı verilir.' },
        { text: 'Örneğimizde hidrojen ve oksijen reaktiflerdir.' },
        { text: 'Oluşan su ise üründür.' },
      ],
    },
    // SAHNE 03
    {
      id: 'compound-formation',
      order: 2,
      title: 'İki Gazdan Suya',
      subtitle: 'Bileşikler kimyasal tepkimeyle oluşur',
      learningObjective: 'Bileşiklerin elementlerin kimyasal tepkimeye girmesi sonucunda oluştuğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        '2H₂ ve O₂ molekülleri merkeze doğru ilerleyip birleşir ve yeni 2H₂O su bileşiği moleküllerini oluşturur.',
      visualElements: [
        { id: 'h2-group', label: '2H₂ molekülleri', role: 'input' },
        { id: 'o2-group', label: 'O₂ molekülü', role: 'input' },
        { id: 'h2o-result', label: '2H₂O bileşiği', role: 'output' },
      ],
      animations: [
        { id: 's03-1', target: 'h2-group', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Hidrojen molekülleri vurgulanır.' },
        { id: 's03-2', target: 'o2-group', type: 'move', startRatio: 0.2, endRatio: 0.55, description: 'Oksijen molekülü yaklaşır.' },
        { id: 's03-3', target: 'h2o-result', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'Su molekülleri oluşur.' },
      ],
      onScreenTexts: ['HİDROJEN + OKSİJEN → SU', 'Yeni bir bileşik'],
      narrationScript:
        'Hidrojen yanıcı bir gazdır. Oksijen ise yanmayı destekleyen bir gazdır. Bu iki element uygun koşullarda kimyasal tepkimeye girdiğinde su oluşur. Oluşan su, hidrojen ve oksijenin başlangıçtaki özelliklerini taşımaz. Artık farklı özelliklere sahip yeni bir bileşiktir.',
      narrationSegments: [
        { text: 'Hidrojen yanıcı bir gazdır.' },
        { text: 'Oksijen ise yanmayı destekleyen bir gazdır.' },
        { text: 'Bu iki element uygun koşullarda kimyasal tepkimeye girdiğinde su oluşur.' },
        { text: 'Oluşan su, hidrojen ve oksijenin başlangıçtaki özelliklerini taşımaz.' },
        { text: 'Artık farklı özelliklere sahip yeni bir bileşiktir.' },
      ],
    },
    // SAHNE 04
    {
      id: 'chemical-reaction-definition',
      order: 3,
      title: 'Kimyasal Tepkimenin Anlamı',
      subtitle: 'Eski maddeler → Yeni maddeler',
      learningObjective: 'Kimyasal tepkime tanımını ve maddelerin yeni özellikler kazanmasını kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç aşamalı görsel akış: başlangıç maddeleri, kimyasal dönüşüm ve tamamen yeni kimyasal kimliğe sahip ürün.',
      visualElements: [
        { id: 'step-start', label: 'Başlangıç maddeleri', role: 'input' },
        { id: 'step-change', label: 'Kimyasal dönüşüm', role: 'process' },
        { id: 'step-new', label: 'Yeni ürün', role: 'output' },
      ],
      animations: [
        { id: 's04-1', target: 'step-start', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Başlangıç molekülleri gösterilir.' },
        { id: 's04-2', target: 'step-change', type: 'draw', startRatio: 0.35, endRatio: 0.7, description: 'Dönüşüm köprüsü kurulur.' },
        { id: 's04-3', target: 'step-new', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Yeni madde vurgulanır.' },
      ],
      onScreenTexts: ['KİMYASAL TEPKİME', 'Eski maddeler → Yeni maddeler'],
      narrationScript:
        'Maddelerin kendi kimyasal özelliklerini kaybederek yeni maddeler oluşturmasına kimyasal tepkime denir. Yani tepkime sonunda yalnızca maddelerin görünüşü değişmez. Yeni bir kimyasal madde meydana gelir. Başlangıçtaki maddelerle oluşan ürün artık aynı madde değildir.',
      narrationSegments: [
        { text: 'Maddelerin kendi kimyasal özelliklerini kaybederek yeni maddeler oluşturmasına kimyasal tepkime denir.' },
        { text: 'Yani tepkime sonunda yalnızca maddelerin görünüşü değişmez.' },
        { text: 'Yeni bir kimyasal madde meydana gelir.' },
        { text: 'Başlangıçtaki maddelerle oluşan ürün artık aynı madde değildir.' },
      ],
    },
    // SAHNE 05
    {
      id: 'molecular-structure',
      order: 4,
      title: 'Moleküller ve Atomlar',
      subtitle: 'Atomlar korunur, bağ düzeni değişir',
      learningObjective:
        'Kimyasal tepkimelerde değişimin atomlar arasındaki bağların düzenlenmesiyle gerçekleştiğini hazırlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Su molekülüne makro odak yapılır; oksijen (kırmızı) ve hidrojen (beyaz) atomları ile aralarındaki kimyasal bağ çizgileri ayrı ayrı vurgulanır.',
      visualElements: [
        { id: 'macro-h2o', label: 'H₂O molekülü', role: 'diagram' },
        { id: 'bond-lines', label: 'Kimyasal bağ çizgileri', role: 'detail' },
      ],
      animations: [
        { id: 's05-1', target: 'macro-h2o', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Moleküle yaklaşılır.' },
        { id: 's05-2', target: 'bond-lines', type: 'highlight', startRatio: 0.5, endRatio: 1, description: 'Bağ çizgileri vurgulanır.' },
      ],
      onScreenTexts: ['ATOMLAR KORUNUR', 'Bağların düzeni değişir.'],
      narrationScript:
        'Şimdi gözümüzle göremediğimiz kadar küçük bir dünyaya yaklaşalım. Maddeler atomlardan oluşur. Atomlar bir araya gelerek molekülleri oluşturabilir. Kimyasal tepkimelerde bu atomların kendisi ortadan kaybolmaz. Önemli olan, atomların birbirleriyle nasıl bağlandığıdır.',
      narrationSegments: [
        { text: 'Şimdi gözümüzle göremediğimiz kadar küçük bir dünyaya yaklaşalım.' },
        { text: 'Maddeler atomlardan oluşur.' },
        { text: 'Atomlar bir araya gelerek molekülleri oluşturabilir.' },
        { text: 'Kimyasal tepkimelerde bu atomların kendisi ortadan kaybolmaz.' },
        { text: 'Önemli olan, atomların birbirleriyle nasıl bağlandığıdır.' },
      ],
    },
    // SAHNE 06
    {
      id: 'chemical-bond-breaking',
      order: 5,
      title: 'Eski Bağların Kopması',
      subtitle: 'Atomlar yok olmaz, bağlantılar çözülür',
      learningObjective: 'Kimyasal tepkimelerde mevcut kimyasal bağların kopmasını öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 20,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: LAB_BG,
      visualDescription:
        '2H₂ ve O₂ moleküllerindeki eski bağ çizgileri çözülerek kopar; 4 hidrojen ve 2 oksijen atomu kaybolmadan yeni pozisyonlarına ayrılır.',
      visualElements: [
        { id: 'old-bonds', label: 'Eski kimyasal bağlar', role: 'diagram' },
        { id: 'free-atoms', label: 'Korunan serbest atomlar', role: 'concept' },
      ],
      animations: [
        { id: 's06-1', target: 'old-bonds', type: 'fade-out', startRatio: 0.15, endRatio: 0.6, description: 'Eski bağ çizgileri çözülür.' },
        { id: 's06-2', target: 'free-atoms', type: 'move', startRatio: 0.45, endRatio: 1, description: 'Atomlar kaybolmadan ayrılır.' },
      ],
      onScreenTexts: ['BAĞLAR KOPAR', 'Atomlar korunur.'],
      narrationScript:
        'Kimyasal tepkime sırasında başlangıçtaki moleküllerin atomları arasındaki bazı kimyasal bağlar kopar. Bu, atomların yok olması anlamına gelmez. Atomlar yalnızca eski bağlantılarından ayrılarak yeni bir düzen oluşturmak üzere yeniden konumlanır.',
      narrationSegments: [
        { text: 'Kimyasal tepkime sırasında başlangıçtaki moleküllerin atomları arasındaki bazı kimyasal bağlar kopar.' },
        { text: 'Bu, atomların yok olması anlamına gelmez.' },
        { text: 'Atomlar yalnızca eski bağlantılarından ayrılır.' },
        { text: 'Yeni bir düzen oluşturmak üzere yeniden konumlanır.' },
      ],
    },
    // SAHNE 07
    {
      id: 'chemical-bond-formation',
      order: 6,
      title: 'Yeni Moleküller Oluşuyor',
      subtitle: 'Eski bağlar kopar, yeni bağlar oluşur',
      learningObjective: 'Kimyasal tepkimelerde atomlar arasında yeni bağların oluştuğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'sistem-mantigi',
      durationSec: 21,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Ayrılmış 4 hidrojen ve 2 oksijen atomu yeniden düzenlenir; her oksijenin çevresinde 2 hidrojen atomu konumlanıp yeni bağlarla 2H₂O oluşturur.',
      visualElements: [
        { id: 'atoms-rearrange', label: 'Yeniden düzenlenen atomlar', role: 'process' },
        { id: 'new-h2o', label: '2H₂O molekülleri', role: 'output' },
      ],
      animations: [
        { id: 's07-1', target: 'atoms-rearrange', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Atomlar yeni konumlara geçer.' },
        { id: 's07-2', target: 'new-h2o', type: 'draw', startRatio: 0.35, endRatio: 0.85, description: 'Yeni bağ çizgileri kurulur.' },
      ],
      onScreenTexts: ['ESKİ BAĞLAR KOPAR', 'YENİ BAĞLAR OLUŞUR'],
      narrationScript:
        'Eski bağlar koptuktan sonra atomlar yeni bağlantılar kurar. Hidrojen ve oksijen atomları yeniden düzenlenerek su moleküllerini oluşturur. Böylece başlangıçtaki moleküllerden farklı bir moleküler yapı meydana gelir. İşte kimyasal tepkimenin temelinde bu yeniden düzenlenme vardır.',
      narrationSegments: [
        { text: 'Eski bağlar koptuktan sonra atomlar yeni bağlantılar kurar.' },
        { text: 'Hidrojen ve oksijen atomları yeniden düzenlenerek su moleküllerini oluşturur.' },
        { text: 'Böylece başlangıçtaki moleküllerden farklı bir moleküler yapı meydana gelir.' },
        { text: 'İşte kimyasal tepkimenin temelinde bu yeniden düzenlenme vardır.' },
      ],
    },
    // SAHNE 08
    {
      id: 'reactant-product-properties',
      order: 7,
      title: 'Yeni Maddenin Özellikleri',
      subtitle: 'Reaktifler ≠ Ürün',
      learningObjective: 'Reaktiflerin ve ürünlerin farklı kimyasal özelliklere sahip olduğunu kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'camera-pan',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sol tarafta yanıcı hidrojen ve yanmayı destekleyen oksijen, sağ tarafta ise bambaşka özelliklere sahip su bileşiği karşılaştırılır.',
      visualElements: [
        { id: 'h2-prop', label: 'Hidrojen: yanıcı gaz', role: 'comparison' },
        { id: 'o2-prop', label: 'Oksijen: yanmayı destekler', role: 'comparison' },
        { id: 'h2o-prop', label: 'Su: yeni bileşik', role: 'output' },
      ],
      animations: [
        { id: 's08-1', target: 'h2-prop', type: 'highlight', startRatio: 0.15, endRatio: 0.4, description: 'Hidrojen özelliği vurgulanır.' },
        { id: 's08-2', target: 'o2-prop', type: 'highlight', startRatio: 0.35, endRatio: 0.6, description: 'Oksijen özelliği vurgulanır.' },
        { id: 's08-3', target: 'h2o-prop', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Suyun farklı kimliği açılır.' },
      ],
      onScreenTexts: ['REAKTİFLER ≠ ÜRÜN', 'Yeni madde, yeni özellikler.'],
      narrationScript:
        'Şimdi başlangıçtaki maddelerle oluşan ürünü karşılaştıralım. Hidrojen yanıcı bir gazdır. Oksijen yanmayı destekler. Ancak tepkime sonunda oluşan su, bu iki gazın özelliklerini taşımaz. Su, kendine özgü kimyasal özellikleri olan yeni bir bileşiktir. Yani ürün, reaktiflerden farklıdır.',
      narrationSegments: [
        { text: 'Şimdi başlangıçtaki maddelerle oluşan ürünü karşılaştıralım.' },
        { text: 'Hidrojen yanıcı bir gazdır.' },
        { text: 'Oksijen yanmayı destekler.' },
        { text: 'Ancak tepkime sonunda oluşan su, bu iki gazın özelliklerini taşımaz.' },
        { text: 'Su, kendine özgü kimyasal özellikleri olan yeni bir bileşiktir.' },
        { text: 'Yani ürün, reaktiflerden farklıdır.' },
      ],
    },
    // SAHNE 09
    {
      id: 'iron-rusting',
      order: 8,
      title: 'Günlük Hayatta Kimyasal Tepkime',
      subtitle: 'Demir + Oksijen → Demir oksit',
      learningObjective:
        'Kimyasal tepkime örneği olarak demirin oksijenle tepkimeye girip demir oksit oluşturmasını açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulamali-karsilastirma',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#B45309',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek paslanmış demir yüzeyi fotoğrafı yanında demir + oksijen → demir oksit tepkime şeması gösterilir.',
      visualElements: [
        { id: 'rust-photo', label: 'Gerçek paslı demir fotoğrafı', role: 'source' },
        { id: 'rust-schema', label: 'Demir + Oksijen → Demir oksit', role: 'diagram' },
      ],
      animations: [
        { id: 's09-1', target: 'rust-photo', type: 'camera-zoom', startRatio: 0, endRatio: 0.65, description: 'Pas tabakasına yaklaşılır.' },
        { id: 's09-2', target: 'rust-schema', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Tepkime şeması açılır.' },
      ],
      onScreenTexts: ['DEMİR + OKSİJEN', 'Paslanma = Kimyasal tepkime'],
      narrationScript:
        'Kimyasal tepkimeleri yalnızca laboratuvarda görmeyiz. Günlük hayatımızda da karşılaşırız. Örneğin demir, havadaki oksijenle tepkimeye girdiğinde paslanır. Bu süreçte demir oksit adı verilen yeni bir madde oluşur. Paslanma da bir kimyasal tepkimedir.',
      narrationSegments: [
        { text: 'Kimyasal tepkimeleri yalnızca laboratuvarda görmeyiz.' },
        { text: 'Günlük hayatımızda da karşılaşırız.' },
        { text: 'Örneğin demir, havadaki oksijenle tepkimeye girdiğinde paslanır.' },
        { text: 'Bu süreçte demir oksit adı verilen yeni bir madde oluşur.' },
        { text: 'Paslanma da bir kimyasal tepkimedir.' },
      ],
    },
    // SAHNE 10
    {
      id: 'atom-conservation',
      order: 9,
      title: 'Atomlar Korunur',
      subtitle: 'Atom sayısı ve türü değişmez',
      learningObjective: 'Kimyasal tepkimelerde atom türü ve sayısının korunduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'scale-morph',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Tepkime öncesi ve sonrası 4 H ve 2 O atomu element sembolleri ve sayım rozetleriyle birebir eşleştirilir.',
      visualElements: [
        { id: 'before-atoms', label: 'Önce: 4 H, 2 O', role: 'input' },
        { id: 'after-atoms', label: 'Sonra: 4 H, 2 O', role: 'output' },
      ],
      animations: [
        { id: 's10-1', target: 'before-atoms', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Başlangıç atomları sayılır.' },
        { id: 's10-2', target: 'after-atoms', type: 'compare', startRatio: 0.45, endRatio: 1, description: 'Sonuç atomları eşleştirilir.' },
      ],
      onScreenTexts: ['ATOM SAYISI KORUNUR', 'ATOM TÜRÜ KORUNUR'],
      narrationScript:
        'Kimyasal tepkimelerde çok önemli bir kural vardır. Tepkimeden önce hangi elementten kaç tane atom varsa, tepkimeden sonra da aynı sayıda atom bulunur. Atomlar yok olmaz ve yeni atomlar oluşmaz. Yalnızca atomların bağlanma düzeni değişir.',
      narrationSegments: [
        { text: 'Kimyasal tepkimelerde çok önemli bir kural vardır.' },
        { text: 'Tepkimeden önce hangi elementten kaç tane atom varsa,' },
        { text: 'tepkimeden sonra da aynı sayıda atom bulunur.' },
        { text: 'Atomlar yok olmaz ve yeni atomlar oluşmaz.' },
        { text: 'Yalnızca atomların bağlanma düzeni değişir.' },
      ],
    },
    // SAHNE 11
    {
      id: 'mass-conservation-intro',
      order: 10,
      title: 'Kütlenin Korunumu Kanunu',
      subtitle: 'Girenlerin kütlesi = Ürünlerin kütlesi',
      learningObjective:
        'Atomların korunmasıyla toplam kütlenin korunması arasındaki ilişkiyi öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'masked-reveal',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Hassas terazi üzerinde kapalı deney kabı içinde moleküller tepkimeye girer, ancak terazi göstergesi tepkime öncesi ve sonrası sabit kalır.',
      visualElements: [
        { id: 'closed-flask', label: 'Kapalı deney kabı', role: 'hero' },
        { id: 'scale-display', label: 'Hassas terazi göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 's11-1', target: 'closed-flask', type: 'transform', startRatio: 0.15, endRatio: 0.65, description: 'Kap içinde tepkime gerçekleşir.' },
        { id: 's11-2', target: 'scale-display', type: 'highlight', startRatio: 0.5, endRatio: 1, description: 'Terazi değeri sabit kalır.' },
      ],
      onScreenTexts: ['GİRENLERİN KÜTLESİ = ÜRÜNLERİN KÜTLESİ', 'Kütlenin Korunumu Kanunu'],
      narrationScript:
        'Atomların sayısı ve çeşidi değişmediğine göre toplam kütle de korunur. Kimyasal tepkimeye giren maddelerin toplam kütlesi, oluşan ürünlerin toplam kütlesine eşittir. Buna kütlenin korunumu kanunu denir. Tepkime sırasında maddeler değişebilir ama kapalı sistemde toplam kütle değişmez.',
      narrationSegments: [
        { text: 'Atomların sayısı ve çeşidi değişmediğine göre toplam kütle de korunur.' },
        { text: 'Kimyasal tepkimeye giren maddelerin toplam kütlesi,' },
        { text: 'oluşan ürünlerin toplam kütlesine eşittir.' },
        { text: 'Buna kütlenin korunumu kanunu denir.' },
        { text: 'Tepkime sırasında maddeler değişebilir ama kapalı sistemde toplam kütle değişmez.' },
      ],
    },
    // SAHNE 12
    {
      id: 'sulfur-oxygen-example',
      order: 11,
      title: 'Kütlenin Korunumu Örneği',
      subtitle: '32 g + 32 g = 64 g',
      learningObjective: 'Kütlenin korunumu kanununu verilen sayısal örnek üzerinde uygulamak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        '32 g kükürt ve 32 g oksijen kütle blokları birleşerek 64 g kükürt dioksit ürün bloğunu oluşturur.',
      visualElements: [
        { id: 'sulfur-block', label: '32 g kükürt', role: 'input' },
        { id: 'oxygen-block', label: '32 g oksijen', role: 'input' },
        { id: 'so2-block', label: '64 g kükürt dioksit', role: 'output' },
      ],
      animations: [
        { id: 's12-1', target: 'sulfur-block', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '32 g kükürt bloğu açılır.' },
        { id: 's12-2', target: 'oxygen-block', type: 'slide-in', startRatio: 0.3, endRatio: 0.6, description: '32 g oksijen bloğu eklenir.' },
        { id: 's12-3', target: 'so2-block', type: 'transform', startRatio: 0.6, endRatio: 1, description: '64 g ürün bloğu oluşur.' },
      ],
      onScreenTexts: ['32 g + 32 g = 64 g', 'Kütle korunur.'],
      narrationScript:
        'Şimdi bu kuralı bir örnekle inceleyelim. Otuz iki gram kükürt ile otuz iki gram oksijen gazı tepkimeye giriyor. Toplam kütleyi bulmak için bu iki değeri toplarız. Otuz iki artı otuz iki, altmış dört gram eder. Sonuçta altmış dört gram kükürt dioksit oluşur.',
      narrationSegments: [
        { text: 'Şimdi bu kuralı bir örnekle inceleyelim.' },
        { text: 'Otuz iki gram kükürt ile otuz iki gram oksijen gazı tepkimeye giriyor.' },
        { text: 'Toplam kütleyi bulmak için bu iki değeri toplarız.' },
        { text: 'Otuz iki artı otuz iki, altmış dört gram eder.' },
        { text: 'Sonuçta altmış dört gram kükürt dioksit oluşur.' },
      ],
    },
    // SAHNE 13
    {
      id: 'unknown-mass-problem',
      order: 12,
      title: 'Bilinmeyen Kütleyi Hesapla',
      subtitle: '15 g + ? g = 70 g',
      learningObjective: 'Kütlenin korunumu kanununu kullanarak bilinmeyen kütleyi hesaplamak.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 27,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        '15 g A ve bilinmeyen B maddesi 70 g ürün oluşturur; 4 saniyelik düşünme süresinin ardından 70 - 15 = 55 g çözümü açılır.',
      visualElements: [
        { id: 'mass-a', label: '15 g A maddesi', role: 'input' },
        { id: 'mass-b', label: '? g B maddesi', role: 'concept' },
        { id: 'mass-prod', label: '70 g bileşik', role: 'output' },
      ],
      animations: [
        { id: 's13-1', target: 'mass-a', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '15 g A, ? g B ve 70 g ürün gösterilir.' },
        { id: 's13-2', target: 'mass-b', type: 'transform', startRatio: 0.68, endRatio: 1, description: 'Düşünme sonrası 70 - 15 = 55 g açılır.' },
      ],
      onScreenTexts: ['15 g + ? = 70 g', '70 - 15 = 55 g'],
      narrationScript:
        'Şimdi sıra sende. On beş gram A maddesi ile B maddesi tepkimeye giriyor ve toplam yetmiş gram bileşik oluşuyor. Peki B maddesinin kütlesi kaç gram olmalı? Çünkü girenlerin toplam kütlesi ürünün kütlesine eşit olmalı. Yetmişten on beşi çıkarırsak elli beş buluruz. Demek ki B maddesi elli beş gramdır.',
      narrationSegments: [
        { text: 'Şimdi sıra sende.' },
        { text: 'On beş gram A maddesi ile B maddesi tepkimeye giriyor.' },
        { text: 'Toplam yetmiş gram bileşik oluşuyor.' },
        { text: 'Peki B maddesinin kütlesi kaç gram olmalı?', pauseAfterSec: 4 },
        { text: 'Çünkü girenlerin toplam kütlesi ürünün kütlesine eşit olmalı.' },
        { text: 'Yetmişten on beşi çıkarırsak elli beş buluruz.' },
        { text: 'Demek ki B maddesi elli beş gramdır.' },
      ],
    },
    // SAHNE 14
    {
      id: 'open-closed-container',
      order: 13,
      title: 'Gaz Çıkışı ve Kütle Ölçümü',
      subtitle: 'Açık kap vs. kapalı kap',
      learningObjective:
        'Açık kapta gaz çıkışı olduğunda tartılan kütlenin neden azalmış gibi göründüğünü açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'yanilgi-giderme',
      durationSec: 27,
      transition: 'camera-pan',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Yan yana iki terazi: açık kapta oluşan gaz dışarı kaçar ve terazi değeri düşer; kapalı kapta gaz içeride kalır ve kütle sabit kalır.',
      visualElements: [
        { id: 'open-jar', label: 'Açık kap', role: 'comparison' },
        { id: 'closed-jar', label: 'Kapalı kap', role: 'comparison' },
      ],
      animations: [
        { id: 's14-1', target: 'open-jar', type: 'travel', startRatio: 0.15, endRatio: 0.6, description: 'Gaz parçacıkları açık kaptan kaçar.' },
        { id: 's14-2', target: 'closed-jar', type: 'highlight', startRatio: 0.6, endRatio: 1, description: 'Kapalı kapta terazi sabit kalır.' },
      ],
      onScreenTexts: ['AÇIK KAP: Gaz çıkabilir.', 'KAPALI KAP: Toplam kütle korunur.'],
      narrationScript:
        'Burada önemli bir ayrıntı var. Bazı kimyasal tepkimelerde gaz oluşabilir. Kap açık olduğunda bu gaz çevreye kaçabilir. Bu nedenle kabı tarttığımızda kütle azalmış gibi görünebilir. Ancak gaz da dâhil olmak üzere bütün maddeleri hesaba kattığımızda toplam kütle korunur. Kapalı kapta ise maddeler dışarı çıkamadığı için sistemin toplam kütlesi sabit kalır.',
      narrationSegments: [
        { text: 'Burada önemli bir ayrıntı var.' },
        { text: 'Bazı kimyasal tepkimelerde gaz oluşabilir.' },
        { text: 'Kap açık olduğunda bu gaz çevreye kaçabilir.' },
        { text: 'Bu nedenle kabı tarttığımızda kütle azalmış gibi görünebilir.' },
        { text: 'Ancak gaz da dâhil olmak üzere bütün maddeleri hesaba kattığımızda toplam kütle korunur.' },
        { text: 'Kapalı kapta ise maddeler dışarı çıkamadığı için sistemin toplam kütlesi sabit kalır.' },
      ],
    },
    // SAHNE 15
    {
      id: 'chemical-reaction-summary',
      order: 14,
      title: 'Kimyasal Tepkimeleri Hatırla',
      subtitle: 'Özet ve kontrol sorusu',
      learningObjective: 'Temel kavramları sentezlemek ve öğrencinin öğrendiği bilgileri kontrol etmek.',
      curriculumOutcome: OUTCOME,
      phase: 'butuncul-ozet',
      durationSec: 34,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Merkezde reaktif→ürün tepkime modeli, atom sayımı ve kütle dengesi özeti; ardından girenler azalırken ürün kütlesinin artmasını soran kapanış sorusu.',
      visualElements: [
        { id: 'summary-model', label: 'Tepkime ve korunum özeti', role: 'diagram' },
        { id: 'final-quiz', label: 'Kapanış sorusu', role: 'concept' },
      ],
      animations: [
        { id: 's15-1', target: 'summary-model', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Temel ilkeler sırayla açılır.' },
        { id: 's15-2', target: 'final-quiz', type: 'transform', startRatio: 0.72, endRatio: 1, description: 'Cevap düşünme süresi sonrası gösterilir.' },
      ],
      onScreenTexts: ['REAKTİF → ÜRÜN', 'BAĞLAR DEĞİŞİR', 'ATOMLAR KORUNUR', 'KÜTLE KORUNUR'],
      narrationScript:
        'Şimdi öğrendiklerimizi hatırlayalım. Kimyasal tepkimelerde başlangıç maddelerine reaktif, oluşan yeni maddelere ürün denir. Eski bağlar kopar, yeni bağlar oluşur. Atomların sayısı ve çeşidi korunur. Bu nedenle toplam kütle de korunur. Şimdi son bir soru: Kapalı bir kapta gerçekleşen kimyasal tepkimede, zamanla giren maddelerin kütlesi azalırken ürünlerin kütlesine ne olur? Doğru cevap: Ürünlerin kütlesi artar. Çünkü harcanan maddeler kadar yeni ürün oluşur ve toplam kütle sabit kalır.',
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi hatırlayalım.' },
        { text: 'Kimyasal tepkimelerde başlangıç maddelerine reaktif, oluşan yeni maddelere ürün denir.' },
        { text: 'Eski bağlar kopar, yeni bağlar oluşur.' },
        { text: 'Atomların sayısı ve çeşidi korunur.' },
        { text: 'Bu nedenle toplam kütle de korunur.' },
        { text: 'Şimdi son bir soru: Kapalı bir kapta gerçekleşen kimyasal tepkimede, zamanla giren maddelerin kütlesi azalırken ürünlerin kütlesine ne olur?', pauseAfterSec: 4 },
        { text: 'Doğru cevap: Ürünlerin kütlesi artar.' },
        { text: 'Çünkü harcanan maddeler kadar yeni ürün oluşur ve toplam kütle sabit kalır.' },
      ],
    },
  ],
};
