'use client';
import React, { useMemo } from 'react';
import { SceneDefinition } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { Point2D } from '../../utils/physicsMath';
import { interpolateHexColor, morphPolygonsToPathD, resampleClosedPolygon } from './morphMath';
import { pointsToSvgPathD } from './svgGeometryMath';
import { useSyncedTrigger } from './syncTimelineEngine';

export interface ShapeMorphProps {
  fromPoints: Point2D[];
  toPoints: Point2D[];
  /** Doğrudan 0..1 ilerleme veya `scene` + `trigger` ile ses senkronu */
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
  vertexResolution?: number;
  fromStroke?: string;
  toStroke?: string;
  fromFill?: string;
  toFill?: string;
  fillOpacity?: number;
  strokeWidth?: number;
}

/**
 * Matematikte geometrik şekillerin dönüşmesi ve tarihte devlet hâkimiyet sınırlarının
 * bir dönemden diğerine akıcı biçimde evrilmesi için hafif, yüksek performanslı SVG morph bileşeni.
 */
export const ShapeMorph: React.FC<ShapeMorphProps> = ({
  fromPoints,
  toPoints,
  progress,
  scene,
  trigger,
  vertexResolution = 48,
  fromStroke = '#38BDF8',
  toStroke = '#818CF8',
  fromFill = '#38BDF8',
  toFill = '#818CF8',
  fillOpacity = 0.24,
  strokeWidth = 3.5,
}) => {
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 1.0 }
  );

  const t = typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 0;
  const clamped = Math.max(0, Math.min(1, t));

  const resampledFrom = useMemo(
    () => resampleClosedPolygon(fromPoints, vertexResolution),
    [fromPoints, vertexResolution]
  );
  const resampledTo = useMemo(
    () => resampleClosedPolygon(toPoints, vertexResolution),
    [toPoints, vertexResolution]
  );

  const d = useMemo(() => {
    if (clamped <= 0.001) return pointsToSvgPathD(resampledFrom, true);
    if (clamped >= 0.999) return pointsToSvgPathD(resampledTo, true);
    return morphPolygonsToPathD(resampledFrom, resampledTo, clamped, vertexResolution);
  }, [resampledFrom, resampledTo, clamped, vertexResolution]);

  if (!d) return null;

  const stroke = interpolateHexColor(fromStroke, toStroke, clamped);
  const fill = interpolateHexColor(fromFill, toFill, clamped);

  return (
    <path
      d={d}
      fill={fill}
      fillOpacity={fillOpacity}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
};
