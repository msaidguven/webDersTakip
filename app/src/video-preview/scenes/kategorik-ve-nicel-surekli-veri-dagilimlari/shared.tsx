'use client';

import React from 'react';
import { clamp01, easeOutCubic, findCueTimeSec } from '../../timeline';
import type { PreviewSceneProps, PreviewWordTiming } from '../../types';

/**
 * Canlı Veri Laboratuvarı — Soft Steel Slate (Gündüz / Sınıf Standardı)
 * docs/VIDEO_SYSTEM_RULES.md Bölüm 6 uyumlu:
 * Zemin: #E4ECF7 -> #DCE6F3 -> #D2DFEF + çok soluk kareli doku.
 */
export const LAB = {
  bg: '#E4ECF7',
  bgDeep: '#D2DFEF',
  bgLift: '#ECF2FA',
  panel: '#F8FBFF',
  panelAlt: '#EFF5FD',
  border: '#94A3B8',
  gridMinor: 'rgba(15, 23, 42, 0.05)',
  gridMajor: 'rgba(15, 23, 42, 0.10)',
  text: '#0F172A',
  muted: '#334155',
  dim: '#64748B',
  teal: '#0D9488',
  tealSoft: '#E6F7F5',
  yellow: '#D97706',
  yellowSoft: '#FFFBEB',
  coral: '#DC2626',
  coralSoft: '#FEF2F2',
  white: '#FFFFFF',
} as const;

export const FONT_FAMILY = "var(--font-inter), 'Inter', 'Segoe UI', system-ui, sans-serif";

export const round2 = (n: number) => Math.round(n * 100) / 100;

/** Soft Steel Slate + çok soluk kareli doku SVG arka planı */
export function DataLabBg({
  idPrefix = 'vl',
  children,
  ariaLabel,
  cameraTransform,
}: {
  idPrefix?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  cameraTransform?: string;
}) {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      style={{ fontFamily: FONT_FAMILY, backgroundColor: LAB.bg }}
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E4ECF7" />
          <stop offset="55%" stopColor="#DCE6F3" />
          <stop offset="100%" stopColor="#D2DFEF" />
        </linearGradient>
        <pattern id={`${idPrefix}-gmin`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke={LAB.gridMinor} strokeWidth="1" />
        </pattern>
        <pattern id={`${idPrefix}-gmaj`} width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill={`url(#${idPrefix}-gmin)`} />
          <path d="M 160 0 L 0 0 0 160" fill="none" stroke={LAB.gridMajor} strokeWidth="1.2" />
        </pattern>
        <clipPath id={`${idPrefix}-viewport`}>
          <rect x="0" y="0" width="1280" height="720" />
        </clipPath>
      </defs>

      <rect width="1280" height="720" fill={`url(#${idPrefix}-bg)`} />
      <rect width="1280" height="720" fill={`url(#${idPrefix}-gmaj)`} />

      <g clipPath={`url(#${idPrefix}-viewport)`}>
        <g transform={cameraTransform}>{children}</g>
      </g>
    </svg>
  );
}

/** Sade başlık: paragraf, sayaç veya dolgu etiketi yok */
export function SceneTitle({
  text,
  x = 640,
  y = 92,
  anchor = 'middle',
  size = 42,
  color = LAB.text,
  opacity = 1,
}: {
  text: string;
  x?: number;
  y?: number;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={color}
      fontSize={size}
      fontWeight="700"
      letterSpacing="-0.5"
      opacity={opacity}
    >
      {text}
    </text>
  );
}

/** Kurgu verili grafiklerde küçük "Örnek veri" ibaresi */
export function SampleDataTag({ x = 1140, y = 78 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="-56"
        y="-14"
        width="112"
        height="26"
        rx="13"
        fill={LAB.panel}
        stroke={LAB.border}
        strokeWidth="1.5"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill={LAB.muted}
        fontSize="13"
        fontWeight="600"
        letterSpacing="0.2"
      >
        Örnek veri
      </text>
    </g>
  );
}

export interface PauseWindowState {
  active: boolean;
  done: boolean;
  progress: number;
  remainingSec: number;
}

/**
 * Determines the exact 4-second thinking pause state strictly from sceneTime + wordTimings.
 * Fully deterministic for play / pause / seek forward / seek backward.
 */
