'use client';

import React from 'react';

/**
 * Soft Steel Slate (Açık / Gündüz EdTech Paleti)
 * Tüm sahnelerde tek renk teması ve tek yazı stili kullanılır.
 */
export const WEATHER_COLORS = {
  slateBg: '#DCE6F3',
  card: '#F8FBFF',
  cardBorder: '#94A3B8',
  ink: '#0F172A',
  body: '#334155',
  muted: '#475569',
  blue: '#0284C7',
  blueDark: '#0369A1',
  blueSoft: '#E0F2FE',
  indigo: '#2563EB',
  indigoDark: '#1E40AF',
  indigoSoft: '#EFF6FF',
  teal: '#0D9488',
  tealDark: '#047857',
  tealSoft: '#ECFDF5',
  amber: '#D97706',
  amberDark: '#B45309',
  amberSoft: '#FFFBEB',
  red: '#DC2626',
  redDark: '#B91C1C',
  redSoft: '#FEF2F2',
  white: '#FFFFFF',
} as const;

export const WEATHER_FONT =
  "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

/** SSR hydration uyumu için trigonometrik değerleri 2 ondalığa yuvarlar. */
export function r2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function WeatherBackground({
  accent = WEATHER_COLORS.blue,
  idSuffix = 'main',
}: {
  accent?: string;
  idSuffix?: string;
}) {
  return (
    <g>
      <defs>
        <linearGradient id={`w-bg-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <radialGradient id={`w-glow-a-${idSuffix}`} cx="84%" cy="16%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.10" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`w-glow-b-${idSuffix}`} cx="14%" cy="84%" r="48%">
          <stop offset="0%" stopColor={WEATHER_COLORS.teal} stopOpacity="0.08" />
          <stop offset="100%" stopColor={WEATHER_COLORS.teal} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#w-bg-${idSuffix})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#w-glow-a-${idSuffix})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#w-glow-b-${idSuffix})`} />
      <g opacity="0.18">
        {Array.from({ length: 13 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 108}
            y1="0"
            x2={i * 108}
            y2="720"
            stroke="#94B0D4"
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 104}
            x2="1280"
            y2={i * 104}
            stroke="#94B0D4"
            strokeWidth="1"
          />
        ))}
      </g>
    </g>
  );
}

export function WeatherSceneHeader({
  title,
  subtitle,
  accent = WEATHER_COLORS.blueDark,
  thumbnail,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
  thumbnail?: boolean;
}) {
  if (thumbnail) return null;
  return (
    <g fontFamily={WEATHER_FONT}>
      <g transform="translate(60, 26)">
        <rect width="194" height="32" rx="16" fill={WEATHER_COLORS.ink} />
        <circle cx="18" cy="16" r="5" fill="#38BDF8" />
        <text x="32" y="21" fill="#F8FAFC" fontSize="14" fontWeight="700">
          9. Sınıf · Coğrafya
        </text>
      </g>
      <text
        x="640"
        y="76"
        textAnchor="middle"
        fill={WEATHER_COLORS.ink}
        fontSize="36"
        fontWeight="800"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x="640"
          y="108"
          textAnchor="middle"
          fill={accent}
          fontSize="19"
          fontWeight="700"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** Sade, özgün ve gerçek coğrafyaya uygun basitleştirilmiş Türkiye silüeti (viewBox yerel 0..560 x 0..240). */
export const TURKEY_SILHOUETTE_PATH =
  'M26,76 L58,64 L92,62 L124,72 L152,66 L192,60 L236,52 L286,44 L334,48 L374,40 L414,46 L458,52 L496,62 L528,74 L538,94 L526,118 L510,144 L486,162 L442,166 L396,170 L358,176 L326,184 L302,172 L274,174 L242,188 L206,182 L176,170 L144,174 L112,184 L82,180 L54,168 L36,148 L22,126 L18,100 Z';

export const MALATYA_PIN_COORDS = { x: 358, y: 122 };
