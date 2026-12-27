'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, easeOutCubic } from '../../timeline';
import { videoAssetUrl } from '../../videoAssetUrl';

export function r2(n: number): string {
  return n.toFixed(2);
}

export const DHS_COLORS = {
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
  bone: '#F5EFE0',
  boneStroke: '#B8A88A',
  muscle: '#DC2626',
  muscleDark: '#991B1B',
  nerve: '#F59E0B',
  border: '#CBD5E1',
  surface: '#FFFFFF',
  dark: '#0F172A',
} as const;

export function DhsStage({
  ariaLabel,
  eyebrow = '11. Sınıf · Biyoloji · Tepki',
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

/** Smooth sequential reveal without flicker */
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

/** Real Wikimedia photo card with overflow safety and object-contain (no cropped anatomy) */
export function DhsPhotoCard({
  src,
  alt,
  label,
  sublabel,
  accentColor = DHS_COLORS.teal,
  imgHeightClass = 'h-[220px]',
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
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1.5`}
      >
        <img
          src={videoAssetUrl(`destek-ve-hareket-sistemi/${src}`)}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
      {sublabel && (
        <div className="mt-2 text-[14px] font-semibold text-slate-700 leading-snug shrink-0">
          {sublabel}
        </div>
      )}
    </div>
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
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="24" fill={DHS_COLORS.dark} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={36} height={36} rx="18" fill={DHS_COLORS.amber} />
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
        fill={DHS_COLORS.amber}
      />
    </g>
  );
}

/**
 * Anatomically accurate biomechanical arm model:
 * - Upper arm (Humerus) vertical, elbow pivot at (0,0)
 * - Forearm (Radius & Ulna) rotates smoothly by `flexion` (0 = extended, 1 = flexed)
 * - Biceps contracts (shortens & thickens) to pull forearm up; Triceps relaxes
 */
export function ArticulatedArmSvg({
  cx,
  cy,
  flexion = 0,
  scale = 1,
  highlightBone = false,
  highlightJoint = false,
  highlightBiceps = false,
  highlightTriceps = false,
  showLeverOverlay = false,
  showAngleArc = false,
}: {
  cx: number;
  cy: number;
  flexion?: number;
  scale?: number;
  highlightBone?: boolean;
  highlightJoint?: boolean;
  highlightBiceps?: boolean;
  highlightTriceps?: boolean;
  showLeverOverlay?: boolean;
  showAngleArc?: boolean;
}) {
  const f = clamp01(flexion);
  // Angle in degrees from horizontal-right (+15 deg extended -> -62 deg flexed)
  const deg = 14 - f * 76;
  const rad = (deg * Math.PI) / 180;
  const foreLen = 185;
  const fx = Math.cos(rad) * foreLen;
  const fy = Math.sin(rad) * foreLen;

  // Biceps insertion point on radius (44px from elbow)
  const insDist = 48;
  const bx = Math.cos(rad) * insDist;
  const by = Math.sin(rad) * insDist;

  // Muscle belly bulge increases when flexed
  const bicepsBulge = 16 + f * 12;
  const tricepsBulge = 18 - f * 6;

  return (
    <g transform={`translate(${r2(cx)}, ${r2(cy)}) scale(${r2(scale)})`}>
      {/* Subtle arm silhouette */}
      <path
        d={`M -34 -195 L 34 -195 L 36 0 Q 36 32 0 32 L ${r2(fx + 10)} ${r2(fy + 26)} L ${r2(fx + 16)} ${r2(fy - 18)} L 16 -24 L 22 -195 Z`}
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Triceps (posterior, behind humerus) */}
      <path
        d={`M -16 -170 Q ${r2(-22 - tricepsBulge)} -85 -14 14 Q -4 -75 -16 -170 Z`}
        fill={highlightTriceps ? '#FB7185' : '#FCA5A5'}
        stroke={highlightTriceps ? '#E11D48' : '#B91C1C'}
        strokeWidth={highlightTriceps ? 3 : 1.8}
        opacity={highlightTriceps ? 1 : 0.85}
      />

      {/* Humerus (upper arm bone) */}
      <rect
        x="-12"
        y="-180"
        width="24"
        height="176"
        rx="11"
        fill={highlightBone ? '#FEF3C7' : DHS_COLORS.bone}
        stroke={highlightBone ? '#D97706' : DHS_COLORS.boneStroke}
        strokeWidth={highlightBone ? 3.5 : 2.2}
      />

      {/* Forearm bones (Radius & Ulna) rotating around elbow (0,0) */}
      <g transform={`rotate(${r2(deg)})`}>
        {/* Ulna */}
        <rect
          x="-8"
          y="-6"
          width="188"
          height="13"
          rx="6"
          fill={highlightBone ? '#FEF3C7' : DHS_COLORS.bone}
          stroke={highlightBone ? '#D97706' : DHS_COLORS.boneStroke}
          strokeWidth={highlightBone ? 3.2 : 2}
        />
        {/* Radius */}
        <rect
          x="10"
          y="-18"
          width="168"
          height="10"
          rx="5"
          fill={highlightBone ? '#FEF3C7' : DHS_COLORS.bone}
          stroke={highlightBone ? '#D97706' : DHS_COLORS.boneStroke}
          strokeWidth={highlightBone ? 3 : 1.8}
        />
        {/* Hand / load */}
        <circle cx="195" cy="-4" r="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* Biceps (anterior, contracts and pulls radius upward) */}
      <path
        d={`M 4 -165 Q ${r2(24 + bicepsBulge)} -80 ${r2(bx)} ${r2(by)} Q 6 -75 4 -165 Z`}
        fill={highlightBiceps ? '#EF4444' : '#F87171'}
        stroke={highlightBiceps ? '#991B1B' : '#B91C1C'}
        strokeWidth={highlightBiceps ? 3.5 : 2}
      />
      {/* Tendon line */}
      <line
        x1={r2(bx * 0.72)}
        y1={r2(by * 0.72)}
        x2={r2(bx)}
        y2={r2(by)}
        stroke="#F1F5F9"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Elbow joint pivot */}
      <circle
        cx="0"
        cy="0"
        r={highlightJoint ? 22 : 16}
        fill={highlightJoint ? '#CCFBF1' : '#E0F2FE'}
        stroke={highlightJoint ? DHS_COLORS.teal : DHS_COLORS.sky}
        strokeWidth={highlightJoint ? 4 : 2.5}
      />
      <circle cx="0" cy="0" r="5" fill={DHS_COLORS.teal} />

      {/* Angle arc */}
      {showAngleArc && (
        <g>
          <line x1="0" y1="0" x2="90" y2="0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
          <path
            d={`M 54 0 A 54 54 0 0 ${deg < 0 ? 0 : 1} ${r2(54 * Math.cos(rad))} ${r2(54 * Math.sin(rad))}`}
            fill="none"
            stroke={DHS_COLORS.teal}
            strokeWidth="3.5"
          />
          <text x="64" y="-12" fill={DHS_COLORS.teal} fontSize="16" fontWeight="900">
            {Math.round(90 + deg)}°
          </text>
        </g>
      )}

      {/* Lever overlay */}
      {showLeverOverlay && (
        <g>
          {/* Fulcrum triangle */}
          <polygon points="0,16 -14,38 14,38" fill={DHS_COLORS.teal} />
          {/* Pull force arrow along biceps */}
          <line
            x1={r2(bx)}
            y1={r2(by)}
            x2={r2(bx - 10)}
            y2={r2(by - 48)}
            stroke={DHS_COLORS.rose}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <polygon
            points={`${r2(bx - 10)},${r2(by - 56)} ${r2(bx - 18)},${r2(by - 42)} ${r2(bx - 2)},${r2(by - 42)}`}
            fill={DHS_COLORS.rose}
          />
        </g>
      )}
    </g>
  );
}

/** Animated arrow line */
export function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  t,
  color = DHS_COLORS.teal,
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
