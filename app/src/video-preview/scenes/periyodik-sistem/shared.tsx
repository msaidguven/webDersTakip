'use client';

import React, { useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { videoAssetUrl } from '../../videoAssetUrl';

export const ASSET_BASE = videoAssetUrl('periyodik-sistem');

export const PS_COLORS = {
  text: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  // Kategori renk standardı
  metal: '#0284C7',
  metalSoft: '#E0F2FE',
  metalBorder: '#7DD3FC',
  metalText: '#0369A1',

  ametal: '#EA580C',
  ametalSoft: '#FFEDD5',
  ametalBorder: '#FDBA74',
  ametalText: '#9A3412',

  yarimetal: '#7C3AED',
  yarimetalSoft: '#F3E8FF',
  yarimetalBorder: '#C4B5FD',
  yarimetalText: '#5B21B6',

  soygaz: '#059669',
  soygazSoft: '#DCFCE7',
  soygazBorder: '#86EFAC',
  soygazText: '#047857',

  atomNo: '#1E3A8A',
  accent: '#0D9488',
  accentSoft: '#CCFBF1',
  accentText: '#0F766E',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export type PsSfxKind =
  | ShortEventSfxKind
  | 'whoosh'
  | 'soft-pop'
  | 'soft-alert'
  | 'correct'
  | 'wrong';

export function usePsSfx(
  active: boolean,
  isPlaying: boolean,
  kind: PsSfxKind,
  volume = 0.18,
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

export function PsStage({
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
  const secs = Math.max(0, Math.round(remainingSec));
  return (
    <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-sm">
      <Clock className="w-5 h-5 text-amber-700" />
      <span className="text-[17px] font-bold">{label}</span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-600 text-white text-[17px] font-black">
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
  headerTag,
  fit = 'contain',
  className = '',
  imgClassName = '',
  imgStyle,
  children,
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  headerTag?: string;
  fit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col ${className}`}
    >
      {headerTag && (
        <div className="shrink-0 px-3.5 py-1.5 bg-slate-50 border-b border-slate-200 text-[14px] font-bold text-slate-700 truncate">
          {headerTag}
        </div>
      )}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-slate-50 flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${imgClassName}`}
          style={imgStyle}
        />
        {children}
      </div>
      {(label || sublabel) && (
        <div className="shrink-0 px-3.5 py-2 bg-white border-t border-slate-200">
          {label && (
            <div className="text-[17px] font-extrabold text-slate-900 leading-tight truncate">
              {label}
            </div>
          )}
          {sublabel && (
            <div className="text-[14px] font-semibold text-slate-600 mt-0.5 truncate">
              {sublabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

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
      className={`transition-all duration-500 ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(10px)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}
