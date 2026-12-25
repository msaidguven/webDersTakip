'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  EURASIA_LAND_PATHS,
  EURASIA_MAJOR_LAKES,
  EURASIA_RIVER_PATHS,
  projectLonLat,
} from '../../../../studio/data/eurasiaGeoData';
import { playShortEventSfx, type ShortEventSfxKind } from '../../sfx';

export const FONT_FAMILY =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export const PALETTE = {
  // v2.0 modern light theme
  bgTop: '#F4F6FA',
  bgBottom: '#EDF1F7',
  surface: '#FFFFFF',
  surfaceSoft: '#EBF0F7',
  ink: '#0F172A',
  body: '#334155',
  muted: '#475569',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  // Primary Türkistan / Tarih accent: deep turquoise / petrol blue
  petrol: '#0F766E',
  petrolDark: '#115E59',
  petrolSoft: '#F0FDFA',
  petrolBorder: '#5EEAD4',
  turq: '#0E7490',
  turqSoft: '#ECFEFF',
  turqBorder: '#67E8F9',
  // Secondary semantic colors
  info: '#0284C7',
  infoDark: '#0369A1',
  infoSoft: '#E0F2FE',
  result: '#059669',
  resultDark: '#047857',
  resultSoft: '#ECFDF5',
  warn: '#D97706',
  warnDark: '#B45309',
  warnSoft: '#FFFBEB',
  warnBorder: '#FCD34D',
  error: '#E11D48',
  errorDark: '#BE123C',
  errorSoft: '#FFF1F2',
  // Slate / neutral accents for maps & stone
  stone: '#64748B',
  stoneLight: '#94A3B8',
  stoneSoft: '#F1F5F9',
  parchment: '#FBF7EE',
  parchmentBorder: '#E5D5B5',
  gold: '#B45309',
  goldBright: '#D97706',
  goldSoft: '#FEF3C7',
} as const;

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Smooth stroke-dasharray helper for SVG path drawing */
export function drawDash(length: number, progress: number): { strokeDasharray: string; strokeDashoffset: number } {
  const clamped = Math.max(0, Math.min(1, progress));
  return {
    strokeDasharray: `${length} ${length}`,
    strokeDashoffset: round2(length * (1 - clamped)),
  };
}

