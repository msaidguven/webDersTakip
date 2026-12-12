export type HighSchoolType = 'anadolu' | 'fen' | 'sosyal_bilimler' | 'imam_hatip' | 'meslek';

export const HIGH_SCHOOL_TYPES: readonly HighSchoolType[] = [
  'anadolu',
  'fen',
  'sosyal_bilimler',
  'imam_hatip',
  'meslek',
] as const;

export const HIGH_SCHOOL_TYPE_LABELS: Record<HighSchoolType, string> = {
  anadolu: 'Anadolu Lisesi',
  fen: 'Fen Lisesi',
  sosyal_bilimler: 'Sosyal Bilimler Lisesi',
  imam_hatip: 'Anadolu İmam Hatip Lisesi',
  meslek: 'Mesleki ve Teknik Anadolu Lisesi',
};

export const HIGH_SCHOOL_TYPE_SHORT_LABELS: Record<HighSchoolType, string> = {
  anadolu: 'Anadolu',
  fen: 'Fen Lisesi',
  sosyal_bilimler: 'Sosyal Bilimler',
  imam_hatip: 'İmam Hatip',
  meslek: 'Meslek Lisesi',
};

export function isHighSchoolType(value: unknown): value is HighSchoolType {
  return typeof value === 'string' && (HIGH_SCHOOL_TYPES as readonly string[]).includes(value);
}

export function isHighSchoolGrade(gradeOrderNo: number | null | undefined): boolean {
  return typeof gradeOrderNo === 'number' && gradeOrderNo >= 9 && gradeOrderNo <= 12;
}

/**
 * Ortak çekirdek + overlay kuralı:
 * - `schoolTypes` null veya boşsa tüm lise türleri için ortaktır (true).
 * - `highSchoolType` null/undefined ise:
 *   - `includeAllWhenNull: true` (SEO / Tümü modu) -> true
 *   - `includeAllWhenNull: false` (varsayılan öğrenci testi / ilerleme) -> false (Anadolu/ortak varsayılır)
 */
export function matchesSchoolType(
  schoolTypes: string[] | null | undefined,
  highSchoolType?: HighSchoolType | null,
  options?: { includeAllWhenNull?: boolean }
): boolean {
  if (!schoolTypes || schoolTypes.length === 0) return true;
  if (!highSchoolType) return Boolean(options?.includeAllWhenNull);
  return schoolTypes.includes(highSchoolType);
}

/**
 * Fen Lisesi gibi araya ek kazanım giren durumlarda ortak kazanımın
 * okul türüne özel kaymış kodunu (`alt_codes`) döndürür.
 */
export function resolveOutcomeCode(
  outcome: { code?: string | null; alt_codes?: Record<string, string> | null },
  highSchoolType?: HighSchoolType | null
): string {
  if (highSchoolType && outcome.alt_codes && typeof outcome.alt_codes === 'object') {
    const alt = outcome.alt_codes[highSchoolType];
    if (typeof alt === 'string' && alt.trim()) return alt.trim();
  }
  return outcome.code?.trim() || '';
}

/**
 * `schools` tablosundaki lise adından varsayılan alt lise türünü çıkarır.
 */
export function inferHighSchoolTypeFromSchoolName(schoolName: string | null | undefined): HighSchoolType {
  if (!schoolName) return 'anadolu';
  const normalized = schoolName.toLocaleLowerCase('tr');
  if (normalized.includes('fen lisesi') || normalized.includes('fen ve teknoloji')) return 'fen';
  if (normalized.includes('sosyal bilimler')) return 'sosyal_bilimler';
  if (normalized.includes('imam hatip') || normalized.includes('aihl') || normalized.includes('ihl')) return 'imam_hatip';
  if (
    normalized.includes('mesleki ve teknik') ||
    normalized.includes('meslek lisesi') ||
    normalized.includes('mtal') ||
    normalized.includes('ticaret meslek') ||
    normalized.includes('endüstri meslek') ||
    normalized.includes('sağlık meslek') ||
    normalized.includes('güzel sanatlar') ||
    normalized.includes('spor lisesi')
  ) {
    return 'meslek';
  }
  return 'anadolu';
}

export function formatSchoolTypesBadge(schoolTypes: string[] | null | undefined): string | null {
  if (!schoolTypes || schoolTypes.length === 0) return null;
  return schoolTypes
    .map((t) => (isHighSchoolType(t) ? HIGH_SCHOOL_TYPE_SHORT_LABELS[t] : t))
    .join(' / ');
}
