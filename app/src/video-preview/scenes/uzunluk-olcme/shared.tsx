'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { cueRemainingSec } from '../../timeline';
import type { PreviewWordTiming } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';

export function r2(n: number): string {
  return n.toFixed(2);
}

export const UZ_ASSET = (fileName: string) =>
  videoAssetUrl(`uzunluk-olcme/${fileName}`);

export const UZ_COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  emerald: '#059669',
  emeraldSoft: '#D1FAE5',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  violet: '#7C3AED',
  violetSoft: '#EDE9FE',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  border: '#CBD5E1',
  surface: '#FFFFFF',
} as const;

export const ALL_UNITS = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] as const;

export function MathStage({
  ariaLabel,
  eyebrow = '6. Sınıf · Matematik · Sayılar ve Nicelikler (2)',
  title,
  rightTag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="matematik"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Smooth sequential reveal without flicker */
export function CueReveal({
  visible,
  className = '',
  children,
}: {
  visible: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Real Wikimedia Commons photo card with overflow safety and object-contain */
export function PhotoCard({
  fileName,
  alt,
  label,
  sublabel,
  accentColor = UZ_COLORS.blue,
  imgHeightClass = 'h-[250px]',
  className = '',
}: {
  fileName: string;
  alt: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
  imgHeightClass?: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <span
          className="px-2.5 py-0.5 rounded-full text-[13px] font-extrabold tracking-wide"
          style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}
        >
          {label}
        </span>
        {sublabel && (
          <span className="text-[12px] font-semibold text-slate-600 truncate">{sublabel}</span>
        )}
      </div>
      <div
        className={`w-full ${imgHeightClass} shrink-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1.5`}
      >
        <img
          src={UZ_ASSET(fileName)}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>
    </div>
  );
}

/** Thinking countdown pill anchored to spoken cue */
export function ThinkTimerPill({
  sceneTime,
  durationSec,
  wordTimings,
  targetPhrase,
  fallbackProgress,
  occurrence = 1,
  label = 'Düşünme Süresi',
}: {
  sceneTime: number;
  durationSec: number;
  wordTimings?: PreviewWordTiming[];
  targetPhrase: string;
  fallbackProgress: number;
  occurrence?: number;
  label?: string;
}) {
  const remaining = Math.ceil(
    cueRemainingSec(
      { sceneTime, durationSec, wordTimings },
      targetPhrase,
      fallbackProgress,
      occurrence
    )
  );
  if (remaining <= 0) return null;

  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-50 border-2 border-amber-300 shadow-sm">
      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
      <span className="text-[14px] font-extrabold text-amber-950">{label}</span>
      <span className="px-2 py-0.5 rounded-md bg-amber-200/80 text-[14px] font-black text-amber-950 tabular-nums">
        {remaining} sn
      </span>
    </div>
  );
}

/** Shared horizontal 7-unit axis bar for conversion scenes */
export function UnitAxisBar({
  activeUnit,
  highlightUnits = [],
  leftArrow = false,
  rightArrow = false,
}: {
  activeUnit?: (typeof ALL_UNITS)[number];
  highlightUnits?: ReadonlyArray<(typeof ALL_UNITS)[number]>;
  leftArrow?: boolean;
  rightArrow?: boolean;
}) {
  return (
    <div className="flex items-center justify-center gap-2 w-full">
      {leftArrow && (
        <div className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-[13px] font-extrabold text-amber-900 shrink-0">
          ← ÷10
        </div>
      )}
      <div className="flex items-center gap-1.5">
        {ALL_UNITS.map((u, idx) => {
          const isActive = activeUnit === u;
          const isHighlighted = highlightUnits.includes(u);
          const isMeter = u === 'm';
          return (
            <React.Fragment key={u}>
              <div
                className={`w-[72px] h-[48px] rounded-xl flex items-center justify-center font-black text-[19px] border-2 transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-700 shadow-md scale-105'
                    : isHighlighted
                      ? 'bg-emerald-100 text-emerald-950 border-emerald-500'
                      : isMeter
                        ? 'bg-blue-50 text-blue-900 border-blue-300'
                        : 'bg-white text-slate-800 border-slate-200'
                }`}
              >
                {u}
              </div>
              {idx < ALL_UNITS.length - 1 && (
                <span className="text-slate-400 font-black text-[16px]">›</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
      {rightArrow && (
        <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-300 text-[13px] font-extrabold text-emerald-900 shrink-0">
          ×10 →
        </div>
      )}
    </div>
  );
}
