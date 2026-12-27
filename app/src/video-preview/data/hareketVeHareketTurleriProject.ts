import type { PreviewLessonProject } from '../types';

const LAB_BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';
const BADGE_LABEL = '9. Sınıf • Fizik • 14. Hafta';
const OUTCOME_1 =
  'FİZ.9.2.6 — Hareketin temel kavramlarının tanımlarına yönelik tümevarımsal akıl yürütebilme.';
const OUTCOME_2 =
  'FİZ.9.2.7 — Hareket türlerini niteliklerine göre sınıflandırabilme.';

export const hareketVeHareketTurleriProject: PreviewLessonProject = {
  id: 'preview-hareket-ve-hareket-turleri',
  slug: 'hareket-ve-hareket-turleri',
  gradeLabel: '9. Sınıf',
  subjectLabel: 'Fizik',
  unitLabel: 'Kuvvet ve Hareket',
  topicTitle: 'Hareket ve Hareket Türleri',
  sourceRoute:
    '/9-sinif/fizik/kuvvet-ve-hareket/hareket-ve-hareket-turleri',
  outcomes: [OUTCOME_1, OUTCOME_2],
  chapters: [
    {
      id: 'ch-1-temel-kavramlar',
      title: '1. Referans Noktası, Konum ve Yer Değiştirme',
      subtitle: 'Hareketin gözlemlenmesi, alınan yol ve yer değiştirme',
      sceneIds: [
        'hareket-nasil-tanimlanir',
        'referans-noktasi',
        'konum-kavrami',
        'alinan-yol',
        'yer-degistirme',
        'yol-ve-yer-degistirme-farki',
        'yer-degistirme-formulu',
      ],
    },
    {
      id: 'ch-2-surat-hiz-ivme',
      title: '2. Sürat, Hız ve İvme',
      subtitle: 'Anlık ve ortalama büyüklükler ile ivme hesabı',
      sceneIds: [
        'surat-nedir',
        'anlik-surat',
        'ortalama-surat',
        'hiz-nedir',
        'anlik-hiz',
        'ortalama-hiz',
        'surat-ve-hiz-farki',
        'ivme-nedir',
        'ivme-formulu',
        'sabit-hiz-sifir-ivme',
        'otomobil-gostergesi-dusun',
      ],
    },
    {
      id: 'ch-3-hareket-turleri',
      title: '3. Hareket Türleri ve Bileşik Hareket',
      subtitle: 'Öteleme, dönme, titreşim ve bileşik hareket',
      sceneIds: [
        'oteleme-hareketi',
        'oteleme-ornekleri',
        'donme-hareketi',
        'donme-ornekleri',
        'titresim-hareketi',
        'titresim-ornekleri',
        'uc-hareket-karsilastirma',
        'bilesik-hareket',
        'duvar-saati-karsilastirma',
      ],
    },
    {
      id: 'ch-4-ozet-ve-uygulama',
      title: '4. Genel Özet, Kontrol Sorusu ve Kapanış',
      subtitle: 'Kavram sentezi ve adım adım uygulama',
      sceneIds: [
        'genel-konu-ozeti',
        'cozumlu-kontrol-sorusu',
        'kapanis-trafik-guvenligi',
      ],
    },
  ],
  scenes: [
    // SAHNE 01
    {
      id: 'hareket-nasil-tanimlanir',
      order: 0,
      title: 'Hareketi Nasıl Tanımlarız?',
      subtitle: 'Karşılaştırma olmadan hareket tanımlanmaz.',
      learningObjective: 'Hareketin referans noktasına bağlı olduğunu sezdirmek.',
      curriculumOutcome: OUTCOME_1,
      phase: 'merak-uyandirma',
      durationSec: 23,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Okul bahçesinde sabit duran bir gözlemci ve yanından yürüyerek geçen arkadaşı gösterilir; sabit öğrenci çevresinde referans çerçevesi belirir.',
      visualElements: [
        { id: 'observer', label: 'Sabit gözlemci öğrenci', role: 'hero' },
        { id: 'walker', label: 'Yürüyen arkadaş', role: 'process' },
      ],
      animations: [
        { id: 's01-1', target: 'walker', type: 'move', startRatio: 0.25, endRatio: 0.85, description: 'Yürüyen öğrenci yatay ilerler.' },
        { id: 's01-2', target: 'observer', type: 'highlight', startRatio: 0.7, endRatio: 0.98, description: 'Sabit gözlemci referans noktası olarak işaretlenir.' },
      ],
      onScreenTexts: ['Hareketi tanımlamak için bir referans gerekir.'],
      narrationSegments: [
        { text: 'Okul bahçesinde arkadaşını beklediğini düşün.' },
        { text: 'Sen duruyorsun, arkadaşın sana doğru yürüyor.' },
        { text: 'Peki, arkadaşın hareket ediyor derken aslında neyi kastediyoruz?' },
        { text: 'Bir cismin hareketli veya hareketsiz olduğunu nasıl anlayabiliriz?' },
        { text: 'Bunun için önce bir karşılaştırma noktası seçmemiz gerekir.' },
      ],
      narrationScript:
        'Okul bahçesinde arkadaşını beklediğini düşün. Sen duruyorsun, arkadaşın sana doğru yürüyor. Peki, arkadaşın hareket ediyor derken aslında neyi kastediyoruz? Bir cismin hareketli veya hareketsiz olduğunu nasıl anlayabiliriz? Bunun için önce bir karşılaştırma noktası seçmemiz gerekir.',
    },
    // SAHNE 02
    {
      id: 'referans-noktasi',
      order: 1,
      title: 'Referans Noktası',
      subtitle: 'Sabit kabul edilen başlangıç noktası.',
      learningObjective: 'Referans noktasını tanımlamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Okul bahçesindeki bank sabit referans noktası olarak işaretlenir; öğrencinin banka göre konumu zamanla değişir.',
      visualElements: [
        { id: 'bench', label: 'Sabit bank', role: 'hero' },
        { id: 'scale-ref', label: 'Ölçüm ölçeği', role: 'supporting' },
      ],
      animations: [
        { id: 's02-1', target: 'bench', type: 'highlight', startRatio: 0.15, endRatio: 0.45, description: 'Bank referans noktası olarak sabitlenir.' },
        { id: 's02-2', target: 'scale-ref', type: 'move', startRatio: 0.45, endRatio: 0.95, description: 'Öğrencinin banka göre uzaklığı ölçülür.' },
      ],
      onScreenTexts: ['Referans noktası = Sabit kabul edilen nokta.'],
      narrationSegments: [
        { text: 'Bir cismin hareketini incelemek için durduğu kabul edilen sabit bir nokta seçeriz.' },
        { text: 'Bu noktaya referans noktası denir.' },
        { text: 'Örneğin okul bahçesindeki bir bankı referans noktası olarak seçebiliriz.' },
        { text: 'Böylece arkadaşımızın bankaya göre yerinin değişip değişmediğini gözlemleyebiliriz.' },
      ],
      narrationScript:
        'Bir cismin hareketini incelemek için durduğu kabul edilen sabit bir nokta seçeriz. Bu noktaya referans noktası denir. Örneğin okul bahçesindeki bir bankı referans noktası olarak seçebiliriz. Böylece arkadaşımızın bankaya göre yerinin değişip değişmediğini gözlemleyebiliriz.',
    },
    // SAHNE 03
    {
      id: 'konum-kavrami',
      order: 2,
      title: 'Konum',
      subtitle: 'Referans noktasına göre yönlü yer.',
      learningObjective: 'Konumun yönlü uzaklık olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sayı doğrusu üzerinde 0 referans noktasına göre +4 m ve -3 m yönlü konum vektörleri çizilir.',
      visualElements: [
        { id: 'axis', label: 'Konum ekseni', role: 'diagram' },
        { id: 'pos-vec', label: 'Konum vektörü x', role: 'hero' },
      ],
      animations: [
        { id: 's03-1', target: 'pos-vec', type: 'draw', startRatio: 0.1, endRatio: 0.55, description: '+4 m konum vektörü çizilir.' },
        { id: 's03-2', target: 'pos-vec', type: 'move', startRatio: 0.55, endRatio: 0.95, description: '-3 m konum vektörü gösterilir.' },
      ],
      onScreenTexts: ['Konum: x (m) – Yönlü büyüklük.'],
      narrationSegments: [
        { text: 'Bir cismin seçilen referans noktasına göre bulunduğu yönlü yere konum denir.' },
        { text: 'Konum, x sembolüyle gösterilir.' },
        { text: 'Yalnızca ne kadar uzakta olduğunu değil, hangi yönde bulunduğunu da belirtir.' },
        { text: 'Bu nedenle konum vektörel bir büyüklüktür.' },
        { text: 'SI birimi metredir.' },
      ],
      narrationScript:
        'Bir cismin seçilen referans noktasına göre bulunduğu yönlü yere konum denir. Konum, x sembolüyle gösterilir. Yalnızca ne kadar uzakta olduğunu değil, hangi yönde bulunduğunu da belirtir. Bu nedenle konum vektörel bir büyüklüktür. SI birimi metredir.',
    },
    // SAHNE 04
    {
      id: 'alinan-yol',
      order: 3,
      title: 'Alınan Yol',
      subtitle: 'İzlenen yörüngenin toplam uzunluğu.',
      learningObjective: 'Alınan yolun skaler ve yörüngeye bağlı olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Koordinat düzleminde önce doğuya 3 m, sonra kuzeye 4 m ilerleyen hareketlinin izlediği toplam yol 7 m olarak hesaplanır.',
      visualElements: [
        { id: 'path-east', label: 'Doğuya 3 m', role: 'process' },
        { id: 'path-north', label: 'Kuzeye 4 m', role: 'process' },
      ],
      animations: [
        { id: 's04-1', target: 'path-east', type: 'draw', startRatio: 0.15, endRatio: 0.45, description: 'Doğuya 3 m rota çizilir.' },
        { id: 's04-2', target: 'path-north', type: 'draw', startRatio: 0.45, endRatio: 0.85, description: 'Kuzeye 4 m rota çizilir ve toplanır.' },
      ],
      onScreenTexts: ['Alınan yol = Yörüngenin toplam uzunluğu.'],
      narrationSegments: [
        { text: 'Şimdi bir öğrencinin okul bahçesinde yürüdüğünü düşünelim.' },
        { text: 'Öğrenci önce doğuya, sonra kuzeye doğru ilerlesin.' },
        { text: 'İzlediği bütün yol parçalarının uzunluklarını topladığımızda alınan yolu buluruz.' },
        { text: 'Alınan yol yön gerektirmez.' },
        { text: 'Bu nedenle skaler bir büyüklüktür ve metreyle ölçülür.' },
      ],
      narrationScript:
        'Şimdi bir öğrencinin okul bahçesinde yürüdüğünü düşünelim. Öğrenci önce doğuya, sonra kuzeye doğru ilerlesin. İzlediği bütün yol parçalarının uzunluklarını topladığımızda alınan yolu buluruz. Alınan yol yön gerektirmez. Bu nedenle skaler bir büyüklüktür ve metreyle ölçülür.',
    },
    // SAHNE 05
    {
      id: 'yer-degistirme',
      order: 4,
      title: 'Yer Değiştirme',
      subtitle: 'İlk ve son konum arasındaki yönlü en kısa uzaklık.',
      learningObjective: 'Yer değiştirmeyi vektörel büyüklük olarak açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        '3 m doğu ve 4 m kuzey rotasından bağımsız olarak başlangıçtan bitişe 5 m hipotenüs boyunca Δx yer değiştirme vektörü çizilir.',
      visualElements: [
        { id: 'displacement-vec', label: 'Yer değiştirme vektörü Δx', role: 'hero' },
      ],
      animations: [
        { id: 's05-1', target: 'displacement-vec', type: 'draw', startRatio: 0.2, endRatio: 0.75, description: 'Başlangıçtan bitişe Δx vektörü çizilir.' },
      ],
      onScreenTexts: ['Yer değiştirme = Son konum − İlk konum.'],
      narrationSegments: [
        { text: 'Alınan yoldan farklı olarak yer değiştirme, cismin ilk konumu ile son konumu arasındaki yönlü en kısa uzaklıktır.' },
        { text: 'Yani cismin nasıl bir rota izlediğine değil, nereden başlayıp nerede bitirdiğine bakarız.' },
        { text: 'Yer değiştirme delta x sembolüyle gösterilir ve vektörel bir büyüklüktür.' },
      ],
      narrationScript:
        'Alınan yoldan farklı olarak yer değiştirme, cismin ilk konumu ile son konumu arasındaki yönlü en kısa uzaklıktır. Yani cismin nasıl bir rota izlediğine değil, nereden başlayıp nerede bitirdiğine bakarız. Yer değiştirme delta x sembolüyle gösterilir ve vektörel bir büyüklüktür.',
    },
    // SAHNE 06
    {
      id: 'yol-ve-yer-degistirme-farki',
      order: 5,
      title: 'Yol ve Yer Değiştirme Farkı',
      subtitle: 'Tam tur atan koşucuda yol pozitif, yer değiştirme sıfır.',
      learningObjective: 'Alınan yol ile yer değiştirmeyi karşılaştırmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'karsilastirma',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Atletizm koşu pistinde bir tam tur atan koşucu başlangıç noktasına döner; alınan yol 400 m iken yer değiştirme 0 olur.',
      visualElements: [
        { id: 'track-photo', label: 'Atletizm koşu pisti', role: 'supporting' },
        { id: 'loop-runner', label: 'Tam tur simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's06-1', target: 'loop-runner', type: 'orbit', startRatio: 0.1, endRatio: 0.6, description: 'Koşucu dairesel pistte bir tam tur atar.' },
      ],
      onScreenTexts: ['Yol sıfır olmayabilir; yer değiştirme sıfır olabilir.'],
      narrationSegments: [
        { text: 'Bir öğrenci okul bahçesinde yürüyerek başlangıç noktasına geri dönsün.' },
        { text: 'Öğrencinin izlediği bütün rota alınan yolu verir.' },
        { text: 'Ancak başlangıç ve bitiş konumu aynı olduğu için yer değiştirme sıfırdır.' },
        { text: 'Dikkat et: Alınan yol, izlenen yörüngeye bağlıdır.' },
        { text: 'Yer değiştirme ise yalnızca ilk ve son konuma bağlıdır.' },
      ],
      narrationScript:
        'Bir öğrenci okul bahçesinde yürüyerek başlangıç noktasına geri dönsün. Öğrencinin izlediği bütün rota alınan yolu verir. Ancak başlangıç ve bitiş konumu aynı olduğu için yer değiştirme sıfırdır. Dikkat et: Alınan yol, izlenen yörüngeye bağlıdır. Yer değiştirme ise yalnızca ilk ve son konuma bağlıdır.',
    },
    // SAHNE 07
    {
      id: 'yer-degistirme-formulu',
      order: 6,
      title: 'Yer Değiştirme Formülü',
      subtitle: 'Δx = xson − xilk',
      learningObjective: 'Yer değiştirme formülünü sayısal örnekle uygulamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'uygulama',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sayı doğrusu üzerinde xilk = 2 m noktasından xson = 8 m noktasına ilerleyen cisim için Δx = 8 − 2 = +6 m adımı gösterilir.',
      visualElements: [
        { id: 'formula-dx', label: 'Δx = xson − xilk', role: 'hero' },
      ],
      animations: [
        { id: 's07-1', target: 'formula-dx', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: 'Değerler formüle yerleşir ve +6 m bulunur.' },
      ],
      onScreenTexts: ['Δx = 8 − 2 = +6 m.'],
      narrationSegments: [
        { text: 'Yer değiştirmeyi hesaplamak oldukça kolaydır.' },
        { text: 'Son konumdan ilk konumu çıkarırız.' },
        { text: 'Örneğin bir cismin ilk konumu 2 metre, son konumu 8 metre olsun.' },
        { text: 'Yer değiştirme 8 eksi 2 işleminden 6 metre bulunur.' },
        { text: 'Sonucun pozitif olması, seçtiğimiz pozitif yönde yer değiştirdiğini gösterir.' },
      ],
      narrationScript:
        'Yer değiştirmeyi hesaplamak oldukça kolaydır. Son konumdan ilk konumu çıkarırız. Örneğin bir cismin ilk konumu 2 metre, son konumu 8 metre olsun. Yer değiştirme 8 eksi 2 işleminden 6 metre bulunur. Sonucun pozitif olması, seçtiğimiz pozitif yönde yer değiştirdiğini gösterir.',
    },
    // SAHNE 08
    {
      id: 'surat-nedir',
      order: 7,
      title: 'Sürat Nedir?',
      subtitle: 'Birim zamanda alınan yol (v = Yol / Zaman).',
      learningObjective: 'Süratin skaler bir büyüklük olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        '20 metrelik okul koridorunu 5 saniyede geçen öğrenci animasyonu ile v = 20 / 5 = 4 m/s hesabı yapılır.',
      visualElements: [
        { id: 'corridor', label: '20 m koridor ve kronometre', role: 'hero' },
      ],
      animations: [
        { id: 's08-1', target: 'corridor', type: 'move', startRatio: 0.1, endRatio: 0.65, description: 'Öğrenci 20 m yürür, kronometre 5 s sayar.' },
      ],
      onScreenTexts: ['Sürat = Alınan yol / Zaman.'],
      narrationSegments: [
        { text: 'Bir öğrencinin 20 metre uzunluğundaki koridoru 5 saniyede geçtiğini düşün.' },
        { text: 'Birim zamanda ne kadar yol aldığını bulmak için alınan yolu geçen zamana böleriz.' },
        { text: 'İşte bu büyüklüğe sürat denir.' },
        { text: 'Sürat skaler bir niceliktir ve metre bölü saniye birimiyle ifade edilir.' },
      ],
      narrationScript:
        'Bir öğrencinin 20 metre uzunluğundaki koridoru 5 saniyede geçtiğini düşün. Birim zamanda ne kadar yol aldığını bulmak için alınan yolu geçen zamana böleriz. İşte bu büyüklüğe sürat denir. Sürat skaler bir niceliktir ve metre bölü saniye birimiyle ifade edilir.',
    },
    // SAHNE 09
    {
      id: 'anlik-surat',
      order: 8,
      title: 'Anlık Sürat',
      subtitle: 'Belirli bir andaki sürat değeri.',
      learningObjective: 'Anlık süratin yön bilgisi içermediğini açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek otomobil hız göstergesi fotoğrafı ve 60 km/h değerine ilerleyen canlı ibre ile anlık sürat gösterilir.',
      visualElements: [
        { id: 'speedometer-photo', label: 'Hız göstergesi', role: 'hero' },
      ],
      animations: [
        { id: 's09-1', target: 'speedometer-photo', type: 'camera-zoom', startRatio: 0.1, endRatio: 0.75, description: 'Göstergeye yaklaşılır ve ibre 60 değerini gösterir.' },
      ],
      onScreenTexts: ['Anlık sürat = O andaki sürat.'],
      narrationSegments: [
        { text: 'Bir aracın belirli bir andaki süratine anlık sürat denir.' },
        { text: 'Örneğin otomobilin hız göstergesine baktığında o anda aracın ne kadar hızlı ilerlediğini görürsün.' },
        { text: 'Bu değer yön belirtmez.' },
        { text: 'Dolayısıyla gösterge anlık sürati verir.' },
      ],
      narrationScript:
        'Bir aracın belirli bir andaki süratine anlık sürat denir. Örneğin otomobilin hız göstergesine baktığında o anda aracın ne kadar hızlı ilerlediğini görürsün. Bu değer yön belirtmez. Dolayısıyla gösterge anlık sürati verir.',
    },
    // SAHNE 10
    {
      id: 'ortalama-surat',
      order: 9,
      title: 'Ortalama Sürat',
      subtitle: 'Toplam yol / Toplam zaman.',
      learningObjective: 'Ortalama sürat hesaplamayı öğretmek.',
      curriculumOutcome: OUTCOME_1,
      phase: 'uygulama',
      durationSec: 19,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        '100 metrelik rota ve 20 saniyelik kronometre verileri birleşerek 100 / 20 = 5 m/s ortalama sürati üretir.',
      visualElements: [
        { id: 'avg-speed-calc', label: 'Ortalama sürat hesabı', role: 'hero' },
      ],
      animations: [
        { id: 's10-1', target: 'avg-speed-calc', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: '100 m ve 20 s bölünerek 5 m/s bulunur.' },
      ],
      onScreenTexts: ['Ortalama sürat = Toplam yol / Toplam zaman.'],
      narrationSegments: [
        { text: 'Bir hareketlinin aldığı toplam yolun toplam hareket süresine bölünmesiyle ortalama sürat bulunur.' },
        { text: 'Örneğin bir öğrenci 100 metrelik yolu 20 saniyede tamamlasın.' },
        { text: 'Ortalama sürati 100 bölü 20 işleminden 5 metre bölü saniyedir.' },
      ],
      narrationScript:
        'Bir hareketlinin aldığı toplam yolun toplam hareket süresine bölünmesiyle ortalama sürat bulunur. Örneğin bir öğrenci 100 metrelik yolu 20 saniyede tamamlasın. Ortalama sürati 100 bölü 20 işleminden 5 metre bölü saniyedir.',
    },
    // SAHNE 11
    {
      id: 'hiz-nedir',
      order: 10,
      title: 'Hız Nedir?',
      subtitle: 'Birim zamandaki yer değiştirme (vektörel).',
      learningObjective: 'Hızın yönlü yer değiştirme oranı olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Koordinat ekseninde pozitif yönde ilerleyen cisim ve v = Δx / Δt vektör gösterimi çizilir.',
      visualElements: [
        { id: 'velocity-vec', label: 'Hız vektörü v', role: 'hero' },
      ],
      animations: [
        { id: 's11-1', target: 'velocity-vec', type: 'draw', startRatio: 0.15, endRatio: 0.8, description: 'Hız vektörü ve v = Δx / Δt formülü belirir.' },
      ],
      onScreenTexts: ['Hız = Yer değiştirme / Zaman.'],
      narrationSegments: [
        { text: 'Sürat ile hız birbirine benzese de aynı şey değildir.' },
        { text: 'Hız, birim zamandaki yer değiştirmedir.' },
        { text: 'Bu nedenle hem büyüklük hem yön bilgisi içerir.' },
        { text: 'Hız vektörel bir niceliktir. SI birimi metre bölü saniyedir.' },
      ],
      narrationScript:
        'Sürat ile hız birbirine benzese de aynı şey değildir. Hız, birim zamandaki yer değiştirmedir. Bu nedenle hem büyüklük hem yön bilgisi içerir. Hız vektörel bir niceliktir. SI birimi metre bölü saniyedir.',
    },
    // SAHNE 12
    {
      id: 'anlik-hiz',
      order: 11,
      title: 'Anlık Hız',
      subtitle: 'Büyüklük + Yön bilgisi.',
      learningObjective: 'Anlık hızın büyüklük ve yön içerdiğini açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Doğu yönünde ilerleyen araç durdurulup 60 km/h büyüklüğü ile doğu yön oku birleştirilir.',
      visualElements: [
        { id: 'instant-vel', label: '60 km/h Doğu', role: 'hero' },
      ],
      animations: [
        { id: 's12-1', target: 'instant-vel', type: 'move', startRatio: 0.1, endRatio: 0.75, description: 'Araç doğuya ilerler ve vektör eklenir.' },
      ],
      onScreenTexts: ['Anlık hız = Büyüklük + Yön.'],
      narrationSegments: [
        { text: 'Anlık hız, hareketlinin belirli bir andaki hızıdır.' },
        { text: 'Bir otomobilin o andaki süratinin yanında hareket yönünü de bilirsek anlık hızını tanımlayabiliriz.' },
        { text: 'Örneğin araç saatte 60 kilometre hızla doğuya gidiyorsa hem büyüklüğü hem yönü ifade etmiş oluruz.' },
      ],
      narrationScript:
        'Anlık hız, hareketlinin belirli bir andaki hızıdır. Bir otomobilin o andaki süratinin yanında hareket yönünü de bilirsek anlık hızını tanımlayabiliriz. Örneğin araç saatte 60 kilometre hızla doğuya gidiyorsa hem büyüklüğü hem yönü ifade etmiş oluruz.',
    },
    // SAHNE 13
    {
      id: 'ortalama-hiz',
      order: 12,
      title: 'Ortalama Hız',
      subtitle: 'Toplam yer değiştirme / Toplam zaman.',
      learningObjective: 'Ortalama hızı hesaplamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'uygulama',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Doğu yönünde 40 m yer değiştiren öğrenci için Δx = 40 m ve Δt = 10 s ile vort = 4 m/s doğu hesaplanır.',
      visualElements: [
        { id: 'avg-vel-calc', label: 'Ortalama hız hesabı', role: 'hero' },
      ],
      animations: [
        { id: 's13-1', target: 'avg-vel-calc', type: 'draw', startRatio: 0.1, endRatio: 0.85, description: '40 m doğu vektörü ve 4 m/s doğu sonucu çizilir.' },
      ],
      onScreenTexts: ['Ortalama hız = Toplam yer değiştirme / Toplam zaman.'],
      narrationSegments: [
        { text: 'Ortalama hız, toplam yer değiştirmenin toplam zamana bölünmesiyle bulunur.' },
        { text: 'Bir öğrenci doğu yönünde 40 metre yer değiştirip bu hareketi 10 saniyede tamamlamış olsun.' },
        { text: 'Ortalama hızı 4 metre bölü saniye doğu yönündedir.' },
      ],
      narrationScript:
        'Ortalama hız, toplam yer değiştirmenin toplam zamana bölünmesiyle bulunur. Bir öğrenci doğu yönünde 40 metre yer değiştirip bu hareketi 10 saniyede tamamlamış olsun. Ortalama hızı 4 metre bölü saniye doğu yönündedir.',
    },
    // SAHNE 14
    {
      id: 'surat-ve-hiz-farki',
      order: 13,
      title: 'Sürat ve Hız Arasındaki Fark',
      subtitle: 'Sürat skaler, hız vektöreldir.',
      learningObjective: 'Skaler ve vektörel nicelikleri ayırmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Aynı 50 km/h süratle zıt yönlerde (doğu ve batı) ilerleyen iki araçta süratlerin eşit, hız vektörlerinin zıt olduğu gösterilir.',
      visualElements: [
        { id: 'two-cars', label: 'Zıt yönlü iki araç', role: 'comparison' },
      ],
      animations: [
        { id: 's14-1', target: 'two-cars', type: 'move', startRatio: 0.1, endRatio: 0.85, description: 'İki araç zıt yönlerde ilerler.' },
      ],
      onScreenTexts: ['Sürat: Skaler / Hız: Vektörel.'],
      narrationSegments: [
        { text: 'Şimdi iki kavramı karşılaştıralım.' },
        { text: 'Sürat yalnızca ne kadar hızlı hareket edildiğini söyler.' },
        { text: 'Hız ise hareketin yönünü de belirtir.' },
        { text: 'Bu nedenle sürat skaler, hız vektöreldir.' },
        { text: 'Aynı sürate sahip iki araç farklı yönlerde ilerleyebilir ve hız vektörleri farklı olur.' },
      ],
      narrationScript:
        'Şimdi iki kavramı karşılaştıralım. Sürat yalnızca ne kadar hızlı hareket edildiğini söyler. Hız ise hareketin yönünü de belirtir. Bu nedenle sürat skaler, hız vektöreldir. Aynı sürate sahip iki araç farklı yönlerde ilerleyebilir ve hız vektörleri farklı olur.',
    },
    // SAHNE 15
    {
      id: 'ivme-nedir',
      order: 14,
      title: 'İvme Nedir?',
      subtitle: 'Birim zamandaki hız değişimi.',
      learningObjective: 'İvmenin hız değişimi olduğunu kavratmak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ogretimi',
      durationSec: 21,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Otomobil 10 m/s hızdan 20 m/s hıza çıkar; hız farkı Δv ve ivme vektörü a gösterilir.',
      visualElements: [
        { id: 'accel-car', label: 'Hızlanan araç', role: 'hero' },
      ],
      animations: [
        { id: 's15-1', target: 'accel-car', type: 'move', startRatio: 0.1, endRatio: 0.85, description: 'Araç hızlanır, hız göstergesi 10dan 20ye çıkar.' },
      ],
      onScreenTexts: ['İvme = Birim zamandaki hız değişimi.'],
      narrationSegments: [
        { text: 'Bir otomobilin hızının zamanla değiştiğini düşün.' },
        { text: 'Araç önce yavaş ilerlerken giderek hızlanabilir.' },
        { text: 'Hızdaki bu değişimin geçen zamana oranına ivme denir.' },
        { text: 'İvme, hızın ne kadar ve ne yönde değiştiğini ifade eder.' },
        { text: 'Vektörel bir büyüklüktür.' },
      ],
      narrationScript:
        'Bir otomobilin hızının zamanla değiştiğini düşün. Araç önce yavaş ilerlerken giderek hızlanabilir. Hızdaki bu değişimin geçen zamana oranına ivme denir. İvme, hızın ne kadar ve ne yönde değiştiğini ifade eder. Vektörel bir büyüklüktür.',
    },
    // SAHNE 16
    {
      id: 'ivme-formulu',
      order: 15,
      title: 'İvme Formülü',
      subtitle: 'a = (vson − vilk) / Δt',
      learningObjective: 'İvme hesaplamayı öğretmek.',
      curriculumOutcome: OUTCOME_1,
      phase: 'uygulama',
      durationSec: 21,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'vilk = 10 m/s, vson = 20 m/s, Δt = 5 s değerleri formüle yerleşerek a = 10 / 5 = 2 m/s² hesaplanır.',
      visualElements: [
        { id: 'accel-formula', label: 'İvme formülü', role: 'hero' },
      ],
      animations: [
        { id: 's16-1', target: 'accel-formula', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: 'Değerler formüle yerleşir ve 2 m/s² bulunur.' },
      ],
      onScreenTexts: ['a = (vson − vilk) / Δt.'],
      narrationSegments: [
        { text: 'İvmeyi bulmak için son hızdan ilk hızı çıkarır ve bu farkı geçen zamana böleriz.' },
        { text: 'Örneğin ilk hız 10 metre bölü saniye, son hız 20 metre bölü saniye ve geçen zaman 5 saniye olsun.' },
        { text: 'İvme 10 bölü 5 işleminden 2 metre bölü saniye karedir.' },
      ],
      narrationScript:
        'İvmeyi bulmak için son hızdan ilk hızı çıkarır ve bu farkı geçen zamana böleriz. Örneğin ilk hız 10 metre bölü saniye, son hız 20 metre bölü saniye ve geçen zaman 5 saniye olsun. İvme 10 bölü 5 işleminden 2 metre bölü saniye karedir.',
    },
    // SAHNE 17
    {
      id: 'sabit-hiz-sifir-ivme',
      order: 16,
      title: 'Sabit Hız ve Sıfır İvme',
      subtitle: 'Hız değişmiyorsa ivme sıfırdır.',
      learningObjective: 'Sabit hızla hareket eden cismin ivmesinin sıfır olduğunu açıklamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kavram-ayrimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        '15 m/s sabit hızla eşit aralıklarda eşit yol alan araç ve yatay hız-zaman grafiği ile a = 0 gösterilir.',
      visualElements: [
        { id: 'const-vel-graph', label: 'Yatay hız-zaman grafiği', role: 'diagram' },
      ],
      animations: [
        { id: 's17-1', target: 'const-vel-graph', type: 'draw', startRatio: 0.1, endRatio: 0.85, description: 'Yatay hız grafiği çizilir ve a = 0 belirir.' },
      ],
      onScreenTexts: ['Sabit hız → Sıfır ivme.'],
      narrationSegments: [
        { text: 'Bir cisim eşit zaman aralıklarında aynı hızla hareket ediyorsa hızında değişim olmaz.' },
        { text: 'Hız değişimi sıfır olduğunda ivme de sıfırdır.' },
        { text: 'Yani sabit hızla hareket eden bir cismin ivmesi sıfırdır.' },
      ],
      narrationScript:
        'Bir cisim eşit zaman aralıklarında aynı hızla hareket ediyorsa hızında değişim olmaz. Hız değişimi sıfır olduğunda ivme de sıfırdır. Yani sabit hızla hareket eden bir cismin ivmesi sıfırdır.',
    },
    // SAHNE 18
    {
      id: 'otomobil-gostergesi-dusun',
      order: 17,
      title: 'Otomobil Göstergesi: Düşün ve Yorumla',
      subtitle: 'Anlık sürat mi, anlık hız mı?',
      learningObjective: 'Anlık sürat kavramını günlük yaşam örneğiyle değerlendirmek.',
      curriculumOutcome: OUTCOME_1,
      phase: 'degerlendirme',
      durationSec: 26,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        '80 km/h gösteren hız kadranı; 4 saniyelik düşünme süresinin ardından yön bilgisinin bulunmadığı vurgulanarak cevap anlık sürat olarak açılır.',
      visualElements: [
        { id: 'speedo-quiz', label: '80 km/h hız kadranı', role: 'hero' },
      ],
      animations: [
        { id: 's18-1', target: 'speedo-quiz', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Düşünme süresi sonrası anlık sürat cevabı açılır.' },
      ],
      onScreenTexts: ['Cevap: Anlık sürat.'],
      narrationSegments: [
        { text: 'Şimdi bir düşünme sorusu.' },
        { text: 'Bir otomobilin kadranındaki gösterge, anlık sürati mi yoksa anlık hızı mı ölçer?' },
        {
          text: 'Cevabı vermeden önce şunu düşün: Gösterge aracın hangi yöne gittiğini de gösteriyor mu?',
          pauseAfterSec: 4,
        },
        { text: 'Gösterge yalnızca aracın süratini sayısal olarak gösterir.' },
        { text: 'Hareket yönünü belirtmez.' },
        { text: 'Bu nedenle gösterilen değer anlık sürattir.' },
      ],
      narrationScript:
        'Şimdi bir düşünme sorusu. Bir otomobilin kadranındaki gösterge, anlık sürati mi yoksa anlık hızı mı ölçer? Cevabı vermeden önce şunu düşün: Gösterge aracın hangi yöne gittiğini de gösteriyor mu? Gösterge yalnızca aracın süratini sayısal olarak gösterir. Hareket yönünü belirtmez. Bu nedenle gösterilen değer anlık sürattir.',
    },
    // SAHNE 19
    {
      id: 'oteleme-hareketi',
      order: 18,
      title: 'Öteleme Hareketi',
      subtitle: 'Tüm parçalar aynı yönde, eşit yer değiştirir.',
      learningObjective: 'Öteleme hareketini tanımlamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 20,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Ön, orta ve arka noktaları işaretli bir otomobil modeli yatay ilerler; üç noktanın da aynı yönde eşit Δx aldığı gösterilir.',
      visualElements: [
        { id: 'translation-car', label: 'İşaretli noktalarla otomobil', role: 'hero' },
      ],
      animations: [
        { id: 's19-1', target: 'translation-car', type: 'move', startRatio: 0.1, endRatio: 0.85, description: 'Tüm noktalar aynı yönde eşit ilerler.' },
      ],
      onScreenTexts: ['Öteleme = Aynı yönde, eşit yer değiştirme.'],
      narrationSegments: [
        { text: 'Şimdi hareket türlerini inceleyelim.' },
        { text: 'Bir cismin bütün parçaları aynı yönde ve eşit miktarda yer değiştiriyorsa bu harekete öteleme hareketi denir.' },
        { text: 'Örneğin düz bir yolda ilerleyen otomobil öteleme hareketi yapar.' },
        { text: 'Cismin farklı noktaları aynı yönde ilerler.' },
      ],
      narrationScript:
        'Şimdi hareket türlerini inceleyelim. Bir cismin bütün parçaları aynı yönde ve eşit miktarda yer değiştiriyorsa bu harekete öteleme hareketi denir. Örneğin düz bir yolda ilerleyen otomobil öteleme hareketi yapar. Cismin farklı noktaları aynı yönde ilerler.',
    },
    // SAHNE 20
    {
      id: 'oteleme-ornekleri',
      order: 19,
      title: 'Öteleme Hareketi Örnekleri',
      subtitle: 'Ok, çivi ve kaydırakta kayan çocuk.',
      learningObjective: 'Öteleme hareketinin günlük hayat örneklerini tanımak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'uygulama',
      durationSec: 17,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Havada ilerleyen ok, çakılan çivi ve kaydıraktan kayan çocuk örnekleri seslendirme sırasıyla açılıp hareket eder.',
      visualElements: [
        { id: 'translation-examples', label: 'Üç öteleme örneği', role: 'example' },
      ],
      animations: [
        { id: 's20-1', target: 'translation-examples', type: 'reveal', startRatio: 0.1, endRatio: 0.85, description: 'Üç örnek sırayla açılır ve doğrusal ilerler.' },
      ],
      onScreenTexts: ['Öteleme hareketine üç örnek.'],
      narrationSegments: [
        { text: 'Öteleme hareketini günlük hayatta birçok yerde görebiliriz.' },
        { text: 'Havada ilerleyen bir ok, çakılmakta olan bir çivi ve kaydıraktan kayan bir çocuk öteleme hareketine örnektir.' },
      ],
      narrationScript:
        'Öteleme hareketini günlük hayatta birçok yerde görebiliriz. Havada ilerleyen bir ok, çakılmakta olan bir çivi ve kaydıraktan kayan bir çocuk öteleme hareketine örnektir.',
    },
    // SAHNE 21
    {
      id: 'donme-hareketi',
      order: 20,
      title: 'Dönme Hareketi',
      subtitle: 'Sabit eksen çevresinde çembersel hareket.',
      learningObjective: 'Dönme hareketini tanımlamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 18,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Sabit merkez ekseni etrafında dönen vantilatör pervanesi ve ucundaki işaretli noktanın çembersel yörüngesi çizilir.',
      visualElements: [
        { id: 'rot-fan', label: 'Dönen pervane ve eksen', role: 'hero' },
      ],
      animations: [
        { id: 's21-1', target: 'rot-fan', type: 'orbit', startRatio: 0.05, endRatio: 0.95, description: 'Pervane sabit eksen çevresinde döner.' },
      ],
      onScreenTexts: ['Dönme = Sabit eksen çevresinde hareket.'],
      narrationSegments: [
        { text: 'Bir cismin parçaları sabit bir eksen etrafında çembersel yörüngeler çiziyorsa dönme hareketi yapar.' },
        { text: 'Bu harekette her parça eksene göre belirli bir uzaklıkta kalır ve eksen etrafında döner.' },
      ],
      narrationScript:
        'Bir cismin parçaları sabit bir eksen etrafında çembersel yörüngeler çiziyorsa dönme hareketi yapar. Bu harekette her parça eksene göre belirli bir uzaklıkta kalır ve eksen etrafında döner.',
    },
    // SAHNE 22
    {
      id: 'donme-ornekleri',
      order: 21,
      title: 'Dönme Hareketi Örnekleri',
      subtitle: 'Rüzgâr türbini, saat dişlisi, vantilatör, dönme dolap.',
      learningObjective: 'Dönme hareketi örneklerini sınıflandırmak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'uygulama',
      durationSec: 23,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Rüzgâr türbini, mekanik saat, tavan vantilatörü ve dönme dolap fotoğrafları sırayla açılıp üzerlerinde dönme ekseni animasyonu gösterilir.',
      visualElements: [
        { id: 'rot-examples', label: 'Dört dönme örneği', role: 'example' },
      ],
      animations: [
        { id: 's22-1', target: 'rot-examples', type: 'orbit', startRatio: 0.1, endRatio: 0.9, description: 'Her örnek sırayla açılıp eksen çevresinde döner.' },
      ],
      onScreenTexts: ['Ortak özellik: Eksen çevresinde dönüş.'],
      narrationSegments: [
        { text: 'Rüzgâr türbini pervanesi kendi ekseni etrafında döner.' },
        { text: 'Mekanik saatin dişli çarkları da dönme hareketi yapar.' },
        { text: 'Tavan vantilatörünün pervaneleri de aynı hareket türüne örnektir.' },
        { text: 'Dönme dolabın kabinleri ise dönme hareketi sırasında farklı bir davranış gösterebilir; burada bütün sistemin eksen çevresindeki dönüşünü inceliyoruz.' },
      ],
      narrationScript:
        'Rüzgâr türbini pervanesi kendi ekseni etrafında döner. Mekanik saatin dişli çarkları da dönme hareketi yapar. Tavan vantilatörünün pervaneleri de aynı hareket türüne örnektir. Dönme dolabın kabinleri ise dönme hareketi sırasında farklı bir davranış gösterebilir; burada bütün sistemin eksen çevresindeki dönüşünü inceliyoruz.',
    },
    // SAHNE 23
    {
      id: 'titresim-hareketi',
      order: 22,
      title: 'Titreşim Hareketi',
      subtitle: 'Denge konumu çevresinde iki nokta arasında gidip gelme.',
      learningObjective: 'Titreşim hareketini tanımlamak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 19,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek sarkaç fotoğrafı ve yanında denge noktası ile iki uç konum arasında salınan sarkaç modeli.',
      visualElements: [
        { id: 'pendulum-model', label: 'Salınan sarkaç', role: 'hero' },
      ],
      animations: [
        { id: 's23-1', target: 'pendulum-model', type: 'move', startRatio: 0.05, endRatio: 0.95, description: 'Sarkaç iki uç arasında salınır.' },
      ],
      onScreenTexts: ['Titreşim = İki konum arasında gidip gelme.'],
      narrationSegments: [
        { text: 'Bir cismin iki nokta arasında tekrarlı biçimde gidip gelmesine titreşim hareketi denir.' },
        { text: 'Bu hareket sırasında cisim bir denge konumu çevresinde ileri ve geri hareket eder.' },
        { text: 'Örneğin bir sarkaç bu hareketi gerçekleştirir.' },
      ],
      narrationScript:
        'Bir cismin iki nokta arasında tekrarlı biçimde gidip gelmesine titreşim hareketi denir. Bu hareket sırasında cisim bir denge konumu çevresinde ileri ve geri hareket eder. Örneğin bir sarkaç bu hareketi gerçekleştirir.',
    },
    // SAHNE 24
    {
      id: 'titresim-ornekleri',
      order: 23,
      title: 'Titreşim Hareketi Örnekleri',
      subtitle: 'Metronom, yay, salıncak, saz teli, telefon.',
      learningObjective: 'Titreşim hareketini gerçek nesneler üzerinden tanımak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'uygulama',
      durationSec: 22,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Metronom, yay-kütle, salıncak, saz teli ve telefon titreşimi sırayla açılır ve her biri kendi fiziksel titreşimini gösterir.',
      visualElements: [
        { id: 'vib-examples', label: 'Beş titreşim örneği', role: 'example' },
      ],
      animations: [
        { id: 's24-1', target: 'vib-examples', type: 'reveal', startRatio: 0.05, endRatio: 0.95, description: 'Beş örnek sırayla açılıp titreşir.' },
      ],
      onScreenTexts: ['Titreşim hareketine beş örnek.'],
      narrationSegments: [
        { text: 'Metronomun kolu iki taraf arasında gidip gelir.' },
        { text: 'Yayın ucuna asılan cisim ileri geri hareket eder.' },
        { text: 'Salıncakta sallanan çocuk da benzer bir hareket yapar.' },
        { text: 'Saz telinin titreşmesi ve telefonun titreşim uyarısı da titreşim hareketine örnektir.' },
      ],
      narrationScript:
        'Metronomun kolu iki taraf arasında gidip gelir. Yayın ucuna asılan cisim ileri geri hareket eder. Salıncakta sallanan çocuk da benzer bir hareket yapar. Saz telinin titreşmesi ve telefonun titreşim uyarısı da titreşim hareketine örnektir.',
    },
    // SAHNE 25
    {
      id: 'uc-hareket-karsilastirma',
      order: 24,
      title: 'Üç Temel Hareket Türü',
      subtitle: 'Öteleme, Dönme ve Titreşim karşılaştırması.',
      learningObjective: 'Hareket türlerini ortak özelliklerine göre sınıflandırmak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'karsilastirma',
      durationSec: 22,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Öteleme, dönme ve titreşim hareketleri sırayla açılır ve her birinin yörünge izi yan yana karşılaştırılır.',
      visualElements: [
        { id: 'three-types', label: 'Üç hareket türü karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 's25-1', target: 'three-types', type: 'compare', startRatio: 0.1, endRatio: 0.9, description: 'Üç hareket türü sırayla açılıp karşılaştırılır.' },
      ],
      onScreenTexts: ['Öteleme / Dönme / Titreşim.'],
      narrationSegments: [
        { text: 'Şimdi üç temel hareket türünü karşılaştıralım.' },
        { text: 'Ötelemede cismin bütün parçaları aynı yönde yer değiştirir.' },
        { text: 'Dönmede parçalar sabit bir eksen çevresinde çembersel hareket yapar.' },
        { text: 'Titreşimde ise cisim iki konum arasında gidip gelir.' },
        { text: 'Bu ortak özellikler hareket türlerini birbirinden ayırmamızı sağlar.' },
      ],
      narrationScript:
        'Şimdi üç temel hareket türünü karşılaştıralım. Ötelemede cismin bütün parçaları aynı yönde yer değiştirir. Dönmede parçalar sabit bir eksen çevresinde çembersel hareket yapar. Titreşimde ise cisim iki konum arasında gidip gelir. Bu ortak özellikler hareket türlerini birbirinden ayırmamızı sağlar.',
    },
    // SAHNE 26
    {
      id: 'bilesik-hareket',
      order: 25,
      title: 'Bileşik Hareket',
      subtitle: 'Bisiklet tekerleği = Öteleme + Dönme.',
      learningObjective: 'Bir cismin aynı anda birden fazla hareket yapabileceğini kavratmak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'kavram-ogretimi',
      durationSec: 22,
      transition: 'zoom-through',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0D9488',
      backgroundGradient: LAB_BG,
      visualDescription:
        'İlerleyen bisiklet tekerleği üzerinde hem yatay öteleme oku hem dönme yayı hem de birleşik sikloid izi gösterilir.',
      visualElements: [
        { id: 'bike-wheel', label: 'Bileşik hareket yapan tekerlek', role: 'hero' },
      ],
      animations: [
        { id: 's26-1', target: 'bike-wheel', type: 'move', startRatio: 0.1, endRatio: 0.9, description: 'Tekerlek hem döner hem ilerler.' },
      ],
      onScreenTexts: ['Bileşik hareket = Öteleme + Dönme.'],
      narrationSegments: [
        { text: 'Günlük hayatta bazı cisimler aynı anda birden fazla hareket yapabilir.' },
        { text: 'Buna bileşik hareket denir.' },
        { text: 'Örneğin ilerleyen bir bisikletin tekerleğini düşün.' },
        { text: 'Tekerlek hem bisikletle birlikte ileri doğru ilerler hem de kendi ekseni etrafında döner.' },
        { text: 'Yani hem öteleme hem dönme hareketi yapar.' },
      ],
      narrationScript:
        'Günlük hayatta bazı cisimler aynı anda birden fazla hareket yapabilir. Buna bileşik hareket denir. Örneğin ilerleyen bir bisikletin tekerleğini düşün. Tekerlek hem bisikletle birlikte ileri doğru ilerler hem de kendi ekseni etrafında döner. Yani hem öteleme hem dönme hareketi yapar.',
    },
    // SAHNE 27
    {
      id: 'duvar-saati-karsilastirma',
      order: 26,
      title: 'Duvar Saati: Dönme ve Titreşim',
      subtitle: 'Saat kolları döner, sarkaç titreşir.',
      learningObjective: 'Dönme ve titreşim hareketlerini aynı sistem üzerinde karşılaştırmak.',
      curriculumOutcome: OUTCOME_2,
      phase: 'karsilastirma',
      durationSec: 21,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#D97706',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Gerçek sarkaçlı duvar saati fotoğrafı ile akrep-yelkovanın dönme, sarkacın titreşim izi ayrı renklerle gösterilir.',
      visualElements: [
        { id: 'wall-clock', label: 'Sarkaçlı duvar saati', role: 'hero' },
      ],
      animations: [
        { id: 's27-1', target: 'wall-clock', type: 'compare', startRatio: 0.1, endRatio: 0.9, description: 'Kollar dönerken sarkaç salınır.' },
      ],
      onScreenTexts: ['Saat kolları: Dönme / Sarkaç: Titreşim.'],
      narrationSegments: [
        { text: 'Bir duvar saatini inceleyelim.' },
        { text: 'Saatin akrebi ve yelkovanı sabit bir eksen çevresinde çembersel hareket yapar.' },
        { text: 'Bu nedenle dönme hareketi gerçekleştirirler.' },
        { text: 'Saatin sarkacı ise iki denge noktası arasında gidip gelir.' },
        { text: 'Dolayısıyla titreşim hareketi yapar.' },
      ],
      narrationScript:
        'Bir duvar saatini inceleyelim. Saatin akrebi ve yelkovanı sabit bir eksen çevresinde çembersel hareket yapar. Bu nedenle dönme hareketi gerçekleştirirler. Saatin sarkacı ise iki denge noktası arasında gidip gelir. Dolayısıyla titreşim hareketi yapar.',
    },
    // SAHNE 28
    {
      id: 'genel-konu-ozeti',
      order: 27,
      title: 'Genel Konu Özeti',
      subtitle: 'Hareketin 7 temel kavramı.',
      learningObjective: 'Bütün temel kavramları sentezlemek.',
      curriculumOutcome: OUTCOME_2,
      phase: 'butuncul-ozet',
      durationSec: 29,
      transition: 'crossfade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Referans noktası, konum, alınan yol, yer değiştirme, sürat-hız, ivme ve hareket türleri sırayla açılır.',
      visualElements: [
        { id: 'summary-flow', label: '7 temel kavram akışı', role: 'diagram' },
      ],
      animations: [
        { id: 's28-1', target: 'summary-flow', type: 'reveal', startRatio: 0.05, endRatio: 0.95, description: '7 temel kavram sırayla belirir.' },
      ],
      onScreenTexts: ['Hareketin temel kavramları.'],
      narrationSegments: [
        { text: 'Artık hareketin temel kavramlarını biliyoruz.' },
        { text: 'Referans noktası hareketi tanımlamamızı sağlar.' },
        { text: 'Konum, cismin bu noktaya göre yönlü yeridir.' },
        { text: 'Alınan yol izlenen rotanın toplam uzunluğudur.' },
        { text: 'Yer değiştirme ilk ve son konum arasındaki yönlü uzaklıktır.' },
        { text: 'Sürat alınan yolun zamana oranı, hız yer değiştirmenin zamana oranıdır.' },
        { text: 'İvme ise hız değişiminin zamana oranıdır.' },
        { text: 'Hareketlerimiz öteleme, dönme ve titreşim olarak sınıflandırılabilir.' },
      ],
      narrationScript:
        'Artık hareketin temel kavramlarını biliyoruz. Referans noktası hareketi tanımlamamızı sağlar. Konum, cismin bu noktaya göre yönlü yeridir. Alınan yol izlenen rotanın toplam uzunluğudur. Yer değiştirme ilk ve son konum arasındaki yönlü uzaklıktır. Sürat alınan yolun zamana oranı, hız yer değiştirmenin zamana oranıdır. İvme ise hız değişiminin zamana oranıdır. Hareketlerimiz öteleme, dönme ve titreşim olarak sınıflandırılabilir.',
    },
    // SAHNE 29
    {
      id: 'cozumlu-kontrol-sorusu',
      order: 28,
      title: 'Çözümlü Kontrol Sorusu',
      subtitle: 'Yol, yer değiştirme, sürat ve hız uygulaması.',
      learningObjective: 'Temel kavramları tek problem üzerinde birlikte uygulamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'uygulama',
      durationSec: 32,
      transition: 'slide-left',
      badgeLabel: BADGE_LABEL,
      accentColor: '#059669',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Doğuya 30 m, ardından batıya 10 m yürüyen öğrenci için 4 adım (40 m yol, 20 m doğu yer değiştirme, 2 m/s sürat, 1 m/s doğu hız) sırayla çözülür.',
      visualElements: [
        { id: 'quiz-solution', label: 'Adım adım çözüm', role: 'hero' },
      ],
      animations: [
        { id: 's29-1', target: 'quiz-solution', type: 'draw', startRatio: 0.1, endRatio: 0.9, description: 'Rota çizilir ve 4 adım sırayla hesaplanır.' },
      ],
      onScreenTexts: ['Yol: 40 m / Yer değiştirme: 20 m doğu.'],
      narrationSegments: [
        { text: 'Şimdi öğrendiklerimizi uygulayalım.' },
        { text: 'Bir öğrenci önce doğuya 30 metre, ardından batıya 10 metre yürüyor.' },
        { text: 'Toplam hareket süresi 20 saniye.' },
        { text: 'Önce alınan yolu bulalım. Otuz metre artı on metre, toplam 40 metredir.' },
        { text: 'Şimdi yer değiştirmeye bakalım. Öğrenci başlangıç noktasından doğuya doğru net 20 metre ilerlemiştir.' },
        { text: 'Ortalama sürat, 40 bölü 20 işleminden 2 metre bölü saniyedir.' },
        { text: 'Ortalama hız ise 20 bölü 20 işleminden 1 metre bölü saniye doğu yönündedir.' },
      ],
      narrationScript:
        'Şimdi öğrendiklerimizi uygulayalım. Bir öğrenci önce doğuya 30 metre, ardından batıya 10 metre yürüyor. Toplam hareket süresi 20 saniye. Önce alınan yolu bulalım. Otuz metre artı on metre, toplam 40 metredir. Şimdi yer değiştirmeye bakalım. Öğrenci başlangıç noktasından doğuya doğru net 20 metre ilerlemiştir. Ortalama sürat, 40 bölü 20 işleminden 2 metre bölü saniyedir. Ortalama hız ise 20 bölü 20 işleminden 1 metre bölü saniye doğu yönündedir.',
    },
    // SAHNE 30
    {
      id: 'kapanis-trafik-guvenligi',
      order: 29,
      title: 'Trafik Güvenliği: Düşün ve Değerlendir',
      subtitle: 'Ortalama sürat mi, anlık sürat mi?',
      learningObjective: 'Ortalama sürat ve anlık sürat kavramlarını trafik güvenliği üzerinden yorumlamak.',
      curriculumOutcome: OUTCOME_1,
      phase: 'kapanis',
      durationSec: 32,
      transition: 'fade',
      badgeLabel: BADGE_LABEL,
      accentColor: '#0284C7',
      backgroundGradient: LAB_BG,
      visualDescription:
        'Otoyol üzerinde tek nokta radar ölçümü ile iki nokta arası ortalama sürat koridoru karşılaştırılır.',
      visualElements: [
        { id: 'highway-sim', label: 'Otoyol ölçüm simülasyonu', role: 'hero' },
      ],
      animations: [
        { id: 's30-1', target: 'highway-sim', type: 'move', startRatio: 0.1, endRatio: 0.9, description: 'Araç ölçüm noktalarından geçer.' },
      ],
      onScreenTexts: ['Trafik güvenliği için hangi ölçüm daha anlamlı?'],
      narrationSegments: [
        { text: 'Son bir düşünme sorusu.' },
        { text: 'Sence otoyollarda trafik güvenliği açısından ortalama sürat tespiti mi yoksa tek bir noktadaki anlık sürat tespiti mi daha etkilidir?' },
        { text: 'Anlık sürat, aracın belirli bir noktadaki süratini gösterir.' },
        { text: 'Ortalama sürat ise iki nokta arasındaki toplam yolun toplam zamana oranıdır.' },
        { text: 'Bu iki ölçüm farklı bilgiler verir.' },
        { text: 'Sence hangisi sürücünün yol boyunca nasıl hareket ettiğini daha iyi anlamamızı sağlar?' },
        { text: 'Bu soruyu kendi gerekçelerinle değerlendirmeyi unutma.', pauseAfterSec: 5 },
      ],
      narrationScript:
        'Son bir düşünme sorusu. Sence otoyollarda trafik güvenliği açısından ortalama sürat tespiti mi yoksa tek bir noktadaki anlık sürat tespiti mi daha etkilidir? Anlık sürat, aracın belirli bir noktadaki süratini gösterir. Ortalama sürat ise iki nokta arasındaki toplam yolun toplam zamana oranıdır. Bu iki ölçüm farklı bilgiler verir. Sence hangisi sürücünün yol boyunca nasıl hareket ettiğini daha iyi anlamamızı sağlar? Bu soruyu kendi gerekçelerinle değerlendirmeyi unutma.',
    },
  ],
};
