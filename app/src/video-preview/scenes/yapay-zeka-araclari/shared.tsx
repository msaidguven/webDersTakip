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

export const YZ_COLORS = {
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
  rose: '#E11D48',
  roseDark: '#BE123C',
  roseSoft: '#FFE4E6',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type SceneSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'correct'
  | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: SceneSfxKind,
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
 * Shared 1280x720 stage wrapper using VideoStageFrame (theme="bilisim").
 * Header: y: 40..112, Content: y: 126..576, Caption: y: 590, Subtitles reserved: y >= 635.
 */
export function BilisimStage({
  ariaLabel,
  eyebrow = '6. Sınıf • Bilişim Teknolojileri ve Yazılım',
  title,
  rightTag,
  caption,
  thumbnail = false,
  cameraPreset,
  cameraProgress = 0,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  cameraPreset?: CinematicCameraPreset;
  cameraProgress?: number;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="bilisim"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {!thumbnail && cameraPreset ? (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: 'inset(22px 24px 22px 24px round 18px)' }}
        >
          <CinematicCameraLayer
            preset={cameraPreset}
            progress={cameraProgress}
            zoomFrom={cameraPreset === 'zoom-out' ? 1.024 : 1.0}
            zoomTo={cameraPreset === 'zoom-out' ? 1.0 : 1.022}
            panXFrom={cameraPreset === 'pan-right' ? 8 : cameraPreset === 'pan-left' ? -8 : cameraPreset === 'tracking' ? 8 : 0}
            panXTo={cameraPreset === 'pan-right' ? -8 : cameraPreset === 'pan-left' ? 8 : cameraPreset === 'tracking' ? -8 : 0}
            panYFrom={cameraPreset === 'pan-up' ? 5 : 0}
            panYTo={cameraPreset === 'pan-up' ? -5 : -2}
            clampToBounds
            className="absolute inset-0 pointer-events-auto"
          >
            {children}
          </CinematicCameraLayer>
        </div>
      ) : (
        children
      )}
    </VideoStageFrame>
  );
}

/**
 * Deterministic thinking countdown pill placed safely above y >= 635 subtitle zone
 * and at least 48px below preceding question text.
 */
export function ThinkTimer({
  active,
  progress,
  remainingSec,
  seconds = 4,
  label = 'Düşünme Süresi',
}: {
  active: boolean;
  progress: number;
  remainingSec?: number;
  seconds?: number;
  label?: string;
}) {
  const p = clamp01(progress);
  const remaining =
    typeof remainingSec === 'number'
      ? Math.max(0, Math.min(seconds, Math.ceil(remainingSec)))
      : Math.max(0, Math.ceil((1 - p) * seconds));

  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-2 shadow-sm"
      style={{
        backgroundColor: active ? '#FFFBEB' : '#FFFFFF',
        borderColor: active ? '#F59E0B' : '#CBD5E1',
        color: '#0F172A',
        height: 48,
      }}
    >
      <Clock className="w-5 h-5" style={{ color: active ? '#B45309' : '#475569' }} />
      <span className="text-[17px] font-extrabold tracking-tight">{label}</span>
      <span
        className="px-2.5 py-0.5 rounded-full text-[16px] font-black"
        style={{
          backgroundColor: active ? '#FEF3C7' : '#F1F5F9',
          color: active ? '#92400E' : '#334155',
        }}
      >
        {active ? (remaining > 0 ? `${remaining} sn` : 'Süre Doldu') : `${seconds} sn`}
      </span>
    </div>
  );
}

/**
 * Sequential reveal wrapper for secondary cards and steps so t=0 stays focused on the primary anchor.
 */
