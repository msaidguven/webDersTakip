import fs from 'node:fs';
import path from 'node:path';
import {
  normalizeArchiveText,
  type MediaArchiveItem,
  type MediaArchiveManifest,
} from '../app/src/lib/mediaArchive';

const ASSETS_ROOT = path.resolve(process.cwd(), 'public', 'video-assets');
const OUTPUT_PATH = path.resolve(process.cwd(), 'data', 'media-archive.json');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg']);

const SYNONYM_MAP: Record<string, string[]> = {
  tarim: ['agriculture', 'farm', 'farming', 'wheat', 'crop', 'soil', 'irrigation', 'sulama', 'bugday', 'toprak'],
  turkiye: ['turkey', 'anadolu', 'anatolia', 'harita', 'map', 'tr'],
  harita: ['map', 'geo', 'cografya', 'sinir', 'il', 'bolge'],
  iklim: ['climate', 'weather', 'hava', 'kuraklik', 'drought', 'rain', 'yagis', 'sicaklik'],
  cephe: ['savas', 'kurtulus', 'tarih', 'inkilap', 'ataturk', 'bati', 'dogu', 'guney'],
  hucre: ['cell', 'organel', 'biyoloji', 'biology', 'mitokondri', 'kloroplast', 'fotosentez'],
  kimya: ['chemistry', 'atom', 'molekul', 'gaz', 'bag', 'tepkime', 'periyodik'],
  fizik: ['physics', 'isik', 'dalga', 'ayna', 'hareket', 'enerji', 'elektrik', 'kuvvet'],
  matematik: ['math', 'cetvel', 'ruler', 'olcme', 'olasilik', 'zar', 'dice', 'veri', 'grafik'],
  bilisim: ['network', 'ag', 'modem', 'router', 'bilgisayar', 'yazilim', 'yapay', 'zeka', 'sunum', 'lisans'],
  din: ['islam', 'namaz', 'oruc', 'hac', 'kurban', 'dua', 'sure', 'peygamber', 'kabe', 'cami'],
};

const BUILTIN_CURATED_ITEMS: MediaArchiveItem[] = [
  {
    id: 'map-turkey-10m-provinces',
    kind: 'map',
    title: 'Türkiye 10m Gerçek Harita Verisi (81 İl + Komşu Ülkeler)',
    importPath: '@/app/studio/data/geo/turkeyGeoDataset',
    usageHint: 'TURKEY_10M_PROVINCES ve TURKEY_10M_COUNTRIES — gerçek koordinatlı Türkiye haritası (elle poligon çizme!)',
    tags: ['turkiye', 'harita', 'map', 'turkey', 'anadolu', 'trakya', 'iller', 'bolgeler', 'cografya', 'tarih', 'komsu', 'tarim', 'iklim'],
    lessons: ['Coğrafya', 'Tarih', 'Sosyal Bilgiler', 'T.C. İnkılap Tarihi'],
    suitableFor: ['video', 'question', 'topic'],
    source: 'Natural Earth 10m (yerel veri seti)',
    curated: true,
  },
  {
    id: 'map-world-boundaries',
    kind: 'map',
    title: 'Dünya Gerçek Harita Verisi (Ülkeler ve Kıtalar)',
    importPath: '@/app/studio/data/geo/worldGeoDataset',
    usageHint: 'worldGeoDataset — gerçek dünya ve kıta sınırları',
    tags: ['dunya', 'world', 'harita', 'map', 'kitalar', 'ulkeler', 'cografya', 'iklim', 'kuresel'],
    lessons: ['Coğrafya', 'Sosyal Bilgiler', 'Tarih'],
    suitableFor: ['video', 'question', 'topic'],
    source: 'Natural Earth (yerel veri seti)',
    curated: true,
  },
  {
    id: 'map-eurasia-50m-physical',
    kind: 'map',
    title: 'Avrasya ve Orta Asya 50m Fiziki Harita (Göl, Nehir, Dağlar)',
    importPath: '@/app/studio/data/geo/eurasiaPhysicalDataset',
    usageHint: 'EURASIA_50M_LAND_RINGS, EURASIA_50M_NAMED_LAKES, EURASIA_50M_NAMED_RIVERS, EURASIA_50M_PHYSICAL_REGIONS',
    tags: ['avrasya', 'eurasia', 'orta asya', 'turkistan', 'harita', 'map', 'fiziki', 'nehir', 'gol', 'dag', 'tarih', 'cografya'],
    lessons: ['Tarih', 'Coğrafya', 'Sosyal Bilgiler'],
    suitableFor: ['video', 'question', 'topic'],
    source: 'Natural Earth 50m (yerel veri seti)',
    curated: true,
  },
  {
    id: 'svg-network-illustrations-kit',
    kind: 'svg',
    title: 'Bilgisayar Ağları Çok Katmanlı Vektör İllüstrasyon Kiti',
    importPath: '@/app/src/videos/bilgisayar-aglari-ve-ag-bilesenleri/components/NetworkIllustrations',
    usageHint: 'LaptopIllustration, ModemRouterIllustration, NetworkCardIllustration, ServerRackIllustration, TabletIllustration, WifiArcs',
    tags: ['bilisim', 'ag', 'network', 'laptop', 'modem', 'router', 'sunucu', 'server', 'wifi', 'ethernet', 'nic', 'donanim', 'svg'],
    lessons: ['Bilişim Teknolojileri ve Yazılım'],
    suitableFor: ['video'],
    source: 'DersTakip iç vektör kiti',
    curated: true,
  },
];

