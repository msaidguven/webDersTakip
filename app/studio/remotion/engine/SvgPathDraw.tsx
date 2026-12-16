'use client';
import React from 'react';
import { SceneDefinition } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { useSyncedTrigger } from './syncTimelineEngine';

export interface SvgPathDrawProps {
  /** Herhangi bir geçerli SVG path `d` dizgesi */
  d: string;
  /** Doğrudan 0..1 ilerleme verilebilir veya `trigger` + `scene` ile sese bağlanabilir */
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
  stroke: string;
  strokeWidth?: number;
  fill?: string;
  /** Çizim tamamlandıkça dolgunun görünme oranı (0..1) */
  fillOpacityAfterDraw?: number;
  /** Ağır SVG blur filtresi kullanmadan mobil dostu hafif parlama katmanı */
  softGlow?: boolean;
  strokeLinecap?: 'round' | 'butt' | 'square';
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  opacity?: number;
}

/**
 * Standart `pathLength={1}` normalizasyonu kullanan, DOM ölçümü (`getTotalLength`) gerektirmeyen,
 * hem tarayıcıda hem Remotion headless render ortamında yüksek performanslı SVG çizim bileşeni.
 */
export const SvgPathDraw: React.FC<SvgPathDrawProps> = ({
  d,
  progress,
  scene,
  trigger,
  stroke,
  strokeWidth = 3.5,
  fill = 'none',
  fillOpacityAfterDraw = 0.22,
  softGlow = false,
  strokeLinecap = 'round',
  strokeLinejoin = 'round',
  opacity = 1,
}) => {
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 0.8 }
  );

  const rawProgress =
    typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 1;
  const clamped = Math.max(0, Math.min(1, rawProgress));

  if (!d || clamped <= 0.002) return null;

  const dashOffset = Number((1 - clamped).toFixed(4));
  const fillAlpha =
    fill !== 'none' && clamped > 0.65
      ? Math.min(1, ((clamped - 0.65) / 0.35) * fillOpacityAfterDraw)
      : 0;

  return (
    <g opacity={opacity}>
      {softGlow && (
        <path
          d={d}
          pathLength={1}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth * 2.5}
          strokeOpacity={0.18}
          strokeLinecap={strokeLinecap}
          strokeLinejoin={strokeLinejoin}
          strokeDasharray="1"
          strokeDashoffset={dashOffset}
        />
      )}
      <path
        d={d}
        pathLength={1}
        fill={fill}
        fillOpacity={fillAlpha}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
        strokeDasharray="1"
        strokeDashoffset={dashOffset}
      />
    </g>
  );
};
