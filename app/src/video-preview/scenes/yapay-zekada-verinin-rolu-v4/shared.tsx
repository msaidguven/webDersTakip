'use client';

import React from 'react';
import { clamp01, easeOutCubic } from '../../timeline';

/**
 * Dengeli Gündüz/Gece EdTech Paleti (Soft Steel Slate):
 * - Arka plan saf beyaz değil (#DCE6F3 - #D1DFEE), gündüz parlamayı önler.
 * - Kartlar mat kırık-mavi yüzey (#F7FAFF) + koyu kontrastlı metin (#0F172A) ile her ışıkta net okunur.
 */
export const V4_COLORS = {
  navy: '#DCE6F3',        // Ana sahne arka planı (Soft Steel Slate)
  navyDeep: '#EBF2FA',    // İç kutu / satır zemini
  panel: '#F8FBFF',       // Ana kart yüzeyi
  panelLight: '#E5EEF9',  // AI çekirdek gövde yüzeyi
  border: '#9BB4D4',      // Kart kenarlığı
  blue: '#2563EB',        // Veri ve teknoloji (doygun mavi)
  blueSoft: '#E0ECFF',    // Mavi kart dolgusu
  turquoise: '#0D9488',   // Doğru bilgi ve başarılı işlem (kontrastlı turkuaz)
  turquoiseSoft: '#DDF7F3',
  lightGray: '#334155',   // İkincil koyu metin
  mutedGray: '#475569',   // Yardımcı etiket metni
  white: '#0F172A',       // Ana koyu metin (yüksek kontrast)
  pureWhite: '#FFFFFF',   // Doygun rozet/buton içi beyaz yazı
  orange: '#D97706',      // Uyarı ve dikkat (kontrastlı kehribar)
  orangeSoft: '#FEF3C7',
  red: '#DC2626',         // Hata / yanlış etiket
  redSoft: '#FEE2E2',
} as const;

