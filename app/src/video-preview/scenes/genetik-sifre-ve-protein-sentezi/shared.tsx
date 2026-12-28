'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, easeOutCubic } from '../../timeline';
import { videoAssetUrl } from '../../videoAssetUrl';

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export const BIO_COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  emerald: '#059669',
  emeraldSoft: '#D1FAE5',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  violet: '#7C3AED',
  violetSoft: '#EDE9FE',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  border: '#CBD5E1',
  surface: '#FFFFFF',
  dark: '#0F172A',
} as const;

export function BioStage({
  ariaLabel,
  eyebrow = '12. Sınıf · Biyoloji · Genden Proteine',
  title,
  rightTag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Sequential reveal wrapper with smooth opacity + translateY */
export function CueReveal({
  visible,
  className = '',
  children,
}: {
  visible: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Clean photo card with overflow protection and object-contain so scientific micrographs/models are never cropped */
export function BioPhotoCard({
  src,
  alt,
  label,
  sublabel,
  accentColor = BIO_COLORS.teal,
  imgHeightClass = 'h-[210px]',
  className = '',
}: {
  src: string;
  alt: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
  imgHeightClass?: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <span
          className="px-2.5 py-0.5 rounded-full text-[13px] font-extrabold tracking-wide"
          style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
        >
          {label}
        </span>
      </div>
      <div
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-100/90 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1`}
      >
        <img
          src={videoAssetUrl(`genetik-sifre-ve-protein-sentezi/${src}`)}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
      {sublabel && (
        <div className="mt-2 text-[13px] font-semibold text-slate-700 leading-snug line-clamp-2 shrink-0">
          {sublabel}
        </div>
      )}
    </div>
  );
}

/** Animated SVG flow arrow */
export function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  progress = 1,
  color = BIO_COLORS.teal,
  strokeWidth = 3.5,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress?: number;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
}) {
  const p = clamp01(easeOutCubic(progress));
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const tipX = x1 + dx * p;
  const tipY = y1 + dy * p;
  const headLen = 11;
  const headW = 6;
  const leftX = tipX - ux * headLen - uy * headW;
  const leftY = tipY - uy * headLen + ux * headW;
  const rightX = tipX - ux * headLen + uy * headW;
  const rightY = tipY - uy * headLen - ux * headW;

  if (p <= 0.02) return null;

  return (
    <g>
      <line
        x1={r2(x1)}
        y1={r2(y1)}
        x2={r2(tipX)}
        y2={r2(tipY)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '8 6' : undefined}
      />
      {p > 0.2 && (
        <polygon
          points={`${r2(tipX)},${r2(tipY)} ${r2(leftX)},${r2(leftY)} ${r2(rightX)},${r2(rightY)}`}
          fill={color}
        />
      )}
    </g>
  );
}

/** ThinkTimer pill inside an SVG viewBox */
export function ThinkTimer({
  x = 560,
  y = 54,
  label = 'Düşün',
  value,
  progress,
}: {
  x?: number;
  y?: number;
  label?: string;
  value: number;
  progress: number;
}) {
  const radius = 16;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ * clamp01(progress);

  return (
    <g transform={`translate(${r2(x - 108)}, ${r2(y - 24)})`}>
      <rect
        x={0}
        y={0}
        width={216}
        height={48}
        rx={24}
        fill="#FFFFFF"
        stroke="#0284C7"
        strokeWidth={2}
      />
      <circle cx={28} cy={24} r={radius} fill="#E0F2FE" stroke="#BAE6FD" strokeWidth={3} />
      <circle
        cx={28}
        cy={24}
        r={radius}
        fill="none"
        stroke="#0284C7"
        strokeWidth={3.5}
        strokeDasharray={r2(circ)}
        strokeDashoffset={r2(dashOffset)}
        strokeLinecap="round"
        transform="rotate(-90 28 24)"
      />
      <text
        x={28}
        y={29}
        textAnchor="middle"
        fontSize={14}
        fontWeight={900}
        fill="#0369A1"
      >
        {value}
      </text>
      <text x={58} y={29} fontSize={16} fontWeight={800} fill="#0F172A">
        {label} ({value} sn)
      </text>
    </g>
  );
}

/** Nucleotide badge with color-coded base */
export function BasePill({
  base,
  size = 'md',
}: {
  base: 'A' | 'T' | 'U' | 'G' | 'C';
  size?: 'sm' | 'md' | 'lg';
}) {
  const palette: Record<string, { bg: string; border: string; text: string }> = {
    A: { bg: '#CCFBF1', border: '#0D9488', text: '#115E59' },
    T: { bg: '#FFE4E6', border: '#E11D48', text: '#9F1239' },
    U: { bg: '#FEF3C7', border: '#D97706', text: '#92400E' },
    G: { bg: '#E0F2FE', border: '#0284C7', text: '#075985' },
    C: { bg: '#EDE9FE', border: '#7C3AED', text: '#5B21B6' },
  };
  const p = palette[base] || palette.A;
  const dims =
    size === 'lg'
      ? 'w-12 h-12 text-[22px]'
      : size === 'sm'
        ? 'w-8 h-8 text-[15px]'
        : 'w-10 h-10 text-[18px]';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl font-black border-2 shadow-sm ${dims}`}
      style={{ backgroundColor: p.bg, borderColor: p.border, color: p.text }}
    >
      {base}
    </span>
  );
}
