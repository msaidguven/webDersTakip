import type {
  VideoChapterMeta,
  VideoSentence,
} from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'fotosentez',
  topicRoute: '/12-sinif/biyoloji/canlilarda-enerji-donusumleri/fotosentez',
  title: 'Fotosentez',
  grade: '12. Sınıf',
  lesson: 'Biyoloji',
  outcome: '12.2.1.1 · 12.2.2.1 · 12.2.2.2 · 12.2.2.3',
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 0, title: 'Giriş' },
  { id: 1, title: 'Enerji, ATP ve Fotosentezin Önemi' },
  { id: 2, title: 'Işığa Bağımlı Reaksiyonlar' },
  { id: 3, title: 'Calvin Döngüsü (Işıktan Bağımsız)' },
  { id: 4, title: 'Fotosentez Hızını Etkileyen Faktörler' },
  { id: 5, title: 'Kapanış' },
];

export const BUMPER_SUBTITLES: Record<number, { eyebrow: string; subtitle: string; accent: string }> = {
  1: {
    eyebrow: 'Bölüm 01',
    subtitle: 'Güneş ışığından ATP enerjisine, Priestley deneyinden genel denkleme',
    accent: '#fbbf24',
  },
  2: {
    eyebrow: 'Bölüm 02',
    subtitle: 'Tilakoit zarda fotofosforilasyon, ETS, fotoliz ve NADPH üretimi',
    accent: '#38bdf8',
  },
  3: {
    eyebrow: 'Bölüm 03',
    subtitle: 'Stromada karbon tutulumu, enerji bilançosu ve PGAL çeşitliliği',
    accent: '#34d399',
  },
  4: {
    eyebrow: 'Bölüm 04',
    subtitle: 'Çevresel ve genetik sınırlar, doygunluk eğrileri ve minimum kuralı',
    accent: '#a78bfa',
  },
};

export interface ChapterSummaryItem {
  title: string;
  items: { label: string; detail: string; color: string }[];
}

