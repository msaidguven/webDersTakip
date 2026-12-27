import type {
  PreviewChapterDefinition,
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneDefinition,
} from '../types';

const BADGE = '11. Sınıf · Fizik';
const BG = 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)';

function segs(...items: PreviewNarrationSegment[]): PreviewNarrationSegment[] {
  return items;
}

function estimateDurationSec(segments: PreviewNarrationSegment[]): number {
  const words = segments
    .map((s) => s.text.trim())
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const pauses = segments.reduce((sum, s) => sum + Math.max(0, s.pauseAfterSec ?? 0), 0);
  return Math.max(10, Math.ceil(words / 2.1 + pauses + 1.5));
}

function makeScene(
  def: Omit<
    PreviewSceneDefinition,
    'badgeLabel' | 'backgroundGradient' | 'narrationScript' | 'accentColor' | 'durationSec'
  > & {
    accentColor?: string;
    durationSec?: number;
    narrationSegments: PreviewNarrationSegment[];
  }
): PreviewSceneDefinition {
  return {
    ...def,
    badgeLabel: BADGE,
    accentColor: def.accentColor ?? '#0D9488',
    backgroundGradient: BG,
    durationSec: def.durationSec ?? estimateDurationSec(def.narrationSegments),
    narrationScript: def.narrationSegments.map((s) => s.text).join(' '),
  };
}

export const cemberselHareketChapters: PreviewChapterDefinition[] = [
  {
    id: 'bolum-1-temel-kavramlar',
    title: '1. Temel Kavramlar',
    subtitle: 'Yörünge, periyot, frekans ve konum vektörü',
    sceneIds: [
      'scene-01-surpriz-soru',
      'scene-02-konu-basligi',
      'scene-03-duzgun-cembersel',
      'scene-04-periyot',
      'scene-05-frekans',
      'scene-06-periyot-frekans',
      'scene-07-yaricap-vektoru',
    ],
  },
  {
    id: 'bolum-2-hiz-ve-ivme',
    title: '2. Çizgisel ve Açısal Büyüklükler',
    subtitle: 'Çizgisel sürat, teğet hız, açısal hız ve açısal ivme',
    sceneIds: [
      'scene-08-cizgisel-surat',
      'scene-09-cizgisel-hiz-teget',
      'scene-10-surat-hiz-farki',
      'scene-11-acisal-hiz',
      'scene-12-cizgisel-acisal-iliski',
      'scene-13-acisal-ivme',
    ],
  },
  {
    id: 'bolum-3-merkezcil',
    title: '3. Merkezcil İvme ve Merkezcil Kuvvet',
    subtitle: 'Yön değişimi, ivme, net kuvvet ve formüller',
    sceneIds: [
      'scene-14-yon-degisimi-ivme',
      'scene-15-merkezcil-ivme',
      'scene-16-frekans-merkezcil-ivme',
      'scene-17-merkezcil-kuvvet',
      'scene-18-merkezcil-kuvvet-formulleri',
      'scene-19-yeni-kuvvet-degildir',
    ],
  },
  {
    id: 'bolum-4-uygulamalar',
    title: '4. Düşey Düzlem ve Yatay Viraj',
    subtitle: 'İp gerilmesi analizi ve güvenli viraj sürati',
    sceneIds: [
      'scene-20-dusey-duzlem',
      'scene-21-dusey-ust-nokta',
      'scene-22-dusey-yan-noktalar',
      'scene-23-dusey-alt-nokta',
      'scene-24-ara-noktalar',
      'scene-25-yatay-viraj-surtunme',
      'scene-26-guvenli-viraj-ornek',
    ],
  },
  {
    id: 'bolum-5-ozet-ve-sorular',
    title: '5. Konu Özeti ve Kontrol Soruları',
    subtitle: 'Sentez, değerlendirme ve 3 çözümlü soru',
    sceneIds: [
      'scene-27-ozet-ve-kapanis',
      'scene-28-soru-1',
      'scene-29-soru-2',
      'scene-30-soru-3',
    ],
  },
];

