'use client';

import React, { useEffect, useRef } from 'react';
import { Clock, GraduationCap, User } from 'lucide-react';
import {
  CinematicCameraLayer,
  type CinematicCameraPreset,
  VideoStageFrame,
} from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const ATS_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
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
  violetDark: '#6D28D9',
  violetSoft: '#EDE9FE',
  rose: '#E11D48',
  roseDark: '#BE123C',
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
  volume = 0.16,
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
  eyebrow = '6. Sınıf • Bilişim Teknolojileri ve Yazılım • Bölüm 2/5',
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

/** Smooth deterministic cue-driven reveal wrapper (monotonic, never flickers). */
export function CueReveal({
  visible,
  progress,
  offsetY = 14,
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

/** Consistent student identity badge used across scenes in Chapter 2 (no clipart). */
export function StudentBadge({
  label = 'Öğrenci',
  sublabel,
  tone = 'blue',
  size = 'md',
}: {
  label?: string;
  sublabel?: string;
  tone?: 'blue' | 'teal' | 'violet';
  size?: 'sm' | 'md';
}) {
  const palette =
    tone === 'teal'
      ? { bg: ATS_COLORS.tealSoft, border: ATS_COLORS.teal, icon: ATS_COLORS.tealDark, text: '#115E59' }
      : tone === 'violet'
        ? { bg: ATS_COLORS.violetSoft, border: ATS_COLORS.violet, icon: ATS_COLORS.violetDark, text: '#5B21B6' }
        : { bg: ATS_COLORS.blueSoft, border: ATS_COLORS.blue, icon: ATS_COLORS.blueDark, text: '#075985' };

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border-2 bg-white shadow-sm ${
        size === 'sm' ? 'px-3.5 py-2' : 'px-4 py-2.5'
      }`}
      style={{ borderColor: palette.border }}
    >
      <div
        className={`rounded-xl flex items-center justify-center shrink-0 ${
          size === 'sm' ? 'w-10 h-10' : 'w-12 h-12'
        }`}
        style={{ backgroundColor: palette.bg, color: palette.icon }}
      >
        {size === 'sm' ? <User className="w-5 h-5" /> : <GraduationCap className="w-7 h-7" />}
      </div>
      <div className="min-w-0">
        <div className={`${size === 'sm' ? 'text-[18px]' : 'text-[20px]'} font-extrabold leading-tight`} style={{ color: palette.text }}>
          {label}
        </div>
        {sublabel && (
          <div className="text-[16px] font-semibold text-slate-600 leading-tight mt-0.5">
            {sublabel}
          </div>
        )}
      </div>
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
        backgroundColor: done ? ATS_COLORS.emeraldSoft : ATS_COLORS.amberSoft,
        borderColor: done ? ATS_COLORS.emerald : ATS_COLORS.amber,
        color: done ? ATS_COLORS.emeraldDark : ATS_COLORS.amberDark,
      }}
    >
      <Clock className="w-5 h-5 shrink-0" />
      <span className="text-[19px] font-extrabold tracking-tight">
        {done ? 'Örnek eşleşmeyi inceleyelim!' : `Düşünme süresi: ${shown} sn`}
      </span>
      <div className="w-20 h-2 rounded-full bg-white/80 overflow-hidden border border-slate-200/80">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.round(ratio * 100)}%`,
            backgroundColor: done ? ATS_COLORS.emerald : ATS_COLORS.amber,
          }}
        />
      </div>
    </div>
  );
}

/** Clean schematic poster canvas for visual generator & eco-project scenes (geometric, zero clipart). */
export function GeometricNaturePoster({
  skyP,
  treeP,
  riverP,
  title,
  badgeText,
}: {
  skyP: number;
  treeP: number;
  riverP: number;
  title?: string;
  badgeText?: string;
}) {
  const s = clamp01(skyP);
  const t = clamp01(treeP);
  const r = clamp01(riverP);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-slate-200 bg-sky-50">
      {/* Sky & Sun */}
      <div
        className="w-full h-full"
        style={{
          background: 'linear-gradient(180deg, #BAE6FD 0%, #E0F2FE 56%, #ECFDF5 56%, #D1FAE5 100%)',
          opacity: Math.max(0.25, s),
        }}
      />
      <div
        className="absolute top-6 right-8 w-14 h-14 rounded-full bg-amber-300 border-4 border-amber-200/80 shadow-sm"
        style={{
          opacity: s,
          transform: `scale(${r2(0.75 + 0.25 * s)})`,
        }}
      />
      {/* Clean geometric hills */}
      <div
        className="absolute left-[-10%] right-[25%] bottom-[30%] h-[42%] rounded-t-[100%] bg-emerald-200"
        style={{ opacity: s, transform: `translate3d(0, ${r2((1 - s) * 24)}px, 0)` }}
      />
      <div
        className="absolute left-[22%] right-[-10%] bottom-[26%] h-[36%] rounded-t-[100%] bg-teal-300/80"
        style={{ opacity: s, transform: `translate3d(0, ${r2((1 - s) * 28)}px, 0)` }}
      />
      {/* Stylized geometric river band */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 215 135 C 185 162, 235 186, 178 242"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="26"
          strokeLinecap="round"
          strokeDasharray="180"
          strokeDashoffset={r2(180 * (1 - r))}
          opacity={r}
        />
        <path
          d="M 215 135 C 185 162, 235 186, 178 242"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="16 14"
          strokeDashoffset={r2(180 * (1 - r))}
          opacity={r * 0.9}
        />
      </svg>
      {/* Simple geometric lollipop trees */}
      {[
        { left: '14%', bottom: '32%', scale: 1 },
        { left: '25%', bottom: '28%', scale: 0.85 },
        { left: '72%', bottom: '30%', scale: 1.05 },
        { left: '84%', bottom: '26%', scale: 0.8 },
      ].map((tr, i) => {
        const localT = clamp01((t - i * 0.14) / 0.5);
        return (
          <div
            key={tr.left}
            className="absolute flex flex-col items-center"
            style={{
              left: tr.left,
              bottom: tr.bottom,
              opacity: localT,
              transform: `scale(${r2(tr.scale * (0.65 + 0.35 * localT))}) translate3d(0, ${r2((1 - localT) * 14)}px, 0)`,
              transformOrigin: 'bottom center',
            }}
          >
            <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-emerald-600/30 shadow-sm" />
            <div className="w-2.5 h-6 bg-amber-800/80 rounded-b-sm -mt-1" />
          </div>
        );
      })}
      {title && (
        <div
          className="absolute left-4 bottom-4 px-3.5 py-1.5 rounded-xl bg-white/95 border border-slate-200 shadow-sm"
          style={{ opacity: Math.max(0, r) }}
        >
          <span className="text-[18px] font-extrabold text-slate-900">{title}</span>
        </div>
      )}
      {badgeText && (
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 border border-emerald-300 shadow-sm"
          style={{ opacity: Math.max(0, r) }}
        >
          <span className="text-[16px] font-extrabold text-emerald-800">{badgeText}</span>
        </div>
      )}
    </div>
  );
}
