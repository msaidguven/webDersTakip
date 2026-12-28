'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('lisans-turleri');

export const LIC_COLORS = {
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
} as const;

export type LicSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

export function useLicSfx(
  active: boolean,
  isPlaying: boolean,
  kind: LicSfxKind,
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

export function LicStage({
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
      {(label || sublabel) && (
        <div className="px-4 py-2.5 border-b border-slate-100 bg-white flex items-center justify-between gap-2 shrink-0">
          {label && <div className="text-[16px] font-extrabold text-slate-900 truncate">{label}</div>}
          {sublabel && (
            <div className="text-[13px] font-bold text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full shrink-0">
              {sublabel}
            </div>
          )}
        </div>
      )}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        <img src={src} alt={alt} className={`w-full h-full rounded-xl ${imgClassName}`} />
      </div>
    </div>
  );
}