export const cemberselHareketProject: PreviewLessonProject = {
  id: 'preview-cembersel-hareket',
  slug: 'cembersel-hareket',
  gradeLabel: '11. Sınıf',
  subjectLabel: 'Fizik',
  unitLabel: 'Kuvvet ve Hareket • 13. Hafta',
  topicTitle: 'Çembersel Hareket',
  sourceRoute: '/11-sinif/fizik/kuvvet-ve-hareket/cembersel-hareket',
  outcomes: [
    'FİZ.11.1.9: Düzgün çembersel hareket yapan cisimlerin yörüngeleri ve hız vektörleri hakkında analojik akıl yürütebilme.',
    'FİZ.11.1.10: Düzgün çembersel hareketin değişkenleri arasındaki ilişkilerin matematiksel olarak modellenmesine ilişkin tümevarımsal akıl yürütebilme.',
  ],
  chapters: cemberselHareketChapters,
  scenes: [
    // SAHNE 01
    makeScene({
      id: 'scene-01-surpriz-soru',
      order: 1,
      title: 'Sürat Aynı Kalırken Hız Nasıl Değişir?',
      subtitle: 'Merak Kancası • Yön ve Büyüklük',
      learningObjective: 'Öğrencinin hızın büyüklüğü ile yönünü birbirinden ayırmasını sağlamak.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'merak-uyandirma',
      transition: 'crossfade',
      visualDescription:
        'Yukarıdan görülen dairesel pistte sabit süratle ilerleyen otomobil, teğet mavi hız vektörü ve iki farklı konumdaki hız vektörlerinin yön karşılaştırması.',
      visualElements: [
        { id: 'circular-track', label: 'Dairesel pist', role: 'background' },
        { id: 'car-velocity', label: 'Sabit uzunlukta teğet hız oku', role: 'hero' },
        { id: 'vector-compare', label: 'İki konumdaki vektör karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'car-velocity', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Otomobil sabit süratle çember üzerinde döner.' },
        { id: 'a2', target: 'vector-compare', type: 'compare', startRatio: 0.35, endRatio: 0.9, description: 'İki farklı noktadaki hız vektörleri karşılaştırılır.' },
      ],
      onScreenTexts: ['Sürat aynı, yön farklı!'],
      narrationSegments: segs(
        { text: 'Bir otomobilin sürati hiç değişmeden viraj boyunca ilerlediğini düşün.' },
        { text: 'Peki sürati aynı kalıyorsa hızı da aynı mıdır?', pauseAfterSec: 2.5 },
        {
          text: 'Aslında hayır! Çünkü fiziksel olarak hız yalnızca ne kadar hızlı gittiğimizi değil, hangi yönde hareket ettiğimizi de anlatır. Yani hızın yönü de değişmektedir.',
        }
      ),
    }),

    // SAHNE 02
    makeScene({
      id: 'scene-02-konu-basligi',
      order: 2,
      title: 'Çembersel Hareket',
      subtitle: 'Sabit Bir Merkez Etrafında Yörünge',
      learningObjective: 'Konuyu tanıtmak ve günlük yaşam örnekleriyle temel hareket modelini görselleştirmek.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'giris',
      transition: 'zoom-through',
      visualDescription:
        'Gerçek dönme dolap, analog saat ve rüzgâr türbini fotoğrafları ile sabit merkez etrafında dönen çembersel yörünge modeli.',
      visualElements: [
        { id: 'orbit-model', label: 'Merkez ve çembersel yörünge', role: 'hero' },
        { id: 'ferris-photo', label: 'Dönme dolap fotoğrafı', role: 'example' },
        { id: 'clock-photo', label: 'Saat akrep-yelkovan fotoğrafı', role: 'example' },
        { id: 'turbine-photo', label: 'Rüzgâr türbini fotoğrafı', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'orbit-model', type: 'draw', startRatio: 0, endRatio: 0.45, description: 'Dönme merkezi ve dairesel yörünge çizilir.' },
        { id: 'a2', target: 'ferris-photo', type: 'reveal', startRatio: 0.45, endRatio: 1, description: 'Gerçek yaşam örnekleri sırayla açılır.' },
      ],
      onScreenTexts: ['ÇEMBERSEL HAREKET'],
      narrationSegments: segs(
        { text: 'Bu videoda çembersel hareketi inceleyeceğiz.' },
        { text: 'Sabit bir nokta veya eksen etrafında çembersel bir yörüngede gerçekleşen harekete çembersel hareket denir.' },
        { text: 'Dönme dolaplar, saatlerin akrep ve yelkovanı ve rüzgâr türbinleri buna örnektir.' }
      ),
    }),

    // SAHNE 03
    makeScene({
      id: 'scene-03-duzgun-cembersel',
      order: 3,
      title: 'Düzgün Çembersel Hareket',
      subtitle: 'Eşit Zaman Aralıklarında Eşit Yaylar',
      learningObjective: 'Eşit zaman aralıklarında eşit yay uzunluklarının alınmasını öğretmek.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Çember üzerinde 4 eşit zaman diliminde taranan eşit uzunlukta yayların sırayla renklendirilmesi ve zaman göstergesi.',
      visualElements: [
        { id: 'equal-arcs', label: 'Eşit yay uzunlukları', role: 'hero' },
        { id: 'time-steps', label: 'Eşit zaman aralıkları', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'equal-arcs', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Nokta ilerledikçe eşit yaylar vurgulanır.' },
      ],
      onScreenTexts: ['Eşit zamanda eşit yay'],
      narrationSegments: segs(
        { text: 'Bir cisim çembersel yörüngede hareket eder.' },
        { text: 'Eşit zaman aralıklarında eşit yay uzunlukları kat ediyorsa düzgün çembersel hareket yapar.' },
        { text: 'Yani her eşit sürede aynı uzunlukta ilerler.' }
      ),
    }),

    // SAHNE 04
    makeScene({
      id: 'scene-04-periyot',
      order: 4,
      title: 'Periyot (T)',
      subtitle: 'Bir Tam Tur İçin Geçen Süre',
      learningObjective: 'Periyot kavramını ve birimini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Başlangıç noktasından harekete geçip 1 tam tur atan cisim ve eş zamanlı çalışan kronometre (T = 20 s).',
      visualElements: [
        { id: 'full-orbit', label: 'Bir tam tur yörüngesi', role: 'hero' },
        { id: 'stopwatch', label: 'Süre sayacı', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'full-orbit', type: 'orbit', startRatio: 0, endRatio: 0.85, description: 'Cisim tam turu tamamlar.' },
      ],
      onScreenTexts: ['Periyot: Bir tam turun süresi'],
      narrationSegments: segs(
        { text: 'Bir cismin çembersel yörüngede bir tam tur atması için geçen süreye periyot denir.' },
        { text: 'Periyot T harfiyle gösterilir ve birimi saniyedir.' },
        { text: 'Örneğin bir dönme dolap kabini bir tam turunu yirmi saniyede tamamlıyorsa periyodu yirmi saniyedir.' }
      ),
    }),

    // SAHNE 05
    makeScene({
      id: 'scene-05-frekans',
      order: 5,
      title: 'Frekans (f)',
      subtitle: 'Bir Saniyedeki Tam Tur Sayısı',
      learningObjective: 'Frekansın bir saniyedeki tur sayısı olduğunu öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        '1 saniyelik zaman penceresi içinde 3 tam tur atan cisim, tur sayacı ve f = 3 Hz sonucu.',
      visualElements: [
        { id: 'fast-orbit', label: '3 tur atan cisim', role: 'hero' },
        { id: 'turn-counter', label: 'Tur sayacı', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'fast-orbit', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Cisim 1 saniyede 3 tur tamamlar.' },
      ],
      onScreenTexts: ['Frekans: Saniyedeki tur sayısı'],
      narrationSegments: segs(
        { text: 'Frekans, hareketli cismin bir saniyede tamamladığı tam tur sayısıdır.' },
        { text: 'Frekans f harfiyle gösterilir.' },
        { text: 'Birimi Hertz, yani saniye üzeri eksi birdir.' },
        { text: 'Bir cisim bir saniyede üç tur atıyorsa frekansı üç Hertz olur.' }
      ),
    }),

    // SAHNE 06
    makeScene({
      id: 'scene-06-periyot-frekans',
      order: 6,
      title: 'Periyot ve Frekans İlişkisi',
      subtitle: 'Ters Orantı • T · f = 1',
      learningObjective: 'T ve f arasındaki ters orantıyı ve matematiksel bağıntıyı öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'karsilastirma',
      transition: 'crossfade',
      visualDescription:
        'Solda uzun periyotlu yavaş dönen çember (T=2 s, f=0,5 Hz), sağda kısa periyotlu hızlı dönen çember (T=0,5 s, f=2 Hz) ve T·f=1 bağıntısı.',
      visualElements: [
        { id: 'slow-wheel', label: 'Yavaş çember', role: 'comparison' },
        { id: 'fast-wheel', label: 'Hızlı çember', role: 'comparison' },
        { id: 'tf-formula', label: 'T · f = 1 bağıntısı', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'slow-wheel', type: 'compare', startRatio: 0, endRatio: 1, description: 'Yavaş ve hızlı dönen çemberler karşılaştırılır.' },
      ],
      onScreenTexts: ['T · f = 1'],
      narrationSegments: segs(
        { text: 'Periyot ve frekans birbirinin tersidir.' },
        { text: 'Bir tam turun süresi uzarsa saniyedeki tur sayısı azalır.' },
        { text: 'Periyot kısalırsa frekans artar.' },
        { text: 'Bu nedenle ikisinin çarpımı her zaman bire eşittir. Bağıntımız T çarpı f eşittir bir şeklindedir.' }
      ),
    }),

    // SAHNE 07
    makeScene({
      id: 'scene-07-yaricap-vektoru',
      order: 7,
      title: 'Yarıçap ve Konum Vektörü (r⃗)',
      subtitle: 'Merkezden Cisme Uzanan Vektör',
      learningObjective: 'Konum vektörünü öğretmek.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      visualDescription:
        'Sabit merkez O noktasından hareketli cisme uzanan yeşil yarıçap (konum) vektörü r⃗ ve yörünge boyunca dönmesi.',
      visualElements: [
        { id: 'radius-vector', label: 'Yeşil konum vektörü r', role: 'hero' },
        { id: 'center-point', label: 'Merkez O', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'radius-vector', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Yeşil r vektörü cismi takip eder.' },
      ],
      onScreenTexts: ['Konum vektörü: r'],
      narrationSegments: segs(
        { text: 'Çembersel hareket yapan bir cismin konumunu belirtmek için yörünge merkezinden cisme doğru bir vektör çizeriz.' },
        { text: 'Bu vektöre yarıçap vektörü veya konum vektörü denir.' },
        { text: 'r sembolüyle gösterilir.' }
      ),
    }),

    // SAHNE 08
    makeScene({
      id: 'scene-08-cizgisel-surat',
      order: 8,
      title: 'Çizgisel Sürat (v)',
      subtitle: 'Birim Zamanda Alınan Yay Uzunluğu',
      learningObjective: 'Çembersel yörüngede alınan yay uzunluğu ve çizgisel sürat ilişkisini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Çember çevresi (2πr) açılırken alınan yay uzunluğunun zamana bölünmesiyle v = 2πr / T = 2πrf bağıntısının türetilmesi.',
      visualElements: [
        { id: 'circumference-arc', label: 'Çember çevresi 2πr', role: 'hero' },
        { id: 'speed-formula', label: 'v = 2πr/T = 2πrf', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'circumference-arc', type: 'draw', startRatio: 0, endRatio: 0.7, description: 'Yay uzunluğu tam çevreye tamamlanır.' },
      ],
      onScreenTexts: ['v = 2πr / T = 2πrf'],
      narrationSegments: segs(
        { text: 'Çembersel yörüngede hareket eden bir cismin birim zamanda aldığı yay uzunluğuna çizgisel sürat denir.' },
        { text: 'Çizgisel sürat skaler bir büyüklüktür.' },
        { text: 'Bir tam turda alınan yol çemberin çevresi, yani iki pi r kadardır.' },
        { text: 'Bu nedenle çizgisel sürat, iki pi r bölü T bağıntısıyla hesaplanır.' },
        { text: 'Frekans kullanılırsa iki pi r çarpı f elde edilir.' }
      ),
    }),

    // SAHNE 09
    makeScene({
      id: 'scene-09-cizgisel-hiz-teget',
      order: 9,
      title: 'Çizgisel Hız ve Teğet Doğrultusu',
      subtitle: 'Yörüngeye Her An Dik ve Teğet',
      learningObjective: 'Çizgisel hızın yörüngeye teğet olduğunu göstermek.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Hareketli noktada yarıçapa dik teğet doğrusu ve sabit uzunlukta sürekli dönen mavi çizgisel hız vektörü.',
      visualElements: [
        { id: 'tangent-line', label: 'Teğet doğrusu', role: 'diagram' },
        { id: 'velocity-vector', label: 'Mavi hız vektörü', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'velocity-vector', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Mavi hız vektörü teğet doğrultuda döner.' },
      ],
      onScreenTexts: ['Çizgisel hız daima teğettir'],
      narrationSegments: segs(
        { text: 'Çizgisel hız, cismin hareket ettiği yörüngeye her an teğet olan vektördür.' },
        { text: 'Cisim çember üzerinde ilerlerken hızın büyüklüğü sabit kalabilir.' },
        { text: 'Ancak hareket yönü sürekli değiştiği için hız vektörü sabit değildir.' }
      ),
    }),

    // SAHNE 10
    makeScene({
      id: 'scene-10-surat-hiz-farki',
      order: 10,
      title: 'Çizgisel Sürat ve Çizgisel Hız Farkı',
      subtitle: 'Skaler Büyüklük vs Vektörel Nicelik',
      learningObjective: 'Skaler sürat ile vektörel hız farkını açıklamak.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'kavram-ayrimi',
      transition: 'slide-left',
      visualDescription:
        'İki farklı konumdaki eşit uzunluklu hız vektörleri, sabit kalan skaler sürat göstergesi ve değişen yön açısı.',
      visualElements: [
        { id: 'scalar-gauge', label: 'Sabit sürat göstergesi', role: 'comparison' },
        { id: 'vector-arrows', label: 'Yönü değişen hız vektörleri', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'vector-arrows', type: 'compare', startRatio: 0, endRatio: 1, description: 'Sürat sabit kalırken hız yönü değişir.' },
      ],
      onScreenTexts: ['Sürat = Büyüklük | Hız = Büyüklük + Yön'],
      narrationSegments: segs(
        { text: 'Şimdi önemli bir ayrımı netleştirelim.' },
        { text: 'Çizgisel sürat, birim zamanda alınan yolun büyüklüğüdür ve skaler bir niceliktir.' },
        { text: 'Çizgisel hız ise yönü de bulunan vektörel bir niceliktir.' },
        { text: 'Düzgün çembersel harekette sürat sabit olsa bile hızın yönü değişir.' }
      ),
    }),

    // SAHNE 11
    makeScene({
      id: 'scene-11-acisal-hiz',
      order: 11,
      title: 'Açısal Hız (ω)',
      subtitle: 'Birim Zamanda Taranan Açı (rad/s)',
      learningObjective: 'Açısal hız kavramını radyan ve zaman ilişkisiyle öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      visualDescription:
        'Dönen yeşil yarıçap vektörünün merkezde süpürdüğü mor açısal dilim (θ radyan) ve ω = 2π/T = 2πf bağıntısı.',
      visualElements: [
        { id: 'swept-angle', label: 'Taranan mor açı dilimi', role: 'hero' },
        { id: 'omega-formula', label: 'ω = 2π/T = 2πf', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'swept-angle', type: 'draw', startRatio: 0, endRatio: 0.9, description: 'Yarıçap vektörü açı tarar.' },
      ],
      onScreenTexts: ['ω = 2π/T = 2πf'],
      narrationSegments: segs(
        { text: 'Yarıçap vektörünün birim zamanda taradığı açıya açısal hız denir.' },
        { text: 'Açısal hız omega sembolüyle gösterilir.' },
        { text: 'Birimi radyan bölü saniyedir.' },
        { text: 'Bir tam tur iki pi radyan olduğuna göre açısal hız iki pi bölü T veya iki pi f bağıntısıyla hesaplanır.' }
      ),
    }),

    // SAHNE 12
    makeScene({
      id: 'scene-12-cizgisel-acisal-iliski',
      order: 12,
      title: 'Çizgisel ve Açısal Hız İlişkisi',
      subtitle: 'Yarıçap Büyüdükçe Çizgisel Sürat Artar',
      learningObjective: 'v = ωr bağıntısını öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'karsilastirma',
      transition: 'crossfade',
      visualDescription:
        'Aynı ω açısal hızıyla dönen iç (r) ve dış (2r) yörüngedeki iki noktanın aldığı yay uzunlukları, tekerlek jantı bağlantısı ve v = ω·r bağıntısı.',
      visualElements: [
        { id: 'concentric-orbits', label: 'Eş merkezli iki yörünge', role: 'hero' },
        { id: 'car-wheel-ref', label: 'Otomobil tekerleği fotoğrafı', role: 'example' },
      ],
      animations: [
        { id: 'a1', target: 'concentric-orbits', type: 'orbit', startRatio: 0, endRatio: 1, description: 'İç ve dış noktalar aynı açıyı tarar ama dış nokta daha uzun yay alır.' },
      ],
      onScreenTexts: ['v = ω · r'],
      narrationSegments: segs(
        { text: 'Çizgisel sürat ile açısal hız arasında önemli bir ilişki vardır.' },
        { text: 'Çizgisel sürat, açısal hız ile yarıçapın çarpımına eşittir.' },
        { text: 'Yani v eşittir omega çarpı r.' },
        { text: 'Aynı açısal hızla dönen iki noktadan yarıçapı büyük olanın çizgisel sürati de daha büyüktür.' }
      ),
    }),

    // SAHNE 13
    makeScene({
      id: 'scene-13-acisal-ivme',
      order: 13,
      title: 'Açısal İvme (α)',
      subtitle: 'Açısal Hızdaki Değişim Oranı',
      learningObjective: 'Açısal hızın zamana göre değişimini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'Önce hızlanarak dönen vektör (α = Δω/Δt, rad/s²), ardından sabit açısal hızlı düzgün çembersel harekette α = 0 gösterimi.',
      visualElements: [
        { id: 'accelerating-orbit', label: 'Hızlanan dönme hareketi', role: 'hero' },
        { id: 'alpha-formula', label: 'α = Δω / Δt', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'accelerating-orbit', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Açısal hız değişimi ve sabit hız karşılaştırması.' },
      ],
      onScreenTexts: ['α = Δω / Δt'],
      narrationSegments: segs(
        { text: 'Açısal hız zamanla değişiyorsa açısal ivme oluşur.' },
        { text: 'Birim zamanda açısal hızdaki değişime açısal ivme denir.' },
        { text: 'Alfa sembolüyle gösterilir.' },
        { text: 'Birimi radyan bölü saniye karedir.' },
        { text: 'Düzgün çembersel harekette açısal hız sabit olduğundan açısal ivme sıfırdır.' }
      ),
    }),

    // SAHNE 14
    makeScene({
      id: 'scene-14-yon-degisimi-ivme',
      order: 14,
      title: 'Hız Yön Değiştirirse İvme Oluşur',
      subtitle: 'Δv⃗ = v⃗₂ − v⃗₁ ≠ 0',
      learningObjective: 'Sürat değişmeden ivme oluşabileceğini kavratmak.',
      curriculumOutcome: 'FİZ.11.1.9',
      phase: 'yanilgi-giderme',
      transition: 'crossfade',
      visualDescription:
        'İki konumdaki eşit uzunluklu hız vektörlerinin uç uca taşınarak Δv⃗ fark vektörünün merkeze yöneldiğinin gösterilmesi.',
      visualElements: [
        { id: 'two-velocities', label: 'v1 ve v2 hız vektörleri', role: 'hero' },
        { id: 'delta-v', label: 'Merkeze yönelen Δv fark vektörü', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'delta-v', type: 'transform', startRatio: 0.3, endRatio: 0.9, description: 'Hız vektörlerinin farkı merkeze yönelir.' },
      ],
      onScreenTexts: ['Yön değişimi = İvme'],
      narrationSegments: segs(
        { text: 'Bir cismin ivmeli hareket yapması için mutlaka hızlanması veya yavaşlaması gerekmez.' },
        { text: 'Çünkü hız bir vektördür.' },
        { text: 'Yönü değişiyorsa hız da değişmiş demektir.' },
        { text: 'Düzgün çembersel harekette sürat sabit olsa bile hızın yönü sürekli değişir.' },
        { text: 'Bu yüzden cisim ivmelidir.' }
      ),
    }),

    // SAHNE 15
    makeScene({
      id: 'scene-15-merkezcil-ivme',
      order: 15,
      title: 'Merkezcil İvme (aₘ)',
      subtitle: 'Daima Çemberin Merkezine Yönelen İvme',
      learningObjective: 'Merkezcil ivmenin yönünü ve matematiksel modelini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'zoom-through',
      visualDescription:
        'Teğet mavi hız vektörüne daima dik ve çemberin merkezine yönelen turuncu merkezcil ivme vektörü ve a = v²/r = ω²r bağıntıları.',
      visualElements: [
        { id: 'centripetal-accel', label: 'Turuncu merkezcil ivme vektörü', role: 'hero' },
        { id: 'accel-formulas', label: 'a = v²/r = ω²r', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'centripetal-accel', type: 'orbit', startRatio: 0, endRatio: 1, description: 'İvme oku daima merkeze yönelir.' },
      ],
      onScreenTexts: ['a = v²/r = ω²r'],
      narrationSegments: segs(
        { text: 'Çizgisel hızın yön değiştirmesi sonucunda oluşan ivmeye merkezcil ivme denir.' },
        { text: 'Bu ivme daima çemberin merkezine yönelir.' },
        { text: 'Merkezcil ivmenin büyüklüğü hızın karesinin yarıçapa bölünmesiyle hesaplanır.' },
        { text: 'Yani a eşittir v kare bölü r.' },
        { text: 'Açısal hız kullanıldığında ise omega kare çarpı r elde edilir.' }
      ),
    }),

    // SAHNE 16
    makeScene({
      id: 'scene-16-frekans-merkezcil-ivme',
      order: 16,
      title: 'Frekans ve Merkezcil İvme İlişkisi',
      subtitle: 'a = 4π²f²r • Frekans Arttıkça İvme Hızla Büyür',
      learningObjective: 'Frekans kullanılarak merkezcil ivme hesaplanmasını öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'derinlestirme',
      transition: 'slide-left',
      visualDescription:
        'Frekans f arttıkça dönme hızının ve merkeze yönelen turuncu ivme vektörünün karesel olarak büyümesi, canlı f² grafiği.',
      visualElements: [
        { id: 'freq-slider', label: 'Artan frekans göstergesi', role: 'input' },
        { id: 'accel-bar', label: 'Karesel büyüyen ivme', role: 'visualization' },
      ],
      animations: [
        { id: 'a1', target: 'accel-bar', type: 'transform', startRatio: 0.2, endRatio: 0.9, description: 'Frekans arttıkça ivme oku ve grafik yükselir.' },
      ],
      onScreenTexts: ['a = 4π²f²r'],
      narrationSegments: segs(
        { text: 'Merkezcil ivmeyi frekans üzerinden de hesaplayabiliriz.' },
        { text: 'Bunun için açısal hız bağıntısını kullanırız.' },
        { text: 'Sonuçta dört pi kare çarpı frekansın karesi ve yarıçap bağıntısına ulaşırız.' },
        { text: 'Frekans arttıkça merkezcil ivme de artar.' }
      ),
    }),

    // SAHNE 17
    makeScene({
      id: 'scene-17-merkezcil-kuvvet',
      order: 17,
      title: 'Merkezcil Kuvvet (Fₘ)',
      subtitle: 'Net Kuvvet Merkeze Doğru Yönelir',
      learningObjective: 'Merkezcil kuvvetin fiziksel anlamını ve net kuvvet olduğunu öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'crossfade',
      visualDescription:
        'Teğet hız vektörü, merkeze yönelen turuncu ivme vektörü ve aynı doğrultuda merkeze yönelen kırmızı merkezcil kuvvet vektörü (Fₘ = m · a).',
      visualElements: [
        { id: 'force-vector', label: 'Kırmızı merkezcil kuvvet oku', role: 'hero' },
        { id: 'newton-law', label: 'Fₘ = m · a', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'force-vector', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Kuvvet oku ivme ile aynı yönde merkeze döner.' },
      ],
      onScreenTexts: ['Fₘ = m · a'],
      narrationSegments: segs(
        { text: 'Bir cisim ivmeli hareket yapıyorsa üzerine etki eden net kuvvet sıfır olamaz.' },
        { text: 'Newton’ın ikinci hareket yasasına göre net kuvvet kütle ile ivmenin çarpımına eşittir.' },
        { text: 'Çembersel harekette bu net kuvvet merkeze doğru yönelir.' },
        { text: 'Buna merkezcil kuvvet denir.' }
      ),
    }),

    // SAHNE 18
    makeScene({
      id: 'scene-18-merkezcil-kuvvet-formulleri',
      order: 18,
      title: 'Merkezcil Kuvvet Formülleri',
      subtitle: 'F = ma İfadesinden Matematiksel Modeller',
      learningObjective: 'Merkezcil kuvvetin matematiksel modellerini göstermek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'kavram-ogretimi',
      transition: 'slide-left',
      visualDescription:
        'F = m·a eşitliğinde a yerine v²/r ve ω²r yerleştirilerek Fₘ = mv²/r = mω²r bağıntılarının adım adım kurulması.',
      visualElements: [
        { id: 'formula-derivation', label: 'Formül türetme akışı', role: 'hero' },
        { id: 'force-diagram', label: 'Merkezcil kuvvet diyagramı', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'formula-derivation', type: 'transform', startRatio: 0.1, endRatio: 0.9, description: 'İvme ifadeleri F=ma içine yerleşir.' },
      ],
      onScreenTexts: ['Fₘ = mv²/r = mω²r'],
      narrationSegments: segs(
        { text: 'Merkezcil kuvveti hesaplamak için Newton’ın ikinci yasasını kullanırız.' },
        { text: 'Merkezcil ivme yerine hızın karesinin yarıçapa oranını yazarsak ilk bağıntıyı elde ederiz.' },
        { text: 'Bu bağıntı kütle çarpı hızın karesi bölü yarıçaptır.' },
        { text: 'Açısal hızla ifade edildiğinde ise kütle çarpı omega kare çarpı yarıçap olur.' }
      ),
    }),

    // SAHNE 19
    makeScene({
      id: 'scene-19-yeni-kuvvet-degildir',
      order: 19,
      title: 'Merkezcil Kuvvet Yeni Bir Kuvvet Değildir',
      subtitle: 'Mevcut Kuvvetlerin Merkeze Yönelen Net Bileşkesi',
      learningObjective: 'Merkezcil kuvvetin mevcut kuvvetlerin net bileşkesi olduğunu açıklamak.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'yanilgi-giderme',
      transition: 'crossfade',
      visualDescription:
        'İpe bağlı dönen cisimde gerçek kuvvetler (ip gerilmesi, yer çekimi, sürtünme/elektriksel çekim örnekleri) ve bunların bileşkesi olan Fₘ.',
      visualElements: [
        { id: 'real-forces', label: 'Gerçek kuvvet vektörleri', role: 'hero' },
        { id: 'net-resultant', label: 'Net bileşke Fₘ', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'real-forces', type: 'compare', startRatio: 0, endRatio: 1, description: 'Ayrı bir üçüncü kuvvet eklenmeden bileşke gösterilir.' },
      ],
      onScreenTexts: ['Merkezcil kuvvet = Net kuvvet'],
      narrationSegments: segs(
        { text: 'Merkezcil kuvvet, doğada kendiliğinden ortaya çıkan yeni bir kuvvet türü değildir.' },
        { text: 'İp gerilmesi mevcut kuvvetlerden biri olabilir.' },
        { text: 'Yer çekimi de harekete katkı sağlayabilir.' },
        { text: 'Sürtünme veya elektriksel çekim de etkili olabilir.' },
        { text: 'Merkezcil kuvvet, bu kuvvetlerin merkeze yönelen net bileşkesidir.' }
      ),
    }),

    // SAHNE 20
    makeScene({
      id: 'scene-20-dusey-duzlem',
      order: 20,
      title: 'Düşey Düzlemde Çembersel Hareket',
      subtitle: 'A, B, C, D, E, F Konumları ve İki Temel Kuvvet',
      learningObjective: 'Düşey düzlemde dönen cisme etki eden ağırlık ve ip gerilmesini tanıtmak.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'sistem-mantigi',
      transition: 'zoom-through',
      visualDescription:
        'Düşey çember üzerinde A–F konumları, dönen cisim ve yalnız aktif konumda gösterilen aşağı yönlü ağırlık G ile ip doğrultusundaki gerilme T.',
      visualElements: [
        { id: 'vertical-circle', label: 'Düşey çember ve A-F konumları', role: 'hero' },
        { id: 'tension-gravity', label: 'T ve G kuvvet vektörleri', role: 'diagram' },
      ],
      animations: [
        { id: 'a1', target: 'vertical-circle', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Cisim düşey düzlemde dönerken G ve T gösterilir.' },
      ],
      onScreenTexts: ['Merkezcil kuvvet = Kuvvetlerin net bileşkesi'],
      narrationSegments: segs(
        { text: 'Şimdi düşey düzlemde çembersel hareketi inceleyelim.' },
        { text: 'Bir ipin ucuna bağlı cisim düşey bir çember üzerinde döner.' },
        { text: 'Yer çekiminden kaynaklanan ağırlık kuvveti cisme etki eder.' },
        { text: 'İpin uyguladığı gerilme kuvveti de hareket sırasında etkilidir.' },
        { text: 'Bu kuvvetlerin merkeze doğru olan bileşkesi merkezcil kuvveti oluşturur.' }
      ),
    }),

    // SAHNE 21
    makeScene({
      id: 'scene-21-dusey-ust-nokta',
      order: 21,
      title: 'Düşey Çemberin En Üst Noktası (A)',
      subtitle: 'İp Gerilmesi ve Ağırlık Aynı Yönde',
      learningObjective: 'Üst noktadaki kuvvet ilişkisini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'konu-anlatimi',
      transition: 'slide-left',
      visualDescription:
        'A noktasına yakınlaşan görünüm: Tₐ ve G vektörlerinin ikisi de aşağı (merkeze) doğru, Fₘ = Tₐ + G ve Tₐ = mv²/r − mg.',
      visualElements: [
        { id: 'point-a', label: 'Üst nokta A diyagramı', role: 'hero' },
        { id: 'ta-formula', label: 'Tₐ = mv²/r − mg', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'point-a', type: 'camera-zoom', startRatio: 0, endRatio: 0.4, description: 'A noktasına odaklanılır.' },
      ],
      onScreenTexts: ['Tₐ = mv²/r − mg'],
      narrationSegments: segs(
        { text: 'Çemberin en üst noktasında cisim ile merkez aynı düşey doğrultudadır.' },
        { text: 'İp gerilmesi ve ağırlık kuvveti aynı yönde, yani merkeze doğrudur.' },
        { text: 'Merkezcil kuvvet bu iki kuvvetin toplamına eşittir.' },
        { text: 'Gerilme kuvveti, merkezcil kuvvetten ağırlığın çıkarılmasıyla bulunur.' }
      ),
    }),

    // SAHNE 22
    makeScene({
      id: 'scene-22-dusey-yan-noktalar',
      order: 22,
      title: 'Düşey Çemberin Yan Noktaları (B ve E)',
      subtitle: 'Ağırlık Merkez Doğrultusuna Dik',
      learningObjective: 'Yan noktalarda ağırlığın merkez doğrultusuna dik olduğunu göstermek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'konu-anlatimi',
      transition: 'crossfade',
      visualDescription:
        'Sağ yan B ve sol yan E noktalarında yatay ip gerilmesi T ile düşey aşağı ağırlık G arasındaki 90° dik açı ve Tᵦ = Tₑ = mv²/r.',
      visualElements: [
        { id: 'point-b-e', label: 'B ve E yan noktaları', role: 'hero' },
        { id: 'right-angle', label: '90° dik açı göstergesi', role: 'annotation' },
      ],
      animations: [
        { id: 'a1', target: 'point-b-e', type: 'transform', startRatio: 0, endRatio: 0.85, description: 'B ve E noktaları sırayla vurgulanır.' },
      ],
      onScreenTexts: ['Tᵦ = Tₑ = mv²/r'],
      narrationSegments: segs(
        { text: 'Çemberin yan noktalarında ip gerilmesi merkeze doğru yönelir.' },
        { text: 'Ağırlık ise aşağı yönlüdür.' },
        { text: 'Merkez doğrultusuna dik olduğu için merkezcil kuvvete katkı sağlamaz.' },
        { text: 'B ve E noktalarında gerilme, kütle çarpı hızın karesinin yarıçapa oranına eşittir.' }
      ),
    }),

    // SAHNE 23
    makeScene({
      id: 'scene-23-dusey-alt-nokta',
      order: 23,
      title: 'Düşey Çemberin En Alt Noktası (D)',
      subtitle: 'İp Gerilmesinin En Büyük Olduğu Konum',
      learningObjective: 'Alt noktada gerilmenin en büyük olmasını öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'En alt D noktasında yukarı yönlü Tᴅ, aşağı yönlü G, Fₘ = Tᴅ − G ve Tᴅ = mv²/r + mg bağıntısı ile üst nokta Tₐ karşılaştırması.',
      visualElements: [
        { id: 'point-d', label: 'Alt nokta D diyagramı', role: 'hero' },
        { id: 'tension-compare', label: 'Tᴅ ve Tₐ karşılaştırması', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'point-d', type: 'compare', startRatio: 0, endRatio: 1, description: 'Alt noktadaki büyük gerilme vektörü vurgulanır.' },
      ],
      onScreenTexts: ['Tᴅ = mv²/r + mg'],
      narrationSegments: segs(
        { text: 'Çemberin en alt noktasında merkezin yönü yukarıdır.' },
        { text: 'İp gerilmesi yukarı, ağırlık ise aşağı yönlüdür.' },
        { text: 'Merkezcil kuvvet gerilmeden ağırlığın çıkarılmasıyla elde edilir.' },
        { text: 'Gerilme kuvveti, merkezcil kuvvet ile ağırlığın toplamına eşittir.' },
        { text: 'En alt noktada ip gerilmesi en büyük değerini alır.' }
      ),
    }),

    // SAHNE 24
    makeScene({
      id: 'scene-24-ara-noktalar',
      order: 24,
      title: 'Ara Noktalarda İp Gerilmesi (C ve F)',
      subtitle: 'Ağırlığın Merkez Doğrultusundaki Bileşeni',
      learningObjective: 'Ağırlığın merkez doğrultusundaki bileşeninin gerilmeye etkisini öğretmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'derinlestirme',
      transition: 'zoom-through',
      visualDescription:
        'Alt bölgedeki C noktasında G·cosθ bileşeninin merkez dışına yönelip gerilmeye eklenmesi (+G·cosθ), üst bölgedeki F noktasında ise merkeze yönelip çıkarılması (−G·cosθ).',
      visualElements: [
        { id: 'point-c', label: 'Alt bölge C noktası', role: 'hero' },
        { id: 'point-f', label: 'Üst bölge F noktası', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'point-c', type: 'transform', startRatio: 0, endRatio: 1, description: 'G vektörü dik bileşenlerine ayrılır ve C ile F karşılaştırılır.' },
      ],
      onScreenTexts: ['Alt bölge: + G cosθ | Üst bölge: − G cosθ'],
      narrationSegments: segs(
        { text: 'Çemberin ara noktalarında ağırlığın tamamı merkez doğrultusunda değildir.' },
        { text: 'Ağırlığın merkeze paralel bileşenini kullanırız.' },
        { text: 'Alt bölgedeki C noktasında bu bileşen dışa doğru olduğundan gerilmeye ağırlık çarpı kosinüs teta eklenir.' },
        { text: 'Üst bölgedeki F noktasında ise bu bileşen merkeze doğru, yani ters yöndedir.' },
        { text: 'Bu kez ağırlık çarpı kosinüs teta gerilmeden çıkarılır.' }
      ),
    }),

    // SAHNE 25
    makeScene({
      id: 'scene-25-yatay-viraj-surtunme',
      order: 25,
      title: 'Yatay Viraj ve Sürtünme Kuvveti',
      subtitle: 'Aracı Virajda Tutan Merkezcil Kuvvet',
      learningObjective: 'Yatay virajlarda merkezcil kuvveti sürtünmenin sağladığını göstermek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'uygulama',
      transition: 'crossfade',
      visualDescription:
        'Gerçek virajlı yol fotoğrafı yanında üstten görünüşlü şematik virajda ilerleyen araç, tekerleklerden merkeze yönelen sürtünme vektörü fₛ ve k·m·g = mv²/r eşitliği.',
      visualElements: [
        { id: 'real-curve', label: 'Gerçek virajlı yol fotoğrafı', role: 'example' },
        { id: 'car-curve-sim', label: 'Viraj içi sürtünme diyagramı', role: 'hero' },
      ],
      animations: [
        { id: 'a1', target: 'car-curve-sim', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Otomobil virajı dönerken sürtünme oku merkeze yönelir.' },
      ],
      onScreenTexts: ['Sürtünme = Merkezcil kuvvet'],
      narrationSegments: segs(
        { text: 'Yatay bir yolda virajı dönen otomobilin çember üzerinde kalabilmesi için merkeze doğru bir kuvvet gerekir.' },
        { text: 'Bu kuvveti tekerleklerle yol arasındaki sürtünme sağlar.' },
        { text: 'Güvenli dönüş sınırında maksimum sürtünme kuvveti merkezcil kuvvete eşittir.' },
        { text: 'Sürtünme kuvveti k çarpı m çarpı g şeklinde ifade edilir.' }
      ),
    }),

    // SAHNE 26
    makeScene({
      id: 'scene-26-guvenli-viraj-ornek',
      order: 26,
      title: 'Güvenli Viraj Sürati ve Çözümlü Örnek',
      subtitle: 'vₘₐₓ = √(k · g · r) • Üç Farklı Zemin',
      learningObjective: 'Güvenli viraj sürati bağıntısını türetmek ve sayısal örnekleri çözmek.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'uygulamali-karsilastirma',
      transition: 'slide-left',
      visualDescription:
        'm kütlelerinin sadeleşmesiyle vₘₐₓ = √(kgr) türetimi; ardından r=50 m, g=10 m/s² için sırayla kuru asfalt (k=0,8), çakıllı yol (k=0,4) ve buzlu yol (k=0,1) fotoğrafları eşliğinde güvenli sürat hesabı.',
      visualElements: [
        { id: 'mass-cancel', label: 'Kütle sadeleştirme', role: 'hero' },
        { id: 'road-surfaces', label: 'Asfalt, çakıl ve buzlu yol', role: 'comparison' },
      ],
      animations: [
        { id: 'a1', target: 'mass-cancel', type: 'transform', startRatio: 0, endRatio: 0.4, description: 'm harfleri sadeleşir ve kareköklü formül oluşur.' },
        { id: 'a2', target: 'road-surfaces', type: 'reveal', startRatio: 0.4, endRatio: 1, description: 'Üç zemin ve güvenli sürat değerleri sırayla açılır.' },
      ],
      onScreenTexts: ['vₘₐₓ = √(k · g · r)'],
      narrationSegments: segs(
        { text: 'Şimdi güvenli viraj süratini bulalım.' },
        { text: 'Sürtünme kuvvetini merkezcil kuvvete eşitliyoruz.' },
        { text: 'Kütleler sadeleştiğinde süratin kütleden bağımsız olduğunu görüyoruz.' },
        { text: 'Sonuçta maksimum güvenli sürat, sürtünme katsayısı ile yer çekimi ivmesi ve viraj yarıçapının çarpımının kareköküdür.' },
        { text: 'Örneğimizde viraj yarıçapı elli metre, yer çekimi ivmesi on metre bölü saniye karedir.' },
        { text: 'Kuru asfaltta sürtünme katsayısı sıfır virgül sekizdir.' },
        { text: 'Formüle yerleştirdiğimizde güvenli sürat yirmi metre bölü saniye çıkar.' },
        { text: 'Çakıllı yolda sürtünme katsayısı sıfır virgül dörttür.' },
        { text: 'Bu durumda güvenli sürat yaklaşık on dört virgül on dört metre bölü saniyedir.' },
        { text: 'Buzlu yolda katsayı sıfır virgül bire düştüğünde güvenli sürat yaklaşık yedi virgül sıfır yedi metre bölü saniye olur.' }
      ),
    }),

    // SAHNE 27
    makeScene({
      id: 'scene-27-ozet-ve-kapanis',
      order: 27,
      title: 'Konu Özeti ve Değerlendirme',
      subtitle: 'Bütüncül Bakış ve Mühendislik Kararı',
      learningObjective: 'Konunun tamamını sentezlemek ve öğrencinin çıkarım yapmasını sağlamak.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'butuncul-ozet',
      transition: 'crossfade',
      visualDescription:
        'Canlı çembersel hareket sentez diyagramı (r, v, ω, aₘ, Fₘ), düşey çember T karşılaştırması, ardından viraj güvenliği sorusu ve düşünme süresi sonrası adım adım çözüm.',
      visualElements: [
        { id: 'synthesis-orbit', label: 'Tüm vektörlerin sentez yörüngesi', role: 'hero' },
        { id: 'closing-challenge', label: 'Viraj güvenliği sorusu', role: 'feedback' },
      ],
      animations: [
        { id: 'a1', target: 'synthesis-orbit', type: 'orbit', startRatio: 0, endRatio: 0.65, description: 'Temel kavramlar ve vektörler sırayla sentezlenir.' },
        { id: 'a2', target: 'closing-challenge', type: 'reveal', startRatio: 0.65, endRatio: 1, description: 'Soru ve düşünme sonrası çözüm açılır.' },
      ],
      onScreenTexts: ['Çembersel hareketi artık açıklayabilirsin!'],
      narrationSegments: segs(
        { text: 'Artık çembersel hareketin temel değişkenlerini biliyoruz.' },
        { text: 'Periyot bir tam turun süresidir.' },
        { text: 'Frekans saniyedeki tur sayısıdır.' },
        { text: 'Çizgisel hız yörüngeye teğettir.' },
        { text: 'Açısal hız yarıçap vektörünün taradığı açıyla ilgilidir.' },
        { text: 'Merkezcil ivme ve merkezcil kuvvet ise merkeze yönelir.' },
        { text: 'Unutma, düzgün çembersel harekette sürat sabit olsa bile hızın yönü değişir.' },
        { text: 'Düşey çemberde ip gerilmesi konuma göre değişirken yatay virajda güvenli sürat sürtünme katsayısına ve yarıçapa bağlıdır.' },
        {
          text: 'Şimdi son bir soru: Yağışlı ve buzlu havalarda viraj kazalarını azaltmak için araçların kütlesini sınırlandırmak mı, yoksa viraj yarıçaplarını genişletip sürtünmeyi artırmak mı daha kalıcıdır?',
          pauseAfterSec: 5,
        },
        { text: 'Fiziksel bağıntıya göre araç kütlesi güvenli viraj süratini belirlemez.' },
        { text: 'Sürtünmenin artırılması ve viraj yarıçapının genişletilmesi güvenli sürati artırabilir.' }
      ),
    }),

    // ÇÖZÜMLÜ KONTROL SORUSU 1
    makeScene({
      id: 'scene-28-soru-1',
      order: 28,
      title: 'Kontrol Sorusu 1: Periyot ve Frekans',
      subtitle: '4 Saniyede 8 Tam Tur',
      learningObjective: 'Tur sayısı ve toplam süreden frekans ve periyodu hesaplayabilme.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'pekiştirme',
      transition: 'slide-left',
      visualDescription:
        '4 saniyede 8 tur sayacı animasyonu, düşünme süresi ve ardından f = 8/4 = 2 Hz ile T = 1/2 = 0,5 s adımlarının açılması.',
      visualElements: [
        { id: 'tur-anim', label: '8 tur sayacı ve zaman', role: 'hero' },
        { id: 'sol-1', label: 'Çözüm adımları', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'tur-anim', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Cisim turları sayarken çözüm adımları açılır.' },
      ],
      onScreenTexts: ['f = 2 Hz | T = 0,5 s'],
      narrationSegments: segs(
        { text: 'Kontrol sorusu bir: Bir cisim dört saniyede sekiz tam tur atmaktadır.' },
        { text: 'Cismin frekansı ve periyodu kaçtır?', pauseAfterSec: 4 },
        { text: 'Çözüm adımlarına bakalım. Toplam tur sayısı sekiz, toplam süre dört saniyedir.' },
        { text: 'Frekans saniyedeki tur sayısı olduğu için f eşittir sekiz bölü dört, yani iki Hertz olur.' },
        { text: 'Periyot ise bir bölü frekans bağıntısından bir bölü iki, yani sıfır virgül beş saniye bulunur.' }
      ),
    }),

    // ÇÖZÜMLÜ KONTROL SORUSU 2
    makeScene({
      id: 'scene-29-soru-2',
      order: 29,
      title: 'Kontrol Sorusu 2: Merkezcil İvme',
      subtitle: 'r = 2 m ve v = 6 m/s',
      learningObjective: 'a = v²/r bağıntısıyla merkezcil ivmeyi hesaplayabilme.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'pekiştirme',
      transition: 'crossfade',
      visualDescription:
        'r = 2 m yörüngede v = 6 m/s hız vektörü ile dönen cisim, düşünme süresi ve a = v²/r = 36/2 = 18 m/s² çözüm adımları.',
      visualElements: [
        { id: 'orbit-q2', label: 'r=2 m, v=6 m/s yörünge', role: 'hero' },
        { id: 'sol-2', label: 'a = 18 m/s² çözümü', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'orbit-q2', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Hız ve ivme vektörleriyle birlikte çözüm açılır.' },
      ],
      onScreenTexts: ['a = 18 m/s²'],
      narrationSegments: segs(
        { text: 'Kontrol sorusu iki: Yarıçapı iki metre olan bir yörüngede altı metre bölü saniye çizgisel süratle dönen cismin merkezcil ivmesi kaçtır?', pauseAfterSec: 4 },
        { text: 'Çözüm için merkezcil ivme formülümüz a eşittir v kare bölü r bağıntısını yazarız.' },
        { text: 'Değerleri yerleştirirsek a eşittir altının karesi bölü iki, yani otuz altı bölü iki olur.' },
        { text: 'Sonuç on sekiz metre bölü saniye kare bulunur.' }
      ),
    }),

    // ÇÖZÜMLÜ KONTROL SORUSU 3
    makeScene({
      id: 'scene-30-soru-3',
      order: 30,
      title: 'Kontrol Sorusu 3: Güvenli Viraj Sürati',
      subtitle: 'k = 0,5 • g = 10 m/s² • r = 40 m',
      learningObjective: 'v = √(kgr) bağıntısıyla güvenli viraj süratini hesaplayabilme.',
      curriculumOutcome: 'FİZ.11.1.10',
      phase: 'pekiştirme',
      transition: 'slide-left',
      visualDescription:
        '40 m yarıçaplı viraj modeli, k=0,5 sürtünme göstergesi, düşünme süresi ve v = √(0,5 × 10 × 40) = √200 ≈ 14,14 m/s çözüm adımları.',
      visualElements: [
        { id: 'curve-q3', label: 'r=40 m viraj modeli', role: 'hero' },
        { id: 'sol-3', label: 'v ≈ 14,14 m/s çözümü', role: 'output' },
      ],
      animations: [
        { id: 'a1', target: 'curve-q3', type: 'orbit', startRatio: 0, endRatio: 1, description: 'Araç virajı dönerken kareköklü çözüm adımları açılır.' },
      ],
      onScreenTexts: ['v ≈ 14,14 m/s'],
      narrationSegments: segs(
        { text: 'Kontrol sorusu üç: Sürtünme katsayısı sıfır virgül beş, yer çekimi ivmesi on metre bölü saniye kare ve viraj yarıçapı kırk metre ise maksimum güvenli sürat kaç metre bölü saniye olur?', pauseAfterSec: 4 },
        { text: 'Çözüm için güvenli viraj sürati bağıntısı v eşittir karekök içinde k çarpı g çarpı r formülünü kullanırız.' },
        { text: 'Değerleri yerleştirince karekök içinde sıfır virgül beş çarpı on çarpı kırk elde edilir.' },
        { text: 'Çarpım iki yüz yapar; karekök iki yüz yaklaşık on dört virgül on dört metre bölü saniye bulunur.' }
      ),
    }),
  ],
};
