import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '8. Sınıf • Fen Bilimleri • 14. Hafta';
const OUTCOME =
  'F.8.4.2.1 — Fiziksel ve kimyasal değişim arasındaki farkları, çeşitli olayları gözlemleyerek açıklar.';

export const fizikselVeKimyasalDegisimlerProject: PreviewLessonProject = {
  id: 'preview-fiziksel-ve-kimyasal-degisimler',
  slug: 'fiziksel-ve-kimyasal-degisimler',
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Madde ve Endüstri',
  topicTitle: 'Fiziksel ve Kimyasal Değişimler',
  sourceRoute:
    '/8-sinif/fen-bilimleri/madde-ve-endustri/fiziksel-ve-kimyasal-degisimler',
  outcomes: [OUTCOME],
  chapters: [
    {
      id: 'ch-1-fiziksel-degisim',
      title: '1. Fiziksel Değişim ve Temel Ayrım',
      subtitle: 'Maddenin kimliğinin korunduğu değişimler',
      sceneIds: [
        'matter-change-hook',
        'physical-change-definition',
        'physical-particle-structure',
        'physical-state-changes',
        'physical-dissolution',
        'physical-shape-changes',
        'physical-change-attention',
      ],
    },
    {
      id: 'ch-2-kimyasal-degisim',
      title: '2. Kimyasal Değişim ve Belirtileri',
      subtitle: 'Yeni maddelerin oluştuğu değişimler ve günlük örnekler',
      sceneIds: [
        'chemical-change-definition',
        'chemical-particle-structure',
        'chemical-change-indicators',
        'chemical-rusting',
        'chemical-combustion',
        'chemical-decay',
        'chemical-cooking-fermentation',
      ],
    },
    {
      id: 'ch-3-karsilastirma-ozet',
      title: '3. Karşılaştırma ve Özet',
      subtitle: 'Aynı maddede iki değişim ve temel ölçüt',
      sceneIds: [
        'apple-physical-chemical-comparison',
        'physical-chemical-comparison',
        'matter-change-summary',
      ],
    },
    {
      id: 'ch-4-degerlendirme',
      title: '4. Düşünme, Kontrol Soruları ve Kapanış',
      subtitle: 'Bilimsel akıl yürütme ve adım adım çözümlü sorular',
      sceneIds: [
        'matter-change-reflection',
        'matter-change-quiz-1',
        'matter-change-quiz-2',
        'matter-change-quiz-3',
        'matter-change-ending',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'matter-change-hook',
      order: 0,
      title: 'Bir Madde Nasıl Değişir?',
      subtitle: 'Fiziksel mi, Kimyasal mı?',
      learningObjective:
        'Öğrencinin fiziksel ve kimyasal değişim arasındaki temel farkı merak etmesini sağlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'merak-uyandirma',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Taze elma dilimlenir, yalnızca şekli değişir; ardından açıkta kalan elma yüzeyi zamanla kararır. İki değişim yan yana karşılaştırılır.',
      visualElements: [
        { id: 'fresh-apple', label: 'Taze dilimlenmiş elma', role: 'hero' },
        { id: 'browned-apple', label: 'Kararmış elma', role: 'comparison' },
      ],
      animations: [
        { id: 's01-1', target: 'fresh-apple', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Taze elma ve dilimlenme gösterilir.' },
        { id: 's01-2', target: 'browned-apple', type: 'transform', startRatio: 0.4, endRatio: 0.85, description: 'Açıkta kalan elmanın kararması gösterilir.' },
      ],
      onScreenTexts: ['Fiziksel mi, Kimyasal mı?', 'Aynı madde, iki farklı değişim.'],
      narrationScript:
        'Bir elmayı düşün. Önce onu dilimleyelim. Sonra bir süre açıkta bırakalım. İlkinde yalnızca şekli değişti. İkincisinde ise rengi kararmaya başladı. Peki, bu iki olayda aynı tür değişim mi gerçekleşti? İşte bugün maddelerin değişirken kimliklerini koruyup korumadığını keşfedeceğiz.',
      narrationSegments: [
        { text: 'Bir elmayı düşün. Önce onu dilimleyelim.' },
        { text: 'Sonra bir süre açıkta bırakalım.' },
        { text: 'İlkinde yalnızca şekli değişti.' },
        { text: 'İkincisinde ise rengi kararmaya başladı.' },
        { text: 'Peki, bu iki olayda aynı tür değişim mi gerçekleşti?', pauseAfterSec: 3 },
        { text: 'İşte bugün maddelerin değişirken kimliklerini koruyup korumadığını keşfedeceğiz.' },
      ],
    },
    // SAHNE 02
    {
      id: 'physical-change-definition',
      order: 1,
      title: 'Fiziksel Değişim Nedir?',
      subtitle: 'Maddenin kimliği korunur.',
      learningObjective:
        'Maddenin kimliği korunurken dış görünüşünün değiştiğini kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Düzenli katı madde bloğu kesilerek parçalara ayrılır; makro yakınlaşmada her parçadaki taneciklerin kimliğinin aynı kaldığı görülür.',
      visualElements: [
        { id: 'solid-block', label: 'Kesilen katı madde', role: 'hero' },
        { id: 'particle-zoom', label: 'Tanecik kimliği modeli', role: 'diagram' },
      ],
      animations: [
        { id: 's02-1', target: 'solid-block', type: 'transform', startRatio: 0.1, endRatio: 0.55, description: 'Madde parçalara ayrılır.' },
        { id: 's02-2', target: 'particle-zoom', type: 'camera-zoom', startRatio: 0.55, endRatio: 0.95, description: 'İç yapı aynı kalır.' },
      ],
      onScreenTexts: ['Fiziksel Değişim', 'Maddenin kimliği korunur.'],
      narrationScript:
        'Bir madde kesildiğinde, kırıldığında veya şekli değiştiğinde her zaman yeni bir madde oluşmaz. Çünkü bazen değişen yalnızca maddenin dış görünüşüdür. Şekli, boyutu veya fiziksel hâli değişebilir. Ancak maddenin iç yapısı ve kimliği aynı kalır. Bu tür olaylara fiziksel değişim denir.',
      narrationSegments: [
        { text: 'Bir madde kesildiğinde, kırıldığında veya şekli değiştiğinde her zaman yeni bir madde oluşmaz.' },
        { text: 'Çünkü bazen değişen yalnızca maddenin dış görünüşüdür.' },
        { text: 'Şekli, boyutu veya fiziksel hâli değişebilir.' },
        { text: 'Ancak maddenin iç yapısı ve kimliği aynı kalır.' },
        { text: 'Bu tür olaylara fiziksel değişim denir.' },
      ],
    },
    // SAHNE 03
    {
      id: 'physical-particle-structure',
      order: 2,
      title: 'Tanecikler Aynı Kalır',
      subtitle: 'Düzen ve mesafe değişebilir.',
      learningObjective:
        'Fiziksel değişimde taneciklerin kimliğinin değişmediğini görselleştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Katı ve sıvı tanecik modelleri karşılaştırılır; taneciklerin arasındaki mesafe ve düzen değişirken tanecik türünün aynı kaldığı gösterilir.',
      visualElements: [
        { id: 'particle-grid', label: 'Düzenli tanecik modeli', role: 'visualization' },
        { id: 'particle-spacing', label: 'Mesafe değişimi', role: 'process' },
      ],
      animations: [
        { id: 's03-1', target: 'particle-grid', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Tanecikler yakınlaşır.' },
        { id: 's03-2', target: 'particle-spacing', type: 'move', startRatio: 0.45, endRatio: 0.9, description: 'Tanecikler arası mesafe açılır.' },
      ],
      onScreenTexts: ['Tanecikler aynı kalır.', 'Düzen ve mesafe değişebilir.'],
      narrationScript:
        'Fiziksel değişimi anlamanın en iyi yollarından biri tanecik modeline bakmaktır. Maddenin dış şekli değişse bile onu oluşturan taneciklerin kimliği değişmez. Bazı olaylarda tanecikler arasındaki mesafe değişebilir. Ancak yeni bir madde oluşturacak şekilde tanecik yapısı değişmez.',
      narrationSegments: [
        { text: 'Fiziksel değişimi anlamanın en iyi yollarından biri tanecik modeline bakmaktır.' },
        { text: 'Maddenin dış şekli değişse bile onu oluşturan taneciklerin kimliği değişmez.' },
        { text: 'Bazı olaylarda tanecikler arasındaki mesafe değişebilir.' },
        { text: 'Ancak yeni bir madde oluşturacak şekilde tanecik yapısı değişmez.' },
      ],
    },
    // SAHNE 04
    {
      id: 'physical-state-changes',
      order: 3,
      title: 'Katı, Sıvı ve Gaz',
      subtitle: 'Erime • Buharlaşma • Donma',
      learningObjective:
        'Erime, buharlaşma ve donmanın fiziksel değişim olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Eriyen buz küpleri, kaynayan su ve eriyen tereyağı fotoğraflarıyla katı-sıvı-gaz dönüşümleri ve su molekülünün değişmeyen kimliği gösterilir.',
      visualElements: [
        { id: 'ice-photo', label: 'Buz küpleri', role: 'example' },
        { id: 'boiling-photo', label: 'Buharlaşan su', role: 'example' },
        { id: 'butter-photo', label: 'Eriyen yağ', role: 'example' },
      ],
      animations: [
        { id: 's04-1', target: 'ice-photo', type: 'transform', startRatio: 0.1, endRatio: 0.45, description: 'Katıdan sıvıya geçiş.' },
        { id: 's04-2', target: 'boiling-photo', type: 'reveal', startRatio: 0.45, endRatio: 0.75, description: 'Sıvıdan gaza geçiş.' },
        { id: 's04-3', target: 'butter-photo', type: 'reveal', startRatio: 0.75, endRatio: 1, description: 'Yağın erimesi.' },
      ],
      onScreenTexts: ['Hal Değişimleri', 'Erime • Buharlaşma • Donma'],
      narrationScript:
        'Maddeler katı, sıvı ve gaz hâllerinde bulunabilir. Buzun eriyerek suya dönüşmesi, suyun buharlaşması ve suyun donarak yeniden buz hâline gelmesi hal değişimleridir. Bu olaylarda maddenin fiziksel hâli değişir. Ancak madde yine sudur. Yani maddenin kimliği korunur. Yağın erimesi de aynı şekilde fiziksel değişime örnektir.',
      narrationSegments: [
        { text: 'Maddeler katı, sıvı ve gaz hâllerinde bulunabilir.' },
        { text: 'Buzun eriyerek suya dönüşmesi...' },
        { text: 'Suyun buharlaşması...' },
        { text: 'Ve suyun donarak yeniden buz hâline gelmesi hal değişimleridir.' },
        { text: 'Bu olaylarda maddenin fiziksel hâli değişir.' },
        { text: 'Ancak madde yine sudur.' },
        { text: 'Yani maddenin kimliği korunur.' },
        { text: 'Yağın erimesi de aynı şekilde fiziksel değişime örnektir.' },
      ],
    },
    // SAHNE 05
    {
      id: 'physical-dissolution',
      order: 4,
      title: 'Şeker Suda Kaybolur mu?',
      subtitle: 'Çözünme = Fiziksel Değişim',
      learningObjective:
        'Çözünme olayında maddenin kimliğinin korunduğunu ve geri kazanılabildiğini açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Şekerin suya dökülmesi, mikroskobik çözünme modeli, düşünme sorusu ve buharlaştırma sonrası saat camında yeniden oluşan şeker kristalleri.',
      visualElements: [
        { id: 'sugar-dissolve', label: 'Suda çözünen şeker', role: 'hero' },
        { id: 'sugar-crystals', label: 'Yeniden kazanılan şeker kristalleri', role: 'output' },
      ],
      animations: [
        { id: 's05-1', target: 'sugar-dissolve', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Şeker su içinde dağılır.' },
        { id: 's05-2', target: 'sugar-crystals', type: 'transform', startRatio: 0.65, endRatio: 0.95, description: 'Buharlaştırma ile kristaller geri elde edilir.' },
      ],
      onScreenTexts: ['Çözünme = Fiziksel Değişim', 'Şekerin kimliği korunur.'],
      narrationScript:
        'Bir bardak suya şeker attığımızı düşünelim. Karıştırdığımızda şeker kristalleri gözden kaybolur. Peki, şeker gerçekten yok oldu mu? Hayır. Şeker suyun içinde çözünmüştür. Suyun bir kısmını buharlaştırdığımızda saat camında yeniden şeker kristalleri elde edebiliriz. Çünkü şekerin kimliği değişmemiştir. Bu nedenle çözünme fiziksel değişimdir.',
      narrationSegments: [
        { text: 'Bir bardak suya şeker attığımızı düşünelim.' },
        { text: 'Karıştırdığımızda şeker kristalleri gözden kaybolur.' },
        { text: 'Peki, şeker gerçekten yok oldu mu?', pauseAfterSec: 3 },
        { text: 'Hayır. Şeker suyun içinde çözünmüştür.' },
        { text: 'Suyun bir kısmını buharlaştırdığımızda saat camında yeniden şeker kristalleri elde edebiliriz.' },
        { text: 'Çünkü şekerin kimliği değişmemiştir.' },
        { text: 'Bu nedenle çözünme fiziksel değişimdir.' },
      ],
    },
    // SAHNE 06
    {
      id: 'physical-shape-changes',
      order: 5,
      title: 'Şekil Değişir, Kimlik Değişmez',
      subtitle: 'Kesilme • Kırılma • Dilimlenme',
      learningObjective:
        'Kesilme, kırılma ve dilimlenme olaylarını fiziksel değişim olarak sınıflandırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kırılmış cam bardak, yırtılmış kâğıt ve dilimlenmiş patates fotoğrafları sırayla incelenir; şekil ve boyut değişse de kimliğin aynı kaldığı vurgulanır.',
      visualElements: [
        { id: 'broken-glass', label: 'Kırılmış cam', role: 'example' },
        { id: 'torn-paper', label: 'Yırtılmış kâğıt', role: 'example' },
        { id: 'sliced-potato', label: 'Dilimlenmiş patates', role: 'example' },
      ],
      animations: [
        { id: 's06-1', target: 'broken-glass', type: 'reveal', startRatio: 0.05, endRatio: 0.35, description: 'Cam kırılması.' },
        { id: 's06-2', target: 'torn-paper', type: 'reveal', startRatio: 0.35, endRatio: 0.65, description: 'Kâğıt yırtılması.' },
        { id: 's06-3', target: 'sliced-potato', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Patates dilimlenmesi.' },
      ],
      onScreenTexts: ['Kesilme • Kırılma • Dilimlenme', 'Hepsi fiziksel değişimdir.'],
      narrationScript:
        'Bir cam bardağın kırıldığını düşün. Artık bardak tek parça değildir. Bir kâğıdı yırttığımızda veya patatesi dilimlediğimizde de görünüş değişir. Ancak cam yine camdır, kâğıt yine kâğıttır ve patates yine patatestir. Çünkü bu olaylarda yalnızca şekil ve boyut değişmiştir. Yeni bir madde oluşmamıştır.',
      narrationSegments: [
        { text: 'Bir cam bardağın kırıldığını düşün.' },
        { text: 'Artık bardak tek parça değildir.' },
        { text: 'Bir kâğıdı yırttığımızda...' },
        { text: 'Veya patatesi dilimlediğimizde de görünüş değişir.' },
        { text: 'Ancak cam yine camdır, kâğıt yine kâğıttır ve patates yine patatestir.' },
        { text: 'Çünkü bu olaylarda yalnızca şekil ve boyut değişmiştir.' },
        { text: 'Yeni bir madde oluşmamıştır.' },
      ],
    },
    // SAHNE 07
    {
      id: 'physical-change-attention',
      order: 6,
      title: 'Önemli Bir Ayrıntı',
      subtitle: 'Görünüşe değil, kimliğe bak!',
      learningObjective:
        'Hal değişimi ve çözünmenin fiziksel değişim olduğu bilgisini pekiştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'yanilgi-giderme',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Eriyen buzul, kaynayan su ve şekerli su örnekleri yan yana incelenir; yalnızca dış görünüşe değil, maddenin kimliğine bakılması gerektiği vurgulanır.',
      visualElements: [
        { id: 'melting-glacier', label: 'Eriyen buzul', role: 'example' },
        { id: 'identity-check', label: 'Kimlik ölçütü', role: 'concept' },
      ],
      animations: [
        { id: 's07-1', target: 'melting-glacier', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.55, description: 'Hal değişimi ve çözünme vurgulanır.' },
        { id: 's07-2', target: 'identity-check', type: 'highlight', startRatio: 0.6, endRatio: 0.95, description: 'Ana ölçüt merkezde belirir.' },
      ],
      onScreenTexts: ['Görünüşe değil, kimliğe bak!'],
      narrationScript:
        'Şimdi önemli bir noktayı hatırlayalım. Bir maddenin erimesi, buharlaşması veya donması onun kimliğini değiştirmez. Aynı şekilde şekerin suda çözünmesi de yeni bir madde oluşturmaz. Görünüşün değişmesi, maddenin mutlaka kimyasal değişime uğradığı anlamına gelmez. Asıl bakmamız gereken, maddenin kimliğinin değişip değişmediğidir.',
      narrationSegments: [
        { text: 'Şimdi önemli bir noktayı hatırlayalım.' },
        { text: 'Bir maddenin erimesi, buharlaşması veya donması onun kimliğini değiştirmez.' },
        { text: 'Aynı şekilde şekerin suda çözünmesi de yeni bir madde oluşturmaz.' },
        { text: 'Görünüşün değişmesi, maddenin mutlaka kimyasal değişime uğradığı anlamına gelmez.' },
        { text: 'Asıl bakmamız gereken, maddenin kimliğinin değişip değişmediğidir.' },
      ],
    },
    // SAHNE 08
    {
      id: 'chemical-change-definition',
      order: 7,
      title: 'Yeni Bir Madde Oluşuyor',
      subtitle: 'Kimyasal Değişim',
      learningObjective:
        'Kimyasal değişimde yeni maddelerin oluştuğunu ve maddenin kimliğinin değiştiğini öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Temiz kâğıt ile yanmış kâğıt ve kül kalıntısı karşılaştırılır; kimyasal değişimde iç yapının değiştiği gösterilir.',
      visualElements: [
        { id: 'clean-paper', label: 'Başlangıç kâğıdı', role: 'input' },
        { id: 'burnt-paper', label: 'Yanmış kâğıt ve kül', role: 'output' },
      ],
      animations: [
        { id: 's08-1', target: 'clean-paper', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Başlangıç durumu.' },
        { id: 's08-2', target: 'burnt-paper', type: 'transform', startRatio: 0.35, endRatio: 0.9, description: 'Yanma sonucu yeni maddeler oluşur.' },
      ],
      onScreenTexts: ['Kimyasal Değişim', 'Yeni maddeler oluşur.'],
      narrationScript:
        'Şimdi farklı bir değişimi inceleyelim. Bir kâğıt yandığında artık yalnızca şekli değişmez. Maddenin iç yapısı da değişir ve yeni maddeler oluşur. Eski kâğıdın özelliklerini kaybetmesi, kimliğinin değiştiğini gösterir. Maddenin iç yapısının ve kimliğinin değişerek yeni maddeler oluşturmasına kimyasal değişim denir.',
      narrationSegments: [
        { text: 'Şimdi farklı bir değişimi inceleyelim.' },
        { text: 'Bir kâğıt yandığında artık yalnızca şekli değişmez.' },
        { text: 'Maddenin iç yapısı da değişir ve yeni maddeler oluşur.' },
        { text: 'Eski kâğıdın özelliklerini kaybetmesi, kimliğinin değiştiğini gösterir.' },
        { text: 'Maddenin iç yapısının ve kimliğinin değişerek yeni maddeler oluşturmasına kimyasal değişim denir.' },
      ],
    },
    // SAHNE 09
    {
      id: 'chemical-particle-structure',
      order: 8,
      title: 'Tanecikler Yeniden Düzenlenir',
      subtitle: 'Kimyasal değişim = Yeni madde',
      learningObjective:
        'Kimyasal değişimde tanecik yapısının değiştiğini ve yeni madde oluştuğunu açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Başlangıç maddesinin tanecikleri arasındaki bağlar kopar, atomlar yok olmadan yeniden düzenlenerek yeni ürün taneciklerini oluşturur.',
      visualElements: [
        { id: 'reactant-molecules', label: 'Başlangıç tanecikleri', role: 'input' },
        { id: 'product-molecules', label: 'Yeni ürün tanecikleri', role: 'output' },
      ],
      animations: [
        { id: 's09-1', target: 'reactant-molecules', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Başlangıç bağları gösterilir.' },
        { id: 's09-2', target: 'product-molecules', type: 'transform', startRatio: 0.4, endRatio: 0.9, description: 'Atomlar yeniden düzenlenir.' },
      ],
      onScreenTexts: ['Kimyasal değişim = Yeni madde'],
      narrationScript:
        'Fiziksel değişimde taneciklerin kimliği korunuyordu. Kimyasal değişimde ise durum farklıdır. Başlangıçtaki maddeyi oluşturan taneciklerin yapısı değişir ve farklı özelliklere sahip yeni maddeler meydana gelir. Yani yalnızca görünüş değil, maddenin iç yapısı da değişmiştir.',
      narrationSegments: [
        { text: 'Fiziksel değişimde taneciklerin kimliği korunuyordu.' },
        { text: 'Kimyasal değişimde ise durum farklıdır.' },
        { text: 'Başlangıçtaki maddeyi oluşturan taneciklerin yapısı değişir.' },
        { text: 'Farklı özelliklere sahip yeni maddeler meydana gelir.' },
        { text: 'Yani yalnızca görünüş değil, maddenin iç yapısı da değişmiştir.' },
      ],
    },
    // SAHNE 10
    {
      id: 'chemical-change-indicators',
      order: 9,
      title: 'Değişimi Nasıl Anlarız?',
      subtitle: 'Renk • Gaz • Isı • Işık',
      learningObjective:
        'Renk değişimi, gaz çıkışı, ısı ve ışık yayılmasını kimyasal değişim belirtileri olarak tanımak.',
      curriculumOutcome: OUTCOME,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Karamelize şeker (renk değişimi), tepkimede gaz kabarcıkları (gaz çıkışı) ve alev (ısı-ışık yayılması) sırayla açılır; tek başlarına kesin kanıt olmadıkları vurgulanır.',
      visualElements: [
        { id: 'caramelized-sugar', label: 'Kararan şeker', role: 'example' },
        { id: 'gas-bubbles', label: 'Gaz kabarcıkları', role: 'example' },
        { id: 'flame-light', label: 'Isı ve ışık yayılması', role: 'example' },
      ],
      animations: [
        { id: 's10-1', target: 'caramelized-sugar', type: 'reveal', startRatio: 0.15, endRatio: 0.4, description: 'Renk değişimi.' },
        { id: 's10-2', target: 'gas-bubbles', type: 'reveal', startRatio: 0.4, endRatio: 0.65, description: 'Gaz çıkışı.' },
        { id: 's10-3', target: 'flame-light', type: 'reveal', startRatio: 0.65, endRatio: 0.9, description: 'Isı ve ışık.' },
      ],
      onScreenTexts: ['Kimyasal Değişim Belirtileri', 'Renk • Gaz • Isı • Işık'],
      narrationScript:
        'Kimyasal değişimleri gözlemlerken bazı ipuçlarından yararlanabiliriz. Bunlardan ilki renk değişimidir. Örneğin ısıtılan şeker zamanla kararır. Bir diğer belirti gaz çıkışıdır. Tepkime sırasında kabarcıklar oluşabilir. Bazı kimyasal değişimlerde ısı veya ışık da açığa çıkar. Ancak unutmayalım: Bu belirtiler kimyasal değişime işaret edebilir; tek başlarına her durumda kesin kanıt değildir.',
      narrationSegments: [
        { text: 'Kimyasal değişimleri gözlemlerken bazı ipuçlarından yararlanabiliriz.' },
        { text: 'Bunlardan ilki renk değişimidir.' },
        { text: 'Örneğin ısıtılan şeker zamanla kararır.' },
        { text: 'Bir diğer belirti gaz çıkışıdır.' },
        { text: 'Tepkime sırasında kabarcıklar oluşabilir.' },
        { text: 'Bazı kimyasal değişimlerde ısı veya ışık da açığa çıkar.' },
        { text: 'Ancak unutmayalım: Bu belirtiler kimyasal değişime işaret edebilir; tek başlarına her durumda kesin kanıt değildir.' },
      ],
    },
    // SAHNE 11
    {
      id: 'chemical-rusting',
      order: 10,
      title: 'Demir Neden Paslanır?',
      subtitle: 'Paslanma = Kimyasal Değişim',
      learningObjective:
        'Paslanmanın kimyasal değişim olduğunu kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#B45309',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Temiz demir yüzeyi hava ve nemle tepkimeye girer, oksijenle etkileşimi gösterilir ve paslanmış demir yüzeyiyle karşılaştırılır.',
      visualElements: [
        { id: 'clean-iron', label: 'Temiz demir', role: 'input' },
        { id: 'rusty-iron', label: 'Paslanmış demir', role: 'output' },
      ],
      animations: [
        { id: 's11-1', target: 'clean-iron', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Temiz metal yüzeyi.' },
        { id: 's11-2', target: 'rusty-iron', type: 'transform', startRatio: 0.35, endRatio: 0.9, description: 'Pas tabakası oluşumu.' },
      ],
      onScreenTexts: ['Paslanma = Kimyasal Değişim'],
      narrationScript:
        'Bir demir parçasını uzun süre hava ve nemle temas hâlinde bıraktığımızda yüzeyinde kahverengi bir tabaka oluşabilir. Buna paslanma denir. Demir, havadaki oksijenle ve nemin etkisiyle tepkimeye girerek pas olarak adlandırdığımız yeni maddelerin oluşmasına neden olur. Demirin yalnızca görünüşü değişmez, kimliği de değişime uğrar. Bu nedenle paslanma kimyasal değişimdir.',
      narrationSegments: [
        { text: 'Bir demir parçasını uzun süre hava ve nemle temas hâlinde bıraktığımızda...' },
        { text: 'Yüzeyinde kahverengi bir tabaka oluşabilir.' },
        { text: 'Buna paslanma denir.' },
        { text: 'Demir, havadaki oksijenle ve nemin etkisiyle tepkimeye girer.' },
        { text: 'Pas olarak adlandırdığımız yeni maddeler oluşur.' },
        { text: 'Demirin yalnızca görünüşü değişmez, kimliği de değişime uğrar.' },
        { text: 'Bu nedenle paslanma kimyasal değişimdir.' },
      ],
    },
    // SAHNE 12
    {
      id: 'chemical-combustion',
      order: 11,
      title: 'Yanma Bir Kimyasal Değişimdir',
      subtitle: 'Yeni maddeler + Isı + Işık',
      learningObjective:
        'Kâğıt ve odunun yanmasının kimyasal değişim olduğunu kavratmak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Yanan odun alevleri ve kömürleşmiş odun kalıntıları gösterilir; yanma sırasında ısı, ışık ve yeni maddelerin oluştuğu vurgulanır.',
      visualElements: [
        { id: 'wood-flame', label: 'Alev ve ışık yayılımı', role: 'hero' },
        { id: 'burning-charcoal', label: 'Kömürleşmiş odun', role: 'output' },
      ],
      animations: [
        { id: 's12-1', target: 'wood-flame', type: 'reveal', startRatio: 0, endRatio: 0.5, description: 'Isı ve ışık yayılımı.' },
        { id: 's12-2', target: 'burning-charcoal', type: 'transform', startRatio: 0.5, endRatio: 0.95, description: 'Kömür ve kül kalıntıları.' },
      ],
      onScreenTexts: ['Yanma', 'Yeni maddeler + Isı + Işık'],
      narrationScript:
        'Odun veya kâğıt yandığında yalnızca biçimleri değişmez. Yanma sırasında yeni maddeler oluşur. Aynı zamanda çevreye ısı ve ışık yayılır. Yanma sonrasında başlangıçtaki odun veya kâğıt eski özelliklerini korumaz. Bu nedenle kâğıdın ve odunun yanması kimyasal değişim örneğidir.',
      narrationSegments: [
        { text: 'Odun veya kâğıt yandığında yalnızca biçimleri değişmez.' },
        { text: 'Yanma sırasında yeni maddeler oluşur.' },
        { text: 'Aynı zamanda çevreye ısı ve ışık yayılır.' },
        { text: 'Yanma sonrasında başlangıçtaki odun veya kâğıt eski özelliklerini korumaz.' },
        { text: 'Bu nedenle kâğıdın ve odunun yanması kimyasal değişim örneğidir.' },
      ],
    },
    // SAHNE 13
    {
      id: 'chemical-decay',
      order: 12,
      title: 'Doğada Gerçekleşen Değişimler',
      subtitle: 'Küflenme • Çürüme • Sararma',
      learningObjective:
        'Çürüme, küflenme ve yaprakların sararmasının kimyasal değişim olduğunu öğretmek.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 21,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Zaman çizgisi üzerinde küflenmiş ekmek, çürüyen meyve ve sonbaharda sararan yaprak fotoğrafları sırayla açılır.',
      visualElements: [
        { id: 'moldy-bread', label: 'Küflenmiş ekmek', role: 'example' },
        { id: 'rotting-fruit', label: 'Çürüyen meyve', role: 'example' },
        { id: 'autumn-leaf', label: 'Sararan yaprak', role: 'example' },
      ],
      animations: [
        { id: 's13-1', target: 'moldy-bread', type: 'reveal', startRatio: 0.15, endRatio: 0.4, description: 'Ekmeğin küflenmesi.' },
        { id: 's13-2', target: 'rotting-fruit', type: 'reveal', startRatio: 0.4, endRatio: 0.65, description: 'Meyvenin çürümesi.' },
        { id: 's13-3', target: 'autumn-leaf', type: 'reveal', startRatio: 0.65, endRatio: 0.9, description: 'Yaprağın sararması.' },
      ],
      onScreenTexts: ['Küflenme • Çürüme • Sararma', 'Kimyasal Değişim'],
      narrationScript:
        'Doğada da birçok kimyasal değişim gerçekleşir. Bir ekmek zamanla küflenebilir. Bir meyve çürüyebilir. Ağaçların yaprakları sonbaharda sararabilir. Bu olaylarda maddelerin yapısı değişir ve yeni maddeler oluşur. Bu nedenle küflenme, çürüme ve yaprakların sararması kimyasal değişim örnekleridir.',
      narrationSegments: [
        { text: 'Doğada da birçok kimyasal değişim gerçekleşir.' },
        { text: 'Bir ekmek zamanla küflenebilir.' },
        { text: 'Bir meyve çürüyebilir.' },
        { text: 'Ağaçların yaprakları sonbaharda sararabilir.' },
        { text: 'Bu olaylarda maddelerin yapısı değişir ve yeni maddeler oluşur.' },
        { text: 'Bu nedenle küflenme, çürüme ve yaprakların sararması kimyasal değişim örnekleridir.' },
      ],
    },
    // SAHNE 14
    {
      id: 'chemical-cooking-fermentation',
      order: 13,
      title: 'Mutfakta Kimyasal Değişim',
      subtitle: 'Pişme ve Mayalanma',
      learningObjective:
        'Yumurtanın pişmesi ve hamurun mayalanmasının kimyasal değişim olduğunu açıklamak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulama',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Çiğ yumurtanın pişmiş yumurtaya dönüşümü ve hamurun maya eklenerek kabarması süreç akışıyla gösterilir.',
      visualElements: [
        { id: 'raw-cooked-egg', label: 'Yumurtanın pişmesi', role: 'comparison' },
        { id: 'fermenting-dough', label: 'Hamurun mayalanması', role: 'process' },
      ],
      animations: [
        { id: 's14-1', target: 'raw-cooked-egg', type: 'transform', startRatio: 0.15, endRatio: 0.55, description: 'Yumurta pişer.' },
        { id: 's14-2', target: 'fermenting-dough', type: 'transform', startRatio: 0.55, endRatio: 0.95, description: 'Hamur kabarır.' },
      ],
      onScreenTexts: ['Pişme ve Mayalanma', 'Kimyasal Değişim'],
      narrationScript:
        'Mutfakta da kimyasal değişimlerle karşılaşırız. Çiğ yumurta ısıtıldığında pişerek farklı özellikler kazanır. Hamura maya eklendiğinde ise mayalanma gerçekleşir ve hamurun yapısı değişerek kabarır. Her iki olayda da başlangıçtaki maddenin özellikleri değişir. Bu nedenle yumurtanın pişmesi ve hamurun mayalanması kimyasal değişimdir.',
      narrationSegments: [
        { text: 'Mutfakta da kimyasal değişimlerle karşılaşırız.' },
        { text: 'Çiğ yumurta ısıtıldığında pişerek farklı özellikler kazanır.' },
        { text: 'Hamura maya eklendiğinde ise mayalanma gerçekleşir.' },
        { text: 'Hamurun yapısı değişerek kabarır.' },
        { text: 'Her iki olayda da başlangıçtaki maddenin özellikleri değişir.' },
        { text: 'Bu nedenle yumurtanın pişmesi ve hamurun mayalanması kimyasal değişimdir.' },
      ],
    },
    // SAHNE 15
    {
      id: 'apple-physical-chemical-comparison',
      order: 14,
      title: 'Aynı Elmada İki Farklı Değişim',
      subtitle: 'Dilimleme: Fiziksel • Kararma: Kimyasal',
      learningObjective:
        'Fiziksel ve kimyasal değişimi aynı madde üzerinden karşılaştırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'uygulamali-karsilastirma',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Başlangıçtaki elma önce dilimlenir (fiziksel değişim), ardından açıkta kalınca kararır (kimyasal değişim). İki aşama zaman çizgisiyle gösterilir.',
      visualElements: [
        { id: 'apple-slice', label: 'Elmanın dilimlenmesi', role: 'comparison' },
        { id: 'apple-brown', label: 'Elmanın kararması', role: 'comparison' },
      ],
      animations: [
        { id: 's15-1', target: 'apple-slice', type: 'reveal', startRatio: 0.1, endRatio: 0.5, description: 'Dilimleme fiziksel değişimdir.' },
        { id: 's15-2', target: 'apple-brown', type: 'transform', startRatio: 0.5, endRatio: 0.95, description: 'Kararma kimyasal değişimdir.' },
      ],
      onScreenTexts: ['Dilimleme: Fiziksel', 'Kararma: Kimyasal'],
      narrationScript:
        'Şimdi başlangıçta gördüğümüz elmaya geri dönelim. Elmayı dilimlediğimizde yalnızca şekli ve boyutu değişir. Maddenin kimliği korunur. Bu nedenle dilimleme fiziksel değişimdir. Ancak dilimlenmiş elmayı açıkta bıraktığımızda zamanla rengi kararır. Bu olayda elmanın yapısında kimyasal değişim gerçekleşir. Yani aynı elma üzerinde önce fiziksel, ardından kimyasal değişim gözlemleyebiliriz.',
      narrationSegments: [
        { text: 'Şimdi başlangıçta gördüğümüz elmaya geri dönelim.' },
        { text: 'Elmayı dilimlediğimizde yalnızca şekli ve boyutu değişir.' },
        { text: 'Maddenin kimliği korunur.' },
        { text: 'Bu nedenle dilimleme fiziksel değişimdir.' },
        { text: 'Ancak dilimlenmiş elmayı açıkta bıraktığımızda zamanla rengi kararır.' },
        { text: 'Bu olayda elmanın yapısında kimyasal değişim gerçekleşir.' },
        { text: 'Aynı elma üzerinde önce fiziksel, ardından kimyasal değişim gözlemleyebiliriz.' },
      ],
    },
    // SAHNE 16
    {
      id: 'physical-chemical-comparison',
      order: 15,
      title: 'İki Değişim Arasındaki Fark',
      subtitle: 'Fiziksel: Kimlik korunur • Kimyasal: Yeni madde oluşur',
      learningObjective:
        'İki değişim türünün temel özelliklerini karşılaştırmak.',
      curriculumOutcome: OUTCOME,
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sol tarafta eriyen buz ve korunan tanecik modeli; sağ tarafta paslanan demir ve değişen tanecik modeli karşılaştırılır.',
      visualElements: [
        { id: 'physical-panel', label: 'Fiziksel değişim karşılaştırması', role: 'comparison' },
        { id: 'chemical-panel', label: 'Kimyasal değişim karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 's16-1', target: 'physical-panel', type: 'reveal', startRatio: 0.1, endRatio: 0.45, description: 'Fiziksel değişim ölçütleri.' },
        { id: 's16-2', target: 'chemical-panel', type: 'reveal', startRatio: 0.45, endRatio: 0.9, description: 'Kimyasal değişim ölçütleri.' },
      ],
      onScreenTexts: ['Fiziksel: Kimlik korunur.', 'Kimyasal: Yeni madde oluşur.'],
      narrationScript:
        'Artık iki değişim türünü karşılaştıralım. Fiziksel değişimde maddenin şekli, boyutu veya fiziksel hâli değişir; kimliği korunur. Kimyasal değişimde ise maddenin iç yapısı değişir ve yeni maddeler oluşur. Fiziksel değişimde taneciklerin kimliği korunurken kimyasal değişimde farklı tanecik yapıları meydana gelir. Bu yüzden bir olayı değerlendirirken önce maddenin kimliğine bakmalıyız.',
      narrationSegments: [
        { text: 'Artık iki değişim türünü karşılaştıralım.' },
        { text: 'Fiziksel değişimde maddenin şekli, boyutu veya fiziksel hâli değişir.' },
        { text: 'Kimliği korunur.' },
        { text: 'Kimyasal değişimde ise maddenin iç yapısı değişir.' },
        { text: 'Yeni maddeler oluşur.' },
        { text: 'Fiziksel değişimde taneciklerin kimliği korunur.' },
        { text: 'Kimyasal değişimde farklı tanecik yapıları meydana gelir.' },
        { text: 'Bir olayı değerlendirirken önce maddenin kimliğine bakmalıyız.' },
      ],
    },
    // SAHNE 17
    {
      id: 'matter-change-summary',
      order: 16,
      title: 'Akılda Kalması Gerekenler',
      subtitle: 'Konu Özeti',
      learningObjective:
        'Konunun temel kavramlarını kısa bir sentezle pekiştirmek.',
      curriculumOutcome: OUTCOME,
      phase: 'konu-ozeti',
      durationSec: 25,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Fiziksel değişim ve kimyasal değişim örnekleri anlatıldıkça sırayla açılır, belirtiler ve ana ölçüt merkezde birleşir.',
      visualElements: [
        { id: 'summary-physical', label: 'Fiziksel değişim örnekleri', role: 'concept' },
        { id: 'summary-chemical', label: 'Kimyasal değişim örnekleri', role: 'concept' },
      ],
      animations: [
        { id: 's17-1', target: 'summary-physical', type: 'reveal', startRatio: 0.1, endRatio: 0.45, description: 'Fiziksel örnekler açılır.' },
        { id: 's17-2', target: 'summary-chemical', type: 'reveal', startRatio: 0.45, endRatio: 0.9, description: 'Kimyasal örnekler ve belirtiler açılır.' },
      ],
      onScreenTexts: ['Fiziksel: Kimlik korunur.', 'Kimyasal: Yeni madde oluşur.'],
      narrationScript:
        'Öğrendiklerimizi toparlayalım. Fiziksel değişimde maddenin kimliği korunur. Erime, buharlaşma, donma, çözünme, kırılma ve dilimlenme buna örnektir. Kimyasal değişimde yeni maddeler oluşur. Paslanma, yanma, küflenme, çürüme, pişme ve mayalanma bu değişime örnektir. Kimyasal değişim sırasında renk değişimi, gaz çıkışı, ısı veya ışık yayılması gibi belirtiler gözlemlenebilir. Unutma, en önemli ölçüt maddenin kimliğinin değişip değişmediğidir.',
      narrationSegments: [
        { text: 'Öğrendiklerimizi toparlayalım.' },
        { text: 'Fiziksel değişimde maddenin kimliği korunur.' },
        { text: 'Erime, buharlaşma, donma, çözünme, kırılma ve dilimlenme buna örnektir.' },
        { text: 'Kimyasal değişimde yeni maddeler oluşur.' },
        { text: 'Paslanma, yanma, küflenme, çürüme, pişme ve mayalanma bu değişime örnektir.' },
        { text: 'Kimyasal değişim sırasında renk değişimi, gaz çıkışı, ısı veya ışık yayılması gibi belirtiler gözlemlenebilir.' },
        { text: 'En önemli ölçüt maddenin kimliğinin değişip değişmediğidir.' },
      ],
    },
    // SAHNE 18
    {
      id: 'matter-change-reflection',
      order: 17,
      title: 'Sen Nasıl Karar Verirdin?',
      subtitle: 'Maddenin kimliği değişti mi?',
      learningObjective:
        'Öğrencinin olayları değerlendirirken hangi bilimsel ipuçlarını kullandığını açıklamasını sağlamak.',
      curriculumOutcome: OUTCOME,
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 27,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dilimlenmiş elma ve paslı demir yan yana gösterilir; düşünme süresi boyunca sayaç işler ve ardından "Maddenin kimliği değişti mi?" ölçütü vurgulanır.',
      visualElements: [
        { id: 'reflection-apple', label: 'Dilimlenmiş elma', role: 'comparison' },
        { id: 'reflection-rust', label: 'Paslı demir', role: 'comparison' },
      ],
      animations: [
        { id: 's18-1', target: 'reflection-apple', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.5, description: 'Örnekler incelenir.' },
        { id: 's18-2', target: 'reflection-rust', type: 'highlight', startRatio: 0.7, endRatio: 0.95, description: 'Kimlik ölçütü vurgulanır.' },
      ],
      onScreenTexts: ['Maddenin kimliği değişti mi?'],
      narrationScript:
        'Şimdi sıra sende. Gözlemlediğin bir değişimin fiziksel mi yoksa kimyasal mı olduğuna karar verirken sana en çok hangi ipucu yardımcı olur? Yalnızca şeklin değişmesine mi bakarsın, yoksa yeni bir madde oluşup oluşmadığını mı araştırırsın? Biraz düşün. Çünkü doğru karar vermek için maddenin kimliğini değerlendirmeliyiz.',
      narrationSegments: [
        { text: 'Şimdi sıra sende.' },
        { text: 'Gözlemlediğin bir değişimin fiziksel mi yoksa kimyasal mı olduğuna karar verirken sana en çok hangi ipucu yardımcı olur?', pauseAfterSec: 5 },
        { text: 'Yalnızca şeklin değişmesine mi bakarsın, yoksa yeni bir madde oluşup oluşmadığını mı araştırırsın?', pauseAfterSec: 5 },
        { text: 'Doğru karar vermek için maddenin kimliğini değerlendirmeliyiz.' },
      ],
    },
    // SAHNE 19-1 (Soru 1)
    {
      id: 'matter-change-quiz-1',
      order: 18,
      title: 'Öğrendiklerini Test Et — Soru 1',
      subtitle: 'Hal Değişimi',
      learningObjective:
        'Öğrencinin hal değişimlerinin fiziksel değişim olduğunu örnek soru üzerinde açıklaması.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Buz küpünün eriyerek suya dönüşmesi simülasyonu ve dört seçenek; düşünme süresi sonrası B seçeneği açıklamayla vurgulanır.',
      visualElements: [
        { id: 'quiz1-ice', label: 'Eriyen buz küpü', role: 'hero' },
        { id: 'quiz1-options', label: 'Seçenekler', role: 'input' },
      ],
      animations: [
        { id: 's19-1a', target: 'quiz1-ice', type: 'transform', startRatio: 0.35, endRatio: 0.75, description: 'Buz eriyerek suya dönüşür.' },
        { id: 's19-1b', target: 'quiz1-options', type: 'highlight', startRatio: 0.8, endRatio: 1, description: 'Doğru cevap vurgulanır.' },
      ],
      onScreenTexts: ['1. Hal değişimi → Fiziksel'],
      narrationScript:
        'İlk sorumuz: Bir buz küpünün eriyerek suya dönüşmesi hangi değişim türüdür? Önce başlangıç maddesine bakalım. Buz, eridikten sonra suya dönüşüyor. Ancak her ikisi de sudur. Maddenin kimliği değişmemiştir. Bu nedenle doğru cevap fiziksel değişim, yani B seçeneğidir.',
      narrationSegments: [
        { text: 'İlk sorumuz: Bir buz küpünün eriyerek suya dönüşmesi hangi değişim türüdür?', pauseAfterSec: 4 },
        { text: 'Önce başlangıç maddesine bakalım.' },
        { text: 'Buz, eridikten sonra suya dönüşüyor.' },
        { text: 'Ancak her ikisi de sudur.' },
        { text: 'Maddenin kimliği değişmemiştir.' },
        { text: 'Bu nedenle doğru cevap fiziksel değişim, yani B seçeneğidir.' },
      ],
    },
    // SAHNE 19-2 (Soru 2)
    {
      id: 'matter-change-quiz-2',
      order: 19,
      title: 'Öğrendiklerini Test Et — Soru 2',
      subtitle: 'Paslanma',
      learningObjective:
        'Öğrencinin paslanmanın kimyasal değişim olduğunu örnek soru üzerinde açıklaması.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#B45309',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Demirin paslanması görseli ve oksijen etkileşim modeli; düşünme süresi sonrası C seçeneği vurgulanır.',
      visualElements: [
        { id: 'quiz2-rust', label: 'Paslanan demir', role: 'hero' },
        { id: 'quiz2-options', label: 'Seçenekler', role: 'input' },
      ],
      animations: [
        { id: 's19-2a', target: 'quiz2-rust', type: 'transform', startRatio: 0.35, endRatio: 0.75, description: 'Pas tabakası oluşur.' },
        { id: 's19-2b', target: 'quiz2-options', type: 'highlight', startRatio: 0.8, endRatio: 1, description: 'Doğru cevap vurgulanır.' },
      ],
      onScreenTexts: ['2. Paslanma → Kimyasal'],
      narrationScript:
        'İkinci soru: Demirin zamanla paslanması hangi değişime örnektir? Paslanma sırasında demir, havadaki oksijenle ve nemin etkisiyle tepkimeye girer. Yeni maddeler oluşur ve demirin kimliği değişir. Bu nedenle doğru cevap kimyasal değişim, yani C seçeneğidir.',
      narrationSegments: [
        { text: 'İkinci soru: Demirin zamanla paslanması hangi değişime örnektir?', pauseAfterSec: 4 },
        { text: 'Paslanma sırasında demir, havadaki oksijenle ve nemin etkisiyle tepkimeye girer.' },
        { text: 'Yeni maddeler oluşur.' },
        { text: 'Demirin kimliği değişir.' },
        { text: 'Bu nedenle doğru cevap kimyasal değişim, yani C seçeneğidir.' },
      ],
    },
    // SAHNE 19-3 (Soru 3)
    {
      id: 'matter-change-quiz-3',
      order: 20,
      title: 'Öğrendiklerini Test Et — Soru 3',
      subtitle: 'Çözünme',
      learningObjective:
        'Öğrencinin fiziksel ve kimyasal değişim örneklerini yeni bir soruda sınıflandırması.',
      curriculumOutcome: OUTCOME,
      phase: 'degerlendirme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dört seçenek sırayla incelenir; küflenme, pişme ve yanma kimyasal olarak elenir, şekerin suda çözünmesi fiziksel değişim olarak vurgulanır.',
      visualElements: [
        { id: 'quiz3-options', label: 'Dört örnek fotoğrafı', role: 'comparison' },
        { id: 'quiz3-solution', label: 'Şeker çözünmesi', role: 'output' },
      ],
      animations: [
        { id: 's19-3a', target: 'quiz3-options', type: 'reveal', startRatio: 0.35, endRatio: 0.75, description: 'Seçenekler incelenir.' },
        { id: 's19-3b', target: 'quiz3-solution', type: 'highlight', startRatio: 0.8, endRatio: 1, description: 'D seçeneği vurgulanır.' },
      ],
      onScreenTexts: ['3. Çözünme → Fiziksel'],
      narrationScript:
        'Son sorumuz: Hangi olay fiziksel değişimdir? Ekmeğin küflenmesinde, yumurtanın pişmesinde ve kâğıdın yanmasında yeni maddeler oluşur. Bunlar kimyasal değişimdir. Şekerin suda çözünmesinde ise şekerin kimliği korunur. Bu nedenle doğru cevap D seçeneğidir.',
      narrationSegments: [
        { text: 'Son sorumuz: Hangi olay fiziksel değişimdir?', pauseAfterSec: 4 },
        { text: 'Ekmeğin küflenmesinde...' },
        { text: 'Yumurtanın pişmesinde...' },
        { text: 'Ve kâğıdın yanmasında yeni maddeler oluşur.' },
        { text: 'Bunlar kimyasal değişimdir.' },
        { text: 'Şekerin suda çözünmesinde ise şekerin kimliği korunur.' },
        { text: 'Bu nedenle doğru cevap D seçeneğidir.' },
      ],
    },
    // SAHNE 20
    {
      id: 'matter-change-ending',
      order: 21,
      title: 'Maddenin Kimliğini Unutma!',
      subtitle: 'Görünüş değişebilir. Önemli olan maddenin kimliğidir!',
      learningObjective:
        'Öğrencinin konunun temel bilimsel ölçütünü hatırlaması ve günlük yaşamdaki olayları değerlendirmesi.',
      curriculumOutcome: OUTCOME,
      phase: 'kapanis',
      durationSec: 21,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Buzun erimesi ve demirin paslanması yan yana gösterilir; "Görünüş değişebilir. Önemli olan maddenin kimliğidir!" mesajı merkezde vurgulanır.',
      visualElements: [
        { id: 'ending-ice', label: 'Eriyen buz', role: 'comparison' },
        { id: 'ending-rust', label: 'Paslı demir', role: 'comparison' },
        { id: 'ending-takeaway', label: 'Ana mesaj', role: 'concept' },
      ],
      animations: [
        { id: 's20-1', target: 'ending-ice', type: 'reveal', startRatio: 0.1, endRatio: 0.45, description: 'Fiziksel değişim özeti.' },
        { id: 's20-2', target: 'ending-rust', type: 'reveal', startRatio: 0.45, endRatio: 0.75, description: 'Kimyasal değişim özeti.' },
        { id: 's20-3', target: 'ending-takeaway', type: 'highlight', startRatio: 0.75, endRatio: 1, description: 'Kapanış mesajı.' },
      ],
      onScreenTexts: ['Görünüş değişebilir.', 'Önemli olan maddenin kimliğidir!'],
      narrationScript:
        'Bugün maddelerin değişimini inceleyerek önemli bir ayrımı öğrendik. Fiziksel değişimde madde kimliğini korur. Kimyasal değişimde ise yeni maddeler oluşur. Buzun erimesinden demirin paslanmasına kadar çevremizdeki pek çok olayı artık bu bilgilerle değerlendirebilirsin. Unutma: Bir değişimin türünü anlamak için maddenin yalnızca görünüşüne değil, kimliğine de bakmalısın.',
      narrationSegments: [
        { text: 'Bugün maddelerin değişimini inceleyerek önemli bir ayrımı öğrendik.' },
        { text: 'Fiziksel değişimde madde kimliğini korur.' },
        { text: 'Kimyasal değişimde ise yeni maddeler oluşur.' },
        { text: 'Buzun erimesinden demirin paslanmasına kadar çevremizdeki pek çok olayı artık bu bilgilerle değerlendirebilirsin.' },
        { text: 'Bir değişimin türünü anlamak için maddenin yalnızca görünüşüne değil, kimliğine de bakmalısın.' },
      ],
    },
  ],
};
