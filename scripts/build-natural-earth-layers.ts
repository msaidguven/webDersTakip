import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson';
const OUT_DIR = path.resolve(process.cwd(), 'app', 'studio', 'data', 'geo');

type CoordRing = [number, number][];

interface GeoFeature {
  properties?: Record<string, unknown>;
  geometry?: {
    type: string;
    coordinates: unknown;
  };
}

interface BBox {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

async function fetchGeoJson(fileName: string): Promise<{ features: GeoFeature[] }> {
  const res = await fetch(`${BASE}/${fileName}`);
  if (!res.ok) {
    throw new Error(`Natural Earth indirilemedi (${fileName}): HTTP ${res.status}`);
  }
  return res.json();
}

function ringIntersectsBBox(ring: number[][], box: BBox, pad = 2): boolean {
  for (const pt of ring) {
    const lon = pt[0];
    const lat = pt[1];
    if (
      lon >= box.minLon - pad &&
      lon <= box.maxLon + pad &&
      lat >= box.minLat - pad &&
      lat <= box.maxLat + pad
    ) {
      return true;
    }
  }
  return false;
}

function simplifyRing(
  ring: number[][],
  stride: number,
  decimals: number,
  closed: boolean
): CoordRing {
  if (!ring || ring.length === 0) return [];
  const factor = Math.pow(10, decimals);
  const round = (n: number) => Math.round(n * factor) / factor;

  const out: CoordRing = [];
  for (let i = 0; i < ring.length; i += stride) {
    const pt: [number, number] = [round(ring[i][0]), round(ring[i][1])];
    const prev = out[out.length - 1];
    if (!prev || prev[0] !== pt[0] || prev[1] !== pt[1]) {
      out.push(pt);
    }
  }

  const lastOrig = ring[ring.length - 1];
  const lastRounded: [number, number] = [round(lastOrig[0]), round(lastOrig[1])];
  const lastOut = out[out.length - 1];
  if (!lastOut || lastOut[0] !== lastRounded[0] || lastOut[1] !== lastRounded[1]) {
    out.push(lastRounded);
  }

  if (closed && out.length < 3) return [];
  if (!closed && out.length < 2) return [];
  return out;
}

function extractGeometryRings(
  geom: GeoFeature['geometry'],
  box: BBox | null,
  stride: number,
  decimals: number,
  closed: boolean
): CoordRing[] {
  if (!geom) return [];
  const rings: CoordRing[] = [];

  if (geom.type === 'Polygon') {
    const poly = geom.coordinates as number[][][];
    for (let idx = 0; idx < poly.length; idx++) {
      const ring = poly[idx];
      if (!ring) continue;
      if (idx > 0 && (!closed || ring.length < 8)) continue;
      if (!box || ringIntersectsBBox(ring, box)) {
        const s = simplifyRing(ring, stride, decimals, closed);
        if (s.length) rings.push(s);
      }
    }
  } else if (geom.type === 'MultiPolygon') {
    const polys = geom.coordinates as number[][][][];
    for (const poly of polys) {
      for (let idx = 0; idx < poly.length; idx++) {
        const ring = poly[idx];
        if (!ring) continue;
        if (idx > 0 && (!closed || ring.length < 8)) continue;
        if (!box || ringIntersectsBBox(ring, box)) {
          const s = simplifyRing(ring, stride, decimals, closed);
          if (s.length) rings.push(s);
        }
      }
    }
  } else if (geom.type === 'LineString') {
    const line = geom.coordinates as number[][];
    if (!box || ringIntersectsBBox(line, box)) {
      const s = simplifyRing(line, stride, decimals, false);
      if (s.length) rings.push(s);
    }
  } else if (geom.type === 'MultiLineString') {
    const lines = geom.coordinates as number[][][];
    for (const line of lines) {
      if (!box || ringIntersectsBBox(line, box)) {
        const s = simplifyRing(line, stride, decimals, false);
        if (s.length) rings.push(s);
      }
    }
  }

  return rings;
}

function computeRingCentroid(rings: CoordRing[]): [number, number] {
  let best = rings[0] || [];
  for (const r of rings) {
    if (r.length > best.length) best = r;
  }
  if (best.length === 0) return [0, 0];
  let sumLon = 0;
  let sumLat = 0;
  for (const [lon, lat] of best) {
    sumLon += lon;
    sumLat += lat;
  }
  return [
    Number((sumLon / best.length).toFixed(2)),
    Number((sumLat / best.length).toFixed(2)),
  ];
}

// Küresel çokgenin yaklaşık km² alanı (nüfus yoğunluğu km² hesabı için)
function approximateAreaSqKm(rings: CoordRing[]): number {
  let total = 0;
  for (const r of rings) {
    if (r.length < 3) continue;
    let sum = 0;
    for (let i = 0; i < r.length; i++) {
      const [lon1, lat1] = r[i];
      const [lon2, lat2] = r[(i + 1) % r.length];
      const midLatRad = (((lat1 + lat2) / 2) * Math.PI) / 180;
      const x1 = lon1 * 111.32 * Math.cos(midLatRad);
      const y1 = lat1 * 110.57;
      const x2 = lon2 * 111.32 * Math.cos(midLatRad);
      const y2 = lat2 * 110.57;
      sum += x1 * y2 - x2 * y1;
    }
    total += Math.abs(sum) / 2;
  }
  return Math.max(100, Math.round(total));
}

// Natural Earth 10m Türkiye il adlarını doğru Türkçe karakterlere ve 7 coğrafi bölgeye eşleştirir
const TR_PROVINCE_NAME_FIX: Record<string, string> = {
  Adiyaman: 'Adıyaman',
  Afyonkarahisar: 'Afyonkarahisar',
  Agri: 'Ağrı',
  'Ağri': 'Ağrı',
  Aydin: 'Aydın',
  Balikesir: 'Balıkesir',
  Bartin: 'Bartın',
  Bingol: 'Bingöl',
  Canakkale: 'Çanakkale',
  Cankiri: 'Çankırı',
  'Çankiri': 'Çankırı',
  Corum: 'Çorum',
  Diyarbakir: 'Diyarbakır',
  Duzce: 'Düzce',
  Elazig: 'Elazığ',
  Eskisehir: 'Eskişehir',
  Gaziantep: 'Gaziantep',
  Gumushane: 'Gümüşhane',
  'Gümüshane': 'Gümüşhane',
  Hakkari: 'Hakkâri',
  Igdir: 'Iğdır',
  'Iğdir': 'Iğdır',
  Isparta: 'Isparta',
  Istanbul: 'İstanbul',
  Izmir: 'İzmir',
  'K. Maras': 'Kahramanmaraş',
  Kahramanmaras: 'Kahramanmaraş',
  Karabuk: 'Karabük',
  Kinkkale: 'Kırıkkale',
  Kirikkale: 'Kırıkkale',
  Kirklareli: 'Kırklareli',
  Kirsehir: 'Kırşehir',
  Kutahya: 'Kütahya',
  Mugla: 'Muğla',
  Mus: 'Muş',
  Nevsehir: 'Nevşehir',
  Nigde: 'Niğde',
  Sanliurfa: 'Şanlıurfa',
  Sirnak: 'Şırnak',
  Tekirdag: 'Tekirdağ',
  Usak: 'Uşak',
  Zinguldak: 'Zonguldak',
};

const TR_REGION_BY_PROVINCE: Record<string, string> = {
  İstanbul: 'Marmara', Edirne: 'Marmara', Kırklareli: 'Marmara', Tekirdağ: 'Marmara', Çanakkale: 'Marmara', Kocaeli: 'Marmara', Yalova: 'Marmara', Sakarya: 'Marmara', Bilecik: 'Marmara', Bursa: 'Marmara', Balıkesir: 'Marmara',
  İzmir: 'Ege', Manisa: 'Ege', Aydın: 'Ege', Denizli: 'Ege', Muğla: 'Ege', Afyonkarahisar: 'Ege', Kütahya: 'Ege', Uşak: 'Ege',
  Antalya: 'Akdeniz', Isparta: 'Akdeniz', Burdur: 'Akdeniz', Mersin: 'Akdeniz', Adana: 'Akdeniz', Hatay: 'Akdeniz', Osmaniye: 'Akdeniz', Kahramanmaraş: 'Akdeniz',
  Ankara: 'İç Anadolu', Konya: 'İç Anadolu', Eskişehir: 'İç Anadolu', Kayseri: 'İç Anadolu', Sivas: 'İç Anadolu', Kırıkkale: 'İç Anadolu', Aksaray: 'İç Anadolu', Karaman: 'İç Anadolu', Kırşehir: 'İç Anadolu', Niğde: 'İç Anadolu', Nevşehir: 'İç Anadolu', Yozgat: 'İç Anadolu', Çankırı: 'İç Anadolu',
  Trabzon: 'Karadeniz', Samsun: 'Karadeniz', Ordu: 'Karadeniz', Giresun: 'Karadeniz', Rize: 'Karadeniz', Artvin: 'Karadeniz', Sinop: 'Karadeniz', Kastamonu: 'Karadeniz', Çorum: 'Karadeniz', Amasya: 'Karadeniz', Tokat: 'Karadeniz', Zonguldak: 'Karadeniz', Bartın: 'Karadeniz', Karabük: 'Karadeniz', Bolu: 'Karadeniz', Düzce: 'Karadeniz', Gümüşhane: 'Karadeniz', Bayburt: 'Karadeniz',
  Erzurum: 'Doğu Anadolu', Erzincan: 'Doğu Anadolu', Kars: 'Doğu Anadolu', Ardahan: 'Doğu Anadolu', Ağrı: 'Doğu Anadolu', Iğdır: 'Doğu Anadolu', Van: 'Doğu Anadolu', Malatya: 'Doğu Anadolu', Elazığ: 'Doğu Anadolu', Bingöl: 'Doğu Anadolu', Tunceli: 'Doğu Anadolu', Muş: 'Doğu Anadolu', Bitlis: 'Doğu Anadolu', 'Hakkâri': 'Doğu Anadolu',
  Gaziantep: 'Güneydoğu Anadolu', Diyarbakır: 'Güneydoğu Anadolu', Şanlıurfa: 'Güneydoğu Anadolu', Batman: 'Güneydoğu Anadolu', Adıyaman: 'Güneydoğu Anadolu', Siirt: 'Güneydoğu Anadolu', Mardin: 'Güneydoğu Anadolu', Kilis: 'Güneydoğu Anadolu', Şırnak: 'Güneydoğu Anadolu',
};

const EURASIA_PHYSICAL_TR: Record<string, { tr: string; kind: 'mountain' | 'plateau' | 'steppe' | 'desert' | 'region' }> = {
  'ALTAY MOUNTAINS': { tr: 'Altay Dağları', kind: 'mountain' },
  'TIAN SHAN': { tr: 'Tanrı Dağları', kind: 'mountain' },
  'GREATER KHINGAN RANGE': { tr: 'Kingan Dağları', kind: 'mountain' },
  'URAL MOUNTAINS': { tr: 'Ural Dağları', kind: 'mountain' },
  'CAUCASUS MTS.': { tr: 'Kafkas Dağları', kind: 'mountain' },
  'PONTIC MOUNTAINS': { tr: 'Kuzey Anadolu Dağları', kind: 'mountain' },
  'ZAGROS MOUNTAINS': { tr: 'Zağros Dağları', kind: 'mountain' },
  HIMALAYAS: { tr: 'Himalaya Dağları', kind: 'mountain' },
  ALPS: { tr: 'Alp Dağları', kind: 'mountain' },
  PAMIRS: { tr: 'Pamir Platosu', kind: 'plateau' },
  'PLATEAU OF TIBET': { tr: 'Tibet Platosu', kind: 'plateau' },
  'MONGOLIAN PLATEAU': { tr: 'Moğolistan Platosu', kind: 'plateau' },
  'KAZAKH STEPPE': { tr: 'Kazak Bozkırı', kind: 'steppe' },
  'PONTIC STEPPE': { tr: 'Karadeniz Kuzeyi Bozkırları', kind: 'steppe' },
  'TURAN LOWLAND': { tr: 'Turan Havzası', kind: 'steppe' },
  'GOBI DESERT': { tr: 'Gobi Çölü', kind: 'desert' },
  'TAKLIMAKAN DESERT': { tr: 'Taklamakan Çölü', kind: 'desert' },
  'QIZILQUM DESERT': { tr: 'Kızılkum Çölü', kind: 'desert' },
  'GARAGUM DESERT': { tr: 'Karakum Çölü', kind: 'desert' },
  ANATOLIA: { tr: 'Anadolu', kind: 'region' },
  'ARABIAN PENINSULA': { tr: 'Arap Yarımadası', kind: 'region' },
};

const EURASIA_LAKES_TR: Record<string, string> = {
  'Caspian Sea': 'Hazar Denizi',
  'Aral Sea': 'Aral Gölü',
  'Lake Baikal': 'Baykal Gölü',
  'Lake Balkhash': 'Balkaş Gölü',
  'Issyk-Kul': 'Isık Göl',
  'Lake Van': 'Van Gölü',
  'Lake Urmia': 'Urmiye Gölü',
  'Dead Sea': 'Lut Gölü',
};

const EURASIA_RIVERS_TR: Record<string, string> = {
  'Syr Darya': 'Seyhun (Sırderya)',
  'Amu Darya': 'Ceyhun (Amuderya)',
  Volga: 'İdil (Volga)',
  Danube: 'Tuna Nehri',
  Dnieper: 'Dinyeper',
  Don: 'Don Nehri',
  Ural: 'Ural Nehri',
  Euphrates: 'Fırat Nehri',
  Tigris: 'Dicle Nehri',
  Nile: 'Nil Nehri',
  Indus: 'İndus Nehri',
  Ganges: 'Ganj Nehri',
  'Huang He': 'Sarı Irmak',
  'Chang Jiang': 'Gökırmak (Yangtze)',
  Selenga: 'Selenga / Orhun Havzası',
  Irtysh: 'İrtiş Nehri',
  Yenisey: 'Yenisey Nehri',
};

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log('[Natural Earth] 110m Dünya, 50m Avrasya ve 10m Türkiye veri setleri indiriliyor...');

