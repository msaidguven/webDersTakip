'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('yapay-zeka-araclari-ile-model-gelistirme');

export const ASSETS = {
  petSise: `${ASSET_BASE}/pet-sise.jpg`,
  camSise: `${ASSET_BASE}/cam-sise.jpg`,
  kagitAtigi: `${ASSET_BASE}/kagit-atigi.jpg`,
  organikAtik: `${ASSET_BASE}/organik-atik.jpg`,
  kedi: `${ASSET_BASE}/kedi.jpg`,
  kopek: `${ASSET_BASE}/kopek.jpg`,
  kameraModulu: `${ASSET_BASE}/kamera-modulu.jpg`,
  arduinoUno: `${ASSET_BASE}/arduino-uno.jpg`,
  servoMotor: `${ASSET_BASE}/servo-motor.jpg`,
  led: `${ASSET_BASE}/led.jpg`,
  geriDonusumKutulari: `${ASSET_BASE}/geri-donusum-kutulari.jpg`,
  yuzMutlu: `${ASSET_BASE}/yuz-ifadeleri.jpg`,
  yuzUzgun: `${ASSET_BASE}/yuz-uzgun.jpg`,
} as const;

export const MODEL_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  blue: '#0284C7',
  blueDark: '#0369A1',
  blueSoft: '#E0F2FE',
  teal: '#0D9488',
  tealDark: '#0F766E',
  tealSoft: '#CCFBF1',
  emerald: '#059669',
  emeraldDark: '#047857',
  emeraldSoft: '#ECFDF5',
  amber: '#D97706',
  amberDark: '#B45309',
  amberSoft: '#FFFBEB',
  rose: '#E11D48',
  roseDark: '#BE123C',
  roseSoft: '#FFF1F2',
  indigo: '#2563EB',
  indigoSoft: '#DBEAFE',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type ModelSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

/** Deterministic subtle SFX trigger for key cue moments during active playback. */
export function useModelSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ModelSfxKind,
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
 * Shared 1280x720 stage wrapper using VideoStageFrame (theme="bilisim").
 * Header: y: 40..112, Content: y: 128..574, Caption: y: 590, Subtitles reserved: y >= 635.
 */
export function ModelStage({
  ariaLabel,
  eyebrow = '6. Sınıf • Bilişim Teknolojileri ve Yazılım',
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
      theme="bilisim"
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

/** Smooth sequential reveal driven by cueReached boolean. */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 10,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: `translateY(${visible ? 0 : offsetY}px)`,
        transition: 'opacity 320ms ease-out, transform 320ms ease-out',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Clean photo card without overlaid badges; uses object-contain inside bounded frame. */
export function PhotoCard({
  src,
  alt,
  title,
  subtitle,
  badgeText,
  badgeTone = 'blue',
  borderColor = '#CBD5E1',
  imgHeightClass = 'h-[160px]',
  className = '',
}: {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  badgeTone?: 'blue' | 'emerald' | 'amber' | 'rose' | 'slate';
  borderColor?: string;
  imgHeightClass?: string;
  className?: string;
}) {
  const toneMap = {
    blue: { bg: '#E0F2FE', text: '#0369A1' },
    emerald: { bg: '#ECFDF5', text: '#047857' },
    amber: { bg: '#FEF3C7', text: '#92400E' },
    rose: { bg: '#FFE4E6', text: '#9F1239' },
    slate: { bg: '#F1F5F9', text: '#334155' },
  }[badgeTone];

  return (
    <div
      className={`rounded-2xl bg-white border-2 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
      style={{ borderColor }}
    >
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <span className="text-[16px] font-extrabold text-slate-900 truncate">{title}</span>
        {badgeText && (
          <span
            className="px-2.5 py-0.5 rounded-full text-[12px] font-extrabold shrink-0"
            style={{ backgroundColor: toneMap.bg, color: toneMap.text }}
          >
            {badgeText}
          </span>
        )}
      </div>
      <div
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-1.5`}
      >
        <img src={src} alt={alt} className="w-full h-full object-contain rounded-lg" />
      </div>
      {subtitle && (
        <div className="mt-2 text-[14px] font-semibold text-slate-600 leading-snug shrink-0">
          {subtitle}
        </div>
      )}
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
  const shown = Math.max(0, Math.ceil(remainingSec));

  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2 rounded-full border-2 border-amber-400 bg-amber-50 shadow-sm"
      style={{ height: 48 }}
    >
      <Clock className="w-5 h-5 text-amber-700 shrink-0" />
      <span className="text-[16px] font-extrabold text-slate-900">{label}</span>
      <span className="px-3 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[15px] font-black">
        {shown > 0 ? `${shown} sn` : 'Süre Doldu'}
      </span>
    </div>
  );
}
