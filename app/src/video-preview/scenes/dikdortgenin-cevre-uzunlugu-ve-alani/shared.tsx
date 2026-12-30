'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F1F5F9',
  border: '#CBD5E1',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  blueText: '#1D4ED8',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  tealText: '#0F766E',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  amberText: '#B45309',
  green: '#059669',
  greenSoft: '#D1FAE5',
  greenText: '#047857',
  red: '#E11D48',
  redSoft: '#FFE4E6',
  redText: '#BE123C',
  indigo: '#4F46E5',
  indigoSoft: '#E0E7FF',
  indigoText: '#4338CA',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type RectSfxKind = ShortEventSfxKind | 'whoosh' | 'correct' | 'wrong';

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: RectSfxKind,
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
          kind === 'correct' ? 'victory' : kind === 'wrong' ? 'impact' : kind;
        const p = kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Shared 1280x720 stage wrapper with Matematik theme. */
export function RectStage({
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
      theme="matematik"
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

/** Sequential reveal wrapper driven strictly by cue state (no t=0 flicker). */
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

/** Clean formula display pill with high contrast. */
export function FormulaBadge({
  children,
  tone = 'blue',
  className = '',
}: {
  children: React.ReactNode;
  tone?: 'blue' | 'teal' | 'amber' | 'green' | 'red' | 'slate';
  className?: string;
}) {
  const toneCls =
    tone === 'green'
      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
      : tone === 'teal'
        ? 'bg-teal-50 border-teal-300 text-teal-900'
        : tone === 'amber'
          ? 'bg-amber-50 border-amber-300 text-amber-900'
          : tone === 'red'
            ? 'bg-rose-50 border-rose-300 text-rose-900'
            : tone === 'slate'
              ? 'bg-white border-slate-300 text-slate-900'
              : 'bg-blue-50 border-blue-300 text-blue-900';
  return (
    <div
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl border-2 shadow-sm font-black tracking-tight ${toneCls} ${className}`}
    >
      {children}
    </div>
  );
}