  const [
    land110,
    countries110,
    lakes110,
    rivers110,
    land50,
    lakes50,
    lakesHistoric50,
    rivers50,
    regions50,
    countries10,
    provinces10,
    lakes10,
    rivers10,
  ] = await Promise.all([
    fetchGeoJson('ne_110m_land.geojson'),
    fetchGeoJson('ne_110m_admin_0_countries.geojson'),
    fetchGeoJson('ne_110m_lakes.geojson'),
    fetchGeoJson('ne_110m_rivers_lake_centerlines.geojson'),
    fetchGeoJson('ne_50m_land.geojson'),
    fetchGeoJson('ne_50m_lakes.geojson'),
    fetchGeoJson('ne_50m_lakes_historic.geojson'),
    fetchGeoJson('ne_50m_rivers_lake_centerlines.geojson'),
    fetchGeoJson('ne_50m_geography_regions_polys.geojson'),
    fetchGeoJson('ne_10m_admin_0_countries.geojson'),
    fetchGeoJson('ne_10m_admin_1_states_provinces.geojson'),
    fetchGeoJson('ne_10m_lakes.geojson'),
    fetchGeoJson('ne_10m_rivers_lake_centerlines.geojson'),
  ]);

  // ─── 1. WORLD 110M DATASET ─────────────────────────────────────────────────
  const worldBox: BBox = { minLon: -180, maxLon: 180, minLat: -62, maxLat: 84 };
  const worldLand = land110.features.flatMap((f) =>
    extractGeometryRings(f.geometry, worldBox, 1, 2, true)
  );
  const worldLakes = lakes110.features.flatMap((f) =>
    extractGeometryRings(f.geometry, worldBox, 1, 2, true)
  );
  const worldRivers = rivers110.features.flatMap((f) =>
    extractGeometryRings(f.geometry, worldBox, 1, 2, false)
  );