/** Subtle historical documentary light backdrop with hairline grid & soft map tint */
export function SceneBackdrop({
  id,
  accent = PALETTE.petrol,
  secondary = PALETTE.info,
  variant = 'grid',
}: {
  id: string;
  accent?: string;
  secondary?: string;
  variant?: 'grid' | 'map' | 'paper' | 'arch';
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={variant === 'paper' ? '#F6F5F0' : PALETTE.bgTop} />
          <stop offset="60%" stopColor={PALETTE.bgBottom} />
          <stop offset="100%" stopColor="#E6ECF5" />
        </linearGradient>
        <radialGradient id={`glowA-${id}`} cx="85%" cy="14%" r="48%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.09" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`glowB-${id}`} cx="14%" cy="84%" r="46%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.08" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowA-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowB-${id})`} />
      {variant === 'grid' && (
        <g opacity="0.045">
          {Array.from({ length: 17 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 80} y1="0" x2={i * 80} y2="720" stroke={accent} strokeWidth="1" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 80} x2="1280" y2={i * 80} stroke={accent} strokeWidth="1" />
          ))}
        </g>
      )}
      {variant === 'map' && (
        <g opacity="0.07" fill="none" stroke={accent} strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`lon-${i}`} x1={64 + i * 115} y1="0" x2={64 + i * 115} y2="720" strokeDasharray="4 6" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <path
              key={`lat-${i}`}
              d={`M 0 ${90 + i * 95} Q 640 ${70 + i * 95} 1280 ${90 + i * 95}`}
              strokeDasharray="4 6"
            />
          ))}
        </g>
      )}
      {variant === 'paper' && (
        <g opacity="0.055" fill="none" stroke={PALETTE.gold} strokeWidth="1">
          <rect x="44" y="34" width="1192" height="652" rx="18" />
          <rect x="52" y="42" width="1176" height="636" rx="14" strokeDasharray="6 6" />
        </g>
      )}
      {variant === 'arch' && (
        <g opacity="0.06" fill="none" stroke={accent} strokeWidth="1.2">
          <circle cx="1160" cy="120" r="140" />
          <circle cx="1160" cy="120" r="98" strokeDasharray="6 6" />
          <circle cx="110" cy="610" r="120" />
        </g>
      )}
    </g>
  );
}

/**
 * Clean v2.0 header band occupying safe zone y: 55..125.
 * Uses hairline divider and high-contrast #0F172A typography.
 */
export function SceneHeader({
  eyebrow,
  title,
  accent = PALETTE.petrol,
  rightTag,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  rightTag?: string;
}) {
  return (
    <g transform="translate(64, 48)">
      <rect x="0" y="6" width="6" height="58" rx="3" fill={accent} />
      <text
        x="20"
        y="24"
        fill={accent}
        fontSize="18"
        fontWeight="800"
        letterSpacing="0.8"
        fontFamily={FONT_FAMILY}
      >
        {eyebrow.toLocaleUpperCase('tr-TR')}
      </text>
      <text
        x="20"
        y="60"
        fill={PALETTE.ink}
        fontSize={title.length > 36 ? 32 : 36}
        fontWeight="900"
        fontFamily={FONT_FAMILY}
      >
        {title}
      </text>
      {rightTag && (
        <g transform="translate(932, 16)">
          <rect
            x="0"
            y="0"
            width="220"
            height="36"
            rx="18"
            fill={PALETTE.surface}
            stroke={PALETTE.border}
            strokeWidth="1.5"
          />
          <text
            x="110"
            y="24"
            textAnchor="middle"
            fill={PALETTE.muted}
            fontSize="18"
            fontWeight="700"
            fontFamily={FONT_FAMILY}
          >
            {rightTag}
          </text>
        </g>
      )}
      <line x1="0" y1="76" x2="1152" y2="76" stroke={PALETTE.border} strokeWidth="1.5" />
    </g>
  );
}

/**
 * Centered pill label or tag (minimum 18px text for mobile readability).
 */
export function InfoPill({
  x,
  y,
  w,
  h = 40,
  text,
  fill = PALETTE.ink,
  textColor = '#FFFFFF',
  stroke,
  fontSize = 18,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  text: string;
  fill?: string;
  textColor?: string;
  stroke?: string;
  fontSize?: number;
}) {
  return (
    <g transform={`translate(${round2(x)}, ${round2(y)})`}>
      <rect
        x="0"
        y="0"
        width={w}
        height={h}
        rx={h / 2}
        fill={fill}
        stroke={stroke || 'none'}
        strokeWidth={stroke ? 1.8 : 0}
      />
      <text
        x={w / 2}
        y={round2(h / 2 + fontSize * 0.34)}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        {text}
      </text>
    </g>
  );
}

/**
 * Centered concise caption strip kept strictly in y: 500..540 range.
 */
export function SceneCaption({
  y = 524,
  text,
  color = PALETTE.body,
}: {
  y?: number;
  text: string;
  color?: string;
}) {
  return (
    <text
      x="640"
      y={y}
      textAnchor="middle"
      fill={color}
      fontSize="24"
      fontWeight="700"
      fontFamily={FONT_FAMILY}
    >
      {text}
    </text>
  );
}

/**
 * Centered countdown badge (height 48px, centered at `y`).
 * Always place >= 48px below any centered <text x="640" /> above it
 * and keep y <= 592 to stay well clear of the subtitle zone (y >= 635).
 */
export function ThinkTimer({
  y = 582,
  label = 'Düşün',
  active = true,
  accent = PALETTE.petrol,
  secondsLeft,
}: {
  y?: number;
  label?: string;
  active?: boolean;
  accent?: string;
  secondsLeft?: number;
}) {
  if (!active) return null;
  const display =
    typeof secondsLeft === 'number' && secondsLeft > 0
      ? `${label} · ${secondsLeft}`
      : label;
  const w = Math.max(220, display.length * 12 + 64);
  return (
    <g transform={`translate(${round2(640 - w / 2)}, ${round2(y - 24)})`}>
      <rect
        x="0"
        y="0"
        width={w}
        height="48"
        rx="24"
        fill={PALETTE.surface}
        stroke={accent}
        strokeWidth="2.5"
      />
      <circle cx="28" cy="24" r="11" fill={accent} />
      <text
        x="28"
        y="30"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="900"
        fontFamily={FONT_FAMILY}
      >
        ?
      </text>
      <text
        x={round2(w / 2 + 12)}
        y="30"
        textAnchor="middle"
        fill={PALETTE.ink}
        fontSize="19"
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        {display}
      </text>
    </g>
  );
}

/** Plays a one-shot soft SFX only while actively playing and only once per key activation. */
export function useCueSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind,
  key: string,
  volume = 0.22,
  pitchMul = 1
) {
  const firedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!active) {
      firedRef.current = null;
      return;
    }
    if (isPlaying && firedRef.current !== key) {
      firedRef.current = key;
      playShortEventSfx(kind, volume, pitchMul);
    }
  }, [active, isPlaying, kind, key, volume, pitchMul]);
}

/**
 * Responsive 1280x720 HTML/CSS documentary cinema stage that scales proportionally
 * inside any 16:9 viewport (thumbnails, mobile, 1280x720, 1920x1080).
 */
export function CinemaStage1280({
  children,
  ariaLabel,
  background = 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 65%, #E4ECF5 100%)',
}: {
  children: React.ReactNode;
  ariaLabel: string;
  background?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={ariaLabel}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ background }}
    >
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Projects geographic (lon, lat) into our 1280x720 documentary map viewport
 * using Natural Earth 50m Mercator coordinates from eurasiaGeoData.ts.
 */
export function geoTo1280(lon: number, lat: number): [number, number] {
  const [x1920, y1080] = projectLonLat(lon, lat);
  return [round2((x1920 / 1920) * 1280), round2((y1080 / 1080) * 720)];
}

/**
 * Real Natural Earth 50m Eurasia topographic vector map (1920x1080 -> scaled to 1280x720).
 * Replaces crude hand-coded SVG blobs with accurate coastlines, Caspian Sea, Baikal & rivers.
 */
export function RealEurasiaMapLayer({
  cameraScale = 1,
  cameraOriginX = 640,
  cameraOriginY = 360,
  children,
}: {
  cameraScale?: number;
  cameraOriginX?: number;
  cameraOriginY?: number;
  children?: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="real-sea-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4EFF7" />
          <stop offset="100%" stopColor="#D3E5F2" />
        </linearGradient>
        <linearGradient id="real-land-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAF8" />
          <stop offset="55%" stopColor="#EFF4F0" />
          <stop offset="100%" stopColor="#E5EDE7" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1280" height="720" fill="url(#real-sea-grad)" />

      {/* Subtle cartographic lat/lon graticule */}
      <g opacity="0.22" stroke="#64748B" strokeWidth="0.8" strokeDasharray="4 6">
        {[160, 320, 480, 640, 800, 960, 1120].map((gx) => (
          <line key={`gx-${gx}`} x1={gx} y1="0" x2={gx} y2="720" />
        ))}
        {[120, 240, 360, 480, 600].map((gy) => (
          <line key={`gy-${gy}`} x1="0" y1={gy} x2="1280" y2={gy} />
        ))}
      </g>

      {/* Camera-transformed real Eurasia landmass, lakes, rivers, and custom overlays */}
      <g
        transform={`translate(${round2(cameraOriginX)}, ${round2(cameraOriginY)}) scale(${round2(cameraScale)}) translate(${round2(-cameraOriginX)}, ${round2(-cameraOriginY)})`}
      >
        {/* Natural Earth 50m Landmasses (scaled 1920x1080 -> 1280x720) */}
        <g transform="scale(0.666667)">
          {EURASIA_LAND_PATHS.map((d, idx) => (
            <path
              key={`land-${idx}`}
              d={d}
              fill="url(#real-land-grad)"
              stroke="#94A3B8"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          ))}
          {/* Rivers */}
          {EURASIA_RIVER_PATHS.map((d, idx) => (
            <path
              key={`riv-${idx}`}
              d={d}
              fill="none"
              stroke="#93C5FD"
              strokeWidth="1.4"
              opacity="0.55"
            />
          ))}
          {/* Major Lakes (Caspian Sea, Lake Baikal, Aral Sea, Balkhash) */}
          {EURASIA_MAJOR_LAKES.map((lake, idx) => (
            <path
              key={`lake-${idx}`}
              d={lake.d}
              fill="#BAE6FD"
              stroke="#0284C7"
              strokeWidth="1.6"
            />
          ))}
        </g>

        {/* Custom scene geo overlays in 1280x720 coordinates */}
        {children}
      </g>
    </svg>
  );
}
