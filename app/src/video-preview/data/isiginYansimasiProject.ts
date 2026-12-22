import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '6. Sınıf · Fen Bilimleri · 14. Hafta';

export const isiginYansimasiProject: PreviewLessonProject = {
  id: 'preview-isigin-yansimasi',
  slug: 'isigin-yansimasi',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Işığın Yansıması ve Renkler',
  topicTitle: 'Işığın Yansıması',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/isigin-yansimasi',
  outcomes: [
    'FB.6.4.1 — Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme',
    'FB.6.4.2 — Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme',
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Işığın Yansıması',
      subtitle: 'Neler öğreneceğiz ve nereden başlıyoruz?',
      learningObjective:
        'Dersin başlığını, temel öğrenme hedeflerini ve ışığın yansıması yolculuğuna hangi soruyla başlanacağını görmek.',
      curriculumOutcome: 'FB.6.4.1 & FB.6.4.2 — Işığın yansıması ve yansıma kanunları',
      phase: 'giris',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: 'Giriş • Ders Başlangıcı',
      accentColor: '#25C7C9',
      backgroundGradient:
        'linear-gradient(135deg, #f8fbff 0%, #eef5fc 55%, #e2edf8 100%)',
      visualDescription:
        'Ders başlığı kartı, üç temel öğrenme hedefi kartı ve ilk keşif adımını gösteren yol haritası.',
      visualElements: [
        { id: 'lesson-title', label: 'Ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Öğrenme hedefleri', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a0-1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Ders başlığı belirir.' },
        { id: 'a0-2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Üç öğrenme hedefi görünür.' },
        { id: 'a0-3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı gösterilir.' },
      ],
      onScreenTexts: [
        'Işığın Yansıması',
        'Bu Derste Neler Öğreneceğiz?',
        'Nereden Başlıyoruz?',
      ],
      narrationScript:
        'Merhaba! Bugün Fen Bilimleri laboratuvarımızda ışığın yüzeylerle nasıl etkileştiğini keşfedeceğiz. Düzgün ve dağınık yansımayı karşılaştıracak, gelme ve yansıma açılarını ölçerek yansıma kanunlarını kanıtlayacağız. Hazırsan ışık deneyimize başlayalım!',
    },
    {
      id: 'iy-scene-01-karanlik-oda',
      order: 1,
      title: 'Karanlık Odadaki Gizem',
      subtitle: 'Bir cismi görmemizi sağlayan nedir?',
      learningObjective:
        'Karanlıkta cisimlerin neden görülmediğini ve görme olayının cisimden yansıyan ışığın göze ulaşmasıyla gerçekleştiğini fark etmek.',
      curriculumOutcome: 'FB.6.4.1 — Görme ve yansıma ilişkisi',
      phase: 'merak-uyandirma',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Karanlık odada masa, sandalye ve kitap silüetleri durur. Lamba düğmesine basılınca ışık açılır, kamera kitaba yaklaşır, ışık ışınları kitaba çarpıp göz simgesine ilerler.',
      visualElements: [
        { id: 'dark-room-furniture', label: 'Karanlık odada masa, sandalye ve kitap', role: 'hero' },
        { id: 'lamp-switch', label: 'Açılan lamba ve ışık huzmesi', role: 'input' },
        { id: 'eye-reflection-rays', label: 'Kitaptan göze ulaşan yansıyan ışınlar', role: 'effect' },
      ],
      animations: [
        { id: 'a1-1', target: 'dark-room-furniture', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Karanlık odadaki nesneler silüet hâlinde görünür.' },
        { id: 'a1-2', target: 'lamp-switch', type: 'travel', startRatio: 0.25, endRatio: 0.52, description: 'El düğmeye basar, lamba açılır ve oda aydınlanır.' },
        { id: 'a1-3', target: 'eye-reflection-rays', type: 'camera-zoom', startRatio: 0.48, endRatio: 0.92, description: 'Kamera kitaba yaklaşır, ışınlar kitaptan göze ilerler.' },
      ],
      onScreenTexts: ['Bir cismi görmemizi sağlayan nedir?'],
      narrationScript:
        'Bir odada ışıklar kapalıyken masanın üzerindeki kitabı neden göremiyoruz? Kitap orada duruyor. Şekli ve rengi değişmedi. Ama ışığı açtığımızda bir anda görünür hâle geliyor. Peki ne değişti? Aslında gözümüze ulaşan ışık değişti. Bir cismi görebilmemiz için o cisimden yansıyan ışığın gözümüze ulaşması gerekir. İşte bu olay, bugün inceleyeceğimiz konunun temelini oluşturuyor.',
    },
    {
      id: 'iy-scene-02-yansima-nedir',
      order: 2,
      title: 'Yansıma Nedir?',
      subtitle: 'Işığın yüzeye çarpıp geri dönmesi',
      learningObjective:
        'Işığın doğrusal yayıldığını ve bir yüzeye çarptıktan sonra geldiği ortama geri dönmesine yansıma dendiğini kavramak.',
      curriculumOutcome: 'FB.6.4.1 — Yansıma tanımı',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sade bilim laboratuvarında ışık kaynağı ve düz yüzey. Işık ışını doğrusal olarak yüzeye çarpar ve geldiği ortama geri döner; hareket yavaşlatılarak tekrar gösterilir.',
      visualElements: [
        { id: 'lab-source', label: 'Işık kaynağı', role: 'input' },
        { id: 'flat-surface', label: 'Düz yansıtıcı yüzey', role: 'hero' },
        { id: 'bounce-ray', label: 'Gelen ve geri dönen ışık ışını', role: 'diagram' },
      ],
      animations: [
        { id: 'a2-1', target: 'bounce-ray', type: 'travel', startRatio: 0.08, endRatio: 0.48, description: 'Işın doğrusal ilerleyerek yüzeye çarpar ve geri döner.' },
        { id: 'a2-2', target: 'bounce-ray', type: 'travel', startRatio: 0.52, endRatio: 0.94, description: 'Yansıma hareketi yavaşlatılarak tekrar gösterilir.' },
      ],
      onScreenTexts: ['Yansıma = Işığın geldiği ortama geri dönmesi'],
      narrationScript:
        'Bir ışık ışınının bir yüzeye çarptıktan sonra geldiği ortama geri dönmesine yansıma denir. Çevremizdeki pek çok cisim ışığı yansıtır. Aynaya baktığımızda kendimizi görmemiz de bu olay sayesinde gerçekleşir.',
    },
    {
      id: 'iy-scene-03-ay-neden-parlar',
      order: 3,
      title: 'Ay Neden Parlar?',
      subtitle: 'Işık kaynağı ile yansıtan cisim arasındaki fark',
      learningObjective:
        'Ay’ın kendi ışığını üretmediğini, Güneş’ten gelen ışığı yansıttığı için Dünya’dan parlak göründüğünü açıklamak.',
      curriculumOutcome: 'FB.6.4.1 — Işık kaynağı ve yansıtıcı cisim ayrımı',
      phase: 'kavram-ayrimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: 'linear-gradient(135deg, #060B19 0%, #0B132B 55%, #122142 100%)',
      visualDescription:
        'Uzay ortamında Güneş, Ay ve Dünya modeli. Güneş’ten çıkan sarı ışınlar Ay yüzeyine ulaşır; Ay’dan yansıyan turkuaz ışınlar Dünya’ya doğru ilerler.',
      visualElements: [
        { id: 'sun-source', label: 'Güneş (Işık kaynağı)', role: 'input' },
        { id: 'moon-reflector', label: 'Ay (Işığı yansıtan cisim)', role: 'hero' },
        { id: 'earth-observer', label: 'Dünya', role: 'output' },
      ],
      animations: [
        { id: 'a3-1', target: 'sun-source', type: 'travel', startRatio: 0.08, endRatio: 0.45, description: 'Güneş ışınları Ay’a ulaşır.' },
        { id: 'a3-2', target: 'moon-reflector', type: 'travel', startRatio: 0.42, endRatio: 0.85, description: 'Ay ışığı Dünya’ya yansıtır.' },
      ],
      onScreenTexts: ['Ay ışık kaynağı değildir.'],
      narrationScript:
        'Ay’a baktığımızda onu parlak görürüz. Peki Ay kendi ışığını mı üretir? Hayır. Ay bir ışık kaynağı değildir. Güneş’ten gelen ışığı yansıttığı için Dünya’dan görülebilir. Yani çevremizde gördüğümüz her parlak cisim kendi ışığını üretmek zorunda değildir.',
    },
    {
      id: 'iy-scene-04-gunluk-hayat',
      order: 4,
      title: 'Günlük Hayatta Yansıma',
      subtitle: 'Ayna, durgun su, trafik levhası ve fotoğraf aydınlatması',
      learningObjective:
        'Günlük hayatta ayna, durgun su, trafik levhası ve fotoğraf çekimindeki aydınlatma örneklerini yansıma olayıyla ilişkilendirmek.',
      curriculumOutcome: 'FB.6.4.1 — Günlük yaşam örnekleri',
      phase: 'uygulama',
      durationSec: 28,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sırasıyla odaklanan günlük yaşam anları: aynada kendini gören öğrenci, durgun suda ağaç yansıması, gece far ışığıyla parlayan trafik levhası ve aydınlatmanın fotoğrafta ayrıntı ve renkleri görünür kılması.',
      visualElements: [
        { id: 'mirror-student', label: 'Aynada kendini gören öğrenci', role: 'example' },
        { id: 'calm-water-tree', label: 'Durgun su üzerinde ağaç görüntüsü', role: 'example' },
        { id: 'traffic-sign-car', label: 'Far ışığını yansıtan trafik levhası ve aydınlatma', role: 'example' },
      ],
      animations: [
        { id: 'a4-1', target: 'mirror-student', type: 'travel', startRatio: 0.05, endRatio: 0.34, description: 'Öğrenciden aynaya ve göze ışın hareketi.' },
        { id: 'a4-2', target: 'calm-water-tree', type: 'travel', startRatio: 0.32, endRatio: 0.62, description: 'Ağaçtan durgun suya ve göze ışın hareketi.' },
        { id: 'a4-3', target: 'traffic-sign-car', type: 'travel', startRatio: 0.6, endRatio: 0.96, description: 'Araç farından levhaya yansıma ve aydınlatma vurgusu.' },
      ],
      onScreenTexts: ['Yansıma her yerde!'],
      narrationScript:
        'Yansıma günlük hayatımızın her yerindedir. Aynada kendimizi görebiliriz. Durgun sudaki ağaçların görüntüsü dikkatimizi çeker. Gece araç farlarının ışığı kendi ışığını üretmeyen trafik levhasına çarpar ve geri yansır. Böylece levhayı fark edebiliriz. Fotoğraf çekerken de ortam yeterince aydınlatıldığında cisimlerden yansıyan ışık renklerin ve ayrıntıların net görünmesini sağlar.',
    },
    {
      id: 'iy-scene-05-duzgun-yansima',
      order: 5,
      title: 'Düzgün Yansıma',
      subtitle: 'Paralel gelen ışınlar paralel yansır',
      learningObjective:
        'Düzgün ve parlak yüzeylerde paralel gelen ışık ışınlarının birbirine paralel yansıdığını ve net görüntü oluşturduğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.1 — Düzgün yansıma ve net görüntü',
      phase: 'konu-anlatimi',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#79C8FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Parlak düz ayna yüzeyine üç paralel sarı ışın ilerler, çarpma noktaları belirginleşir, turkuaz ışınlar paralel yansır. Kamera yüzey boyunca ilerler ve aynadaki net cisim görüntüsü gösterilir.',
      visualElements: [
        { id: 'flat-mirror', label: 'Parlak düz ayna yüzeyi', role: 'hero' },
        { id: 'parallel-rays', label: 'Paralel gelen ve yansıyan üç ışın', role: 'diagram' },
        { id: 'crisp-reflection', label: 'Net görüntü oluşumu', role: 'effect' },
      ],
      animations: [
        { id: 'a5-1', target: 'parallel-rays', type: 'travel', startRatio: 0.06, endRatio: 0.56, description: 'Üç paralel ışın çarpma noktalarını parlatarak paralel yansır.' },
        { id: 'a5-2', target: 'crisp-reflection', type: 'camera-zoom', startRatio: 0.45, endRatio: 0.92, description: 'Kamera yüzeye yaklaşır ve net görüntü gösterilir.' },
      ],
      onScreenTexts: ['Düzgün yansıma'],
      narrationScript:
        'Yüzeyin pürüzsüz ve düzgün olması, ışığın yansıma şeklini etkiler. Düzgün bir yüzeye birbirine paralel ışınlar gönderdiğimizde bu ışınlar yine birbirine paralel olarak yansır. Bu olaya düzgün yansıma denir. Aynalarda net görüntü oluşmasının temelinde düzgün yansıma bulunur.',
    },
    {
      id: 'iy-scene-06-daginik-yansima',
      order: 6,
      title: 'Dağınık Yansıma',
      subtitle: 'Pürüzlü yüzeylerde ışınlar farklı doğrultularda yansır',
      learningObjective:
        'Buruşturulmuş folyo gibi pürüzlü yüzeylerde farklı yerel eğimlerden dolayı ışınların farklı doğrultularda yansıdığını ve net görüntü oluşmadığını kavramak.',
      curriculumOutcome: 'FB.6.4.1 — Dağınık yansıma ve yüzey pürüzlülüğü',
      phase: 'konu-anlatimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Buruşturulmuş alüminyum folyonun makro görünümü. Üç paralel ışın farklı eğimli noktalara çarpar; her noktadaki yerel normal kısa süreli belirir ve ışınlar farklı doğrultularda yansır.',
      visualElements: [
        { id: 'crumpled-foil', label: 'Buruşturulmuş folyo makro yüzeyi', role: 'hero' },
        { id: 'local-normals-rays', label: 'Yerel normaller ve dağılan ışınlar', role: 'diagram' },
        { id: 'blurred-result', label: 'Net görüntü oluşmaması', role: 'effect' },
      ],
      animations: [
        { id: 'a6-1', target: 'crumpled-foil', type: 'camera-zoom', startRatio: 0.05, endRatio: 0.35, description: 'Pürüzlü yüzeye mikroskobik yakınlaşma.' },
        { id: 'a6-2', target: 'local-normals-rays', type: 'travel', startRatio: 0.2, endRatio: 0.88, description: 'Yerel normaller belirir ve ışınlar farklı yönlere dağılır.' },
      ],
      onScreenTexts: ['Dağınık yansıma'],
      narrationScript:
        'Şimdi de pürüzlü bir yüzeye bakalım. Birbirine paralel gelen ışınlar bu yüzeyin farklı noktalarına çarpar. Yüzeyin her noktasındaki eğim farklı olduğu için ışınlar farklı doğrultularda yansır. Bu olaya dağınık yansıma denir. Bu yüzeylerde net bir görüntü oluşmaz.',
    },
    {
      id: 'iy-scene-07-karsilastirma',
      order: 7,
      title: 'İki Yüzey, İki Farklı Sonuç',
      subtitle: 'Düzgün ve buruşturulmuş folyoyu karşılaştıralım',
      learningObjective:
        'Düzgün alüminyum folyo ile buruşturulmuş alüminyum folyoyu yansıyan ışın doğrultusu ve görüntü netliği bakımından karşılaştırmak.',
      curriculumOutcome: 'FB.6.4.1 — Düzgün ve dağınık yansımayı yorumlama',
      phase: 'karsilastirma',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dikey olarak ikiye bölünmüş ekranda solda düzgün alüminyum folyo, sağda buruşturulmuş folyo. İkisine aynı anda paralel ışınlar gönderilir; altta görüntü netliği karşılaştırılır.',
      visualElements: [
        { id: 'smooth-foil-half', label: 'Sol: Düzgün alüminyum folyo', role: 'comparison' },
        { id: 'rough-foil-half', label: 'Sağ: Buruşturulmuş folyo', role: 'comparison' },
        { id: 'clarity-badge', label: 'Görüntü netliği karşılaştırması', role: 'effect' },
      ],
      animations: [
        { id: 'a7-1', target: 'smooth-foil-half', type: 'compare', startRatio: 0.08, endRatio: 0.65, description: 'İki yüzeye aynı anda paralel ışınlar gönderilir.' },
        { id: 'a7-2', target: 'clarity-badge', type: 'reveal', startRatio: 0.58, endRatio: 0.94, description: 'Net görüntü ve net görüntü yok sonuçları belirir.' },
      ],
      onScreenTexts: [
        'Düzgün yüzey: Net görüntü',
        'Pürüzlü yüzey: Net görüntü yok',
      ],
      narrationScript:
        'İki yüzeye de aynı şekilde paralel ışınlar gönderdiğimizi düşünelim. Düzgün yüzeyde ışınlar paralel olarak yansır. Pürüzlü yüzeyde ise farklı doğrultulara dağılır. Bu nedenle düzgün yüzeyde net görüntü oluşabilirken pürüzlü yüzeyde net görüntü oluşmaz.',
    },
    {
      id: 'iy-scene-08-tahmin-folyo',
      order: 8,
      title: 'Şimdi Sen Tahmin Et!',
      subtitle: 'Düzgün folyoyu buruşturursak ne değişir?',
      learningObjective:
        'Önceki bilgileri kullanarak düzgün bir yüzey pürüzlü hâle getirildiğinde yansımanın nasıl değişeceğini tahmin etmek.',
      curriculumOutcome: 'FB.6.4.1 — Bilimsel çıkarım yapma',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Düzgün alüminyum folyo üzerinde paralel ışınlar ve tahmin sorusu. 3 saniyelik düşünme süresinin ardından animasyonla folyo buruşturulur ve yansıyan ışınlar farklı yönlere dağılır.',
      visualElements: [
        { id: 'prediction-question', label: 'Tahmin sorusu kartı', role: 'hero' },
        { id: 'morphing-foil', label: 'Düzgünden pürüzlüye dönüşen folyo', role: 'diagram' },
        { id: 'answer-reveal', label: 'Değişen ışın yönleri ve açıklama', role: 'feedback' },
      ],
      animations: [
        { id: 'a8-1', target: 'prediction-question', type: 'reveal', startRatio: 0.02, endRatio: 0.42, description: 'Soru ve düşünme sayacı gösterilir.' },
        { id: 'a8-2', target: 'morphing-foil', type: 'transform', startRatio: 0.45, endRatio: 0.92, description: 'Düzgün folyo animasyonla buruşturulur ve ışınlar dağılır.' },
      ],
      onScreenTexts: ['Düzgün folyoyu buruşturursak yansıma nasıl değişir?'],
      narrationScript:
        'Şimdi sen tahmin et. Düzgün alüminyum folyoyu buruşturduğumuzda ışığın yansıması nasıl değişir? Birkaç saniye düşün. Evet, yüzey pürüzlü hâle geldiği için yansıyan ışınlar farklı doğrultulara dağılır. Yansıma türü düzgün yansımadan dağınık yansımaya dönüşür.',
    },
    {
      id: 'iy-scene-09-yansima-geometrisi',
      order: 9,
      title: 'Yansımanın Geometrisi',
      subtitle: 'Gelen ışın, yansıyan ışın ve yüzey normali',
      learningObjective:
        'Önce yüzeyi, ardından yüzeye dik hayalî normal çizgisini (N), gelen ışını ve yansıyan ışını sırayla tanımak.',
      curriculumOutcome: 'FB.6.4.2 — Yansıma elemanlarını tanımlama',
      phase: 'kavram-ogretimi',
      durationSec: 28,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#79C8FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Yatay ayna yüzeyi ve çarpma noktası belirir. Önce N harfli dik normal çizgisi yukarı çıkar; ardından soldan gelen ışın çarpar ve sağa doğru yansıyan ışın oluşur. Etiketler sırayla belirir.',
      visualElements: [
        { id: 'surface-normal', label: 'Yüzey normali N (90° dik)', role: 'diagram' },
        { id: 'incident-ray', label: 'Gelen ışın', role: 'input' },
        { id: 'reflected-ray', label: 'Yansıyan ışın', role: 'output' },
      ],
      animations: [
        { id: 'a9-1', target: 'surface-normal', type: 'draw', startRatio: 0.1, endRatio: 0.36, description: 'Çarpma noktasından dik yüzey normali (N) çizilir.' },
        { id: 'a9-2', target: 'incident-ray', type: 'travel', startRatio: 0.34, endRatio: 0.62, description: 'Gelen ışın yüzeye ulaşır.' },
        { id: 'a9-3', target: 'reflected-ray', type: 'travel', startRatio: 0.6, endRatio: 0.92, description: 'Yansıyan ışın sağa doğru ilerler.' },
      ],
      onScreenTexts: ['Gelen ışın', 'Yüzey normali', 'Yansıyan ışın'],
      narrationScript:
        'Yansıma olayını anlayabilmek için üç önemli unsuru tanıyalım. Yüzeye ulaşan ışına gelen ışın denir. Yüzeye çarptıktan sonra geri dönen ışın ise yansıyan ışındır. Işının yüzeye çarptığı noktadan yüzeye dik çizilen hayalî çizgiye de yüzey normali denir. Normal, N harfiyle gösterilir.',
    },
    {
      id: 'iy-scene-10-gelme-yansima-acisi',
      order: 10,
      title: 'Gelme ve Yansıma Açısı',
      subtitle: 'Açılar yüzeyle değil, yüzey normaliyle ölçülür',
      learningObjective:
        'Gelme açısı ve yansıma açısını tanımlamak; açıların ayna yüzeyiyle değil normal çizgisiyle ölçüldüğünü kavramak.',
      curriculumOutcome: 'FB.6.4.2 — Açıların referans çizgisini belirleme',
      phase: 'yanilgi-giderme',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Geometrik düzenek üzerinde gelen ışın ile normal arasındaki açı sarı yayla, yansıyan ışın ile normal arasındaki açı turkuaz yayla gösterilir. Yüzey ile ışın arasındaki açının ölçülmediği kırmızı çarpı ile vurgulanır.',
      visualElements: [
        { id: 'angle-arc-i', label: 'Gelme açısı yayı', role: 'input' },
        { id: 'angle-arc-r', label: 'Yansıma açısı yayı', role: 'output' },
        { id: 'normal-reference-alert', label: 'Açılar normalden ölçülür uyarısı', role: 'warning' },
      ],
      animations: [
        { id: 'a10-1', target: 'angle-arc-i', type: 'draw', startRatio: 0.08, endRatio: 0.38, description: 'Gelme açısı yayı çizilir.' },
        { id: 'a10-2', target: 'angle-arc-r', type: 'draw', startRatio: 0.35, endRatio: 0.65, description: 'Yansıma açısı yayı çizilir.' },
        { id: 'a10-3', target: 'normal-reference-alert', type: 'reveal', startRatio: 0.62, endRatio: 0.94, description: 'Açıların normalden ölçüldüğü vurgulanır.' },
      ],
      onScreenTexts: ['Açılar normalden ölçülür!'],
      narrationScript:
        'Gelen ışın ile yüzey normali arasında kalan açıya gelme açısı denir. Yansıyan ışın ile yüzey normali arasındaki açı ise yansıma açısıdır. Burada dikkat etmen gereken önemli bir ayrıntı var. Bu açıları aynanın yüzeyine göre değil, yüzeye dik olan normal çizgisine göre ölçüyoruz.',
    },
    {
      id: 'iy-scene-11-kanun-50-derece',
      order: 11,
      title: 'Yansıma Kanunu: 50 Derece',
      subtitle: 'Gelme açısı = Yansıma açısı',
      learningObjective:
        'Gelme açısının her zaman yansıma açısına eşit olduğunu 50° örneğiyle göstermek ve aynı düzlem kuralını öğrenmek.',
      curriculumOutcome: 'FB.6.4.2 — Yansıma kanunları',
      phase: 'konu-anlatimi',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Büyük yansıma diyagramında gelen ışın normalle tam 50° açı oluşturur; yansıyan ışın karşı tarafa ilerleyip 50° yayına yerleşir. Aynı düzlem ilkesi de net kartta gösterilir.',
      visualElements: [
        { id: 'diagram-50', label: '50 derece optik diyagramı', role: 'hero' },
        { id: 'law-equality', label: 'Gelme açısı = Yansıma açısı', role: 'concept' },
        { id: 'same-plane-note', label: 'Aynı düzlem kuralı', role: 'annotation' },
      ],
      animations: [
        { id: 'a11-1', target: 'diagram-50', type: 'travel', startRatio: 0.08, endRatio: 0.7, description: '50° gelen ve 50° yansıyan ışın animasyonla yerleşir.' },
        { id: 'a11-2', target: 'law-equality', type: 'reveal', startRatio: 0.45, endRatio: 0.9, description: 'Eşitlik ve aynı düzlem kuralı vurgulanır.' },
      ],
      onScreenTexts: ['Gelme açısı = Yansıma açısı'],
      narrationScript:
        'Yansıma kanununa göre gelme açısı her zaman yansıma açısına eşittir. Örneğin gelme açısı elli dereceyse yansıma açısı da elli derecedir. Işınların yönleri farklı olsa da normalle yaptıkları açılar birbirine eşittir. Ayrıca gelen ışın, yansıyan ışın ve yüzey normali aynı düzlemdedir.',
    },
    {
      id: 'iy-scene-12-dik-gelme',
      order: 12,
      title: 'Işık Dik Gelirse Ne Olur?',
      subtitle: 'Sıfır derecelik gelme ve yansıma açısı',
      learningObjective:
        'Yüzeye dik (normal doğrultusunda) gelen ışının kendi üzerinden geri yansıdığını ve açısının 0° olduğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.2 — Dik gelme özel durumu',
      phase: 'konu-anlatimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#79C8FF',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gelen ışın normal doğrultusunda aynaya iner, yüzeye çarpar ve kendi üzerinden yukarı geri döner. Göstergelerde 0° = 0° belirir.',
      visualElements: [
        { id: 'normal-incident-ray', label: 'Normal doğrultusunda inen ve geri dönen ışın', role: 'hero' },
        { id: 'zero-degree-badge', label: '0° = 0° açı göstergesi', role: 'concept' },
      ],
      animations: [
        { id: 'a12-1', target: 'normal-incident-ray', type: 'travel', startRatio: 0.08, endRatio: 0.72, description: 'Işın dik olarak iner ve kendi üzerinden geri döner.' },
        { id: 'a12-2', target: 'zero-degree-badge', type: 'reveal', startRatio: 0.55, endRatio: 0.92, description: '0° = 0° göstergesi belirir.' },
      ],
      onScreenTexts: ['0° = 0°'],
      narrationScript:
        'Peki ışık yüzeye tam dik gelirse ne olur? Bu durumda gelen ışın normalle aynı doğrultudadır. Yüzeye çarptıktan sonra kendi üzerinden geri döner. Gelme açısı sıfır derece, yansıma açısı da sıfır derecedir.',
    },
    {
      id: 'iy-scene-13-daginik-kanun',
      order: 13,
      title: 'Dağınık Yansımada da Kanun Geçerli',
      subtitle: 'Her ışın kendi yerel normaline göre yansır',
      learningObjective:
        'Dağınık yansımada ışınların kuralsız dağılmadığını, her noktada kendi yerel normaline göre yansıma kanunlarının geçerli olduğunu kavramak.',
      curriculumOutcome: 'FB.6.4.1 & FB.6.4.2 — Kavram yanılgısını giderme',
      phase: 'yanilgi-giderme',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Pürüzlü yüzeyin büyütülmüş kesiti. Üç paralel ışın farklı eğimli noktalara çarpar; her noktada kendi yerel normali çizilir ve her noktada gelme açısı = yansıma açısı gösterilir.',
      visualElements: [
        { id: 'zoomed-rough-section', label: 'Büyütülmüş pürüzlü yüzey kesiti', role: 'hero' },
        { id: 'three-local-normals', label: 'Üç noktada yerel normaller ve eşit açılar', role: 'diagram' },
      ],
      animations: [
        { id: 'a13-1', target: 'three-local-normals', type: 'draw', startRatio: 0.1, endRatio: 0.55, description: 'Her çarpma noktasında yerel normal çizilir.' },
        { id: 'a13-2', target: 'zoomed-rough-section', type: 'travel', startRatio: 0.35, endRatio: 0.9, description: 'Işınlar yerel normallere göre eşit açılarla farklı yönlere yansır.' },
      ],
      onScreenTexts: ['Her iki yansıma türünde de aynı kanun!'],
      narrationScript:
        'Burada çok önemli bir noktayı hatırlayalım. Dağınık yansımada ışık kuralsız yansımaz. Her ışın, çarptığı noktadaki yüzey normaline göre yansır. Her noktada gelme açısı yine yansıma açısına eşittir. Yani yansıma kanunları hem düzgün hem de dağınık yansımada geçerlidir.',
    },
    {
      id: 'iy-scene-14-ibnulheysem',
      order: 14,
      title: 'İbnülheysem ve Bilimsel Çalışmalar',
      subtitle: 'Yansımayı geometrik yöntemlerle açıklayan öncü',
      learningObjective:
        'İbnülheysem’in ışığın davranışını incelediğini ve aynalardaki yansımayı geometrik yöntemlerle açıkladığını öğrenmek.',
      curriculumOutcome: 'FB.6.4.2 — Bilim tarihi ile ilişkilendirme',
      phase: 'konu-anlatimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: 'linear-gradient(135deg, #101B35 0%, #192848 55%, #233356 100%)',
      visualDescription:
        'Tarihsel bilim çalışma ortamında temsili bilim insanı çizimi, ayna ve geometrik ışın çizimi üzerinde gelen ve yansıyan ışınların eşit açılarla hareketi.',
      visualElements: [
        { id: 'scholar-illustration', label: 'İbnülheysem temsili çizimi', role: 'hero' },
        { id: 'geometric-mirror-study', label: 'Ayna ve geometrik ışın çizimleri', role: 'diagram' },
      ],
      animations: [
        { id: 'a14-1', target: 'scholar-illustration', type: 'reveal', startRatio: 0.05, endRatio: 0.38, description: 'Tarihsel çalışma ortamı ve temsili çizim belirir.' },
        { id: 'a14-2', target: 'geometric-mirror-study', type: 'draw', startRatio: 0.3, endRatio: 0.9, description: 'Işınlar aynaya ulaşır ve geometrik açılar çizilir.' },
      ],
      onScreenTexts: [
        'İbnülheysem',
        'Aynalardaki yansımayı geometrik yöntemlerle açıkladı.',
      ],
      narrationScript:
        'Işığın yansıması, bilim insanlarının da uzun yıllardır araştırdığı bir konudur. İbnülheysem, ışığın davranışını inceleyen ve aynalardaki yansımayı geometrik yöntemlerle açıklayan önemli bilim insanlarından biridir. Bilimsel çalışmalar sayesinde ışığın davranışını yalnızca gözlemlemekle kalmıyor, matematiksel ilişkilerle de açıklayabiliyoruz.',
    },
    {
      id: 'iy-scene-15-ozet',
      order: 15,
      title: 'Öğrendiklerimizi Hatırlayalım',
      subtitle: 'Temel kavramlar ve yansıma kanunu',
      learningObjective:
        'Yansıma, düzgün ve dağınık yansıma, yansıma elemanları ve yansıma kanununu gruplanmış görsel özetle pekiştirmek.',
      curriculumOutcome: 'FB.6.4.1 & FB.6.4.2 — Kavram özeti',
      phase: 'ozet',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Temiz bilim laboratuvarında üç grup hâlinde sunulan kavram kartları ve küçük hareketli ikonlar: (1) Yansıma Türleri, (2) Yansıma Elemanları, (3) Açı ve Kanun.',
      visualElements: [
        { id: 'summary-group-types', label: 'Yansıma ve türleri', role: 'concept' },
        { id: 'summary-group-elements', label: 'Gelen, yansıyan ve normal', role: 'concept' },
        { id: 'summary-group-law', label: 'Gelme ve yansıma açısı eşitliği', role: 'concept' },
      ],
      animations: [
        { id: 'a15-1', target: 'summary-group-types', type: 'reveal', startRatio: 0.05, endRatio: 0.4, description: 'Yansıma türleri grubu vurgulanır.' },
        { id: 'a15-2', target: 'summary-group-elements', type: 'reveal', startRatio: 0.35, endRatio: 0.7, description: 'Yansıma elemanları grubu vurgulanır.' },
        { id: 'a15-3', target: 'summary-group-law', type: 'highlight', startRatio: 0.65, endRatio: 0.95, description: 'Gelme açısı = yansıma açısı vurgulanır.' },
      ],
      onScreenTexts: ['Gelme açısı = Yansıma açısı'],
      narrationScript:
        'Şimdi öğrendiklerimizi hatırlayalım. Işığın geldiği ortama geri dönmesine yansıma denir. Düzgün yüzeylerde paralel ışınlar paralel yansır. Pürüzlü yüzeylerde ışınlar farklı doğrultularda yansır. Gelen ışın, yansıyan ışın ve yüzey normali yansımanın temel elemanlarıdır. Ve en önemli kuralımız: Gelme açısı, yansıma açısına eşittir.',
    },
    {
      id: 'iy-scene-16a-soru-1',
      order: 16,
      title: 'Kontrol Sorusu 1',
      subtitle: 'Hangi yüzeyde düzgün yansıma beklenir?',
      learningObjective: 'Düzgün yansıma oluşturabilecek yüzeyi görsel seçenekler arasından ayırt etmek.',
      curriculumOutcome: 'FB.6.4.1 — Öğrenmeyi değerlendirme',
      phase: 'degerlendirme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Ayna, Halı ve Buruşturulmuş folyo görsel seçenekleri. 3 saniyelik düşünme süresinin ardından Ayna seçeneği ve paralel yansıyan ışın animasyonu vurgulanır.',
      visualElements: [
        { id: 'q1-options', label: 'Ayna, Halı, Buruşturulmuş folyo seçenekleri', role: 'hero' },
        { id: 'q1-answer', label: 'Ayna ve paralel yansıma doğrulaması', role: 'feedback' },
      ],
      animations: [
        { id: 'a16a-1', target: 'q1-options', type: 'reveal', startRatio: 0.02, endRatio: 0.5, description: 'Soru ve düşünme süresi gösterilir.' },
        { id: 'a16a-2', target: 'q1-answer', type: 'highlight', startRatio: 0.52, endRatio: 0.95, description: 'Doğru cevap Ayna ve açıklama belirir.' },
      ],
      onScreenTexts: [
        'Aşağıdaki yüzeylerden hangisinde düzgün yansıma gerçekleşmesi beklenir?',
        'Doğru cevap: Ayna',
      ],
      narrationScript:
        'Birinci kontrol sorumuz: Aşağıdaki yüzeylerden hangisinde düzgün yansıma gerçekleşmesi beklenir? Ayna, halı, buruşturulmuş folyo. Birkaç saniye düşün. Doğru cevap: Ayna. Çünkü düzgün ve parlak yüzeyler düzgün yansıma oluşturabilir.',
    },
    {
      id: 'iy-scene-16b-soru-2',
      order: 17,
      title: 'Kontrol Sorusu 2',
      subtitle: 'Gelme açısı 35° ise yansıma açısı kaçtır?',
      learningObjective: 'Gelme açısı verilen ışının yansıma açısını yansıma kanunuyla hesaplamak.',
      curriculumOutcome: 'FB.6.4.2 — Öğrenmeyi değerlendirme',
      phase: 'degerlendirme',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#FFD166',
      backgroundGradient: LAB_BG,
      visualDescription:
        '35° gelme açılı ışın diyagramı. 3 saniye düşünme süresinin ardından yansıyan ışın ve 35° yansıma açısı yayı çizilir.',
      visualElements: [
        { id: 'q2-diagram', label: '35° gelme açılı ışın diyagramı', role: 'hero' },
        { id: 'q2-answer', label: '35° yansıma açısı doğrulaması', role: 'feedback' },
      ],
      animations: [
        { id: 'a16b-1', target: 'q2-diagram', type: 'reveal', startRatio: 0.02, endRatio: 0.5, description: '35° gelen ışın ve düşünme süresi.' },
        { id: 'a16b-2', target: 'q2-answer', type: 'travel', startRatio: 0.52, endRatio: 0.95, description: 'Yansıyan ışın 35° açıyla çizilir.' },
      ],
      onScreenTexts: [
        'Gelme açısı 35 derece olan bir ışının yansıma açısı kaç derecedir?',
        'Doğru cevap: 35°',
      ],
      narrationScript:
        'İkinci soru: Gelme açısı otuz beş derece olan bir ışının yansıma açısı kaç derecedir? Düşünelim. Doğru cevap: Otuz beş derece. Çünkü gelme açısı her zaman yansıma açısına eşittir.',
    },
    {
      id: 'iy-scene-16c-soru-3',
      order: 18,
      title: 'Kontrol Sorusu 3',
      subtitle: 'Doğru mu, yanlış mı?',
      learningObjective: 'Dağınık yansımada da yansıma kanunlarının geçerli olduğunu pekiştirmek.',
      curriculumOutcome: 'FB.6.4.1 & FB.6.4.2 — Öğrenmeyi değerlendirme',
      phase: 'degerlendirme',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Doğru / Yanlış sorusu ve yanında pürüzlü yüzey diyagramı. 3 saniye düşünme süresinin ardından Yanlış cevabı ve yerel normallerle i=r doğrulaması gösterilir.',
      visualElements: [
        { id: 'q3-statement', label: 'Doğru / Yanlış ifade kartı', role: 'hero' },
        { id: 'q3-normals', label: 'Yerel normallerle doğrulama', role: 'feedback' },
      ],
      animations: [
        { id: 'a16c-1', target: 'q3-statement', type: 'reveal', startRatio: 0.02, endRatio: 0.5, description: 'İfade ve düşünme süresi gösterilir.' },
        { id: 'a16c-2', target: 'q3-normals', type: 'draw', startRatio: 0.52, endRatio: 0.95, description: 'Yanlış cevabı ve yerel normaller gösterilir.' },
      ],
      onScreenTexts: [
        'Dağınık yansımada ışık ışınları yansıma kanunlarına uymaz. Doğru mu, yanlış mı?',
        'Doğru cevap: Yanlış',
      ],
      narrationScript:
        'Üçüncü soru: Dağınık yansımada ışık ışınları yansıma kanunlarına uymaz. Doğru mu, yanlış mı? Birkaç saniye düşün. Doğru cevap: Yanlış. Dağınık yansımada da her ışın kendi yerel normaline göre yansıma kanunlarına uyar.',
    },
    {
      id: 'iy-scene-17-kapanis',
      order: 19,
      title: 'Her Şey Pürüzsüz Olsaydı?',
      subtitle: 'Gözlemle, düşün, keşfet!',
      learningObjective:
        'Tüm yüzeylerin pürüzsüz olması durumunda günlük yaşamın nasıl etkileneceğini sorgulayarak öğrenmeyi hayata bağlamak.',
      curriculumOutcome: 'FB.6.4.1 & FB.6.4.2 — Kapanış düşünme etkinliği',
      phase: 'kapanis',
      durationSec: 24,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#25C7C9',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sol tarafta her yeri ayna gibi pürüzsüz bir çevre ve yalnızca tek yönde yansıyan ışınlar; sağ tarafta normal günlük yaşamda ışığı her yöne yansıtan nesneler. Altta Gözlemle, düşün, keşfet! kapanış şeridi.',
      visualElements: [
        { id: 'all-smooth-world', label: 'Tamamen pürüzsüz çevre karşılaştırması', role: 'comparison' },
        { id: 'normal-diffuse-world', label: 'Günlük yaşam ortamı', role: 'comparison' },
        { id: 'closing-motto', label: 'Gözlemle, düşün, keşfet!', role: 'annotation' },
      ],
      animations: [
        { id: 'a17-1', target: 'all-smooth-world', type: 'compare', startRatio: 0.08, endRatio: 0.72, description: 'Pürüzsüz ve normal çevre karşılaştırılır.' },
        { id: 'a17-2', target: 'closing-motto', type: 'reveal', startRatio: 0.7, endRatio: 0.96, description: 'Gözlemle, düşün, keşfet! kapanış mesajı belirir.' },
      ],
      onScreenTexts: ['Gözlemle, düşün, keşfet!'],
      narrationScript:
        'Son bir soru: Çevremizdeki bütün maddeler pürüzsüz olsaydı ve yalnızca düzgün yansıma gerçekleşseydi günlük yaşamımız nasıl değişirdi? Çevremizdeki cisimleri görmek, renkleri ve ayrıntıları algılamak nasıl etkilenirdi? Bu soruyu düşün. Çünkü fen bilimlerinde öğrenmek yalnızca cevapları bilmek değil, doğru soruları sorabilmektir.',
    },
  ],
};
