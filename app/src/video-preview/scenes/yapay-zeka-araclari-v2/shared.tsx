'use client';

import React from 'react';

export function GridBg({ color = '#0284c7' }: { color?: string }) {
  return (
    <g opacity="0.08">
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke={color} strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke={color} strokeWidth="1" />
      ))}
    </g>
  );
}

export function SceneHeader({
  title,
  subtitle,
  accent = '#0369a1',
  thumbnail,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
  thumbnail?: boolean;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 74)" textAnchor="middle">
      <text y="0" fill="#0f172a" fontSize="38" fontWeight="800">
        {title}
      </text>
      {subtitle && (
        <text y="32" fill={accent} fontSize="19" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/**
 * Disabled to avoid out-of-sync highlights when TTS voice (MAI-Voice-2.1) does not emit
 * word/sentence boundary timings. Cards remain crisp at full opacity without distracting glow.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function focusWeight(progress: number, start: number, end: number): number {
  return 0;
}

export function FocusCard({
  x,
  y,
  w,
  h,
  rx = 22,
  fill,
  stroke,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
  fill: string;
  stroke: string;
  active?: number;
  children: React.ReactNode;
}) {
  return (
    <g opacity={1}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        fill={fill}
        fillOpacity={0.96}
        stroke={stroke}
        strokeWidth={3}
      />
      {children}
    </g>
  );
}
