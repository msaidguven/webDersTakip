'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueRemainingSec } from '../../timeline';
import type { PreviewWordTiming } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';

export function r2(n: number): string {
  return n.toFixed(2);
}

export const DDS_ASSET = (fileName: string) =>
  videoAssetUrl(`denetleyici-ve-duzenleyici-sistemler/${fileName}`);

export const DDS_COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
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
  nerve: '#F59E0B',
  border: '#CBD5E1',
  surface: '#FFFFFF',
} as const;

export function DdsStage({
  ariaLabel,
  eyebrow = '6. Sınıf · Fen Bilimleri · Canlılarda Sistemler',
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
      theme="fen"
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

/** Real Wikimedia anatomical photo card with overflow safety and object-contain */
export function DdsPhotoCard({
  fileName,
  alt,
  label,
  sublabel,
  accentColor = DDS_COLORS.teal,
  imgHeightClass = 'h-[260px]',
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
          <span className="text-[12px] font-semibold text-slate-500 truncate">{sublabel}</span>
        )}
      </div>
      <div
        className={`${imgHeightClass} w-full shrink-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center p-1.5`}
      >
        <img
          src={DDS_ASSET(fileName)}
          alt={alt}
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}

/** Countdown pill shown during thinking pauses */
export function ThinkTimerPill({
  sceneTime,
  durationSec,
  wordTimings,
  targetPhrase,
  fallbackProgress,
  label = 'Düşünme Süresi',
}: {
  sceneTime: number;
  durationSec: number;
  wordTimings?: PreviewWordTiming[];
  targetPhrase: string;
  fallbackProgress: number;
  label?: string;
}) {
  const rem = cueRemainingSec(
    { sceneTime, durationSec, wordTimings },
    targetPhrase,
    fallbackProgress
  );
  const secs = Math.ceil(rem);
  if (secs <= 0) return null;

  return (
    <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-50 border-2 border-amber-400 shadow-sm">
      <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
      <span className="text-[16px] font-extrabold text-amber-950">{label}:</span>
      <span className="text-[20px] font-black text-amber-700 tabular-nums">{secs} sn</span>
    </div>
  );
}

/** Reusable animated neuron impulse diagram */
export function NeuronImpulseSvg({
  impulseProgress,
  highlightDendrites = false,
  highlightBody = false,
  highlightAxon = false,
  highlightTerminal = false,
}: {
  impulseProgress: number;
  highlightDendrites?: boolean;
  highlightBody?: boolean;
  highlightAxon?: boolean;
  highlightTerminal?: boolean;
}) {
  const p = clamp01(impulseProgress);
  const signalX = 140 + p * 430;

  return (
    <svg viewBox="0 0 640 280" className="w-full h-full">
      {/* Dendritler */}
      <g
        stroke={highlightDendrites ? DDS_COLORS.amber : '#64748B'}
        strokeWidth={highlightDendrites ? '4' : '2.8'}
        fill="none"
        strokeLinecap="round"
      >
        <path d="M 115 140 L 65 95 M 65 95 L 42 78 M 65 95 L 48 115" />
        <path d="M 115 140 L 55 142 M 55 142 L 32 130 M 55 142 L 36 158" />
        <path d="M 115 140 L 68 188 M 68 188 L 45 205 M 68 188 L 76 212" />
      </g>

      {/* Hücre Gövdesi */}
      <circle
        cx="135"
        cy="140"
        r="34"
        fill={highlightBody ? '#FEF3C7' : '#E0F2FE'}
        stroke={highlightBody ? DDS_COLORS.amber : DDS_COLORS.sky}
        strokeWidth={highlightBody ? '4' : '3'}
      />
      <circle cx="135" cy="140" r="12" fill={DDS_COLORS.sky} />

      {/* Akson */}
      <line
        x1="169"
        y1="140"
        x2="515"
        y2="140"
        stroke={highlightAxon ? DDS_COLORS.teal : '#94A3B8'}
        strokeWidth={highlightAxon ? '9' : '7'}
        strokeLinecap="round"
      />
      {/* Miyelin kılıf segmentleri (bilimsel görsel netlik) */}
      {[200, 275, 350, 425].map((x) => (
        <rect
          key={x}
          x={x}
          y="128"
          width="58"
          height="24"
          rx="10"
          fill={highlightAxon ? '#CCFBF1' : '#F1F5F9'}
          stroke={highlightAxon ? DDS_COLORS.teal : '#94A3B8'}
          strokeWidth="2"
        />
      ))}

      {/* Akson ucu */}
      <g
        stroke={highlightTerminal ? DDS_COLORS.emerald : '#64748B'}
        strokeWidth={highlightTerminal ? '4' : '3'}
        fill="none"
        strokeLinecap="round"
      >
        <path d="M 515 140 L 568 106" />
        <path d="M 515 140 L 578 140" />
        <path d="M 515 140 L 568 174" />
      </g>
      {[106, 140, 174].map((y, idx) => (
        <circle
          key={idx}
          cx={idx === 1 ? 582 : 572}
          cy={y}
          r="7"
          fill={highlightTerminal ? DDS_COLORS.emerald : '#64748B'}
        />
      ))}

      {/* İlerleyen elektriksel sinyal */}
      {p > 0.02 && (
        <g>
          <circle cx={r2(signalX)} cy="140" r="14" fill="rgba(245, 158, 11, 0.28)" />
          <circle cx={r2(signalX)} cy="140" r="7" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
        </g>
      )}

      {/* Etiketler (çakışmasız alt bölge) */}
      <text x="52" y="246" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
        Dendritler
      </text>
      <text x="178" y="246" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
        Hücre Gövdesi
      </text>
      <text x="345" y="246" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
        Akson (Uyarı İletimi)
      </text>
      <text x="555" y="246" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
        Sinir Ucu
      </text>
    </svg>
  );
}