  const worldCountries = countries110.features
    .map((f) => {
      const p = f.properties || {};
      const isoA3 = String(p.ISO_A3_EH || p.ISO_A3 || p.ADM0_ISO || '');
      const nameEn = String(p.NAME_EN || p.NAME || '');
      const nameTr = String(p.NAME_TR || nameEn);
      const continent = String(p.CONTINENT || '');
      const popEst = Number(p.POP_EST || 0);
      const rings = extractGeometryRings(f.geometry, worldBox, 1, 2, true);
      if (rings.length === 0 || continent === 'Antarctica') return null;
      const areaSqKm = approximateAreaSqKm(rings);
      const density = Number((popEst / Math.max(1, areaSqKm)).toFixed(1));
      const centroid = computeRingCentroid(rings);
      return {
        isoA3,
        nameTr,
        nameEn,
        continent,
        popEst,
        densityPerSqKm: density,
        centroid,
        rings,
      };
    })
    .filter(Boolean);

  const worldFile = `// Auto-generated from Natural Earth 110m (Public Domain / CC0)
// Source: https://www.naturalearthdata.com/ (ne_110m_land, ne_110m_admin_0_countries, ne_110m_lakes, ne_110m_rivers_lake_centerlines)
// License: Public Domain (CC0 1.0 Universal)

export interface WorldCountryFeature {
  isoA3: string;
  nameTr: string;
  nameEn: string;
  continent: string;
  popEst: number;
  densityPerSqKm: number;
  centroid: [number, number];
  rings: [number, number][][];
}

export const WORLD_110M_LAND_RINGS: [number, number][][] = ${JSON.stringify(worldLand)};
export const WORLD_110M_LAKE_RINGS: [number, number][][] = ${JSON.stringify(worldLakes)};
export const WORLD_110M_RIVER_LINES: [number, number][][] = ${JSON.stringify(worldRivers)};
export const WORLD_110M_COUNTRIES: WorldCountryFeature[] = ${JSON.stringify(worldCountries)};
`;
  fs.writeFileSync(path.join(OUT_DIR, 'worldGeoDataset.ts'), worldFile, 'utf8');

