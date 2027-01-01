import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'enerji-kaynaklari',
  topicRoute: '/10-sinif/fizik/enerji/enerji-kaynaklari',
  title: 'Enerji Kaynakları',
  grade: '10. Sınıf',
  lesson: 'Fizik',
  outcome:
    'Yenilenebilen ve yenilenemeyen enerji kaynaklarının özelliklerini, avantajlarını, dezavantajlarını ve enerji verimliliğini inceler.',
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 1, title: 'Yenilenemeyen Enerji' },
  { id: 2, title: 'Yenilenebilen Enerji' },
  { id: 3, title: 'Güneş ve Santraller' },
  { id: 4, title: 'Enerji Verimliliği' },
];

export const CHAPTER_SUBTITLES: Record<number, string> = {
  1: 'Tükenen kaynaklar, sera etkisi ve karbon ayak izi',
  2: 'Doğanın sürekli akışı ve El-Cezeri’nin su makineleri',
  3: 'Enerjinin temel kaynağı ve elektrik üretim zinciri',
  4: 'Isı yalıtımı, LED, A sınıfı etiket ve rejeneratif fren',
};

export const SUMMARY_DATA: Record<
  number,
  { kicker: string; heading: string; accent: string; points: { label: string; detail: string }[] }
> = {
  1: {
    kicker: 'Bölüm 1 Özeti',
    heading: 'Yenilenemeyen Enerji ve Çevresel Etkiler',
    accent: '#B45309',
    points: [
      {
        label: 'Yavaş Oluşum',
        detail: 'Oluşum hızı tüketim hızından çok yavaştır; yeniden oluşması milyonlarca yıl alır.',
      },
      {
        label: 'Başlıca Türler',
        detail: 'Kömür, petrol ve doğal gaz gibi fosil yakıtlar ile nükleer enerji bu gruptadır.',
      },
      {
        label: 'Sera Etkisi ve Ayak İzi',
        detail: 'Yanan fosil yakıtlar CO₂, su buharı ve metan salar; toplam karşılık karbon ayak izidir.',
      },
    ],
  },
  2: {
    kicker: 'Bölüm 2 Özeti',
    heading: 'Yenilenebilen Enerji Kaynakları',
    accent: '#047857',
    points: [
      {
        label: 'Sürekli Doğal Akış',
        detail: 'Doğada kısa sürede kendiliğinden yenilenir, kullanıldıkça tükenmez ve çevre dostudur.',
      },
      {
        label: 'Yedi Ana Kaynak',
        detail: 'Güneş, rüzgâr, hidroelektrik, biyokütle, jeotermal, dalga ve hidrojen enerjisi.',
      },
      {
        label: 'Tarihsel Kullanım',
        detail: 'XII. yüzyılda El-Cezeri su makineleriyle su ve rüzgâr gücünü etkin kullandı.',
      },
    ],
  },
  3: {
    kicker: 'Bölüm 3 Özeti',
    heading: 'Enerji Kaynağı Olarak Güneş ve Santraller',
    accent: '#1D4ED8',
    points: [
      {
        label: 'Güneş Temelli Kaynaklar',
        detail: 'Rüzgâr, su döngüsü ve biyokütlenin temel kaynağı Güneş enerjisidir.',
      },
      {
        label: 'İki İstisna',
        detail: 'Nükleer enerji ve jeotermal enerji, Güneş’ten bağımsız kaynaklardır.',
      },
      {
        label: 'Dönüşüm Zinciri',
        detail: 'Akışkanın kinetik enerjisi → türbinde mekanik enerji → jeneratörde elektrik enerjisi.',
      },
    ],
  },
  4: {
    kicker: 'Bölüm 4 Özeti',
    heading: 'Enerji Verimliliği ve Verimli Kullanım',
    accent: '#0F766E',
    points: [
      {
        label: 'Enerji Verimliliği',
        detail: 'Tüketilen enerjiyi azaltırken aynı hizmet veya üretimi elde etmektir.',
      },
      {
        label: 'Evde Tasarruf',
        detail: 'Isı yalıtımı, LED lambalar ve A sınıfı enerji etiketli cihazlar kayıpları azaltır.',
      },
      {
        label: 'Rejeneratif Frenleme',
        detail: 'Elektrikli araçlarda yavaşlarken kinetik enerji elektriğe çevrilip bataryaya aktarılır.',
      },
    ],
  },
};