function inferLessons(tokens: Set<string>): string[] {
  const lessons = new Set<string>();
  const has = (arr: string[]) => arr.some((k) => tokens.has(k));

  if (has(['tarim', 'iklim', 'cografya', 'yeryuzu', 'komsu', 'hava', 'turkiye', 'harita'])) lessons.add('Coğrafya');
  if (has(['cephe', 'mondros', 'sevr', 'osmanli', 'turkistan', 'islamiyet', 'miras', 'lozan', 'ataturk'])) lessons.add('Tarih');
  if (has(['hucre', 'fotosentez', 'solunum', 'dolasim', 'destek', 'denetleyici', 'genetik', 'organik', 'fermantasyon'])) lessons.add('Biyoloji');
  if (has(['isik', 'ayna', 'dalga', 'hareket', 'enerji', 'harmonik', 'cembersel', 'elektrik', 'kuvvet'])) lessons.add('Fizik');
  if (has(['kimya', 'kimyasal', 'periyodik', 'gaz', 'bag', 'metalik', 'iyonik', 'kovalent', 'tepkime'])) lessons.add('Kimya');
  if (has(['olasilik', 'uzunluk', 'olcme', 'dikdortgen', 'veri', 'kategorik', 'islem', 'cetvel'])) lessons.add('Matematik');
  if (has(['yapay', 'zeka', 'bilgisayar', 'ag', 'lisans', 'sunum', 'prompt'])) lessons.add('Bilişim Teknolojileri ve Yazılım');
  if (has(['namaz', 'oruc', 'hac', 'kurban', 'dua', 'sure', 'peygamber', 'din'])) lessons.add('Din Kültürü ve Ahlak Bilgisi');
  if (has(['siir', 'unlu', 'ses', 'turkce'])) lessons.add('Türkçe');

  return lessons.size > 0 ? Array.from(lessons) : ['Genel'];
}

function prettifyTitle(folderSlug: string, fileBase: string): string {
  const words = `${folderSlug} ${fileBase}`
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const unique: string[] = [];
  for (const w of words) {
    if (!unique.includes(w.toLowerCase())) unique.push(w);
  }
  return unique
    .slice(0, 8)
    .map((w) => w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1))
    .join(' ');
}

function buildTags(folderSlug: string, fileBase: string): string[] {
  const rawTokens = normalizeArchiveText(`${folderSlug} ${fileBase}`)
    .split(' ')
    .filter((t) => t.length >= 2);
  const tagSet = new Set<string>(rawTokens);

  // Anlam eşleşen Türkçe/İngilizce ek etiketler ekle
  for (const [root, synonyms] of Object.entries(SYNONYM_MAP)) {
    if (tagSet.has(root) || synonyms.some((s) => tagSet.has(s))) {
      tagSet.add(root);
      for (const s of synonyms.slice(0, 4)) tagSet.add(s);
    }
  }

  return Array.from(tagSet);
}

function scanVideoAssets(): MediaArchiveItem[] {
  if (!fs.existsSync(ASSETS_ROOT)) return [];
  const items: MediaArchiveItem[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      const ext = path.extname(entry.name).toLowerCase();
      if (!IMAGE_EXTS.has(ext)) continue;

      const rel = path.relative(ASSETS_ROOT, full).replace(/\\/g, '/');
      const parts = rel.split('/');
      const folderSlug = parts.length > 1 ? parts[0] : 'genel';
      const fileBase = path.basename(entry.name, ext);
      const id = `asset-${rel.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
      const tags = buildTags(folderSlug, fileBase);
      const lessons = inferLessons(new Set(tags));

      items.push({
        id,
        kind: ext === '.svg' ? 'svg' : 'photo',
        title: prettifyTitle(folderSlug, fileBase),
        publicPath: `/video-assets/${rel}`,
        tags,
        lessons,
        suitableFor: ['video', 'question', 'topic'],
        source: `public/video-assets/${folderSlug}`,
      });
    }
  }

  walk(ASSETS_ROOT);
  return items;
}

function main() {
  // Önceden elle eklenmiş (curated) kayıtları koru
  const existingCurated = new Map<string, MediaArchiveItem>();
  if (fs.existsSync(OUTPUT_PATH)) {
    try {
      const prev = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8')) as MediaArchiveManifest;
      for (const item of prev.items || []) {
        if (item.curated) existingCurated.set(item.id, item);
      }
    } catch {
      // ignore corrupted previous manifest
    }
  }

  const byId = new Map<string, MediaArchiveItem>();

  for (const item of BUILTIN_CURATED_ITEMS) {
    byId.set(item.id, item);
  }
  for (const [id, item] of existingCurated.entries()) {
    byId.set(id, item);
  }
  for (const scanned of scanVideoAssets()) {
    if (!byId.has(scanned.id)) {
      byId.set(scanned.id, scanned);
    }
  }

  const items = Array.from(byId.values()).sort((a, b) => {
    if (Boolean(b.curated) !== Boolean(a.curated)) return b.curated ? 1 : -1;
    return a.id.localeCompare(b.id, 'en');
  });

  const manifest: MediaArchiveManifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    totalCount: items.length,
    items,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  const maps = items.filter((i) => i.kind === 'map').length;
  const photos = items.filter((i) => i.kind === 'photo').length;
  const svgs = items.filter((i) => i.kind === 'svg').length;
  console.log(
    `[media:index] ${items.length} görsel indekslendi (${maps} harita, ${photos} fotoğraf, ${svgs} SVG) → data/media-archive.json`,
  );
}

main();
