import type { PreviewLessonProject } from '../types';

const FEN_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '6. Sınıf · Fen Bilimleri · 14. Hafta';

export const isiginSogurulmasiProject: PreviewLessonProject = {
  id: 'preview-isigin-sogurulmasi',
  slug: 'isigin-sogurulmasi',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Işığın Yansıması ve Renkler',
  topicTitle: 'Işığın Soğurulması',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/isigin-sogurulmasi',
  outcomes: [
    'FB.6.4.4 — Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme.',
    'FB.6.4.5 — Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme.',
    'FB.6.4.6 — Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme.',
    'FB.6.4.7 — Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme.',
  ],
  chapters: [
    {
      id: 'ch-1-sogurulma-ve-isi',
      title: '1. Işığın Soğurulması ve Isı',
      subtitle: 'Siyah ve beyaz cisimler, ısı dönüşümü ve radyometre',
      sceneIds: [
        'light-absorption-opening',
        'light-matter-interaction',
        'absorption-heat-conversion',
        'dark-light-absorption',
        'clothing-season-example',
        'radiometer-operation',
      ],
    },
    {
      id: 'ch-2-beyaz-isik-ve-renkler',
      title: '2. Beyaz Işık ve Renklerin Ayrılması',
      subtitle: 'Prizma, gökkuşağı, ana-ara renkler ve Newton çarkı',
      sceneIds: [
        'white-light-composition',
        'prism-dispersion',
        'rainbow-formation',
        'dispersion-daily-examples',
        'light-primary-colors',
        'light-secondary-colors',
        'newton-disc-rotation',
        'farisi-rainbow-history',
      ],
    },
    {
      id: 'ch-3-cisimlerin-gorunumu',
      title: '3. Cisimler Neden Renkli Görünür?',
      subtitle: 'Görme olayı ve farklı ışık renkleri altında cisimler',
      sceneIds: [
        'object-visibility',
        'red-apple-color',
        'white-black-object',
        'blue-object-blue-light',
        'blue-object-other-light',
        'white-and-green-object',
        'red-pencil-light-comparison',
      ],
    },
    {
      id: 'ch-4-gunes-enerjisi-ve-degerlendirme',
      title: '4. Güneş Enerjisi ve Değerlendirme',
      subtitle: 'Günlük hayat, tarım, teknoloji, özet ve kontrol soruları',
      sceneIds: [
        'solar-energy-introduction',
        'solar-panel-energy-conversion',
        'solar-daily-applications',
        'solar-agriculture',
        'solar-technology-applications',
        'solar-water-purification',
        'light-absorption-summary',
        'light-absorption-quiz-01',
        'light-absorption-quiz-02',
        'light-absorption-quiz-03',
        'light-absorption-quiz-04',
        'solar-critical-thinking',
      ],
    },
  ],
  scenes: [
    {
      id: 'light-absorption-opening',
      order: 1,
      title: 'Siyah mı, Beyaz mı?',
      subtitle: 'Merak Uyandırma · Işığın Soğurulması',
      learningObjective:
        'Öğrencide ışığın soğurulması ve renk-sıcaklık ilişkisine yönelik merak uyandırmak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'merak-uyandirma',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Siyah ve beyaz iki özdeş otomobil aynı Güneş ışığı altında yan yana durur; ışınlar ulaşınca termometreler belirir ve siyah otomobilde sıcaklık daha hızlı yükselir, ardından kısa başlık bandı görünür.',
      visualElements: [
        { id: 'cars-pair', label: 'Siyah ve beyaz özdeş otomobiller', role: 'hero' },
        { id: 'sun-rays', label: 'Güneş ışınları', role: 'input' },
        { id: 'thermometers', label: 'Sıcaklık göstergeleri', role: 'effect' },
      ],
      animations: [
        { id: 'a1-1', target: 'cars-pair', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Siyah ve beyaz otomobil belirir.' },
        { id: 'a1-2', target: 'sun-rays', type: 'travel', startRatio: 0.2, endRatio: 0.55, description: 'Güneş ışınları iki araca eşit ulaşır.' },
        { id: 'a1-3', target: 'thermometers', type: 'camera-zoom', startRatio: 0.45, endRatio: 0.88, description: 'Termometreler belirir ve siyah araçta daha fazla yükselir.' },
      ],
      onScreenTexts: ['Siyah mı, beyaz mı?', 'IŞIĞIN SOĞURULMASI'],
      narrationScript:
        "İki otomobil düşünün. Biri siyah, diğeri beyaz. İkisi de aynı Güneş'in altında bekliyor. Sizce hangisi daha fazla ısınır? Aradaki farkın nedeni yalnızca renk olabilir mi?",
      narrationSegments: [
        { text: 'İki otomobil düşünün. Biri siyah, diğeri beyaz.' },
        { text: "İkisi de aynı Güneş'in altında bekliyor." },
        { text: 'Sizce hangisi daha fazla ısınır? Aradaki farkın nedeni yalnızca renk olabilir mi?', pauseAfterSec: 3 },
      ],
    },
    {
      id: 'light-matter-interaction',
      order: 2,
      title: 'Işığın Maddeyle Etkileşimi',
      subtitle: 'Geçme – Yansıma – Soğurulma',
      learningObjective:
        'Işığın maddeden geçebileceğini, yansıyabileceğini veya soğurulabileceğini tanımlamak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Tek bir ışık kaynağı sırasıyla saydam camdan geçer, parlak aynadan yansır ve koyu cisim tarafından soğurulur.',
      visualElements: [
        { id: 'transparent-glass', label: 'Saydam cam yüzeyi', role: 'example' },
        { id: 'mirror-surface', label: 'Yansıtıcı ayna yüzeyi', role: 'example' },
        { id: 'dark-absorber', label: 'Soğurucu koyu yüzey', role: 'example' },
      ],
      animations: [
        { id: 'a2-1', target: 'transparent-glass', type: 'travel', startRatio: 0.15, endRatio: 0.42, description: 'Işık saydam yüzeyden geçer.' },
        { id: 'a2-2', target: 'mirror-surface', type: 'travel', startRatio: 0.42, endRatio: 0.68, description: 'Işık yüzeyden geri yansır.' },
        { id: 'a2-3', target: 'dark-absorber', type: 'transform', startRatio: 0.68, endRatio: 0.96, description: 'Işık cisim tarafından soğurulur.' },
      ],
      onScreenTexts: ['Geçme – Yansıma – Soğurulma'],
      narrationScript:
        'Işık bir maddeyle karşılaştığında üç farklı durum gerçekleşebilir. Madde ışığın geçmesine izin verebilir, ışığı geri yansıtabilir veya ışığı tutabilir. Işığın cisimler tarafından tutulmasına soğurulma denir.',
      narrationSegments: [
        { text: 'Işık bir maddeyle karşılaştığında üç farklı durum gerçekleşebilir.' },
        { text: 'Madde ışığın geçmesine izin verebilir, ışığı geri yansıtabilir veya ışığı tutabilir.' },
        { text: 'Işığın cisimler tarafından tutulmasına soğurulma denir.' },
      ],
    },
    {
      id: 'absorption-heat-conversion',
      order: 3,
      title: 'Soğurulan Işık Isı Oluşturur',
      subtitle: 'Işık enerjisi → Isı enerjisi',
      learningObjective:
        'Soğurulan ışık enerjisinin ısı enerjisine dönüşmesini açıklamak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Koyu renkli yüzeye düşen güneş ışınları yüzeyde tutulur, molekül titreşimi ve termal parıltı artarken termometre yükselir.',
      visualElements: [
        { id: 'dark-plate', label: 'Koyu renkli yüzey', role: 'hero' },
        { id: 'heat-waves', label: 'Isı enerjisi dönüşümü', role: 'effect' },
        { id: 'thermometer', label: 'Yükselen termometre', role: 'diagram' },
      ],
      animations: [
        { id: 'a3-1', target: 'dark-plate', type: 'travel', startRatio: 0.1, endRatio: 0.45, description: 'Işınlar yüzeyde tutulur.' },
        { id: 'a3-2', target: 'heat-waves', type: 'pulse', startRatio: 0.4, endRatio: 0.78, description: 'Isı enerjisi oluşur.' },
        { id: 'a3-3', target: 'thermometer', type: 'move', startRatio: 0.55, endRatio: 0.95, description: 'Termometre yükselir.' },
      ],
      onScreenTexts: ['Işık enerjisi → Isı enerjisi'],
      narrationScript:
        'Bir cisim üzerine düşen ışığı soğurduğunda ışık enerjisi ısı enerjisine dönüşür. Bu nedenle ışık alan cisimlerin sıcaklığı artabilir. Yani ışık yalnızca çevremizi aydınlatmaz, aynı zamanda cisimleri ısıtabilir.',
      narrationSegments: [
        { text: 'Bir cisim üzerine düşen ışığı soğurduğunda ışık enerjisi ısı enerjisine dönüşür.' },
        { text: 'Bu nedenle ışık alan cisimlerin sıcaklığı artabilir.' },
        { text: 'Yani ışık yalnızca çevremizi aydınlatmaz, aynı zamanda cisimleri ısıtabilir.' },
      ],
    },
    {
      id: 'dark-light-absorption',
      order: 4,
      title: 'Renkler Isınmayı Nasıl Etkiler?',
      subtitle: 'Koyu: Daha fazla soğurma',
      learningObjective:
        'Açık renkli ve koyu renkli cisimlerin ışığı farklı oranlarda soğurup yansıttığını açıklamak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'uygulamali-karsilastirma',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Siyah ve beyaz kumaş yan yana konur; siyah kumaş ışınların çoğunu soğururken beyaz kumaş çoğunu yansıtır ve termometre farkı oluşur.',
      visualElements: [
        { id: 'black-fabric', label: 'Siyah kumaş ve termometre', role: 'comparison' },
        { id: 'white-fabric', label: 'Beyaz kumaş ve termometre', role: 'comparison' },
      ],
      animations: [
        { id: 'a4-1', target: 'black-fabric', type: 'travel', startRatio: 0.1, endRatio: 0.5, description: 'Siyah kumaş ışığı soğurur.' },
        { id: 'a4-2', target: 'white-fabric', type: 'travel', startRatio: 0.45, endRatio: 0.82, description: 'Beyaz kumaş ışığı yansıtır.' },
        { id: 'a4-3', target: 'black-fabric', type: 'compare', startRatio: 0.72, endRatio: 1, description: 'Termometreler karşılaştırılır.' },
      ],
      onScreenTexts: ['Koyu: Daha fazla soğurma'],
      narrationScript:
        'Koyu renkli cisimler üzerlerine düşen ışığın büyük bir kısmını soğurur. Açık renkli cisimler ise ışığın büyük bir kısmını yansıtır. Bu nedenle Güneş altında koyu renkli bir cisim, açık renkli bir cisme göre daha fazla ısınabilir.',
      narrationSegments: [
        { text: 'Koyu renkli cisimler üzerlerine düşen ışığın büyük bir kısmını soğurur.' },
        { text: 'Açık renkli cisimler ise ışığın büyük bir kısmını yansıtır.' },
        { text: 'Bu nedenle Güneş altında koyu renkli bir cisim, açık renkli bir cisme göre daha fazla ısınabilir.' },
      ],
    },
    {
      id: 'clothing-season-example',
      order: 5,
      title: 'Yazın Neden Açık Renk Giyeriz?',
      subtitle: 'Yazın açık, kışın koyu',
      learningObjective:
        'Işığın soğurulması ile günlük yaşam arasındaki ilişkiyi kurmak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'uygulama',
      durationSec: 19,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Yazlık açık renkli tişört ışınları geri yansıtarak serin kalır; kışlık koyu renkli mont ışınları soğurarak ısıyı tutar.',
      visualElements: [
        { id: 'summer-outfit', label: 'Yazlık açık renkli giysi', role: 'example' },
        { id: 'winter-outfit', label: 'Kışlık koyu renkli giysi', role: 'example' },
      ],
      animations: [
        { id: 'a5-1', target: 'summer-outfit', type: 'camera-zoom', startRatio: 0.08, endRatio: 0.45, description: 'Yazlık açık renk giysiler ışığı yansıtır.' },
        { id: 'a5-2', target: 'winter-outfit', type: 'camera-zoom', startRatio: 0.45, endRatio: 0.9, description: 'Kışlık koyu renk giysiler ışığı soğurur.' },
      ],
      onScreenTexts: ['Yazın açık, kışın koyu'],
      narrationScript:
        'İşte bu nedenle yaz aylarında genellikle açık renkli giysileri, kış aylarında ise koyu renkli giysileri tercih ederiz. Açık renkler Güneş ışığının büyük bölümünü yansıtırken koyu renkler daha fazla ışık soğurur.',
      narrationSegments: [
        { text: 'İşte bu nedenle yaz aylarında genellikle açık renkli giysileri, kış aylarında ise koyu renkli giysileri tercih ederiz.' },
        { text: 'Açık renkler Güneş ışığının büyük bölümünü yansıtırken koyu renkler daha fazla ışık soğurur.' },
      ],
    },
    {
      id: 'radiometer-operation',
      order: 6,
      title: 'Radyometre',
      subtitle: 'Işık enerjisi → Hareket enerjisi',
      learningObjective:
        'Radyometrenin ışığı soğurma ilkesiyle çalışmasını ve ışık enerjisini hareket enerjisine dönüştürmesini açıklamak.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'sistem-mantigi',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Sol tarafta gerçek Crookes radyometresi fotoğrafı, sağ tarafta ışık kaynağı yaklaştıkça dönen siyah-beyaz kanatçıkların animasyonlu şeması.',
      visualElements: [
        { id: 'radiometer-photo', label: 'Gerçek Crookes radyometresi', role: 'source' },
        { id: 'radiometer-vanes', label: 'Dönen kanatçık mekanizması', role: 'diagram' },
      ],
      animations: [
        { id: 'a6-1', target: 'radiometer-photo', type: 'reveal', startRatio: 0.05, endRatio: 0.35, description: 'Gerçek radyometre fotoğrafı görünür.' },
        { id: 'a6-2', target: 'radiometer-vanes', type: 'orbit', startRatio: 0.3, endRatio: 0.95, description: 'Işık düştükçe kanatçıklar hızlanarak döner.' },
      ],
      onScreenTexts: ['Işık enerjisi → Hareket enerjisi'],
      narrationScript:
        'Işığın soğurulması ilkesinden yararlanan araçlardan biri radyometredir. Radyometrenin içinde özel kanatçıklar bulunur. Üzerine düşen ışığın soğurulmasıyla ışık enerjisi hareket enerjisine dönüşür ve kanatçıklar dönmeye başlar. Radyometreler ortamdaki ışık şiddetinin ölçülmesinde kullanılır.',
      narrationSegments: [
        { text: 'Işığın soğurulması ilkesinden yararlanan araçlardan biri radyometredir.' },
        { text: 'Radyometrenin içinde özel kanatçıklar bulunur.' },
        { text: 'Üzerine düşen ışığın soğurulmasıyla ışık enerjisi hareket enerjisine dönüşür ve kanatçıklar dönmeye başlar.' },
        { text: 'Radyometreler ortamdaki ışık şiddetinin ölçülmesinde kullanılır.' },
      ],
    },
    {
      id: 'white-light-composition',
      order: 7,
      title: 'Beyaz Işığın Sırrı',
      subtitle: 'Beyaz ışık = Renklerin birleşimi',
      learningObjective:
        'Beyaz ışığın bütün ışık renklerinin birleşiminden oluştuğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Güneşten gelen beyaz ışık demeti ilerlerken içindeki gizli renk tayfı hafifçe belirir ve kamera cam prizma fotoğrafına yaklaşır.',
      visualElements: [
        { id: 'white-beam', label: 'Beyaz ışık demeti', role: 'hero' },
        { id: 'prism-entry', label: 'Cam prizma', role: 'tool' },
      ],
      animations: [
        { id: 'a7-1', target: 'white-beam', type: 'travel', startRatio: 0.08, endRatio: 0.6, description: 'Beyaz ışık demeti ilerler.' },
        { id: 'a7-2', target: 'prism-entry', type: 'camera-zoom', startRatio: 0.55, endRatio: 0.96, description: 'Kamera cam prizmaya yaklaşır.' },
      ],
      onScreenTexts: ['Beyaz ışık = Renklerin birleşimi'],
      narrationScript:
        "Güneş'ten gelen ve beyaz olarak gördüğümüz ışık aslında tek bir renkten oluşmaz. Beyaz ışık, farklı ışık renklerinin birleşimidir. Peki bunu nasıl anlayabiliriz? Bir cam prizma bize bu sorunun cevabını gösterebilir.",
      narrationSegments: [
        { text: "Güneş'ten gelen ve beyaz olarak gördüğümüz ışık aslında tek bir renkten oluşmaz." },
        { text: 'Beyaz ışık, farklı ışık renklerinin birleşimidir.' },
        { text: 'Peki bunu nasıl anlayabiliriz? Bir cam prizma bize bu sorunun cevabını gösterebilir.' },
      ],
    },
    {
      id: 'prism-dispersion',
      order: 8,
      title: 'Beyaz Işık Renklere Ayrılır',
      subtitle: 'Kırmızı – Turuncu – Sarı – Yeşil – Mavi – Lacivert – Mor',
      learningObjective:
        'Beyaz ışığın prizmadan geçerken kırılarak yedi renge ayrılmasını açıklamak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Beyaz ışık cam prizmaya girer, içeride kırılır ve çıkışta 7 renkli ışık demeti sırayla ekrana yayılır; yanında gerçek prizma fotoğrafı yer alır.',
      visualElements: [
        { id: 'prism-svg', label: 'Prizma kırılma diyagramı', role: 'hero' },
        { id: 'seven-rays', label: '7 renk ışık tayfı', role: 'effect' },
      ],
      animations: [
        { id: 'a8-1', target: 'prism-svg', type: 'travel', startRatio: 0.08, endRatio: 0.35, description: 'Beyaz ışık prizmaya girer.' },
        { id: 'a8-2', target: 'seven-rays', type: 'draw', startRatio: 0.32, endRatio: 0.92, description: 'Yedi renk sırayla ayrılır ve vurgulanır.' },
      ],
      onScreenTexts: ['Kırmızı – Turuncu – Sarı – Yeşil – Mavi – Lacivert – Mor'],
      narrationScript:
        'Beyaz ışık bir cam prizmadan geçtiğinde kırılır ve kendisini oluşturan renklere ayrılır. Bu renkler sırasıyla kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mordur. Böylece beyaz ışığın aslında farklı renklerin birleşiminden oluştuğunu gözlemleyebiliriz.',
      narrationSegments: [
        { text: 'Beyaz ışık bir cam prizmadan geçtiğinde kırılır ve kendisini oluşturan renklere ayrılır.' },
        { text: 'Bu renkler sırasıyla kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mordur.' },
        { text: 'Böylece beyaz ışığın aslında farklı renklerin birleşiminden oluştuğunu gözlemleyebiliriz.' },
      ],
    },
    {
      id: 'rainbow-formation',
      order: 9,
      title: 'Gökyüzündeki Doğal Prizma',
      subtitle: 'Yağmur damlası = Doğal prizma',
      learningObjective:
        'Yağmur damlalarının beyaz ışığı renklere ayırmasını açıklamak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Tek bir yağmur damlasının içinde beyaz ışığın kırılıp renklere ayrılması canlandırılır ve sağda gerçek gökkuşağı fotoğrafı belirginleşir.',
      visualElements: [
        { id: 'raindrop-prism', label: 'Yağmur damlası kırılması', role: 'diagram' },
        { id: 'rainbow-photo', label: 'Doğal gökkuşağı fotoğrafı', role: 'source' },
      ],
      animations: [
        { id: 'a9-1', target: 'raindrop-prism', type: 'travel', startRatio: 0.15, endRatio: 0.65, description: 'Işık yağmur damlasında kırılır.' },
        { id: 'a9-2', target: 'rainbow-photo', type: 'reveal', startRatio: 0.6, endRatio: 0.96, description: 'Gökkuşağı belirir.' },
      ],
      onScreenTexts: ['Yağmur damlası = Doğal prizma'],
      narrationScript:
        "Yağmurdan sonra Güneş açtığında gökyüzünde bazen gökkuşağı görürüz. Bunun nedeni havadaki yağmur damlalarıdır. Güneş'ten gelen beyaz ışık yağmur damlalarından geçerken kırılır ve renklere ayrılır. Böylece gökkuşağı oluşur.",
      narrationSegments: [
        { text: "Yağmurdan sonra Güneş açtığında gökyüzünde bazen gökkuşağı görürüz." },
        { text: 'Bunun nedeni havadaki yağmur damlalarıdır.' },
        { text: "Güneş'ten gelen beyaz ışık yağmur damlalarından geçerken kırılır ve renklere ayrılır. Böylece gökkuşağı oluşur." },
      ],
    },
    {
      id: 'dispersion-daily-examples',
      order: 10,
      title: 'Renkler Her Yerde!',
      subtitle: 'CD – Sabun köpüğü – Avize',
      learningObjective:
        'Beyaz ışığın renklere ayrılmasının farklı yüzeylerde gözlemlenebileceğini fark etmek.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'CD yüzeyi, sabun köpüğü gerçek fotoğrafları ve kristal avize prizma efekti üzerinde hareketli gökkuşağı parıltıları.',
      visualElements: [
        { id: 'cd-photo', label: 'CD yüzeyi renk ayrışması', role: 'source' },
        { id: 'bubble-photo', label: 'Sabun köpüğü renkleri', role: 'source' },
        { id: 'chandelier-model', label: 'Avize kristal kırılması', role: 'diagram' },
      ],
      animations: [
        { id: 'a10-1', target: 'cd-photo', type: 'highlight', startRatio: 0.1, endRatio: 0.4, description: 'CD yüzeyi parlar.' },
        { id: 'a10-2', target: 'bubble-photo', type: 'highlight', startRatio: 0.35, endRatio: 0.68, description: 'Sabun köpüğü yakınlaşır.' },
        { id: 'a10-3', target: 'chandelier-model', type: 'highlight', startRatio: 0.65, endRatio: 0.96, description: 'Avize kristali ışık tayfı saçar.' },
      ],
      onScreenTexts: ['CD – Sabun köpüğü – Avize'],
      narrationScript:
        "Beyaz ışığın renklerine ayrılmasını yalnızca gökkuşağında görmeyiz. Bir CD'nin yüzeyinde, sabun köpüklerinde ve avizelerde de farklı renk geçişleri gözlemleyebiliriz. Bu örnekler ışığın farklı yüzeylerle etkileşiminin günlük yaşamımızdaki izleridir.",
      narrationSegments: [
        { text: 'Beyaz ışığın renklerine ayrılmasını yalnızca gökkuşağında görmeyiz.' },
        { text: "Bir CD'nin yüzeyinde, sabun köpüklerinde ve avizelerde de farklı renk geçişleri gözlemleyebiliriz." },
        { text: 'Bu örnekler ışığın farklı yüzeylerle etkileşiminin günlük yaşamımızdaki izleridir.' },
      ],
    },
    {
      id: 'light-primary-colors',
      order: 11,
      title: 'Işığın Üç Ana Rengi',
      subtitle: 'Kırmızı – Yeşil – Mavi',
      learningObjective:
        'Kırmızı, yeşil ve mavinin ışığın ana renkleri olduğunu tanımlamak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Yüksek kontrastlı optik deney penceresinde kırmızı, yeşil ve mavi ışık kaynakları sırayla açılarak ışık demetleri oluşturur.',
      visualElements: [
        { id: 'rgb-sources', label: 'Kırmızı, yeşil ve mavi ışık kaynakları', role: 'hero' },
      ],
      animations: [
        { id: 'a11-1', target: 'rgb-sources', type: 'reveal', startRatio: 0.2, endRatio: 0.85, description: 'Kırmızı, yeşil ve mavi ışıklar sırayla açılır.' },
      ],
      onScreenTexts: ['Kırmızı – Yeşil – Mavi'],
      narrationScript:
        'Işık renklerini incelerken üç ana renkle karşılaşırız. Bunlar kırmızı, yeşil ve mavidir. Bu üç renk, ışık renklerinin temelini oluşturur. Unutmayın, burada ışık renklerinden söz ediyoruz.',
      narrationSegments: [
        { text: 'Işık renklerini incelerken üç ana renkle karşılaşırız.' },
        { text: 'Bunlar kırmızı, yeşil ve mavidir.' },
        { text: 'Bu üç renk, ışık renklerinin temelini oluşturur. Unutmayın, burada ışık renklerinden söz ediyoruz.' },
      ],
    },
    {
      id: 'light-secondary-colors',
      order: 12,
      title: 'Işığın Ara Renkleri',
      subtitle: 'Sarı – Magenta – Cyan',
      learningObjective:
        'Sarı, magenta ve cyan renklerini ışığın ara renkleri olarak tanımak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Kırmızı, yeşil ve mavi ışık daireleri merkeze kayarak kesişir; kesişimlerde sarı, magenta, cyan ve merkezde beyaz ışık oluşur.',
      visualElements: [
        { id: 'rgb-overlap', label: 'Renk kesişim kümesi', role: 'hero' },
      ],
      animations: [
        { id: 'a12-1', target: 'rgb-overlap', type: 'transform', startRatio: 0.12, endRatio: 0.78, description: 'Işık demetleri kesişerek sarı, magenta ve cyan oluşturur.' },
      ],
      onScreenTexts: ['Sarı – Magenta – Cyan'],
      narrationScript:
        'Işığın ara renkleri ise sarı, magenta ve cyandır. Bunlar ana ışık renklerinin birleşmesiyle oluşan renklerdir. Özellikle ışık renkleriyle boya renklerini birbirine karıştırmamaya dikkat etmeliyiz.',
      narrationSegments: [
        { text: 'Işığın ara renkleri ise sarı, magenta ve cyandır.' },
        { text: 'Bunlar ana ışık renklerinin birleşmesiyle oluşan renklerdir.' },
        { text: 'Özellikle ışık renkleriyle boya renklerini birbirine karıştırmamaya dikkat etmeliyiz.' },
      ],
    },
    {
      id: 'newton-disc-rotation',
      order: 13,
      title: 'Renkler Birleşince Ne Olur?',
      subtitle: 'Yedi renk → Beyaz görünüm',
      learningObjective:
        'Newton çarkının dönüşüyle beyaz rengin görülmesini ve bunun beyaz ışığın bileşimini desteklediğini açıklamak.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'sistem-mantigi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Gerçek Newton çarkı fotoğrafı ve yanında hızlanarak dönüp beyazımsı görünüme geçen etkileşimli çark simülasyonu.',
      visualElements: [
        { id: 'newton-photo', label: 'Newton renk çarkı fotoğrafı', role: 'source' },
        { id: 'spinning-disc', label: 'Dönen Newton çarkı', role: 'hero' },
      ],
      animations: [
        { id: 'a13-1', target: 'spinning-disc', type: 'orbit', startRatio: 0.15, endRatio: 0.95, description: 'Çark hızlanarak döner ve beyaz görünür.' },
      ],
      onScreenTexts: ['Yedi renk → Beyaz görünüm'],
      narrationScript:
        'Beyaz ışığın farklı renklerin birleşiminden oluştuğunu gösteren bir başka araç da Newton çarkıdır. Çarkın yüzeyi yedi renge boyanır. Çark hızla döndürüldüğünde renkler gözümüzde birleşir ve çark beyaz renkte görünür.',
      narrationSegments: [
        { text: 'Beyaz ışığın farklı renklerin birleşiminden oluştuğunu gösteren bir başka araç da Newton çarkıdır.' },
        { text: 'Çarkın yüzeyi yedi renge boyanır.' },
        { text: 'Çark hızla döndürüldüğünde renkler gözümüzde birleşir ve çark beyaz renkte görünür.' },
      ],
    },
    {
      id: 'farisi-rainbow-history',
      order: 14,
      title: 'Gökkuşağının Bilimsel Açıklaması',
      subtitle: 'Gözlem – Deney – Açıklama',
      learningObjective:
        "Kemaleddin el-Farisi'nin gökkuşağının oluşumunu geometrik modellemeyle açıklamasını tanımak.",
      curriculumOutcome: 'FB.6.4.5',
      phase: 'derinlestirme',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#B45309',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Solda Kemaleddin el-Farisi tarihî el yazması gökkuşağı diyagramı, sağda karanlık odaya giren ışığın su dolu cam küre içindeki geometrik kırılma modeli.',
      visualElements: [
        { id: 'farisi-manuscript', label: 'Kemaleddin el-Farisi eseri', role: 'source' },
        { id: 'glass-sphere-model', label: 'Cam küre kırılma modeli', role: 'diagram' },
      ],
      animations: [
        { id: 'a14-1', target: 'glass-sphere-model', type: 'draw', startRatio: 0.25, endRatio: 0.92, description: 'Işık cam küreye girer, kırılır ve yansır.' },
      ],
      onScreenTexts: ['Gözlem – Deney – Açıklama'],
      narrationScript:
        'Gökkuşağının oluşumu tarih boyunca bilim insanlarının ilgisini çekmiştir. Kemaleddin el-Farisi, karanlık odaya giren ışık ve cam küre kullanarak gökkuşağının oluşumunu geometrik modellemeyle açıklamıştır. Böylece ışığın kırılması ve renklerine ayrılması daha iyi anlaşılmıştır.',
      narrationSegments: [
        { text: 'Gökkuşağının oluşumu tarih boyunca bilim insanlarının ilgisini çekmiştir.' },
        { text: 'Kemaleddin el-Farisi, karanlık odaya giren ışık ve cam küre kullanarak gökkuşağının oluşumunu geometrik modellemeyle açıklamıştır.' },
        { text: 'Böylece ışığın kırılması ve renklerine ayrılması daha iyi anlaşılmıştır.' },
      ],
    },
    {
      id: 'object-visibility',
      order: 15,
      title: 'Cisimleri Nasıl Görürüz?',
      subtitle: 'Işık → Cisim → Göz',
      learningObjective:
        'Cisimlerin görülebilmesi için yansıyan ışığın göze ulaşması gerektiğini açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Işık kaynağından çıkan ışınlar kırmızı cisme ulaşır, cisimden yansıyan ışınlar insan gözüne doğru ilerleyerek görmeyi başlatır.',
      visualElements: [
        { id: 'light-to-object', label: 'Işık kaynağından cisme ışın', role: 'input' },
        { id: 'object-to-eye', label: 'Cisimden göze yansıyan ışın', role: 'output' },
      ],
      animations: [
        { id: 'a15-1', target: 'light-to-object', type: 'travel', startRatio: 0.1, endRatio: 0.45, description: 'Işın cisme ulaşır.' },
        { id: 'a15-2', target: 'object-to-eye', type: 'travel', startRatio: 0.45, endRatio: 0.9, description: 'Yansıyan ışın göze ulaşır.' },
      ],
      onScreenTexts: ['Işık → Cisim → Göz'],
      narrationScript:
        'Bir cismi görebilmemiz için o cisimden yansıyan ışınların gözümüze ulaşması gerekir. Yani yalnızca cisme bakmamız yeterli değildir. Işığın cisimden yansıyıp gözümüze ulaşması gerekir.',
      narrationSegments: [
        { text: 'Bir cismi görebilmemiz için o cisimden yansıyan ışınların gözümüze ulaşması gerekir.' },
        { text: 'Yani yalnızca cisme bakmamız yeterli değildir.' },
        { text: 'Işığın cisimden yansıyıp gözümüze ulaşması gerekir.' },
      ],
    },
    {
      id: 'red-apple-color',
      order: 16,
      title: 'Cisimler Neden Renkli Görünür?',
      subtitle: 'Yansıyan ışık = Görülen renk',
      learningObjective:
        'Cisimlerin yansıttıkları ışığın renginde göründüğünü açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#DC2626',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Gerçek kırmızı elma fotoğrafına gelen beyaz ışığın renk bileşenlerinden yalnızca kırmızı ışık yansıyıp göze gider, diğer renkler soğurulur.',
      visualElements: [
        { id: 'apple-photo', label: 'Kırmızı elma fotoğrafı', role: 'hero' },
        { id: 'color-filtering', label: 'Kırmızı yansıma ve diğerlerinin soğurulması', role: 'effect' },
      ],
      animations: [
        { id: 'a16-1', target: 'color-filtering', type: 'travel', startRatio: 0.15, endRatio: 0.85, description: 'Kırmızı ışık yansır, diğer renkler soğurulur.' },
      ],
      onScreenTexts: ['Yansıyan ışık = Görülen renk'],
      narrationScript:
        'Bir kırmızı elmayı düşünelim. Beyaz ışık elmanın üzerine geldiğinde elma kırmızı ışığı yansıtır, diğer renklerin büyük bölümünü soğurur. Gözümüze ulaşan kırmızı ışık sayesinde elmayı kırmızı görürüz.',
      narrationSegments: [
        { text: 'Bir kırmızı elmayı düşünelim.' },
        { text: 'Beyaz ışık elmanın üzerine geldiğinde elma kırmızı ışığı yansıtır, diğer renklerin büyük bölümünü soğurur.' },
        { text: 'Gözümüze ulaşan kırmızı ışık sayesinde elmayı kırmızı görürüz.' },
      ],
    },
    {
      id: 'white-black-object',
      order: 17,
      title: 'Beyaz ve Siyah Cisimler',
      subtitle: 'Beyaz: Yansıtır | Siyah: Soğurur',
      learningObjective:
        'Beyaz cisimlerin bütün renkleri yansıttığını, siyah cisimlerin ise gelen ışığın tüm renklerini soğurduğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'karsilastirma',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Beyaz yüzey tüm renkli ışınları geri yansıtır; siyah yüzey tüm ışınları içinde tutarak soğurur.',
      visualElements: [
        { id: 'white-surface', label: 'Beyaz yüzey', role: 'comparison' },
        { id: 'black-surface', label: 'Siyah yüzey', role: 'comparison' },
      ],
      animations: [
        { id: 'a17-1', target: 'white-surface', type: 'travel', startRatio: 0.1, endRatio: 0.52, description: 'Beyaz yüzey tüm renkleri yansıtır.' },
        { id: 'a17-2', target: 'black-surface', type: 'transform', startRatio: 0.5, endRatio: 0.94, description: 'Siyah yüzey tüm renkleri soğurur.' },
      ],
      onScreenTexts: ['Beyaz: Yansıtır | Siyah: Soğurur'],
      narrationScript:
        'Beyaz cisimler üzerine gelen beyaz ışığın bütün renklerini yansıttıkları için beyaz görünür. Siyah cisimler ise üzerine gelen beyaz ışığın bütün renklerini soğurdukları için siyah görünür.',
      narrationSegments: [
        { text: 'Beyaz cisimler üzerine gelen beyaz ışığın bütün renklerini yansıttıkları için beyaz görünür.' },
        { text: 'Siyah cisimler ise üzerine gelen beyaz ışığın bütün renklerini soğurdukları için siyah görünür.' },
      ],
    },
    {
      id: 'blue-object-blue-light',
      order: 18,
      title: 'Kendi Renginde Işık',
      subtitle: 'Mavi cisim + Mavi ışık',
      learningObjective:
        'Ana renkteki bir cismin kendi rengindeki ışığı yansıttığını açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Mavi okul çantasına mavi ışık gönderilir; çanta mavi ışığı yansıtarak göze ulaştırır ve mavi görünür.',
      visualElements: [
        { id: 'blue-bag', label: 'Mavi çanta', role: 'hero' },
        { id: 'blue-beam', label: 'Mavi ışık kaynağı', role: 'input' },
      ],
      animations: [
        { id: 'a18-1', target: 'blue-beam', type: 'travel', startRatio: 0.2, endRatio: 0.85, description: 'Mavi ışık çantadan yansır ve göze ulaşır.' },
      ],
      onScreenTexts: ['Mavi cisim + Mavi ışık'],
      narrationScript:
        'Şimdi mavi bir çanta düşünelim. Bu çantaya mavi ışık gönderdiğimizde çanta mavi ışığı yansıtır. Yansıyan ışık gözümüze ulaştığı için çantayı mavi görürüz.',
      narrationSegments: [
        { text: 'Şimdi mavi bir çanta düşünelim.' },
        { text: 'Bu çantaya mavi ışık gönderdiğimizde çanta mavi ışığı yansıtır.' },
        { text: 'Yansıyan ışık gözümüze ulaştığı için çantayı mavi görürüz.' },
      ],
    },
    {
      id: 'blue-object-other-light',
      order: 19,
      title: 'Farklı Renk Işıkta Ne Olur?',
      subtitle: 'Farklı ana renk ışık → Siyah görünüm',
      learningObjective:
        'Ana renkli bir cismin farklı ana renk ışığı soğurması nedeniyle siyah görünebileceğini açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'uygulamali-karsilastirma',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Aynı mavi çanta sırasıyla mavi ışıkta mavi, kırmızı ışıkta siyah ve yeşil ışıkta siyah görünür; üç durum karşılaştırılır.',
      visualElements: [
        { id: 'bag-blue-light', label: 'Mavi ışık altında çanta', role: 'comparison' },
        { id: 'bag-red-green-light', label: 'Kırmızı ve yeşil ışık altında çanta', role: 'comparison' },
      ],
      animations: [
        { id: 'a19-1', target: 'bag-red-green-light', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Farklı ışıkta çanta siyah görünür.' },
      ],
      onScreenTexts: ['Farklı ana renk ışık → Siyah görünüm'],
      narrationScript:
        'Peki aynı mavi çantaya kırmızı veya yeşil ışık gönderirsek ne olur? Çanta bu farklı ana renklerdeki ışıkları soğurur. Gözümüze yansıyacak ışık ulaşmadığı için siyah görünür.',
      narrationSegments: [
        { text: 'Peki aynı mavi çantaya kırmızı veya yeşil ışık gönderirsek ne olur?' },
        { text: 'Çanta bu farklı ana renklerdeki ışıkları soğurur.' },
        { text: 'Gözümüze yansıyacak ışık ulaşmadığı için siyah görünür.' },
      ],
    },
    {
      id: 'white-and-green-object',
      order: 20,
      title: 'Beyaz Cisimler Her Rengi Yansıtır',
      subtitle: 'Beyaz cisim: Gelen rengi yansıtır',
      learningObjective:
        'Beyaz cisimlerin üzerine düşen renkli ışığın renginde göründüğünü ve farklı renkli cisimlerin bu ışığı soğurabileceğini açıklamak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'kavram-ayrimi',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Mavi ışık altında beyaz çanta mavi ışığı yansıtıp mavi görünürken, yeşil şapka mavi ışığı soğurup siyah görünür.',
      visualElements: [
        { id: 'white-bag', label: 'Beyaz çanta', role: 'comparison' },
        { id: 'green-hat', label: 'Yeşil şapka', role: 'comparison' },
      ],
      animations: [
        { id: 'a20-1', target: 'white-bag', type: 'travel', startRatio: 0.12, endRatio: 0.48, description: 'Beyaz çanta mavi ışığı yansıtır.' },
        { id: 'a20-2', target: 'green-hat', type: 'transform', startRatio: 0.5, endRatio: 0.92, description: 'Yeşil şapka mavi ışığı soğurur.' },
      ],
      onScreenTexts: ['Beyaz cisim: Gelen rengi yansıtır'],
      narrationScript:
        'Beyaz bir çantaya mavi ışık gönderdiğimizde çanta mavi görünür. Çünkü beyaz cisimler üzerlerine düşen ışığı yansıtır. Ancak yeşil bir şapkaya mavi ışık gönderdiğimizde şapka siyah görünür. Çünkü yeşil cisim mavi ışığı soğurur.',
      narrationSegments: [
        { text: 'Beyaz bir çantaya mavi ışık gönderdiğimizde çanta mavi görünür. Çünkü beyaz cisimler üzerlerine düşen ışığı yansıtır.' },
        { text: 'Ancak yeşil bir şapkaya mavi ışık gönderdiğimizde şapka siyah görünür. Çünkü yeşil cisim mavi ışığı soğurur.' },
      ],
    },
    {
      id: 'red-pencil-light-comparison',
      order: 21,
      title: 'Aynı Cisim, Farklı Işık',
      subtitle: 'Aynı kalem – Farklı ışık',
      learningObjective:
        'Renkli ışık altında cisimlerin görünümünü karşılaştırmak.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#DC2626',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Kırmızı kalem önce beyaz ışık altında kırmızı ışığı yansıtarak kırmızı görünür, ardından yeşil ışık altında ışığı soğurarak siyah görünür.',
      visualElements: [
        { id: 'pencil-white', label: 'Beyaz ışıkta kırmızı kalem', role: 'comparison' },
        { id: 'pencil-green', label: 'Yeşil ışıkta kırmızı kalem', role: 'comparison' },
      ],
      animations: [
        { id: 'a21-1', target: 'pencil-white', type: 'travel', startRatio: 0.12, endRatio: 0.48, description: 'Beyaz ışıkta kalem kırmızı görünür.' },
        { id: 'a21-2', target: 'pencil-green', type: 'transform', startRatio: 0.5, endRatio: 0.92, description: 'Yeşil ışıkta kalem siyah görünür.' },
      ],
      onScreenTexts: ['Aynı kalem – Farklı ışık'],
      narrationScript:
        'Bir kırmızı kaleme önce beyaz ışık altında bakalım. Kalem kırmızı görünür çünkü kırmızı ışığı yansıtır. Şimdi yeşil ışık kullanalım. Kırmızı kalem yeşil ışığı soğurur ve yansıtacak ışık kalmadığı için siyah görünür.',
      narrationSegments: [
        { text: 'Bir kırmızı kaleme önce beyaz ışık altında bakalım. Kalem kırmızı görünür çünkü kırmızı ışığı yansıtır.' },
        { text: 'Şimdi yeşil ışık kullanalım.' },
        { text: 'Kırmızı kalem yeşil ışığı soğurur ve yansıtacak ışık kalmadığı için siyah görünür.' },
      ],
    },
    {
      id: 'solar-energy-introduction',
      order: 22,
      title: 'Güneş: Doğal Enerji Kaynağı',
      subtitle: 'Temiz – Yenilenebilir – Çevre dostu',
      learningObjective:
        'Güneş enerjisinin temiz, yenilenebilir ve çevre dostu bir enerji kaynağı olduğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Güneşten Dünya’ya ulaşan temiz enerji ışınları, fosil yakıtların azalmasıyla yenilenebilir güneş teknolojilerine geçişi gösterir.',
      visualElements: [
        { id: 'sun-earth', label: 'Güneş ve Dünya enerji akışı', role: 'hero' },
        { id: 'clean-energy-badges', label: 'Temiz ve yenilenebilir enerji', role: 'concept' },
      ],
      animations: [
        { id: 'a22-1', target: 'sun-earth', type: 'travel', startRatio: 0.1, endRatio: 0.7, description: 'Güneş ışınları Dünya’ya ulaşır.' },
      ],
      onScreenTexts: ['Temiz – Yenilenebilir – Çevre dostu'],
      narrationScript:
        "Güneş, Dünya için temiz, yenilenebilir ve çevre dostu bir doğal enerji kaynağıdır. Fosil yakıtların azalması ve çevre sorunlarının artması nedeniyle Güneş'ten yararlanan teknolojiler giderek daha fazla önem kazanmıştır.",
      narrationSegments: [
        { text: "Güneş, Dünya için temiz, yenilenebilir ve çevre dostu bir doğal enerji kaynağıdır." },
        { text: "Fosil yakıtların azalması ve çevre sorunlarının artması nedeniyle Güneş'ten yararlanan teknolojiler giderek daha fazla önem kazanmıştır." },
      ],
    },
    {
      id: 'solar-panel-energy-conversion',
      order: 23,
      title: 'Güneş Işığından Elektrik Enerjisine',
      subtitle: 'Güneş ışığı → Elektrik enerjisi',
      learningObjective:
        'Güneş panellerinin Güneş ışığını doğrudan elektrik enerjisine dönüştürdüğünü açıklamak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'sistem-mantigi',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Gerçek güneş paneli fotoğrafına düşen güneş ışınları koyu yüzeyde soğurulur, elektrik akımı kablo üzerinden ilerleyerek lambayı yakar.',
      visualElements: [
        { id: 'panel-photo', label: 'Gerçek güneş paneli fotoğrafı', role: 'source' },
        { id: 'electric-flow', label: 'Elektrik akışı ve lamba', role: 'effect' },
      ],
      animations: [
        { id: 'a23-1', target: 'electric-flow', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'Elektrik akışı lambayı yakar.' },
      ],
      onScreenTexts: ['Güneş ışığı → Elektrik enerjisi'],
      narrationScript:
        "Güneş panelleri, Güneş'ten gelen ışığı doğrudan elektrik enerjisine dönüştürür. Bu paneller, ışığı daha fazla soğurabilmesi için genellikle koyu renkli tasarlanır. Böylece Güneş enerjisinden elektrik üretilebilir.",
      narrationSegments: [
        { text: "Güneş panelleri, Güneş'ten gelen ışığı doğrudan elektrik enerjisine dönüştürür." },
        { text: 'Bu paneller, ışığı daha fazla soğurabilmesi için genellikle koyu renkli tasarlanır.' },
        { text: 'Böylece Güneş enerjisinden elektrik üretilebilir.' },
      ],
    },
    {
      id: 'solar-daily-applications',
      order: 24,
      title: 'Güneş Enerjisi Nerelerde Kullanılır?',
      subtitle: 'Ev – Santral – Sokak – Park',
      learningObjective:
        'Güneş panellerinin farklı günlük yaşam alanlarındaki kullanımını tanımak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Güneş santrali, çatı panelleri, güneş enerjili sokak lambası ve su kolektörü gerçek fotoğrafları üzerinde aktif ışık ve enerji akışı.',
      visualElements: [
        { id: 'solar-farm-card', label: 'Güneş santrali', role: 'source' },
        { id: 'solar-roof-card', label: 'Çatı panelleri', role: 'source' },
        { id: 'solar-street-card', label: 'Güneş enerjili sokak lambası', role: 'source' },
        { id: 'solar-collector-card', label: 'Güneş su kolektörü', role: 'source' },
      ],
      animations: [
        { id: 'a24-1', target: 'solar-farm-card', type: 'highlight', startRatio: 0.1, endRatio: 0.9, description: 'Kullanım alanları sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Ev – Santral – Sokak – Park'],
      narrationScript:
        'Güneş panelleri evlerin çatılarında, elektrik santrallerinde, sokak lambalarında ve park aydınlatmalarında kullanılır. Böylece güneş ışığından elektrik üretilerek günlük yaşamın farklı ihtiyaçları karşılanabilir.',
      narrationSegments: [
        { text: 'Güneş panelleri evlerin çatılarında, elektrik santrallerinde, sokak lambalarında ve park aydınlatmalarında kullanılır.' },
        { text: 'Böylece güneş ışığından elektrik üretilerek günlük yaşamın farklı ihtiyaçları karşılanabilir.' },
      ],
    },
    {
      id: 'solar-agriculture',
      order: 25,
      title: 'Güneş Enerjisi Tarımı Nasıl Destekler?',
      subtitle: 'Sulama – Sıcaklık – Nem',
      learningObjective:
        'Güneş enerjisinin tarımsal sulamada ve seralarda kullanılmasını açıklamak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'uygulama',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Solda güneş enerjili tarımsal sulama fotoğrafı ve animasyonlu su akışı; sağda sera fotoğrafı ve canlı sıcaklık/nem göstergeleri.',
      visualElements: [
        { id: 'irrigation-photo', label: 'Tarımsal sulama fotoğrafı', role: 'source' },
        { id: 'greenhouse-photo', label: 'Sera fotoğrafı', role: 'source' },
      ],
      animations: [
        { id: 'a25-1', target: 'irrigation-photo', type: 'travel', startRatio: 0.15, endRatio: 0.55, description: 'Sulama sistemi çalışır.' },
        { id: 'a25-2', target: 'greenhouse-photo', type: 'move', startRatio: 0.5, endRatio: 0.92, description: 'Sera sıcaklık ve nem göstergeleri hareket eder.' },
      ],
      onScreenTexts: ['Sulama – Sıcaklık – Nem'],
      narrationScript:
        'Güneş enerjisi tarım alanlarında da kullanılır. Güneş enerjili sistemlerle tarım alanları sulanabilir. Seralarda ise sıcaklık ve nem kontrolü sağlanmasına yardımcı olunur.',
      narrationSegments: [
        { text: 'Güneş enerjisi tarım alanlarında da kullanılır.' },
        { text: 'Güneş enerjili sistemlerle tarım alanları sulanabilir.' },
        { text: 'Seralarda ise sıcaklık ve nem kontrolü sağlanmasına yardımcı olunur.' },
      ],
    },
    {
      id: 'solar-technology-applications',
      order: 26,
      title: 'Güneş Enerjisi ve Teknoloji',
      subtitle: 'Güneş enerjisi teknolojileri',
      learningObjective:
        'Güneş enerjisinin farklı teknolojik araçlarda kullanılabileceğini tanımak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'uygulama',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Güneş enerjili hesap makinesi, kol saati, elektrikli araç şarj istasyonu ve uzay aracı gerçek fotoğrafları üzerinde aktif enerji göstergeleri.',
      visualElements: [
        { id: 'calc-photo', label: 'Güneş enerjili hesap makinesi', role: 'source' },
        { id: 'watch-photo', label: 'Güneş enerjili kol saati', role: 'source' },
        { id: 'space-photo', label: 'Güneş panelli uzay aracı', role: 'source' },
      ],
      animations: [
        { id: 'a26-1', target: 'calc-photo', type: 'highlight', startRatio: 0.1, endRatio: 0.9, description: 'Teknolojik araçlar sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Güneş enerjisi teknolojileri'],
      narrationScript:
        'Güneş enerjisinden yalnızca evlerde ve tarlalarda yararlanmayız. Elektrikli otomobillerin şarj istasyonlarında, hesap makinelerinde, kol saatlerinde, fenerlerde ve uzay araçlarında da güneş enerjisi teknolojilerinden yararlanılır.',
      narrationSegments: [
        { text: 'Güneş enerjisinden yalnızca evlerde ve tarlalarda yararlanmayız.' },
        { text: 'Elektrikli otomobillerin şarj istasyonlarında, hesap makinelerinde, kol saatlerinde, fenerlerde ve uzay araçlarında da güneş enerjisi teknolojilerinden yararlanılır.' },
      ],
    },
    {
      id: 'solar-water-purification',
      order: 27,
      title: 'Güneş Işığıyla Su Arıtılabilir mi?',
      subtitle: 'Buharlaşma → Yoğunlaşma → Toplanma',
      learningObjective:
        'Güneş enerjisinin yenilikçi su arıtma sistemlerinde kullanılmasını tanımak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'sistem-mantigi',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Solda güneş enerjili su arıtma fotoğrafı, sağda şeffaf düzenek içinde suyun buharlaşması, eğimli camda yoğunlaşması ve temiz su kabına damlaması.',
      visualElements: [
        { id: 'purification-photo', label: 'Su arıtma gerçek fotoğrafı', role: 'source' },
        { id: 'distillation-model', label: 'Buharlaşma ve yoğunlaşma düzeneği', role: 'diagram' },
      ],
      animations: [
        { id: 'a27-1', target: 'distillation-model', type: 'travel', startRatio: 0.15, endRatio: 0.92, description: 'Buhar yükselir, yoğunlaşır ve temiz su toplanır.' },
      ],
      onScreenTexts: ['Buharlaşma → Yoğunlaşma → Toplanma'],
      narrationScript:
        "Güneş enerjisinin bir başka kullanım alanı da su arıtmadır. Bazı sistemlerde su Güneş'in ısısıyla buharlaştırılır. Oluşan su buharı daha sonra temiz bir yüzeyde yoğunlaşarak ayrı bir kapta toplanır. Böylece güneş enerjisinden yararlanılarak su arıtılabilir.",
      narrationSegments: [
        { text: 'Güneş enerjisinin bir başka kullanım alanı da su arıtmadır.' },
        { text: "Bazı sistemlerde su Güneş'in ısısıyla buharlaştırılır." },
        { text: 'Oluşan su buharı daha sonra temiz bir yüzeyde yoğunlaşarak ayrı bir kapta toplanır.' },
        { text: 'Böylece güneş enerjisinden yararlanılarak su arıtılabilir.' },
      ],
    },
    {
      id: 'light-absorption-summary',
      order: 28,
      title: 'Işığın Soğurulması: Genel Bakış',
      subtitle: 'Soğurulma – Beyaz Işık – Renk – Güneş Enerjisi',
      learningObjective:
        'Konudaki temel kavramları birbirleriyle ilişkilendirmek.',
      curriculumOutcome: 'FB.6.4.4 & FB.6.4.5 & FB.6.4.6 & FB.6.4.7',
      phase: 'butuncul-ozet',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Dört MEB öğrenme çıktısını temsil eden dört canlı mini animasyon: soğurulma/ısı, prizmada ayrışma, kırmızı elma yansıması ve güneş paneli elektriği.',
      visualElements: [
        { id: 'sum-absorption', label: 'Soğurulma ve ısı', role: 'concept' },
        { id: 'sum-prism', label: 'Beyaz ışık tayfı', role: 'concept' },
        { id: 'sum-color', label: 'Yansıyan renk', role: 'concept' },
        { id: 'sum-solar', label: 'Güneş paneli enerjisi', role: 'concept' },
      ],
      animations: [
        { id: 'a28-1', target: 'sum-absorption', type: 'highlight', startRatio: 0.1, endRatio: 0.95, description: 'Dört temel kavram sırayla canlandırılır.' },
      ],
      onScreenTexts: ['Soğurulma – Beyaz Işık – Renk – Güneş Enerjisi'],
      narrationScript:
        'Şimdi öğrendiklerimizi hatırlayalım. Işığın cisimler tarafından tutulmasına soğurulma denir ve soğurulan ışık enerjisi ısı enerjisine dönüşebilir. Beyaz ışık bütün ışık renklerinin birleşimidir. Cisimler yansıttıkları ışığın renginde görünür. Güneş panelleri ise Güneş ışığını elektrik enerjisine dönüştürür.',
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi hatırlayalım.' },
        { text: 'Işığın cisimler tarafından tutulmasına soğurulma denir ve soğurulan ışık enerjisi ısı enerjisine dönüşebilir.' },
        { text: 'Beyaz ışık bütün ışık renklerinin birleşimidir.' },
        { text: 'Cisimler yansıttıkları ışığın renginde görünür.' },
        { text: 'Güneş panelleri ise Güneş ışığını elektrik enerjisine dönüştürür.' },
      ],
    },
    {
      id: 'light-absorption-quiz-01',
      order: 29,
      title: 'Kontrol Sorusu 1',
      subtitle: 'Soğurulma ve Sıcaklık İlişkisi',
      learningObjective: 'Soğurulma-sıcaklık ilişkisini ölçmek.',
      curriculumOutcome: 'FB.6.4.4',
      phase: 'pekiştirme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Siyah ve beyaz kumaş karşılaştırması ile 3 seçenekli soru; 3 saniye düşünme süresinin ardından B seçeneği açılır ve siyah kumaşın ısınması canlanır.',
      visualElements: [
        { id: 'q1-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'q1-proof', label: 'Siyah kumaş ısınma kanıtı', role: 'effect' },
      ],
      animations: [
        { id: 'a29-1', target: 'q1-proof', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme süresi sonrası doğru cevap ve kanıt animasyonu açılır.' },
      ],
      onScreenTexts: ['Doğru cevap: B'],
      narrationScript:
        'Aynı süre Güneş altında bekletilen siyah ve beyaz kumaşlardan hangisi daha fazla ısınır? Biraz düşünün. Doğru cevap siyah kumaştır. Çünkü siyah kumaş üzerine düşen ışığın büyük kısmını soğurur. Soğurulan ışık enerjisi ısı enerjisine dönüşür.',
      narrationSegments: [
        { text: 'Aynı süre Güneş altında bekletilen siyah ve beyaz kumaşlardan hangisi daha fazla ısınır?' },
        { text: 'Biraz düşünün.', pauseAfterSec: 3 },
        { text: 'Doğru cevap siyah kumaştır. Çünkü siyah kumaş üzerine düşen ışığın büyük kısmını soğurur. Soğurulan ışık enerjisi ısı enerjisine dönüşür.' },
      ],
    },
    {
      id: 'light-absorption-quiz-02',
      order: 30,
      title: 'Kontrol Sorusu 2',
      subtitle: 'Beyaz Işığın Bileşimi',
      learningObjective: 'Beyaz ışığın bileşimini ölçmek.',
      curriculumOutcome: 'FB.6.4.5',
      phase: 'pekiştirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#2563EB',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Prizma ve 3 seçenekli soru; 3 saniye düşünme süresinin ardından B seçeneği açılır ve prizmadan 7 renk yayılır.',
      visualElements: [
        { id: 'q2-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'q2-proof', label: 'Prizma renk ayrışması', role: 'effect' },
      ],
      animations: [
        { id: 'a30-1', target: 'q2-proof', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme süresi sonrası B seçeneği ve prizma animasyonu açılır.' },
      ],
      onScreenTexts: ['Doğru cevap: B'],
      narrationScript:
        'Prizmadan geçen beyaz ışığın yedi renge ayrılması bize neyi gösterir? Düşünün. Doğru cevap, beyaz ışığın farklı renklerin birleşiminden oluştuğudur. Prizma beyaz ışığı renklerine ayırır.',
      narrationSegments: [
        { text: 'Prizmadan geçen beyaz ışığın yedi renge ayrılması bize neyi gösterir?' },
        { text: 'Düşünün.', pauseAfterSec: 3 },
        { text: 'Doğru cevap, beyaz ışığın farklı renklerin birleşiminden oluştuğudur. Prizma beyaz ışığı renklerine ayırır.' },
      ],
    },
    {
      id: 'light-absorption-quiz-03',
      order: 31,
      title: 'Kontrol Sorusu 3',
      subtitle: 'Renkli Işık Altında Görünüm',
      learningObjective: 'Renkli ışık altında cisimlerin görünümünü ölçmek.',
      curriculumOutcome: 'FB.6.4.6',
      phase: 'pekiştirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#DC2626',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Kırmızı kaleme yeşil ışık gönderilir; 3 saniye düşünme süresinin ardından C seçeneği açılır ve kalemin siyah görünme nedeni gösterilir.',
      visualElements: [
        { id: 'q3-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'q3-proof', label: 'Soğurulma kanıtı', role: 'effect' },
      ],
      animations: [
        { id: 'a31-1', target: 'q3-proof', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme süresi sonrası C seçeneği açılır.' },
      ],
      onScreenTexts: ['Doğru cevap: C'],
      narrationScript:
        'Kırmızı bir kaleme yalnızca yeşil ışık gönderirsek kalemi hangi renkte görürüz? Biraz düşünün. Doğru cevap siyahtır. Çünkü kırmızı kalem yeşil ışığı soğurur ve gözümüze yansıyan ışık ulaşmaz.',
      narrationSegments: [
        { text: 'Kırmızı bir kaleme yalnızca yeşil ışık gönderirsek kalemi hangi renkte görürüz?' },
        { text: 'Biraz düşünün.', pauseAfterSec: 3 },
        { text: 'Doğru cevap siyahtır. Çünkü kırmızı kalem yeşil ışığı soğurur ve gözümüze yansıyan ışık ulaşmaz.' },
      ],
    },
    {
      id: 'light-absorption-quiz-04',
      order: 32,
      title: 'Kontrol Sorusu 4',
      subtitle: 'Güneş Panellerinin Tasarımı',
      learningObjective: 'Güneş panellerinin çalışma prensibini ölçmek.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'pekiştirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Koyu renkli güneş paneli ve 3 seçenek; 3 saniye düşünme süresinin ardından A seçeneği açılır ve panelden elektrik akışı gösterilir.',
      visualElements: [
        { id: 'q4-options', label: 'A, B, C seçenekleri', role: 'hero' },
        { id: 'q4-proof', label: 'Güneş paneli enerji akışı', role: 'effect' },
      ],
      animations: [
        { id: 'a32-1', target: 'q4-proof', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme süresi sonrası A seçeneği açılır.' },
      ],
      onScreenTexts: ['Doğru cevap: A'],
      narrationScript:
        'Güneş panelleri neden koyu renkli tasarlanır? Biraz düşünün. Doğru cevap, daha fazla ışık soğurabilmeleridir. Güneş panelleri Güneş ışığından yararlanarak elektrik enerjisi üretir.',
      narrationSegments: [
        { text: 'Güneş panelleri neden koyu renkli tasarlanır?' },
        { text: 'Biraz düşünün.', pauseAfterSec: 3 },
        { text: 'Doğru cevap, daha fazla ışık soğurabilmeleridir. Güneş panelleri Güneş ışığından yararlanarak elektrik enerjisi üretir.' },
      ],
    },
    {
      id: 'solar-critical-thinking',
      order: 33,
      title: 'Geleceğin Şehirleri',
      subtitle: 'Eleştirel Düşünme · Kapanış',
      learningObjective:
        'Güneş enerjisinin yaygın kullanımının şehir yaşamı ve çevre üzerindeki etkilerini sorgulamak.',
      curriculumOutcome: 'FB.6.4.7',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 26,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: FEN_BG,
      visualDescription:
        'Modern şehir siluetindeki binaların çatılarına güneş panelleri yerleşir, temiz enerji akışları yükselir ve kapanışta "Düşün, gözlemle, keşfet!" mesajı görünür.',
      visualElements: [
        { id: 'city-rooftops', label: 'Güneş panelli şehir çatıları', role: 'hero' },
        { id: 'closing-motto', label: 'Düşün, gözlemle, keşfet!', role: 'annotation' },
      ],
      animations: [
        { id: 'a33-1', target: 'city-rooftops', type: 'slide-in', startRatio: 0.15, endRatio: 0.65, description: 'Çatılara güneş panelleri yerleşir ve enerji akışı başlar.' },
        { id: 'a33-2', target: 'closing-motto', type: 'reveal', startRatio: 0.72, endRatio: 0.96, description: 'Kapanış mesajı belirir.' },
      ],
      onScreenTexts: ['Geleceğin şehri nasıl olmalı?', 'Düşün, gözlemle, keşfet!'],
      narrationScript:
        'Şimdi son bir soru düşünelim. Güneş enerjisi panellerinin bütün binaların çatılarında kullanılmasının zorunlu hale getirildiğini hayal edin. Sizce bu durum şehir yaşamını ve çevreyi nasıl etkiler? Elektrik üretimi, enerji kaynaklarının kullanımı ve çevre açısından nasıl sonuçlar ortaya çıkabilir? Bu sorunun cevabını kendi düşüncelerinizle değerlendirin.',
      narrationSegments: [
        { text: 'Şimdi son bir soru düşünelim.' },
        { text: 'Güneş enerjisi panellerinin bütün binaların çatılarında kullanılmasının zorunlu hale getirildiğini hayal edin.' },
        { text: 'Sizce bu durum şehir yaşamını ve çevreyi nasıl etkiler?' },
        { text: 'Elektrik üretimi, enerji kaynaklarının kullanımı ve çevre açısından nasıl sonuçlar ortaya çıkabilir?' },
        { text: 'Bu sorunun cevabını kendi düşüncelerinizle değerlendirin.', pauseAfterSec: 2 },
      ],
    },
  ],
};
