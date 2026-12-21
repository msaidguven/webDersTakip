/**
 * Türkçe büyük/küçük harf (İ/i, I/ı) duyarlı ve noktalama işaretlerinden arındırılmış kelime normalizasyonu.
 */
export function normalizeTurkishToken(text: string): string {
  return (text || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
