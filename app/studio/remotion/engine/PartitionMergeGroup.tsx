'use client';
import React, { useMemo } from 'react';
import { SceneDefinition } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { Point2D } from '../../utils/physicsMath';
import {
  computeGridPartitionPieces,
  computePiePartitionPieces,
} from './partitionMath';
import { useSyncedTrigger } from './syncTimelineEngine';

export interface PartitionMergeGroupProps {
  mode: 'circle-pie' | 'grid-bar';
  /** `'split'` = bütünden parçalara ayrılır (0→1), `'merge'` = ayrık parçalardan bütün oluşturur (1→0) */
  direction?: 'split' | 'merge';
  center: Point2D;
  /** `circle-pie` için yarıçap */
  radius?: number;
  /** `grid-bar` için genişlik ve yükseklik */
  width?: number;
  height?: number;
  totalParts: number;
  rows?: number;
  /** Vurgulanan (ör. kesrin payını temsil eden) parça sayısı veya indeks listesi */
  activePartCount?: number;
  activeIndices?: number[];
  /** Doğrudan 0..1 ayrılma oranı veya `scene` + `trigger` ile ses senkronu */
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
  maxSplitDistancePx?: number;
  activeFill?: string;
  inactiveFill?: string;
  strokeColor?: string;
  strokeWidth?: number;
  showPieceLabels?: boolean;
}

/**
 * Kesirler, alan parçalama, hücre bölünmesi veya kavram birleştirme sahneleri için
 * nesnelerin parçalanmasını (`split`) ve birleşmesini (`merge`) canlandıran yeniden kullanılabilir bileşen.
 */
export const PartitionMergeGroup: React.FC<PartitionMergeGroupProps> = ({
  mode,
  direction = 'split',
  center,
  radius = 160,
  width = 520,
  height = 110,
  totalParts,
  rows = 1,
  activePartCount = 0,
  activeIndices,
  progress,
  scene,
  trigger,
  maxSplitDistancePx = 24,
  activeFill = '#7C3AED',
  inactiveFill = 'rgba(148, 163, 184, 0.22)',
  strokeColor = '#F8FAFC',
  strokeWidth = 2.5,
  showPieceLabels = false,
}) => {
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 0.9 }
  );

  const rawT = typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 1;
  const splitAmount = direction === 'merge' ? 1 - rawT : rawT;

  const pieces = useMemo(() => {
    if (mode === 'circle-pie') {
      return computePiePartitionPieces({
        center,
        radius,
        totalParts,
        splitProgress: splitAmount,
        maxSplitDistancePx,
      });
    }
    const cols = Math.max(1, Math.ceil(totalParts / Math.max(1, rows)));
    return computeGridPartitionPieces({
      center,
      totalWidth: width,
      totalHeight: height,
      columns: cols,
      rows,
      splitProgress: splitAmount,
      maxGapPx: maxSplitDistancePx,
    });
  }, [mode, center, radius, width, height, totalParts, rows, splitAmount, maxSplitDistancePx]);

  const isPieceActive = (idx: number): boolean => {
    if (Array.isArray(activeIndices)) return activeIndices.includes(idx);
    return idx < activePartCount;
  };

  return (
    <g>
      {pieces.map((piece) => {
        const active = isPieceActive(piece.index);
        return (
          <g
            key={piece.index}
            transform={`translate(${piece.offsetX}, ${piece.offsetY})`}
          >
            <path
              d={piece.pathD}
              fill={active ? activeFill : inactiveFill}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
            />
            {showPieceLabels && (
              <text
                x={piece.centroid.x - piece.offsetX}
                y={piece.centroid.y - piece.offsetY + 6}
                textAnchor="middle"
                fill={active ? '#FFFFFF' : '#CBD5E1'}
                fontSize={18}
                fontWeight={800}
              >
                1/{pieces.length}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};
