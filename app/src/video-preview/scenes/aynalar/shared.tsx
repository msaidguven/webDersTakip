'use client';

import React from 'react';
import { clamp01, lerp } from '../../timeline';

/**
 * Sabit bilimsel renk kodlaması (tüm sahnelerde tutarlı):
 * - Arka plan: Soft Steel Slate (gündüz/sınıf ekranı standardı)
 * - Düz ayna: Camgöbeği / Mavi
 * - Tümsek ayna: Turuncu
 * - Çukur ayna: Mor / Magenta
 * - Işık ışınları: Sıcak sarı / kehribar
 */
export const MIRROR_COLORS = {
  // Soft Steel Slate theme surfaces
  bgStart: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgEnd: '#D2DFEF',
  cardBg: '#F8FBFF',
  cardSoft: '#EEF4FC',
  cardBorder: '#9BB4D4',
  ink: '#0F172A',
  inkMuted: '#334155',
  inkSubtle: '#475569',
  measure: '#0369A1',
  measureSoft: '#E0F2FE',

  // Düz ayna (Cyan / Blue)
  plane: '#0284C7',
  planeBright: '#0EA5E9',
  planeSoft: '#E0F2FE',
  planeDark: '#0369A1',

  // Tümsek ayna (Orange)
  convex: '#EA580C',
  convexBright: '#F97316',
  convexSoft: '#FFEDD5',
  convexDark: '#9A3412',

  // Çukur ayna (Purple / Magenta)
  concave: '#9333EA',
  concaveBright: '#A855F7',
  concaveSoft: '#F3E8FF',
  concaveDark: '#6B21A8',

  // Işık ışınları (Warm yellow / amber)
  ray: '#D97706',
  rayCore: '#FACC15',
  raySoft: '#FEF3C7',

  // Semantic feedback
  success: '#059669',
  successSoft: '#ECFDF5',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
} as const;

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export function MirrorLabBg({ accent = MIRROR_COLORS.plane }: { accent?: string }) {
  const safeId = accent.replace('#', '');
  return (
    <g>
      <defs>
        <linearGradient id={`ay-bg-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={MIRROR_COLORS.bgStart} />
          <stop offset="55%" stopColor={MIRROR_COLORS.bgMid} />
          <stop offset="100%" stopColor={MIRROR_COLORS.bgEnd} />
        </linearGradient>
        <radialGradient id={`ay-glow-tr-${safeId}`} cx="86%" cy="14%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.11" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`ay-glow-bl-${safeId}`} cx="14%" cy="86%" r="48%">
          <stop offset="0%" stopColor={MIRROR_COLORS.plane} stopOpacity="0.08" />
          <stop offset="100%" stopColor={MIRROR_COLORS.plane} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ay-bg-${safeId})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ay-glow-tr-${safeId})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#ay-glow-bl-${safeId})`} />
      <g opacity="0.22">
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`vx-${i}`}
            x1={i * 100}
            y1="0"
            x2={i * 100}
            y2="720"
            stroke="#94B0D4"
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
            stroke="#94B0D4"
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
  accent = MIRROR_COLORS.plane,
  thumbnail,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
  thumbnail?: boolean;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 52)" textAnchor="middle">
      <text y="0" fill={MIRROR_COLORS.ink} fontSize="34" fontWeight="900" letterSpacing="-0.4">
        {title}
      </text>
      {subtitle && (
        <text y="28" fill={accent} fontSize="18" fontWeight="800">
          {subtitle}
        </text>
      )}
    </g>
  );
}

export function BottomBadge({
  text,
  accent = MIRROR_COLORS.plane,
  bg = MIRROR_COLORS.cardBg,
  y = 656,
  width = 620,
}: {
  text: string;
  accent?: string;
  bg?: string;
  y?: number;
  width?: number;
}) {
  return (
    <g transform={`translate(${640 - width / 2}, ${y - 24})`}>
      <rect width={width} height="48" rx="24" fill={bg} fillOpacity="0.96" stroke={accent} strokeWidth="2.5" />
      <text
        x={width / 2}
        y="30"
        textAnchor="middle"
        fill={MIRROR_COLORS.ink}
        fontSize="19"
        fontWeight="800"
      >
        {text}
      </text>
    </g>
  );
}

