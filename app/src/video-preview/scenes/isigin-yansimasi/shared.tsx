'use client';

import React from 'react';
import { clamp01, lerp } from '../../timeline';

export const OPTICS_COLORS = {
  navy: '#DCE6F3',
  navyDeep: '#EBF2FA',
  blueDeep: '#E0ECFF',
  panel: '#F8FBFF',
  panelSoft: '#EEF4FC',
  border: '#9BB4D4',
  cyan: '#0D9488', // Yansıyan ışın
  cyanSoft: '#DDF7F3',
  sky: '#2563EB', // Doygun mavi vurgu
  yellow: '#D97706', // Gelen ışın ve vurgu (altın-kehribar)
  yellowSoft: '#FEF3C7',
  white: '#0F172A', // Normal ve ana koyu metin
  muted: '#475569',
  surfaceLight: '#CBD5E1',
  surfaceMid: '#94A3B8',
  surfaceDark: '#475569',
  danger: '#DC2626',
  success: '#059669',
} as const;

export function OpticsLabBg({ accent = OPTICS_COLORS.cyan }: { accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="iy-slate-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <radialGradient id="iy-glow-tr" cx="84%" cy="16%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iy-glow-bl" cx="15%" cy="85%" r="50%">
          <stop offset="0%" stopColor={OPTICS_COLORS.sky} stopOpacity="0.09" />
          <stop offset="100%" stopColor={OPTICS_COLORS.sky} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#iy-slate-bg)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#iy-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#iy-glow-bl)" />
      <g opacity="0.22">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`vx-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke="#94B0D4" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#94B0D4" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function OpticsHeader({
  title,
  subtitle,
  thumbnail,
  accent = OPTICS_COLORS.sky,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 56)" textAnchor="middle">
      <text y="0" fill={OPTICS_COLORS.white} fontSize="34" fontWeight="800" letterSpacing="-0.3">
        {title}
      </text>
      {subtitle && (
        <text y="28" fill={accent} fontSize="17" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/**
 * Fiziksel yansıma vektörü: d_out = d_in - 2*(d_in . n)*n
 * Normal (nx, ny) birim vektör olmalıdır.
 */
export function computeReflection(
  dxIn: number,
  dyIn: number,
  nx: number,
  ny: number
): { dx: number; dy: number } {
  const inLen = Math.hypot(dxIn, dyIn) || 1;
  const ux = dxIn / inLen;
  const uy = dyIn / inLen;
  const dot = ux * nx + uy * ny;
  return {
    dx: ux - 2 * dot * nx,
    dy: uy - 2 * dot * ny,
  };
}

/**
 * Hareketli, ok uçlu vektörel ışık ışını.
 * t (0..1): ışının başlangıçtan bitişe uzama oranı.
 */
export function AnimatedRay({
  x1,
  y1,
  x2,
  y2,
  t,
  color,
  strokeWidth = 4,
  showArrow = true,
  showPulse = true,
  arrowAtMid = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color: string;
  strokeWidth?: number;
  showArrow?: boolean;
  showPulse?: boolean;
  arrowAtMid?: boolean;
}) {
  const p = clamp01(t);
  if (p <= 0.01) return null;

  const curX = Number(lerp(x1, x2, p).toFixed(2));
  const curY = Number(lerp(y1, y2, p).toFixed(2));
  const angleDeg = Number((((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI)).toFixed(2));

  const arrowX = arrowAtMid && p > 0.55 ? Number(lerp(x1, x2, 0.54).toFixed(2)) : curX;
  const arrowY = arrowAtMid && p > 0.55 ? Number(lerp(y1, y2, 0.54).toFixed(2)) : curY;

  return (
    <g>
      {/* Dış ışık halesi */}
      <line
        x1={x1}
        y1={y1}
        x2={curX}
        y2={curY}
        stroke={color}
        strokeWidth={strokeWidth + 6}
        strokeOpacity="0.18"
        strokeLinecap="round"
      />
      {/* Ana ışın çizgisi */}
      <line
        x1={x1}
        y1={y1}
        x2={curX}
        y2={curY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Hareketli ok ucu */}
      {showArrow && p > 0.08 && (
        <g transform={`translate(${arrowX}, ${arrowY}) rotate(${angleDeg})`}>
          <polygon points="4,0 -11,-6 -8,0 -11,6" fill={color} />
        </g>
      )}
      {/* Foton nabzı */}
      {showPulse && p > 0.1 && p < 0.99 && (
        <circle cx={curX} cy={curY} r={strokeWidth * 1.4} fill={OPTICS_COLORS.white} fillOpacity="0.9" />
      )}
    </g>
  );
}

/**
 * Yüzey normali (kesikli beyaz/açık gri dik çizgi) ve diklik işareti.
 */
export function NormalLine({
  x,
  y,
  height = 190,
  t = 1,
  label = 'N',
  showRightAngle = true,
  angleDeg = 0, // 0 = dikey yukarı
}: {
  x: number;
  y: number;
  height?: number;
  t?: number;
  label?: string;
  showRightAngle?: boolean;
  angleDeg?: number;
}) {
  const p = clamp01(t);
  if (p <= 0.01) return null;
  const curH = height * p;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
      <line
        x1="0"
        y1="0"
        x2="0"
        y2={-curH}
        stroke={OPTICS_COLORS.white}
        strokeWidth="2.5"
        strokeDasharray="8 6"
        strokeOpacity="0.88"
      />
      {showRightAngle && p > 0.35 && (
        <path
          d="M 0 -16 L 16 -16 L 16 0"
          fill="none"
          stroke={OPTICS_COLORS.white}
          strokeWidth="2"
          strokeOpacity="0.75"
        />
      )}
      {label && p > 0.7 && (
        <g transform={`translate(0, ${-curH - 14}) rotate(${-angleDeg})`}>
          <circle r="14" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.white} strokeWidth="2" />
          <text y="5" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="14" fontWeight="900">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/**
 * Normal ile ışın arasındaki açı yayı.
 * side: 'left' (gelen ışın, normalin solunda) | 'right' (yansıyan ışın, normalin sağında)
 */
export function AngleArc({
  cx,
  cy,
  radius = 68,
  angleDeg,
  side,
  color,
  t = 1,
  label,
}: {
  cx: number;
  cy: number;
  radius?: number;
  angleDeg: number;
  side: 'left' | 'right';
  color: string;
  t?: number;
  label?: string;
}) {
  const p = clamp01(t);
  if (p <= 0.02 || angleDeg <= 0.5) return null;

  const curDeg = angleDeg * p;
  const rad = (curDeg * Math.PI) / 180;
  // Normal yönü: yukarı (0, -radius)
  const startX = cx;
  const startY = cy - radius;

  const dir = side === 'left' ? -1 : 1;
  const endX = Number((cx + dir * radius * Math.sin(rad)).toFixed(2));
  const endY = Number((cy - radius * Math.cos(rad)).toFixed(2));
  const sweepFlag = side === 'left' ? 0 : 1;

  const midRad = ((angleDeg * 0.5) * Math.PI) / 180;
  const labelR = radius + 24;
  const labelX = Number((cx + dir * labelR * Math.sin(midRad)).toFixed(2));
  const labelY = Number((cy - labelR * Math.cos(midRad)).toFixed(2));

  return (
    <g>
      {/* Dolgulu açı dilimi */}
      <path
        d={`M ${cx} ${cy} L ${startX} ${startY} A ${radius} ${radius} 0 0 ${sweepFlag} ${endX} ${endY} Z`}
        fill={color}
        fillOpacity="0.18"
      />
      {/* Yay çizgisi */}
      <path
        d={`M ${startX} ${startY} A ${radius} ${radius} 0 0 ${sweepFlag} ${endX} ${endY}`}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {label && p > 0.6 && (
        <g transform={`translate(${labelX}, ${labelY})`}>
          <rect x="-26" y="-13" width="52" height="24" rx="8" fill={OPTICS_COLORS.navy} stroke={color} strokeWidth="1.8" />
          <text y="4" textAnchor="middle" fill={color} fontSize="14" fontWeight="900">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/** Yatay düz yansıtıcı yüzey (optik ayna barı) */
export function FlatMirrorSurface({
  x1,
  x2,
  y,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  label?: string;
}) {
  const width = x2 - x1;
  const hashCount = Math.floor(width / 18);
  return (
    <g>
      {/* Alt gölge tabanı */}
      <rect x={x1} y={y} width={width} height="16" rx="4" fill={OPTICS_COLORS.surfaceDark} />
      {/* Parlak yansıtıcı üst katman */}
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={OPTICS_COLORS.surfaceLight} strokeWidth="5" strokeLinecap="round" />
      <line x1={x1 + 8} y1={y + 2} x2={x2 - 8} y2={y + 2} stroke={OPTICS_COLORS.sky} strokeWidth="1.5" strokeOpacity="0.55" />
      {/* Tarama çizgileri */}
      <g opacity="0.55">
        {Array.from({ length: hashCount }).map((_, i) => {
          const hx = x1 + 10 + i * 18;
          return <line key={i} x1={hx} y1={y + 4} x2={hx - 8} y2={y + 15} stroke={OPTICS_COLORS.surfaceMid} strokeWidth="1.5" />;
        })}
      </g>
      {label && (
        <text x={(x1 + x2) / 2} y={y + 36} textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="14" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

export interface RoughSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midX: number;
  midY: number;
  nx: number;
  ny: number;
  slopeDeg: number;
}

/**
 * Deterministik pürüzlü mikro yüzey segmentleri üretir.
 * Her segmentin yukarı bakan birim normali (nx, ny) matematiksel olarak doğrudur.
 */
export function buildRoughSegments(
  startX: number,
  endX: number,
  baseY: number,
  heights: number[]
): RoughSegment[] {
  const count = heights.length - 1;
  const step = (endX - startX) / count;
  const segments: RoughSegment[] = [];

  for (let i = 0; i < count; i++) {
    const x1 = startX + i * step;
    const y1 = baseY + heights[i];
    const x2 = startX + (i + 1) * step;
    const y2 = baseY + heights[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Yukarı bakan normal: (dy/len, -dx/len) çünkü ekran koordinatlarında +x sağa, +y aşağıdır.
    const nx = Number((dy / len).toFixed(4));
    const ny = Number((-dx / len).toFixed(4));
    const slopeDeg = Number(((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(2));
    segments.push({
      x1,
      y1,
      x2,
      y2,
      midX: (x1 + x2) / 2,
      midY: (y1 + y2) / 2,
      nx,
      ny,
      slopeDeg,
    });
  }
  return segments;
}

/** Pürüzlü yüzey çizici */
export function RoughMirrorSurface({
  segments,
  baseY,
  label,
}: {
  segments: RoughSegment[];
  baseY: number;
  label?: string;
}) {
  if (segments.length === 0) return null;
  const first = segments[0];
  const last = segments[segments.length - 1];
  const polyPoints = [
    `${first.x1},${baseY + 26}`,
    ...segments.map((s) => `${s.x1},${s.y1}`),
    `${last.x2},${last.y2}`,
    `${last.x2},${baseY + 26}`,
  ].join(' ');

  const topLine = [
    `M ${first.x1} ${first.y1}`,
    ...segments.map((s) => `L ${s.x2} ${s.y2}`),
  ].join(' ');

  return (
    <g>
      <polygon points={polyPoints} fill={OPTICS_COLORS.surfaceDark} />
      <path d={topLine} fill="none" stroke={OPTICS_COLORS.surfaceLight} strokeWidth="4.5" strokeLinejoin="round" />
      {label && (
        <text x={(first.x1 + last.x2) / 2} y={baseY + 48} textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="14" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

/** Bilimsel göz modeli */
export function EyeModel({
  x,
  y,
  scale = 1,
  facing = 'left',
  receivingGlow = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  facing?: 'left' | 'right';
  receivingGlow?: number;
}) {
  const flip = facing === 'right' ? -1 : 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`}>
      {receivingGlow > 0.05 && (
        <circle cx="-18" cy="0" r={28 + receivingGlow * 8} fill={OPTICS_COLORS.cyan} fillOpacity={0.18 * receivingGlow} />
      )}
      <path
        d="M -38 0 Q 0 -28 38 0 Q 0 28 -38 0 Z"
        fill={OPTICS_COLORS.white}
        stroke={OPTICS_COLORS.sky}
        strokeWidth="3"
      />
      <circle cx="-8" cy="0" r="14" fill="#1E6091" stroke={OPTICS_COLORS.navy} strokeWidth="2" />
      <circle cx="-11" cy="0" r="6.5" fill="#0B132B" />
      <circle cx="-13" cy="-3" r="2.5" fill="#FFFFFF" />
    </g>
  );
}

