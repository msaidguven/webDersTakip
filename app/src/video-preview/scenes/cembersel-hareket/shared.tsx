'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01 } from '../../timeline';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('cembersel-hareket');

export const PHYS_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  // Zorunlu tutarlı fizik renk dili:
  velocity: '#2563EB', // Mavi: hız vektörleri
  velocitySoft: '#DBEAFE',
  force: '#DC2626', // Kırmızı: merkezcil kuvvet & gerilme
  forceSoft: '#FEE2E2',
  accel: '#EA580C', // Turuncu: merkezcil ivme
  accelSoft: '#FFEDD5',
  radius: '#059669', // Yeşil: yarıçap ve konum
  radiusSoft: '#D1FAE5',
  angular: '#7C3AED', // Mor: açısal değişkenler
  angularSoft: '#EDE9FE',
  weight: '#475569', // Gri: ağırlık ve yardımcı çizgiler
  weightSoft: '#F1F5F9',
  track: '#94A3B8',
} as const;

/** Deterministic 2-decimal rounding to prevent SSR hydration mismatch on trig functions. */
export function r2(n: number): string {
  return n.toFixed(2);
}

/** Computes rounded point on a circle (angle in radians, 0 = right, clockwise in SVG). */
export function circlePoint(cx: number, cy: number, radius: number, angleRad: number): { x: number; y: number } {
  return {
    x: Number((cx + radius * Math.cos(angleRad)).toFixed(2)),
    y: Number((cy + radius * Math.sin(angleRad)).toFixed(2)),
  };
}