  // ─── 2. EURASIA 50M PHYSICAL DATASET (-12°W..142°E, 12°N..66°N) ────────────
  const eurasiaBox: BBox = { minLon: -12, maxLon: 142, minLat: 12, maxLat: 66 };
  const eurasiaLand = land50.features.flatMap((f) =>
    extractGeometryRings(f.geometry, eurasiaBox, 3, 2, true)
  );
  const combinedEurasiaLakeFeatures = [
    ...lakes50.features.filter((f) => {
      const n = String(f.properties?.name || f.properties?.NAME || '');
      // Tarihî/fiziki Avrasya atlasında 1960 sonrası kuruyan parçalı Aral yerine ne_50m_lakes_historic tam Aral Gölü kullanılır
      return n !== 'North Aral Sea' && n !== 'South Aral Sea';
    }),
    ...lakesHistoric50.features.filter(
      (f) => String(f.properties?.name || f.properties?.NAME || '') === 'Aral Sea'
    ),
  ];

  const eurasiaLakes = combinedEurasiaLakeFeatures.flatMap((f) =>
    extractGeometryRings(f.geometry, eurasiaBox, 2, 2, true)
  );
  const eurasiaRivers = rivers50.features.flatMap((f) =>
    extractGeometryRings(f.geometry, eurasiaBox, 3, 2, false)
  );

