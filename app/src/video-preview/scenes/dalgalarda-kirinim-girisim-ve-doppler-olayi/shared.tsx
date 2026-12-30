'use client';

import React from 'react';
import { Timer } from 'lucide-react';
import { clamp01, cueRemainingSec, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

/** Deterministic 2-decimal rounding for SSR/CSR hydration parity. */
export function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Deterministic SVG sine-wave path string (SSR safe). */
export function buildSinePath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amplitude: number,
  wavelength: number,
  phaseRad: number,
  samples = 72
): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = xStart + (xEnd - xStart) * t;
    const y = yCenter - Math.sin((x / wavelength) * Math.PI * 2 - phaseRad) * amplitude;
    pts.push(`${i === 0 ? 'M' : 'L'} ${r2(x)} ${r2(y)}`);
  }
  return pts.join(' ');
}

/** Sequential reveal wrapper synced strictly to spoken cues (never flickers at t=0). */
export function CueReveal({
  visible,
  progress = 1,
  yOffset = 14,
  dimWhenHidden = false,
  className = '',
  style,
  children,
}: {
  visible: boolean;
  progress?: number;
  yOffset?: number;
  dimWhenHidden?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const t = visible ? easeOutCubic(clamp01(progress)) : 0;
  const opacity = dimWhenHidden ? (visible ? 0.3 + t * 0.7 : 0.3) : t;
  const ty = dimWhenHidden ? 0 : (1 - t) * yOffset;
  return (
    <div
      className={className}
      style={{
        opacity: r2(opacity),
        transform: `translate3d(0, ${r2(ty)}px, 0)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Small high-contrast label badge for physics diagrams. */
export function WaveBadge({
  text,
  tone = 'teal',
  className = '',
}: {
  text: string;
  tone?: 'teal' | 'sky' | 'amber' | 'rose' | 'indigo' | 'slate';
  className?: string;
}) {
  const tones = {
    teal: 'bg-teal-50 border-teal-300 text-teal-900',
    sky: 'bg-sky-50 border-sky-300 text-sky-900',
    amber: 'bg-amber-50 border-amber-300 text-amber-950',
    rose: 'bg-rose-50 border-rose-300 text-rose-900',
    indigo: 'bg-indigo-50 border-indigo-300 text-indigo-900',
    slate: 'bg-slate-100 border-slate-300 text-slate-800',
  };
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1 rounded-full border text-[18px] font-extrabold tracking-tight ${tones[tone]} ${className}`}
    >
      {text}
    </span>
  );
}

/** Clean thinking countdown pill placed strictly clear of text and y >= 635 subtitle zone. */
export function ThinkTimerPill({
  props,
  answerPhrase,
  fallbackProgress,
  pauseSec = 4,
  label = 'Düşünme Süresi',
}: {
  props: PreviewSceneProps;
  answerPhrase: string;
  fallbackProgress: number;
  pauseSec?: number;
  label?: string;
}) {
  const answered = hasReachedCue(props, answerPhrase, fallbackProgress);
  const rem = cueRemainingSec(props, answerPhrase, fallbackProgress);
  if (answered) return null;
  const display = rem > 0 ? Math.min(pauseSec, Math.ceil(rem)) : pauseSec;
  const ratio = clamp01(1 - rem / Math.max(1, pauseSec));
  return (
    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-50 border-2 border-amber-400 shadow-sm text-amber-950">
      <Timer className="w-5 h-5 text-amber-700 shrink-0" />
      <span className="text-[18px] font-extrabold">{label}</span>
      <span className="w-24 h-2.5 rounded-full bg-amber-200 overflow-hidden">
        <span
          className="block h-full bg-amber-600 rounded-full"
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </span>
      <span className="text-[20px] font-black tabular-nums w-7 text-right">{display}s</span>
    </div>
  );
}

/** Light-theme safe outer frame for wave tank panels. */
export const TANK_FRAME =
  'rounded-2xl border-2 border-sky-200 bg-white/95 shadow-sm overflow-hidden';

/** Optical dark experiment window (only used inside light theme for laser/light/space scenes). */
export const OPTIC_WINDOW =
  'rounded-2xl border-2 border-slate-300 bg-[#0F172A] shadow-md overflow-hidden';

/** Shared main stage content area leaving room for title band (y<=122) and subtitles (y>=635). */
export const STAGE_BOX = 'absolute top-[130px] left-[52px] right-[52px] bottom-[92px]';
export const STAGE_BOX_CAPTION = 'absolute top-[130px] left-[52px] right-[52px] bottom-[144px]';
