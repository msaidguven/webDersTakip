'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React, { useEffect, useRef } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic, lerp } from '../../timeline';
import { geoToStage1280 } from '../../kit';

export const ASSET_BASE =
  videoAssetUrl('islamiyetin-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler');

export const IKD_COLORS = {
  bg: '#F8F5EE',
  surface: '#FFFFFF',
  surfaceWarm: '#FAF6EE',
  border: '#D6CCB8',
  borderSlate: '#CBD5E1',
  text: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  amber: '#B45309',
  amberSoft: '#FEF3C7',
  navy: '#1E3A5F',
  navySoft: '#E2E8F0',
  info: '#0284C7',
  infoSoft: '#E0F2FE',
  success: '#059669',
  successSoft: '#ECFDF5',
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
  volume = 0.2,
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

/** Clean museum/archive photo card with object-contain and optional gentle camera push-in. */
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
      {badge && (
        <div className="mb-2 flex items-center shrink-0">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FAF6EE] border border-[#D6CCB8] text-[12px] font-extrabold text-slate-900">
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
        <div className="mt-2 px-1 text-[15px] font-bold text-slate-800 leading-snug text-center">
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
        transform: `translateY(${r2(lerp(14, 0, p))}px)`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Centered thinking countdown timer (y <= 595, strictly above y >= 635 subtitle zone). */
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
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="24" fill={IKD_COLORS.dark} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={36} height={36} rx="18" fill="#D97706" />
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
        fill="#F59E0B"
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
  color = IKD_COLORS.teal,
  dxLabel = 0,
  dyLabel = -18,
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
  const labelW = Math.max(82, label.length * 9.5 + 22);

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
          fillOpacity="0.96"
          stroke={color}
          strokeWidth="1.8"
        />
        <text
          x={anchor === 'middle' ? 0 : anchor === 'end' ? -labelW / 2 : labelW / 2}
          y="2"
          textAnchor="middle"
          fill={IKD_COLORS.text}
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
  color = '#D97706',
  strokeWidth = 3.5,
  arcLift = -42,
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

/** Computes clamped (cx, cy) in 1280x720 image space so eurasia-physical.jpg always fills 100% of the frame. */
export function getClampedMapCenter(
  centerLon: number,
  centerLat: number,
  zoom: number
): [number, number] {
  const z = Math.max(1, zoom);
  const [rawX, rawY] = geoToStage1280(centerLon, centerLat);
  const halfW = 640 / z;
  const halfH = 360 / z;
  const cx = Math.max(halfW, Math.min(1280 - halfW, rawX));
  const cy = Math.max(halfH, Math.min(720 - halfH, rawY));
  return [cx, cy];
}

/** Projects (lon, lat) into 1280x720 centered on clamped (centerLon, centerLat) at given zoom. */
export function projectCentered(
  lon: number,
  lat: number,
  centerLon: number,
  centerLat: number,
  zoom: number
): [number, number] {
  const [x, y] = geoToStage1280(lon, lat);
  const [cx, cy] = getClampedMapCenter(centerLon, centerLat, zoom);
  return [640 + (x - cx) * zoom, 360 + (y - cy) * zoom];
}

/** Centered topographic map that properly pans & zooms without ever leaving empty strips on any edge. */
export function CenteredAtlasMap({
  centerLon = 35.2,
  centerLat = 39.1,
  zoom = 4.4,
  children,
}: {
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  children?: React.ReactNode;
}) {
  const [cx, cy] = getClampedMapCenter(centerLon, centerLat, zoom);
  return (
    <svg
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="1280" height="720" fill="#D3E5F2" />
      <g transform={`translate(640, 360) scale(${r2(zoom)}) translate(${r2(-cx)}, ${r2(-cy)})`}>
        <image
          href={videoAssetUrl('maps/eurasia-physical.jpg')}
          x="0"
          y="0"
          width="1280"
          height="720"
          preserveAspectRatio="none"
        />
      </g>
      {children}
    </svg>
  );
}

export function CenteredMarker({
  lon,
  lat,
  centerLon = 35.2,
  centerLat = 39.1,
  zoom = 4.4,
  label,
  t,
  color = IKD_COLORS.teal,
  dxLabel = 0,
  dyLabel = -22,
  anchor = 'middle',
  pulse = false,
}: {
  lon: number;
  lat: number;
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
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
  const [x, y] = projectCentered(lon, lat, centerLon, centerLat, zoom);
  const labelW = Math.max(88, label.length * 10.5 + 24);

  return (
    <g transform={`translate(${r2(x)}, ${r2(y)})`} opacity={r2(p)}>
      {pulse && (
        <circle
          cx="0"
          cy="0"
          r={r2(12 + 16 * p)}
          fill="none"
          stroke={color}
          strokeWidth="3"
          opacity={r2(0.55 * (1 - p * 0.45))}
        />
      )}
      <circle cx="0" cy="0" r={r2(8 * p)} fill={color} stroke="#FFFFFF" strokeWidth="3" />
      <g transform={`translate(${dxLabel}, ${dyLabel})`}>
        <rect
          x={anchor === 'middle' ? -labelW / 2 : anchor === 'end' ? -labelW : 0}
          y="-18"
          width={labelW}
          height="30"
          rx="15"
          fill="#FFFFFF"
          fillOpacity="0.96"
          stroke={color}
          strokeWidth="2"
        />
        <text
          x={anchor === 'middle' ? 0 : anchor === 'end' ? -labelW / 2 : labelW / 2}
          y="3"
          textAnchor="middle"
          fill={IKD_COLORS.text}
          fontSize="16"
          fontWeight="800"
        >
          {label}
        </text>
      </g>
    </g>
  );
}

export function CenteredArcRoute({
  from,
  to,
  centerLon = 35.2,
  centerLat = 39.1,
  zoom = 4.4,
  t,
  color = '#D97706',
  strokeWidth = 4.5,
  arcLift = -42,
  dashed = false,
}: {
  from: [number, number];
  to: [number, number];
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  t: number;
  color?: string;
  strokeWidth?: number;
  arcLift?: number;
  dashed?: boolean;
}) {
  const p = easeOutCubic(clamp01(t));
  if (p <= 0.02) return null;
  const [x1, y1] = projectCentered(from[0], from[1], centerLon, centerLat, zoom);
  const [x2, y2] = projectCentered(to[0], to[1], centerLon, centerLat, zoom);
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
      strokeDasharray={dashed ? '10 7' : `${r2(len)} ${r2(len)}`}
      strokeDashoffset={dashed ? '0' : r2(len * (1 - p))}
      opacity={dashed ? r2(p) : '1'}
    />
  );
}
