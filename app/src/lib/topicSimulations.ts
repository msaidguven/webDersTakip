// Konu bazlı izole etkileşimli simülasyon / araç kayıt defteri.
// Her simülasyon public/simulations/<id>.html altında tek dosyalık izole HTML olarak yaşar;
// sınıf (grade) ve seviye (level) bilgisi URL query param'ı ile iletilir, böylece aynı
// simülasyon farklı sınıflarda/konularda farklı araçlar ve görevlerle açılır.

export type SimulationLevel = 'basic' | 'intermediate' | 'advanced';

export type TopicSimulationMatch = {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  grade: number | null;
  level: SimulationLevel;
};

export type SimulationCatalogVariant = {
  label: string;
  grade: number | null;
  level: SimulationLevel;
  src: string;
};

export type SimulationCatalogItem = {
  id: string;
  title: string;
  lesson: string;
  description: string;
  variants: SimulationCatalogVariant[];
};

type ResolveInput = {
  topicId: number;
  topicTitle: string;
  eyebrowText?: string;
};

type TopicLevelMatch = {
  level: SimulationLevel;
  grade?: number;
  mode?: string;
  subtitle?: string;
};

type SimulationVariantRule = {
  label: string;
  grade: number | null;
  level: SimulationLevel;
  mode?: string;
};

type SimulationRule = {
  id: string;
  title: string;
  lesson: string;
  description: string;
  variants: SimulationVariantRule[];
  /** Açık konu ID → seviye eşlemesi (öncelikli). */
  topicLevels?: Record<number, TopicLevelMatch>;
  /** Yeni/diğer konular için ders + başlık eşleştiricisi. */
  matchByText?: (ctx: { grade: number | null; lessonCtx: string; titleLower: string }) => TopicLevelMatch | SimulationLevel | null;
};

const LEVEL_LABELS: Record<SimulationLevel, string> = {
  basic: 'Temel Seviye',
  intermediate: 'Orta Seviye',
  advanced: 'İleri Seviye',
};

