'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '../../videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('hareket-ve-hareket-turleri');

export const HHT_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  tealText: '#0F766E',
  blue: '#0284C7',
  blueSoft: '#E0F2FE',
  blueText: '#0369A1',
  green: '#059669',
  greenSoft: '#ECFDF5',
  greenText: '#047857',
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

export type HhtSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useHhtSfx(
  active: boolean,
  isPlaying: boolean,
  kind: HhtSfxKind,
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

/**
 * Shared 1280x720 stage wrapper using VideoStageFrame (fen theme).
 * Reserves y >= 635 for subtitles. When `caption` is passed, keep children within bottom-[144px].
 */
export function HhtStage({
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

/** Thinking countdown pill for pauseAfterSec question moments. */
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
    <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-sm">
      <Clock className="w-5 h-5 text-amber-700" />
      <span className="text-[18px] font-bold">{label}</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white text-[18px] font-black">
        {secs}
      </span>
    </div>
  );
}

/** Clean framed real photograph card with strict overflow protection. */
export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  fit = 'cover',
  className = '',
  imgStyle,
  children,
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  fit?: 'cover' | 'contain';
  className?: string;
  imgStyle?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      <div className="relative flex-1 min-h-0 overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
          style={imgStyle}
        />
        {children}
      </div>
      {(label || sublabel) && (
        <div className="shrink-0 px-4 py-2.5 bg-white border-t border-slate-200">
          {label && <div className="text-[18px] font-extrabold text-slate-900 leading-tight">{label}</div>}
          {sublabel && <div className="text-[15px] font-medium text-slate-600 mt-0.5">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}

/** Monotonic cue-synced reveal wrapper (no flicker, smooth opacity + translateY). */
export function CueReveal({
  visible,
  dimUntilVisible = false,
  className = '',
  children,
}: {
  visible: boolean;
  dimUntilVisible?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = visible ? 1 : dimUntilVisible ? 0.25 : 0;
  const translateY = visible ? 0 : dimUntilVisible ? 4 : 12;
  return (
    <div
      className={className}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: 'opacity 320ms ease-out, transform 320ms ease-out',
      }}
    >
      {children}
    </div>
  );
}
