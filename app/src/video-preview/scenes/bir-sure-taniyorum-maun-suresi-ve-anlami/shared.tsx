'use client';

import React, { useEffect, useRef } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('bir-sure-taniyorum-maun-suresi-ve-anlami');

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

/**
 * Sequential reveal wrapper driven strictly by cue progress (no t=0 flicker).
 */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 14,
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

/**
 * Centered HTML/CSS thinking countdown timer (height 48px), placed safely above
 * the y >= 635 subtitle area and below description text.
 */
export function ThinkTimerPill({
  label = 'Düşün',
  secondsLeft,
  progress,
}: {
  label?: string;
  secondsLeft: number;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-slate-900 text-white shadow-lg border border-slate-700">
      <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2.5 rounded-full bg-slate-700 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-400"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}
