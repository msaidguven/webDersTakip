'use client';

import React, { useEffect, useRef } from 'react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import { CenteredAtlasMap as KitCenteredAtlasMap, projectCenteredMap } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic, lerp } from '../../timeline';

export const ASSET_BASE = videoAssetUrl('ulkemize-komsu-devletler');

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic one-shot SFX trigger bound to cue activation during playback. */
export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh' | 'correct',
  volume = 0.16,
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
        playShortEventSfx(kind === 'correct' ? 'victory' : kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Clean photo card with header badge (never overlaid on top of image) and object-contain. */
export function PhotoFrame({
  file,
  alt,
  caption,
  badge,
  zoomT = 0,
  className = '',
  imgHeightClass = 'h-[230px]',
}: {
  file: string;
  alt: string;
  caption?: string;
  badge?: string;
  zoomT?: number;
  className?: string;
  imgHeightClass?: string;
}) {
  const scale = lerp(1, 1.06, clamp01(zoomT));
  return (
    <div
      className={`rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      {badge && (
        <div className="mb-2 flex items-center justify-between px-1 shrink-0">
          <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[12px] font-extrabold text-teal-900">
            {badge}
          </span>
        </div>
      )}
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
      </div>
      {caption && (
        <div className="mt-2 px-1 text-[14px] font-bold text-slate-800 leading-snug text-center shrink-0">
          {caption}
        </div>
      )}
    </div>
  );
}

/** Clean flag display card with optional macro zoom and detail label above the image. */
export function FlagFrame({
  file,
  alt,
  label,
  detailNote,
  zoomT = 0,
  focusOrigin = 'center center',
  imgHeightClass = 'h-[175px]',
  className = '',
}: {
  file: string;
  alt: string;
  label: string;
  detailNote?: string;
  zoomT?: number;
  focusOrigin?: string;
  imgHeightClass?: string;
  className?: string;
}) {
  const scale = lerp(1, 1.24, clamp01(zoomT));
  return (
    <div
      className={`rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      <div className="mb-2 flex items-center justify-between px-1 shrink-0">
        <span className="text-[14px] font-black text-slate-900">{label}</span>
        {detailNote && (
          <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[12px] font-bold text-amber-900">
            {detailNote}
          </span>
        )}
      </div>
      <div
        className={`relative w-full ${imgHeightClass} shrink-0 rounded-xl bg-[#F8FAFC] border border-slate-200 overflow-hidden flex items-center justify-center`}
      >
        <img
          src={`${ASSET_BASE}/${file}`}
          alt={alt}
          loading="eager"
          className="w-full h-full object-contain p-2 transition-transform duration-300"
          style={{ transform: `scale(${r2(scale)})`, transformOrigin: focusOrigin }}
        />
      </div>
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

/** Centered & edge-clamped Natural Earth map for Turkey & its 8 land neighbors. */
export function NeighborAtlasMap({
  centerLon = 35.6,
  centerLat = 39.2,
  zoom = 3.9,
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

/** Projected marker on NeighborAtlasMap with pill label. */
export function MapPin({
  lon,
  lat,
  centerLon = 35.6,
  centerLat = 39.2,
  zoom = 3.9,
  label,
  sublabel,
  t = 1,
  color = '#0F766E',
  pulse = false,
  dxLabel = 0,
  dyLabel = -22,
  anchor = 'middle',
}: {
  lon: number;
  lat: number;
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  label: string;
  sublabel?: string;
  t?: number;
  color?: string;
  pulse?: boolean;
  dxLabel?: number;
  dyLabel?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const op = clamp01(t);
  if (op <= 0.02) return null;
  const [x, y] = projectCenteredMap(lon, lat, centerLon, centerLat, zoom);
  const pillW = Math.max(76, label.length * 9 + 20);
  const boxX = anchor === 'start' ? x + dxLabel - 6 : anchor === 'end' ? x + dxLabel - pillW + 6 : x + dxLabel - pillW / 2;

  return (
    <g opacity={r2(op)}>
      {pulse && <circle cx={r2(x)} cy={r2(y)} r="17" fill={color} fillOpacity="0.22" />}
      <circle cx={r2(x)} cy={r2(y)} r="7.5" fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
      <rect
        x={r2(boxX)}
        y={r2(y + dyLabel - 14)}
        width={pillW}
        height={sublabel ? 34 : 23}
        rx="8"
        fill="#FFFFFF"
        fillOpacity="0.95"
        stroke={color}
        strokeWidth="1.6"
      />
      <text
        x={r2(x + dxLabel)}
        y={r2(y + dyLabel + 2)}
        textAnchor={anchor}
        fontSize="13.5"
        fontWeight="800"
        fill="#0F172A"
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={r2(x + dxLabel)}
          y={r2(y + dyLabel + 15)}
          textAnchor={anchor}
          fontSize="11"
          fontWeight="700"
          fill={color}
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/** Animated route / border line between two lon/lat coordinates on NeighborAtlasMap. */
export function MapBorderLine({
  from,
  to,
  centerLon = 35.6,
  centerLat = 39.2,
  zoom = 3.9,
  t = 1,
  color = '#B45309',
  strokeWidth = 4.5,
  arcLift = -14,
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
  if (p <= 0.01) return null;
  const [x1, y1] = projectCenteredMap(from[0], from[1], centerLon, centerLat, zoom);
  const [x2, y2] = projectCenteredMap(to[0], to[1], centerLon, centerLat, zoom);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + arcLift;
  const d = `M ${r2(x1)} ${r2(y1)} Q ${r2(mx)} ${r2(my)} ${r2(x2)} ${r2(y2)}`;
  const approxLen = Math.hypot(x2 - x1, y2 - y1) * 1.25 + 30;

  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={dashed ? '9 7' : `${r2(approxLen)} ${r2(approxLen)}`}
      strokeDashoffset={dashed ? '0' : r2(approxLen * (1 - p))}
      opacity={dashed ? r2(p) : '1'}
    />
  );
}
