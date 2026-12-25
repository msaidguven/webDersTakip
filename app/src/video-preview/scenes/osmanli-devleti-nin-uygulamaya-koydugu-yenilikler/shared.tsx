'use client';

import React from 'react';

export const FONT = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const C = {
  ink: '#0f172a',
  body: '#334155',
  muted: '#475569',
  card: '#f8fbff',
  parchment: '#fbf5e6',
  parchmentDark: '#eadbc0',
  parchmentStroke: '#b48743',
  border: '#94a3b8',
  borderSoft: '#cbd5e1',
  navy: '#1e3a5f',
  navySoft: '#eef2f9',
  blue: '#0284c7',
  blueDark: '#0369a1',
  blueSoft: '#f0f9ff',
  amber: '#d97706',
  amberDark: '#b45309',
  amberSoft: '#fffbeb',
  amberInk: '#78350f',
  emerald: '#10b981',
  emeraldDark: '#047857',
  emeraldSoft: '#ecfdf5',
  emeraldInk: '#065f46',
  rose: '#e11d48',
  roseDark: '#be123c',
  roseSoft: '#fff1f2',
  roseInk: '#881337',
  violet: '#7c3aed',
  violetDark: '#5b21b6',
  violetSoft: '#f5f3ff',
  violetInk: '#4c1d95',
  sea: '#cfe3f5',
  land: '#ebe1cd',
  landStroke: '#b09b78',
  ottoman: '#d8b77a',
  ottomanStroke: '#8f6523',
  gold: '#c8922d',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export function HistoryBackdrop({
  id,
  accent = C.navy,
  secondary = C.amber,
}: {
  id: string;
  accent?: string;
  secondary?: string;
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`os-bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <radialGradient id={`os-g1-${id}`} cx="86%" cy="14%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.11" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`os-g2-${id}`} cx="12%" cy="88%" r="48%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.11" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#os-bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#os-g1-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#os-g2-${id})`} />
      <g opacity="0.06">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 108} y1="0" x2={i * 108} y2="720" stroke={accent} strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 104} x2="1280" y2={i * 104} stroke={accent} strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function SceneTitle({
  eyebrow,
  title,
  accent = C.navy,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <g transform="translate(68, 34)">
      <rect x="0" y="2" width="8" height="62" rx="4" fill={accent} />
      <text x="22" y="22" fill={accent} fontSize="15" fontWeight="800" letterSpacing="1" fontFamily={FONT}>
        {eyebrow.toUpperCase()}
      </text>
      <text
        x="22"
        y="56"
        fill={C.ink}
        fontSize={title.length > 38 ? 28 : 33}
        fontWeight="900"
        fontFamily={FONT}
      >
        {title}
      </text>
    </g>
  );
}

export function ParchmentCard({
  x,
  y,
  w,
  h,
  stroke = C.parchmentStroke,
  fill = C.parchment,
  rx = 18,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  fill?: string;
  rx?: number;
}) {
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx={rx} fill="#0f172a" fillOpacity="0.06" />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth="2.5" />
    </g>
  );
}

export function MapCardFrame({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
}) {
  return (
    <g>
      <rect x={x} y={y + 5} width={w} height={h} rx="22" fill="#0f172a" fillOpacity="0.08" />
      <rect x={x} y={y} width={w} height={h} rx="22" fill={C.sea} stroke={C.parchmentStroke} strokeWidth="3" />
      <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx="16" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />
      {title && (
        <g transform={`translate(${x + 22}, ${y + 20})`}>
          <rect width={Math.max(150, title.length * 9 + 26)} height="28" rx="14" fill="#f8fbff" fillOpacity="0.92" stroke={C.parchmentStroke} strokeWidth="1.5" />
          <text x="14" y="19" fill={C.ink} fontSize="13" fontWeight="800" fontFamily={FONT}>
            {title}
          </text>
        </g>
      )}
    </g>
  );
}

