import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const TAHIYYAT_DUASI_SLUG = 'bir-dua-ogreniyorum-tahiyyat-duasi';

export const TAHIYYAT_DUASI_TOPIC_ROUTE =
  '/5-sinif/din-kulturu-ve-ahlak-bilgisi/namaz/bir-dua-ogreniyorum-tahiyyat-duasi';

export type SceneArchetype =
  | 'interface-simulation'
  | 'before-after'
  | 'process-flow'
  | 'data-visualization'
  | 'macro-focus'
  | 'knowledge-challenge'
  | 'spatial-transformation'
  | 'timeline-map';

export interface CueBeat {
  id: string;
  phrase: string;
  visualAction: string;
  animationId: string;
  learningPurpose: string;
}

export interface SceneVisualPlan {
  sceneId: string;
  title: string;
  learningObjective: string;
  archetype: SceneArchetype;
  narrationScript: string;
  narrationSegments: Array<{
    id: string;
    text: string;
    pauseAfterSec?: number;
  }>;
  visualTransformation: {
    initialState: string;
    action: string;
    finalState: string;
    physicalMovement: string;
    educationalMeaning: string;
  };
  cueBeats: CueBeat[];
  visualLayers: {
    background: string;
    primaryVisual: string;
    secondaryVisual?: string;
    cameraBehavior: string;
  };
  typography: {
    headline?: string;
    labels: string[];
    estimatedWordCount: number;
  };
  motionDesign: {
    primaryAnimation: string;
    supportingAnimations: string[];
    easing: string;
    estimatedDurationSec: number;
  };
  soundDesign: {
    sfx: string[];
    ambientMusic: boolean;
    notes?: string;
  };
  transitionToNextScene: string;
  accessibilityNotes: string[];
}

