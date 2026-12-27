'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const MAT_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderStrong: '#94A3B8',
  text: '#0F172A',
  muted: '#475569',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  blueDark: '#1E40AF',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  tealDark: '#0F766E',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  amberDark: '#B45309',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  roseDark: '#BE123C',
  indigo: '#4F46E5',
  indigoSoft: '#E0E7FF',
  dark: '#0F172A',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type MatSfxKind = ShortEventSfxKind | 'whoosh' | 'soft-pop' | 'correct' | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useMatSfx(
  active: boolean,
  isPlaying: boolean,
  kind: MatSfxKind,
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
      } else if (kind === 'soft-pop') {
        playShortEventSfx('pop', volume, pitchMul);
      } else if (kind === 'correct') {
        playShortEventSfx('victory', volume, pitchMul);
      } else if (kind === 'wrong') {
        playShortEventSfx('impact', volume, 0.75);
      } else {
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/**
 * Shared 1280x720 stage wrapper using VideoStageFrame (theme="matematik").
 * Reserves y: 40..118 for header, y: 132..576 (bottom-[144px]) for content,
 * y: 590 for optional caption, and y >= 635 for subtitles.
 */
export function MatematikStage({
  ariaLabel,
  eyebrow = '6. Sınıf · Matematik',
  title,
  rightTag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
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
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Monotonic cue-gated reveal wrapper (never flickers or pre-reveals answers). */
export function CueReveal({
  visible,
  offsetY = 14,
  className = '',
  style,
  children,
}: {
  visible: boolean;
  offsetY?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${offsetY}px)`,
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Deterministic 3-2-1 thinking countdown bar.
 * Positioned at y = 550 (safe above caption at y=590 and subtitles at y>=635).
 */
export function ThinkTimerBar({
  y = 548,
  label = 'Düşün',
  remainingSec,
  totalSec,
}: {
  y?: number;
  label?: string;
  remainingSec: number;
  totalSec: number;
}) {
  const ceilSec = Math.max(1, Math.ceil(remainingSec));
  const ratio = clamp01(1 - remainingSec / Math.max(0.5, totalSec));
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 rounded-full shadow-md border border-slate-700/80"
      style={{
        top: y - 24,
        height: 48,
        backgroundColor: MAT_COLORS.dark,
      }}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center font-black text-white"
        style={{ backgroundColor: MAT_COLORS.amber, fontSize: 17 }}
      >
        {ceilSec}
      </div>
      <span className="font-bold text-white whitespace-nowrap" style={{ fontSize: 17 }}>
        {label}
      </span>
      <div className="w-20 h-2 rounded-full bg-slate-700 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(8, Math.round((1 - ratio) * 100))}%`,
            backgroundColor: MAT_COLORS.amber,
          }}
        />
      </div>
    </div>
  );
}
