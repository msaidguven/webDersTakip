'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, lerp } from '../../timeline';

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export const FEN_COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  blue: '#2563EB',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  green: '#059669',
  greenSoft: '#D1FAE5',
  slateBorder: '#CBD5E1',
  darkLab: '#0F172A',
} as const;

export const SPECTRUM_COLORS = [
  { name: 'Kırmızı', hex: '#EF4444' },
  { name: 'Turuncu', hex: '#F97316' },
  { name: 'Sarı', hex: '#EAB308' },
  { name: 'Yeşil', hex: '#22C55E' },
  { name: 'Mavi', hex: '#3B82F6' },
  { name: 'Lacivert', hex: '#4338CA' },
  { name: 'Mor', hex: '#9333EA' },
] as const;

export function FenStage({
  ariaLabel,
  eyebrow = '6. Sınıf · Fen Bilimleri',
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

export function AnimatedRay({
  x1,
  y1,
  x2,
  y2,
  t,
  color,
  strokeWidth = 4,
  dashed = false,
  showArrow = true,
  opacity = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color: string;
  strokeWidth?: number;
  dashed?: boolean;
  showArrow?: boolean;
  opacity?: number;
}) {
  const p = clamp01(t);
  if (p <= 0.01) return null;

  const cx = r2(lerp(x1, x2, p));
  const cy = r2(lerp(y1, y2, p));
  const angleDeg = r2((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);

  return (
    <g opacity={r2(opacity)}>
      <line
        x1={x1}
        y1={y1}
        x2={cx}
        y2={cy}
        stroke={color}
        strokeWidth={strokeWidth * 2.4}
        strokeOpacity={0.22}
        strokeLinecap="round"
      />
      <line
        x1={x1}
        y1={y1}
        x2={cx}
        y2={cy}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '10 7' : undefined}
        strokeLinecap="round"
      />
      {showArrow && p > 0.14 && (
        <g transform={`translate(${cx}, ${cy}) rotate(${angleDeg})`}>
          <polygon points="4,0 -11,-6.5 -8,0 -11,6.5" fill={color} />
        </g>
      )}
    </g>
  );
}

export function SunOrb({
  cx,
  cy,
  radius = 38,
  pulseT = 0,
}: {
  cx: number;
  cy: number;
  radius?: number;
  pulseT?: number;
}) {
  const rays = 12;
  const rScale = 1 + 0.06 * Math.sin(pulseT * Math.PI * 2);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r2(radius * 1.55 * rScale)} fill="#FDE047" fillOpacity="0.22" />
      {Array.from({ length: rays }).map((_, idx) => {
        const ang = (idx * Math.PI * 2) / rays + pulseT * 0.3;
        const x1 = r2(Math.cos(ang) * (radius + 6));
        const y1 = r2(Math.sin(ang) * (radius + 6));
        const x2 = r2(Math.cos(ang) * (radius + 18));
        const y2 = r2(Math.sin(ang) * (radius + 18));
        return (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#F59E0B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="0" cy="0" r={radius} fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
    </g>
  );
}

export function ThermometerGauge({
  x,
  y,
  height = 140,
  ratio,
  label,
  minTemp = 22,
  maxTemp = 54,
}: {
  x: number;
  y: number;
  height?: number;
  ratio: number;
  label?: string;
  minTemp?: number;
  maxTemp?: number;
}) {
  const clamped = clamp01(ratio);
  const currentTemp = Math.round(lerp(minTemp, maxTemp, clamped));
  const fillColor = clamped > 0.6 ? '#DC2626' : clamped > 0.35 ? '#EA580C' : '#0284C7';
  const tubeTop = -height + 24;
  const maxBar = height - 42;
  const barH = r2(maxBar * clamped);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="-14"
        y={tubeTop - 8}
        width="28"
        height={height - 6}
        rx="14"
        fill="#FFFFFF"
        stroke="#64748B"
        strokeWidth="2.5"
      />
      <rect x="-5" y={tubeTop} width="10" height={maxBar + 10} rx="5" fill="#E2E8F0" />
      <rect
        x="-5"
        y={r2(tubeTop + maxBar - barH + 10)}
        width="10"
        height={r2(barH + 4)}
        rx="4"
        fill={fillColor}
      />
      <circle cx="0" cy="14" r="17" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
      <circle cx="0" cy="14" r="11" fill={fillColor} />
      <rect x="-32" y={tubeTop - 42} width="64" height="28" rx="8" fill="#0F172A" />
      <text x="0" y={tubeTop - 23} textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
        {currentTemp}°C
      </text>
      {label && (
        <text x="0" y="48" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="700">
          {label}
        </text>
      )}
    </g>
  );
}

export function ScientificEye({
  x,
  y,
  scale = 1,
  glowT = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  glowT?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {glowT > 0.05 && (
        <circle cx="0" cy="0" r={r2(38 + glowT * 10)} fill="#0D9488" fillOpacity={r2(0.16 * glowT)} />
      )}
      <path
        d="M -38 0 C -22 -24, 22 -24, 38 0 C 22 24, -22 24, -38 0 Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <circle cx="-4" cy="0" r="13" fill="#0284C7" />
      <circle cx="-4" cy="0" r="6" fill="#0F172A" />
      <circle cx="-8" cy="-4" r="2.5" fill="#FFFFFF" />
      <text x="0" y="38" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
        Göz
      </text>
    </g>
  );
}

export function AssetPhotoFrame({
  src,
  alt,
  caption,
  highlight = false,
  accentColor = FEN_COLORS.teal,
  heightClass = 'h-[260px]',
  fit = 'cover',
}: {
  src: string;
  alt: string;
  caption?: string;
  highlight?: boolean;
  accentColor?: string;
  heightClass?: string;
  fit?: 'cover' | 'contain';
}) {
  return (
    <div
      className="flex flex-col rounded-2xl bg-white/95 border-2 shadow-md min-h-0 overflow-hidden transition-shadow duration-300"
      style={{
        borderColor: highlight ? accentColor : '#CBD5E1',
        boxShadow: highlight ? `0 10px 28px -6px ${accentColor}33` : undefined,
      }}
    >
      <div className={`w-full ${heightClass} shrink-0 overflow-hidden bg-slate-100 flex items-center justify-center`}>
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${fit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
        />
      </div>
      {caption && (
        <div className="px-4 py-2.5 bg-white border-t border-slate-200 text-[16px] font-bold text-slate-800 text-center">
          {caption}
        </div>
      )}
    </div>
  );
}

export function QuizChallengeShell({
  questionNumber,
  questionText,
  options,
  correctKey,
  answerRevealed,
  thinkingActive,
  remainingSec,
  explanation,
  visualSlot,
  thumbnail = false,
}: {
  questionNumber: number;
  questionText: string;
  options: Array<{ key: string; text: string }>;
  correctKey: string;
  answerRevealed: boolean;
  thinkingActive: boolean;
  remainingSec?: number;
  explanation: string;
  visualSlot: React.ReactNode;
  thumbnail?: boolean;
}) {
  return (
    <FenStage
      ariaLabel={`Kontrol Sorusu ${questionNumber}`}
      eyebrow={`Bilgi Kontrolü · Soru ${questionNumber}`}
      title={questionText}
      rightTag="FB.6.4"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[148px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch">
        {/* Sol: Seçenekler ve düşünme durumu */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-3">
            {options.map((opt) => {
              const isCorrect = opt.key === correctKey;
              const showGood = answerRevealed && isCorrect;
              const showDim = answerRevealed && !isCorrect;
              return (
                <div
                  key={opt.key}
                  className="flex items-center justify-between px-5 py-4 rounded-2xl border-2 bg-white shadow-sm transition-colors duration-300"
                  style={{
                    borderColor: showGood ? '#059669' : '#CBD5E1',
                    backgroundColor: showGood ? '#ECFDF5' : '#FFFFFF',
                    opacity: showDim ? 0.78 : 1,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-[18px] font-black shrink-0"
                      style={{
                        backgroundColor: showGood ? '#059669' : '#E2E8F0',
                        color: showGood ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[20px] font-bold text-slate-900 leading-snug">{opt.text}</span>
                  </div>
                  {showGood && (
                    <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[14px] font-extrabold">
                      Doğru ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Alt Durum: Düşünme veya Bilimsel Gerekçe */}
          {!answerRevealed ? (
            <div className="px-5 py-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-between">
              <span className="text-[18px] font-extrabold text-amber-900">
                {thinkingActive ? 'Şimdi düşünün ve tahmininizi yapın...' : 'Soruyu dikkatlice okuyalım'}
              </span>
              {thinkingActive && typeof remainingSec === 'number' && (
                <span className="px-3.5 py-1 rounded-full bg-amber-500 text-white text-[16px] font-black">
                  {Math.max(0, Math.round(remainingSec))} sn
                </span>
              )}
            </div>
          ) : (
            <div className="px-5 py-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">
                Bilimsel Gerekçe
              </div>
              <div className="text-[18px] font-bold text-slate-900 mt-0.5 leading-snug">{explanation}</div>
            </div>
          )}
        </div>

        {/* Sağ: Bilimsel Canlandırma */}
        <div className="col-span-6 rounded-2xl bg-white/95 border-2 border-slate-300 shadow-sm overflow-hidden flex items-center justify-center p-4">
          {visualSlot}
        </div>
      </div>
    </FenStage>
  );
}