/** Hareketli, ok uçlu bilimsel ışık ışını (sıcak sarı gövde + yüksek kontrastlı çekirdek) */
export function RayArrow({
  x1,
  y1,
  x2,
  y2,
  t = 1,
  color = MIRROR_COLORS.ray,
  coreColor = MIRROR_COLORS.rayCore,
  strokeWidth = 4.5,
  dashed = false,
  arrowAtMid = true,
  showHead = true,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t?: number;
  color?: string;
  coreColor?: string;
  strokeWidth?: number;
  dashed?: boolean;
  arrowAtMid?: boolean;
  showHead?: boolean;
}) {
  const p = clamp01(t);
  if (p <= 0.01) return null;
  const ex = lerp(x1, x2, p);
  const ey = lerp(y1, y2, p);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headPos = arrowAtMid && p > 0.55 ? 0.55 : p;
  const ax = lerp(x1, x2, headPos);
  const ay = lerp(y1, y2, headPos);
  const size = strokeWidth * 2.4;
  const a1x = r2(ax - Math.cos(angle - 0.5) * size);
  const a1y = r2(ay - Math.sin(angle - 0.5) * size);
  const a2x = r2(ax - Math.cos(angle + 0.5) * size);
  const a2y = r2(ay - Math.sin(angle + 0.5) * size);

  return (
    <g>
      <line
        x1={r2(x1)}
        y1={r2(y1)}
        x2={r2(ex)}
        y2={r2(ey)}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '8 7' : undefined}
        opacity={dashed ? 0.85 : 1}
      />
      {!dashed && (
        <line
          x1={r2(x1)}
          y1={r2(y1)}
          x2={r2(ex)}
          y2={r2(ey)}
          stroke={coreColor}
          strokeWidth={strokeWidth * 0.42}
          strokeLinecap="round"
          opacity={0.9}
        />
      )}
      {showHead && !dashed && p > 0.14 && (
        <polygon points={`${r2(ax)},${r2(ay)} ${a1x},${a1y} ${a2x},${a2y}`} fill={color} />
      )}
      {!dashed && p < 0.99 && (
        <circle cx={r2(ex)} cy={r2(ey)} r={strokeWidth * 1.15} fill={coreColor} stroke={color} strokeWidth="2" />
      )}
    </g>
  );
}

