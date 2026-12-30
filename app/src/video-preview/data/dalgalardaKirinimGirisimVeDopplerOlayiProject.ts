import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '12. Sınıf · Fizik';
const BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';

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
  return Math.max(11, Math.ceil(words / 2.15 + pauses + 1.5));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor' | 'durationSec'
  > & {
    accentColor?: string;
    durationSec?: number;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#0D9488',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const dalgalardaKirinimGirisimVeDopplerOlayiChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-su-kirinim',
    title: '1. Su Dalgalarında Kırınım',
    subtitle: 'Doğrusal dalgalar, dar yarık ve dalgakıranlar',
    sceneIds: [
      'diffraction-01',
      'diffraction-02',
      'diffraction-03',
      'diffraction-04',
      'diffraction-05',
      'diffraction-06',
      'diffraction-07',
    ],
  },
  {
    id: 'bolum-2-su-girisim',
    title: '2. Su Dalgalarında Girişim',
    subtitle: 'Yapıcı ve yıkıcı girişim, katar ve düğüm çizgileri',
    sceneIds: [
      'interference-01',
      'interference-02',
      'interference-03',
      'interference-04',
      'interference-05',
      'interference-06',
      'interference-07',
    ],
  },
  {
    id: 'bolum-3-isikta-girisim',
    title: '3. Işıkta Girişim (Young Deneyi)',
    subtitle: 'Çift yarık, aydınlık/karanlık saçaklar ve değişkenler',
    sceneIds: [
      'young-01',
      'young-02',
      'young-03',
      'young-04',
      'young-05',
      'young-06',
      'young-07',
      'young-08',
      'young-09',
      'young-10',
    ],
  },
  {
    id: 'bolum-4-isikta-kirinim',
    title: '4. Işıkta Kırınım (Tek Yarık)',
    subtitle: 'Tek yarık, gölge kenarları ve çift yarık karşılaştırması',
    sceneIds: [
      'light-diffraction-01',
      'light-diffraction-02',
      'light-diffraction-03',
      'light-diffraction-04',
      'light-diffraction-05',
      'light-diffraction-06',
      'light-diffraction-07',
    ],
  },
  {
    id: 'bolum-5-doppler-olayi',
    title: '5. Doppler Olayı',
    subtitle: 'Ses, ışık, mavi/kırmızıya kayma, radar ve ultrason',
    sceneIds: [
      'doppler-01',
      'doppler-02',
      'doppler-03',
      'doppler-04',
      'doppler-05',
      'doppler-06',
      'doppler-07',
      'doppler-08',
      'doppler-09',
      'doppler-10',
    ],
  },
  {
    id: 'bolum-6-ozet-kontrol',
    title: '6. Genel Özet ve Kontrol',
    subtitle: 'Sentez, öğrenme kontrol soruları ve kapanış etkinliği',
    sceneIds: ['summary-01', 'summary-02', 'summary-03'],
  },
];

