import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'tarim-uygulamalarinda-surdurulebilirlik',
  topicRoute:
    '/11-sinif/cografya/ekonomik-faaliyetler-ve-etkileri/tarim-uygulamalarinda-surdurulebilirlik',
  title: 'Tarım Uygulamalarında Sürdürülebilirlik',
  grade: '11. Sınıf',
  lesson: 'Coğrafya',
  outcome:
    'Tarımsal faaliyetler, gıda güvencesi, sürdürülebilir tarım yöntemleri ve su ayak izini karşılaştırarak değerlendirir.',
};

/**
 * Sınıf dostu mat Botanik–Adaçayı Taş paleti (VIDEO_KURALLARI.md §9).
 * Çiğ beyaz (#FFFFFF) veya ayna gibi parlayan simsiyah kullanılmaz.
 */
export const PALETTE = {
  bgTop: '#DFE7E1',
  bgBottom: '#CFDCD3',
  surface: '#F4F7F4',
  surfaceAlt: '#E6EEE8',
  border: '#A7BCB0',
  borderDark: '#7C9889',
  ink: '#0F2620',
  inkSoft: '#28443C',
  inkLight: '#F4F7F4',
  inkLightSoft: '#D7E5DC',

  // Toprak & Sürdürülebilirlik
  green: '#1F6E4A',
  greenLight: '#3D9969',
  greenPale: '#CBE5D4',
  soil: '#6E4C36',
  soilLight: '#9A6F50',
  soilDark: '#4B3222',

  // Su bileşenleri
  blueWater: '#1D6FA5',
  blueWaterLight: '#54A8DC',
  blueWaterPale: '#CBE3F2',
  greenWater: '#2E8B57',
  greenWaterPale: '#CDE8D7',
  greyWater: '#52656E',
  greyWaterLight: '#7E939C',
  greyWaterPale: '#D5DEE2',

  // Güneş / Agrivoltaik / Uyarı / Kuraklık
  amber: '#C47719',
  amberLight: '#E5A93B',
  amberPale: '#F5E4BE',
  terracotta: '#B54535',
  terracottaLight: '#D66B5A',
  terracottaPale: '#F0D3CD',

  // Teknoloji / Tarım 4.0
  slate: '#264E73',
  slateLight: '#4C7BA6',
  slatePale: '#D2E0EC',
  slateDarkTop: '#1E293B',
  slateDarkBottom: '#263547',
} as const;

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 0, title: 'Giriş' },
  { id: 1, title: 'Sürdürülebilirlik ve Gıda Güvencesi' },
  { id: 2, title: 'Sürdürülebilir Tarım Yöntemleri' },
  { id: 3, title: 'Modern Sistemler ve Tarım 4.0' },
  { id: 4, title: 'Tarımsal Su Kullanımı ve Su Ayak İzi' },
  { id: 5, title: 'Sonuç' },
];

export const CHAPTER_BUMPER_INFO: Record<
  number,
  { number: string; title: string; subtitle: string; accent: string }
> = {
  1: {
    number: '01',
    title: 'Sürdürülebilirlik ve Gıda Güvencesi',
    subtitle: 'Üç ölçüt, küresel nüfus baskısı ve Türkiye’deki tarım arazileri',
    accent: PALETTE.green,
  },
  2: {
    number: '02',
    title: 'Sürdürülebilir Tarım Yöntemleri',
    subtitle: 'Organik ve iyi tarımdan hidroponik ile agrivoltaik sistemlere',
    accent: PALETTE.amber,
  },
  3: {
    number: '03',
    title: 'Modern Sistemler ve Tarım 4.0',
    subtitle: 'Akuaponik, dikey tarım, uydu, drone ve yapay zekâ entegrasyonu',
    accent: PALETTE.slate,
  },
  4: {
    number: '04',
    title: 'Tarımsal Su Kullanımı ve Su Ayak İzi',
    subtitle: 'Mavi, yeşil ve gri su ile ürünlerdeki görünmeyen su tüketimi',
    accent: PALETTE.blueWater,
  },
};

