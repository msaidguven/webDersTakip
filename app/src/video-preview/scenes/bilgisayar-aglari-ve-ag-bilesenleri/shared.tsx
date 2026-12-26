'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';

export const ASSET_BASE = videoAssetUrl('bilgisayar-aglari-ve-ag-bilesenleri');

export const NET_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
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
  indigo: '#4F46E5',
  indigoSoft: '#EEF2FF',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type NetSfxKind = ShortEventSfxKind | 'whoosh' | 'soft-pop' | 'soft-alert' | 'correct' | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useNetSfx(
  active: boolean,
  isPlaying: boolean,
  kind: NetSfxKind,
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
 * Shared 1280x720 stage wrapper using VideoStageFrame (bilisim theme).
 * Reserves y >= 635 for subtitles. When `caption` is passed, keep children within bottom-[144px].
 */
export function NetStage({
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
      theme="bilisim"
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

/** Clean framed real photograph card with strict overflow protection and zero cropping. */
export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  className = '',
  imgStyle,
  children,
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  className?: string;
  imgStyle?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain rounded-xl transition-transform duration-300"
          style={imgStyle}
        />
        {children}
      </div>
      {(label || sublabel) && (
        <div className="shrink-0 px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
          {label && <span className="text-[18px] font-bold text-slate-900 truncate">{label}</span>}
          {sublabel && <span className="text-[16px] font-semibold text-sky-700 shrink-0">{sublabel}</span>}
        </div>
      )}
    </div>
  );
}
