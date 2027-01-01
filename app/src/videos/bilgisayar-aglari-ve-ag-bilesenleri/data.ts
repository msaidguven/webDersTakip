import type {
  VideoChapterMeta,
  VideoLessonDefinition,
  VideoSentence,
} from '@/app/src/video-core/types';

export const PALETTE = {
  // Mat Çelik–Laboratuvar Grisi (gündüz sınıf/akıllı tahta dostu)
  bgTop: '#DCE3EC',
  bgBottom: '#CBD5E1',
  gridLine: 'rgba(15, 23, 42, 0.065)',

  // Tarihî bölüm için sıcak parşömen vurgusu
  historyTop: '#ECE6DA',
  historyBottom: '#DFD7C8',

  // Veri merkezi / karbon sahnesi için mat arduvaz koyu istisna
  slateTop: '#1E293B',
  slateBottom: '#263547',

  // Mürekkep ve yüzeyler
  ink: '#0F172A',
  inkSoft: '#334155',
  inkLight: '#F8FAFC',
  inkLightSoft: '#CBD5E1',
  surface: '#F1F5F9',
  surfaceWarm: '#F5F0E6',
  border: '#94A3B8',

  // Anlamsal sinyal renkleri
  teal: '#0F766E',
  cyan: '#0284C7',
  indigo: '#4338CA',
  amber: '#B45309',
  amberBright: '#D97706',
  coral: '#B91C1C',
  green: '#15803D',
  slateMuted: '#475569',
} as const;

export const VIDEO_META: Omit<
  VideoLessonDefinition,
  'chapters' | 'sentences' | 'SceneComponent'
> = {
  slug: 'bilgisayar-aglari-ve-ag-bilesenleri',
  topicRoute:
    '/5-sinif/bilisim-teknolojileri-ve-yazilim/bilgisayar-aglari-ve-iletisim/bilgisayar-aglari-ve-ag-bilesenleri',
  title: 'Bilgisayar Ağları ve Ağ Bileşenleri',
  grade: '5. Sınıf',
  lesson: 'Bilişim Teknolojileri ve Yazılım',
  outcome:
    'Bilgisayar ağlarının gelişimini, kullanım amaçlarını, temel bileşenlerini, veri iletimini, dijital karbon ayak izini ve bilgi doğrulama süreçlerini açıklar.',
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 1, title: 'İletişimin Tarihsel Gelişimi' },
  { id: 2, title: 'Bilgisayar Ağı ve Amaçları' },
  { id: 3, title: 'Temel Ağ Bileşenleri' },
  { id: 4, title: 'Ağ Üzerinde Veri İletimi' },
  { id: 5, title: 'Enerji ve Dijital Karbon Ayak İzi' },
  { id: 6, title: 'Bilgi Toplama ve Doğrulama' },
];

export interface ChapterBumperInfo {
  number: string;
  title: string;
  subtitle: string;
  accent: string;
}

export const BUMPER_INFO: Record<number, ChapterBumperInfo> = {
  1: {
    number: '01',
    title: 'İletişimin Tarihsel Gelişimi',
    subtitle: 'Dumandan ve mektuptan dijital ağlara uzanan yolculuk',
    accent: PALETTE.amber,
  },
  2: {
    number: '02',
    title: 'Bilgisayar Ağı ve Amaçları',
    subtitle: 'Cihazları birleştiren yapı, paylaşım ve günlük yaşam örnekleri',
    accent: PALETTE.cyan,
  },
  3: {
    number: '03',
    title: 'Temel Ağ Bileşenleri',
    subtitle: 'Ağ kartı, sunucu, istemci, modem ve iletim ortamları',
    accent: PALETTE.indigo,
  },
  4: {
    number: '04',
    title: 'Ağ Üzerinde Veri İletimi',
    subtitle: 'Paketlenme, yönlendirme, birleşme ve ağ trafiği gecikmeleri',
    accent: PALETTE.teal,
  },
  5: {
    number: '05',
    title: 'Enerji ve Dijital Karbon Ayak İzi',
    subtitle: 'Sunucu merkezlerinin enerji tüketimi ve bilinçli kullanım',
    accent: PALETTE.green,
  },
  6: {
    number: '06',
    title: 'Bilgi Toplama ve Doğrulama',
    subtitle: 'Soru sorma, doğruluk kontrolü ve mantıksal çıkarım',
    accent: PALETTE.amber,
  },
};

