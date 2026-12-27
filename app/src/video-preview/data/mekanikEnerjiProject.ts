import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '10. Sınıf • Fizik • 14. Hafta';
const OUTCOME_MAIN = 'FİZ.10.2.4 — Mekanik enerjiyi çözümleyebilme';
const OUTCOME_A = 'FİZ.10.2.4.a — Mekanik enerjiye ilişkin bileşenleri belirler.';
const OUTCOME_B =
  'FİZ.10.2.4.b — Mekanik enerjiyle ilgili bileşenler arasındaki matematiksel ilişkiyi belirler.';

export const mekanikEnerjiProject: PreviewLessonProject = {
  id: 'preview-mekanik-enerji',
  slug: 'mekanik-enerji',
  gradeLabel: '10. Sınıf',
  subjectLabel: 'Fizik',
  unitLabel: 'Enerji',
  topicTitle: 'Mekanik Enerji',
  sourceRoute: '/10-sinif/fizik/enerji/mekanik-enerji',
  outcomes: [OUTCOME_MAIN, OUTCOME_A, OUTCOME_B],
  chapters: [
    {
      id: 'ch-1-mekanik-ve-potansiyel',
      title: '1. Mekanik Enerji ve Potansiyel Enerji',
      subtitle: 'Mekanik enerjinin bileşenleri, yer çekimi ve esneklik potansiyel enerjisi',
      sceneIds: [
        'mechanical-energy-hook',
        'mechanical-energy-definition',
        'gravitational-potential-energy',
        'potential-energy-variables',
        'potential-energy-reference',
        'elastic-potential-energy',
        'spring-constant',
      ],
    },
    {
      id: 'ch-2-kinetik-ve-is-enerji',
      title: '2. Kinetik Enerji ve İş-Enerji İlkesi',
      subtitle: 'Kütle, hızın karesi, net iş ve emniyet kemeri uygulaması',
      sceneIds: [
        'kinetic-energy-definition',
        'kinetic-energy-mass',
        'kinetic-energy-velocity',
        'combined-energy-example',
        'work-kinetic-energy',
        'seatbelt-energy',
      ],
    },
    {
      id: 'ch-3-korunum-ve-donusumler',
      title: '3. Enerjinin Korunumu ve Dönüşümler',
      subtitle: 'Sürtünmesiz ve sürtünmeli sistemler, salıncak, Newton sarkacı ve rejeneratif frenleme',
      sceneIds: [
        'mechanical-energy-conservation',
        'swing-energy-conversion',
        'newton-cradle-energy',
        'friction-energy-loss',
        'total-energy-conservation',
        'regenerative-braking',
        'mechanical-energy-summary',
      ],
    },
    {
      id: 'ch-4-kontrol-ve-kapanis',
      title: '4. Çözümlü Kontrol Soruları ve Kapanış',
      subtitle: 'Adım adım pekiştirme soruları ve hız treni kapanış etkinliği',
      sceneIds: [
        'quiz-kinetic-energy',
        'quiz-potential-energy',
        'quiz-work-energy',
        'quiz-swing',
        'final-energy-challenge',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'mechanical-energy-hook',
      order: 0,
      title: 'Enerjinin Gizli Yolculuğu',
      subtitle: 'Enerji kaybolur mu, dönüşür mü?',
      learningObjective: 'Mekanik enerjinin hareket ve konumla ilişkisini sorgulatmak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'merak-uyandirma',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçekçi hız treni fotoğrafı ve eğimli ray simülasyonu; tren tepede yavaş ilerlerken aşağı indikçe hızlanır ve soru vurgusunda duraklar.',
      visualElements: [
        { id: 'roller-coaster-photo', label: 'Lunapark hız treni fotoğrafı', role: 'hero' },
        { id: 'track-sim', label: 'Ray profili ve hareketli vagon', role: 'process' },
      ],
      animations: [
        { id: 's01-1', target: 'track-sim', type: 'travel', startRatio: 0.1, endRatio: 0.72, description: 'Vagon rampanın tepesinden aşağı doğru hızlanır.' },
        { id: 's01-2', target: 'track-sim', type: 'highlight', startRatio: 0.75, endRatio: 0.98, description: 'Tam hız anında duraklar ve soru bandı açılır.' },
      ],
      onScreenTexts: ['Enerji kaybolur mu, dönüşür mü?'],
      narrationSegments: [
        { text: 'Bir hız treninin tepesinde olduğumuzu düşünelim.' },
        { text: 'Henüz çok hızlı hareket etmiyoruz.' },
        { text: 'Ama aşağı doğru inmeye başladığımızda hızımız giderek artıyor.' },
        { text: 'Peki bizi hızlandıran enerji nereden geliyor?' },
        { text: 'Daha da ilginci, bu enerji yol boyunca kayboluyor mu, yoksa biçim mi değiştiriyor?', pauseAfterSec: 2 },
      ],
      narrationScript:
        'Bir hız treninin tepesinde olduğumuzu düşünelim. Henüz çok hızlı hareket etmiyoruz. Ama aşağı doğru inmeye başladığımızda hızımız giderek artıyor. Peki bizi hızlandıran enerji nereden geliyor? Daha da ilginci, bu enerji yol boyunca kayboluyor mu, yoksa biçim mi değiştiriyor?',
    },

    // SAHNE 02
    {
      id: 'mechanical-energy-definition',
      order: 1,
      title: 'Mekanik Enerji',
      subtitle: 'Mekanik Enerji = Kinetik + Potansiyel',
      learningObjective: 'Mekanik enerjinin kinetik ve potansiyel enerjinin toplamı olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Havada hareket eden kürenin yerden yüksekliği ve hız vektörü gösterilir; iki enerji bileşeni birleşerek E_M = E_K + E_P formülünü oluşturur.',
      visualElements: [
        { id: 'flying-sphere', label: 'Havada ilerleyen küre', role: 'hero' },
        { id: 'energy-merge', label: 'Kinetik ve potansiyel enerji birleşimi', role: 'diagram' },
      ],
      animations: [
        { id: 's02-1', target: 'flying-sphere', type: 'move', startRatio: 0.1, endRatio: 0.6, description: 'Küre yüksekte yatay hareket eder.' },
        { id: 's02-2', target: 'energy-merge', type: 'transform', startRatio: 0.65, endRatio: 0.95, description: 'E_K ve E_P birleşerek E_M formülünü oluşturur.' },
      ],
      onScreenTexts: ['Mekanik Enerji = Kinetik + Potansiyel', 'E_M = E_K + E_P'],
      narrationSegments: [
        { text: 'Bir cismin yalnızca hareket etmesi değil, bulunduğu konum da enerji sahibi olmasını sağlar.' },
        { text: 'Örneğin havada ilerleyen bir top hem hareket ettiği için hem de yerden yüksekte bulunduğu için enerjiye sahiptir.' },
        { text: 'Bir sistemin kinetik ve potansiyel enerjilerinin toplamına mekanik enerji denir.' },
      ],
      narrationScript:
        'Bir cismin yalnızca hareket etmesi değil, bulunduğu konum da enerji sahibi olmasını sağlar. Örneğin havada ilerleyen bir top hem hareket ettiği için hem de yerden yüksekte bulunduğu için enerjiye sahiptir. Bir sistemin kinetik ve potansiyel enerjilerinin toplamına mekanik enerji denir.',
    },

    // SAHNE 03
    {
      id: 'gravitational-potential-energy',
      order: 2,
      title: 'Konumdan Kaynaklanan Enerji',
      subtitle: 'E_P = m · g · h',
      learningObjective: 'Potansiyel enerjinin konuma bağlı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Zemin seviyesi ile okulun ikinci katı penceresi arasındaki yükseklik farkı, yükselen cisim ve potansiyel enerji göstergesiyle anlatılır.',
      visualElements: [
        { id: 'height-tower', label: 'Zemin ve ikinci kat pencere modeli', role: 'hero' },
        { id: 'ep-gauge', label: 'Potansiyel enerji göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 's03-1', target: 'height-tower', type: 'move', startRatio: 0.1, endRatio: 0.5, description: 'Cisim zeminden ikinci kat seviyesine yükselir.' },
        { id: 's03-2', target: 'ep-gauge', type: 'draw', startRatio: 0.5, endRatio: 0.9, description: 'E_P göstergesi ve E_P = m·g·h formülü açılır.' },
      ],
      onScreenTexts: ['E_P = m · g · h'],
      narrationSegments: [
        { text: 'Bir cisim yerden ne kadar yüksekte bulunuyorsa, yer çekimi nedeniyle o kadar fazla potansiyel enerjiye sahip olabilir.' },
        { text: 'Bu enerji, cismin konumundan kaynaklanır.' },
        { text: 'Örneğin okulun ikinci katındaki bir pencerenin önünde bulunan top, zemin seviyesindeki aynı toptan daha büyük yer çekimi potansiyel enerjisine sahiptir.' },
      ],
      narrationScript:
        'Bir cisim yerden ne kadar yüksekte bulunuyorsa, yer çekimi nedeniyle o kadar fazla potansiyel enerjiye sahip olabilir. Bu enerji, cismin konumundan kaynaklanır. Örneğin okulun ikinci katındaki bir pencerenin önünde bulunan top, zemin seviyesindeki aynı toptan daha büyük yer çekimi potansiyel enerjisine sahiptir.',
    },

    // SAHNE 04
    {
      id: 'potential-energy-variables',
      order: 3,
      title: 'Kütle ve Yükseklik Etkisi',
      subtitle: 'Kütle artarsa enerji artar. Yükseklik artarsa enerji artar.',
      learningObjective: 'Kütle ve yüksekliğin potansiyel enerjiye etkisini belirlemek.',
      curriculumOutcome: OUTCOME_B,
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'İki aşamalı karşılaştırma: Önce aynı yükseklikte farklı kütleler (m ve 2m), ardından eşit kütlede farklı yükseklikler (h ve 2h) enerji çubuklarıyla kıyaslanır.',
      visualElements: [
        { id: 'mass-compare', label: 'Kütle karşılaştırması', role: 'comparison' },
        { id: 'height-compare', label: 'Yükseklik karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 's04-1', target: 'mass-compare', type: 'compare', startRatio: 0.15, endRatio: 0.55, description: 'Aynı yükseklikte 2m kütleli cismin enerjisi iki kat çıkar.' },
        { id: 's04-2', target: 'height-compare', type: 'compare', startRatio: 0.58, endRatio: 0.95, description: 'Eşit kütlede 2h yükseklikteki cismin enerjisi iki kat çıkar.' },
      ],
      onScreenTexts: ['Kütle artarsa enerji artar.', 'Yükseklik artarsa enerji artar.'],
      narrationSegments: [
        { text: 'Potansiyel enerjiyi belirleyen iki önemli değişken vardır: kütle ve yükseklik.' },
        { text: 'Aynı yükseklikte bulunan iki cisimden kütlesi daha büyük olanın potansiyel enerjisi de daha büyüktür.' },
        { text: 'Şimdi kütleleri eşit iki cismi düşünelim.' },
        { text: 'Bunlardan daha yüksekte bulunanın potansiyel enerjisi daha fazladır.' },
      ],
      narrationScript:
        'Potansiyel enerjiyi belirleyen iki önemli değişken vardır: kütle ve yükseklik. Aynı yükseklikte bulunan iki cisimden kütlesi daha büyük olanın potansiyel enerjisi de daha büyüktür. Şimdi kütleleri eşit iki cismi düşünelim. Bunlardan daha yüksekte bulunanın potansiyel enerjisi daha fazladır.',
    },

    // SAHNE 05
    {
      id: 'potential-energy-reference',
      order: 4,
      title: 'Referans Noktası',
      subtitle: 'Referans noktasını unutma!',
      learningObjective: 'Referans noktasının potansiyel enerji işaretine etkisini kavratmak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Dikey yükseklik ekseni ortasında h = 0 referans çizgisi; cisim yukarı taşınınca pozitif, aşağı taşınınca negatif potansiyel enerji gösterir.',
      visualElements: [
        { id: 'ref-axis', label: 'Dikey referans ekseni', role: 'hero' },
        { id: 'ref-warning', label: 'Referans noktası dikkat vurgusu', role: 'warning' },
      ],
      animations: [
        { id: 's05-1', target: 'ref-axis', type: 'move', startRatio: 0.2, endRatio: 0.75, description: 'Cisim sıfır çizgisinin üstüne ve altına taşınır.' },
        { id: 's05-2', target: 'ref-warning', type: 'reveal', startRatio: 0.72, endRatio: 0.96, description: 'Referans noktası değişirse işaretin değişeceği vurgulanır.' },
      ],
      onScreenTexts: ['Referans noktasını unutma!'],
      narrationSegments: [
        { text: 'Potansiyel enerji hesaplanırken bir referans noktası seçilir.' },
        { text: 'Bu noktanın üzerindeki konumlar pozitif, altındaki konumlar ise negatif potansiyel enerji değerine sahip olabilir.' },
        { text: 'Yani potansiyel enerjinin işareti seçtiğimiz referans noktasına bağlıdır.' },
      ],
      narrationScript:
        'Potansiyel enerji hesaplanırken bir referans noktası seçilir. Bu noktanın üzerindeki konumlar pozitif, altındaki konumlar ise negatif potansiyel enerji değerine sahip olabilir. Yani potansiyel enerjinin işareti seçtiğimiz referans noktasına bağlıdır.',
    },

    // SAHNE 06
    {
      id: 'elastic-potential-energy',
      order: 5,
      title: 'Esnek Cisimlerde Depolanan Enerji',
      subtitle: 'Şekil değişimi = Depolanan enerji',
      learningObjective: 'Sıkıştırma ve gerilme sonucunda esneklik enerjisinin depolandığını açıklamak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sıkıştırılmış yay, gerilmiş yay, trambolin ve gerilmiş lastik gerçek fotoğraflarıyla birlikte canlı sıkışıp gerilen metal yay simülasyonu.',
      visualElements: [
        { id: 'spring-sim', label: 'Canlı sıkışan ve gerilen yay modeli', role: 'hero' },
        { id: 'elastic-photos', label: 'Yay, trambolin ve lastik fotoğrafları', role: 'example' },
      ],
      animations: [
        { id: 's06-1', target: 'spring-sim', type: 'transform', startRatio: 0.15, endRatio: 0.7, description: 'Yay önce sıkışır sonra gerilir ve enerji barı dolar.' },
        { id: 's06-2', target: 'spring-sim', type: 'move', startRatio: 0.72, endRatio: 0.96, description: 'Serbest bırakılınca eski uzunluğuna döner.' },
      ],
      onScreenTexts: ['Şekil değişimi = Depolanan enerji'],
      narrationSegments: [
        { text: 'Yalnızca konum ve hareket enerji oluşturmaz.' },
        { text: 'Esnek cisimler de şekilleri değiştirildiğinde enerji depolayabilir.' },
        { text: 'Bir yayı sıkıştırdığımızda veya gerdiğimizde yayda esneklik potansiyel enerjisi depolanır.' },
        { text: 'Yay serbest bırakıldığında bu enerji başka enerji türlerine dönüşebilir.' },
      ],
      narrationScript:
        'Yalnızca konum ve hareket enerji oluşturmaz. Esnek cisimler de şekilleri değiştirildiğinde enerji depolayabilir. Bir yayı sıkıştırdığımızda veya gerdiğimizde yayda esneklik potansiyel enerjisi depolanır. Yay serbest bırakıldığında bu enerji başka enerji türlerine dönüşebilir.',
    },

    // SAHNE 07
    {
      id: 'spring-constant',
      order: 6,
      title: 'Yayın Sertliği',
      subtitle: 'k = Yay sabiti',
      learningObjective: 'Yay sabitinin yayın sertlik derecesini belirlediğini kavratmak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'karsilastirma',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Yan yana iki yay (yumuşak ve sert); aynı F kuvveti uygulandığında yumuşak yay daha çok, sert yay daha az sıkışır ve k sembolü belirir.',
      visualElements: [
        { id: 'soft-spring', label: 'Düşük yay sabitli yumuşak yay', role: 'comparison' },
        { id: 'stiff-spring', label: 'Yüksek yay sabitli sert yay', role: 'comparison' },
      ],
      animations: [
        { id: 's07-1', target: 'soft-spring', type: 'transform', startRatio: 0.2, endRatio: 0.65, description: 'Aynı kuvvet altında yumuşak yay fazla sıkışır.' },
        { id: 's07-2', target: 'stiff-spring', type: 'transform', startRatio: 0.2, endRatio: 0.65, description: 'Sert yay az sıkışır ve k katsayısı vurgulanır.' },
      ],
      onScreenTexts: ['k = Yay sabiti'],
      narrationSegments: [
        { text: 'Her yay aynı sertlikte değildir.' },
        { text: 'Bazı yaylar daha kolay sıkışırken bazıları aynı kuvvet altında daha az şekil değiştirir.' },
        { text: 'Yayın sertliğini belirleyen katsayıya yay sabiti denir ve k harfiyle gösterilir.' },
      ],
      narrationScript:
        'Her yay aynı sertlikte değildir. Bazı yaylar daha kolay sıkışırken bazıları aynı kuvvet altında daha az şekil değiştirir. Yayın sertliğini belirleyen katsayıya yay sabiti denir ve k harfiyle gösterilir.',
    },

    // SAHNE 08
    {
      id: 'kinetic-energy-definition',
      order: 7,
      title: 'Hareketin Enerjisi',
      subtitle: 'Kinetik Enerji = Hareket Enerjisi',
      learningObjective: 'Kinetik enerjinin hareketten kaynaklandığını açıklamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Düz yüzeyde duran küre hızlanmaya başlar, hız vektörü uzar, kinetik enerji göstergesi büyür ve E_K = 1/2 · m · v² formülü açılır.',
      visualElements: [
        { id: 'rolling-sphere', label: 'Yatay düzlemde hızlanan küre', role: 'hero' },
        { id: 'ek-formula', label: 'Kinetik enerji formül paneli', role: 'diagram' },
      ],
      animations: [
        { id: 's08-1', target: 'rolling-sphere', type: 'move', startRatio: 0.12, endRatio: 0.72, description: 'Küre hızlanarak ilerler ve hız vektörü büyür.' },
        { id: 's08-2', target: 'ek-formula', type: 'reveal', startRatio: 0.72, endRatio: 0.96, description: 'E_K = 1/2 · m · v² formülü görünür.' },
      ],
      onScreenTexts: ['Kinetik Enerji = Hareket Enerjisi', 'E_K = 1/2 · m · v²'],
      narrationSegments: [
        { text: 'Hareket eden cisimler kinetik enerjiye sahiptir.' },
        { text: 'Örneğin okul bahçesinde yuvarlanan bir top, hareket ettiği için kinetik enerji taşır.' },
        { text: 'Cismin kütlesi ve hızı bu enerjinin büyüklüğünü belirler.' },
        { text: 'Öteleme hareketi yapan bir cismin kinetik enerjisi belirli bir matematiksel modelle hesaplanır.' },
      ],
      narrationScript:
        'Hareket eden cisimler kinetik enerjiye sahiptir. Örneğin okul bahçesinde yuvarlanan bir top, hareket ettiği için kinetik enerji taşır. Cismin kütlesi ve hızı bu enerjinin büyüklüğünü belirler. Öteleme hareketi yapan bir cismin kinetik enerjisi belirli bir matematiksel modelle hesaplanır.',
    },

    // SAHNE 09
    {
      id: 'kinetic-energy-mass',
      order: 8,
      title: 'Kütle Artarsa Ne Olur?',
      subtitle: 'Kütle 2 kat → Enerji 2 kat',
      learningObjective: 'Kinetik enerjinin kütleyle doğru orantılı olduğunu belirlemek.',
      curriculumOutcome: OUTCOME_B,
      phase: 'karsilastirma',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Aynı v hızıyla hareket eden m ve 2m kütleli iki küre paralel kulvarlarda ilerler; 2m kütleli kürenin enerji göstergesi iki katı gösterir.',
      visualElements: [
        { id: 'mass-track-1', label: 'm kütleli küre kulvarı', role: 'comparison' },
        { id: 'mass-track-2', label: '2m kütleli küre kulvarı', role: 'comparison' },
      ],
      animations: [
        { id: 's09-1', target: 'mass-track-1', type: 'move', startRatio: 0.1, endRatio: 0.85, description: 'İki küre aynı hızla paralel ilerler.' },
        { id: 's09-2', target: 'mass-track-2', type: 'compare', startRatio: 0.5, endRatio: 0.95, description: '2m kütleli cismin enerji göstergesi 2 kat yüksek kalır.' },
      ],
      onScreenTexts: ['Kütle 2 kat → Enerji 2 kat'],
      narrationSegments: [
        { text: 'Aynı hızla hareket eden iki cismi düşünelim.' },
        { text: 'Bunlardan kütlesi daha büyük olanın kinetik enerjisi de daha büyüktür.' },
        { text: 'Çünkü kinetik enerji, cismin kütlesiyle doğru orantılıdır.' },
      ],
      narrationScript:
        'Aynı hızla hareket eden iki cismi düşünelim. Bunlardan kütlesi daha büyük olanın kinetik enerjisi de daha büyüktür. Çünkü kinetik enerji, cismin kütlesiyle doğru orantılıdır.',
    },

    // SAHNE 10
    {
      id: 'kinetic-energy-velocity',
      order: 9,
      title: 'Hız Neden Daha Önemli?',
      subtitle: 'Hız 2 kat → Enerji 4 kat | Hız 1/2 → Enerji 1/4',
      learningObjective: 'Kinetik enerjinin hızın karesiyle orantılı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'uygulamali-karsilastirma',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Aynı araç üç hız durumunda (v, 2v, v/2) gösterilir; hız vektörleri ve E, 4E, E/4 enerji çubukları matematiksel olarak karşılaştırılır.',
      visualElements: [
        { id: 'velocity-bars', label: 'v, 2v ve v/2 hız ve enerji göstergeleri', role: 'visualization' },
      ],
      animations: [
        { id: 's10-1', target: 'velocity-bars', type: 'draw', startRatio: 0.15, endRatio: 0.55, description: 'v durumunda E, 2v durumunda 4E gösterilir.' },
        { id: 's10-2', target: 'velocity-bars', type: 'reveal', startRatio: 0.72, endRatio: 0.96, description: '2 sn düşünme sonrası v/2 için E/4 açılır.' },
      ],
      onScreenTexts: ['Hız 2 kat → Enerji 4 kat', 'Hız 1/2 → Enerji 1/4'],
      narrationSegments: [
        { text: 'Kinetik enerjide hızın etkisi kütleden farklıdır.' },
        { text: 'Çünkü hızın karesi alınır.' },
        { text: 'Bir cismin hızı iki katına çıkarsa kinetik enerjisi dört katına çıkar.' },
        { text: 'Peki hız yarıya düşerse ne olur?', pauseAfterSec: 2 },
        { text: 'Kinetik enerji başlangıç değerinin dörtte birine iner.' },
      ],
      narrationScript:
        'Kinetik enerjide hızın etkisi kütleden farklıdır. Çünkü hızın karesi alınır. Bir cismin hızı iki katına çıkarsa kinetik enerjisi dört katına çıkar. Peki hız yarıya düşerse ne olur? Kinetik enerji başlangıç değerinin dörtte birine iner.',
    },

    // SAHNE 11
    {
      id: 'combined-energy-example',
      order: 10,
      title: 'Aynı Anda İki Enerji',
      subtitle: 'Konum + Hareket = Mekanik Enerji',
      learningObjective: 'Potansiyel ve kinetik enerjinin aynı anda bulunabileceği durumları belirlemek.',
      curriculumOutcome: OUTCOME_A,
      phase: 'pekiştirme',
      durationSec: 24,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Havada uçan gerçek yolcu uçağı fotoğrafı eşliğinde yükseklik ölçüm çizgisi (E_P) ve hareket hız vektörü (E_K) birleşerek toplam mekanik enerjiyi oluşturur.',
      visualElements: [
        { id: 'airplane-photo', label: 'Havada uçan yolcu uçağı fotoğrafı', role: 'hero' },
        { id: 'combined-bars', label: 'E_P ve E_K bileşen göstergeleri', role: 'diagram' },
      ],
      animations: [
        { id: 's11-1', target: 'combined-bars', type: 'draw', startRatio: 0.25, endRatio: 0.65, description: 'Yükseklik çizgisi ve hız vektörü sırayla belirir.' },
        { id: 's11-2', target: 'combined-bars', type: 'transform', startRatio: 0.68, endRatio: 0.96, description: 'İki bileşen toplanarak E_M oluşturulur.' },
      ],
      onScreenTexts: ['Konum + Hareket = Mekanik Enerji'],
      narrationSegments: [
        { text: 'Şimdi günlük hayattan bir örnek düşünelim.' },
        { text: 'Gökyüzünde ilerleyen bir yolcu uçağı, aynı anda iki farklı enerjiye sahip olabilir.' },
        { text: 'Yerden yüksekte bulunduğu için yer çekimi potansiyel enerjisi vardır.' },
        { text: 'Hareket ettiği için de kinetik enerji taşır.' },
        { text: 'İşte bu iki enerji birlikte uçağın mekanik enerjisini oluşturur.' },
      ],
      narrationScript:
        'Şimdi günlük hayattan bir örnek düşünelim. Gökyüzünde ilerleyen bir yolcu uçağı, aynı anda iki farklı enerjiye sahip olabilir. Yerden yüksekte bulunduğu için yer çekimi potansiyel enerjisi vardır. Hareket ettiği için de kinetik enerji taşır. İşte bu iki enerji birlikte uçağın mekanik enerjisini oluşturur.',
    },

    // SAHNE 12
    {
      id: 'work-kinetic-energy',
      order: 11,
      title: 'İş ve Enerji Arasındaki Bağ',
      subtitle: 'Net İş = Kinetik Enerji Değişimi',
      learningObjective: 'Net kuvvetin yaptığı işin kinetik enerji değişimine eşit olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'sistem-mantigi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Yatay düzlemde v_ilk hızıyla giden cisme F_net kuvveti uygulanır; cisim hızlanır, ilk ve son kinetik enerji karşılaştırılır ve W_net = ΔE_K formülü belirir.',
      visualElements: [
        { id: 'force-cart', label: 'Net kuvvetle hızlanan cisim', role: 'hero' },
        { id: 'work-formula', label: 'İş-kinetik enerji bağıntısı', role: 'diagram' },
      ],
      animations: [
        { id: 's12-1', target: 'force-cart', type: 'move', startRatio: 0.1, endRatio: 0.7, description: 'F_net kuvveti cismi x yolu boyunca hızlandırır.' },
        { id: 's12-2', target: 'work-formula', type: 'reveal', startRatio: 0.7, endRatio: 0.96, description: 'W_net = ΔE_K = E_K(son) - E_K(ilk) açılır.' },
      ],
      onScreenTexts: ['Net İş = Kinetik Enerji Değişimi', 'W_net = ΔE_K = E_K(son) - E_K(ilk)'],
      narrationSegments: [
        { text: 'Bir cisme etki eden net kuvvet iş yaptığında cismin kinetik enerjisi değişebilir.' },
        { text: 'Net kuvvetin yaptığı iş, cismin son kinetik enerjisi ile ilk kinetik enerjisi arasındaki farka eşittir.' },
        { text: 'Bu ilişkiye iş-kinetik enerji ilkesi denir.' },
      ],
      narrationScript:
        'Bir cisme etki eden net kuvvet iş yaptığında cismin kinetik enerjisi değişebilir. Net kuvvetin yaptığı iş, cismin son kinetik enerjisi ile ilk kinetik enerjisi arasındaki farka eşittir. Bu ilişkiye iş-kinetik enerji ilkesi denir.',
    },

    // SAHNE 13
    {
      id: 'seatbelt-energy',
      order: 12,
      title: 'Emniyet Kemeri Neden Önemli?',
      subtitle: 'Daha uzun durma mesafesi ve süresi → Daha az darbe kuvveti',
      learningObjective: 'Emniyet kemerinin durma mesafesi, durma süresi ve darbe kuvveti ilişkisini açıklamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'uygulama',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek emniyet kemeri fotoğrafı ve iki şematik test arabası karşılaştırması: Kemersiz ani durmada kısa mesafe-yüksek kuvvet, kemerli senaryoda uzun durma mesafesi/süresi ve düşük darbe kuvveti.',
      visualElements: [
        { id: 'seatbelt-photo', label: 'Otomobil emniyet kemeri fotoğrafı', role: 'example' },
        { id: 'braking-sim', label: 'Şematik durma mesafesi ve kuvvet simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's13-1', target: 'braking-sim', type: 'compare', startRatio: 0.15, endRatio: 0.85, description: 'İki şematik senaryoda durma mesafesi ve kuvvet barı karşılaştırılır.' },
      ],
      onScreenTexts: ['Daha uzun durma mesafesi → Daha az darbe kuvveti'],
      narrationSegments: [
        { text: 'Emniyet kemerleri yalnızca araç içinde sabit kalmamızı sağlamaz.' },
        { text: 'Ani frenleme sırasında vücudumuzun durma süresini ve mesafesini artırmaya yardımcı olur.' },
        { text: 'Aynı enerji değişimi daha uzun bir durma mesafesinde gerçekleştiğinde darbe kuvveti azaltılabilir.' },
        { text: 'Bu nedenle emniyet kemeri hayati öneme sahiptir.' },
      ],
      narrationScript:
        'Emniyet kemerleri yalnızca araç içinde sabit kalmamızı sağlamaz. Ani frenleme sırasında vücudumuzun durma süresini ve mesafesini artırmaya yardımcı olur. Aynı enerji değişimi daha uzun bir durma mesafesinde gerçekleştiğinde darbe kuvveti azaltılabilir. Bu nedenle emniyet kemeri hayati öneme sahiptir.',
    },

    // SAHNE 14
    {
      id: 'mechanical-energy-conservation',
      order: 13,
      title: 'Enerji Kaybolur mu?',
      subtitle: 'E_M = Sabit',
      learningObjective: 'Sürtünmesiz sistemlerde toplam mekanik enerjinin sabit kaldığını kavratmak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sürtünmesiz eğik rampadan aşağı inen küre; E_P azalırken E_K artar, ikisinin toplamı E_M = E_K + E_P her noktada sabit kalır.',
      visualElements: [
        { id: 'ramp-sphere', label: 'Sürtünmesiz rampada inen küre', role: 'hero' },
        { id: 'total-em-bar', label: 'Sabit toplam mekanik enerji göstergesi', role: 'visualization' },
      ],
      animations: [
        { id: 's14-1', target: 'ramp-sphere', type: 'travel', startRatio: 0.15, endRatio: 0.85, description: 'Küre rampadan aşağı inerken E_P azalır, E_K artar.' },
      ],
      onScreenTexts: ['E_M = Sabit', 'E_M(ilk) = E_M(son)'],
      narrationSegments: [
        { text: 'Sürtünmesiz ideal sistemlerde toplam mekanik enerji korunur.' },
        { text: 'Cisim hareket ederken potansiyel enerjisi azalabilir, kinetik enerjisi artabilir.' },
        { text: 'Ancak bu iki enerjinin toplamı değişmez.' },
        { text: 'Yani enerji kaybolmaz; bir enerji türünden diğerine dönüşür.' },
      ],
      narrationScript:
        'Sürtünmesiz ideal sistemlerde toplam mekanik enerji korunur. Cisim hareket ederken potansiyel enerjisi azalabilir, kinetik enerjisi artabilir. Ancak bu iki enerjinin toplamı değişmez. Yani enerji kaybolmaz; bir enerji türünden diğerine dönüşür.',
    },

    // SAHNE 15
    {
      id: 'swing-energy-conversion',
      order: 14,
      title: 'Salıncakta Enerji Dönüşümü',
      subtitle: 'Uç nokta: EP maksimum | Alt nokta: EK maksimum',
      learningObjective: 'Salıncağın farklı konumlarında kinetik ve potansiyel enerjiyi karşılaştırmak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'uygulama',
      durationSec: 26,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek salıncak fotoğrafı yanında sol uç, en alt ve sağ uç konumları arasında salınan sarkaç modeli ve anlık E_P / E_K göstergeleri.',
      visualElements: [
        { id: 'swing-photo', label: 'Gerçek salıncak fotoğrafı', role: 'example' },
        { id: 'swing-pendulum', label: 'Canlı salıncak enerji simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's15-1', target: 'swing-pendulum', type: 'move', startRatio: 0.08, endRatio: 0.96, description: 'Salıncak uç noktadan en alt noktaya ve karşı uca salınır.' },
      ],
      onScreenTexts: ['Uç nokta: EP maksimum', 'Alt nokta: EK maksimum'],
      narrationSegments: [
        { text: 'Bir salıncağın hareketini inceleyelim.' },
        { text: 'Salıncak en üst noktaya ulaştığında hızı anlık olarak sıfır olur.' },
        { text: 'Bu nedenle kinetik enerjisi sıfır, potansiyel enerjisi maksimumdur.' },
        { text: 'Aşağı doğru inerken potansiyel enerjisi kinetik enerjiye dönüşür.' },
        { text: 'En alt noktada ise hızı maksimum, kinetik enerjisi en büyük değerindedir.' },
      ],
      narrationScript:
        'Bir salıncağın hareketini inceleyelim. Salıncak en üst noktaya ulaştığında hızı anlık olarak sıfır olur. Bu nedenle kinetik enerjisi sıfır, potansiyel enerjisi maksimumdur. Aşağı doğru inerken potansiyel enerjisi kinetik enerjiye dönüşür. En alt noktada ise hızı maksimum, kinetik enerjisi en büyük değerindedir.',
    },

    // SAHNE 16
    {
      id: 'newton-cradle-energy',
      order: 15,
      title: 'Newton Sarkacında Enerji Aktarımı',
      subtitle: 'Enerji aktarımı ve hareket',
      learningObjective: 'Hareket ve enerji aktarımını görsel olarak incelemek.',
      curriculumOutcome: OUTCOME_A,
      phase: 'uygulama',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek Newton sarkacı fotoğrafı ve 5 bilyeli canlı çarpışma simülasyonu; ilk bilye çarptığında enerji bilyeler üzerinden karşı uca iletilir.',
      visualElements: [
        { id: 'cradle-photo', label: 'Gerçek Newton sarkacı fotoğrafı', role: 'example' },
        { id: 'cradle-sim', label: '5 bilyeli Newton sarkacı simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's16-1', target: 'cradle-sim', type: 'move', startRatio: 0.12, endRatio: 0.92, description: 'Sol bilye kalkar, çarpar ve sağ bilye yükselir.' },
      ],
      onScreenTexts: ['Enerji aktarımı ve hareket'],
      narrationSegments: [
        { text: 'Newton sarkacında bir uçtaki bilyeyi kaldırıp bıraktığımızda bilye hareket ederek diğer bilyelere çarpar.' },
        { text: 'Çarpışmanın ardından karşı uçtaki bilye hareket eder.' },
        { text: 'Bu düzenek, enerji aktarımını ve hareketin bilyeler arasında iletilmesini gözlemlememizi sağlar.' },
      ],
      narrationScript:
        'Newton sarkacında bir uçtaki bilyeyi kaldırıp bıraktığımızda bilye hareket ederek diğer bilyelere çarpar. Çarpışmanın ardından karşı uçtaki bilye hareket eder. Bu düzenek, enerji aktarımını ve hareketin bilyeler arasında iletilmesini gözlemlememizi sağlar.',
    },

    // SAHNE 17
    {
      id: 'friction-energy-loss',
      order: 16,
      title: 'Sürtünme Enerjiyi Yok Eder mi?',
      subtitle: 'Mekanik enerji → Isı enerjisi',
      learningObjective: 'Sürtünmeli sistemlerde mekanik enerjinin ısı enerjisine dönüşmesini kavratmak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'yanilgi-giderme',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Kaydıraktan aşağı kayan kişi simülasyonu; temas yüzeyinde sürtünme ısısı yükselirken mekanik enerji barı düşer ve ısı enerjisi barı artar.',
      visualElements: [
        { id: 'slide-sim', label: 'Kaydırakta sürtünme simülasyonu', role: 'hero' },
        { id: 'heat-gauge', label: 'Isı enerjisi göstergesi', role: 'effect' },
      ],
      animations: [
        { id: 's17-1', target: 'slide-sim', type: 'travel', startRatio: 0.12, endRatio: 0.78, description: 'Kişi kaydıraktan kayar ve temas yüzeyinde ısı açığa çıkar.' },
        { id: 's17-2', target: 'heat-gauge', type: 'draw', startRatio: 0.4, endRatio: 0.9, description: 'Mekanik enerji düşerken ısı enerjisi yükselir.' },
      ],
      onScreenTexts: ['Mekanik enerji → Isı enerjisi'],
      narrationSegments: [
        { text: 'Şimdi sürtünmenin bulunduğu bir sistemi düşünelim.' },
        { text: 'Bir kişi kaydıraktan aşağı kayarken yüzeyle arasında sürtünme oluşur.' },
        { text: 'Bu nedenle mekanik enerjinin bir kısmı ısı enerjisine dönüşür.' },
        { text: 'Sonuçta sistemin mekanik enerjisi azalır.' },
        { text: 'Ancak bu, toplam enerjinin yok olduğu anlamına gelmez.' },
      ],
      narrationScript:
        'Şimdi sürtünmenin bulunduğu bir sistemi düşünelim. Bir kişi kaydıraktan aşağı kayarken yüzeyle arasında sürtünme oluşur. Bu nedenle mekanik enerjinin bir kısmı ısı enerjisine dönüşür. Sonuçta sistemin mekanik enerjisi azalır. Ancak bu, toplam enerjinin yok olduğu anlamına gelmez.',
    },

    // SAHNE 18
    {
      id: 'total-energy-conservation',
      order: 17,
      title: 'Enerji Gerçekten Kaybolmaz',
      subtitle: 'Mekanik enerji azalır, toplam enerji korunur.',
      learningObjective: 'Mekanik enerjinin korunumu ile toplam enerjinin korunumu arasındaki farkı belirlemek.',
      curriculumOutcome: OUTCOME_B,
      phase: 'kavram-ayrimi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Canlı yığılmış enerji sütunu: Mekanik enerji azaldıkça ısı enerjisi aynı oranda artar ve toplam enerji çizgisi %100 seviyesinde sabit kalır.',
      visualElements: [
        { id: 'stacked-energy-bars', label: 'Mekanik, ısı ve toplam enerji grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 's18-1', target: 'stacked-energy-bars', type: 'draw', startRatio: 0.15, endRatio: 0.85, description: 'Mekanik enerji payı azalır, ısı payı artar, toplam sabit kalır.' },
      ],
      onScreenTexts: ['Mekanik enerji azalır, toplam enerji korunur.'],
      narrationSegments: [
        { text: 'Sürtünmeli ortamlarda mekanik enerji korunmaz.' },
        { text: 'Çünkü mekanik enerjinin bir kısmı ısı gibi başka enerji türlerine dönüşür.' },
        { text: 'Fakat evrendeki toplam enerji korunur.' },
        { text: 'Dolayısıyla mekanik enerji azalabilir ama toplam enerji yok olmaz.' },
      ],
      narrationScript:
        'Sürtünmeli ortamlarda mekanik enerji korunmaz. Çünkü mekanik enerjinin bir kısmı ısı gibi başka enerji türlerine dönüşür. Fakat evrendeki toplam enerji korunur. Dolayısıyla mekanik enerji azalabilir ama toplam enerji yok olmaz.',
    },

    // SAHNE 19
    {
      id: 'regenerative-braking',
      order: 18,
      title: 'Frenleme ile Elektrik Üretmek',
      subtitle: 'Kinetik enerji → Elektrik enerjisi',
      learningObjective: 'Rejeneratif frenlemede kinetik enerjinin elektrik enerjisine dönüştürüldüğünü açıklamak.',
      curriculumOutcome: OUTCOME_A,
      phase: 'derinlestirme',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Elektrikli araç frenleme enerji akış şeması (tekerlek → motor-jeneratör → batarya dolumu) ve gerçek rejeneratif frenleme göstergesi fotoğrafı.',
      visualElements: [
        { id: 'regen-photo', label: 'Elektrikli araç rejeneratif frenleme göstergesi', role: 'example' },
        { id: 'regen-flow', label: 'Kinetik enerjiden bataryaya akış simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's19-1', target: 'regen-flow', type: 'travel', startRatio: 0.2, endRatio: 0.88, description: 'Frenleme anında enerji akışı bataryayı doldurur.' },
      ],
      onScreenTexts: ['Kinetik enerji → Elektrik enerjisi'],
      narrationSegments: [
        { text: 'Elektrikli ve hibrit araçlarda farklı bir enerji dönüşümü daha gerçekleşebilir.' },
        { text: 'Rejeneratif frenleme adı verilen sistemde araç yavaşlarken kinetik enerjinin bir kısmı elektrik enerjisine dönüştürülür.' },
        { text: 'Üretilen elektrik enerjisi bataryanın şarj edilmesinde kullanılabilir.' },
      ],
      narrationScript:
        'Elektrikli ve hibrit araçlarda farklı bir enerji dönüşümü daha gerçekleşebilir. Rejeneratif frenleme adı verilen sistemde araç yavaşlarken kinetik enerjinin bir kısmı elektrik enerjisine dönüştürülür. Üretilen elektrik enerjisi bataryanın şarj edilmesinde kullanılabilir.',
    },

    // SAHNE 20
    {
      id: 'mechanical-energy-summary',
      order: 19,
      title: 'Mekanik Enerjiyi Hatırlayalım',
      subtitle: 'Konum – Hareket – Esneklik',
      learningObjective: 'Mekanik enerjinin bileşenlerini sentezlemek.',
      curriculumOutcome: OUTCOME_A,
      phase: 'butuncul-ozet',
      durationSec: 23,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Üç sütunda sırayla açılan canlı fiziksel modeller: Yüksekte duran cisim (E_P), hareket eden cisim (E_K) ve sıkıştırılmış yay (E_esneklik), ardından E_M = E_K + E_P sentezi.',
      visualElements: [
        { id: 'summary-ep', label: 'Yüksekte duran cisim', role: 'concept' },
        { id: 'summary-ek', label: 'Hareket eden cisim', role: 'concept' },
        { id: 'summary-elastic', label: 'Sıkıştırılmış yay', role: 'concept' },
      ],
      animations: [
        { id: 's20-1', target: 'summary-ep', type: 'reveal', startRatio: 0.15, endRatio: 0.4, description: 'Konum enerjisi açılır.' },
        { id: 's20-2', target: 'summary-ek', type: 'reveal', startRatio: 0.4, endRatio: 0.65, description: 'Hareket enerjisi açılır.' },
        { id: 's20-3', target: 'summary-elastic', type: 'reveal', startRatio: 0.65, endRatio: 0.9, description: 'Esneklik enerjisi açılır.' },
      ],
      onScreenTexts: ['Konum – Hareket – Esneklik'],
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi bir araya getirelim.' },
        { text: 'Yer çekimi potansiyel enerjisi cismin konumundan kaynaklanır.' },
        { text: 'Kinetik enerji hareketten kaynaklanır.' },
        { text: 'Esneklik potansiyel enerjisi ise yay gibi esnek cisimlerin şekil değiştirmesiyle depolanır.' },
        { text: 'Mekanik enerji, kinetik ve potansiyel enerjilerin toplamıdır.' },
      ],
      narrationScript:
        'Şimdi öğrendiklerimizi bir araya getirelim. Yer çekimi potansiyel enerjisi cismin konumundan kaynaklanır. Kinetik enerji hareketten kaynaklanır. Esneklik potansiyel enerjisi ise yay gibi esnek cisimlerin şekil değiştirmesiyle depolanır. Mekanik enerji, kinetik ve potansiyel enerjilerin toplamıdır.',
    },

    // SAHNE 21
    {
      id: 'quiz-kinetic-energy',
      order: 20,
      title: 'Hız Değişirse Ne Olur?',
      subtitle: 'E_K = İlk enerjinin 1/4’ü',
      learningObjective: 'Hızın karesi ile kinetik enerji arasındaki ilişkiyi uygulamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'degerlendirme',
      durationSec: 26,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Hareket eden araç ve hız vektörü sorusu; 3 sn düşünme süresinin ardından v → v/2 → (1/2)² → 1/4 adımları sırayla çözülür.',
      visualElements: [
        { id: 'quiz-ek-car', label: 'Hızı yarıya düşen araç modeli', role: 'hero' },
        { id: 'quiz-ek-steps', label: 'Adım adım matematiksel çözüm', role: 'output' },
      ],
      animations: [
        { id: 's21-1', target: 'quiz-ek-car', type: 'move', startRatio: 0.08, endRatio: 0.45, description: 'Araç hız vektörü v değerinden v/2 değerine düşer.' },
        { id: 's21-2', target: 'quiz-ek-steps', type: 'reveal', startRatio: 0.55, endRatio: 0.96, description: 'Düşünme sonrası (1/2)² = 1/4 sonucu açılır.' },
      ],
      onScreenTexts: ['E_K = İlk enerjinin 1/4’ü'],
      narrationSegments: [
        { text: 'Bir aracın hızı başlangıç değerinin yarısına düşürülüyor.' },
        { text: 'Kinetik enerjisi nasıl değişir?', pauseAfterSec: 3 },
        { text: 'Önce formülü hatırlayalım.' },
        { text: 'Kinetik enerji, hızın karesiyle orantılıdır.' },
        { text: 'Bu nedenle hız yarıya düşerse enerji, bir bölü iki çarpı bir bölü iki olur.' },
        { text: 'Sonuç olarak kinetik enerji başlangıç değerinin dörtte birine düşer.' },
      ],
      narrationScript:
        'Bir aracın hızı başlangıç değerinin yarısına düşürülüyor. Kinetik enerjisi nasıl değişir? Önce formülü hatırlayalım. Kinetik enerji, hızın karesiyle orantılıdır. Bu nedenle hız yarıya düşerse enerji, bir bölü iki çarpı bir bölü iki olur. Sonuç olarak kinetik enerji başlangıç değerinin dörtte birine düşer.',
    },

    // SAHNE 22
    {
      id: 'quiz-potential-energy',
      order: 21,
      title: 'Yükseklik Artarsa?',
      subtitle: 'Potansiyel enerji 2 katına çıkar.',
      learningObjective: 'Potansiyel enerjinin yükseklikle doğru orantısını uygulamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'degerlendirme',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'h yüksekliğinden 2h yüksekliğine çıkarılan cisim; 3 sn düşünme süresinin ardından E_P = m·g·h, h → 2h, E_P → 2E_P adımları gösterilir.',
      visualElements: [
        { id: 'quiz-ep-model', label: 'h ve 2h yükseklik karşılaştırması', role: 'hero' },
      ],
      animations: [
        { id: 's22-1', target: 'quiz-ep-model', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme sonrası E_P → 2E_P çözümü açılır.' },
      ],
      onScreenTexts: ['Potansiyel enerji 2 katına çıkar.'],
      narrationSegments: [
        { text: 'Bir cismin kütlesi ve yer çekimi ivmesi değişmiyor.' },
        { text: 'Yalnızca yüksekliği iki katına çıkarılıyor.' },
        { text: 'Potansiyel enerji nasıl değişir?', pauseAfterSec: 3 },
        { text: 'Formülde yüksekliğin doğrudan çarpan olduğunu görüyoruz.' },
        { text: 'Bu nedenle yükseklik iki katına çıktığında potansiyel enerji de iki katına çıkar.' },
      ],
      narrationScript:
        'Bir cismin kütlesi ve yer çekimi ivmesi değişmiyor. Yalnızca yüksekliği iki katına çıkarılıyor. Potansiyel enerji nasıl değişir? Formülde yüksekliğin doğrudan çarpan olduğunu görüyoruz. Bu nedenle yükseklik iki katına çıktığında potansiyel enerji de iki katına çıkar.',
    },

    // SAHNE 23
    {
      id: 'quiz-work-energy',
      order: 22,
      title: 'Net İşin Etkisi',
      subtitle: 'Kinetik enerji artar.',
      learningObjective: 'İş-kinetik enerji bağıntısını yorumlamak.',
      curriculumOutcome: OUTCOME_B,
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Pozitif net kuvvet etkisindeki cisim; 3 sn düşünme süresinin ardından W_net = ΔE_K, W_net > 0, ΔE_K > 0 adımlarıyla kinetik enerjinin arttığı gösterilir.',
      visualElements: [
        { id: 'quiz-work-model', label: 'Pozitif iş ve hızlanan cisim modeli', role: 'hero' },
      ],
      animations: [
        { id: 's23-1', target: 'quiz-work-model', type: 'reveal', startRatio: 0.55, endRatio: 0.95, description: 'Düşünme sonrası W_net > 0 → ΔE_K > 0 açılır.' },
      ],
      onScreenTexts: ['Kinetik enerji artar.'],
      narrationSegments: [
        { text: 'Bir cisme etki eden net kuvvetin pozitif iş yaptığını düşünelim.' },
        { text: 'Cisme göre kinetik enerjisi nasıl değişir?', pauseAfterSec: 3 },
        { text: 'İş-kinetik enerji ilkesine göre net iş, kinetik enerji değişimine eşittir.' },
        { text: 'Net iş pozitif olduğunda kinetik enerji de artar.' },
      ],
      narrationScript:
        'Bir cisme etki eden net kuvvetin pozitif iş yaptığını düşünelim. Cisme göre kinetik enerjisi nasıl değişir? İş-kinetik enerji ilkesine göre net iş, kinetik enerji değişimine eşittir. Net iş pozitif olduğunda kinetik enerji de artar.',
    },

    // SAHNE 24
    {
      id: 'quiz-swing',
      order: 23,
      title: 'Salıncağın En Alt Noktası',
      subtitle: 'Kinetik enerji maksimumdur.',
      learningObjective: 'Salıncakta enerji dönüşümünü değerlendirmek.',
      curriculumOutcome: OUTCOME_A,
      phase: 'degerlendirme',
      durationSec: 23,
      transition: 'wipe-up',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sürtünmesiz salıncağın en alt noktası sorusu; 3 sn düşünme süresinin ardından salıncak en alt noktadan geçerken E_K barı maksimuma ulaşır.',
      visualElements: [
        { id: 'quiz-swing-model', label: 'Salıncak en alt nokta enerji grafiği', role: 'hero' },
      ],
      animations: [
        { id: 's24-1', target: 'quiz-swing-model', type: 'move', startRatio: 0.1, endRatio: 0.9, description: 'Salıncak en alt noktadan geçerken kinetik enerji zirve yapar.' },
      ],
      onScreenTexts: ['Kinetik enerji maksimumdur.'],
      narrationSegments: [
        { text: 'Sürtünmesiz kabul edilen bir salıncağın en alt noktasında hangi enerji türü maksimumdur?', pauseAfterSec: 3 },
        { text: 'Bir salıncağın hareketini gözümüzde canlandıralım.' },
        { text: 'Salıncak en üst noktadan aşağı inerken potansiyel enerji kinetik enerjiye dönüşür.' },
        { text: 'En alt noktada hızı maksimum değerine ulaşır.' },
        { text: 'Bu nedenle kinetik enerjisi maksimumdur.' },
      ],
      narrationScript:
        'Sürtünmesiz kabul edilen bir salıncağın en alt noktasında hangi enerji türü maksimumdur? Bir salıncağın hareketini gözümüzde canlandıralım. Salıncak en üst noktadan aşağı inerken potansiyel enerji kinetik enerjiye dönüşür. En alt noktada hızı maksimum değerine ulaşır. Bu nedenle kinetik enerjisi maksimumdur.',
    },

    // SAHNE 25
    {
      id: 'final-energy-challenge',
      order: 24,
      title: 'Son Bir Soru',
      subtitle: 'Enerji korunur. Hareket her zaman sürmez.',
      learningObjective: 'Mekanik enerjinin korunumu ilkesini gerçek yaşam senaryosuna uygulamak.',
      curriculumOutcome: OUTCOME_MAIN,
      phase: 'kapanis',
      durationSec: 32,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Tüm hız treni parkurunda ideal sürtünmesiz model (E_M sabit) ile gerçek sürtünmeli model (ısı kaybıyla yavaşlayan tren) yan yana veya ardışık karşılaştırılır.',
      visualElements: [
        { id: 'full-coaster-track', label: 'Tam hız treni parkuru', role: 'hero' },
        { id: 'ideal-vs-real', label: 'İdeal ve gerçek sistem karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 's25-1', target: 'full-coaster-track', type: 'travel', startRatio: 0.1, endRatio: 0.9, description: 'Tren parkurda ilerler; sürtünmesiz modelde tepeye ulaşır, gerçekte ısı kaybıyla yavaşlar.' },
      ],
      onScreenTexts: ['Enerji korunur. Hareket her zaman sürmez.'],
      narrationSegments: [
        { text: 'Videonun başındaki soruya geri dönelim.' },
        { text: 'Lunaparktaki bir hız treni sürtünmesiz bir ortamda tasarlanmış olsaydı, dışarıdan müdahale olmadan sonsuza kadar hareket edebilir miydi?', pauseAfterSec: 3 },
        { text: 'İdeal modelde mekanik enerji korunur.' },
        { text: 'Ancak gerçek sistemlerde hava direnci ve sürtünme gibi etkiler mekanik enerjinin başka enerji türlerine dönüşmesine neden olur.' },
        { text: 'Bu nedenle gerçek bir hız treni dışarıdan enerji sağlanmadan sonsuza kadar hareket edemez.' },
        { text: 'Şimdi sen de bu durumu enerji korunumu ilkesini kullanarak kendi cümlelerinle açıklamayı dene.' },
      ],
      narrationScript:
        'Videonun başındaki soruya geri dönelim. Lunaparktaki bir hız treni sürtünmesiz bir ortamda tasarlanmış olsaydı, dışarıdan müdahale olmadan sonsuza kadar hareket edebilir miydi? İdeal modelde mekanik enerji korunur. Ancak gerçek sistemlerde hava direnci ve sürtünme gibi etkiler mekanik enerjinin başka enerji türlerine dönüşmesine neden olur. Bu nedenle gerçek bir hız treni dışarıdan enerji sağlanmadan sonsuza kadar hareket edemez. Şimdi sen de bu durumu enerji korunumu ilkesini kullanarak kendi cümlelerinle açıklamayı dene.',
    },
  ],
};