export const TAHIYYAT_DUASI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'tahiyyat-01-opening',
    title: 'Namazda Bir An, Büyük Bir Anlam',
    learningObjective: 'Öğrencinin Tahiyyat duasının namazın hangi bölümünde okunduğunu merak etmesini sağlamak.',
    archetype: 'macro-focus',
    narrationScript:
      'Namaz kılarken bazı duaları ayakta, bazılarını ise otururken okuruz. Peki namazın oturuşunda okuduğumuz bu özel duanın içinde neler anlatılır? Aslında bu dua, selamdan sevgiye, inançtan kardeşliğe kadar çok önemli anlamlar taşır.',
    narrationSegments: [
      { id: 's01-1', text: 'Namaz kılarken bazı duaları ayakta, bazılarını ise otururken okuruz.' },
      { id: 's01-2', text: 'Peki namazın oturuşunda okuduğumuz bu özel duanın içinde neler anlatılır?' },
      { id: 's01-3', text: 'Aslında bu dua, selamdan sevgiye, inançtan kardeşliğe kadar çok önemli anlamlar taşır.' },
    ],
    visualTransformation: {
      initialState: 'Aydınlık ve huzurlu namaz ortamında sade temsilî figür görünür.',
      action: 'Ayakta duruş vurgusunun ardından kamera oturuş pozisyonuna doğru yaklaşır.',
      finalState: 'Oturuş pozisyonu belirginleşir ve Tahiyyat Duası başlık bandı açılır.',
      physicalMovement: 'CinematicCameraLayer zoom-in + parallax derinlik + SceneRevealMask başlık açılımı.',
      educationalMeaning: 'Öğrencinin dikkatini Tahiyyat duasının okunduğu bölüme yönlendirmek.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'Namaz kılarken',
        visualAction: 'Aydınlık namaz ortamı ve sahne görünür.',
        animationId: 'prayer-env-reveal',
        learningPurpose: 'Namaz atmosferini kurmak.',
      },
      {
        id: 'c01-2',
        phrase: 'ayakta',
        visualAction: 'Ayakta duruş silueti hafifçe vurgulanır.',
        animationId: 'standing-highlight',
        learningPurpose: 'Kıyam ile oturuş arasındaki farka zemin hazırlamak.',
      },
      {
        id: 'c01-3',
        phrase: 'otururken',
        visualAction: 'Kamera oturuş pozisyonuna yaklaşır ve vurgu oturuşa geçer.',
        animationId: 'sitting-zoom-in',
        learningPurpose: 'Tahiyyatın okunduğu anı odak noktasına almak.',
      },
      {
        id: 'c01-4',
        phrase: 'çok önemli anlamlar taşır',
        visualAction: 'Tahiyyat Duası başlığı ve anlam etiketleri açılır.',
        animationId: 'opening-title-band',
        learningPurpose: 'Duanın temel temalarını merak ettirmek.',
      },
    ],
    visualLayers: {
      background: 'Aydınlık geometrik namaz ortamı',
      primaryVisual: 'Temsilî yüzsüz oturuş figürü ve seccade alanı',
      secondaryVisual: 'Tahiyyat Duası başlık bandı',
      cameraBehavior: 'zoom-in ve parallax',
    },
    typography: {
      headline: 'Tahiyyat Duası',
      labels: ['Namazın oturuşunda okunan özel dua'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Kamera yaklaşması ve oturuş vurgusu',
      supportingAnimations: ['Işık halesi', 'Başlık bandı açılımı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: false,
      notes: 'Huzurlu açılış, dikkat dağıtmayan geçiş.',
    },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Yüz ayrıntısı olmayan sade temsilî figürler ve yüksek kontrastlı metin.'],
  },
  {
    sceneId: 'tahiyyat-02-prayer-position',
    title: 'Tahiyyat Ne Zaman Okunur?',
    learningObjective: 'Tahiyyat duasının namazın oturuş bölümlerinde okunduğunu kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Namazın farklı bölümlerinde farklı dualar okuruz. Tahiyyat duasının yeri ise namazın oturuş bölümleridir. Yani bu dua namazın başında ayakta dururken değil, diz üstü oturduğumuz zaman okunur.',
    narrationSegments: [
      { id: 's02-1', text: 'Namazın farklı bölümlerinde farklı dualar okuruz.' },
      { id: 's02-2', text: 'Tahiyyat duasının yeri ise namazın oturuş bölümleridir.' },
      { id: 's02-3', text: 'Yani bu dua namazın başında ayakta dururken değil, diz üstü oturduğumuz zaman okunur.' },
    ],
    visualTransformation: {
      initialState: 'Namazın dört temel aşaması (Kıyam, Rükû, Secde, Ka’de) akış hâlinde hazırlanır.',
      action: 'Figür sırasıyla ayakta duruş, rükû, secde ve oturuş konumlarına dönüşür.',
      finalState: 'Diğer aşamalar geri çekilir, diz üstü oturuş (ka’de) odak olarak vurgulanır.',
      physicalMovement: 'Anatomik olarak tutarlı SVG pozisyon dönüşümü ve kamera takibi.',
      educationalMeaning: 'Tahiyyatın okunduğu bölümü diğer namaz hareketlerinden ayırt etmek.',
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: 'farklı bölümlerinde',
        visualAction: 'Namaz hareketleri akışı başlar.',
        animationId: 'postures-flow',
        learningPurpose: 'Namazın aşamalarını görmek.',
      },
      {
        id: 'c02-2',
        phrase: 'oturuş bölümleridir',
        visualAction: '4. aşama olan oturuş vurgulanır.',
        animationId: 'sitting-stage-focus',
        learningPurpose: 'Oturuş bölümünü işaretlemek.',
      },
      {
        id: 'c02-3',
        phrase: 'başında ayakta',
        visualAction: 'Ayakta duruş kısa bir karşılaştırma işaretiyle gösterilir.',
        animationId: 'standing-compare',
        learningPurpose: 'Ayakta okunmadığını netleştirmek.',
      },
      {
        id: 'c02-4',
        phrase: 'oturduğumuz zaman',
        visualAction: 'Oturuş pozisyonu büyütülerek "Tahiyyat = Oturuşta okunur" vurgulanır.',
        animationId: 'sitting-final-lock',
        learningPurpose: 'Bilgiyi kesinleştirmek.',
      },
    ],
    visualLayers: {
      background: 'Sade geometrik namaz ortamı',
      primaryVisual: '4 aşamalı hareket eden temsilî figür',
      secondaryVisual: 'Oturuş vurgu çerçevesi',
      cameraBehavior: 'tracking ardından zoom-in',
    },
    typography: {
      headline: 'Tahiyyat Ne Zaman Okunur?',
      labels: ['Kıyam', 'Rükû', 'Secde', 'Oturuş (Ka’de)', 'Tahiyyat = Oturuşta okunur'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: '4 namaz duruşunun akış çizgisiyle dönüşümü',
      supportingAnimations: ['Kamera takibi', 'Oturuş odak çerçevesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'match-cut',
    accessibilityNotes: ['Her aşama açıkça etiketlenmiş, yüksek kontrastlı SVG siluetler.'],
  },
  {
    sceneId: 'tahiyyat-03-meaning',
    title: 'Tahiyyat Ne Demektir?',
    learningObjective: 'Tahiyyat kelimesinin beş temel anlamını öğrenmek.',
    archetype: 'data-visualization',
    narrationScript:
      'Tahiyyat kelimesi aslında birden fazla güzel anlam taşır. Selam, yani esenlik dilemek. İkram, yani birine güzel bir şekilde sunumda bulunmak. İhsan, yani iyilik etmek. Hürmet, yani saygı göstermek. Bir de ibadet anlamı vardır. İşte Tahiyyat kelimesi bütün bu anlamları içinde barındırır.',
    narrationSegments: [
      { id: 's03-1', text: 'Tahiyyat kelimesi aslında birden fazla güzel anlam taşır.' },
      { id: 's03-2', text: 'Selam, yani esenlik dilemek.' },
      { id: 's03-3', text: 'İkram, yani birine güzel bir şekilde sunumda bulunmak.' },
      { id: 's03-4', text: 'İhsan, yani iyilik etmek.' },
      { id: 's03-5', text: 'Hürmet, yani saygı göstermek.' },
      { id: 's03-6', text: 'Bir de ibadet anlamı vardır.' },
      { id: 's03-7', text: 'İşte Tahiyyat kelimesi bütün bu anlamları içinde barındırır.' },
    ],
    visualTransformation: {
      initialState: 'Merkezde büyük ve okunaklı "Tahiyyat" kelimesi yer alır.',
      action: 'Beş anlam düğümü bağlantı çizgileriyle birlikte seslendirmeyle sırayla açılır.',
      finalState: 'Beş anlam merkezdeki Tahiyyat kavramının etrafında dengeli bir bütün oluşturur.',
      physicalMovement: 'AnimatedFlowLine kollarının merkezden dışa çizilmesi ve kamera geri çekilmesi.',
      educationalMeaning: 'Bir kavramın birden fazla anlam taşıyabileceğini göstermek.',
    },
    cueBeats: [
      { id: 'c03-1', phrase: 'Selam', visualAction: 'Selam düğümü ve bağlantı çizgisi açılır.', animationId: 'node-selam', learningPurpose: 'Selam anlamını vermek.' },
      { id: 'c03-2', phrase: 'İkram', visualAction: 'İkram düğümü açılır.', animationId: 'node-ikram', learningPurpose: 'İkram anlamını vermek.' },
      { id: 'c03-3', phrase: 'İhsan', visualAction: 'İhsan düğümü açılır.', animationId: 'node-ihsan', learningPurpose: 'İhsan anlamını vermek.' },
      { id: 'c03-4', phrase: 'Hürmet', visualAction: 'Hürmet düğümü açılır.', animationId: 'node-hurmet', learningPurpose: 'Hürmet anlamını vermek.' },
      { id: 'c03-5', phrase: 'ibadet anlamı', visualAction: 'İbadet düğümü açılır.', animationId: 'node-ibadet', learningPurpose: 'İbadet anlamını vermek.' },
      { id: 'c03-6', phrase: 'bütün bu anlamları', visualAction: 'Kamera hafifçe geri çekilerek beşli halkayı birleştirir.', animationId: 'five-unify', learningPurpose: 'Kavramın bütüncül anlamını pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Açık tonlu geometrik zemin',
      primaryVisual: 'Merkez Tahiyyat düğümü ve 5 anlam halkası',
      cameraBehavior: 'zoom-in ardından zoom-out',
    },
    typography: {
      headline: 'Tahiyyat Ne Demektir?',
      labels: ['Tahiyyat', 'Selam', 'İkram', 'İhsan', 'Hürmet', 'İbadet'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Merkezden 5 kavrama uzanan akış çizgileri',
      supportingAnimations: ['Sıralı simge açılımı', 'Hafif zoom-out'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: {
      sfx: ['soft-pop', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Her kavram kısa alt açıklamayla yüksek kontrastlı sunulur.'],
  },
  {
    sceneId: 'tahiyyat-04-spiritual-importance',
    title: 'Duanın İçindeki Derin Anlam',
    learningObjective: 'Tahiyyat duasının manevi önemini ve içeriğini kavratmak.',
    archetype: 'process-flow',
    narrationScript:
      'Tahiyyat duası yalnızca okunan kelimelerden oluşmaz. İçinde çok özel anlamlar vardır. Bu duada Yüce Allah\'a sunulan övgüler, Hz. Peygamber\'e yönelik rahmet ve bereket dilekleri yer alır. Ayrıca bütün iyi kullara selam verilir. Böylece dua, Allah\'a bağlılığımızı ve diğer insanlara yönelik güzel dileklerimizi bir araya getirir.',
    narrationSegments: [
      { id: 's04-1', text: 'Tahiyyat duası yalnızca okunan kelimelerden oluşmaz.' },
      { id: 's04-2', text: 'İçinde çok özel anlamlar vardır.' },
      { id: 's04-3', text: 'Bu duada Yüce Allah\'a sunulan övgüler,' },
      { id: 's04-4', text: 'Hz. Peygamber\'e yönelik rahmet ve bereket dilekleri yer alır.' },
      { id: 's04-5', text: 'Ayrıca bütün iyi kullara selam verilir.' },
      { id: 's04-6', text: 'Böylece dua, Allah\'a bağlılığımızı ve diğer insanlara yönelik güzel dileklerimizi bir araya getirir.' },
    ],
    visualTransformation: {
      initialState: 'Sol tarafta dua kitabı ve ilk manevi anlam sütunu net biçimde görünür.',
      action: 'Üç anlam aşaması birbirine bağlanan akış çizgileriyle sırayla açılır.',
      finalState: 'Üç katman tek bir bütünlük halkasında birleşir.',
      physicalMovement: 'Sıralı akış oku çizimi, pan ve parallax katman hareketi.',
      educationalMeaning: 'Duanın farklı manevi anlamlarını birbirinden ayırarak kavratmak.',
    },
    cueBeats: [
      { id: 'c04-1', phrase: 'Yüce Allah\'a sunulan övgüler', visualAction: '1. aşama (Övgü ve İbadet) netleşir.', animationId: 'stage-praise', learningPurpose: 'Allah’a övgüyü göstermek.' },
      { id: 'c04-2', phrase: 'rahmet ve bereket', visualAction: '2. aşama (Rahmet ve Bereket) akışla açılır.', animationId: 'stage-mercy', learningPurpose: 'Peygambere rahmet dileğini göstermek.' },
      { id: 'c04-3', phrase: 'bütün iyi kullara selam', visualAction: '3. aşama (Salih Kullara Selam) akışla açılır.', animationId: 'stage-salutation', learningPurpose: 'Müminlere selamı göstermek.' },
      { id: 'c04-4', phrase: 'bir araya getirir', visualAction: 'Üç aşamayı saran birleştirici çerçeve tamamlanır.', animationId: 'stages-unify', learningPurpose: 'Üç anlamın bütünlüğünü kavratmak.' },
    ],
    visualLayers: {
      background: 'Huzurlu geometrik ortam',
      primaryVisual: 'Üç bağlı anlam aşaması ve dua kitabı motifi',
      cameraBehavior: 'pan ve parallax',
    },
    typography: {
      headline: 'Duanın İçindeki Derin Anlam',
      labels: ['Övgü', 'Rahmet ve bereket', 'Selam'],
      estimatedWordCount: 12,
    },
    motionDesign: {
      primaryAnimation: 'Birbirine bağlanan 3 anlam akışı',
      supportingAnimations: ['Kamera kaydırma', 'Bütünleştirici çerçeve'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: {
      sfx: ['tick', 'soft-impact'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['İnsan veya peygamber tasviri kullanılmaz; kavramlar geometrik sembollerle anlatılır.'],
  },
  {
    sceneId: 'tahiyyat-05-teaching',
    title: 'Özenle Öğretilen Bir Dua',
    learningObjective: 'Hz. Peygamber\'in Tahiyyat duasını sahabilerine özenle öğrettiğini öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Hz. Peygamber, Tahiyyat duasını namazlarında bizzat okumuş ve sahabilerine de öğretmiştir. Üstelik bu duayı, Kur\'an\'dan bir sure öğretir gibi özenle öğretmiştir. Bu durum, duanın ne kadar önemli olduğunu gösterir.',
    narrationSegments: [
      { id: 's05-1', text: 'Hz. Peygamber, Tahiyyat duasını namazlarında bizzat okumuş ve sahabilerine de öğretmiştir.' },
      { id: 's05-2', text: 'Üstelik bu duayı, Kur\'an\'dan bir sure öğretir gibi özenle öğretmiştir.' },
      { id: 's05-3', text: 'Bu durum, duanın ne kadar önemli olduğunu gösterir.' },
    ],
    visualTransformation: {
      initialState: 'Sade bir öğrenme ortamında açık bir kitap görünür.',
      action: 'Soyut öğrenci siluetleri belirir ve kamera açık kitap üzerine doğru yakınlaşır.',
      finalState: 'Kitap üzerindeki özenli öğretim vurgusu öne çıkar.',
      physicalMovement: 'Kamera yakınlaşması ve kitap üzerinden yayılan yumuşak ışık vurgusu.',
      educationalMeaning: 'Duanın öğretimine verilen önemi göstermek.',
    },
    cueBeats: [
      { id: 'c05-1', phrase: 'namazlarında bizzat okumuş', visualAction: 'Açık kitap odak noktası olarak netleşir.', animationId: 'book-focus', learningPurpose: 'Duanın kaynağını göstermek.' },
      { id: 'c05-2', phrase: 'sahabilerine de öğretmiştir', visualAction: 'Öğrenme ortamındaki soyut öğrenci siluetleri belirir.', animationId: 'learners-reveal', learningPurpose: 'Öğretme sürecini temsil etmek.' },
      { id: 'c05-3', phrase: 'özenle öğretmiştir', visualAction: 'Kamera açık kitaba yaklaşır ve özen vurgusu çizilir.', animationId: 'care-zoom', learningPurpose: 'Gösterilen titizliği vurgulamak.' },
      { id: 'c05-4', phrase: 'ne kadar önemli', visualAction: 'Önem rozeti ve ışık halkası tamamlanır.', animationId: 'importance-badge', learningPurpose: 'Duanın değerini pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Sade öğrenme ortamı',
      primaryVisual: 'Açık kitap ve soyut yüzsüz öğrenci siluetleri',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Özenle Öğretilen Bir Dua',
      labels: ['Özenle öğretilen dua', 'Kur’an suresi gibi titizlikle'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Kitaba kontrollü makro yakınlaşma',
      supportingAnimations: ['Yumuşak ışık dalgası', 'Soyut siluet yerleşimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: false,
    },
    transitionToNextScene: 'camera-pan',
    accessibilityNotes: ['Hz. Peygamber tasviri kesinlikle yapılmaz; yalnızca kitap ve soyut öğrenme ortamı yer alır.'],
  },
  {
    sceneId: 'tahiyyat-06-salih-servants',
    title: 'Selamımız Herkese Ulaşır',
    learningObjective: 'Salih kullara selam verilmesinin anlamını kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Tahiyyat duasında şöyle bir ifade bulunur: Selam bize ve Allah\'ın salih kullarına olsun. Bu ifade çok geniş bir anlam taşır. Çünkü dua edildiğinde yalnızca kendimiz için değil, yerde ve gökte bulunan bütün salih kullar için de esenlik dilemiş oluruz.',
    narrationSegments: [
      { id: 's06-1', text: 'Tahiyyat duasında şöyle bir ifade bulunur:' },
      { id: 's06-2', text: 'Selam bize ve Allah\'ın salih kullarına olsun.' },
      { id: 's06-3', text: 'Bu ifade çok geniş bir anlam taşır.' },
      { id: 's06-4', text: 'Çünkü dua edildiğinde yalnızca kendimiz için değil,' },
      { id: 's06-5', text: 'yerde ve gökte bulunan bütün salih kullar için de esenlik dilemiş oluruz.' },
    ],
    visualTransformation: {
      initialState: 'Yeryüzünün sade bir bölümü ve ilk esenlik halkası görünür.',
      action: 'Kamera yükselir ve geri çekilir; gökyüzü ve yeryüzü genişleyerek birleşir.',
      finalState: 'Yerdeki ve gökteki salih kullara ulaşan temsilî esenlik halkaları bütünleşir.',
      physicalMovement: 'Dikey pan + zoom-out + eş merkezli grafik ışık halkaları.',
      educationalMeaning: 'Selamın yalnızca kişinin kendisine değil bütün salih kullara yönelik olduğunu göstermek.',
    },
    cueBeats: [
      { id: 'c06-1', phrase: 'Selam bize', visualAction: 'İlk temsilî ışık halkası yeryüzünde açılır.', animationId: 'ring-one', learningPurpose: 'Selamın başlangıç noktasını göstermek.' },
      { id: 'c06-2', phrase: 'Allah\'ın salih kullarına', visualAction: 'Halkalar genişleyerek çevreye yayılır.', animationId: 'ring-expand', learningPurpose: 'Selamın kapsayıcılığını göstermek.' },
      { id: 'c06-3', phrase: 'yalnızca kendimiz için değil', visualAction: 'Kamera geri çekilmeye başlar.', animationId: 'camera-pullback', learningPurpose: 'Bireysellikten evrenselliğe geçiş.' },
      { id: 'c06-4', phrase: 'bütün salih kullar', visualAction: 'Yeryüzü ve gökyüzü tek geniş kompozisyonda birleşir.', animationId: 'earth-sky-unify', learningPurpose: 'Yerdeki ve gökteki tüm iyi kulları kapsadığını kavratmak.' },
    ],
    visualLayers: {
      background: 'Aydınlık gökyüzü gradyanı',
      primaryVisual: 'Yeryüzü yayı ve genişleyen grafik selam halkaları',
      cameraBehavior: 'pan, zoom-out ve parallax',
    },
    typography: {
      headline: 'Selamımız Herkese Ulaşır',
      labels: ['Selam bize', 'Salih kullara selam', 'Yerde ve gökte esenlik'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Yeryüzünden gökyüzüne yükselen dikey kamera ve genişleyen halkalar',
      supportingAnimations: ['Parallax ufuk çizgisi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: {
      sfx: ['soft-whoosh', 'subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Grafiksel halkalar yalnızca anlam temsili olarak açık tonda kullanılır.'],
  },
  {
    sceneId: 'tahiyyat-07-arabic-recitation',
    title: 'Tahiyyat Duasını Tanıyalım',
    learningObjective: 'Tahiyyat duasının Arapça metnini dört anlamlı bölüm hâlinde tanımak.',
    archetype: 'macro-focus',
    narrationScript:
      'Şimdi Tahiyyat duasının okunuşunu tanıyalım. Dua dört anlamlı bölümden oluşur. İlk bölümde Allah\'a sunulan övgüler bulunur. İkinci bölümde Peygamberimize selam ve rahmet dileği vardır. Üçüncü bölümde bize ve Allah\'ın salih kullarına selam verilir. Son bölümde ise Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilir.',
    narrationSegments: [
      { id: 's07-1', text: 'Şimdi Tahiyyat duasının okunuşunu tanıyalım.' },
      { id: 's07-2', text: 'Dua dört anlamlı bölümden oluşur.' },
      { id: 's07-3', text: 'İlk bölümde Allah\'a sunulan övgüler bulunur.' },
      { id: 's07-4', text: 'İkinci bölümde Peygamberimize selam ve rahmet dileği vardır.' },
      { id: 's07-5', text: 'Üçüncü bölümde bize ve Allah\'ın salih kullarına selam verilir.' },
      { id: 's07-6', text: 'Son bölümde ise Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilir.' },
    ],
    visualTransformation: {
      initialState: 'İlk bölümün büyük Arapça metni ve Türkçe bölüm başlığı net görünür.',
      action: 'Dört bölüm seslendirmeyle sırayla açılır ve her bölüm kendi sırasıyla odaklanır.',
      finalState: 'Dört bölüm bir bütün hâlinde dengeli biçimde ekranda yer alır.',
      physicalMovement: 'Bölümler arası yumuşak odak geçişi ve kontrollü yakınlaşma.',
      educationalMeaning: 'Duanın dört anlamlı yapısını kolayca tanımak.',
    },
    cueBeats: [
      { id: 'c07-1', phrase: 'İlk bölümde', visualAction: '1. bölüm vurgulanır.', animationId: 'part-1', learningPurpose: 'Övgü bölümünü tanımak.' },
      { id: 'c07-2', phrase: 'İkinci bölümde', visualAction: '2. bölüm açılır ve odaklanır.', animationId: 'part-2', learningPurpose: 'Peygambere selam bölümünü tanımak.' },
      { id: 'c07-3', phrase: 'Üçüncü bölümde', visualAction: '3. bölüm açılır ve odaklanır.', animationId: 'part-3', learningPurpose: 'Salih kullara selam bölümünü tanımak.' },
      { id: 'c07-4', phrase: 'Son bölümde', visualAction: '4. bölüm (Kelimeişehadet) açılır.', animationId: 'part-4', learningPurpose: 'Şehadet bölümünü tanımak.' },
    ],
    visualLayers: {
      background: 'Açık, sade ve yüksek kontrastlı zemin',
      primaryVisual: '4 bölümlü RTL Arapça dua metni',
      secondaryVisual: 'Türkçe bölüm başlıkları',
      cameraBehavior: 'zoom-in ve pan',
    },
    typography: {
      headline: 'Tahiyyat Duası',
      labels: ['Dört anlamlı bölüm'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: '4 bölümün sıralı odaklanması',
      supportingAnimations: ['Bölüm ilerleme çubuğu'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: {
      sfx: ['tick'],
      ambientMusic: false,
      notes: 'Kutsal metin üzerinde dikkat dağıtıcı efekt kullanılmaz.',
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Arapça metin dir="rtl" ve harekeli geniş satır aralığı ile sunulur.'],
  },
  {
    sceneId: 'tahiyyat-08-complete-arabic',
    title: 'Duanın Tamamını Tanıyalım',
    learningObjective: 'Tahiyyat duasının eksiksiz Arapça metnini doğru okunuşuyla görmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Ettehiyyâtü lillâhi vessalavâtü vettayyibât. Esselâmü aleyke eyyühennebiyyü ve rahmetullâhi ve berekâtüh. Esselâmu aleynâ ve alâ ibâdillâhissâlihîn. Eşhedü ellâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.',
    narrationSegments: [
      { id: 's08-1', text: 'Ettehiyyâtü lillâhi vessalavâtü vettayyibât.' },
      { id: 's08-2', text: 'Esselâmü aleyke eyyühennebiyyü ve rahmetullâhi ve berekâtüh.' },
      { id: 's08-3', text: 'Esselâmu aleynâ ve alâ ibâdillâhissâlihîn.' },
      { id: 's08-4', text: 'Eşhedü ellâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve rasûlüh.' },
    ],
    visualTransformation: {
      initialState: 'Dört satırlık tam Arapça dua metninin ilk satırı vurgulu olarak açılır.',
      action: 'Okunan her satır sırası geldiğinde yumuşak vurgu çerçevesiyle belirginleşir.',
      finalState: 'Dört satırın tamamı eksiksiz ve okunaklı biçimde görünür.',
      physicalMovement: 'Satır takip vurgusu ve çok hafif okuma yakınlaşması.',
      educationalMeaning: 'Tahiyyat duasının tam Arapça metnini eksiksiz görmek ve takip etmek.',
    },
    cueBeats: [
      { id: 'c08-1', phrase: 'Ettehiyyâtü lillâhi', visualAction: '1. satır belirginleşir.', animationId: 'line-1', learningPurpose: 'İlk bölümü takip etmek.' },
      { id: 'c08-2', phrase: 'Esselâmü aleyke', visualAction: '2. satır belirginleşir.', animationId: 'line-2', learningPurpose: 'İkinci bölümü takip etmek.' },
      { id: 'c08-3', phrase: 'Esselâmu aleynâ', visualAction: '3. satır belirginleşir.', animationId: 'line-3', learningPurpose: 'Üçüncü bölümü takip etmek.' },
      { id: 'c08-4', phrase: 'Eşhedü ellâ ilâhe illallâh', visualAction: '4. satır belirginleşir.', animationId: 'line-4', learningPurpose: 'Son bölümü takip etmek.' },
    ],
    visualLayers: {
      background: 'Açık ve sade zemin',
      primaryVisual: 'Eksiksiz Arapça Tahiyyat metni (4 satır RTL)',
      cameraBehavior: 'Kontrollü zoom-in',
    },
    typography: {
      headline: 'Duanın Tamamını Tanıyalım',
      labels: [],
      estimatedWordCount: 4,
    },
    motionDesign: {
      primaryAnimation: 'Aktif satır vurgu geçişi',
      supportingAnimations: ['İlerleme göstergesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: [],
      ambientMusic: false,
      notes: 'Arapça dua okunurken hiçbir ses efekti kullanılmaz.',
    },
    transitionToNextScene: 'wipe-up',
    accessibilityNotes: ['Gereksiz metin eklenmez; yalnızca eksiksiz Arapça dua metni büyük puntoyla gösterilir.'],
  },
  {
    sceneId: 'tahiyyat-09-first-meaning',
    title: 'Bütün Güzellikler Allah İçindir',
    learningObjective: 'Duanın ilk bölümünün Türkçe anlamını kavratmak.',
    archetype: 'data-visualization',
    narrationScript:
      'Duamızın ilk bölümünde bütün selamların, rahmetin, ibadetlerin ve güzelliklerin Allah\'a ait olduğu ifade edilir. Yani namaz kılan kişi, Allah\'a saygısını ve bağlılığını dile getirerek duasına başlar.',
    narrationSegments: [
      { id: 's09-1', text: 'Duamızın ilk bölümünde bütün selamların,' },
      { id: 's09-2', text: 'rahmetin, ibadetlerin ve güzelliklerin Allah\'a ait olduğu ifade edilir.' },
      { id: 's09-3', text: 'Yani namaz kılan kişi, Allah\'a saygısını ve bağlılığını dile getirerek duasına başlar.' },
    ],
    visualTransformation: {
      initialState: 'Arapça ilk bölüm ve Türkçe meal üstte net biçimde yer alır.',
      action: 'Selam, Rahmet, Güzellikler ve iyilikler öğeleri merkezî anlama doğru bağlanır.',
      finalState: 'İlk bölümün anlamı bütün hâlde görünür.',
      physicalMovement: 'Anlam dallarının çizilmesi ve kontrollü kamera yaklaşması.',
      educationalMeaning: 'Duanın Allah’a sunulan övgüyle başladığını öğretmek.',
    },
    cueBeats: [
      { id: 'c09-1', phrase: 'bütün selamların', visualAction: 'Selam öğesi açılır.', animationId: 'm1-selam', learningPurpose: 'Selamın Allah’a ait olduğunu görmek.' },
      { id: 'c09-2', phrase: 'rahmetin', visualAction: 'Rahmet öğesi açılır.', animationId: 'm1-rahmet', learningPurpose: 'Rahmet kavramını bağlamak.' },
      { id: 'c09-3', phrase: 'güzelliklerin', visualAction: 'Güzellikler ve iyilikler öğesi açılır.', animationId: 'm1-guzellik', learningPurpose: 'Tayyibat anlamını vermek.' },
      { id: 'c09-4', phrase: 'Allah\'a ait', visualAction: 'Üç öğe merkezdeki Allah’a övgü mealine bağlanır.', animationId: 'm1-unify', learningPurpose: 'İlk cümlenin bütün anlamını pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Açık geometrik zemin',
      primaryVisual: 'Türkçe meal ve üç anlam öğesi',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Bütün Güzellikler Allah İçindir',
      labels: ['Selam', 'Rahmet', 'Güzellikler ve iyilikler'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Anlam katmanlarının meale bağlanması',
      supportingAnimations: ['Kamera yaklaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: false,
    },
    transitionToNextScene: 'match-cut',
    accessibilityNotes: ['Yüksek kontrastlı açık kartlar ve net tipografi.'],
  },
  {
    sceneId: 'tahiyyat-10-prophet-salutation',
    title: 'Peygamberimize Selam',
    learningObjective: 'İkinci bölümdeki selam, rahmet ve bereket dileğini anlamak.',
    archetype: 'before-after',
    narrationScript:
      'Duanın ikinci bölümünde Hz. Peygamber\'e selam verilir. Allah\'ın rahmeti ve bereketi onun üzerine olsun diye dua edilir. Bu ifadeyle Peygamberimize duyduğumuz sevgi ve saygıyı dile getiririz.',
    narrationSegments: [
      { id: 's10-1', text: 'Duanın ikinci bölümünde Hz. Peygamber\'e selam verilir.' },
      { id: 's10-2', text: 'Allah\'ın rahmeti ve bereketi onun üzerine olsun diye dua edilir.' },
      { id: 's10-3', text: 'Bu ifadeyle Peygamberimize duyduğumuz sevgi ve saygıyı dile getiririz.' },
    ],
    visualTransformation: {
      initialState: 'İkinci bölümün Türkçe meali ve ilk kavram (Selam) görünür.',
      action: 'Rahmet ve Bereket katmanları sırasıyla açılır.',
      finalState: 'Sevgi ve saygı vurgusuyla üç kavram bir arada görünür.',
      physicalMovement: 'Katmanlı açılım ve yatay kamera kaydırma.',
      educationalMeaning: 'İkinci bölümün anlamını öğretmek.',
    },
    cueBeats: [
      { id: 'c10-1', phrase: 'Hz. Peygamber\'e selam', visualAction: 'Selam öğesi vurgulanır.', animationId: 'p-selam', learningPurpose: 'Selam dileğini görmek.' },
      { id: 'c10-2', phrase: 'Allah\'ın rahmeti', visualAction: 'Rahmet öğesi açılır.', animationId: 'p-rahmet', learningPurpose: 'Rahmet dileğini görmek.' },
      { id: 'c10-3', phrase: 'bereketi', visualAction: 'Bereket öğesi açılır.', animationId: 'p-bereket', learningPurpose: 'Bereket dileğini görmek.' },
      { id: 'c10-4', phrase: 'sevgi ve saygı', visualAction: 'Sevgi ve saygı özet bandı açılır.', animationId: 'p-love-respect', learningPurpose: 'Duygusal bağı pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Sade geometrik ortam',
      primaryVisual: 'Üç anlam öğesi ve meal bandı',
      cameraBehavior: 'pan',
    },
    typography: {
      headline: 'Peygamberimize Selam',
      labels: ['Selam', 'Rahmet', 'Bereket'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: 'Selam, rahmet ve bereket katmanlarının sırayla açılımı',
      supportingAnimations: ['Yumuşak pan'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'layered-slide',
    accessibilityNotes: ['Peygamber tasviri kesinlikle kullanılmaz.'],
  },
  {
    sceneId: 'tahiyyat-11-good-servants-meaning',
    title: 'Duamızda Başkaları da Var',
    learningObjective: 'Tahiyyat duasında salih kullara selam verilmesinin anlamını kavratmak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Duanın üçüncü bölümünde şöyle deriz: Selam, bize ve Allah\'ın iyi kullarının üzerine olsun. Bu ifadeyle yalnızca kendimiz için değil, bütün iyi kullar için de esenlik dileriz. Böylece dua bize kardeşliği, sevgiyi ve birbirimiz için güzel dileklerde bulunmayı hatırlatır.',
    narrationSegments: [
      { id: 's11-1', text: 'Duanın üçüncü bölümünde şöyle deriz:' },
      { id: 's11-2', text: 'Selam, bize ve Allah\'ın iyi kullarının üzerine olsun.' },
      { id: 's11-3', text: 'Bu ifadeyle yalnızca kendimiz için değil,' },
      { id: 's11-4', text: 'bütün iyi kullar için de esenlik dileriz.' },
      { id: 's11-5', text: 'Böylece dua bize kardeşliği, sevgiyi ve birbirimiz için güzel dileklerde bulunmayı hatırlatır.' },
    ],
    visualTransformation: {
      initialState: 'Tek bir temsilî öğrenci silueti merkezde görünür.',
      action: 'Kamera genişlerken çevrede farklı insanları temsil eden soyut siluetler ve bağlantı halkaları belirir.',
      finalState: 'Selam, Kardeşlik ve Sevgi vurgusuyla birlik kompozisyonu oluşur.',
      physicalMovement: 'zoom-out ve parallax ile genişleyen topluluk halkası.',
      educationalMeaning: 'Dua sırasında başkalarının da hatırlanmasını öğretmek.',
    },
    cueBeats: [
      { id: 'c11-1', phrase: 'bize', visualAction: 'Merkezdeki ilk siluet netleşir.', animationId: 'self-silhouette', learningPurpose: 'Kişinin kendisinden başlamasını göstermek.' },
      { id: 'c11-2', phrase: 'Allah\'ın iyi kullarının', visualAction: 'Çevredeki diğer siluetler belirmeye başlar.', animationId: 'others-appear', learningPurpose: 'Topluluk bilincini açmak.' },
      { id: 'c11-3', phrase: 'bütün iyi kullar', visualAction: 'Kompozisyon genişler ve bağlantı çizgileri kurulur.', animationId: 'community-expand', learningPurpose: 'Geniş kapsamı görmek.' },
      { id: 'c11-4', phrase: 'kardeşliği, sevgiyi', visualAction: 'Selam, Kardeşlik, Sevgi rozetleri görünür.', animationId: 'brotherhood-badge', learningPurpose: 'Kardeşlik vurgusunu pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Açık renkli ortam',
      primaryVisual: 'Öğrenci silueti ve genişleyen soyut insan halkası',
      cameraBehavior: 'zoom-out ve parallax',
    },
    typography: {
      headline: 'Duamızda Başkaları da Var',
      labels: ['Selam', 'Kardeşlik', 'Sevgi'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'Tek siluetten topluluk halkasına genişleme',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: false,
    },
    transitionToNextScene: 'scale-morph',
    accessibilityNotes: ['Yüz ayrıntısız soyut siluetler ile sade birliktelik anlatımı.'],
  },
  {
    sceneId: 'tahiyyat-12-testimony',
    title: 'Duanın Sonunda Bir İnanç Beyanı',
    learningObjective: 'Tahiyyat duasının sonundaki kelimeişehadetin anlamını öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Tahiyyat duasının son bölümü kelimeişehadet ile tamamlanır. Önce Allah\'tan başka ilah olmadığına şahitlik ederiz. Ardından Hz. Muhammed\'in Allah\'ın kulu ve elçisi olduğunu kabul ettiğimizi ifade ederiz. Böylece duamızın sonunda inancımızı bir kez daha dile getirmiş oluruz.',
    narrationSegments: [
      { id: 's12-1', text: 'Tahiyyat duasının son bölümü kelimeişehadet ile tamamlanır.' },
      { id: 's12-2', text: 'Önce Allah\'tan başka ilah olmadığına şahitlik ederiz.' },
      { id: 's12-3', text: 'Ardından Hz. Muhammed\'in Allah\'ın kulu ve elçisi olduğunu kabul ettiğimizi ifade ederiz.' },
      { id: 's12-4', text: 'Böylece duamızın sonunda inancımızı bir kez daha dile getirmiş oluruz.' },
    ],
    visualTransformation: {
      initialState: 'Kelimeişehadet başlığı ve tam Arapça metin merkezde net görünür.',
      action: 'İki temel inanç aşaması (Allah’ın birliği ve Hz. Muhammed’in elçiliği) sırasıyla vurgulanır.',
      finalState: 'İki aşama bütünleşerek inanç beyanını tamamlar.',
      physicalMovement: 'Kontrollü yakınlaşma ve iki aşamalı tipografik vurgu.',
      educationalMeaning: 'Kelimeişehadetin iki temel anlamını ayırt etmek.',
    },
    cueBeats: [
      { id: 'c12-1', phrase: 'kelimeişehadet', visualAction: 'Kelimeişehadet ana çerçevesi açılır.', animationId: 'shahadah-frame', learningPurpose: 'Kavramı tanıtmak.' },
      { id: 'c12-2', phrase: 'Allah\'tan başka ilah olmadığına', visualAction: '1. aşama (Allah’ın birliği) vurgulanır.', animationId: 'tawhid-part', learningPurpose: 'Tevhit inancını vurgulamak.' },
      { id: 'c12-3', phrase: 'kulu ve elçisi', visualAction: '2. aşama (Hz. Muhammed’in elçiliği) vurgulanır.', animationId: 'risalah-part', learningPurpose: 'Risalet inancını vurgulamak.' },
      { id: 'c12-4', phrase: 'inancımızı', visualAction: 'İki aşama tek inanç beyanı altında birleşir.', animationId: 'faith-unify', learningPurpose: 'Bütünlüğü pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Sade açık zemin',
      primaryVisual: 'Kelimeişehadet Arapça metni ve iki anlam sütunu',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Duanın Sonunda Bir İnanç Beyanı',
      labels: ['Kelimeişehadet', 'Allah’ın birliği', 'Hz. Muhammed’in elçiliği'],
      estimatedWordCount: 14,
    },
    motionDesign: {
      primaryAnimation: 'İki anlam aşamasının sıralı vurgulanması',
      supportingAnimations: ['Hafif zoom-in'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['subtle-chime'],
      ambientMusic: false,
    },
    transitionToNextScene: 'zoom-through',
    accessibilityNotes: ['Arapça metin RTL ve bozulmayan harekeli tipografi ile gösterilir.'],
  },
  {
    sceneId: 'tahiyyat-13-comparison',
    title: 'Övgüden Şahitliğe',
    learningObjective: 'Duanın başlangıcındaki övgüler ile sonundaki şehadet cümlesini anlam bakımından karşılaştırmak.',
    archetype: 'before-after',
    narrationScript:
      'Şimdi duanın başlangıcı ile sonunu karşılaştıralım. İlk bölümde bütün güzelliklerin, selamların ve ibadetlerin Allah\'a ait olduğunu ifade ederiz. Son bölümde ise Allah\'ın tek ilah olduğuna ve Hz. Muhammed\'in O\'nun kulu ve elçisi olduğuna şahitlik ederiz. Yani dua, Allah\'a övgüyle başlayıp inancımızı ifade ederek tamamlanır.',
    narrationSegments: [
      { id: 's13-1', text: 'Şimdi duanın başlangıcı ile sonunu karşılaştıralım.' },
      { id: 's13-2', text: 'İlk bölümde bütün güzelliklerin, selamların ve ibadetlerin Allah\'a ait olduğunu ifade ederiz.' },
      { id: 's13-3', text: 'Son bölümde ise Allah\'ın tek ilah olduğuna ve Hz. Muhammed\'in O\'nun kulu ve elçisi olduğuna şahitlik ederiz.' },
      { id: 's13-4', text: 'Yani dua, Allah\'a övgüyle başlayıp inancımızı ifade ederek tamamlanır.' },
    ],
    visualTransformation: {
      initialState: 'Sol tarafta Başlangıç (Övgü) alanı net, sağ tarafta Son (Şehadet) alanı önizleme olarak hazırlanır.',
      action: 'İlk bölüm netleştikten sonra merkezî dönüşüm oku sağa uzanır ve Son bölüm tam netleşir.',
      finalState: 'Övgüden şahitliğe giden iki anlam alanı birlikte görünür.',
      physicalMovement: 'AnimatedFlowLine ile merkezî dönüşüm oku ve yatay pan.',
      educationalMeaning: 'Duanın başlangıcı ile sonu arasındaki anlam farkını öğretmek.',
    },
    cueBeats: [
      { id: 'c13-1', phrase: 'başlangıcı ile sonunu', visualAction: 'İki karşılaştırma alanı hazırlanır.', animationId: 'cmp-setup', learningPurpose: 'Karşılaştırma yapısını kurmak.' },
      { id: 'c13-2', phrase: 'İlk bölümde', visualAction: 'Sol alan (Başlangıç: Övgü) vurgulanır.', animationId: 'cmp-left', learningPurpose: 'Başlangıç anlamını netleştirmek.' },
      { id: 'c13-3', phrase: 'Son bölümde', visualAction: 'Merkezî ok çizilir ve sağ alan (Son: Şehadet) tam netleşir.', animationId: 'cmp-right', learningPurpose: 'Sonuç anlamını netleştirmek.' },
      { id: 'c13-4', phrase: 'tamamlanır', visualAction: 'İki alan bütünleşik özet bandıyla tamamlanır.', animationId: 'cmp-both', learningPurpose: 'Bütüncül akışı göstermek.' },
    ],
    visualLayers: {
      background: 'Açık ton',
      primaryVisual: 'İki karşılaştırma paneli ve merkezî akış oku',
      cameraBehavior: 'pan',
    },
    typography: {
      headline: 'Övgüden Şahitliğe',
      labels: ['Başlangıç: Övgü', 'Son: Şehadet'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Soldan sağa dönüşüm oku ve sağ panel netleşmesi',
      supportingAnimations: ['Kamera kaydırma'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: {
      sfx: ['soft-whoosh', 'tick'],
      ambientMusic: false,
    },
    transitionToNextScene: 'masked-reveal',
    accessibilityNotes: ['Karşılaştırma sütunları belirgin başlık ve renk ayrımı taşır.'],
  },
  {
    sceneId: 'tahiyyat-14-summary',
    title: 'Öğrendiklerimizi Hatırlayalım',
    learningObjective: 'Konunun temel kavramlarını ve anlamlarını özetlemek.',
    archetype: 'process-flow',
    narrationScript:
      'Öğrendiklerimizi kısaca hatırlayalım. Tahiyyat; selam, ikram, ihsan, hürmet ve ibadet anlamlarına gelir. Namazın oturuş bölümlerinde okunur. İçinde Allah\'a övgüler, Peygamberimize selam ve rahmet dilekleri bulunur. Salih kullara da selam verilir. Sonunda ise Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilir.',
    narrationSegments: [
      { id: 's14-1', text: 'Öğrendiklerimizi kısaca hatırlayalım.' },
      { id: 's14-2', text: 'Tahiyyat; selam, ikram, ihsan, hürmet ve ibadet anlamlarına gelir.' },
      { id: 's14-3', text: 'Namazın oturuş bölümlerinde okunur.' },
      { id: 's14-4', text: 'İçinde Allah\'a övgüler, Peygamberimize selam ve rahmet dilekleri bulunur.' },
      { id: 's14-5', text: 'Salih kullara da selam verilir.' },
      { id: 's14-6', text: 'Sonunda ise Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilir.' },
    ],
    visualTransformation: {
      initialState: 'Tahiyyat özet omurgası ve 1. madde (sözlük anlamı) görünür.',
      action: 'Beş temel bilgi seslendirme sırasına göre tek tek açılır.',
      finalState: 'Beş bilgi eksiksiz bir öğrenme yolu hâlinde görünür.',
      physicalMovement: 'Sıralı açılım ve kamera geri çekilmesi.',
      educationalMeaning: 'Öğrenilenleri pekiştirmek.',
    },
    cueBeats: [
      { id: 'c14-1', phrase: 'selam, ikram, ihsan', visualAction: '1. madde (Tahiyyatın anlamı) açılır.', animationId: 'sum-1', learningPurpose: 'Sözlük anlamını hatırlatmak.' },
      { id: 'c14-2', phrase: 'oturuş bölümlerinde', visualAction: '2. madde (Namazdaki yeri) açılır.', animationId: 'sum-2', learningPurpose: 'Okunduğu yeri hatırlatmak.' },
      { id: 'c14-3', phrase: 'Peygamberimize selam', visualAction: '3. madde (Manevi içerik) açılır.', animationId: 'sum-3', learningPurpose: 'Övgü ve rahmeti hatırlatmak.' },
      { id: 'c14-4', phrase: 'Salih kullara', visualAction: '4. madde (Salih kullara selam) açılır.', animationId: 'sum-4', learningPurpose: 'Esenlik dileğini hatırlatmak.' },
      { id: 'c14-5', phrase: 'Allah\'ın birliğine', visualAction: '5. madde (Kelimeişehadet) açılır.', animationId: 'sum-5', learningPurpose: 'İnanç beyanını hatırlatmak.' },
    ],
    visualLayers: {
      background: 'Açık ve sade',
      primaryVisual: '5 adımlı dikey öğrenme omurgası',
      cameraBehavior: 'zoom-out',
    },
    typography: {
      headline: 'Öğrendiklerimizi Hatırlayalım',
      labels: ['Tahiyyat', 'Oturuşta okunur', 'Selam ve rahmet', 'Kelimeişehadet'],
      estimatedWordCount: 15,
    },
    motionDesign: {
      primaryAnimation: '5 temel bilginin dikey omurga üzerinde sıralı açılımı',
      supportingAnimations: ['Kamera zoom-out'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 20,
    },
    soundDesign: {
      sfx: ['tick'],
      ambientMusic: false,
    },
    transitionToNextScene: 'slide-left',
    accessibilityNotes: ['Kartlar tek seferde değil seslendirme sırasıyla açılır.'],
  },
  {
    sceneId: 'tahiyyat-15-reflection',
    title: 'Bu Dua Hayatımıza Ne Katar?',
    learningObjective: 'Tahiyyat duasının anlamını öğrencinin kendi hayatıyla ilişkilendirmesini sağlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Şimdi öğrendiklerimizi hayatımızla ilişkilendirelim. Günde beş vakit kıldığımız namazların oturuşlarında Tahiyyat duasını okumak, Peygamberimize duyduğumuz sevgiyi ve inancımızı canlı tutmamıza yardımcı olur. Ayrıca bütün iyi kullara selam vermek, başkalarını da düşünmemizi sağlar. Peki bu dua, insanlar arasında sevgi ve kardeşlik duygularını nasıl güçlendirebilir? Kendi cevabını düşündükten sonra şunu hatırla: Her selam, çevremizdekiler için bir iyilik ve esenlik dileğidir.',
    narrationSegments: [
      { id: 's15-1', text: 'Şimdi öğrendiklerimizi hayatımızla ilişkilendirelim.' },
      { id: 's15-2', text: 'Günde beş vakit kıldığımız namazların oturuşlarında Tahiyyat duasını okumak,' },
      { id: 's15-3', text: 'Peygamberimize duyduğumuz sevgiyi ve inancımızı canlı tutmamıza yardımcı olur.' },
      { id: 's15-4', text: 'Ayrıca bütün iyi kullara selam vermek, başkalarını da düşünmemizi sağlar.' },
      { id: 's15-5', text: 'Peki bu dua, insanlar arasında sevgi ve kardeşlik duygularını nasıl güçlendirebilir?', pauseAfterSec: 5 },
      { id: 's15-6', text: 'Kendi cevabını düşündükten sonra şunu hatırla: Her selam, çevremizdekiler için bir iyilik ve esenlik dileğidir.' },
    ],
    visualTransformation: {
      initialState: 'Okul ortamında ders notunu paylaşan iki temsilî öğrenci figürü görünür.',
      action: 'Yardımlaşma bağlantısı kurulur, düşünme sorusu ve 5 saniyelik sayaç açılır.',
      finalState: 'Düşünme süresi sonunda sevgi ve kardeşlik vurgusu pekiştirilir.',
      physicalMovement: 'Not paylaşım hareketi, kamera takibi ve yaklaşma.',
      educationalMeaning: 'Duanın toplumsal birliktelik ve kardeşlik yönünü kavratmak.',
    },
    cueBeats: [
      { id: 'c15-1', phrase: 'hayatımızla ilişkilendirelim', visualAction: 'Okul ortamı ve iki öğrenci figürü görünür.', animationId: 'school-scene', learningPurpose: 'Günlük hayat bağlamı kurmak.' },
      { id: 'c15-2', phrase: 'duyduğumuz sevgiyi', visualAction: 'Ders notu paylaşımı hareketi gerçekleşir.', animationId: 'note-share', learningPurpose: 'Yardımlaşmayı somutlaştırmak.' },
      { id: 'c15-3', phrase: 'başkalarını da düşünmemizi', visualAction: 'İki öğrenci arasında kardeşlik bağı vurgulanır.', animationId: 'empathy-focus', learningPurpose: 'Başkalarını düşünmeyi vurgulamak.' },
      { id: 'c15-4', phrase: 'nasıl güçlendirebilir?', visualAction: 'Düşünme sorusu ve 5 saniyelik sayaç açılır.', animationId: 'reflection-timer', learningPurpose: 'Öğrenciye düşünme alanı tanımak.' },
      { id: 'c15-5', phrase: 'Kendi cevabını düşündükten sonra', visualAction: 'Düşünme süresi sonrası sevgi ve esenlik notu görünür.', animationId: 'reflection-wrap', learningPurpose: 'Düşünmeyi pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Aydınlık okul ortamı',
      primaryVisual: 'Yardımlaşan iki temsilî öğrenci ve düşünme sorusu',
      cameraBehavior: 'tracking ardından zoom-in',
    },
    typography: {
      headline: 'Bu Dua Hayatımıza Ne Katar?',
      labels: ['Sevgi', 'Kardeşlik', 'Birliktelik'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Ders notu paylaşımı ve düşünme sorusu açılımı',
      supportingAnimations: ['5 saniyelik düşünme sayacı'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['tick', 'subtle-chime'],
      ambientMusic: false,
      notes: 'Düşünme süresi boyunca sessizlik bırakılır.',
    },
    transitionToNextScene: 'iris-reveal',
    accessibilityNotes: ['5 saniyelik düşünme süresinde cevap gösterilmez.'],
  },
  {
    sceneId: 'tahiyyat-16-final-check',
    title: 'Kendini Dene!',
    learningObjective: 'Öğrencinin Tahiyyat duasının yeri ve anlamıyla ilgili öğrendiklerini kontrol etmek.',
    archetype: 'knowledge-challenge',
    narrationScript:
      'Son olarak kendimizi deneyelim. Tahiyyat duasıyla ilgili aşağıdaki ifadelerden hangisi doğrudur? Düşünmek için birkaç saniyen var. Doğru cevap C seçeneğidir. Tahiyyat duası namazın oturuş bölümlerinde okunur. Ayrıca duanın sonunda Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilen kelimeişehadet bulunur.',
    narrationSegments: [
      { id: 's16-1', text: 'Son olarak kendimizi deneyelim.' },
      { id: 's16-2', text: 'Tahiyyat duasıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?' },
      { id: 's16-3', text: 'Düşünmek için birkaç saniyen var.', pauseAfterSec: 5 },
      { id: 's16-4', text: 'Doğru cevap C seçeneğidir.' },
      { id: 's16-5', text: 'Tahiyyat duası namazın oturuş bölümlerinde okunur. Ayrıca duanın sonunda Allah\'ın birliğine ve Hz. Muhammed\'in elçiliğine şahitlik edilen kelimeişehadet bulunur.' },
    ],
    visualTransformation: {
      initialState: 'Soru ve üç seçenek (A, B, C) net biçimde görünür.',
      action: '5 saniyelik düşünme sayacı çalışır; süre dolduktan sonra C seçeneği vurgulanır.',
      finalState: 'Doğru cevap C ve açıklama kartı belirginleşir.',
      physicalMovement: 'Sıralı odaklanma ve doğru cevaba yaklaşma.',
      educationalMeaning: 'Konunun temel kazanımlarını kontrol etmek.',
    },
    cueBeats: [
      { id: 'c16-1', phrase: 'kendimizi deneyelim', visualAction: 'Soru başlığı görünür.', animationId: 'quiz-head', learningPurpose: 'Değerlendirmeye geçmek.' },
      { id: 'c16-2', phrase: 'hangisi doğrudur', visualAction: 'Seçenekler vurgulanır.', animationId: 'quiz-options', learningPurpose: 'Seçenekleri okutmak.' },
      { id: 'c16-3', phrase: 'birkaç saniyen var', visualAction: '5 saniyelik düşünme sayacı başlar.', animationId: 'quiz-timer', learningPurpose: 'Düşünme süresi tanımak.' },
      { id: 'c16-4', phrase: 'Doğru cevap C', visualAction: 'C seçeneği vurgulanır.', animationId: 'quiz-answer', learningPurpose: 'Doğru cevabı göstermek.' },
      { id: 'c16-5', phrase: 'oturuş bölümlerinde okunur', visualAction: 'Oturuş bilgisi açıklama kartında vurgulanır.', animationId: 'quiz-exp-1', learningPurpose: 'Namazdaki yerini pekiştirmek.' },
      { id: 'c16-6', phrase: 'kelimeişehadet bulunur', visualAction: 'Kelimeişehadet vurgusu tamamlanır.', animationId: 'quiz-exp-2', learningPurpose: 'Kapanış mesajını pekiştirmek.' },
    ],
    visualLayers: {
      background: 'Açık ve sade',
      primaryVisual: 'Soru ve 3 seçenek kartı',
      secondaryVisual: 'Doğru cevap açıklaması',
      cameraBehavior: 'zoom-in',
    },
    typography: {
      headline: 'Kendini Dene!',
      labels: ['Doğru cevap: C'],
      estimatedWordCount: 18,
    },
    motionDesign: {
      primaryAnimation: 'Soru, düşünme sayacı ve doğru cevap vurgusu',
      supportingAnimations: ['Açıklama bandı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 27,
    },
    soundDesign: {
      sfx: ['tick', 'victory'],
      ambientMusic: false,
      notes: 'Düşünme süresinde sessizlik korunur.',
    },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Cevap yalnızca 5 saniyelik düşünme süresi bittikten sonra açılır.'],
  },
];

function mapPhase(index: number, archetype: SceneArchetype): PreviewSceneDefinition['phase'] {
  if (index === 0) return 'merak-uyandirma';
  if (index === 13) return 'konu-ozeti';
  if (index >= 14) return 'degerlendirme';
  if (archetype === 'before-after') return 'karsilastirma';
  return 'konu-anlatimi';
}

function mapTransition(t: string): PreviewSceneDefinition['transition'] {
  switch (t) {
    case 'zoom-through':
    case 'layered-slide':
    case 'masked-reveal':
    case 'camera-pan':
    case 'scale-morph':
    case 'wipe-up':
    case 'slide-left':
    case 'iris-reveal':
    case 'fade':
    case 'crossfade':
      return t;
    case 'match-cut':
      return 'slide-left';
    default:
      return 'slide-left';
  }
}

export const birDuaOgreniyorumTahiyyatDuasiProject: PreviewLessonProject = {
  id: 'preview-bir-dua-ogreniyorum-tahiyyat-duasi',
  slug: TAHIYYAT_DUASI_SLUG,
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Namaz',
  topicTitle: 'Bir Dua Öğreniyorum: Tahiyyat Duası',
  sourceRoute: TAHIYYAT_DUASI_TOPIC_ROUTE,
  outcomes: [
    'DKAB.5.2.4 — Tahiyyat duasının okunuşunu ve anlamını öğrenerek namazın oturuş bölümlerindeki yerini ve günlük hayata katkısını kavrar.',
  ],
  scenes: TAHIYYAT_DUASI_PLANS.map((plan, index) => ({
    id: plan.sceneId,
    order: index + 1,
    title: plan.title,
    subtitle: plan.learningObjective,
    learningObjective: plan.learningObjective,
    curriculumOutcome: 'DKAB.5.2.4',
    phase: mapPhase(index, plan.archetype),
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition: mapTransition(plan.transitionToNextScene),
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-bg`, label: plan.visualLayers.background, role: 'background' },
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
      ...(plan.visualLayers.secondaryVisual
        ? [{ id: `${plan.sceneId}-sec`, label: plan.visualLayers.secondaryVisual, role: 'supporting' as const }]
        : []),
    ],
    animations: plan.cueBeats.map((cb, cbIdx) => ({
      id: cb.animationId,
      target: plan.visualLayers.primaryVisual,
      type: 'reveal',
      startRatio: Number((cbIdx / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      endRatio: Number(((cbIdx + 1) / Math.max(1, plan.cueBeats.length)).toFixed(2)),
      description: cb.visualAction,
    })),
    onScreenTexts: [
      ...(plan.typography.headline ? [plan.typography.headline] : []),
      ...plan.typography.labels,
    ],
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments.map((s) => ({
      text: s.text,
      ...(s.pauseAfterSec ? { pauseAfterSec: s.pauseAfterSec } : {}),
    })),
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel: `Sahne ${String(index + 1).padStart(2, '0')}`,
  })),
  chapters: [
    {
      id: 'ch-1-tanima',
      title: 'Tahiyyat Nedir ve Nerede Okunur?',
      subtitle: 'Namazdaki yeri, anlamı ve önemi',
      sceneIds: [
        'tahiyyat-01-opening',
        'tahiyyat-02-prayer-position',
        'tahiyyat-03-meaning',
        'tahiyyat-04-spiritual-importance',
        'tahiyyat-05-teaching',
        'tahiyyat-06-salih-servants',
      ],
    },
    {
      id: 'ch-2-okunus-ve-anlam',
      title: 'Arapça Okunuşu ve Türkçe Anlamı',
      subtitle: 'Dört bölüm, meal ve kelimeişehadet',
      sceneIds: [
        'tahiyyat-07-arabic-recitation',
        'tahiyyat-08-complete-arabic',
        'tahiyyat-09-first-meaning',
        'tahiyyat-10-prophet-salutation',
        'tahiyyat-11-good-servants-meaning',
        'tahiyyat-12-testimony',
      ],
    },
    {
      id: 'ch-3-pekiştirme',
      title: 'Karşılaştırma, Özet ve Değerlendirme',
      subtitle: 'Övgüden şahitliğe, hayatla bağ ve kontrol sorusu',
      sceneIds: [
        'tahiyyat-13-comparison',
        'tahiyyat-14-summary',
        'tahiyyat-15-reflection',
        'tahiyyat-16-final-check',
      ],
    },
  ],
};
