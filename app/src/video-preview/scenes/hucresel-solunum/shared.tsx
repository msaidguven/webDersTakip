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
  eyebrow = '10. Sınıf · Biyoloji · Enerji',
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

/** Clean photo card with overflow protection and object-contain so micrographs are never cropped */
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
          className="px-2.5 py-0.5 rounded-full text-[13px] font-extrabold tracking-wide text-slate-900"
          style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
        >
          {label}
        </span>
      </div>
      <div
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-100/90 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1`}
      >
        <img
          src={videoAssetUrl(`hucresel-solunum/${src}`)}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
      {sublabel && (
        <div className="mt-2 text-[15px] font-semibold text-slate-700 leading-snug shrink-0">
          {sublabel}
        </div>
      )}
    </div>
  );
}

/** Carbon chain molecular visual (6C, 3C, 2C, 4C) */
export function CarbonChain({
  cx,
  cy,
  count,
  color = BIO_COLORS.teal,
  label,
  sublabel,
  spacing = 30,
  radius = 12,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  count: number;
  color?: string;
  label?: string;
  sublabel?: string;
  spacing?: number;
  radius?: number;
  opacity?: number;
}) {
  const totalW = (count - 1) * spacing;
  const startX = -totalW / 2;
  return (
    <g transform={`translate(${r2(cx)}, ${r2(cy)})`} opacity={r2(opacity)}>
      {count > 1 && (
        <line
          x1={r2(startX)}
          y1={0}
          x2={r2(startX + totalW)}
          y2={0}
          stroke={color}
          strokeWidth={4}
          strokeOpacity={0.45}
        />
      )}
      {Array.from({ length: count }).map((_, idx) => (
        <g key={idx} transform={`translate(${r2(startX + idx * spacing)}, 0)`}>
          <circle cx={0} cy={0} r={radius} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
          <text
            x={0}
            y={4.5}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={12}
            fontWeight="900"
          >
            C
          </text>
        </g>
      ))}
      {label && (
        <text
          x={0}
          y={radius + 22}
          textAnchor="middle"
          fill={BIO_COLORS.ink}
          fontSize={17}
          fontWeight="800"
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x={0}
          y={radius + 42}
          textAnchor="middle"
          fill={BIO_COLORS.muted}
          fontSize={14}
          fontWeight="600"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/** Molecule badge in SVG */
export function MoleculePill({
  cx,
  cy,
  text,
  bg = '#E0F2FE',
  border = '#0284C7',
  textColor = '#0F172A',
  width = 112,
  height = 36,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  text: string;
  bg?: string;
  border?: string;
  textColor?: string;
  width?: number;
  height?: number;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${r2(cx)}, ${r2(cy)})`} opacity={r2(opacity)}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={height / 2}
        fill={bg}
        stroke={border}
        strokeWidth={2.2}
      />
      <text
        x={0}
        y={5}
        textAnchor="middle"
        fill={textColor}
        fontSize={16}
        fontWeight="900"
      >
        {text}
      </text>
    </g>
  );
}

/** Animated arrow line between two points */
export function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  t,
  color = BIO_COLORS.teal,
  strokeWidth = 3.5,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
}) {
  const p = easeOutCubic(clamp01(t));
  if (p <= 0.02) return null;
  const ex = r2(x1 + (x2 - x1) * p);
  const ey = r2(y1 + (y2 - y1) * p);
  const ang = r2((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={ex}
        y2={ey}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '8 6' : undefined}
        strokeLinecap="round"
      />
      {p > 0.15 && (
        <g transform={`translate(${ex}, ${ey}) rotate(${ang})`}>
          <polygon points="5,0 -9,-6 -6,0 -9,6" fill={color} />
        </g>
      )}
    </g>
  );
}

/** Scientifically accurate schematic mitochondrion (outer membrane, intermembrane space, cristae, matrix) */
export function MitochondrionVector({
  cx,
  cy,
  scale = 1,
  highlightCristae = false,
  highlightMatrix = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  highlightCristae?: boolean;
  highlightMatrix?: boolean;
}) {
  return (
    <g transform={`translate(${r2(cx)}, ${r2(cy)}) scale(${r2(scale)})`}>
      {/* Outer membrane */}
      <rect
        x={-220}
        y={-110}
        width={440}
        height={220}
        rx={108}
        fill="#FED7AA"
        stroke="#C2410C"
        strokeWidth={5}
      />
      {/* Intermembrane space */}
      <rect
        x={-204}
        y={-94}
        width={408}
        height={188}
        rx={92}
        fill="#FFEDD5"
      />
      {/* Inner membrane folded cristae + matrix */}
      <path
        d="M -185 0
           C -185 -68, -145 -78, -120 -78
           L -108 -32 C -105 -18, -90 -18, -87 -32 L -75 -78
           L -45 -78
           L -33 -25 C -30 -10, -14 -10, -11 -25 L 2 -78
           L 34 -78
           L 46 -28 C 49 -14, 65 -14, 68 -28 L 80 -78
           L 118 -78
           C 155 -78, 185 -55, 185 0
           C 185 55, 155 78, 118 78
           L 96 78
           L 84 28 C 81 14, 65 14, 62 28 L 50 78
           L 14 78
           L 2 24 C -1 10, -17 10, -20 24 L -32 78
           L -68 78
           L -80 30 C -83 16, -99 16, -102 30 L -114 78
           C -150 78, -185 62, -185 0 Z"
        fill={highlightMatrix ? '#CCFBF1' : '#FEF3C7'}
        stroke={highlightCristae ? '#0284C7' : '#D97706'}
        strokeWidth={highlightCristae ? 6 : 4.5}
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Centered thinking countdown timer (height 48px, centered at `y`). */
export function ThinkTimer({
  y,
  label = 'Düşün',
  value,
  progress,
}: {
  y: number;
  label?: string;
  value: number | string;
  progress: number;
}) {
  const p = clamp01(progress);
  const w = 236;
  const h = 48;
  return (
    <g transform={`translate(640, ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="24" fill={BIO_COLORS.dark} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={36} height={36} rx="18" fill={BIO_COLORS.amber} />
      <text x={-w / 2 + 24} y="6" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">
        {value}
      </text>
      <text x="-44" y="6" fill="#FFFFFF" fontSize="17" fontWeight="700">
        {label}
      </text>
      <rect x="34" y="-4" width="68" height="8" rx="4" fill="#334155" />
      <rect
        x="34"
        y="-4"
        width={Math.max(4, Math.round(68 * (1 - p)))}
        height="8"
        rx="4"
        fill={BIO_COLORS.amber}
      />
    </g>
  );
}
