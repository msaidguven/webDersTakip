'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const V21_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  text: '#0F172A',
  muted: '#475569',
  accent: '#4F46E5',
  accentSoft: '#EEF2FF',
  info: '#0284C7',
  infoSoft: '#E0F2FE',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
  dark: '#0F172A',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useV21Sfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.22,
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
 * Shared 1280x720 stage wrapper using VideoStageFrame (bilisim theme).
 * Keeps header strictly in y: 55..125 (42-44px), main visual in y: 140..500,
 * caption in y: 500..540 (24px), and leaves y >= 635 empty for subtitles.
 */
export function BilisimStage({
  ariaLabel,
  title,
  tag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  title?: string;
  tag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame theme="bilisim" ariaLabel={ariaLabel} thumbnail={thumbnail}>
      {!thumbnail && title && (
        <div
          className="absolute left-[56px] right-[56px] z-20 flex items-center justify-between pointer-events-none"
          style={{ top: 55, height: 64 }}
        >
          <h2
            className="font-black tracking-tight leading-none truncate"
            style={{ fontSize: 44, color: V21_COLORS.text }}
          >
            {title}
          </h2>
          {tag && (
            <div
              className="px-4 py-1.5 rounded-full bg-white/95 border shadow-sm font-bold shrink-0"
              style={{
                fontSize: 18,
                color: V21_COLORS.accent,
                borderColor: V21_COLORS.border,
              }}
            >
              {tag}
            </div>
          )}
        </div>
      )}

      {children}

      {!thumbnail && caption && (
        <div
          className="absolute left-[56px] right-[56px] z-20 flex justify-center pointer-events-none"
          style={{ top: 504 }}
        >
          <div
            className="font-bold text-center leading-snug"
            style={{ fontSize: 25, color: V21_COLORS.muted }}
          >
            {caption}
          </div>
        </div>
      )}
    </VideoStageFrame>
  );
}

/**
 * HTML/CSS 3-2-1 thinking countdown timer.
 * Positioned at top = y - 24 (height 48px) so y=592 sits >= 48px below caption (y=504..536)
 * and safely above y >= 635 subtitle zone.
 */
export function ThinkTimerBar({
  y = 592,
  label = 'Düşün',
  secondsTotal = 3,
  progress,
}: {
  y?: number;
  label?: string;
  secondsTotal?: number;
  progress: number;
}) {
  const p = clamp01(progress);
  const remaining = Math.max(1, Math.ceil(secondsTotal * (1 - p)));
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 rounded-full shadow-md"
      style={{
        top: y - 24,
        height: 48,
        backgroundColor: V21_COLORS.dark,
      }}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center font-black text-white"
        style={{ backgroundColor: V21_COLORS.warning, fontSize: 19 }}
      >
        {remaining}
      </div>
      <span className="font-bold text-white whitespace-nowrap" style={{ fontSize: 18 }}>
        {label}
      </span>
      <div className="w-16 h-2 rounded-full bg-slate-700 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(8, Math.round((1 - p) * 100))}%`,
            backgroundColor: V21_COLORS.warning,
          }}
        />
      </div>
    </div>
  );
}

/**
 * Abstract geometric sample graphic (sun + hills + horizon) used in slide demos
 * without any hand-drawn clipart paths or human figures.
 */
export function SampleGeoGraphic({
  width = 220,
  height = 140,
  stretchX = 1,
  blurPx = 0,
  tint = V21_COLORS.accent,
}: {
  width?: number;
  height?: number;
  stretchX?: number;
  blurPx?: number;
  tint?: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border flex items-center justify-center"
      style={{
        width,
        height,
        borderColor: V21_COLORS.borderStrong,
        background: 'linear-gradient(180deg, #E0F2FE 0%, #EEF2FF 100%)',
        filter: blurPx > 0 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transform: `scaleX(${stretchX.toFixed(2)})` }}
      >
        <div
          className="rounded-full"
          style={{
            width: 58,
            height: 58,
            background: `linear-gradient(135deg, ${tint}, #0284C7)`,
            boxShadow: '0 8px 20px rgba(79, 70, 229, 0.22)',
          }}
        />
        <div
          className="absolute bottom-3 left-5 right-5 h-2 rounded-full"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.16)' }}
        />
      </div>
    </div>
  );
}
