import fs from 'node:fs';
import path from 'node:path';
import { getR2PublicUrl, isR2Configured, uploadToR2 } from '../app/src/lib/r2Storage';

const ASSETS_ROOT = path.resolve(process.cwd(), 'public', 'video-assets');

const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
};

function loadEnvLocal(): void {
  for (const filename of ['.env', '.env.local']) {
    const full = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(full)) continue;
    const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function parseArgs(argv: string[]): { slug: string; force: boolean; dryRun: boolean } {
  let slug = '';
  let force = false;
  let dryRun = false;
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--slug' && argv[i + 1]) {
      slug = argv[++i].trim();
    } else if (tok === '--force') {
      force = true;
    } else if (tok === '--dry-run') {
      dryRun = true;
    } else if (!tok.startsWith('--') && !slug) {
      slug = tok.trim();
    }
  }
  return { slug, force, dryRun };
}

function collectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext in MIME_TYPES) {
        results.push(full);
      }
    }
  }
  return results;
}

async function existsOnR2(publicUrl: string): Promise<boolean> {
  try {
    const res = await fetch(publicUrl, { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  loadEnvLocal();
  if (!isR2Configured()) {
    console.error('HATA: Cloudflare R2 ortam değişkenleri (.env.local) eksik.');
    process.exit(1);
  }

  const { slug, force, dryRun } = parseArgs(process.argv.slice(2));
  const targetDir = slug ? path.join(ASSETS_ROOT, slug) : ASSETS_ROOT;
  if (!fs.existsSync(targetDir)) {
    console.error(`Klasör bulunamadı: ${targetDir}`);
    process.exit(1);
  }

  const files = collectFiles(targetDir);
  if (files.length === 0) {
    console.log('Yüklenecek medya dosyası bulunamadı.');
    return;
  }

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;

  for (const fullPath of files) {
    const rel = path.relative(ASSETS_ROOT, fullPath).replace(/\\/g, '/');
    const r2Key = `video-assets/${rel}`;
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const publicUrl = getR2PublicUrl(r2Key);

    if (!force && (await existsOnR2(publicUrl))) {
      skipped++;
      continue;
    }

    if (dryRun) {
      console.log(`[DRY-RUN] ${r2Key} (${contentType})`);
      uploaded++;
      continue;
    }

    try {
      const bytes = fs.readFileSync(fullPath);
      await uploadToR2(r2Key, bytes, contentType);
      uploaded++;
      console.log(`[OK] ${r2Key} (${(bytes.length / 1024).toFixed(1)} KB)`);
    } catch (err) {
      failed++;
      console.error(`[HATA] ${r2Key}:`, err);
    }
  }

  console.log(`\nÖzet: ${uploaded} yüklendi, ${skipped} zaten R2'de (atlandı), ${failed} hata.`);
  if (failed > 0) process.exit(1);
}

main();