  const eurasiaNamedLakes = combinedEurasiaLakeFeatures
    .map((f) => {
      const nameEn = String(f.properties?.name || f.properties?.NAME || '');
      const nameTr = EURASIA_LAKES_TR[nameEn];
      if (!nameTr) return null;
      const rings = extractGeometryRings(f.geometry, eurasiaBox, 1, 2, true);
      if (rings.length === 0) return null;
      return {
        nameEn,
        nameTr,
        centroid: computeRingCentroid(rings),
        rings,
      };
    })
    .filter(Boolean) as {
    nameEn: string;
    nameTr: string;
    centroid: [number, number];
    rings: CoordRing[];
  }[];

  // Natural Earth'te Hazar Denizi (Caspian Sea) ne_50m_lakes yerine ne_50m_land iç halkası (interior hole) olarak yer alır.
  // Hem landPath evenodd boşluğu olarak hem de adlandırılmış iç deniz/göl katmanı olarak çıkarıyoruz.
  const caspianBox: BBox = { minLon: 46.2, maxLon: 54.8, minLat: 36.2, maxLat: 47.4 };
  const caspianHoleRings: CoordRing[] = [];
  for (const f of land50.features) {
    const geom = f.geometry;
    if (!geom) continue;
    const polys =
      geom.type === 'Polygon'
        ? [geom.coordinates as number[][][]]
        : geom.type === 'MultiPolygon'
          ? (geom.coordinates as number[][][][])
          : [];
    for (const poly of polys) {
      for (let idx = 1; idx < poly.length; idx++) {
        const hole = poly[idx];
        if (hole && hole.length >= 20 && ringIntersectsBBox(hole, caspianBox)) {
          const [cLon, cLat] = computeRingCentroid([
            hole.map((pt) => [pt[0], pt[1]] as [number, number]),
          ]);
          if (cLon >= 47 && cLon <= 54 && cLat >= 37 && cLat <= 46.5) {
            const simplified = simplifyRing(hole, 2, 2, true);
            if (simplified.length >= 4) caspianHoleRings.push(simplified);
          }
        }
      }
    }
  }
  if (
    caspianHoleRings.length > 0 &&
    !eurasiaNamedLakes.some((l) => l.nameTr === 'Hazar Denizi')
  ) {
    eurasiaLakes.push(...caspianHoleRings);
    eurasiaNamedLakes.unshift({
      nameEn: 'Caspian Sea',
      nameTr: 'Hazar Denizi',
      centroid: computeRingCentroid(caspianHoleRings),
      rings: caspianHoleRings,
    });
  }

