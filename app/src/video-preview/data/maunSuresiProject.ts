import type { PreviewLessonProject, PreviewSceneDefinition } from '../types';

export const MAUN_SURESI_SLUG = 'bir-sure-taniyorum-maun-suresi-ve-anlami';

export const MAUN_SURESI_TOPIC_ROUTE =
  '/8-sinif/din-kulturu-ve-ahlak-bilgisi/zekat-ve-sadaka/bir-sure-taniyorum-maun-suresi-ve-anlami';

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

export const MAUN_SURESI_PLANS: SceneVisualPlan[] = [
  {
    sceneId: 'scene-01-kucuk-bir-yardimin-onemi',
    title: 'Küçük Bir Yardımın Önemi',
    learningObjective: 'Günlük hayatta yapılan küçük yardımların önemini fark etmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Bir an düşün. Sınıfta sıra arkadaşının küçük bir ihtiyacı var. Senden yalnızca kalemini veya silgini paylaşmanı istiyor. Bu yardım sana çok küçük görünebilir. Peki böyle küçük iyiliklerin toplum hayatında ne kadar büyük bir anlamı olabilir? İşte Maun Suresi, yalnızca büyük yardımları değil, günlük hayattaki küçük iyilikleri de önemsememiz gerektiğini hatırlatır.',
    narrationSegments: [
      {
        id: 's01-1',
        text: 'Bir an düşün. Sınıfta sıra arkadaşının küçük bir ihtiyacı var. Senden yalnızca kalemini veya silgini paylaşmanı istiyor.',
      },
      {
        id: 's01-2',
        text: 'Bu yardım sana çok küçük görünebilir. Peki böyle küçük iyiliklerin toplum hayatında ne kadar büyük bir anlamı olabilir?',
        pauseAfterSec: 2,
      },
      {
        id: 's01-3',
        text: 'İşte Maun Suresi, yalnızca büyük yardımları değil, günlük hayattaki küçük iyilikleri de önemsememiz gerektiğini hatırlatır.',
      },
    ],
    visualTransformation: {
      initialState:
        'Sınıf içi paylaşım sahnesi: sıra arkadaşı ve kalem-silgi fotoğrafı; üstte "Küçük bir yardım neden önemlidir?" sorusu görünür.',
      action:
        'Kalem ve silgi paylaşımı vurgulanır, ardından paylaşım hattı öğrenciden arkadaşına ilerler.',
      finalState:
        'İki arkadaş dayanışma içinde birlikte kadrajlanır ve Maun Suresi konu bandı belirir.',
      physicalMovement: 'Paylaşım hattının sıradan arkadaşa ilerlemesi ve kalem-silgi görselinin öne çıkması.',
      educationalMeaning: 'Günlük hayattaki küçük yardımların toplumsal bağları güçlendirdiğini somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c01-1',
        phrase: 'sıra arkadaşının küçük bir ihtiyacı var.',
        visualAction: 'Sıra arkadaşı kartı vurgulanır ve kalem-silgi görseli öne çıkar.',
        animationId: 'a01-1',
        learningPurpose: 'Günlük ihtiyaç durumunu somutlaştırmak.',
      },
      {
        id: 'c01-2',
        phrase: 'kalemini veya silgini paylaşmanı istiyor.',
        visualAction: 'Paylaşım hattı sıradan arkadaşına doğru ilerler.',
        animationId: 'a01-2',
        learningPurpose: 'Paylaşım eylemini hareketle göstermek.',
      },
      {
        id: 'c01-3',
        phrase: 'küçük iyiliklerin toplum hayatında',
        visualAction: 'Düşünme sayacı görünür ve iki arkadaş birlikte vurgulanır.',
        animationId: 'a01-3',
        learningPurpose: 'Bireysel iyiliğin toplumsal etkisini düşündürmek.',
      },
      {
        id: 'c01-4',
        phrase: 'günlük hayattaki küçük iyilikleri',
        visualAction: 'Paylaşım tamamlanır ve Maun Suresi başlık bandı yerleşir.',
        animationId: 'a01-4',
        learningPurpose: 'Açılış olayını Maun Suresi ile ilişkilendirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema açık krem zemin ve sınıf içi paylaşım düzeni.',
      primaryVisual: 'Sıra arkadaşları ve pencil-eraser.jpg.',
      secondaryVisual: 'Soru bandı ve Maun Suresi başlık etiketi.',
      cameraBehavior: 'Dengeli ve kesintisiz sabit kadraj.',
    },
    typography: {
      headline: 'Küçük bir yardım neden önemlidir?',
      labels: ['Arkadaşlık', 'Paylaşım', 'Maun Suresi'],
      estimatedWordCount: 11,
    },
    motionDesign: {
      primaryAnimation: 'Matkabın iki kapı arasında fiziksel taşınması',
      supportingAnimations: ['Kamera yaklaşımı', 'Düşünme sayacı', 'Başlık bandı yerleşimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 26,
    },
    soundDesign: {
      sfx: ['soft-whoosh', 'soft-pop'],
      ambientMusic: true,
      notes: 'Sakin açılış atmosferi ve düşünme anında konuşmayı bastırmayan arka plan.',
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yüksek kontrastlı açık tema, 18px+ okunabilir etiketler.'],
  },
  {
    sceneId: 'scene-02-maun-suresi-ile-tanisalim',
    title: 'Maun Suresi ile Tanışalım',
    learningObjective: "Maun Suresi'nin Kur'an-ı Kerim'deki yerini tanımak.",
    archetype: 'macro-focus',
    narrationScript:
      "Şimdi Kur'an-ı Kerim'in surelerinden biri olan Maun Suresi'ni tanıyalım. Bu sure, yardımlaşma, merhamet ve samimi kulluk konusunda önemli mesajlar verir.",
    narrationSegments: [
      {
        id: 's02-1',
        text: "Şimdi Kur'an-ı Kerim'in surelerinden biri olan Maun Suresi'ni tanıyalım.",
      },
      {
        id: 's02-2',
        text: 'Bu sure, yardımlaşma, merhamet ve samimi kulluk konusunda önemli mesajlar verir.',
      },
    ],
    visualTransformation: {
      initialState: 'Açık Mushaf fotoğrafı tam net ve opak biçimde sol/merkezde yer alır.',
      action:
        'Kamera Mushaf sayfasına yaklaşır; sayfa dokusu belirginleşir ve sağda Yardımlaşma, Merhamet, Samimi Kulluk odakları sırayla yerleşir.',
      finalState: 'Maun Suresi başlığı ve üç temel tema dengeli biçimde görünür.',
      physicalMovement: 'Mushaf fotoğrafına makro yakınlaşma ve sağdaki vurgu kartlarının sırayla yerleşmesi.',
      educationalMeaning: "Surenin Kur'an-ı Kerim'deki yerini ve ana mesaj eksenini tanıtır.",
    },
    cueBeats: [
      {
        id: 'c02-1',
        phrase: "Maun Suresi'ni tanıyalım.",
        visualAction: 'Mushaf sayfasına yumuşak makro yakınlaşma başlar ve başlık yerleşir.',
        animationId: 'a02-1',
        learningPurpose: 'Sureyi Mushaf bağlamında tanıtmak.',
      },
      {
        id: 'c02-2',
        phrase: 'yardımlaşma',
        visualAction: 'Yardımlaşma simgesi ve etiketi belirir.',
        animationId: 'a02-2',
        learningPurpose: 'İlk temel mesajı vurgulamak.',
      },
      {
        id: 'c02-3',
        phrase: 'merhamet',
        visualAction: 'Merhamet / yardım eli simgesi belirir.',
        animationId: 'a02-3',
        learningPurpose: 'İkinci temel mesajı vurgulamak.',
      },
      {
        id: 'c02-4',
        phrase: 'samimi kulluk',
        visualAction: 'Samimi kulluk vurgusu sade tipografiyle yerleşir.',
        animationId: 'a02-4',
        learningPurpose: 'Üçüncü temel mesajı tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema açık krem zemin.',
      primaryVisual: 'Gerçek açık Mushaf fotoğrafı (quran-open-mushaf.jpg).',
      secondaryVisual: 'Maun Suresi başlığı ve 3 mesaj vurgusu.',
      cameraBehavior: 'Mushaf sayfasına kontrollü macro push-in.',
    },
    typography: {
      headline: 'Maun Suresi',
      labels: ['Yardımlaşma', 'Merhamet', 'Samimi Kulluk'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Mushaf sayfasına makro kamera yaklaşması',
      supportingAnimations: ['Üç mesajın sırayla açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Gerçek Mushaf fotoğrafı object-contain ile kesilmeden gösterilir.'],
  },
  {
    sceneId: 'scene-03-surenin-uc-temel-ozelligi',
    title: 'Surenin Üç Temel Özelliği',
    learningObjective: 'Surenin 107. sure, 7 ayet ve Mekki oluşunu öğrenmek.',
    archetype: 'data-visualization',
    narrationScript:
      "Maun Suresi, Kur'an-ı Kerim'in yüz yedinci suresidir. Toplam yedi ayetten oluşur. Ayrıca Mekke döneminde indirilmiştir.",
    narrationSegments: [
      { id: 's03-1', text: "Maun Suresi, Kur'an-ı Kerim'in yüz yedinci suresidir." },
      { id: 's03-2', text: 'Toplam yedi ayetten oluşur.' },
      { id: 's03-3', text: 'Ayrıca Mekke döneminde indirilmiştir.' },
    ],
    visualTransformation: {
      initialState: 'Solda Maun Suresi Arapça sayfa fotoğrafı, sağda üç bilgi sırası hazır bekler.',
      action:
        'Seslendirmeyle birlikte 107 sayısı büyüyerek yerleşir, ardından 7 ayet noktası sırayla yanar ve son olarak Mekke konum işareti belirir.',
      finalState: '107. Sure • 7 Ayet • Mekke Dönemi verileri görsel olarak tamamlanır.',
      physicalMovement: '107 sayısının ölçeklenmesi, 7 noktanın tek tek dolması ve konum işaretinin belirmesi.',
      educationalMeaning: 'Surenin kimlik bilgilerini sayısal ve mekânsal olarak somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c03-1',
        phrase: 'yüz yedinci suresidir.',
        visualAction: '107 sayısı büyüyerek ilk veri sırasına yerleşir.',
        animationId: 'a03-1',
        learningPurpose: 'Surenin sıra numarasını öğretmek.',
      },
      {
        id: 'c03-2',
        phrase: 'yedi ayetten oluşur.',
        visualAction: '7 küçük işaret noktası sırayla yanarak tamamlanır.',
        animationId: 'a03-2',
        learningPurpose: 'Ayet sayısını sayılabilir biçimde göstermek.',
      },
      {
        id: 'c03-3',
        phrase: 'Mekke döneminde indirilmiştir.',
        visualAction: 'Mekke konum simgesi ve etiketi belirir.',
        animationId: 'a03-3',
        learningPurpose: 'Nüzul dönemini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Maun Suresi Arapça sayfası (surah-maun-arabic.jpg) ve sağda 3 veri satırı.',
      secondaryVisual: '7 ayet göstergesi ve Mekke konum rozeti.',
      cameraBehavior: 'Sabit dengeli veri sunumu ve Mushaf üzerinde hafif odak.',
    },
    typography: {
      headline: 'Surenin Kimliği',
      labels: ['107. Sure', '7 Ayet', 'Mekke Dönemi'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: '7 ayet noktasının sırayla dolması ve 107 sayısının büyümesi',
      supportingAnimations: ['Mekke konum rozetinin belirmesi'],
      easing: 'easeOutBack',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Üç bilgi aynı anda değil seslendirme sırasıyla açılır.'],
  },
  {
    sceneId: 'scene-04-maun-ismi-nereden-geliyor',
    title: 'Maun İsmi Nereden Geliyor?',
    learningObjective: 'Surenin adının son ayette geçen Maun kelimesinden geldiğini anlamak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Sure, adını son ayetinde geçen Maun kelimesinden alır. Bu kelime, yardım anlamını taşır. Böylece surenin temel mesajlarından biri olan yardımlaşma daha adından itibaren dikkatimize sunulur.',
    narrationSegments: [
      { id: 's04-1', text: 'Sure, adını son ayetinde geçen Maun kelimesinden alır.' },
      { id: 's04-2', text: 'Bu kelime, yardım anlamını taşır.' },
      {
        id: 's04-3',
        text: 'Böylece surenin temel mesajlarından biri olan yardımlaşma daha adından itibaren dikkatimize sunulur.',
      },
    ],
    visualTransformation: {
      initialState: 'Kur’an hat sanatı zemini yanında doğru Arapça yazılışıyla "الماعون" kelimesi görünür.',
      action:
        'Kamera Arapça kelimeye yaklaşır; altına "Maun" okunuşu açılır, ardından bağlantı çizgisiyle "Yardım" karşılığı belirir.',
      finalState: 'Arapça "الماعون" → "Maun" → "Yardım" dönüşümü netleşir.',
      physicalMovement: 'Yazıya yakınlaşma ve kelimelerin katmanlı olarak aşağı doğru açılması.',
      educationalMeaning: 'Surenin adı ile temel mesajı arasındaki anlam bağını kurar.',
    },
    cueBeats: [
      {
        id: 'c04-1',
        phrase: 'Maun kelimesinden alır.',
        visualAction: 'Arapça الماعون kelimesine yaklaşılır ve Maun etiketi açılır.',
        animationId: 'a04-1',
        learningPurpose: 'Kelimenin kökenini son ayete bağlamak.',
      },
      {
        id: 'c04-2',
        phrase: 'yardım anlamını taşır.',
        visualAction: 'Bağlantı oku çizilir ve Yardım karşılığı belirir.',
        animationId: 'a04-2',
        learningPurpose: 'Kelimenin temel anlamını vermek.',
      },
      {
        id: 'c04-3',
        phrase: 'adından itibaren dikkatimize sunulur.',
        visualAction: 'Son ayet vurgusu ve yardımlaşma rozeti netleşir.',
        animationId: 'a04-3',
        learningPurpose: 'İsim-mesaj bütünlüğünü pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Doğru Arapça الماعون yazısı ve tarihî hat sanatı fotoğrafı (quran-calligraphy.jpg).',
      secondaryVisual: 'Maun ve Yardım anlam katmanları.',
      cameraBehavior: 'Yazıya kontrollü zoom.',
    },
    typography: {
      headline: 'الماعون • Maun',
      labels: ['Son Ayet', 'Maun', 'Yardım'],
      estimatedWordCount: 7,
    },
    motionDesign: {
      primaryAnimation: 'Arapça kelimeden Türkçe anlama katmanlı dönüşüm',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Arapça metin doğru Unicode karakterlerle (الْمَاعُونَ) yazılmıştır.'],
  },
  {
    sceneId: 'scene-05-maun-kelimesinin-anlami',
    title: 'Maun Kelimesinin Anlamı',
    learningObjective: 'Maun kelimesinin yardım, zekât ve günlük ihtiyaç maddelerini kapsadığını öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      'Maun kelimesi, yardım ve zekât anlamlarına gelir. Ayrıca insanların günlük hayatta birbirleriyle paylaştığı küçük ihtiyaç maddelerini de ifade eder.',
    narrationSegments: [
      { id: 's05-1', text: 'Maun kelimesi, yardım ve zekât anlamlarına gelir.' },
      {
        id: 's05-2',
        text: 'Ayrıca insanların günlük hayatta birbirleriyle paylaştığı küçük ihtiyaç maddelerini de ifade eder.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda "Yardım ve Zekât" kartı tam net görünür; sağda dönüşüm oku ve günlük ihtiyaç maddeleri önizlemesi bulunur.',
      action: 'Dönüşüm oku ilerler; sağdaki kalem-silgi görseli ve günlük ihtiyaçlar etiketi netleşir.',
      finalState: 'Maun kavramının hem büyük yardımları hem günlük ihtiyaçları kapsadığı görülür.',
      physicalMovement: 'Dönüşüm okunun ilerlemesi ve sağdaki görselin netleşip kartların sıralı açılması.',
      educationalMeaning: 'Maun kavramının geniş anlam çerçevesini gösterir.',
    },
    cueBeats: [
      {
        id: 'c05-1',
        phrase: 'yardım ve zekât anlamlarına gelir.',
        visualAction: 'Sol tarafta Yardım ve Zekât kavramları vurgulanır.',
        animationId: 'a05-1',
        learningPurpose: 'Kavramın ilk anlam katmanını öğretmek.',
      },
      {
        id: 'c05-2',
        phrase: 'günlük hayatta birbirleriyle paylaştığı',
        visualAction: 'Ortadaki ok ilerler ve sağdaki günlük ihtiyaç maddeleri fotoğrafı tam netleşir.',
        animationId: 'a05-2',
        learningPurpose: 'Günlük paylaşım boyutunu açmak.',
      },
      {
        id: 'c05-3',
        phrase: 'küçük ihtiyaç maddelerini de ifade eder.',
        visualAction: 'Günlük ihtiyaçlar etiketi yerleşir.',
        animationId: 'a05-3',
        learningPurpose: 'Kavram kapsamını tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Sol kavram paneli (helping-needy.jpg) ve sağda pencil-eraser.jpg.',
      secondaryVisual: 'Dönüşüm oku ve 3 anahtar etiket.',
      cameraBehavior: 'Dengeli yatay karşılaştırma kadrajı.',
    },
    typography: {
      headline: 'Maun Kavramı',
      labels: ['Yardım', 'Zekât', 'Günlük İhtiyaçlar'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Soldan sağa dönüşüm okunun ilerlemesi ve görsel netleşme',
      supportingAnimations: ['Etiketlerin sırayla açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Before-after kuralına uygun soluk önizleme sonrası tam netleşme.'],
  },
  {
    sceneId: 'scene-06-gunluk-hayatta-maun-ornekleri',
    title: 'Günlük Hayatta Maun Örnekleri',
    learningObjective: 'Maun kavramını günlük yaşam örnekleriyle açıklamak.',
    archetype: 'process-flow',
    narrationScript:
      'Sınıfta kalemi veya silgisi eksik olan arkadaşıyla eşyasını paylaşmak, günlük yardımlaşmaya en güzel örnektir. Hasta olduğu için okula gelemeyen arkadaşına ders notlarını veya kitabını vermek de Maun kapsamındadır. Beslenmesini unutan ya da zor durumda kalan bir arkadaşına yardım eli uzatmak da küçük ama çok değerli bir iyiliktir.',
    narrationSegments: [
      {
        id: 's06-1',
        text: 'Sınıfta kalemi veya silgisi eksik olan arkadaşıyla eşyasını paylaşmak, günlük yardımlaşmaya en güzel örnektir.',
      },
      {
        id: 's06-2',
        text: 'Hasta olduğu için okula gelemeyen arkadaşına ders notlarını veya kitabını vermek de Maun kapsamındadır.',
      },
      {
        id: 's06-3',
        text: 'Beslenmesini unutan ya da zor durumda kalan bir arkadaşına yardım eli uzatmak da küçük ama çok değerli bir iyiliktir.',
      },
    ],
    visualTransformation: {
      initialState: 'İlk adım olarak sınıfta kalem ve silgi paylaşımı sahnesi aktif ve görünürdür.',
      action:
        'Akış hattı ilerledikçe birinci örnekten ikinciye (ders notu ve kitap paylaşımı), ardından üçüncüye (zorda kalan arkadaşa destek) geçiş yapılır.',
      finalState: 'Öğrencinin okul hayatından üç günlük yardımlaşma örneği akış çizgisi üzerinde tamamlanır.',
      physicalMovement: 'Her örnekte paylaşım bandının ilerlemesi ve görsel kartların sırayla açılması.',
      educationalMeaning: 'Soyut kavramı öğrencinin kendi okul ve arkadaşlık hayatından somut örneklerle pekiştirir.',
    },
    cueBeats: [
      {
        id: 'c06-1',
        phrase: 'kalemi veya silgisi eksik',
        visualAction: 'Birinci istasyonda kalem ve silgi paylaşımı vurgulanır.',
        animationId: 'a06-1',
        learningPurpose: 'İlk öğrenci örneğini göstermek.',
      },
      {
        id: 'c06-2',
        phrase: 'ders notlarını veya kitabını',
        visualAction: 'Akış çizgisi 2. adıma ilerler ve ders notu/kitap paylaşımı açılır.',
        animationId: 'a06-2',
        learningPurpose: 'İkinci öğrenci örneğini göstermek.',
      },
      {
        id: 'c06-3',
        phrase: 'zor durumda kalan bir arkadaşına',
        visualAction: 'Akış çizgisi 3. adıma ilerler ve arkadaşa destek kartı açılır.',
        animationId: 'a06-3',
        learningPurpose: 'Üçüncü öğrenci örneğini göstermek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Üç adımlı yatay süreç akışı ve pencil-eraser.jpg / notebook-pen.jpg / students-helping.jpg görselleri.',
      secondaryVisual: 'Sırayla açılan öğrenci yardımlaşma kartları ve paylaşım göstergesi.',
      cameraBehavior: 'Aktif adıma hafif odak kayması.',
    },
    typography: {
      headline: 'Günlük Hayatta Maun',
      labels: ['Kalem ve Silgi', 'Ders Notu ve Kitap', 'Arkadaşa Destek'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Süreç akış çizgisinin adım adım ilerlemesi ve nesne hareketleri',
      supportingAnimations: ['Adım kartlarının sırayla açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: {
      sfx: ['soft-pop', 'tick'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Üç örnek sırayla açılır, aynı anda ekrana yığılmaz.'],
  },
  {
    sceneId: 'scene-07-surenin-temel-konusu',
    title: 'Surenin Temel Konusu',
    learningObjective:
      'Surenin ahiret bilincinden uzaklaşan ve ibadetlerinde samimi olmayan insanları eleştirdiğini anlamak.',
    archetype: 'timeline-map',
    narrationScript:
      "Maun Suresi'nin temel konusu, ahiret gününü yalanlayan insanların davranışları ve ibadetlerinde gösteriş yapan kimselerin durumudur. Sure, insanın yalnızca ibadetlerine değil, diğer insanlara karşı davranışlarına da dikkat etmesi gerektiğini hatırlatır.",
    narrationSegments: [
      {
        id: 's07-1',
        text: "Maun Suresi'nin temel konusu, ahiret gününü yalanlayan insanların davranışları ve ibadetlerinde gösteriş yapan kimselerin durumudur.",
      },
      {
        id: 's07-2',
        text: 'Sure, insanın yalnızca ibadetlerine değil, diğer insanlara karşı davranışlarına da dikkat etmesi gerektiğini hatırlatır.',
      },
    ],
    visualTransformation: {
      initialState: 'İlk alanda ahiret bilincini temsil eden sade zaman çizgisi görünür.',
      action:
        'Zaman çizgisi ilerler; ardından ikinci alanda gösteriş ve samimiyet karşıtlığı açılır ve insanlara karşı davranış vurgusu bağlanır.',
      finalState: 'Surenin iki temel ekseni yan yana çakışmadan netleşir.',
      physicalMovement: 'Zaman çizgisi işaretçisinin ilerlemesi ve ikinci alanın açılması.',
      educationalMeaning: 'Surenin ana yapısını iki temiz başlık altında kavratır.',
    },
    cueBeats: [
      {
        id: 'c07-1',
        phrase: 'ahiret gününü yalanlayan',
        visualAction: 'Birinci alanda ahiret bilinci zaman çizgisi ilerler.',
        animationId: 'a07-1',
        learningPurpose: 'İlk eleştiri eksenini göstermek.',
      },
      {
        id: 'c07-2',
        phrase: 'ibadetlerinde gösteriş yapan',
        visualAction: 'İkinci alanda gösteriş ve samimiyet karşıtlığı açılır.',
        animationId: 'a07-2',
        learningPurpose: 'İkinci eleştiri eksenini göstermek.',
      },
      {
        id: 'c07-3',
        phrase: 'diğer insanlara karşı davranışlarına',
        visualAction: 'İki alanı birleştiren toplumsal sorumluluk bağı belirir.',
        animationId: 'a07-3',
        learningPurpose: 'İbadet ve ahlak bütünlüğünü vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Üst üste binmeyen iki ayrı görsel panel: Ahiret Bilinci ve İbadette Samimiyet.',
      secondaryVisual: 'Bağlantı köprüsü.',
      cameraBehavior: 'Dengeli yatay kadraj.',
    },
    typography: {
      headline: 'Surenin Temel Konusu',
      labels: ['Ahiret Bilinci', 'Gösteriş vs. Samimiyet', 'İnsanlara Davranış'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizgisi ilerlemesi ve ikinci eksenin açılması',
      supportingAnimations: ['Bağlantı köprüsü çizimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İki alan ayrı sütunlarda tutulur, çakışma yapmaz.'],
  },
  {
    sceneId: 'scene-08-ahiret-gununu-yalanlamak',
    title: 'Ahiret Gününü Yalanlamak',
    learningObjective: 'Ahiret gününü yalanlamanın eleştirilen davranışlardan biri olduğunu öğrenmek.',
    archetype: 'macro-focus',
    narrationScript:
      'Surede eleştirilen ilk davranışlardan biri, hesap ve ceza gününü yalanlamaktır. Ahiret bilinci, insanın davranışlarından sorumlu olduğunu hatırlamasını sağlar.',
    narrationSegments: [
      {
        id: 's08-1',
        text: 'Surede eleştirilen ilk davranışlardan biri, hesap ve ceza gününü yalanlamaktır.',
      },
      {
        id: 's08-2',
        text: 'Ahiret bilinci, insanın davranışlarından sorumlu olduğunu hatırlamasını sağlar.',
      },
    ],
    visualTransformation: {
      initialState: 'Dünya hayatı ve Hesap Günü kavramlarını gösteren sade sembolik zaman çizgisi görünür.',
      action:
        'Zaman çizgisi ileri hareket eder; Hesap Günü vurgulanır ve ahiret bilincinden uzaklaşmayı simgeleyen kopuş işareti belirir, ardından sorumluluk bilinci öne çıkar.',
      finalState: 'Sorumluluk bilinci ve ahiret farkındalığı netleşir.',
      physicalMovement: 'Zaman çizgisi üzerinde ilerleyen işaretçi ve kopuş-yeniden bağlanma vurgusu.',
      educationalMeaning: 'Dini hassasiyetlere uygun biçimde hesap bilincini sembolize eder.',
    },
    cueBeats: [
      {
        id: 'c08-1',
        phrase: 'hesap ve ceza gününü yalanlamaktır.',
        visualAction: 'Zaman çizgisi Hesap Günü noktasına ilerler ve kopuş vurgusu görünür.',
        animationId: 'a08-1',
        learningPurpose: 'Eleştirilen tutumu sembolik olarak göstermek.',
      },
      {
        id: 'c08-2',
        phrase: 'Ahiret bilinci',
        visualAction: 'Odak sorumluluk halkasına yaklaşır.',
        animationId: 'a08-2',
        learningPurpose: 'Ahiret bilincinin rolünü açmak.',
      },
      {
        id: 'c08-3',
        phrase: 'davranışlarından sorumlu olduğunu',
        visualAction: 'Sorumluluk bağlantısı güçlenerek sabitlenir.',
        animationId: 'a08-3',
        learningPurpose: 'Sorumluluk fikrini pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Sembolik Dünya Hayatı → Hesap Günü zaman çizgisi.',
      secondaryVisual: 'Sorumluluk bilinci vurgusu.',
      cameraBehavior: 'Çizgi sonuna doğru kontrollü makro yaklaşma.',
    },
    typography: {
      headline: 'Ahiret ve Sorumluluk Bilinci',
      labels: ['Dünya Hayatı', 'Hesap Günü', 'Sorumluluk'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Zaman çizgisi ilerlemesi ve makro odak kayması',
      supportingAnimations: ['Sorumluluk bağlantısının çizilmesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 15,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Gerçek dışı veya hassas tasvir içermez, tamamen tipografik/semboliktir.'],
  },
  {
    sceneId: 'scene-09-yetimi-itip-kakmak',
    title: 'Yetimi İtip Kakmak',
    learningObjective: 'Yetimlere kötü davranmanın eleştirildiğini öğrenmek.',
    archetype: 'before-after',
    narrationScript:
      'Maun Suresi, yetimi itip kakan insanları eleştirir. Çünkü yetimlerin korunması, ihtiyaçlarının gözetilmesi ve onlara şefkatle yaklaşılması önemli bir ahlaki sorumluluktur.',
    narrationSegments: [
      { id: 's09-1', text: 'Maun Suresi, yetimi itip kakan insanları eleştirir.' },
      {
        id: 's09-2',
        text: 'Çünkü yetimlerin korunması, ihtiyaçlarının gözetilmesi ve onlara şefkatle yaklaşılması önemli bir ahlaki sorumluluktur.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda mesafe/dışlama durumunu temsil eden sembolik kart, sağda saygılı destek fotoğrafı önizlemesi yer alır.',
      action: 'Koruma ve şefkat eli uzanır; sağdaki gerçek dayanışma fotoğrafı (orphan-support.jpg) tam netleşir.',
      finalState: 'Yetimlerin korunması ve şefkatle gözetilmesi ahlaki sorumluluk olarak öne çıkar.',
      physicalMovement: 'Mesafeden şefkat ve koruma halkasına geçiş.',
      educationalMeaning: 'Yetimi gözetmenin toplumsal ve ahlaki değerini saygılı bir dille öğretir.',
    },
    cueBeats: [
      {
        id: 'c09-1',
        phrase: 'yetimi itip kakan insanları eleştirir.',
        visualAction: 'Sol tarafta dışlayıcı tutumun eleştirildiği kart vurgulanır.',
        animationId: 'a09-1',
        learningPurpose: 'Eleştirilen davranışı tanımlamak.',
      },
      {
        id: 'c09-2',
        phrase: 'yetimlerin korunması, ihtiyaçlarının gözetilmesi',
        visualAction: 'Dönüşüm oku ilerler ve sağdaki destek fotoğrafı netleşir.',
        animationId: 'a09-2',
        learningPurpose: 'Olumlu sorumluluğu göstermek.',
      },
      {
        id: 'c09-3',
        phrase: 'şefkatle yaklaşılması',
        visualAction: 'Şefkat ve koruma rozeti yerleşir.',
        animationId: 'a09-3',
        learningPurpose: 'Ahlaki sorumluluğu pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Sol karşılaştırma kartı ve sağda orphan-support.jpg gerçek fotoğrafı.',
      secondaryVisual: 'Koruma ve şefkat göstergesi.',
      cameraBehavior: 'Çocuğun yüzünü istismar etmeyen geniş ve saygılı kadraj.',
    },
    typography: {
      headline: 'Yetimi Gözetmek',
      labels: ['Dışlama (Eleştirilen)', 'Koruma ve Şefkat', 'Ahlaki Sorumluluk'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Before-after dönüşüm oku ve fotoğraf netleşmesi',
      supportingAnimations: ['Sorumluluk rozetinin açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Saygılı ve eğitici görsel dil kullanılmıştır.'],
  },
  {
    sceneId: 'scene-10-yoksulu-doyurmayi-tesvik-etmemek',
    title: 'Yoksulu Doyurmayı Teşvik Etmemek',
    learningObjective:
      'Yoksullara yardım etmemenin ve başkalarını yardıma teşvik etmemenin eleştirildiğini öğrenmek.',
    archetype: 'interface-simulation',
    narrationScript:
      'Surede eleştirilen bir diğer davranış, yoksulu doyurmamak ve başkalarını da onu doyurmaya teşvik etmemektir. İyilik yalnızca kendimizin yardım etmesiyle sınırlı değildir. Başkalarını da yardımlaşmaya özendirmek önemlidir.',
    narrationSegments: [
      {
        id: 's10-1',
        text: 'Surede eleştirilen bir diğer davranış, yoksulu doyurmamak ve başkalarını da onu doyurmaya teşvik etmemektir.',
      },
      {
        id: 's10-2',
        text: 'İyilik yalnızca kendimizin yardım etmesiyle sınırlı değildir. Başkalarını da yardımlaşmaya özendirmek önemlidir.',
      },
    ],
    visualTransformation: {
      initialState: 'Gıda paylaşımını gösteren food-sharing.jpg fotoğrafı ve yardım paketi hazırlama alanı görünür.',
      action:
        'Gıda paketi hazırlanıp ihtiyaç sahibine doğru ilerler; ardından ikinci halka olan "Başkalarını Teşvik Etme" eylemi açılır.',
      finalState: 'Bireysel yardım + başkalarını özendirme ikili dayanışma döngüsü tamamlanır.',
      physicalMovement: 'Gıda paketinin paylaşım hattında ilerlemesi ve ikinci teşvik halkasının genişlemesi.',
      educationalMeaning: 'Yardımlaşmanın bireysel kalmayıp topluma yayılması gerektiğini öğretir.',
    },
    cueBeats: [
      {
        id: 'c10-1',
        phrase: 'yoksulu doyurmamak',
        visualAction: 'Gıda paketi hazırlık göstergesi ve food-sharing.jpg odaklanır.',
        animationId: 'a10-1',
        learningPurpose: 'Yoksulu gözetme sorumluluğunu tanıtmak.',
      },
      {
        id: 'c10-2',
        phrase: 'doyurmaya teşvik etmemektir.',
        visualAction: 'Paylaşım paketi hareket ederek ihtiyaç sahibine ulaşır.',
        animationId: 'a10-2',
        learningPurpose: 'Paylaşım eylemini göstermek.',
      },
      {
        id: 'c10-3',
        phrase: 'Başkalarını da yardımlaşmaya özendirmek',
        visualAction: 'İkinci halka: Çevreyi teşvik etme dalgası ve helping-needy.jpg kartı açılır.',
        animationId: 'a10-3',
        learningPurpose: 'Teşvik boyutunu vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'food-sharing.jpg ve helping-needy.jpg ile gıda paylaşım simülasyonu.',
      secondaryVisual: 'Teşvik dalgası göstergesi.',
      cameraBehavior: 'Dengeli odak kayması.',
    },
    typography: {
      headline: 'Paylaşmak ve Teşvik Etmek',
      labels: ['Yoksulu Doyurmak', 'Yardıma Özendirmek'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Gıda paketinin paylaşım hattında ilerlemesi',
      supportingAnimations: ['Teşvik halkasının açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['soft-pop', 'tick'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Fotoğraflar min-h-0 overflow-hidden ile kesilmeden sığdırılır.'],
  },
  {
    sceneId: 'scene-11-kucuk-yardimlari-engellemek',
    title: 'Küçük Yardımları Engellemek',
    learningObjective: 'Küçük yardımların dahi engellenmemesi gerektiğini kavramak.',
    archetype: 'spatial-transformation',
    narrationScript:
      'Maun Suresi, insanların birbirine yaptığı küçük yardımlara bile engel olan davranışları eleştirir. Bir eşyanın ödünç verilmesi veya küçük bir ihtiyacın karşılanması önemsiz değildir. Çünkü toplumsal dayanışma, çoğu zaman bu küçük iyiliklerle güçlenir.',
    narrationSegments: [
      {
        id: 's11-1',
        text: 'Maun Suresi, insanların birbirine yaptığı küçük yardımlara bile engel olan davranışları eleştirir.',
      },
      {
        id: 's11-2',
        text: 'Bir eşyanın ödünç verilmesi veya küçük bir ihtiyacın karşılanması önemsiz değildir.',
      },
      {
        id: 's11-3',
        text: 'Çünkü toplumsal dayanışma, çoğu zaman bu küçük iyiliklerle güçlenir.',
      },
    ],
    visualTransformation: {
      initialState: 'İki komşu arasında paylaşılmak istenen ev eşyası hareket hâlindedir.',
      action:
        'Araya engelleyici bir bariyer girer; ardından bariyer kaldırılır ve eşya yeniden komşuya ulaşıp dayanışma fotoğrafı netleşir.',
      finalState: 'Engelsiz paylaşım ve güçlenen toplumsal dayanışma görünür.',
      physicalMovement: 'Eşyanın ilerlemesi, engel bariyerinin inip kalkması ve paylaşımın tamamlanması.',
      educationalMeaning: 'Küçük iyiliklere engel olmamanın toplumsal güveni nasıl beslediğini gösterir.',
    },
    cueBeats: [
      {
        id: 'c11-1',
        phrase: 'küçük yardımlara bile engel olan',
        visualAction: 'Paylaşım hattında engel bariyeri belirir ve hareket duraksar.',
        animationId: 'a11-1',
        learningPurpose: 'Engelleme tutumunu somutlaştırmak.',
      },
      {
        id: 'c11-2',
        phrase: 'ödünç verilmesi',
        visualAction: 'Engel kalkar ve ev eşyası tekrar komşuya doğru hareket eder.',
        animationId: 'a11-2',
        learningPurpose: 'Engelin aşılmasını göstermek.',
      },
      {
        id: 'c11-3',
        phrase: 'küçük iyiliklerle güçlenir.',
        visualAction: 'students-helping.jpg eşliğinde dayanışma bağı tamamlanır.',
        animationId: 'a11-3',
        learningPurpose: 'Dayanışma sonucunu pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Paylaşım hattı, geçici engel bariyeri ve students-helping.jpg.',
      secondaryVisual: 'Dayanışma göstergesi.',
      cameraBehavior: 'Paylaşım merkezine sabit dengeli kadraj.',
    },
    typography: {
      headline: 'Küçük İyiliklere Engel Olmamak',
      labels: ['Engel (Eleştirilen)', 'Ödünç Verme', 'Güçlenen Dayanışma'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Eşya hareketi ve engel bariyerinin açılıp kapanması',
      supportingAnimations: ['Dayanışma kartının açılması'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 19,
    },
    soundDesign: {
      sfx: ['wrong', 'correct'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Engel ve çözüm hareketi net kontrastla ayrılır.'],
  },
  {
    sceneId: 'scene-12-riya-nedir',
    title: 'Riya Nedir?',
    learningObjective: 'Riya kavramını açıklamak.',
    archetype: 'before-after',
    narrationScript:
      'Riya, ibadetleri ve güzel davranışları Allah rızası yerine insanların takdirini kazanmak için yapmaktır. Burada önemli olan, davranışın dışarıdan nasıl göründüğünden çok hangi niyetle gerçekleştirildiğidir.',
    narrationSegments: [
      {
        id: 's12-1',
        text: 'Riya, ibadetleri ve güzel davranışları Allah rızası yerine insanların takdirini kazanmak için yapmaktır.',
      },
      {
        id: 's12-2',
        text: 'Burada önemli olan, davranışın dışarıdan nasıl göründüğünden çok hangi niyetle gerçekleştirildiğidir.',
      },
    ],
    visualTransformation: {
      initialState: 'Solda gösteriş odaklı (takdir/alkış bekleyen) yardım kompozisyonu, sağda niyet odaklı sessiz yardım önizlemesi görünür.',
      action: 'Dış görünüş ve niyet ayrımı çizilir; sağdaki samimi yardım ve food-sharing.jpg netleşir.',
      finalState: 'Riyanın dış görünüş değil niyetle ilgili olduğu vurgulanır.',
      physicalMovement: 'Dışsal takdir vurgusundan içsel niyet vurgusuna geçiş.',
      educationalMeaning: 'Riya kavramını yargılamadan, niyet ekseninde açıklar.',
    },
    cueBeats: [
      {
        id: 'c12-1',
        phrase: 'insanların takdirini kazanmak için',
        visualAction: 'Sol tarafta gösteriş ve takdir beklentisi vurgulanır.',
        animationId: 'a12-1',
        learningPurpose: 'Riyanın tanımını vermek.',
      },
      {
        id: 'c12-2',
        phrase: 'dışarıdan nasıl göründüğünden çok',
        visualAction: 'Karşılaştırma oku niyet merceğine ilerler.',
        animationId: 'a12-2',
        learningPurpose: 'Dış görünüş ile niyeti ayırmak.',
      },
      {
        id: 'c12-3',
        phrase: 'hangi niyetle gerçekleştirildiğidir.',
        visualAction: 'Sağdaki niyet odaklı yardım paneli tam netleşir.',
        animationId: 'a12-3',
        learningPurpose: 'Niyetin belirleyici olduğunu kavratmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'İki sütunlu karşılaştırma ve food-sharing.jpg.',
      secondaryVisual: 'Niyet vurgusu.',
      cameraBehavior: 'Dengeli karşılaştırma kadrajı.',
    },
    typography: {
      headline: 'Riya Nedir?',
      labels: ['Gösteriş ve Takdir', 'Belirleyici Olan: Niyet'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Karşılaştırma okunun niyet merceğine ilerlemesi',
      supportingAnimations: ['Sağ panelin netleşmesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Yargılayıcı olmayan ölçülü görsel dil.'],
  },
  {
    sceneId: 'scene-13-ibadetlerde-gosteris',
    title: 'İbadetlerde Gösteriş',
    learningObjective: 'İbadetlerin gösteriş amacıyla yapılmasının riya olduğunu kavramak.',
    archetype: 'process-flow',
    narrationScript:
      'Surede namazlarını ciddiye almayan ve ibadetlerini insanlara gösteriş yapmak amacıyla gerçekleştiren kimseler de kınanır. İbadetin değeri yalnızca dış görünüşüyle değil, samimiyet ve sorumluluk bilinciyle de ilgilidir.',
    narrationSegments: [
      {
        id: 's13-1',
        text: 'Surede namazlarını ciddiye almayan ve ibadetlerini insanlara gösteriş yapmak amacıyla gerçekleştiren kimseler de kınanır.',
      },
      {
        id: 's13-2',
        text: 'İbadetin değeri yalnızca dış görünüşüyle değil, samimiyet ve sorumluluk bilinciyle de ilgilidir.',
      },
    ],
    visualTransformation: {
      initialState: 'Sade bir mimari ibadet ortamı düzeni ve dikkat çekmeye yönelik sembolik halkalar görünür.',
      action:
        'Dış dikkat vurguları geri çekilir; odak merkezdeki "Samimiyet ve Sorumluluk Bilinci" akışına geçer.',
      finalState: 'İbadette özün samimiyet olduğu netleşir.',
      physicalMovement: 'Gösteriş halkalarının geri çekilmesi ve samimiyet ekseninin öne çıkması.',
      educationalMeaning: 'Kutsal tasvir kullanmadan ibadette samimiyet ilkesini öğretir.',
    },
    cueBeats: [
      {
        id: 'c13-1',
        phrase: 'gösteriş yapmak amacıyla',
        visualAction: 'Gösterişi temsil eden dışsal dikkat halkaları görünür.',
        animationId: 'a13-1',
        learningPurpose: 'Gösteriş tutumunu göstermek.',
      },
      {
        id: 'c13-2',
        phrase: 'yalnızca dış görünüşüyle değil',
        visualAction: 'Dışsal halkalar geri çekilip sönümlenir.',
        animationId: 'a13-2',
        learningPurpose: 'Dış görünüşün tek başına yetmediğini göstermek.',
      },
      {
        id: 'c13-3',
        phrase: 'samimiyet ve sorumluluk bilinciyle',
        visualAction: 'Merkezdeki samimiyet ve sorumluluk bilinci kartı öne çıkar.',
        animationId: 'a13-3',
        learningPurpose: 'İbadetin özünü vurgulamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Sade geometrik mimari kemer çerçevesi ve akış adımları.',
      secondaryVisual: 'Geri çekilen dışsal vurgular ve öne çıkan samimiyet ekseni.',
      cameraBehavior: 'Merkeze yumuşak odaklanma.',
    },
    typography: {
      headline: 'İbadette Öz: Samimiyet',
      labels: ['Dış Görünüş', 'Samimiyet', 'Sorumluluk Bilinci'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Dışsal dikkat halkalarının geri çekilip samimiyetin öne çıkması',
      supportingAnimations: ['Akış çizgisinin ilerlemesi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-whoosh'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Kutsal varlık veya peygamber tasviri yoktur.'],
  },
  {
    sceneId: 'scene-14-ihlas-nedir',
    title: 'İhlas Nedir?',
    learningObjective: 'İhlas kavramını doğru anlamak.',
    archetype: 'macro-focus',
    narrationScript:
      "İhlas, ibadet ve davranışlarda yalnızca Allah'ın rızasını gözetmektir. İhlas sahibi insan, yaptığı iyilikleri çıkar sağlamak veya insanların övgüsünü kazanmak için değil, samimiyetle gerçekleştirir.",
    narrationSegments: [
      {
        id: 's14-1',
        text: "İhlas, ibadet ve davranışlarda yalnızca Allah'ın rızasını gözetmektir.",
      },
      {
        id: 's14-2',
        text: 'İhlas sahibi insan, yaptığı iyilikleri çıkar sağlamak veya insanların övgüsünü kazanmak için değil, samimiyetle gerçekleştirir.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde "İhlas" kelimesi ve tarihî hat zemini (quran-calligraphy.jpg) görünür.',
      action:
        'Çevredeki dikkat dağıtıcı çıkar/övgü etiketleri geri çekilir; merkezde "Allah’ın Rızası" ve "Samimiyet" kavramları belirginleşir.',
      finalState: 'Sakin, sade ve net bir İhlas kompozisyonu oluşur.',
      physicalMovement: 'Dikkat dağıtıcı öğelerin dışa doğru çekilmesi ve merkeze makro odaklanma.',
      educationalMeaning: 'İhlasın arınmış, çıkar gözetmeyen yönünü somutlaştırır.',
    },
    cueBeats: [
      {
        id: 'c14-1',
        phrase: "Allah'ın rızasını gözetmektir.",
        visualAction: 'Merkezdeki İhlas halkasına yaklaşılır ve Allah’ın rızası etiketi açılır.',
        animationId: 'a14-1',
        learningPurpose: 'İhlasın temel tanımını vermek.',
      },
      {
        id: 'c14-2',
        phrase: 'çıkar sağlamak veya insanların övgüsünü',
        visualAction: 'Çıkar ve övgü etiketleri geri çekilerek uzaklaşır.',
        animationId: 'a14-2',
        learningPurpose: 'İhlastan uzaklaştıran etkenleri ayırmak.',
      },
      {
        id: 'c14-3',
        phrase: 'samimiyetle gerçekleştirir.',
        visualAction: 'Samimiyet vurgusu sakin bir son duruma yerleşir.',
        animationId: 'a14-3',
        learningPurpose: 'Kavramı pekiştirmek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Merkezde İhlas kavramı ve quran-calligraphy.jpg detayı.',
      secondaryVisual: 'Geri çekilen çıkar/övgü halkaları.',
      cameraBehavior: 'Merkeze sakin macro push-in.',
    },
    typography: {
      headline: 'İhlas',
      labels: ["Allah'ın Rızası", 'Samimiyet'],
      estimatedWordCount: 6,
    },
    motionDesign: {
      primaryAnimation: 'Dikkat dağıtıcı öğelerin geri çekilmesi ve merkez odak',
      supportingAnimations: ['Kamera yakınlaşması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 17,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Sade ve yüksek kontrastlı tipografi.'],
  },
  {
    sceneId: 'scene-15-riya-ve-ihlas-arasindaki-fark',
    title: 'Riya ve İhlas Arasındaki Fark',
    learningObjective: 'Riya ile ihlası karşılaştırmak.',
    archetype: 'data-visualization',
    narrationScript:
      "Riya ile ihlas arasındaki temel fark niyettir. Riya, ibadet ve iyilikleri gösteriş amacıyla yapmaktır. İhlas ise yalnızca Allah'ın rızasını gözeterek samimiyetle davranmaktır.",
    narrationSegments: [
      { id: 's15-1', text: 'Riya ile ihlas arasındaki temel fark niyettir.' },
      { id: 's15-2', text: 'Riya, ibadet ve iyilikleri gösteriş amacıyla yapmaktır.' },
      {
        id: 's15-3',
        text: "İhlas ise yalnızca Allah'ın rızasını gözeterek samimiyetle davranmaktır.",
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde Niyet ekseni görünür; solda Riya paneli hazırdır.',
      action:
        'Önce Riya açıklaması açılır, ardından ortadaki ayırıcı çizgi çizilir ve sağda İhlas paneli ile açıklaması açılır.',
      finalState: 'İki kavram yan yana niyet ekseninde karşılaştırılabilir hâle gelir.',
      physicalMovement: 'Ortadaki ayırıcı çizginin çizilmesi ve iki panelin sırayla açılması.',
      educationalMeaning: 'İhlası gizlilikle sınırlamadan, farkın niyet olduğunu öğretir.',
    },
    cueBeats: [
      {
        id: 'c15-1',
        phrase: 'temel fark niyettir.',
        visualAction: 'Üstteki Niyet ekseni ve ayırıcı çizgi çizilir.',
        animationId: 'a15-1',
        learningPurpose: 'Karşılaştırma ölçütünü vermek.',
      },
      {
        id: 'c15-2',
        phrase: 'gösteriş amacıyla yapmaktır.',
        visualAction: 'Sol sütunda Riya açıklaması netleşir.',
        animationId: 'a15-2',
        learningPurpose: 'Riyayı özetlemek.',
      },
      {
        id: 'c15-3',
        phrase: "Allah'ın rızasını gözeterek samimiyetle",
        visualAction: 'Sağ sütunda İhlas açıklaması açılır.',
        animationId: 'a15-3',
        learningPurpose: 'İhlası özetlemek.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Niyet ayırıcı ekseni, sol Riya sütunu, sağ İhlas sütunu.',
      secondaryVisual: 'Karşılaştırma rozetleri.',
      cameraBehavior: 'Sabit karşılaştırma kadrajı.',
    },
    typography: {
      headline: 'Riya vs. İhlas',
      labels: ['Temel Fark: Niyet', 'Riya: Gösteriş', 'İhlas: Samimiyet'],
      estimatedWordCount: 9,
    },
    motionDesign: {
      primaryAnimation: 'Ayırıcı çizginin çizilmesi ve iki sütunun sırayla açılması',
      supportingAnimations: ['Niyet ekseni vurgusu'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 16,
    },
    soundDesign: {
      sfx: ['tick', 'soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['İhlas gizlilikle sınırlandırılmaz, niyet vurgulanır.'],
  },
  {
    sceneId: 'scene-16-maun-suresinin-bize-ogrettikleri',
    title: 'Maun Suresinin Bize Öğrettikleri',
    learningObjective: 'Surenin temel mesajlarını bütüncül biçimde kavramak.',
    archetype: 'timeline-map',
    narrationScript:
      'Maun Suresi bize öncelikle ahiret bilincimizi canlı tutmamız gerektiğini hatırlatır. Ayrıca yetimleri korumamızı ve yoksullara sahip çıkmamızı öğütler. Son olarak ibadetlerimizi samimiyetle yerine getirmemiz ve küçük iyilikleri bile engellemememiz gerektiğini öğretir.',
    narrationSegments: [
      {
        id: 's16-1',
        text: 'Maun Suresi bize öncelikle ahiret bilincimizi canlı tutmamız gerektiğini hatırlatır.',
      },
      {
        id: 's16-2',
        text: 'Ayrıca yetimleri korumamızı ve yoksullara sahip çıkmamızı öğütler.',
      },
      {
        id: 's16-3',
        text: 'Son olarak ibadetlerimizi samimiyetle yerine getirmemiz ve küçük iyilikleri bile engellemememiz gerektiğini öğretir.',
      },
    ],
    visualTransformation: {
      initialState: 'Birinci mesaj olan Ahiret Bilinci zaman çizgisiyle ekranda görünür.',
      action:
        'Sırayla ikinci mesaj (Yetim ve Yoksulu Gözetmek + orphan-support.jpg) ve üçüncü mesaj (İbadetlerde Samimiyet) kendi hareketleriyle açılır.',
      finalState: 'Surenin 3 temel mesajı bütüncül bir hat üzerinde birleşir.',
      physicalMovement: 'Zaman çizgisi ilerlemesi, yardım hattı hareketi ve samimiyet merkezinin belirginleşmesi.',
      educationalMeaning: 'Surenin tüm mesajlarını tek bir bütüncül çerçevede toplar.',
    },
    cueBeats: [
      {
        id: 'c16-1',
        phrase: 'ahiret bilincimizi canlı tutmamız',
        visualAction: '1. Mesaj: Ahiret bilinci zaman çizgisi ilerler.',
        animationId: 'a16-1',
        learningPurpose: 'İlk mesajı pekiştirmek.',
      },
      {
        id: 'c16-2',
        phrase: 'yetimleri korumamızı ve yoksullara sahip çıkmamızı',
        visualAction: '2. Mesaj: Yetim ve yoksulu gözetme kartı açılır.',
        animationId: 'a16-2',
        learningPurpose: 'Toplumsal mesajı pekiştirmek.',
      },
      {
        id: 'c16-3',
        phrase: 'ibadetlerimizi samimiyetle yerine getirmemiz',
        visualAction: '3. Mesaj: İbadette samimiyet ve küçük iyiliklere destek açılır.',
        animationId: 'a16-3',
        learningPurpose: 'Üçüncü mesajı tamamlamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Üç aşamalı yatay mesaj yolu ve orphan-support.jpg.',
      secondaryVisual: 'Bağlantı çizgisi.',
      cameraBehavior: 'Dengeli geniş kadraj.',
    },
    typography: {
      headline: 'Surenin Temel Mesajları',
      labels: ['Ahiret Bilinci', 'Yetim ve Yoksulu Gözetmek', 'Samimi İbadet'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Üç mesajın özgün hareketlerle sırayla yerleşmesi',
      supportingAnimations: ['Yol çizgisinin uzaması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 21,
    },
    soundDesign: {
      sfx: ['soft-pop'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Üç mesaj seslendirme sırasıyla açılır.'],
  },
  {
    sceneId: 'scene-17-konunun-genel-ozeti',
    title: 'Konunun Genel Özeti',
    learningObjective: 'Öğrenilen kavramları birbirleriyle ilişkilendirmek.',
    archetype: 'process-flow',
    narrationScript:
      'Maun Suresi, yardımın büyüğüne küçüğüne bakmadan iyiliği desteklemeyi öğretir. Yetimleri ve yoksulları gözetmek, toplumsal sorumluluğumuzun bir parçasıdır. İbadetlerimizde ise gösterişten uzak durarak ihlaslı olmalıyız.',
    narrationSegments: [
      {
        id: 's17-1',
        text: 'Maun Suresi, yardımın büyüğüne küçüğüne bakmadan iyiliği desteklemeyi öğretir.',
      },
      {
        id: 's17-2',
        text: 'Yetimleri ve yoksulları gözetmek, toplumsal sorumluluğumuzun bir parçasıdır.',
      },
      {
        id: 's17-3',
        text: 'İbadetlerimizde ise gösterişten uzak durarak ihlaslı olmalıyız.',
      },
    ],
    visualTransformation: {
      initialState: 'Merkezde Maun Suresi düğümü tam net görünür.',
      action:
        'Merkezden dışarı doğru sırayla Yardımlaşma, Toplumsal Sorumluluk ve Samimi İbadet bağlantıları çizilir ve düğümler yerleşir.',
      finalState: 'Maun Suresi merkezli üçlü kavram ağı tamamlanır.',
      physicalMovement: 'Merkezden üç çevre düğüme bağlantı çizgilerinin çizilmesi ve düğümlerin dışa hareketi.',
      educationalMeaning: 'Öğrenilen kavramların birbiriyle ilişkisini görsel ağ olarak özetler.',
    },
    cueBeats: [
      {
        id: 'c17-1',
        phrase: 'iyiliği desteklemeyi öğretir.',
        visualAction: 'Merkezden 1. bağlantı çizilir ve Yardımlaşma düğümü yerleşir.',
        animationId: 'a17-1',
        learningPurpose: 'Yardımlaşma ilişkisini kurmak.',
      },
      {
        id: 'c17-2',
        phrase: 'toplumsal sorumluluğumuzun bir parçasıdır.',
        visualAction: 'Merkezden 2. bağlantı çizilir ve Toplumsal Sorumluluk düğümü yerleşir.',
        animationId: 'a17-2',
        learningPurpose: 'Toplumsal sorumluluk ilişkisini kurmak.',
      },
      {
        id: 'c17-3',
        phrase: 'ihlaslı olmalıyız.',
        visualAction: 'Merkezden 3. bağlantı çizilir ve Samimi İbadet düğümü yerleşir.',
        animationId: 'a17-3',
        learningPurpose: 'Samimi ibadet ilişkisini kurmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Merkez Maun Suresi düğümü ve üç çevre kavram düğümü.',
      secondaryVisual: 'SVG bağlantı kolları.',
      cameraBehavior: 'Merkezden dışa açılan dengeli kadraj.',
    },
    typography: {
      headline: 'Maun Suresi Özeti',
      labels: ['Yardımlaşma', 'Toplumsal Sorumluluk', 'Samimi İbadet'],
      estimatedWordCount: 8,
    },
    motionDesign: {
      primaryAnimation: 'Merkezden dışa bağlantı çizimi ve düğüm yerleşimi',
      supportingAnimations: ['Merkez halka vurgusu'],
      easing: 'easeOutBack',
      estimatedDurationSec: 18,
    },
    soundDesign: {
      sfx: ['soft-pop', 'correct'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Diyagram etiketleri çizgilerin üzerine binmez.'],
  },
  {
    sceneId: 'scene-18-kontrol-sorusu-1',
    title: 'Kontrol Sorusu 1: Maun Suresinin Özellikleri',
    learningObjective: 'Surenin temel özelliklerini hatırlamak.',
    archetype: 'knowledge-challenge',
    narrationScript:
      "Şimdi öğrendiklerimizi kontrol edelim. Maun Suresi ile ilgili hangi bilgi doğrudur? A: Kur'an-ı Kerim'in 107. suresidir ve 7 ayetten oluşur. B: Kur'an-ı Kerim'in 110. suresidir ve 3 ayetten oluşur. C: Medine döneminde indirilmiş 10 ayetlik bir suredir. D: Kur'an-ı Kerim'in son suresidir. Biraz düşün. Doğru cevap A seçeneğidir. Çünkü Maun Suresi Kur'an-ı Kerim'in yüz yedinci suresidir ve yedi ayetten oluşur. Ayrıca Mekke döneminde indirilmiştir.",
    narrationSegments: [
      {
        id: 's18-1',
        text: 'Şimdi öğrendiklerimizi kontrol edelim. Maun Suresi ile ilgili hangi bilgi doğrudur?',
      },
      {
        id: 's18-2',
        text: "A: Kur'an-ı Kerim'in 107. suresidir ve 7 ayetten oluşur. B: Kur'an-ı Kerim'in 110. suresidir ve 3 ayetten oluşur. C: Medine döneminde indirilmiş 10 ayetlik bir suredir. D: Kur'an-ı Kerim'in son suresidir.",
      },
      {
        id: 's18-3',
        text: 'Biraz düşün.',
        pauseAfterSec: 3,
      },
      {
        id: 's18-4',
        text: "Doğru cevap A seçeneğidir. Çünkü Maun Suresi Kur'an-ı Kerim'in yüz yedinci suresidir ve yedi ayetten oluşur. Ayrıca Mekke döneminde indirilmiştir.",
      },
    ],
    visualTransformation: {
      initialState: 'Soru metni net biçimde görünür.',
      action:
        'A, B, C, D seçenekleri sırayla açılır; 3 saniye düşünme sayacı çalışır; ardından doğru seçenek A vurgulanır ve açıklama belirir.',
      finalState: 'Doğru cevap A ve gerekçesi ekranda netleşir.',
      physicalMovement: 'Seçeneklerin sırayla açılması, geri sayım çubuğunun ilerlemesi ve doğru şıkkın vurgulanması.',
      educationalMeaning: 'Öğrencinin surenin temel bilgilerini aktif olarak hatırlamasını sağlar.',
    },
    cueBeats: [
      {
        id: 'c18-1',
        phrase: '107. suresidir',
        visualAction: 'A seçeneği açılır.',
        animationId: 'a18-1',
        learningPurpose: 'A seçeneğini sunmak.',
      },
      {
        id: 'c18-2',
        phrase: '110. suresidir',
        visualAction: 'B seçeneği açılır.',
        animationId: 'a18-2',
        learningPurpose: 'B seçeneğini sunmak.',
      },
      {
        id: 'c18-3',
        phrase: 'Medine döneminde',
        visualAction: 'C seçeneği açılır.',
        animationId: 'a18-3',
        learningPurpose: 'C seçeneğini sunmak.',
      },
      {
        id: 'c18-4',
        phrase: 'son suresidir.',
        visualAction: 'D seçeneği açılır.',
        animationId: 'a18-4',
        learningPurpose: 'D seçeneğini sunmak.',
      },
      {
        id: 'c18-5',
        phrase: 'Biraz düşün.',
        visualAction: '3 saniyelik düşünme sayacı çalışır.',
        animationId: 'a18-5',
        learningPurpose: 'Öğrenciye düşünme süresi tanımak.',
      },
      {
        id: 'c18-6',
        phrase: 'Doğru cevap A',
        visualAction: 'A seçeneği yeşil vurgulanır ve açıklama bandı açılır.',
        animationId: 'a18-6',
        learningPurpose: 'Düşünme süresi bitiminde doğru cevabı açıklamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Soru kartı ve 4 şık.',
      secondaryVisual: 'ThinkTimerPill ve açıklama kartı.',
      cameraBehavior: 'Sabit yüksek kontrastlı soru kadrajı.',
    },
    typography: {
      headline: 'Maun Suresi ile ilgili hangisi doğrudur?',
      labels: ['A) 107. sure, 7 ayet', 'B) 110. sure, 3 ayet', 'C) Medine, 10 ayet', 'D) Son sure'],
      estimatedWordCount: 20,
    },
    motionDesign: {
      primaryAnimation: 'Seçenek açılışı, 3 sn düşünme sayacı ve doğru şık vurgusu',
      supportingAnimations: ['Açıklama kartının açılması'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 32,
    },
    soundDesign: {
      sfx: ['tick', 'correct'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Cevap kesinlikle pauseAfterSec bitmeden açılmaz.'],
  },
  {
    sceneId: 'scene-19-kontrol-sorusu-2',
    title: 'Kontrol Sorusu 2: Riya ve İhlas',
    learningObjective: 'Riya ve ihlas arasındaki farkı değerlendirmek.',
    archetype: 'before-after',
    narrationScript:
      'Bir kişi yaptığı yardımı insanların kendisini övmesi için gerçekleştiriyorsa bu davranış hangi kavramla açıklanır? A: İhlas. B: Riya. C: Tevekkül. D: Sabır. Düşün. Doğru cevap B seçeneğidir: Riya. Çünkü riya, ibadet ve iyilikleri Allah rızası yerine gösteriş amacıyla yapmaktır.',
    narrationSegments: [
      {
        id: 's19-1',
        text: 'Bir kişi yaptığı yardımı insanların kendisini övmesi için gerçekleştiriyorsa bu davranış hangi kavramla açıklanır?',
      },
      {
        id: 's19-2',
        text: 'A: İhlas. B: Riya. C: Tevekkül. D: Sabır.',
      },
      {
        id: 's19-3',
        text: 'Düşün.',
        pauseAfterSec: 3,
      },
      {
        id: 's19-4',
        text: 'Doğru cevap B seçeneğidir: Riya. Çünkü riya, ibadet ve iyilikleri Allah rızası yerine gösteriş amacıyla yapmaktır.',
      },
    ],
    visualTransformation: {
      initialState: 'Soru metni ekranda tam görünür.',
      action:
        'A, B, C, D seçenekleri sırayla açılır; 3 saniye düşünme sayacı çalışır; ardından B seçeneği vurgulanır ve Riya-İhlas kısa karşılaştırması açılır.',
      finalState: 'Riya cevabı ve İhlas ile temel farkı netleşir.',
      physicalMovement: 'Seçeneklerin sırayla açılması ve Riya-İhlas karşılaştırma dönüşümü.',
      educationalMeaning: 'Öğrencinin kavram bilgisini örnek durum üzerinde test etmesini sağlar.',
    },
    cueBeats: [
      {
        id: 'c19-1',
        phrase: 'A: İhlas.',
        visualAction: 'A seçeneği açılır.',
        animationId: 'a19-1',
        learningPurpose: 'A seçeneğini sunmak.',
      },
      {
        id: 'c19-2',
        phrase: 'B: Riya.',
        visualAction: 'B seçeneği açılır.',
        animationId: 'a19-2',
        learningPurpose: 'B seçeneğini sunmak.',
      },
      {
        id: 'c19-3',
        phrase: 'C: Tevekkül.',
        visualAction: 'C seçeneği açılır.',
        animationId: 'a19-3',
        learningPurpose: 'C seçeneğini sunmak.',
      },
      {
        id: 'c19-4',
        phrase: 'D: Sabır.',
        visualAction: 'D seçeneği açılır.',
        animationId: 'a19-4',
        learningPurpose: 'D seçeneğini sunmak.',
      },
      {
        id: 'c19-5',
        phrase: 'Düşün.',
        visualAction: '3 saniyelik düşünme sayacı çalışır.',
        animationId: 'a19-5',
        learningPurpose: 'Düşünme süresi tanımak.',
      },
      {
        id: 'c19-6',
        phrase: 'Doğru cevap B',
        visualAction: 'B seçeneği vurgulanır ve Riya-İhlas karşılaştırması açılır.',
        animationId: 'a19-6',
        learningPurpose: 'Doğru cevabı ve farkı açıklamak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'Soru, 4 seçenek ve sağda Riya-İhlas karşılaştırma kutusu.',
      secondaryVisual: 'ThinkTimerPill.',
      cameraBehavior: 'Sabit dengeli kadraj.',
    },
    typography: {
      headline: 'Bu davranış hangi kavramla açıklanır?',
      labels: ['A) İhlas', 'B) Riya', 'C) Tevekkül', 'D) Sabır'],
      estimatedWordCount: 16,
    },
    motionDesign: {
      primaryAnimation: 'Seçeneklerin sırayla açılması ve Riya-İhlas karşılaştırması',
      supportingAnimations: ['ThinkTimerPill geri sayımı'],
      easing: 'easeOutCubic',
      estimatedDurationSec: 25,
    },
    soundDesign: {
      sfx: ['tick', 'correct'],
      ambientMusic: true,
    },
    transitionToNextScene: 'crossfade',
    accessibilityNotes: ['Cevap pauseAfterSec bitmeden açılmaz.'],
  },
  {
    sceneId: 'scene-20-kapanis-dusun-ve-yorumla',
    title: 'Kapanış: Düşün ve Yorumla',
    learningObjective: "Maun Suresi'nin toplumsal yardımlaşma mesajını günlük yaşamla ilişkilendirmek.",
    archetype: 'interface-simulation',
    narrationScript:
      "Son olarak kendine şu soruyu sor: Bir toplumda yetimlerin korunması ve komşuların birbirine yardım etmesi, insanlar arasındaki güveni nasıl etkiler? İnsanlar birbirlerinin ihtiyaçlarını gözettiğinde, aralarındaki güven ve dayanışma güçlenir. Yardımlaşma, insanların yalnız olmadığını hissettirir. Böylece daha merhametli ve güvenli bir toplum oluşmasına katkı sağlar. Maun Suresi'nin mesajı: İyiliği önemse, samimiyeti koru.",
    narrationSegments: [
      {
        id: 's20-1',
        text: 'Son olarak kendine şu soruyu sor: Bir toplumda yetimlerin korunması ve komşuların birbirine yardım etmesi, insanlar arasındaki güveni nasıl etkiler?',
        pauseAfterSec: 3,
      },
      {
        id: 's20-2',
        text: 'İnsanlar birbirlerinin ihtiyaçlarını gözettiğinde, aralarındaki güven ve dayanışma güçlenir. Yardımlaşma, insanların yalnız olmadığını hissettirir. Böylece daha merhametli ve güvenli bir toplum oluşmasına katkı sağlar.',
      },
      {
        id: 's20-3',
        text: "Maun Suresi'nin mesajı: İyiliği önemse, samimiyeti koru.",
      },
    ],
    visualTransformation: {
      initialState: 'Düşünme sorusu ve günlük yardımlaşma sahnesi (students-helping.jpg) görünür.',
      action:
        '3 sn düşünme süresinin ardından ihtiyaç sahibine destek (helping-needy.jpg) ve toplumsal dayanışma ağı açılır; kamera yavaşça uzaklaşırken son mesaj bandı yerleşir.',
      finalState: '"Maun Suresi\'nin mesajı: İyiliği önemse, samimiyeti koru." final ekranı yerleşir.',
      physicalMovement: 'Komşuluktan toplumsal dayanışma ağına genişleyen hareket ve kamera pull-back.',
      educationalMeaning: 'Öğrencinin öğrendiklerini kendi toplumsal sorumluluğuyla ilişkilendirmesini sağlar.',
    },
    cueBeats: [
      {
        id: 'c20-1',
        phrase: 'güveni nasıl etkiler?',
        visualAction: '3 saniyelik düşünme sayacı ve komşuluk yardımı öne çıkar.',
        animationId: 'a20-1',
        learningPurpose: 'Açık uçlu düşünme sorusunu sormak.',
      },
      {
        id: 'c20-2',
        phrase: 'güven ve dayanışma güçlenir.',
        visualAction: 'İhtiyaç sahibine destek fotoğrafı ve dayanışma ağı açılır.',
        animationId: 'a20-2',
        learningPurpose: 'Toplumsal güven etkisini göstermek.',
      },
      {
        id: 'c20-3',
        phrase: 'İyiliği önemse, samimiyeti koru.',
        visualAction: 'Kamera yavaşça uzaklaşır ve son mesaj bandı yerleşir.',
        animationId: 'a20-3',
        learningPurpose: 'Videoyu kalıcı bir değer mesajıyla kapatmak.',
      },
    ],
    visualLayers: {
      background: 'VideoStageFrame sosyal tema.',
      primaryVisual: 'students-helping.jpg, helping-needy.jpg ve toplumsal dayanışma ağı.',
      secondaryVisual: 'Son mesaj bandı.',
      cameraBehavior: 'Yavaş pull-back ile geniş kapanış.',
    },
    typography: {
      headline: 'İyiliği önemse, samimiyeti koru.',
      labels: ['Güven', 'Dayanışma', 'Samimiyet'],
      estimatedWordCount: 10,
    },
    motionDesign: {
      primaryAnimation: 'Toplumsal dayanışma ağının genişlemesi ve kamera uzaklaşması',
      supportingAnimations: ['Son mesaj bandının yerleşimi'],
      easing: 'easeInOutCubic',
      estimatedDurationSec: 28,
    },
    soundDesign: {
      sfx: ['soft-whoosh', 'correct'],
      ambientMusic: true,
    },
    transitionToNextScene: 'fade',
    accessibilityNotes: ['Son mesaj net ve yüksek kontrastlıdır.'],
  },
];

const SCENE_BADGE_PREFIXES: Record<string, string> = {
  'scene-01-kucuk-bir-yardimin-onemi': '01 • Açılış',
  'scene-02-maun-suresi-ile-tanisalim': '02 • Tanıtım',
  'scene-03-surenin-uc-temel-ozelligi': '03 • Kimlik',
  'scene-04-maun-ismi-nereden-geliyor': '04 • Kavram',
  'scene-05-maun-kelimesinin-anlami': '05 • Anlam',
  'scene-06-gunluk-hayatta-maun-ornekleri': '06 • Örnekler',
  'scene-07-surenin-temel-konusu': '07 • Ana Konu',
  'scene-08-ahiret-gununu-yalanlamak': '08 • Ahiret Bilinci',
  'scene-09-yetimi-itip-kakmak': '09 • Yetimi Gözetmek',
  'scene-10-yoksulu-doyurmayi-tesvik-etmemek': '10 • Paylaşım',
  'scene-11-kucuk-yardimlari-engellemek': '11 • Dayanışma',
  'scene-12-riya-nedir': '12 • Riya',
  'scene-13-ibadetlerde-gosteris': '13 • İbadet',
  'scene-14-ihlas-nedir': '14 • İhlas',
  'scene-15-riya-ve-ihlas-arasindaki-fark': '15 • Karşılaştırma',
  'scene-16-maun-suresinin-bize-ogrettikleri': '16 • Mesajlar',
  'scene-17-konunun-genel-ozeti': '17 • Özet',
  'scene-18-kontrol-sorusu-1': '18 • Soru 1',
  'scene-19-kontrol-sorusu-2': '19 • Soru 2',
  'scene-20-kapanis-dusun-ve-yorumla': '20 • Kapanış',
};

const SCENE_PHASES: Record<string, PreviewSceneDefinition['phase']> = {
  'scene-01-kucuk-bir-yardimin-onemi': 'merak-uyandirma',
  'scene-02-maun-suresi-ile-tanisalim': 'giris',
  'scene-03-surenin-uc-temel-ozelligi': 'konu-anlatimi',
  'scene-04-maun-ismi-nereden-geliyor': 'kavram-ogretimi',
  'scene-05-maun-kelimesinin-anlami': 'kavram-ogretimi',
  'scene-06-gunluk-hayatta-maun-ornekleri': 'uygulama',
  'scene-07-surenin-temel-konusu': 'konu-anlatimi',
  'scene-08-ahiret-gununu-yalanlamak': 'konu-anlatimi',
  'scene-09-yetimi-itip-kakmak': 'karsilastirma',
  'scene-10-yoksulu-doyurmayi-tesvik-etmemek': 'uygulama',
  'scene-11-kucuk-yardimlari-engellemek': 'pekiştirme',
  'scene-12-riya-nedir': 'kavram-ogretimi',
  'scene-13-ibadetlerde-gosteris': 'derinlestirme',
  'scene-14-ihlas-nedir': 'kavram-ogretimi',
  'scene-15-riya-ve-ihlas-arasindaki-fark': 'kavram-ayrimi',
  'scene-16-maun-suresinin-bize-ogrettikleri': 'butuncul-ozet',
  'scene-17-konunun-genel-ozeti': 'konu-ozeti',
  'scene-18-kontrol-sorusu-1': 'degerlendirme',
  'scene-19-kontrol-sorusu-2': 'degerlendirme',
  'scene-20-kapanis-dusun-ve-yorumla': 'kapanis',
};

export const maunSuresiProject: PreviewLessonProject = {
  id: 'preview-bir-sure-taniyorum-maun-suresi-ve-anlami',
  slug: MAUN_SURESI_SLUG,
  gradeLabel: '8. Sınıf',
  subjectLabel: 'Din Kültürü ve Ahlak Bilgisi',
  unitLabel: 'Zekât ve Sadaka',
  topicTitle: 'Bir Sure Tanıyorum: Maun Suresi ve Anlamı',
  sourceRoute: `https://www.derstakip.net${MAUN_SURESI_TOPIC_ROUTE}`,
  outcomes: ['8.2.5 — Maun suresini okur, anlamını söyler.'],
  chapters: [
    {
      id: 'chapter-tanitim-ve-maun',
      title: 'Maun Suresi ve Kavramı',
      subtitle: 'Açılış, surenin kimliği ve günlük örnekler',
      sceneIds: [
        'scene-01-kucuk-bir-yardimin-onemi',
        'scene-02-maun-suresi-ile-tanisalim',
        'scene-03-surenin-uc-temel-ozelligi',
        'scene-04-maun-ismi-nereden-geliyor',
        'scene-05-maun-kelimesinin-anlami',
        'scene-06-gunluk-hayatta-maun-ornekleri',
      ],
    },
    {
      id: 'chapter-elestirilen-davranislar',
      title: 'Eleştirilen Davranışlar',
      subtitle: 'Ahiret bilinci, yetim, yoksul ve küçük yardımlar',
      sceneIds: [
        'scene-07-surenin-temel-konusu',
        'scene-08-ahiret-gununu-yalanlamak',
        'scene-09-yetimi-itip-kakmak',
        'scene-10-yoksulu-doyurmayi-tesvik-etmemek',
        'scene-11-kucuk-yardimlari-engellemek',
      ],
    },
    {
      id: 'chapter-riya-ve-ihlas',
      title: 'Riya ve İhlas',
      subtitle: 'Gösteriş, samimiyet ve niyet farkı',
      sceneIds: [
        'scene-12-riya-nedir',
        'scene-13-ibadetlerde-gosteris',
        'scene-14-ihlas-nedir',
        'scene-15-riya-ve-ihlas-arasindaki-fark',
      ],
    },
    {
      id: 'chapter-ozet-ve-degerlendirme',
      title: 'Mesajlar, Özet ve Sorular',
      subtitle: 'Bütüncül özet, kontrol soruları ve kapanış',
      sceneIds: [
        'scene-16-maun-suresinin-bize-ogrettikleri',
        'scene-17-konunun-genel-ozeti',
        'scene-18-kontrol-sorusu-1',
        'scene-19-kontrol-sorusu-2',
        'scene-20-kapanis-dusun-ve-yorumla',
      ],
    },
  ],
  scenes: MAUN_SURESI_PLANS.map((plan, idx) => ({
    id: plan.sceneId,
    order: idx + 1,
    title: plan.title,
    subtitle: plan.learningObjective,
    learningObjective: plan.learningObjective,
    curriculumOutcome: '8.2.5',
    phase: SCENE_PHASES[plan.sceneId] || 'konu-anlatimi',
    durationSec: plan.motionDesign.estimatedDurationSec,
    transition:
      plan.transitionToNextScene === 'fade' ? 'fade' : 'crossfade',
    visualDescription: `${plan.visualTransformation.initialState} ${plan.visualTransformation.action}`,
    visualElements: [
      { id: `${plan.sceneId}-primary`, label: plan.visualLayers.primaryVisual, role: 'hero' },
      ...(plan.visualLayers.secondaryVisual
        ? [{ id: `${plan.sceneId}-secondary`, label: plan.visualLayers.secondaryVisual, role: 'supporting' as const }]
        : []),
    ],
    animations: [
      {
        id: `${plan.sceneId}-anim`,
        target: plan.visualLayers.primaryVisual,
        type: 'transform',
        startRatio: 0,
        endRatio: 1,
        description: plan.motionDesign.primaryAnimation,
      },
    ],
    onScreenTexts: [plan.typography.headline || plan.title, ...plan.typography.labels],
    narrationScript: plan.narrationScript,
    narrationSegments: plan.narrationSegments.map((s) => ({
      text: s.text,
      ...(typeof s.pauseAfterSec === 'number' ? { pauseAfterSec: s.pauseAfterSec } : {}),
    })),
    accentColor: '#0F766E',
    backgroundGradient: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    badgeLabel: SCENE_BADGE_PREFIXES[plan.sceneId] || `${String(idx + 1).padStart(2, '0')}`,
  })),
};
