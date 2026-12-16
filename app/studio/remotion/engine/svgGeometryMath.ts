import { lerpPoint, Point2D, vectorAngleDeg } from '../../utils/physicsMath';

export interface PolylineMetrics {
  points: Point2D[];
  segmentLengths: number[];
  cumulativeLengths: number[];
  totalLength: number;
}

/**
 * İki nokta arasında dik yay yüksekliği (`arcHeight`) kullanarak pürüzsüz kuadratik eğri örnekleri üretir.
 * Matematikte denklem terimlerinin eşitliğin diğer tarafına sıçraması veya harita göç okları için kullanılır.
 */
export function buildArcPolyline(
  from: Point2D,
  to: Point2D,
  arcHeight = 0,
  segments = 24
): Point2D[] {
  if (Math.abs(arcHeight) < 0.5) {
    return [from, to];
  }
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  // Normal vektörü
  const nx = -dy / len;
  const ny = dx / len;
  const ctrl: Point2D = {
    x: midX + nx * arcHeight,
    y: midY + ny * arcHeight,
  };

  const count = Math.max(4, segments);
  const pts: Point2D[] = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const inv = 1 - t;
    pts.push({
      x: inv * inv * from.x + 2 * inv * t * ctrl.x + t * t * to.x,
      y: inv * inv * from.y + 2 * inv * t * ctrl.y + t * t * to.y,
    });
  }
  return pts;
}

/**
 * Çoklu kontrol noktalarından (ör. Orta Asya göç güzergâhları veya hava akımları)
 * mobil dostu, az düğümlü Catmull-Rom yumuşatılmış polyline üretir.
 */
export function buildSmoothRoutePolyline(
  waypoints: Point2D[],
  subdivisionsPerSegment = 10
): Point2D[] {
  if (waypoints.length <= 2) return waypoints.slice();
  const sub = Math.max(2, subdivisionsPerSegment);
  const result: Point2D[] = [];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];

    const limit = i === waypoints.length - 2 ? sub : sub - 1;
    for (let step = 0; step <= limit; step++) {
      const t = step / sub;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      result.push({ x, y });
    }
  }
  return result;
}

export function computePolylineMetrics(points: Point2D[]): PolylineMetrics {
  const segmentLengths: number[] = [];
  const cumulativeLengths: number[] = [0];
  let total = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const segLen = Math.hypot(
      points[i + 1].x - points[i].x,
      points[i + 1].y - points[i].y
    );
    segmentLengths.push(segLen);
    total += segLen;
    cumulativeLengths.push(total);
  }

  return {
    points,
    segmentLengths,
    cumulativeLengths,
    totalLength: total,
  };
}

/**
 * Polyline üzerinde `progress` (0..1) anındaki tam nokta koordinatını ve teğet yön açısını döndürür.
 * DOM `getPointAtLength` gerektirmez; Node, tarayıcı ve Remotion render ortamında %100 aynı çalışır.
 */
export function samplePolylineAtProgress(
  metrics: PolylineMetrics,
  progress: number
): { point: Point2D; angleDeg: number } {
  const pts = metrics.points;
  if (pts.length === 0) {
    return { point: { x: 0, y: 0 }, angleDeg: 0 };
  }
  if (pts.length === 1 || metrics.totalLength <= 0.0001) {
    return { point: pts[0], angleDeg: 0 };
  }

  const clamped = Math.max(0, Math.min(1, progress));
  const targetDist = clamped * metrics.totalLength;

  for (let i = 0; i < metrics.segmentLengths.length; i++) {
    const segStart = metrics.cumulativeLengths[i];
    const segEnd = metrics.cumulativeLengths[i + 1];
    const segLen = metrics.segmentLengths[i];
    if (targetDist <= segEnd || i === metrics.segmentLengths.length - 1) {
      const localT = segLen > 0.0001 ? (targetDist - segStart) / segLen : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return {
        point: lerpPoint(a, b, localT),
        angleDeg: vectorAngleDeg(a, b),
      };
    }
  }

  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  return {
    point: last,
    angleDeg: vectorAngleDeg(prev, last),
  };
}

/**
 * Polyline'ın başlangıcından `progress` (0..1) noktasına kadar olan alt parçasını SVG `d` dizgesi olarak üretir.
 */
export function slicePolylineToPathD(
  metrics: PolylineMetrics,
  progress: number
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (metrics.points.length < 2 || clamped <= 0.001 || metrics.totalLength <= 0.0001) {
    return '';
  }

  const targetDist = clamped * metrics.totalLength;
  const outPts: Point2D[] = [metrics.points[0]];

  for (let i = 0; i < metrics.segmentLengths.length; i++) {
    const segStart = metrics.cumulativeLengths[i];
    const segEnd = metrics.cumulativeLengths[i + 1];
    const segLen = metrics.segmentLengths[i];

    if (targetDist >= segEnd) {
      outPts.push(metrics.points[i + 1]);
    } else {
      const localT = segLen > 0.0001 ? (targetDist - segStart) / segLen : 0;
      if (localT > 0.001) {
        outPts.push(lerpPoint(metrics.points[i], metrics.points[i + 1], localT));
      }
      break;
    }
  }

  if (outPts.length < 2) return '';
  return outPts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

export function pointsToSvgPathD(points: Point2D[], closed = false): string {
  if (points.length === 0) return '';
  const body = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  return closed ? `${body} Z` : body;
}