export const CHAPTER_SUMMARIES: Record<number, ChapterSummaryItem> = {
  1: {
    title: 'Enerji, ATP ve Fotosentezin Önemi',
    items: [
      { label: 'Enerji Akışı', detail: 'Güneş enerjisi organik molekül bağlarında kimyasal enerjiye dönüşür.', color: '#fbbf24' },
      { label: 'ATP Döngüsü', detail: 'Fosforilasyonla ATP üretilir, defosforilasyonla enerji serbest kalır.', color: '#34d399' },
      { label: 'Priestley & Denklem', detail: 'Bitkiler CO₂ ve suyu ışıkla glikoz ve O₂’ye dönüştürerek havayı yeniler.', color: '#38bdf8' },
    ],
  },
  2: {
    title: 'Işığa Bağımlı Reaksiyonlar',
    items: [
      { label: 'Tilakoit Zar (Granum)', detail: 'Işık, klorofil, su ve ETS bu zarda birlikte görev yapar.', color: '#34d399' },
      { label: 'Fotofosforilasyon', detail: 'Işık enerjisi ve ETS akışıyla ATP sentezlenir.', color: '#fbbf24' },
      { label: 'Fotoliz & NADPH', detail: 'Su parçalanır; ortama O₂ verilir ve NADP⁺ indirgenerek NADPH olur.', color: '#38bdf8' },
    ],
  },
  3: {
    title: 'Calvin Döngüsü (Işıktan Bağımsız)',
    items: [
      { label: 'Stroma Sıvısı', detail: '1946’da Melvin Calvin ve ekibi karbon metabolizmasını açıkladı.', color: '#34d399' },
      { label: 'Enerji Bilançosu', detail: '12 ATP + 12 NADPH ve ardından 6 ATP daha harcanarak 2 PGAL üretilir.', color: '#fbbf24' },
      { label: 'Organik Çeşitlilik', detail: 'PGAL’den glikoz, yağ, amino asit, vitamin ve azotlu bazlar sentezlenir.', color: '#f472b6' },
    ],
  },
  4: {
    title: 'Fotosentez Hızını Etkileyen Faktörler',
    items: [
      { label: 'Hız Ölçümü', detail: 'Birim zamanda tüketilen CO₂ veya üretilen O₂ miktarıyla ölçülür.', color: '#38bdf8' },
      { label: 'Doygunluk Noktası', detail: 'Işık şiddeti ve CO₂ artınca hız bir noktaya kadar yükselip sabit kalır.', color: '#34d399' },
      { label: 'Minimum Kuralı', detail: 'Fotosentez hızını ortamda miktarı veya şiddeti en az olan faktör belirler.', color: '#a78bfa' },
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
    question: 'Joseph Priestley’in kapalı fanus deneyinde mumun yanmaya ve farenin yaşamaya devam etmesini sağlayan etken nedir?',
    options: [
      { key: 'A', text: 'Fanusun cam kalınlığının artırılması' },
      { key: 'B', text: 'Fanusa konulan yeşil bitkinin havayı temizlemesi' },
      { key: 'C', text: 'Mumun yalnızca karanlık ortamda yakılması' },
      { key: 'D', text: 'Ortamda su buharının tamamen yok edilmesi' },
    ],
    correctKey: 'B',
    explanation: 'Yeşil bitki fotosentez yaparak kapalı fanustaki havayı temizlemiş, böylece farenin yaşamasını ve mumun yanmasını sağlamıştır.',
  },
  2: {
    question: 'Işığa bağımlı reaksiyonlarda su moleküllerinin ışıkla parçalanması (fotoliz) sonucunda ortama hangi gaz verilir?',
    options: [
      { key: 'A', text: 'Karbondioksit (CO₂)' },
      { key: 'B', text: 'Azot gazı (N₂)' },
      { key: 'C', text: 'Oksijen gazı (O₂)' },
      { key: 'D', text: 'Metan gazı (CH₄)' },
    ],
    correctKey: 'C',
    explanation: 'Tilakoit zarda gerçekleşen fotoliz sırasında su ışık enerjisiyle parçalanır ve açığa çıkan oksijen gazı ortama verilir.',
  },
  3: {
    question: 'Calvin döngüsünde 2 molekül PGAL sentezlenirken ışığa bağımlı evreden aktarılan ATP’lere ek olarak toplam kaç ATP harcanır?',
    options: [
      { key: 'A', text: '6 ATP' },
      { key: 'B', text: '12 ATP' },
      { key: 'C', text: '18 ATP' },
      { key: 'D', text: '24 ATP' },
    ],
    correctKey: 'C',
    explanation: 'Önce 12 ATP ve 12 NADPH harcanır; ardından 6 ATP daha kullanılarak toplam 18 ATP ile 2 molekül PGAL sentezlenir.',
  },
  4: {
    question: 'Sıcaklık ve klorofil miktarı ideal düzeydeyken ortamda karbondioksit sınırlıysa fotosentez hızını hangi ilke açıklar?',
    options: [
      { key: 'A', text: 'Fotoliz ilkesi' },
      { key: 'B', text: 'Minimum kuralı' },
      { key: 'C', text: 'Defosforilasyon ilkesi' },
      { key: 'D', text: 'Endergonik tepkime kuralı' },
    ],
    correctKey: 'B',
    explanation: 'Minimum kuralına göre fotosentez hızını, ortamda miktarı veya şiddeti en az olan sınırlayıcı faktör belirler.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    transition: 'none',
    text: 'Her nefes alışımızda ve her hareketimizde aslında Güneş’ten gelen eski bir ışık enerjisini kullanırız.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'intro-2',
    chapterId: 0,
    cue: 'intro',
    text: 'Bu derste fotosentezin canlılar için önemini, kloroplasttaki iki büyük evresini ve hızını belirleyen faktörleri adım adım izleyeceğiz.',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 1 — Enerji, ATP ve Fotosentezin Önemi
  {
    id: 'c1-bumper',
    chapterId: 1,
    cue: 'bumper',
    transition: 'camera-pan',
    text: 'Birinci bölüm: Enerji, ATP ve fotosentezin canlılar açısından önemi.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c1-sun-1',
    chapterId: 1,
    cue: 'c1-sun-to-bond',
    transition: 'zoom-through',
    text: 'Canlılar büyüme, organların çalışması ve fiziksel etkinlikler gibi tüm yaşamsal olaylar için enerjiye ihtiyaç duyar.',
  },
  {
    id: 'c1-sun-2',
    chapterId: 1,
    cue: 'c1-sun-to-bond',
    text: 'Bu enerjinin temel kaynağı besinlerdir; besinlerdeki enerjinin asıl kaynağı ise Güneş’tir. Işık enerjisi karbonhidrat, yağ ve protein gibi organik moleküllerin bağlarında kimyasal enerji olarak depolanır ve bağlar koptuğunda serbest kalır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c1-atp-1',
    chapterId: 1,
    cue: 'c1-metabolism-atp',
    transition: 'layered-slide',
    text: 'Yapım tepkimeleri olan anabolizma enerji gerektiren endergonik, yıkım tepkimeleri olan katabolizma ise dışarıya enerji veren ekzergonik reaksiyonlardır.',
  },
  {
    id: 'c1-atp-2',
    chapterId: 1,
    cue: 'c1-metabolism-atp',
    text: 'Hücre içi enerji transferinin aracı molekülü ATP’dir. ADP’ye inorganik fosfat eklenerek ATP sentezlenmesine fosforilasyon, ATP’nin su ile hidroliz edilerek enerjinin serbest kalmasına ise defosforilasyon denir.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c1-priestley-1',
    chapterId: 1,
    cue: 'c1-priestley',
    transition: 'masked-reveal',
    text: 'Fotosentez yapan canlılar ışık enerjisini kullanarak inorganik maddelerden organik besin üretir. Bilim insanı Joseph Priestley, kapalı bir fanustaki fare ve yanan mumun yanına yeşil bir bitki koydu.',
  },
  {
    id: 'c1-priestley-2',
    chapterId: 1,
    cue: 'c1-priestley',
    text: 'Bitkisiz fanusta mum sönüp fare yaşayamazken, bitkili fanusta fare yaşamaya ve mum yanmaya devam etti. Böylece bitkilerin havayı temizlediği kanıtlandı.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-eq-1',
    chapterId: 1,
    cue: 'c1-equation',
    transition: 'scale-morph',
    text: 'Fotosentezin genel denkleminde altı molekül karbondioksit ile on iki molekül su, ışık enerjisi ve klorofil varlığında tepkimeye girer.',
  },
  {
    id: 'c1-eq-2',
    chapterId: 1,
    cue: 'c1-equation',
    text: 'Tepkime sonunda bir molekül glikoz, altı molekül oksijen ve altı molekül su açığa çıkar.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-summary',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle; Güneş enerjisi organik bağlarda saklanır, ATP döngüsüyle hücre içinde taşınır ve fotosentez dünyadaki canlılık için hem besin hem oksijen sağlar.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'c1-quiz-q',
    chapterId: 1,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Bölüm sorusu: Joseph Priestley’in kapalı fanus deneyinde mumun yanmaya ve farenin yaşamaya devam etmesini sağlayan etken nedir? A: Fanusun cam kalınlığının artırılması. B: Fanusa konulan yeşil bitkinin havayı temizlemesi. C: Mumun yalnızca karanlık ortamda yakılması. D: Ortamda su buharının tamamen yok edilmesi.',
  },
  {
    id: 'c1-quiz-think',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Düşünmek için birkaç saniyeniz var.',
    pauseAfterSec: 4,
  },
  {
    id: 'c1-quiz-a',
    chapterId: 1,
    cue: 'quiz-answer',
    text: 'Doğru cevap B seçeneğidir. Yeşil bitki fotosentez yaparak havayı temizlemiş, böylece farenin yaşamasını ve mumun yanmaya devam etmesini sağlamıştır.',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 2 — Işığa Bağımlı Reaksiyonlar
  {
    id: 'c2-bumper',
    chapterId: 2,
    cue: 'bumper',
    transition: 'camera-pan',
    text: 'İkinci bölüm: Kloroplastın yapısı ve ışığa bağımlı reaksiyonlar.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c2-map-1',
    chapterId: 2,
    cue: 'c2-chloroplast-zoom',
    transition: 'zoom-through',
    text: 'Fotosentez reaksiyonları kloroplast organelinde gerçekleşir ve iki temel aşamadan oluşur.',
  },
  {
    id: 'c2-map-2',
    chapterId: 2,
    cue: 'c2-chloroplast-zoom',
    text: 'Işığa bağımlı reaksiyonlar üst üste dizili tilakoit zarlarda yani granumlarda, ışıktan bağımsız reaksiyonlar ise etrafı saran stroma sıvısında yürütülür.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c2-ets-1',
    chapterId: 2,
    cue: 'c2-thylakoid-ets',
    transition: 'slide-left',
    text: 'Tilakoit zarda ışık enerjisi, klorofil, su ve Elektron Taşıma Sistemi yani ETS birlikte görev yapar.',
  },
  {
    id: 'c2-ets-2',
    chapterId: 2,
    cue: 'c2-thylakoid-ets',
    text: 'Klorofil ışığı soğurduğunda elektronlar ETS boyunca taşınır; bu enerjiyle fotofosforilasyon gerçekleşir ve ADP molekülünden ATP sentezlenir.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c2-photo-1',
    chapterId: 2,
    cue: 'c2-photolysis-nadph',
    transition: 'masked-reveal',
    text: 'Aynı evrede su molekülleri ışık enerjisiyle parçalanır. Fotoliz adı verilen bu olay sonucunda ortama oksijen gazı verilir.',
  },
  {
    id: 'c2-photo-2',
    chapterId: 2,
    cue: 'c2-photolysis-nadph',
    text: 'Açığa çıkan hidrojenler ise NADP artı molekülü tarafından tutulur ve NADP artı indirgenerek NADPH şekline dönüşür.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-summary',
    chapterId: 2,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle; tilakoit zarda ışık enerjisiyle ATP ve NADPH üretilir, suyun fotolizi sonucunda atmosfere oksijen verilir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'c2-quiz-q',
    chapterId: 2,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Bölüm sorusu: Işığa bağımlı reaksiyonlarda su moleküllerinin ışıkla parçalanması yani fotoliz sonucunda ortama hangi gaz verilir? A: Karbondioksit. B: Azot gazı. C: Oksijen gazı. D: Metan gazı.',
  },
  {
    id: 'c2-quiz-think',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Cevabınızı belirlemek için birkaç saniye düşünün.',
    pauseAfterSec: 4,
  },
  {
    id: 'c2-quiz-a',
    chapterId: 2,
    cue: 'quiz-answer',
    text: 'Doğru cevap C seçeneğidir. Tilakoit zarda suyun ışıkla parçalanması sırasında oksijen gazı açığa çıkar ve ortama verilir.',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 3 — Calvin Döngüsü
  {
    id: 'c3-bumper',
    chapterId: 3,
    cue: 'bumper',
    transition: 'camera-pan',
    text: 'Üçüncü bölüm: Işıktan bağımsız reaksiyonlar, yani Calvin döngüsü.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c3-intro-1',
    chapterId: 3,
    cue: 'c3-calvin-intro',
    transition: 'iris-reveal',
    text: 'Şimdi tilakoit zardan dışarı, kloroplastın stroma sıvısına geçiyoruz. Işıktan bağımsız reaksiyonlar burada gerçekleşir.',
  },
  {
    id: 'c3-intro-2',
    chapterId: 3,
    cue: 'c3-calvin-intro',
    text: 'Melvin Calvin ve arkadaşları 1946 yılında bu evredeki karbon metabolizmasını tamamen açıklayarak Nobel Ödülü kazanmıştır.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c3-cycle-1',
    chapterId: 3,
    cue: 'c3-calvin-cycle',
    transition: 'scale-morph',
    text: 'Calvin döngüsünde ortamdan karbondioksit tüketilir. Işığa bağımlı evreden aktarılan 12 ATP ve 12 NADPH burada harcanarak 12 ADP, 12 inorganik fosfat ve 12 NADP artı açığa çıkar.',
  },
  {
    id: 'c3-cycle-2',
    chapterId: 3,
    cue: 'c3-calvin-cycle',
    text: 'Ardından 6 ATP daha harcanır ve iki molekül PGAL yani fosfogliseraldehit sentezlenir. Böylece bu aşamada toplam on sekiz ATP kullanılmış olur.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c3-pgal-1',
    chapterId: 3,
    cue: 'c3-pgal-synthesis',
    transition: 'layered-slide',
    text: 'Üretilen PGAL molekülleri hücrenin yapı taşları için bir kavşak noktasıdır. Glikoz, yağ asidi, gliserol, amino asit ve vitaminler PGAL’den üretilir.',
  },
  {
    id: 'c3-pgal-2',
    chapterId: 3,
    cue: 'c3-pgal-synthesis',
    text: 'Ortama azot tuzları katıldığında ise aynı temel molekülden azotlu organik bazlar da sentezlenir.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-summary',
    chapterId: 3,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle; stromadaki Calvin döngüsünde karbondioksit, ATP ve NADPH kullanılarak iki PGAL üretilir; bu molekülden birçok organik besin sentezlenir.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'c3-quiz-q',
    chapterId: 3,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Bölüm sorusu: Calvin döngüsünde iki molekül PGAL sentezlenirken toplam kaç ATP harcanır? A: 6 ATP. B: 12 ATP. C: 18 ATP. D: 24 ATP.',
  },
  {
    id: 'c3-quiz-think',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Sayıları toplayıp düşünmek için kısa bir ara.',
    pauseAfterSec: 4,
  },
  {
    id: 'c3-quiz-a',
    chapterId: 3,
    cue: 'quiz-answer',
    text: 'Doğru cevap C seçeneğidir. Önce 12 ATP, ardından 6 ATP daha harcanarak toplam 18 ATP ile iki molekül PGAL sentezlenir.',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 4 — Fotosentez Hızını Etkileyen Faktörler
  {
    id: 'c4-bumper',
    chapterId: 4,
    cue: 'bumper',
    transition: 'camera-pan',
    text: 'Dördüncü bölüm: Fotosentez hızını etkileyen faktörler ve minimum kuralı.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c4-meas-1',
    chapterId: 4,
    cue: 'c4-measurement-factors',
    transition: 'slide-left',
    text: 'Fotosentez hızı, birim zamanda tüketilen karbondioksit veya üretilen oksijen miktarı ile ölçülür.',
  },
  {
    id: 'c4-meas-2',
    chapterId: 4,
    cue: 'c4-measurement-factors',
    text: 'Bu hızı hem çevresel hem genetik faktörler sınırlar: ışık şiddeti, ışığın dalga boyu, ortam sıcaklığı, klorofil miktarı ve karbondioksit yoğunluğu başlıca etkenlerdir.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c4-curve-1',
    chapterId: 4,
    cue: 'c4-saturation-curves',
    transition: 'masked-reveal',
    text: 'Işık şiddeti arttıkça fotosentez hızı belirli bir doygunluk noktasına kadar yükselir ve ardından sabit kalır.',
  },
  {
    id: 'c4-curve-2',
    chapterId: 4,
    cue: 'c4-saturation-curves',
    text: 'Benzer şekilde karbondioksit yoğunluğu arttığında da hız doygunluk noktasına ulaşır ve daha fazla artmaz.',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c4-min-1',
    chapterId: 4,
    cue: 'c4-minimum-rule',
    transition: 'zoom-through',
    text: 'Fotosentez hızını, ortamda miktarı veya şiddeti en az olan faktör belirler. Bu biyolojik ilkeye minimum kuralı denir.',
  },
  {
    id: 'c4-min-2',
    chapterId: 4,
    cue: 'c4-minimum-rule',
    text: 'Örneğin sıcaklık ve klorofil miktarı ideal seviyedeyken karbondioksit miktarı sınırlıysa, suyun yalnızca en kısa tahtaya kadar dolabilmesi gibi fotosentez hızı da karbondioksite göre şekillenir.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c4-summary',
    chapterId: 4,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle; fotosentez hızı gaz değişimiyle ölçülür, ışık ve karbondioksit doygunluk noktasına ulaşır ve genel hızı en sınırlı faktör belirler.',
    pauseAfterSec: 0.5,
  },
  {
    id: 'c4-quiz-q',
    chapterId: 4,
    cue: 'quiz-question',
    transition: 'crossfade',
    text: 'Bölüm sorusu: Sıcaklık ve klorofil miktarı ideal düzeydeyken karbondioksit sınırlıysa fotosentez hızını hangi ilke açıklar? A: Fotoliz ilkesi. B: Minimum kuralı. C: Defosforilasyon ilkesi. D: Endergonik tepkime kuralı.',
  },
  {
    id: 'c4-quiz-think',
    chapterId: 4,
    cue: 'quiz-think',
    text: 'Doğru ilkeyi hatırlamak için birkaç saniye bekleyelim.',
    pauseAfterSec: 4,
  },
  {
    id: 'c4-quiz-a',
    chapterId: 4,
    cue: 'quiz-answer',
    text: 'Doğru cevap B seçeneğidir. Minimum kuralına göre fotosentez hızını ortamda miktarı veya şiddeti en az olan faktör belirler.',
    pauseAfterSec: 0.6,
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 5,
    cue: 'outro',
    transition: 'iris-reveal',
    text: 'Güneş’ten gelen ışık tilakoit zarlarda ATP ve NADPH’a, stromada organik besine ve atmosfere verilen oksijene dönüşür.',
    pauseAfterSec: 0.4,
  },
  {
    id: 'outro-2',
    chapterId: 5,
    cue: 'outro',
    text: 'Bir yaprağın içindeki bu sessiz mühendislik, dünyadaki tüm yaşamın kesintisiz enerji temelidir. Bir sonraki derste görüşmek üzere.',
    pauseAfterSec: 0.6,
  },
];