/** Laboratuvar ışık kaynağı / fener */
export function LabLamp({
  x,
  y,
  angleDeg = 45,
  isOn = true,
}: {
  x: number;
  y: number;
  angleDeg?: number;
  isOn?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
      <rect x="-26" y="-14" width="42" height="28" rx="6" fill={OPTICS_COLORS.surfaceDark} stroke={OPTICS_COLORS.surfaceMid} strokeWidth="2.5" />
      <polygon points="16,-16 30,-22 30,22 16,16" fill={OPTICS_COLORS.surfaceMid} stroke={OPTICS_COLORS.surfaceLight} strokeWidth="2" />
      <ellipse
        cx="30"
        cy="0"
        rx="5"
        ry="18"
        fill={isOn ? OPTICS_COLORS.yellow : '#334155'}
      />
      {isOn && (
        <circle cx="34" cy="0" r="24" fill={OPTICS_COLORS.yellow} fillOpacity="0.22" />
      )}
    </g>
  );
}

/** Renk kodu açıklaması (tutarlı görsel anahtar) */
export function RayLegend({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width="490" height="40" rx="12" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.border} strokeWidth="1.8" />
      <line x1="18" y1="20" x2="52" y2="20" stroke={OPTICS_COLORS.yellow} strokeWidth="4" strokeLinecap="round" />
      <text x="62" y="25" fill={OPTICS_COLORS.yellow} fontSize="14" fontWeight="800">
        Gelen Işın
      </text>
      <line x1="165" y1="20" x2="199" y2="20" stroke={OPTICS_COLORS.cyan} strokeWidth="4" strokeLinecap="round" />
      <text x="209" y="25" fill={OPTICS_COLORS.cyan} fontSize="14" fontWeight="800">
        Yansıyan Işın
      </text>
      <line x1="334" y1="20" x2="368" y2="20" stroke={OPTICS_COLORS.white} strokeWidth="2.5" strokeDasharray="6 4" />
      <text x="378" y="25" fill={OPTICS_COLORS.white} fontSize="14" fontWeight="800">
        Yüzey Normali
      </text>
    </g>
  );
}