/** Stylized, geographically consistent Euro-Mediterranean-Ottoman map inside 0..800 x 0..440 */
export function StylizedEuroMedMap({
  showOttomanHighlight = true,
  showCompass = true,
}: {
  showOttomanHighlight?: boolean;
  showCompass?: boolean;
}) {
  return (
    <g>
      {/* Subtle ocean latitude lines */}
      <g opacity="0.18">
        {[90, 180, 270, 360].map((ly) => (
          <line key={ly} x1="16" y1={ly} x2="784" y2={ly} stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 6" />
        ))}
        {[160, 320, 480, 640].map((lx) => (
          <line key={lx} x1={lx} y1="16" x2={lx} y2="424" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4 6" />
        ))}
      </g>

      {/* Western & Central Europe (schematic) */}
      <path
        d="M 158 190 L 178 164 L 222 156 L 236 116 L 266 86 L 310 72 L 368 88 L 418 76 L 478 92 L 516 126 L 490 162 L 456 172 L 434 210 L 402 222 L 372 208 L 352 248 L 326 238 L 306 202 L 268 196 L 244 218 L 210 218 L 182 232 L 158 214 Z"
        fill={C.land}
        stroke={C.landStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Great Britain */}
      <path
        d="M 218 106 L 236 92 L 248 118 L 234 136 L 216 132 Z"
        fill={C.land}
        stroke={C.landStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Africa (schematic north & west coast) */}
      <path
        d="M 134 278 L 212 260 L 296 270 L 364 282 L 438 294 L 516 286 L 548 310 L 580 398 L 432 428 L 244 428 L 156 392 L 122 332 Z"
        fill="#efe6d3"
        stroke={C.landStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Anatolia, Levant, Black Sea Coast, Eastern Lands */}
      <path
        d="M 468 162 L 540 128 L 636 118 L 764 128 L 774 282 L 690 318 L 620 344 L 560 326 L 542 292 L 518 278 L 516 244 L 468 238 Z"
        fill={C.land}
        stroke={C.landStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Black Sea */}
      <path
        d="M 498 166 C 520 144, 578 140, 610 162 C 622 178, 594 196, 548 198 C 512 198, 492 184, 498 166 Z"
        fill={C.sea}
        stroke="#7da5c7"
        strokeWidth="1.5"
      />

      {/* Schematic Ottoman Territory Highlight */}
      {showOttomanHighlight && (
        <path
          d="M 412 184 L 466 174 L 494 198 L 546 202 L 602 198 L 624 226 L 596 266 L 548 276 L 518 298 L 474 286 L 470 250 L 424 242 Z"
          fill={C.ottoman}
          fillOpacity="0.68"
          stroke={C.ottomanStroke}
          strokeWidth="2"
          strokeDasharray="6 3"
          strokeLinejoin="round"
        />
      )}

      {/* Labels */}
      <text x="292" y="156" fill="#475569" fontSize="13" fontWeight="800" letterSpacing="1.2" fontFamily={FONT}>
        AVRUPA
      </text>
      <text x="366" y="264" fill="#0369a1" fontSize="12" fontWeight="800" letterSpacing="1.5" fontFamily={FONT}>
        AKDENİZ
      </text>
      <text x="72" y="218" fill="#0369a1" fontSize="12" fontWeight="700" letterSpacing="0.8" fontFamily={FONT}>
        ATLAS
      </text>
      <text x="58" y="234" fill="#0369a1" fontSize="12" fontWeight="700" letterSpacing="0.8" fontFamily={FONT}>
        OKYANUSU
      </text>
      <text x="520" y="236" textAnchor="middle" fill="#451a03" fontSize="12" fontWeight="900" letterSpacing="1" fontFamily={FONT}>
        OSMANLI
      </text>
      <text x="520" y="252" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="700" fontFamily={FONT}>
        (Temsilî Bölge)
      </text>
      <text x="280" y="346" fill="#64748b" fontSize="13" fontWeight="800" letterSpacing="1.2" fontFamily={FONT}>
        AFRİKA
      </text>

      {showCompass && (
        <g transform="translate(744, 62)">
          <circle r="24" fill="#f8fbff" fillOpacity="0.88" stroke={C.parchmentStroke} strokeWidth="2" />
          <polygon points="0,-16 5,0 0,-3 -5,0" fill={C.roseDark} />
          <polygon points="0,16 5,0 0,3 -5,0" fill={C.navy} />
          <text y="-28" textAnchor="middle" fill={C.navy} fontSize="11" fontWeight="900" fontFamily={FONT}>K</text>
        </g>
      )}
    </g>
  );
}

export function SailShip({
  x,
  y,
  scale = 1,
  hull = '#78350f',
  sail = '#fffbeb',
  flip = false,
}: {
  x: number;
  y: number;
  scale?: number;
  hull?: string;
  sail?: string;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <path d="M -22 0 L 22 0 L 14 10 L -15 10 Z" fill={hull} stroke="#451a03" strokeWidth="1.5" />
      <line x1="0" y1="0" x2="0" y2="-26" stroke="#451a03" strokeWidth="2.2" />
      <path d="M 1 -24 Q 16 -14 1 -4 Z" fill={sail} stroke="#94a3b8" strokeWidth="1.2" />
      <path d="M -1 -19 Q -12 -12 -1 -5 Z" fill={sail} stroke="#94a3b8" strokeWidth="1.1" />
    </g>
  );
}

export function GearWheel({
  cx,
  cy,
  r,
  teeth = 8,
  angleDeg = 0,
  fill = '#64748b',
  stroke = '#1e293b',
}: {
  cx: number;
  cy: number;
  r: number;
  teeth?: number;
  angleDeg?: number;
  fill?: string;
  stroke?: string;
}) {
  const outer = r + 7;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const rad = i % 2 === 0 ? outer : r - 3;
    pts.push(`${r2(Math.cos(a) * rad)},${r2(Math.sin(a) * rad)}`);
  }
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${r2(angleDeg)})`}>
      <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <circle r={r * 0.42} fill="#f8fbff" stroke={stroke} strokeWidth="2" />
      <circle r={r * 0.16} fill={stroke} />
    </g>
  );
}

export function WaxSeal({ x, y, label = 'F', color = '#b91c1c' }: { x: number; y: number; label?: string; color?: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle r="22" fill={color} stroke="#7f1d1d" strokeWidth="2" />
      <circle r="16" fill="none" stroke="#fecaca" strokeWidth="1.2" strokeDasharray="3 3" />
      <text y="6" textAnchor="middle" fill="#fff1f2" fontSize="14" fontWeight="900" fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

export function PillBadge({
  x,
  y,
  w,
  label,
  bg = C.navy,
  fg = '#ffffff',
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  bg?: string;
  fg?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect width={w} height="32" rx="16" fill={bg} />
      <text x={w / 2} y="21" textAnchor="middle" fill={fg} fontSize="14" fontWeight="800" fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}
