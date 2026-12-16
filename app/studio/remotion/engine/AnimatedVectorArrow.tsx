'use client';
import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { Point2D } from '../../utils/physicsMath';
import {
  buildArcPolyline,
  buildSmoothRoutePolyline,
  computePolylineMetrics,
  samplePolylineAtProgress,
  slicePolylineToPathD,
} from './svgGeometryMath';
import { useSyncedTrigger } from './syncTimelineEngine';

export interface AnimatedVectorArrowProps {
  /** İki noktalı düz veya yaylı vektör için `from` ve `to` */
  from?: Point2D;
  to?: Point2D;
  /** Çok noktalı göç güzergâhı, akarsu, rüzgâr veya veri akışı için `waypoints` */
  waypoints?: Point2D[];
  /** İki noktalı okta dik kavis yüksekliği (denklem terim transferi veya harita sıçraması için) */
  arcHeight?: number;
  smoothRoute?: boolean;
  /** Doğrudan 0..1 ilerleme veya `scene` + `trigger` ile ses senkronu */
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
  color: string;
  strokeWidth?: number;
  dashed?: boolean;
  softGlow?: boolean;
  showArrowHead?: boolean;
  /** Rota üzerinde hareket eden tanecik/topluluk/veri paketi sayısı (mobil performans için max 6 ile sınırlanır) */
  travelingBeadCount?: number;
  beadColor?: string;
  label?: string;
  labelBgColor?: string;
  labelTextColor?: string;
}

/**
 * Mevcut `AnimatedRay` optik bileşenini bozmadan; göç güzergâhları, kuvvet vektörleri,
 * denklem terim taşıma yayları, elektron ve veri paketi akışları için geliştirilmiş genel vektör/ok aracı.
 */
export const AnimatedVectorArrow: React.FC<AnimatedVectorArrowProps> = ({
  from,
  to,
  waypoints,
  arcHeight = 0,
  smoothRoute = true,
  progress,
  scene,
  trigger,
  color,
  strokeWidth = 4.5,
  dashed = false,
  softGlow = true,
  showArrowHead = true,
  travelingBeadCount = 0,
  beadColor = '#FFFFFF',
  label,
  labelBgColor = 'rgba(15, 23, 42, 0.9)',
  labelTextColor = '#F8FAFC',
}) => {
  const frame = useCurrentFrame();
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 0.85 }
  );

  const effectiveProgress =
    typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 1;
  const clamped = Math.max(0, Math.min(1, effectiveProgress));

  const metrics = useMemo(() => {
    let pts: Point2D[] = [];
    if (Array.isArray(waypoints) && waypoints.length >= 2) {
      pts = smoothRoute ? buildSmoothRoutePolyline(waypoints, 10) : waypoints;
    } else if (from && to) {
      pts = buildArcPolyline(from, to, arcHeight, 22);
    }
    return computePolylineMetrics(pts);
  }, [from, to, waypoints, arcHeight, smoothRoute]);

  if (clamped <= 0.005 || metrics.points.length < 2) return null;

  const partialD = slicePolylineToPathD(metrics, clamped);
  if (!partialD) return null;

  const tipSample = samplePolylineAtProgress(metrics, clamped);
  const midSample = samplePolylineAtProgress(metrics, clamped * 0.5);
  const safeBeadCount = Math.max(0, Math.min(6, Math.floor(travelingBeadCount)));

  const beads =
    safeBeadCount > 0 && clamped > 0.2
      ? Array.from({ length: safeBeadCount }, (_, i) => {
          const cycle = ((frame * 0.015 + i / safeBeadCount) % 1) * clamped;
          return samplePolylineAtProgress(metrics, cycle).point;
        })
      : [];

  const labelWidth = label ? Math.max(88, Math.min(500, label.length * 9.6 + 34)) : 0;

  return (
    <g>
      {softGlow && (
        <path
          d={partialD}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 2.4}
          strokeOpacity={0.18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      <path
        d={partialD}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '12 8' : undefined}
      />

      {beads.map((pt, idx) => (
        <circle
          key={idx}
          cx={pt.x}
          cy={pt.y}
          r={strokeWidth * 1.1}
          fill={beadColor}
          stroke={color}
          strokeWidth={1.5}
        />
      ))}

      {showArrowHead && (
        <g
          transform={`translate(${tipSample.point.x.toFixed(1)}, ${tipSample.point.y.toFixed(1)}) rotate(${tipSample.angleDeg.toFixed(1)})`}
        >
          <polygon
            points="-18,-9 3,0 -18,9 -13,0"
            fill={color}
            stroke="#0F172A"
            strokeWidth={1.2}
          />
        </g>
      )}

      {label && clamped > 0.45 && (
        <g
          opacity={Math.min(1, (clamped - 0.45) / 0.3)}
          transform={`translate(${midSample.point.x.toFixed(1)}, ${(midSample.point.y - 24).toFixed(1)})`}
        >
          <rect
            x={-labelWidth / 2}
            y={-16}
            width={labelWidth}
            height={30}
            rx={8}
            fill={labelBgColor}
            stroke={color}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fill={labelTextColor}
            fontSize={15}
            fontWeight={800}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};
