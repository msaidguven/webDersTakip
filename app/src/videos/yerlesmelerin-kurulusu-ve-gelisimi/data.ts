import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'yerlesmelerin-kurulusu-ve-gelisimi',
  title: 'Yerleşmelerin Kuruluşu ve Gelişimi',
  grade: '10. Sınıf',
  lesson: 'Coğrafya',
  unit: 'Beşerî Sistemler ve Süreçler',
  topicRoute:
    '/10-sinif/cografya/beseri-sistemler-ve-surecler/yerlesmelerin-kurulusu-ve-gelisimi',
  themeColor: '#047857',
};

export interface ChapterMetaInfo {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  accent: string;
  summaryPoints: Array<{ title: string; text: string; tag: string }>;
  quiz: {
    question: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
  };
}

export const CHAPTER_DETAILS: Record<number, ChapterMetaInfo> = {
  1: {
    id: 1,
    label: 'BÖLÜM 01',
    title: 'Yerleşme Kavramı ve Tarihsel Süreç',
    subtitle: 'Mağaradan İlk Köylere, Madenlerden Metropollere',
    accent: '#B45309',
    summaryPoints: [
      {
        tag: 'Paleolitik',
        title: 'Göçebe Barınma',
        text: 'Avcılık ve toplayıcılık döneminde mağara, kaya oyuğu ve ağaç kovukları barınak olarak seçildi.',
      },
      {
        tag: 'Neolitik',
        title: 'Yerleşik Hayata Geçiş',
        text: 'Tarım ve hayvancılıkla birlikte elverişli iklim, su kaynakları ve barınak malzemesi yer seçimini belirledi.',
      },
      {
        tag: 'Maden → Sanayi',
        title: 'Şehir ve Metropol',
        text: 'Demir sabanla tarım ve takas ticareti şehirleri doğurdu; Sanayi Devrimi kırdan kente göçle metropolleri büyüttü.',
      },
    ],
    quiz: {
      question: 'İnsanların ilk yerleşik hayata geçmesini sağlayan temel gelişme hangisidir?',
      options: [
        'Sanayi tesislerinin kurulması ve göç',
        'Tarım ve hayvancılığa yönelme',
        'Madenlerin işlenip saban yapılması',
        'Deniz alanlarının doldurulması',
      ],
      correctIndex: 1,
      explanation:
        'Neolitik Çağ’da tarım ve hayvancılığa geçilmesi, insanların sürekli aynı alanda yaşamasını ve ilk yerleşik hayatı başlatmıştır.',
    },
  },
  2: {
    id: 2,
    label: 'BÖLÜM 02',
    title: 'Yerleşmeyi Etkileyen Coğrafi Faktörler',
    subtitle: 'Doğal Koşullar, Beşerî Etkiler ve Teknoloji',
    accent: '#0369A1',
    summaryPoints: [
      {
        tag: 'İklim & Küre',
        title: 'Orta Kuşak Yoğunluğu',
        text: 'Orta kuşak karaları ve karaların geniş yer kapladığı Kuzey Yarım Küre yerleşmeye daha elverişlidir.',
      },
      {
        tag: 'Topoğrafya & Su',
        title: 'Düzlük ve Verimli Toprak',
        text: 'Tatlı su kaynakları ve az engebeli ovalar yerleşmeleri çeker; dağlık alanlar, çöller ve gür ormanlar sınırlandırır.',
      },
      {
        tag: 'Beşerî & Teknoloji',
        title: 'Ulaşım, Göç ve Dolgu',
        text: 'Ekonomik çeşitlilik ve ulaşım göç alarak büyütür; teknoloji deniz dolgu alanlarında yeni yerleşmeler sağlar.',
      },
    ],
    quiz: {
      question: 'Aşağıdaki alanlardan hangisi gür bitki örtüsü nedeniyle yerleşmeyi sınırlandırır?',
      options: [
        'Orta kuşak akarsu ovaları',
        'Deniz dolgu alanları',
        'Amazon ve Kongo havzaları',
        'Ulaşımı gelişmiş kıyı şehirleri',
      ],
      correctIndex: 2,
      explanation:
        'Amazon ve Kongo havzalarındaki gür yağmur ormanları yerleşmenin gelişimini sınırlandıran doğal bir faktördür.',
    },
  },
  3: {
    id: 3,
    label: 'BÖLÜM 03',
    title: 'Türkiye’de Yerleşmelerin Özellikleri',
    subtitle: 'Yoğunluk Dağılışı, Kır-Şehir ve Köy Altı Tipleri',
    accent: '#047857',
    summaryPoints: [
      {
        tag: 'Dağılış',
        title: 'Batıdan Doğuya Azalma',
        text: 'Yerleşme yoğunluğu batıdan doğuya ve kıyıdan iç kesimlere gidildikçe genel olarak azalır.',
      },
      {
        tag: 'Kır (< 10.000)',
        title: 'Köy Altı Yerleşmeleri',
        text: 'Mahalle ve mezra sürekli; yayla, oba ve kom ise belirli dönemlerde yararlanılan geçici yerleşmelerdir.',
      },
      {
        tag: 'Şehir',
        title: 'Tarım Dışı Sektörler',
        text: 'Küçükten metropole sınıflanan şehirlerde nüfusun büyük kısmı sanayi, ticaret ve hizmette çalışır.',
      },
    ],
    quiz: {
      question: 'Türkiye’de idari olarak köye bağlı yerleşmelerden hangileri geçici köy altı yerleşmesidir?',
      options: [
        'Mahalle ve mezra',
        'Yayla, oba ve kom',
        'Kasaba ve köy',
        'Mezra ve kasaba',
      ],
      correctIndex: 1,
      explanation:
        'Mahalle ve mezra sürekli yerleşmelerken; yayla, oba ve kom belirli dönemlerde yararlanılan geçici yerleşmelerdir.',
    },
  },
  4: {
    id: 4,
    label: 'BÖLÜM 04',
    title: 'Anadolu’nun Tarihî Yerleşme Odakları',
    subtitle: 'Mağaralardan Höyüklere, Çatalhöyük ve Göbeklitepe',
    accent: '#92400E',
    summaryPoints: [
      {
        tag: 'Mağaralar',
        title: 'İlk Barınma Alanları',
        text: 'Beldibi, Yarımburgaz, Çarkını ve Üçağızlı Anadolu’nun ilk mağara yerleşmeleri arasındadır.',
      },
      {
        tag: 'Çatalhöyük',
        title: 'UNESCO Dünya Mirası',
        text: 'Konya’daki Çatalhöyük, bitişik nizam kerpiç evleri ve damdan girilen mimarisiyle öne çıkar.',
      },
      {
        tag: 'Göbeklitepe',
        title: 'İlk Tapınak Yapısı',
        text: 'Şanlıurfa’daki Göbeklitepe, avcı-toplayıcı topluluklarca şehir hayatından önce inşa edilmiştir.',
      },
    ],
    quiz: {
      question: 'Bitişik nizam kerpiç evleri ve damdan girilen mimarisiyle UNESCO listesindeki yerleşme hangisidir?',
      options: ['Alacahöyük', 'Yarımburgaz', 'Çatalhöyük', 'Kültepe'],
      correctIndex: 2,
      explanation:
        'Konya’daki Çatalhöyük, bitişik nizam kerpiç evleri ve damdan girilen mimarisiyle UNESCO Dünya Miras Listesi’ndedir.',
    },
  },
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 0, title: 'Giriş' },
  { id: 1, title: 'Yerleşme Kavramı ve Tarihsel Süreç' },
  { id: 2, title: 'Coğrafi Faktörler' },
  { id: 3, title: 'Türkiye’de Yerleşmeler' },
  { id: 4, title: 'Tarihî Yerleşme Odakları' },
  { id: 5, title: 'Kapanış' },
];

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    text:
      'İnsanlar binlerce yıl önce mağaralarda sığınarak başladı; bugün ise milyonların yaşadığı metropollerde yaşıyor. Bu yolculukta yerleşme yerini ne belirledi? Hazırsan Yerleşmelerin Kuruluşu ve Gelişimi konusunu birlikte keşfedelim.',
    transition: 'iris-reveal',
    pauseAfterSec: 0.7,
  },

  // BÖLÜM 1: YERLEŞME KAVRAMI VE TARİHSEL SÜREÇ
  {
    id: 'c1-bumper',
    chapterId: 1,
    cue: 'bumper',
    text:
      'Birinci bölümde, yerleşme kavramını ve Paleolitik Çağ’dan Sanayi Devrimi’ne uzanan tarihsel süreci inceliyoruz.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c1-concept',
    chapterId: 1,
    cue: 'c1-concept',
    text:
      'Yerleşme, insanların barınma, korunma ve sosyoekonomik ihtiyaçlarını sürdürdükleri alanları ifade eder. Tarih boyunca insanlar yaşadıkları mekânlarda doğal koşullara ve ekonomik faaliyetlerine göre farklı yerleşmeler kurmuşlardır.',
    transition: 'camera-pan',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-paleolithic',
    chapterId: 1,
    cue: 'c1-paleolithic',
    text:
      'Paleolitik Çağ döneminde insanlar doğadan avcılık ve toplayıcılık yaparak göçebe yaşam sürdürdü. Olumsuz iklim koşullarından ve tehlikelerden korunmak amacıyla mağaralar, kaya oyukları ve ağaç kovukları barınma alanı olarak seçildi.',
    transition: 'layered-slide',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-neolithic',
    chapterId: 1,
    cue: 'c1-neolithic',
    text:
      'Neolitik Çağ ile birlikte tarım ve hayvancılığa yönelme, ilk yerleşik hayata geçilmesini sağladı. Artık elverişli iklim koşulları, su kaynakları, av hayvanları ve barınak yapımına uygun malzemelerin varlığı yer seçiminde belirleyici oldu.',
    transition: 'scale-morph',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-metals',
    chapterId: 1,
    cue: 'c1-metals',
    text:
      'Bakır, tunç ve demir madenleri işlenmeye başladığında maden çıkarılan alanlar ile odun temini için ağaçlık bölgeler tercih edildi. Demirden saban yapılmasıyla tarım alanları genişledi, ihtiyaç fazlası ürünlerin takasıyla ticaret başladı ve ilk şehirler kuruldu.',
    transition: 'slide-left',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-industrial',
    chapterId: 1,
    cue: 'c1-industrial',
    text:
      'Sanayi Devrimi ile kurulan tesisler şehirlerin nüfus ve alansal büyümesini hızlandırdı. Sanayileşmeyle birlikte kırsaldan şehirlere göç yaşandı ve kapladığı alan büyüyen metropol şehirler ortaya çıktı.',
    transition: 'zoom-through',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-summary',
    chapterId: 1,
    cue: 'summary',
    text:
      'Kısaca özetleyelim: Paleolitik’te mağaralarda göçebe yaşam sürerken, Neolitik’te tarım yerleşik hayatı başlattı; madenler ve ticaret şehirleri doğurdu, Sanayi Devrimi ise metropolleri büyüttü.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-quiz-q',
    chapterId: 1,
    cue: 'quiz-question',
    text:
      'Peki, insanların ilk yerleşik hayata geçmesini sağlayan temel gelişme hangisidir? A şıkkı, sanayi tesislerinin kurulması ve göç. B şıkkı, tarım ve hayvancılığa yönelme. C şıkkı, madenlerin işlenip saban yapılması. D şıkkı, deniz alanlarının doldurulması.',
    transition: 'crossfade',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c1-quiz-think',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4.0,
  },
  {
    id: 'c1-quiz-a',
    chapterId: 1,
    cue: 'quiz-answer',
    text:
      'Doğru cevap B şıkkı. Neolitik Çağ’da tarım ve hayvancılığa geçilmesi, insanların sürekli aynı alanda yaşamasını ve ilk yerleşik hayatı başlatmıştır.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 2: COĞRAFİ FAKTÖRLER
  {
    id: 'c2-bumper',
    chapterId: 2,
    cue: 'bumper',
    text:
      'İkinci bölümde, yerleşme yeri seçiminde ve gelişiminde etkili olan doğal ve beşerî faktörleri dünya haritası üzerinde inceliyoruz.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c2-world-climate',
    chapterId: 2,
    cue: 'c2-world-climate',
    text:
      'Doğal faktörlerin başında iklim gelir. İklimin elverişli olduğu orta kuşak karaları yoğun yerleşmeye sahne olurken; kutup bölgeleri, çöller ve Ekvator çevresi seyrek nüfusludur. Ayrıca kara ve denizlerin dağılışı nedeniyle Kuzey Yarım Küre’de yerleşmeler Güney Yarım Küre’ye göre çok daha fazladır.',
    transition: 'camera-pan',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-topo-water',
    chapterId: 2,
    cue: 'c2-topo-water',
    text:
      'Yükselti ve topoğrafya da belirleyicidir. Engebenin az olduğu düzlüklerde yerleşme yoğunken dağlık alanlarda sınırlıdır. Tatlı su kaynakları ve verimli toprak yapısı ise tarih boyunca yerleşmeleri kendine çekmiştir.',
    transition: 'layered-slide',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-vegetation',
    chapterId: 2,
    cue: 'c2-vegetation',
    text:
      'Bitki örtüsü açısından Amazon ve Kongo havzalarındaki gür yağmur ormanları yerleşmeyi sınırlandırır. Yoğun bitki dokusu ve zorlu koşullar bu alanlarda yerleşmelerin seyrek kalmasına neden olur.',
    transition: 'iris-reveal',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-human-tech',
    chapterId: 2,
    cue: 'c2-human-tech',
    text:
      'Beşerî faktörler kapsamındaki ekonomik faaliyetler, ulaşım olanakları ve göçler yerleşmelerin büyümesini sağlar. Bilim ve teknoloji sayesinde deniz alanları doldurularak yeni yerleşmeler kurulabilir. Ulaşımı gelişmiş ve ekonomik çeşitliliğe sahip alanlar göç alarak genişlerken olumsuz koşullara sahip yerler göç vererek küçülür.',
    transition: 'scale-morph',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-summary',
    chapterId: 2,
    cue: 'summary',
    text:
      'Özetle; orta kuşak iklimi, düzlükler, tatlı su ve verimli toprak yerleşmeyi çekerken; kutup, çöl ve gür ormanlar sınırlandırır. Ulaşım, ekonomi ve teknoloji ise şehirleri büyütür.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-quiz-q',
    chapterId: 2,
    cue: 'quiz-question',
    text:
      'Aşağıdaki alanlardan hangisi gür bitki örtüsü nedeniyle yerleşmeyi sınırlandırır? A şıkkı, orta kuşak akarsu ovaları. B şıkkı, deniz dolgu alanları. C şıkkı, Amazon ve Kongo havzaları. D şıkkı, ulaşımı gelişmiş kıyı şehirleri.',
    transition: 'crossfade',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c2-quiz-think',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4.0,
  },
  {
    id: 'c2-quiz-a',
    chapterId: 2,
    cue: 'quiz-answer',
    text:
      'Doğru cevap C şıkkı. Amazon ve Kongo havzalarındaki gür yağmur ormanları yerleşmenin gelişimini sınırlandıran doğal bir faktördür.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 3: TÜRKİYE'DE YERLEŞMELER
  {
    id: 'c3-bumper',
    chapterId: 3,
    cue: 'bumper',
    text:
      'Üçüncü bölümde, Türkiye’de yerleşme yoğunluğunun dağılışını, kır ve şehir tiplerini ve köy altı yerleşmelerini inceliyoruz.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c3-turkey-density',
    chapterId: 3,
    cue: 'c3-turkey-density',
    text:
      'Türkiye’de yerleşme yoğunluğu batıdan doğuya ve kıyıdan iç kesimlere gidildikçe genel olarak azalır. Sıcaklık ve yağışın elverişli olduğu kıyı kesimlerinde yerleşmeler yoğun, dağlık ve engebeli alanlarda ise seyrektir.',
    transition: 'camera-pan',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-rural-urban',
    chapterId: 3,
    cue: 'c3-rural-urban',
    text:
      'Türkiye’de yerleşmeler kır ve şehir olarak ikiye ayrılır. Nüfusu on binden az olan ve temel geçim kaynağı tarım ile hayvancılık olan kasaba, köy ve köy altı alanları kır yerleşmesidir. Şehirler ise nüfusa göre küçük, orta, büyük ve metropol olarak sınıflanır; nüfusun büyük kısmı sanayi, ticaret ve hizmet sektörlerinde çalışır.',
    transition: 'layered-slide',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-subvillage',
    chapterId: 3,
    cue: 'c3-subvillage',
    text:
      'İdari olarak köye bağlı köy altı yerleşmeleri sürekli ve geçici olarak ayrılır. Mahalle ve mezra yıl boyu kullanılan sürekli yerleşmelerken; yayla, oba ve kom belirli dönemlerde yararlanılan geçici yerleşmelerdir.',
    transition: 'slide-left',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-summary',
    chapterId: 3,
    cue: 'summary',
    text:
      'Bu bölümün özeti: Türkiye’de yoğunluk kıyıdan içeri ve batıdan doğuya azalır. Köy altı yerleşmelerinden mahalle ve mezra sürekli; yayla, oba ve kom ise geçicidir.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-quiz-q',
    chapterId: 3,
    cue: 'quiz-question',
    text:
      'Türkiye’de idari olarak köye bağlı yerleşmelerden hangileri geçici köy altı yerleşmesidir? A şıkkı, mahalle ve mezra. B şıkkı, yayla, oba ve kom. C şıkkı, kasaba ve köy. D şıkkı, mezra ve kasaba.',
    transition: 'crossfade',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c3-quiz-think',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4.0,
  },
  {
    id: 'c3-quiz-a',
    chapterId: 3,
    cue: 'quiz-answer',
    text:
      'Doğru cevap B şıkkı. Mahalle ve mezra sürekli kullanılan yerleşmelerken; yayla, oba ve kom belirli dönemlerde yararlanılan geçici yerleşmelerdir.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 4: ANADOLU'NUN TARİHÎ YERLEŞME ODAKLARI
  {
    id: 'c4-bumper',
    chapterId: 4,
    cue: 'bumper',
    text:
      'Dördüncü bölümde, Anadolu’daki ilk mağara ve höyük yerleşmelerini, Çatalhöyük’ü ve Göbeklitepe’yi harita üzerinde tanıyoruz.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c4-anatolia-map',
    chapterId: 4,
    cue: 'c4-anatolia-map',
    text:
      'Anadolu’da ilk insanlar Beldibi, Yarımburgaz, Çarkını ve Üçağızlı gibi mağara yerleşmelerinde barındı. Yerleşik hayata geçişle birlikte Çatalhöyük, Alacahöyük, Yassıhöyük, Aşıklıhöyük, Arslantepe ve Kültepe gibi höyük yerleşmeleri kuruldu.',
    transition: 'camera-pan',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c4-catalhoyuk',
    chapterId: 4,
    cue: 'c4-catalhoyuk',
    text:
      'Konya’daki Çatalhöyük, birbirine bitişik nizam kerpiç evleri ve sokaksız dokusuyla dikkat çeker. Evlere damdan merdivenle girilen bu özgün mimari, Çatalhöyük’ü UNESCO Dünya Miras Listesi’ne taşımıştır.',
    transition: 'scale-morph',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c4-gobeklitepe',
    chapterId: 4,
    cue: 'c4-gobeklitepe',
    text:
      'Şanlıurfa’daki Göbeklitepe ise tarihin bilinen önemli dönüm noktalarından biridir. Avcı-toplayıcı topluluklar tarafından şehir hayatından önce inşa edilen ilk tapınak yapısı olma özelliğini taşır.',
    transition: 'iris-reveal',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c4-summary',
    chapterId: 4,
    cue: 'summary',
    text:
      'Anadolu’nun tarihî mirası Beldibi ve Yarımburgaz gibi mağaralarla başladı; höyüklerle büyüdü. Çatalhöyük UNESCO listesindeki bitişik mimarisiyle, Göbeklitepe ise şehir öncesi ilk tapınak yapısıyla öne çıkar.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c4-quiz-q',
    chapterId: 4,
    cue: 'quiz-question',
    text:
      'Bitişik nizam kerpiç evleri ve damdan girilen mimarisiyle UNESCO Dünya Miras Listesi’nde yer alan yerleşme hangisidir? A şıkkı, Alacahöyük. B şıkkı, Yarımburgaz. C şıkkı, Çatalhöyük. D şıkkı, Kültepe.',
    transition: 'crossfade',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c4-quiz-think',
    chapterId: 4,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4.0,
  },
  {
    id: 'c4-quiz-a',
    chapterId: 4,
    cue: 'quiz-answer',
    text:
      'Doğru cevap C şıkkı. Konya’daki Çatalhöyük, bitişik nizam kerpiç evleri ve damdan girilen mimarisiyle UNESCO Dünya Miras Listesi’nde yer alır.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 5,
    cue: 'outro',
    text:
      'Mağaralardaki ilk barınaklardan verimli ovalardaki höyüklere, köylerden dev metropollere kadar her yerleşme doğanın ve insanın ortak izini taşır. DersTakip ile bir sonraki derste görüşmek üzere.',
    transition: 'zoom-through',
    pauseAfterSec: 0.8,
  },
];
