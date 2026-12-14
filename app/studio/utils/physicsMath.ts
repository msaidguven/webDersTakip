export interface Point2D {
  x: number;
  y: number;
}

export interface ReflectionGeometry {
  hitPoint: Point2D;
  incidentStart: Point2D;
  reflectedEnd: Point2D;
  normalTop: Point2D;
  normalBottom: Point2D;
  incidenceAngleDeg: number;
  reflectedAngleDeg: number;
  incidentArcPath: string;
  reflectedArcPath: string;
  incidentLabelPos: Point2D;
  reflectedLabelPos: Point2D;
}

const DEG_TO_RAD = Math.PI / 180;

export function computeReflectionGeometry(
  hitX: number,
  hitY: number,
  incidenceAngleDeg: number,
  rayLength = 340,
  normalLength = 320,
  arcRadius = 96,
  surfaceTiltDeg = 0
): ReflectionGeometry {
  const clampedAngle = Math.max(0, Math.min(78, incidenceAngleDeg));
  const theta = clampedAngle * DEG_TO_RAD;
  const tilt = surfaceTiltDeg * DEG_TO_RAD;

  const nx = Math.sin(tilt);
  const ny = -Math.cos(tilt);
  const tx = Math.cos(tilt);
  const ty = Math.sin(tilt);

  const incDirBackX = Math.cos(theta) * nx - Math.sin(theta) * tx;
  const incDirBackY = Math.cos(theta) * ny - Math.sin(theta) * ty;

  const refDirOutX = Math.cos(theta) * nx + Math.sin(theta) * tx;
  const refDirOutY = Math.cos(theta) * ny + Math.sin(theta) * ty;

  const hitPoint: Point2D = { x: hitX, y: hitY };
  const incidentStart: Point2D = {
    x: hitX + incDirBackX * rayLength,
    y: hitY + incDirBackY * rayLength,
  };
  const reflectedEnd: Point2D = {
    x: hitX + refDirOutX * rayLength,
    y: hitY + refDirOutY * rayLength,
  };

  const normalTop: Point2D = {
    x: hitX + nx * normalLength,
    y: hitY + ny * normalLength,
  };
  const normalBottom: Point2D = {
    x: hitX - nx * 42,
    y: hitY - ny * 42,
  };

  const normArcPt: Point2D = {
    x: hitX + nx * arcRadius,
    y: hitY + ny * arcRadius,
  };
  const incArcPt: Point2D = {
    x: hitX + incDirBackX * arcRadius,
    y: hitY + incDirBackY * arcRadius,
  };
  const refArcPt: Point2D = {
    x: hitX + refDirOutX * arcRadius,
    y: hitY + refDirOutY * arcRadius,
  };

  const incidentArcPath =
    clampedAngle > 0.5
      ? `M ${incArcPt.x.toFixed(2)} ${incArcPt.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${normArcPt.x.toFixed(2)} ${normArcPt.y.toFixed(2)}`
      : '';

  const reflectedArcPath =
    clampedAngle > 0.5
      ? `M ${normArcPt.x.toFixed(2)} ${normArcPt.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${refArcPt.x.toFixed(2)} ${refArcPt.y.toFixed(2)}`
      : '';

  const halfTheta = theta / 2;
  const incLabelDirX = Math.cos(halfTheta) * nx - Math.sin(halfTheta) * tx;
  const incLabelDirY = Math.cos(halfTheta) * ny - Math.sin(halfTheta) * ty;
  const refLabelDirX = Math.cos(halfTheta) * nx + Math.sin(halfTheta) * tx;
  const refLabelDirY = Math.cos(halfTheta) * ny + Math.sin(halfTheta) * ty;

  const labelDist = arcRadius + 38;
  const incidentLabelPos: Point2D = {
    x: hitX + incLabelDirX * labelDist,
    y: hitY + incLabelDirY * labelDist,
  };
  const reflectedLabelPos: Point2D = {
    x: hitX + refLabelDirX * labelDist,
    y: hitY + refLabelDirY * labelDist,
  };

  return {
    hitPoint,
    incidentStart,
    reflectedEnd,
    normalTop,
    normalBottom,
    incidenceAngleDeg: clampedAngle,
    reflectedAngleDeg: clampedAngle,
    incidentArcPath,
    reflectedArcPath,
    incidentLabelPos,
    reflectedLabelPos,
  };
}

export function lerpPoint(a: Point2D, b: Point2D, t: number): Point2D {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    x: a.x + (b.x - a.x) * clamped,
    y: a.y + (b.y - a.y) * clamped,
  };
}

export function vectorAngleDeg(from: Point2D, to: Point2D): number {
  return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}

export interface DiffuseFacet {
  hitPoint: Point2D;
  localTiltDeg: number;
}

export function buildRoughSurfaceProfile(
  startX: number,
  endX: number,
  baseY: number
): { pathD: string; fillPathD: string; facets: DiffuseFacet[] } {
  const points: Point2D[] = [
    { x: startX, y: baseY },
    { x: startX + 70, y: baseY - 14 },
    { x: startX + 145, y: baseY + 12 },
    { x: startX + 230, y: baseY - 22 },
    { x: startX + 315, y: baseY + 16 },
    { x: startX + 410, y: baseY - 8 },
    { x: startX + 505, y: baseY + 20 },
    { x: startX + 595, y: baseY - 18 },
    { x: startX + 680, y: baseY + 10 },
    { x: endX, y: baseY },
  ];

  const pathD = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const fillPathD = `${pathD} L ${endX} ${baseY + 42} L ${startX} ${baseY + 42} Z`;

  const segmentIndices = [1, 4, 6];
  const facets: DiffuseFacet[] = segmentIndices.map((idx) => {
    const p1 = points[idx];
    const p2 = points[idx + 1];
    const hitPoint = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
    const localTiltDeg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
    return { hitPoint, localTiltDeg };
  });

  return { pathD, fillPathD, facets };
}
