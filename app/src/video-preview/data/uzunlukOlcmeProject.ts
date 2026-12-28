import type { PreviewLessonProject } from '../types';

const MATH_BG = 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)';

export const uzunlukOlcmeProject: PreviewLessonProject = {
  id: 'preview-uzunluk-olcme',
  slug: 'uzunluk-olcme',
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Matematik',
  unitLabel: 'Sayılar ve Nicelikler (2)',
  topicTitle: 'Uzunluk Ölçme',
  sourceRoute:
    'https://www.derstakip.net/6-sinif/matematik/sayilar-ve-nicelikler-2/uzunluk-olcme',
  outcomes: [
    'MAT.6.1.8 — Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme.',
  ],
  scenes: [
    {
      id: 'uzunluk-01',
      order: 1,
      title: 'Her Şeyi Aynı Birimle Ölçebilir miyiz?',
      subtitle: 'Doğru ölçme birimini seçmek',
      learningObjective:
        'Öğrencinin uzunluk ölçerken nesnenin büyüklüğüne uygun birim seçmenin önemini fark etmesi.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'merak-uyandirma',
      durationSec: 25,
      transition: 'crossfade',
      badgeLabel: '01 • Merak Kancası',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Açık zeminde okul kalemi ve kilometre ölçeği karşılaştırması; küçülen ondalık basamakların ardından kalemin yanına gerçek santimetre cetveli yerleşir.',
      visualElements: [
        { id: 'pencil', label: 'Okul kalemi', role: 'hero' },
        { id: 'km-scale', label: 'Kilometre ölçeği', role: 'comparison' },
        { id: 'cm-ruler', label: 'Santimetre cetveli', role: 'tool' },
      ],
      animations: [
        { id: 'a1', target: 'km-scale', type: 'reveal', startRatio: 0, endRatio: 0.35, description: 'Kilometre ölçeği ve çok küçük ondalık gösterim belirir.' },
        { id: 'a2', target: 'cm-ruler', type: 'slide-in', startRatio: 0.72, endRatio: 0.96, description: 'Santimetre cetveli kalemin altına kayarak yerleşir.' },
      ],
      onScreenTexts: ['Her nesneye uygun birim!', 'Kalem → cm'],
      narrationScript:
        'Bir kalemin uzunluğunu kilometreyle ölçtüğümüzü düşünün. Sonuç kaç kilometre çıkar acaba? Çok küçük bir sayı! Peki bu sayıyı okumak ve anlamak kolay olur muydu? İşte uzunluk ölçerken doğru birim seçmek bu yüzden çok önemli.',
      narrationSegments: [
        { text: 'Bir kalemin uzunluğunu kilometreyle ölçtüğümüzü düşünün.' },
        { text: 'Sonuç kaç kilometre çıkar acaba?', pauseAfterSec: 2 },
        { text: 'Çok küçük bir sayı!' },
        { text: 'Peki bu sayıyı okumak ve anlamak kolay olur muydu?', pauseAfterSec: 2 },
        { text: 'İşte uzunluk ölçerken doğru birim seçmek bu yüzden çok önemli.' },
      ],
    },
    {
      id: 'uzunluk-02',
      order: 2,
      title: 'Metreyi Tanıyalım',
      subtitle: 'Temel uzunluk ölçme birimi',
      learningObjective:
        'Metrenin uzunluk ölçmede temel birim olduğunu ve m sembolüyle gösterildiğini öğrenmek.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'kavram-ogretimi',
      durationSec: 25,
      transition: 'slide-left',
      badgeLabel: '02 • Temel Birim',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Metre çubuğu yatay olarak uzar, başlangıç ve bitiş uçları işaretlenir, sağ tarafta m sembolü belirir.',
      visualElements: [
        { id: 'meter-stick', label: 'Metre çubuğu', role: 'hero' },
        { id: 'symbol-m', label: 'm sembolü', role: 'concept' },
      ],
      animations: [
        { id: 'a1', target: 'meter-stick', type: 'draw', startRatio: 0, endRatio: 0.55, description: 'Metre çubuğu yatay olarak açılır.' },
        { id: 'a2', target: 'symbol-m', type: 'highlight', startRatio: 0.35, endRatio: 0.85, description: 'm sembolü vurgulanır.' },
      ],
      onScreenTexts: ['METRE', 'Sembolü: m', '1 m'],
      narrationScript:
        'Uzunluk ölçmede temel aldığımız birim metredir. Metreyi kısaca küçük m harfiyle gösteririz. Bir metreyi gözümüzde canlandıralım. Bir metrelik ölçüm çubuğu, uzunlukları karşılaştırırken kullanabileceğimiz bir referanstır.',
      narrationSegments: [
        { text: 'Uzunluk ölçmede temel aldığımız birim metredir.' },
        { text: 'Metreyi kısaca küçük m harfiyle gösteririz.' },
        { text: 'Bir metreyi gözümüzde canlandıralım.' },
        { text: 'Bir metrelik ölçüm çubuğu, uzunlukları karşılaştırırken kullanabileceğimiz bir referanstır.' },
      ],
    },
    {
      id: 'uzunluk-03',
      order: 3,
      title: 'Metrenin Ast Katları',
      subtitle: 'Desimetre, santimetre ve milimetre',
      learningObjective: 'Desimetre, santimetre ve milimetre birimlerini tanımak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'kavram-ayrimi',
      durationSec: 35,
      transition: 'zoom-through',
      badgeLabel: '03 • Ast Katlar',
      accentColor: '#0284C7',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Metre çubuğu 10 desimetreye, 1 desimetre 10 santimetreye, 1 santimetre 10 milimetreye bölünür ve gerçek metrik cetvel fotoğrafıyla desteklenir.',
      visualElements: [
        { id: 'subunits-scale', label: 'Ölçekli bölünme', role: 'diagram' },
        { id: 'metric-ruler-photo', label: 'Gerçek metrik cetvel', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'subunits-scale', type: 'camera-zoom', startRatio: 0.15, endRatio: 0.7, description: 'Metre → dm → cm → mm kademeli yakınlaşması.' },
        { id: 'a2', target: 'metric-ruler-photo', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Gerçek cetvel üzerinde cm ve mm bölmeleri gösterilir.' },
      ],
      onScreenTexts: ['Desimetre – dm', 'Santimetre – cm', 'Milimetre – mm'],
      narrationScript:
        'Bazen bir metreden çok daha küçük uzunlukları ölçmemiz gerekir. Bunun için metrenin ast katlarını kullanırız. Bunlar desimetre, santimetre ve milimetredir. Desimetre dm, santimetre cm, milimetre ise mm şeklinde gösterilir. Örneğin kalemimizi santimetreyle, çok ince bir kalınlığı ise milimetreyle ifade edebiliriz.',
      narrationSegments: [
        { text: 'Bazen bir metreden çok daha küçük uzunlukları ölçmemiz gerekir.' },
        { text: 'Bunun için metrenin ast katlarını kullanırız.' },
        { text: 'Bunlar desimetre, santimetre ve milimetredir.' },
        { text: 'Desimetre dm, santimetre cm, milimetre ise mm şeklinde gösterilir.' },
        { text: 'Örneğin kalemimizi santimetreyle, çok ince bir kalınlığı ise milimetreyle ifade edebiliriz.' },
      ],
    },
    {
      id: 'uzunluk-04',
      order: 4,
      title: 'Metrenin Üst Katları',
      subtitle: 'Dekametre, hektometre ve kilometre',
      learningObjective: 'Dekametre, hektometre ve kilometre birimlerini tanımak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'kavram-ayrimi',
      durationSec: 30,
      transition: 'crossfade',
      badgeLabel: '04 • Üst Katlar',
      accentColor: '#D97706',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Küçük okul cetvelinden okul bahçesine ve şehirler arası yola doğru ölçek büyür; dam, hm, km etiketleri ve gerçek kilometre tabelası belirir.',
      visualElements: [
        { id: 'scale-zoom-out', label: 'Ölçek büyümesi', role: 'visualization' },
        { id: 'km-sign-photo', label: 'Gerçek kilometre tabelası', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'scale-zoom-out', type: 'camera-pan', startRatio: 0, endRatio: 0.65, description: 'Ölçek dam → hm → km yönünde genişler.' },
        { id: 'a2', target: 'km-sign-photo', type: 'reveal', startRatio: 0.65, endRatio: 0.95, description: 'Kilometre yol tabelası fotoğrafı belirir.' },
      ],
      onScreenTexts: ['Dekametre – dam', 'Hektometre – hm', 'Kilometre – km'],
      narrationScript:
        'Bir okul kaleminden çok daha uzun mesafeleri ölçerken daha büyük birimlere ihtiyaç duyarız. Metreden büyük birimler, metrenin üst katlarıdır. Bunlar dekametre, hektometre ve kilometredir. Kısaca dam, hm ve km şeklinde gösterilir. Özellikle şehirler arasındaki mesafeleri ifade ederken kilometreyi sıkça kullanırız.',
      narrationSegments: [
        { text: 'Bir okul kaleminden çok daha uzun mesafeleri ölçerken daha büyük birimlere ihtiyaç duyarız.' },
        { text: 'Metreden büyük birimler, metrenin üst katlarıdır.' },
        { text: 'Bunlar dekametre, hektometre ve kilometredir.' },
        { text: 'Kısaca dam, hm ve km şeklinde gösterilir.' },
        { text: 'Özellikle şehirler arasındaki mesafeleri ifade ederken kilometreyi sıkça kullanırız.' },
      ],
    },
    {
      id: 'uzunluk-05',
      order: 5,
      title: 'Birimlerin Büyükten Küçüğe Sırası',
      subtitle: 'Yedi uzunluk birimi tek eksende',
      learningObjective: 'Yedi uzunluk birimini büyükten küçüğe sıralamak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'sistem-mantigi',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: '05 • Birim Sıralaması',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Ortadaki m basamağının soluna km, hm, dam; sağına dm, cm, mm basamakları yatay eksen üzerinde kayarak yerleşir.',
      visualElements: [
        { id: 'unit-axis', label: 'Yatay birim ekseni', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'unit-axis', type: 'move', startRatio: 0.15, endRatio: 0.85, description: '7 uzunluk birimi yatay eksene sırayla yerleşir.' },
      ],
      onScreenTexts: ['km → hm → dam → m → dm → cm → mm'],
      narrationScript:
        'Şimdi bütün uzunluk birimlerini bir arada görelim. Büyükten küçüğe doğru sıralamamız kilometre, hektometre, dekametre, metre, desimetre, santimetre ve milimetredir. Metre tam ortadadır. Solunda daha büyük birimler, sağında ise daha küçük birimler bulunur. Bu sıralama, dönüşüm yaparken bize yol gösterir.',
      narrationSegments: [
        { text: 'Şimdi bütün uzunluk birimlerini bir arada görelim.' },
        { text: 'Büyükten küçüğe doğru sıralamamız kilometre, hektometre, dekametre, metre, desimetre, santimetre ve milimetredir.' },
        { text: 'Metre tam ortadadır.' },
        { text: 'Solunda daha büyük birimler, sağında ise daha küçük birimler bulunur.' },
        { text: 'Bu sıralama, dönüşüm yaparken bize yol gösterir.' },
      ],
    },
    {
      id: 'uzunluk-06',
      order: 6,
      title: 'Küçük Birime Geçerken Ne Olur?',
      subtitle: 'Alt basamağa inerken çarpma',
      learningObjective: 'Alt basamağa geçerken her adımda 10 ile çarpıldığını kavramak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'konu-anlatimi',
      durationSec: 35,
      transition: 'crossfade',
      badgeLabel: '06 • Alt Basamağa Dönüşüm',
      accentColor: '#059669',
      backgroundGradient: MATH_BG,
      visualDescription:
        'm basamağından dm ve cm basamağına iki adım inilir; 1 × 10 = 10 ve 10 × 10 = 100 işlemleriyle 1 m = 100 cm elde edilir.',
      visualElements: [
        { id: 'step-down-ladder', label: 'Basamak inişi', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'step-down-ladder', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'Sayı m → dm → cm adımlarında her seferinde 10 ile çarpılır.' },
      ],
      onScreenTexts: ['Alt basamak = ×10', '1 m = 100 cm'],
      narrationScript:
        'Şimdi bir metreyi santimetreye çevirelim. Birim sıralamasında metreden santimetreye doğru iki basamak aşağı ineriz. Her basamakta sayı 10 ile çarpılır. İlk adımda 1 sayısı 10 olur. İkinci adımda 10 sayısı 100 olur. Böylece 1 metrenin 100 santimetre olduğunu buluruz.',
      narrationSegments: [
        { text: 'Şimdi bir metreyi santimetreye çevirelim.' },
        { text: 'Birim sıralamasında metreden santimetreye doğru iki basamak aşağı ineriz.' },
        { text: 'Her basamakta sayı 10 ile çarpılır.' },
        { text: 'İlk adımda 1 sayısı 10 olur.' },
        { text: 'İkinci adımda 10 sayısı 100 olur.' },
        { text: 'Böylece 1 metrenin 100 santimetre olduğunu buluruz.' },
      ],
    },
    {
      id: 'uzunluk-07',
      order: 7,
      title: 'Büyük Birime Geçerken Ne Olur?',
      subtitle: 'Üst basamağa çıkarken bölme',
      learningObjective: "Üst basamağa geçerken her adımda 10'a bölündüğünü kavramak.",
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'konu-anlatimi',
      durationSec: 35,
      transition: 'wipe-up',
      badgeLabel: '07 • Üst Basamağa Dönüşüm',
      accentColor: '#D97706',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Sol taraftaki 100 cm değeri iki basamak yukarı taşınarak önce 10 dm, sonra 1 m olur; sağdaki 1 m hedef alanı netleşir.',
      visualElements: [
        { id: 'step-up-ladder', label: 'Basamak çıkışı', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'step-up-ladder', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: '100 cm → 10 dm → 1 m dönüşümü.' },
      ],
      onScreenTexts: ['Üst basamak = ÷10', '100 cm = 1 m'],
      narrationScript:
        "Bu kez 100 santimetreyi metreye çevirelim. Santimetreden metreye doğru iki basamak yukarı çıkarız. Her adımda sayıyı 10'a böleriz. İlk adımda 100, 10 olur. İkinci adımda 10, 1 olur. Sonuç olarak 100 santimetrenin 1 metreye eşit olduğunu görürüz.",
      narrationSegments: [
        { text: 'Bu kez 100 santimetreyi metreye çevirelim.' },
        { text: 'Santimetreden metreye doğru iki basamak yukarı çıkarız.' },
        { text: "Her adımda sayıyı 10'a böleriz." },
        { text: 'İlk adımda 100, 10 olur.' },
        { text: 'İkinci adımda 10, 1 olur.' },
        { text: 'Sonuç olarak 100 santimetrenin 1 metreye eşit olduğunu görürüz.' },
      ],
    },
    {
      id: 'uzunluk-08',
      order: 8,
      title: '1 Metrenin Farklı Gösterimleri',
      subtitle: 'Uzunluk aynı, birim farklı',
      learningObjective: '1 metrenin 10 dm, 100 cm ve 1000 mm olduğunu öğrenmek.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'derinlestirme',
      durationSec: 35,
      transition: 'crossfade',
      badgeLabel: '08 • Eşitlik İlişkisi',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Sabit uzunluktaki 1 metrelik ölçüm çubuğu sırasıyla 10 dm, 100 cm ve 1000 mm bölmelerine ayrılır; dış sınırları sabit kalır.',
      visualElements: [
        { id: 'constant-bar', label: '1 metrelik sabit çubuk', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'constant-bar', type: 'draw', startRatio: 0.15, endRatio: 0.9, description: 'Çubuk üzerindeki bölme yoğunluğu 10 → 100 → 1000 olarak artar.' },
      ],
      onScreenTexts: ['1 m = 10 dm = 100 cm = 1000 mm'],
      narrationScript:
        'Bir metrenin farklı birimlerle nasıl ifade edildiğine bakalım. Bir metre, 10 desimetredir. Aynı uzunluk 100 santimetreye eşittir. Milimetreye çevirdiğimizde ise 1000 milimetre elde ederiz. Dikkat edin, ölçtüğümüz gerçek uzunluk değişmedi. Yalnızca kullandığımız ölçü birimi değişti.',
      narrationSegments: [
        { text: 'Bir metrenin farklı birimlerle nasıl ifade edildiğine bakalım.' },
        { text: 'Bir metre, 10 desimetredir.' },
        { text: 'Aynı uzunluk 100 santimetreye eşittir.' },
        { text: 'Milimetreye çevirdiğimizde ise 1000 milimetre elde ederiz.' },
        { text: 'Dikkat edin, ölçtüğümüz gerçek uzunluk değişmedi.' },
        { text: 'Yalnızca kullandığımız ölçü birimi değişti.' },
      ],
    },
    {
      id: 'uzunluk-09',
      order: 9,
      title: 'Büyük Mesafelerde Birim Dönüşümü',
      subtitle: 'Metreyi kilometreye çevirmek',
      learningObjective: "Metreden kilometreye dönüşümde 1000'e bölme işlemini uygulamak.",
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'uygulama',
      durationSec: 30,
      transition: 'slide-left',
      badgeLabel: '09 • Kilometre Dönüşümü',
      accentColor: '#0284C7',
      backgroundGradient: MATH_BG,
      visualDescription:
        '3000 m yazılı yol çizgisi boyunca ölçüm işaretçisi ilerler; 3000 ÷ 10 = 300 dam, 300 ÷ 10 = 30 hm, 30 ÷ 10 = 3 km dönüşümü gösterilir.',
      visualElements: [
        { id: 'road-line', label: 'Yol ölçüm çizgisi', role: 'hero' },
        { id: 'div-steps', label: 'Üç basamaklı bölme', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'road-line', type: 'travel', startRatio: 0.2, endRatio: 0.9, description: 'İşaretçi 3 basamak ilerleyerek 3000 m değerini 3 km yapar.' },
      ],
      onScreenTexts: ['3000 m = 3 km'],
      narrationScript:
        "Şimdi daha büyük bir mesafeyi düşünelim. Üç bin metre uzunluğundaki bir yolu kilometre cinsinden ifade etmek istiyoruz. Metreden kilometreye geçerken üç basamak yukarı çıkarız. Her basamakta 10'a böleriz. Yani üç bin metreyi 1000'e böldüğümüzde 3 kilometre elde ederiz.",
      narrationSegments: [
        { text: 'Şimdi daha büyük bir mesafeyi düşünelim.' },
        { text: 'Üç bin metre uzunluğundaki bir yolu kilometre cinsinden ifade etmek istiyoruz.' },
        { text: 'Metreden kilometreye geçerken üç basamak yukarı çıkarız.' },
        { text: "Her basamakta 10'a böleriz." },
        { text: "Yani üç bin metreyi 1000'e böldüğümüzde 3 kilometre elde ederiz." },
      ],
    },
    {
      id: 'uzunluk-10',
      order: 10,
      title: 'Karşılaştırmadan Önce Birimleri Eşitle',
      subtitle: 'Farklı birimlerdeki uzunlukları karşılaştırma',
      learningObjective:
        'Farklı birimlerdeki uzunlukları karşılaştırmak için önce aynı birime dönüştürmek gerektiğini anlamak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'karsilastirma',
      durationSec: 35,
      transition: 'crossfade',
      badgeLabel: '10 • Karşılaştırma Yöntemi',
      accentColor: '#059669',
      backgroundGradient: MATH_BG,
      visualDescription:
        '152 cm ve 1,60 m çubukları ortak ölçeğe getirilir; 152 cm = 1,52 m dönüşümü sonrası 1,52 m < 1,60 m ilişkisi fiziksel uzunluk farkıyla gösterilir.',
      visualElements: [
        { id: 'compare-bars', label: 'Karşılaştırma çubukları', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'compare-bars', type: 'compare', startRatio: 0.35, endRatio: 0.9, description: 'Çubuklar ortak metre ölçeğine hizalanır.' },
      ],
      onScreenTexts: ['Önce birimleri eşitle!', '1,52 m < 1,60 m'],
      narrationScript:
        'İki uzunluğu karşılaştırırken birimlerine dikkat etmeliyiz. Örneğin biri santimetre, diğeri metre cinsinden verilmiş olabilir. Sayılara doğrudan bakarak karar veremeyiz. Önce iki uzunluğu da aynı ölçü birimine dönüştürürüz. Böylece hangisinin daha büyük olduğunu doğru biçimde belirleyebiliriz.',
      narrationSegments: [
        { text: 'İki uzunluğu karşılaştırırken birimlerine dikkat etmeliyiz.' },
        { text: 'Örneğin biri santimetre, diğeri metre cinsinden verilmiş olabilir.' },
        { text: 'Sayılara doğrudan bakarak karar veremeyiz.' },
        { text: 'Önce iki uzunluğu da aynı ölçü birimine dönüştürürüz.' },
        { text: 'Böylece hangisinin daha büyük olduğunu doğru biçimde belirleyebiliriz.' },
      ],
    },
    {
      id: 'uzunluk-11',
      order: 11,
      title: 'Bir Terzinin Kumaşı',
      subtitle: 'Günlük yaşam problemi',
      learningObjective:
        'Günlük yaşam probleminde farklı birimlerle verilen uzunlukları aynı birime dönüştürme gerekliliğini fark etmek.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'uygulama',
      durationSec: 35,
      transition: 'slide-left',
      badgeLabel: '11 • Terzi Problemi',
      accentColor: '#7C3AED',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Gerçek kumaş kesim fotoğrafı ve yatay 2 m kumaş şeridi üzerinde 30 cm ve 4 dm kesim bölgeleri ölçüm şeridiyle işaretlenir.',
      visualElements: [
        { id: 'fabric-photo', label: 'Kumaş kesimi fotoğrafı', role: 'example' },
        { id: 'fabric-strip', label: '2 m kumaş şeridi', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'fabric-strip', type: 'draw', startRatio: 0.15, endRatio: 0.75, description: 'Ölçüm şeridi 30 cm ve 4 dm kesim bölgelerini işaretler.' },
      ],
      onScreenTexts: ['Başlangıç: 2 m', 'Kesilen: 30 cm ve 4 dm', 'Kalan: ? cm'],
      narrationScript:
        'Bir terzinin elinde iki metre uzunluğunda kumaş var. Bu kumaştan otuz santimetre ve dört desimetre uzunluğunda iki parça kesiyor. Geriye kaç santimetre kumaş kalır? Problemi çözerken önce bütün uzunlukları santimetre cinsinden ifade etmeliyiz.',
      narrationSegments: [
        { text: 'Bir terzinin elinde iki metre uzunluğunda kumaş var.' },
        { text: 'Bu kumaştan otuz santimetre ve dört desimetre uzunluğunda iki parça kesiyor.' },
        { text: 'Geriye kaç santimetre kumaş kalır?', pauseAfterSec: 3 },
        { text: 'Problemi çözerken önce bütün uzunlukları santimetre cinsinden ifade etmeliyiz.' },
      ],
    },
    {
      id: 'uzunluk-12',
      order: 12,
      title: 'Kumaşın Kalan Uzunluğunu Bulalım',
      subtitle: 'Adım adım birim dönüşümü ve çıkarma',
      learningObjective:
        '2 m, 30 cm ve 4 dm uzunluklarını santimetreye dönüştürerek çıkarma işlemi yapmak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'uygulamali-karsilastirma',
      durationSec: 55,
      transition: 'crossfade',
      badgeLabel: '12 • Terzi Problemi Çözümü',
      accentColor: '#059669',
      backgroundGradient: MATH_BG,
      visualDescription:
        '2 m = 200 cm, 4 dm = 40 cm dönüşümleri yapılır; 30 + 40 = 70 cm kesilen parçalar kumaştan fiziksel olarak ayrılır ve 200 − 70 = 130 cm kalan kumaş gösterilir.',
      visualElements: [
        { id: 'fabric-cut-anim', label: 'Kumaş kesim animasyonu', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'fabric-cut-anim', type: 'transform', startRatio: 0.15, endRatio: 0.92, description: 'Kesilen parçalar ana kumaştan ayrılır ve 130 cm kalır.' },
      ],
      onScreenTexts: ['2 m = 200 cm', '4 dm = 40 cm', '30 + 40 = 70 cm', '200 − 70 = 130 cm'],
      narrationScript:
        'Şimdi problemi adım adım çözelim. Önce iki metreyi santimetreye çevirelim. Bir metre yüz santimetre olduğuna göre iki metre iki yüz santimetredir. Şimdi dört desimetreyi santimetreye çevirelim. Bir desimetre on santimetre olduğundan dört desimetre kırk santimetredir. Kesilen kumaşların toplamı otuz artı kırktan yetmiş santimetredir. Son olarak iki yüzden yetmişi çıkaralım. İki yüz eksi yetmiş eşittir yüz otuz. Terzinin geriye yüz otuz santimetre kumaşı kalır.',
      narrationSegments: [
        { text: 'Şimdi problemi adım adım çözelim.' },
        { text: 'Önce iki metreyi santimetreye çevirelim.' },
        { text: 'Bir metre yüz santimetre olduğuna göre iki metre iki yüz santimetredir.' },
        { text: 'Şimdi dört desimetreyi santimetreye çevirelim.' },
        { text: 'Bir desimetre on santimetre olduğundan dört desimetre kırk santimetredir.' },
        { text: 'Kesilen kumaşların toplamı otuz artı kırktan yetmiş santimetredir.' },
        { text: 'Son olarak iki yüzden yetmişi çıkaralım.' },
        { text: 'İki yüz eksi yetmiş eşittir yüz otuz.' },
        { text: 'Terzinin geriye yüz otuz santimetre kumaşı kalır.' },
      ],
    },
    {
      id: 'uzunluk-13',
      order: 13,
      title: 'Yürüyüş Yolunun Ne Kadarı Kaldı?',
      subtitle: 'Kilometre ve desimetreden metreye',
      learningObjective:
        'Kilometre ve desimetre cinsinden verilen uzunlukları metreye dönüştürerek kalan mesafeyi hesaplamak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'dusunme-ve-degerlendirme',
      durationSec: 35,
      transition: 'slide-left',
      badgeLabel: '13 • Yürüyüş Yolu Problemi',
      accentColor: '#D97706',
      backgroundGradient: MATH_BG,
      visualDescription:
        '0,09 km toplam yürüyüş yolu üzerinde 500 dm tamamlanan bölüm ilerleme işaretçisiyle boyanır, kalan bölüm soru işaretiyle vurgulanır.',
      visualElements: [
        { id: 'walking-path', label: 'Yürüyüş yolu ölçeği', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'walking-path', type: 'travel', startRatio: 0.15, endRatio: 0.65, description: 'İlerleme işaretçisi tamamlanan 500 dm bölgesinin sonuna ilerler.' },
      ],
      onScreenTexts: ['Toplam: 0,09 km', 'Tamamlanan: 500 dm', 'Kalan: ? m'],
      narrationScript:
        'Bir yürüyüş yolunun toplam uzunluğu sıfır tam yüzde dokuz kilometre. Bu yolun beş yüz desimetrelik kısmı tamamlanmış. Peki geriye kaç metre yol kalmış olabilir? Bu soruda önce kilometreyi ve desimetreyi metreye çevirmemiz gerekiyor. Bir düşünün, hangi işlemleri yapmalıyız?',
      narrationSegments: [
        { text: 'Bir yürüyüş yolunun toplam uzunluğu sıfır tam yüzde dokuz kilometre.' },
        { text: 'Bu yolun beş yüz desimetrelik kısmı tamamlanmış.' },
        { text: 'Peki geriye kaç metre yol kalmış olabilir?', pauseAfterSec: 3 },
        { text: 'Bu soruda önce kilometreyi ve desimetreyi metreye çevirmemiz gerekiyor.' },
        { text: 'Bir düşünün, hangi işlemleri yapmalıyız?', pauseAfterSec: 3 },
      ],
    },
    {
      id: 'uzunluk-14',
      order: 14,
      title: 'Kalan Mesafeyi Hesaplayalım',
      subtitle: 'Ondalık kilometre ve desimetre dönüşümleri',
      learningObjective:
        'Ondalık kilometre ve desimetre dönüşümlerini uygulamak ve çıkarma işlemini yapmak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'uygulama',
      durationSec: 50,
      transition: 'crossfade',
      badgeLabel: '14 • Yürüyüş Yolu Çözümü',
      accentColor: '#059669',
      backgroundGradient: MATH_BG,
      visualDescription:
        '0,09 km = 90 m ve 500 dm = 50 m dönüşümleri yapılır; 90 m yolun 50 m kısmı ayrılır ve 40 m kalan bölüm vurgulanır.',
      visualElements: [
        { id: 'walking-solution', label: 'Ölçekli yol çözümü', role: 'process' },
      ],
      animations: [
        { id: 'a1', target: 'walking-solution', type: 'transform', startRatio: 0.15, endRatio: 0.9, description: 'Tamamlanan 50 m ayrılır, 40 m kalan mesafe vurgulanır.' },
      ],
      onScreenTexts: ['0,09 km = 90 m', '500 dm = 50 m', '90 − 50 = 40 m'],
      narrationScript:
        'Önce sıfır tam yüzde dokuz kilometreyi metreye çevirelim. Bir kilometre bin metre olduğundan sıfır tam yüzde dokuz kilometre doksan metredir. Şimdi beş yüz desimetreyi metreye çevirelim. Bir desimetre onda bir metre olduğundan beş yüz desimetre elli metredir. Tamamlanan yolu toplam yoldan çıkaralım. Doksan eksi elli eşittir kırk. Demek ki geriye kırk metre yol kalmıştır.',
      narrationSegments: [
        { text: 'Önce sıfır tam yüzde dokuz kilometreyi metreye çevirelim.' },
        { text: 'Bir kilometre bin metre olduğundan sıfır tam yüzde dokuz kilometre doksan metredir.' },
        { text: 'Şimdi beş yüz desimetreyi metreye çevirelim.' },
        { text: 'Bir desimetre onda bir metre olduğundan beş yüz desimetre elli metredir.' },
        { text: 'Tamamlanan yolu toplam yoldan çıkaralım.' },
        { text: 'Doksan eksi elli eşittir kırk.' },
        { text: 'Demek ki geriye kırk metre yol kalmıştır.' },
      ],
    },
    {
      id: 'uzunluk-15',
      order: 15,
      title: 'Dönüşüm Yönünü Karıştırma!',
      subtitle: 'Çarpma ve bölme kuralı',
      learningObjective:
        'Alt basamağa inerken çarpma, üst basamağa çıkarken bölme yapılacağını kavramak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'yanilgi-giderme',
      durationSec: 35,
      transition: 'wipe-up',
      badgeLabel: '15 • Altın Kural',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Ortadaki m basamağından sağa inerken sayı büyür (×10), sola çıkarken sayı küçülür (÷10); iki yön net biçimde ayrılır.',
      visualElements: [
        { id: 'direction-rule', label: 'Çift yönlü dönüşüm şeması', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'direction-rule', type: 'move', startRatio: 0.2, endRatio: 0.9, description: 'Zıt yönlü hareket eden sayılar büyür veya küçülür.' },
      ],
      onScreenTexts: ['Aşağı: ×10', 'Yukarı: ÷10'],
      narrationScript:
        "Şimdi çok önemli bir noktaya dikkat edelim. Daha küçük bir birime geçerken aynı uzunluğun sayısal değeri büyür. Bu yüzden her adımda 10 ile çarparız. Daha büyük bir birime geçerken sayısal değer küçülür. Bu yüzden her adımda 10'a böleriz. Unutmayın: Aşağı inerken çarp, yukarı çıkarken böl!",
      narrationSegments: [
        { text: 'Şimdi çok önemli bir noktaya dikkat edelim.' },
        { text: 'Daha küçük bir birime geçerken aynı uzunluğun sayısal değeri büyür.' },
        { text: 'Bu yüzden her adımda 10 ile çarparız.' },
        { text: 'Daha büyük bir birime geçerken sayısal değer küçülür.' },
        { text: "Bu yüzden her adımda 10'a böleriz." },
        { text: 'Unutmayın: Aşağı inerken çarp, yukarı çıkarken böl!' },
      ],
    },
    {
      id: 'uzunluk-16',
      order: 16,
      title: '250 dm mi, 25 m mi?',
      subtitle: 'Sıra sizde: Karşılaştırma etkinliği',
      learningObjective:
        '250 dm ile 25 m uzunluklarını aynı birime dönüştürerek karşılaştırmak.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'degerlendirme',
      durationSec: 45,
      transition: 'crossfade',
      badgeLabel: '16 • Karşılaştırma Etkinliği',
      accentColor: '#7C3AED',
      backgroundGradient: MATH_BG,
      visualDescription:
        '250 dm ve 25 m ölçüm çubukları karşılaştırılır; düşünme süresinin ardından 250 ÷ 10 = 25 m dönüşümüyle iki çubuğun uçları hizalanıp eşit olduğu görülür.',
      visualElements: [
        { id: 'challenge-bars', label: '250 dm ve 25 m çubukları', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'challenge-bars', type: 'compare', startRatio: 0.45, endRatio: 0.92, description: '250 dm çubuğu 25 m ölçeğine dönüşerek eşitlenir.' },
      ],
      onScreenTexts: ['250 dm', '25 m', '250 ÷ 10 = 25', '250 dm = 25 m'],
      narrationScript:
        "Şimdi sıra sizde! İki uzunluğumuz var: İki yüz elli desimetre ve yirmi beş metre. Hangisi daha büyüktür? Hemen karar vermeyin. Önce iki uzunluğu aynı birime çevirelim. Desimetreden metreye geçerken bir basamak yukarı çıkarız ve 10'a böleriz. İki yüz elli bölü on eşittir yirmi beş. Böylece iki uzunluğun birbirine eşit olduğunu buluruz.",
      narrationSegments: [
        { text: 'Şimdi sıra sizde!' },
        { text: 'İki uzunluğumuz var: İki yüz elli desimetre ve yirmi beş metre.' },
        { text: 'Hangisi daha büyüktür?', pauseAfterSec: 3 },
        { text: 'Hemen karar vermeyin.' },
        { text: 'Önce iki uzunluğu aynı birime çevirelim.' },
        { text: "Desimetreden metreye geçerken bir basamak yukarı çıkarız ve 10'a böleriz." },
        { text: 'İki yüz elli bölü on eşittir yirmi beş.' },
        { text: 'Böylece iki uzunluğun birbirine eşit olduğunu buluruz.' },
      ],
    },
    {
      id: 'uzunluk-17',
      order: 17,
      title: 'Uzunluk Ölçmeyi Öğrendik!',
      subtitle: 'Genel özet ve kapanış',
      learningObjective:
        'Metreyi, ast ve üst katlarını, birim dönüşümünü ve karşılaştırma yöntemini sentezlemek.',
      curriculumOutcome: 'MAT.6.1.8',
      phase: 'ozet',
      durationSec: 40,
      transition: 'fade',
      badgeLabel: '17 • Genel Özet',
      accentColor: '#2563EB',
      backgroundGradient: MATH_BG,
      visualDescription:
        'Merkezde metre çubuğu, solunda üst katlar, sağında ast katlar birleşir; ×10/÷10 kuralları ve gerçek ölçüm araçları (cetvel, mezura, km tabelası) sırayla gösterilir.',
      visualElements: [
        { id: 'summary-axis', label: '7 birim ve dönüşüm kuralları', role: 'hero' },
        { id: 'real-tools', label: 'Cetvel, mezura ve km tabelası', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'summary-axis', type: 'reveal', startRatio: 0, endRatio: 0.6, description: 'Yedi birim ve ×10/÷10 kuralları birleşir.' },
        { id: 'a2', target: 'real-tools', type: 'slide-in', startRatio: 0.65, endRatio: 0.95, description: 'Gerçek ölçüm araçları ve kapanış sorusu gösterilir.' },
      ],
      onScreenTexts: [
        'Temel birim: m',
        'Alt basamak: ×10',
        'Üst basamak: ÷10',
        'Karşılaştırmadan önce birimleri eşitle!',
      ],
      narrationScript:
        "Bugün uzunluk ölçmenin temel kurallarını öğrendik. Metre, temel uzunluk birimimizdir. Metreden küçük uzunluklar için desimetre, santimetre ve milimetreyi kullanırız. Daha büyük uzunluklarda ise dekametre, hektometre ve kilometre işimize yarar. Küçük birime geçerken 10 ile çarpar, büyük birime geçerken 10'a böleriz. Farklı birimlerdeki uzunlukları karşılaştırmadan önce aynı birime dönüştürürüz. Peki günlük hayatta neden her şeyi tek bir birimle ölçmüyoruz? Çünkü her uzunluk için uygun birim seçmek ölçmeyi ve anlamayı kolaylaştırır.",
      narrationSegments: [
        { text: 'Bugün uzunluk ölçmenin temel kurallarını öğrendik.' },
        { text: 'Metre, temel uzunluk birimimizdir.' },
        { text: 'Metreden küçük uzunluklar için desimetre, santimetre ve milimetreyi kullanırız.' },
        { text: 'Daha büyük uzunluklarda ise dekametre, hektometre ve kilometre işimize yarar.' },
        { text: "Küçük birime geçerken 10 ile çarpar, büyük birime geçerken 10'a böleriz." },
        { text: 'Farklı birimlerdeki uzunlukları karşılaştırmadan önce aynı birime dönüştürürüz.' },
        { text: 'Peki günlük hayatta neden her şeyi tek bir birimle ölçmüyoruz?', pauseAfterSec: 3 },
        { text: 'Çünkü her uzunluk için uygun birim seçmek ölçmeyi ve anlamayı kolaylaştırır.' },
      ],
    },
  ],
};
