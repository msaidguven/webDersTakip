'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '../../videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('metalik-iyonik-ve-kovalent-baglar');

export const CHEM_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  electron: '#0284C7',
  electronSoft: '#E0F2FE',
  electronText: '#0369A1',
  cation: '#EA580C',
  cationSoft: '#FFEDD5',
  cationText: '#C2410C',
  anion: '#2563EB',
  anionSoft: '#DBEAFE',
  anionText: '#1D4ED8',
  covalent: '#059669',
  covalentSoft: '#ECFDF5',
  covalentText: '#047857',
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

export type ChemSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useChemSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ChemSfxKind,
  volume = 0.18,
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
export function ChemStage({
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

/** Monotonic cue-gated reveal for secondary info cards & list items. */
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
    <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-sm">
      <Clock className="w-5 h-5 text-amber-700" />
      <span className="text-[18px] font-bold">{label}</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white text-[18px] font-black">
        {secs}
      </span>
    </div>
  );
}

/** Clean framed real photograph card with strict overflow protection (no badge over image). */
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
          <span className="text-[17px] font-bold text-slate-900">{label}</span>
          {sublabel ? (
            <span className="text-[14px] font-semibold text-slate-600">{sublabel}</span>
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