  const eurasiaNamedRivers = rivers50.features
    .map((f) => {
      const nameEn = String(f.properties?.name || f.properties?.NAME || '');
      const nameTr = EURASIA_RIVERS_TR[nameEn];
      if (!nameTr) return null;
      const lines = extractGeometryRings(f.geometry, eurasiaBox, 2, 2, false);
      if (lines.length === 0) return null;
      return {
        nameEn,
        nameTr,
        lines,
      };
    })
    .filter(Boolean);

  const eurasiaPhysicalRegions = regions50.features
    .map((f) => {
      const rawName = String(f.properties?.name || f.properties?.NAME || '');
      const meta = EURASIA_PHYSICAL_TR[rawName];
      if (!meta) return null;
      const rings = extractGeometryRings(f.geometry, eurasiaBox, 3, 2, true);
      if (rings.length === 0) return null;
      return {
        id: rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        nameEn: rawName,
        nameTr: meta.tr,
        kind: meta.kind,
        centroid: computeRingCentroid(rings),
        rings,
      };
    })
    .filter(Boolean);

  const eurasiaFile = `// Auto-generated from Natural Earth 50m Physical Vectors (Public Domain / CC0)
// Source: https://www.naturalearthdata.com/ (ne_50m_land, ne_50m_lakes, ne_50m_rivers_lake_centerlines, ne_50m_geography_regions_polys)
// Coverage: Europe, Anatolia, Middle East, North Africa, Central Asia, East Asia (-12°W..142°E, 12°N..66°N)
// NOTE: Strictly physical geography only — contains ZERO modern political borders so historical maps never confuse modern & historical boundaries.

export interface EurasiaNamedLake {
  nameEn: string;
  nameTr: string;
  centroid: [number, number];
  rings: [number, number][][];
}

export interface EurasiaNamedRiver {
  nameEn: string;
  nameTr: string;
  lines: [number, number][][];
}

export interface EurasiaPhysicalRegion {
  id: string;
  nameEn: string;
  nameTr: string;
  kind: 'mountain' | 'plateau' | 'steppe' | 'desert' | 'region';
  centroid: [number, number];
  rings: [number, number][][];
}

export const EURASIA_50M_LAND_RINGS: [number, number][][] = ${JSON.stringify(eurasiaLand)};
export const EURASIA_50M_LAKE_RINGS: [number, number][][] = ${JSON.stringify(eurasiaLakes)};
export const EURASIA_50M_RIVER_LINES: [number, number][][] = ${JSON.stringify(eurasiaRivers)};
export const EURASIA_50M_NAMED_LAKES: EurasiaNamedLake[] = ${JSON.stringify(eurasiaNamedLakes)};
export const EURASIA_50M_NAMED_RIVERS: EurasiaNamedRiver[] = ${JSON.stringify(eurasiaNamedRivers)};
export const EURASIA_50M_PHYSICAL_REGIONS: EurasiaPhysicalRegion[] = ${JSON.stringify(eurasiaPhysicalRegions)};
`;
  fs.writeFileSync(path.join(OUT_DIR, 'eurasiaPhysicalDataset.ts'), eurasiaFile, 'utf8');

  // ─── 3. TURKEY 10M DATASET (24.5°E..46.0°E, 34.5°N..43.2°N) ────────────────
  const turkeyBox: BBox = { minLon: 24.5, maxLon: 46.0, minLat: 34.5, maxLat: 43.2 };

