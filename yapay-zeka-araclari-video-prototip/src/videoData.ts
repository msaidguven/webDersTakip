import { SceneMeta } from './types';

export const VIDEO_INFO = {
  title: 'Yapay Zekâ Araçları',
  subtitle: 'Fikirden Sorumlu Kullanıma',
  grade: '6. Sınıf',
  subject: 'Bilişim Teknolojileri ve Yazılım',
  unit: 'Yapay Zekâ',
  outcome: 'BTY.6.5.2 — Yapay zekâ araç ve teknolojileri ile çalışabilme',
};

export const SCENES: SceneMeta[] = [
  {
    id: 'scene-01',
    number: 1,
    title: 'Birçok Görev, Birçok Araç',
    subtitle: 'Açılış',
    duration: 18,
    mood: 'lab',
    cues: [
      {
        start: 0.5,
        end: 5.5,
        text: 'Bir yapay zekâ metin yazar, bir diğeri görüntü oluşturur, sesi analiz eder, dilleri çevirir.',
      },
      {
        start: 6.2,
        end: 11.2,
        text: 'Sayısal verileri anlamlı grafiklere dönüştürenler de var.',
      },
      {
        start: 11.8,
        end: 17.2,
        text: 'Peki, yapay zekâ her işi gerçekten aynı şekilde mi yapar?',
      },
    ],
  },
  {
    id: 'scene-02',
    number: 2,
    title: 'Teknoloji ve Araç Ayrımı',
    subtitle: 'Altyapıdan Uygulamaya',
    duration: 30,
    mood: 'energy',
    cues: [
      {
        start: 0.6,
        end: 6.5,
        text: 'Elektrik şebekesini düşün: Tek bir altyapı; lambayı yakar, fırını ısıtır, televizyonu çalıştırır.',
      },
      {
        start: 7.2,
        end: 13.8,
        text: 'Yapay zekâ da böyledir. Yapay zekâ teknolojisi arka plandaki altyapıdır.',
      },
      {
        start: 14.3,
        end: 20.5,
        text: 'Yapay zekâ aracı ise bu altyapıyı kullanarak belirli bir işi yapan uygulamadır.',
      },
      {
        start: 21.2,
        end: 29.2,
        text: 'Alan Turing’in sorusu, John McCarthy’nin adı ve Fei-Fei Li’nin görsel veri çalışması bu altyapıyı bugünlere taşıdı.',
      },
    ],
  },
  {
    id: 'scene-03',
    number: 3,
    title: 'İhtiyaca Uygun Aracı Seçme',
    subtitle: 'Amaca Göre Araç',
    duration: 34,
    mood: 'studio',
    cues: [
      {
        start: 0.6,
        end: 7.5,
        text: 'Çevre kirliliği konulu bir okul panosu için hem bilgilendirici metne hem dikkat çekici görsele ihtiyaç var.',
      },
      {
        start: 8.0,
        end: 13.5,
        text: 'Bunun için iki ayrı süreç gerekir: biri metin üretir, diğeri görsel tasarlar.',
      },
      {
        start: 14.2,
        end: 23.0,
        text: 'Sesli asistan, öneri sistemi, çeviri, seslendirme, müzik üretimi ve veri analizi de farklı görevler için geliştirilir.',
      },
      {
        start: 23.8,
        end: 33.2,
        text: 'Araç seçerken kolaylık, hız, doğruluk, dil desteği, yaş sınırı ve veri gizliliğine birlikte bakarız.',
      },
    ],
  },
  {
    id: 'scene-04',
    number: 4,
    title: 'Komut ve Çıktı',
    subtitle: 'Açık İfade Gücü',
    duration: 36,
    mood: 'prompt',
    cues: [
      {
        start: 0.5,
        end: 7.0,
        text: '“Şehir çiz.” gibi belirsiz bir komut verdiğimizde araç ne hayal ettiğimizi bilemez; sonuç sade ve eksik kalır.',
      },
      {
        start: 7.6,
        end: 17.5,
        text: 'Konuyu, ayrıntıları ve biçimi eklediğimizde — yüksek binalar, uçan araçlar, parlak renkler — görüntü tamamen dönüşür.',
      },
      {
        start: 18.2,
        end: 26.5,
        text: 'İlk çıktıyı yeniden düzenleyebiliriz: “Metni yarıya indir.” dediğimizde girdi değişir, çıktı kısalır.',
      },
      {
        start: 27.3,
        end: 35.0,
        text: 'Unutma! Komutlara adın, adresin, telefonun gibi kişisel verileri asla yazma.',
      },
    ],
  },
  {
    id: 'scene-05',
    number: 5,
    title: 'Yaratıcılık ve İnsanın Rolü',
    subtitle: 'Yönlendiren İnsan',
    duration: 26,
    mood: 'cosmos',
    cues: [
      {
        start: 0.6,
        end: 6.5,
        text: 'Fantastik bir uzay manzarası tasarlamak istediğinde her şey senin fikrinle başlar.',
      },
      {
        start: 7.2,
        end: 14.0,
        text: 'Fikrini komuta dönüştürürsün; yapay zekâ bir taslak üretir ama ilk çıktı son karar değildir.',
      },
      {
        start: 14.6,
        end: 20.5,
        text: 'Renkleri, açıyı ve ayrıntıları seçen, beğenmediğini değiştirip geliştiren sensin.',
      },
      {
        start: 21.0,
        end: 25.4,
        text: 'Yapay zekâ yardımcıdır. Yaratıcı kararları veren insandır.',
      },
    ],
  },
  {
    id: 'scene-06',
    number: 6,
    title: 'Verimlilik ve Doğruluk',
    subtitle: 'Hız Tek Başına Yetmez',
    duration: 32,
    mood: 'compare',
    cues: [
      {
        start: 0.6,
        end: 8.2,
        text: 'İlk araç saniyeler içinde çıktı verir ama içinde bilimsel hatalar vardır; düzeltmek çok zaman alır.',
      },
      {
        start: 8.8,
        end: 17.0,
        text: 'İkinci araç biraz daha yavaş çalışır fakat doğru ve amaca uygun sonuç üretir; az düzeltmeyle biter.',
      },
      {
        start: 17.6,
        end: 24.5,
        text: 'Yapay zekâ bazen olmayan bir bilgiyi gerçekmiş gibi sunabilir. Her zaman tarafsız ve hatasız değildir.',
      },
      {
        start: 25.0,
        end: 31.4,
        text: 'Bu yüzden çıktıları güvenilir kaynaklardan doğrulamak gerçek verimliliğin parçasıdır.',
      },
    ],
  },
  {
    id: 'scene-07',
    number: 7,
    title: 'Deepfake ve Manipülasyon',
    subtitle: 'Dijital Okuryazarlık',
    duration: 30,
    mood: 'alert',
    cues: [
      {
        start: 0.6,
        end: 7.8,
        text: 'Deepfake, yapay zekâyla bir kişinin yüzünün, görüntüsünün veya sesinin gerçeğe çok benzer biçimde taklit edilmesidir.',
      },
      {
        start: 8.5,
        end: 16.5,
        text: 'Dikkatli bakınca ipuçları yakalanabilir: dudak ve ses uyumsuzluğu, yapay ışık yansımaları veya kenar bulanıklığı.',
      },
      {
        start: 17.2,
        end: 23.0,
        text: 'Her gördüğümüz ve duyduğumuz video gerçek olmayabilir.',
      },
      {
        start: 23.6,
        end: 29.2,
        text: 'Şüpheli bir içerikle karşılaşırsan paylaşma; dur, doğrula ve güvendiğin bir yetişkine bildir.',
      },
    ],
  },
  {
    id: 'scene-08',
    number: 8,
    title: 'Etik, Telif ve Sorumluluk',
    subtitle: 'Sorumlu Kullanım',
    duration: 28,
    mood: 'ethics',
    cues: [
      {
        start: 0.6,
        end: 7.5,
        text: 'Birinin fotoğrafını izinsiz kullanmak kişisel verilere ve mahremiyete saygısızlıktır.',
      },
      {
        start: 8.2,
        end: 14.8,
        text: 'Bir eseri kaynak göstermeden kendinin gibi sunmak ise telif kurallarını ihlal eder.',
      },
      {
        start: 15.5,
        end: 21.8,
        text: 'Hatalı bir yapay zekâ önerisini kontrol etmeden kullanmanın sorumluluğu da yalnızca teknolojiye atılamaz.',
      },
      {
        start: 22.4,
        end: 27.4,
        text: 'Yapay zekâyı kullanmak kadar, nasıl kullandığımız da önemlidir.',
      },
    ],
  },
  {
    id: 'scene-09',
    number: 9,
    title: 'Fikirden Sorumlu Kullanıma',
    subtitle: 'Kapanış',
    duration: 26,
    mood: 'finale',
    cues: [
      {
        start: 0.6,
        end: 6.5,
        text: 'Artık bu laboratuvardaki her aracın farklı bir görev için çalıştığını biliyorsun.',
      },
      {
        start: 7.2,
        end: 13.5,
        text: 'Düşünme sorusu: Bir yapay zekâ aracından iyi sonuç almak için en önemli şey nedir?',
      },
      {
        start: 16.5,
        end: 25.0,
        text: 'İnsanın doğru aracı seçmesi, açık komut vermesi ve çıktıyı dikkatle denetlemesidir.',
      },
    ],
  },
];

export const TOTAL_DURATION = SCENES.reduce((acc, s) => acc + s.duration, 0);

export function getSceneAtTime(time: number): {
  scene: SceneMeta;
  index: number;
  elapsed: number;
  progress: number;
} {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION, time));
  let cursor = 0;
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    if (clamped < cursor + s.duration || i === SCENES.length - 1) {
      const elapsed = Math.max(0, Math.min(s.duration, clamped - cursor));
      return { scene: s, index: i, elapsed, progress: s.duration > 0 ? elapsed / s.duration : 0 };
    }
    cursor += s.duration;
  }
  const last = SCENES[SCENES.length - 1];
  return { scene: last, index: SCENES.length - 1, elapsed: last.duration, progress: 1 };
}

export function getSceneStartTime(index: number): number {
  let acc = 0;
  for (let i = 0; i < index && i < SCENES.length; i++) {
    acc += SCENES[i].duration;
  }
  return acc;
}
