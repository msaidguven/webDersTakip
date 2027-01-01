export type MediaArchiveKind = 'photo' | 'map' | 'svg';

export interface MediaArchiveItem {
  id: string;
  kind: MediaArchiveKind;
  title: string;
  /** R2 / public yolu (ör. "/video-assets/tarimsal-faaliyetler/wheat.jpg"). Harita/SVG modülleri için opsiyoneldir. */
  publicPath?: string;
  /** Kod içi veri/bileşen yolu (ör. "@/app/studio/data/geo/turkeyGeoDataset"). */
  importPath?: string;
  /** İlgili export adı veya kullanım ipucu. */
  usageHint?: string;
  /** Arama anahtar kelimeleri (Türkçe + İngilizce). */
  tags: string[];
  /** İlgili ders/alan etiketleri. */
  lessons: string[];
  /** Kullanım alanı: video, soru veya her ikisi. */
  suitableFor: Array<'video' | 'question' | 'topic'>;
  /** Kaynak klasör veya telif/kaynak bilgisi. */
  source?: string;
  /** Elle özenle eklenmiş/etiketlenmiş kayıt (yeniden indekslemede korunur). */
  curated?: boolean;
}

export interface MediaArchiveManifest {
  version: number;
  generatedAt: string;
  totalCount: number;
  items: MediaArchiveItem[];
}

export function normalizeArchiveText(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveMediaAssetUrl(publicPath: string): string {
  const clean = publicPath.startsWith('/') ? publicPath : `/${publicPath}`;
  const r2Base = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (r2Base && clean.startsWith('/video-assets/')) {
    return `${r2Base}${clean}`;
  }
  return clean;
}

export function searchMediaArchiveItems(
  items: MediaArchiveItem[],
  query: string,
  options?: { kind?: MediaArchiveKind; limit?: number },
): Array<{ item: MediaArchiveItem; score: number }> {
  const tokens = normalizeArchiveText(query)
    .split(' ')
    .filter((t) => t.length >= 2);
  const limit = options?.limit ?? 15;

  const filtered = options?.kind
    ? items.filter((item) => item.kind === options.kind)
    : items;

  if (tokens.length === 0) {
    return filtered.slice(0, limit).map((item) => ({ item, score: item.curated ? 10 : 1 }));
  }

  const scored: Array<{ item: MediaArchiveItem; score: number }> = [];

  for (const item of filtered) {
    const titleNorm = normalizeArchiveText(item.title);
    const idNorm = normalizeArchiveText(item.id);
    const tagsNorm = item.tags.map(normalizeArchiveText);
    const lessonsNorm = item.lessons.map(normalizeArchiveText);

    let score = 0;
    let matchedTokens = 0;

    for (const tok of tokens) {
      let tokenScore = 0;
      if (tagsNorm.some((tg) => tg === tok)) tokenScore = Math.max(tokenScore, 10);
      else if (tagsNorm.some((tg) => tg.includes(tok))) tokenScore = Math.max(tokenScore, 6);

      if (titleNorm.includes(tok)) tokenScore = Math.max(tokenScore, 8);
      if (lessonsNorm.some((ls) => ls.includes(tok))) tokenScore = Math.max(tokenScore, 5);
      if (idNorm.includes(tok)) tokenScore = Math.max(tokenScore, 4);

      if (tokenScore > 0) {
        matchedTokens++;
        score += tokenScore;
      }
    }

    if (matchedTokens > 0) {
      // Tüm arama kelimeleriyle eşleşen ve kürasyonlu kayıtları öne çıkar
      if (matchedTokens === tokens.length) score += 12;
      if (item.curated) score += 6;
      if (item.kind === 'map' && tokens.some((t) => t === 'harita' || t === 'map' || t === 'turkiye')) {
        score += 15;
      }
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'tr'));
  return scored.slice(0, limit);
}
