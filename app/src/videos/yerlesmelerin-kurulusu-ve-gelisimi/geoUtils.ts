import {
  TURKEY_10M_COUNTRIES,
  TURKEY_10M_LAKES,
  TURKEY_10M_PROVINCES,
  TURKEY_10M_RIVERS,
} from '@/app/studio/data/geo/turkeyGeoDataset';
import {
  WORLD_110M_LAND_RINGS,
  WORLD_110M_RIVER_LINES,
} from '@/app/studio/data/geo/worldGeoDataset';

export interface GeoBounds {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export const TURKEY_BOUNDS: GeoBounds = {
  minLon: 25.0,
  maxLon: 45.2,
  minLat: 35.4,
  maxLat: 42.6,
};

export const WORLD_BOUNDS: GeoBounds = {
  minLon: -175,
  maxLon: 175,
  minLat: -58,
  maxLat: 78,
};

export function createGeoProjector(
  bounds: GeoBounds,
  width: number,
  height: number,
  padding = 0,
) {
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const lonSpan = bounds.maxLon - bounds.minLon;
  const latSpan = bounds.maxLat - bounds.minLat;

  return {
    project([lon, lat]: [number, number]): [number, number] {
      const x = padding + ((lon - bounds.minLon) / lonSpan) * innerW;
      const y = padding + ((bounds.maxLat - lat) / latSpan) * innerH;
      return [x, y];
    },
    latToY(lat: number): number {
      return padding + ((bounds.maxLat - lat) / latSpan) * innerH;
    },
    lonToX(lon: number): number {
      return padding + ((lon - bounds.minLon) / lonSpan) * innerW;
    },
  };
}

export function ringsToSvgPath(
  rings: [number, number][][],
  project: (pt: [number, number]) => [number, number],
  closed = true,
): string {
  const parts: string[] = [];
  for (const ring of rings) {
    if (!ring.length) continue;
    let d = '';
    for (let i = 0; i < ring.length; i++) {
      const [x, y] = project(ring[i]);
      d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`;
    }
    parts.push(closed ? `${d}Z` : d);
  }
  return parts.join(' ');
}

export function buildTurkeyMapPaths(width: number, height: number, padding = 18) {
  const proj = createGeoProjector(TURKEY_BOUNDS, width, height, padding);
  const neighbors = TURKEY_10M_COUNTRIES.filter((c) => !c.isTurkey).map((c) => ({
    isoA3: c.isoA3,
    d: ringsToSvgPath(c.rings, proj.project, true),
  }));
  const provinces = TURKEY_10M_PROVINCES.map((p) => {
    const [cx, cy] = proj.project(p.centroid);
    return {
      name: p.name,
      region: p.region,
      lon: p.centroid[0],
      lat: p.centroid[1],
      cx,
      cy,
      d: ringsToSvgPath(p.rings, proj.project, true),
    };
  });
  const lakes = TURKEY_10M_LAKES.map((l) => ({
    name: l.name,
    d: ringsToSvgPath(l.rings, proj.project, true),
  }));
  const rivers = TURKEY_10M_RIVERS.map((r) => ({
    name: r.name,
    d: ringsToSvgPath(r.lines, proj.project, false),
  }));

  return { proj, neighbors, provinces, lakes, rivers };
}

export function buildWorldMapPaths(width: number, height: number, padding = 10) {
  const proj = createGeoProjector(WORLD_BOUNDS, width, height, padding);
  const landD = ringsToSvgPath(WORLD_110M_LAND_RINGS, proj.project, true);
  const riversD = ringsToSvgPath(WORLD_110M_RIVER_LINES, proj.project, false);
  return { proj, landD, riversD };
}

/** Yaklaşık batı-doğu ve kıyı-iç kesim yerleşme yoğunluğu katsayısı (0.18 - 1.0) */
export function getTurkeyDensityScore(lon: number, lat: number): number {
  const coastalBonus =
    lat > 40.3 || lat < 37.3 || lon < 28.4 ? 0.32 : lon < 30.2 ? 0.14 : 0.0;
  const westFactor = Math.max(0, Math.min(1, 1 - (lon - 26.2) / 17.5));
  const raw = 0.22 + westFactor * 0.48 + coastalBonus;
  return Math.max(0.18, Math.min(1.0, raw));
}
