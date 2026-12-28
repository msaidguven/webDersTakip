'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const MATH_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  blueText: '#1D4ED8',
  emerald: '#059669',
  emeraldSoft: '#D1FAE5',
  emeraldText: '#047857',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  amberText: '#B45309',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  roseText: '#BE123C',
  violet: '#7C3AED',
  violetSoft: '#EDE9FE',
  violetText: '#5B21B6',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type MathSfxKind = ShortEventSfxKind | 'whoosh' | 'correct' | 'wrong';

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: MathSfxKind,
  volume = 0.18,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (kind === 'whoosh') {
        playSceneTransitionSfx('slide-left', volume);
      } else {
        const mapped: ShortEventSfxKind =
          kind === 'correct' ? 'victory' : kind === 'wrong' ? 'impact' : kind;
        const p = kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

export function MathStage({
  ariaLabel,
  eyebrow = '8. Sınıf · Matematik · Veri Analizi',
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
      theme="matematik"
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

export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 12,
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

/** Polar to SVG Cartesian coordinates with rounded trigonometry. */
export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [
    Number((cx + r * Math.cos(rad)).toFixed(2)),
    Number((cy + r * Math.sin(rad)).toFixed(2)),
  ];
}

/** Builds an SVG wedge path from startDeg to endDeg (clockwise from 12 o'clock). */
export function describePieWedge(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const span = endDeg - startDeg;
  if (span <= 0.1) return '';
  if (span >= 359.9) {
    const [x1, y1] = polarToCartesian(cx, cy, r, startDeg);
    const [x2, y2] = polarToCartesian(cx, cy, r, startDeg + 180);
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 1 1 ${x2} ${y2} A ${r} ${r} 0 1 1 ${x1} ${y1} Z`;
  }
  const [x1, y1] = polarToCartesian(cx, cy, r, startDeg);
  const [x2, y2] = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = span > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

/** Builds an SVG arc stroke from startDeg to endDeg. */
export function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const span = endDeg - startDeg;
  if (span <= 0.1) return '';
  const [x1, y1] = polarToCartesian(cx, cy, r, startDeg);
  const [x2, y2] = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = span > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
}

export interface BarGroupData {
  label: string;
  values: {
    value: number;
    color: string;
    growth?: number; // 0..1
    highlighted?: boolean;
  }[];
}

/** Reusable SVG Column Chart with real axes, gridlines, and zero-baseline bar growth. */
export function AnimatedBarChart({
  width = 640,
  height = 380,
  maxY,
  yTicks,
  yLabel,
  groups,
  axesProgress = 1,
  showValues = true,
  highlightMax = false,
}: {
  width?: number;
  height?: number;
  maxY: number;
  yTicks: number[];
  yLabel?: string;
  groups: BarGroupData[];
  axesProgress?: number;
  showValues?: boolean;
  highlightMax?: boolean;
}) {
  const padL = 68;
  const padR = 24;
  const padT = 32;
  const padB = 54;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const baseY = padT + plotH;
  const axP = clamp01(axesProgress);

  const maxVal = Math.max(...groups.flatMap((g) => g.values.map((v) => v.value)));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full overflow-visible"
      aria-label="Sütun grafiği"
    >
      {/* Gridlines & Y ticks */}
      {yTicks.map((tick) => {
        const ty = baseY - (tick / maxY) * plotH;
        return (
          <g key={tick} opacity={axP}>
            <line
              x1={padL}
              y1={r2(ty)}
              x2={padL + plotW * axP}
              y2={r2(ty)}
              stroke="#E2E8F0"
              strokeWidth={1.5}
              strokeDasharray={tick === 0 ? undefined : '4 4'}
            />
            <text
              x={padL - 12}
              y={r2(ty + 6)}
              textAnchor="end"
              fill="#475569"
              fontSize="16"
              fontWeight="700"
            >
              {tick}
            </text>
          </g>
        );
      })}

      {/* Y-axis label */}
      {yLabel && (
        <text
          x={padL - 10}
          y={16}
          textAnchor="start"
          fill="#1E293B"
          fontSize="15"
          fontWeight="800"
          opacity={axP}
        >
          {yLabel}
        </text>
      )}

      {/* Main Axes */}
      <line
        x1={padL}
        y1={baseY}
        x2={padL}
        y2={r2(baseY - plotH * axP)}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <line
        x1={padL}
        y1={baseY}
        x2={r2(padL + plotW * axP)}
        y2={baseY}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Bars */}
      {groups.map((g, gi) => {
        const slotW = plotW / groups.length;
        const centerX = padL + slotW * (gi + 0.5);
        const count = g.values.length;
        const barW = Math.min(58, (slotW * 0.72) / count);
        const gap = count > 1 ? 6 : 0;
        const totalGroupW = count * barW + (count - 1) * gap;
        const startX = centerX - totalGroupW / 2;

        return (
          <g key={g.label}>
            {g.values.map((v, vi) => {
              const grow = clamp01(v.growth ?? 1);
              const barH = (v.value / maxY) * plotH * grow;
              const bx = startX + vi * (barW + gap);
              const by = baseY - barH;
              const isMax = highlightMax && v.value === maxVal;
              const isHighlighted = v.highlighted || isMax;

              return (
                <g key={`${g.label}-${vi}`}>
                  <rect
                    x={r2(bx)}
                    y={r2(by)}
                    width={r2(barW)}
                    height={r2(Math.max(0, barH))}
                    rx={6}
                    fill={v.color}
                    stroke={isHighlighted ? '#0F172A' : 'none'}
                    strokeWidth={isHighlighted ? 2.5 : 0}
                  />
                  {showValues && grow > 0.25 && (
                    <text
                      x={r2(bx + barW / 2)}
                      y={r2(by - 8)}
                      textAnchor="middle"
                      fill={isHighlighted ? '#0F172A' : '#334155'}
                      fontSize="16"
                      fontWeight="800"
                      opacity={clamp01((grow - 0.25) / 0.35)}
                    >
                      {Math.round(v.value * grow)}
                    </text>
                  )}
                </g>
              );
            })}

            <text
              x={r2(centerX)}
              y={baseY + 26}
              textAnchor="middle"
              fill="#0F172A"
              fontSize="17"
              fontWeight="800"
              opacity={axP}
            >
              {g.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export interface LineSeriesData {
  id: string;
  label: string;
  color: string;
  points: { value: number; pointReveal?: number }[];
  lineProgress?: number; // 0..1 across segments
}

/** Reusable SVG Line Chart with real coordinate points and progressive line drawing. */
export function AnimatedLineChart({
  width = 640,
  height = 380,
  minY = 0,
  maxY,
  yTicks,
  xLabels,
  yLabel,
  series,
  axesProgress = 1,
  showValues = true,
}: {
  width?: number;
  height?: number;
  minY?: number;
  maxY: number;
  yTicks: number[];
  xLabels: string[];
  yLabel?: string;
  series: LineSeriesData[];
  axesProgress?: number;
  showValues?: boolean;
}) {
  const padL = 74;
  const padR = 32;
  const padT = 32;
  const padB = 54;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const baseY = padT + plotH;
  const axP = clamp01(axesProgress);
  const spanY = Math.max(1, maxY - minY);

  const getCoord = (idx: number, val: number): [number, number] => {
    const x =
      xLabels.length <= 1
        ? padL + plotW / 2
        : padL + (idx / (xLabels.length - 1)) * (plotW - 24) + 12;
    const y = baseY - ((val - minY) / spanY) * plotH;
    return [x, y];
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-full overflow-visible"
      aria-label="Çizgi grafiği"
    >
      {/* Gridlines & Y ticks */}
      {yTicks.map((tick) => {
        const ty = baseY - ((tick - minY) / spanY) * plotH;
        return (
          <g key={tick} opacity={axP}>
            <line
              x1={padL}
              y1={r2(ty)}
              x2={r2(padL + plotW * axP)}
              y2={r2(ty)}
              stroke="#E2E8F0"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <text
              x={padL - 12}
              y={r2(ty + 6)}
              textAnchor="end"
              fill="#475569"
              fontSize="16"
              fontWeight="700"
            >
              {tick}
            </text>
          </g>
        );
      })}

      {yLabel && (
        <text
          x={padL - 10}
          y={16}
          textAnchor="start"
          fill="#1E293B"
          fontSize="15"
          fontWeight="800"
          opacity={axP}
        >
          {yLabel}
        </text>
      )}

      {/* Main Axes */}
      <line
        x1={padL}
        y1={baseY}
        x2={padL}
        y2={r2(baseY - plotH * axP)}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <line
        x1={padL}
        y1={baseY}
        x2={r2(padL + plotW * axP)}
        y2={baseY}
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* X labels */}
      {xLabels.map((lbl, idx) => {
        const [cx] = getCoord(idx, minY);
        return (
          <g key={lbl} opacity={axP}>
            <line x1={r2(cx)} y1={baseY} x2={r2(cx)} y2={baseY + 6} stroke="#0F172A" strokeWidth={2} />
            <text
              x={r2(cx)}
              y={baseY + 26}
              textAnchor="middle"
              fill="#0F172A"
              fontSize="16"
              fontWeight="800"
            >
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Series lines & points */}
      {series.map((s) => {
        const coords = s.points.map((pt, idx) => getCoord(idx, pt.value));
        const segCount = Math.max(0, coords.length - 1);
        const lp = clamp01(s.lineProgress ?? 1);

        return (
          <g key={s.id}>
            {/* Progressive line segments */}
            {coords.slice(0, -1).map(([x1, y1], idx) => {
              const [x2, y2] = coords[idx + 1];
              const segStart = idx / segCount;
              const segEnd = (idx + 1) / segCount;
              const localT = clamp01((lp - segStart) / Math.max(0.01, segEnd - segStart));
              if (localT <= 0) return null;
              const curX = x1 + (x2 - x1) * localT;
              const curY = y1 + (y2 - y1) * localT;
              return (
                <line
                  key={idx}
                  x1={r2(x1)}
                  y1={r2(y1)}
                  x2={r2(curX)}
                  y2={r2(curY)}
                  stroke={s.color}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Points & Value Labels */}
            {coords.map(([cx, cy], idx) => {
              const pr = clamp01(s.points[idx].pointReveal ?? 1);
              if (pr <= 0) return null;
              return (
                <g key={idx} opacity={pr}>
                  <circle
                    cx={r2(cx)}
                    cy={r2(cy)}
                    r={r2(6 * pr + 2)}
                    fill="#FFFFFF"
                    stroke={s.color}
                    strokeWidth={3.5}
                  />
                  {showValues && (
                    <text
                      x={r2(cx)}
                      y={r2(cy - 14)}
                      textAnchor="middle"
                      fill="#0F172A"
                      fontSize="16"
                      fontWeight="800"
                    >
                      {s.points[idx].value}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