const SIMULATIONS: SimulationRule[] = [
  {
    id: 'word-sim',
    title: 'Word Simülasyonu',
    lesson: 'Bilişim Teknolojileri ve Yazılım',
    description: 'Metin biçimlendirme, renk/vurgu, tablo, görsel ekleme ve 2 sütunlu sayfa düzenini görev kontrolüyle uygulamalı öğren.',
    variants: [
      { label: '5. Sınıf · Temel Seviye', grade: 5, level: 'basic' },
      { label: '5. Sınıf · Belge Geliştirme', grade: 5, level: 'intermediate' },
      { label: '6. Sınıf · İleri Seviye', grade: 6, level: 'advanced' },
    ],
    topicLevels: {
      822: { level: 'basic', grade: 5 },        // 5. Sınıf: Kelime İşlemci Programlarına Giriş
      823: { level: 'intermediate', grade: 5 }, // 5. Sınıf: Kelime İşlemci Dosyası Geliştirme
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (!lessonCtx.includes('bilişim')) return null;
      if (!/(kelime işlemci|word|doküman|metin belgesi)/.test(titleLower)) return null;
      if (grade != null && grade >= 6) return 'advanced';
      if (titleLower.includes('giriş')) return 'basic';
      return 'intermediate';
    },
  },
  {
    id: 'solar-system-3d',
    title: 'Güneş Sistemi ve Tutulmalar 3B',
    lesson: 'Fen Bilimleri',
    description: 'Güneş–Dünya–Ay hareketlerini, 8 gezegenli Güneş Sistemi’ni, Güneş/Ay tutulmalarındaki gölge konilerini ve yıldızlar ile galaksileri 3 boyutlu keşfet.',
    variants: [
      { label: '5. Sınıf · Güneş, Dünya ve Ay', grade: 5, level: 'basic', mode: 'basic' },
      { label: '6. Sınıf · Güneş Sistemi (8 Gezegen)', grade: 6, level: 'intermediate', mode: 'full' },
      { label: '6. Sınıf · Güneş ve Ay Tutulmaları', grade: 6, level: 'intermediate', mode: 'eclipse' },
      { label: '7. Sınıf · Uzayda Neler Var?', grade: 7, level: 'advanced', mode: 'space' },
    ],
    topicLevels: {
      810: { level: 'basic', grade: 5, mode: 'basic', subtitle: 'Güneş, Dünya ve Ay' },
      811: { level: 'basic', grade: 5, mode: 'basic', subtitle: 'Güneş, Dünya ve Ay' },
      812: { level: 'basic', grade: 5, mode: 'basic', subtitle: 'Güneş, Dünya ve Ay' },
      704: { level: 'intermediate', grade: 6, mode: 'full', subtitle: 'Güneş Sistemi (8 Gezegen)' },
      705: { level: 'intermediate', grade: 6, mode: 'eclipse', subtitle: 'Güneş ve Ay Tutulmaları' },
      858: { level: 'advanced', grade: 7, mode: 'space', subtitle: 'Uzayda Neler Var?' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('fen')) return null;
      if (/(tutulma|güneş tutulması|ay tutulması)/.test(titleLower)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'eclipse', subtitle: 'Güneş ve Ay Tutulmaları' };
      }
      if (/(güneş sistemi|gezegenler|gezegen)/.test(titleLower)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'full', subtitle: 'Güneş Sistemi (8 Gezegen)' };
      }
      if (/(uzayda neler var|galaksi|bulutsu|takımyıldız|evren)/.test(titleLower)) {
        return { level: 'advanced', grade: grade ?? 7, mode: 'space', subtitle: 'Uzayda Neler Var?' };
      }
      if (/(gökyüzündeki komşumuz|güneş, dünya ve ay|dünya’mız ve gökyüzündeki|ay'ın evreleri|ay’ın evreleri)/.test(titleLower)) {
        return { level: 'basic', grade: grade ?? 5, mode: 'basic', subtitle: 'Güneş, Dünya ve Ay' };
      }
      return null;
    },
  },
  {
    id: 'excel-sim',
    title: 'Tablolama (Excel) Simülasyonu',
    lesson: 'Bilişim Teknolojileri ve Yazılım',
    description: 'Hücre adresleri, =TOPLA(), =ORTALAMA(), =MİN(), =MAK() fonksiyonları ve canlı sütun/pasta grafikleriyle tablolama becerilerini uygulamalı öğren.',
    variants: [
      { label: '6. Sınıf · Formül ve Fonksiyonlar', grade: 6, level: 'basic', mode: 'formulas' },
      { label: '6. Sınıf · Veri Analizi ve Grafik', grade: 6, level: 'advanced', mode: 'charts' },
    ],
    topicLevels: {
      567: { level: 'basic', grade: 6, mode: 'formulas', subtitle: 'Formül ve Fonksiyonlar' },
      568: { level: 'basic', grade: 6, mode: 'formulas', subtitle: 'Gerçek Yaşam Problemleri' },
      569: { level: 'advanced', grade: 6, mode: 'charts', subtitle: 'Veri Analizi ve Grafik' },
      570: { level: 'advanced', grade: 6, mode: 'charts', subtitle: 'Veri Görselleştirme' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('bilişim')) return null;
      if (!/(tablolama|excel|elektronik tablo|grafik|veri toplama)/.test(titleLower)) return null;
      if (/(grafik|görselleştirme|analiz)/.test(titleLower)) {
        return { level: 'advanced', grade: grade ?? 6, mode: 'charts', subtitle: 'Veri Analizi ve Grafik' };
      }
      return { level: 'basic', grade: grade ?? 6, mode: 'formulas', subtitle: 'Formül ve Fonksiyonlar' };
    },
  },
  {
    id: 'circuit-lab',
    title: 'Elektrik Devresi Laboratuvarı',
    lesson: 'Fen Bilimleri',
    description: 'Devre şeması sembolleri, pil/ampul sayısı değişkenleri, iletken-yalıtkan maddeler ve tel direnci (Ω) deneylerini canlı devre üzerinde gözlemle.',
    variants: [
      { label: '5. Sınıf · Devre Şeması ve Parlaklık', grade: 5, level: 'basic', mode: 'brightness' },
      { label: '6. Sınıf · İletken/Yalıtkan ve Direnç', grade: 6, level: 'intermediate', mode: 'resistance' },
    ],
    topicLevels: {
      807: { level: 'basic', grade: 5, mode: 'brightness', subtitle: 'Devre Sembolleri ve Şema' },
      808: { level: 'basic', grade: 5, mode: 'brightness', subtitle: 'Ampul Parlaklığı Değişkenleri' },
      716: { level: 'intermediate', grade: 6, mode: 'resistance', subtitle: 'İletken ve Yalıtkan Maddeler' },
      717: { level: 'intermediate', grade: 6, mode: 'resistance', subtitle: 'Elektriksel Direnç (Ω)' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('fen')) return null;
      if (!/(elektrik devresi|ampul parlaklığı|iletken|yalıtkan|direnç|devre eleman)/.test(titleLower)) return null;
      if (/(iletken|yalıtkan|direnç)/.test(titleLower) || (grade != null && grade >= 6)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'resistance', subtitle: 'İletken/Yalıtkan ve Direnç' };
      }
      return { level: 'basic', grade: grade ?? 5, mode: 'brightness', subtitle: 'Devre Şeması ve Parlaklık' };
    },
  },
  {
    id: 'powerpoint-sim',
    title: 'Sunum (PowerPoint) Simülasyonu',
    lesson: 'Bilişim Teknolojileri ve Yazılım',
    description: 'Slayt ekleme, tema seçimi, görsel/şekil yerleştirme, geçişler, animasyonlar ve tam ekran slayt gösterisini uygulamalı öğren.',
    variants: [
      { label: '5. Sınıf · Sunum Programlarına Giriş', grade: 5, level: 'basic', mode: 'intro' },
      { label: '5. Sınıf · Sunum Dosyası Oluşturma', grade: 5, level: 'intermediate', mode: 'create' },
    ],
    topicLevels: {
      824: { level: 'basic', grade: 5, mode: 'intro', subtitle: 'Sunum Programlarına Giriş' },
      825: { level: 'intermediate', grade: 5, mode: 'create', subtitle: 'Sunum Dosyası Oluşturma' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('bilişim')) return null;
      if (!/(sunum|slayt|powerpoint)/.test(titleLower)) return null;
      if (titleLower.includes('giriş')) {
        return { level: 'basic', grade: grade ?? 5, mode: 'intro', subtitle: 'Sunum Programlarına Giriş' };
      }
      return { level: 'intermediate', grade: grade ?? 5, mode: 'create', subtitle: 'Sunum Dosyası Oluşturma' };
    },
  },
  {
    id: 'email-sim',
    title: 'E-Posta (Webmail) Simülasyonu',
    lesson: 'Bilişim Teknolojileri ve Yazılım',
    description: 'Gelen kutusu, e-posta gönderme, CC/BCC kullanımı, dosya ekleme, taslak kaydetme ve şüpheli oltalama postalarını Spam olarak işaretlemeyi uygulamalı öğren.',
    variants: [
      { label: '6. Sınıf · Etkileşimli Web Araçları (E-Posta)', grade: 6, level: 'basic', mode: 'webmail' },
    ],
    topicLevels: {
      579: { level: 'basic', grade: 6, mode: 'webmail', subtitle: 'Etkileşimli Web Araçları' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('bilişim')) return null;
      if (!/(etkileşimli web|e-posta|eposta|elektronik posta)/.test(titleLower)) return null;
      return { level: 'basic', grade: grade ?? 6, mode: 'webmail', subtitle: 'Etkileşimli Web Araçları' };
    },
  },
  {
    id: 'geometry-lab',
    title: 'Dinamik Geometri & Açı Keşif Tahtası',
    lesson: 'Matematik',
    description: 'İletkiyle açı ölçme, çokgenler, paralel doğrular (Z/U kuralları), üçgen-dörtgen iç açıları ile yükseklik, kenarortay, açıortay ve orta dikmeyi sürükleyerek keşfet.',
    variants: [
      { label: '5. Sınıf · Açı Ölçme ve Çokgenler', grade: 5, level: 'basic', mode: 'angles' },
      { label: '6. Sınıf · Paralel Doğrular ve Açılar', grade: 6, level: 'intermediate', mode: 'parallel' },
      { label: '6. Sınıf · Üçgen ve Dörtgen Açıları', grade: 6, level: 'intermediate', mode: 'triangle_angles' },
      { label: '7. Sınıf · Yükseklik, Açıortay, Kenarortay', grade: 7, level: 'advanced', mode: 'triangle_lines' },
    ],
    topicLevels: {
      785: { level: 'basic', grade: 5, mode: 'angles', subtitle: 'Açı Ölçme ve Çokgenler' },
      695: { level: 'intermediate', grade: 6, mode: 'parallel', subtitle: 'Paralel Doğrular ve Açılar' },
      696: { level: 'intermediate', grade: 6, mode: 'triangle_angles', subtitle: 'Üçgenin Açıları' },
      697: { level: 'intermediate', grade: 6, mode: 'triangle_angles', subtitle: 'Dörtgenin Açıları' },
      909: { level: 'advanced', grade: 7, mode: 'triangle_lines', subtitle: 'Orta Dikme ve Açıortay' },
      915: { level: 'advanced', grade: 7, mode: 'triangle_lines', subtitle: 'Kenarortay, Açıortay, Yükseklik' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !lessonCtx.includes('matematik')) return null;
      if (/(orta dikme|açıortay|kenarortay|yükseklik)/.test(titleLower)) {
        return { level: 'advanced', grade: grade ?? 7, mode: 'triangle_lines', subtitle: 'Üçgende Yardımcı Elemanlar' };
      }
      if (/(paralel doğru|kesen)/.test(titleLower)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'parallel', subtitle: 'Paralel Doğrular ve Açılar' };
      }
      if (/(üçgenin açıları|dörtgen|paralelkenar|yamuk|eşkenar dörtgen)/.test(titleLower)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'triangle_angles', subtitle: 'Üçgen ve Dörtgen Açıları' };
      }
      if (/(açı ölçme|çokgenler)/.test(titleLower)) {
        return { level: 'basic', grade: grade ?? 5, mode: 'angles', subtitle: 'Açı Ölçme ve Çokgenler' };
      }
      return null;
    },
  },
  {
    id: 'force-lab',
    title: 'Kuvvet, Sürtünme ve Vektör Laboratuvarı',
    lesson: 'Fen Bilimleri / Fizik',
    description: 'Dinamometre ile kuvvet ölçme, farklı yüzeylerde sürtünme, bileşke kuvvet + sürat-zaman grafiği ve 2B vektör bileşkesini uygulamalı keşfet.',
    variants: [
      { label: '5. Sınıf · Dinamometre ve Sürtünme', grade: 5, level: 'basic', mode: 'friction' },
      { label: '6. Sınıf · Bileşke Kuvvet ve Sabit Sürat', grade: 6, level: 'intermediate', mode: 'net_force' },
      { label: '9. Sınıf · 2B Vektörler ve Bileşke', grade: 9, level: 'advanced', mode: 'vectors' },
    ],
    topicLevels: {
      795: { level: 'basic', grade: 5, mode: 'friction', subtitle: 'Kuvvet ve Dinamometre' },
      797: { level: 'basic', grade: 5, mode: 'friction', subtitle: 'Sürtünme Kuvveti' },
      706: { level: 'intermediate', grade: 6, mode: 'net_force', subtitle: 'Bileşke Kuvvet' },
      707: { level: 'intermediate', grade: 6, mode: 'net_force', subtitle: 'Sabit Süratli ve Sabit Hızlı Hareket' },
      977: { level: 'advanced', grade: 9, mode: 'vectors', subtitle: '2B Vektörler' },
    },
    matchByText: ({ grade, lessonCtx, titleLower }) => {
      if (lessonCtx && !/(fen|fizik)/.test(lessonCtx)) return null;
      if (/(vektör)/.test(titleLower)) {
        return { level: 'advanced', grade: grade ?? 9, mode: 'vectors', subtitle: '2B Vektörler' };
      }
      if (/(bileşke kuvvet|sabit sürat|sabit hızlı)/.test(titleLower)) {
        return { level: 'intermediate', grade: grade ?? 6, mode: 'net_force', subtitle: 'Bileşke Kuvvet ve Hareket' };
      }
      if (/(sürtünme|dinamometre|kuvvetin ölçülmesi)/.test(titleLower)) {
        return { level: 'basic', grade: grade ?? 5, mode: 'friction', subtitle: 'Dinamometre ve Sürtünme' };
      }
      return null;
    },
  },
];