export interface SummaryPoint {
  label: string;
  detail: string;
  accent: string;
}

export const CHAPTER_SUMMARIES: Record<number, { title: string; points: SummaryPoint[] }> = {
  1: {
    title: 'Sürdürülebilirlik ve Gıda Güvencesi',
    points: [
      {
        label: 'Üç Temel Ölçüt',
        detail: 'Sürdürülebilir tarım; ekonomik, sosyal ve çevresel ölçütler birlikte gözetilerek değerlendirilir.',
        accent: PALETTE.green,
      },
      {
        label: 'Küresel Baskı',
        detail: '2050’de 9,7 milyar nüfus için üretim %50 artmalı; oysa 735 milyon kişi açlık çekiyor, arazilerin %33’ü risk altında.',
        accent: PALETTE.terracotta,
      },
      {
        label: 'Türkiye’deki Değişim',
        detail: 'Tarım arazileri 26,6’dan 24 milyon hektara düştü; iklim değişikliği %15 ila %25 üretim düşüşü riski taşıyor.',
        accent: PALETTE.amber,
      },
    ],
  },
  2: {
    title: 'Sürdürülebilir Tarım Yöntemleri',
    points: [
      {
        label: 'Başlıca Uygulamalar',
        detail: 'Organik tarım, iyi tarım uygulamaları, sözleşmeli tarım ve kırsal kalkınma çevre dostu üretimi destekler.',
        accent: PALETTE.green,
      },
      {
        label: 'Hidroponik Tarım',
        detail: 'Topraksız üretim yöntemidir; bitkiler besin çözeltisi dolaşan kanallarda kaynak tasarrufuyla yetişir.',
        accent: PALETTE.blueWater,
      },
      {
        label: 'Agrivoltaik (Komşuköy)',
        detail: 'Güneş enerjisi üretimi ile tarımı aynı alanda buluşturur. İstanbul Komşuköy çiftlik modeli somut örnektir.',
        accent: PALETTE.amber,
      },
    ],
  },
  3: {
    title: 'Modern Sistemler ve Tarım 4.0',
    points: [
      {
        label: 'Akuaponik Sistem',
        detail: 'Balık yetiştiriciliği ile bitki üretimini tek kapalı döngüde birleştirerek su ve besini birlikte kullanır.',
        accent: PALETTE.blueWater,
      },
      {
        label: 'Dikey Tarım',
        detail: 'Kentlerde çok katlı dikey alanları kullanarak dar yüzeylerde yüksek verim imkânı sağlar.',
        accent: PALETTE.green,
      },
      {
        label: 'Tarım 4.0',
        detail: 'Hassas tarım, büyük veri, yapay zekâ, uydu ve drone teknolojilerini tarımsal üretime entegre eder.',
        accent: PALETTE.slate,
      },
    ],
  },
  4: {
    title: 'Tarımsal Su Kullanımı ve Su Ayak İzi',
    points: [
      {
        label: 'Üç Su Bileşeni',
        detail: 'Mavi su yüzey ve yer altı suyudur; yeşil su topraktaki yağmur suyu, gri su ise kirlenen suyu temizleme suyudur.',
        accent: PALETTE.blueWater,
      },
      {
        label: 'Türkiye Verileri',
        detail: 'Toplam su ayak izinin %89’u tarımdır. Tarımsal izin %92’si bitkisel üretim, bunun %66’sı yeşil sudur.',
        accent: PALETTE.greenWater,
      },
      {
        label: 'Dolaylı Su Tüketimi',
        detail: '1 kg et 15.000 litre, 1 pamuklu tişört 2.500 litre, 1 kg şeker ise 1.500 litre su tüketir.',
        accent: PALETTE.terracotta,
      },
    ],
  },
};

