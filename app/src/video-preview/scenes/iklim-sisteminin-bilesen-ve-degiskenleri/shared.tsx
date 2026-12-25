'use client';

import React from 'react';

export const IKLIM_COLORS = {
  bg0: '#E4ECF7',
  bg1: '#DCE6F3',
  bg2: '#D2DFEF',
  text: '#0F172A',
  textMuted: '#334155',
  textSubtle: '#475569',
  neutralFill: '#F8FAFC',
  neutralBorder: '#94A3B8',
  infoFill: '#F0F9FF',
  infoBorder: '#0284C7',
  infoText: '#0369A1',
  warmFill: '#FFFBEB',
  warmBorder: '#D97706',
  warmText: '#B45309',
  coldFill: '#ECFEFF',
  coldBorder: '#0891B2',
  coldText: '#0E7490',
  greenFill: '#ECFDF5',
  greenBorder: '#10B981',
  greenText: '#047857',
  redFill: '#FEF2F2',
  redBorder: '#EF4444',
  redText: '#B91C1C',
  purpleFill: '#F8F7FF',
  purpleBorder: '#7C3AED',
  purpleText: '#5B21B6',
  land: '#E2E8F0',
  landStroke: '#64748B',
  sea: '#CFE6F7',
  mountain: '#94A3B8',
  mountainDark: '#64748B',
  white: '#FFFFFF',
} as const;

export const IKLIM_FONT = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

