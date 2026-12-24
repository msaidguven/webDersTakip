'use client';

import React from 'react';

export const BIO_COLORS = {
  bgLight: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgDark: '#D2DFEF',
  panel: '#F8FBFF',
  panelSoft: '#EEF4FC',
  border: '#94B0D4',
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  green: '#16A34A',
  greenDark: '#166534',
  greenSoft: '#DCFCE7',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  purple: '#7C3AED',
  purpleSoft: '#EDE9FE',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  orange: '#EA580C',
  orangeSoft: '#FFEDD5',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  slate: '#334155',
} as const;

export function BioLabBg({ accent = BIO_COLORS.teal }: { accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="hv-slate-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={BIO_COLORS.bgLight} />
          <stop offset="55%" stopColor={BIO_COLORS.bgMid} />
          <stop offset="100%" stopColor={BIO_COLORS.bgDark} />
        </linearGradient>
        <radialGradient id={`hv-glow-${accent.replace('#', '')}`} cx="85%" cy="18%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.12" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hv-glow-bl" cx="14%" cy="85%" r="50%">
          <stop offset="0%" stopColor={BIO_COLORS.blue} stopOpacity="0.09" />
          <stop offset="100%" stopColor={BIO_COLORS.blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#hv-slate-bg)" />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#hv-glow-${accent.replace('#', '')})`} />
      <rect x="0" y="0" width="1280" height="720" fill="url(#hv-glow-bl)" />
      <g opacity="0.2">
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

export function BioHeader({
  title,
  subtitle,
  thumbnail,
  accent = BIO_COLORS.teal,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 56)" textAnchor="middle">
      <text y="0" fill={BIO_COLORS.ink} fontSize="34" fontWeight="800" letterSpacing="-0.3">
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

/** 2.5D Bilimsel Bitki Hücresi Modeli (köşeli, duvarlı, kloroplastlı, büyük kofullu) */
export function PlantCellModel({
  x,
  y,
  scale = 1,
  highlight,
}: {
  x: number;
  y: number;
  scale?: number;
  highlight?: 'all' | 'wall' | 'membrane' | 'cytoplasm' | 'nucleus' | 'vacuole' | 'chloroplast' | 'organelles';
}) {
  const isHi = (key: string) => !highlight || highlight === 'all' || highlight === key;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Hücre duvarı (dış sert katman) */}
      <polygon
        points="-170,-115 170,-115 198,-65 198,65 170,115 -170,115 -198,65 -198,-65"
        fill="#DCFCE7"
        stroke={isHi('wall') ? BIO_COLORS.greenDark : '#86EFAC'}
        strokeWidth={highlight === 'wall' ? 14 : 11}
        strokeLinejoin="round"
      />
      {/* Hücre zarı (iç zar katmanı) */}
      <polygon
        points="-156,-101 156,-101 180,-56 180,56 156,101 -156,101 -180,56 -180,-56"
        fill={highlight === 'cytoplasm' ? '#CFFAFE' : '#ECFDF5'}
        stroke={isHi('membrane') ? BIO_COLORS.teal : '#6EE7B7'}
        strokeWidth={highlight === 'membrane' ? 5 : 3.5}
        strokeLinejoin="round"
      />
      {/* Büyük merkezi koful */}
      <path
        d="M -25 -55 Q 65 -72 115 -22 Q 130 35 72 62 Q -10 78 -35 28 Q -42 -20 -25 -55 Z"
        fill="#BAE6FD"
        stroke={highlight === 'vacuole' ? BIO_COLORS.blue : BIO_COLORS.sky}
        strokeWidth={highlight === 'vacuole' ? 4 : 2.5}
      />
      <text x="38" y="8" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="800">
        Koful
      </text>
      {/* Çekirdek */}
      <g transform="translate(-95, -22)">
        <circle
          r="38"
          fill="#EDE9FE"
          stroke={highlight === 'nucleus' ? BIO_COLORS.purple : '#8B5CF6'}
          strokeWidth={highlight === 'nucleus' ? 4.5 : 3}
        />
        <circle r="16" fill="#C4B5FD" stroke={BIO_COLORS.purple} strokeWidth="2" />
        <text y="5" textAnchor="middle" fill="#4C1D95" fontSize="10" fontWeight="800">
          DNA
        </text>
      </g>
      {/* Kloroplastlar */}
      {[
        [-115, 58, -18],
        [-50, -76, 12],
        [135, -48, 28],
        [138, 48, -22],
      ].map(([cx, cy, rot], idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
          <ellipse
            rx="28"
            ry="13"
            fill="#22C55E"
            stroke={highlight === 'chloroplast' ? '#14532D' : '#15803D'}
            strokeWidth={highlight === 'chloroplast' ? 3 : 2}
          />
          <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#BBF7D0" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-14" y1="3" x2="14" y2="3" stroke="#BBF7D0" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Mitokondriler */}
      {[
        [-130, -68, 24],
        [12, 82, 0],
      ].map(([mx, my, rot], idx) => (
        <g key={`m-${idx}`} transform={`translate(${mx}, ${my}) rotate(${rot})`}>
          <ellipse rx="21" ry="10" fill="#FED7AA" stroke={BIO_COLORS.orange} strokeWidth="2" />
          <path d="M -13 0 Q -6 -6 0 0 Q 6 6 13 0" fill="none" stroke={BIO_COLORS.orange} strokeWidth="1.8" />
        </g>
      ))}
      {/* ER kıvrımları */}
      <path
        d="M -62 -46 Q -42 -58 -48 -32 Q -30 -18 -56 -10"
        fill="none"
        stroke={BIO_COLORS.teal}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Golgi */}
      <g transform="translate(-85, 28)">
        <path d="M -18 -6 Q 0 -13 18 -6" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -21 0 Q 0 -6 21 0" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -16 6 Q 0 1 16 6" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Ribozom tanecikleri */}
      {[
        [-40, 22],
        [-32, 48],
        [105, -75],
        [-148, 20],
        [98, 76],
      ].map(([rx, ry], i) => (
        <circle key={`r-${i}`} cx={rx} cy={ry} r="3.5" fill={BIO_COLORS.blue} />
      ))}
    </g>
  );
}

/** 2.5D Bilimsel Hayvan Hücresi Modeli (oval, esnek zarlı, sentrozomlu, küçük kofullu) */
export function AnimalCellModel({
  x,
  y,
  scale = 1,
  highlight,
}: {
  x: number;
  y: number;
  scale?: number;
  highlight?: 'all' | 'membrane' | 'cytoplasm' | 'nucleus' | 'vacuole' | 'centrosome' | 'organelles';
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Esnek hücre zarı */}
      <path
        d="M -165 -35 C -175 -115 -70 -140 25 -132 C 130 -122 185 -65 178 18 C 170 105 90 138 -15 130 C -115 122 -158 60 -165 -35 Z"
        fill={highlight === 'cytoplasm' ? '#FEF2F2' : '#FFF1F2'}
        stroke={highlight === 'membrane' ? BIO_COLORS.rose : '#FB7185'}
        strokeWidth={highlight === 'membrane' ? 7 : 5}
      />
      {/* Çekirdek */}
      <g transform="translate(-10, -8)">
        <circle
          r="46"
          fill="#EDE9FE"
          stroke={highlight === 'nucleus' ? BIO_COLORS.purple : '#8B5CF6'}
          strokeWidth={highlight === 'nucleus' ? 4.5 : 3}
        />
        <circle r="20" fill="#C4B5FD" stroke={BIO_COLORS.purple} strokeWidth="2" />
        <text y="5" textAnchor="middle" fill="#4C1D95" fontSize="11" fontWeight="800">
          DNA
        </text>
      </g>
      {/* Küçük kofullar */}
      {[
        [86, -56, 15],
        [118, 22, 12],
        [-96, 56, 14],
        [34, 86, 11],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="#BAE6FD"
          stroke={highlight === 'vacuole' ? BIO_COLORS.blue : BIO_COLORS.sky}
          strokeWidth={highlight === 'vacuole' ? 3 : 2}
        />
      ))}
      {/* Mitokondriler */}
      {[
        [-96, -52, -25],
        [86, 62, 18],
      ].map(([mx, my, rot], i) => (
        <g key={`am-${i}`} transform={`translate(${mx}, ${my}) rotate(${rot})`}>
          <ellipse rx="24" ry="11" fill="#FED7AA" stroke={BIO_COLORS.orange} strokeWidth="2.2" />
          <path d="M -14 0 Q -7 -6 0 0 Q 7 6 14 0" fill="none" stroke={BIO_COLORS.orange} strokeWidth="2" />
        </g>
      ))}
      {/* Sentrozom çifti */}
      <g transform="translate(-85, 8)">
        <rect
          x="-11"
          y="-4"
          width="16"
          height="7"
          rx="2"
          fill="#F59E0B"
          stroke={highlight === 'centrosome' ? '#92400E' : '#B45309'}
          strokeWidth="1.8"
        />
        <rect
          x="2"
          y="-13"
          width="7"
          height="16"
          rx="2"
          fill="#F59E0B"
          stroke={highlight === 'centrosome' ? '#92400E' : '#B45309'}
          strokeWidth="1.8"
        />
      </g>
      {/* ER */}
      <path
        d="M 38 -36 Q 58 -52 54 -22 Q 70 -8 48 12"
        fill="none"
        stroke={BIO_COLORS.teal}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Golgi */}
      <g transform="translate(-26, 72)">
        <path d="M -22 -6 Q 0 -13 22 -6" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -25 0 Q 0 -6 25 0" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M -18 6 Q 0 1 18 6" fill="none" stroke={BIO_COLORS.purple} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Lizozom */}
      <circle cx="96" cy="-12" r="10" fill="#FCA5A5" stroke={BIO_COLORS.red} strokeWidth="2" />
      {/* Ribozomlar */}
      {[
        [-58, -86],
        [36, -88],
        [136, -34],
        [-130, 12],
        [-54, 92],
      ].map(([rx, ry], i) => (
        <circle key={`ar-${i}`} cx={rx} cy={ry} r="3.5" fill={BIO_COLORS.blue} />
      ))}
    </g>
  );
}
