import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson';

// Projection bounds covering Anatolia -> Caspian -> Central Asia -> Mongolia -> Manchuria/Khingan
export const MAP_BOUNDS = {
  minLon: 24,
  maxLon: 138,
  minLat: 20,
  maxLat: 64,
  width: 1920,
  height: 1080,
};

function project(lon: number, lat: number): [number, number] {
  const x = ((lon - MAP_BOUNDS.minLon) / (MAP_BOUNDS.maxLon - MAP_BOUNDS.minLon)) * MAP_BOUNDS.width;
  // Mild cosine-adjusted vertical spacing for realistic mid-latitude proportions
  const toMerc = (deg: number) => Math.log(Math.tan(Math.PI / 4 + (deg * Math.PI) / 360));
  const yMin = toMerc(MAP_BOUNDS.minLat);
  const yMax = toMerc(MAP_BOUNDS.maxLat);
  const yNorm = (yMax - toMerc(lat)) / (yMax - yMin);
  const y = yNorm * MAP_BOUNDS.height;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function ringInViewport(ring: number[][]): boolean {
  for (const [lon, lat] of ring) {
    if (
      lon >= MAP_BOUNDS.minLon - 8 &&
      lon <= MAP_BOUNDS.maxLon + 8 &&
      lat >= MAP_BOUNDS.minLat - 8 &&
      lat <= MAP_BOUNDS.maxLat + 8
    ) {
      return true;
    }
  }
  return false;
}

function ringToSvgPath(ring: number[][], close: boolean, step = 1): string {
  const pts: string[] = [];
  for (let i = 0; i < ring.length; i += step) {
    const [lon, lat] = ring[i];
    const [x, y] = project(lon, lat);
    pts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
  }
  if (close) pts.push('Z');
  return pts.join(' ');
}

interface GeoFeature {
  properties?: Record<string, unknown>;
  geometry?: {
    type: string;
    coordinates: unknown;
  };
}

function extractPaths(geojson: { features: GeoFeature[] }, close: boolean, step = 1): string[] {
  const paths: string[] = [];
  for (const f of geojson.features || []) {
    const geom = f.geometry;
    if (!geom) continue;
    if (geom.type === 'Polygon') {
      const rings = geom.coordinates as number[][][];
      if (rings[0] && ringInViewport(rings[0])) {
        const subPaths = rings.map((r) => ringToSvgPath(r, close, step)).join(' ');
        paths.push(subPaths);
      }
    } else if (geom.type === 'MultiPolygon') {
      const polys = geom.coordinates as number[][][][];
      for (const poly of polys) {
        if (poly[0] && ringInViewport(poly[0])) {
          const subPaths = poly.map((r) => ringToSvgPath(r, close, step)).join(' ');
          paths.push(subPaths);
        }
      }
    } else if (geom.type === 'LineString') {
      const line = geom.coordinates as number[][];
      if (ringInViewport(line)) {
        paths.push(ringToSvgPath(line, false, step));
      }
    } else if (geom.type === 'MultiLineString') {
      const lines = geom.coordinates as number[][][];
      for (const line of lines) {
        if (ringInViewport(line)) {
          paths.push(ringToSvgPath(line, false, step));
        }
      }
    }
  }
  return paths;
}

async function fetchJson(file: string) {
  const res = await fetch(`${BASE}/${file}`);
  if (!res.ok) throw new Error(`Failed to fetch ${file}: ${res.status}`);
  return res.json();
}

async function main() {
  console.log('[Cartography] Natural Earth 50m Public Domain verileri indiriliyor...');
  const [land50, lakes50, rivers50] = await Promise.all([
    fetchJson('ne_50m_land.geojson'),
    fetchJson('ne_50m_lakes.geojson'),
    fetchJson('ne_50m_rivers_lake_centerlines.geojson'),
  ]);

  const landPaths = extractPaths(land50, true, 2);
  const lakePaths = extractPaths(lakes50, true, 1);
  const riverPaths = extractPaths(rivers50, false, 2);

  // Extract major named lakes specifically for crisp labeling & highlighting
  const majorLakes: { name: string; d: string }[] = [];
  const wantedLakes = new Set(['Caspian Sea', 'Aral Sea', 'Lake Baikal', 'Lake Balkhash', 'Issyk-Kul']);
  for (const f of (lakes50.features || []) as GeoFeature[]) {
    const name = String(f.properties?.name || '');
    if (!wantedLakes.has(name) || !f.geometry) continue;
    const coords =
      f.geometry.type === 'Polygon'
        ? [(f.geometry.coordinates as number[][][])[0]]
        : f.geometry.type === 'MultiPolygon'
          ? (f.geometry.coordinates as number[][][][]).map((p) => p[0])
          : [];
    for (const ring of coords) {
      if (ring && ringInViewport(ring)) {
        majorLakes.push({ name, d: ringToSvgPath(ring, true, 1) });
      }
    }
  }

  const outPath = path.resolve(process.cwd(), 'app', 'studio', 'data', 'eurasiaGeoData.ts');
  const content = `// Auto-generated from Natural Earth 50m (Public Domain / CC0)
// Source: https://www.naturalearthdata.com/ (ne_50m_land, ne_50m_lakes, ne_50m_rivers_lake_centerlines)
// Viewport: lon 24°E–138°E, lat 20°N–64°N (1920×1080 Mercator projection)

export const EURASIA_MAP_BOUNDS = ${JSON.stringify(MAP_BOUNDS)} as const;

export function projectLonLat(lon: number, lat: number): [number, number] {
  const x = ((lon - ${MAP_BOUNDS.minLon}) / (${MAP_BOUNDS.maxLon - MAP_BOUNDS.minLon})) * ${MAP_BOUNDS.width};
  const toMerc = (deg: number) => Math.log(Math.tan(Math.PI / 4 + (deg * Math.PI) / 360));
  const yMin = toMerc(${MAP_BOUNDS.minLat});
  const yMax = toMerc(${MAP_BOUNDS.maxLat});
  const y = ((yMax - toMerc(lat)) / (yMax - yMin)) * ${MAP_BOUNDS.height};
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

export const EURASIA_LAND_PATHS: string[] = ${JSON.stringify(landPaths)};

export const EURASIA_LAKE_PATHS: string[] = ${JSON.stringify(lakePaths)};

export const EURASIA_MAJOR_LAKES: { name: string; d: string }[] = ${JSON.stringify(majorLakes)};

export const EURASIA_RIVER_PATHS: string[] = ${JSON.stringify(riverPaths)};
`;

  fs.writeFileSync(outPath, content, 'utf8');
  console.log(
    `[Cartography] Kaydedildi: ${outPath} (land=${landPaths.length}, lakes=${lakePaths.length}, majorLakes=${majorLakes.length}, rivers=${riverPaths.length})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
