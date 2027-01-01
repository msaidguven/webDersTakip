import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'ulkemizin-turk-dunyasiyla-kulturel-is-birlikleri',
  title: 'Ülkemizin Türk Dünyasıyla Kültürel İş birlikleri',
  grade: '6. Sınıf',
  lesson: 'Sosyal Bilgiler',
  unit: 'Evimiz Dünya',
  topicRoute:
    '/6-sinif/sosyal-bilgiler/evimiz-dunya/ulkemizin-turk-dunyasiyla-kulturel-is-birlikleri',
  themeColor: '#0F766E',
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
    title: 'Türk Dünyası ve Coğrafi Kapsamı',
    subtitle: 'Adriyatik’ten Çin Seddi’ne Uzanan Ortak Kültür',
    accent: '#0F766E',
    summaryPoints: [
      {
        tag: 'Coğrafya',
        title: 'Geniş Coğrafi Alan',
        text: 'Adriyatik’ten Çin Seddi’ne yaklaşık 11,2 milyon kilometrekare ve 250 milyon nüfus potansiyeli.',
      },
      {
        tag: 'Üç Grup',
        title: 'Siyasi Yapı Sınıflandırması',
        text: 'Bağımsız Türk devletleri, özerk topluluklar ve farklı devletlerdeki Türk nüfus bölgeleri.',
      },
      {
        tag: '1933 → 1991',
        title: 'Manevi Köprüler',
        text: 'Atatürk dil ve tarih köprülerini vurguladı; Türkiye 1991’de bağımsız Türk cumhuriyetlerini ilk tanıdı.',
      },
    ],
    quiz: {
      question:
        'Türk dünyasını oluşturan topluluklardan hangisi bağımsız Türk devletleri grubunda yer alır?',
      options: [
        'Tataristan ve Başkurdistan',
        'Kazakistan ve Özbekistan',
        'Gagavuz Yeri ve Altay',
        'Bulgaristan ve Kosova',
      ],
      correctIndex: 1,
      explanation:
        'Kazakistan ve Özbekistan bağımsız Türk devletleridir; diğer seçenekler özerk topluluklar veya farklı devletlerin yönetimi altındaki bölgelerdir.',
    },
  },
  2: {
    id: 2,
    label: 'BÖLÜM 02',
    title: 'İş Birliği Kurumları ve Demir İpek Yolu',
    subtitle: 'TDT, Ortak Alfabe, Eğitim, Kalkınma ve Ulaşım',
    accent: '#1D4ED8',
    summaryPoints: [
      {
        tag: '2009 → 2021',
        title: 'TDT ve Ortak Alfabe',
        text: '2025 Turizm Başkenti Celal-Abad seçildi; 34 harfli Ortak Türk Alfabesi üzerinde uzlaşı sağlandı.',
      },
      {
        tag: 'Kurumlar',
        title: 'Eğitim ve Kalkınma Ağı',
        text: 'Yunus Emre Enstitüsü Türkçe öğretir; YTB burs verir; TİKA kalkınma projeleri yürütür.',
      },
      {
        tag: 'Lojistik',
        title: 'Demir İpek Yolu',
        text: 'Bakü-Tiflis-Kars Demiryolu Hattı Türk dünyası arasındaki ticari ve lojistik bağları güçlendirdi.',
      },
    ],
    quiz: {
      question:
        'Türk Devletleri Teşkilatı bünyesinde 2025 yılı Türk Dünyası Turizm Başkenti seçilen şehir hangisidir?',
      options: ['Bakü', 'Tiflis', 'Celal-Abad', 'Kars'],
      correctIndex: 2,
      explanation:
        'Kırgızistan’ın Celal-Abad şehri 2025 yılı Türk Dünyası Turizm Başkenti olarak seçilmiştir.',
    },
  },
  3: {
    id: 3,
    label: 'BÖLÜM 03',
    title: 'Kültür Elçileri ve Ortak Miras',
    subtitle: 'Bilim, Sanat, Spor ve Ortak Kültür Çalışmaları',
    accent: '#B45309',
    summaryPoints: [
      {
        tag: 'Bilim',
        title: 'Prof. Dr. Oktay Sinanoğlu',
        text: '26 yaşında dünyanın en genç profesörü oldu; Türkçenin korunması için mücadele verdi.',
      },
      {
        tag: 'Sanat & Spor',
        title: 'Barış Manço ve Naim Süleymanoğlu',
        text: 'Barış Manço atasözlerini taşıdı; Naim Süleymanoğlu halter başarılarıyla Bulgaristan Türklerinin sesi oldu.',
      },
      {
        tag: 'Ortak Miras',
        title: 'AKM ve TÜRKSOY',
        text: 'Atatürk Kültür Merkezi 18 şahsiyeti çevirir; TÜRKSOY ressamlar buluşmasıyla etkileşimi artırır.',
      },
    ],
    quiz: {
      question:
        'Eserlerinde atasözleri ve deyimleri kullanarak Türk dünyasında kültür elçiliği yapan sanatçımız kimdir?',
      options: [
        'Naim Süleymanoğlu',
        'Oktay Sinanoğlu',
        'Mustafa Kemal Atatürk',
        'Barış Manço',
      ],
      correctIndex: 3,
      explanation:
        'Sanatçı Barış Manço, eserlerinde atasözleri ve deyimleri kullanarak kültür elçiliği yapmıştır.',
    },
  },
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 0, title: 'Giriş' },
  { id: 1, title: CHAPTER_DETAILS[1].title },
  { id: 2, title: CHAPTER_DETAILS[2].title },
  { id: 3, title: CHAPTER_DETAILS[3].title },
  { id: 4, title: 'Sonuç' },
];

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    text: 'Adriyatik kıyılarından Çin Seddi’ne uzanan geniş coğrafyada ortak dil, tarih ve kültürle birbirine bağlanan dev bir aile yaşıyor. Ülkemizin Türk dünyasıyla kültürel iş birliklerini birlikte keşfedelim.',
    transition: 'iris-reveal',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 1: Türk Dünyası ve Coğrafi Kapsamı
  {
    id: 'c1-bumper',
    chapterId: 1,
    cue: 'bumper',
    text: 'Birinci bölüm: Türk dünyası ve coğrafi kapsamı.',
    transition: 'camera-pan',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c1-scope-1',
    chapterId: 1,
    cue: 'c1-scope',
    text: 'Türk dünyası, Orta Asya’dan Balkanlar’a uzanan ve ortak dil, tarih ile kültür bağlarını paylaşan halkların bütünüdür.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c1-scope-2',
    chapterId: 1,
    cue: 'c1-scope',
    text: 'Adriyatik Denizi’nden Büyük Çin Seddi’ne kadar uzanan bu alan, yaklaşık 11,2 milyon kilometrekareyi kapsar ve 250 milyonluk bir nüfus potansiyeline sahiptir.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c1-groups-1',
    chapterId: 1,
    cue: 'c1-groups',
    text: 'Bu topluluklar siyasi yapılarına göre üç grupta incelenir. İlk grupta Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan, Türkmenistan ve Kuzey Kıbrıs Türk Cumhuriyeti gibi bağımsız Türk devletleri yer alır.',
    transition: 'layered-slide',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c1-groups-2',
    chapterId: 1,
    cue: 'c1-groups',
    text: 'İkinci grupta Gagavuz Yeri, Tataristan, Başkurdistan, Altay ve Sincan Uygur Özerk Bölgesi gibi özerk Türk toplulukları bulunur.',
    transition: 'crossfade',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c1-groups-3',
    chapterId: 1,
    cue: 'c1-groups',
    text: 'Üçüncü grupta ise Bulgaristan, Yunanistan, Kosova, Irak ve İran gibi farklı devletlerin yönetimi altında yaşayan Türk nüfus bölgeleri vardır.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c1-history-1',
    chapterId: 1,
    cue: 'c1-history',
    text: 'Mustafa Kemal Atatürk, 1933 yılındaki konuşmasında Sovyetler Birliği’nin dağılabileceğini öngörmüş; kardeş Türk halklarıyla dil, inanç ve tarih köprülerinin sağlam tutulmasını öğütlemiştir.',
    transition: 'scale-morph',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c1-history-2',
    chapterId: 1,
    cue: 'c1-history',
    text: 'Nitekim 1991 yılında Sovyetler Birliği dağıldığında bağımsızlığını kazanan Türk cumhuriyetlerini ilk tanıyan devlet Türkiye olmuştur.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c1-summary',
    chapterId: 1,
    cue: 'summary',
    text: 'Birinci bölümü özetleyelim. Türk dünyası 11,2 milyon kilometrekarelik alanda 250 milyon nüfus potansiyeline sahiptir. Topluluklar bağımsız devletler, özerk bölgeler ve farklı devletlerdeki Türk nüfus olmak üzere üç grupta incelenir. Türkiye, 1991’de bağımsız Türk cumhuriyetlerini ilk tanıyan devlettir.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c1-quiz-q',
    chapterId: 1,
    cue: 'quiz-question',
    text: 'Soru: Türk dünyasını oluşturan topluluklardan hangisi bağımsız Türk devletleri grubunda yer alır? A) Tataristan ve Başkurdistan, B) Kazakistan ve Özbekistan, C) Gagavuz Yeri ve Altay, D) Bulgaristan ve Kosova.',
    transition: 'slide-left',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c1-quiz-t',
    chapterId: 1,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4,
  },
  {
    id: 'c1-quiz-a',
    chapterId: 1,
    cue: 'quiz-answer',
    text: 'Doğru cevap; B seçeneği. Kazakistan ve Özbekistan bağımsız Türk devletleridir; diğer seçenekler özerk topluluklar veya farklı devletlerin yönetimi altındaki bölgelerdir.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 2: İş Birliği Kurumları ve Demir İpek Yolu
  {
    id: 'c2-bumper',
    chapterId: 2,
    cue: 'bumper',
    text: 'İkinci bölüm: İş birliği kurumları ve Demir İpek Yolu.',
    transition: 'camera-pan',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c2-tdt-1',
    chapterId: 2,
    cue: 'c2-tdt',
    text: 'Türk Devletleri Teşkilatı, kısaca TDT, 2009 yılında Türk Dili Konuşan Ülkeler İşbirliği Konseyi adıyla kuruldu ve 2021 yılında bugünkü adını aldı.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c2-tdt-2',
    chapterId: 2,
    cue: 'c2-tdt',
    text: 'Türkiye, Azerbaycan, Kazakistan, Kırgızistan ve Özbekistan bu teşkilatın asıl üyeleridir. Kırgızistan’ın Celal-Abad şehri 2025 yılı Türk Dünyası Turizm Başkenti seçilmiştir.',
    transition: 'crossfade',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c2-tdt-3',
    chapterId: 2,
    cue: 'c2-tdt',
    text: 'Ayrıca teşkilat öncülüğünde kurulan komisyon, 34 harften oluşan Ortak Türk Alfabesi önerisi üzerinde uzlaşı sağlamıştır.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c2-inst-1',
    chapterId: 2,
    cue: 'c2-institutions',
    text: 'Yunus Emre Enstitüsü, yurt dışında kurduğu merkezlerle Türkçe öğretir ve kültür-sanat etkinlikleri yürütür.',
    transition: 'layered-slide',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c2-inst-2',
    chapterId: 2,
    cue: 'c2-institutions',
    text: '2010 yılında kurulan Yurtdışı Türkler ve Akraba Topluluklar Başkanlığı, yani YTB, Türkiye Bursları ile binlerce uluslararası öğrenciye eğitim imkânı sunar.',
    transition: 'crossfade',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c2-inst-3',
    chapterId: 2,
    cue: 'c2-institutions',
    text: 'Türk İşbirliği ve Koordinasyon Ajansı Başkanlığı, yani TİKA ise Balkanlar’dan Türkistan’a kadar kalkınma ve iş birliği projeleri gerçekleştirir.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c2-rail-1',
    chapterId: 2,
    cue: 'c2-railway',
    text: 'Kültürel bağların yanında ulaşım da ülkeleri yakınlaştırır. Bakü-Tiflis-Kars Demiryolu Hattı ile kurulan Demir İpek Yolu, Türk dünyası arasındaki ticari ve lojistik bağları güçlendirmiştir.',
    transition: 'scale-morph',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c2-summary',
    chapterId: 2,
    cue: 'summary',
    text: 'İkinci bölümü özetleyelim. TDT 2021’de bugünkü adını aldı; 2025 Turizm Başkenti Celal-Abad seçildi ve 34 harfli Ortak Türk Alfabesi önerisinde uzlaşıldı. Yunus Emre Enstitüsü Türkçe öğretir, YTB burs verir, TİKA kalkınma projeleri yürütür. Demir İpek Yolu ise ticari bağları güçlendirir.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c2-quiz-q',
    chapterId: 2,
    cue: 'quiz-question',
    text: 'Soru: Türk Devletleri Teşkilatı bünyesinde 2025 yılı Türk Dünyası Turizm Başkenti seçilen şehir hangisidir? A) Bakü, B) Tiflis, C) Celal-Abad, D) Kars.',
    transition: 'slide-left',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c2-quiz-t',
    chapterId: 2,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4,
  },
  {
    id: 'c2-quiz-a',
    chapterId: 2,
    cue: 'quiz-answer',
    text: 'Doğru cevap; C seçeneği. Kırgızistan’ın Celal-Abad şehri 2025 yılı Türk Dünyası Turizm Başkenti seçilmiştir.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // BÖLÜM 3: Kültür Elçileri ve Ortak Miras Çalışmaları
  {
    id: 'c3-bumper',
    chapterId: 3,
    cue: 'bumper',
    text: 'Üçüncü bölüm: Kültür elçileri ve ortak miras çalışmaları.',
    transition: 'camera-pan',
    pauseAfterSec: 0.8,
  },
  {
    id: 'c3-amb-1',
    chapterId: 3,
    cue: 'c3-ambassadors',
    text: 'Türk dünyasının ortak kültürünü temsil eden çok değerli isimler vardır. Profesör Doktor Oktay Sinanoğlu, 26 yaşında dünyanın en genç profesörü unvanını almış ve Türkçenin korunması için mücadele vermiştir.',
    transition: 'masked-reveal',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c3-amb-2',
    chapterId: 3,
    cue: 'c3-ambassadors',
    text: 'Sanatçı Barış Manço, eserlerinde atasözleri ile deyimleri kullanarak unutulmaz bir kültür elçiliği yapmıştır.',
    transition: 'crossfade',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c3-amb-3',
    chapterId: 3,
    cue: 'c3-ambassadors',
    text: 'Cep Herkülü lakaplı millî sporcu Naim Süleymanoğlu ise halterdeki dünya başarılarıyla Bulgaristan’daki Türklerin sesi olmuştur.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c3-her-1',
    chapterId: 3,
    cue: 'c3-heritage',
    text: 'Ortak mirası yaşatan kurumlar da yoğun çalışır. Atatürk Kültür Merkezi Başkanlığı, Türk devlet ve düşünce hayatına yön veren 18 önemli şahsiyetin yaşam öyküsünü yabancı dillere çevirmektedir.',
    transition: 'layered-slide',
    pauseAfterSec: 0.35,
  },
  {
    id: 'c3-her-2',
    chapterId: 3,
    cue: 'c3-heritage',
    text: 'Uluslararası Türk Kültürü Teşkilatı olan TÜRKSOY ise düzenlediği ressamlar buluşması gibi etkinliklerle kültürel etkileşimi artırmaktadır.',
    transition: 'crossfade',
    pauseAfterSec: 0.45,
  },
  {
    id: 'c3-summary',
    chapterId: 3,
    cue: 'summary',
    text: 'Üçüncü bölümü özetleyelim. Oktay Sinanoğlu Türkçeyi savundu, Barış Manço atasözlerini dünyaya taşıdı, Naim Süleymanoğlu ise spor başarılarıyla Bulgaristan Türklerinin sesi oldu. Atatürk Kültür Merkezi 18 şahsiyeti çevirirken TÜRKSOY sanat buluşmalarıyla etkileşimi artırır.',
    transition: 'wipe-up',
    pauseAfterSec: 0.4,
  },
  {
    id: 'c3-quiz-q',
    chapterId: 3,
    cue: 'quiz-question',
    text: 'Soru: Eserlerinde atasözleri ve deyimleri kullanarak Türk dünyasında kültür elçiliği yapan sanatçımız kimdir? A) Naim Süleymanoğlu, B) Oktay Sinanoğlu, C) Mustafa Kemal Atatürk, D) Barış Manço.',
    transition: 'slide-left',
    pauseAfterSec: 0.3,
  },
  {
    id: 'c3-quiz-t',
    chapterId: 3,
    cue: 'quiz-think',
    text: 'Cevabı düşünün.',
    transition: 'crossfade',
    pauseAfterSec: 4,
  },
  {
    id: 'c3-quiz-a',
    chapterId: 3,
    cue: 'quiz-answer',
    text: 'Doğru cevap; D seçeneği. Sanatçı Barış Manço, eserlerinde atasözleri ve deyimleri kullanarak kültür elçiliği yapmıştır.',
    transition: 'crossfade',
    pauseAfterSec: 0.6,
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 4,
    cue: 'outro',
    text: 'Ortak dil, tarih ve kültür köprüleri; kurumlar, demiryolları ve kültür elçileriyle her geçen gün daha da güçleniyor. Bir sonraki derste görüşmek üzere.',
    transition: 'iris-reveal',
    pauseAfterSec: 0.8,
  },
];
