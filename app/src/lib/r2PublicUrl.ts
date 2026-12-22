// İstemci ve sunucuda ortak Cloudflare R2 public URL oluşturucu (ses/medya dosyaları için).
// NEXT_PUBLIC_R2_PUBLIC_BASE_URL tanımlı değilse sunucuda R2_PUBLIC_BASE_URL, o da yoksa Supabase Storage URL'sine düşer.
export function getPublicStorageUrl(bucket: string, path: string): string {
  const r2Base = (
    process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL ||
    process.env.R2_PUBLIC_BASE_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const cleanBucket = bucket.replace(/^\/+|\/+$/g, '');
  const cleanPath = path.replace(/^\/+/, '');
  if (r2Base) {
    return `${r2Base}/${cleanBucket}/${cleanPath}`;
  }
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${cleanBucket}/${cleanPath}`;
}
