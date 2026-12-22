'use client';

import React from 'react';

export const LAB_COLORS = {
  bgDeep: '#060d1f',
  bgMid: '#0b1736',
  panel: '#0f1f44',
  panelAlt: '#152955',
  border: '#26427a',
  textPrimary: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  cyan: '#22d3ee',
  teal: '#06b6d4',
  cyanFill: '#0b2b4c',
  purple: '#a855f7',
  purpleFill: '#241546',
  green: '#10b981',
  greenFill: '#083329',
  yellow: '#f59e0b',
  yellowBright: '#facc15',
  yellowFill: '#352509',
  red: '#ef4444',
  redFill: '#39131c',
} as const;

export function LabBackground({ accent = LAB_COLORS.cyan }: { accent?: string }) {
  return (
    <g>
      <defs>
        <radialGradient id="v3-glow-tr" cx="84%" cy="16%" r="54%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v3-glow-bl" cx="14%" cy="84%" r="48%">
          <stop offset="0%" stopColor={LAB_COLORS.purple} stopOpacity="0.14" />
          <stop offset="100%" stopColor={LAB_COLORS.purple} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#v3-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#v3-glow-bl)" />
      <g opacity="0.11">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`vx-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke="#38bdf8" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#38bdf8" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function LabHeader({
  title,
  subtitle,
  thumbnail,
  accent = LAB_COLORS.cyan,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 74)" textAnchor="middle">
      <text y="0" fill={LAB_COLORS.textPrimary} fontSize="34" fontWeight="800">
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

/** 2.5D derinlikli yapay zekâ işlem merkezi */
export function AiCore25D({
  x,
  y,
  scale = 1,
  pulse = 0,
  label = 'YAPAY ZEKÂ MERKEZİ',
}: {
  x: number;
  y: number;
  scale?: number;
  pulse?: number;
  label?: string;
}) {
  const glowR = 92 + Math.sin(pulse * Math.PI * 2) * 5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="0" r={glowR} fill={LAB_COLORS.cyan} fillOpacity="0.09" stroke={LAB_COLORS.cyan} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="8 6" />
      {/* 2.5D alt gölge katmanı */}
      <polygon
        points="0,-78 72,-38 72,46 0,86 -72,46 -72,-38"
        transform="translate(0, 10)"
        fill="#040814"
        stroke="#1e3a6e"
        strokeWidth="2"
      />
      {/* Ana altıgen gövde */}
      <polygon
        points="0,-78 72,-38 72,46 0,86 -72,46 -72,-38"
        fill={LAB_COLORS.panelAlt}
        stroke={LAB_COLORS.cyan}
        strokeWidth="3"
      />
      {/* İç çekirdek */}
      <polygon
        points="0,-46 42,-22 42,26 0,50 -42,26 -42,-22"
        fill={LAB_COLORS.cyanFill}
        stroke={LAB_COLORS.purple}
        strokeWidth="2.5"
      />
      {/* Sinir ağı düğümleri */}
      <circle cx="0" cy="-18" r="6" fill={LAB_COLORS.cyan} />
      <circle cx="-18" cy="10" r="6" fill={LAB_COLORS.purple} />
      <circle cx="18" cy="10" r="6" fill={LAB_COLORS.green} />
      <line x1="0" y1="-18" x2="-18" y2="10" stroke={LAB_COLORS.textSecondary} strokeWidth="2" />
      <line x1="0" y1="-18" x2="18" y2="10" stroke={LAB_COLORS.textSecondary} strokeWidth="2" />
      <line x1="-18" y1="10" x2="18" y2="10" stroke={LAB_COLORS.textSecondary} strokeWidth="2" />
      <text x="0" y="114" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="14" fontWeight="800" letterSpacing="1">
        {label}
      </text>
    </g>
  );
}

export function PlantIcon({ scale = 1, sunny = true }: { scale?: number; sunny?: boolean }) {
  const leafColor = sunny ? '#10b981' : '#059669';
  const leafDark = sunny ? '#047857' : '#065f46';
  return (
    <g transform={`scale(${scale})`}>
      {/* Saksı */}
      <polygon points="-16,14 16,14 12,34 -12,34" fill="#d97706" stroke="#92400e" strokeWidth="2" />
      <rect x="-19" y="10" width="38" height="6" rx="3" fill="#f59e0b" />
      {/* Gövde */}
      <line x1="0" y1="10" x2="0" y2="-18" stroke={leafDark} strokeWidth="4" strokeLinecap="round" />
      {/* Yapraklar */}
      <path d="M0,0 C-18,-2 -24,-18 -6,-22 C0,-18 2,-6 0,0 Z" fill={leafColor} />
      <path d="M0,-6 C18,-8 24,-24 6,-28 C0,-24 -2,-12 0,-6 Z" fill={leafColor} />
      <circle cx="0" cy="-24" r="7" fill="#facc15" />
    </g>
  );
}

export function CatIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <polygon points="-18,-10 -22,-32 -4,-18" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <polygon points="18,-10 22,-32 4,-18" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <ellipse cx="0" cy="0" rx="22" ry="18" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
      <circle cx="-8" cy="-3" r="3" fill="#0f172a" />
      <circle cx="8" cy="-3" r="3" fill="#0f172a" />
      <polygon points="-3,4 3,4 0,8" fill="#ec4899" />
      <line x1="-22" y1="2" x2="-10" y2="3" stroke="#9a3412" strokeWidth="1.5" />
      <line x1="-22" y1="7" x2="-10" y2="6" stroke="#9a3412" strokeWidth="1.5" />
      <line x1="22" y1="2" x2="10" y2="3" stroke="#9a3412" strokeWidth="1.5" />
      <line x1="22" y1="7" x2="10" y2="6" stroke="#9a3412" strokeWidth="1.5" />
    </g>
  );
}

export function DogIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="-20" cy="-2" rx="7" ry="14" fill="#92400e" />
      <ellipse cx="20" cy="-2" rx="7" ry="14" fill="#92400e" />
      <ellipse cx="0" cy="0" rx="20" ry="19" fill="#d97706" stroke="#78350f" strokeWidth="2" />
      <ellipse cx="0" cy="7" rx="11" ry="8" fill="#fef3c7" />
      <circle cx="-7" cy="-5" r="3" fill="#0f172a" />
      <circle cx="7" cy="-5" r="3" fill="#0f172a" />
      <ellipse cx="0" cy="4" rx="4.5" ry="3.2" fill="#0f172a" />
    </g>
  );
}

export function BirdIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx="0" cy="4" rx="20" ry="16" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
      <path d="M-16,2 C-26,-10 -12,-20 -4,-6 Z" fill="#0284c7" />
      <circle cx="8" cy="-4" r="3" fill="#0f172a" />
      <polygon points="18,-2 28,2 18,6" fill="#facc15" />
    </g>
  );
}

export function CactusIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="-7" y="-24" width="14" height="44" rx="7" fill="#10b981" stroke="#047857" strokeWidth="2" />
      <path d="M-7,2 H-15 V-10" fill="none" stroke="#10b981" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7,-4 H15 V-16" fill="none" stroke="#10b981" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="-13" y="16" width="26" height="8" rx="3" fill="#d97706" />
    </g>
  );
}

export function TulipIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <line x1="0" y1="22" x2="0" y2="-4" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
      <path d="M0,16 C-12,12 -14,2 -2,6 Z" fill="#10b981" />
      <path d="M-12,-14 C-12,2 12,2 12,-14 L6,-6 L0,-18 L-6,-6 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="1.5" />
    </g>
  );
}

export function MushroomIcon({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="-6" y="-2" width="12" height="22" rx="5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
      <path d="M-20,0 C-20,-20 20,-20 20,0 Z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <circle cx="-8" cy="-8" r="3" fill="#ffffff" />
      <circle cx="6" cy="-10" r="2.5" fill="#ffffff" />
      <circle cx="10" cy="-4" r="2" fill="#ffffff" />
    </g>
  );
}

export function ThinkingCountdown({
  x,
  y,
  progress,
  label = 'Düşünme Zamanı',
}: {
  x: number;
  y: number;
  progress: number;
  label?: string;
}) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0, Math.min(1, progress)));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-105" y="-24" width="210" height="48" rx="24" fill={LAB_COLORS.yellowFill} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
      <circle cx="-74" cy="0" r={r} fill="none" stroke="#451a03" strokeWidth="4" />
      <circle
        cx="-74"
        cy="0"
        r={r}
        fill="none"
        stroke={LAB_COLORS.yellowBright}
        strokeWidth="4"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 -74 0)"
        strokeLinecap="round"
      />
      <text x="-74" y="5" textAnchor="middle" fill={LAB_COLORS.yellowBright} fontSize="14" fontWeight="900">
        ?
      </text>
      <text x="16" y="5" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">
        {label}
      </text>
    </g>
  );
}

export function DataParticleStream({
  x1,
  y1,
  x2,
  y2,
  t,
  color = LAB_COLORS.cyan,
  count = 4,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color?: string;
  count?: number;
}) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="6 6" />
      {Array.from({ length: count }).map((_, i) => {
        const localT = (t * 1.4 + i / count) % 1;
        const px = x1 + (x2 - x1) * localT;
        const py = y1 + (y2 - y1) * localT;
        return <circle key={i} cx={px} cy={py} r="4.5" fill={color} />;
      })}
    </g>
  );
}
