import { lerpPoint, Point2D } from '../../utils/physicsMath';
import { computePolylineMetrics, pointsToSvgPathD, samplePolylineAtProgress } from './svgGeometryMath';

/**
 * Herhangi bir kapalı çokgeni eşit aralıklı `vertexCount` köşeye yeniden örnekler.
 * Böylece üçgen (3 köşe), kare (4 köşe), daire (N köşe) veya iki farklı tarihî sınır poligonu
 * birbirine bozulmadan akıcı biçimde dönüşebilir (morph).
 */
export function resampleClosedPolygon(points: Point2D[], vertexCount = 48): Point2D[] {
  if (points.length === 0) return [];
  const safeCount = Math.max(6, Math.min(128, vertexCount));
  if (points.length === 1) {
    return Array.from({ length: safeCount }, () => ({ ...points[0] }));
  }

  const closedLoop = [...points, points[0]];
  const metrics = computePolylineMetrics(closedLoop);
  const resampled: Point2D[] = [];

  for (let i = 0; i < safeCount; i++) {
    const t = i / safeCount;
    resampled.push(samplePolylineAtProgress(metrics, t).point);
  }
  return resampled;
}

/**
 * İki çokgen arasında `t` (0..1) anındaki ara dönüşüm (morph) çokgenini hesaplar.
 */
export function interpolatePolygons(
  fromPolygon: Point2D[],
  toPolygon: Point2D[],
  t: number,
  vertexCount = 48
): Point2D[] {
  const clamped = Math.max(0, Math.min(1, t));
  const polyA = resampleClosedPolygon(fromPolygon, vertexCount);
  const polyB = resampleClosedPolygon(toPolygon, vertexCount);
  if (polyA.length === 0) return polyB;
  if (polyB.length === 0) return polyA;

  return polyA.map((ptA, idx) => lerpPoint(ptA, polyB[idx], clamped));
}

export function morphPolygonsToPathD(
  fromPolygon: Point2D[],
  toPolygon: Point2D[],
  t: number,
  vertexCount = 48
): string {
  const pts = interpolatePolygons(fromPolygon, toPolygon, t, vertexCount);
  return pointsToSvgPathD(pts, true);
}

export function createRegularPolygon(
  center: Point2D,
  radius: number,
  sides: number,
  rotationDeg = -90
): Point2D[] {
  const n = Math.max(3, Math.floor(sides));
  const rotRad = (rotationDeg * Math.PI) / 180;
  return Array.from({ length: n }, (_, i) => {
    const angle = rotRad + (i * 2 * Math.PI) / n;
    return {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius,
    };
  });
}

export function createRectanglePolygon(
  center: Point2D,
  width: number,
  height: number
): Point2D[] {
  const hw = width / 2;
  const hh = height / 2;
  return [
    { x: center.x - hw, y: center.y - hh },
    { x: center.x + hw, y: center.y - hh },
    { x: center.x + hw, y: center.y + hh },
    { x: center.x - hw, y: center.y + hh },
  ];
}

export function createCirclePolygon(
  center: Point2D,
  radius: number,
  segments = 48
): Point2D[] {
  return createRegularPolygon(center, radius, Math.max(16, segments), -90);
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

export function interpolateHexColor(fromHex: string, toHex: string, t: number): string {
  const a = parseHexRgb(fromHex);
  const b = parseHexRgb(toHex);
  if (!a || !b) return t < 0.5 ? fromHex : toHex;
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
