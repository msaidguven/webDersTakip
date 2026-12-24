'use client';

import React from 'react';

export const DKAB_COLORS = {
  bgTop: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgBottom: '#D2DFEF',
  surface: '#F8FBFF',
  cream: '#FAF8F2',
  creamBorder: '#CBD5E1',
  navy: '#1E3A5F',
  ink: '#0F172A',
  muted: '#334155',
  subdued: '#475569',
  emerald: '#0F766E',
  emeraldBright: '#059669',
  emeraldSoft: '#E6F7F4',
  greenSoft: '#ECFDF5',
  greenBorder: '#10B981',
  gold: '#D97706',
  goldSoft: '#FEF3C7',
  goldBorder: '#F59E0B',
  sky: '#0284C7',
  skySoft: '#EFF6FF',
  red: '#DC2626',
  redSoft: '#FEF2F2',
  border: '#94A3B8',
} as const;

export function DkabBackground({ accent = DKAB_COLORS.emerald }: { accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="dkab-slate-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={DKAB_COLORS.bgTop} />
          <stop offset="55%" stopColor={DKAB_COLORS.bgMid} />
          <stop offset="100%" stopColor={DKAB_COLORS.bgBottom} />
        </linearGradient>
        <radialGradient id="dkab-glow-tr" cx="84%" cy="14%" r="54%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.11" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dkab-glow-bl" cx="14%" cy="86%" r="50%">
          <stop offset="0%" stopColor={DKAB_COLORS.gold} stopOpacity="0.09" />
          <stop offset="100%" stopColor={DKAB_COLORS.gold} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#dkab-slate-bg)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#dkab-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#dkab-glow-bl)" />
      {/* Subtle geometric lattice echoing calm architecture without clutter */}
      <g opacity="0.16">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke="#94B0D4" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#94B0D4" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function DkabHeader({
  title,
  subtitle,
  thumbnail,
  accent = DKAB_COLORS.emerald,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 58)" textAnchor="middle">
      <text y="0" fill={DKAB_COLORS.ink} fontSize="34" fontWeight="800" letterSpacing="-0.3">
        {title}
      </text>
      {subtitle && (
        <text y="30" fill={accent} fontSize="18" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** Simple dignified mosque silhouette (reusable) */
export function MosqueSilhouette({
  x = 640,
  y = 460,
  scale = 1,
  fill = '#CBD9E9',
  stroke = '#7C9BBF',
}: {
  x?: number;
  y?: number;
  scale?: number;
  fill?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Left minaret */}
      <rect x="-250" y="-175" width="24" height="175" rx="3" fill={fill} stroke={stroke} strokeWidth="2" />
      <rect x="-257" y="-130" width="38" height="9" rx="3" fill={fill} stroke={stroke} strokeWidth="2" />
      <path d="M-250 -175 L-238 -220 L-226 -175 Z" fill={stroke} />
      {/* Right minaret */}
      <rect x="226" y="-175" width="24" height="175" rx="3" fill={fill} stroke={stroke} strokeWidth="2" />
      <rect x="219" y="-130" width="38" height="9" rx="3" fill={fill} stroke={stroke} strokeWidth="2" />
      <path d="M226 -175 L238 -220 L250 -175 Z" fill={stroke} />
      {/* Side domes */}
      <path d="M-190 -40 Q-145 -115 -100 -40 Z" fill={fill} stroke={stroke} strokeWidth="2" />
      <path d="M100 -40 Q145 -115 190 -40 Z" fill={fill} stroke={stroke} strokeWidth="2" />
      {/* Main body */}
      <rect x="-200" y="-44" width="400" height="44" rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
      {/* Main dome */}
      <path d="M-118 -44 Q0 -195 118 -44 Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
      {/* Crescent finial */}
      <line x1="0" y1="-120" x2="0" y2="-150" stroke={DKAB_COLORS.gold} strokeWidth="3" />
      <path
        d="M-6 -156 A9 9 0 1 0 8 -156 A7 7 0 1 1 -6 -156 Z"
        fill={DKAB_COLORS.gold}
      />
      {/* Arched doorway & windows */}
      <path d="M-24 0 L-24 -22 Q0 -40 24 -22 L24 0 Z" fill={DKAB_COLORS.navy} opacity="0.22" />
      {[-150, -90, 90, 150].map((wx) => (
        <path
          key={wx}
          d={`M${wx - 10} -10 L${wx - 10} -25 Q${wx} -36 ${wx + 10} -25 L${wx + 10} -10 Z`}
          fill={DKAB_COLORS.navy}
          opacity="0.18"
        />
      ))}
    </g>
  );
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Analog clock face with smoothly rotating hands */
export function AnalogClock({
  x,
  y,
  radius = 48,
  hourAngle = 0,
  minuteAngle = 0,
  accent = DKAB_COLORS.emerald,
}: {
  x: number;
  y: number;
  radius?: number;
  hourAngle: number;
  minuteAngle: number;
  accent?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r={radius + 5} fill={DKAB_COLORS.navy} opacity="0.08" cy="4" />
      <circle r={radius} fill={DKAB_COLORS.cream} stroke={accent} strokeWidth="4" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const r1 = radius * 0.78;
        const r2 = radius * 0.9;
        return (
          <line
            key={i}
            x1={round2(Math.sin(a) * r1)}
            y1={round2(-Math.cos(a) * r1)}
            x2={round2(Math.sin(a) * r2)}
            y2={round2(-Math.cos(a) * r2)}
            stroke={DKAB_COLORS.navy}
            strokeWidth={i % 3 === 0 ? 3 : 1.5}
          />
        );
      })}
      {/* Hour hand */}
      <line
        x1="0"
        y1="0"
        x2={round2(Math.sin((hourAngle * Math.PI) / 180) * (radius * 0.48))}
        y2={round2(-Math.cos((hourAngle * Math.PI) / 180) * (radius * 0.48))}
        stroke={DKAB_COLORS.navy}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1="0"
        y1="0"
        x2={round2(Math.sin((minuteAngle * Math.PI) / 180) * (radius * 0.7))}
        y2={round2(-Math.cos((minuteAngle * Math.PI) / 180) * (radius * 0.7))}
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle r="4.5" fill={DKAB_COLORS.gold} />
    </g>
  );
}

