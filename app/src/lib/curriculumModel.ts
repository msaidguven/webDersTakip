// app/src/lib/curriculumModel.ts
// Hangi sınıfların Türkiye Yüzyılı Maarif Modeli (TYMM / Yeni Müfredat) ile,
// hangilerinin henüz mevcut (eski) MEB öğretim programıyla işlendiğini belirler.

/** Henüz TYMM (Yeni Müfredat) kapsamına geçmemiş sınıflar. */
export const LEGACY_CURRICULUM_GRADES = new Set([8, 12]);

/**
 * Sınıf adı ("8. Sınıf"), slug'ı ("8-sinif") veya numarasından (8) sınıf numarasını
 * çıkarır; bulunamazsa null döner.
 */
export function extractGradeNumber(gradeInput: string | number | null | undefined): number | null {
  if (typeof gradeInput === 'number') {
    return Number.isFinite(gradeInput) ? gradeInput : null;
  }
  if (!gradeInput) return null;
  const match = String(gradeInput).trim().match(/^(\d{1,2})\b/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) ? num : null;
}

/**
 * Verilen sınıfın Türkiye Yüzyılı Maarif Modeli (Yeni Müfredat) ile işlenip
 * işlenmediğini döndürür. 8 ve 12. sınıflar için false döner.
 */
export function usesNewCurriculum(gradeInput: string | number | null | undefined): boolean {
  const num = extractGradeNumber(gradeInput);
  if (num === null) return true;
  return !LEGACY_CURRICULUM_GRADES.has(num);
}
