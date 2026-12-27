'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { clamp01 } from '../../timeline';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '../../videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('kimyasal-denge-ve-dengeyi-etkileyen-faktorler');

export const CHEM_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  reactant: '#2563EB',
  reactantSoft: '#DBEAFE',
  reactantText: '#1E3A8A',
  product: '#059669',
  productSoft: '#D1FAE5',
  productText: '#065F46',
  heat: '#EA580C',
  heatSoft: '#FFEDD5',
  heatText: '#9A3412',
  pressure: '#0D9488',
  pressureSoft: '#CCFBF1',
  pressureText: '#115E59',
  catalyst: '#7C3AED',
  catalystSoft: '#EDE9FE',
  catalystText: '#5B21B6',
  danger: '#E11D48',
  dangerSoft: '#FFE4E6',
  dangerText: '#9F1239',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  amberText: '#92400E',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export function n2(n: number): number {
  return Number(n.toFixed(2));
}

export type ChemSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

export function useChemSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ChemSfxKind,
  volume = 0.14,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (kind === 'whoosh') {
        playSceneTransitionSfx('slide-left', volume);
      } else {
        const mapped: ShortEventSfxKind =
          kind === 'soft-pop'
            ? 'pop'
            : kind === 'correct'
              ? 'victory'
              : kind === 'soft-alert' || kind === 'wrong'
                ? 'impact'
                : kind;
        const p = kind === 'soft-alert' || kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

export function ChemStage({
  ariaLabel,
  eyebrow,
  title,
  tag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  tag?: string;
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
      rightTag={tag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

export function CueReveal({
  visible,
  children,
  className = '',
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-all duration-300 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ThinkTimerPill({
  active,
  remainingSec,
  label = 'Düşünme Süresi',
}: {
  active: boolean;
  remainingSec: number;
  label?: string;
}) {
  if (!active) return null;
  const secs = Math.max(1, Math.ceil(remainingSec));
  return (
    <div className="inline-flex items-center gap-2.5 px-5 py-1.5 h-[48px] rounded-full bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-sm">
      <Clock className="w-5 h-5 text-amber-700 shrink-0" />
      <span className="text-[18px] font-bold whitespace-nowrap">{label}</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white text-[18px] font-black shrink-0">
        {secs}
      </span>
    </div>
  );
}

export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  fit = 'contain',
  className = '',
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  return (
    <div
      className={`min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      {label ? (
        <div className="shrink-0 px-4 py-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
          <span className="text-[16px] font-bold text-slate-900">{label}</span>
          {sublabel ? (
            <span className="text-[13px] font-semibold text-slate-600">{sublabel}</span>
          ) : null}
        </div>
      ) : null}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-slate-50 flex items-center justify-center p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`w-full h-full rounded-xl ${
            fit === 'cover' ? 'object-cover' : 'object-contain'
          }`}
        />
      </div>
    </div>
  );
}

/**
 * Deterministik Brown hareketli molekül grubu (A/tepken ve B/ürün molekülleri).
 * Tüm trigonometrik çıktılar SSR hydration güvenliği için 2 ondalığa yuvarlanır.
 */
export function EquilibriumMolecules({
  boxX,
  boxY,
  boxW,
  boxH,
  totalCount = 14,
  productRatio = 0.5,
  timeSec,
  speedMul = 1,
  reactantColor = CHEM_COLORS.reactant,
  productColor = CHEM_COLORS.product,
  showBonds = false,
}: {
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  totalCount?: number;
  productRatio?: number;
  timeSec: number;
  speedMul?: number;
  reactantColor?: string;
  productColor?: string;
  showBonds?: boolean;
}) {
  const pad = 22;
  const w = Math.max(40, boxW - pad * 2);
  const h = Math.max(40, boxH - pad * 2);
  const prodCount = Math.round(clamp01(productRatio) * totalCount);

  return (
    <g>
      {Array.from({ length: totalCount }).map((_, idx) => {
        const isProduct = idx < prodCount;
        const seedX = ((idx * 73 + 19) % 97) / 97;
        const seedY = ((idx * 41 + 53) % 89) / 89;
        const vx = ((idx % 2 === 0 ? 1 : -1) * (0.45 + (idx % 5) * 0.14)) * speedMul;
        const vy = ((idx % 3 === 0 ? 1 : -1) * (0.38 + (idx % 4) * 0.16)) * speedMul;

        const rawX = (seedX + timeSec * vx * 0.22) % 2;
        const normX = rawX < 0 ? rawX + 2 : rawX;
        const triX = normX <= 1 ? normX : 2 - normX;

        const rawY = (seedY + timeSec * vy * 0.24) % 2;
        const normY = rawY < 0 ? rawY + 2 : rawY;
        const triY = normY <= 1 ? normY : 2 - normY;

        const cx = n2(boxX + pad + triX * w);
        const cy = n2(boxY + pad + triY * h);
        const angle = (timeSec * (idx % 2 === 0 ? 1.1 : -0.9) + idx) % (Math.PI * 2);
        const dx = n2(Math.cos(angle) * 9);
        const dy = n2(Math.sin(angle) * 9);

        if (isProduct) {
          return (
            <g key={idx} transform={`translate(${cx}, ${cy})`}>
              {showBonds && (
                <line
                  x1={-dx}
                  y1={-dy}
                  x2={dx}
                  y2={dy}
                  stroke="#334155"
                  strokeWidth={2.5}
                />
              )}
              <circle cx={n2(-dx * 0.6)} cy={n2(-dy * 0.6)} r={7} fill={productColor} stroke="#FFFFFF" strokeWidth={1.5} />
              <circle cx={n2(dx * 0.6)} cy={n2(dy * 0.6)} r={7} fill={productColor} stroke="#FFFFFF" strokeWidth={1.5} />
            </g>
          );
        }

        return (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <circle cx={-5} cy={0} r={7.5} fill={reactantColor} stroke="#FFFFFF" strokeWidth={1.5} />
            <circle cx={5} cy={0} r={5.5} fill="#93C5FD" stroke="#FFFFFF" strokeWidth={1.2} />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Katalizörlü / katalizörsüz aktivasyon enerjisi profili SVG bileşeni.
 * Etiketler çizgilerden güvenli uzaklıkta konumlandırılmıştır.
 */
export function ActivationEnergySvg({
  catalystProgress = 0,
  endothermic = false,
}: {
  catalystProgress?: number;
  endothermic?: boolean;
}) {
  const cp = clamp01(catalystProgress);
  const startY = endothermic ? 225 : 145;
  const endY = endothermic ? 145 : 225;
  const peakUncatY = 48;
  const peakCatY = n2(48 + cp * 62);

  return (
    <svg viewBox="0 0 560 280" className="w-full h-full">
      {/* Eksenler */}
      <line x1={52} y1={22} x2={52} y2={252} stroke="#334155" strokeWidth={2.5} />
      <line x1={52} y1={252} x2={530} y2={252} stroke="#334155" strokeWidth={2.5} />
      <text x={24} y={142} transform="rotate(-90 24 142)" textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
        Potansiyel Enerji
      </text>
      <text x={295} y={273} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
        Tepkime Koordinatı
      </text>

      {/* Tepken ve ürün yatay çizgileri */}
      <line x1={72} y1={startY} x2={155} y2={startY} stroke={CHEM_COLORS.reactant} strokeWidth={3} strokeDasharray="5 4" />
      <text x={112} y={startY - 10} textAnchor="middle" fontSize={14} fontWeight={800} fill={CHEM_COLORS.reactantText}>
        Tepkenler
      </text>

      <line x1={405} y1={endY} x2={505} y2={endY} stroke={CHEM_COLORS.product} strokeWidth={3} strokeDasharray="5 4" />
      <text x={455} y={endY - 10} textAnchor="middle" fontSize={14} fontWeight={800} fill={CHEM_COLORS.productText}>
        Ürünler
      </text>

      {/* Katalizörsüz eğri */}
      <path
        d={`M 75 ${startY} C 165 ${startY}, 185 ${peakUncatY}, 280 ${peakUncatY} C 375 ${peakUncatY}, 395 ${endY}, 500 ${endY}`}
        fill="none"
        stroke="#64748B"
        strokeWidth={3.5}
        strokeDasharray={cp > 0.1 ? '6 5' : undefined}
      />
      <text x={280} y={32} textAnchor="middle" fontSize={14} fontWeight={800} fill="#334155">
        Katalizörsüz Yol (Ea₁)
      </text>

      {/* Katalizörlü eğri */}
      {cp > 0.05 && (
        <g opacity={cp}>
          <path
            d={`M 75 ${startY} C 165 ${startY}, 195 ${peakCatY}, 280 ${peakCatY} C 365 ${peakCatY}, 395 ${endY}, 500 ${endY}`}
            fill="none"
            stroke={CHEM_COLORS.catalyst}
            strokeWidth={4}
          />
          <rect x={202} y={n2(peakCatY + 14)} width={156} height={28} rx={14} fill={CHEM_COLORS.catalystSoft} stroke={CHEM_COLORS.catalyst} strokeWidth={1.5} />
          <text x={280} y={n2(peakCatY + 33)} textAnchor="middle" fontSize={14} fontWeight={800} fill={CHEM_COLORS.catalystText}>
            Katalizörlü (Ea₂ ↓)
          </text>
        </g>
      )}
    </svg>
  );
}
