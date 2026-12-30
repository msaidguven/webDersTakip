'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, easeOutCubic } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

/**
 * Consistent color palette required for Basit Harmonik Hareket:
 * - Equilibrium (O): Blue
 * - Moving body (m): Orange
 * - Restoring force (F): Red
 * - Velocity (v): Green
 * - Acceleration (a): Purple
 * - Spring: Metallic Gray
 * - Time indicators (T, f): Navy
 */
export const SHM_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  equilibrium: '#2563EB', // Mavi
  equilibriumSoft: '#DBEAFE',
  mass: '#EA580C', // Turuncu
  massSoft: '#FFEDD5',
  force: '#DC2626', // Kırmızı
  forceSoft: '#FEE2E2',
  velocity: '#059669', // Yeşil
  velocitySoft: '#D1FAE5',
  accel: '#7C3AED', // Mor
  accelSoft: '#EDE9FE',
  spring: '#475569', // Metalik gri
  springLight: '#94A3B8',
  time: '#1E3A8A', // Lacivert
  timeSoft: '#E0E7FF',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
} as const;

/** Deterministic 2-decimal rounding for SSR/CSR hydration parity. */
export function r2(n: number): string {
  return n.toFixed(2);
}

/** Shared 1280x720 stage wrapper using the Fen subject theme. */
export function SHMStage({
  ariaLabel,
  eyebrow = '12. Sınıf · Fizik · Basit Harmonik Hareket',
  title,
  tag,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  tag?: string;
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
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/**
 * Deterministic sequential reveal wrapper (zero CSS wall-clock transitions).
 * When `cueProgress` is omitted, falls back to crisp binary visibility from `visible`.
 */
export function CueReveal({
  visible,
  progress,
  children,
  className = '',
  offsetY = 12,
  previewOpacity = 0,
}: {
  visible?: boolean;
  progress?: number;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  previewOpacity?: number;
}) {
  const t =
    typeof progress === 'number'
      ? easeOutCubic(clamp01(progress))
      : visible
        ? 1
        : 0;
  const opacity = previewOpacity > 0 ? previewOpacity + (1 - previewOpacity) * t : t;
  const ty = (1 - t) * offsetY;
  return (
    <div
      className={className}
      style={{
        opacity: Number(opacity.toFixed(3)),
        transform: `translate3d(0, ${ty.toFixed(2)}px, 0)`,
        pointerEvents: t > 0.05 ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Clean mathematical formula badge card. */
export function FormulaCard({
  formula,
  label,
  accent = SHM_COLORS.text,
  bg = '#FFFFFF',
  border = SHM_COLORS.border,
  size = 'md',
}: {
  formula: string;
  label?: string;
  accent?: string;
  bg?: string;
  border?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const fontSize = size === 'lg' ? 30 : size === 'sm' ? 21 : 25;
  return (
    <div
      className="rounded-2xl px-4 py-2.5 border-2 shadow-sm flex flex-col items-center justify-center"
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <div
        className="font-black tracking-tight leading-snug text-center whitespace-nowrap"
        style={{ color: accent, fontSize }}
      >
        {formula}
      </div>
      {label && (
        <div className="text-[15px] font-bold text-slate-600 mt-0.5 text-center leading-tight">
          {label}
        </div>
      )}
    </div>
  );
}

/** Centered HTML/CSS thinking countdown timer (height 48px). */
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
      <div className="w-[90px] h-2.5 rounded-full bg-amber-200 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/** Builds a clean deterministic SVG coil path between (x1, y1) and (x2, y2). */
export function buildSpringPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils = 10,
  amplitude = 14,
  leadIn = 18
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < leadIn * 2 + 8) {
    return `M ${r2(x1)} ${r2(y1)} L ${r2(x2)} ${r2(y2)}`;
  }
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;

  const startX = x1 + ux * leadIn;
  const startY = y1 + uy * leadIn;
  const endX = x2 - ux * leadIn;
  const endY = y2 - uy * leadIn;
  const innerLen = len - leadIn * 2;
  const step = innerLen / (coils * 2);

  const pts: string[] = [
    `M ${r2(x1)} ${r2(y1)}`,
    `L ${r2(startX)} ${r2(startY)}`,
  ];

  for (let i = 1; i < coils * 2; i++) {
    const dist = i * step;
    const sign = i % 2 === 1 ? 1 : -1;
    const cx = startX + ux * dist + px * amplitude * sign;
    const cy = startY + uy * dist + py * amplitude * sign;
    pts.push(`L ${r2(cx)} ${r2(cy)}`);
  }

  pts.push(`L ${r2(endX)} ${r2(endY)}`);
  pts.push(`L ${r2(x2)} ${r2(y2)}`);
  return pts.join(' ');
}

/** Clean SVG vector arrow with optional pill label placed off the shaft. */
export function VectorArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 4.5,
  label,
  labelDx = 0,
  labelDy = -22,
  headSize = 12,
  dashed = false,
  opacity = 1,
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
  headSize?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3 || opacity <= 0.01) return null;

  const ux = dx / len;
  const uy = dy / len;
  const baseX = x2 - ux * headSize;
  const baseY = y2 - uy * headSize;
  const px = -uy * (headSize * 0.56);
  const py = ux * (headSize * 0.56);
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const pillHalfW = label ? Math.max(24, label.length * 6.5 + 12) : 0;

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
        points={`${r2(x2)},${r2(y2)} ${r2(baseX + px)},${r2(baseY + py)} ${r2(baseX - px)},${r2(baseY - py)}`}
        fill={color}
      />
      {label && (
        <g transform={`translate(${r2(midX + labelDx)}, ${r2(midY + labelDy)})`}>
          <rect
            x={-pillHalfW}
            y={-14}
            width={pillHalfW * 2}
            height={28}
            rx={14}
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

/** Convenience semantic vector wrappers following prompt color system. */
export function VelocityVector(props: Omit<React.ComponentProps<typeof VectorArrow>, 'color'>) {
  return <VectorArrow {...props} color={SHM_COLORS.velocity} />;
}

export function AccelerationVector(props: Omit<React.ComponentProps<typeof VectorArrow>, 'color'>) {
  return <VectorArrow {...props} color={SHM_COLORS.accel} />;
}

export function RestoringForceVector(props: Omit<React.ComponentProps<typeof VectorArrow>, 'color'>) {
  return <VectorArrow {...props} color={SHM_COLORS.force} />;
}

/** Metallic wall / ceiling mount hatching for spring and pendulum supports. */
export function SupportWall({
  x,
  y,
  width = 16,
  height = 120,
  orientation = 'vertical',
}: {
  x: number;
  y: number;
  width?: number;
  height?: number;
  orientation?: 'vertical' | 'horizontal';
}) {
  const hatches: React.ReactNode[] = [];
  if (orientation === 'vertical') {
    for (let i = 0; i < height; i += 14) {
      hatches.push(
        <line
          key={i}
          x1={x}
          y1={y + i}
          x2={x + width}
          y2={y + i - 10}
          stroke="#94A3B8"
          strokeWidth={2}
        />
      );
    }
    return (
      <g>
        <rect x={x} y={y} width={width} height={height} fill="#E2E8F0" rx={3} />
        <g clipPath={`inset(${y}px 0 0 0)`}>{hatches}</g>
        <line
          x1={x + width}
          y1={y}
          x2={x + width}
          y2={y + height}
          stroke="#334155"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    );
  }

  for (let i = 0; i < width; i += 14) {
    hatches.push(
      <line
        key={i}
        x1={x + i}
        y1={y}
        x2={x + i - 10}
        y2={y + height}
        stroke="#94A3B8"
        strokeWidth={2}
      />
    );
  }
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="#E2E8F0" rx={3} />
      {hatches}
      <line
        x1={x}
        y1={y + height}
        x2={x + width}
        y2={y + height}
        stroke="#334155"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Reusable horizontal or vertical spring-mass oscillator.
 * `massPos` is absolute pixel coordinate along the spring axis.
 */
export function SpringOscillator({
  anchorX,
  anchorY,
  massX,
  massY,
  massWidth = 58,
  massHeight = 52,
  massLabel = 'm',
  coils = 10,
  coilAmp = 15,
  orientation = 'horizontal',
  springColor = SHM_COLORS.spring,
  massColor = SHM_COLORS.mass,
  showWall = true,
  wallSize = 110,
}: {
  anchorX: number;
  anchorY: number;
  massX: number;
  massY: number;
  massWidth?: number;
  massHeight?: number;
  massLabel?: string;
  coils?: number;
  coilAmp?: number;
  orientation?: 'horizontal' | 'vertical';
  springColor?: string;
  massColor?: string;
  showWall?: boolean;
  wallSize?: number;
}) {
  const springEndX = orientation === 'horizontal' ? massX - massWidth / 2 : massX;
  const springEndY = orientation === 'vertical' ? massY - massHeight / 2 : massY;
  const d = buildSpringPath(anchorX, anchorY, springEndX, springEndY, coils, coilAmp, 16);

  return (
    <g>
      {showWall && orientation === 'horizontal' && (
        <SupportWall
          x={anchorX - 16}
          y={anchorY - wallSize / 2}
          width={16}
          height={wallSize}
          orientation="vertical"
        />
      )}
      {showWall && orientation === 'vertical' && (
        <SupportWall
          x={anchorX - wallSize / 2}
          y={anchorY - 16}
          width={wallSize}
          height={16}
          orientation="horizontal"
        />
      )}
      {/* Metallic spring shadow */}
      <path
        d={d}
        fill="none"
        stroke="#0F172A"
        strokeOpacity={0.1}
        strokeWidth={8}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Metallic spring body */}
      <path
        d={d}
        fill="none"
        stroke={springColor}
        strokeWidth={4.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Anchor ring */}
      <circle cx={anchorX} cy={anchorY} r={5} fill="#334155" />
      {/* Moving mass block */}
      <g transform={`translate(${r2(massX)}, ${r2(massY)})`}>
        <rect
          x={-massWidth / 2}
          y={-massHeight / 2 + 4}
          width={massWidth}
          height={massHeight}
          rx={12}
          fill="#0F172A"
          opacity={0.1}
        />
        <rect
          x={-massWidth / 2}
          y={-massHeight / 2}
          width={massWidth}
          height={massHeight}
          rx={12}
          fill={massColor}
          stroke="#FFFFFF"
          strokeWidth={3}
        />
        <rect
          x={-massWidth / 2 + 6}
          y={-massHeight / 2 + 6}
          width={massWidth - 12}
          height={10}
          rx={5}
          fill="#FFFFFF"
          opacity={0.28}
        />
        <text
          y={6}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="20"
          fontWeight="900"
        >
          {massLabel}
        </text>
      </g>
    </g>
  );
}

/** Vertical blue dashed equilibrium marker with O badge. */
export function EquilibriumMarker({
  x,
  topY,
  bottomY,
  label = 'O',
  labelY,
}: {
  x: number;
  topY: number;
  bottomY: number;
  label?: string;
  labelY?: number;
}) {
  const badgeY = labelY ?? bottomY + 18;
  return (
    <g>
      <line
        x1={x}
        y1={topY}
        x2={x}
        y2={bottomY}
        stroke={SHM_COLORS.equilibrium}
        strokeWidth={2.5}
        strokeDasharray="7 6"
      />
      <circle cx={x} cy={badgeY} r={17} fill={SHM_COLORS.equilibrium} stroke="#FFFFFF" strokeWidth={2.5} />
      <text x={x} y={badgeY + 6} textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
        {label}
      </text>
    </g>
  );
}

/** Horizontal K–(P)–O–(R)–L oscillation axis. */
export function OscillationAxis({
  centerX,
  y,
  amplitudePx,
  showMidPoints = false,
  showCenterLabel = true,
  leftLabel = 'K',
  rightLabel = 'L',
}: {
  centerX: number;
  y: number;
  amplitudePx: number;
  showMidPoints?: boolean;
  showCenterLabel?: boolean;
  leftLabel?: string;
  rightLabel?: string;
}) {
  const kX = centerX - amplitudePx;
  const lX = centerX + amplitudePx;
  const pX = centerX - amplitudePx / 2;
  const rX = centerX + amplitudePx / 2;
  const mainTicks = [
    { x: kX, label: leftLabel, color: SHM_COLORS.mass, showLabel: true },
    { x: centerX, label: 'O', color: SHM_COLORS.equilibrium, showLabel: showCenterLabel },
    { x: lX, label: rightLabel, color: SHM_COLORS.mass, showLabel: true },
  ];
  return (
    <g>
      <line
        x1={kX - 28}
        y1={y}
        x2={lX + 28}
        y2={y}
        stroke="#94A3B8"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {mainTicks.map((pt) => (
        <g key={pt.label}>
          <line x1={pt.x} y1={y - 10} x2={pt.x} y2={y + 10} stroke={pt.color} strokeWidth={3.5} />
          {pt.showLabel && (
            <text x={pt.x} y={y + 34} textAnchor="middle" fill={pt.color} fontSize="20" fontWeight="900">
              {pt.label}
            </text>
          )}
        </g>
      ))}
      {showMidPoints &&
        [
          { x: pX, label: 'P' },
          { x: rX, label: 'R' },
        ].map((pt) => (
          <g key={pt.label}>
            <line x1={pt.x} y1={y - 8} x2={pt.x} y2={y + 8} stroke="#475569" strokeWidth={2.5} />
            <text x={pt.x} y={y + 32} textAnchor="middle" fill="#334155" fontSize="18" fontWeight="800">
              {pt.label}
            </text>
          </g>
        ))}
    </g>
  );
}

/** Amplitude r double-headed bracket between O and one extreme. */
export function AmplitudeIndicator({
  x1,
  x2,
  y,
  label = 'r (genlik)',
  opacity = 1,
}: {
  x1: number;
  x2: number;
  y: number;
  label?: string;
  opacity?: number;
}) {
  if (opacity <= 0.01) return null;
  const minX = Math.min(x1, x2);
  const maxX = Math.max(x1, x2);
  const midX = (minX + maxX) / 2;
  return (
    <g opacity={opacity}>
      <line x1={minX} y1={y - 8} x2={minX} y2={y + 8} stroke={SHM_COLORS.time} strokeWidth={2.5} />
      <line x1={maxX} y1={y - 8} x2={maxX} y2={y + 8} stroke={SHM_COLORS.time} strokeWidth={2.5} />
      <line x1={minX + 4} y1={y} x2={maxX - 4} y2={y} stroke={SHM_COLORS.time} strokeWidth={3.5} />
      <polygon points={`${minX},${y} ${minX + 10},${y - 5} ${minX + 10},${y + 5}`} fill={SHM_COLORS.time} />
      <polygon points={`${maxX},${y} ${maxX - 10},${y - 5} ${maxX - 10},${y + 5}`} fill={SHM_COLORS.time} />
      <rect x={midX - 58} y={y - 32} width={116} height={24} rx={12} fill={SHM_COLORS.timeSoft} stroke={SHM_COLORS.time} strokeWidth={1.5} />
      <text x={midX} y={y - 15} textAnchor="middle" fill={SHM_COLORS.time} fontSize="15" fontWeight="800">
        {label}
      </text>
    </g>
  );
}

/** Dynamic displacement arrow x from equilibrium O to instantaneous mass position. */
export function DisplacementIndicator({
  originX,
  currentX,
  y,
  label = 'x',
}: {
  originX: number;
  currentX: number;
  y: number;
  label?: string;
}) {
  const dx = currentX - originX;
  if (Math.abs(dx) < 8) {
    return (
      <g>
        <circle cx={originX} cy={y} r={5} fill={SHM_COLORS.mass} />
        <text x={originX} y={y + 24} textAnchor="middle" fill={SHM_COLORS.mass} fontSize="16" fontWeight="800">
          x = 0
        </text>
      </g>
    );
  }
  const dir = dx >= 0 ? 1 : -1;
  const tipX = currentX;
  const baseX = currentX - dir * 10;
  const midX = (originX + currentX) / 2;
  return (
    <g>
      <line x1={originX} y1={y - 7} x2={originX} y2={y + 7} stroke={SHM_COLORS.equilibrium} strokeWidth={2.5} />
      <line x1={originX} y1={y} x2={r2(baseX)} y2={y} stroke={SHM_COLORS.mass} strokeWidth={4} strokeLinecap="round" />
      <polygon
        points={`${r2(tipX)},${y} ${r2(baseX)},${y - 6} ${r2(baseX)},${y + 6}`}
        fill={SHM_COLORS.mass}
      />
      <text x={r2(midX)} y={y + 24} textAnchor="middle" fill={SHM_COLORS.mass} fontSize="16" fontWeight="800">
        {label}
      </text>
    </g>
  );
}

/** Reusable simple pendulum oscillating along a true circular arc. */
export function PendulumOscillator({
  pivotX,
  pivotY,
  lengthPx,
  angleRad,
  bobRadius = 20,
  bobLabel = 'm',
  bobColor = SHM_COLORS.mass,
  showCeiling = true,
  ceilingWidth = 100,
  showEquilibrium = true,
  showAngleArc = false,
  showTangentForce = false,
  stringLabel,
}: {
  pivotX: number;
  pivotY: number;
  lengthPx: number;
  angleRad: number; // 0 = straight down, positive = right
  bobRadius?: number;
  bobLabel?: string;
  bobColor?: string;
  showCeiling?: boolean;
  ceilingWidth?: number;
  showEquilibrium?: boolean;
  showAngleArc?: boolean;
  showTangentForce?: boolean;
  stringLabel?: string;
}) {
  const bobX = pivotX + lengthPx * Math.sin(angleRad);
  const bobY = pivotY + lengthPx * Math.cos(angleRad);
  const midX = (pivotX + bobX) / 2;
  const midY = (pivotY + bobY) / 2;

  const arcR = 46;
  const arcEndX = pivotX + arcR * Math.sin(angleRad);
  const arcEndY = pivotY + arcR * Math.cos(angleRad);
  const sweep = angleRad >= 0 ? 0 : 1;

  // Tangent restoring force direction (pointing back toward angle = 0)
  const fLen = Math.min(82, Math.abs(Math.sin(angleRad)) * 220);
  const sign = angleRad >= 0 ? -1 : 1;
  const tx = Math.cos(angleRad) * sign;
  const ty = -Math.sin(angleRad) * sign;

  return (
    <g>
      {showCeiling && (
        <SupportWall
          x={pivotX - ceilingWidth / 2}
          y={pivotY - 14}
          width={ceilingWidth}
          height={14}
          orientation="horizontal"
        />
      )}
      {showEquilibrium && (
        <line
          x1={pivotX}
          y1={pivotY}
          x2={pivotX}
          y2={pivotY + lengthPx + bobRadius + 16}
          stroke={SHM_COLORS.equilibrium}
          strokeWidth={2}
          strokeDasharray="6 6"
        />
      )}
      {showAngleArc && Math.abs(angleRad) > 0.03 && (
        <g>
          <path
            d={`M ${r2(pivotX)} ${r2(pivotY + arcR)} A ${arcR} ${arcR} 0 0 ${sweep} ${r2(arcEndX)} ${r2(arcEndY)}`}
            fill="none"
            stroke={SHM_COLORS.time}
            strokeWidth={2.5}
          />
          <text
            x={r2(pivotX + (angleRad >= 0 ? 18 : -18))}
            y={r2(pivotY + arcR + 20)}
            textAnchor="middle"
            fill={SHM_COLORS.time}
            fontSize="16"
            fontWeight="800"
          >
            α
          </text>
        </g>
      )}
      {/* String */}
      <line
        x1={pivotX}
        y1={pivotY}
        x2={r2(bobX)}
        y2={r2(bobY)}
        stroke="#334155"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      {stringLabel && (
        <g transform={`translate(${r2(midX + (angleRad >= 0 ? 22 : -22))}, ${r2(midY)})`}>
          <rect x={-16} y={-13} width={32} height={26} rx={8} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.5} />
          <text y={6} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">
            {stringLabel}
          </text>
        </g>
      )}
      <circle cx={pivotX} cy={pivotY} r={5} fill="#0F172A" />
      {/* Bob */}
      <circle cx={r2(bobX)} cy={r2(bobY + 4)} r={bobRadius} fill="#0F172A" opacity={0.12} />
      <circle
        cx={r2(bobX)}
        cy={r2(bobY)}
        r={bobRadius}
        fill={bobColor}
        stroke="#FFFFFF"
        strokeWidth={3}
      />
      <text
        x={r2(bobX)}
        y={r2(bobY + 6)}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="18"
        fontWeight="900"
      >
        {bobLabel}
      </text>
      {showTangentForce && fLen > 12 && (
        <RestoringForceVector
          x1={bobX + tx * (bobRadius + 6)}
          y1={bobY + ty * (bobRadius + 6)}
          x2={bobX + tx * (bobRadius + 6 + fLen)}
          y2={bobY + ty * (bobRadius + 6 + fLen)}
          label="F"
          labelDx={tx < 0 ? -12 : 12}
          labelDy={-28}
          strokeWidth={4}
        />
      )}
    </g>
  );
}

/** Analog stopwatch SVG for period T visualization. */
export function OscillationTimer({
  cx,
  cy,
  radius = 64,
  phase01,
  label = 'T (Periyot)',
  readout,
}: {
  cx: number;
  cy: number;
  radius?: number;
  phase01: number; // 0..1 around the dial
  label?: string;
  readout?: string;
}) {
  const angle = -Math.PI / 2 + phase01 * Math.PI * 2;
  const handX = cx + (radius - 14) * Math.cos(angle);
  const handY = cy + (radius - 14) * Math.sin(angle);
  const sweptAngle = Math.min(0.999, Math.max(0, phase01)) * Math.PI * 2;
  const endAngle = -Math.PI / 2 + sweptAngle;
  const sx = cx + (radius - 6) * Math.cos(-Math.PI / 2);
  const sy = cy + (radius - 6) * Math.sin(-Math.PI / 2);
  const ex = cx + (radius - 6) * Math.cos(endAngle);
  const ey = cy + (radius - 6) * Math.sin(endAngle);
  const largeArc = sweptAngle > Math.PI ? 1 : 0;

  return (
    <g>
      <rect x={cx - 14} y={cy - radius - 16} width={28} height={12} rx={4} fill={SHM_COLORS.time} />
      <circle cx={cx} cy={cy} r={radius} fill="#FFFFFF" stroke={SHM_COLORS.time} strokeWidth={5} />
      {phase01 > 0.01 && (
        <path
          d={`M ${cx} ${cy} L ${r2(sx)} ${r2(sy)} A ${radius - 6} ${radius - 6} 0 ${largeArc} 1 ${r2(ex)} ${r2(ey)} Z`}
          fill={SHM_COLORS.timeSoft}
          opacity={0.9}
        />
      )}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 12;
        const inner = i % 3 === 0 ? radius - 14 : radius - 9;
        return (
          <line
            key={i}
            x1={r2(cx + inner * Math.cos(a))}
            y1={r2(cy + inner * Math.sin(a))}
            x2={r2(cx + (radius - 3) * Math.cos(a))}
            y2={r2(cy + (radius - 3) * Math.sin(a))}
            stroke={SHM_COLORS.time}
            strokeWidth={i % 3 === 0 ? 3 : 1.5}
          />
        );
      })}
      <line
        x1={cx}
        y1={cy}
        x2={r2(handX)}
        y2={r2(handY)}
        stroke={SHM_COLORS.mass}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r={5} fill={SHM_COLORS.time} />
      {readout && (
        <text x={cx} y={cy + radius / 2 + 4} textAnchor="middle" fill={SHM_COLORS.time} fontSize="17" fontWeight="900">
          {readout}
        </text>
      )}
      <text x={cx} y={cy + radius + 28} textAnchor="middle" fill={SHM_COLORS.time} fontSize="19" fontWeight="900">
        {label}
      </text>
    </g>
  );
}

/** Animated Period & Frequency compact counter tiles. */
export function PeriodCounter({ value, active = true }: { value: string; active?: boolean }) {
  return (
    <div
      className="rounded-2xl px-4 py-2.5 border-2 bg-white shadow-sm flex items-center gap-3"
      style={{ borderColor: active ? SHM_COLORS.time : SHM_COLORS.border }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-[22px] text-white shrink-0"
        style={{ backgroundColor: SHM_COLORS.time }}
      >
        T
      </div>
      <div>
        <div className="text-[14px] font-bold text-slate-500 leading-tight">Periyot</div>
        <div className="text-[24px] font-black text-slate-900 leading-tight">{value}</div>
      </div>
    </div>
  );
}

export function FrequencyCounter({ value, active = true }: { value: string; active?: boolean }) {
  return (
    <div
      className="rounded-2xl px-4 py-2.5 border-2 bg-white shadow-sm flex items-center gap-3"
      style={{ borderColor: active ? SHM_COLORS.velocity : SHM_COLORS.border }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-[22px] text-white shrink-0"
        style={{ backgroundColor: SHM_COLORS.velocity }}
      >
        f
      </div>
      <div>
        <div className="text-[14px] font-bold text-slate-500 leading-tight">Frekans</div>
        <div className="text-[24px] font-black text-slate-900 leading-tight">{value}</div>
      </div>
    </div>
  );
}

/** Animated sinusoidal or damped oscillation graph drawer. */
export function OscillationGraph({
  x,
  y,
  width,
  height,
  progress,
  damping = 0,
  cycles = 3.5,
  color = SHM_COLORS.mass,
  showEnvelope = false,
  xLabel = 't (zaman)',
  yLabel = 'x',
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  progress: number;
  damping?: number;
  cycles?: number;
  color?: string;
  showEnvelope?: boolean;
  xLabel?: string;
  yLabel?: string;
}) {
  const midY = y + height / 2;
  const maxAmp = height * 0.4;
  const drawT = clamp01(progress);
  const steps = 120;
  const activeSteps = Math.max(1, Math.round(steps * drawT));

  const wavePts: string[] = [];
  const envTopPts: string[] = [];
  const envBotPts: string[] = [];

  for (let i = 0; i <= activeSteps; i++) {
    const u = i / steps;
    const px = x + u * width;
    const env = Math.exp(-damping * u);
    const py = midY - maxAmp * env * Math.cos(u * cycles * Math.PI * 2);
    wavePts.push(`${i === 0 ? 'M' : 'L'} ${r2(px)} ${r2(py)}`);
  }

  if (showEnvelope) {
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = x + u * width;
      const env = Math.exp(-damping * u);
      envTopPts.push(`${i === 0 ? 'M' : 'L'} ${r2(px)} ${r2(midY - maxAmp * env)}`);
      envBotPts.push(`${i === 0 ? 'M' : 'L'} ${r2(px)} ${r2(midY + maxAmp * env)}`);
    }
  }

  const headU = activeSteps / steps;
  const headX = x + headU * width;
  const headEnv = Math.exp(-damping * headU);
  const headY = midY - maxAmp * headEnv * Math.cos(headU * cycles * Math.PI * 2);

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={14} fill="#FFFFFF" stroke={SHM_COLORS.border} strokeWidth={2} />
      {/* Axes */}
      <line x1={x} y1={midY} x2={x + width} y2={midY} stroke={SHM_COLORS.equilibrium} strokeWidth={2} strokeDasharray="6 5" />
      <line x1={x + 2} y1={y + 8} x2={x + 2} y2={y + height - 8} stroke="#334155" strokeWidth={2.5} />
      {/* Envelopes */}
      {showEnvelope && (
        <>
          <path d={envTopPts.join(' ')} fill="none" stroke={SHM_COLORS.force} strokeWidth={2} strokeDasharray="6 5" opacity={0.65} />
          <path d={envBotPts.join(' ')} fill="none" stroke={SHM_COLORS.force} strokeWidth={2} strokeDasharray="6 5" opacity={0.65} />
        </>
      )}
      {/* Wave */}
      <path d={wavePts.join(' ')} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={r2(headX)} cy={r2(headY)} r={7} fill={color} stroke="#FFFFFF" strokeWidth={2.5} />
      {/* Labels */}
      <text x={x + 12} y={y + 24} fill="#0F172A" fontSize="16" fontWeight="800">
        +{yLabel}
      </text>
      <text x={x + 12} y={y + height - 12} fill="#0F172A" fontSize="16" fontWeight="800">
        −{yLabel}
      </text>
      <text x={x + width - 12} y={midY + 24} textAnchor="end" fill={SHM_COLORS.time} fontSize="16" fontWeight="800">
        {xLabel}
      </text>
    </g>
  );
}

/** Deterministic Circular Projection diagram shared by Scene 07. */
export function CircularProjection({
  cx,
  cy,
  radius,
  axisY,
  angleRad,
  showProjection = true,
}: {
  cx: number;
  cy: number;
  radius: number;
  axisY: number;
  angleRad: number;
  showProjection?: boolean;
}) {
  const px = cx + radius * Math.cos(angleRad);
  const py = cy - radius * Math.sin(angleRad);
  return (
    <g>
      <circle cx={cx} cy={cy} r={radius} fill="#FFFFFF" stroke={SHM_COLORS.equilibrium} strokeWidth={3.5} />
      <line x1={cx - radius - 22} y1={cy} x2={cx + radius + 22} y2={cy} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 5" />
      <line x1={cx} y1={cy - radius - 22} x2={cx} y2={cy + radius + 22} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 5" />
      {/* Radius vector */}
      <line x1={cx} y1={cy} x2={r2(px)} y2={r2(py)} stroke={SHM_COLORS.time} strokeWidth={3.5} />
      <circle cx={cx} cy={cy} r={5} fill={SHM_COLORS.equilibrium} />
      {/* Orbiting point */}
      <circle cx={r2(px)} cy={r2(py)} r={12} fill={SHM_COLORS.time} stroke="#FFFFFF" strokeWidth={3} />
      {/* Vertical projection */}
      {showProjection && (
        <>
          <line
            x1={r2(px)}
            y1={r2(py)}
            x2={r2(px)}
            y2={axisY}
            stroke={SHM_COLORS.mass}
            strokeWidth={2.5}
            strokeDasharray="6 5"
          />
          <line
            x1={cx - radius - 24}
            y1={axisY}
            x2={cx + radius + 24}
            y2={axisY}
            stroke="#64748B"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <circle cx={cx} cy={axisY} r={5} fill={SHM_COLORS.equilibrium} />
          <text x={cx} y={axisY + 26} textAnchor="middle" fill={SHM_COLORS.equilibrium} fontSize="18" fontWeight="900">
            O
          </text>
          <text x={cx - radius} y={axisY + 26} textAnchor="middle" fill="#475569" fontSize="17" fontWeight="800">
            −r
          </text>
          <text x={cx + radius} y={axisY + 26} textAnchor="middle" fill="#475569" fontSize="17" fontWeight="800">
            +r
          </text>
          <circle cx={r2(px)} cy={axisY} r={13} fill={SHM_COLORS.mass} stroke="#FFFFFF" strokeWidth={3} />
        </>
      )}
    </g>
  );
}

/** Series or Parallel spring connection diagram. */
export function SpringConnectionDiagram({
  mode,
  cx,
  topY,
  displacementPx,
}: {
  mode: 'series' | 'parallel';
  cx: number;
  topY: number;
  displacementPx: number;
}) {
  if (mode === 'series') {
    const midY = topY + 108 + displacementPx * 0.5;
    const massY = topY + 216 + displacementPx;
    const s1 = buildSpringPath(cx, topY, cx, midY - 6, 6, 13, 10);
    const s2 = buildSpringPath(cx, midY + 6, cx, massY - 26, 6, 13, 10);
    return (
      <g>
        <SupportWall x={cx - 64} y={topY - 14} width={128} height={14} orientation="horizontal" />
        <path d={s1} fill="none" stroke={SHM_COLORS.spring} strokeWidth={4.5} strokeLinejoin="round" />
        <circle cx={cx} cy={r2(midY)} r={7} fill={SHM_COLORS.time} stroke="#FFFFFF" strokeWidth={2} />
        <text x={cx + 28} y={r2(topY + 56 + displacementPx * 0.25)} fill="#334155" fontSize="18" fontWeight="900">k₁</text>
        <path d={s2} fill="none" stroke={SHM_COLORS.spring} strokeWidth={4.5} strokeLinejoin="round" />
        <text x={cx + 28} y={r2(midY + 46 + displacementPx * 0.25)} fill="#334155" fontSize="18" fontWeight="900">k₂</text>
        <g transform={`translate(${cx}, ${r2(massY)})`}>
          <rect x={-34} y={-26} width={68} height={52} rx={12} fill={SHM_COLORS.mass} stroke="#FFFFFF" strokeWidth={3} />
          <text y={7} textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">m</text>
        </g>
      </g>
    );
  }

  const massY = topY + 160 + displacementPx;
  const s1 = buildSpringPath(cx - 34, topY, cx - 34, massY - 26, 8, 12, 12);
  const s2 = buildSpringPath(cx + 34, topY, cx + 34, massY - 26, 8, 12, 12);
  return (
    <g>
      <SupportWall x={cx - 78} y={topY - 14} width={156} height={14} orientation="horizontal" />
      <path d={s1} fill="none" stroke={SHM_COLORS.spring} strokeWidth={4.5} strokeLinejoin="round" />
      <text x={cx - 66} y={r2(topY + 80 + displacementPx * 0.4)} textAnchor="end" fill="#334155" fontSize="18" fontWeight="900">k₁</text>
      <path d={s2} fill="none" stroke={SHM_COLORS.spring} strokeWidth={4.5} strokeLinejoin="round" />
      <text x={cx + 66} y={r2(topY + 80 + displacementPx * 0.4)} textAnchor="start" fill="#334155" fontSize="18" fontWeight="900">k₂</text>
      <g transform={`translate(${cx}, ${r2(massY)})`}>
        <rect x={-52} y={-26} width={104} height={52} rx={12} fill={SHM_COLORS.mass} stroke="#FFFFFF" strokeWidth={3} />
        <text y={7} textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">m</text>
      </g>
    </g>
  );
}

/** Damped spring-mass visual indicator. */
export function DampedOscillation({
  cx,
  topY,
  sceneTime,
  decayRate = 0.14,
  omega = 3.2,
}: {
  cx: number;
  topY: number;
  sceneTime: number;
  decayRate?: number;
  omega?: number;
}) {
  const amp = 68 * Math.exp(-decayRate * sceneTime);
  const dy = amp * Math.cos(omega * sceneTime);
  const eqY = topY + 180;
  return (
    <g>
      <line x1={cx - 68} y1={eqY} x2={cx + 68} y2={eqY} stroke={SHM_COLORS.equilibrium} strokeWidth={2.5} strokeDasharray="6 5" />
      <text x={cx + 76} y={eqY + 6} fill={SHM_COLORS.equilibrium} fontSize="17" fontWeight="900">O</text>
      <SpringOscillator
        anchorX={cx}
        anchorY={topY}
        massX={cx}
        massY={eqY + dy}
        orientation="vertical"
        coils={9}
        coilAmp={14}
        wallSize={110}
      />
    </g>
  );
}

/** Resonance swing simulation showing amplitude growth when external frequency matches natural frequency. */
export function ResonanceSimulation({
  pivotX,
  pivotY,
  lengthPx,
  matched,
  sceneTime,
  growthProgress,
}: {
  pivotX: number;
  pivotY: number;
  lengthPx: number;
  matched: boolean;
  sceneTime: number;
  growthProgress: number;
}) {
  const maxAngle = matched ? 0.16 + 0.56 * clamp01(growthProgress) : 0.16 + 0.05 * Math.sin(sceneTime * 1.1);
  const angle = maxAngle * Math.sin(sceneTime * (matched ? 3.2 : 2.1));
  const pushPulse = matched ? Math.max(0, Math.sin(sceneTime * 3.2)) : 0;

  return (
    <g>
      <PendulumOscillator
        pivotX={pivotX}
        pivotY={pivotY}
        lengthPx={lengthPx}
        angleRad={angle}
        bobRadius={18}
        bobLabel="m"
        bobColor={matched ? SHM_COLORS.force : SHM_COLORS.time}
        ceilingWidth={110}
      />
      {matched && pushPulse > 0.72 && (
        <RestoringForceVector
          x1={pivotX - 90}
          y1={pivotY + lengthPx * 0.65}
          x2={pivotX - 36}
          y2={pivotY + lengthPx * 0.65}
          label="F dış"
          labelDy={-22}
          strokeWidth={4}
        />
      )}
    </g>
  );
}

export type SHMSceneProps = PreviewSceneProps;
