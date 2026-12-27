export interface VideoLessonQuestion {
  id: string;
  prompt: string;
  hint?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export type VideoInteractiveStep =
  | {
      kind: 'video';
      id: string;
      badge: string;
      title: string;
      subtitle: string;
      sceneIds: string[];
    }
  | {
      kind: 'question';
      id: string;
      badge: string;
      title: string;
      question: VideoLessonQuestion;
    };

export const BASIT_OLAYLAR_V2_STEPS: VideoInteractiveStep[] = [
  {
    kind: 'video',
    id: 'step-v1-hook',
    badge: '1. Bölüm · Giriş',
    title: 'Bir Çekilişte Kazanma Şansın',
    subtitle: 'Olasılık kavramını günlük hayattan bir örnekle keşfet.',
    sceneIds: ['probability-hook'],
  },
  {
    kind: 'question',
    id: 'step-q1-hook',
    badge: '1. Ara Kontrol',
    title: 'Şansını Yorumla',
    question: {
      id: 'q1',
      prompt: '100 biletin satıldığı bir çekilişte 1 bilet alan Ali ile 5 bilet alan Zeynep’in kazanma şansları için ne söylenebilir?',
      hint: 'Bilet sayısı arttıkça istenen durum sayısı nasıl değişir?',
      options: [
        'İkisinin de kazanma şansı eşittir.',
        'Zeynep’in kazanma şansı Ali’nin 5 katıdır.',
        'Ali’nin kazanma şansı daha fazladır.',
        'Çekilişte kimin kazanacağı kesin olarak bilinir.',
      ],
      correctIndex: 1,
      explanation: 'Toplam 100 bilet arasından 5 bilete sahip olan Zeynep’in istenen çıktı sayısı 5, Ali’nin 1 olduğu için Zeynep’in şansı 5 kat fazladır.',
    },
  },
  {
    kind: 'video',
    id: 'step-v2-concepts',
    badge: '2. Bölüm · Temel Kavramlar',
    title: 'Deney, Olay ve Çıktı',
    subtitle: 'Olasılığın üç temel yapı taşını öğren.',
    sceneIds: ['experiment-definition', 'event-definition', 'outcome-definition'],
  },
  {
    kind: 'question',
    id: 'step-q2-concepts',
    badge: '2. Ara Kontrol',
    title: 'Kavramları Ayırt Et',
    question: {
      id: 'q2',
      prompt: 'Hilesiz bir zarın havaya atılması işleminde, üst yüze "çift sayı gelmesi" aşağıdakilerden hangisidir?',
      hint: 'Deneyde gerçekleşmesini istediğimiz özel duruma ne ad verilir?',
      options: ['Deney', 'Olay', 'Örnek Uzay', 'İmkânsız Durum'],
      correctIndex: 1,
      explanation: 'Zarın atılması "deney", gelebilecek her bir yüz (1, 2, 3, 4, 5, 6) "çıktı", gerçekleşmesini istediğimiz "çift sayı gelmesi" ise "olay"dır.',
    },
  },
  {
    kind: 'video',
    id: 'step-v3-outcomes',
    badge: '3. Bölüm · Olası Durumlar',
    title: 'Olası Durumları Sayma',
    subtitle: 'Madeni para, zar ve renkli bilye örnekleriyle olası durumları incele.',
    sceneIds: ['possible-outcomes', 'coin-dice-comparison', 'marble-total-count', 'marble-not-yellow'],
  },
  {
    kind: 'question',
    id: 'step-q3-outcomes',
    badge: '3. Ara Kontrol',
    title: 'Olası Durum Sayısı',
    question: {
      id: 'q3',
      prompt: 'Bir torbada özdeş 4 kırmızı, 3 mavi ve 5 yeşil bilye vardır. Torbadan rastgele seçilen bir bilyenin "yeşil olmama" olayına ait kaç olası durum vardır?',
      hint: 'Yeşil olmayan bilyelerin toplam sayısını hesapla.',
      options: ['5', '7', '9', '12'],
      correctIndex: 1,
      explanation: 'Yeşil olmayan bilyeler kırmızı (4) ve mavi (3) bilyelerdir. Toplam 4 + 3 = 7 farklı olası durum vardır.',
    },
  },
  {
    kind: 'video',
    id: 'step-v4-compare',
    badge: '4. Bölüm · Karşılaştırma',
    title: 'Daha Fazla, Daha Az ve Eşit Olasılık',
    subtitle: 'Olayların olma olasılıklarını karşılaştır.',
    sceneIds: ['probability-comparison', 'equal-probability', 'comparison-summary'],
  },
  {
    kind: 'question',
    id: 'step-q4-compare',
    badge: '4. Ara Kontrol',
    title: 'Olasılıkları Karşılaştır',
    question: {
      id: 'q4',
      prompt: 'Bir kutuda 6 çilekli, 6 limonlu ve 3 naneli şeker vardır. Rastgele bir şeker seçildiğinde aşağıdakilerden hangisi doğrudur?',
      options: [
        'Naneli gelme olasılığı en fazladır.',
        'Çilekli ve limonlu gelme olasılıkları eşittir.',
        'Limonlu gelme olasılığı çilekliden azdır.',
        'Tüm şekerlerin gelme olasılığı eşittir.',
      ],
      correctIndex: 1,
      explanation: 'Çilekli (6) ve limonlu (6) şeker sayıları eşit olduğu için seçilme olasılıkları eşittir; naneli (3) ise daha az olasılıklıdır.',
    },
  },
  {
    kind: 'video',
    id: 'step-v5-equal',
    badge: '5. Bölüm · Birim Olasılık',
    title: 'Eşit Şans ve 1/n Kuralı',
    subtitle: 'Her bir çıktının eşit şansa sahip olduğu durumları gör.',
    sceneIds: ['equal-chance', 'unit-probability-formula', 'four-choice-example', 'dice-unit-probability'],
  },
  {
    kind: 'question',
    id: 'step-q5-equal',
    badge: '5. Ara Kontrol',
    title: 'Birim Olasılık Hesabı',
    question: {
      id: 'q5',
      prompt: '1’den 8’e kadar numaralandırılmış özdeş 8 kart ters çevrilip karıştırılıyor. Rastgele seçilen bir kartın üzerindeki sayının 5 olma olasılığı kaçtır?',
      hint: 'Eşit şansa sahip n durumdan her birinin olasılığı 1/n’dir.',
      options: ['1/5', '1/8', '5/8', '3/8'],
      correctIndex: 1,
      explanation: 'Eşit şansa sahip 8 olası durum vardır. 5 sayısı bunlardan yalnızca 1 tanesi olduğu için olasılık 1/8 olur.',
    },
  },
  {
    kind: 'video',
    id: 'step-v6-limits',
    badge: '6. Bölüm · Sınırlar ve Türler',
    title: 'İmkânsız, Kesin ve Olmama Olasılığı',
    subtitle: 'Olasılığın 0 ile 1 arasındaki sınırlarını keşfet.',
    sceneIds: ['probability-range', 'impossible-event', 'certain-event', 'complement-probability'],
  },
  {
    kind: 'question',
    id: 'step-q6-limits',
    badge: '6. Ara Kontrol',
    title: 'Olmama Olasılığı',
    question: {
      id: 'q6',
      prompt: 'Bir olayın gerçekleşme olasılığı 3/7 ise, bu olayın gerçekleşmeme olasılığı kaçtır?',
      hint: 'Bir olayın olma ve olmama olasılıkları toplamı daima 1’e eşittir.',
      options: ['1/7', '3/7', '4/7', '7/7'],
      correctIndex: 2,
      explanation: 'Olma ve olmama olasılıklarının toplamı 1’dir. 1 − 3/7 = 4/7 bulunur.',
    },
  },
  {
    kind: 'video',
    id: 'step-v7-formula',
    badge: '7. Bölüm · Basit Olay Formülü',
    title: 'Basit Bir Olayın Olma Olasılığı',
    subtitle: 'İstenen durumların sayısını tüm olası durumların sayısına böl.',
    sceneIds: ['simple-probability-formula', 'probability-calculation-steps', 'prime-dice-probability', 'prime-dice-solution'],
  },
  {
    kind: 'question',
    id: 'step-q7-formula',
    badge: '7. Ara Kontrol',
    title: 'Formülü Uygula',
    question: {
      id: 'q7',
      prompt: '1’den 12’ye kadar numaralandırılmış özdeş 12 kart arasından rastgele çekilen bir kartın asal sayı olma olasılığı kaçtır?',
      hint: '1 ile 12 arasındaki asal sayılar: 2, 3, 5, 7, 11 (1 asal değildir!).',
      options: ['4/12', '5/12', '6/12', '7/12'],
      correctIndex: 1,
      explanation: '1–12 arasındaki asal sayılar 2, 3, 5, 7 ve 11 olmak üzere 5 tanedir. Tüm durumlar 12 olduğu için olasılık 5/12’dir.',
    },
  },
  {
    kind: 'video',
    id: 'step-v8-summary',
    badge: '8. Bölüm · Günlük Hayat ve Özet',
    title: 'Günlük Hayat Örneği ve Büyük Özet',
    subtitle: 'Otobüs koltukları örneğiyle öğrendiklerini pekiştir.',
    sceneIds: ['bus-seat-problem', 'bus-seat-solution', 'probability-final-summary'],
  },
  {
    kind: 'question',
    id: 'step-q8-final-1',
    badge: 'Final Testi · 1 / 3',
    title: 'Zar Problemi',
    question: {
      id: 'q8a',
      prompt: 'Hilesiz bir zar atıldığında üst yüze 4’ten büyük bir sayı gelme olasılığı en sade hâliyle kaçtır?',
      options: ['1/6', '1/3', '1/2', '2/3'],
      correctIndex: 1,
      explanation: '4’ten büyük sayılar 5 ve 6 olmak üzere 2 tanedir. 2/6 sadeleştiğinde 1/3 olur.',
    },
  },
  {
    kind: 'question',
    id: 'step-q8-final-2',
    badge: 'Final Testi · 2 / 3',
    title: 'Sınıf Seçimi',
    question: {
      id: 'q8b',
      prompt: '20 kişilik bir sınıfta 8 kız öğrenci vardır. Sınıftan rastgele seçilen bir öğrencinin erkek olma olasılığı kaçtır?',
      options: ['2/5', '3/5', '8/12', '1/2'],
      correctIndex: 1,
      explanation: 'Erkek öğrenci sayısı 20 − 8 = 12’dir. Olasılık 12/20 = 3/5 olur.',
    },
  },
  {
    kind: 'question',
    id: 'step-q8-final-3',
    badge: 'Final Testi · 3 / 3',
    title: 'Olasılık Sınırı',
    question: {
      id: 'q8c',
      prompt: 'Aşağıdaki sayılardan hangisi bir olayın olma olasılığı OLAMAZ?',
      options: ['0', '0,45', '1', '5/4'],
      correctIndex: 3,
      explanation: 'Bir olayın olma olasılığı en az 0, en fazla 1 olabilir. 5/4 = 1,25 > 1 olduğu için olasılık değeri olamaz.',
    },
  },
];
