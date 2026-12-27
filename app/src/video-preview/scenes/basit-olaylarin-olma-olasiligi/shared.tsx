'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('basit-olaylarin-olma-olasiligi');

export const MATH_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  blueText: '#1D4ED8',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  amberText: '#B45309',
  green: '#059669',
  greenSoft: '#D1FAE5',
  greenText: '#047857',
  red: '#E11D48',
  redSoft: '#FFE4E6',
  redText: '#BE123C',
  slateDark: '#1E293B',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic one-shot SFX trigger bound to cue activation during playback. */
export type MathSfxKind = ShortEventSfxKind | 'whoosh' | 'correct' | 'wrong';

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: MathSfxKind,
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
        const mapped: ShortEventSfxKind =
          kind === 'correct' ? 'victory' : kind === 'wrong' ? 'impact' : kind;
        const p = kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Shared 1280x720 stage wrapper with Matematik theme. */
export function MathStage({
  ariaLabel,
  eyebrow = '8. Sınıf · Matematik · Olasılık',
  title,
  tag,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  tag?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="matematik"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={tag}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Sequential reveal wrapper driven strictly by cue progress (no t=0 flicker). */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 12,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${offsetY}px)`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Centered HTML/CSS thinking countdown timer (height 48px), placed safely above y >= 635. */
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
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-amber-50 text-amber-950 shadow-md border-2 border-amber-400">
      <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-200 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/** Clean framed real photograph card with strict overflow protection and zero cropping. */
export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  className = '',
  imgClassName = 'object-contain',
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        <img src={src} alt={alt} className={`w-full h-full rounded-xl ${imgClassName}`} />
      </div>
      {(label || sublabel) && (
        <div className="px-4 py-2.5 bg-white border-t border-slate-100 shrink-0">
          {label && <div className="text-[18px] font-extrabold text-slate-900 leading-tight">{label}</div>}
          {sublabel && <div className="text-[15px] font-semibold text-slate-600 mt-0.5">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}

/** Clear typographic fraction display with high contrast. */
export function FractionDisplay({
  numerator,
  denominator,
  size = 'lg',
  color = 'text-slate-900',
  barColor = 'bg-slate-800',
}: {
  numerator: React.ReactNode;
  denominator: React.ReactNode;
  size?: 'md' | 'lg' | 'xl';
  color?: string;
  barColor?: string;
}) {
  const numCls =
    size === 'xl'
      ? 'text-[52px] font-black leading-none'
      : size === 'lg'
        ? 'text-[38px] font-black leading-none'
        : 'text-[26px] font-extrabold leading-none';
  const barCls = size === 'xl' ? 'h-[4px] my-2.5' : size === 'lg' ? 'h-[3px] my-2' : 'h-[2.5px] my-1.5';
  return (
    <div className={`inline-flex flex-col items-center justify-center px-3 ${color}`}>
      <div className={numCls}>{numerator}</div>
      <div className={`w-full min-w-[44px] rounded-full ${barCls} ${barColor}`} />
      <div className={numCls}>{denominator}</div>
    </div>
  );
}

/** Clean standard 6-sided die face with pips (1..6). */
export function DieFace({
  value,
  size = 64,
  highlighted = false,
  dimmed = false,
  accent = 'blue',
}: {
  value: 1 | 2 | 3 | 4 | 5 | 6;
  size?: number;
  highlighted?: boolean;
  dimmed?: boolean;
  accent?: 'blue' | 'green' | 'red';
}) {
  const pipsMap: Record<number, number[]> = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };
  const activePips = pipsMap[value] || [];
  const borderColor = highlighted
    ? accent === 'green'
      ? 'border-emerald-600 bg-emerald-50 ring-4 ring-emerald-200'
      : accent === 'red'
        ? 'border-rose-600 bg-rose-50 ring-4 ring-rose-200'
        : 'border-blue-600 bg-blue-50 ring-4 ring-blue-200'
    : 'border-slate-300 bg-white';
  const pipColor = highlighted
    ? accent === 'green'
      ? 'bg-emerald-700'
      : accent === 'red'
        ? 'bg-rose-700'
        : 'bg-blue-700'
    : 'bg-slate-800';

  return (
    <div
      className={`rounded-2xl border-2 grid grid-cols-3 grid-rows-3 p-2.5 gap-1 shadow-sm transition-all duration-300 ${borderColor}`}
      style={{
        width: size,
        height: size,
        opacity: dimmed ? 0.38 : 1,
      }}
    >
      {Array.from({ length: 9 }).map((_, idx) => (
        <div key={idx} className="flex items-center justify-center">
          {activePips.includes(idx) && (
            <span
              className={`rounded-full ${pipColor}`}
              style={{ width: Math.max(7, Math.round(size * 0.16)), height: Math.max(7, Math.round(size * 0.16)) }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
