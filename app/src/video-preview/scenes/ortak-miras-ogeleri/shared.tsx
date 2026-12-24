'use client';

import React from 'react';
import { TURKEY_MAP_PATHS } from '../mondros-ateskes-antlasmasi-ve-isgaller/turkeyPaths';

export const SOFT_SLATE_BG =
  'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';

export const PALETTE = {
  ink: '#0f172a',
  body: '#334155',
  muted: '#475569',
  card: '#f8fbff',
  border: '#94a3b8',
  borderSoft: '#cbd5e1',
  blue: '#0284c7',
  blueDark: '#0369a1',
  blueSoft: '#f0f9ff',
  navy: '#1e3a5f',
  amber: '#d97706',
  amberDark: '#b45309',
  amberSoft: '#fffbeb',
  amberText: '#78350f',
  emerald: '#10b981',
  emeraldDark: '#047857',
  emeraldSoft: '#ecfdf5',
  emeraldText: '#065f46',
  rose: '#e11d48',
  roseDark: '#be123c',
  roseSoft: '#fff1f2',
  roseText: '#881337',
  violet: '#7c3aed',
  violetDark: '#5b21b6',
  violetSoft: '#f5f3ff',
  terracotta: '#c2410c',
  terracottaSoft: '#fff7ed',
  stone: '#78716c',
  stoneLight: '#e7e5e4',
  stoneMid: '#a8a29e',
  stoneDark: '#44403c',
  water: '#0ea5e9',
  waterSoft: '#e0f2fe',
} as const;

export const FONT_FAMILY = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export function SceneBackdrop({
  id,
  accent = PALETTE.navy,
  secondary = PALETTE.amber,
}: {
  id: string;
  accent?: string;
  secondary?: string;
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <radialGradient id={`glowA-${id}`} cx="85%" cy="15%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.12" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`glowB-${id}`} cx="14%" cy="86%" r="48%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.11" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowA-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowB-${id})`} />
      <g opacity="0.06">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`vg-${i}`} x1={i * 108} y1="0" x2={i * 108} y2="720" stroke={accent} strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hg-${i}`} x1="0" y1={i * 104} x2="1280" y2={i * 104} stroke={accent} strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function SceneHeader({
  eyebrow,
  title,
  accent = PALETTE.navy,
  width = 1140,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  width?: number;
}) {
  return (
    <g transform="translate(70, 38)">
      <rect x="0" y="0" width="8" height="68" rx="4" fill={accent} />
      <text
        x="22"
        y="22"
        fill={accent}
        fontSize="16"
        fontWeight="800"
        letterSpacing="1"
        fontFamily={FONT_FAMILY}
      >
        {eyebrow.toUpperCase()}
      </text>
      <text
        x="22"
        y="58"
        fill={PALETTE.ink}
        fontSize={title.length > 36 ? 30 : 34}
        fontWeight="900"
        fontFamily={FONT_FAMILY}
      >
        {title}
      </text>
      <line x1="0" y1="84" x2={width} y2="84" stroke={PALETTE.borderSoft} strokeWidth="2" />
    </g>
  );
}

export function InfoPill({
  x,
  y,
  w,
  h = 40,
  text,
  fill = PALETTE.navy,
  textColor = '#ffffff',
  fontSize = 15,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  text: string;
  fill?: string;
  textColor?: string;
  fontSize?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx={h / 2} fill={fill} />
      <text
        x={w / 2}
        y={h / 2 + fontSize * 0.35}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        {text}
      </text>
    </g>
  );
}

