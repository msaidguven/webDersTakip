'use client';

import React, { useEffect, useRef } from 'react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic } from '../../timeline';

export const ASSET_BASE = videoAssetUrl('din-anlayisindaki-yorum-farkliliklari');

export const DA_COLORS = {
  bgStart: '#F8F5EE',
  bgEnd: '#EAE6DC',
  surface: '#FFFFFF',
  surfaceSoft: '#F5F2EA',
  border: '#D6CCB8',
  borderLight: '#E2E8F0',
  text: '#0F172A',
  muted: '#475569',
  navy: '#1E3A5F',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  gold: '#B45309',
  goldBright: '#D97706',
  goldSoft: '#FEF3C7',
  success: '#059669',
  successSoft: '#ECFDF5',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
  darkWindow: '#0F172A',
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
 * Deterministic sequential reveal wrapper.
 * Never flickers at t=0; reveals smoothly once `visible` becomes true.
 */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 12,
  style,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${offsetY}px, 0)`,
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Smooth deterministic progress-driven reveal for `CueReveal` using a 0..1 local progress.
 */
export function CueProgressReveal({
  progress,
  children,
  className = '',
  offsetY = 14,
  style,
}: {
  progress: number;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  style?: React.CSSProperties;
}) {
  const t = easeOutCubic(clamp01(progress));
  const dy = (1 - t) * offsetY;
  return (
    <div
      className={className}
      style={{
        opacity: Number(t.toFixed(3)),
        transform: `translate3d(0, ${dy.toFixed(2)}px, 0)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Centered HTML/CSS thinking countdown timer (height 48px), placed safely above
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
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-slate-900 text-white shadow-lg border border-slate-700">
      <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2.5 rounded-full bg-slate-700 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-400"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Clean geometric/stylized elephant silhouette SVG for Scenes 01, 02, and 06.
 * Supports highlighting individual regions (ear, leg, trunk) or full illumination.
 */
export function ElephantDiagramSvg({
  highlightEar = false,
  highlightLeg = false,
  highlightTrunk = false,
  wholeLit = false,
  darkMode = false,
}: {
  highlightEar?: boolean;
  highlightLeg?: boolean;
  highlightTrunk?: boolean;
  wholeLit?: boolean;
  darkMode?: boolean;
}) {
  const baseFill = wholeLit
    ? '#334155'
    : darkMode
      ? '#1E293B'
      : '#64748B';
  const baseStroke = wholeLit
    ? '#0F766E'
    : darkMode
      ? '#475569'
      : '#475569';

  return (
    <svg viewBox="0 0 440 280" className="w-full h-full" aria-hidden="true">
      {/* Subtle ground shadow */}
      <ellipse
        cx="215"
        cy="248"
        rx="145"
        ry="14"
        fill={darkMode ? 'rgba(245,158,11,0.12)' : 'rgba(15,23,42,0.10)'}
      />

      {/* Body */}
      <rect
        x="110"
        y="96"
        width="175"
        height="96"
        rx="44"
        fill={baseFill}
        stroke={baseStroke}
        strokeWidth="3"
      />

      {/* Tail */}
      <path
        d="M112 128 C92 136 86 158 92 178"
        fill="none"
        stroke={baseStroke}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Back & Front-left legs */}
      <rect
        x="126"
        y="174"
        width="34"
        height="68"
        rx="12"
        fill={highlightLeg ? '#F59E0B' : baseFill}
        stroke={highlightLeg ? '#FEF3C7' : baseStroke}
        strokeWidth={highlightLeg ? '3.5' : '3'}
      />
      <rect
        x="174"
        y="178"
        width="32"
        height="64"
        rx="12"
        fill={baseFill}
        stroke={baseStroke}
        strokeWidth="3"
      />

      {/* Highlighted front leg (Sütun benzetmesi) */}
      <rect
        x="226"
        y="174"
        width="36"
        height="68"
        rx="12"
        fill={highlightLeg ? '#F59E0B' : baseFill}
        stroke={highlightLeg ? '#FEF3C7' : baseStroke}
        strokeWidth={highlightLeg ? '4' : '3'}
      />

      {/* Head */}
      <circle
        cx="290"
        cy="126"
        r="46"
        fill={baseFill}
        stroke={baseStroke}
        strokeWidth="3"
      />

      {/* Ear (Yelpaze benzetmesi) */}
      <ellipse
        cx="256"
        cy="124"
        rx="28"
        ry="38"
        fill={highlightEar ? '#38BDF8' : darkMode ? '#273549' : '#475569'}
        stroke={highlightEar ? '#E0F2FE' : baseStroke}
        strokeWidth={highlightEar ? '4' : '3'}
      />

      {/* Trunk (Boru benzetmesi) */}
      <path
        d="M328 134 C354 142 362 174 352 204 C346 220 332 222 326 212"
        fill="none"
        stroke={highlightTrunk ? '#34D399' : baseFill}
        strokeWidth={highlightTrunk ? '20' : '18'}
        strokeLinecap="round"
      />
      {highlightTrunk && (
        <path
          d="M328 134 C354 142 362 174 352 204 C346 220 332 222 326 212"
          fill="none"
          stroke="#ECFDF5"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
      )}

      {/* Tusk */}
      <path
        d="M316 154 C328 164 342 164 350 156"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Eye (visible when wholeLit or darkMode subtle) */}
      <circle
        cx="306"
        cy="112"
        r="4.5"
        fill={wholeLit ? '#F8FAFC' : '#94A3B8'}
      />

      {/* Spotlight glow circles when individual parts are illuminated */}
      {highlightEar && (
        <circle
          cx="256"
          cy="124"
          r="52"
          fill="rgba(56,189,248,0.18)"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      )}
      {highlightLeg && (
        <circle
          cx="244"
          cy="208"
          r="46"
          fill="rgba(245,158,11,0.18)"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      )}
      {highlightTrunk && (
        <circle
          cx="346"
          cy="178"
          r="46"
          fill="rgba(52,211,153,0.18)"
          stroke="#34D399"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      )}
    </svg>
  );
}