export interface ChapterQuizData {
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const CHAPTER_QUIZZES: Record<number, ChapterQuizData> = {
  1: {
    question:
      'Türkiye’de tarım arazilerinin 2000–2024 arasındaki değişimi için aşağıdakilerden hangisi doğrudur?',
    options: [
      { key: 'A', text: '24 milyon hektardan 26,6 milyon hektara yükselmiştir.' },
      { key: 'B', text: '26,6 milyon hektardan 24 milyon hektara gerilemiştir.' },
      { key: 'C', text: 'Son yirmi dört yılda hiçbir değişim göstermemiştir.' },
      { key: 'D', text: 'Küresel üretim artışına bağlı olarak iki katına çıkmıştır.' },
    ],
    correctKey: 'B',
    explanation:
      'Türkiye’de tarım arazileri 2000 yılında 26,6 milyon hektarken 2024 yılında 24 milyon hektara gerilemiştir.',
  },
  2: {
    question:
      'Güneş enerjisi üretimi ile tarımsal üretimi aynı alanda buluşturan sürdürülebilir yöntem hangisidir?',
    options: [
      { key: 'A', text: 'Hidroponik tarım' },
      { key: 'B', text: 'Sözleşmeli tarım' },
      { key: 'C', text: 'Agrivoltaik sistem' },
      { key: 'D', text: 'Dikey tarım' },
    ],
    correctKey: 'C',
    explanation:
      'Agrivoltaik sistemler güneş panelleriyle tarımı birleştirir; İstanbul Komşuköy çiftlik modeli Türkiye’deki somut bir örnektir.',
  },
  3: {
    question:
      'Balık yetiştiriciliği ile bitki üretimini birleştiren modern tarım yöntemi aşağıdakilerden hangisidir?',
    options: [
      { key: 'A', text: 'Akuaponik' },
      { key: 'B', text: 'Agrivoltaik' },
      { key: 'C', text: 'Organik tarım' },
      { key: 'D', text: 'Kırsal kalkınma' },
    ],
    correctKey: 'A',
    explanation:
      'Akuaponik, balık yetiştiriciliği ile bitki üretimini aynı döngüde birleştirerek dar alanlarda ve düşük kaynak tüketimiyle yüksek verim sunar.',
  },
  4: {
    question:
      'Bir ürünün üretiminde toprakta biriken yağmur suyunun kullanımını ifade eden su ayak izi bileşeni hangisidir?',
    options: [
      { key: 'A', text: 'Mavi su' },
      { key: 'B', text: 'Gri su' },
      { key: 'C', text: 'Yeşil su' },
      { key: 'D', text: 'Arıtılmış su' },
    ],
    correctKey: 'C',
    explanation:
      'Yeşil su toprakta biriken yağmur suyunun kullanımını ifade eder; mavi su yüzey/yer altı suyunu, gri su ise kirliliği temizleme suyunu gösterir.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    transition: 'crossfade',
    text: 'Her gün soframıza gelen bir dilim ekmeğin ya da giydiğimiz bir tişörtün arkasında ne kadar toprak ve su olduğunu hiç düşündünüz mü? Bugün on birinci sınıf coğrafya dersinde, tarım uygulamalarında sürdürülebilirliği dört bölümde birlikte inceleyeceğiz.',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 1: Sürdürülebilirlik ve Gıda Güvencesi
  {
    id: 'ch1-bumper',
    chapterId: 1,
    cue: 'bumper',
    transition: 'iris-reveal',
    text: 'Birinci bölüm: Sürdürülebilirlik ve Gıda Güvencesi.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch1-bm-1',
    chapterId: 1,
    cue: 'ch1-bm',
    transition: 'layered-slide',
    text: 'Birleşmiş Milletlerin yayımladığı Ortak Geleceğimiz raporuna göre sürdürülebilirlik, gelecek nesillerin gereksinimlerini tehlikeye atmadan bugünkü ihtiyaçları karşılayabilmektir. Sürdürülebilir tarım değerlendirilirken ekonomik, sosyal ve çevresel ölçütler bir arada ele alınır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch1-bm-2',
    chapterId: 1,
    cue: 'ch1-bm',
    text: 'Ayrıca Birleşmiş Milletler İnsan Hakları Evrensel Beyannamesine göre yeterli ve besleyici gıdaya erişim, her insan için temel bir haktır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch1-world-1',
    chapterId: 1,
    cue: 'ch1-world',
    transition: 'camera-pan',
    text: 'Peki dünyayı nasıl bir tablo bekliyor? Küresel nüfusun iki bin elli yılında dokuz virgül yedi milyara ulaşacağı öngörülüyor; bu nedenle tarımsal üretimin yüzde elli artırılması gerekiyor.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch1-world-2',
    chapterId: 1,
    cue: 'ch1-world',
    text: 'İki bin yılından bu yana üretim artsa da dünyada hâlen yedi yüz otuz beş milyon insan açlık çekiyor. Üstelik küresel tarım arazilerinin yüzde otuz üçü verimsizleşme tehlikesi altında.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch1-turkey-1',
    chapterId: 1,
    cue: 'ch1-turkey',
    transition: 'masked-reveal',
    text: 'Türkiye’ye baktığımızda tarım arazilerinin iki bin yılında yirmi altı virgül altı milyon hektarken iki bin yirmi dörtte yirmi dört milyon hektara gerilediğini görüyoruz.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch1-turkey-2',
    chapterId: 1,
    cue: 'ch1-turkey',
    text: 'Yarı kurak bir iklim kuşağında yer alan ülkemizde, iklim değişikliğine bağlı olarak tarımsal üretimde yüzde on beş ila yüzde yirmi beş oranında düşüş yaşanacağı tahmin ediliyor.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch1-summary',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetleyelim: sürdürülebilir tarım ekonomik, sosyal ve çevresel ölçütlere dayanır. Artan dünya nüfusu gıda baskısını büyütürken, Türkiye’de de tarım alanları daralmakta ve iklim riski artmaktadır.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch1-q',
    chapterId: 1,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Birinci bölüm sorusu: Türkiye’de tarım arazilerinin iki bin ile iki bin yirmi dört arasındaki değişimi için aşağıdakilerden hangisi doğrudur? A: Yirmi dörtten yirmi altı virgül altı milyon hektara yükselmiştir. B: Yirmi altı virgül altıdan yirmi dört milyon hektara gerilemiştir. C: Hiç değişmemiştir. D: İki katına çıkmıştır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch1-think',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Düşünmek için birkaç saniyeniz var.',
    pauseAfterSec: 4.0,
  },
  {
    id: 'ch1-ans',
    chapterId: 1,
    cue: 'quiz-answer',
    text: 'Doğru cevap B seçeneğidir. Türkiye’de tarım arazileri iki bin yılında yirmi altı virgül altı milyon hektarken iki bin yirmi dörtte yirmi dört milyon hektara gerilemiştir.',
    pauseAfterSec: 0.5,
  },

  // BÖLÜM 2: Sürdürülebilir Tarım Yöntemleri
  {
    id: 'ch2-bumper',
    chapterId: 2,
    cue: 'bumper',
    transition: 'iris-reveal',
    text: 'İkinci bölüm: Sürdürülebilir Tarım Yöntemleri.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch2-core-1',
    chapterId: 2,
    cue: 'ch2-core',
    transition: 'slide-left',
    text: 'Sürdürülebilir tarım uygulamaları, çevreye verilen zararı en aza indirirken birim alandan alınan verimi yükseltmeyi hedefler.',
    pauseAfterSec: 0.25,
  },
  {
    id: 'ch2-core-2',
    chapterId: 2,
    cue: 'ch2-core',
    text: 'Organik tarım, iyi tarım uygulamaları, sözleşmeli tarım ve kırsal kalkınma bu alandaki başlıca yöntemler arasında yer alır.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch2-ha-1',
    chapterId: 2,
    cue: 'ch2-hydro-agri',
    transition: 'camera-pan',
    text: 'Modern yöntemlerden hidroponik, toprak kullanmadan besin çözeltisi dolaşan kanallarda üretim yapmayı sağlar ve kaynak tüketimini ciddi ölçüde azaltır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch2-ha-2',
    chapterId: 2,
    cue: 'ch2-hydro-agri',
    text: 'Agrivoltaik sistemler ise güneş enerjisi üretimi ile tarımı aynı alanda buluşturur. İstanbul Komşuköy çiftlik modeli, Türkiye’deki agrivoltaik uygulamalarına somut bir örnektir.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch2-summary',
    chapterId: 2,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetlersek; organik, iyi ve sözleşmeli tarım ile kırsal kalkınma sürdürülebilirliği güçlendirir. Hidroponik topraksız üretim, agrivoltaik ise güneş enerjisiyle tarımı bir araya getirir.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch2-q',
    chapterId: 2,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'İkinci bölüm sorusu: Güneş enerjisi üretimi ile tarımsal üretimi aynı alanda buluşturan sürdürülebilir yöntem hangisidir? A: Hidroponik tarım. B: Sözleşmeli tarım. C: Agrivoltaik sistem. D: Dikey tarım.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch2-think',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Cevabınızı düşünün.',
    pauseAfterSec: 4.0,
  },
  {
    id: 'ch2-ans',
    chapterId: 2,
    cue: 'quiz-answer',
    text: 'Doğru cevap C seçeneğidir. Agrivoltaik sistemler güneş panelleriyle tarımı aynı alanda birleştirir; İstanbul Komşuköy çiftlik modeli buna güzel bir örnektir.',
    pauseAfterSec: 0.5,
  },

  // BÖLÜM 3: Modern Sistemler ve Tarım 4.0
  {
    id: 'ch3-bumper',
    chapterId: 3,
    cue: 'bumper',
    transition: 'iris-reveal',
    text: 'Üçüncü bölüm: Modern Sistemler ve Tarım dört nokta sıfır.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch3-av-1',
    chapterId: 3,
    cue: 'ch3-aqua-vert',
    transition: 'layered-slide',
    text: 'Akuaponik sistemlerde balık yetiştiriciliği ile bitki üretimi tek bir kapalı döngüde birleşir. Balıkların bulunduğu sudan gelen besinler bitkilerce kullanılır, temizlenen su tekrar tanka döner.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch3-av-2',
    chapterId: 3,
    cue: 'ch3-aqua-vert',
    text: 'Kentlerde uygulanan dikey tarım ise çok katlı raflar sayesinde dar alanlarda yüksek verim elde etme imkânı tanır.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch3-a40-1',
    chapterId: 3,
    cue: 'ch3-agri40',
    transition: 'zoom-through',
    text: 'Dijitalleşmeyi esas alan Tarım dört nokta sıfır; hassas tarım, büyük veri, yapay zekâ, uydu ve drone teknolojilerini tarımsal üretime entegre eder.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch3-a40-2',
    chapterId: 3,
    cue: 'ch3-agri40',
    text: 'Uydu ve drone taramalarıyla tarlanın hangi bölgesinde suya ya da bakıma ihtiyaç olduğu tam zamanında belirlenir.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch3-summary',
    chapterId: 3,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Bu bölümde akuaponik döngünün balık ile bitkiyi birleştirdiğini, dikey tarımın kentlerde alan verimi sağladığını ve Tarım dört nokta sıfırın dijital teknolojileri tarlaya taşıdığını gördük.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch3-q',
    chapterId: 3,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Üçüncü bölüm sorusu: Balık yetiştiriciliği ile bitki üretimini birleştiren modern tarım yöntemi aşağıdakilerden hangisidir? A: Akuaponik. B: Agrivoltaik. C: Organik tarım. D: Kırsal kalkınma.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch3-think',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Şimdi düşünme zamanı.',
    pauseAfterSec: 4.0,
  },
  {
    id: 'ch3-ans',
    chapterId: 3,
    cue: 'quiz-answer',
    text: 'Doğru cevap A seçeneğidir. Akuaponik, balık yetiştiriciliği ile bitki üretimini tek bir döngüde buluşturur.',
    pauseAfterSec: 0.5,
  },

  // BÖLÜM 4: Tarımsal Su Kullanımı ve Su Ayak İzi
  {
    id: 'ch4-bumper',
    chapterId: 4,
    cue: 'bumper',
    transition: 'iris-reveal',
    text: 'Dördüncü bölüm: Tarımsal Su Kullanımı ve Su Ayak İzi.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch4-col-1',
    chapterId: 4,
    cue: 'ch4-colors',
    transition: 'masked-reveal',
    text: 'Su ayak izi, bir mal ya da hizmet üretilirken tüketilen ve kirletilen tatlı su miktarını ölçen küresel bir göstergedir. Mavi su, yeşil su ve gri su olmak üzere üç bileşenden oluşur.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch4-col-2',
    chapterId: 4,
    cue: 'ch4-colors',
    text: 'Mavi su yüzey ve yer altı tatlı su kaynaklarının kullanımını kapsar. Yeşil su toprakta biriken yağmur suyudur. Gri su ise üretim sırasında kirlenen suyun temizlenmesi için gereken su miktarıdır.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch4-tr-1',
    chapterId: 4,
    cue: 'ch4-turkey',
    transition: 'scale-morph',
    text: 'Türkiye’de toplam su ayak izinin yüzde seksen dokuzu tarımsal faaliyetlerden kaynaklanır. Tarımsal su ayak izinin yüzde doksan ikisini bitkisel üretim oluşturur ve bu kullanımın yüzde altmış altısı yeşil su kategorisindedir.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch4-hid-1',
    chapterId: 4,
    cue: 'ch4-hidden',
    transition: 'camera-pan',
    text: 'Ürünlerin üretim aşamalarında doğrudan görünmeyen dolaylı su tüketimi şaşırtıcı boyutlardadır. Bir kilogram şeker için bin beş yüz litre, bir adet pamuklu tişört için iki bin beş yüz litre su tüketilir.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch4-hid-2',
    chapterId: 4,
    cue: 'ch4-hidden',
    text: 'Bir kilogram et üretimi için ise tam on beş bin litre su gerekir. Yani et üretimi, şeker üretiminden on kat daha fazla suya ihtiyaç duyar.',
    pauseAfterSec: 0.35,
  },
  {
    id: 'ch4-summary',
    chapterId: 4,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetleyelim: su ayak izi mavi, yeşil ve gri sudan oluşur. Türkiye’de su ayak izinin yüzde seksen dokuzu tarıma aittir ve dolaylı su tüketiminde et en yüksek paya sahiptir.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'ch4-q',
    chapterId: 4,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Dördüncü bölüm sorusu: Bir ürünün üretiminde toprakta biriken yağmur suyunun kullanımını ifade eden su ayak izi bileşeni hangisidir? A: Mavi su. B: Gri su. C: Yeşil su. D: Arıtılmış su.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'ch4-think',
    chapterId: 4,
    cue: 'quiz-think',
    text: 'Düşünmek için birkaç saniyeniz var.',
    pauseAfterSec: 4.0,
  },
  {
    id: 'ch4-ans',
    chapterId: 4,
    cue: 'quiz-answer',
    text: 'Doğru cevap C seçeneğidir. Toprakta biriken yağmur suyunun kullanımı yeşil su olarak tanımlanır.',
    pauseAfterSec: 0.5,
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 5,
    cue: 'outro',
    transition: 'crossfade',
    text: 'Sürdürülebilir tarım; toprağı, suyu ve emeği geleceğe taşımanın anahtarıdır. Doğru yöntemler ve bilinçli tüketimle her birimiz bu dengeye katkı sağlayabiliriz. Bir sonraki derste görüşmek üzere.',
    pauseAfterSec: 0.8,
  },
];
