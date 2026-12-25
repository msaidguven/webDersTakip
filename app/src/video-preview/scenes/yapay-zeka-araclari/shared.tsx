'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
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

/**
 * Deterministic thinking countdown pill placed safely above y >= 635 subtitle zone
 * and at least 48px below preceding question text.
 */
export function ThinkTimer({
  active,
  progress,
  seconds = 4,
  label = 'Düşünme Süresi',
}: {
  active: boolean;
  progress: number;
  seconds?: number;
  label?: string;
}) {
  const p = clamp01(progress);
  const remaining = Math.max(0, Math.ceil((1 - p) * seconds));

  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border-2 shadow-sm transition-colors"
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
