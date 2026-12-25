'use client';

import React from 'react';
import { TURKEY_MAP_PATHS } from '../mondros-ateskes-antlasmasi-ve-isgaller/turkeyPaths';

export const SOFT_SLATE_BG =
  'linear-gradient(135deg, #E4ECF7 0%, #DCE6F3 55%, #D2DFEF 100%)';

export const FONT_FAMILY =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const PALETTE = {
  ink: '#0f172a',
  body: '#334155',
  muted: '#475569',
  card: '#f8fafc',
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
  violet: '#7c3aed',
  violetDark: '#5b21b6',
  violetSoft: '#f8f7ff',
  red: '#ef4444',
  redDark: '#b91c1c',
  redSoft: '#fef2f2',
  redText: '#7f1d1d',
  skyLight: '#dbeafe',
  mountainLight: '#cbd5e1',
  mountainMid: '#94a3b8',
  mountainDark: '#64748b',
} as const;

export const TEMSILI_GIRNE_MONTHS = [
  'O',
  'Ş',
  'M',
  'N',
  'M',
  'H',
  'T',
  'A',
  'E',
  'E',
  'K',
  'A',
] as const;

export const TEMSILI_GIRNE_TEMP = [12, 12, 14, 17, 21, 26, 29, 29, 26, 22, 17, 13] as const;
export const TEMSILI_GIRNE_RAIN = [95, 70, 50, 25, 15, 5, 0, 0, 10, 35, 65, 105] as const;

export function SceneBackdrop({
  id,
  accent = PALETTE.blue,
  secondary = PALETTE.emerald,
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
          <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`glowB-${id}`} cx="14%" cy="86%" r="48%">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.09" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowA-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#glowB-${id})`} />
      <g opacity="0.06">
        {Array.from({ length: 13 }).map((_, i) => (
          <line
            key={`vg-${i}`}
            x1={i * 108}
            y1="0"
            x2={i * 108}
            y2="720"
            stroke={PALETTE.navy}
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`hg-${i}`}
            x1="0"
            y1={i * 104}
            x2="1280"
            y2={i * 104}
            stroke={PALETTE.navy}
            strokeWidth="1"
          />
        ))}
      </g>
    </g>
  );
}

export function SceneHeader({
  title,
  accent = PALETTE.navy,
  badgeText = '9. Sınıf • Coğrafya',
}: {
  title: string;
  accent?: string;
  badgeText?: string;
}) {
  return (
    <g transform="translate(64, 34)">
      <rect
        x="0"
        y="0"
        width="184"
        height="32"
        rx="16"
        fill={accent}
      />
      <text
        x="92"
        y="21"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="14"
        fontWeight="700"
        fontFamily={FONT_FAMILY}
      >
        {badgeText}
      </text>
      <text
        x="0"
        y="74"
        fill={PALETTE.ink}
        fontSize="36"
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        {title}
      </text>
    </g>
  );
}

export function AlertStrip({
  x,
  y,
  width,
  text,
}: {
  x: number;
  y: number;
  width: number;
  text: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="0"
        y="0"
        width={width}
        height="54"
        rx="14"
        fill={PALETTE.amberSoft}
        fillOpacity="0.98"
        stroke={PALETTE.amber}
        strokeWidth="2.5"
      />
      <rect x="14" y="12" width="84" height="30" rx="8" fill={PALETTE.amber} />
      <text
        x="56"
        y="32"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="14"
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        DİKKAT
      </text>
      <text
        x="114"
        y="33"
        fill={PALETTE.amberText}
        fontSize="19"
        fontWeight="700"
        fontFamily={FONT_FAMILY}
      >
        {text}
      </text>
    </g>
  );
}