/** SSR-safe rounded helper for trig results */
export function r2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function IklimBackground() {
  return (
    <g>
      <defs>
        <linearGradient id="iklim-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={IKLIM_COLORS.bg0} />
          <stop offset="55%" stopColor={IKLIM_COLORS.bg1} />
          <stop offset="100%" stopColor={IKLIM_COLORS.bg2} />
        </linearGradient>
        <radialGradient id="iklim-glow-tr" cx="85%" cy="15%" r="55%">
          <stop offset="0%" stopColor="#0284C7" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="iklim-glow-bl" cx="12%" cy="88%" r="50%">
          <stop offset="0%" stopColor="#047857" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#iklim-bg-grad)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#iklim-glow-tr)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#iklim-glow-bl)" />
      <g opacity="0.16">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`vx-${i}`} x1={i * 106} y1="0" x2={i * 106} y2="720" stroke="#94B0D4" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 102} x2="1280" y2={i * 102} stroke="#94B0D4" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function IklimHeader({
  title,
  subtitle,
  accent = IKLIM_COLORS.infoText,
  thumbnail,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
  thumbnail?: boolean;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 58)" textAnchor="middle" fontFamily={IKLIM_FONT}>
      <text y="0" fill={IKLIM_COLORS.text} fontSize="34" fontWeight="800">
        {title}
      </text>
      {subtitle && (
        <text y="28" fill={accent} fontSize="18" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

export function IklimBanner({
  text,
  accent = IKLIM_COLORS.infoBorder,
  y = 616,
  fill = IKLIM_COLORS.neutralFill,
}: {
  text: string;
  accent?: string;
  y?: number;
  fill?: string;
}) {
  const w = Math.min(920, Math.max(360, text.length * 12 + 76));
  return (
    <g transform={`translate(640, ${y})`} fontFamily={IKLIM_FONT}>
      <rect
        x={-w / 2}
        y="-24"
        width={w}
        height="48"
        rx="24"
        fill={fill}
        fillOpacity="0.96"
        stroke={accent}
        strokeWidth="2.5"
      />
      <text x="0" y="7" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="19" fontWeight="700">
        {text}
      </text>
    </g>
  );
}

/**
 * Sadeleştirilmiş, gerçek coğrafyaya uygun Türkiye silüeti (viewBox 0 0 600 280 koordinatları).
 * Konum referansları (yaklaşık):
 * - İstanbul / Boğazlar: (95, 62)
 * - İzmir / Ege: (58, 152)
 * - Tuz Gölü: (238, 148)
 * - Antalya Körfezi: (155, 222)
 * - Rize / Doğu Karadeniz: (458, 62)
 * - Van Gölü: (508, 145)
 * - Iğdır Ovası: (542, 108)
 */
export const TURKEY_PATH =
  'M 32,64 L 54,48 L 88,52 L 106,66 L 136,56 L 176,58 L 214,48 L 252,38 L 296,42 L 336,56 L 378,60 L 424,58 L 468,48 L 496,52 L 516,74 L 542,96 L 558,118 L 546,144 L 556,178 L 538,194 L 496,192 L 448,198 L 392,202 L 336,214 L 308,236 L 284,234 L 284,206 L 242,204 L 208,216 L 174,218 L 154,230 L 122,226 L 94,216 L 62,196 L 44,166 L 52,140 L 44,114 L 60,92 L 88,78 L 62,74 Z';

export const TUZ_GOLU_PATH =
  'M 232,136 L 244,132 L 252,148 L 246,162 L 234,158 L 228,144 Z';

export const VAN_GOLU_PATH =
  'M 492,142 L 512,136 L 524,148 L 514,158 L 494,154 Z';

export function TurkeyMap({
  x = 640,
  y = 350,
  scale = 1,
  showMountains = false,
  fill = '#EDF2F7',
  stroke = '#64748B',
}: {
  x?: number;
  y?: number;
  scale?: number;
  showMountains?: boolean;
  fill?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) translate(-300, -140)`}>
      {/* Yumuşak gölge */}
      <path d={TURKEY_PATH} transform="translate(0, 7)" fill="#94A3B8" fillOpacity="0.28" />
      {/* Ana kara */}
      <path d={TURKEY_PATH} fill={fill} stroke={stroke} strokeWidth="2.8" strokeLinejoin="round" />
      {/* Tuz Gölü */}
      <path d={TUZ_GOLU_PATH} fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
      {/* Van Gölü */}
      <path d={VAN_GOLU_PATH} fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
      {showMountains && (
        <g opacity="0.65" stroke="#64748B" strokeWidth="2" fill="#CBD5E1" strokeLinejoin="round">
          {/* Kuzey Anadolu Dağları */}
          <path d="M 180,76 L 194,64 L 208,76 L 224,62 L 240,76 M 345,76 L 360,64 L 376,76 L 392,62 L 408,76 L 424,62 L 440,76 L 456,64 L 470,76" fill="none" strokeWidth="2.5" />
          {/* Toroslar */}
          <path d="M 135,204 L 150,190 L 166,204 L 182,190 L 198,202 M 235,194 L 252,180 L 268,194 L 284,180 L 300,192 L 318,178 L 334,192" fill="none" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
}

export function MiniCloud({
  x,
  y,
  scale = 1,
  fill = '#FFFFFF',
  stroke = '#64748B',
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M -32,12 A 16,16 0 0 1 -24,-18 A 22,22 0 0 1 18,-18 A 18,18 0 0 1 32,12 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function RainDrops({
  x,
  y,
  phase = 0,
  count = 5,
  spread = 46,
}: {
  x: number;
  y: number;
  phase?: number;
  count?: number;
  spread?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: count }).map((_, i) => {
        const dx = -spread / 2 + (spread / Math.max(1, count - 1)) * i;
        const dy = ((phase * 38 + i * 11) % 34);
        return (
          <line
            key={i}
            x1={r2(dx)}
            y1={r2(dy)}
            x2={r2(dx - 3)}
            y2={r2(dy + 11)}
            stroke="#0284C7"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

export function SunIcon({
  x,
  y,
  r = 18,
  color = '#F59E0B',
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
}) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x}, ${y})`}>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = r2(Math.cos(rad) * (r + 5));
        const y1 = r2(Math.sin(rad) * (r + 5));
        const x2 = r2(Math.cos(rad) * (r + 12));
        const y2 = r2(Math.sin(rad) * (r + 12));
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="0" cy="0" r={r} fill={color} stroke="#D97706" strokeWidth="2" />
    </g>
  );
}

export function ThermometerGauge({
  x,
  y,
  level = 0.6,
  label,
  scale = 1,
}: {
  x: number;
  y: number;
  level?: number;
  label?: string;
  scale?: number;
}) {
  const clamped = Math.max(0.08, Math.min(0.95, level));
  const fillH = Math.round(clamped * 116);
  const mercuryColor = clamped > 0.6 ? '#DC2626' : clamped > 0.35 ? '#D97706' : '#0284C7';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fontFamily={IKLIM_FONT}>
      <rect x="-26" y="-88" width="52" height="176" rx="26" fill={IKLIM_COLORS.neutralFill} stroke={IKLIM_COLORS.neutralBorder} strokeWidth="2.5" />
      <rect x="-8" y="-66" width="16" height="122" rx="8" fill="#E2E8F0" />
      <rect x="-8" y={56 - fillH} width="16" height={fillH} rx="8" fill={mercuryColor} />
      <circle cx="0" cy="58" r="18" fill={mercuryColor} />
      <circle cx="-5" cy="53" r="4" fill="#FFFFFF" fillOpacity="0.6" />
      {label && (
        <text x="0" y="114" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="16" fontWeight="800">
          {label}
        </text>
      )}
    </g>
  );
}