export function CueReveal({
  visible,
  children,
  className = '',
  style,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
        transition: 'opacity 360ms ease-out, transform 360ms ease-out',
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export type VibrantTone = 'cyan' | 'violet' | 'orange' | 'emerald' | 'navy' | 'rose';

export const VIBRANT_TONES: Record<
  VibrantTone,
  {
    cardBg: string;
    border: string;
    topBar: string;
    iconBg: string;
    badgeBg: string;
    badgeText: string;
    accentText: string;
  }
> = {
  cyan: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #ECFEFF 58%, #E0F2FE 100%)',
    border: '#22D3EE',
    topBar: 'linear-gradient(90deg, #06B6D4 0%, #0284C7 100%)',
    iconBg: 'linear-gradient(135deg, #06B6D4 0%, #0284C7 100%)',
    badgeBg: '#CFFAFE',
    badgeText: '#155E75',
    accentText: '#0E7490',
  },
  violet: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #F5F3FF 58%, #EDE9FE 100%)',
    border: '#A78BFA',
    topBar: 'linear-gradient(90deg, #8B5CF6 0%, #6D28D9 100%)',
    iconBg: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    badgeBg: '#EDE9FE',
    badgeText: '#5B21B6',
    accentText: '#6D28D9',
  },
  orange: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #FFF7ED 58%, #FFEDD5 100%)',
    border: '#FB923C',
    topBar: 'linear-gradient(90deg, #F97316 0%, #EA580C 100%)',
    iconBg: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
    badgeBg: '#FFEDD5',
    badgeText: '#9A3412',
    accentText: '#C2410C',
  },
  emerald: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #ECFDF5 58%, #D1FAE5 100%)',
    border: '#34D399',
    topBar: 'linear-gradient(90deg, #10B981 0%, #059669 100%)',
    iconBg: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46',
    accentText: '#047857',
  },
  navy: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #EFF6FF 58%, #DBEAFE 100%)',
    border: '#60A5FA',
    topBar: 'linear-gradient(90deg, #2563EB 0%, #1E3A8A 100%)',
    iconBg: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)',
    badgeBg: '#DBEAFE',
    badgeText: '#1E3A8A',
    accentText: '#1D4ED8',
  },
  rose: {
    cardBg: 'linear-gradient(145deg, #FFFFFF 0%, #FFF1F2 58%, #FFE4E6 100%)',
    border: '#FB7185',
    topBar: 'linear-gradient(90deg, #F43F5E 0%, #E11D48 100%)',
    iconBg: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)',
    badgeBg: '#FFE4E6',
    badgeText: '#9F1239',
    accentText: '#BE123C',
  },
};

/**
 * Verified historical portrait card without any badge overlaid on the image itself.
 */
export function PortraitCard({
  src,
  alt,
  name,
  subtitle,
  yearBadge,
}: {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
  yearBadge: string;
}) {
  return (
    <div
      className="w-full h-full rounded-2xl border-2 shadow-lg p-4 flex flex-col min-h-0 overflow-hidden relative"
      style={{
        background: VIBRANT_TONES.navy.cardBg,
        borderColor: VIBRANT_TONES.navy.border,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ background: VIBRANT_TONES.navy.topBar }}
      />
      <div className="flex items-center justify-between gap-2 pb-2.5 pt-1 border-b border-blue-200/80 shrink-0">
        <span className="text-[19px] font-black text-slate-900 truncate">{name}</span>
        <span
          className="px-3.5 py-0.5 rounded-full text-[15px] font-black shrink-0 text-white shadow-sm"
          style={{ background: VIBRANT_TONES.navy.iconBg }}
        >
          {yearBadge}
        </span>
      </div>
      <div className="mt-2.5 flex-1 min-h-0 rounded-xl bg-white border-2 border-blue-100 overflow-hidden flex items-center justify-center p-2 shadow-inner">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="mt-2.5 text-[16px] font-extrabold text-blue-950 text-center shrink-0">
        {subtitle}
      </div>
    </div>
  );
}

/**
 * Vibrant, high-contrast studio card with top accent bar, colored border and subtle gradient surface.
 */
export function VibrantCard({
  tone = 'cyan',
  className = '',
  style,
  children,
}: {
  tone?: VibrantTone;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const t = VIBRANT_TONES[tone];
  return (
    <div
      className={`rounded-2xl border-2 shadow-lg relative overflow-hidden ${className}`}
      style={{
        background: t.cardBg,
        borderColor: t.border,
        ...style,
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-1.5 pointer-events-none" style={{ background: t.topBar }} />
      {children}
    </div>
  );
}