/** Simple geo-accurate Turkey map using shared SVG paths (viewBox 0 0 1007.478 527.323) */
export function TurkeyMapLayer({
  x,
  y,
  scale = 0.85,
  fill = '#dbeafe',
  stroke = '#64748b',
  highlightChildren,
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  stroke?: string;
  highlightChildren?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect
        x="-18"
        y="-14"
        width="1044"
        height="480"
        rx="28"
        fill="#f0f9ff"
        fillOpacity="0.6"
        stroke="#cbd5e1"
        strokeWidth="2.5"
      />
      <g>
        {TURKEY_MAP_PATHS.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
      </g>
      {highlightChildren}
    </g>
  );
}

/** Approximate SVG coordinates inside turkeyPaths viewBox (1007 x 527) */
export const TR_COORDS = {
  adiyaman: { x: 642, y: 274, label: 'Adıyaman', sub: 'Nemrut Dağı' },
  nevsehir: { x: 468, y: 222, label: 'Nevşehir', sub: 'Kapadokya' },
  denizli: { x: 204, y: 266, label: 'Denizli', sub: 'Pamukkale' },
  antalya: { x: 284, y: 318, label: 'Antalya', sub: 'Karain Mağarası' },
  karabuk: { x: 356, y: 94, label: 'Karabük', sub: 'Safranbolu Evleri' },
  giresun: { x: 656, y: 108, label: 'Giresun', sub: 'Çanakçı • Islık Dili' },
  kirsehir: { x: 438, y: 196, label: 'Kırşehir', sub: 'Cacabey Medresesi' },
  istanbul: { x: 184, y: 84, label: 'İstanbul', sub: 'Tarihî Yarımada' },
  canakkale: { x: 86, y: 148, label: 'Çanakkale', sub: 'Şehitlik' },
  izmir: { x: 98, y: 248, label: 'İzmir', sub: 'Efes Antik Kenti' },
  konya: { x: 358, y: 276, label: 'Konya', sub: 'Çatalhöyük' },
  trabzon: { x: 706, y: 106, label: 'Trabzon', sub: 'Sümela Manastırı' },
  agri: { x: 866, y: 188, label: 'Ağrı', sub: 'İshak Paşa Sarayı' },
} as const;

export function MapPin({
  cx,
  cy,
  label,
  sub,
  color = PALETTE.amber,
  active = false,
  labelSide = 'right',
}: {
  cx: number;
  cy: number;
  label: string;
  sub?: string;
  color?: string;
  active?: boolean;
  labelSide?: 'left' | 'right' | 'top' | 'bottom';
}) {
  const offset =
    labelSide === 'left'
      ? { x: -16, y: 4, anchor: 'end' as const }
      : labelSide === 'top'
        ? { x: 0, y: -22, anchor: 'middle' as const }
        : labelSide === 'bottom'
          ? { x: 0, y: 32, anchor: 'middle' as const }
          : { x: 18, y: 4, anchor: 'start' as const };

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {active && <circle r="22" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.5" />}
      <circle r={active ? 10 : 7} fill={color} stroke="#ffffff" strokeWidth="3" />
      <text
        x={offset.x}
        y={offset.y}
        textAnchor={offset.anchor}
        fill={PALETTE.ink}
        fontSize={active ? 20 : 16}
        fontWeight="900"
        fontFamily={FONT_FAMILY}
        paintOrder="stroke"
        stroke="#f8fbff"
        strokeWidth="5"
        strokeLinejoin="round"
      >
        {label}
      </text>
      {sub && (
        <text
          x={offset.x}
          y={offset.y + 19}
          textAnchor={offset.anchor}
          fill={active ? color : PALETTE.body}
          fontSize={active ? 14 : 12}
          fontWeight="700"
          fontFamily={FONT_FAMILY}
          paintOrder="stroke"
          stroke="#f8fbff"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** Stylized world continents silhouette for UNESCO & World Heritage scenes */
export function WorldMapBackdrop({
  x = 80,
  y = 148,
  w = 1120,
  h = 460,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="0"
        y="0"
        width={w}
        height={h}
        rx="28"
        fill="#e0f2fe"
        fillOpacity="0.72"
        stroke="#93c5fd"
        strokeWidth="2.5"
      />
      {/* Subtle latitude / longitude grid */}
      <g opacity="0.25" stroke="#60a5fa" strokeWidth="1" strokeDasharray="6 6">
        <line x1="0" y1={h * 0.25} x2={w} y2={h * 0.25} />
        <line x1="0" y1={h * 0.5} x2={w} y2={h * 0.5} />
        <line x1="0" y1={h * 0.75} x2={w} y2={h * 0.75} />
        <line x1={w * 0.25} y1="0" x2={w * 0.25} y2={h} />
        <line x1={w * 0.5} y1="0" x2={w * 0.5} y2={h} />
        <line x1={w * 0.75} y1="0" x2={w * 0.75} y2={h} />
      </g>
      <g fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" opacity="0.92" transform={`scale(${w / 1120}, ${h / 460})`}>
        {/* North America */}
        <path d="M90,70 C140,40 245,45 290,85 L315,130 L280,175 L240,185 L220,220 L195,215 L180,180 L130,155 L85,120 Z" />
        {/* South America */}
        <path d="M235,235 L290,235 L330,275 L315,345 L270,405 L245,395 L235,330 L220,280 Z" />
        {/* Europe */}
        <path d="M495,70 L565,55 L615,75 L610,125 L560,145 L515,140 L488,118 Z" />
        {/* Africa */}
        <path d="M498,162 L580,162 L630,205 L625,275 L585,355 L545,365 L518,300 L485,235 Z" />
        {/* Asia */}
        <path d="M615,68 L740,52 L880,68 L955,112 L935,180 L875,218 L815,245 L750,222 L695,212 L645,180 L615,142 Z" />
        {/* Japan */}
        <path d="M948,145 L965,135 L972,162 L955,182 L944,168 Z" />
        {/* Australia */}
        <path d="M860,310 L945,305 L978,348 L955,390 L885,388 L850,350 Z" />
      </g>
    </g>
  );
}