export function BarometerGauge({
  x,
  y,
  value = 1013,
  angleDeg = 0,
  label = 'Barometre',
  scale = 1,
}: {
  x: number;
  y: number;
  value?: number;
  angleDeg?: number;
  label?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fontFamily={IKLIM_FONT}>
      <circle cx="0" cy="0" r="68" fill={IKLIM_COLORS.neutralFill} stroke={IKLIM_COLORS.purpleBorder} strokeWidth="3.5" />
      <circle cx="0" cy="0" r="56" fill={IKLIM_COLORS.purpleFill} stroke="#CBD5E1" strokeWidth="1.5" />
      {[-120, -80, -40, 0, 40, 80, 120].map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={r2(Math.cos(rad) * 44)}
            y1={r2(Math.sin(rad) * 44)}
            x2={r2(Math.cos(rad) * 53)}
            y2={r2(Math.sin(rad) * 53)}
            stroke={IKLIM_COLORS.textMuted}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
      <g transform={`rotate(${r2(angleDeg)})`}>
        <line x1="0" y1="8" x2="0" y2="-44" stroke={IKLIM_COLORS.redText} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <circle cx="0" cy="0" r="7" fill={IKLIM_COLORS.text} />
      <text x="0" y="34" textAnchor="middle" fill={IKLIM_COLORS.purpleText} fontSize="16" fontWeight="800">
        {value} mb
      </text>
      <text x="0" y="94" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="800">
        {label}
      </text>
    </g>
  );
}

export function AnemometerIcon({
  x,
  y,
  spinDeg = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  spinDeg?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fontFamily={IKLIM_FONT}>
      <rect x="-5" y="-6" width="10" height="72" rx="4" fill="#64748B" />
      <rect x="-26" y="62" width="52" height="10" rx="5" fill="#475569" />
      <g transform={`translate(0, -6) rotate(${r2(spinDeg)})`}>
        <line x1="-38" y1="0" x2="38" y2="0" stroke="#0284C7" strokeWidth="4" />
        <line x1="0" y1="-38" x2="0" y2="38" stroke="#0284C7" strokeWidth="4" />
        <circle cx="-38" cy="0" r="9" fill="#0369A1" />
        <circle cx="38" cy="0" r="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <circle cx="0" cy="-38" r="9" fill="#0369A1" />
        <circle cx="0" cy="38" r="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
      </g>
      <circle cx="0" cy="-6" r="7" fill="#0F172A" />
    </g>
  );
}

export function ArrowShape({
  x1,
  y1,
  x2,
  y2,
  color = '#0284C7',
  width = 4,
  id,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  id: string;
}) {
  return (
    <g>
      <defs>
        <marker
          id={id}
          viewBox="0 0 12 12"
          refX="9"
          refY="6"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0,1 L 11,6 L 0,11 Z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        markerEnd={`url(#${id})`}
      />
    </g>
  );
}
