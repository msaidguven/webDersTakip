'use client';

import React from 'react';

export const KAFIRUN_COLORS = {
  bgTop: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgBottom: '#D2DFEF',
  surface: '#F8FBFF',
  cream: '#FAF6EE',
  creamBorder: '#D4C5A3',
  sandLight: '#EFE4CE',
  sandMid: '#DFCEAC',
  sandDeep: '#C5AC80',
  stoneDark: '#8F7A58',
  navy: '#1E3A5F',
  ink: '#0F172A',
  muted: '#334155',
  subdued: '#475569',
  teal: '#0F766E',
  tealBright: '#0D9488',
  tealSoft: '#E6F7F4',
  sky: '#0369A1',
  skySoft: '#EFF6FF',
  gold: '#B45309',
  goldAccent: '#D97706',
  goldSoft: '#FFFBEB',
  goldBorder: '#D97706',
  green: '#047857',
  greenSoft: '#ECFDF5',
  greenBorder: '#10B981',
  red: '#B91C1C',
  redSoft: '#FEF2F2',
  redBorder: '#EF4444',
  border: '#94A3B8',
} as const;

export const ARABIC_FONT_STACK =
  "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', 'Segoe UI', serif";

export const LATIN_FONT_STACK =
  "var(--font-sans), 'Inter', system-ui, -apple-system, sans-serif";

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Soft Steel Slate daylight background with calm subtle Islamic geometric lattice */
export function KafirunBackground({
  idSuffix = 'main',
  warm = false,
}: {
  idSuffix?: string;
  warm?: boolean;
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`kaf-bg-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={warm ? '#EDE8DF' : KAFIRUN_COLORS.bgTop} />
          <stop offset="55%" stopColor={warm ? '#E4DDD2' : KAFIRUN_COLORS.bgMid} />
          <stop offset="100%" stopColor={warm ? '#D7E0EC' : KAFIRUN_COLORS.bgBottom} />
        </linearGradient>
        <radialGradient id={`kaf-glow-a-${idSuffix}`} cx="82%" cy="16%" r="52%">
          <stop offset="0%" stopColor={KAFIRUN_COLORS.teal} stopOpacity="0.11" />
          <stop offset="100%" stopColor={KAFIRUN_COLORS.teal} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`kaf-glow-b-${idSuffix}`} cx="16%" cy="84%" r="48%">
          <stop offset="0%" stopColor={KAFIRUN_COLORS.goldAccent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={KAFIRUN_COLORS.goldAccent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#kaf-bg-${idSuffix})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#kaf-glow-a-${idSuffix})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#kaf-glow-b-${idSuffix})`} />
      {/* Very subtle 8-fold corner geometry */}
      <g opacity="0.12" stroke={warm ? KAFIRUN_COLORS.stoneDark : KAFIRUN_COLORS.navy} fill="none" strokeWidth="1.2">
        <g transform="translate(88, 92)">
          <rect x="-26" y="-26" width="52" height="52" />
          <rect x="-26" y="-26" width="52" height="52" transform="rotate(45)" />
        </g>
        <g transform="translate(1192, 628)">
          <rect x="-34" y="-34" width="68" height="68" />
          <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" />
        </g>
      </g>
    </g>
  );
}

