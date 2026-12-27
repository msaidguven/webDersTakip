/**
 * Video önizleme görselleri ve medya varlıkları için tek kaynaklı URL üreticisi.
 *
 * - Geliştirmede (`development` / localhost): Yerel `/video-assets/...` dosyasını kullanır;
 *   böylece taslak/reddedilen görseller QA bitmeden R2'ye yüklenmez.
 * - Canlıda (`production` / Cloud Run): `NEXT_PUBLIC_R2_PUBLIC_BASE_URL` üzerinden doğrudan
 *   Cloudflare R2'den sunar (Cloud Run'a sıfır istek, $0 egress).
 */
export function videoAssetUrl(assetPath: string): string {
  const clean = assetPath.replace(/^\/+/, '').replace(/^video-assets\//, '');
  const r2Base = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (r2Base && process.env.NODE_ENV !== 'development') {
    return `${r2Base}/video-assets/${clean}`;
  }
  return `/video-assets/${clean}`;
}
