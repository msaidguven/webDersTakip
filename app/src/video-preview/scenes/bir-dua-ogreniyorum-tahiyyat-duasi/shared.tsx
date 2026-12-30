'use client';

import React, { useEffect, useRef } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const ARABIC_FONT_STACK =
  "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', 'Segoe UI', serif";

export const TAHIYYAT_COLORS = {
  bgStart: '#F8F5EE',
  bgEnd: '#EAE6DC',
  surface: '#FFFFFF',
  surfaceSoft: '#F5F2EA',
  border: '#D6CCB8',
  text: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  gold: '#B45309',
  goldBright: '#D97706',
  goldSoft: '#FEF3C7',
  success: '#059669',
  successSoft: '#ECFDF5',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
} as const;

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
 * Clean light-themed thinking countdown timer (height 48px), placed safely above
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
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-white text-slate-900 shadow-md border-2 border-amber-500">
      <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap text-slate-900">
        {label}
      </span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-100 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Respectful, faceless geometric human prayer posture SVG helper.
 * Supports standing (kiyam), bowing (ruku), prostration (secde), and sitting (kade).
 */
export function PrayerPostureSvg({
  posture,
  color = '#0F766E',
  accent = '#B45309',
  highlight = false,
  className = 'w-full h-full',
}: {
  posture: 'standing' | 'bowing' | 'prostrating' | 'sitting';
  color?: string;
  accent?: string;
  highlight?: boolean;
  className?: string;
}) {
  const strokeColor = highlight ? accent : color;

  return (
    <svg viewBox="0 0 180 180" className={className} aria-hidden="true">
      {/* Prayer rug base */}
      <rect
        x="18"
        y="148"
        width="144"
        height="12"
        rx="6"
        fill={highlight ? '#FEF3C7' : '#E2E8F0'}
        stroke={highlight ? accent : '#CBD5E1'}
        strokeWidth="2"
      />

      {posture === 'standing' && (
        <g>
          <circle cx="90" cy="34" r="14" fill={strokeColor} />
          <rect x="74" y="52" width="32" height="52" rx="12" fill={strokeColor} />
          {/* Folded arms in kiyam */}
          <rect x="70" y="68" width="40" height="12" rx="6" fill={highlight ? '#FDE68A' : '#CCFBF1'} stroke={strokeColor} strokeWidth="2.5" />
          {/* Legs */}
          <rect x="78" y="102" width="10" height="46" rx="5" fill={strokeColor} />
          <rect x="92" y="102" width="10" height="46" rx="5" fill={strokeColor} />
        </g>
      )}

      {posture === 'bowing' && (
        <g>
          <circle cx="52" cy="70" r="13" fill={strokeColor} />
          {/* Horizontal torso */}
          <rect x="64" y="64" width="54" height="24" rx="11" fill={strokeColor} />
          {/* Arms reaching knees */}
          <line x1="74" y1="84" x2="96" y2="114" stroke={strokeColor} strokeWidth="9" strokeLinecap="round" />
          {/* Legs */}
          <rect x="102" y="84" width="14" height="64" rx="7" fill={strokeColor} />
        </g>
      )}

      {posture === 'prostrating' && (
        <g>
          <circle cx="44" cy="134" r="12" fill={strokeColor} />
          {/* Arched back */}
          <rect x="56" y="102" width="58" height="26" rx="13" fill={strokeColor} transform="rotate(-14 85 115)" />
          {/* Knees & feet */}
          <rect x="102" y="122" width="34" height="24" rx="10" fill={strokeColor} />
          <rect x="34" y="138" width="26" height="10" rx="5" fill={strokeColor} />
        </g>
      )}

      {posture === 'sitting' && (
        <g>
          {highlight && (
            <circle cx="90" cy="96" r="62" fill="#FEF3C7" opacity="0.7" />
          )}
          <circle cx="88" cy="54" r="14" fill={strokeColor} />
          {/* Upright torso */}
          <rect x="72" y="72" width="32" height="46" rx="12" fill={strokeColor} />
          {/* Hands resting on knees */}
          <line x1="80" y1="90" x2="62" y2="118" stroke={strokeColor} strokeWidth="8" strokeLinecap="round" />
          {/* Folded legs on prayer rug */}
          <rect x="52" y="118" width="70" height="28" rx="13" fill={strokeColor} />
        </g>
      )}
    </svg>
  );
}
