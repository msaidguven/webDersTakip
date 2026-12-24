'use client';

import React from 'react';

/**
 * Problem Atölyesi — Tek tema renk paleti
 * Açık krem kareli defter zemini, lacivert yazı,
 * turkuaz (verilen), turuncu (istenen), yeşil (doğrulanan).
 */
export const PALETTE = {
  bg1: '#FAF6EC',
  bg2: '#F4EEE0',
  bg3: '#EDE5D4',
  gridMinor: '#E6DDCB',
  gridMajor: '#D6CBB4',
  paper: '#FFFDF8',
  navy: '#0F2544',
  navySoft: '#2B4263',
  muted: '#52657D',
  border: '#CBD5E1',
  // Verilen (Turkuaz)
  given: '#0D9488',
  givenBg: '#E6F7F5',
  givenText: '#0F5C55',
  // İstenen (Turuncu)
  asked: '#EA580C',
  askedBg: '#FFF1E6',
  askedText: '#9A3412',
  // Doğrulanan (Yeşil)
  verified: '#059669',
  verifiedBg: '#E7F8F0',
  verifiedText: '#065F46',
  // Uyarı / Hata
  danger: '#DC2626',
  dangerBg: '#FEECEC',
  // Kabin / Vurgu
  amber: '#D97706',
  amberBg: '#FEF3C7',
} as const;

export const FONT_FAMILY = "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

/** Kareli defter arka planı + ortak SVG tanımları */
export function NotebookBg({
  idPrefix = 'pa',
  children,
  ariaLabel,
}: {
  idPrefix?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      style={{ fontFamily: FONT_FAMILY }}
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bg1} />
          <stop offset="55%" stopColor={PALETTE.bg2} />
          <stop offset="100%" stopColor={PALETTE.bg3} />
        </linearGradient>
        <pattern id={`${idPrefix}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke={PALETTE.gridMinor}
            strokeWidth="1"
          />
        </pattern>
        <pattern id={`${idPrefix}-grid-major`} width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill={`url(#${idPrefix}-grid)`} />
          <path
            d="M 160 0 L 0 0 0 160"
            fill="none"
            stroke={PALETTE.gridMajor}
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      <rect width="1280" height="720" fill={`url(#${idPrefix}-bg)`} />
      <rect width="1280" height="720" fill={`url(#${idPrefix}-grid-major)`} opacity="0.72" />
      {/* Subtle left notebook margin line */}
      <line x1="68" y1="0" x2="68" y2="720" stroke="#E5B7A3" strokeWidth="2" opacity="0.45" />
      {children}
    </svg>
  );
}

/** Sade sahne başlığı — paragraf veya dolgu etiketi yok */
export function SceneHeader({
  title,
  tag,
  tagColor = PALETTE.given,
  tagBg = PALETTE.givenBg,
  tagText = PALETTE.givenText,
}: {
  title: string;
  tag?: string;
  tagColor?: string;
  tagBg?: string;
  tagText?: string;
}) {
  return (
    <g>
      {tag && (
        <g transform="translate(94, 42)">
          <rect
            x="0"
            y="0"
            width={Math.max(120, tag.length * 11 + 34)}
            height="34"
            rx="17"
            fill={tagBg}
            stroke={tagColor}
            strokeWidth="2"
          />
          <text
            x={Math.max(120, tag.length * 11 + 34) / 2}
            y="22"
            textAnchor="middle"
            fill={tagText}
            fontSize="16"
            fontWeight="800"
          >
            {tag}
          </text>
        </g>
      )}
      <text
        x="94"
        y={tag ? 116 : 86}
        fill={PALETTE.navy}
        fontSize="40"
        fontWeight="900"
        letterSpacing="-0.5"
      >
        {title}
      </text>
    </g>
  );
}

/** Küçük renkli durum etiketi (renk + simge/yazı birlikte) */
export function PillBadge({
  x,
  y,
  label,
  tone = 'given',
  width,
  fontSize = 20,
}: {
  x: number;
  y: number;
  label: string;
  tone?: 'given' | 'asked' | 'verified' | 'danger' | 'navy';
  width?: number;
  fontSize?: number;
}) {
  const styles = {
    given: { fill: PALETTE.givenBg, stroke: PALETTE.given, text: PALETTE.givenText },
    asked: { fill: PALETTE.askedBg, stroke: PALETTE.asked, text: PALETTE.askedText },
    verified: { fill: PALETTE.verifiedBg, stroke: PALETTE.verified, text: PALETTE.verifiedText },
    danger: { fill: PALETTE.dangerBg, stroke: PALETTE.danger, text: PALETTE.danger },
    navy: { fill: '#E8EDF4', stroke: PALETTE.navy, text: PALETTE.navy },
  }[tone];
  const w = width ?? Math.max(130, label.length * (fontSize * 0.62) + 38);
  const h = fontSize + 24;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height={h} rx={h / 2} fill={styles.fill} stroke={styles.stroke} strokeWidth="2.5" />
      <text
        x={w / 2}
        y={h / 2 + fontSize * 0.34}
        textAnchor="middle"
        fill={styles.text}
        fontSize={fontSize}
        fontWeight="800"
      >
        {label}
      </text>
    </g>
  );
}

