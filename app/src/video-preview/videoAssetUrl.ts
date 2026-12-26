/**
 * Video önizleme görselleri ve medya varlıkları için tek kaynaklı URL üreticisi.
 *
 * `NEXT_PUBLIC_R2_PUBLIC_BASE_URL` tanımlıysa dosyalar doğrudan Cloudflare R2'den
 * (Cloud Run'a sıfır istek, $0 egress) sunulur; tanımlı değilse yerel `/video-assets/...`
 * yoluna düşer.
 */
export function videoAssetUrl(assetPath: string): string {
  const clean = assetPath.replace(/^\/+/, '').replace(/^video-assets\//, '');
  const r2Base = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (r2Base) {
    return `${r2Base}/video-assets/${clean}`;
  }
  return `/video-assets/${clean}`;
}