/** Shared 1280x720 stage wrapper with Fen theme. */
export function PhysicsStage({
  ariaLabel,
  eyebrow = '11. Sınıf · Fizik · Çembersel Hareket',
  title,
  tag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  tag?: string;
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
      rightTag={tag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Sequential reveal wrapper driven strictly by cue progress (no t=0 flicker). */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 10,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${offsetY}px)`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Centered HTML/CSS thinking countdown timer (height 48px), placed safely above y >= 635. */
export function ThinkTimerPill({
  label = 'Düşünme Süresi',
  secondsLeft,
  progress,
}: {
  label?: string;
  secondsLeft: number;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-amber-50 text-amber-950 shadow-md border-2 border-amber-400">
      <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-200 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/** Clean framed real photograph card with strict overflow protection and zero cropping. */
export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  className = '',
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        <img src={src} alt={alt} className="w-full h-full rounded-xl object-contain" />
      </div>
      {(label || sublabel) && (
        <div className="px-4 py-2.5 bg-white border-t border-slate-100 shrink-0">
          {label && <div className="text-[17px] font-extrabold text-slate-900 leading-tight">{label}</div>}
          {sublabel && <div className="text-[14px] font-semibold text-slate-600 mt-0.5">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}

/** Crisp SVG vector arrow with arrowhead and optional label placed off the shaft. */
export function VectorArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 4,
  label,
  labelDx = 0,
  labelDy = -14,
  dashed = false,
  opacity = 1,
  headSize = 11,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  dashed?: boolean;
  opacity?: number;
  headSize?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2 || opacity <= 0.01) return null;

  const ux = dx / len;
  const uy = dy / len;
  const tipX = x2;
  const tipY = y2;
  const baseX = x2 - ux * headSize;
  const baseY = y2 - uy * headSize;
  const px = -uy * (headSize * 0.55);
  const py = ux * (headSize * 0.55);

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  return (
    <g opacity={opacity}>
      <line
        x1={r2(x1)}
        y1={r2(y1)}
        x2={r2(baseX)}
        y2={r2(baseY)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '7 5' : undefined}
      />
      <polygon
        points={`${r2(tipX)},${r2(tipY)} ${r2(baseX + px)},${r2(baseY + py)} ${r2(baseX - px)},${r2(baseY - py)}`}
        fill={color}
      />
      {label && (
        <g transform={`translate(${r2(midX + labelDx)}, ${r2(midY + labelDy)})`}>
          <rect
            x={-Math.max(22, label.length * 6.5 + 10)}
            y={-13}
            width={Math.max(44, label.length * 13 + 20)}
            height={26}
            rx={13}
            fill="#FFFFFF"
            stroke={color}
            strokeWidth={2}
          />
          <text
            y={5}
            textAnchor="middle"
            fill={color}
            fontSize="16"
            fontWeight="800"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/** SVG circular arc path from startAngle to endAngle (radians, clockwise in SVG). */
export function arcPath(cx: number, cy: number, radius: number, startRad: number, endRad: number): string {
  const diff = endRad - startRad;
  if (Math.abs(diff) < 0.005) return '';
  const p1 = circlePoint(cx, cy, radius, startRad);
  const p2 = circlePoint(cx, cy, radius, endRad);
  const largeArc = Math.abs(diff) > Math.PI ? 1 : 0;
  const sweep = diff >= 0 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${p2.x} ${p2.y}`;
}

/** SVG filled sector wedge for angular displacement. */
export function sectorPath(cx: number, cy: number, radius: number, startRad: number, endRad: number): string {
  const diff = endRad - startRad;
  if (Math.abs(diff) < 0.005) return '';
  const p1 = circlePoint(cx, cy, radius, startRad);
  const p2 = circlePoint(cx, cy, radius, endRad);
  const largeArc = Math.abs(diff) > Math.PI ? 1 : 0;
  const sweep = diff >= 0 ? 1 : 0;
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${p2.x} ${p2.y} Z`;
}

/** Top-down scientific car schematic for horizontal curve & velocity scenes. */
export function TopDownCar({
  x,
  y,
  angleDeg,
  color = '#1E293B',
  scale = 1,
}: {
  x: number;
  y: number;
  angleDeg: number;
  color?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${r2(x)}, ${r2(y)}) rotate(${r2(angleDeg)}) scale(${scale})`}>
      {/* Wheels */}
      <rect x="-15" y="-13" width="9" height="4" rx="1.5" fill="#0F172A" />
      <rect x="6" y="-13" width="9" height="4" rx="1.5" fill="#0F172A" />
      <rect x="-15" y="9" width="9" height="4" rx="1.5" fill="#0F172A" />
      <rect x="6" y="9" width="9" height="4" rx="1.5" fill="#0F172A" />
      {/* Body */}
      <rect x="-20" y="-10" width="40" height="20" rx="6" fill={color} stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Windshield (front is +x) */}
      <rect x="3" y="-7.5" width="9" height="15" rx="2.5" fill="#BAE6FD" />
      <rect x="-14" y="-7" width="7" height="14" rx="2" fill="#94A3B8" opacity="0.5" />
    </g>
  );
}

/** Clean, consistent moving mass particle on a circular orbit. */
export function OrbitBody({
  x,
  y,
  radius = 12,
  color = '#0F172A',
  label,
}: {
  x: number;
  y: number;
  radius?: number;
  color?: string;
  label?: string;
}) {
  return (
    <g transform={`translate(${r2(x)}, ${r2(y)})`}>
      <circle r={radius + 5} fill={color} opacity={0.14} />
      <circle r={radius} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
      {label && (
        <text y={5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          {label}
        </text>
      )}
    </g>
  );
}

/** Clean mathematical formula pill/box. */
export function FormulaBadge({
  formula,
  accent = PHYS_COLORS.text,
  bg = '#FFFFFF',
  border = '#CBD5E1',
  sublabel,
}: {
  formula: string;
  accent?: string;
  bg?: string;
  border?: string;
  sublabel?: string;
}) {
  return (
    <div
      className="rounded-2xl px-5 py-3 shadow-sm border-2 flex flex-col items-center justify-center"
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <div className="text-[26px] font-black tracking-tight leading-tight" style={{ color: accent }}>
        {formula}
      </div>
      {sublabel && <div className="text-[14px] font-bold text-slate-600 mt-1">{sublabel}</div>}
    </div>
  );
}
