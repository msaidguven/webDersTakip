'use client';

import React from 'react';
import { clamp01, lerp } from '../../timeline';

export const ECLIPSE_COLORS = {
  bgTop: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgBottom: '#D2DFEF',
  panel: '#F8FBFF',
  panelSoft: '#EEF4FC',
  border: '#9BB4D4',
  text: '#0F172A',
  muted: '#334155',
  spaceDeep: '#101D38',
  spaceMid: '#182A4D',
  spaceBorder: '#3B5988',
  sunCore: '#FDE047',
  sunMid: '#F59E0B',
  sunOuter: '#EA580C',
  earthOcean: '#2563EB',
  earthOceanDeep: '#1D4ED8',
  earthLand: '#22C55E',
  moonLight: '#E2E8F0',
  moonMid: '#94A3B8',
  moonDark: '#334155',
  moonCopper: '#B45309',
  skyBlue: '#2563EB',
  infoBg: '#F0F9FF',
  infoBorder: '#0284C7',
  infoText: '#0369A1',
  purpleBg: '#F8F7FF',
  purpleBorder: '#7C3AED',
  purpleText: '#5B21B6',
  successBg: '#ECFDF5',
  successBorder: '#10B981',
  successText: '#047857',
  dangerBg: '#FEF2F2',
  dangerBorder: '#EF4444',
  dangerText: '#B91C1C',
  warnBg: '#FFFBEB',
  warnBorder: '#D97706',
  warnText: '#B45309',
} as const;

