'use client';

import React, { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import {
  CinematicCameraLayer,
  type CinematicCameraPreset,
  VideoStageFrame,
} from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const PRM_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  text: '#0F172A',
  muted: '#475569',
  blue: '#0284C7',
  blueDark: '#0369A1',
  blueSoft: '#E0F2FE',
  indigo: '#2563EB',
  indigoDark: '#1D4ED8',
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
  volume = 0.14,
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

export function PromptStage({
  ariaLabel,
  eyebrow = '6. Sınıf • Bilişim Teknolojileri ve Yazılım • Bölüm 3/5',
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

/** Monotonic deterministic reveal wrapper synced to audio cues (never flickers). */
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

/** Clean student identity chip used in bridge and human-agency scenes. */
export function StudentChip({
  label = 'Öğrenci',
  sublabel,
  tone = 'blue',
}: {
  label?: string;
  sublabel?: string;
  tone?: 'blue' | 'emerald' | 'violet';
}) {
  const p =
    tone === 'emerald'
      ? { bg: PRM_COLORS.emeraldSoft, border: PRM_COLORS.emerald, icon: PRM_COLORS.emeraldDark, text: '#065F46' }
      : tone === 'violet'
        ? { bg: PRM_COLORS.violetSoft, border: PRM_COLORS.violet, icon: PRM_COLORS.violetDark, text: '#5B21B6' }
        : { bg: PRM_COLORS.blueSoft, border: PRM_COLORS.blue, icon: PRM_COLORS.blueDark, text: '#075985' };

  return (
    <div
      className="inline-flex items-center gap-3 rounded-2xl border-2 bg-white px-4 py-2.5 shadow-sm"
      style={{ borderColor: p.border }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: p.bg, color: p.icon }}
      >
        <GraduationCap className="w-6 h-6" />
      </div>
      <div className="min-w-0">
        <div className="text-[20px] font-extrabold leading-tight" style={{ color: p.text }}>
          {label}
        </div>
        {sublabel && (
          <div className="text-[18px] font-semibold text-slate-600 leading-tight mt-0.5">
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

/** Clean dark-space focus window (explicit physical dark-space exception in VIDEO_SYSTEM_RULES.md). */
export function SpaceLandscapeCanvas({
  planetP = 1,
  baseP = 0,
  domeP = 0,
  lightsP = 0,
  shipP = 0,
  starsP = 1,
  nebula = false,
  className = '',
}: {
  planetP?: number;
  baseP?: number;
  domeP?: number;
  lightsP?: number;
  shipP?: number;
  starsP?: number;
  nebula?: boolean;
  className?: string;
}) {
  const pl = clamp01(planetP);
  const bs = clamp01(baseP);
  const dm = clamp01(domeP);
  const lg = clamp01(lightsP);
  const sh = clamp01(shipP);
  const st = clamp01(starsP);

  const skyTop = lg > 0.05 ? '#3B0764' : '#0F172A';
  const skyMid = lg > 0.05 ? '#7E22CE' : '#1E293B';
  const skyGlow = lg > 0.05 ? '#F97316' : '#334155';

  const starCoords = [
    { x: 42, y: 36, r: 2.2 },
    { x: 110, y: 68, r: 1.8 },
    { x: 185, y: 30, r: 2.5 },
    { x: 268, y: 52, r: 1.7 },
    { x: 342, y: 28, r: 2.1 },
    { x: 410, y: 74, r: 2.0 },
    { x: 82, y: 122, r: 1.6 },
    { x: 366, y: 118, r: 2.4 },
    { x: 224, y: 88, r: 1.5 },
    { x: 446, y: 42, r: 1.9 },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-slate-700/80 shadow-inner ${className}`}
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyMid} ${nebula ? '55%' : '62%'}, ${skyGlow} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 480 280"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Nebula soft glow layers */}
        {(nebula || lg > 0.05) && (
          <g opacity={nebula ? 0.55 : r2(lg * 0.6)}>
            <ellipse cx="135" cy="95" rx="140" ry="62" fill="#A855F7" opacity="0.45" />
            <ellipse cx="345" cy="115" rx="150" ry="58" fill="#FB923C" opacity="0.4" />
            <ellipse cx="240" cy="60" rx="120" ry="40" fill="#38BDF8" opacity="0.28" />
          </g>
        )}

        {/* Stars */}
        <g opacity={r2(st)}>
          {starCoords.map((s) => (
            <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="#F8FAFC" />
          ))}
        </g>

        {/* Ringed Planet in sky */}
        <g
          opacity={r2(pl)}
          transform={`translate(148 ${r2(106 + (1 - pl) * 16)}) scale(${r2(0.8 + 0.2 * pl)})`}
        >
          <ellipse
            cx="0"
            cy="0"
            rx="84"
            ry="20"
            fill="none"
            stroke="#FDBA74"
            strokeWidth="7"
            opacity="0.55"
            transform="rotate(-14)"
          />
          <circle cx="0" cy="0" r="44" fill={lg > 0.1 ? '#C084FC' : '#60A5FA'} />
          <ellipse
            cx="-10"
            cy="-12"
            rx="22"
            ry="10"
            fill="#F8FAFC"
            opacity="0.22"
            transform="rotate(-18)"
          />
          <path
            d="M -82 14 A 84 20 -14 0 0 82 -14"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="7"
            opacity="0.92"
          />
        </g>

        {/* Planet Ground Horizon */}
        <g opacity={r2(Math.max(0.35, pl))}>
          <ellipse cx="240" cy="310" rx="340" ry="120" fill={lg > 0.1 ? '#4C1D95' : '#334155'} />
          <ellipse cx="240" cy="322" rx="340" ry="118" fill={lg > 0.1 ? '#581C87' : '#475569'} />
          <ellipse cx="118" cy="242" rx="28" ry="8" fill="#1E293B" opacity="0.35" />
          <ellipse cx="386" cy="252" rx="34" ry="9" fill="#1E293B" opacity="0.3" />
        </g>

        {/* Research Base Modules */}
        <g
          opacity={r2(bs)}
          transform={`translate(285 ${r2(212 + (1 - bs) * 20)}) scale(${r2(0.85 + 0.15 * bs)})`}
        >
          {/* Side module */}
          <rect x="-66" y="-8" width="42" height="24" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="-56" y="-1" width="10" height="8" rx="2" fill="#38BDF8" />
          {/* Main lab block */}
          <rect x="-28" y="-22" width="66" height="38" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <rect x="-16" y="-10" width="16" height="10" rx="3" fill="#0EA5E9" />
          <rect x="8" y="-10" width="18" height="10" rx="3" fill="#FDBA74" />
          {/* Antenna */}
          <line x1="28" y1="-22" x2="28" y2="-44" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="-46" r="4.5" fill="#FB923C" />
          {/* Right airlock */}
          <rect x="34" y="-6" width="28" height="22" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
        </g>

        {/* Glass Dome over Research Base */}
        <g opacity={r2(dm)} transform={`translate(285 224) scale(${r2(0.82 + 0.18 * dm)})`}>
          <path
            d="M -82 4 A 82 72 0 0 1 82 4 Z"
            fill="rgba(186, 230, 253, 0.24)"
            stroke="#BAE6FD"
            strokeWidth="3.5"
          />
          <path
            d="M -52 -28 A 56 50 0 0 1 -10 -56"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>

        {/* Stylized Geometric Spaceship (Scene 14) */}
        <g
          opacity={r2(sh)}
          transform={`translate(${r2(315 + (1 - sh) * 60)} ${r2(82 + (1 - sh) * 20)}) rotate(-12)`}
        >
          <ellipse cx="0" cy="0" rx="34" ry="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="0" cy="-6" rx="16" ry="8" fill="#38BDF8" opacity="0.88" />
          <rect x="-42" y="-3" width="12" height="6" rx="3" fill="#FB923C" />
          <ellipse cx="-14" cy="10" rx="5" ry="2.5" fill="#CBD5E1" />
          <ellipse cx="14" cy="10" rx="5" ry="2.5" fill="#CBD5E1" />
        </g>
      </svg>
    </div>
  );
}

/** Clean geometric cityscape for Scenes 5 and 6 (simple rect blocks, zero complex clipart paths). */
export function CityBlockCanvas({
  mode,
  towerP = 1,
  vehicleP = 0,
  colorP = 0,
  className = '',
}: {
  mode: 'generic' | 'future';
  towerP?: number;
  vehicleP?: number;
  colorP?: number;
  className?: string;
}) {
  const tw = clamp01(towerP);
  const vh = clamp01(vehicleP);
  const cl = clamp01(colorP);

  const isFuture = mode === 'future';
  const skyBg = isFuture
    ? cl > 0.1
      ? 'linear-gradient(180deg, #0EA5E9 0%, #7DD3FC 50%, #FDE68A 100%)'
      : 'linear-gradient(180deg, #CBD5E1 0%, #E2E8F0 65%, #F1F5F9 100%)'
    : 'linear-gradient(180deg, #E2E8F0 0%, #F1F5F9 72%, #E2E8F0 100%)';

  const buildings = isFuture
    ? [
        { x: 24, w: 48, h: 118, c: cl > 0.1 ? '#2563EB' : '#64748B' },
        { x: 82, w: 56, h: 172, c: cl > 0.1 ? '#0284C7' : '#475569' },
        { x: 148, w: 62, h: 204, c: cl > 0.1 ? '#7C3AED' : '#64748B' },
        { x: 222, w: 54, h: 152, c: cl > 0.1 ? '#0D9488' : '#475569' },
        { x: 288, w: 66, h: 188, c: cl > 0.1 ? '#DB2777' : '#64748B' },
        { x: 366, w: 48, h: 132, c: cl > 0.1 ? '#EA580C' : '#475569' },
      ]
    : [
        { x: 36, w: 56, h: 88, c: '#94A3B8' },
        { x: 108, w: 62, h: 114, c: '#64748B' },
        { x: 186, w: 58, h: 96, c: '#94A3B8' },
        { x: 260, w: 64, h: 122, c: '#64748B' },
        { x: 340, w: 58, h: 82, c: '#94A3B8' },
      ];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 ${
        isFuture && cl > 0.1 ? 'border-sky-400' : 'border-slate-300'
      } ${className}`}
      style={{ background: skyBg }}
    >
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Sun / atmospheric glow */}
        {isFuture && cl > 0.1 && (
          <circle cx="378" cy="48" r="24" fill="#FDE047" opacity={r2(0.85 * cl)} />
        )}

        {/* Geometric buildings */}
        {buildings.map((b, i) => {
          const localTw = isFuture ? clamp01((tw - i * 0.08) / 0.52) : 1;
          const bh = b.h * Math.max(0.18, localTw);
          const by = 222 - bh;
          return (
            <g key={`${b.x}-${i}`}>
              <rect x={b.x} y={r2(by)} width={b.w} height={r2(bh)} rx="6" fill={b.c} />
              {/* Simple window grid */}
              <g opacity={r2(Math.max(0.35, localTw))}>
                <rect x={b.x + 10} y={r2(by + 16)} width="10" height="10" rx="2" fill="#F8FAFC" opacity="0.82" />
                <rect x={b.x + b.w - 20} y={r2(by + 16)} width="10" height="10" rx="2" fill="#F8FAFC" opacity="0.82" />
                {bh > 80 && (
                  <>
                    <rect x={b.x + 10} y={r2(by + 38)} width="10" height="10" rx="2" fill="#F8FAFC" opacity="0.72" />
                    <rect x={b.x + b.w - 20} y={r2(by + 38)} width="10" height="10" rx="2" fill="#F8FAFC" opacity="0.72" />
                  </>
                )}
              </g>
            </g>
          );
        })}

        {/* Ground road bar */}
        <rect x="0" y="218" width="440" height="22" fill={isFuture && cl > 0.1 ? '#1E293B' : '#475569'} />

        {/* Flying vehicle capsules for future city */}
        {isFuture && vh > 0.02 && (
          <g opacity={r2(vh)}>
            <g transform={`translate(${r2(30 + vh * 290)} 62)`}>
              <rect x="-18" y="-6" width="36" height="12" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <rect x="-6" y="-4" width="14" height="5" rx="2.5" fill="#38BDF8" />
              <line x1="-22" y1="0" x2="-40" y2="0" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g transform={`translate(${r2(400 - vh * 260)} 96)`}>
              <rect x="-16" y="-5" width="32" height="10" rx="5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
              <rect x="-8" y="-3" width="12" height="4" rx="2" fill="#C084FC" />
              <line x1="20" y1="0" x2="36" y2="0" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
