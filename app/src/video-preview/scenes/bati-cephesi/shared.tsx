'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Landmark } from 'lucide-react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import {
  CenteredAtlasMap as KitCenteredAtlasMap,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  projectCenteredMap,
  SceneRevealMask,
  VideoStageFrame,
  type CinematicCameraPreset,
  type SceneRevealMode,
} from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic, lerp } from '../../timeline';

export const BATI_ASSET_BASE = videoAssetUrl('bati-cephesi');

export const BC_COLORS = {
  bg: '#F8F5EE',
  surface: '#FFFFFF',
  surfaceWarm: '#FAF6EE',
  border: '#D6CCB8',
  navy: '#0F2544',
  text: '#0F172A',
  muted: '#334155',
  crimson: '#991B1B',
  crimsonSoft: '#FEF2F2',
  teal: '#0F766E',
  tealSoft: '#F0FDFA',
  amber: '#B45309',
  amberSoft: '#FFFBEB',
  success: '#047857',
  successSoft: '#ECFDF5',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic one-shot SFX trigger bound to cue activation during playback. */
export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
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
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Clean archival photo card: badge is ABOVE image (never overlaid), object-contain, SVG fallback on error. */
export function ArchivalPhotoCard({
  file,
  alt,
  caption,
  headerBadge,
  sourceNote,
  zoomT = 0,
  className = '',
  imgHeightClass = 'h-[290px]',
  isRepresentative = false,
}: {
  file: string;
  alt: string;
  caption?: string;
  headerBadge?: string;
  sourceNote?: string;
  zoomT?: number;
  className?: string;
  imgHeightClass?: string;
  isRepresentative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const scale = lerp(1, 1.06, clamp01(zoomT));
  const resolvedSrc = file.includes('/')
    ? videoAssetUrl(file)
    : `${BATI_ASSET_BASE}/${file}`;

  return (
    <div
      className={`rounded-2xl bg-white border border-[#D6CCB8] shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      {headerBadge && (
        <div className="mb-2 flex items-center justify-between gap-2 shrink-0">
          <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#FAF6EE] border border-[#D6CCB8] text-[15px] font-extrabold text-[#0F2544]">
            {headerBadge}
          </span>
          {isRepresentative && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-[13px] font-bold text-amber-900">
              Temsilî canlandırma
            </span>
          )}
        </div>
      )}
      <div
        className={`relative w-full ${imgHeightClass} shrink-0 rounded-xl bg-[#FAF6EE] border border-[#E6DEC8] overflow-hidden flex items-center justify-center`}
      >
        {!failed ? (
          <img
            src={resolvedSrc}
            alt={alt}
            loading="eager"
            onError={() => setFailed(true)}
            className="w-full h-full object-contain p-1"
            style={{ transform: `scale(${r2(scale)})` }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-4 gap-2">
            <Landmark className="w-10 h-10 text-[#991B1B]" />
            <span className="text-[18px] font-bold text-[#0F2544]">{alt}</span>
            <span className="text-[14px] font-semibold text-slate-600">Arşiv görseli yüklenemedi</span>
          </div>
        )}
      </div>
      {(caption || sourceNote) && (
        <div className="mt-2 px-1 text-center shrink-0">
          {caption && (
            <div className="text-[17px] font-bold text-slate-900 leading-snug">{caption}</div>
          )}
          {sourceNote && (
            <div className="text-[14px] font-semibold text-slate-600 mt-0.5">{sourceNote}</div>
          )}
        </div>
      )}
    </div>
  );
}

/** Sequential cue-revealed card (monotonic, never dumps all secondary cards at t=0). */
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

/** Clean standard scene wrapper using VideoStageFrame + CinematicCameraLayer. */
export function BatiSceneShell({
  ariaLabel,
  eyebrow,
  title,
  rightTag,
  thumbnail = false,
  cameraProgress = 0,
  cameraPreset = 'zoom-in',
  children,
}: {
  ariaLabel: string;
  eyebrow: string;
  title: string;
  rightTag?: string;
  thumbnail?: boolean;
  cameraProgress?: number;
  cameraPreset?: CinematicCameraPreset;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      thumbnail={thumbnail}
    >
      <CinematicCameraLayer
        progress={cameraProgress}
        preset={cameraPreset}
        zoomFrom={1.0}
        zoomTo={1.03}
        panXFrom={0}
        panXTo={0}
        panYFrom={0}
        panYTo={0}
      >
        <div className="absolute top-[130px] left-[52px] right-[52px] bottom-[92px] min-h-0 overflow-hidden">
          {children}
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Thin wrapper combining ParallaxDepthLayer and SceneRevealMask for layered historical graphics. */
export function LayeredReveal({
  revealProgress = 1,
  revealMode = 'wipe-right',
  depth = 0,
  progress = 0,
  className = '',
  children,
}: {
  revealProgress?: number;
  revealMode?: SceneRevealMode;
  depth?: number;
  progress?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ParallaxDepthLayer progress={progress} depth={depth} travelX={16} travelY={6} className={className}>
      <SceneRevealMask progress={revealProgress} mode={revealMode} className="w-full h-full">
        {children}
      </SceneRevealMask>
    </ParallaxDepthLayer>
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
    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#0F2544] text-white shadow-md">
      <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {value}
      </span>
      <span className="text-[18px] font-bold whitespace-nowrap">{label}</span>
      <div className="w-28 h-2.5 rounded-full bg-slate-700 overflow-hidden shrink-0">
        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r2(p * 100)}%` }} />
      </div>
    </div>
  );
}

/** Re-export CenteredAtlasMap for Anatolia & regional maps. */
export function AnatoliaAtlasMap({
  centerLon = 34.5,
  centerLat = 39.2,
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

/** Projected city/front marker on CenteredAtlasMap with safe pill sizing. */
export function MapPin({
  lon,
  lat,
  centerLon = 34.5,
  centerLat = 39.2,
  zoom = 4.6,
  label,
  t = 1,
  color = '#991B1B',
  pulse = false,
  dyLabel = -22,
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
  const w = Math.max(96, label.length * 10.6 + 26);
  const rawRectX = anchor === 'start' ? x - 12 : anchor === 'end' ? x - w + 12 : x - w / 2;
  const rectX = Math.max(14, Math.min(1266 - w, rawRectX));
  const rectY = Math.max(14, Math.min(676, y + dyLabel - 15));
  const textX = rectX + w / 2;
  const textY = rectY + 20;

  return (
    <g style={{ opacity: r2(p) }}>
      {pulse && <circle cx={r2(x)} cy={r2(y)} r={20} fill={color} opacity="0.22" />}
      <circle cx={r2(x)} cy={r2(y)} r={7.5} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
      <rect
        x={r2(rectX)}
        y={r2(rectY)}
        width={r2(w)}
        height="30"
        rx="15"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="2"
      />
      <text
        x={r2(textX)}
        y={r2(textY)}
        textAnchor="middle"
        fill="#0F172A"
        fontSize="16"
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
  centerLon = 34.5,
  centerLat = 39.2,
  zoom = 4.6,
  t = 1,
  color = '#0F766E',
  strokeWidth = 5,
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
      strokeDasharray={dashed ? '10 8' : '900'}
      strokeDashoffset={dashed ? '0' : r2(900 * (1 - p))}
    />
  );
}
