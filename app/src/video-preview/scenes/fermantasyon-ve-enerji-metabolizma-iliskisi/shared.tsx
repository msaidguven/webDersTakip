'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, easeOutCubic } from '../../timeline';
import { videoAssetUrl } from '../../videoAssetUrl';

export { CinematicCameraLayer, ParallaxDepthLayer, SceneRevealMask };

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export const FEM_COLORS = {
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

export function FemStage({
  ariaLabel,
  eyebrow = '10. Sınıf · Biyoloji · Enerji',
  title,
  rightTag,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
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
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Deterministic reveal wrapper anchored to cueProgress (0..1) with zero CSS transitions */
export function DeterministicReveal({
  t,
  offsetY = 14,
  className = '',
  style,
  children,
}: {
  t: number;
  offsetY?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const p = easeOutCubic(clamp01(t));
  const y = r2((1 - p) * offsetY);
  return (
    <div
      className={className}
      style={{
        opacity: r2(p),
        transform: `translate3d(0, ${y}px, 0)`,
        pointerEvents: p < 0.05 ? 'none' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Clean photo card with overflow protection and object-contain so micrographs/photos are never cropped */
export function FemPhotoCard({
  src,
  alt,
  label,
  sublabel,
  accentColor = FEM_COLORS.teal,
  imgHeightClass = 'h-[210px]',
  className = '',
  children,
}: {
  src: string;
  alt: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
  imgHeightClass?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <span
          className="px-3 py-1 rounded-full text-[15px] font-extrabold tracking-wide"
          style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
        >
          {label}
        </span>
      </div>
      <div
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-100/90 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1`}
      >
        <img
          src={videoAssetUrl(`fermantasyon-ve-enerji-metabolizma-iliskisi/${src}`)}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
      {sublabel && (
        <div className="mt-2.5 text-[18px] font-bold text-slate-800 leading-snug shrink-0">
          {sublabel}
        </div>
      )}
      {children}
    </div>
  );
}

/** Carbon chain molecular visual (6C, 3C, 2C) */
export function CarbonChain({
  cx,
  cy,
  count,
  color = FEM_COLORS.teal,
  label,
  sublabel,
  spacing = 34,
  radius = 14,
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
          strokeWidth={4.5}
          strokeOpacity={0.45}
        />
      )}
      {Array.from({ length: count }).map((_, idx) => (
        <g key={idx} transform={`translate(${r2(startX + idx * spacing)}, 0)`}>
          <circle cx={0} cy={0} r={radius} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={14}
            fontWeight="900"
          >
            C
          </text>
        </g>
      ))}
      {label && (
        <text
          x={0}
          y={radius + 26}
          textAnchor="middle"
          fill={FEM_COLORS.ink}
          fontSize={19}
          fontWeight="800"
        >
          {label}
        </text>
      )}
      {sublabel && (
        <text
          x={0}
          y={radius + 49}
          textAnchor="middle"
          fill={FEM_COLORS.muted}
          fontSize={16}
          fontWeight="700"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/** Molecule badge in SVG with generous padding so text never overflows */
export function MoleculePill({
  cx,
  cy,
  text,
  bg = '#E0F2FE',
  border = '#0284C7',
  textColor = '#0F172A',
  width = 160,
  height = 42,
  fontSize = 18,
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
  fontSize?: number;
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
        strokeWidth={2.5}
      />
      <text
        x={0}
        y={6}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="900"
      >
        {text}
      </text>
    </g>
  );
}

/** Animated SVG arrow line between two points */
export function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  t,
  color = FEM_COLORS.teal,
  strokeWidth = 4,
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
        strokeDasharray={dashed ? '9 6' : undefined}
        strokeLinecap="round"
      />
      {p > 0.14 && (
        <g transform={`translate(${ex}, ${ey}) rotate(${ang})`}>
          <polygon points="6,0 -10,-7 -6,0 -10,7" fill={color} />
        </g>
      )}
    </g>
  );
}

/** Centered thinking countdown timer (height 48px, centered at `y`) */
export function ThinkTimerPill({
  value,
  progress,
  label = 'Düşünme Süresi',
}: {
  value: number | string;
  progress: number;
  label?: string;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900 text-white shadow-md h-[48px]">
      <span className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-[18px] font-black shrink-0">
        {value}
      </span>
      <span className="text-[18px] font-bold whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2 rounded-full bg-slate-700 overflow-hidden shrink-0">
        <div
          className="h-full bg-amber-400 rounded-full"
          style={{ width: `${Math.max(5, Math.round((1 - p) * 100))}%` }}
        />
      </div>
    </div>
  );
}

/** Multiple-choice option card for knowledge-challenge scenes */
export function QuizOptionCard({
  letter,
  text,
  isCorrect,
  revealed,
}: {
  letter: string;
  text: string;
  isCorrect: boolean;
  revealed: boolean;
}) {
  const bg = revealed
    ? isCorrect
      ? 'bg-emerald-50 border-emerald-500'
      : 'bg-slate-50 border-slate-200'
    : 'bg-white border-slate-300';
  const badgeBg = revealed
    ? isCorrect
      ? 'bg-emerald-600 text-white'
      : 'bg-slate-300 text-slate-700'
    : 'bg-slate-900 text-white';

  return (
    <div
      className={`rounded-2xl border-2 px-5 py-4 flex items-center gap-4 shadow-sm ${bg}`}
      style={{ opacity: revealed && !isCorrect ? 0.55 : 1 }}
    >
      <span
        className={`w-11 h-11 rounded-xl flex items-center justify-center text-[20px] font-black shrink-0 ${badgeBg}`}
      >
        {revealed && isCorrect ? '✓' : letter}
      </span>
      <span className="text-[20px] font-bold text-slate-900 leading-snug">{text}</span>
    </div>
  );
}