export function V4LabBackground({ accent = V4_COLORS.blue }: { accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id="v4-slate-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <radialGradient id="v4-glow-top" cx="82%" cy="15%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v4-glow-bottom" cx="15%" cy="85%" r="50%">
          <stop offset="0%" stopColor={V4_COLORS.turquoise} stopOpacity="0.09" />
          <stop offset="100%" stopColor={V4_COLORS.turquoise} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill="url(#v4-slate-bg)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#v4-glow-top)" />
      <rect x="0" y="0" width="1280" height="720" fill="url(#v4-glow-bottom)" />
      <g opacity="0.22">
        {Array.from({ length: 14 }).map((_, i) => (
          <line
            key={`gx-${i}`}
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
            key={`gy-${i}`}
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

export function V4SceneHeader({
  title,
  subtitle,
  thumbnail,
  accent = V4_COLORS.blue,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 66)" textAnchor="middle">
      <text y="0" fill={V4_COLORS.white} fontSize="34" fontWeight="800">
        {title}
      </text>
      {subtitle && (
        <text y="30" fill={accent} fontSize="18" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** 2.5D derinlikli modern yapay zekâ işlem merkezi */
export function V4AiCore({
  x,
  y,
  scale = 1,
  pulse = 0,
  label = 'YAPAY ZEKÂ',
  statusColor = V4_COLORS.blue,
}: {
  x: number;
  y: number;
  scale?: number;
  pulse?: number;
  label?: string;
  statusColor?: string;
}) {
  const ringR = 96 + Math.sin(pulse * Math.PI * 2) * 4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle
        cx="0"
        cy="0"
        r={ringR}
        fill={statusColor}
        fillOpacity="0.09"
        stroke={statusColor}
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      {/* 2.5D alt gölge katmanı */}
      <polygon
        points="0,-82 76,-40 76,46 0,88 -76,46 -76,-40"
        transform="translate(0, 11)"
        fill="#94ADC9"
        stroke="#6B89AE"
        strokeWidth="2"
      />
      {/* Ana altıgen gövde */}
      <polygon
        points="0,-82 76,-40 76,46 0,88 -76,46 -76,-40"
        fill={V4_COLORS.panel}
        stroke={statusColor}
        strokeWidth="3.5"
      />
      {/* İç çekirdek */}
      <polygon
        points="0,-46 42,-22 42,26 0,50 -42,26 -42,-22"
        fill={V4_COLORS.blueSoft}
        stroke={V4_COLORS.turquoise}
        strokeWidth="2.5"
      />
      {/* Nöral bağlantı noktaları */}
      <circle cx="0" cy="-16" r="5" fill={V4_COLORS.turquoise} />
      <circle cx="-18" cy="12" r="5" fill={V4_COLORS.blue} />
      <circle cx="18" cy="12" r="5" fill={V4_COLORS.blue} />
      <line x1="0" y1="-16" x2="-18" y2="12" stroke={V4_COLORS.blue} strokeWidth="2" strokeOpacity="0.65" />
      <line x1="0" y1="-16" x2="18" y2="12" stroke={V4_COLORS.blue} strokeWidth="2" strokeOpacity="0.65" />
      <line x1="-18" y1="12" x2="18" y2="12" stroke={V4_COLORS.turquoise} strokeWidth="2" strokeOpacity="0.75" />
      <text
        x="0"
        y="114"
        textAnchor="middle"
        fill={V4_COLORS.white}
        fontSize="15"
        fontWeight="800"
        letterSpacing="1.1"
      >
        {label}
      </text>
    </g>
  );
}

/** Kaktüs çizimi */
export function CactusIllustration({
  x,
  y,
  scale = 1,
  variant = 'sunny',
}: {
  x: number;
  y: number;
  scale?: number;
  variant?: 'sunny' | 'cloudy' | 'angled';
}) {
  const skyColor =
    variant === 'sunny' ? '#DBEAFE' : variant === 'cloudy' ? '#E2E8F0' : '#E0F2FE';
  const cactusFill =
    variant === 'cloudy' ? '#0F766E' : '#0D9488';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-56" y="-56" width="112" height="112" rx="18" fill={skyColor} stroke={V4_COLORS.border} strokeWidth="2" />
      {variant === 'sunny' && <circle cx="32" cy="-32" r="10" fill="#F59E0B" />}
      {variant === 'cloudy' && (
        <g fill="#94A3B8">
          <circle cx="-22" cy="-32" r="9" />
          <circle cx="-10" cy="-34" r="11" />
          <circle cx="4" cy="-31" r="8" />
        </g>
      )}
      <g transform={variant === 'angled' ? 'rotate(-10)' : undefined}>
        <polygon points="-22,26 22,26 17,46 -17,46" fill="#C97343" />
        <rect x="-25" y="20" width="50" height="8" rx="3" fill="#DF8958" />
        <rect x="-11" y="-26" width="22" height="48" rx="11" fill={cactusFill} />
        <path d="M-11,4 H-22 A7,7 0 0 1 -29,-3 V-14 A6,6 0 0 1 -17,-14 V-3 H-11" fill={cactusFill} />
        <path d="M11,-4 H22 A7,7 0 0 0 29,-11 V-20 A6,6 0 0 0 17,-20 V-11 H11" fill={cactusFill} />
        <line x1="-4" y1="-15" x2="-8" y2="-18" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="5" y1="-6" x2="9" y2="-9" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="-3" y1="7" x2="-7" y2="5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Papatya çizimi */
export function DaisyIllustration({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-56" y="-56" width="112" height="112" rx="18" fill="#E0F2FE" stroke={V4_COLORS.border} strokeWidth="2" />
      <line x1="0" y1="2" x2="0" y2="44" stroke="#0D9488" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="-10" cy="28" rx="9" ry="4" transform="rotate(-25 -10 28)" fill="#0D9488" />
      {angles.map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-20"
          rx="6"
          ry="13"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="0.8"
          transform={`translate(0, -8) rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="-8" r="10" fill="#F59E0B" />
    </g>
  );
}

/** Lale çizimi */
export function TulipIllustration({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-56" y="-56" width="112" height="112" rx="18" fill="#E0F2FE" stroke={V4_COLORS.border} strokeWidth="2" />
      <line x1="0" y1="4" x2="0" y2="44" stroke="#0D9488" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M0,34 Q-16,22 -14,10 Q-4,20 0,30 Z" fill="#0D9488" />
      <path d="M-16,-14 C-16,8 16,8 16,-14 L10,-28 L0,-18 L-10,-28 Z" fill="#DC2626" />
      <path d="M-7,-14 C-7,2 7,2 7,-14 L0,-26 Z" fill="#F43F5E" />
    </g>
  );
}

/** Sahneler arası kısa alt bilgi şeridi */
export function V4BottomBanner({
  text,
  accent = V4_COLORS.blue,
  appear = 1,
}: {
  text: string;
  accent?: string;
  appear?: number;
}) {
  const t = easeOutCubic(clamp01(appear));
  if (t <= 0.02) return null;
  const w = Math.min(820, Math.max(360, text.length * 13 + 72));
  return (
    <g transform={`translate(640, ${652 + (1 - t) * 14})`} opacity={t}>
      <rect
        x={-w / 2}
        y="-24"
        width={w}
        height="48"
        rx="24"
        fill={V4_COLORS.panel}
        stroke={accent}
        strokeWidth="2.5"
      />
      <text x="0" y="7" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="700">
        {text}
      </text>
    </g>
  );
}
