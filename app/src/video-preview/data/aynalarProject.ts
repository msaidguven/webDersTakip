import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';
const BADGE_LABEL = '6. Sınıf · Fen Bilimleri';

export const aynalarProject: PreviewLessonProject = {
  id: 'preview-aynalar',
  slug: 'aynalar',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Işığın Yansıması ve Renkler',
  topicTitle: 'Aynalar',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/fen-bilimleri/isigin-yansimasi-ve-renkler/aynalar',
  outcomes: [
    'FB.6.4.3.a — Ayna çeşitlerinin niteliklerini deneyerek tanımlar.',
    'FB.6.4.3.b — Ayna çeşitlerini kullanarak özelliklerine yönelik veri toplar ve kaydeder.',
    'FB.6.4.3.c — Günlük yaşamdaki aynaları düz, çukur ve tümsek ayna olarak özelliklerine göre yorumlar ve değerlendirir.',
  ],
  chapters: [
    {
      id: 'ch-giris',
      title: 'Giriş ve Ayna Kavramı',
      sceneIds: ['scene-00-giris-ve-hedefler', 'ay-scene-01-uc-ayna', 'ay-scene-02-ayna-nedir'],
    },
    {
      id: 'ch-duz',
      title: 'Düz Aynalar',
      sceneIds: [
        'ay-scene-03-duz-ayna',
        'ay-scene-04-boy-uzaklik',
        'ay-scene-05-sag-sol-simetri',
        'ay-scene-06-ambulans',
      ],
    },
    {
      id: 'ch-tumsek',
      title: 'Tümsek Aynalar',
      sceneIds: [
        'ay-scene-07-tumsek-ayna',
        'ay-scene-08-tumsek-isik',
        'ay-scene-09-tumsek-kucuk',
        'ay-scene-10-tumsek-kullanim',
        'ay-scene-11-kasik-deneyi',
      ],
    },
    {
      id: 'ch-cukur',
      title: 'Çukur Aynalar',
      sceneIds: [
        'ay-scene-12-cukur-ayna',
        'ay-scene-13-cukur-isik',
        'ay-scene-14-cukur-konum',
        'ay-scene-15-cukur-durumlar',
        'ay-scene-16-cukur-kullanim',
      ],
    },
    {
      id: 'ch-degerlendirme',
      title: 'Karşılaştırma ve Değerlendirme',
      sceneIds: [
        'ay-scene-17-karsilastirma',
        'ay-scene-18-dusun-yorumla',
        'ay-scene-19-bilgi-kontrolu',
        'ay-scene-20-ozet-kapanis',
      ],
    },
  ],
  scenes: [
    {
      id: 'scene-00-giris-ve-hedefler',
      order: 0,
      title: 'Aynalar',
      subtitle: 'Görüntüler neden farklı oluşur?',
      learningObjective:
        'Dersin başlığını, MEB öğrenme hedeflerini ve ayna çeşitlerini keşfetmeye hangi soruyla başlayacağımızı görmek.',
      curriculumOutcome: 'FB.6.4.3 — Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme',
      phase: 'giris',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Ders başlığı, üç temel öğrenme hedefi kartı ve başlangıç sorusunu gösteren yol haritası.',
      visualElements: [
        { id: 'lesson-title', label: 'Aynalar ders başlığı', role: 'hero' },
        { id: 'learning-goals', label: 'Üç öğrenme hedefi', role: 'concept' },
        { id: 'start-roadmap', label: 'Başlangıç adımı', role: 'annotation' },
      ],
      animations: [
        { id: 'a0-1', target: 'lesson-title', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Başlık görünür.' },
        { id: 'a0-2', target: 'learning-goals', type: 'slide-in', startRatio: 0.25, endRatio: 0.72, description: 'Hedefler belirir.' },
        { id: 'a0-3', target: 'start-roadmap', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Başlangıç adımı vurgulanır.' },
      ],
      onScreenTexts: ['Aynalar', 'Bu Derste Neler Öğreneceğiz?', 'Nereden Başlıyoruz?'],
      narrationScript:
        'Bir aynada kendini normal görüyorsun, diğerinde küçücük, bir başkasında ise kocaman! Peki aynalar bunu nasıl yapıyor? Bu derste düz, tümsek ve çukur aynaların yapılarını, ışığı nasıl yansıttıklarını ve günlük hayatta nerelerde kullanıldıklarını birlikte keşfedeceğiz.',
    },
    {
      id: 'ay-scene-01-uc-ayna',
      order: 1,
      title: 'Üç Ayna, Üç Farklı Görüntü',
      subtitle: 'Aynalar neden farklı gösterir?',
      learningObjective: 'Farklı aynaların aynı kişide farklı büyüklükte görüntü oluşturduğunu fark edip merak duymak.',
      curriculumOutcome: 'FB.6.4.3.a — Gözlem ve merak uyandırma',
      phase: 'merak-uyandirma',
      durationSec: 12,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Okul koridorunda ilerleyen öğrenci karşısında üç farklı ayna görür. İlkinde normal boy, ikincisinde küçük, üçüncüsünde büyük görüntü oluşur.',
      visualElements: [
        { id: 'corridor-mirrors', label: 'Üç farklı ayna', role: 'hero' },
        { id: 'student-walk', label: 'İlerleyen öğrenci', role: 'hero' },
      ],
      animations: [
        { id: 'a1-1', target: 'student-walk', type: 'travel', startRatio: 0, endRatio: 0.8, description: 'Öğrenci üç aynanın önünden geçer.' },
        { id: 'a1-2', target: 'corridor-mirrors', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.95, description: 'Görüntüler boyut değiştirir.' },
      ],
      onScreenTexts: ['Aynalar neden farklı gösterir?', 'AYNALAR — Görüntüler neden farklı oluşur?'],
      narrationScript:
        'Bir aynada kendini normal görüyorsun, diğerinde küçücük, bir başkasında ise kocaman! Peki aynalar bunu nasıl yapıyor? Bugün bu gizemi birlikte çözeceğiz.',
    },
    {
      id: 'ay-scene-02-ayna-nedir',
      order: 2,
      title: 'Ayna Nedir?',
      subtitle: 'Ayna = Işığı yansıtan yüzey',
      learningObjective:
        'Aynanın üzerine düşen ışığın büyük kısmını yansıtarak görüntü oluşturduğunu ve yüzey şeklinin görüntüyü belirlediğini kavramak.',
      curriculumOutcome: 'FB.6.4.3.a — Ayna kavramı ve yüzey şekli',
      phase: 'kavram-ogretimi',
      durationSec: 13,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Işık kaynağından çıkan ışınlar cisme ve aynaya çarpar, yansıyarak gözlemcinin gözüne ulaşır.',
      visualElements: [
        { id: 'light-source', label: 'Işık kaynağı', role: 'input' },
        { id: 'mirror-surface', label: 'Yansıtıcı yüzey', role: 'hero' },
        { id: 'observer-eye', label: 'Gözlemci', role: 'output' },
      ],
      animations: [
        { id: 'a2-1', target: 'light-source', type: 'travel', startRatio: 0.05, endRatio: 0.6, description: 'Işık ışınları cisme ve aynaya gider.' },
        { id: 'a2-2', target: 'observer-eye', type: 'travel', startRatio: 0.45, endRatio: 0.9, description: 'Yansıyan ışınlar göze ulaşır.' },
      ],
      onScreenTexts: ['Ayna = Işığı yansıtan yüzey'],
      narrationScript:
        'Ayna, üzerine düşen ışığın büyük kısmını yansıtarak cisimlerin görüntüsünü oluşturan araçtır. Aynaların nasıl göründüğünü belirleyen en önemli özelliklerden biri, yansıtıcı yüzeylerinin şeklidir.',
    },
    {
      id: 'ay-scene-03-duz-ayna',
      order: 3,
      title: 'Düz Ayna Nasıldır?',
      subtitle: 'Düzlem ayna',
      learningObjective: 'Yansıtıcı yüzeyi düz olan aynalara düzlem ayna dendiğini ve simetrik görüntü oluşturduğunu tanımak.',
      curriculumOutcome: 'FB.6.4.3.a — Düz aynanın fiziksel nitelikleri',
      phase: 'kavram-ogretimi',
      durationSec: 13,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dikey düz yansıtıcı yüzeyin önünde duran öğrenci ve aynanın arkasında hareketini birebir izleyen simetrik görüntüsü.',
      visualElements: [
        { id: 'plane-mirror', label: 'Düz ayna kesiti', role: 'hero' },
        { id: 'student-motion', label: 'Öğrenci ve görüntüsü', role: 'comparison' },
      ],
      animations: [
        { id: 'a3-1', target: 'plane-mirror', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Düz yüzey vurgulanır.' },
        { id: 'a3-2', target: 'student-motion', type: 'move', startRatio: 0.3, endRatio: 0.95, description: 'Öğrenci ve görüntüsü birlikte hareket eder.' },
      ],
      onScreenTexts: ['Düzlem ayna'],
      narrationScript:
        'Yansıtıcı yüzeyi düz olan aynalara düzlem ayna denir. Evlerimizde ve okullarda kullandığımız birçok ayna bu türdendir.',
    },
    {
      id: 'ay-scene-04-boy-uzaklik',
      order: 4,
      title: 'Düz Aynada Boy ve Uzaklık',
      subtitle: 'Eşit boy ve eşit uzaklık kanıtı',
      learningObjective:
        'Düz aynada görüntünün düz, cismin boyuyla eşit ve cisim ile görüntü uzaklıklarının eşit olduğunu ölçüm çizgileriyle doğrulamak.',
      curriculumOutcome: 'FB.6.4.3.b — Düz aynada veri toplama ve ölçme',
      phase: 'uygulamali-karsilastirma',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Cisim ile görüntünün boyları ve aynaya uzaklıkları hareketli ölçüm çizgileriyle karşılaştırılır; cisim yaklaştıkça görüntü de aynı miktarda yaklaşır.',
      visualElements: [
        { id: 'height-bars', label: 'Boy ölçüm çizgileri', role: 'diagram' },
        { id: 'distance-bars', label: 'Uzaklık ölçüm çizgileri', role: 'diagram' },
      ],
      animations: [
        { id: 'a4-1', target: 'height-bars', type: 'draw', startRatio: 0.1, endRatio: 0.45, description: 'Boy eşitliği ölçülür.' },
        { id: 'a4-2', target: 'distance-bars', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'Cisim ve görüntü eşit miktarda yaklaşır.' },
      ],
      onScreenTexts: ['Görüntü düz', 'Boylar eşit', 'Uzaklıklar eşit'],
      narrationScript:
        'Düz aynada görüntü her zaman düzdür ve cismin boyuyla aynıdır. Üstelik cisim aynaya ne kadar uzaktaysa görüntüsü de aynanın arkasında o kadar uzakta oluşur. Cisim aynaya yaklaştığında görüntüsü de aynı miktarda yaklaşır.',
    },
    {
      id: 'ay-scene-05-sag-sol-simetri',
      order: 5,
      title: 'Düz Aynada Sağ ve Sol Simetrisi',
      subtitle: 'Görüntü baş aşağı dönmez',
      learningObjective:
        'Düz aynada görüntünün ters (baş aşağı) değil, sağ-sol simetrik olduğunu el kaldırma deneyiyle kavramak.',
      curriculumOutcome: 'FB.6.4.3.a — Simetri deneyi ve yanılgı giderme',
      phase: 'yanilgi-giderme',
      durationSec: 17,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sağ elinde renkli bileklik olan öğrenci sağ elini kaldırır; görüntüdeki kişi karşı taraftaki sol elini kaldırmış gibi görünür.',
      visualElements: [
        { id: 'hand-raise', label: 'Sağ elini kaldıran öğrenci', role: 'hero' },
        { id: 'mirror-symmetry', label: 'Simetrik görüntü', role: 'comparison' },
      ],
      animations: [
        { id: 'a5-1', target: 'hand-raise', type: 'transform', startRatio: 0.15, endRatio: 0.65, description: 'Sağ el ve simetrik el birlikte kalkar.' },
        { id: 'a5-2', target: 'mirror-symmetry', type: 'highlight', startRatio: 0.6, endRatio: 0.95, description: 'Baş aşağı değildir vurgusu belirir.' },
      ],
      onScreenTexts: ['Sağ – sol simetrisi', 'Düz aynada görüntü baş aşağı değildir!'],
      narrationScript:
        'Düz aynada görüntü ters değildir; her zaman düzdür. Ancak sağ ve sol yönler simetrik olarak yer değiştirmiş gibi görünür. Sağ elini kaldırdığında görüntüdeki kişi sol elini kaldırmış gibi görünür. Unutma, düz aynada görüntü baş aşağı değildir!',
    },
    {
      id: 'ay-scene-06-ambulans',
      order: 6,
      title: 'Ambulans Yazısı Neden Ters?',
      subtitle: 'Günlük yaşamda simetri',
      learningObjective:
        'Ambulans ve itfaiye araçlarının önündeki yazıların dikiz aynasında doğru okunabilmesi için simetrik yazıldığını açıklamak.',
      curriculumOutcome: 'FB.6.4.3.c — Günlük yaşam örneği yorumlama',
      phase: 'uygulama',
      durationSec: 15,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Özgün tasarımlı ambulans ve itfaiye yazısı dikiz aynasında yansıyarak sürücünün doğru okuyabileceği hâle gelir.',
      visualElements: [
        { id: 'ambulance', label: 'Ambulans ön görünümü', role: 'hero' },
        { id: 'rearview-mirror', label: 'Dikiz aynasındaki yazı', role: 'output' },
      ],
      animations: [
        { id: 'a6-1', target: 'ambulance', type: 'move', startRatio: 0.05, endRatio: 0.55, description: 'Ambulans dikiz aynasına doğru ilerler.' },
        { id: 'a6-2', target: 'rearview-mirror', type: 'transform', startRatio: 0.45, endRatio: 0.92, description: 'Simetrik yazı aynada düz okunur.' },
      ],
      onScreenTexts: ['Neden ters yazılır?', 'Dikiz aynasında doğru okunur'],
      narrationScript:
        'Ambulans ve itfaiye araçlarının önündeki yazı bu nedenle ters yazılır. Böylece öndeki sürücüler dikiz aynalarına baktıklarında yazıyı daha kolay ve doğru okuyabilir.',
    },
    {
      id: 'ay-scene-07-tumsek-ayna',
      order: 7,
      title: 'Tümsek Ayna Nasıldır?',
      subtitle: 'Küresel aynaların dış yüzeyi',
      learningObjective:
        'Küresel aynaların çukur ve tümsek olarak ikiye ayrıldığını ve tümsek aynanın kürenin dış yüzeyi gibi bombeli olduğunu tanımak.',
      curriculumOutcome: 'FB.6.4.3.a — Küresel ayna sınıflandırması ve tümsek ayna şekli',
      phase: 'kavram-ogretimi',
      durationSec: 13,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Küresel modelden dışa bombeli kısım ayrıştırılarak tümsek ayna oluşturulur ve küresel ayna şeması gösterilir.',
      visualElements: [
        { id: 'sphere-model', label: 'Küresel model', role: 'hero' },
        { id: 'convex-cutout', label: 'Dışa bombeli yüzey', role: 'diagram' },
      ],
      animations: [
        { id: 'a7-1', target: 'sphere-model', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Küre ve dış yüzey vurgulanır.' },
        { id: 'a7-2', target: 'convex-cutout', type: 'move', startRatio: 0.4, endRatio: 0.95, description: 'Bombeli yay ayrışıp tümsek ayna olur.' },
      ],
      onScreenTexts: ['Tümsek ayna', 'Küresel Ayna = Çukur + Tümsek'],
      narrationScript:
        'Şimdi ikinci ayna türüne bakalım. Küresel aynalar çukur ve tümsek olarak ikiye ayrılır. Yansıtıcı yüzeyi bir kürenin dış yüzeyi gibi dışa bombeli olan aynalara tümsek ayna denir.',
    },
    {
      id: 'ay-scene-08-tumsek-isik',
      order: 8,
      title: 'Tümsek Ayna Işığı Nasıl Yansıtır?',
      subtitle: 'Işık dağılır',
      learningObjective:
        'Tümsek aynaya paralel gelen ışık ışınlarının yansıdıktan sonra birbirinden uzaklaşarak dağıldığını gözlemlemek.',
      curriculumOutcome: 'FB.6.4.3.b — Tümsek aynada ışın yolu gözlemi',
      phase: 'kavram-ogretimi',
      durationSec: 15,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç paralel sarı ışık ışını tümsek aynaya çarpar ve gerçek yansıma yasasına uygun biçimde birbirinden uzaklaşarak dağılır; kesikli sanal uzantılar arkada kesişir.',
      visualElements: [
        { id: 'parallel-rays', label: 'Paralel gelen ışınlar', role: 'input' },
        { id: 'diverging-rays', label: 'Dağılan yansıyan ışınlar', role: 'effect' },
      ],
      animations: [
        { id: 'a8-1', target: 'parallel-rays', type: 'travel', startRatio: 0.05, endRatio: 0.45, description: 'Üç paralel ışın aynaya ulaşır.' },
        { id: 'a8-2', target: 'diverging-rays', type: 'travel', startRatio: 0.4, endRatio: 0.95, description: 'Işınlar dağılır ve sanal uzantılar arkada görünür.' },
      ],
      onScreenTexts: ['Işık dağılır', 'Geniş görüş alanı sağlar'],
      narrationScript:
        'Tümsek aynaya gelen ışık ışınları yansıdıktan sonra birbirinden uzaklaşır. Yani ışığı dağıtır. Bu özellik, aynanın daha geniş bir alanı göstermesini sağlar.',
    },
    {
      id: 'ay-scene-09-tumsek-kucuk',
      order: 9,
      title: 'Tümsek Ayna Neden Küçük Gösterir?',
      subtitle: 'Her zaman düz ve küçük',
      learningObjective:
        'Cismin tümsek aynaya uzaklığı değişse de görüntünün her zaman düz ve cisimden küçük kaldığını kavramak.',
      curriculumOutcome: 'FB.6.4.3.b — Görüntü boyutu ve yönü verisi',
      phase: 'uygulamali-karsilastirma',
      durationSec: 14,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Öğrenci tümsek aynaya yaklaşır ve uzaklaşır; arkadaki görüntü daima düz ve öğrenciden küçük kalır.',
      visualElements: [
        { id: 'moving-student', label: 'Hareket eden öğrenci', role: 'hero' },
        { id: 'small-image', label: 'Küçük ve düz görüntü', role: 'output' },
      ],
      animations: [
        { id: 'a9-1', target: 'moving-student', type: 'travel', startRatio: 0.1, endRatio: 0.9, description: 'Öğrenci uzaklık değiştirir.' },
        { id: 'a9-2', target: 'small-image', type: 'compare', startRatio: 0.2, endRatio: 0.9, description: 'Görüntü düz ve küçük kalır.' },
      ],
      onScreenTexts: ['Her zaman düz ve küçük'],
      narrationScript:
        'Tümsek aynada oluşan görüntü her zaman düz ve cisimden küçüktür. Cisim aynaya yaklaşsa da uzaklaşsa da görüntü bu özelliğini korur.',
    },
    {
      id: 'ay-scene-10-tumsek-kullanim',
      order: 10,
      title: 'Tümsek Aynalar Nerede Kullanılır?',
      subtitle: 'Geniş görüş alanı',
      learningObjective:
        'Araç yan aynası, mağaza güvenlik aynası, keskin viraj aynası ve araç altı güvenlik kontrol aynasının neden tümsek ayna olduğunu açıklamak.',
      curriculumOutcome: 'FB.6.4.3.c — Tümsek ayna kullanım alanları',
      phase: 'uygulama',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dört günlük yaşam uygulaması net kartlarda ve animasyonlu görüş alanı konileriyle gösterilir.',
      visualElements: [
        { id: 'car-mirror', label: 'Araç yan aynası', role: 'example' },
        { id: 'store-mirror', label: 'Mağaza güvenlik aynası', role: 'example' },
        { id: 'road-mirror', label: 'Keskin viraj aynası', role: 'example' },
        { id: 'under-car-mirror', label: 'Araç altı kontrol aynası', role: 'example' },
      ],
      animations: [
        { id: 'a10-1', target: 'car-mirror', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Yan ayna görüş alanı çizilir.' },
        { id: 'a10-2', target: 'store-mirror', type: 'reveal', startRatio: 0.25, endRatio: 0.55, description: 'Mağaza rafları geniş görünür.' },
        { id: 'a10-3', target: 'road-mirror', type: 'reveal', startRatio: 0.5, endRatio: 0.8, description: 'Virajdaki araç görünür.' },
        { id: 'a10-4', target: 'under-car-mirror', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Araç altı kontrol aynası vurgulanır.' },
      ],
      onScreenTexts: ['Geniş görüş alanı', 'Yan ayna • Mağaza • Viraj • Araç altı'],
      narrationScript:
        'İşte bu yüzden tümsek aynalar araçların yan aynalarında, mağazalarda, keskin virajlarda ve araç altı güvenlik kontrol aynalarında kullanılır. Çünkü sürücülere ve gözlemcilere daha geniş bir alanı görme imkânı sağlar.',
    },
    {
      id: 'ay-scene-11-kasik-deneyi',
      order: 11,
      title: 'Kaşık Deneyi',
      subtitle: 'Kaşığın dış yüzeyi',
      learningObjective:
        'Evde kolayca yapılabilecek metal kaşık deneyiyle dış yüzeyin tümsek ayna gibi düz ve küçük görüntü verdiğini keşfetmek.',
      curriculumOutcome: 'FB.6.4.3.a — Günlük nesneyle deney',
      phase: 'uygulama',
      durationSec: 13,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Metal yemek kaşığının parlak dış yüzeyine bakan öğrencinin küçük ve düz görüntüsü belirir.',
      visualElements: [
        { id: 'metal-spoon', label: 'Metal kaşığın dış yüzeyi', role: 'hero' },
        { id: 'spoon-reflection', label: 'Küçük ve düz görüntü', role: 'output' },
      ],
      animations: [
        { id: 'a11-1', target: 'metal-spoon', type: 'camera-zoom', startRatio: 0, endRatio: 0.55, description: 'Kaşığın dış yüzeyi yaklaşır.' },
        { id: 'a11-2', target: 'spoon-reflection', type: 'reveal', startRatio: 0.4, endRatio: 0.95, description: 'Küçük ve düz görüntü belirir.' },
      ],
      onScreenTexts: ['Kaşığın dış yüzeyi', 'Düz ve küçük görüntü'],
      narrationScript:
        'Şimdi basit bir deney yapalım. Metal bir kaşığın dış yüzeyine bak. Görüntünün düz ama normalden küçük olduğunu fark edebilirsin. Çünkü kaşığın dış yüzeyi tümsek ayna gibi davranır.',
    },
    {
      id: 'ay-scene-12-cukur-ayna',
      order: 12,
      title: 'Çukur Ayna Nasıldır?',
      subtitle: 'Küresel aynaların iç yüzeyi',
      learningObjective:
        'Çukur aynanın küresel aynaların bir çeşidi olduğunu ve yansıtıcı yüzeyinin kürenin iç yüzeyi gibi çukur olduğunu tanımak.',
      curriculumOutcome: 'FB.6.4.3.a — Çukur aynanın fiziksel yapısı',
      phase: 'kavram-ogretimi',
      durationSec: 13,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#9333EA',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Küresel modelden iç yüzeyi yansıtıcı olan kavisli bölüm ayrıştırılarak çukur ayna modeli oluşturulur.',
      visualElements: [
        { id: 'concave-sphere', label: 'Küresel model', role: 'hero' },
        { id: 'concave-cutout', label: 'İçe çukur yüzey', role: 'diagram' },
      ],
      animations: [
        { id: 'a12-1', target: 'concave-sphere', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Kürenin iç yüzeyi vurgulanır.' },
        { id: 'a12-2', target: 'concave-cutout', type: 'move', startRatio: 0.4, endRatio: 0.95, description: 'İçe kavisli çukur ayna ayrışır.' },
      ],
      onScreenTexts: ['Çukur ayna', 'Kürenin iç yüzeyi gibi'],
      narrationScript:
        'Üçüncü ayna çeşidimiz çukur aynadır. Yansıtıcı yüzeyi bir kürenin iç yüzeyi gibi çukur olan aynalara çukur ayna denir.',
    },
    {
      id: 'ay-scene-13-cukur-isik',
      order: 13,
      title: 'Çukur Ayna Işığı Nasıl Yansıtır?',
      subtitle: 'Işık toplanır · Odak noktası',
      learningObjective:
        'Çukur aynaya paralel gelen ışınların yansıdıktan sonra odak noktası adı verilen tek noktada toplandığını gözlemlemek.',
      curriculumOutcome: 'FB.6.4.3.b — Çukur aynada odaklama gözlemi',
      phase: 'kavram-ogretimi',
      durationSec: 16,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#9333EA',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç paralel ışık ışını çukur aynadan yansıyarak fiziksel olarak doğru biçimde odak noktasında (F) toplanır.',
      visualElements: [
        { id: 'incoming-parallel', label: 'Paralel gelen ışınlar', role: 'input' },
        { id: 'focal-point', label: 'Odak noktası (F)', role: 'effect' },
      ],
      animations: [
        { id: 'a13-1', target: 'incoming-parallel', type: 'travel', startRatio: 0.05, endRatio: 0.48, description: 'Paralel ışınlar aynaya ilerler.' },
        { id: 'a13-2', target: 'focal-point', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'Işınlar odak noktasında toplanır.' },
      ],
      onScreenTexts: ['Işık toplanır', 'Odak noktası (F)'],
      narrationScript:
        'Çukur ayna ise paralel gelen ışık ışınlarını yansıttıktan sonra bir noktada toplar. Işınların toplandığı bu noktaya odak noktası denir. Bu nedenle çukur aynalar ışığı toplama özelliğine sahiptir.',
    },
    {
      id: 'ay-scene-14-cukur-konum',
      order: 14,
      title: 'Çukur Aynada Görüntü Neden Değişir?',
      subtitle: 'Cismin konumuna bağlıdır',
      learningObjective:
        'Çukur aynada görüntünün her zaman büyük olmadığını; cismin aynaya uzaklığına bağlı olarak düz/büyük veya ters oluşabileceğini kavramak.',
      curriculumOutcome: 'FB.6.4.3.b — Konuma bağlı görüntü değişimi',
      phase: 'kavram-ogretimi',
      durationSec: 16,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#9333EA',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Cismin çukur aynadan uzaklaşmasıyla görüntünün düz ve büyük hâlden ters hâle dönüşümü animasyonla gösterilir.',
      visualElements: [
        { id: 'movable-object', label: 'Hareketli cisim', role: 'hero' },
        { id: 'changing-image', label: 'Değişen görüntü', role: 'output' },
      ],
      animations: [
        { id: 'a14-1', target: 'movable-object', type: 'travel', startRatio: 0.1, endRatio: 0.9, description: 'Cisim yakından uzağa hareket eder.' },
        { id: 'a14-2', target: 'changing-image', type: 'transform', startRatio: 0.45, endRatio: 0.95, description: 'Görüntü düz-büyükten terse döner.' },
      ],
      onScreenTexts: ['Cismin konumuna bağlıdır'],
      narrationScript:
        'Çukur aynalarda görüntü diğer aynalardan farklıdır. Çünkü görüntünün nasıl oluşacağı cismin aynaya olan uzaklığına bağlıdır. Cisim aynaya yakınken görüntü düz ve büyük olabilir. Uzaklaştığında ise görüntü ters dönebilir.',
    },
    {
      id: 'ay-scene-15-cukur-durumlar',
      order: 15,
      title: 'Çukur Aynada Farklı Görüntüler',
      subtitle: 'Konuma göre dört farklı sonuç',
      learningObjective:
        'Çukur aynada cismin konumuna bağlı olarak sırayla düz ve büyük, ters ve büyük, ters ve eşit boyda, ters ve küçük görüntüler oluştuğunu ayırt etmek.',
      curriculumOutcome: 'FB.6.4.3.b — Dört konumun tek tek karşılaştırılması',
      phase: 'uygulamali-karsilastirma',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#9333EA',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dört ayrı cisim konumu aynı anda yığılmadan, sırayla ışın çizimleriyle tek tek gösterilir.',
      visualElements: [
        { id: 'case-stage', label: 'Sıralı çukur ayna görüntü aşamaları', role: 'diagram' },
      ],
      animations: [
        { id: 'a15-1', target: 'case-stage', type: 'transform', startRatio: 0, endRatio: 0.25, description: 'Düz ve büyük.' },
        { id: 'a15-2', target: 'case-stage', type: 'transform', startRatio: 0.25, endRatio: 0.5, description: 'Ters ve büyük.' },
        { id: 'a15-3', target: 'case-stage', type: 'transform', startRatio: 0.5, endRatio: 0.75, description: 'Ters ve eşit boyda.' },
        { id: 'a15-4', target: 'case-stage', type: 'transform', startRatio: 0.75, endRatio: 1, description: 'Ters ve küçük.' },
      ],
      onScreenTexts: ['Düz ve büyük', 'Ters ve büyük', 'Ters ve eşit boyda', 'Ters ve küçük'],
      narrationScript:
        'Çukur aynada görüntü düz ve büyük olabilir. Ancak cisim aynadan uzaklaştığında görüntü ters ve büyük oluşabilir. Biraz daha uzaklaştığında ters ve eşit boyda, çok uzaklaştığında ise ters ve küçük görüntü elde edilir.',
    },
    {
      id: 'ay-scene-16-cukur-kullanim',
      order: 16,
      title: 'Çukur Aynalar Nerede Kullanılır?',
      subtitle: 'Günlük yaşam ve teknoloji',
      learningObjective:
        'Dişçi aynası, makyaj aynası, teleskop ve güneş fırınının çukur ayna kullandığını gerekçesiyle açıklamak.',
      curriculumOutcome: 'FB.6.4.3.c — Çukur ayna kullanım alanları',
      phase: 'uygulama',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#9333EA',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dişçi aynası, makyaj aynası, teleskop ve güneş fırını animasyonlarıyla büyütme ve ışık toplama işlevleri gösterilir.',
      visualElements: [
        { id: 'dentist-mirror', label: 'Dişçi aynası', role: 'example' },
        { id: 'makeup-mirror', label: 'Makyaj aynası', role: 'example' },
        { id: 'telescope', label: 'Teleskop', role: 'example' },
        { id: 'solar-furnace', label: 'Güneş fırını', role: 'example' },
      ],
      animations: [
        { id: 'a16-1', target: 'dentist-mirror', type: 'reveal', startRatio: 0, endRatio: 0.25, description: 'Diş görüntüsü büyür.' },
        { id: 'a16-2', target: 'makeup-mirror', type: 'reveal', startRatio: 0.25, endRatio: 0.5, description: 'Yüz ayrıntısı büyür.' },
        { id: 'a16-3', target: 'telescope', type: 'reveal', startRatio: 0.5, endRatio: 0.75, description: 'Işık aynada odaklanır.' },
        { id: 'a16-4', target: 'solar-furnace', type: 'travel', startRatio: 0.75, endRatio: 1, description: 'Güneş ışınları odak noktasında toplanır.' },
      ],
      onScreenTexts: ['Çukur aynanın kullanım alanları', 'Dişçi • Makyaj • Teleskop • Güneş fırını'],
      narrationScript:
        'Çukur aynalar dişçi ve makyaj aynalarında daha büyük görüntü elde etmek için kullanılır. Teleskoplarda ışığı toplamak için de çukur aynalardan yararlanılır. Güneş fırınlarında ise Güneş ışınlarının bir noktada toplanması sağlanır.',
    },
    {
      id: 'ay-scene-17-karsilastirma',
      order: 17,
      title: 'Üç Ayna Arasında Bilimsel Karşılaştırma',
      subtitle: 'Yüzey · Işık · Görüntü',
      learningObjective:
        'Düz, tümsek ve çukur aynaları yüzey şekli, ışığı yansıtma biçimi ve görüntü özellikleri açısından karşılaştırmak.',
      curriculumOutcome: 'FB.6.4.3.b & FB.6.4.3.c — Verileri tablo ve modelle özetleme',
      phase: 'karsilastirma',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç ayna türü yan yana sabit net kartlarda bulunur; her birinin yüzeyi, ışın hareketi ve görüntü özelliği özetlenir.',
      visualElements: [
        { id: 'compare-plane', label: 'Düz ayna kartı', role: 'comparison' },
        { id: 'compare-convex', label: 'Tümsek ayna kartı', role: 'comparison' },
        { id: 'compare-concave', label: 'Çukur ayna kartı', role: 'comparison' },
      ],
      animations: [
        { id: 'a17-1', target: 'compare-plane', type: 'travel', startRatio: 0.1, endRatio: 0.4, description: 'Düz ayna ışınları oynar.' },
        { id: 'a17-2', target: 'compare-convex', type: 'travel', startRatio: 0.35, endRatio: 0.68, description: 'Tümsek ayna ışınları dağılır.' },
        { id: 'a17-3', target: 'compare-concave', type: 'travel', startRatio: 0.62, endRatio: 0.95, description: 'Çukur ayna ışınları toplanır.' },
      ],
      onScreenTexts: ['Düz: Eşit ve düz', 'Tümsek: Küçük ve düz', 'Çukur: Konuma bağlı'],
      narrationScript:
        'Üç ayna türünü artık birbirinden ayırt edebiliriz. Düz ayna eşit boyda ve düz görüntü oluşturur. Tümsek ayna ışığı dağıtır ve daima küçük, düz görüntü verir. Çukur ayna ise ışığı toplar ve cismin konumuna göre farklı görüntüler oluşturur.',
    },
    {
      id: 'ay-scene-18-dusun-yorumla',
      order: 18,
      title: 'Düşün ve Yorumla',
      subtitle: 'Görüş alanı karşılaştırması',
      learningObjective:
        'Araç yan aynalarında düz ayna yerine tümsek ayna kullanılmasının trafik güvenliğine katkısını görüş alanı farkıyla gerekçelendirmek.',
      curriculumOutcome: 'FB.6.4.3.c — Bilimsel çıkarım ve değerlendirme',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#EA580C',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Aynı araçta tümsek yan ayna ile düz yan aynanın görüş açıları yan yana karşılaştırılır.',
      visualElements: [
        { id: 'fov-convex', label: 'Tümsek ayna geniş görüş alanı', role: 'comparison' },
        { id: 'fov-plane', label: 'Düz ayna dar görüş alanı', role: 'comparison' },
      ],
      animations: [
        { id: 'a18-1', target: 'fov-convex', type: 'draw', startRatio: 0.1, endRatio: 0.5, description: 'Görüş alanları çizilir.' },
        { id: 'a18-2', target: 'fov-plane', type: 'highlight', startRatio: 0.6, endRatio: 0.95, description: 'Cevap düşünme süresi sonrası açıklanır.' },
      ],
      onScreenTexts: ['Sürücüler yan aynalarında düz ayna kullansaydı ne olurdu?'],
      narrationSegments: [
        {
          text: 'Şimdi sen düşün! Sürücüler araç yan aynalarında tümsek ayna yerine düz ayna kullansaydı trafikte ne gibi zorluklar yaşanabilirdi? Birkaç saniye düşün.',
          pauseAfterSec: 3.5,
        },
        {
          text: 'Tümsek aynalar görüntüleri küçültse de daha geniş bir alanı gösterir. Düz ayna kullanılsaydı sürücüler daha dar bir alanı görebilir, çevredeki araçları ve diğer nesneleri fark etmekte zorlanabilirdi.',
        },
      ],
      narrationScript:
        'Şimdi sen düşün! Sürücüler araç yan aynalarında tümsek ayna yerine düz ayna kullansaydı trafikte ne gibi zorluklar yaşanabilirdi? Birkaç saniye düşün. Tümsek aynalar görüntüleri küçültse de daha geniş bir alanı gösterir. Düz ayna kullanılsaydı sürücüler daha dar bir alanı görebilir, çevredeki araçları ve diğer nesneleri fark etmekte zorlanabilirdi.',
    },
    {
      id: 'ay-scene-19-bilgi-kontrolu',
      order: 19,
      title: 'Kısa Bilgi Kontrolü',
      subtitle: 'Üç soruda öğrendiklerini dene',
      learningObjective:
        'Üç ayna türünün temel özelliklerini ve kullanım amaçlarını üç kısa soru üzerinden pekiştirmek.',
      curriculumOutcome: 'FB.6.4.3 — Ölçme ve değerlendirme',
      phase: 'degerlendirme',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç çoktan seçmeli soru sırayla gelir; düşünme boşluğunun ardından doğru seçenek ve kısa bilimsel gerekçe görünür.',
      visualElements: [
        { id: 'quiz-card', label: 'Bilgi kontrolü soru kartı', role: 'hero' },
      ],
      animations: [
        { id: 'a19-1', target: 'quiz-card', type: 'reveal', startRatio: 0, endRatio: 0.34, description: '1. soru ve cevap.' },
        { id: 'a19-2', target: 'quiz-card', type: 'reveal', startRatio: 0.34, endRatio: 0.67, description: '2. soru ve cevap.' },
        { id: 'a19-3', target: 'quiz-card', type: 'reveal', startRatio: 0.67, endRatio: 1, description: '3. soru ve cevap.' },
      ],
      onScreenTexts: ['Kısa Bilgi Kontrolü'],
      narrationSegments: [
        {
          text: 'İlk sorumuz: Bir aynada görüntü her zaman düz ve cismin boyuyla eşitse bu hangi aynadır? A çukur, B düz, C tümsek.',
          pauseAfterSec: 2,
        },
        {
          text: 'Doğru cevap B, düz ayna! Çünkü düz aynada görüntü her zaman düz ve eşit boydadır.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'İkinci soru: Mağazalarda daha geniş alanı görebilmek için hangi ayna kullanılır? A tümsek, B düz, C çukur.',
          pauseAfterSec: 2,
        },
        {
          text: 'Doğru cevap A, tümsek ayna! Çünkü ışığı dağıtır ve geniş görüş alanı sağlar.',
          pauseAfterSec: 0.8,
        },
        {
          text: 'Son soru: Güneş ışınlarını bir noktada toplamak için hangi ayna kullanılır? A düz, B tümsek, C çukur.',
          pauseAfterSec: 2,
        },
        {
          text: 'Doğru cevap C, çukur ayna! Çünkü paralel gelen ışınları odak noktasında toplar.',
        },
      ],
      narrationScript:
        'İlk sorumuz: Bir aynada görüntü her zaman düz ve cismin boyuyla eşitse bu hangi aynadır? A çukur, B düz, C tümsek. Doğru cevap B, düz ayna! Çünkü düz aynada görüntü her zaman düz ve eşit boydadır. İkinci soru: Mağazalarda daha geniş alanı görebilmek için hangi ayna kullanılır? A tümsek, B düz, C çukur. Doğru cevap A, tümsek ayna! Çünkü ışığı dağıtır ve geniş görüş alanı sağlar. Son soru: Güneş ışınlarını bir noktada toplamak için hangi ayna kullanılır? A düz, B tümsek, C çukur. Doğru cevap C, çukur ayna! Çünkü paralel gelen ışınları odak noktasında toplar.',
    },
    {
      id: 'ay-scene-20-ozet-kapanis',
      order: 20,
      title: 'Konu Özeti ve Kapanış',
      subtitle: 'Aynanın şekli görüntüyü belirler',
      learningObjective:
        'Düz, tümsek ve çukur aynaların temel özelliklerini bütüncül olarak özetleyip dersi tamamlamak.',
      curriculumOutcome: 'FB.6.4.3 — Bütüncül özet',
      phase: 'konu-ozeti',
      durationSec: 17,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç ayna yan yana belirir; ışın ve görüntü davranışları özetlenir, ardından Ders Takip kapanış kartı açılır.',
      visualElements: [
        { id: 'summary-mirrors', label: 'Üç ayna özeti', role: 'hero' },
        { id: 'closing-brand', label: 'Ders Takip kapanış', role: 'output' },
      ],
      animations: [
        { id: 'a20-1', target: 'summary-mirrors', type: 'reveal', startRatio: 0, endRatio: 0.72, description: 'Üç ayna özeti görünür.' },
        { id: 'a20-2', target: 'closing-brand', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Ders Takip kapanış ekranı belirir.' },
      ],
      onScreenTexts: [
        'Düz: Eşit ve düz',
        'Tümsek: Küçük ve düz',
        'Çukur: Konuma bağlı',
        'DERS TAKİP — Öğren, keşfet, başar!',
      ],
      narrationScript:
        'Artık aynaların neden farklı görüntüler oluşturduğunu biliyorsun. Düz ayna eşit boyda görüntü oluşturur. Tümsek ayna geniş görüş alanı sağlar ve görüntüyü küçültür. Çukur ayna ise ışığı toplar ve cismin konumuna göre farklı görüntüler oluşturur. Unutma, aynanın şekli görüntünün nasıl oluşacağını belirler!',
    },
  ],
};
