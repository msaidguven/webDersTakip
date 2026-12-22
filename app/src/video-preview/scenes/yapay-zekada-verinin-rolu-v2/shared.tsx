'use client';

import React from 'react';

export const COLORS = {
  bgDeep: '#071120',
  surface: '#0f1b30',
  surfaceAlt: '#15243e',
  borderSubtle: '#263a5c',
  textPrimary: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  data: '#38bdf8',
  dataFill: '#0c2744',
  ok: '#10b981',
  okFill: '#063329',
  err: '#ef4444',
  errFill: '#3b1219',
  warn: '#f59e0b',
  warnFill: '#38250a',
} as const;

export function DarkGridBg({ accent = COLORS.data }: { accent?: string }) {
  return (
    <g>
      <defs>
        <radialGradient id="v2-dark-glow-tr" cx="85%" cy="15%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.14" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2-dark-glow-bl" cx="15%" cy="85%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#v2-dark-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#v2-dark-glow-bl)" />
      <g opacity="0.1">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke="#38bdf8" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#38bdf8" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function DarkSceneHeader({
  title,
  subtitle,
  thumbnail,
  accent = COLORS.data,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 84)" textAnchor="middle">
      <text y="0" fill={COLORS.textPrimary} fontSize="34" fontWeight="800">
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

export function StatusBadge({
  x,
  y,
  kind,
  label,
}: {
  x: number;
  y: number;
  kind: 'ok' | 'err' | 'warn' | 'data';
  label: string;
}) {
  const palette = {
    ok: { fill: COLORS.okFill, stroke: COLORS.ok, icon: '✓', text: '#6ee7b7' },
    err: { fill: COLORS.errFill, stroke: COLORS.err, icon: '✕', text: '#fca5a5' },
    warn: { fill: COLORS.warnFill, stroke: COLORS.warn, icon: '!', text: '#fcd34d' },
    data: { fill: COLORS.dataFill, stroke: COLORS.data, icon: '◆', text: '#7dd3fc' },
  }[kind];

  const width = Math.max(120, label.length * 10.5 + 48);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={width} height="34" rx="17" fill={palette.fill} stroke={palette.stroke} strokeWidth="2" />
      <circle cx="19" cy="17" r="10" fill={palette.stroke} />
      <text x="19" y="22" textAnchor="middle" fill="#071120" fontSize="14" fontWeight="900">
        {palette.icon}
      </text>
      <text x="38" y="22" fill={palette.text} fontSize="15" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

export function DataPacket({
  x,
  y,
  label,
  color = COLORS.data,
}: {
  x: number;
  y: number;
  label?: string;
  color?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-22" y="-14" width="44" height="28" rx="8" fill={COLORS.surfaceAlt} stroke={color} strokeWidth="2" />
      <circle cx="-10" cy="0" r="3.5" fill={color} />
      <line x1="-2" y1="-4" x2="14" y2="-4" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <line x1="-2" y1="4" x2="10" y2="4" stroke={COLORS.textMuted} strokeWidth="2" strokeLinecap="round" />
      {label && (
        <text x="0" y="28" textAnchor="middle" fill={COLORS.textSecondary} fontSize="12" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

export function DogIllustration({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Ears */}
      <ellipse cx="-30" cy="-22" rx="12" ry="22" transform="rotate(-18 -30 -22)" fill="#b45309" />
      <ellipse cx="30" cy="-22" rx="12" ry="22" transform="rotate(18 30 -22)" fill="#b45309" />
      {/* Head */}
      <circle cx="0" cy="-12" r="30" fill="#f59e0b" />
      {/* Snout */}
      <ellipse cx="0" cy="0" rx="16" ry="12" fill="#fde68a" />
      <ellipse cx="0" cy="-4" rx="6" ry="4" fill="#1e293b" />
      {/* Eyes */}
      <circle cx="-11" cy="-18" r="3.8" fill="#0f172a" />
      <circle cx="11" cy="-18" r="3.8" fill="#0f172a" />
      {/* Smile */}
      <path d="M -7 4 Q 0 10 7 4" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
      {/* Collar */}
      <rect x="-18" y="16" width="36" height="8" rx="4" fill="#38bdf8" />
    </g>
  );
}

export function ThinkingRing({
  x,
  y,
  totalSec,
  progress01,
  label = 'Düşünme süresi',
}: {
  x: number;
  y: number;
  totalSec: number;
  progress01: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(1, progress01));
  const remaining = Math.max(1, Math.ceil(totalSec * (1 - clamped)));
  const r = 24;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * clamped;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-110" y="-34" width="220" height="68" rx="34" fill={COLORS.warnFill} stroke={COLORS.warn} strokeWidth="2.5" />
      <g transform="translate(-70, 0)">
        <circle r={r} fill="#081223" stroke={COLORS.borderSubtle} strokeWidth="4" />
        <circle
          r={r}
          fill="none"
          stroke={COLORS.warn}
          strokeWidth="4"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          transform="rotate(-90)"
          strokeLinecap="round"
        />
        <text y="6" textAnchor="middle" fill="#fcd34d" fontSize="18" fontWeight="900">
          {remaining}
        </text>
      </g>
      <text x="-32" y="-4" fill="#fcd34d" fontSize="14" fontWeight="900">
        {label}
      </text>
      <text x="-32" y="16" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
        {totalSec} sn bekle...
      </text>
    </g>
  );
}

export function CatIllustration({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Ears */}
      <polygon points="-24,-18 -16,-44 -2,-26" fill="#94a3b8" />
      <polygon points="24,-18 16,-44 2,-26" fill="#94a3b8" />
      {/* Head */}
      <circle cx="0" cy="-8" r="24" fill="#cbd5e1" />
      {/* Eyes */}
      <circle cx="-9" cy="-12" r="3.2" fill="#0f172a" />
      <circle cx="9" cy="-12" r="3.2" fill="#0f172a" />
      {/* Nose & Whiskers */}
      <polygon points="0,-5 -4,-1 4,-1" fill="#fb7185" />
      <line x1="-26" y1="-4" x2="-12" y2="-2" stroke="#475569" strokeWidth="1.8" />
      <line x1="-26" y1="3" x2="-12" y2="2" stroke="#475569" strokeWidth="1.8" />
      <line x1="26" y1="-4" x2="12" y2="-2" stroke="#475569" strokeWidth="1.8" />
      <line x1="26" y1="3" x2="12" y2="2" stroke="#475569" strokeWidth="1.8" />
    </g>
  );
}
