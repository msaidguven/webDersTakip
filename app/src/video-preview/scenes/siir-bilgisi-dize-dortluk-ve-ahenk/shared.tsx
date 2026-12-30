'use client';

import React from 'react';
import { Timer } from 'lucide-react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueRemainingSec, easeOutCubic } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

export { CinematicCameraLayer, ParallaxDepthLayer, SceneRevealMask };

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export const POEM_COLORS = {
  ink: '#1E293B',
  muted: '#475569',
  paper: '#FFFDF8',
  paperEdge: '#E2D8C5',
  paperLine: '#EDE5D6',
  amber: '#B45309',
  amberBright: '#D97706',
  amberSoft: '#FEF3C7',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  sky: '#0369A1',
  skySoft: '#E0F2FE',
  rose: '#BE123C',
  roseSoft: '#FFE4E6',
  emerald: '#047857',
  emeraldSoft: '#D1FAE5',
} as const;

export const RUGZAR_POEM_LINES = [
  'Rüzgâr eser ovalardan yukarı,',
  'Çocuklar koşar yeşil çimende.',
  'Güneş selamlar bu güzel diyarı,',
  'Mutluluk parlar her bir gözde.',
] as const;

export const BIR_ELLERI_POEM_LINES = [
  'Uzak coğrafyada bir çocuk güler,',
  'Bir elleri süt olur akşamları.',
  'Sofraya bereket ve huzur düşer,',
  'Bir elleri peynir olur sabahları.',
] as const;

export const SABAH_GUNESI_POEM_LINES = [
  'Sabah güneşi doğar yavaşça,',
  'Kuşlar seslenir yeşil dallardan.',
  'Çocuklar yürür okul yolunda,',
  'Neşe yükselir mutlu yüzlerden.',
] as const;

export const SEKIZ_DIZE_LINES = [
  'Mavi gökyüzünde beyaz bir bulut,',
  'Süzülür yavaşça dağlar üstünden.',
  'Her yeni sabahta büyür bir umut,',
  'Çiçekler uyanır güneş yüzünden.',
  'Kırlarda yankılanır neşeli ses,',
  'Rüzgârla yarışır yeşil yapraklar.',
  'Temiz hava alır gönülde nefes,',
  'Sevgiyle dolar hep bütün sokaklar.',
] as const;

export function PoetryStage({
  ariaLabel,
  eyebrow = '6. Sınıf · Türkçe · Şiir Bilgisi',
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
      theme="sosyal"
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

/** Deterministic reveal wrapper anchored to cueProgress (0..1) without CSS transitions */
export function PoetryReveal({
  t,
  offsetY = 12,
  className = '',
  style,
  children,
}: {
  t: number;
  offsetY?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const p = easeOutCubic(clamp01(t));
  const y = r2((1 - p) * offsetY);
  return (
    <div
      className={className}
      style={{
        opacity: r2(p),
        transform: `translate3d(0, ${y}px, 0)`,
        pointerEvents: p < 0.05 ? 'none' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Light-themed paper sheet with faint ruled lines and soft literary shadow */
export function PaperSheet({
  className = '',
  style,
  ruled = true,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  ruled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-[22px] border-2 shadow-[0_14px_34px_rgba(30,41,59,0.09)] overflow-hidden ${className}`}
      style={{
        backgroundColor: POEM_COLORS.paper,
        borderColor: POEM_COLORS.paperEdge,
        backgroundImage: ruled
          ? `linear-gradient(to bottom, transparent 43px, ${POEM_COLORS.paperLine} 44px)`
          : undefined,
        backgroundSize: ruled ? '100% 44px' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Deterministic thinking timer pill positioned cleanly below question text */
export function ThinkTimerPill({
  props,
  answerPhrase,
  fallbackProgress,
  totalSec = 4,
  label = 'Düşünme süresi',
}: {
  props: PreviewSceneProps;
  answerPhrase: string;
  fallbackProgress: number;
  totalSec?: number;
  label?: string;
}) {
  const rem = cueRemainingSec(props, answerPhrase, fallbackProgress, 1, 0.12);
  if (rem <= 0.02 || rem > totalSec + 0.35) return null;
  const shown = Math.max(1, Math.min(totalSec, Math.ceil(rem)));
  const fillPct = r2(clamp01(rem / totalSec) * 100);

  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/95 border-2 border-amber-500 shadow-md"
      style={{ minHeight: 48 }}
    >
      <Timer className="w-5 h-5 text-amber-700 shrink-0" />
      <span className="text-[19px] font-bold text-slate-800 whitespace-nowrap">{label}</span>
      <div className="w-24 h-2.5 rounded-full bg-amber-100 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${fillPct}%` }}
        />
      </div>
      <span className="text-[20px] font-black text-amber-800 w-7 text-center tabular-nums">
        {shown}
      </span>
    </div>
  );
}

/** Deterministic SVG soundwave bars synced to sceneTime (rounded to 2 decimals) */
export function SoundWaveBars({
  sceneTime,
  activeStrength = 1,
  regularity = 1,
  barCount = 18,
  color = POEM_COLORS.teal,
  height = 120,
  width = 360,
}: {
  sceneTime: number;
  activeStrength?: number;
  regularity?: number;
  barCount?: number;
  color?: string;
  height?: number;
  width?: number;
}) {
  const gap = width / barCount;
  const barW = Math.max(5, r2(gap * 0.56));
  const midY = height / 2;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <line
        x1={0}
        y1={midY}
        x2={width}
        y2={midY}
        stroke="#CBD5E1"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      {Array.from({ length: barCount }).map((_, idx) => {
        const phase = sceneTime * 4.2 + idx * 0.62;
        const harmonic = 0.5 + 0.5 * Math.sin(phase);
        const envelope = 0.38 + 0.62 * Math.sin(((idx + 0.5) / barCount) * Math.PI);
        const irregularOffset =
          (1 - clamp01(regularity)) * (0.28 * Math.sin(idx * 2.1 + sceneTime * 2.3));
        const amp = Math.max(0.14, Math.min(1, (harmonic * envelope + irregularOffset) * activeStrength));
        const barH = r2(Math.max(12, amp * (height - 18)));
        const x = r2(idx * gap + (gap - barW) / 2);
        const y = r2(midY - barH / 2);

        return (
          <rect
            key={idx}
            x={x}
            y={y}
            width={barW}
            height={barH}
            rx={r2(barW / 2)}
            fill={color}
            opacity={r2(0.45 + amp * 0.55)}
          />
        );
      })}
    </svg>
  );
}
