import sharp from 'sharp';
import crypto from 'crypto';
import { deleteFromR2, getR2PublicUrl, isR2Configured, uploadToR2 } from '@/app/src/lib/r2Storage';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB ham yükleme sınırı
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

export interface ProcessedQaImage {
  buffer: Buffer;
  base64: string;
  sizeBytes: number;
}

export async function processQaImageToWebp(file: File): Promise<ProcessedQaImage> {
  if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    throw new Error('Yalnızca JPG, PNG, WebP veya HEIC görselleri yüklenebilir.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Fotoğraf boyutu en fazla 8 MB olabilir.');
  }

  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const buffer = await sharp(inputBuffer)
    .rotate() // EXIF yönüne göre otomatik çevir, çıktıda EXIF/GPS bilgilerini temizle
    .resize({ width: 1280, height: 1280, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, effort: 4 })
    .toBuffer();

  return {
    buffer,
    base64: buffer.toString('base64'),
    sizeBytes: buffer.byteLength,
  };
}

export async function uploadQaImageToR2(params: {
  scope: 'questions' | 'answers';
  userId: string;
  buffer: Buffer;
}): Promise<string> {
  if (!isR2Configured()) {
    throw new Error('Fotoğraf depolama servisi şu an yapılandırılmamış.');
  }
  const userPrefix = params.userId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8) || 'u';
  const rand = crypto.randomBytes(6).toString('hex');
  const key = `qa/${params.scope}/${userPrefix}/${Date.now()}-${rand}.webp`;
  await uploadToR2(key, params.buffer, 'image/webp');
  return getR2PublicUrl(key);
}

export async function deleteQaImageFromR2ByUrl(url: string | null | undefined): Promise<void> {
  if (!url || !isR2Configured()) return;
  const base = (process.env.R2_PUBLIC_BASE_URL?.trim() || '').replace(/\/+$/, '');
  if (!base || !url.startsWith(`${base}/`)) return;
  const key = url.slice(base.length + 1);
  if (!key.startsWith('qa/')) return;
  try {
    await deleteFromR2([key]);
  } catch (err) {
    console.error('qa r2 delete error:', err instanceof Error ? err.message : err);
  }
}