export function getPauseWindowState(
  props: PreviewSceneProps,
  afterLastWordOfPrompt: { endWord?: string; nextCue?: string; occurrence?: number; fallbackStartSec?: number; pauseSec?: number }
): PauseWindowState {
  const pauseSec = afterLastWordOfPrompt.pauseSec ?? 4;
  const { sceneTime, wordTimings, durationSec } = props;

  if (afterLastWordOfPrompt.nextCue && wordTimings && wordTimings.length > 0) {
    const nextStart = findCueTimeSec(
      wordTimings,
      afterLastWordOfPrompt.nextCue,
      afterLastWordOfPrompt.occurrence ?? 1
    );
    if (nextStart !== null) {
      const pauseStart = Math.max(0, nextStart - pauseSec);
      if (sceneTime < pauseStart) {
        return { active: false, done: false, progress: 0, remainingSec: pauseSec };
      }
      if (sceneTime >= nextStart) {
        return { active: false, done: true, progress: 1, remainingSec: 0 };
      }
      const p = clamp01((sceneTime - pauseStart) / pauseSec);
      return {
        active: true,
        done: false,
        progress: p,
        remainingSec: Math.max(0, Math.ceil(nextStart - sceneTime)),
      };
    }
  }

  if (wordTimings && wordTimings.length > 0) {
    const lastEnd = wordTimings[wordTimings.length - 1].endSec;
    const pauseStart = Math.max(0, Math.min(durationSec - pauseSec, lastEnd));
    if (sceneTime < pauseStart) {
      return { active: false, done: false, progress: 0, remainingSec: pauseSec };
    }
    const p = clamp01((sceneTime - pauseStart) / pauseSec);
    return {
      active: p < 1,
      done: p >= 1,
      progress: p,
      remainingSec: Math.max(0, Math.ceil(pauseSec * (1 - p))),
    };
  }

  const start = afterLastWordOfPrompt.fallbackStartSec ?? Math.max(0, durationSec - pauseSec);
  if (sceneTime < start) {
    return { active: false, done: false, progress: 0, remainingSec: pauseSec };
  }
  const p = clamp01((sceneTime - start) / pauseSec);
  return {
    active: p < 1,
    done: p >= 1,
    progress: p,
    remainingSec: Math.max(0, Math.ceil(pauseSec * (1 - p))),
  };
}

/** 4 saniyelik sade düşünme bekleme göstergesi (oynat/duraklat/sarma ile tam uyumlu) */
export function ThinkTimer({
  x = 640,
  y = 560,
  state,
  label = 'Düşün',
}: {
  x?: number;
  y?: number;
  state: PauseWindowState;
  label?: string;
}) {
  if (!state.active) return null;
  const width = 260;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-width / 2 - 20}
        y="-24"
        width={width + 40}
        height="48"
        rx="24"
        fill={LAB.panel}
        stroke={LAB.yellow}
        strokeWidth="2.5"
      />
      <circle cx={-width / 2 + 2} cy="0" r="10" fill={LAB.yellowSoft} stroke={LAB.yellow} strokeWidth="2" />
      <text
        x={-width / 2 + 2}
        y="4.5"
        textAnchor="middle"
        fill={LAB.yellow}
        fontSize="12"
        fontWeight="700"
      >
        {state.remainingSec}
      </text>
      <text
        x={-width / 2 + 24}
        y="-4"
        textAnchor="start"
        fill={LAB.text}
        fontSize="14"
        fontWeight="600"
      >
        {label}
      </text>
      <rect x={-width / 2 + 24} y="6" width={width - 28} height="6" rx="3" fill={LAB.border} />
      <rect
        x={-width / 2 + 24}
        y="6"
        width={round2((width - 28) * clamp01(state.progress))}
        height="6"
        rx="3"
        fill={LAB.yellow}
      />
    </g>
  );
}

/** Türkçe ondalık virgül biçimleyici */
export function trNum(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace('.', ',');
}

/** Küçük 2B kamera dönüşüm yardımcısı */
export function cameraAt(cx: number, cy: number, zoom: number): string {
  const z = Math.max(0.5, zoom);
  return `translate(640, 360) scale(${z.toFixed(3)}) translate(${(-cx).toFixed(2)}, ${(-cy).toFixed(2)})`;
}

/** Yumuşak beliren grup opacity + dikey kayma */
export function fadeSlide(t: number, dy = 16): { opacity: number; transform: string } {
  const e = easeOutCubic(clamp01(t));
  return {
    opacity: round2(e),
    transform: `translate(0, ${round2((1 - e) * dy)})`,
  };
}

export type { PreviewWordTiming };
