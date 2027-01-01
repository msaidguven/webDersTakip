import fs from 'node:fs';
import path from 'node:path';
import {
  resolveMediaAssetUrl,
  searchMediaArchiveItems,
  type MediaArchiveKind,
  type MediaArchiveManifest,
} from '../app/src/lib/mediaArchive';

const MANIFEST_PATH = path.resolve(process.cwd(), 'data', 'media-archive.json');

function parseArgs(argv: string[]) {
  let kind: MediaArchiveKind | undefined;
  let limit = 12;
  const queryParts: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--kind' && argv[i + 1]) {
      const k = argv[++i];
      if (k === 'map' || k === 'photo' || k === 'svg') kind = k;
    } else if (tok === '--limit' && argv[i + 1]) {
      limit = Math.max(1, Math.min(50, Number(argv[++i]) || 12));
    } else {
      queryParts.push(tok);
    }
  }

  return { query: queryParts.join(' ').trim(), kind, limit };
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error('data/media-archive.json bulunamadı. Önce `npm run media:index` çalıştır.');
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as MediaArchiveManifest;
  const { query, kind, limit } = parseArgs(process.argv.slice(2));
  const results = searchMediaArchiveItems(manifest.items, query, { kind, limit });

  console.log(
    `\n[media:search] Sorgu: "${query || '*'}"${kind ? ` (kind=${kind})` : ''} — ${results.length} sonuç (toplam arşiv: ${manifest.totalCount})\n`,
  );

  if (results.length === 0) {
    console.log('Eşleşen kayıt bulunamadı.');
    return;
  }

  for (const { item, score } of results) {
    const badge = item.kind.toUpperCase().padEnd(5);
    console.log(`[${badge}] (puan:${score}) ${item.title}`);
    if (item.importPath) {
      console.log(`        import : ${item.importPath}`);
    }
    if (item.publicPath) {
      console.log(`        yol    : ${item.publicPath}`);
      const resolved = resolveMediaAssetUrl(item.publicPath);
      if (resolved !== item.publicPath) {
        console.log(`        R2 URL : ${resolved}`);
      }
    }
    if (item.usageHint) {
      console.log(`        kullan : ${item.usageHint}`);
    }
    console.log(`        etiket : ${item.tags.slice(0, 10).join(', ')}`);
  }
}

main();