/** Dignified simple standing/seated person silhouette for congregation or daily scenes */
export function PersonFigure({
  x,
  y,
  scale = 1,
  shirtColor = '#2563EB',
  skinColor = '#E7B996',
  hairColor = '#334155',
  expression = 'calm',
  armRaise = 0,
  headTilt = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  shirtColor?: string;
  skinColor?: string;
  hairColor?: string;
  expression?: 'calm' | 'happy' | 'worried' | 'thinking';
  armRaise?: number;
  headTilt?: number;
}) {
  const mouthPath =
    expression === 'happy'
      ? 'M-7 8 Q0 14 7 8'
      : expression === 'worried'
        ? 'M-7 12 Q0 7 7 12'
        : expression === 'thinking'
          ? 'M-5 10 L5 9'
          : 'M-6 10 Q0 12 6 10';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Shoulders & torso */}
      <path d="M-24 22 Q-24 -6 0 -6 Q24 -6 24 22 L20 74 L-20 74 Z" fill={shirtColor} />
      {/* Left arm */}
      <path
        d={`M-22 6 L${-36 - armRaise * 6} ${44 - armRaise * 28}`}
        stroke={shirtColor}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Right arm */}
      <path
        d={`M22 6 L${36 + armRaise * 6} ${44 - armRaise * 28}`}
        stroke={shirtColor}
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Head */}
      <g transform={`translate(0, -32) rotate(${headTilt})`}>
        <circle r="21" fill={skinColor} />
        <path d="M-21 -3 Q-21 -23 0 -23 Q21 -23 21 -3 Q10 -12 -10 -12 Q-18 -8 -21 -3 Z" fill={hairColor} />
        <circle cx="-7" cy="0" r="2.2" fill={DKAB_COLORS.ink} />
        <circle cx="7" cy="0" r="2.2" fill={DKAB_COLORS.ink} />
        <path d={mouthPath} fill="none" stroke={DKAB_COLORS.ink} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </g>
  );
}
