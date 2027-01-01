import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'canlilik-ve-enerji',
  topicRoute: '/12-sinif/biyoloji/canlilarda-enerji-donusumleri/canlilik-ve-enerji',
  title: 'Canlılık ve Enerji',
  grade: '12. Sınıf',
  lesson: 'Biyoloji',
  outcome: '12.2.1.1 - Canlılığın devamı için enerjinin gerekliliğini açıklar.',
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 0, title: 'Giriş' },
  { id: 1, title: 'Enerji ve Türleri' },
  { id: 2, title: 'Endergonik ve Ekzergonik' },
  { id: 3, title: 'ATP Molekülü' },
  { id: 4, title: 'ATP Döngüsü' },
  { id: 5, title: 'Kapanış' },
];

export const CHAPTER_BUMPERS: Record<
  number,
  { title: string; subtitle: string; accent: string; accentSoft: string }
> = {
  1: {
    title: 'Enerji ve Türleri',
    subtitle: 'Canlılığın enerji ihtiyacı, Güneş ve kimyasal bağlar',
    accent: '#D97706',
    accentSoft: '#FEF3C7',
  },
  2: {
    title: 'Endergonik ve Ekzergonik',
    subtitle: 'Enerji alan yapım ve enerji salan yıkım tepkimeleri',
    accent: '#059669',
    accentSoft: '#D1FAE5',
  },
  3: {
    title: 'ATP Molekülü',
    subtitle: 'Hücrenin evrensel enerji taşıyıcısı ve köprü görevi',
    accent: '#1E3A5F',
    accentSoft: '#E0F2FE',
  },
  4: {
    title: 'ATP Döngüsü',
    subtitle: 'Fosforilasyon, defosforilasyon ve kesintisiz enerji akışı',
    accent: '#DC2626',
    accentSoft: '#FFEDD5',
  },
};

