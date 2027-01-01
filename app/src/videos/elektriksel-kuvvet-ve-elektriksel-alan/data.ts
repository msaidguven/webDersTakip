import type { VideoChapterMeta, VideoSentence } from '@/app/src/video-core/types';

export const VIDEO_META = {
  slug: 'elektriksel-kuvvet-ve-elektriksel-alan',
  topicRoute:
    '/11-sinif/fizik/elektrik-ve-manyetizma/elektriksel-kuvvet-ve-elektriksel-alan',
  title: 'Elektriksel Kuvvet ve Elektriksel Alan',
  grade: '11. Sınıf',
  lesson: 'Fizik',
  outcome:
    'Elektriksel kuvvet, Coulomb Yasası, elektriksel alan, düzgün alan ve Faraday kafesi',
};

export const CHAPTERS: VideoChapterMeta[] = [
  { id: 1, title: 'Elektriksel Kuvvet ve Günlük Hayat' },
  { id: 2, title: 'Coulomb Yasası ve Etki-Tepki' },
  { id: 3, title: 'Elektriksel Alan ve Vektörel Yapı' },
  { id: 4, title: 'Düzgün Alan ve Faraday Kafesi' },
];

export const CHAPTER_SUBTITLES: Record<number, string> = {
  1: 'Kehribardan şimşeğe elektrostatik etkileşimler',
  2: 'Burulma terazisi, ters kare yasası ve ortam etkisi',
  3: 'Görünmez alan çizgileri ve test yükü kavramı',
  4: 'Paralel levhalar ve iletken koruma kalkanı',
};

export interface SummaryItem {
  label: string;
  detail: string;
  color: string;
}

