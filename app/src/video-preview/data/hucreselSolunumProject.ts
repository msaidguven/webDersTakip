import type { PreviewLessonProject } from '../types';

const BIO_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '10. Sınıf · Biyoloji · 14. Hafta';

export const hucreselSolunumProject: PreviewLessonProject = {
  id: 'preview-hucresel-solunum',
  slug: 'hucresel-solunum',
  gradeLabel: '10. Sınıf',
  subjectLabel: 'Biyoloji',
  unitLabel: 'Enerji',
  topicTitle: 'Hücresel Solunum',
  sourceRoute: 'https://www.derstakip.net/10-sinif/biyoloji/enerji/hucresel-solunum',
  outcomes: [
    'BİY.10.1.7 — Hücresel solunum reaksiyonlarıyla ilgili bilimsel model oluşturabilme',
    'BİY.10.1.8 — Farklı besin gruplarından enerji eldesi süreçlerini karşılaştırabilme',
  ],
  chapters: [
    {
      id: 'bolum-1-glikoliz',
      title: '1. Bölüm: Hücresel Solunum ve Glikoliz',
      subtitle: 'Enerji ihtiyacı, genel model ve sitoplazmada glikozun parçalanması',
      sceneIds: [
        'hs-scene-01-enerji-nereden-geliyor',
        'hs-scene-02-oksijenli-solunum-genel-model',
        'hs-scene-03-glikoliz-parcalanma',
        'hs-scene-04-glikoliz-atp-harcanmasi',
        'hs-scene-05-glikoliz-atp-kazanci',
        'hs-scene-06-glikoliz-nadh-olusumu',
      ],
    },
    {
      id: 'bolum-2-krebs-ve-ets',
      title: '2. Bölüm: Piruvat, Krebs ve ETS',
      subtitle: 'Mitokondri matriksi, krista zarı ve oksijenin son elektron alıcısı görevi',
      sceneIds: [
        'hs-scene-07-piruvat-oksidasyonu',
        'hs-scene-08-krebs-baslamasi',
        'hs-scene-09-krebs-madde-donusumleri',
        'hs-scene-10-krebs-toplam-kazanc',
        'hs-scene-11-ets-elektronlarin-yolculugu',
        'hs-scene-12-ets-atp-sentezi',
        'hs-scene-13-oksijenin-gorevi-ve-su',
        'hs-scene-14-uc-evrenin-karsilastirilmasi',
      ],
    },
    {
      id: 'bolum-3-oksijensiz-ve-besinler',
      title: '3. Bölüm: Oksijensiz Solunum ve Besin Grupları',
      subtitle: 'İnorganik son elektron alıcıları, enerji verimliliği ve besinlerin katılım yolları',
      sceneIds: [
        'hs-scene-15-oksijensiz-solunum-nedir',
        'hs-scene-16-oksijensiz-solunumda-ets',
        'hs-scene-17-enerji-verimliligi',
        'hs-scene-18-besinlerin-solunuma-katilmasi',
        'hs-scene-19-glikoz-ve-gliserol-katilimi',
        'hs-scene-20-yag-asitlerinin-katilimi',
        'hs-scene-21-proteinlerin-katilmasi-deaminasyon',
        'hs-scene-22-amino-asit-katilim-noktalari',
        'hs-scene-23-besin-gruplari-karsilastirmasi',
      ],
    },
    {
      id: 'bolum-4-fermantasyon-ve-sentez',
      title: '4. Bölüm: Fermantasyon ve Büyük Sentez',
      subtitle: 'NAD+ yenilenmesi, etil alkol, laktik asit ve bütüncül metabolik model',
      sceneIds: [
        'hs-scene-24-fermantasyonun-temel-mantigi',
        'hs-scene-25-etil-alkol-fermantasyonu',
        'hs-scene-26-etil-alkol-gunluk-hayat',
        'hs-scene-27-laktik-asit-fermantasyonu',
        'hs-scene-28-laktik-asit-goruldugu-yerler',
        'hs-scene-29-iki-fermantasyon-karsilastirmasi',
        'hs-scene-30-tum-konunun-buyuk-sentezi',
      ],
    },
    {
      id: 'bolum-5-kontrol-ve-kapanis',
      title: '5. Bölüm: Çözümlü Kontrol ve Kapanış',
      subtitle: 'Kendini test et ve yaşamın enerji dönüşümünü pekiştir',
      sceneIds: [
        'hs-scene-31-kontrol-glikoliz',
        'hs-scene-32-kontrol-oksijensiz-solunum',
        'hs-scene-33-kontrol-besinler',
        'hs-scene-34-kontrol-fermantasyon',
        'hs-scene-35-kapanis-yasamin-enerjisi',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'hs-scene-01-enerji-nereden-geliyor',
      order: 1,
      title: 'HÜCRESEL SOLUNUM',
      subtitle: "Besinlerden ATP'ye enerji dönüşümü",
      learningObjective: 'Hücresel solunumun temel problemini merak uyandırarak tanıtmak.',
      curriculumOutcome: 'BİY.10.1.7 — Hücresel solunuma giriş ve enerji dönüşümü',
      phase: 'merak-uyandirma',
      durationSec: 20,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ökaryot hücre mikroskop görüntüsü ve kamera yakınlaşmasıyla mitokondrinin iç yapısı ile ATP moleküllerinin ortaya çıkışı.',
      visualElements: [
        { id: 'eukaryotic-cell', label: 'Ökaryot hücre mikroskop görüntüsü', role: 'hero' },
        { id: 'mitochondrion-zoom', label: 'Mitokondri yakınlaşması', role: 'diagram' },
        { id: 'atp-particles', label: 'ATP enerji molekülleri', role: 'output' },
      ],
      animations: [
        { id: 'a01-1', target: 'eukaryotic-cell', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Ökaryot hücresindeki mitokondriye doğru kamera yaklaşır.' },
        { id: 'a01-2', target: 'mitochondrion-zoom', type: 'reveal', startRatio: 0.4, endRatio: 0.72, description: 'Mitokondrinin iç yapısı belirginleşir.' },
        { id: 'a01-3', target: 'atp-particles', type: 'travel', startRatio: 0.65, endRatio: 1, description: 'ATP molekülleri sahneye girer.' },
      ],
      onScreenTexts: ['HÜCRESEL SOLUNUM', "Besinlerden ATP'ye enerji dönüşümü"],
      narrationScript:
        'Bir hücre, yaşamını sürdürebilmek için sürekli enerji harcar. Peki yediğimiz besinler, hücrenin kullanabileceği enerjiye nasıl dönüşür? İşte bu sorunun cevabı, hücresel solunumda gizli.',
      narrationSegments: [
        { text: 'Bir hücre, yaşamını sürdürebilmek için sürekli enerji harcar.' },
        { text: 'Peki yediğimiz besinler, hücrenin kullanabileceği enerjiye nasıl dönüşür?' },
        { text: 'İşte bu sorunun cevabı, hücresel solunumda gizli.' },
      ],
    },

    // SAHNE 02
    {
      id: 'hs-scene-02-oksijenli-solunum-genel-model',
      order: 2,
      title: 'Oksijenli Solunumun Genel Modeli',
      subtitle: 'Üç ana evre: Glikoliz, Krebs ve ETS',
      learningObjective: 'Oksijenli solunumun genel mantığını ve üç temel evresini tanıtmak.',
      curriculumOutcome: 'BİY.10.1.7 — Oksijenli solunumun evreleri',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Glikoz ve oksijenin girişinden itibaren Glikoliz, Krebs döngüsü ve ETS adımlarının akış çizgileriyle açılması ve tepkime denkleminin sırayla tamamlanması.',
      visualElements: [
        { id: 'reactants', label: 'Glikoz ve oksijen', role: 'input' },
        { id: 'three-stages', label: 'Glikoliz, Krebs, ETS akışı', role: 'process' },
        { id: 'reaction-equation', label: 'Tepkime denklemi', role: 'output' },
      ],
      animations: [
        { id: 'a02-1', target: 'reactants', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Glikoz ve O2 molekülleri sürece girer.' },
        { id: 'a02-2', target: 'three-stages', type: 'travel', startRatio: 0.3, endRatio: 0.85, description: 'Glikoliz, Krebs ve ETS sırayla açılır.' },
        { id: 'a02-3', target: 'reaction-equation', type: 'reveal', startRatio: 0.55, endRatio: 1, description: 'Denklem ürünleri tamamlanır.' },
      ],
      onScreenTexts: ['Glikoliz', 'Krebs Döngüsü', 'ETS', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP + ısı'],
      narrationScript:
        'Oksijenli solunum, organik besinlerin oksijen varlığında parçalanarak ATP üretilmesidir. Bu süreç üç ana evreden oluşur. Bunlar glikoliz, Krebs döngüsü ve elektron taşıma sistemidir.',
      narrationSegments: [
        { text: 'Oksijenli solunum, organik besinlerin oksijen varlığında parçalanarak ATP üretilmesidir.' },
        { text: 'Bu süreç üç ana evreden oluşur.' },
        { text: 'Bunlar glikoliz, Krebs döngüsü ve elektron taşıma sistemidir.' },
      ],
    },

    // SAHNE 03
    {
      id: 'hs-scene-03-glikoliz-parcalanma',
      order: 3,
      title: 'Glikoliz: Glikozun Parçalanması',
      subtitle: '6C Glikoz → 2 × 3C Piruvat',
      learningObjective: 'Glikolizin gerçekleştiği yeri ve temel dönüşümü açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Glikoliz basamağı',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Hücre sitoplazması içinde 6 karbonlu glikoz molekülünün ortadan ikiye ayrılarak iki adet 3 karbonlu piruvat molekülüne dönüşmesi.',
      visualElements: [
        { id: 'cytoplasm-zone', label: 'Hücre zarı ve sitoplazma', role: 'background' },
        { id: 'glucose-6c', label: '6 karbonlu glikoz', role: 'hero' },
        { id: 'pyruvate-3c', label: 'İki adet 3 karbonlu piruvat', role: 'output' },
      ],
      animations: [
        { id: 'a03-1', target: 'glucose-6c', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Glikoz sitoplazmaya yerleşir.' },
        { id: 'a03-2', target: 'pyruvate-3c', type: 'transform', startRatio: 0.35, endRatio: 0.85, description: '6 karbonlu zincir iki adet 3C piruvata bölünür.' },
      ],
      onScreenTexts: ['6C Glikoz → 2 × 3C Piruvat', 'Sitoplazma · Tüm canlılarda ortak'],
      narrationScript:
        'İlk evre glikolizdir. Glikoliz, altı karbonlu glikoz molekülünün sitoplazmada parçalanarak iki adet üç karbonlu piruvat molekülüne dönüşmesidir. Bu evre tüm canlılarda ortak olarak gerçekleşir.',
      narrationSegments: [
        { text: 'İlk evre glikolizdir.' },
        { text: 'Glikoliz, altı karbonlu glikoz molekülünün sitoplazmada parçalanarak iki adet üç karbonlu piruvat molekülüne dönüşmesidir.' },
        { text: 'Bu evre tüm canlılarda ortak olarak gerçekleşir.' },
      ],
    },

    // SAHNE 04
    {
      id: 'hs-scene-04-glikoliz-atp-harcanmasi',
      order: 4,
      title: 'Glikolizde ATP Harcanması',
      subtitle: 'Başlangıç enerji yatırımı',
      learningObjective: 'Glikolizin başlangıcında ATP harcanmasını açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Glikoliz enerji yatırımı',
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'İki ATP molekülünün glikozu aktifleştirmek için fosfat aktararak ADP’ye dönüşmesi.',
      visualElements: [
        { id: 'atp-input', label: '2 ATP molekülü', role: 'input' },
        { id: 'adp-output', label: '2 ADP dönüşümü', role: 'output' },
      ],
      animations: [
        { id: 'a04-1', target: 'atp-input', type: 'travel', startRatio: 0.15, endRatio: 0.65, description: 'ATP molekülleri glikoza enerji aktarır.' },
        { id: 'a04-2', target: 'adp-output', type: 'transform', startRatio: 0.55, endRatio: 0.95, description: 'ATP simgeleri ADP’ye dönüşür.' },
      ],
      onScreenTexts: ['2 ATP HARCANIR', 'ATP → ADP + P'],
      narrationScript:
        'Glikozun parçalanmaya hazır hale gelmesi için başlangıçta iki ATP harcanır. Yani hücre bu aşamada enerji yatırımı yapar.',
      narrationSegments: [
        { text: 'Glikozun parçalanmaya hazır hale gelmesi için başlangıçta iki ATP harcanır.' },
        { text: 'Yani hücre bu aşamada enerji yatırımı yapar.' },
      ],
    },

    // SAHNE 05
    {
      id: 'hs-scene-05-glikoliz-atp-kazanci',
      order: 5,
      title: 'Glikolizde ATP Kazancı',
      subtitle: 'Brüt üretim ve net kazanç farkı',
      learningObjective: 'Brüt ATP üretimi ile net ATP kazancını ayırt etmek.',
      curriculumOutcome: 'BİY.10.1.7 — Glikolizde net ATP hesabı',
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Dört ATP molekülünün sentezlenmesi, başlangıçta harcanan iki ATP’nin düşülmesi ve net 2 ATP kazancının belirginleşmesi.',
      visualElements: [
        { id: 'gross-atp', label: '4 ATP üretilir', role: 'input' },
        { id: 'spent-atp', label: '2 ATP harcanır', role: 'warning' },
        { id: 'net-atp', label: 'NET KAZANÇ: 2 ATP', role: 'output' },
      ],
      animations: [
        { id: 'a05-1', target: 'gross-atp', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '4 ATP molekülü sırayla oluşur.' },
        { id: 'a05-2', target: 'spent-atp', type: 'highlight', startRatio: 0.35, endRatio: 0.65, description: 'Harcanan 2 ATP çıkarılır.' },
        { id: 'a05-3', target: 'net-atp', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Net kazanç 2 ATP ortaya çıkar.' },
      ],
      onScreenTexts: ['4 ATP üretilir', '2 ATP harcanır', 'NET KAZANÇ: 2 ATP'],
      narrationScript:
        'Parçalanma tepkimeleri sırasında dört ATP sentezlenir. Ancak başlangıçta iki ATP harcanmıştı. Bu nedenle glikolizin net ATP kazancı ikidir.',
      narrationSegments: [
        { text: 'Parçalanma tepkimeleri sırasında dört ATP sentezlenir.' },
        { text: 'Ancak başlangıçta iki ATP harcanmıştı.' },
        { text: 'Bu nedenle glikolizin net ATP kazancı ikidir.' },
      ],
    },

    // SAHNE 06
    {
      id: 'hs-scene-06-glikoliz-nadh-olusumu',
      order: 6,
      title: 'Glikolizde NADH Oluşumu',
      subtitle: 'Yüksek enerjili elektron taşıyıcıları',
      learningObjective: 'NAD+ koenziminin elektron ve hidrojen alarak NADH’ye dönüşmesini açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — NAD+ ve NADH görevi',
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'İki NAD+ molekülünün elektron ve hidrojen iyonlarını alarak NADH’ye indirgenmesi ve sonraki aşamalara doğru taşınması.',
      visualElements: [
        { id: 'nad-plus', label: '2 NAD⁺ koenzimi', role: 'input' },
        { id: 'electron-transfer', label: 'Elektron ve H⁺ aktarımı', role: 'process' },
        { id: 'nadh-carrier', label: '2 NADH taşıyıcısı', role: 'output' },
      ],
      animations: [
        { id: 'a06-1', target: 'nad-plus', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'NAD+ molekülleri görünür.' },
        { id: 'a06-2', target: 'electron-transfer', type: 'travel', startRatio: 0.3, endRatio: 0.7, description: 'Elektron ve hidrojenler NAD+ molekülüne aktarılır.' },
        { id: 'a06-3', target: 'nadh-carrier', type: 'move', startRatio: 0.65, endRatio: 1, description: 'NADH molekülleri sonraki aşamaya hareket eder.' },
      ],
      onScreenTexts: ['2 NAD⁺ + 4e⁻ + 4H⁺ → 2 NADH + 2H⁺', '2 NADH'],
      narrationScript:
        'Glikoliz sırasında iki NADH molekülü de oluşur. NAD+ koenzimi elektron ve hidrojen alarak indirgenir ve NADH’ye dönüşür. Böylece yüksek enerjili elektronlar sonraki aşamalarda kullanılmak üzere taşınır.',
      narrationSegments: [
        { text: 'Glikoliz sırasında iki NADH molekülü de oluşur.' },
        { text: 'NAD artı koenzimi elektron ve hidrojen alarak indirgenir ve NADH’ye dönüşür.' },
        { text: 'Böylece yüksek enerjili elektronlar sonraki aşamalarda kullanılmak üzere taşınır.' },
      ],
    },

    // SAHNE 07
    {
      id: 'hs-scene-07-piruvat-oksidasyonu',
      order: 7,
      title: 'Piruvat Oksidasyonu',
      subtitle: 'Mitokondri matriksine geçiş ve Asetil-CoA',
      learningObjective: 'Piruvatın Asetil-CoA’ya dönüşümünü açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Piruvat oksidasyonu',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        '3 karbonlu piruvatın mitokondri matriksine geçmesi, 1 karbonun CO2 olarak ayrılması ve kalan 2 karbonun Koenzim A ile Asetil-CoA oluşturması.',
      visualElements: [
        { id: 'mito-entry', label: 'Mitokondri matriksine geçiş', role: 'hero' },
        { id: 'co2-release', label: 'CO₂ ayrılması', role: 'effect' },
        { id: 'acetyl-coa', label: '2C Asetil-CoA oluşumu', role: 'output' },
      ],
      animations: [
        { id: 'a07-1', target: 'mito-entry', type: 'travel', startRatio: 0, endRatio: 0.35, description: 'Piruvat mitokondri matriksine girer.' },
        { id: 'a07-2', target: 'co2-release', type: 'move', startRatio: 0.35, endRatio: 0.65, description: '1 karbon CO2 olarak ayrılır.' },
        { id: 'a07-3', target: 'acetyl-coa', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Koenzim A bağlanarak Asetil-CoA oluşur.' },
      ],
      onScreenTexts: ['3C Piruvat → 2C Asetil-CoA + CO₂'],
      narrationScript:
        'Glikoliz sonunda oluşan piruvatlar, ökaryot hücrelerde mitokondri matrisine geçer. Burada her piruvattan bir karbondioksit ayrılır. Geriye kalan iki karbonlu yapı, koenzim A ile birleşerek Asetil-CoA oluşturur.',
      narrationSegments: [
        { text: 'Glikoliz sonunda oluşan piruvatlar, ökaryot hücrelerde mitokondri matrisine geçer.' },
        { text: 'Burada her piruvattan bir karbondioksit ayrılır.' },
        { text: 'Geriye kalan iki karbonlu yapı, koenzim A ile birleşerek Asetil koenzim A oluşturur.' },
      ],
    },

    // SAHNE 08
    {
      id: 'hs-scene-08-krebs-baslamasi',
      order: 8,
      title: 'Krebs Döngüsünün Başlaması',
      subtitle: '4C + 2C → 6C Sitrik Asit',
      learningObjective: 'Asetil-CoA’nın dört karbonlu bileşikle birleşmesini açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Krebs döngüsüne giriş',
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Mitokondri matriksinde 2 karbonlu Asetil-CoA’nın 4 karbonlu bileşikle birleşerek 6 karbonlu sitrik asit oluşturması.',
      visualElements: [
        { id: 'four-carbon', label: '4 karbonlu bileşik', role: 'input' },
        { id: 'acetyl-group', label: '2 karbonlu Asetil-CoA', role: 'input' },
        { id: 'citric-acid', label: '6C Sitrik asit', role: 'output' },
      ],
      animations: [
        { id: 'a08-1', target: 'four-carbon', type: 'reveal', startRatio: 0, endRatio: 0.35, description: '4C bileşik görünür.' },
        { id: 'a08-2', target: 'acetyl-group', type: 'travel', startRatio: 0.25, endRatio: 0.6, description: 'Asetil-CoA 4C bileşiğe yaklaşır.' },
        { id: 'a08-3', target: 'citric-acid', type: 'transform', startRatio: 0.55, endRatio: 1, description: '6C sitrik asit oluşup döngüye girer.' },
      ],
      onScreenTexts: ['4C + 2C → 6C Sitrik Asit'],
      narrationScript:
        'Asetil-CoA, mitokondri matrisinde bulunan dört karbonlu bir bileşikle birleşir. Böylece altı karbonlu sitrik asit oluşur ve Krebs döngüsü başlar.',
      narrationSegments: [
        { text: 'Asetil koenzim A, mitokondri matrisinde bulunan dört karbonlu bir bileşikle birleşir.' },
        { text: 'Böylece altı karbonlu sitrik asit oluşur ve Krebs döngüsü başlar.' },
      ],
    },

    // SAHNE 09
    {
      id: 'hs-scene-09-krebs-madde-donusumleri',
      order: 9,
      title: 'Krebs Döngüsünde Madde Dönüşümleri',
      subtitle: 'Döngüsel tepkimeler ve koenzim yüklenmesi',
      learningObjective: 'Krebs döngüsünün döngüsel tepkimeler şeklinde gerçekleştiğini açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Krebs döngüsü mekanizması',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Dairesel Krebs yolu boyunca ara moleküllerin dönüşmesi, CO2 çıkışları, NADH ve FADH2 oluşumu ile başlangıç bileşiğinin yenilenmesi.',
      visualElements: [
        { id: 'krebs-ring', label: 'Krebs tepkime çemberi', role: 'hero' },
        { id: 'co2-exits', label: 'CO₂ çıkışları', role: 'output' },
        { id: 'nadh-fadh2', label: 'NADH ve FADH₂ oluşumu', role: 'output' },
      ],
      animations: [
        { id: 'a09-1', target: 'krebs-ring', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Molekül dairesel yolda ilerler.' },
        { id: 'a09-2', target: 'co2-exits', type: 'move', startRatio: 0.25, endRatio: 0.6, description: 'Karbondioksit molekülleri ayrılır.' },
        { id: 'a09-3', target: 'nadh-fadh2', type: 'transform', startRatio: 0.45, endRatio: 0.95, description: 'NADH ve FADH2 sentezlenir.' },
      ],
      onScreenTexts: ['CO₂ Çıkışı', 'NAD⁺ → NADH', 'FAD → FADH₂'],
      narrationScript:
        'Krebs döngüsünde moleküller bir dizi dönüşüm geçirir. Bu sırada karbondioksit açığa çıkar. Elektron ve hidrojen taşıyan NADH ile FADH2 molekülleri oluşur.',
      narrationSegments: [
        { text: 'Krebs döngüsünde moleküller bir dizi dönüşüm geçirir.' },
        { text: 'Bu sırada karbondioksit açığa çıkar.' },
        { text: 'Elektron ve hidrojen taşıyan NADH ile FADH iki molekülleri oluşur.' },
      ],
    },

    // SAHNE 10
    {
      id: 'hs-scene-10-krebs-toplam-kazanc',
      order: 10,
      title: 'Krebs Döngüsünde Toplam Kazanç',
      subtitle: '1 Glikoz = 2 Asetil-CoA = 2 Döngü',
      learningObjective: 'Bir glikoz molekülü için Krebs döngüsünün iki kez gerçekleştiğini ve toplam ürünlerini kavratmak.',
      curriculumOutcome: 'BİY.10.1.7 — Bir glikoz başına Krebs ürünleri',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'İki Asetil-CoA molekülünün sırayla iki Krebs döngüsüne girmesi ve toplam 2 ATP, 6 NADH, 2 FADH2, 4 CO2 ürünlerinin sırayla açılması.',
      visualElements: [
        { id: 'two-cycles', label: 'İki Krebs döngüsü', role: 'process' },
        { id: 'krebs-totals', label: '2 ATP, 6 NADH, 2 FADH₂, 4 CO₂', role: 'output' },
      ],
      animations: [
        { id: 'a10-1', target: 'two-cycles', type: 'orbit', startRatio: 0, endRatio: 0.45, description: 'İki Asetil-CoA iki döngüyü çalıştırır.' },
        { id: 'a10-2', target: 'krebs-totals', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Dört ürün grubu sırayla görünür.' },
      ],
      onScreenTexts: ['2 ATP', '6 NADH', '2 FADH₂', '4 CO₂'],
      narrationScript:
        'Bir glikoz molekülünden iki piruvat oluştuğu için Krebs döngüsü iki kez gerçekleşir. İki döngünün toplamında iki ATP, altı NADH, iki FADH2 ve dört karbondioksit molekülü açığa çıkar.',
      narrationSegments: [
        { text: 'Bir glikoz molekülünden iki piruvat oluştuğu için Krebs döngüsü iki kez gerçekleşir.' },
        { text: 'İki döngünün toplamında iki ATP,' },
        { text: 'altı NADH,' },
        { text: 'iki FADH iki' },
        { text: 've dört karbondioksit molekülü açığa çıkar.' },
      ],
    },

    // SAHNE 11
    {
      id: 'hs-scene-11-ets-elektronlarin-yolculugu',
      order: 11,
      title: 'ETS: Elektronların Yolculuğu',
      subtitle: 'Mitokondri krista zarı ve elektron aktarımı',
      learningObjective: 'Elektron taşıma sisteminin yerini ve çalışma mantığını açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — ETS konumu ve elektron akışı',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Mitokondri TEM görüntüsü ve kıvrımlı krista zarı üzerindeki ETS protein kompleksleri boyunca NADH ve FADH2’den gelen elektronların ilerlemesi.',
      visualElements: [
        { id: 'mitochondria-tem', label: 'Mitokondri elektron mikroskobu', role: 'hero' },
        { id: 'cristae-membrane', label: 'Krista zarı ve ETS kompleksleri', role: 'diagram' },
        { id: 'electron-flow', label: 'Elektron akışı', role: 'process' },
      ],
      animations: [
        { id: 'a11-1', target: 'cristae-membrane', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Krista zarı ve protein kompleksleri belirginleşir.' },
        { id: 'a11-2', target: 'electron-flow', type: 'travel', startRatio: 0.45, endRatio: 1, description: 'Elektronlar ETS kompleksleri boyunca ilerler.' },
      ],
      onScreenTexts: ['Ökaryotlarda: Krista Zarı', 'Prokaryotlarda: Hücre Zarı Katlanmaları'],
      narrationScript:
        'Şimdi en fazla ATP’nin üretildiği aşamaya geldik: Elektron taşıma sistemi. Ökaryotlarda ETS, mitokondrinin krista zarında bulunur. Prokaryotlarda ise hücre zarının katlanmalarında yer alır.',
      narrationSegments: [
        { text: 'Şimdi en fazla ATP’nin üretildiği aşamaya geldik: Elektron taşıma sistemi.' },
        { text: 'Ökaryotlarda ETS, mitokondrinin krista zarında bulunur.' },
        { text: 'Prokaryotlarda ise hücre zarının katlanmalarında yer alır.' },
      ],
    },

    // SAHNE 12
    {
      id: 'hs-scene-12-ets-atp-sentezi',
      order: 12,
      title: "ETS'de ATP Sentezi",
      subtitle: 'Proton gradyanı ve ATP sentaz',
      learningObjective: 'Elektron akışı, proton gradyanı ve ATP sentezi arasındaki ilişkiyi açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Kemiozmotik ATP sentezi',
      phase: 'sistem-mantigi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Elektronlar ilerledikçe zarlar arası boşlukta H+ protonlarının birikmesi ve protonların ATP sentazdan matrikse geçerken ADP + P’den ATP üretmesi.',
      visualElements: [
        { id: 'proton-pumping', label: 'Protonların zarın bir tarafında birikmesi', role: 'process' },
        { id: 'atp-synthase', label: 'ATP sentaz enzimi', role: 'hero' },
        { id: 'atp-synthesis', label: 'ADP + P → ATP sentezi', role: 'output' },
      ],
      animations: [
        { id: 'a12-1', target: 'proton-pumping', type: 'move', startRatio: 0, endRatio: 0.45, description: 'Protonlar zarın bir tarafına pompalanır.' },
        { id: 'a12-2', target: 'atp-synthase', type: 'orbit', startRatio: 0.45, endRatio: 0.85, description: 'Protonlar ATP sentaz üzerinden matrikse geçer.' },
        { id: 'a12-3', target: 'atp-synthesis', type: 'transform', startRatio: 0.65, endRatio: 1, description: 'Yüksek miktarda ATP üretilir.' },
      ],
      onScreenTexts: ['Proton Gradyanı', 'ATP Sentaz', 'ADP + P → Yüksek Miktarda ATP'],
      narrationScript:
        'Elektronlar taşıyıcı proteinler boyunca ilerlerken enerji açığa çıkar. Bu enerjiyle protonlar zarın bir tarafında biriktirilir. Oluşan proton gradyanı, ATP sentez mekanizmasını çalıştırır ve yüksek miktarda ATP üretilir.',
      narrationSegments: [
        { text: 'Elektronlar taşıyıcı proteinler boyunca ilerlerken enerji açığa çıkar.' },
        { text: 'Bu enerjiyle protonlar zarın bir tarafında biriktirilir.' },
        { text: 'Oluşan proton gradyanı, ATP sentez mekanizmasını çalıştırır ve yüksek miktarda ATP üretilir.' },
      ],
    },

    // SAHNE 13
    {
      id: 'hs-scene-13-oksijenin-gorevi-ve-su',
      order: 13,
      title: 'Oksijenin Görevi ve Su Oluşumu',
      subtitle: 'Son elektron alıcısı: O₂',
      learningObjective: 'Oksijenin ETS’deki son elektron alıcısı olduğunu açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Oksijenin rolü ve su oluşumu',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'ETS sonundaki elektronların ve hidrojen iyonlarının O2 molekülü tarafından kabul edilerek H2O molekülüne dönüşmesi.',
      visualElements: [
        { id: 'terminal-electrons', label: 'Son taşıyıcıdaki elektronlar', role: 'input' },
        { id: 'oxygen-acceptor', label: 'O₂ son elektron alıcısı', role: 'hero' },
        { id: 'water-product', label: 'H₂O oluşumu', role: 'output' },
      ],
      animations: [
        { id: 'a13-1', target: 'oxygen-acceptor', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Oksijen molekülü ETS sonuna gelir.' },
        { id: 'a13-2', target: 'water-product', type: 'transform', startRatio: 0.4, endRatio: 0.95, description: 'Elektron ve H+ birleşerek su oluşturur.' },
      ],
      onScreenTexts: ['SON ELEKTRON ALICISI: O₂', 'ÜRÜN: H₂O'],
      narrationScript:
        'ETS’nin sonunda oksijen görev alır. Oksijen, elektronları ve hidrojen iyonlarını kabul ederek su molekülünün oluşmasını sağlar. Bu nedenle oksijenli solunumda oksijenin önemli bir görevi vardır.',
      narrationSegments: [
        { text: 'ETS’nin sonunda oksijen görev alır.' },
        { text: 'Oksijen, elektronları ve hidrojen iyonlarını kabul ederek su molekülünün oluşmasını sağlar.' },
        { text: 'Bu nedenle oksijenli solunumda oksijenin önemli bir görevi vardır.' },
      ],
    },

    // SAHNE 14
    {
      id: 'hs-scene-14-uc-evrenin-karsilastirilmasi',
      order: 14,
      title: 'Üç Evrenin Karşılaştırılması',
      subtitle: 'Hücresel bölgeler ve prokaryot farkı',
      learningObjective: 'Glikoliz, Krebs ve ETS’nin gerçekleştiği yerleri ve görevlerini karşılaştırmak.',
      curriculumOutcome: 'BİY.10.1.7 — Evrelerin hücresel konumları',
      phase: 'karsilastirma',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ökaryot hücre şeması ve karşılaştırma tablosunda Glikoliz (Sitoplazma), Krebs (Matriks) ve ETS (Krista) konumlarının sırayla işaretlenmesi; prokaryot notunun eklenmesi.',
      visualElements: [
        { id: 'cell-locations', label: 'Sitoplazma, matriks, krista konumları', role: 'diagram' },
        { id: 'stage-table', label: 'Üç evre karşılaştırma tablosu', role: 'comparison' },
      ],
      animations: [
        { id: 'a14-1', target: 'cell-locations', type: 'highlight', startRatio: 0.15, endRatio: 0.75, description: 'Üç konum sırayla vurgulanır.' },
        { id: 'a14-2', target: 'stage-table', type: 'reveal', startRatio: 0.25, endRatio: 0.95, description: 'Tablo satırları ve prokaryot bilgisi açılır.' },
      ],
      onScreenTexts: ['Glikoliz → Sitoplazma', 'Krebs → Matriks', 'ETS → Krista Zarı'],
      narrationScript:
        'Hücresel solunumun üç evresini birlikte düşünelim. Glikoliz sitoplazmada gerçekleşir. Krebs döngüsü mitokondri matrisinde gerçekleşir. Elektron taşıma sistemi ise mitokondrinin krista zarında görev yapar. Prokaryotlarda mitokondri bulunmadığı için ETS hücre zarının katlanmalarında yer alır.',
      narrationSegments: [
        { text: 'Hücresel solunumun üç evresini birlikte düşünelim.' },
        { text: 'Glikoliz sitoplazmada gerçekleşir.' },
        { text: 'Krebs döngüsü mitokondri matrisinde gerçekleşir.' },
        { text: 'Elektron taşıma sistemi ise mitokondrinin krista zarında görev yapar.' },
        { text: 'Prokaryotlarda mitokondri bulunmadığı için ETS hücre zarının katlanmalarında yer alır.' },
      ],
    },

    // SAHNE 15
    {
      id: 'hs-scene-15-oksijensiz-solunum-nedir',
      order: 15,
      title: 'Oksijensiz Solunum Nedir?',
      subtitle: 'Son elektron alıcısı O₂ değildir',
      learningObjective: 'Oksijensiz solunumun temel mekanizmasını tanıtmak.',
      curriculumOutcome: 'BİY.10.1.7 — Oksijensiz solunum ve inorganik alıcılar',
      phase: 'kavram-ayrimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Bakteri elektron mikroskobu görüntüsü eşliğinde hücre zarındaki ETS’den çıkan elektronların nitrat, sülfat, CO2 veya Fe3+ gibi inorganik alıcılara aktarılması.',
      visualElements: [
        { id: 'bacteria-tem', label: 'Bakteri elektron mikroskobu görüntüsü', role: 'hero' },
        { id: 'inorganic-acceptors', label: 'Nitrat, sülfat, CO₂, Fe³⁺', role: 'output' },
      ],
      animations: [
        { id: 'a15-1', target: 'bacteria-tem', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Bakteri hücresi ve oksijensiz ortam açılır.' },
        { id: 'a15-2', target: 'inorganic-acceptors', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'İnorganik son elektron alıcıları gösterilir.' },
      ],
      onScreenTexts: ['SON ELEKTRON ALICISI O₂ DEĞİLDİR', 'Nitrat · Sülfat · CO₂ · Fe³⁺'],
      narrationScript:
        'Peki oksijen bulunmayan bir ortamda yaşayan bazı canlılar nasıl enerji elde eder? Bazı bakteriler ve metanojenik arkeler, oksijen yerine farklı inorganik maddeleri kullanarak hücresel solunum gerçekleştirebilir. Bu süreçte son elektron alıcısı olarak nitrat, sülfat, karbondioksit veya demir gibi maddeler kullanılabilir.',
      narrationSegments: [
        { text: 'Peki oksijen bulunmayan bir ortamda yaşayan bazı canlılar nasıl enerji elde eder?' },
        { text: 'Bazı bakteriler ve metanojenik arkeler, oksijen yerine farklı inorganik maddeleri kullanarak hücresel solunum gerçekleştirebilir.' },
        { text: 'Bu süreçte son elektron alıcısı olarak nitrat, sülfat, karbondioksit veya demir gibi maddeler kullanılabilir.' },
      ],
    },

    // SAHNE 16
    {
      id: 'hs-scene-16-oksijensiz-solunumda-ets',
      order: 16,
      title: 'Oksijensiz Solunumda ETS',
      subtitle: 'Fermantasyondan temel farkı',
      learningObjective: 'Oksijensiz solunumda da ETS kullanıldığını ve fermantasyondan farklı olduğunu göstermek.',
      curriculumOutcome: 'BİY.10.1.7 — Oksijensiz solunum ile fermantasyon ayrımı',
      phase: 'kavram-ayrimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Bakteri hücre zarı üzerindeki ETS’de proton gradyanı ve ATP sentezinin gerçekleşmesi; ETS kullanmayan fermantasyonla karşılaştırma.',
      visualElements: [
        { id: 'anaerobic-ets', label: 'Bakteri zarında ETS ve proton gradyanı', role: 'hero' },
        { id: 'fermentation-diff', label: 'Fermantasyonda ETS yok', role: 'comparison' },
      ],
      animations: [
        { id: 'a16-1', target: 'anaerobic-ets', type: 'travel', startRatio: 0, endRatio: 0.65, description: 'ETS elektron akışı ve ATP sentezi çalışır.' },
        { id: 'a16-2', target: 'fermentation-diff', type: 'compare', startRatio: 0.65, endRatio: 1, description: 'Fermantasyon ile ETS farkı gösterilir.' },
      ],
      onScreenTexts: ['Oksijensiz Solunum: ETS Var', 'Fermantasyon: ETS Yok'],
      narrationScript:
        'Oksijensiz solunum yapan canlılarda da elektron taşıma sistemi çalışır. Elektronların aktarılması sırasında proton gradyanı oluşur ve bu enerji kullanılarak ATP sentezlenir. Bu nedenle oksijensiz solunum, ETS kullanmayan fermantasyondan farklıdır.',
      narrationSegments: [
        { text: 'Oksijensiz solunum yapan canlılarda da elektron taşıma sistemi çalışır.' },
        { text: 'Elektronların aktarılması sırasında proton gradyanı oluşur ve bu enerji kullanılarak ATP sentezlenir.' },
        { text: 'Bu nedenle oksijensiz solunum, ETS kullanmayan fermantasyondan farklıdır.' },
      ],
    },

    // SAHNE 17
    {
      id: 'hs-scene-17-enerji-verimliligi',
      order: 17,
      title: 'Enerji Verimliliği Karşılaştırması',
      subtitle: 'Oksijenli > Oksijensiz > Fermantasyon',
      learningObjective: 'Oksijenli solunum, oksijensiz solunum ve fermantasyon arasındaki enerji verimliliği ilişkisini açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Solunum yollarının nitel enerji verimliliği',
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Üç enerji üretim yolunun nitel verimlilik çubuklarının sırayla yükselmesi: Fermantasyon (en düşük) < Oksijensiz Solunum (orta) < Oksijenli Solunum (en yüksek).',
      visualElements: [
        { id: 'efficiency-bars', label: 'Nitel ATP verimlilik grafiği', role: 'visualization' },
      ],
      animations: [
        { id: 'a17-1', target: 'efficiency-bars', type: 'reveal', startRatio: 0.1, endRatio: 0.95, description: 'Üç karşılaştırma çubuğu sırayla yükselir.' },
      ],
      onScreenTexts: ['Fermantasyon (ETS Yok)', 'Oksijensiz Solunum (ETS Var)', 'Oksijenli Solunum (En Yüksek)'],
      narrationScript:
        'Oksijensiz solunumda ETS kullanıldığı için fermantasyona göre daha fazla ATP sentezlenir. Ancak oksijenin elektron çekim gücü daha yüksektir. Bu nedenle oksijensiz solunumda elde edilen ATP miktarı oksijenli solunuma göre daha azdır.',
      narrationSegments: [
        { text: 'Oksijensiz solunumda ETS kullanıldığı için fermantasyona göre daha fazla ATP sentezlenir.' },
        { text: 'Ancak oksijenin elektron çekim gücü daha yüksektir.' },
        { text: 'Bu nedenle oksijensiz solunumda elde edilen ATP miktarı oksijenli solunuma göre daha azdır.' },
      ],
    },

    // SAHNE 18
    {
      id: 'hs-scene-18-besinlerin-solunuma-katilmasi',
      order: 18,
      title: 'Besinlerin Solunuma Katılması',
      subtitle: 'Polimerlerden monomerlere ayrılma',
      learningObjective: 'Karbohidrat, yağ ve proteinlerin hücresel solunuma katılabilmek için monomerlerine ayrıldığını açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Farklı besin gruplarından enerji eldesi',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Karbohidrat, yağ ve protein besinlerinin gerçek fotoğraflarının sırayla açılıp glikoz, gliserol + yağ asidi ve amino asit monomerlerine ayrılması.',
      visualElements: [
        { id: 'carbs-card', label: 'Karbohidratlar → Glikoz', role: 'example' },
        { id: 'fats-card', label: 'Yağlar → Gliserol + Yağ Asitleri', role: 'example' },
        { id: 'proteins-card', label: 'Proteinler → Amino Asitler', role: 'example' },
      ],
      animations: [
        { id: 'a18-1', target: 'carbs-card', type: 'reveal', startRatio: 0.25, endRatio: 0.5, description: 'Karbohidrat kartı ve glikoz dönüşümü açılır.' },
        { id: 'a18-2', target: 'fats-card', type: 'reveal', startRatio: 0.45, endRatio: 0.72, description: 'Yağ kartı ve yapı taşları açılır.' },
        { id: 'a18-3', target: 'proteins-card', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Protein kartı ve amino asitler açılır.' },
      ],
      onScreenTexts: ['Karbohidrat → Glikoz', 'Yağ → Gliserol + Yağ Asidi', 'Protein → Amino Asit'],
      narrationScript:
        'Hücreler enerji elde etmek için yalnızca glikoz kullanmaz. Karbohidratlar, yağlar ve proteinler de hücresel solunumda kullanılabilir. Ancak bu besinlerin öncelikle yapı taşlarına ayrılması gerekir.',
      narrationSegments: [
        { text: 'Hücreler enerji elde etmek için yalnızca glikoz kullanmaz.' },
        { text: 'Karbohidratlar, yağlar ve proteinler de hücresel solunumda kullanılabilir.' },
        { text: 'Ancak bu besinlerin öncelikle yapı taşlarına ayrılması gerekir.' },
      ],
    },

    // SAHNE 19
    {
      id: 'hs-scene-19-glikoz-ve-gliserol-katilimi',
      order: 19,
      title: 'Glikoz ve Gliserolün Katılımı',
      subtitle: 'Glikoliz giriş noktaları',
      learningObjective: 'Glikoz ve gliserolün glikolize hangi noktalardan katıldığını açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Glikoz ve gliserolün katılım basamakları',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Glikozun doğrudan glikolizin başlangıcına, gliserolün ise glikolizin ara basamaklarına yönelerek aynı metabolik yola bağlanması.',
      visualElements: [
        { id: 'glucose-entry', label: 'Glikoz → Glikoliz başlangıcı', role: 'input' },
        { id: 'glycerol-entry', label: 'Gliserol → Glikoliz ara basamakları', role: 'input' },
      ],
      animations: [
        { id: 'a19-1', target: 'glucose-entry', type: 'travel', startRatio: 0, endRatio: 0.5, description: 'Glikoz glikolizin başına girer.' },
        { id: 'a19-2', target: 'glycerol-entry', type: 'travel', startRatio: 0.45, endRatio: 0.95, description: 'Gliserol ara basamağa bağlanır.' },
      ],
      onScreenTexts: ['GLİKOZ → GLİKOLİZ', 'GLİSEROL → GLİKOLİZ ARA BASAMAKLARI'],
      narrationScript:
        'Karbohidratların yapı taşı olan glikoz, hücresel solunuma doğrudan glikoliz evresinden katılır. Yağların parçalanmasıyla oluşan gliserol ise glikolizin ara basamaklarından sürece dahil olur.',
      narrationSegments: [
        { text: 'Karbohidratların yapı taşı olan glikoz, hücresel solunuma doğrudan glikoliz evresinden katılır.' },
        { text: 'Yağların parçalanmasıyla oluşan gliserol ise glikolizin ara basamaklarından sürece dahil olur.' },
      ],
    },

    // SAHNE 20
    {
      id: 'hs-scene-20-yag-asitlerinin-katilimi',
      order: 20,
      title: 'Yağ Asitlerinin Katılımı',
      subtitle: 'Asetil-CoA üzerinden Krebs ve yüksek ATP potansiyeli',
      learningObjective: 'Yağ asitlerinin Asetil-CoA üzerinden Krebs döngüsüne katılmasını açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Yağların solunuma katılımı ve enerji farkı',
      phase: 'kavram-ogretimi',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Yağ asidi zincirlerinin 2 karbonlu Asetil-CoA birimlerine bölünerek Krebs döngüsüne girmesi ve bol C-H bağı nedeniyle yaklaşık 2 kat ATP potansiyelinin gösterilmesi.',
      visualElements: [
        { id: 'fatty-acid-acetyl', label: 'Yağ asitleri → Asetil-CoA → Krebs', role: 'process' },
        { id: 'ch-bonds', label: 'YAĞLAR ≈ 2 KAT ATP', role: 'comparison' },
      ],
      animations: [
        { id: 'a20-1', target: 'fatty-acid-acetyl', type: 'travel', startRatio: 0, endRatio: 0.55, description: 'Yağ asitleri Asetil-CoA’ya dönüşüp Krebs’e girer.' },
        { id: 'a20-2', target: 'ch-bonds', type: 'compare', startRatio: 0.55, endRatio: 1, description: 'Karbohidratlarla enerji potansiyeli karşılaştırılır.' },
      ],
      onScreenTexts: ['Yağ Asitleri → Asetil-CoA → Krebs', 'Eşit Miktarda YAĞLAR ≈ 2 KAT ATP'],
      narrationScript:
        'Yağların diğer parçalanma ürünü olan yağ asitleri, iki karbonlu Asetil-CoA moleküllerine dönüştürülür. Daha sonra Krebs döngüsüne katılır. Yağlar bol miktarda karbon-hidrojen bağı içerdiği için parçalanırken daha fazla oksijen tüketir. Eşit miktardaki karbohidratlara kıyasla yaklaşık iki kat daha fazla ATP üretebilir.',
      narrationSegments: [
        { text: 'Yağların diğer parçalanma ürünü olan yağ asitleri, iki karbonlu Asetil koenzim A moleküllerine dönüştürülür.' },
        { text: 'Daha sonra Krebs döngüsüne katılır.' },
        { text: 'Yağlar bol miktarda karbon-hidrojen bağı içerdiği için parçalanırken daha fazla oksijen tüketir.' },
        { text: 'Eşit miktardaki karbohidratlara kıyasla yaklaşık iki kat daha fazla ATP üretebilir.' },
      ],
    },

    // SAHNE 21
    {
      id: 'hs-scene-21-proteinlerin-katilmasi-deaminasyon',
      order: 21,
      title: 'Proteinlerin Solunuma Katılması',
      subtitle: 'Deaminasyon ve amonyak (NH₃) çıkışı',
      learningObjective: 'Amino asitlerin deaminasyon sürecini ve farklı basamaklardan solunuma katılmasını açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Proteinlerin solunuma katılımı ve deaminasyon',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Protein zincirinin amino asitlere ayrılması, amino grubunun koparak NH3 oluşturması ve kalan karbon iskeletinin belirginleşmesi.',
      visualElements: [
        { id: 'amino-acid-zoom', label: 'Amino asit molekülü', role: 'hero' },
        { id: 'nh3-release', label: 'DEAMİNASYON → NH₃', role: 'effect' },
        { id: 'carbon-skeleton', label: 'Karbon iskeleti', role: 'output' },
      ],
      animations: [
        { id: 'a21-1', target: 'amino-acid-zoom', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Amino asit molekülü yakınlaştırılır.' },
        { id: 'a21-2', target: 'nh3-release', type: 'move', startRatio: 0.35, endRatio: 0.72, description: 'Amino grubu NH3 olarak ayrılır.' },
        { id: 'a21-3', target: 'carbon-skeleton', type: 'highlight', startRatio: 0.72, endRatio: 1, description: 'Karbon iskeleti solunuma hazır hale gelir.' },
      ],
      onScreenTexts: ['DEAMİNASYON → NH₃', 'Karbon İskeleti → Solunum'],
      narrationScript:
        'Proteinler sindirildiğinde amino asitler açığa çıkar. Ancak amino asitler solunum tepkimelerine katılmadan önce amino gruplarını kaybeder. Bu olaya deaminasyon denir. Bu işlem sonucunda amonyak açığa çıkar. Amino asitlerin karbon iskeletleri ise karbon sayılarına göre farklı basamaklardan solunuma katılır.',
      narrationSegments: [
        { text: 'Proteinler sindirildiğinde amino asitler açığa çıkar.' },
        { text: 'Ancak amino asitler solunum tepkimelerine katılmadan önce amino gruplarını kaybeder.' },
        { text: 'Bu olaya deaminasyon denir.' },
        { text: 'Bu işlem sonucunda amonyak açığa çıkar.' },
        { text: 'Amino asitlerin karbon iskeletleri ise karbon sayılarına göre farklı basamaklardan solunuma katılır.' },
      ],
    },

    // SAHNE 22
    {
      id: 'hs-scene-22-amino-asit-katilim-noktalari',
      order: 22,
      title: 'Amino Asitlerin Katılım Noktaları',
      subtitle: 'Karbon sayısına göre üç farklı giriş',
      learningObjective: 'Amino asitlerin karbon sayılarına göre solunumun farklı basamaklarına katıldığını açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Amino asit karbon sayısına göre katılım',
      phase: 'kavram-ogretimi',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#E11D48',
      backgroundGradient: BIO_BG,
      visualDescription:
        '3C amino asitlerin piruvata, 2C amino asitlerin Asetil-CoA’ya, 4C ve üzeri amino asitlerin Krebs ara bileşiklerine sırayla bağlanması.',
      visualElements: [
        { id: 'aa-3c', label: '3C → PİRUVAT', role: 'input' },
        { id: 'aa-2c', label: '2C → ASETİL-CoA', role: 'input' },
        { id: 'aa-4c', label: '4C VE ÜZERİ → KREBS', role: 'input' },
      ],
      animations: [
        { id: 'a22-1', target: 'aa-3c', type: 'travel', startRatio: 0, endRatio: 0.35, description: '3C amino asit piruvata yönelir.' },
        { id: 'a22-2', target: 'aa-2c', type: 'travel', startRatio: 0.35, endRatio: 0.68, description: '2C amino asit Asetil-CoA’ya yönelir.' },
        { id: 'a22-3', target: 'aa-4c', type: 'travel', startRatio: 0.65, endRatio: 1, description: '4C+ amino asit Krebs döngüsüne katılır.' },
      ],
      onScreenTexts: ['3C → PİRUVAT', '2C → ASETİL-CoA', '4C VE ÜZERİ → KREBS ARA BİLEŞİKLERİ'],
      narrationScript:
        'Üç karbonlu amino asitler piruvat düzeyinden solunuma katılır. İki karbonlu amino asitler Asetil-CoA üzerinden sürece dahil olur. Dört ve daha fazla karbonlu amino asitler ise Krebs döngüsündeki ara bileşiklerden solunuma katılır.',
      narrationSegments: [
        { text: 'Üç karbonlu amino asitler piruvat düzeyinden solunuma katılır.' },
        { text: 'İki karbonlu amino asitler Asetil koenzim A üzerinden sürece dahil olur.' },
        { text: 'Dört ve daha fazla karbonlu amino asitler ise Krebs döngüsündeki ara bileşiklerden solunuma katılır.' },
      ],
    },

    // SAHNE 23
    {
      id: 'hs-scene-23-besin-gruplari-karsilastirmasi',
      order: 23,
      title: 'Besin Gruplarının Karşılaştırılması',
      subtitle: 'İlk tercih edilen besin: Glikoz',
      learningObjective: 'Üç besin grubunun solunuma katılma yollarını karşılaştırmak.',
      curriculumOutcome: 'BİY.10.1.8 — Besin gruplarının benzerlik ve farklılıkları',
      phase: 'karsilastirma',
      durationSec: 27,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Karbohidrat, yağ ve protein gerçek görsellerinin metabolik giriş noktalarına bağlanması ve ilk tercih edilen besinin glikoz olduğunun vurgulanması.',
      visualElements: [
        { id: 'food-photos', label: 'Üç besin grubu fotoğrafları', role: 'example' },
        { id: 'unified-entry', label: 'Ortak solunum modeli', role: 'diagram' },
      ],
      animations: [
        { id: 'a23-1', target: 'food-photos', type: 'reveal', startRatio: 0.15, endRatio: 0.85, description: 'Üç besinin giriş yolları sırayla açılır.' },
        { id: 'a23-2', target: 'unified-entry', type: 'highlight', startRatio: 0.65, endRatio: 1, description: 'Ortak solunum modeli tamamlanır.' },
      ],
      onScreenTexts: ['Glikoz → Glikoliz', 'Gliserol & Yağ Asidi', 'Amino Asitler', 'İlk Tercih: Glikoz'],
      narrationScript:
        'Şimdi üç besin grubunun solunuma katılma yollarını karşılaştıralım. Karbohidratların yapı taşı glikoz doğrudan glikolize girer. Yağların gliserol kısmı glikolizin ara basamaklarına, yağ asitleri ise Asetil-CoA üzerinden Krebs döngüsüne katılır. Proteinlerden oluşan amino asitler ise deaminasyondan sonra farklı solunum basamaklarına dahil olabilir.',
      narrationSegments: [
        { text: 'Şimdi üç besin grubunun solunuma katılma yollarını karşılaştıralım.' },
        { text: 'Karbohidratların yapı taşı glikoz doğrudan glikolize girer.' },
        { text: 'Yağların gliserol kısmı glikolizin ara basamaklarına, yağ asitleri ise Asetil koenzim A üzerinden Krebs döngüsüne katılır.' },
        { text: 'Proteinlerden oluşan amino asitler ise deaminasyondan sonra farklı solunum basamaklarına dahil olabilir.' },
      ],
    },

    // SAHNE 24
    {
      id: 'hs-scene-24-fermantasyonun-temel-mantigi',
      order: 24,
      title: 'Fermantasyonun Temel Mantığı',
      subtitle: 'NAD⁺ yenilenmesi ve glikolizin devamlılığı',
      learningObjective: 'Fermantasyonun oksijensiz solunumdan farkını ve NAD+ yenilenmesindeki rolünü açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Fermantasyon ve NAD+ yenilenmesi',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Sitoplazmada ETS olmadan glikolizden gelen NADH’nin elektron ve hidrojenlerini organik son ürüne vererek NAD+’yı yenilemesi ve glikoliz döngüsünü sürdürmesi.',
      visualElements: [
        { id: 'glycolysis-loop', label: 'Sitoplazmada glikoliz', role: 'process' },
        { id: 'nad-regeneration', label: 'NAD⁺ yenilenmesi', role: 'hero' },
      ],
      animations: [
        { id: 'a24-1', target: 'glycolysis-loop', type: 'reveal', startRatio: 0, endRatio: 0.4, description: 'Sitoplazmada glikoliz ve piruvat gösterilir.' },
        { id: 'a24-2', target: 'nad-regeneration', type: 'orbit', startRatio: 0.4, endRatio: 1, description: 'NADH elektronlarını organik son ürüne verip NAD+ olur.' },
      ],
      onScreenTexts: ['FERMANTASYONUN TEMEL AMACI:', 'NAD⁺ YENİLENMESİ'],
      narrationScript:
        'Oksijen kullanılmadığında hücreler bazı koşullarda fermantasyon yoluyla enerji elde edebilir. Fermantasyon sitoplazmada gerçekleşir ve elektron taşıma sistemi kullanılmaz. Glikoliz sırasında oluşan NADH, elektron ve hidrojenlerini organik son ürünlere aktarır. Böylece NAD+ yeniden oluşur ve glikoliz devam edebilir.',
      narrationSegments: [
        { text: 'Oksijen kullanılmadığında hücreler bazı koşullarda fermantasyon yoluyla enerji elde edebilir.' },
        { text: 'Fermantasyon sitoplazmada gerçekleşir ve elektron taşıma sistemi kullanılmaz.' },
        { text: 'Glikoliz sırasında oluşan NADH, elektron ve hidrojenlerini organik son ürünlere aktarır.' },
        { text: 'Böylece NAD artı yeniden oluşur ve glikoliz devam edebilir.' },
      ],
    },

    // SAHNE 25
    {
      id: 'hs-scene-25-etil-alkol-fermantasyonu',
      order: 25,
      title: 'Etil Alkol Fermantasyonu',
      subtitle: '3C Piruvat → 2C Asetaldehit + CO₂ → Etil Alkol',
      learningObjective: 'Etil alkol fermantasyonunda piruvatın asetaldehit ve etil alkole dönüşümünü açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Etil alkol fermantasyonu mekanizması',
      phase: 'kavram-ogretimi',
      durationSec: 24,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Maya mantarı gerçek mikroskop görüntüsü yanında 3C piruvattan CO2 çıkışı ile 2C asetaldehit oluşumu ve NADH ile etil alkole indirgenmesi.',
      visualElements: [
        { id: 'yeast-micro', label: 'Maya mantarı mikroskop görüntüsü', role: 'example' },
        { id: 'ethanol-pathway', label: 'Piruvat → Asetaldehit → Etil Alkol', role: 'process' },
      ],
      animations: [
        { id: 'a25-1', target: 'ethanol-pathway', type: 'travel', startRatio: 0, endRatio: 0.55, description: 'Piruvattan CO2 ayrılır ve asetaldehit oluşur.' },
        { id: 'a25-2', target: 'ethanol-pathway', type: 'transform', startRatio: 0.55, endRatio: 1, description: 'NADH hidrojen aktarır ve etil alkol oluşur.' },
      ],
      onScreenTexts: ['3C PİRUVAT → 2C ASETALDEHİT + CO₂', 'ASETALDEHİT → ETİL ALKOL'],
      narrationScript:
        'Etil alkol fermantasyonunda üç karbonlu piruvattan bir karbondioksit ayrılır. Böylece iki karbonlu asetaldehit meydana gelir. Asetaldehit, NADH’den elektron ve hidrojen alarak indirgenir ve etil alkole dönüşür.',
      narrationSegments: [
        { text: 'Etil alkol fermantasyonunda üç karbonlu piruvattan bir karbondioksit ayrılır.' },
        { text: 'Böylece iki karbonlu asetaldehit meydana gelir.' },
        { text: 'Asetaldehit, NADH’den elektron ve hidrojen alarak indirgenir ve etil alkole dönüşür.' },
      ],
    },

    // SAHNE 26
    {
      id: 'hs-scene-26-etil-alkol-gunluk-hayat',
      order: 26,
      title: 'Etil Alkol Fermantasyonu: Günlük Hayat',
      subtitle: 'Maya mantarları, tohumlar ve hamurun kabarması',
      learningObjective: 'Maya mantarlarının fermantasyonuyla ekmek hamurunun kabarması arasındaki ilişkiyi açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Etil alkol fermantasyonu örnekleri',
      phase: 'uygulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Maya SEM, bitki tohumu ve gerçek ekmek hamuru fotoğrafları ile hamur içinde biriken CO2 kabarcıklarının hacmi artırmasının görselleştirilmesi.',
      visualElements: [
        { id: 'yeast-seed-photos', label: 'Maya ve bitki tohumu görselleri', role: 'example' },
        { id: 'bread-dough-photo', label: 'Gerçek ekmek hamuru fotoğrafı', role: 'hero' },
        { id: 'co2-bubbles', label: 'Hamur içinde biriken CO₂ kabarcıkları', role: 'effect' },
      ],
      animations: [
        { id: 'a26-1', target: 'yeast-seed-photos', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Maya, bakteri ve tohum örnekleri gösterilir.' },
        { id: 'a26-2', target: 'co2-bubbles', type: 'move', startRatio: 0.4, endRatio: 1, description: 'CO2 kabarcıkları hamuru kabartır.' },
      ],
      onScreenTexts: ['Maya Mantarları · Bitki Tohumları', 'CO₂ Gazı → Hamurun Kabarması'],
      narrationScript:
        'Etil alkol fermantasyonu maya mantarlarında, bazı bakterilerde ve bitki tohumlarında görülebilir. Maya mantarlarının oluşturduğu karbondioksit gazı ekmek hamurunun içinde birikir ve hamurun kabarmasını sağlar.',
      narrationSegments: [
        { text: 'Etil alkol fermantasyonu maya mantarlarında, bazı bakterilerde ve bitki tohumlarında görülebilir.' },
        { text: 'Maya mantarlarının oluşturduğu karbondioksit gazı ekmek hamurunun içinde birikir ve hamurun kabarmasını sağlar.' },
      ],
    },

    // SAHNE 27
    {
      id: 'hs-scene-27-laktik-asit-fermantasyonu',
      order: 27,
      title: 'Laktik Asit Fermantasyonu',
      subtitle: '3C Piruvat → 3C Laktik Asit (CO₂ çıkışı yok)',
      learningObjective: 'Piruvatın doğrudan laktik aside dönüşmesini açıklamak.',
      curriculumOutcome: 'BİY.10.1.7 — Laktik asit fermantasyonu mekanizması',
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        '3 karbonlu piruvatın NADH’den aldığı hidrojenlerle karbon kaybetmeden doğrudan 3 karbonlu laktik aside dönüşmesi ve CO2 çıkışının olmadığının vurgulanması.',
      visualElements: [
        { id: 'lactic-pathway', label: '3C Piruvat → 3C Laktik Asit', role: 'process' },
        { id: 'no-co2-badge', label: 'CO₂ ÇIKIŞI YOK', role: 'warning' },
      ],
      animations: [
        { id: 'a27-1', target: 'lactic-pathway', type: 'transform', startRatio: 0, endRatio: 0.6, description: 'Piruvat doğrudan laktik aside dönüşür.' },
        { id: 'a27-2', target: 'no-co2-badge', type: 'highlight', startRatio: 0.55, endRatio: 1, description: 'CO2 çıkışı olmadığı vurgulanır.' },
      ],
      onScreenTexts: ['3C PİRUVAT → 3C LAKTİK ASİT', 'CO₂ ÇIKIŞI YOK'],
      narrationScript:
        'Laktik asit fermantasyonunda üç karbonlu piruvat, NADH’den aldığı hidrojenlerle doğrudan laktik aside dönüşür. Bu dönüşüm sırasında karbondioksit ayrılması gerçekleşmez.',
      narrationSegments: [
        { text: 'Laktik asit fermantasyonunda üç karbonlu piruvat, NADH’den aldığı hidrojenlerle doğrudan laktik aside dönüşür.' },
        { text: 'Bu dönüşüm sırasında karbondioksit ayrılması gerçekleşmez.' },
      ],
    },

    // SAHNE 28
    {
      id: 'hs-scene-28-laktik-asit-goruldugu-yerler',
      order: 28,
      title: 'Laktik Asit Fermantasyonu Örnekleri',
      subtitle: 'Yoğurt bakterileri, olgun alyuvar ve çizgili kas',
      learningObjective: 'Laktik asit fermantasyonunun gerçekleştiği canlı ve hücreleri tanıtmak.',
      curriculumOutcome: 'BİY.10.1.7 — Laktik asit fermantasyonu görülen yerler',
      phase: 'uygulama',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Yoğurt bakterileri + yoğurt, memeli olgun alyuvarları ve insan çizgili kas dokusu mikroskop görsellerinin seslendirmeye göre sırayla açılması.',
      visualElements: [
        { id: 'yogurt-card', label: 'Yoğurt bakterileri ve yoğurt', role: 'example' },
        { id: 'rbc-card', label: 'Memeli olgun alyuvarları', role: 'example' },
        { id: 'muscle-card', label: 'Çizgili kas dokusu', role: 'example' },
      ],
      animations: [
        { id: 'a28-1', target: 'yogurt-card', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Yoğurt bakterileri ve yoğurt açılır.' },
        { id: 'a28-2', target: 'rbc-card', type: 'reveal', startRatio: 0.35, endRatio: 0.68, description: 'Olgun alyuvarlar açılır.' },
        { id: 'a28-3', target: 'muscle-card', type: 'reveal', startRatio: 0.68, endRatio: 1, description: 'Çizgili kas dokusu açılır.' },
      ],
      onScreenTexts: ['Yoğurt & Peynir Bakterileri', 'Memeli Olgun Alyuvarları', 'İnsan Çizgili Kasları'],
      narrationScript:
        'Laktik asit fermantasyonu yoğurt ve peynir üretiminde kullanılan bakterilerde görülür. Memeli canlıların olgun alyuvarlarında da laktik asit fermantasyonu gerçekleşir. İnsan çizgili kaslarında ise yoğun egzersiz sırasında oksijen yetersiz kaldığında bu süreç devreye girebilir.',
      narrationSegments: [
        { text: 'Laktik asit fermantasyonu yoğurt ve peynir üretiminde kullanılan bakterilerde görülür.' },
        { text: 'Memeli canlıların olgun alyuvarlarında da laktik asit fermantasyonu gerçekleşir.' },
        { text: 'İnsan çizgili kaslarında ise yoğun egzersiz sırasında oksijen yetersiz kaldığında bu süreç devreye girebilir.' },
      ],
    },

    // SAHNE 29
    {
      id: 'hs-scene-29-iki-fermantasyon-karsilastirmasi',
      order: 29,
      title: 'İki Fermantasyonun Karşılaştırılması',
      subtitle: 'Benzerlikler ve temel fark',
      learningObjective: 'Etil alkol ve laktik asit fermantasyonunun benzerliklerini ve farklılıklarını kavratmak.',
      curriculumOutcome: 'BİY.10.1.7 — Fermantasyon türlerinin karşılaştırılması',
      phase: 'karsilastirma',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Ekranın ikiye bölünerek sol tarafta etil alkol, sağ tarafta laktik asit fermantasyonunun karşılaştırılması ve karşılaştırma tablosunun açılması.',
      visualElements: [
        { id: 'ethanol-side', label: 'Etil Alkol Fermantasyonu', role: 'comparison' },
        { id: 'lactic-side', label: 'Laktik Asit Fermantasyonu', role: 'comparison' },
      ],
      animations: [
        { id: 'a29-1', target: 'ethanol-side', type: 'compare', startRatio: 0.3, endRatio: 0.65, description: 'Etil alkol tarafında CO2 çıkışı belirir.' },
        { id: 'a29-2', target: 'lactic-side', type: 'compare', startRatio: 0.6, endRatio: 1, description: 'Laktik asit tarafında CO2 çıkışı olmadığı vurgulanır.' },
      ],
      onScreenTexts: ['Başlangıç: Piruvat', 'NAD⁺ Yenilenmesi: Var', 'Net ATP: 2', 'CO₂ Çıkışı: Etil Alkolde Var, Laktik Asitte Yok'],
      narrationScript:
        'İki fermantasyon türü de sitoplazmada gerçekleşir. Her ikisinde de glikoliz sonucu oluşan NADH kullanılır ve NAD+ yeniden elde edilir. Etil alkol fermantasyonunda piruvattan karbondioksit ayrılır ve etil alkol oluşur. Laktik asit fermantasyonunda ise piruvat doğrudan laktik aside dönüşür ve karbondioksit çıkışı olmaz.',
      narrationSegments: [
        { text: 'İki fermantasyon türü de sitoplazmada gerçekleşir.' },
        { text: 'Her ikisinde de glikoliz sonucu oluşan NADH kullanılır ve NAD artı yeniden elde edilir.' },
        { text: 'Etil alkol fermantasyonunda piruvattan karbondioksit ayrılır ve etil alkol oluşur.' },
        { text: 'Laktik asit fermantasyonunda ise piruvat doğrudan laktik aside dönüşür ve karbondioksit çıkışı olmaz.' },
      ],
    },

    // SAHNE 30
    {
      id: 'hs-scene-30-tum-konunun-buyuk-sentezi',
      order: 30,
      title: 'Tüm Konunun Büyük Sentezi',
      subtitle: 'Hücresel solunumun bütüncül bilimsel modeli',
      learningObjective: 'Hücresel solunumun farklı yollarını tek bir bilimsel modelde birleştirmek.',
      curriculumOutcome: 'BİY.10.1.7 & BİY.10.1.8 — Bütüncül metabolik model',
      phase: 'butuncul-ozet',
      durationSec: 27,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Glikoz → Glikoliz → Piruvat merkezinden oksijenli solunum kolu (Piruvat oksidasyonu, Krebs, ETS) ile fermantasyon kolunun (Etil alkol, Laktik asit) ve yağ/protein giriş noktalarının birleştiği canlı şema.',
      visualElements: [
        { id: 'central-glycolysis', label: 'Glikoz → Glikoliz → Piruvat', role: 'hero' },
        { id: 'aerobic-branch', label: 'Oksijenli Solunum Kolu', role: 'process' },
        { id: 'fermentation-branch', label: 'Fermantasyon Kolu', role: 'process' },
        { id: 'macronutrient-inputs', label: 'Yağ ve Protein Girişleri', role: 'input' },
      ],
      animations: [
        { id: 'a30-1', target: 'central-glycolysis', type: 'reveal', startRatio: 0, endRatio: 0.3, description: 'Glikoliz merkezi açılır.' },
        { id: 'a30-2', target: 'aerobic-branch', type: 'travel', startRatio: 0.28, endRatio: 0.55, description: 'Oksijenli solunum kolu çizilir.' },
        { id: 'a30-3', target: 'fermentation-branch', type: 'travel', startRatio: 0.52, endRatio: 0.78, description: 'Fermantasyon kolu açılır.' },
        { id: 'a30-4', target: 'macronutrient-inputs', type: 'travel', startRatio: 0.75, endRatio: 1, description: 'Yağ ve protein girişleri modele eklenir.' },
      ],
      onScreenTexts: ['Glikoliz', 'Oksijenli Solunum', 'Fermantasyon', 'Yağ & Protein Girişi'],
      narrationScript:
        'Artık hücresel solunumun bütününü görebiliriz. Glikoz glikolize girer ve piruvat oluşur. Piruvat, oksijenli solunumda mitokondride gerçekleşen tepkimelere katılabilir. Oksijen bulunmadığında ise bazı hücrelerde fermantasyon yoluyla farklı organik son ürünlere dönüşebilir. Yağlar ve proteinler de farklı giriş noktalarından bu enerji üretim yollarına katılabilir.',
      narrationSegments: [
        { text: 'Artık hücresel solunumun bütününü görebiliriz.' },
        { text: 'Glikoz glikolize girer ve piruvat oluşur.' },
        { text: 'Piruvat, oksijenli solunumda mitokondride gerçekleşen tepkimelere katılabilir.' },
        { text: 'Oksijen bulunmadığında ise bazı hücrelerde fermantasyon yoluyla farklı organik son ürünlere dönüşebilir.' },
        { text: 'Yağlar ve proteinler de farklı giriş noktalarından bu enerji üretim yollarına katılabilir.' },
      ],
    },

    // SAHNE 31
    {
      id: 'hs-scene-31-kontrol-glikoliz',
      order: 31,
      title: 'Kontrol Sorusu 1: Glikoliz',
      subtitle: 'Net ATP kazancı hesabı',
      learningObjective: 'Glikolizdeki net ATP kazancını hesaplayarak pekiştirmek.',
      curriculumOutcome: 'BİY.10.1.7 — Değerlendirme: Glikoliz',
      phase: 'degerlendirme',
      durationSec: 19,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Glikozdan 2 ATP harcanması ve 4 ATP üretilmesi görseli; 4 saniyelik düşünme sayacı ardından 4 - 2 = 2 ATP çözümünün açılması.',
      visualElements: [
        { id: 'q1-prompt', label: 'Glikoliz ATP sorusu', role: 'hero' },
        { id: 'q1-solution', label: '4 - 2 = 2 ATP', role: 'output' },
      ],
      animations: [
        { id: 'a31-1', target: 'q1-prompt', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Soru ve harcanan/üretilen ATP gösterilir.' },
        { id: 'a31-2', target: 'q1-solution', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Düşünme süresi sonrası 2 ATP çözümü açılır.' },
      ],
      onScreenTexts: ['Net kaç ATP kazanılır?', '4 - 2 = 2 ATP'],
      narrationScript:
        'Bir glikoz molekülünün glikolizinde başlangıçta iki ATP harcanır, ardından dört ATP üretilir. Peki net kazanç kaç ATP’dir? Net kazanç iki ATP’dir. Çünkü üretilen dört ATP’den başlangıçta harcanan iki ATP çıkarılır.',
      narrationSegments: [
        {
          text: 'Bir glikoz molekülünün glikolizinde başlangıçta iki ATP harcanır, ardından dört ATP üretilir. Peki net kazanç kaç ATP’dir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Net kazanç iki ATP’dir. Çünkü üretilen dört ATP’den başlangıçta harcanan iki ATP çıkarılır.',
        },
      ],
    },

    // SAHNE 32
    {
      id: 'hs-scene-32-kontrol-oksijensiz-solunum',
      order: 32,
      title: 'Kontrol Sorusu 2: Oksijensiz Solunum',
      subtitle: 'ETS ve son elektron alıcısı ayrımı',
      learningObjective: 'ETS kullanan ancak oksijen dışında alıcı seçen canlının solunum türünü ayırt etmek.',
      curriculumOutcome: 'BİY.10.1.7 — Değerlendirme: Oksijensiz solunum',
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#7C3AED',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Bakteri zarındaki ETS ve sülfat son elektron alıcısı modeli; 4 saniyelik düşünme sayacı ardından Oksijensiz Solunum cevabının açılması.',
      visualElements: [
        { id: 'q2-prompt', label: 'Sülfat ve ETS sorusu', role: 'hero' },
        { id: 'q2-solution', label: 'Oksijensiz Solunum', role: 'output' },
      ],
      animations: [
        { id: 'a32-1', target: 'q2-prompt', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Bakteri, ETS ve sülfat gösterilir.' },
        { id: 'a32-2', target: 'q2-solution', type: 'reveal', startRatio: 0.72, endRatio: 1, description: 'Oksijensiz solunum cevabı açılır.' },
      ],
      onScreenTexts: ['ETS Var · Son Alıcı: Sülfat', 'Cevap: Oksijensiz Solunum'],
      narrationScript:
        'Bir bakterinin elektron taşıma sistemi kullandığını ve son elektron alıcısı olarak sülfat iyonunu seçtiğini düşün. Bu canlı hangi enerji üretim yolunu kullanıyor olabilir? Doğru cevap oksijensiz solunumdur. Çünkü ETS kullanılır ancak son elektron alıcısı oksijen değildir.',
      narrationSegments: [
        {
          text: 'Bir bakterinin elektron taşıma sistemi kullandığını ve son elektron alıcısı olarak sülfat iyonunu seçtiğini düşün. Bu canlı hangi enerji üretim yolunu kullanıyor olabilir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Doğru cevap oksijensiz solunumdur. Çünkü ETS kullanılır ancak son elektron alıcısı oksijen değildir.',
        },
      ],
    },

    // SAHNE 33
    {
      id: 'hs-scene-33-kontrol-besinler',
      order: 33,
      title: 'Kontrol Sorusu 3: Besinlerin Katılımı',
      subtitle: 'Gliserol ve yağ asitlerinin izlediği yollar',
      learningObjective: 'Gliserol ve yağ asitlerinin solunuma katılım noktaları arasındaki farkı açıklamak.',
      curriculumOutcome: 'BİY.10.1.8 — Değerlendirme: Yağların katılımı',
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Yağ molekülünün gliserol ve yağ asitlerine ayrılması; 4 saniyelik düşünme süresinin ardından farklı giriş noktalarının vurgulanması.',
      visualElements: [
        { id: 'q3-prompt', label: 'Gliserol ve yağ asitleri sorusu', role: 'hero' },
        { id: 'q3-solution', label: 'Glikoliz vs Asetil-CoA', role: 'output' },
      ],
      animations: [
        { id: 'a33-1', target: 'q3-prompt', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'Gliserol ve yağ asitleri ayrılır.' },
        { id: 'a33-2', target: 'q3-solution', type: 'travel', startRatio: 0.72, endRatio: 1, description: 'Farklı giriş yolları çizilir.' },
      ],
      onScreenTexts: ['Gliserol ve yağ asitleri hangi yollardan katılır?', 'Gliserol → Glikoliz', 'Yağ Asitleri → Asetil-CoA → Krebs'],
      narrationScript:
        'Yağların solunuma katılmasında gliserol ve yağ asitlerinin izlediği yollar arasındaki fark nedir? Gliserol glikolizin ara basamaklarına katılır. Yağ asitleri ise Asetil-CoA’ya dönüştürülerek Krebs döngüsüne girer.',
      narrationSegments: [
        {
          text: 'Yağların solunuma katılmasında gliserol ve yağ asitlerinin izlediği yollar arasındaki fark nedir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Gliserol glikolizin ara basamaklarına katılır. Yağ asitleri ise Asetil koenzim A’ya dönüştürülerek Krebs döngüsüne girer.',
        },
      ],
    },

    // SAHNE 34
    {
      id: 'hs-scene-34-kontrol-fermantasyon',
      order: 34,
      title: 'Kontrol Sorusu 4: Fermantasyon',
      subtitle: 'Etil alkol ve laktik asit arasındaki temel fark',
      learningObjective: 'İki fermantasyon türü arasındaki en belirgin farkı ifade etmek.',
      curriculumOutcome: 'BİY.10.1.7 — Değerlendirme: Fermantasyon farkı',
      phase: 'degerlendirme',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'İki piruvat molekülünün farklı fermantasyon kollarına ayrılması; 4 saniyelik düşünme süresinin ardından etil alkol kolunda CO2 çıkışı, laktik asit kolunda 3C korunmasının gösterilmesi.',
      visualElements: [
        { id: 'q4-prompt', label: 'Fermantasyon farkı sorusu', role: 'hero' },
        { id: 'q4-solution', label: 'CO₂ çıkışı farkı', role: 'output' },
      ],
      animations: [
        { id: 'a34-1', target: 'q4-prompt', type: 'reveal', startRatio: 0, endRatio: 0.45, description: 'İki fermantasyon yolu yan yana açılır.' },
        { id: 'a34-2', target: 'q4-solution', type: 'compare', startRatio: 0.72, endRatio: 1, description: 'CO2 çıkışı farkı vurgulanır.' },
      ],
      onScreenTexts: ['En belirgin fark nedir?', 'Etil Alkol: CO₂ Çıkışı Var', 'Laktik Asit: CO₂ Çıkışı Yok'],
      narrationScript:
        'Etil alkol ve laktik asit fermantasyonu arasındaki en belirgin farklardan biri nedir? Etil alkol fermantasyonunda karbondioksit çıkışı vardır. Laktik asit fermantasyonunda ise karbondioksit çıkışı yoktur ve üç karbonlu yapı korunur.',
      narrationSegments: [
        {
          text: 'Etil alkol ve laktik asit fermantasyonu arasındaki en belirgin farklardan biri nedir?',
          pauseAfterSec: 4,
        },
        {
          text: 'Etil alkol fermantasyonunda karbondioksit çıkışı vardır. Laktik asit fermantasyonunda ise karbondioksit çıkışı yoktur ve üç karbonlu yapı korunur.',
        },
      ],
    },

    // SAHNE 35
    {
      id: 'hs-scene-35-kapanis-yasamin-enerjisi',
      order: 35,
      title: 'HÜCRESEL SOLUNUM',
      subtitle: "Besinlerden ATP'ye uzanan enerji yolculuğu.",
      learningObjective: 'Hücresel solunumun canlılık açısından önemini pekiştirmek.',
      curriculumOutcome: 'BİY.10.1.7 & BİY.10.1.8 — Kapanış ve pekiştirme',
      phase: 'kapanis',
      durationSec: 23,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: BIO_BG,
      visualDescription:
        'Hücre içine doğru uzaklaşan kamera, mitokondriden çıkan ATP moleküllerinin hücre içindeki yaşamsal faaliyetlere dağılması ve kapanış mesajı.',
      visualElements: [
        { id: 'cell-overview', label: 'Hücre ve mitokondri genel görünümü', role: 'hero' },
        { id: 'atp-distribution', label: 'Hücreye dağılan ATP molekülleri', role: 'output' },
      ],
      animations: [
        { id: 'a35-1', target: 'cell-overview', type: 'camera-zoom', startRatio: 0, endRatio: 0.45, description: 'Kamera mitokondriden hücre geneline uzaklaşır.' },
        { id: 'a35-2', target: 'atp-distribution', type: 'travel', startRatio: 0.35, endRatio: 0.9, description: 'ATP molekülleri hücresel faaliyetlere ulaşır.' },
      ],
      onScreenTexts: ['HÜCRESEL SOLUNUM', "Besinlerden ATP'ye uzanan enerji yolculuğu."],
      narrationScript:
        'Besinlerden elde edilen enerji, hücrelerin yaşam faaliyetlerini sürdürebilmesi için ATP’ye dönüştürülür. Glikoliz, Krebs döngüsü, elektron taşıma sistemi ve fermantasyon gibi farklı yollar, canlıların enerji ihtiyaçlarını karşılamasında önemli rol oynar. Artık hücresel solunumun nasıl gerçekleştiğini ve farklı besinlerin bu sürece nasıl katıldığını biliyorsun.',
      narrationSegments: [
        { text: 'Besinlerden elde edilen enerji, hücrelerin yaşam faaliyetlerini sürdürebilmesi için ATP’ye dönüştürülür.' },
        { text: 'Glikoliz, Krebs döngüsü, elektron taşıma sistemi ve fermantasyon gibi farklı yollar, canlıların enerji ihtiyaçlarını karşılamasında önemli rol oynar.' },
        { text: 'Artık hücresel solunumun nasıl gerçekleştiğini ve farklı besinlerin bu sürece nasıl katıldığını biliyorsun.' },
      ],
    },
  ],
};
