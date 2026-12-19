import {
  DeleteObjectsCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

const ACCOUNT_ID = process.env.R2_ACCOUNT_ID?.trim() || '';
const ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID?.trim() || '';
const SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY?.trim() || '';
const BUCKET_NAME = process.env.R2_BUCKET_NAME?.trim() || '';
const PUBLIC_BASE_URL = (process.env.R2_PUBLIC_BASE_URL?.trim() || '').replace(/\/+$/, '');

let cachedClient: S3Client | null = null;

export function isR2Configured(): boolean {
  return Boolean(ACCOUNT_ID && ACCESS_KEY_ID && SECRET_ACCESS_KEY && BUCKET_NAME && PUBLIC_BASE_URL);
}

function getClient(): S3Client {
  if (!isR2Configured()) {
    throw new Error('Cloudflare R2 ortam değişkenleri eksik.');
  }
  if (!cachedClient) {
    cachedClient = new S3Client({
      region: 'auto',
      endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: ACCESS_KEY_ID,
        secretAccessKey: SECRET_ACCESS_KEY,
      },
    });
  }
  return cachedClient;
}

export function getR2PublicUrl(key: string): string {
  const cleanKey = key.replace(/^\/+/, '');
  return `${PUBLIC_BASE_URL}/${cleanKey}`;
}

export async function uploadToR2(
  key: string,
  body: Buffer | Uint8Array | string,
  contentType: string,
  cacheControl = 'public, max-age=31536000, immutable',
): Promise<void> {
  const client = getClient();
  await client.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key.replace(/^\/+/, ''),
      Body: body,
      ContentType: contentType,
      CacheControl: cacheControl,
    }),
  );
}

export async function downloadFromR2(key: string): Promise<Buffer | null> {
  const client = getClient();
  try {
    const res = await client.send(
      new GetObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key.replace(/^\/+/, ''),
      }),
    );
    if (!res.Body) return null;
    const bytes = await res.Body.transformToByteArray();
    return Buffer.from(bytes);
  } catch (err: unknown) {
    const name = (err as { name?: string })?.name;
    if (name === 'NoSuchKey') return null;
    throw err;
  }
}

export async function listR2Prefix(prefix: string): Promise<string[]> {
  const client = getClient();
  const keys: string[] = [];
  let continuationToken: string | undefined;

  do {
    const res = await client.send(
      new ListObjectsV2Command({
        Bucket: BUCKET_NAME,
        Prefix: prefix.replace(/^\/+/, ''),
        ContinuationToken: continuationToken,
      }),
    );
    for (const item of res.Contents ?? []) {
      if (item.Key) keys.push(item.Key);
    }
    continuationToken = res.IsTruncated ? res.NextContinuationToken : undefined;
  } while (continuationToken);

  return keys;
}

export async function deleteFromR2(keys: string[]): Promise<void> {
  if (keys.length === 0) return;
  const client = getClient();
  const cleanKeys = keys.map((k) => ({ Key: k.replace(/^\/+/, '') }));
  for (let i = 0; i < cleanKeys.length; i += 1000) {
    await client.send(
      new DeleteObjectsCommand({
        Bucket: BUCKET_NAME,
        Delete: { Objects: cleanKeys.slice(i, i + 1000), Quiet: true },
      }),
    );
  }
}
