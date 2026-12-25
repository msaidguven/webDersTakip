'use client';

import React from 'react';
import { clamp01 } from '../../timeline';

export const DS_FONT =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif';

export const DS_COLORS = {
  // Soft Steel Slate daylight backdrop (per docs/VIDEO_SYSTEM_RULES.md)
  bgStart: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgEnd: '#D2DFEF',

  // Prompt scientific palette
  rich: '#E5484D',
  richDark: '#B91C1C',
  richSoft: '#FEF2F2',
  poor: '#4C8DFF',
  poorDark: '#1D4ED8',
  poorSoft: '#EFF6FF',
  accent: '#FFC857',
  accentDark: '#B45309',
  accentSoft: '#FFFBEB',

  // Surfaces & high-contrast ink
  card: '#F8FBFF',
  cardSoft: '#EEF4FC',
  border: '#94A3B8',
  borderSoft: '#CBD5E1',
  ink: '#0F172A',
  body: '#334155',
  muted: '#475569',

  // Semantic accents
  success: '#10B981',
  successDark: '#047857',
  successSoft: '#ECFDF5',
  violet: '#7C3AED',
  violetDark: '#5B21B6',
  violetSoft: '#F5F3FF',
  teal: '#0D9488',
  tealDark: '#0F766E',
  tealSoft: '#F0FDFA',
} as const;

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export function CircBackdrop({
  id,
  accent = DS_COLORS.rich,
  secondary = DS_COLORS.poor,
}: {
  id: string;
  accent?: string;
  secondary?: string;
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`ds-bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={DS_COLORS.bgStart} />
          <stop offset="55%" stopColor={DS_COLORS.bgMid} />
          <stop offset="100%" stopColor={DS_COLORS.bgEnd} />
        </linearGradient>
        <radialGradient id={`ds-g1-${id}`} cx="86%" cy="14%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`ds-g2-${id}`} cx="14%" cy="86%" r="48%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.09" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ds-bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ds-g1-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ds-g2-${id})`} />
      <g opacity="0.16">
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`vx-${i}`}
            x1={i * 100}
            y1="0"
            x2={i * 100}
            y2="720"
            stroke="#64748B"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`hy-${i}`}
            x1="0"
            y1={i * 100}
            x2="1280"
            y2={i * 100}
            stroke="#64748B"
            strokeWidth="1"
          />
        ))}
      </g>
    </g>
  );
}

export function SceneHeader({
  title,
  subtitle,
  accent = DS_COLORS.rich,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
}) {
  return (
    <g fontFamily={DS_FONT}>
      <rect x="52" y="34" width="236" height="34" rx="17" fill="#0F172A" />
      <circle cx="74" cy="51" r="6" fill={accent} />
      <text x="90" y="57" fill="#FFFFFF" fontSize="15" fontWeight="700">
        7. Sınıf • Fen Bilimleri
      </text>
      <text x="52" y="112" fill={DS_COLORS.ink} fontSize="38" fontWeight="800">
        {title}
      </text>
      {subtitle ? (
        <text x="52" y="142" fill={DS_COLORS.muted} fontSize="20" fontWeight="600">
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

/** Mandatory color legend: blue is a diagram color, blood is never blue. */
export function OxygenLegend({ x = 830, y = 36 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`} fontFamily={DS_FONT}>
      <rect
        width="398"
        height="64"
        rx="14"
        fill={DS_COLORS.card}
        fillOpacity="0.96"
        stroke={DS_COLORS.borderSoft}
        strokeWidth="2"
      />
      <circle cx="22" cy="22" r="8" fill={DS_COLORS.rich} />
      <text x="38" y="28" fill={DS_COLORS.ink} fontSize="14" fontWeight="700">
        Kırmızı = oksijence zengin kan (şema rengi)
      </text>
      <circle cx="22" cy="46" r="8" fill={DS_COLORS.poor} />
      <text x="38" y="52" fill={DS_COLORS.ink} fontSize="14" fontWeight="700">
        Mavi = oksijence fakir (şema rengi)
      </text>
    </g>
  );
}

export function ThinkBadge({
  x = 640,
  y = 590,
  label = 'Düşün ve tahmin et...',
}: {
  x?: number;
  y?: number;
  label?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} fontFamily={DS_FONT}>
      <rect
        x="-170"
        y="-24"
        width="340"
        height="48"
        rx="24"
        fill={DS_COLORS.accentSoft}
        stroke={DS_COLORS.accentDark}
        strokeWidth="2.5"
      />
      <circle cx="-136" cy="0" r="8" fill={DS_COLORS.accentDark} />
      <text x="0" y="7" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="20" fontWeight="800">
        {label}
      </text>
    </g>
  );
}

/** Simple stylized two-sided heart (NO 4 chambers, NO valves). Viewer's LEFT = Kalbin sağı. */
export function SimpleHeart({
  cx,
  cy,
  scale = 1,
  showLabels = false,
  showFlow = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  showLabels?: boolean;
  showFlow?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${r2(scale)})`} fontFamily={DS_FONT}>
      {/* Drop shadow */}
      <path
        d="M0,-62 C-28,-102 -96,-88 -96,-26 C-96,40 -36,86 0,118 C36,86 96,40 96,-26 C96,-88 28,-102 0,-62 Z"
        fill="#0F172A"
        fillOpacity="0.12"
        transform="translate(6, 10)"
      />
      {/* Left half on viewer = Kalbin sağı (O2 poor, blue diagram color) */}
      <path
        d="M0,-62 C-28,-102 -96,-88 -96,-26 C-96,40 -36,86 0,118 Z"
        fill={DS_COLORS.poor}
        stroke="#1E3A8A"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Right half on viewer = Kalbin solu (O2 rich, red diagram color) */}
      <path
        d="M0,-62 C28,-102 96,-88 96,-26 C96,40 36,86 0,118 Z"
        fill={DS_COLORS.rich}
        stroke="#7F1D1D"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Center septum line */}
      <line x1="0" y1="-62" x2="0" y2="118" stroke="#FFFFFF" strokeWidth="4" />
      {/* Subtle 2.5D highlight */}
      <ellipse cx="-48" cy="-30" rx="16" ry="26" fill="#FFFFFF" fillOpacity="0.22" transform="rotate(-18 -48 -30)" />
      <ellipse cx="48" cy="-30" rx="16" ry="26" fill="#FFFFFF" fillOpacity="0.18" transform="rotate(18 48 -30)" />
      {showLabels ? (
        <g>
          <text x="-46" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            Kalbin
          </text>
          <text x="-46" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            sağı
          </text>
          <text x="46" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            Kalbin
          </text>
          <text x="46" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            solu
          </text>
        </g>
      ) : null}
      {showFlow ? (
        <g fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
          <path d="M-46,42 L-46,64 M-54,56 L-46,66 L-38,56" />
          <path d="M46,64 L46,42 M38,50 L46,40 L54,50" />
        </g>
      ) : null}
    </g>
  );
}

/** Deterministic traveling circle along a straight segment */
export function pointOnLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number
): { x: number; y: number } {
  const k = clamp01(t);
  return { x: r2(x1 + (x2 - x1) * k), y: r2(y1 + (y2 - y1) * k) };
}
