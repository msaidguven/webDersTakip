'use client';

import React from 'react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import { clamp01, easeOutCubic } from '../../timeline';

export const ASSET_BASE = 'yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim';

export function assetPath(filename: string): string {
  return videoAssetUrl(`${ASSET_BASE}/${filename}`);
}

export const GEO_COLORS = {
  ink: '#0F172A',
  body: '#334155',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  tealBorder: '#5EEAD4',
  amber: '#B45309',
  amberSoft: '#FEF3C7',
  amberBorder: '#FCD34D',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  emerald: '#059669',
  emeraldSoft: '#ECFDF5',
  rose: '#BE123C',
  roseSoft: '#FFE4E6',
  surface: '#FFFFFF',
  border: '#D6CCB8',
  borderSoft: '#E2E8F0',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Smooth monotonic reveal container for secondary cards/steps. Never flickers at t=0. */
export function CueReveal({
  visible,
  children,
  className = '',
  delayMs = 0,
  offsetY = 14,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  offsetY?: number;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${offsetY}px, 0)`,
        transition: `opacity 380ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 380ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Clean photo card with header badge above image (never overlaid on photo). */
export function GeoPhotoCard({
  src,
  alt,
  badge,
  title,
  subtitle,
  accentColor = GEO_COLORS.teal,
  imgHeightClass = 'h-[265px]',
  panProgress = 0,
  zoomScale = 1,
  objectFit = 'cover',
  className = '',
}: {
  src: string;
  alt: string;
  badge?: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  imgHeightClass?: string;
  panProgress?: number;
  zoomScale?: number;
  objectFit?: 'cover' | 'contain';
  className?: string;
}) {
  const panX = (clamp01(panProgress) - 0.5) * 14;
  const scale = 1 + (zoomScale - 1) * easeOutCubic(clamp01(panProgress));

  return (
    <div
      className={`flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm ${className}`}
    >
      <div className="px-4 py-2.5 border-b border-slate-200/80 flex items-center justify-between gap-2 shrink-0 bg-white">
        <div className="text-[17px] font-extrabold text-slate-900 truncate">{title}</div>
        {badge && (
          <span
            className="px-2.5 py-0.5 rounded-full text-[12px] font-extrabold uppercase tracking-wider shrink-0"
            style={{
              backgroundColor: `${accentColor}16`,
              color: accentColor,
              border: `1px solid ${accentColor}40`,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div className={`w-full ${imgHeightClass} shrink-0 overflow-hidden bg-slate-100`}>
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'}`}
          style={{
            transform: `translate3d(${r2(panX)}px, 0, 0) scale(${r2(scale)})`,
            transformOrigin: 'center center',
          }}
        />
      </div>
      {subtitle && (
        <div className="px-4 py-2.5 text-[14px] font-semibold text-slate-700 leading-snug bg-white shrink-0">
          {subtitle}
        </div>
      )}
    </div>
  );
}

/** Compact HTML thinking-pause pill placed safely above the y >= 635 subtitle zone. */
export function ThinkTimerPill({
  remainingSec,
  progress,
  label = 'Düşünme Molası',
}: {
  remainingSec: number;
  progress: number;
  label?: string;
}) {
  const p = clamp01(progress);
  const displaySec = Math.max(1, Math.ceil(remainingSec));
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-amber-50 border-2 border-amber-400 shadow-sm">
      <div className="w-7 h-7 rounded-full bg-amber-600 text-white text-[14px] font-black flex items-center justify-center">
        {displaySec}
      </div>
      <span className="text-[15px] font-extrabold text-amber-950">{label}</span>
      <div className="w-20 h-2 rounded-full bg-amber-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.round((1 - p) * 100)}%` }}
        />
      </div>
    </div>
  );
}
