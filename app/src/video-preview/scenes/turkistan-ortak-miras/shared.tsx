'use client';

import React, { useEffect, useRef } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic } from '../../timeline';
import { geoToStage1280 } from '../../kit';

export const TOM_COLORS = {
  bgStart: '#F4F6FA',
  bgEnd: '#EDF1F7',
  surface: '#FFFFFF',
  surfaceSoft: '#F1F5F9',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  text: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  navy: '#1E3A5F',
  navySoft: '#E2E8F0',
  info: '#0284C7',
  infoSoft: '#E0F2FE',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
  dark: '#0F172A',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic one-shot SFX trigger bound to cue activation during playback. */
export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.22,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (kind === 'whoosh') {
        playSceneTransitionSfx('slide-left', volume);
      } else {
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/**
 * Centered thinking countdown timer (height 48px, centered at `y`).
 * Placed at y >= caption_y + 48 and <= 605 to keep y >= 635 subtitle zone clear.
 */
export function ThinkTimer({
  y,
  label = 'Düşün',
  value,
  progress,
}: {
  y: number;
  label?: string;
  value: number | string;
  progress: number;
}) {
  const p = clamp01(progress);
  const w = 236;
  const h = 48;
  return (
    <g transform={`translate(640, ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="24" fill={TOM_COLORS.dark} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={36} height={36} rx="18" fill={TOM_COLORS.warning} />
      <text x={-w / 2 + 24} y="6" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">
        {value}
      </text>
      <text x="-44" y="6" fill="#FFFFFF" fontSize="17" fontWeight="700">
        {label}
      </text>
      <rect x="34" y="-4" width="68" height="8" rx="4" fill="#334155" />
      <rect
        x="34"
        y="-4"
        width={Math.max(4, Math.round(68 * (1 - p)))}
        height="8"
        rx="4"
        fill={TOM_COLORS.warning}
      />
    </g>
  );
}

/** Animated geographic marker for EurasiaAtlasMap using Natural Earth 50m projection. */
export function GeoMarker({
  lon,
  lat,
  label,
  t,
  color = TOM_COLORS.teal,
  dxLabel = 0,
  dyLabel = -16,
  anchor = 'middle',
  pulse = false,
}: {
  lon: number;
  lat: number;
  label: string;
  t: number;
  color?: string;
  dxLabel?: number;
  dyLabel?: number;
  anchor?: 'start' | 'middle' | 'end';
  pulse?: boolean;
}) {
  const p = easeOutCubic(clamp01(t));
  if (p <= 0.02) return null;
  const [x, y] = geoToStage1280(lon, lat);
  const labelW = Math.max(82, label.length * 10 + 22);

  return (
    <g transform={`translate(${r2(x)}, ${r2(y)})`} opacity={r2(p)}>
      {pulse && (
        <circle
          cx="0"
          cy="0"
          r={r2(10 + 14 * p)}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          opacity={r2(0.55 * (1 - p * 0.45))}
        />
      )}
      <circle cx="0" cy="0" r={r2(7 * p)} fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
      <g transform={`translate(${dxLabel}, ${dyLabel})`}>
        <rect
          x={anchor === 'middle' ? -labelW / 2 : anchor === 'end' ? -labelW : 0}
          y="-16"
          width={labelW}
          height="26"
          rx="13"
          fill="#FFFFFF"
          fillOpacity="0.95"
          stroke={color}
          strokeWidth="1.8"
        />
        <text
          x={anchor === 'middle' ? 0 : anchor === 'end' ? -labelW / 2 : labelW / 2}
          y="2"
          textAnchor="middle"
          fill={TOM_COLORS.text}
          fontSize="14"
          fontWeight="800"
        >
          {label}
        </text>
      </g>
    </g>
  );
}

/** Smooth curved route arc drawn progressively between two lon/lat coordinates. */
export function GeoArcRoute({
  from,
  to,
  t,
  color = TOM_COLORS.warning,
  strokeWidth = 3.5,
  arcLift = -48,
  dashed = false,
}: {
  from: [number, number];
  to: [number, number];
  t: number;
  color?: string;
  strokeWidth?: number;
  arcLift?: number;
  dashed?: boolean;
}) {
  const p = easeOutCubic(clamp01(t));
  if (p <= 0.02) return null;
  const [x1, y1] = geoToStage1280(from[0], from[1]);
  const [x2, y2] = geoToStage1280(to[0], to[1]);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + arcLift;
  const d = `M ${r2(x1)} ${r2(y1)} Q ${r2(mx)} ${r2(my)} ${r2(x2)} ${r2(y2)}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.25;

  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={dashed ? '8 6' : `${r2(len)} ${r2(len)}`}
      strokeDashoffset={dashed ? '0' : r2(len * (1 - p))}
      opacity={dashed ? r2(p) : '1'}
    />
  );
}