/** Basit öğrenci silueti (el sallayabilen) */
export function StudentFigure({
  x,
  y,
  scale = 1,
  shirt = '#0D9488',
  wave = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  shirt?: string;
  wave?: number;
}) {
  const armAngle = -125 + Math.sin(wave * Math.PI * 2) * 20;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Head */}
      <circle cx="0" cy="-42" r="11" fill="#F2C6A0" stroke={PALETTE.navy} strokeWidth="2" />
      {/* Body */}
      <rect x="-10" y="-29" width="20" height="28" rx="8" fill={shirt} stroke={PALETTE.navy} strokeWidth="2" />
      {/* Legs */}
      <line x1="-5" y1="-1" x2="-6" y2="16" stroke={PALETTE.navy} strokeWidth="4" strokeLinecap="round" />
      <line x1="5" y1="-1" x2="6" y2="16" stroke={PALETTE.navy} strokeWidth="4" strokeLinecap="round" />
      {/* Left arm */}
      <line x1="-10" y1="-22" x2="-19" y2="-8" stroke={PALETTE.navy} strokeWidth="3.5" strokeLinecap="round" />
      {/* Right waving arm */}
      <g transform={`translate(10, -23) rotate(${armAngle})`}>
        <line x1="0" y1="0" x2="18" y2="0" stroke={PALETTE.navy} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Teleferik kabini (S1, S2, S15, S23'te yeniden kullanılabilir) */
export function CableCarCabin({
  x,
  y,
  label,
  highlight = false,
  scale = 1,
}: {
  x: number;
  y: number;
  label?: string;
  highlight?: boolean;
  scale?: number;
}) {
  const bodyColor = highlight ? PALETTE.verified : PALETTE.asked;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Hanger wheel & arm */}
      <circle cx="0" cy="-68" r="7" fill={PALETTE.navy} />
      <line x1="0" y1="-61" x2="0" y2="-32" stroke={PALETTE.navy} strokeWidth="4" />
      {/* Cabin shell */}
      <rect
        x="-46"
        y="-32"
        width="92"
        height="68"
        rx="16"
        fill={bodyColor}
        stroke={PALETTE.navy}
        strokeWidth="3"
      />
      {/* Windows */}
      <rect x="-34" y="-20" width="28" height="28" rx="6" fill="#E6F4F8" stroke={PALETTE.navy} strokeWidth="2" />
      <rect x="6" y="-20" width="28" height="28" rx="6" fill="#E6F4F8" stroke={PALETTE.navy} strokeWidth="2" />
      {/* Bottom stripe */}
      <rect x="-46" y="18" width="92" height="10" fill={PALETTE.navy} opacity="0.18" />
      {label && (
        <g transform="translate(0, 56)">
          <rect x="-48" y="-15" width="96" height="30" rx="15" fill={PALETTE.paper} stroke={PALETTE.navy} strokeWidth="2" />
          <text x="0" y="6" textAnchor="middle" fill={PALETTE.navy} fontSize="15" fontWeight="800">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/** Sade işlem/sonuç kartı */
export function MathCard({
  x,
  y,
  w,
  h,
  tone = 'paper',
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: 'paper' | 'given' | 'asked' | 'verified' | 'danger';
  children: React.ReactNode;
}) {
  const fills = {
    paper: { fill: PALETTE.paper, stroke: PALETTE.navy },
    given: { fill: PALETTE.givenBg, stroke: PALETTE.given },
    asked: { fill: PALETTE.askedBg, stroke: PALETTE.asked },
    verified: { fill: PALETTE.verifiedBg, stroke: PALETTE.verified },
    danger: { fill: PALETTE.dangerBg, stroke: PALETTE.danger },
  }[tone];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        width={w}
        height={h}
        rx="22"
        fill={fills.fill}
        stroke={fills.stroke}
        strokeWidth="3"
      />
      {children}
    </g>
  );
}
