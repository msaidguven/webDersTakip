'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React, { useEffect, useRef } from 'react';
import { projectCenteredMap, CenteredAtlasMap as KitCenteredAtlasMap } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic, lerp } from '../../timeline';

export const ASSET_BASE = videoAssetUrl('dogu-ve-guney-cepheleri');

export const DGC_COLORS = {
  bg: '#F8F5EE',
  surface: '#FFFFFF',
  surfaceWarm: '#FAF6EE',
  border: '#D6CCB8',
  text: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  navy: '#1E3A5F',
  crimson: '#991B1B',
  amber: '#B45309',
  success: '#059669',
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
  volume = 0.18,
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

/** Clean archival photo card with object-contain and optional gentle camera push-in. */
export function PhotoFrame({
  file,
  alt,
  caption,
  badge,
  zoomT = 0,
  className = '',
  imgHeightClass = 'h-[260px]',
}: {
  file: string;
  alt: string;
  caption?: string;
  badge?: string;
  zoomT?: number;
  className?: string;
  imgHeightClass?: string;
}) {
  const scale = lerp(1, 1.07, clamp01(zoomT));
  return (
    <div
      className={`rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      <div
        className={`relative w-full ${imgHeightClass} shrink-0 rounded-xl bg-[#FAF6EE] border border-[#E6DEC8] overflow-hidden flex items-center justify-center`}
      >
        <img
          src={`${ASSET_BASE}/${file}`}
          alt={alt}
          loading="eager"
          className="w-full h-full object-contain p-1 transition-transform duration-300"
          style={{ transform: `scale(${r2(scale)})` }}
        />
        {badge && (
          <div className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 border border-[#D6CCB8] text-[13px] font-extrabold text-slate-900 shadow-sm">
            {badge}
          </div>
        )}
      </div>
      {caption && (
        <div className="mt-2 px-1 text-[14px] font-bold text-slate-800 leading-snug text-center">
          {caption}
        </div>
      )}
    </div>
  );
}

/** Sequential cue-revealed card (never dumps all secondary cards at t=0). */
export function CueCard({
  visible,
  t = 1,
  children,
  className = '',
}: {
  visible: boolean;
  t?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const p = visible ? easeOutCubic(clamp01(t)) : 0;
  return (
    <div
      className={className}
      style={{
        opacity: r2(p),
        transform: `translateY(${r2(lerp(12, 0, p))}px)`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Centered thinking countdown pill placed cleanly above subtitle zone. */
export function ThinkTimerPill({
  label = 'Düşünme Süresi',
  value,
  progress,
}: {
  label?: string;
  value: number | string;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900 text-white shadow-md">
      <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-[16px] flex items-center justify-center">
        {value}
      </span>
      <span className="text-[15px] font-bold">{label}</span>
      <div className="w-24 h-2 rounded-full bg-slate-700 overflow-hidden">
        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r2(p * 100)}%` }} />
      </div>
    </div>
  );
}

/** Re-export CenteredAtlasMap for Anatolia & regional maps. */
export function AnatoliaAtlasMap({
  centerLon = 38.2,
  centerLat = 38.6,
  zoom = 4.6,
  children,
}: {
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  children?: React.ReactNode;
}) {
  return (
    <KitCenteredAtlasMap centerLon={centerLon} centerLat={centerLat} zoom={zoom}>
      {children}
    </KitCenteredAtlasMap>
  );
}

/** Projected city/front marker on CenteredAtlasMap. */
export function MapPin({
  lon,
  lat,
  centerLon = 38.2,
  centerLat = 38.6,
  zoom = 4.6,
  label,
  t = 1,
  color = '#991B1B',
  pulse = false,
  dyLabel = -18,
  anchor = 'middle',
}: {
  lon: number;
  lat: number;
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  label: string;
  t?: number;
  color?: string;
  pulse?: boolean;
  dyLabel?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const p = clamp01(t);
  if (p <= 0.02) return null;
  const [x, y] = projectCenteredMap(lon, lat, centerLon, centerLat, zoom);
  const w = Math.max(82, label.length * 9.6 + 22);
  const rawRectX = anchor === 'start' ? x - 10 : anchor === 'end' ? x - w + 10 : x - w / 2;
  const rectX = Math.max(12, Math.min(1268 - w, rawRectX));
  const rectY = Math.max(12, Math.min(684, y + dyLabel - 13));
  const textX = rectX + w / 2;
  const textY = rectY + 16;

  return (
    <g style={{ opacity: r2(p) }}>
      {pulse && <circle cx={r2(x)} cy={r2(y)} r={17} fill={color} opacity="0.2" />}
      <circle cx={r2(x)} cy={r2(y)} r={7} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
      <rect
        x={r2(rectX)}
        y={r2(rectY)}
        width={r2(w)}
        height="24"
        rx="12"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="1.8"
      />
      <text
        x={r2(textX)}
        y={r2(textY)}
        textAnchor="middle"
        fill="#0F172A"
        fontSize="13.5"
        fontWeight="800"
      >
        {label}
      </text>
    </g>
  );
}

/** Projected curved route arrow on CenteredAtlasMap. */
export function MapRouteArc({
  from,
  to,
  centerLon = 38.2,
  centerLat = 38.6,
  zoom = 4.6,
  t = 1,
  color = '#0F766E',
  strokeWidth = 4,
  arcLift = -32,
  dashed = false,
}: {
  from: [number, number];
  to: [number, number];
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  t?: number;
  color?: string;
  strokeWidth?: number;
  arcLift?: number;
  dashed?: boolean;
}) {
  const p = clamp01(t);
  if (p <= 0.02) return null;
  const [x1, y1] = projectCenteredMap(from[0], from[1], centerLon, centerLat, zoom);
  const [x2, y2] = projectCenteredMap(to[0], to[1], centerLon, centerLat, zoom);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + arcLift;
  const d = `M ${r2(x1)} ${r2(y1)} Q ${r2(mx)} ${r2(my)} ${r2(x2)} ${r2(y2)}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={dashed ? '8 6' : '900'}
      strokeDashoffset={dashed ? '0' : r2(900 * (1 - p))}
    />
  );
}