export interface SummaryCardData {
  title: string;
  points: { label: string; detail: string; accent: string }[];
}

export const CHAPTER_SUMMARIES: Record<number, SummaryCardData> = {
  1: {
    title: '1. Bölüm Özeti: İletişimin Yolculuğu',
    points: [
      {
        label: 'Duman ve Mektup',
        detail: 'Hava şartlarına takılan sinyaller ve günler süren yazılı iletiler.',
        accent: PALETTE.amber,
      },
      {
        label: 'Telgraf ve Telefon',
        detail: 'Kablo üzerinden elektrik sinyalleri ve anlık ses aktarımı.',
        accent: PALETTE.cyan,
      },
      {
        label: 'Bilgisayar Ağları',
        detail: 'Tüm haberleşme çabalarının dijital ortamdaki güncel devamı.',
        accent: PALETTE.teal,
      },
    ],
  },
  2: {
    title: '2. Bölüm Özeti: Ağ Nedir, Ne İşe Yarar?',
    points: [
      {
        label: 'En Az İki Cihaz',
        detail: 'Bilgisayar, tablet, telefon ve yazıcıların bağlantı kurmasıyla oluşur.',
        accent: PALETTE.cyan,
      },
      {
        label: 'Üç Temel Amaç',
        detail: 'Veri paylaşımı, donanım paylaşımı ve anlık iletişim sağlar.',
        accent: PALETTE.teal,
      },
      {
        label: 'İnternet Şart Değil',
        detail: 'Yerel ağlar internet bağlantısı olmadan da dosya ve yazıcı paylaşır.',
        accent: PALETTE.indigo,
      },
    ],
  },
  3: {
    title: '3. Bölüm Özeti: Temel Ağ Bileşenleri',
    points: [
      {
        label: 'Ağ Kartı ve Veri',
        detail: 'Ağ kartı bağlantı kapısıdır; taşınan her bilgi veri olarak adlandırılır.',
        accent: PALETTE.teal,
      },
      {
        label: 'Sunucu ve İstemci',
        detail: 'Sunucu hizmet verir; kullanıcı cihazları istemci olarak talep gönderir.',
        accent: PALETTE.indigo,
      },
      {
        label: 'Modem ve Ortam',
        detail: 'Modem sinyali dijitale çevirir; kablosuz ağlar da fiziksel donanım gerektirir.',
        accent: PALETTE.cyan,
      },
    ],
  },
  4: {
    title: '4. Bölüm Özeti: Veri Nasıl Taşınır?',
    points: [
      {
        label: 'Paketlenme',
        detail: 'Büyük veri; adres ve sıra numaralı küçük paketlere bölünür.',
        accent: PALETTE.amber,
      },
      {
        label: 'Yönlendirme',
        detail: 'Yönlendiriciler paketleri farklı rotalardan hedefe ulaştırır.',
        accent: PALETTE.cyan,
      },
      {
        label: 'Trafik ve Gecikme',
        detail: 'Aynı anda yoğun gönderim yığılma ve yüklenme gecikmesi doğurur.',
        accent: PALETTE.coral,
      },
    ],
  },
  5: {
    title: '5. Bölüm Özeti: Dijital Karbon Ayak İzi',
    points: [
      {
        label: 'Sürekli Enerji',
        detail: 'Dev sunucular, soğutma sistemleri ve modemler aralıksız elektrik harcar.',
        accent: PALETTE.amberBright,
      },
      {
        label: 'Sera Gazı Etkisi',
        detail: 'Gereksiz video, dosya ve depolama karbon ayak izini büyütür.',
        accent: PALETTE.coral,
      },
      {
        label: 'Bilinçli Alışkanlık',
        detail: 'Sekmeleri ve cihazları kapatıp gereksiz dosyaları silmek izi küçültür.',
        accent: PALETTE.green,
      },
    ],
  },
  6: {
    title: '6. Bölüm Özeti: Bilgiyi Değerlendirme',
    points: [
      {
        label: 'Odaklı Soru',
        detail: 'Merak edilen konuyu tanımlayıp net sorular sormak araştırmayı yönlendirir.',
        accent: PALETTE.amber,
      },
      {
        label: 'Doğruluk Kontrolü',
        detail: 'İnternetteki her bilgi doğru değildir; farklı güvenilir kaynaklarla sınanır.',
        accent: PALETTE.coral,
      },
      {
        label: 'Mantıksal Çıkarım',
        detail: 'Sorunlarda önce modem, kablo, ağ kartı ve sunucu yoğunluğu incelenir.',
        accent: PALETTE.teal,
      },
    ],
  },
};