export function TurkeyMapSvg({
  id,
  x,
  y,
  width,
  showClimates = false,
  showAkdeniz = true,
  showKaradeniz = true,
  showKarasal = true,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  showClimates?: boolean;
  showAkdeniz?: boolean;
  showKaradeniz?: boolean;
  showKarasal?: boolean;
}) {
  const scale = width / 1007.478;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale.toFixed(4)})`}>
      <defs>
        <clipPath id={`tr-clip-${id}`}>
          {TURKEY_MAP_PATHS.map((d, idx) => (
            <path key={`cp-${idx}`} d={d} />
          ))}
        </clipPath>
      </defs>

      {/* Base silhouette */}
      <g fill="#f1f5f9" stroke="#64748b" strokeWidth="2.4">
        {TURKEY_MAP_PATHS.map((d, idx) => (
          <path key={`base-${idx}`} d={d} />
        ))}
      </g>

      {showClimates && (
        <g clipPath={`url(#tr-clip-${id})`}>
          {/* Karasal (interior + east + southeast) */}
          {showKarasal && (
            <rect x="0" y="0" width="1008" height="528" fill="#fef3c7" fillOpacity="0.92" />
          )}
          {/* Karadeniz (northern coastal strip) */}
          {showKaradeniz && (
            <path
              d="M 0,0 L 1008,0 L 1008,125 C 880,140 760,132 640,126 C 520,118 400,142 290,152 C 210,158 140,150 0,148 Z"
              fill="#bae6fd"
              fillOpacity="0.96"
            />
          )}
          {/* Akdeniz + Ege (south & west coastal belt) */}
          {showAkdeniz && (
            <path
              d="M 0,160 L 175,160 C 205,220 205,300 220,348 C 250,378 340,382 440,390 C 550,396 635,382 690,415 L 690,528 L 0,528 Z"
              fill="#fed7aa"
              fillOpacity="0.96"
            />
          )}
        </g>
      )}

      {/* Clean outer coastline & province subtle strokes */}
      <g fill="none" stroke="#475569" strokeWidth="1.6" strokeOpacity="0.55">
        {TURKEY_MAP_PATHS.map((d, idx) => (
          <path key={`ln-${idx}`} d={d} />
        ))}
      </g>
    </g>
  );
}