export interface ChapterQuizData {
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ChapterSummaryData {
  title: string;
  bullets: string[];
}

export const CHAPTER_SUMMARIES: Record<number, ChapterSummaryData> = {
  1: {
    title: 'Bölüm 1 Özeti',
    bullets: [
      'Canlılar tüm yaşamsal olaylar için enerjiye ihtiyaç duyar.',
      'Besinlerdeki enerjinin nihai kaynağı Güneş’tir.',
      'Kovalent bağlardaki kimyasal enerji, kinetik ve ısı enerjisine dönüşür.',
    ],
  },
  2: {
    title: 'Bölüm 2 Özeti',
    bullets: [
      'Endergonik (anabolizma) tepkimeler dışarıdan serbest enerji alır.',
      'Ekzergonik (katabolizma) tepkimeler dış çevreye serbest enerji verir.',
      'Ekzergonik enerjisi, endergonik tepkimelerin itici gücüdür.',
    ],
  },
  3: {
    title: 'Bölüm 3 Özeti',
    bullets: [
      'Endergonik ve ekzergonik tepkimeler doğrudan enerji aktaramaz.',
      'ATP, bu iki süreç arasında köprü kuran aracı moleküldür.',
      'Enerjiyi kısa süreli saklar ve reaksiyonlara hızla aktarır.',
    ],
  },
  4: {
    title: 'Bölüm 4 Özeti',
    bullets: [
      'Fosforilasyon: ADP + Pi + enerji → ATP + H₂O (dehidrasyon).',
      'Defosforilasyon: ATP + H₂O → ADP + Pi + enerji (hidroliz).',
      'Bu iki tepkime hücrede kesintisiz bir döngü oluşturur.',
    ],
  },
};

export const CHAPTER_QUIZZES: Record<number, ChapterQuizData> = {
  1: {
    question: 'Canlıların besinlerde depoladığı kimyasal bağ enerjisinin nihai kaynağı aşağıdakilerden hangisidir?',
    options: [
      { key: 'A', text: 'Güneş' },
      { key: 'B', text: 'Isı enerjisi' },
      { key: 'C', text: 'Kinetik enerji' },
      { key: 'D', text: 'Oktan molekülleri' },
    ],
    correctKey: 'A',
    explanation: 'Üretici canlılar Güneş ışığını yakalar ve organik moleküllerin kimyasal bağlarında depolar.',
  },
  2: {
    question: 'Aşağıdaki olaylardan hangisi dışarıdan serbest enerji alan endergonik (yapım) bir tepkimedir?',
    options: [
      { key: 'A', text: 'Hücresel solunum' },
      { key: 'B', text: 'Protein sentezi' },
      { key: 'C', text: 'Büyük molekül yıkımı' },
      { key: 'D', text: 'Benzinin yanması' },
    ],
    correctKey: 'B',
    explanation: 'Protein sentezi, DNA replikasyonu ve aktif taşıma enerji gerektiren endergonik süreçlerdir.',
  },
  3: {
    question: 'Hücrede ekzergonik ve endergonik tepkimeler arasında köprü kuran evrensel enerji taşıyıcısı hangisidir?',
    options: [
      { key: 'A', text: 'Oktan' },
      { key: 'B', text: 'Su (H₂O)' },
      { key: 'C', text: 'ATP (Adenozin Trifosfat)' },
      { key: 'D', text: 'Protein' },
    ],
    correctKey: 'C',
    explanation: 'Doğrudan enerji aktarımı yapılamadığından ATP, enerji açığa çıkaran ve tüketen tepkimeleri birbirine bağlar.',
  },
  4: {
    question: 'ADP molekülüne inorganik fosfat (Pi) eklenip su açığa çıkarak ATP sentezlenmesi olayına ne denir?',
    options: [
      { key: 'A', text: 'Defosforilasyon' },
      { key: 'B', text: 'Hidroliz' },
      { key: 'C', text: 'Katabolizma' },
      { key: 'D', text: 'Fosforilasyon' },
    ],
    correctKey: 'D',
    explanation: 'Fosforilasyon bir dehidrasyon tepkimesidir; su açığa çıkar ve dışarıdan enerji gerekir.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-s1',
    chapterId: 0,
    cue: 'intro',
    transition: 'iris-reveal',
    text: 'Merhaba! On ikinci sınıf biyoloji dersinde, canlılığın devamını sağlayan enerji dünyasını dört bölümde keşfedeceğiz. Enerji türlerinden endergonik ve ekzergonik tepkimelere, oradan ATP molekülüne ve kesintisiz ATP döngüsüne birlikte bakalım.',
    pauseAfterSec: 1.2,
  },

  // BÖLÜM 1: Enerji ve Türleri
  {
    id: 'ch1-bumper',
    chapterId: 1,
    cue: 'bumper',
    transition: 'camera-pan',
    text: 'Birinci bölüm: Enerji ve türleri. Canlıların neden enerjiye ihtiyaç duyduğunu ve kimyasal bağ enerjisinin dönüşümünü inceleyeceğiz.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch1-s1',
    chapterId: 1,
    cue: 'ch1-needs',
    text: 'Canlılar büyüme, doku onarımı, organların düzenli çalışması, vücut sıcaklığının korunması ve fiziksel etkinlikler için enerjiye ihtiyaç duyar.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch1-s2',
    chapterId: 1,
    cue: 'ch1-sun',
    text: 'Biyolojik sistemlerde iş yapabilme yeteneğine enerji denir. Besinlerde saklı bu enerjinin nihai kaynağı Güneş’tir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch1-s3',
    chapterId: 1,
    cue: 'ch1-types',
    text: 'Hareket halindeki nesnelerin enerjisi kinetik enerjidir. Durum ya da konumdan kaynaklanan depolanmış iş yapma potansiyeli ise potansiyel enerjidir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch1-s4',
    chapterId: 1,
    cue: 'ch1-store',
    text: 'Üretici canlılar Güneş ışığını yakalar ve karbonhidrat, yağ, protein gibi organik moleküllerin kimyasal bağlarında potansiyel enerji olarak depolar.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch1-s5',
    chapterId: 1,
    cue: 'ch1-covalent',
    text: 'Maddelerdeki atomları bir arada tutan kovalent bağlarda depolanan bu potansiyel enerjiye kimyasal enerji adı verilir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch1-s6',
    chapterId: 1,
    cue: 'ch1-compare',
    text: 'Benzindeki oktan molekülleri tutuşunca kimyasal enerji kinetik enerjiye dönüşerek pistonları hareket ettirir. Canlı hücreler de besin bağlarını koparıp enerjiyi kinetik ve ısı enerjisine dönüştürür.',
    pauseAfterSec: 1.3,
  },
  {
    id: 'ch1-summary',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    text: 'Özetle; canlılık enerji gerektirir, besinlerdeki enerjinin kaynağı Güneş’tir ve kovalent bağlardaki kimyasal enerji hücrede kinetik ve ısıya dönüşür.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch1-q',
    chapterId: 1,
    cue: 'quiz-question',
    text: 'Bölüm sorusu: Canlıların besinlerde depoladığı kimyasal bağ enerjisinin nihai kaynağı aşağıdakilerden hangisidir? A) Güneş. B) Isı enerjisi. C) Kinetik enerji. D) Oktan molekülleri.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch1-think',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Düşünmek için dört saniye.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch1-a',
    chapterId: 1,
    cue: 'quiz-answer',
    text: 'Doğru cevap A şıkkı, Güneş’tir. Üretici canlılar Güneş ışığını yakalayarak organik moleküllerin kimyasal bağlarında depolar.',
    pauseAfterSec: 1.4,
  },

  // BÖLÜM 2: Endergonik ve Ekzergonik Tepkimeler
  {
    id: 'ch2-bumper',
    chapterId: 2,
    cue: 'bumper',
    transition: 'masked-reveal',
    text: 'İkinci bölüm: Endergonik ve ekzergonik tepkimeler. Hücredeki yapım ve yıkım olaylarının enerji akışını ve birbirine nasıl bağlandığını göreceğiz.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch2-s1',
    chapterId: 2,
    cue: 'ch2-endergonic',
    text: 'Gerçekleşmek için dışarıdan serbest enerji girişine ihtiyaç duyan biyokimyasal tepkimelere endergonik tepkime denir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch2-s2',
    chapterId: 2,
    cue: 'ch2-anabolism',
    text: 'Küçük moleküllerden büyük moleküllerin sentezlendiği yapım, yani anabolizma tepkimeleri endergoniktir. Protein sentezi, DNA replikasyonu ve aktif taşıma bu gruba girer.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch2-s3',
    chapterId: 2,
    cue: 'ch2-exergonic',
    text: 'Dış çevreye serbest enerji salan tepkimelere ise ekzergonik tepkime denir. Büyük moleküllerin ayrıştığı katabolizma ve hücresel solunum ekzergonik tepkimelerdir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch2-s4',
    chapterId: 2,
    cue: 'ch2-coupling',
    text: 'Hücrede ekzergonik ve endergonik süreçler birbirine bağımlı işler. Ekzergonik tepkimelerden açığa çıkan serbest enerji, endergonik tepkimelerin itici gücüdür.',
    pauseAfterSec: 1.3,
  },
  {
    id: 'ch2-summary',
    chapterId: 2,
    cue: 'summary',
    text: 'Özetle; endergonik tepkimeler enerji alır, ekzergonik tepkimeler enerji salar ve hücre bu iki süreci eşleştirerek yürütür.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch2-q',
    chapterId: 2,
    cue: 'quiz-question',
    text: 'Bölüm sorusu: Aşağıdakilerden hangisi dışarıdan serbest enerji alan endergonik bir tepkimedir? A) Hücresel solunum. B) Protein sentezi. C) Büyük molekül yıkımı. D) Benzinin yanması.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch2-think',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Düşünmek için dört saniye.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch2-a',
    chapterId: 2,
    cue: 'quiz-answer',
    text: 'Doğru cevap B şıkkı, protein sentezidir. Küçük moleküllerden büyük molekül sentezi enerji gerektiren endergonik bir olaydır.',
    pauseAfterSec: 1.4,
  },

  // BÖLÜM 3: ATP Molekülü
  {
    id: 'ch3-bumper',
    chapterId: 3,
    cue: 'bumper',
    transition: 'scale-morph',
    text: 'Üçüncü bölüm: ATP molekülü. Enerji açığa çıkaran ve enerji tüketen tepkimeler arasında köprü kuran evrensel taşıyıcıyı yakından tanıyacağız.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch3-s1',
    chapterId: 3,
    cue: 'ch3-bridge',
    text: 'Hücrelerde ekzergonik ve endergonik tepkimeler arasında doğrudan enerji aktarımı yapılamaz. Arada köprü kuran aracı molekül adenozin trifosfat, yani ATP’dir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch3-s2',
    chapterId: 3,
    cue: 'ch3-structure',
    text: 'ATP molekülü adenin bazı, riboz şekeri ve üç fosfat grubundan oluşur. Enerji, fosfat grupları arasındaki yüksek enerjili bağlarda tutulur.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch3-s3',
    chapterId: 3,
    cue: 'ch3-carrier',
    text: 'ATP, hücre içinde enerjinin kısa süreli saklanmasını ve metabolik reaksiyonlara hızla aktarılmasını sağlayan evrensel enerji taşıyıcısıdır.',
    pauseAfterSec: 1.3,
  },
  {
    id: 'ch3-summary',
    chapterId: 3,
    cue: 'summary',
    text: 'Özetle; doğrudan enerji aktarımı yoktur, ATP iki tepkime türü arasında köprü kurar ve enerjiyi kısa süreli saklayıp hızla taşır.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch3-q',
    chapterId: 3,
    cue: 'quiz-question',
    text: 'Bölüm sorusu: Hücrede ekzergonik ve endergonik tepkimeler arasında köprü kuran evrensel enerji taşıyıcısı hangisidir? A) Oktan. B) Su. C) ATP. D) Protein.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch3-think',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Düşünmek için dört saniye.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch3-a',
    chapterId: 3,
    cue: 'quiz-answer',
    text: 'Doğru cevap C şıkkı, ATP’dir. Enerji açığa çıkaran ve tüketen süreçleri birbirine bağlayan aracı moleküldür.',
    pauseAfterSec: 1.4,
  },

  // BÖLÜM 4: Fosforilasyon, Defosforilasyon ve ATP Döngüsü
  {
    id: 'ch4-bumper',
    chapterId: 4,
    cue: 'bumper',
    transition: 'layered-slide',
    text: 'Dördüncü bölüm: Fosforilasyon, defosforilasyon ve ATP döngüsü. ATP’nin nasıl üretilip hidroliz edildiğini ve döngünün nasıl sürdüğünü izleyeceğiz.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch4-s1',
    chapterId: 4,
    cue: 'ch4-phos',
    text: 'ADP molekülüne bir inorganik fosfat eklenip su açığa çıkarak ATP sentezlenmesine fosforilasyon denir. Bu bir dehidrasyon tepkimesidir ve enerji gerektirir.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch4-s2',
    chapterId: 4,
    cue: 'ch4-dephos',
    text: 'ATP’nin su ile hidroliz edilerek yüksek enerjili fosfat bağının koparılmasına defosforilasyon denir. Sonucunda ADP, inorganik fosfat ve serbest enerji açığa çıkar.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch4-s3',
    chapterId: 4,
    cue: 'ch4-uses',
    text: 'Açığa çıkan bu serbest enerji; biyosentez, kas kasılması, sinirsel iletim ve aktif taşıma gibi endergonik olaylarda kullanılır.',
    pauseAfterSec: 1.1,
  },
  {
    id: 'ch4-s4',
    chapterId: 4,
    cue: 'ch4-cycle',
    text: 'Fosforilasyon ve defosforilasyon hücrede kesintisiz bir döngü halinde işler. Böylece yıkım olaylarından elde edilen enerji yapım olaylarına sürekli iletilir.',
    pauseAfterSec: 1.3,
  },
  {
    id: 'ch4-summary',
    chapterId: 4,
    cue: 'summary',
    text: 'Özetle; fosforilasyon ATP yapımını, defosforilasyon ATP yıkımını sağlar ve bu döngü canlılık boyunca kesintisiz sürer.',
    pauseAfterSec: 1.2,
  },
  {
    id: 'ch4-q',
    chapterId: 4,
    cue: 'quiz-question',
    text: 'Bölüm sorusu: ADP molekülüne inorganik fosfat eklenip su açığa çıkarak ATP sentezlenmesi olayına ne denir? A) Defosforilasyon. B) Hidroliz. C) Katabolizma. D) Fosforilasyon.',
    pauseAfterSec: 0.8,
  },
  {
    id: 'ch4-think',
    chapterId: 4,
    cue: 'quiz-think',
    text: 'Düşünmek için dört saniye.',
    pauseAfterSec: 4,
  },
  {
    id: 'ch4-a',
    chapterId: 4,
    cue: 'quiz-answer',
    text: 'Doğru cevap D şıkkı, fosforilasyondur. Su açığa çıkan bir dehidrasyon tepkimesidir ve enerji gerektirir.',
    pauseAfterSec: 1.4,
  },

  // KAPANIŞ / SONUÇ
  {
    id: 'outro-s1',
    chapterId: 5,
    cue: 'outro',
    transition: 'crossfade',
    text: 'Bu derste enerjinin canlılık için gerekliliğini, kimyasal bağlardan dönüşümünü, endergonik ve ekzergonik tepkimelerin eşleşmesini ve ATP döngüsünü tamamladık. Özetle yaşam, yıkımdan yapıma kesintisiz aktarılan enerjiyle sürer. Bir sonraki derste görüşmek üzere.',
    pauseAfterSec: 0.6,
  },
];
