'use client';

import React, { useEffect, useRef } from 'react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic, lerp } from '../../timeline';

export const ASSET_BASE = videoAssetUrl('bir-peygamber-taniyorum-hz-suayb-a-s');

export const SUAYB_COLORS = {
  bg: '#F8F5EE',
  surface: '#FFFFFF',
  surfaceWarm: '#FAF6EE',
  border: '#D6CCB8',
  text: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  amber: '#B45309',
  amberSoft: '#FEF3C7',
  crimson: '#991B1B',
  crimsonSoft: '#FEE2E2',
  success: '#059669',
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

/** Clean archival photo card with object-contain and top header badge (never overlays photo). */
export function PhotoFrame({
  file,
  alt,
  footer,
  badge,
  zoomT = 0,
  className = '',
  imgHeightClass = 'h-[240px]',
}: {
  file: string;
  alt: string;
  footer?: string;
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
        <div className="mb-2 flex items-center justify-between shrink-0">
          <span className="px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D6CCB8] text-[13px] font-extrabold text-slate-900">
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
          className="w-full h-full object-contain p-1"
          style={{ transform: `scale(${r2(scale)})` }}
        />
      </div>
      {footer && (
        <div className="mt-2 px-1 text-[14px] font-bold text-slate-800 leading-snug text-center shrink-0">
          {footer}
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
  secondsLeft,
  progress,
}: {
  label?: string;
  secondsLeft: number;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-white text-slate-900 shadow-lg border-2 border-amber-500">
      <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[17px] font-extrabold tracking-tight whitespace-nowrap text-slate-900">
        {label}
      </span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-100 overflow-hidden shrink-0 border border-amber-300">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(8, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/** Geometric balance scale SVG (uses only rect, line, circle — zero clipart paths). */
export function BalanceScaleDiagram({
  tiltDeg = 0,
  leftLabel = 'Ürün',
  rightLabel = 'Ağırlık',
  statusColor = '#0F766E',
  statusText = 'Dengede',
}: {
  tiltDeg?: number;
  leftLabel?: string;
  rightLabel?: string;
  statusColor?: string;
  statusText?: string;
}) {
  const rad = (tiltDeg * Math.PI) / 180;
  const armHalf = 115;
  const dx = Math.round(Math.cos(rad) * armHalf * 100) / 100;
  const dy = Math.round(Math.sin(rad) * armHalf * 100) / 100;
  const cx = 180;
  const pivotY = 82;
  const lx = Number((cx - dx).toFixed(2));
  const ly = Number((pivotY - dy).toFixed(2));
  const rx = Number((cx + dx).toFixed(2));
  const ry = Number((pivotY + dy).toFixed(2));

  return (
    <svg viewBox="0 0 360 220" className="w-full h-full" aria-hidden="true">
      {/* Base & Pillar */}
      <rect x="112" y="188" width="136" height="14" rx="7" fill="#334155" />
      <rect x="174" y="82" width="12" height="108" rx="6" fill="#475569" />
      <circle cx={cx} cy={pivotY} r="10" fill={statusColor} stroke="#FFFFFF" strokeWidth="3" />

      {/* Beam */}
      <line
        x1={lx}
        y1={ly}
        x2={rx}
        y2={ry}
        stroke="#0F172A"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Left Pan */}
      <line x1={lx} y1={ly} x2={lx - 28} y2={ly + 52} stroke="#64748B" strokeWidth="2.5" />
      <line x1={lx} y1={ly} x2={lx + 28} y2={ly + 52} stroke="#64748B" strokeWidth="2.5" />
      <rect x={lx - 38} y={ly + 52} width="76" height="12" rx="6" fill="#0F766E" />
      <rect x={lx - 22} y={ly + 28} width="44" height="22" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
      <text x={lx} y={ly + 82} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
        {leftLabel}
      </text>

      {/* Right Pan */}
      <line x1={rx} y1={ry} x2={rx - 28} y2={ry + 52} stroke="#64748B" strokeWidth="2.5" />
      <line x1={rx} y1={ry} x2={rx + 28} y2={ry + 52} stroke="#64748B" strokeWidth="2.5" />
      <rect x={rx - 38} y={ry + 52} width="76" height="12" rx="6" fill={statusColor} />
      <rect x={rx - 18} y={ry + 30} width="36" height="20" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
      <text x={rx} y={ry + 82} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
        {rightLabel}
      </text>

      {/* Status Pill */}
      <rect x="115" y="18" width="130" height="30" rx="15" fill="#FFFFFF" stroke={statusColor} strokeWidth="2" />
      <text x="180" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill={statusColor}>
        {statusText}
      </text>
    </svg>
  );
}
