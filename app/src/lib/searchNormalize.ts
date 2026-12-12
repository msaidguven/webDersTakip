// Türkçe karakter ve boşluk duyarsız arama normalizasyonu (istemci + sunucu ortak).
export function normalizeSearchText(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, ' ');
}