export interface QuizQuestionData {
  question: string;
  options: { letter: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctLetter: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const QUIZ_DATA: Record<number, QuizQuestionData> = {
  1: {
    question:
      'İnsani faaliyetler sonucunda atmosfere salınan sera gazlarının karbondioksit cinsinden karşılığına ne ad verilir?',
    options: [
      { letter: 'A', text: 'Biyokütle dengesi' },
      { letter: 'B', text: 'Karbon ayak izi' },
      { letter: 'C', text: 'Enerji verimliliği' },
      { letter: 'D', text: 'Sera yalıtımı' },
    ],
    correctLetter: 'B',
    explanation:
      'Fosil yakıtların yanmasıyla salınan sera gazlarının CO₂ cinsinden toplam karşılığı karbon ayak izi olarak adlandırılır.',
  },
  2: {
    question:
      'Aşağıdakilerden hangisi kullanıldıkça tükenmeyen, yenilenebilen enerji kaynaklarından biri değildir?',
    options: [
      { letter: 'A', text: 'Jeotermal enerji' },
      { letter: 'B', text: 'Dalga enerjisi' },
      { letter: 'C', text: 'Doğal gaz' },
      { letter: 'D', text: 'Hidrojen enerjisi' },
    ],
    correctLetter: 'C',
    explanation:
      'Doğal gaz bir fosil yakıttır; oluşması milyonlarca yıl sürdüğü için yenilenemeyen enerji kaynağıdır.',
  },
  3: {
    question:
      'Aşağıdaki enerji kaynakları çiftlerinden hangisinin temel kaynağı Güneş değildir?',
    options: [
      { letter: 'A', text: 'Rüzgâr ve biyokütle' },
      { letter: 'B', text: 'Hidroelektrik ve rüzgâr' },
      { letter: 'C', text: 'Nükleer ve jeotermal' },
      { letter: 'D', text: 'Biyokütle ve hidroelektrik' },
    ],
    correctLetter: 'C',
    explanation:
      'Nükleer enerji atom çekirdeğinin bölünmesinden, jeotermal enerji ise yer altındaki ısıdan elde edilir; Güneş kaynaklı değildir.',
  },
  4: {
    question:
      'Elektrikli araçlarda rejeneratif frenleme teknolojisi hangi enerji dönüşümünü gerçekleştirir?',
    options: [
      { letter: 'A', text: 'Kimyasal enerjiyi ısı enerjisine çevirir' },
      { letter: 'B', text: 'Kinetik enerjiyi elektrik enerjisine çevirip bataryayı şarj eder' },
      { letter: 'C', text: 'Elektrik enerjisini tamamen ses enerjisine dönüştürür' },
      { letter: 'D', text: 'Potansiyel enerjiyi yakıt deposuna aktarır' },
    ],
    correctLetter: 'B',
    explanation:
      'Araç yavaşlarken tekerleklerdeki kinetik enerji elektrik enerjisine dönüştürülür ve bataryaya geri depolanır.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    transition: 'iris-reveal',
    text: 'Işığımızdan ulaşımımıza kadar her an enerji harcıyoruz. Peki kullandığımız bu enerji nereden geliyor ve ne kadarı gerçekten sürdürülebilir?',
  },
  {
    id: 'intro-2',
    chapterId: 0,
    cue: 'intro',
    pauseAfterSec: 0.7,
    text: 'Bu derste yenilenemeyen ve yenilenebilen enerji kaynaklarını, Güneş’in belirleyici rolünü ve enerji verimliliğini adım adım keşfedeceğiz.',
  },

  // BÖLÜM 1: YENİLENEMEYEN ENERJİ
  {
    id: 'b1-bumper',
    chapterId: 1,
    cue: 'bumper',
    transition: 'camera-pan',
    pauseAfterSec: 0.8,
    text: 'Birinci bölüm: Yenilenemeyen enerji kaynakları ve çevresel etkileri.',
  },
  {
    id: 'c1-time-1',
    chapterId: 1,
    cue: 'c1-timescale',
    transition: 'masked-reveal',
    text: 'Oluşum hızı tüketim hızına göre son derece yavaş olan kaynaklara yenilenemeyen enerji kaynakları denir.',
  },
  {
    id: 'c1-time-2',
    chapterId: 1,
    cue: 'c1-timescale',
    text: 'Bu kaynaklar tüketildikçe tükenir; çünkü yer altında tekrar oluşmaları milyonlarca yıl alır.',
  },
  {
    id: 'c1-src-1',
    chapterId: 1,
    cue: 'c1-sources',
    transition: 'slide-left',
    text: 'Fosil yakıtlar grubundaki kömür, petrol ve doğal gaz yenilenemeyen kaynakların başlıca örnekleridir.',
  },
  {
    id: 'c1-src-2',
    chapterId: 1,
    cue: 'c1-sources',
    text: 'Atom çekirdeğinin bölünmesiyle elde edilen nükleer enerji de rezervleri sınırlı olduğu için bu grupta yer alır.',
  },
  {
    id: 'c1-gh-1',
    chapterId: 1,
    cue: 'c1-greenhouse',
    transition: 'zoom-through',
    text: 'Fosil yakıtların yanması sonucunda atmosfere karbondioksit, su buharı ve metan gazları salınır.',
  },
  {
    id: 'c1-gh-2',
    chapterId: 1,
    cue: 'c1-greenhouse',
    text: 'Atmosferde biriken bu gazlar ısıyı tutarak sera etkisi oluşturur ve küresel ısınmaya yol açar.',
  },
  {
    id: 'c1-gh-3',
    chapterId: 1,
    cue: 'c1-greenhouse',
    text: 'İnsani faaliyetlerle atmosfere salınan sera gazlarının karbondioksit cinsinden karşılığına ise karbon ayak izi denir.',
  },
  {
    id: 'c1-sum',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.7,
    text: 'Birinci bölümün özetinde üç nokta öne çıkar: Birincisi, yenilenemeyen kaynakların oluşumu milyonlarca yıl sürdüğü için tüketildikçe tükenir. İkincisi, kömür, petrol, doğal gaz ve nükleer enerji bu gruptadır. Üçüncüsü, fosil yakıtların yanması sera gazlarını ve karbon ayak izini büyütür.',
  },
  {
    id: 'c1-q',
    chapterId: 1,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Soruya bakalım: İnsani faaliyetler sonucunda atmosfere salınan sera gazlarının karbondioksit cinsinden karşılığına ne ad verilir? A) Biyokütle dengesi. B) Karbon ayak izi. C) Enerji verimliliği. D) Sera yalıtımı.',
  },
  {
    id: 'c1-think',
    chapterId: 1,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Düşünmek için birkaç saniyeniz var.',
  },
  {
    id: 'c1-ans',
    chapterId: 1,
    cue: 'quiz-answer',
    pauseAfterSec: 0.6,
    text: 'Doğru cevap; B seçeneği, karbon ayak izi. Fosil yakıt kullanımı arttıkça atmosfere salınan sera gazlarının toplam etkisi de büyür.',
  },

  // BÖLÜM 2: YENİLENEBİLEN ENERJİ
  {
    id: 'b2-bumper',
    chapterId: 2,
    cue: 'bumper',
    transition: 'layered-slide',
    pauseAfterSec: 0.8,
    text: 'İkinci bölüm: Yenilenebilen enerji kaynakları.',
  },
  {
    id: 'c2-flow-1',
    chapterId: 2,
    cue: 'c2-nature-flow',
    transition: 'iris-reveal',
    text: 'Doğada kısa sürede kendiliğinden yenilenebilen, kullanıldıkça tükenmeyen ve çevre dostu kaynaklara yenilenebilen enerji kaynakları denir.',
  },
  {
    id: 'c2-flow-2',
    chapterId: 2,
    cue: 'c2-nature-flow',
    text: 'Bu kaynaklar yer altındaki sınırlı rezervlerden değil, sürekli bir doğal akıştan elde edilir.',
  },
  {
    id: 'c2-types-1',
    chapterId: 2,
    cue: 'c2-types',
    transition: 'camera-pan',
    text: 'Güneş, rüzgâr, hidroelektrik ve biyokütle enerjisi başlıca yenilenebilen kaynaklar arasındadır.',
  },
  {
    id: 'c2-types-2',
    chapterId: 2,
    cue: 'c2-types',
    text: 'Jeotermal, dalga ve hidrojen enerjisi de doğanın sunduğu temiz ve yenilenebilir enerji türleridir.',
  },
  {
    id: 'c2-cez-1',
    chapterId: 2,
    cue: 'c2-cezeri',
    transition: 'scale-morph',
    text: 'Doğal akışlardan yararlanma fikri çok eskidir. XII. yüzyılda El-Cezeri tarafından tasarlanan su makineleriyle su ve rüzgâr gücü etkin biçimde kullanılmıştır.',
  },
  {
    id: 'c2-sum',
    chapterId: 2,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.7,
    text: 'İkinci bölümü özetleyelim: Birincisi, yenilenebilen kaynaklar kısa sürede kendini yeniler ve tükenmez. İkincisi, güneş, rüzgâr, hidroelektrik, biyokütle, jeotermal, dalga ve hidrojen yedi ana kaynaktır. Üçüncüsü, on ikinci yüzyılda El-Cezeri su makineleriyle doğal akış gücünü etkin biçimde kullanmıştır.',
  },
  {
    id: 'c2-q',
    chapterId: 2,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Hızlı kontrol: Aşağıdakilerden hangisi kullanıldıkça tükenmeyen, yenilenebilen enerji kaynaklarından biri değildir? A) Jeotermal enerji. B) Dalga enerjisi. C) Doğal gaz. D) Hidrojen enerjisi.',
  },
  {
    id: 'c2-think',
    chapterId: 2,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Şıkları inceleyip doğru seçeneği bulun.',
  },
  {
    id: 'c2-ans',
    chapterId: 2,
    cue: 'quiz-answer',
    pauseAfterSec: 0.6,
    text: 'Doğru cevap; C seçeneği, doğal gaz. Doğal gaz bir fosil yakıt olduğu için yenilenemeyen enerji kaynağıdır.',
  },

  // BÖLÜM 3: GÜNEŞ VE SANTRALLER
  {
    id: 'b3-bumper',
    chapterId: 3,
    cue: 'bumper',
    transition: 'camera-pan',
    pauseAfterSec: 0.8,
    text: 'Üçüncü bölüm: Enerji kaynağı olarak Güneş ve santrallerde enerji dönüşümü.',
  },
  {
    id: 'c3-sun-1',
    chapterId: 3,
    cue: 'c3-sun-origin',
    transition: 'masked-reveal',
    text: 'Nükleer ve jeotermal enerji dışındaki tüm enerji kaynaklarının temel kaynağı Güneş’tir.',
  },
  {
    id: 'c3-sun-2',
    chapterId: 3,
    cue: 'c3-sun-origin',
    text: 'Rüzgârın oluşumu, su döngüsü ve bitkilerden elde edilen biyokütle enerjisinin tamamı Güneş’e dayanır.',
  },
  {
    id: 'c3-turb-1',
    chapterId: 3,
    cue: 'c3-turbine-chain',
    transition: 'slide-left',
    text: 'Santrallerde su ya da buhar gibi bir akışkanın kinetik enerjisi türbin kanatlarını döndürerek mekanik enerjiye dönüştürülür.',
  },
  {
    id: 'c3-turb-2',
    chapterId: 3,
    cue: 'c3-turbine-chain',
    text: 'Ardından türbine bağlı jeneratör bu mekanik enerjiyi elektrik enerjisine çevirir ve şebekeye iletir.',
  },
  {
    id: 'c3-sum',
    chapterId: 3,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.7,
    text: 'Üçüncü bölümü özetleyelim: Birincisi, rüzgâr, su döngüsü ve biyokütlenin temel kaynağı Güneş’tir. İkincisi, nükleer ve jeotermal enerji Güneş’ten bağımsız iki istisnadır. Üçüncüsü, santrallerde enerji akışkanın kinetik enerjisinden türbine, oradan jeneratörle elektriğe dönüşür.',
  },
  {
    id: 'c3-q',
    chapterId: 3,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Soru: Aşağıdaki enerji kaynakları çiftlerinden hangisinin temel kaynağı Güneş değildir? A) Rüzgâr ve biyokütle. B) Hidroelektrik ve rüzgâr. C) Nükleer ve jeotermal. D) Biyokütle ve hidroelektrik.',
  },
  {
    id: 'c3-think',
    chapterId: 3,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Cevabı belirlemek için düşünün.',
  },
  {
    id: 'c3-ans',
    chapterId: 3,
    cue: 'quiz-answer',
    pauseAfterSec: 0.6,
    text: 'Doğru cevap; C seçeneği, nükleer ve jeotermal enerji. Bu iki kaynak Güneş ışınlarına dayanmaz.',
  },

  // BÖLÜM 4: ENERJİ VERİMLİLİĞİ
  {
    id: 'b4-bumper',
    chapterId: 4,
    cue: 'bumper',
    transition: 'layered-slide',
    pauseAfterSec: 0.8,
    text: 'Dördüncü bölüm: Enerji verimliliği ve günlük yaşamda verimli kullanım.',
  },
  {
    id: 'c4-eff-1',
    chapterId: 4,
    cue: 'c4-efficiency',
    transition: 'zoom-through',
    text: 'Tüketilen enerji miktarını azaltırken aynı hizmet veya üretimi elde etmeye enerji verimliliği denir.',
  },
  {
    id: 'c4-eff-2',
    chapterId: 4,
    cue: 'c4-efficiency',
    text: 'Binalara ısı yalıtımı yaptırmak ve akkor lambalar yerine LED lamba tercih etmek enerji kayıplarını en aza indirir.',
  },
  {
    id: 'c4-lbl-1',
    chapterId: 4,
    cue: 'c4-label-a',
    transition: 'masked-reveal',
    text: 'Ev aletlerinde A sınıfı enerji etiketi taşıyan cihazları seçmek elektrik tüketiminde ciddi tasarruf sağlar.',
  },
  {
    id: 'c4-reg-1',
    chapterId: 4,
    cue: 'c4-regen',
    transition: 'camera-pan',
    text: 'Elektrikli araçlardaki rejeneratif frenleme teknolojisi, araç yavaşlarken kinetik enerjiyi tekrar elektrik enerjisine çevirir.',
  },
  {
    id: 'c4-reg-2',
    chapterId: 4,
    cue: 'c4-regen',
    text: 'Böylece frenleme sırasında ısı olarak kaybolacak enerji bataryayı yeniden şarj etmekte kullanılır.',
  },
  {
    id: 'c4-sum',
    chapterId: 4,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.7,
    text: 'Dördüncü bölümü özetleyelim: Birincisi, enerji verimliliği daha az enerjiyle aynı işi elde etmektir. İkincisi, evde ısı yalıtımı, LED lambalar ve A sınıfı cihazlar kayıpları azaltır. Üçüncüsü, elektrikli araçlarda rejeneratif frenleme kinetik enerjiyi elektriğe çevirip bataryayı şarj eder.',
  },
  {
    id: 'c4-q',
    chapterId: 4,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Son soru: Elektrikli araçlarda rejeneratif frenleme teknolojisi hangi enerji dönüşümünü gerçekleştirir? A) Kimyasal enerjiyi ısı enerjisine çevirir. B) Kinetik enerjiyi elektrik enerjisine çevirip bataryayı şarj eder. C) Elektrik enerjisini tamamen ses enerjisine dönüştürür. D) Potansiyel enerjiyi yakıt deposuna aktarır.',
  },
  {
    id: 'c4-think',
    chapterId: 4,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Kısa bir süre düşünün.',
  },
  {
    id: 'c4-ans',
    chapterId: 4,
    cue: 'quiz-answer',
    pauseAfterSec: 0.6,
    text: 'Doğru cevap; B seçeneği. Araç yavaşlarken kinetik enerji elektrik enerjisine çevrilir ve bataryayı şarj eder.',
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 4,
    cue: 'outro',
    transition: 'iris-reveal',
    pauseAfterSec: 0.9,
    text: 'Sınırlı fosil yakıtların farkında olmak, yenilenebilen kaynaklara yönelmek ve enerjiyi verimli kullanmak geleceğimiz için en güçlü fizik bilgisidir.',
  },
];
