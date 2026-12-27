'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '../../videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon');

export const GAS_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  // Zorunlu değişken renk kodlaması
  pressure: '#1D4ED8',      // Basınç (P): Koyu mavi
  pressureSoft: '#DBEAFE',
  pressureText: '#1E3A8A',
  volume: '#0D9488',        // Hacim (V): Turkuaz
  volumeSoft: '#CCFBF1',
  volumeText: '#115E59',
  temperature: '#EA580C',   // Sıcaklık (T): Turuncu
  temperatureSoft: '#FFEDD5',
  temperatureText: '#9A3412',
  moles: '#7C3AED',         // Mol sayısı (n): Mor
  molesSoft: '#EDE9FE',
  molesText: '#5B21B6',
  // Tanecik & süreç renkleri
  particleBlue: '#2563EB',
  particleSky: '#0284C7',
  particlePurple: '#7C3AED',
  diffusionOrange: '#F97316',
  diffusionSoft: '#FFEDD5',
  effusionTeal: '#0D9488',
  effusionSoft: '#CCFBF1',
  formulaNavy: '#0F172A',
  amber: '#D97706',
  amberSoft: '#FFFBEB',
  amberText: '#B45309',
  red: '#E11D48',
  redSoft: '#FFF1F2',
  redText: '#BE123C',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export function n2(n: number): number {
  return Number(n.toFixed(2));
}

export type GasSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

export function useGasSfx(
  active: boolean,
  isPlaying: boolean,
  kind: GasSfxKind,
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
        const mapped: ShortEventSfxKind =
          kind === 'soft-pop'
            ? 'pop'
            : kind === 'correct'
              ? 'victory'
              : kind === 'soft-alert' || kind === 'wrong'
                ? 'impact'
                : kind;
        const p = kind === 'soft-alert' || kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

export function GasStage({
  ariaLabel,
  eyebrow,
  title,
  tag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  tag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={tag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

export function CueReveal({
  visible,
  children,
  className = '',
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ThinkTimerPill({
  active,
  remainingSec,
  label = 'Düşünme Süresi',
}: {
  active: boolean;
  remainingSec: number;
  label?: string;
}) {
  if (!active) return null;
  const secs = Math.max(0, Math.round(remainingSec));
  return (
    <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-sm">
      <Clock className="w-5 h-5 text-amber-700" />
      <span className="text-[18px] font-bold">{label}</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white text-[18px] font-black">
        {secs}
      </span>
    </div>
  );
}

export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  fit = 'contain',
  className = '',
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  return (
    <div
      className={`min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      {label ? (
        <div className="shrink-0 px-4 py-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
          <span className="text-[16px] font-bold text-slate-900">{label}</span>
          {sublabel ? (
            <span className="text-[13px] font-semibold text-slate-600">{sublabel}</span>
          ) : null}
        </div>
      ) : null}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${fit === 'cover' ? 'object-cover rounded-xl' : 'object-contain rounded-xl'}`}
        />
      </div>
    </div>
  );
}

/** Deterministic triangle-wave bounce coordinate inside [min, max] */
export function reflectCoord(raw: number, min: number, max: number): { pos: number; dir: 1 | -1 } {
  const span = Math.max(1, max - min);
  const period = span * 2;
  const mod = ((raw - min) % period + period) % period;
  if (mod <= span) {
    return { pos: min + mod, dir: 1 };
  }
  return { pos: min + (period - mod), dir: -1 };
}

interface ParticleSeed {
  x0: number;
  y0: number;
  vx: number;
  vy: number;
}

const PARTICLE_SEEDS: ParticleSeed[] = [
  { x0: 0.14, y0: 0.22, vx: 112, vy: 84 },
  { x0: 0.38, y0: 0.68, vx: -96, vy: 118 },
  { x0: 0.72, y0: 0.31, vx: 124, vy: -92 },
  { x0: 0.85, y0: 0.76, vx: -108, vy: -86 },
  { x0: 0.51, y0: 0.18, vx: 88, vy: 126 },
  { x0: 0.26, y0: 0.49, vx: -120, vy: -74 },
  { x0: 0.63, y0: 0.55, vx: 102, vy: 98 },
  { x0: 0.19, y0: 0.81, vx: 116, vy: -104 },
  { x0: 0.44, y0: 0.39, vx: -92, vy: 110 },
  { x0: 0.78, y0: 0.16, vx: -114, vy: 90 },
  { x0: 0.33, y0: 0.14, vx: 98, vy: -116 },
  { x0: 0.58, y0: 0.84, vx: -86, vy: -112 },
  { x0: 0.89, y0: 0.47, vx: -128, vy: 76 },
  { x0: 0.11, y0: 0.59, vx: 106, vy: 102 },
  { x0: 0.68, y0: 0.72, vx: 94, vy: -122 },
  { x0: 0.47, y0: 0.62, vx: 118, vy: 80 },
];

export function GasParticleGroup({
  boxX,
  boxY,
  boxW,
  boxH,
  count = 12,
  radius = 6,
  timeSec,
  speedMul = 1,
  color = GAS_COLORS.particleBlue,
  altColor,
  showVectors = false,
  showWallHits = false,
}: {
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  count?: number;
  radius?: number;
  timeSec: number;
  speedMul?: number;
  color?: string;
  altColor?: string;
  showVectors?: boolean;
  showWallHits?: boolean;
}) {
  const minX = boxX + radius + 3;
  const maxX = Math.max(minX + 4, boxX + boxW - radius - 3);
  const minY = boxY + radius + 3;
  const maxY = Math.max(minY + 4, boxY + boxH - radius - 3);

  const items = [];
  for (let i = 0; i < Math.min(count, PARTICLE_SEEDS.length); i++) {
    const seed = PARTICLE_SEEDS[i];
    const startX = minX + seed.x0 * (maxX - minX);
    const startY = minY + seed.y0 * (maxY - minY);
    const rx = reflectCoord(startX + seed.vx * speedMul * timeSec, minX, maxX);
    const ry = reflectCoord(startY + seed.vy * speedMul * timeSec, minY, maxY);
    const cx = n2(rx.pos);
    const cy = n2(ry.pos);
    const fill = altColor && i % 2 === 1 ? altColor : color;

    const nearWall =
      showWallHits &&
      (cx - minX < 5 || maxX - cx < 5 || cy - minY < 5 || maxY - cy < 5);

    const vxSign = (seed.vx >= 0 ? 1 : -1) * rx.dir;
    const vySign = (seed.vy >= 0 ? 1 : -1) * ry.dir;
    const vLen = Math.min(22, 8 + 7 * speedMul);
    const tx = n2(cx + vxSign * vLen * 0.72);
    const ty = n2(cy + vySign * vLen * 0.72);

    items.push(
      <g key={i}>
        {nearWall && (
          <circle
            cx={cx}
            cy={cy}
            r={radius + 6}
            fill="none"
            stroke={GAS_COLORS.pressure}
            strokeWidth={2}
            opacity={0.75}
          />
        )}
        {showVectors && (
          <line
            x1={cx}
            y1={cy}
            x2={tx}
            y2={ty}
            stroke={fill}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.7}
          />
        )}
        <circle cx={cx} cy={cy} r={radius} fill={fill} stroke="#FFFFFF" strokeWidth={1.2} />
      </g>
    );
  }

  return <g>{items}</g>;
}
