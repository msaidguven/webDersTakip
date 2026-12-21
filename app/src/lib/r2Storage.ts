import {
  DeleteObjectsCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

type R2Config = {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicBaseUrl: string;
};

let cachedClient: S3Client | null = null;
let cachedSignature = '';

function getR2Config(): R2Config {
  return {
    accountId: process.env.R2_ACCOUNT_ID?.trim() || '',
    accessKeyId: process.env.R2_ACCESS_KEY_ID?.trim() || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY?.trim() || '',
    bucketName: process.env.R2_BUCKET_NAME?.trim() || '',
    publicBaseUrl: (process.env.R2_PUBLIC_BASE_URL?.trim() || '').replace(/\/+$/, ''),
  };
}

export function isR2Configured(): boolean {
  const cfg = getR2Config();
  return Boolean(cfg.accountId && cfg.accessKeyId && cfg.secretAccessKey && cfg.bucketName && cfg.publicBaseUrl);
}

function getClient(): { client: S3Client; bucketName: string } {
  const cfg = getR2Config();
  if (!cfg.accountId || !cfg.accessKeyId || !cfg.secretAccessKey || !cfg.bucketName || !cfg.publicBaseUrl) {
    throw new Error('Cloudflare R2 ortam değişkenleri eksik.');
  }
  const signature = `${cfg.accountId}:${cfg.accessKeyId}:${cfg.secretAccessKey}:${cfg.bucketName}`;
  if (!cachedClient || cachedSignature !== signature) {
    cachedClient = new S3Client({
      region: 'auto',
      endpoint: `https://${cfg.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: cfg.accessKeyId,
        secretAccessKey: cfg.secretAccessKey,
      },
    });
    cachedSignature = signature;
  }
  return { client: cachedClient, bucketName: cfg.bucketName };
}

export function getR2PublicUrl(key: string): string {
  const cleanKey = key.replace(/^\/+/, '');
  return `${getR2Config().publicBaseUrl}/${cleanKey}`;
}

export async function uploadToR2(
  key: string,
  body: Buffer | Uint8Array | string,
  contentType: string,
  cacheControl = 'public, max-age=31536000, immutable',
): Promise<void> {
  const { client, bucketName } = getClient();
  await client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: key.replace(/^\/+/, ''),
      Body: body,
      ContentType: contentType,
      CacheControl: cacheControl,
    }),
  );
}

export async function downloadFromR2(key: string): Promise<Buffer | null> {
  const { client, bucketName } = getClient();
  try {
    const res = await client.send(
      new GetObjectCommand({
        Bucket: bucketName,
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
  const { client, bucketName } = getClient();
  const keys: string[] = [];
  let continuationToken: string | undefined;

  do {
    const res = await client.send(
      new ListObjectsV2Command({
        Bucket: bucketName,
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
  const { client, bucketName } = getClient();
  const cleanKeys = keys.map((k) => ({ Key: k.replace(/^\/+/, '') }));
  for (let i = 0; i < cleanKeys.length; i += 1000) {
    await client.send(
      new DeleteObjectsCommand({
        Bucket: bucketName,
        Delete: { Objects: cleanKeys.slice(i, i + 1000), Quiet: true },
      }),
    );
  }
}
