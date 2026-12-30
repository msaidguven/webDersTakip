'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import {
  CinematicCameraLayer,
  type CinematicCameraPreset,
  VideoStageFrame,
} from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const AIG_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderStrong: '#94A3B8',
  text: '#0F172A',
  muted: '#475569',
  blue: '#0284C7',
  blueDark: '#0369A1',
  blueSoft: '#E0F2FE',
  indigo: '#2563EB',
  indigoSoft: '#DBEAFE',
  teal: '#0D9488',
  tealDark: '#0F766E',
  tealSoft: '#CCFBF1',
  amber: '#D97706',
  amberDark: '#B45309',
  amberSoft: '#FEF3C7',
  emerald: '#059669',
  emeraldDark: '#047857',
  emeraldSoft: '#D1FAE5',
  violet: '#7C3AED',
  violetSoft: '#EDE9FE',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type SceneSfxKind = ShortEventSfxKind | 'whoosh' | 'soft-pop' | 'correct';

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: SceneSfxKind,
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
      } else if (kind === 'soft-pop') {
        playShortEventSfx('pop', volume, pitchMul);
      } else if (kind === 'correct') {
        playShortEventSfx('victory', volume, pitchMul);
      } else {
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

export function BilisimStage({
  ariaLabel,
  eyebrow = '6. Sınıf • Bilişim Teknolojileri ve Yazılım • Bölüm 1/5',
  title,
  rightTag,
  thumbnail = false,
  cameraPreset,
  cameraProgress = 0,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  thumbnail?: boolean;
  cameraPreset?: CinematicCameraPreset;
  cameraProgress?: number;
  children: React.ReactNode;
}) {
  const body = cameraPreset ? (
    <CinematicCameraLayer preset={cameraPreset} progress={cameraProgress} className="w-full h-full">
      {children}
    </CinematicCameraLayer>
  ) : (
    children
  );

  return (
    <VideoStageFrame
      theme="bilisim"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      thumbnail={thumbnail}
    >
      {body}
    </VideoStageFrame>
  );
}

/** Smooth deterministic cue-driven reveal wrapper (never drops t=0 hero items). */
export function CueReveal({
  visible,
  progress,
  offsetY = 16,
  className = '',
  style,
  children,
}: {
  visible: boolean;
  progress?: number;
  offsetY?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const p = progress !== undefined ? clamp01(progress) : visible ? 1 : 0;
  const opacity = visible ? (progress !== undefined ? Math.max(0, p) : 1) : 0;
  const ty = (1 - p) * offsetY;
  return (
    <div
      className={className}
      style={{
        ...style,
        opacity,
        transform: `translate3d(0, ${r2(ty)}px, 0)`,
        pointerEvents: opacity > 0.05 ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Deterministic countdown pill for thinking pauses. */
export function ThinkTimerPill({
  remainingSec,
  totalSec,
  done,
}: {
  remainingSec: number;
  totalSec: number;
  done: boolean;
}) {
  const ratio = totalSec > 0 ? clamp01(remainingSec / totalSec) : 0;
  const shown = Math.max(0, Math.ceil(remainingSec));
  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-2 shadow-sm"
      style={{
        backgroundColor: done ? AIG_COLORS.emeraldSoft : AIG_COLORS.amberSoft,
        borderColor: done ? AIG_COLORS.emerald : AIG_COLORS.amber,
        color: done ? AIG_COLORS.emeraldDark : AIG_COLORS.amberDark,
      }}
    >
      <Clock className="w-5 h-5 shrink-0" />
      <span className="text-[19px] font-extrabold tracking-tight">
        {done ? 'Yanıtları inceleyelim!' : `Düşünme süresi: ${shown} sn`}
      </span>
      <div className="w-20 h-2 rounded-full bg-white/80 overflow-hidden border border-slate-200/80">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.round(ratio * 100)}%`,
            backgroundColor: done ? AIG_COLORS.emerald : AIG_COLORS.amber,
          }}
        />
      </div>
    </div>
  );
}

/** Clean portrait card without overlays covering the photo. */
export function PioneerPortraitCard({
  src,
  alt,
  name,
  years,
  role,
  objectPosition = 'top',
}: {
  src: string;
  alt: string;
  name: string;
  years: string;
  role: string;
  objectPosition?: 'top' | 'center';
}) {
  return (
    <div className="h-full min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
      <div className="px-4 py-2 bg-sky-50 border-b border-sky-100 flex items-center justify-between gap-2 shrink-0">
        <span className="text-[18px] font-extrabold text-sky-900 truncate">{name}</span>
        <span className="text-[16px] font-bold text-sky-700 bg-white px-2.5 py-0.5 rounded-full border border-sky-200 shrink-0">
          {years}
        </span>
      </div>
      <div className="relative flex-1 min-h-0 bg-slate-100 overflow-hidden flex items-center justify-center p-2">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain rounded-xl"
          style={{ objectPosition }}
        />
      </div>
      <div className="px-4 py-2.5 bg-white border-t border-slate-200 shrink-0">
        <p className="text-[18px] font-bold text-slate-700 leading-snug text-center">{role}</p>
      </div>
    </div>
  );
}