export function ClimateChartSvg({
  x,
  y,
  barReveal = 1,
  lineReveal = 1,
  showAxesHighlight = false,
  showPeakLow = false,
  showApril = false,
  showMay = false,
}: {
  x: number;
  y: number;
  barReveal?: number;
  lineReveal?: number;
  showAxesHighlight?: boolean;
  showPeakLow?: boolean;
  showApril?: boolean;
  showMay?: boolean;
}) {
  const plotW = 790;
  const plotH = 300;
  const padL = 72;
  const padT = 30;
  const stepX = plotW / 12;

  const rainToY = (mm: number) => padT + plotH - (mm / 120) * plotH;
  const tempToY = (deg: number) => padT + plotH - (deg / 35) * plotH;

  const linePoints = TEMSILI_GIRNE_TEMP.map((deg, idx) => ({
    px: padL + idx * stepX + stepX / 2,
    py: tempToY(deg),
    deg,
  }));

  const visibleCount = Math.max(0, Math.min(12, Math.ceil(lineReveal * 12)));
  const polyD = linePoints
    .slice(0, Math.max(1, visibleCount))
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`)
    .join(' ');

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Card frame */}
      <rect
        x="0"
        y="0"
        width="940"
        height="400"
        rx="20"
        fill={PALETTE.card}
        fillOpacity="0.98"
        stroke={PALETTE.border}
        strokeWidth="2.5"
      />

      {/* Horizontal grid */}
      {[0, 30, 60, 90, 120].map((mm) => {
        const gy = rainToY(mm);
        return (
          <g key={`g-${mm}`}>
            <line
              x1={padL}
              y1={gy}
              x2={padL + plotW}
              y2={gy}
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeDasharray={mm === 0 ? undefined : '5 5'}
            />
            <text
              x={padL - 12}
              y={gy + 5}
              textAnchor="end"
              fill={PALETTE.blueDark}
              fontSize="14"
              fontWeight="700"
              fontFamily={FONT_FAMILY}
            >
              {mm}
            </text>
          </g>
        );
      })}

      {/* Right temperature scale */}
      {[0, 10, 20, 30, 35].map((deg) => {
        const gy = tempToY(deg);
        return (
          <text
            key={`gt-${deg}`}
            x={padL + plotW + 12}
            y={gy + 5}
            textAnchor="start"
            fill={PALETTE.redDark}
            fontSize="14"
            fontWeight="700"
            fontFamily={FONT_FAMILY}
          >
            {deg}°
          </text>
        );
      })}

      {/* Left axis & Right axis */}
      <line
        x1={padL}
        y1={padT}
        x2={padL}
        y2={padT + plotH}
        stroke={PALETTE.blue}
        strokeWidth={showAxesHighlight ? 4 : 2.5}
      />
      <line
        x1={padL + plotW}
        y1={padT}
        x2={padL + plotW}
        y2={padT + plotH}
        stroke={PALETTE.redDark}
        strokeWidth={showAxesHighlight ? 4 : 2.5}
      />

      {/* Axis titles */}
      <text
        x={padL - 8}
        y="18"
        textAnchor="start"
        fill={PALETTE.blueDark}
        fontSize="14"
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        Yağış (mm) • Sütun
      </text>
      <text
        x={padL + plotW + 6}
        y="18"
        textAnchor="end"
        fill={PALETTE.redDark}
        fontSize="14"
        fontWeight="800"
        fontFamily={FONT_FAMILY}
      >
        Sıcaklık (°C) • Çizgi
      </text>

      {/* Rain bars */}
      {TEMSILI_GIRNE_RAIN.map((mm, idx) => {
        const barLocal = Math.max(0, Math.min(1, barReveal * 12 - idx * 0.85));
        const bh = ((mm / 120) * plotH) * barLocal;
        const bx = padL + idx * stepX + 12;
        const by = padT + plotH - bh;
        const isMay = idx === 4 && showMay;
        return (
          <g key={`bar-${idx}`}>
            <rect
              x={bx}
              y={by}
              width={stepX - 24}
              height={Math.max(0, bh)}
              rx="6"
              fill={isMay ? '#0369a1' : '#38bdf8'}
              stroke={isMay ? PALETTE.ink : PALETTE.blue}
              strokeWidth={isMay ? 2.5 : 1.5}
            />
            <text
              x={padL + idx * stepX + stepX / 2}
              y={padT + plotH + 26}
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="15"
              fontWeight="700"
              fontFamily={FONT_FAMILY}
            >
              {TEMSILI_GIRNE_MONTHS[idx]}
            </text>
          </g>
        );
      })}

      {/* Temperature line */}
      {lineReveal > 0.02 && (
        <g>
          <path
            d={polyD}
            fill="none"
            stroke={PALETTE.redDark}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {linePoints.slice(0, visibleCount).map((p, idx) => (
            <circle
              key={`pt-${idx}`}
              cx={p.px}
              cy={p.py}
              r={showApril && idx === 3 ? 8 : 5.5}
              fill={showApril && idx === 3 ? PALETTE.amber : '#ffffff'}
              stroke={PALETTE.redDark}
              strokeWidth="2.8"
            />
          ))}
        </g>
      )}

      {/* Scene 8 reading guides */}
      {showPeakLow && (
        <g>
          {/* Peak July 29°C */}
          <line
            x1={linePoints[6].px}
            y1={linePoints[6].py}
            x2={padL + plotW}
            y2={linePoints[6].py}
            stroke={PALETTE.redDark}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <rect x={linePoints[6].px - 66} y={linePoints[6].py - 36} width="132" height="26" rx="8" fill={PALETTE.redDark} />
          <text
            x={linePoints[6].px}
            y={linePoints[6].py - 18}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily={FONT_FAMILY}
          >
            En Yüksek: 29 °C
          </text>

          {/* Low Jan 12°C */}
          <line
            x1={linePoints[0].px}
            y1={linePoints[0].py}
            x2={padL + plotW}
            y2={linePoints[0].py}
            stroke={PALETTE.blueDark}
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <rect x={linePoints[0].px - 10} y={linePoints[0].py + 10} width="124" height="26" rx="8" fill={PALETTE.navy} />
          <text
            x={linePoints[0].px + 52}
            y={linePoints[0].py + 28}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily={FONT_FAMILY}
          >
            En Düşük: 12 °C
          </text>
        </g>
      )}

      {showApril && (
        <g>
          <line
            x1={linePoints[3].px}
            y1={padT + plotH}
            x2={linePoints[3].px}
            y2={linePoints[3].py}
            stroke={PALETTE.amberDark}
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <line
            x1={linePoints[3].px}
            y1={linePoints[3].py}
            x2={padL + plotW}
            y2={linePoints[3].py}
            stroke={PALETTE.amberDark}
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <rect x={linePoints[3].px - 60} y={linePoints[3].py - 40} width="120" height="28" rx="8" fill={PALETTE.amberDark} />
          <text
            x={linePoints[3].px}
            y={linePoints[3].py - 21}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily={FONT_FAMILY}
          >
            Nisan: 17 °C
          </text>
        </g>
      )}

      {showMay && (
        <g>
          <line
            x1={padL}
            y1={rainToY(15)}
            x2={padL + 4 * stepX + stepX / 2}
            y2={rainToY(15)}
            stroke={PALETTE.blueDark}
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <rect
            x={padL + 4 * stepX - 24}
            y={rainToY(15) - 42}
            width="114"
            height="28"
            rx="8"
            fill={PALETTE.blueDark}
          />
          <text
            x={padL + 4 * stepX + 33}
            y={rainToY(15) - 23}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily={FONT_FAMILY}
          >
            Mayıs: 15 mm
          </text>
        </g>
      )}

      {/* Temsili Örnek Veri notice */}
      <text
        x="470"
        y="386"
        textAnchor="middle"
        fill={PALETTE.muted}
        fontSize="13"
        fontWeight="700"
        fontFamily={FONT_FAMILY}
      >
        KKTC Girne için hazırlanmış Temsili Örnek Veri (Gerçek ölçüm sonucu değildir)
      </text>
    </g>
  );
}