export const CHAPTER_SUMMARIES: Record<number, { title: string; items: SummaryItem[] }> = {
  1: {
    title: 'Elektriksel Kuvvet Temelleri',
    items: [
      {
        label: 'Köken',
        detail: 'Elektrik sözcüğü Antik Yunancada kehribar anlamına gelen "electron" kelimesinden gelir.',
        color: '#B45309',
      },
      {
        label: 'Etkileşim',
        detail: 'Aynı cins yükler birbirini iter; zıt cins yükler ise birbirini çeker.',
        color: '#DC2626',
      },
      {
        label: 'Günlük Hayat',
        detail: 'Yün kazakta saç elektriklenmesi, fotokopi toneri, boyama ve şimşek buna örnektir.',
        color: '#1D4ED8',
      },
    ],
  },
  2: {
    title: 'Coulomb Yasası ve Etki-Tepki',
    items: [
      {
        label: 'Matematiksel Model',
        detail: 'F = k · (q₁ · q₂) / d²; kuvvet yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır.',
        color: '#1D4ED8',
      },
      {
        label: 'Ortam Sabiti (k)',
        detail: 'Ortamın yalıtkanlık özelliği arttıkça Coulomb sabiti küçülür ve kuvvet azalır.',
        color: '#0F766E',
      },
      {
        label: 'Etki-Tepki',
        detail: 'Yükler farklı büyüklükte olsa bile kuvvetler eşit büyüklükte ve zıt yönlüdür.',
        color: '#DC2626',
      },
    ],
  },
  3: {
    title: 'Elektriksel Alan',
    items: [
      {
        label: 'Birim Yük Kuvveti',
        detail: 'Hayalî pozitif test yükü q₀ için elektriksel alan E = F / q₀ şeklinde tanımlanır.',
        color: '#0F766E',
      },
      {
        label: 'Noktasal Yük Alanı',
        detail: 'E = k · q / d² bağıntısıyla hesaplanır; uzaklık iki katına çıkınca dörtte birine iner.',
        color: '#1D4ED8',
      },
      {
        label: 'Vektör Yönü',
        detail: 'Alan vektörü pozitif yükten dışarı doğru, negatif yüke ise içeri doğrudur.',
        color: '#DC2626',
      },
    ],
  },
  4: {
    title: 'Düzgün Alan ve Faraday Kafesi',
    items: [
      {
        label: 'Paralel Levhalar',
        detail: 'Yönü ve büyüklüğü her noktada aynı olan düzgün alan E = V / d ile bulunur.',
        color: '#0F766E',
      },
      {
        label: 'Faraday Kafesi',
        detail: 'Kapalı iletken kafesin içinde elektriksel alan sıfır olur; dış alandan korur.',
        color: '#B45309',
      },
      {
        label: 'Uygulamalar',
        detail: 'Asansörde telefon sinyali, yıldırım düşen uçak ve MRG odası bu ilkeye dayanır.',
        color: '#1D4ED8',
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
      'Aşağıdaki olaylardan hangisi günlük hayatta elektriksel kuvvetin doğrudan bir sonucu değildir?',
    options: [
      { key: 'A', text: 'Fotokopi makinelerinde tonerin kâğıda yapışması' },
      { key: 'B', text: 'Yün kazak çıkarılırken saçların elektriklenmesi' },
      { key: 'C', text: 'Serbest bırakılan taşın yere doğru düşmesi' },
      { key: 'D', text: 'Araçların elektrostatik yöntemle boyanması' },
    ],
    correctKey: 'C',
    explanation:
      'Taşın yere düşmesi kütle çekim kuvvetiyle ilgilidir. Diğer örneklerin tamamı elektriksel kuvvet uygulamalarıdır.',
  },
  2: {
    question:
      'Aralarında d uzaklığı bulunan iki yükten q₁ = +4q, q₂ = +q iken birbirine uyguladıkları kuvvetler için ne söylenir?',
    options: [
      { key: 'A', text: 'q₁ yükü q₂’ye dört kat büyük kuvvet uygular.' },
      { key: 'B', text: 'Eşit büyüklükte ve zıt yönlü itme kuvveti uygularlar.' },
      { key: 'C', text: 'Eşit büyüklükte ve aynı yönlü çekme kuvveti uygularlar.' },
      { key: 'D', text: 'Yalnızca küçük yük büyük yüke kuvvet uygular.' },
    ],
    correctKey: 'B',
    explanation:
      'Newton’ın III. Hareket Yasası gereğince yükler farklı büyüklükte olsa da aynı cins oldukları için eşit büyüklükte ve zıt yönlü itme kuvveti uygularlar.',
  },
  3: {
    question:
      'Bir noktasal yükün oluşturduğu elektriksel alan vektörünün yönü ve uzaklıkla değişimi hangi seçenekte doğru verilmiştir?',
    options: [
      { key: 'A', text: 'Pozitiften dışarı doğru; uzaklık 2 katına çıkarsa E yarıya iner.' },
      { key: 'B', text: 'Negatiften dışarı doğru; uzaklık 2 katına çıkarsa E dört kat artar.' },
      { key: 'C', text: 'Pozitiften dışarı doğru; uzaklık 2 katına çıkarsa E dörtte birine iner.' },
      { key: 'D', text: 'Her yükte merkeze doğru; uzaklığa bağlı değildir.' },
    ],
    correctKey: 'C',
    explanation:
      'Alan çizgileri pozitif yükten dışarı doğrudur. E = k · q / d² olduğu için uzaklık 2d olduğunda alan E / 4 değerine iner.',
  },
  4: {
    question:
      'Yıldırım düşen bir uçağın içindeki yolcuların zarar görmemesinin temel fiziksel nedeni aşağıdakilerden hangisidir?',
    options: [
      { key: 'A', text: 'Uçak gövdesinin kapalı iletken yapı olarak içte E = 0 sağlaması' },
      { key: 'B', text: 'Uçağın yüksek hızda uçması nedeniyle yükün geride kalması' },
      { key: 'C', text: 'Kabin içindeki havanın tamamen vakumlanması' },
      { key: 'D', text: 'Yıldırımın yalnızca pozitif yüklerden oluşması' },
    ],
    correctKey: 'A',
    explanation:
      'Metal uçak gövdesi bir Faraday kafesi gibi davranır. Yük dış yüzeyde toplanır ve iç bölgede elektriksel alan sıfır kalır.',
  },
};

export const SENTENCES: VideoSentence[] = [
  // GİRİŞ
  {
    id: 'intro-1',
    chapterId: 0,
    cue: 'intro',
    transition: 'crossfade',
    text: 'Yün kazağı çıkarırken çıtırdayan kıvılcımlarla, gökyüzünü yaran şimşek aynı fiziksel kuvvetin ürünüdür.',
  },
  {
    id: 'intro-2',
    chapterId: 0,
    cue: 'intro',
    pauseAfterSec: 0.5,
    text: 'Bu derste elektriksel kuvvetten Coulomb Yasası’na, elektriksel alandan Faraday kafesine uzanan dört aşamalı yolculuğa çıkıyoruz.',
  },

  // BÖLÜM 1
  {
    id: 'c1-bump',
    chapterId: 1,
    cue: 'bumper',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
    text: 'Birinci bölüm: Elektriksel kuvvet ve günlük hayat.',
  },
  {
    id: 'c1-origin-1',
    chapterId: 1,
    cue: 'c1-origin',
    transition: 'camera-pan',
    text: 'Yüklü cisimlerin birbirine uyguladığı itme veya çekme şeklindeki elektrostatik etkileşimlere elektriksel kuvvet denir.',
  },
  {
    id: 'c1-origin-2',
    chapterId: 1,
    cue: 'c1-origin',
    text: 'Elektrik sözcüğü, Antik Yunancada kehribar anlamına gelen elektron kelimesine dayanır; çünkü kehribar sürtüldüğünde hafif cisimleri çeker.',
  },
  {
    id: 'c1-daily-1',
    chapterId: 1,
    cue: 'c1-daily',
    transition: 'layered-slide',
    text: 'Günlük hayatta yün kazak çıkarılırken saçların elektriklenmesi ve fotokopi makinelerinde tonerin kâğıda yapışması bu kuvvetle gerçekleşir.',
  },
  {
    id: 'c1-daily-2',
    chapterId: 1,
    cue: 'c1-daily',
    text: 'Araçların pürüzsüz şekilde elektrikle boyanması ve bulutlardan yeryüzüne inen şimşek olayları da elektriksel kuvvetin güçlü örnekleridir.',
  },
  {
    id: 'c1-interact-1',
    chapterId: 1,
    cue: 'c1-interact',
    transition: 'scale-morph',
    text: 'Temel kural nettir: aynı cins yükler birbirini iterken, zıt cins yükler birbirini çeker.',
  },
  {
    id: 'c1-interact-2',
    chapterId: 1,
    cue: 'c1-interact',
    pauseAfterSec: 0.3,
    text: 'Artı ile artı ya da eksi ile eksi uzaklaşır; artı ile eksi ise birbirine yaklaşma eğilimi gösterir.',
  },
  {
    id: 'c1-summary',
    chapterId: 1,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.6,
    text: 'Birinci bölümü özetleyelim: Birincisi, elektrik sözcüğü kehribar anlamına gelen elektron kelimesinden gelir. İkincisi, aynı cins yükler birbirini iter, zıt cins yükler çeker. Üçüncüsü, saç elektriklenmesi, fotokopi, boyama ve şimşek bu kuvvetin günlük hayat örnekleridir.',
  },
  {
    id: 'c1-quiz-q',
    chapterId: 1,
    cue: 'quiz-question',
    transition: 'slide-left',
    text: 'Soru: Aşağıdakilerden hangisi günlük hayatta elektriksel kuvvetin doğrudan bir sonucu değildir? A) Fotokopi makinelerinde tonerin kâğıda yapışması. B) Yün kazak çıkarılırken saçların elektriklenmesi. C) Serbest bırakılan taşın yere doğru düşmesi. D) Araçların elektrostatik yöntemle boyanması.',
  },
  {
    id: 'c1-quiz-think',
    chapterId: 1,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Düşünmek için birkaç saniyeniz var.',
  },
  {
    id: 'c1-quiz-a',
    chapterId: 1,
    cue: 'quiz-answer',
    pauseAfterSec: 0.5,
    text: 'Doğru cevap; C seçeneği. Serbest bırakılan taşın yere düşmesi kütle çekim kuvvetiyle gerçekleşir.',
  },

  // BÖLÜM 2
  {
    id: 'c2-bump',
    chapterId: 2,
    cue: 'bumper',
    transition: 'iris-reveal',
    pauseAfterSec: 0.8,
    text: 'İkinci bölüm: Coulomb Yasası ve etki-tepki ilkesi.',
  },
  {
    id: 'c2-torsion-1',
    chapterId: 2,
    cue: 'c2-torsion',
    transition: 'camera-pan',
    text: 'Charles Coulomb, kendi tasarladığı burulma terazisiyle yüklü küreler arasındaki itme ve çekme kuvvetlerini nicel olarak ölçtü.',
  },
  {
    id: 'c2-torsion-2',
    chapterId: 2,
    cue: 'c2-torsion',
    text: 'İnce telin burulma açısı, yükler arasındaki kuvvetin ne kadar büyüdüğünü doğrudan gösterdi.',
  },
  {
    id: 'c2-model-1',
    chapterId: 2,
    cue: 'c2-model',
    transition: 'scale-morph',
    text: 'Noktasal iki yük arasındaki kuvvet, yük miktarlarının çarpımıyla doğru, aralarındaki uzaklığın karesiyle ters orantılıdır.',
  },
  {
    id: 'c2-model-2',
    chapterId: 2,
    cue: 'c2-model',
    text: 'Bu nedenle uzaklık iki katına çıktığında kuvvet yarıya değil, dörtte birine düşer; doğrultusu ise yükleri birleştiren doğru boyuncadır.',
  },
  {
    id: 'c2-medium-1',
    chapterId: 2,
    cue: 'c2-medium',
    transition: 'layered-slide',
    text: 'Formüldeki Coulomb sabiti ortamın cinsine bağlıdır; ortamın yalıtkanlık özelliği arttıkça bu sabit küçülür ve kuvvet azalır.',
  },
  {
    id: 'c2-medium-2',
    chapterId: 2,
    cue: 'c2-medium',
    text: 'Yük büyüklükleri farklı olsa bile Newton’ın üçüncü yasası gereği iki cismin birbirine uyguladığı kuvvetler eşit büyüklükte ve zıt yönlüdür.',
  },
  {
    id: 'c2-apps-1',
    chapterId: 2,
    cue: 'c2-medium',
    pauseAfterSec: 0.3,
    text: 'Bu ilkeler filtreleme sistemlerinde, LCD ve plazma ekranlarda, gıda sterilizasyonunda ve negatif yüklü DNA çift sarmalının korunmasında kullanılır.',
  },
  {
    id: 'c2-summary',
    chapterId: 2,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.6,
    text: 'İkinci bölümü özetleyelim: Birincisi, Coulomb kuvveti yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır. İkincisi, ortamın yalıtkanlığı arttıkça k sabiti ve kuvvet küçülür. Üçüncüsü, yükler farklı olsa da etki-tepki kuvvetleri eşit büyüklükte ve zıt yönlüdür.',
  },
  {
    id: 'c2-quiz-q',
    chapterId: 2,
    cue: 'quiz-question',
    transition: 'slide-left',
    text: 'Soru: Artı dört q ve artı q yüklerinin birbirine uyguladığı elektriksel kuvvetler için ne söylenir? A) q bir yükü q ikiye dört kat büyük kuvvet uygular. B) Eşit büyüklükte ve zıt yönlü itme kuvveti uygularlar. C) Eşit büyüklükte ve aynı yönlü çekme kuvveti uygularlar. D) Yalnızca küçük yük büyük yüke kuvvet uygular.',
  },
  {
    id: 'c2-quiz-think',
    chapterId: 2,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Etki-tepki ilkesini düşünerek karar verin.',
  },
  {
    id: 'c2-quiz-a',
    chapterId: 2,
    cue: 'quiz-answer',
    pauseAfterSec: 0.5,
    text: 'Doğru cevap; B seçeneği. Yükler farklı büyüklükte olsa da birbirlerine eşit büyüklükte ve zıt yönlü itme kuvveti uygularlar.',
  },

  // BÖLÜM 3
  {
    id: 'c3-bump',
    chapterId: 3,
    cue: 'bumper',
    transition: 'masked-reveal',
    pauseAfterSec: 0.8,
    text: 'Üçüncü bölüm: Elektriksel alan ve vektörel yapı.',
  },
  {
    id: 'c3-test-1',
    chapterId: 3,
    cue: 'c3-test',
    transition: 'zoom-through',
    text: 'Elektrik yüklerinin çevrelerinde oluşturduğu ve diğer yüklü cisimlere etki edebildiği bölgeye elektriksel alan denir.',
  },
  {
    id: 'c3-test-2',
    chapterId: 3,
    cue: 'c3-test',
    text: 'Bir noktadaki alanı belirlemek için oraya hayalî pozitif bir test yükü yerleştirilir ve birim yüke düşen kuvvet E eşittir F bölü q sıfır ile ifade edilir.',
  },
  {
    id: 'c3-point-1',
    chapterId: 3,
    cue: 'c3-point',
    transition: 'camera-pan',
    text: 'Noktasal bir yükün oluşturduğu alan büyüklüğü, E eşittir k çarpı q bölü d kare matematiksel modeliyle hesaplanır.',
  },
  {
    id: 'c3-point-2',
    chapterId: 3,
    cue: 'c3-point',
    text: 'Tıpkı Coulomb kuvvetinde olduğu gibi, kaynaktan uzaklaştıkça alan şiddeti mesafenin karesiyle ters orantılı şekilde zayıflar.',
  },
  {
    id: 'c3-dipole-1',
    chapterId: 3,
    cue: 'c3-dipole',
    transition: 'crossfade',
    text: 'Elektriksel alan vektörü pozitif yüklerden dışarı doğru, negatif yüklerde ise doğrudan yüke doğru yönelir.',
  },
  {
    id: 'c3-dipole-2',
    chapterId: 3,
    cue: 'c3-dipole',
    pauseAfterSec: 0.3,
    text: 'Bir artı ve bir eksi yük yan yana geldiğinde alan çizgileri artıdan çıkıp zarif yaylar çizerek eksi yükte son bulur.',
  },
  {
    id: 'c3-summary',
    chapterId: 3,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.6,
    text: 'Üçüncü bölümü özetleyelim: Birincisi, elektriksel alan hayalî pozitif test yükü için E eşittir F bölü q sıfır şeklinde tanımlanır. İkincisi, noktasal yük alanı E eşittir k çarpı q bölü d kare ile uzaklığın karesiyle azalır. Üçüncüsü, alan vektörü pozitiften dışarı, negatife içeri doğrudur.',
  },
  {
    id: 'c3-quiz-q',
    chapterId: 3,
    cue: 'quiz-question',
    transition: 'slide-left',
    text: 'Soru: Noktasal bir yükün elektriksel alan vektörünün yönü ve uzaklıkla değişimi hangi seçenekte doğrudur? A) Pozitiften dışarı doğru; uzaklık iki katına çıkarsa E yarıya iner. B) Negatiften dışarı doğru; uzaklık iki katına çıkarsa E dört kat artar. C) Pozitiften dışarı doğru; uzaklık iki katına çıkarsa E dörtte birine iner. D) Her yükte merkeze doğru; uzaklığa bağlı değildir.',
  },
  {
    id: 'c3-quiz-think',
    chapterId: 3,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'Alan formülünü ve vektör yönünü kontrol edin.',
  },
  {
    id: 'c3-quiz-a',
    chapterId: 3,
    cue: 'quiz-answer',
    pauseAfterSec: 0.5,
    text: 'Doğru cevap; C seçeneği. Alan pozitif yükten dışarı doğrudur ve uzaklık iki katına çıktığında dörtte birine iner.',
  },

  // BÖLÜM 4
  {
    id: 'c4-bump',
    chapterId: 4,
    cue: 'bumper',
    transition: 'iris-reveal',
    pauseAfterSec: 0.8,
    text: 'Dördüncü bölüm: Düzgün elektriksel alan ve Faraday kafesi.',
  },
  {
    id: 'c4-plates-1',
    chapterId: 4,
    cue: 'c4-plates',
    transition: 'layered-slide',
    text: 'Yönü ve büyüklüğü her noktada aynı kalan alanlara düzgün elektriksel alan denir; paralel levhalar arasında böyle bir alan oluşur.',
  },
  {
    id: 'c4-plates-2',
    chapterId: 4,
    cue: 'c4-plates',
    text: 'Düzgün alanın büyüklüğü, levhalar arasındaki potansiyel farkın levhalar arası uzaklığa bölümü olan E eşittir V bölü d ile hesaplanır.',
  },
  {
    id: 'c4-shield-1',
    chapterId: 4,
    cue: 'c4-shield',
    transition: 'scale-morph',
    text: 'İletken malzemeden yapılmış kapalı kafes yapılarına Faraday kafesi adı verilir.',
  },
  {
    id: 'c4-shield-2',
    chapterId: 4,
    cue: 'c4-shield',
    text: 'Dış alan uygulandığında serbest elektronlar kafesin yüzeyinde yeniden dizilir; böylece iç yüzeydeki elektriksel alan sıfır olur.',
  },
  {
    id: 'c4-apps-1',
    chapterId: 4,
    cue: 'c4-apps',
    transition: 'camera-pan',
    text: 'Asansör içinde cep telefonlarının kapsama alanı dışına çıkması ve yıldırım düşen uçağın içindeki yolcuların korunması bu ilkenin sonucudur.',
  },
  {
    id: 'c4-apps-2',
    chapterId: 4,
    cue: 'c4-apps',
    pauseAfterSec: 0.3,
    text: 'Ayrıca hastanelerdeki MRG odalarının metal levhalarla yalıtılması da dış elektriksel etkileri içeriden uzak tutar.',
  },
  {
    id: 'c4-summary',
    chapterId: 4,
    cue: 'summary',
    transition: 'wipe-up',
    pauseAfterSec: 0.6,
    text: 'Dördüncü bölümü özetleyelim: Birincisi, paralel levhalar arasında düzgün alan E eşittir V bölü d ile sabit kalır. İkincisi, Faraday kafesi içinde elektriksel alan sıfırdır. Üçüncüsü, asansörde sinyal kesilmesi, yıldırım düşen uçak ve MRG odası bu ilkeye dayanır.',
  },
  {
    id: 'c4-quiz-q',
    chapterId: 4,
    cue: 'quiz-question',
    transition: 'slide-left',
    text: 'Soru: Yıldırım düşen bir uçağın içindeki yolcuların zarar görmemesinin temel nedeni nedir? A) Uçak gövdesinin kapalı iletken yapı olarak içte E eşittir sıfır sağlaması. B) Uçağın yüksek hızda uçması nedeniyle yükün geride kalması. C) Kabin içindeki havanın tamamen vakumlanması. D) Yıldırımın yalnızca pozitif yüklerden oluşması.',
  },
  {
    id: 'c4-quiz-think',
    chapterId: 4,
    cue: 'quiz-think',
    pauseAfterSec: 4,
    text: 'İletken kapalı kafesin iç bölgesini düşünün.',
  },
  {
    id: 'c4-quiz-a',
    chapterId: 4,
    cue: 'quiz-answer',
    pauseAfterSec: 0.5,
    text: 'Doğru cevap; A seçeneği. Metal uçak gövdesi bir Faraday kafesi gibi davranarak içeride elektriksel alanı sıfır tutar.',
  },

  // KAPANIŞ
  {
    id: 'outro-1',
    chapterId: 4,
    cue: 'outro',
    transition: 'crossfade',
    pauseAfterSec: 0.8,
    text: 'Görünmez yükler, ters kare yasasıyla etki eder, uzayda elektriksel alan oluşturur ve Faraday kafesiyle kontrol altına alınır. Fizik laboratuvarımızda bir sonraki derste görüşmek üzere.',
  },
];
