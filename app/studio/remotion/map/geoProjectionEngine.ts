import { GeoDatasetReference } from '../../types/sceneLibraryModels';
import { Point2D } from '../../utils/physicsMath';

export interface GeoViewportBounds {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export interface GeoViewportProjector {
  projection: GeoDatasetReference['projection'];
  width: number;
  height: number;
  effectiveBounds: GeoViewportBounds;
  project: (lon: number, lat: number) => [number, number];
  projectPoint: (lon: number, lat: number) => Point2D;
  ringToPathD: (ring: [number, number][], closed?: boolean) => string;
  ringsToPathD: (rings: [number, number][][], closed?: boolean) => string;
  buildGraticule: (lonStepDeg: number, latStepDeg: number) => {
    meridians: { lon: number; x: number; label: string }[];
    parallels: { lat: number; y: number; label: string }[];
  };
}

function clampLat(lat: number): number {
  return Math.max(-82, Math.min(82, lat));
}

function toMercatorY(latDeg: number): number {
  const rad = (clampLat(latDeg) * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

function fromMercatorY(mercY: number): number {
  const rad = 2 * Math.atan(Math.exp(mercY)) - Math.PI / 2;
  return (rad * 180) / Math.PI;
}

/**
 * Oran koruyucu (aspect-preserving, sıfır esneme/bozulma) coğrafi projeksiyon motoru.
 *
 * - `'mercator'`: Açı ve yön koruyucu (konformal) Mercator; Avrasya, Orta Asya, Akdeniz ve yakın bölge haritalarında
 *   doğu-batı ve kuzey-güney ölçeğini `1920×1080` tuvalde hiçbir ezilme/uzama olmadan korur.
 * - `'anatolia-conic'`: Orta enlem (`cos(φ₀)`) düzeltmeli Türkiye ve yakın çevresi projeksiyonu (`39°K` merkezli).
 * - `'equirectangular'`: Küresel dünya haritalarında kutup şişmesini önleyen dengeli (`cos(28°)`) dünya projeksiyonu.
 */
export function createGeoViewportProjector(
  bounds: GeoViewportBounds,
  projection: GeoDatasetReference['projection'] = 'mercator',
  width = 1920,
  height = 1080
): GeoViewportProjector {
  const minLon = Math.min(bounds.minLon, bounds.maxLon - 0.5);
  const maxLon = Math.max(bounds.maxLon, minLon + 0.5);
  const minLat = clampLat(Math.min(bounds.minLat, bounds.maxLat - 0.5));
  const maxLat = clampLat(Math.max(bounds.maxLat, minLat + 0.5));

  if (projection === 'mercator') {
    const xMinRaw = (minLon * Math.PI) / 180;
    const xMaxRaw = (maxLon * Math.PI) / 180;
    const yMinRaw = toMercatorY(minLat);
    const yMaxRaw = toMercatorY(maxLat);

    const spanX = Math.max(0.001, xMaxRaw - xMinRaw);
    const spanY = Math.max(0.001, yMaxRaw - yMinRaw);

    // Tek tip ölçek kullanarak haritanın dikey veya yatay sündürülmesini önle
    const scale = Math.min(width / spanX, height / spanY);
    const centerXRaw = (xMinRaw + xMaxRaw) / 2;
    const centerYRaw = (yMinRaw + yMaxRaw) / 2;

    const effHalfSpanX = width / (2 * scale);
    const effHalfSpanY = height / (2 * scale);

    const effBounds: GeoViewportBounds = {
      minLon: Number((((centerXRaw - effHalfSpanX) * 180) / Math.PI).toFixed(2)),
      maxLon: Number((((centerXRaw + effHalfSpanX) * 180) / Math.PI).toFixed(2)),
      minLat: Number(fromMercatorY(centerYRaw - effHalfSpanY).toFixed(2)),
      maxLat: Number(fromMercatorY(centerYRaw + effHalfSpanY).toFixed(2)),
    };

    const project = (lon: number, lat: number): [number, number] => {
      const rx = (lon * Math.PI) / 180;
      const ry = toMercatorY(lat);
      const px = width / 2 + (rx - centerXRaw) * scale;
      const py = height / 2 - (ry - centerYRaw) * scale;
      return [Number(px.toFixed(1)), Number(py.toFixed(1))];
    };

    return finalizeProjector(projection, width, height, effBounds, project);
  }

  // 'anatolia-conic' (cos(midLat)) veya 'equirectangular' (cos(28°))
  const midLatDeg = projection === 'anatolia-conic' ? (minLat + maxLat) / 2 : 28;
  const cosFactor = Math.max(0.35, Math.cos((midLatDeg * Math.PI) / 180));

  const spanLonScaled = (maxLon - minLon) * cosFactor;
  const spanLat = maxLat - minLat;
  const scale = Math.min(width / spanLonScaled, height / spanLat);

  const centerLon = (minLon + maxLon) / 2;
  const centerLat = (minLat + maxLat) / 2;

  const effHalfLon = width / (2 * scale * cosFactor);
  const effHalfLat = height / (2 * scale);

  const effBounds: GeoViewportBounds = {
    minLon: Number(Math.max(-180, centerLon - effHalfLon).toFixed(2)),
    maxLon: Number(Math.min(180, centerLon + effHalfLon).toFixed(2)),
    minLat: Number(Math.max(-85, centerLat - effHalfLat).toFixed(2)),
    maxLat: Number(Math.min(85, centerLat + effHalfLat).toFixed(2)),
  };

  const project = (lon: number, lat: number): [number, number] => {
    const px = width / 2 + (lon - centerLon) * cosFactor * scale;
    const py = height / 2 - (lat - centerLat) * scale;
    return [Number(px.toFixed(1)), Number(py.toFixed(1))];
  };

  return finalizeProjector(projection, width, height, effBounds, project);
}

function finalizeProjector(
  projection: GeoDatasetReference['projection'],
  width: number,
  height: number,
  effectiveBounds: GeoViewportBounds,
  project: (lon: number, lat: number) => [number, number]
): GeoViewportProjector {
  const projectPoint = (lon: number, lat: number): Point2D => {
    const [x, y] = project(lon, lat);
    return { x, y };
  };

  const ringToPathD = (ring: [number, number][], closed = false): string => {
    if (!ring || ring.length < (closed ? 3 : 2)) return '';
    const parts: string[] = [];
    for (let i = 0; i < ring.length; i++) {
      const [x, y] = project(ring[i][0], ring[i][1]);
      parts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
    }
    if (closed) parts.push('Z');
    return parts.join(' ');
  };

  const ringsToPathD = (rings: [number, number][][], closed = false): string => {
    const segments: string[] = [];
    for (const r of rings) {
      const d = ringToPathD(r, closed);
      if (d) segments.push(d);
    }
    return segments.join(' ');
  };

  const buildGraticule = (lonStepDeg: number, latStepDeg: number) => {
    const meridians: { lon: number; x: number; label: string }[] = [];
    const parallels: { lat: number; y: number; label: string }[] = [];

    const startLon = Math.ceil(effectiveBounds.minLon / lonStepDeg) * lonStepDeg;
    for (let lon = startLon; lon <= effectiveBounds.maxLon; lon += lonStepDeg) {
      if (lon < -180 || lon > 180) continue;
      const [x] = project(lon, 0);
      if (x >= 32 && x <= width - 32) {
        const suffix = lon > 0 ? 'D' : lon < 0 ? 'B' : '';
        meridians.push({ lon, x, label: `${Math.abs(lon)}°${suffix}` });
      }
    }

    const startLat = Math.ceil(effectiveBounds.minLat / latStepDeg) * latStepDeg;
    for (let lat = startLat; lat <= effectiveBounds.maxLat; lat += latStepDeg) {
      if (lat < -80 || lat > 80) continue;
      const [, y] = project(0, lat);
      if (y >= 40 && y <= height - 40) {
        const suffix = lat > 0 ? 'K' : lat < 0 ? 'G' : 'Ekvator';
        parallels.push({
          lat,
          y,
          label: lat === 0 ? '0° Ekvator' : `${Math.abs(lat)}°${suffix}`,
        });
      }
    }

    return { meridians, parallels };
  };

  return {
    projection,
    width,
    height,
    effectiveBounds,
    project,
    projectPoint,
    ringToPathD,
    ringsToPathD,
    buildGraticule,
  };
}
