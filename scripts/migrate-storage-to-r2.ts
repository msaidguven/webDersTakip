import 'dotenv/config';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isR2Configured, listR2Prefix, uploadToR2 } from '../app/src/lib/r2Storage';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY!;

const ALL_BUCKETS = [
  'topic-pdfs',
  'interactive-lesson-voice',
  'topic-narration',
  'topic-content-images',
  'topic-visuals',
] as const;
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const BUCKETS = onlyArg
  ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)
  : ALL_BUCKETS;
const CONCURRENCY = 15;

function detectContentType(filePath: string): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.mp3')) return 'audio/mpeg';
  if (lower.endsWith('.json')) return 'application/json';
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.gif')) return 'image/gif';
  return 'application/octet-stream';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function listAllFiles(supabase: SupabaseClient<any, any, any>, bucket: string, prefix = ''): Promise<string[]> {
  const paths: string[] = [];
  const pageSize = 1000;
  let offset = 0;

  while (true) {
    const { data, error } = await supabase.storage.from(bucket).list(prefix, { limit: pageSize, offset });
    if (error || !data || data.length === 0) break;
    for (const item of data) {
      const full = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.id === null) {
        paths.push(...(await listAllFiles(supabase, bucket, full)));
      } else {
        paths.push(full);
      }
    }
    if (data.length < pageSize) break;
    offset += data.length;
  }
  return paths;
}

async function main() {
  if (!isR2Configured()) {
    throw new Error('R2 ortam değişkenleri (.env.local) eksik.');
  }
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    throw new Error('SUPABASE_URL veya SUPABASE_SERVICE_KEY eksik.');
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  for (const bucket of BUCKETS) {
    const [files, existingKeys] = await Promise.all([
      listAllFiles(supabase, bucket),
      listR2Prefix(`${bucket}/`),
    ]);
    const existingSet = new Set(existingKeys);
    const pending = files.filter((f) => !existingSet.has(`${bucket}/${f}`));
    console.log(`[${bucket}] Toplam: ${files.length}, R2'de var: ${files.length - pending.length}, Aktarılacak: ${pending.length}`);

    let ok = 0;
    let idx = 0;
    const workers = Array.from({ length: Math.min(CONCURRENCY, pending.length) }, async () => {
      while (idx < pending.length) {
        const filePath = pending[idx++];
        const { data, error } = await supabase.storage.from(bucket).download(filePath);
        if (error || !data) {
          console.error(`  Hata (${filePath}):`, error?.message);
          continue;
        }
        const buf = Buffer.from(await data.arrayBuffer());
        const contentType = detectContentType(filePath);
        const cacheControl = filePath.endsWith('.json')
          ? 'public, max-age=60'
          : 'public, max-age=31536000, immutable';
        await uploadToR2(`${bucket}/${filePath}`, buf, contentType, cacheControl);
        ok++;
        if (ok % 200 === 0) {
          console.log(`  [${bucket}] ${ok}/${pending.length} aktarıldı...`);
        }
      }
    });
    await Promise.all(workers);
    console.log(`[${bucket}] Tamamlandı: ${ok}/${pending.length} yeni dosya R2'ye aktarıldı.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