/** Shared compact header leaving generous breathing room inside 1280×720 */
export function KafirunHeader({
  title,
  subtitle,
  thumbnail,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 58)" textAnchor="middle">
      <text y="0" fill={KAFIRUN_COLORS.ink} fontSize="34" fontWeight="800" letterSpacing="-0.3">
        {title}
      </text>
      {subtitle && (
        <text y="29" fill={KAFIRUN_COLORS.teal} fontSize="18" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** Layered 2.5D historical Makkah landscape with gentle hills and stone dwellings (no persons/prophets) */
export function MakkahBackdrop({
  idSuffix = 'mk',
  panX = 0,
  zoom = 1,
}: {
  idSuffix?: string;
  panX?: number;
  zoom?: number;
}) {
  return (
    <g transform={`translate(640, 470) scale(${round2(zoom)}) translate(${round2(-640 + panX)}, -470)`}>
      <defs>
        <linearGradient id={`sky-mk-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D7E5F3" />
          <stop offset="55%" stopColor="#EAE0CF" />
          <stop offset="100%" stopColor="#E4CEAA" />
        </linearGradient>
      </defs>
      <rect x="-80" y="0" width="1440" height="720" fill={`url(#sky-mk-${idSuffix})`} />
      {/* Warm distant sun disc (pure atmosphere, no religious symbolism) */}
      <circle cx="960" cy="210" r="68" fill="#FDE68A" fillOpacity="0.45" />
      <circle cx="960" cy="210" r="42" fill="#FEF3C7" fillOpacity="0.65" />

      {/* Far desert mountains */}
      <path
        d="M-80 430 Q120 310 310 385 Q520 280 730 375 Q940 295 1140 365 Q1280 320 1360 390 L1360 720 L-80 720 Z"
        fill="#D6C2A3"
      />
      {/* Mid sandstone ridges */}
      <path
        d="M-80 475 Q180 385 410 455 Q640 365 890 445 Q1130 385 1360 455 L1360 720 L-80 720 Z"
        fill="#C8AE87"
      />
      {/* Distant simple flat-roof stone dwellings */}
      <g fill="#E9DEC8" stroke="#A68F68" strokeWidth="1.5">
        <rect x="130" y="458" width="54" height="38" rx="2" />
        <rect x="192" y="446" width="44" height="50" rx="2" />
        <rect x="242" y="466" width="60" height="30" rx="2" />
        <rect x="975" y="452" width="58" height="44" rx="2" />
        <rect x="1040" y="442" width="48" height="54" rx="2" />
        <rect x="1096" y="464" width="52" height="32" rx="2" />
        {/* Tiny arch windows */}
        <g fill="#8F7A58" stroke="none">
          <rect x="148" y="471" width="9" height="14" rx="4" />
          <rect x="208" y="460" width="9" height="15" rx="4" />
          <rect x="995" y="466" width="9" height="14" rx="4" />
          <rect x="1058" y="457" width="9" height="15" rx="4" />
        </g>
      </g>
      {/* Foreground warm valley floor */}
      <path
        d="M-80 500 Q340 482 640 494 Q960 506 1360 486 L1360 720 L-80 720 Z"
        fill="#DFCEAC"
      />
      <path
        d="M-80 555 Q300 538 640 548 Q980 560 1360 542 L1360 720 L-80 720 Z"
        fill="#D2BC96"
        opacity="0.55"
      />
    </g>
  );
}

/** Single-center 8-fold Islamic geometric emblem representing Tevhit (one God, never multiple powers) */
export function TevhitStarEmblem({
  cx,
  cy,
  radius = 64,
  rotationDeg = 0,
  color = KAFIRUN_COLORS.teal,
  accent = KAFIRUN_COLORS.goldAccent,
}: {
  cx: number;
  cy: number;
  radius?: number;
  rotationDeg?: number;
  color?: string;
  accent?: string;
}) {
  const s = round2(radius * 1.15);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r={round2(radius * 1.24)} fill={color} fillOpacity="0.09" stroke={color} strokeWidth="2" strokeDasharray="6 6" />
      <g transform={`rotate(${round2(rotationDeg)})`}>
        <rect x={round2(-s / 2)} y={round2(-s / 2)} width={s} height={s} rx="4" fill={KAFIRUN_COLORS.surface} stroke={color} strokeWidth="3" />
        <rect
          x={round2(-s / 2)}
          y={round2(-s / 2)}
          width={s}
          height={s}
          rx="4"
          fill={KAFIRUN_COLORS.tealSoft}
          fillOpacity="0.72"
          stroke={accent}
          strokeWidth="2.5"
          transform="rotate(45)"
        />
      </g>
      <circle r={round2(radius * 0.28)} fill={color} />
      <circle r={round2(radius * 0.12)} fill="#FFFFFF" />
    </g>
  );
}

/** Respectful, non-caricatured historical stone monoliths representing ancient idol worship */
export function IdolMonolithsEmblem({
  cx,
  cy,
  scale = 1,
}: {
  cx: number;
  cy: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Stone pedestal */}
      <rect x="-78" y="34" width="156" height="18" rx="4" fill="#B6A385" stroke="#7A6950" strokeWidth="2" />
      {/* Three neutral geometric stone blocks / monoliths */}
      <path d="M-58 34 L-50 -24 L-34 -34 L-18 -24 L-10 34 Z" fill="#C9BA9F" stroke="#7A6950" strokeWidth="2" />
      <path d="M-22 34 L-14 -42 L0 -54 L14 -42 L22 34 Z" fill="#DDD0B8" stroke="#7A6950" strokeWidth="2.2" />
      <path d="M12 34 L20 -18 L36 -28 L52 -18 L58 34 Z" fill="#C2B194" stroke="#7A6950" strokeWidth="2" />
      {/* Subtle carved geometric lines */}
      <line x1="-10" y1="-16" x2="10" y2="-16" stroke="#8C7A5F" strokeWidth="2" />
      <line x1="-12" y1="6" x2="12" y2="6" stroke="#8C7A5F" strokeWidth="2" />
    </g>
  );
}

/** Clean animated calendar card showing alternating year */
export function AlternatingCalendarBadge({
  cx,
  cy,
  yearLabel,
  subLabel,
  accent,
  flipProgress = 0,
}: {
  cx: number;
  cy: number;
  yearLabel: string;
  subLabel: string;
  accent: string;
  flipProgress?: number;
}) {
  const scaleY = round2(1 - Math.sin(flipProgress * Math.PI) * 0.14);
  return (
    <g transform={`translate(${cx}, ${cy}) scale(1, ${scaleY})`}>
      <rect x="-92" y="-68" width="184" height="136" rx="18" fill={KAFIRUN_COLORS.surface} stroke={accent} strokeWidth="3" />
      <path d="M-92 -50 Q-92 -68 -74 -68 L74 -68 Q92 -68 92 -50 L92 -28 L-92 -28 Z" fill={accent} />
      {/* Binding rings */}
      <rect x="-46" y="-78" width="12" height="22" rx="6" fill={KAFIRUN_COLORS.navy} />
      <rect x="34" y="-78" width="12" height="22" rx="6" fill={KAFIRUN_COLORS.navy} />
      <text x="0" y="-42" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
        TEKLİF TAKVİMİ
      </text>
      <text x="0" y="10" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="28" fontWeight="900">
        {yearLabel}
      </text>
      <text x="0" y="42" textAnchor="middle" fill={accent} fontSize="17" fontWeight="700">
        {subLabel}
      </text>
    </g>
  );
}
