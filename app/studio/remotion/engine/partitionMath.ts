import { Point2D } from '../../utils/physicsMath';

export interface PartitionPieceGeometry {
  index: number;
  pathD: string;
  centroid: Point2D;
  /** `splitProgress = 1` olduğunda parçanın merkezden ayrılma vektörü */
  offsetX: number;
  offsetY: number;
}

/**
 * Bir daireyi `totalParts` eş dilime ayırır ve `splitProgress` (`0 = birleşik bütün`, `1 = ayrılmış dilimler`)
 * değerine göre her dilimin SVG `d` yolunu ve radyal ayrılma vektörünü hesaplar.
 */
export function computePiePartitionPieces(params: {
  center: Point2D;
  radius: number;
  totalParts: number;
  splitProgress: number;
  maxSplitDistancePx?: number;
  startAngleDeg?: number;
}): PartitionPieceGeometry[] {
  const {
    center,
    radius,
    totalParts,
    splitProgress,
    maxSplitDistancePx = 28,
    startAngleDeg = -90,
  } = params;

  const count = Math.max(1, Math.min(36, Math.floor(totalParts)));
  const clampedSplit = Math.max(0, Math.min(1, splitProgress));

  if (count === 1) {
    const r = radius;
    const d = `M ${center.x} ${(center.y - r).toFixed(2)} A ${r} ${r} 0 1 1 ${center.x} ${(center.y + r).toFixed(2)} A ${r} ${r} 0 1 1 ${center.x} ${(center.y - r).toFixed(2)} Z`;
    return [
      {
        index: 0,
        pathD: d,
        centroid: { ...center },
        offsetX: 0,
        offsetY: 0,
      },
    ];
  }

  const stepRad = (2 * Math.PI) / count;
  const baseRad = (startAngleDeg * Math.PI) / 180;
  const pieces: PartitionPieceGeometry[] = [];

  for (let i = 0; i < count; i++) {
    const a0 = baseRad + i * stepRad;
    const a1 = a0 + stepRad;
    const midAngle = (a0 + a1) / 2;

    const x0 = center.x + Math.cos(a0) * radius;
    const y0 = center.y + Math.sin(a0) * radius;
    const x1 = center.x + Math.cos(a1) * radius;
    const y1 = center.y + Math.sin(a1) * radius;
    const largeArc = stepRad > Math.PI ? 1 : 0;

    const pathD = `M ${center.x.toFixed(2)} ${center.y.toFixed(2)} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;

    const dist = clampedSplit * maxSplitDistancePx;
    const offsetX = Number((Math.cos(midAngle) * dist).toFixed(2));
    const offsetY = Number((Math.sin(midAngle) * dist).toFixed(2));
    const centroidDist = radius * 0.62;

    pieces.push({
      index: i,
      pathD,
      centroid: {
        x: Number((center.x + Math.cos(midAngle) * centroidDist + offsetX).toFixed(2)),
        y: Number((center.y + Math.sin(midAngle) * centroidDist + offsetY).toFixed(2)),
      },
      offsetX,
      offsetY,
    });
  }

  return pieces;
}

/**
 * Bir dikdörtgen bloğu `columns × rows` eş parçaya böler; `splitProgress` (`0 = bitişik bütün`, `1 = ayrık parçalar`)
 * ile kesir modelleme, alan parçalama veya cümle bloklarını ayırma/birleştirme hareketini üretir.
 */
export function computeGridPartitionPieces(params: {
  center: Point2D;
  totalWidth: number;
  totalHeight: number;
  columns: number;
  rows?: number;
  splitProgress: number;
  maxGapPx?: number;
}): PartitionPieceGeometry[] {
  const {
    center,
    totalWidth,
    totalHeight,
    columns,
    rows = 1,
    splitProgress,
    maxGapPx = 22,
  } = params;

  const cols = Math.max(1, Math.min(24, Math.floor(columns)));
  const rws = Math.max(1, Math.min(12, Math.floor(rows)));
  const clampedSplit = Math.max(0, Math.min(1, splitProgress));

  const cellW = totalWidth / cols;
  const cellH = totalHeight / rws;
  const startX = center.x - totalWidth / 2;
  const startY = center.y - totalHeight / 2;
  const midCol = (cols - 1) / 2;
  const midRow = (rws - 1) / 2;

  const pieces: PartitionPieceGeometry[] = [];
  let idx = 0;

  for (let r = 0; r < rws; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * cellW;
      const y = startY + r * cellH;
      const pathD = `M ${x.toFixed(2)} ${y.toFixed(2)} L ${(x + cellW).toFixed(2)} ${y.toFixed(2)} L ${(x + cellW).toFixed(2)} ${(y + cellH).toFixed(2)} L ${x.toFixed(2)} ${(y + cellH).toFixed(2)} Z`;

      const offsetX = Number(((c - midCol) * maxGapPx * clampedSplit).toFixed(2));
      const offsetY = Number(((r - midRow) * maxGapPx * clampedSplit).toFixed(2));

      pieces.push({
        index: idx++,
        pathD,
        centroid: {
          x: Number((x + cellW / 2 + offsetX).toFixed(2)),
          y: Number((y + cellH / 2 + offsetY).toFixed(2)),
        },
        offsetX,
        offsetY,
      });
    }
  }

  return pieces;
}