  const neighborCountries = countries10.features
    .map((f) => {
      const p = f.properties || {};
      const isoA3 = String(p.ISO_A3_EH || p.ISO_A3 || p.ADM0_A3 || '');
      const nameTr = String(p.NAME_TR || p.NAME || '');
      const rings = extractGeometryRings(f.geometry, turkeyBox, 5, 3, true);
      if (rings.length === 0) return null;
      return {
        isoA3,
        nameTr,
        isTurkey: isoA3 === 'TUR',
        rings,
      };
    })
    .filter(Boolean);

  const turkeyLakes = lakes10.features
    .map((f) => {
      const rings = extractGeometryRings(f.geometry, turkeyBox, 3, 3, true);
      if (rings.length === 0) return null;
      const rawName = String(f.properties?.name || f.properties?.NAME || '');
      return {
        name: rawName,
        rings,
      };
    })
    .filter(Boolean);

  const turkeyRivers = rivers10.features
    .map((f) => {
      const lines = extractGeometryRings(f.geometry, turkeyBox, 4, 3, false);
      if (lines.length === 0) return null;
      const rawName = String(f.properties?.name || f.properties?.NAME || '');
      return {
        name: rawName,
        lines,
      };
    })
    .filter(Boolean);

  const turkeyProvinces = provinces10.features
    .filter((f) => (f.properties?.iso_a2 || f.properties?.ISO_A2) === 'TR')
    .map((f) => {
      const p = f.properties || {};
      const rawName = String(p.name || p.NAME || '').trim();
      const fixedName = TR_PROVINCE_NAME_FIX[rawName] || rawName;
      const region = TR_REGION_BY_PROVINCE[fixedName] || 'Anadolu';
      const rings = extractGeometryRings(f.geometry, null, 3, 3, true);
      const lon = Number(Number(p.longitude || computeRingCentroid(rings)[0]).toFixed(3));
      const lat = Number(Number(p.latitude || computeRingCentroid(rings)[1]).toFixed(3));
      return {
        name: fixedName,
        region,
        centroid: [lon, lat] as [number, number],
        rings,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'tr'));

  const turkeyFile = `// Auto-generated from Natural Earth 10m High-Resolution Vectors (Public Domain / CC0)
// Source: https://www.naturalearthdata.com/ (ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces, ne_10m_lakes, ne_10m_rivers_lake_centerlines)
// Coverage: Türkiye (81 Provinces + 7 Geographical Regions) & Surrounding Seas/Neighbors (24.5°E..46.0°E, 34.5°N..43.2°N)

export interface TurkeyCountryNeighbor {
  isoA3: string;
  nameTr: string;
  isTurkey: boolean;
  rings: [number, number][][];
}

export interface TurkeyProvinceFeature {
  name: string;
  region: string;
  centroid: [number, number];
  rings: [number, number][][];
}

export const TURKEY_10M_COUNTRIES: TurkeyCountryNeighbor[] = ${JSON.stringify(neighborCountries)};
export const TURKEY_10M_PROVINCES: TurkeyProvinceFeature[] = ${JSON.stringify(turkeyProvinces)};
export const TURKEY_10M_LAKES: { name: string; rings: [number, number][][] }[] = ${JSON.stringify(turkeyLakes)};
export const TURKEY_10M_RIVERS: { name: string; lines: [number, number][][] }[] = ${JSON.stringify(turkeyRivers)};
`;
  fs.writeFileSync(path.join(OUT_DIR, 'turkeyGeoDataset.ts'), turkeyFile, 'utf8');

  console.log('[Natural Earth] Başarıyla üretildi:');
  console.log(
    `  - worldGeoDataset.ts: land=${worldLand.length}, countries=${worldCountries.length}, lakes=${worldLakes.length}, rivers=${worldRivers.length}`
  );
  console.log(
    `  - eurasiaPhysicalDataset.ts: land=${eurasiaLand.length}, namedLakes=${eurasiaNamedLakes.length}, namedRivers=${eurasiaNamedRivers.length}, physicalRegions=${eurasiaPhysicalRegions.length}`
  );
  console.log(
    `  - turkeyGeoDataset.ts: countries=${neighborCountries.length}, provinces=${turkeyProvinces.length}, lakes=${turkeyLakes.length}, rivers=${turkeyRivers.length}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
