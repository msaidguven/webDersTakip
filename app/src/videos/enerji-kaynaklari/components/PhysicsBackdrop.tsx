'use client';

import React from 'react';

interface PhysicsBackdropProps {
  /** 'slate' = default matte steel-gray; 'warm' = subtle warm stone for fossil/greenhouse; 'dark' = controlled slate-dark */
  tone?: 'slate' | 'warm' | 'dark';
}

/**
 * Konunun dünyasını hissettiren çok düşük opaklıklı (0.06–0.11) teknik
 * koordinat, dalga yayı ve mühendislik köşe çizgisi arka planı.
 * Yazı ve ana illüstrasyonların kontrastını asla düşürmez.
 */
export function PhysicsBackdrop({ tone = 'slate' }: PhysicsBackdropProps) {
  const stroke = tone === 'dark' ? '#94A3B8' : tone === 'warm' ? '#44403C' : '#0F172A';
  const gridOpacity = tone === 'dark' ? 0.1 : 0.065;
  const waveOpacity = tone === 'dark' ? 0.12 : 0.085;

  return (
    <svg
      viewBox="0 0 1280 720"
      className="pointer-events-none absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`ek-grid-${tone}`}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke={stroke}
            strokeWidth="0.9"
            strokeOpacity={gridOpacity}
          />
          <circle cx="0" cy="0" r="1.4" fill={stroke} fillOpacity={gridOpacity * 1.3} />
        </pattern>
      </defs>

      <rect width="1280" height="720" fill={`url(#ek-grid-${tone})`} />

      {/* İnce enerji dalgası ve yörünge yayları */}
      <g fill="none" stroke={stroke} strokeOpacity={waveOpacity}>
        <path d="M -40 590 C 260 520, 560 660, 880 570 C 1060 520, 1180 555, 1320 525" strokeWidth="1.4" />
        <path d="M -40 620 C 280 550, 580 685, 900 600 C 1080 552, 1190 582, 1320 555" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="1160" cy="110" r="150" strokeWidth="1.1" strokeDasharray="4 10" />
        <circle cx="1160" cy="110" r="105" strokeWidth="0.9" />
      </g>

      {/* Köşe teknik kadraj işaretleri */}
      <g fill="none" stroke={stroke} strokeWidth="1.5" strokeOpacity={gridOpacity * 1.6}>
        <path d="M 22 44 L 22 22 L 44 22" />
        <path d="M 1236 22 L 1258 22 L 1258 44" />
        <path d="M 22 676 L 22 698 L 44 698" />
        <path d="M 1236 698 L 1258 698 L 1258 676" />
      </g>
    </svg>
  );
}