export interface QuizData {
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const CHAPTER_QUIZZES: Record<number, QuizData> = {
  1: {
    question:
      'İnsanların uzaktan anlık olarak sesli konuşabilmesine ilk kez hangi iletişim aracı imkân sağlamıştır?',
    options: [
      { key: 'A', text: 'Dumanla işaret verme' },
      { key: 'B', text: 'Mektup' },
      { key: 'C', text: 'Telgraf' },
      { key: 'D', text: 'Telefon' },
    ],
    correctKey: 'D',
    explanation:
      'Telefon, sesin teller aracılığıyla aktarılmasını sağlayarak uzaktan anlık konuşmayı mümkün kılmıştır.',
  },
  2: {
    question:
      'Bir okuldaki bütün bilgisayarların tek bir yazıcıyı ortaklaşa kullanabilmesi bilgisayar ağlarının hangi amacına örnektir?',
    options: [
      { key: 'A', text: 'Donanım paylaşımı' },
      { key: 'B', text: 'Enerji üretimi' },
      { key: 'C', text: 'İnternet hızını artırma' },
      { key: 'D', text: 'Ekran büyütme' },
    ],
    correctKey: 'A',
    explanation:
      'Tek bir yazıcıyı ağ üzerinden ortak kullanmak donanım paylaşımı sağlar; yer ve maliyet tasarrufu oluşturur.',
  },
  3: {
    question:
      'Dışarıdan telefon veya kablo hattıyla gelen sinyalleri cihazların anlayabileceği dijital forma dönüştüren bileşen hangisidir?',
    options: [
      { key: 'A', text: 'Yazıcı' },
      { key: 'B', text: 'Modem' },
      { key: 'C', text: 'İstemci' },
      { key: 'D', text: 'Veri paketi' },
    ],
    correctKey: 'B',
    explanation:
      'Modem çevirici bir cihazdır; dış hattan gelen sinyalleri cihazların anlayabileceği dijital yapıya dönüştürür.',
  },
  4: {
    question:
      'Ağ üzerinde taşınan bir veri paketi hedefe doğru giderken hangi bilgiler üzerinde yer alır?',
    options: [
      { key: 'A', text: 'Yalnızca dosyanın rengi ve boyutu' },
      { key: 'B', text: 'Sadece bilgisayarın markası' },
      { key: 'C', text: 'Alıcı adresi, gönderici adresi ve sıra numarası' },
      { key: 'D', text: 'Modemin elektrik tüketimi' },
    ],
    correctKey: 'C',
    explanation:
      'Paketler farklı rotalardan gelse de alıcı cihazda adres ve sıra numaraları sayesinde doğru sırayla birleştirilir.',
  },
  5: {
    question:
      'Aşağıdaki davranışlardan hangisi dijital karbon ayak izini küçültmeye yardımcı olur?',
    options: [
      { key: 'A', text: 'Gereksiz büyük dosyaları sürekli göndermek' },
      { key: 'B', text: 'Kullanılmayan sekmeleri kapatıp gereksiz dosyaları silmek' },
      { key: 'C', text: 'Tüm cihazları sürekli hazırda bekletmek' },
      { key: 'D', text: 'İzlenmeyen videoları arka planda açık bırakmak' },
    ],
    correctKey: 'B',
    explanation:
      'Kullanılmayan sekmeleri kapatmak, gereksiz dosyaları temizlemek ve cihazları tamamen kapatmak enerji tüketimini azaltır.',
  },
  6: {
    question:
      'Evdeki internet kesildiğinde ilk olarak modemin durum ışıklarını kontrol etmek hangi beceriye örnektir?',
    options: [
      { key: 'A', text: 'Bilgilerden çıkarım yapma' },
      { key: 'B', text: 'Bilgiyi sorgulamadan kabul etme' },
      { key: 'C', text: 'Veriyi paketleme' },
      { key: 'D', text: 'Donanım paylaşma' },
    ],
    correctKey: 'A',
    explanation:
      'Modemin dönüştürücü görevini bilip arızada ilk ona bakmak, doğrulanmış bilgilerden mantıksal çıkarım yapmaktır.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    transition: 'none',
    text: 'Bugün iki cihaz arasındaki görünmez köprülerin nasıl kurulduğunu keşfediyoruz. Bilgisayar ağları ve ağ bileşenleri yolculuğuna hoş geldin.',
    pauseAfterSec: 0.7,
  },

  // BÖLÜM 1 — İletişimin Tarihsel Gelişimi
  {
    id: 'ch1-bumper',
    chapterId: 1,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'Birinci bölüm: İletişimin tarihsel gelişimi ve ağlar.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch1-smoke',
    chapterId: 1,
    cue: 'smoke',
    transition: 'camera-pan',
    text: 'İnsanlar ilk dönemlerde uzaklara kısa işaretler göndermek için duman kullandı. Ancak yağmur, rüzgâr ve sis bu işaretlerin görülmesini zorlaştırdı.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch1-letter',
    chapterId: 1,
    cue: 'letter',
    transition: 'slide-left',
    text: 'Yazının gelişmesiyle mektup kalıcı bir iletişim yolu sundu; fakat alıcıya ulaşması günler hatta haftalar sürdü.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch1-telegraph',
    chapterId: 1,
    cue: 'telegraph',
    transition: 'zoom-through',
    text: 'On dokuzuncu yüzyılda telgraf, elektrik sinyallerini kablolardan çok daha hızlı taşıdı. Ardından telefon, sesin teller aracılığıyla anlık aktarılmasını sağladı.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch1-digital',
    chapterId: 1,
    cue: 'digital',
    transition: 'scale-morph',
    text: 'Tüm bu araçların ortak amacı bilgiyi bir noktadan diğerine ulaştırmaktı. Günümüzdeki bilgisayar ağları, bu çabanın dijital ortamdaki devamıdır.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch1-summary',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Kısaca toparlayalım: duman ve mektupla başlayan haberleşme, telgraf ve telefonla hızlandı, bilgisayar ağlarıyla dijital dünyaya taşındı.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch1-q',
    chapterId: 1,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru bir: İnsanların uzaktan anlık olarak sesli konuşabilmesine ilk kez hangi iletişim aracı imkân sağlamıştır? A: Dumanla işaret verme. B: Mektup. C: Telgraf. D: Telefon.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch1-think',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Düşünmek için birkaç saniyen var.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch1-ans',
    chapterId: 1,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap D: Telefon. Telefon, sesi teller aracılığıyla aktararak uzaktan anlık konuşmaya ortam hazırlamıştır.',
    pauseAfterSec: 0.8,
  },

  // BÖLÜM 2 — Bilgisayar Ağı ve Amaçları
  {
    id: 'ch2-bumper',
    chapterId: 2,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'İkinci bölüm: Bilgisayar ağı ve kullanım amaçları.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch2-min',
    chapterId: 2,
    cue: 'min-network',
    transition: 'camera-pan',
    text: 'Bilgisayar, telefon, tablet veya yazıcı gibi cihazların paylaşım için birbirine bağlanmasıyla ağ oluşur. Bir bilgisayar ağı için en az iki bilgisayarın bağlantı kurması yeterlidir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch2-purposes',
    chapterId: 2,
    cue: 'purposes',
    transition: 'zoom-through',
    text: 'Ağların üç temel amacı vardır: dosyaları doğrudan aktaran veri paylaşımı, tek bir yazıcıyı ortak kullanan donanım paylaşımı ve anlık iletişimi sağlayan iletişim.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch2-daily',
    chapterId: 2,
    cue: 'daily',
    transition: 'slide-left',
    text: 'Okul laboratuvarı, evdeki Wi-Fi ve mobil ağlar birer ağ örneğidir. Üstelik internet bağlantısı olmasa bile iki bilgisayar yerel ağ kurarak dosya ve yazıcı paylaşabilir.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch2-summary',
    chapterId: 2,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle: en az iki cihazla kurulan ağlar; veri paylaşımı, donanım paylaşımı ve iletişim sağlar, bunun için internet şart değildir.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch2-q',
    chapterId: 2,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru iki: Bir okuldaki bütün bilgisayarların tek bir yazıcıyı ortaklaşa kullanabilmesi hangi amaca örnektir? A: Donanım paylaşımı. B: Enerji üretimi. C: İnternet hızını artırma. D: Ekran büyütme.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch2-think',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Şıkları incele ve kararını ver.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch2-ans',
    chapterId: 2,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap A: Donanım paylaşımı. Bu kullanım okulda hem yer hem de maliyet tasarrufu sağlar.',
    pauseAfterSec: 0.8,
  },

  // BÖLÜM 3 — Temel Ağ Bileşenleri
  {
    id: 'ch3-bumper',
    chapterId: 3,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'Üçüncü bölüm: Temel ağ bileşenleri.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch3-nic',
    chapterId: 3,
    cue: 'nic-data',
    transition: 'zoom-through',
    text: 'Bilgisayarın ağa bağlanmasını sağlayan ethernet kartı, diğer adıyla ağ kartı, bir iletişim kapısıdır. Bu kapıdan geçen dosya, fotoğraf ve iletilerin tümüne veri denir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch3-server',
    chapterId: 3,
    cue: 'server-client',
    transition: 'camera-pan',
    text: 'Yüksek kapasiteli sunucu kesintisiz hizmet ve veri sunar. İnternet sitesini ziyaret eden tablet veya bilgisayar ise istemci konumunda hizmet talep eder.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch3-modem',
    chapterId: 3,
    cue: 'modem-media',
    transition: 'scale-morph',
    text: 'Modem, dış hattan gelen sinyalleri cihazların anlayabileceği dijital forma dönüştürür. Veriler kabloyla ya da radyo dalgalarıyla taşınır; trafiği ise ağ yazılımı yönetir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch3-missing',
    chapterId: 3,
    cue: 'wireless-missing',
    transition: 'slide-left',
    text: 'Kablosuz ağlarda da adaptör ve modem gibi fiziksel donanımlar çalışır. Bu temel bileşenlerden biri eksik olduğunda bağlantı kurulamaz ve veri aktarımı durur.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch3-summary',
    chapterId: 3,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle: ağ kartı kapıdır, sunucu hizmet verir, istemci talep eder, modem sinyali çevirir ve ağ yazılımı kuralları yönetir.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch3-q',
    chapterId: 3,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru üç: Dışarıdan gelen sinyalleri cihazların anlayabileceği dijital forma dönüştüren cihaz hangisidir? A: Yazıcı. B: Modem. C: İstemci. D: Veri paketi.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch3-think',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Cevabı zihninde seç.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch3-ans',
    chapterId: 3,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap B: Modem. Modem, telefon veya kablo hatlarından gelen sinyalleri dijital forma çevirir.',
    pauseAfterSec: 0.8,
  },

  // BÖLÜM 4 — Ağ Üzerinde Veri İletimi
  {
    id: 'ch4-bumper',
    chapterId: 4,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'Dördüncü bölüm: Ağ üzerinde veri iletimi.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch4-packet',
    chapterId: 4,
    cue: 'packetize',
    transition: 'zoom-through',
    text: 'İletiler ağda tek parça taşınmaz. Paketlenme aşamasında büyük veri küçük paketlere bölünür ve her pakete alıcı adresi, gönderici adresi ve sıra numarası yazılır.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch4-route',
    chapterId: 4,
    cue: 'route',
    transition: 'camera-pan',
    text: 'Yönlendirme aşamasında ağdaki cihazlar en uygun rotayı belirler. Aynı veriye ait paketler hedefe farklı yollardan ilerleyebilir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch4-reassemble',
    chapterId: 4,
    cue: 'reassemble',
    transition: 'scale-morph',
    text: 'Alıcıya ulaşan paketler farklı sıralarla gelse bile sıra numaralarına göre kontrol edilir ve birleştirilerek özgün veri yeniden oluşturulur.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch4-traffic',
    chapterId: 4,
    cue: 'traffic',
    transition: 'slide-left',
    text: 'Aynı anda çok sayıda cihaz yoğun veri gönderdiğinde ağ trafiği oluşur. İletim noktalarındaki yığılma, sayfaların geç yüklenmesine ve videoların duraklamasına yol açar.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch4-summary',
    chapterId: 4,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle: veri paketlenir, yönlendirilir ve alıcıda sıra numarasına göre birleşir. Yoğun trafik ise gecikmeye neden olur.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch4-q',
    chapterId: 4,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru dört: Bir veri paketinin üzerinde hangi bilgiler yer alır? A: Yalnızca rengi ve boyutu. B: Sadece bilgisayarın markası. C: Alıcı adresi, gönderici adresi ve sıra numarası. D: Modemin elektrik tüketimi.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch4-think',
    chapterId: 4,
    cue: 'quiz-think',
    text: 'Biraz düşün, az sonra cevabı açıyoruz.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch4-ans',
    chapterId: 4,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap C: Alıcı adresi, gönderici adresi ve sıra numarası. Bu bilgiler paketlerin doğru hedefte eksiksiz birleşmesini sağlar.',
    pauseAfterSec: 0.8,
  },

  // BÖLÜM 5 — Ağ Teknolojileri ve Dijital Karbon Ayak İzi
  {
    id: 'ch5-bumper',
    chapterId: 5,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'Beşinci bölüm: Ağ teknolojileri ve dijital karbon ayak izi.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch5-energy',
    chapterId: 5,
    cue: 'energy',
    transition: 'iris-reveal',
    text: 'İnternetin sürekli çalışması elektrik enerjisi ister. Dev sunucu merkezleri, soğutma sistemleri ve modemler kesintisiz çalıştığı için yoğun enerji tüketir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch5-footprint',
    chapterId: 5,
    cue: 'footprint',
    transition: 'camera-pan',
    text: 'Harcanan enerji nedeniyle atmosfere salınan sera gazlarına dijital karbon ayak izi denir. Gereksiz video izlemek ve kullanılmayan dosyaları saklamak bu izi büyütür.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch5-habits',
    chapterId: 5,
    cue: 'habits',
    transition: 'scale-morph',
    text: 'Kullanılmayan sekmeleri kapatmak, gereksiz dosyaları temizlemek ve cihazları hazırda bekletmek yerine tamamen kapatmak enerji tüketimini ve karbon izini azaltır.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch5-summary',
    chapterId: 5,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle: sürekli çalışan ağlar enerji harcar; küçük bilinçli alışkanlıklar birleştiğinde dijital karbon ayak izimizi küçültür.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch5-q',
    chapterId: 5,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru beş: Hangi davranış dijital karbon ayak izini küçültmeye yardımcı olur? A: Gereksiz büyük dosyalar göndermek. B: Kullanılmayan sekmeleri kapatıp gereksiz dosyaları silmek. C: Cihazları sürekli hazırda bekletmek. D: İzlenmeyen videoları açık bırakmak.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch5-think',
    chapterId: 5,
    cue: 'quiz-think',
    text: 'Doğru alışkanlığı seçmek için birkaç saniyen var.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch5-ans',
    chapterId: 5,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap B: Kullanılmayan sekmeleri kapatıp gereksiz dosyaları silmek enerji tüketimini azaltır.',
    pauseAfterSec: 0.8,
  },

  // BÖLÜM 6 — Ağlar Hakkında Bilgi Toplama ve Değerlendirme
  {
    id: 'ch6-bumper',
    chapterId: 6,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'Altıncı bölüm: Bilgi toplama, doğrulama ve çıkarım.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch6-questions',
    chapterId: 6,
    cue: 'questions',
    transition: 'camera-pan',
    text: 'Araştırmaya merak edilen konuyu tanımlayıp odaklanmış sorular sorarak başlanır. Basılı kaynaklar, güvenilir web siteleri ve alan uzmanları bilgi toplamada yol gösterir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch6-factcheck',
    chapterId: 6,
    cue: 'factcheck',
    transition: 'zoom-through',
    text: 'İnternetteki her bilgi doğru değildir. Ağ kurmak için mutlaka internet gerekir veya kablosuz ağda donanım kullanılmaz gibi iddialar kanıtlarla kontrol edildiğinde yanlıştır.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'ch6-inference',
    chapterId: 6,
    cue: 'inference',
    transition: 'slide-left',
    text: 'Doğrulanan bilgilerle mantıksal çıkarım yapılır. İnternet kesildiğinde modem ışıklarına bakmak, yavaşlamada ise ağ kartı, kablo ve sunucu yoğunluğunu düşünmek doğru bir yaklaşımdır.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch6-summary',
    chapterId: 6,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle: iyi soru sor, farklı kaynaklardan doğrula ve sorunları çözerken bildiğin ağ kurallarından mantıksal çıkarım yap.',
    pauseAfterSec: 0.6,
  },
  {
    id: 'ch6-q',
    chapterId: 6,
    cue: 'quiz-question',
    transition: 'layered-slide',
    text: 'Soru altı: Evdeki internet kesildiğinde ilk olarak modemin durum ışıklarını kontrol etmek hangi beceriye örnektir? A: Bilgilerden çıkarım yapma. B: Bilgiyi sorgulamadan kabul etme. C: Veriyi paketleme. D: Donanım paylaşma.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch6-think',
    chapterId: 6,
    cue: 'quiz-think',
    text: 'Son sorumuz için düşünme süresi başladı.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch6-ans',
    chapterId: 6,
    cue: 'quiz-answer',
    transition: 'crossfade',
    text: 'Doğru cevap A: Bilgilerden çıkarım yapma. Modemin görevini bilerek ilk onu kontrol etmek mantıksal bir çıkarımdır.',
    pauseAfterSec: 0.8,
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 7,
    cue: 'outro',
    transition: 'iris-reveal',
    text: 'Dumandan dijital paketlere uzanan bu ağ dünyasında artık bağlantıları görebiliyor, bileşenleri tanıyor ve bilgiyi sorgulayabiliyorsun. Bir sonraki derste görüşmek üzere.',
    pauseAfterSec: 0.8,
  },
];