/** Dikey düz ayna + arka tarama çizgileri */
export function PlaneMirrorShape({
  x,
  y1,
  y2,
  hatchSide = 'right',
}: {
  x: number;
  y1: number;
  y2: number;
  hatchSide?: 'left' | 'right';
}) {
  const step = 16;
  const count = Math.max(2, Math.floor((y2 - y1) / step));
  const dir = hatchSide === 'right' ? 1 : -1;
  return (
    <g>
      <rect
        x={hatchSide === 'right' ? x : x - 12}
        y={y1}
        width="12"
        height={y2 - y1}
        fill={MIRROR_COLORS.planeSoft}
        opacity="0.9"
      />
      {Array.from({ length: count }).map((_, i) => {
        const hy = y1 + i * step + 4;
        return (
          <line
            key={`ph-${i}`}
            x1={x}
            y1={hy}
            x2={x + dir * 13}
            y2={hy + 10}
            stroke={MIRROR_COLORS.planeDark}
            strokeWidth="2"
            opacity="0.6"
          />
        );
      })}
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={y2}
        stroke={MIRROR_COLORS.plane}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <line
        x1={x - dir * 1.5}
        y1={y1 + 6}
        x2={x - dir * 1.5}
        y2={y2 - 6}
        stroke="#BAE6FD"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Küresel ayna yayı (yüzeyi sola bakan).
 * - type="convex": dışa bombeli (sola şişkin, sağ taraf taralı)
 * - type="concave": içe çukur (sağa oyuk, sağ taraf taralı)
 */
export function SphericalMirrorShape({
  type,
  x,
  cy,
  halfHeight = 150,
  bulge = 42,
}: {
  type: 'convex' | 'concave';
  x: number;
  cy: number;
  halfHeight?: number;
  bulge?: number;
}) {
  const color = type === 'convex' ? MIRROR_COLORS.convex : MIRROR_COLORS.concave;
  const soft = type === 'convex' ? MIRROR_COLORS.convexSoft : MIRROR_COLORS.concaveSoft;
  const dark = type === 'convex' ? MIRROR_COLORS.convexDark : MIRROR_COLORS.concaveDark;
  const y1 = cy - halfHeight;
  const y2 = cy + halfHeight;
  const qx = type === 'convex' ? x - bulge * 2 : x + bulge * 2;
  const mainPath = `M ${x} ${y1} Q ${qx} ${cy} ${x} ${y2}`;
  const backPath = `M ${x + 12} ${y1} Q ${qx + 12} ${cy} ${x + 12} ${y2}`;

  const hatches = Array.from({ length: 14 }).map((_, i) => {
    const u = (i + 0.5) / 14;
    const omt = 1 - u;
    const px = omt * omt * x + 2 * omt * u * qx + u * u * x;
    const py = omt * omt * y1 + 2 * omt * u * cy + u * u * y2;
    return { x1: r2(px), y1: r2(py), x2: r2(px + 14), y2: r2(py + 9) };
  });

  return (
    <g>
      <path d={`${mainPath} L ${x + 12} ${y2} Q ${qx + 12} ${cy} ${x + 12} ${y1} Z`} fill={soft} />
      {hatches.map((h, idx) => (
        <line key={`sh-${idx}`} x1={h.x1} y1={h.y1} x2={h.x2} y2={h.y2} stroke={dark} strokeWidth="2" opacity="0.6" />
      ))}
      <path d={mainPath} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
      <path d={backPath} fill="none" stroke={dark} strokeWidth="1.5" opacity="0.35" />
    </g>
  );
}

/**
 * Sade, sevimli ve bilimsel oranlara uygun öğrenci figürü (baş + gövde + kollar).
 * - rightHandRaised: 0..1 öğrencinin kendi sağ eli kalkar
 * - showBraceletSide: 'right' | 'left' | 'none'
 * - mirrored: true olduğunda aynadaki görüntüyü çizer
 */
export function StudentFigure({
  x,
  feetY,
  scale = 1,
  opacity = 1,
  label,
  labelColor = MIRROR_COLORS.ink,
  shirtColor = '#2563EB',
  handRaise = 0,
  braceletSide = 'none',
  flippedVertical = false,
  dashed = false,
  mirrored = false,
}: {
  x: number;
  feetY: number;
  scale?: number;
  opacity?: number;
  label?: string;
  labelColor?: string;
  shirtColor?: string;
  handRaise?: number;
  braceletSide?: 'left' | 'right' | 'none';
  flippedVertical?: boolean;
  dashed?: boolean;
  mirrored?: boolean;
}) {
  const hr = clamp01(handRaise);
  // Sağ kol ekranın solunda (dışa/yukarı) çizilirse, mirrored görüntüde ekranın sağında olur
  const armBaseX = mirrored ? 22 : -22;
  const armTipX = mirrored ? lerp(32, 38, hr) : lerp(-32, -38, hr);
  const armTipY = lerp(-76, -158, hr);
  const otherArmX = -armBaseX;
  const otherTipX = mirrored ? -32 : 32;
  const braceletX = lerp(armBaseX, armTipX, 0.72);
  const braceletY = lerp(-108, armTipY, 0.72);
  const transform = flippedVertical
    ? `translate(${r2(x)}, ${r2(feetY)}) scale(${r2(scale)}, ${r2(-scale)})`
    : `translate(${r2(x)}, ${r2(feetY)}) scale(${r2(scale)})`;

  return (
    <g opacity={opacity}>
      <g transform={transform}>
        {/* Legs */}
        <line x1="-11" y1="-58" x2="-13" y2="-4" stroke="#1E293B" strokeWidth="11" strokeLinecap="round" strokeDasharray={dashed ? '6 4' : undefined} />
        <line x1="11" y1="-58" x2="13" y2="-4" stroke="#1E293B" strokeWidth="11" strokeLinecap="round" strokeDasharray={dashed ? '6 4' : undefined} />
        {/* Shoes */}
        <ellipse cx="-16" cy="-2" rx="10" ry="5" fill="#0F172A" />
        <ellipse cx="16" cy="-2" rx="10" ry="5" fill="#0F172A" />
        {/* Torso */}
        <rect x="-22" y="-118" width="44" height="62" rx="14" fill={shirtColor} stroke="#0F172A" strokeWidth="2.5" strokeDasharray={dashed ? '6 4' : undefined} />
        {/* Passive arm */}
        <line x1={otherArmX} y1="-108" x2={otherTipX} y2="-72" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
        {/* Active arm (raises smoothly) */}
        <line x1={armBaseX} y1="-108" x2={r2(armTipX)} y2={r2(armTipY)} stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
        {/* Hand */}
        <circle cx={r2(armTipX)} cy={r2(armTipY)} r="6.5" fill="#FDBA74" stroke="#B45309" strokeWidth="1.5" />
        {/* Color bracelet marker */}
        {braceletSide !== 'none' && (
          <circle
            cx={r2(braceletX)}
            cy={r2(braceletY)}
            r="7.5"
            fill="#EF4444"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        )}
        {/* Head */}
        <circle cx="0" cy="-144" r="24" fill="#FED7AA" stroke="#0F172A" strokeWidth="2.5" />
        {/* Hair */}
        <path d="M -23 -148 Q -18 -174 0 -173 Q 20 -174 23 -148 Q 10 -158 -23 -148 Z" fill="#334155" />
        {/* Eyes & smile */}
        <circle cx="-8" cy="-144" r="2.7" fill="#0F172A" />
        <circle cx="8" cy="-144" r="2.7" fill="#0F172A" />
        <path d="M -7 -134 Q 0 -128 7 -134" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {label && (
        <text
          x={r2(x)}
          y={flippedVertical ? r2(feetY + 26 * Math.abs(scale) + 18) : r2(feetY + 26)}
          textAnchor="middle"
          fill={labelColor}
          fontSize="16"
          fontWeight="800"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Çift yönlü ölçüm çizgisi (boy veya uzaklık kanıtı için) */
export function MeasureLine({
  x1,
  y1,
  x2,
  y2,
  label,
  color = MIRROR_COLORS.measure,
  labelOffsetX = 0,
  labelOffsetY = -12,
  t = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  color?: string;
  labelOffsetX?: number;
  labelOffsetY?: number;
  t?: number;
}) {
  const p = clamp01(t);
  if (p <= 0.02) return null;
  const ex = lerp(x1, x2, p);
  const ey = lerp(y1, y2, p);
  const mx = (x1 + x2) / 2 + labelOffsetX;
  const my = (y1 + y2) / 2 + labelOffsetY;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const nx = -Math.sin(angle) * 7;
  const ny = Math.cos(angle) * 7;

  return (
    <g opacity={p}>
      <line x1={r2(x1)} y1={r2(y1)} x2={r2(ex)} y2={r2(ey)} stroke={color} strokeWidth="2.8" strokeDasharray="6 4" />
      <line x1={r2(x1 - nx)} y1={r2(y1 - ny)} x2={r2(x1 + nx)} y2={r2(y1 + ny)} stroke={color} strokeWidth="2.8" />
      {p > 0.85 && (
        <line x1={r2(x2 - nx)} y1={r2(y2 - ny)} x2={r2(x2 + nx)} y2={r2(y2 + ny)} stroke={color} strokeWidth="2.8" />
      )}
      {p > 0.45 && (
        <g transform={`translate(${r2(mx)}, ${r2(my)})`}>
          <rect x="-46" y="-14" width="92" height="26" rx="13" fill={MIRROR_COLORS.cardBg} stroke={color} strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" fill={color} fontSize="14" fontWeight="900">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}