export const SIMULATION_CATALOG: SimulationCatalogItem[] = SIMULATIONS.map((sim) => ({
  id: sim.id,
  title: sim.title,
  lesson: sim.lesson,
  description: sim.description,
  variants: sim.variants.map((v) => {
    const params = new URLSearchParams({ level: v.level });
    if (v.mode) params.set('mode', v.mode);
    if (v.grade != null) params.set('grade', String(v.grade));
    return {
      label: v.label,
      grade: v.grade,
      level: v.level,
      src: `/simulations/${sim.id}.html?${params.toString()}`,
    };
  }),
}));

export function extractGradeNumber(eyebrowText?: string): number | null {
  if (!eyebrowText) return null;
  const m = /(\d+)\.\s*sınıf/i.exec(eyebrowText);
  return m ? Number(m[1]) : null;
}

export function resolveTopicSimulation({ topicId, topicTitle, eyebrowText }: ResolveInput): TopicSimulationMatch | null {
  const parsedGrade = extractGradeNumber(eyebrowText);
  const lessonCtx = (eyebrowText ?? '').toLocaleLowerCase('tr-TR');
  const titleLower = topicTitle.toLocaleLowerCase('tr-TR');

  for (const sim of SIMULATIONS) {
    const explicit = sim.topicLevels?.[topicId];
    const matched = explicit ?? sim.matchByText?.({ grade: parsedGrade, lessonCtx, titleLower }) ?? null;
    if (!matched) continue;

    const resolved: TopicLevelMatch = typeof matched === 'string' ? { level: matched } : matched;
    const grade = parsedGrade ?? resolved.grade ?? null;
    const params = new URLSearchParams({ level: resolved.level, topicId: String(topicId) });
    if (resolved.mode) params.set('mode', resolved.mode);
    if (grade != null) params.set('grade', String(grade));

    const gradePart = grade != null ? `${grade}. Sınıf · ` : '';
    const detailLabel = resolved.subtitle ?? LEVEL_LABELS[resolved.level];
    return {
      id: sim.id,
      title: sim.title,
      subtitle: `${gradePart}${detailLabel}`,
      src: `/simulations/${sim.id}.html?${params.toString()}`,
      grade,
      level: resolved.level,
    };
  }

  return null;
}