export function EclipseSlideBg({ accent = ECLIPSE_COLORS.skyBlue }: { accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="ge-slate-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={ECLIPSE_COLORS.bgTop} />
          <stop offset="55%" stopColor={ECLIPSE_COLORS.bgMid} />
          <stop offset="100%" stopColor={ECLIPSE_COLORS.bgBottom} />
        </linearGradient>
        <radialGradient id="ge-glow-tr" cx="85%" cy="16%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ge-glow-bl" cx="15%" cy="85%" r="50%">
          <stop offset="0%" stopColor={ECLIPSE_COLORS.warnBorder} stopOpacity="0.08" />
          <stop offset="100%" stopColor={ECLIPSE_COLORS.warnBorder} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#ge-slate-bg)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#ge-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#ge-glow-bl)" />
      <g opacity="0.18">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`vx-${i}`} x1={i * 104} y1="0" x2={i * 104} y2="720" stroke="#94B0D4" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#94B0D4" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function EclipseHeader({
  title,
  subtitle,
  thumbnail,
  accent = ECLIPSE_COLORS.skyBlue,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 52)" textAnchor="middle">
      <text y="0" fill={ECLIPSE_COLORS.text} fontSize="34" fontWeight="800" letterSpacing="-0.3">
        {title}
      </text>
      {subtitle && (
        <text y="28" fill={accent} fontSize="17" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

const SPACE_STARS: Array<[number, number, number]> = [
  [70, 55, 1.8],
  [160, 120, 1.3],
  [245, 48, 2.0],
  [360, 95, 1.4],
  [490, 60, 1.7],
  [615, 115, 1.2],
  [740, 52, 1.9],
  [880, 98, 1.5],
  [995, 58, 1.8],
  [1090, 130, 1.3],
  [115, 310, 1.5],
  [295, 355, 1.2],
  [460, 325, 1.7],
  [685, 350, 1.4],
  [845, 315, 1.8],
  [1035, 340, 1.5],
];

export function SpaceViewport({
  x,
  y,
  width,
  height,
  clipId,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  clipId: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={width} height={height} rx="24" />
        </clipPath>
        <linearGradient id={`${clipId}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E1B36" />
          <stop offset="100%" stopColor="#182C52" />
        </linearGradient>
      </defs>
      <rect
        x="0"
        y="0"
        width={width}
        height={height}
        rx="24"
        fill={`url(#${clipId}-bg)`}
        stroke={ECLIPSE_COLORS.spaceBorder}
        strokeWidth="3"
      />
      <g clipPath={`url(#${clipId})`}>
        {SPACE_STARS.map(([sx, sy, sr], idx) => (
          <circle
            key={idx}
            cx={(sx / 1140) * width}
            cy={(sy / 390) * height}
            r={sr}
            fill="#E2E8F0"
            opacity="0.45"
          />
        ))}
        {children}
      </g>
    </g>
  );
}

export function SunSphere({
  cx,
  cy,
  r,
  uid = 'sun',
  glowScale = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  uid?: string;
  glowScale?: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-core`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      <circle r={r * 1.65 * glowScale} fill={`url(#${uid}-glow)`} />
      <circle r={r} fill={`url(#${uid}-core)`} stroke="#FDE047" strokeWidth="1.5" />
    </g>
  );
}

export function EarthSphere({
  cx,
  cy,
  r,
  uid = 'earth',
  nightSide = 'right',
}: {
  cx: number;
  cy: number;
  r: number;
  uid?: string;
  nightSide?: 'right' | 'left' | 'none';
}) {
  const clipId = `${uid}-clip`;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <defs>
        <clipPath id={clipId}>
          <circle r={r} />
        </clipPath>
        <radialGradient id={`${uid}-ocean`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>
      </defs>
      <circle r={r} fill={`url(#${uid}-ocean)`} />
      <g clipPath={`url(#${clipId})`}>
        {/* Continents */}
        <path
          d={`M ${-r * 0.65} ${-r * 0.25} Q ${-r * 0.15} ${-r * 0.62} ${r * 0.25} ${-r * 0.2} Q ${r * 0.45} ${r * 0.15} ${r * 0.05} ${r * 0.45} Q ${-r * 0.35} ${r * 0.32} ${-r * 0.65} ${-r * 0.25} Z`}
          fill="#22C55E"
          opacity="0.9"
        />
        <path
          d={`M ${r * 0.28} ${-r * 0.52} Q ${r * 0.72} ${-r * 0.3} ${r * 0.68} ${r * 0.25} Q ${r * 0.35} ${r * 0.05} ${r * 0.28} ${-r * 0.52} Z`}
          fill="#16A34A"
          opacity="0.85"
        />
        {/* Subtle cloud band */}
        <ellipse cx={-r * 0.15} cy={-r * 0.48} rx={r * 0.45} ry={r * 0.11} fill="#FFFFFF" opacity="0.45" />
        <ellipse cx={r * 0.2} cy={r * 0.52} rx={r * 0.38} ry={r * 0.09} fill="#FFFFFF" opacity="0.35" />

        {/* Day/Night terminator */}
        {nightSide === 'right' && (
          <path
            d={`M 0 ${-r - 2} A ${r} ${r} 0 0 1 0 ${r + 2} A ${r * 0.38} ${r} 0 0 0 0 ${-r - 2} Z`}
            fill="#091224"
            opacity="0.62"
          />
        )}
        {nightSide === 'left' && (
          <path
            d={`M 0 ${-r - 2} A ${r} ${r} 0 0 0 0 ${r + 2} A ${r * 0.38} ${r} 0 0 1 0 ${-r - 2} Z`}
            fill="#091224"
            opacity="0.62"
          />
        )}
      </g>
      <circle r={r} fill="none" stroke="#93C5FD" strokeWidth="1.5" opacity="0.65" />
    </g>
  );
}

export function MoonSphere({
  cx,
  cy,
  r,
  uid = 'moon',
  litSide = 'left',
  eclipseDarkness = 0,
}: {
  cx: number;
  cy: number;
  r: number;
  uid?: string;
  litSide?: 'left' | 'right' | 'full';
  eclipseDarkness?: number;
}) {
  const clipId = `${uid}-clip`;
  const dark = clamp01(eclipseDarkness);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <defs>
        <clipPath id={clipId}>
          <circle r={r} />
        </clipPath>
        <radialGradient id={`${uid}-surface`} cx="36%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="65%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </radialGradient>
      </defs>
      <circle r={r} fill={`url(#${uid}-surface)`} />
      <g clipPath={`url(#${clipId})`}>
        {/* Craters */}
        <circle cx={-r * 0.32} cy={-r * 0.25} r={r * 0.18} fill="#94A3B8" opacity="0.55" />
        <circle cx={r * 0.28} cy={r * 0.22} r={r * 0.22} fill="#94A3B8" opacity="0.45" />
        <circle cx={-r * 0.1} cy={r * 0.42} r={r * 0.12} fill="#94A3B8" opacity="0.5" />

        {litSide === 'left' && (
          <path
            d={`M 0 ${-r - 1} A ${r} ${r} 0 0 1 0 ${r + 1} A ${r * 0.2} ${r} 0 0 0 0 ${-r - 1} Z`}
            fill="#1E293B"
            opacity="0.78"
          />
        )}
        {litSide === 'right' && (
          <path
            d={`M 0 ${-r - 1} A ${r} ${r} 0 0 0 0 ${r + 1} A ${r * 0.2} ${r} 0 0 1 0 ${-r - 1} Z`}
            fill="#1E293B"
            opacity="0.78"
          />
        )}

        {/* Copper-dark overlay during lunar eclipse */}
        {dark > 0 && (
          <circle r={r + 1} fill="#7C2D12" opacity={lerp(0, 0.82, dark)} />
        )}
      </g>
      <circle r={r} fill="none" stroke="#E2E8F0" strokeWidth="1" opacity="0.5" />
    </g>
  );
}

export function ModelNotePill({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width="236" height="30" rx="15" fill={ECLIPSE_COLORS.panel} fillOpacity="0.94" stroke={ECLIPSE_COLORS.border} strokeWidth="1.5" />
      <text x="118" y="20" textAnchor="middle" fill={ECLIPSE_COLORS.muted} fontSize="13" fontWeight="700">
        Eğitim amaçlı temsili model
      </text>
    </g>
  );
}
