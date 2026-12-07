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