const scenes: PreviewSceneDefinition[] = [
  // ==================== BÖLÜM 1 – SU DALGALARINDA KIRINIM ====================
  makeScene({
    id: 'diffraction-01',
    order: 1,
    title: 'Dalgalara Ne Oluyor?',
    subtitle: 'Bilimsel keşif laboratuvarda başlıyor',
    learningObjective: 'Dalga davranışını keşfetmeye yönelik merak oluşturmak.',
    curriculumOutcome: '12.3.1.1. Dalgalarda kırınım olayını açıklar.',
    phase: 'merak-uyandirma',
    transition: 'zoom-through',
    visualDescription:
      'Aydınlık fizik laboratuvarındaki dalga leğeninde düzenli doğrusal su dalgaları iki engel arasındaki dar geçide ilerler; kamera geçide yaklaşır.',
    visualElements: [
      { id: 'tank', label: 'Dalga Leğeni', role: 'hero' },
      { id: 'gap', label: 'Dar Geçit', role: 'detail' },
    ],
    animations: [
      { id: 'wave-move', target: 'tank', type: 'travel', startRatio: 0, endRatio: 1, description: 'Doğrusal dalgalar yatay yönde ilerler.' },
    ],
    onScreenTexts: ['DALGALARIN DAVRANIŞI'],
    narrationSegments: segs(
      { text: 'Bir su yüzeyinde ilerleyen dalgalar düşün.' },
      { text: 'Önlerine dar bir geçit çıktığında ne olur?' },
      { text: 'Düz ilerlemeye devam mı ederler, yoksa geçitten sonra farklı yönlere mi yayılırlar?' },
      { text: 'Gelin, bu değişimi birlikte inceleyelim.' }
    ),
  }),
  makeScene({
    id: 'diffraction-02',
    order: 2,
    title: 'Doğrusal Dalga Cephesi',
    subtitle: 'Engel yokken dalgalar paralel ilerler',
    learningObjective: 'Doğrusal dalgaların biçimini tanımak.',
    curriculumOutcome: '12.3.1.1. Dalgalarda kırınım olayını açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Üstten görülen su leğeninde eşit aralıklı paralel dalga cepheleri soldan sağa ilerler.',
    visualElements: [{ id: 'fronts', label: 'Doğrusal Dalgalar', role: 'hero' }],
    animations: [
      { id: 'front-travel', target: 'fronts', type: 'travel', startRatio: 0, endRatio: 1, description: 'Paralel dalga cepheleri ilerler.' },
    ],
    onScreenTexts: ['DOĞRUSAL DALGALAR'],
    narrationSegments: segs(
      { text: 'Önce dalgaların başlangıç biçimine bakalım.' },
      { text: 'Su yüzeyinde birbirine paralel ilerleyen bu dalgalara doğrusal dalgalar denir.' },
      { text: 'Henüz karşılarında herhangi bir engel bulunmadığı için dalga cepheleri düz biçimlerini korur.' }
    ),
  }),
  makeScene({
    id: 'diffraction-03',
    order: 3,
    title: 'Dalga Bükülüyor',
    subtitle: 'Dar aralıktan geçen dalgalar dairesel yayılır',
    learningObjective: 'Kırınımın fiziksel mekanizmasını kavramak.',
    curriculumOutcome: '12.3.1.1. Dalgalarda kırınım olayını açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'Doğrusal dalga cepheleri dar yarıktan geçerken bükülerek yarım daire şeklinde yayılır; kırınım etiketi belirir.',
    visualElements: [{ id: 'diffraction', label: 'Kırınım', role: 'hero' }],
    animations: [
      { id: 'bend', target: 'diffraction', type: 'transform', startRatio: 0, endRatio: 1, description: 'Dalga cepheleri yarıktan sonra daireselleşir.' },
    ],
    onScreenTexts: ['KIRINIM'],
    narrationSegments: segs(
      { text: 'Doğrusal dalgalar dar bir aralıktan geçerken bükülerek yayılmaya başlar.' },
      { text: 'Geçitten çıkan dalgalar artık düz çizgiler şeklinde ilerlemez.' },
      { text: 'Yarıktan itibaren dairesel dalga cepheleri oluşur.' },
      { text: 'İşte dalgaların dar bir aralıktan geçerken bükülmesine kırınım denir.' }
    ),
  }),
  makeScene({
    id: 'diffraction-04',
    order: 4,
    title: 'Kırınım Ne Zaman Artar?',
    subtitle: 'Dalga boyu ve yarık genişliği karşılaştırması',
    learningObjective: 'λ ile w arasındaki ilişkinin kırınım üzerindeki etkisini kavramak.',
    curriculumOutcome: '12.3.1.1. Kırınımın dalga boyu ve yarık genişliğine bağlılığını açıklar.',
    phase: 'karsilastirma',
    transition: 'masked-reveal',
    visualDescription:
      'Üç ayrı deney bölgesi anlatım sırasıyla açılır: λ < w, λ ≈ w ve λ > w.',
    visualElements: [
      { id: 'case1', label: 'λ < w', role: 'comparison' },
      { id: 'case2', label: 'λ ≈ w', role: 'comparison' },
      { id: 'case3', label: 'λ > w', role: 'comparison' },
    ],
    animations: [
      { id: 'compare-slits', target: 'case1', type: 'compare', startRatio: 0, endRatio: 1, description: 'Üç farklı yarık genişliği sırayla açılır.' },
    ],
    onScreenTexts: ['λ < w', 'λ ≈ w', 'λ > w'],
    narrationSegments: segs(
      { text: 'Kırınımın belirginliği, dalga boyunun yarık genişliğine göre büyüklüğüne bağlıdır.' },
      { text: 'Dalga boyu yarık genişliğinden küçükse dalgalar doğrusal biçimlerini büyük ölçüde korur.' },
      { text: 'İkisi yaklaşık eşit olduğunda bükülme belirginleşmeye başlar.' },
      { text: 'Dalga boyu yarıktan büyükse kırınım çok daha belirgin hâle gelir.' }
    ),
  }),
  makeScene({
    id: 'diffraction-05',
    order: 5,
    title: 'Kırınımı Nasıl Artırırız?',
    subtitle: 'Yarık genişliği, derinlik ve frekans etkisi',
    learningObjective: 'Dalga boyu ve yarık genişliğinin kırınıma etkisini açıklamak.',
    curriculumOutcome: '12.3.1.1. Kırınımı etkileyen değişkenleri açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Etkileşimli dalga leğeni simülasyonunda önce yarık daraltılır, ardından derinlik artırılır ve frekans azaltılır.',
    visualElements: [{ id: 'sim', label: 'Kırınım Simülasyonu', role: 'hero' }],
    animations: [
      { id: 'adjust', target: 'sim', type: 'transform', startRatio: 0, endRatio: 1, description: 'Yarık daralır, dalga boyu büyür.' },
    ],
    onScreenTexts: ['Yarık Daraltma', 'Derinlik Artışı', 'Frekans Azaltma'],
    narrationSegments: segs(
      { text: 'Kırınımın daha belirgin olmasını istiyorsak iki farklı değişiklik yapabiliriz.' },
      { text: 'Birincisi yarık genişliğini küçültmek.' },
      { text: 'İkincisi dalga boyunu büyütmek.' },
      { text: 'Su leğeninin derinliğini artırdığımızda dalga hızı ve dalga boyu büyür.' },
      { text: 'Kaynağın frekansını azalttığımızda da dalga boyu artar.' },
      { text: 'Her iki durumda da kırınım daha belirgin hâle gelir.' }
    ),
  }),
  makeScene({
    id: 'diffraction-06',
    order: 6,
    title: 'Limanlar Nasıl Korunur?',
    subtitle: 'Dalgakıranlar ve kırınımın günlük yaşam örneği',
    learningObjective: 'Kırınımın günlük yaşamdaki uygulamasını kavramak.',
    curriculumOutcome: '12.3.1.1. Günlük yaşamda kırınım örneklerini tanır.',
    phase: 'uygulama',
    transition: 'iris-reveal',
    visualDescription:
      'Açık deniz dalgaları liman girişindeki dalgakırandan geçerken bükülüp geniş alana dağılarak liman içini sakin tutar.',
    visualElements: [{ id: 'harbor', label: 'Dalgakıran ve Liman', role: 'hero' }],
    animations: [
      { id: 'sea-waves', target: 'harbor', type: 'travel', startRatio: 0, endRatio: 1, description: 'Deniz dalgaları girişte bükülerek yayılır.' },
    ],
    onScreenTexts: ['DALGAKIRANLAR VE KIRINIM'],
    narrationSegments: segs(
      { text: 'Bu olayın günlük yaşamda da önemli bir karşılığı vardır.' },
      { text: 'Limanların girişlerine yapılan dalgakıranlar, su dalgalarının bükülerek yayılmasını sağlar.' },
      { text: 'Böylece dalga enerjisi geniş bir alana dağılır ve limandaki gemiler ile kıyı daha iyi korunur.' }
    ),
  }),
  makeScene({
    id: 'diffraction-07',
    order: 7,
    title: 'Sen de Deneyebilirsin',
    subtitle: 'Cetvel ve silgilerle kırınım tahmini',
    learningObjective: 'Kırınımı basit bir deneyle gözlemleyebilmek.',
    curriculumOutcome: '12.3.1.1. Kırınımı deneysel olarak tahmin eder.',
    phase: 'dusunme-ve-degerlendirme',
    transition: 'zoom-through',
    visualDescription:
      'Su kabı, cetvel ve iki silgiyle kurulan deneyde silgiler arası mesafe daraldıkça dalgaların nasıl değişeceği sorulur.',
    visualElements: [{ id: 'exp', label: 'Ev Deneyi', role: 'hero' }],
    animations: [
      { id: 'narrow-gap', target: 'exp', type: 'transform', startRatio: 0, endRatio: 1, description: 'Silgiler yaklaşır ve kırınım ortaya çıkar.' },
    ],
    onScreenTexts: ['ARALIĞI DARALT, DEĞİŞİMİ GÖZLEMLE'],
    narrationSegments: segs(
      { text: 'Şimdi senin de yapabileceğin bir deney düşünelim.' },
      { text: 'Bir su kabında cetvelle doğrusal dalgalar üret.' },
      { text: 'İki silgiyi karşılıklı yerleştirerek dar bir geçit oluştur.' },
      { text: 'Silgiler arasındaki mesafeyi yavaşça küçült.' },
      { text: 'Sence dalgaların geçitten sonraki şekli nasıl değişir?', pauseAfterSec: 4 },
      { text: 'Aralık genişken dalgalar doğrusal biçimlerini korur.' },
      { text: 'Aralık dalga boyuna yaklaştığında geçitten çıkan dalgalar bükülerek dairesel biçimde yayılır.' }
    ),
  }),

  // ==================== BÖLÜM 2 – SU DALGALARINDA GİRİŞİM ====================
  makeScene({
    id: 'interference-01',
    order: 8,
    title: 'İki Kaynak, Tek Yüzey',
    subtitle: 'İki noktasal kaynaktan yayılan dairesel dalgalar',
    learningObjective: 'İki noktasal kaynaktan yayılan dalgaları tanımak.',
    curriculumOutcome: '12.3.1.2. Su dalgalarında girişim olayını açıklar.',
    phase: 'merak-uyandirma',
    transition: 'layered-slide',
    visualDescription:
      'Durgun su yüzeyinde iki noktada eş zamanlı titreşim başlar ve genişleyen dairesel dalgalar üst üste gelir.',
    visualElements: [{ id: 'sources', label: 'İki Noktasal Kaynak', role: 'hero' }],
    animations: [
      { id: 'ripples', target: 'sources', type: 'pulse', startRatio: 0, endRatio: 1, description: 'Eş merkezli halkalar büyür ve kesişir.' },
    ],
    onScreenTexts: ['İKİ NOKTASAL KAYNAK'],
    narrationSegments: segs(
      { text: 'Şimdi su yüzeyinde iki ayrı noktaya aynı anda dokunduğumuzu düşünelim.' },
      { text: 'Her iki noktadan da dairesel dalgalar yayılır.' },
      { text: 'Bu dalgalar ilerleyerek aynı bölgede karşılaşır.' },
      { text: 'Peki karşılaştıklarında ne olur?' }
    ),
  }),
  makeScene({
    id: 'interference-02',
    order: 9,
    title: 'Dalgalar Birleşirse',
    subtitle: 'Yapıcı girişim ve dalga katarı',
    learningObjective: 'Yapıcı girişimi anlamak.',
    curriculumOutcome: '12.3.1.2. Yapıcı girişim ve katar çizgisini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'İki dalga tepesi ve ardından iki çukur aynı noktada birleşerek genliği büyütür.',
    visualElements: [{ id: 'constructive', label: 'Yapıcı Girişim', role: 'hero' }],
    animations: [
      { id: 'sum', target: 'constructive', type: 'transform', startRatio: 0, endRatio: 1, description: 'Dalgalar üst üste binip güçlenir.' },
    ],
    onScreenTexts: ['YAPICI GİRİŞİM – DALGA KATARI'],
    narrationSegments: segs(
      { text: 'İki dalganın tepeleri aynı noktada karşılaşırsa birbirini güçlendirir.' },
      { text: 'Aynı şekilde iki dalganın çukuru da karşılaştığında titreşim büyür.' },
      { text: 'Böylece maksimum genlikli noktalar meydana gelir.' },
      { text: 'Bu noktalara dalga katarı veya karın çizgisi denir.' }
    ),
  }),
  makeScene({
    id: 'interference-03',
    order: 10,
    title: 'Dalgalar Birbirini Söndürürse',
    subtitle: 'Yıkıcı girişim ve düğüm çizgisi',
    learningObjective: 'Yıkıcı girişimi anlamak.',
    curriculumOutcome: '12.3.1.2. Yıkıcı girişim ve düğüm çizgisini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'masked-reveal',
    visualDescription:
      'Bir dalga tepesi ile bir dalga çukuru karşılıklı ilerleyip üst üste geldiklerinde yüzey düzleşir.',
    visualElements: [{ id: 'destructive', label: 'Yıkıcı Girişim', role: 'hero' }],
    animations: [
      { id: 'cancel', target: 'destructive', type: 'transform', startRatio: 0, endRatio: 1, description: 'Tepe ve çukur birbirini söndürür.' },
    ],
    onScreenTexts: ['YIKICI GİRİŞİM – DÜĞÜM ÇİZGİSİ'],
    narrationSegments: segs(
      { text: 'Bu kez bir dalga tepesi ile bir dalga çukuru karşılaşsın.' },
      { text: 'Birbirlerinin etkisini azaltırlar.' },
      { text: 'Eşit büyüklükte olduklarında birbirlerini tamamen söndürürler.' },
      { text: 'Böylece titreşimsiz noktalar ortaya çıkar.' },
      { text: 'Bu noktalara düğüm çizgisi denir.' }
    ),
  }),
  makeScene({
    id: 'interference-04',
    order: 11,
    title: 'Katarlar ve Düğümler',
    subtitle: 'İki kaynak arasında oluşan simetrik girişim deseni',
    learningObjective: 'Girişim deseninin geometrik yapısını tanımak.',
    curriculumOutcome: '12.3.1.2. Katar ve düğüm çizgilerini desen üzerinde ayırt eder.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'İki kaynaktan yayılan halkalar üzerinde dalga katarı ve düğüm çizgileri sırayla belirginleşir.',
    visualElements: [{ id: 'pattern', label: 'Girişim Deseni', role: 'diagram' }],
    animations: [
      { id: 'lines', target: 'pattern', type: 'draw', startRatio: 0, endRatio: 1, description: 'Katar ve düğüm çizgileri belirir.' },
    ],
    onScreenTexts: ['KATAR = MAKSİMUM', 'DÜĞÜM = SIFIR'],
    narrationSegments: segs(
      { text: 'İki kaynak sürekli dalga ürettiğinde su yüzeyinde düzenli bir girişim deseni oluşur.' },
      { text: 'Bazı çizgiler maksimum titreşime sahip dalga katarlarını, bazı çizgiler ise hareketsiz düğüm çizgilerini gösterir.' },
      { text: 'Bu çizgiler kaynakların arasında sıralanır.' }
    ),
  }),
  makeScene({
    id: 'interference-05',
    order: 12,
    title: 'Desenin Merkezi',
    subtitle: 'Merkez doğrusu sıfırıncı dalga katarıdır',
    learningObjective: 'Merkez doğrusunun sıfırıncı dalga katarı olduğunu kavramak.',
    curriculumOutcome: '12.3.1.2. Merkez doğrusunun özelliğini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Özdeş iki kaynak arasındaki orta çizgi vurgulanır ve sıfırıncı dalga katarı olarak etiketlenir.',
    visualElements: [{ id: 'center', label: 'Merkez Doğrusu', role: 'hero' }],
    animations: [
      { id: 'focus-center', target: 'center', type: 'camera-zoom', startRatio: 0, endRatio: 1, description: 'Kamera merkez doğrusuna yaklaşır.' },
    ],
    onScreenTexts: ['MERKEZ DOĞRUSU = 0. KATAR'],
    narrationSegments: segs(
      { text: 'Özdeş ve eş zamanlı çalışan iki kaynak arasında desen simetrik biçimde oluşur.' },
      { text: 'İki kaynağa eşit uzaklıktaki orta çizgi, merkez doğrusudur.' },
      { text: 'Bu çizgi her zaman sıfırıncı dalga katarıdır.' }
    ),
  }),
  makeScene({
    id: 'interference-06',
    order: 13,
    title: 'Dalga Deseninde Mesafeler',
    subtitle: 'Katar ve düğüm çizgileri arasındaki uzaklık ilişkisi',
    learningObjective: 'Katar ve düğüm çizgileri arasındaki uzaklık ilişkisini öğrenmek.',
    curriculumOutcome: '12.3.1.2. Katar ve düğüm çizgileri arasındaki uzaklıkları yorumlar.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'Ardışık iki katar arası λ/2, ardışık iki düğüm arası λ/2 ve bir katar ile komşu düğüm arası λ/4 sırayla vurgulanır.',
    visualElements: [{ id: 'spacing', label: 'Çizgi Aralıkları', role: 'diagram' }],
    animations: [
      { id: 'measure', target: 'spacing', type: 'draw', startRatio: 0, endRatio: 1, description: 'Mesafe okları sırayla açılır.' },
    ],
    onScreenTexts: ['λ/2', 'λ/4'],
    narrationSegments: segs(
      { text: 'Ardışık iki dalga katarı arasındaki mesafe yarım dalga boyudur.' },
      { text: 'Ardışık iki düğüm çizgisi arasındaki uzaklık da yine yarım dalga boyudur.' },
      { text: 'Bir katar çizgisi ile hemen yanındaki düğüm çizgisi arasında ise çeyrek dalga boyu kadar mesafe bulunur.' }
    ),
  }),
  makeScene({
    id: 'interference-07',
    order: 14,
    title: 'Frekans Artarsa',
    subtitle: 'Dalga boyu küçülür, girişim çizgisi sayısı artar',
    learningObjective: 'Frekans artışının dalga boyuna ve girişim çizgilerine etkisini anlamak.',
    curriculumOutcome: '12.3.1.2. Frekans değişiminin girişim desenine etkisini açıklar.',
    phase: 'uygulama',
    transition: 'layered-slide',
    visualDescription:
      'İki kaynağın frekansı kademeli artırılır; dalga halkaları sıklaşır ve girişim çizgilerinin sayısı artar.',
    visualElements: [{ id: 'freq-sim', label: 'Frekans Kontrolü', role: 'hero' }],
    animations: [
      { id: 'inc-freq', target: 'freq-sim', type: 'transform', startRatio: 0, endRatio: 1, description: 'Frekans yükseldikçe desen sıklaşır.' },
    ],
    onScreenTexts: ['FREKANS ARTARSA DALGA BOYU AZALIR'],
    narrationSegments: segs(
      { text: 'Şimdi iki kaynağın frekansını artıralım.' },
      { text: 'Aynı ortamda dalga boyu küçülür.' },
      { text: 'Dalga halkaları birbirine yaklaşır ve kaynaklar arasındaki girişim çizgilerinin sayısı artar.' }
    ),
  }),

  // ==================== BÖLÜM 3 – IŞIKTA GİRİŞİM ====================
  makeScene({
    id: 'young-01',
    order: 15,
    title: 'Işığın Sırrını Araştıran Bilim İnsanı',
    subtitle: 'Thomas Young ve 1801 çift yarık deneyi',
    learningObjective: 'Thomas Young ve deneyin tarihsel önemini tanımak.',
    curriculumOutcome: '12.3.2.1. Işıkta girişim olayının tarihsel önemini açıklar.',
    phase: 'konu-anlatimi',
    transition: 'slide-left',
    visualDescription:
      'Doğrulanmış Thomas Young portresi yanında 1801 yılı ve deneyin önemi sırayla açılır.',
    visualElements: [{ id: 'portrait', label: 'Thomas Young Portresi', role: 'hero' }],
    animations: [
      { id: 'portrait-focus', target: 'portrait', type: 'camera-zoom', startRatio: 0, endRatio: 1, description: 'Kamera portreye yumuşakça yaklaşır.' },
    ],
    onScreenTexts: ['THOMAS YOUNG – 1801'],
    narrationSegments: segs(
      { text: '1801 yılında Thomas Young, ışığın doğasını anlamaya yönelik önemli bir deney gerçekleştirdi.' },
      { text: 'Işığı birbirine yakın iki dar yarıktan geçirerek perde üzerinde oluşan deseni inceledi.' },
      { text: 'Sonuç, ışığın yalnızca tanecik modeliyle açıklanamayacağını gösteriyordu.' }
    ),
  }),
  makeScene({
    id: 'young-02',
    order: 16,
    title: 'Işık İki Yarıkla Buluşuyor',
    subtitle: 'Young çift yarık deney düzeneği',
    learningObjective: 'Young deneyinin düzeneğini anlamak.',
    curriculumOutcome: '12.3.2.1. Çift yarık deney düzeneğini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'Tek renkli ışık kaynağından çıkan dalgalar iki dar yarıktan geçerek karşıdaki perdede saçak deseni oluşturur.',
    visualElements: [{ id: 'setup', label: 'Çift Yarık Düzeneği', role: 'hero' }],
    animations: [
      { id: 'beam', target: 'setup', type: 'travel', startRatio: 0, endRatio: 1, description: 'Işık iki yarıktan geçip perdeye ulaşır.' },
    ],
    onScreenTexts: ['YOUNG ÇİFT YARIK DENEYİ'],
    narrationSegments: segs(
      { text: 'Tek renkli bir ışık kaynağından çıkan ışık, birbirine çok yakın iki dar yarıktan geçer.' },
      { text: 'Yarıklardan çıkan ışık dalgaları ilerleyerek karşıdaki perdeye ulaşır.' },
      { text: 'Perde üzerinde yalnızca iki ışık noktası değil, düzenli bir saçak deseni oluşur.' }
    ),
  }),
  makeScene({
    id: 'young-03',
    order: 17,
    title: 'Işığın Dalga Karakteri',
    subtitle: 'Perdede ardışık aydınlık ve karanlık saçaklar',
    learningObjective: 'Yapıcı ve yıkıcı girişimin ışıkta oluşturduğu deseni açıklamak.',
    curriculumOutcome: '12.3.2.1. Aydınlık ve karanlık saçakların oluşumunu açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'masked-reveal',
    visualDescription:
      'İki yarıktan çıkan ışık dalgaları perdede yapıcı girişimle aydınlık, yıkıcı girişimle karanlık saçaklar oluşturur.',
    visualElements: [{ id: 'fringes', label: 'Saçak Deseni', role: 'hero' }],
    animations: [
      { id: 'interference-light', target: 'fringes', type: 'transform', startRatio: 0, endRatio: 1, description: 'Saçaklar perdede belirginleşir.' },
    ],
    onScreenTexts: ['AYDINLIK = YAPICI', 'KARANLIK = YIKICI'],
    narrationSegments: segs(
      { text: 'Eğer ışık yalnızca taneciklerden oluşsaydı perdede iki aydınlık bölge beklerdik.' },
      { text: 'Ancak deneyde ardışık aydınlık ve karanlık saçaklar oluşur.' },
      { text: 'Işık dalgalarının tepeleri üst üste geldiğinde aydınlık, tepe ve çukurlar birbirini söndürdüğünde karanlık saçaklar ortaya çıkar.' },
      { text: 'Bu desen, ışığın dalga karakterini kanıtlar.' }
    ),
  }),
  makeScene({
    id: 'young-04',
    order: 18,
    title: 'Desenin Tam Ortası',
    subtitle: 'Çift yarıkta A₀ ve diğer tüm saçaklar eşit genişliktedir',
    learningObjective: 'Merkezî aydınlık saçağı ve eşit genişlikteki saçakları kavramak.',
    curriculumOutcome: '12.3.2.1. Çift yarıkta merkezî aydınlık saçak özelliğini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Perde üzerindeki merkezî aydınlık saçak A₀ vurgulanır; yanındaki saçaklarla eşit genişlikte olduğu ölçüm oklarıyla gösterilir.',
    visualElements: [{ id: 'a0', label: 'A₀ Merkezî Saçak', role: 'hero' }],
    animations: [
      { id: 'measure-a0', target: 'a0', type: 'draw', startRatio: 0, endRatio: 1, description: 'Eşit genişlik ölçüleri belirir.' },
    ],
    onScreenTexts: ['A₀', 'TÜM SAÇAKLAR EŞİT GENİŞLİKTE'],
    narrationSegments: segs(
      { text: 'Perdenin tam ortasında merkezî aydınlık saçak bulunur.' },
      { text: 'Bu saçak A sıfır olarak gösterilir.' },
      { text: 'Önemli bir özellik de bütün aydınlık saçakların eşit genişlikte olmasıdır.' },
      { text: 'Merkezdeki saçak da diğer aydınlık saçaklarla aynı genişliktedir.' }
    ),
  }),
  makeScene({
    id: 'young-05',
    order: 19,
    title: 'Saçak Aralığı Neye Bağlı?',
    subtitle: 'L, λ, d ve n değişkenlerinin etkileri',
    learningObjective: 'L, λ, d ve n değişkenlerinin etkilerini kavramak.',
    curriculumOutcome: '12.3.2.1. Saçak aralığını etkileyen değişkenleri açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'Canlı simülasyonda L ve λ arttıkça saçakların açıldığı, d ve n arttıkça saçakların sıkıştığı sırayla gösterilir.',
    visualElements: [{ id: 'vars', label: 'Saçak Değişkenleri', role: 'diagram' }],
    animations: [
      { id: 'vary-params', target: 'vars', type: 'transform', startRatio: 0, endRatio: 1, description: 'Dört değişken sırayla uygulanır.' },
    ],
    onScreenTexts: ['L ↑ → Δx ↑', 'λ ↑ → Δx ↑', 'd ↑ → Δx ↓', 'n ↑ → Δx ↓'],
    narrationSegments: segs(
      { text: 'Ardışık iki aydınlık veya iki karanlık saçak arasındaki uzaklığa saçak aralığı denir.' },
      { text: 'Perde ile yarıklar arasındaki mesafe arttığında saçak aralığı büyür.' },
      { text: 'Işığın dalga boyu arttığında da büyür.' },
      { text: 'Yarıklar arasındaki mesafe veya ortamın kırıcılık indisi arttığında ise saçak aralığı küçülür.' }
    ),
  }),
  makeScene({
    id: 'young-06',
    order: 20,
    title: 'Hangi Işık Daha Geniş Saçak Oluşturur?',
    subtitle: 'Kırmızı ve yeşil ışığın saçak karşılaştırması',
    learningObjective: 'Dalga boyunun saçak genişliğine etkisini karşılaştırmak.',
    curriculumOutcome: '12.3.2.1. Dalga boyu ve saçak aralığı ilişkisini yorumlar.',
    phase: 'karsilastirma',
    transition: 'masked-reveal',
    visualDescription:
      'Yeşil ışıkla oluşan sık saçaklar ile kırmızı ışıkla oluşan daha geniş saçaklar canlı olarak karşılaştırılır.',
    visualElements: [{ id: 'color-comp', label: 'Kırmızı ve Yeşil Işık', role: 'comparison' }],
    animations: [
      { id: 'switch-color', target: 'color-comp', type: 'compare', startRatio: 0, endRatio: 1, description: 'Saçak genişlikleri karşılaştırılır.' },
    ],
    onScreenTexts: ['KIRMIZI λ > YEŞİL λ'],
    narrationSegments: segs(
      { text: 'Kırmızı ışığın dalga boyu yeşil ışığınkinden büyüktür.' },
      { text: 'Bu nedenle kırmızı ışık kullanıldığında saçak aralıkları daha büyük olur.' },
      { text: 'Perdeye sığan saçak sayısı da azalır.' }
    ),
  }),
  makeScene({
    id: 'young-07',
    order: 21,
    title: 'Kaynağı Yaklaştırırsak',
    subtitle: 'Parlaklık artar, saçak aralığı değişmez',
    learningObjective: 'Işık kaynağının yarık düzlemine yaklaştırılmasının etkisini açıklamak.',
    curriculumOutcome: '12.3.2.1. Kaynak uzaklığının desene etkisini yorumlar.',
    phase: 'uygulama',
    transition: 'camera-pan',
    visualDescription:
      'Işık kaynağı yarıklara yaklaştıkça saçakların yeri ve aralığı sabit kalırken aydınlık saçakların parlaklığı artar.',
    visualElements: [{ id: 'bright', label: 'Parlaklık Değişimi', role: 'hero' }],
    animations: [
      { id: 'move-src', target: 'bright', type: 'move', startRatio: 0, endRatio: 1, description: 'Kaynak yarıklara yaklaşır.' },
    ],
    onScreenTexts: ['PARLAKLIK ARTAR – ARALIK DEĞİŞMEZ'],
    narrationSegments: segs(
      { text: 'Işık kaynağını yarıklara yaklaştırdığımızı düşünelim.' },
      { text: 'Bu durumda saçakların aralığı ve yeri değişmez.' },
      { text: 'Yalnızca yarıklara ulaşan ışığın miktarı artacağı için perdedeki aydınlık saçaklar daha parlak görünür.' }
    ),
  }),
  makeScene({
    id: 'young-08',
    order: 22,
    title: 'Saçaklar Hangi Yöne Kayar?',
    subtitle: 'Kaynak yukarı kayarsa desen aşağı kayar',
    learningObjective: 'Kaynağın düşey hareketinin desen üzerindeki etkisini anlamak.',
    curriculumOutcome: '12.3.2.1. Kaynak konumunun desen kaymasına etkisini açıklar.',
    phase: 'uygulama',
    transition: 'zoom-through',
    visualDescription:
      'Işık kaynağı yukarı hareket ettirildiğinde perdedeki girişim deseni ters yönde aşağı kayar.',
    visualElements: [{ id: 'shift', label: 'Desen Kayması', role: 'hero' }],
    animations: [
      { id: 'src-up', target: 'shift', type: 'move', startRatio: 0, endRatio: 1, description: 'Kaynak yukarı, desen aşağı hareket eder.' },
    ],
    onScreenTexts: ['KAYNAK ↑ / DESEN ↓'],
    narrationSegments: segs(
      { text: 'Işık kaynağını yukarı kaydırdığımızda yarıklara ulaşan ışığın yolu değişir.' },
      { text: 'Bunun sonucunda perdedeki girişim deseni aşağı yönde kayar.' },
      { text: 'Desenin hareket yönü, kaynağın hareket yönünün tersidir.' }
    ),
  }),
  makeScene({
    id: 'young-09',
    order: 23,
    title: 'Cam Deseni Nasıl Değiştirir?',
    subtitle: 'Yarık önündeki ince cam levhada gecikme',
    learningObjective: 'İnce camın ışık yolunu ve girişim desenini nasıl etkilediğini kavramak.',
    curriculumOutcome: '12.3.2.1. Yarık önüne cam konulmasının etkisini açıklar.',
    phase: 'uygulama',
    transition: 'layered-slide',
    visualDescription:
      'Üst yarığın önüne ince cam levha yerleştirilir; ışık camda yavaşlar ve desen cam tarafına doğru kayar.',
    visualElements: [{ id: 'glass', label: 'İnce Cam Levha', role: 'hero' }],
    animations: [
      { id: 'insert-glass', target: 'glass', type: 'transform', startRatio: 0, endRatio: 1, description: 'Cam yerleşir ve desen cam tarafına kayar.' },
    ],
    onScreenTexts: ['DESEN CAM TARAFINA KAYAR'],
    narrationSegments: segs(
      { text: 'Şimdi yarıklardan birinin önüne ince bir cam levha yerleştirelim.' },
      { text: 'Işık cam içerisinde daha yavaş ilerler ve gecikmeye uğrar.' },
      { text: 'Bu nedenle girişim deseni cam konulan yarık tarafına doğru kayar.' }
    ),
  }),
  makeScene({
    id: 'young-10',
    order: 24,
    title: 'CD ve Sabun Köpüğü',
    subtitle: 'Günlük yaşamda ışığın girişim renkleri',
    learningObjective: 'Girişim olayının günlük yaşamda gözlenebildiği örnekleri açıklamak.',
    curriculumOutcome: '12.3.2.1. Günlük yaşamda ışıkta girişim örneklerini tanır.',
    phase: 'uygulama',
    transition: 'iris-reveal',
    visualDescription:
      'Gerçek CD yüzeyi ve sabun köpüğü fotoğrafları anlatım sırasıyla açılarak renkli girişim desenlerini gösterir.',
    visualElements: [
      { id: 'cd', label: 'CD Yüzeyi', role: 'hero' },
      { id: 'bubble', label: 'Sabun Köpüğü', role: 'hero' },
    ],
    animations: [
      { id: 'photo-zoom', target: 'cd', type: 'camera-zoom', startRatio: 0, endRatio: 1, description: 'Gerçek fotoğraflar sırayla vurgulanır.' },
    ],
    onScreenTexts: ['GÜNLÜK YAŞAMDA GİRİŞİM'],
    narrationSegments: segs(
      { text: 'CD yüzeyinde gördüğümüz renkli parıltılar ve sabun köpüğündeki yanardöner renkler de ışığın girişim davranışıyla ilişkilidir.' },
      { text: 'Farklı yollardan gelen ışık dalgaları bazı renklerde birbirini güçlendirirken bazılarında söndürür.' },
      { text: 'Böylece renkli desenler oluşur.' }
    ),
  }),

  // ==================== BÖLÜM 4 – IŞIKTA KIRINIM ====================
  makeScene({
    id: 'light-diffraction-01',
    order: 25,
    title: 'Işık da Bükülür mü?',
    subtitle: 'Tek yarıkta ışığın kırınımı',
    learningObjective: 'Işıkta kırınımı tanımak.',
    curriculumOutcome: '12.3.2.2. Tek yarıkta kırınım olayını açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'Işık dalgaları çok dar bir tek yarıktan geçerken bükülüp karşı perdede kırınım saçakları oluşturur.',
    visualElements: [{ id: 'single-slit', label: 'Tek Yarıkta Kırınım', role: 'hero' }],
    animations: [
      { id: 'diffract-light', target: 'single-slit', type: 'travel', startRatio: 0, endRatio: 1, description: 'Işık tek yarıktan bükülerek çıkar.' },
    ],
    onScreenTexts: ['TEK YARIKTA KIRINIM'],
    narrationSegments: segs(
      { text: 'Şimdi aynı kırınım olayını ışık üzerinde inceleyelim.' },
      { text: 'Işık dalgaları çok dar bir yarıktan geçerken engelin kenarlarında bükülür.' },
      { text: 'Perde üzerinde aydınlık ve karanlık saçaklardan oluşan bir desen meydana gelir.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-02',
    order: 26,
    title: 'Gölge Neden Tam Keskin Değil?',
    subtitle: 'Kırınımın gölge kenarlarına etkisi',
    learningObjective: 'Kırınımın gölge ve fotoğraf netliği üzerindeki etkisini anlamak.',
    curriculumOutcome: '12.3.2.2. Işık kırınımının gözlemlenebilir sonuçlarını açıklar.',
    phase: 'karsilastirma',
    transition: 'masked-reveal',
    visualDescription:
      'Beklenen keskin gölge sınırı ile kırınım nedeniyle hafif bulanıklaşan gerçek gölge kenarı karşılaştırılır.',
    visualElements: [{ id: 'shadow', label: 'Gölge Kenarı', role: 'comparison' }],
    animations: [
      { id: 'blur-edge', target: 'shadow', type: 'compare', startRatio: 0, endRatio: 1, description: 'Gölge kenarında bükülme ve bulanıklık gösterilir.' },
    ],
    onScreenTexts: ['KIRINIM → GÖLGE KENARINDA BULANIKLIK'],
    narrationSegments: segs(
      { text: 'Bir cismin gölgesinin kenarlarına dikkat ettin mi?' },
      { text: 'Bazı durumlarda gölge sınırları tamamen keskin değildir.' },
      { text: 'Işığın kırınımı, gölge kenarlarında hafif bir bulanıklık oluşturabilir.' },
      { text: 'Fotoğraf çekimlerinde de kusursuz keskinliğin elde edilememesinin nedenlerinden biri budur.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-03',
    order: 27,
    title: 'Gölgenin Ortasındaki Parlak Nokta',
    subtitle: 'Metal para deneyi ve kırınım',
    learningObjective: 'Metal para deneyindeki kırınım olayını gözlemlemek.',
    curriculumOutcome: '12.3.2.2. Işık kırınımının deneysel gözlemlerini tanır.',
    phase: 'uygulama',
    transition: 'zoom-through',
    visualDescription:
      'Lazer ışığı metal paranın kenarlarından bükülerek gölgenin tam merkezinde parlak bir nokta oluşturur.',
    visualElements: [{ id: 'coin', label: 'Metal Para Deneyi', role: 'hero' }],
    animations: [
      { id: 'arago', target: 'coin', type: 'travel', startRatio: 0, endRatio: 1, description: 'Lazer ışığı kenarlardan bükülüp merkezde birleşir.' },
    ],
    onScreenTexts: ['GÖLGENİN MERKEZİNDE PARLAK NOKTA'],
    narrationSegments: segs(
      { text: 'Bir metal paranın üzerine lazer ışığı gönderildiğini düşünelim.' },
      { text: 'Paranın arkasında oluşan gölgenin tam merkezinde parlak bir nokta belirebilir.' },
      { text: 'Bu ilginç görüntü, ışığın kırınım davranışının bir sonucudur.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-04',
    order: 28,
    title: 'Merkezî Saçak Neden Özel?',
    subtitle: 'Tek yarıkta merkezî aydınlık saçak 2Δx genişliğindedir',
    learningObjective: 'Tek yarık kırınım deseninin saçak özelliklerini kavramak.',
    curriculumOutcome: '12.3.2.2. Tek yarıkta merkezî saçak özelliğini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'Tek yarık deseninde merkezî aydınlık saçağın 2Δx genişliğinde ve en parlak olduğu, diğer saçakların Δx olduğu ölçülür.',
    visualElements: [{ id: 'central', label: 'Tek Yarık Saçakları', role: 'diagram' }],
    animations: [
      { id: 'measure-2dx', target: 'central', type: 'draw', startRatio: 0, endRatio: 1, description: '2Δx ve Δx ölçüleri sırayla açılır.' },
    ],
    onScreenTexts: ['MERKEZÎ SAÇAK = 2Δx'],
    narrationSegments: segs(
      { text: 'Tek yarıkta oluşan desenin en önemli özelliği merkezî aydınlık saçağın diğerlerinden farklı olmasıdır.' },
      { text: 'Merkezî saçak diğer saçakların iki katı genişliğindedir ve en parlak bölgedir.' },
      { text: 'Merkezden uzaklaştıkça aydınlık saçakların parlaklığı hızla azalır.' },
      { text: 'Diğer saçakların genişlikleri ise birbirine eşittir.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-05',
    order: 29,
    title: 'İki Deseni Karıştırma',
    subtitle: 'Çift yarık ve tek yarık desenlerinin karşılaştırması',
    learningObjective: 'Tek yarık kırınımı ile çift yarık girişimini karşılaştırmak.',
    curriculumOutcome: '12.3.2.2. Tek yarık ve çift yarık desenlerini ayırt eder.',
    phase: 'karsilastirma',
    transition: 'layered-slide',
    visualDescription:
      'Çift yarık (tüm saçaklar Δx) ve tek yarık (merkezî saçak 2Δx) desenleri yan yana karşılaştırılır.',
    visualElements: [{ id: 'compare', label: 'İki Desen Karşılaştırması', role: 'comparison' }],
    animations: [
      { id: 'side-by-side', target: 'compare', type: 'compare', startRatio: 0, endRatio: 1, description: 'Merkezî saçak genişlikleri kıyaslanır.' },
    ],
    onScreenTexts: ['ÇİFT YARIK: Δx', 'TEK YARIK: 2Δx'],
    narrationSegments: segs(
      { text: 'İki deneyi birbirinden ayırmak çok önemli.' },
      { text: 'Çift yarıkta merkezî saçak da diğerleriyle aynı genişliktedir.' },
      { text: 'Tek yarıkta ise merkezî saçak diğerlerinin iki katı genişliğindedir ve çok daha parlaktır.' },
      { text: 'Bu farkı unutma.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-06',
    order: 30,
    title: 'Yarığı Daraltırsak',
    subtitle: 'Opak engelle daraltılan yarıkta saçak genişler ve kayar',
    learningObjective: 'Yarık genişliğinin kırınım saçak aralığına etkisini kavramak.',
    curriculumOutcome: '12.3.2.2. Tek yarıkta engel etkisini açıklar.',
    phase: 'uygulama',
    transition: 'camera-pan',
    visualDescription:
      'Tek yarığın alt kısmı opak engelle kapatılır; açık yarık daraldıkça saçaklar genişler ve yukarı kayar.',
    visualElements: [{ id: 'opaque', label: 'Opak Engel', role: 'hero' }],
    animations: [
      { id: 'close-slit', target: 'opaque', type: 'transform', startRatio: 0, endRatio: 1, description: 'Engel yükselir, desen genişler ve yukarı kayar.' },
    ],
    onScreenTexts: ['YARIK DARALIRSA Δx BÜYÜR'],
    narrationSegments: segs(
      { text: 'Tek yarığın alt kısmını saydam olmayan bir engelle kapattığımızı düşünelim.' },
      { text: 'Böylece açık kalan yarık genişliği küçülür.' },
      { text: 'Saçak aralığı büyür ve desen açık kalan tarafa, yani yukarıya doğru kayar.' }
    ),
  }),
  makeScene({
    id: 'light-diffraction-07',
    order: 31,
    title: 'Cam Levha Deseni Kaydırır',
    subtitle: 'Desen cam tarafına kayar, genişlik sabit kalır',
    learningObjective: 'Cam levhanın kırınım desenini nasıl etkilediğini açıklamak.',
    curriculumOutcome: '12.3.2.2. Tek yarıkta cam levha etkisini açıklar.',
    phase: 'uygulama',
    transition: 'zoom-through',
    visualDescription:
      'Yarığın alt kısmına ince cam yerleştirilir; ışık gecikir, desen aşağı kayar fakat saçak aralığı değişmez.',
    visualElements: [{ id: 'glass-slit', label: 'Cam Levha', role: 'hero' }],
    animations: [
      { id: 'glass-shift', target: 'glass-slit', type: 'transform', startRatio: 0, endRatio: 1, description: 'Desen aşağı kayar, genişlik aynı kalır.' },
    ],
    onScreenTexts: ['DESEN AŞAĞI KAYAR – Δx DEĞİŞMEZ'],
    narrationSegments: segs(
      { text: 'Bu kez yarığın alt kısmını saydam ince bir camla kapatalım.' },
      { text: 'Cam içerisinde ışık daha yavaş ilerler.' },
      { text: 'Bunun sonucunda kırınım deseni cam bulunan tarafa doğru, yani aşağıya kayar.' },
      { text: 'Ancak saçak genişliği değişmez.' }
    ),
  }),

  // ==================== BÖLÜM 5 – DOPPLER OLAYI ====================
  makeScene({
    id: 'doppler-01',
    order: 32,
    title: 'Siren Neden Değişiyor?',
    subtitle: 'Ambulans ve sabit gözlemci',
    learningObjective: 'Doppler olayına günlük yaşamdan merak uyandırıcı giriş yapmak.',
    curriculumOutcome: '12.3.3.1. Doppler olayını günlük yaşam örnekleriyle ilişkilendirir.',
    phase: 'merak-uyandirma',
    transition: 'camera-pan',
    visualDescription:
      'Yolda ilerleyen ambulans sabit gözlemciye yaklaşır; siren ses dalgaları çevreye yayılır.',
    visualElements: [{ id: 'ambulance', label: 'Ambulans ve Gözlemci', role: 'hero' }],
    animations: [
      { id: 'approach', target: 'ambulance', type: 'move', startRatio: 0, endRatio: 1, description: 'Ambulans gözlemciye doğru hareket eder.' },
    ],
    onScreenTexts: ['SİRENİN SESİ NEDEN DEĞİŞİR?'],
    narrationSegments: segs(
      { text: 'Bir ambulansın siren sesini düşün.' },
      { text: 'Uzaklardan yaklaşırken sesin giderek inceldiğini, yanından geçip uzaklaşırken ise kalınlaştığını fark etmiş olabilirsin.' },
      { text: 'Peki ambulansın sireni mi değişiyor, yoksa bizim duyduğumuz ses mi?' }
    ),
  }),
  makeScene({
    id: 'doppler-02',
    order: 33,
    title: 'Doppler Olayı',
    subtitle: 'Christian Doppler (1842) ve bağıl hareket',
    learningObjective: 'Bağıl hareketin algılanan frekansa etkisini açıklamak.',
    curriculumOutcome: '12.3.3.1. Doppler olayının temel koşulunu açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'Kaynak ile gözlemci arasındaki uzaklık değiştiğinde algılanan dalga sıklığının değiştiği gösterilir.',
    visualElements: [{ id: 'doppler-def', label: 'Bağıl Hareket', role: 'hero' }],
    animations: [
      { id: 'rel-motion', target: 'doppler-def', type: 'transform', startRatio: 0, endRatio: 1, description: 'Kaynak ve gözlemci arasındaki mesafe değişir.' },
    ],
    onScreenTexts: ['DOPPLER = BAĞIL HAREKET'],
    narrationSegments: segs(
      { text: 'Kaynak ile gözlemci arasında bağıl hareket varsa algılanan dalga frekansı ve dalga boyu değişebilir.' },
      { text: 'Bu olaya Doppler olayı denir.' },
      { text: '1842 yılında Christian Doppler tarafından ortaya konmuştur.' },
      { text: 'Burada önemli olan kaynak ile gözlemcinin birbirine göre hareketidir.' }
    ),
  }),
  makeScene({
    id: 'doppler-03',
    order: 34,
    title: 'Kaynak Yaklaşırken',
    subtitle: 'Dalga boyu küçülür, frekans artar',
    learningObjective: 'Yaklaşan kaynağın oluşturduğu dalga sıkışmasını ve frekans artışını kavramak.',
    curriculumOutcome: '12.3.3.1. Yaklaşan kaynakta dalga boyu ve frekans değişimini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'scale-morph',
    visualDescription:
      'Ambulans gözlemciye doğru ilerlerken önündeki dairesel ses dalgaları sıkışır.',
    visualElements: [{ id: 'compress', label: 'Sıkışan Dalgalar', role: 'hero' }],
    animations: [
      { id: 'front-compress', target: 'compress', type: 'travel', startRatio: 0, endRatio: 1, description: 'Ön taraftaki dalga cepheleri sıkışır.' },
    ],
    onScreenTexts: ['YAKLAŞMA → λ AZALIR → f ARTAR'],
    narrationSegments: segs(
      { text: 'Ambulans gözlemciye doğru ilerlerken önündeki ses dalgaları sıkışır.' },
      { text: 'Dalga boyu küçülür.' },
      { text: 'Birim zamanda kulağımıza ulaşan dalga sayısı artar.' },
      { text: 'Bu nedenle ses daha yüksek frekanslı, yani daha ince duyulur.' }
    ),
  }),
  makeScene({
    id: 'doppler-04',
    order: 35,
    title: 'Kaynak Uzaklaşırken',
    subtitle: 'Dalga boyu büyür, frekans azalır',
    learningObjective: 'Uzaklaşan kaynağın dalga boyunu ve frekansı nasıl etkilediğini kavramak.',
    curriculumOutcome: '12.3.3.1. Uzaklaşan kaynakta dalga boyu ve frekans değişimini açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'camera-pan',
    visualDescription:
      'Ambulans uzaklaştıkça arkasındaki ses dalgaları seyrekleşir ve ses kalınlaşır.',
    visualElements: [{ id: 'stretch', label: 'Seyrekleşen Dalgalar', role: 'hero' }],
    animations: [
      { id: 'back-stretch', target: 'stretch', type: 'travel', startRatio: 0, endRatio: 1, description: 'Arka taraftaki dalgalar açılır.' },
    ],
    onScreenTexts: ['UZAKLAŞMA → λ ARTAR → f AZALIR'],
    narrationSegments: segs(
      { text: 'Ambulans gözlemciden uzaklaşırken bu kez dalga cepheleri seyrekleşir.' },
      { text: 'Dalga boyu büyür, kulağımıza ulaşan dalga sayısı azalır.' },
      { text: 'Böylece frekans düşer ve ses daha kalın duyulur.' }
    ),
  }),
  makeScene({
    id: 'doppler-05',
    order: 36,
    title: 'Her Hareket Doppler Oluşturur mu?',
    subtitle: 'Aynı hızla hareket eden kaynak ve gözlemci',
    learningObjective: 'Bağıl hızın sıfır olduğu durumda Doppler etkisinin oluşmadığını anlamak.',
    curriculumOutcome: '12.3.3.1. Bağıl hız sıfırken Doppler oluşmadığını açıklar.',
    phase: 'yanilgi-giderme',
    transition: 'masked-reveal',
    visualDescription:
      'Aynı yönde ve eşit hızla ilerleyen iki araç arasında mesafe ve algılanan dalga boyu sabit kalır.',
    visualElements: [{ id: 'equal-v', label: 'Sabit Mesafe', role: 'hero' }],
    animations: [
      { id: 'sync-move', target: 'equal-v', type: 'move', startRatio: 0, endRatio: 1, description: 'Kaynak ve gözlemci eşit hızda ilerler.' },
    ],
    onScreenTexts: ['BAĞIL HIZ = 0 → DOPPLER YOK'],
    narrationSegments: segs(
      { text: 'Kaynak ve gözlemci aynı yönde, aynı hızla hareket ederse aralarındaki uzaklık değişmez.' },
      { text: 'Bağıl hız sıfırdır.' },
      { text: 'Bu durumda Doppler etkisi gözlenmez.' },
      { text: 'Yani yalnızca hareket etmek yeterli değildir; kaynak ile gözlemci arasındaki bağıl hareket önemlidir.' }
    ),
  }),
  makeScene({
    id: 'doppler-06',
    order: 37,
    title: 'Yıldız Bize Yaklaşıyorsa',
    subtitle: 'Işıkta Doppler etkisi ve maviye kayma',
    learningObjective: 'Işıkta Doppler etkisi ve maviye kaymayı açıklamak.',
    curriculumOutcome: '12.3.3.1. Işıkta maviye kayma olayını açıklar.',
    phase: 'kavram-ogretimi',
    transition: 'zoom-through',
    visualDescription:
      'Dünya’ya yaklaşan yıldızın tayf çizgileri görünür ışık bandında mavi tarafa doğru kayar.',
    visualElements: [{ id: 'blueshift', label: 'Maviye Kayma', role: 'hero' }],
    animations: [
      { id: 'shift-blue', target: 'blueshift', type: 'transform', startRatio: 0, endRatio: 1, description: 'Tayf çizgileri mavi uca kayar.' },
    ],
    onScreenTexts: ['MAVİYE KAYMA'],
    narrationSegments: segs(
      { text: 'Doppler olayı yalnızca ses dalgalarında görülmez.' },
      { text: 'Işıkta da ortaya çıkar.' },
      { text: 'Bir yıldız Dünya’ya yaklaşıyorsa ışığın algılanan dalga boyu küçülür ve frekansı artar.' },
      { text: 'Görünür ışık tayfında bu değişim mavi ucuna doğru kayma şeklinde görülür.' },
      { text: 'Buna maviye kayma denir.' }
    ),
  }),
  makeScene({
    id: 'doppler-07',
    order: 38,
    title: 'Galaksi Uzaklaşıyorsa',
    subtitle: 'Kırmızıya kayma ve Edwin Hubble',
    learningObjective: 'Kırmızıya kaymayı ve evrenin genişlemesiyle ilişkisini açıklamak.',
    curriculumOutcome: '12.3.3.1. Kırmızıya kayma ile evrenin genişlemesini ilişkilendirir.',
    phase: 'kavram-ogretimi',
    transition: 'iris-reveal',
    visualDescription:
      'Uzaklaşan galaksinin tayf çizgileri kırmızı tarafa kayar; genişleyen evren şeması belirir.',
    visualElements: [{ id: 'redshift', label: 'Kırmızıya Kayma', role: 'hero' }],
    animations: [
      { id: 'shift-red', target: 'redshift', type: 'transform', startRatio: 0, endRatio: 1, description: 'Tayf çizgileri kırmızı uca kayar.' },
    ],
    onScreenTexts: ['KIRMIZIYA KAYMA'],
    narrationSegments: segs(
      { text: 'Bir gök cismi Dünya’dan uzaklaşıyorsa ışığının dalga boyu büyür ve frekansı azalır.' },
      { text: 'Tayf çizgileri kırmızı ucuna doğru kayar.' },
      { text: 'Buna kırmızıya kayma denir.' },
      { text: 'Edwin Hubble, uzak galaksilerden gelen ışığın kırmızıya kaydığını gözlemleyerek evrenin genişlediğine ilişkin önemli kanıtlar ortaya koymuştur.' }
    ),
  }),
  makeScene({
    id: 'doppler-08',
    order: 39,
    title: 'Radarlar Hızı Nasıl Ölçer?',
    subtitle: 'Doppler olayının trafik radarındaki uygulaması',
    learningObjective: 'Doppler olayının trafik radarlarındaki uygulamasını tanımak.',
    curriculumOutcome: '12.3.3.1. Doppler olayının teknolojik uygulamalarını açıklar.',
    phase: 'uygulama',
    transition: 'layered-slide',
    visualDescription:
      'Radar cihazı hareketli araca elektromanyetik dalga gönderir; yansıyan dalganın frekans değişiminden sürat ekranda görünür.',
    visualElements: [{ id: 'radar', label: 'Trafik Radarı', role: 'hero' }],
    animations: [
      { id: 'radar-pulse', target: 'radar', type: 'travel', startRatio: 0, endRatio: 1, description: 'Radar dalgaları araca çarpıp geri döner.' },
    ],
    onScreenTexts: ['TRAFİK RADARLARI'],
    narrationSegments: segs(
      { text: 'Trafik polislerinin kullandığı radar cihazları da Doppler olayından yararlanır.' },
      { text: 'Cihaz araçlara elektromanyetik dalgalar gönderir.' },
      { text: 'Araçtan yansıyan dalgaların frekansındaki değişim incelenerek aracın sürati belirlenir.' }
    ),
  }),
  makeScene({
    id: 'doppler-09',
    order: 40,
    title: 'Kan Akışını Görebilir miyiz?',
    subtitle: 'Tıpta renkli Doppler ultrason',
    learningObjective: 'Doppler ultrasonun çalışma amacını tanımak.',
    curriculumOutcome: '12.3.3.1. Doppler olayının tıbbi uygulamalarını tanır.',
    phase: 'uygulama',
    transition: 'zoom-through',
    visualDescription:
      'Sol tarafta damar içindeki kan hücreleri ve yansıyan ultrason dalgaları, sağda gerçek renkli Doppler ultrason görüntüsü yer alır.',
    visualElements: [{ id: 'ultrasound', label: 'Renkli Doppler Ultrason', role: 'hero' }],
    animations: [
      { id: 'blood-flow', target: 'ultrasound', type: 'travel', startRatio: 0, endRatio: 1, description: 'Kan hücreleri ilerler, ultrason dalgaları yansır.' },
    ],
    onScreenTexts: ['DOPPLER ULTRASON'],
    narrationSegments: segs(
      { text: 'Tıpta kullanılan Doppler ultrason cihazları da bu olaydan yararlanır.' },
      { text: 'Damarlarımızdaki kan hücreleri hareket ederken yansıyan ses dalgalarının frekansı değişir.' },
      { text: 'Cihaz bu değişimi inceleyerek kanın damar içerisindeki akış hızını belirler.' }
    ),
  }),
  makeScene({
    id: 'doppler-10',
    order: 41,
    title: 'Gerçek Frekans Değişir mi?',
    subtitle: 'Algılanan ve gerçek frekans ayrımı',
    learningObjective: 'Kaynağın ürettiği gerçek frekansın değişmediğini kavramak.',
    curriculumOutcome: '12.3.3.1. Doppler ile ilgili kavram yanılgılarını giderir.',
    phase: 'yanilgi-giderme',
    transition: 'scale-morph',
    visualDescription:
      'Sabit periyotla dalga üreten kaynak ile hareket hâlindeki gözlemci yan yana gösterilerek gerçek ve algılanan frekans ayrımı vurgulanır.',
    visualElements: [{ id: 'misconception', label: 'Gerçek vs Algılanan Frekans', role: 'comparison' }],
    animations: [
      { id: 'keep-real-f', target: 'misconception', type: 'compare', startRatio: 0, endRatio: 1, description: 'Gerçek frekans sabit kalır, algılanan değişir.' },
    ],
    onScreenTexts: ['GERÇEK f DEĞİŞMEZ', 'ALGILANAN f DEĞİŞİR'],
    narrationSegments: segs(
      { text: 'Burada çok önemli bir ayrıntı var.' },
      { text: 'Doppler olayında kaynağın ürettiği gerçek frekans değişmez.' },
      { text: 'Değişen, gözlemcinin algıladığı frekanstır.' },
      { text: 'Ayrıca maviye ve kırmızıya kayma, yıldızın gerçek renginin değişmesi değil, tayf çizgilerinin yer değiştirmesidir.' }
    ),
  }),

  // ==================== BÖLÜM 6 – GENEL ÖZET VE KONTROL ====================
  makeScene({
    id: 'summary-01',
    order: 42,
    title: 'Dalga Mekaniğinin Özeti',
    subtitle: 'Beş temel kavram tek bakışta',
    learningObjective: 'Konunun temel kavramlarını sentezlemek.',
    curriculumOutcome: '12.3. Dalga mekaniği temel kavramlarını özetler.',
    phase: 'ozet',
    transition: 'masked-reveal',
    visualDescription:
      'Beş temel deneyin canlı mini görseli ses sırasıyla ekrana gelir: kırınım, girişim, çift yarık, tek yarık ve Doppler.',
    visualElements: [{ id: 'five-summary', label: 'Beş Temel Kavram', role: 'diagram' }],
    animations: [
      { id: 'seq-summary', target: 'five-summary', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Beş mini animasyon sırayla açılır.' },
    ],
    onScreenTexts: ['Kırınım', 'Girişim', 'Çift Yarık', 'Tek Yarık', 'Doppler'],
    narrationSegments: segs(
      { text: 'Şimdi öğrendiklerimizi kısaca hatırlayalım.' },
      { text: 'Kırınım, dalgaların dar aralıktan geçerken bükülmesidir.' },
      { text: 'Girişim, dalgaların üst üste gelerek birbirini güçlendirmesi veya söndürmesidir.' },
      { text: 'Çift yarıkta ışık girişimi, aydınlık ve karanlık saçaklar oluşturur.' },
      { text: 'Tek yarıkta kırınımın merkezî saçağı diğerlerinden iki kat geniştir.' },
      { text: 'Doppler olayında ise kaynak ile gözlemcinin bağıl hareketi algılanan frekansı değiştirir.' }
    ),
  }),
  makeScene({
    id: 'summary-02',
    order: 43,
    title: 'Şimdi Sıra Sende',
    subtitle: 'Üç hızlı öğrenme kontrol sorusu',
    learningObjective: 'Temel bilgilerin hatırlanmasını sağlamak.',
    curriculumOutcome: '12.3. Öğrendiklerini yeni sorulara uygular.',
    phase: 'dusunme-ve-degerlendirme',
    transition: 'camera-pan',
    visualDescription:
      'Üç öğrenme kontrol sorusu sırayla açılır; her sorunun ardından düşünme süresi beklenir ve cevap görsel olarak gösterilir.',
    visualElements: [{ id: 'quiz', label: 'Öğrenme Kontrolü', role: 'hero' }],
    animations: [
      { id: 'quiz-flow', target: 'quiz', type: 'reveal', startRatio: 0, endRatio: 1, description: 'Üç soru ve cevapları sırayla açılır.' },
    ],
    onScreenTexts: ['DÜŞÜN – CEVAPLA – KONTROL ET'],
    narrationSegments: segs(
      { text: 'Su dalgalarının dalga boyu yarık genişliğinden belirgin biçimde büyükse kırınım nasıl değişir?', pauseAfterSec: 4 },
      { text: 'Kırınım belirgin biçimde artar. Dalgalar yarıktan çıktıktan sonra dairesel olarak yayılır.' },
      { text: 'Çift yarık deneyinde merkezî aydınlık saçak diğer aydınlık saçaklardan daha geniş midir?', pauseAfterSec: 4 },
      { text: 'Hayır. Çift yarık deneyinde bütün aydınlık saçaklar eşit genişliktedir.' },
      { text: 'Bir ambulans bizden uzaklaşırken siren sesi neden kalınlaşır?', pauseAfterSec: 4 },
      { text: 'Uzaklaşırken ses dalgalarının dalga boyu büyür ve algılanan frekans azalır. Bu yüzden ses kalınlaşır.' }
    ),
  }),
  makeScene({
    id: 'summary-03',
    order: 44,
    title: 'Evren Bize Ne Anlatıyor?',
    subtitle: 'Kapanış etkinliği: yaklaşan galaksiler',
    learningObjective: 'Kırmızıya kayma ve maviye kayma ilişkisini yeni bir duruma uygulamak.',
    curriculumOutcome: '12.3.3.1. Doppler bilgisini astronomik bir senaryoya uygular.',
    phase: 'kapanis',
    transition: 'zoom-through',
    visualDescription:
      'Önce uzaklaşan galaksilerde kırmızıya kayma gösterilir; düşünme süresinin ardından yaklaşan galaksilerde maviye kayma açıklanır.',
    visualElements: [{ id: 'closing', label: 'Galaksi Tayfı', role: 'hero' }],
    animations: [
      { id: 'galaxy-shift', target: 'closing', type: 'transform', startRatio: 0, endRatio: 1, description: 'Galaksiler yaklaşır, tayf çizgileri maviye kayar.' },
    ],
    onScreenTexts: ['YAKLAŞMA = MAVİYE KAYMA'],
    narrationSegments: segs(
      { text: 'Son bir düşünce sorusu: Uzak galaksilerden gelen ışığın kırmızıya kayması evrenin genişlediğini gösteriyor.' },
      { text: 'Peki gelecekte bazı galaksiler birbirine yaklaşsaydı, bu galaksilerden gelen ışığın tayfında nasıl bir değişim gözlerdik?', pauseAfterSec: 5 },
      { text: 'Birbirine yaklaşan galaksilerden gelen ışıkta maviye kayma gözlenirdi.' },
      { text: 'Çünkü yaklaşma durumunda algılanan dalga boyu küçülür ve frekans artar.' }
    ),
  }),
];

export const dalgalardaKirinimGirisimVeDopplerOlayiProject: PreviewLessonProject = {
  id: 'dalgalarda-kirinim-girisim-ve-doppler-olayi',
  slug: 'dalgalarda-kirinim-girisim-ve-doppler-olayi',
  gradeLabel: '12. Sınıf',
  subjectLabel: 'Fizik',
  unitLabel: 'Dalga Mekaniği',
  topicTitle: 'Dalgalarda Kırınım, Girişim ve Doppler Olayı',
  sourceRoute: '/12-sinif/fizik/dalga-mekanigi/dalgalarda-kirinim-girisim-ve-doppler-olayi',
  outcomes: [
    'Su dalgalarında kırınım olayını ve dalga boyu-yarık genişliği ilişkisini açıklar.',
    'Su dalgalarında girişim desenini, yapıcı/yıkıcı girişimi ve katar-düğüm çizgilerini tanır.',
    'Young çift yarık deneyini ve tek yarıkta kırınım olayını karşılaştırarak yorumlar.',
    'Ses ve ışıkta Doppler olayını, kırmızıya/maviye kaymayı ve teknolojik uygulamalarını açıklar.',
  ],
  chapters: dalgalardaKirinimGirisimVeDopplerOlayiChapters,
  scenes,
};
