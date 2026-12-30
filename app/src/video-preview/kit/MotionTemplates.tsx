'use client';

import React from 'react';
import { clamp01, findCueTimeSec, lerp } from '../timeline';
import type { PreviewWordTiming } from '../types';

/** Rounds numbers to 2 decimals for deterministic SSR/CSR hydration parity. */
export function round2(n: number): string {
  return n.toFixed(2);
}

/**
 * Deterministic audio-synced cue clock for /video-onizleme scenes.
 * Anchors all animations to `sceneTime` + `wordTimings` (or fallback ratios)
 * so pause, seek, and playback speed changes stay 100% in sync.
 */
export function createAudioCueClock(props: {
  sceneTime: number;
  durationSec: number;
  wordTimings?: PreviewWordTiming[];
}) {
  const dur = Math.max(0.1, props.durationSec);

  /** Returns the start time (sec) of a spoken phrase, or fallbackRatio * durationSec. */
  const cueTime = (phrase: string, fallbackRatio: number, occurrence = 1, leadSec = 0.1): number => {
    const found = findCueTimeSec(props.wordTimings, phrase, occurrence);
    return found !== null ? Math.max(0, found - leadSec) : fallbackRatio * dur;
  };

  /** Returns normalized 0..1 progress starting at `startSec` over `lenSec`. */
  const windowProgress = (startSec: number, lenSec: number): number =>
    clamp01((props.sceneTime - startSec) / Math.max(0.25, lenSec));

  /** Returns curved pointer coordinates (rounded to 2 decimals) between two points. */
  const pointerArc = (
    from: { x: number; y: number },
    to: { x: number; y: number },
    t: number,
    arcHeightPx = 32
  ): { x: number; y: number } => {
    const clamped = clamp01(t);
    const arc = Number((Math.sin(clamped * Math.PI) * arcHeightPx).toFixed(2));
    return {
      x: Number(lerp(from.x, to.x, clamped).toFixed(2)),
      y: Number((lerp(from.y, to.y, clamped) - arc).toFixed(2)),
    };
  };

  return { cueTime, windowProgress, pointerArc };
}

/**
 * Deterministic audio-synced typewriter text with optional active caret.
 */
export function TypewriterText({
  text,
  progress,
  minChars = 8,
  caretClassName = 'inline-block w-[2px] h-[16px] bg-amber-600 ml-0.5 align-middle',
}: {
  text: string;
  progress: number;
  minChars?: number;
  caretClassName?: string;
}) {
  const clamped = clamp01(progress);
  const startLen = Math.min(text.length, Math.max(0, minChars));
  const len = Math.round(lerp(startLen, text.length, clamped));
  return (
    <>
      {text.slice(0, len)}
      {clamped < 0.98 && <span className={caretClassName} />}
    </>
  );
}

/**
 * Deterministic scanline + clipPath reveal container.
 * Renders a crisp t=0 placeholder slot (never a faded empty box) until `progress > 0.02`.
 */
export function ScanRevealBox({
  progress,
  placeholder,
  scanColor = '#7C3AED',
  className = 'relative flex-1 min-h-0 rounded-xl border border-dashed border-violet-300 overflow-hidden bg-violet-50/40',
  children,
}: {
  progress: number;
  placeholder?: React.ReactNode;
  scanColor?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const clamped = clamp01(progress);
  const isBuilding = clamped > 0.02 && clamped < 0.98;
  const revealPct = Math.round(clamped * 100);

  return (
    <div className={className}>
      {clamped <= 0.02 && placeholder}
      <div
        className="w-full h-full"
        style={{
          clipPath: `inset(${100 - revealPct}% 0 0 0)`,
        }}
      >
        {children}
      </div>
      {isBuilding && (
        <div
          className="absolute left-0 right-0 h-[3px]"
          style={{
            top: `${100 - revealPct}%`,
            backgroundColor: scanColor,
            boxShadow: `0 0 10px ${scanColor}`,
          }}
        />
      )}
    </div>
  );
}

/**
 * Deterministic SVG flow connector line with dashed track, animated progress stroke,
 * and traveling pulse dot. Safe for SSR hydration.
 */
export function AnimatedFlowLine({
  x1,
  y1,
  x2,
  y2,
  progress,
  color = '#0284C7',
  trackColor = '#CBD5E1',
  keepDotAtEnd = false,
  strokeWidth,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color?: string;
  trackColor?: string;
  keepDotAtEnd?: boolean;
  strokeWidth?: number;
}) {
  const t = clamp01(progress);
  const curX = round2(lerp(x1, x2, t));
  const curY = round2(lerp(y1, y2, t));
  const showDot = keepDotAtEnd ? t > 0.05 : t > 0.04 && t < 0.98;
  const trackWidth = strokeWidth ?? 4;
  const activeWidth = strokeWidth ?? 4.5;

  return (
    <>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={trackColor}
        strokeWidth={trackWidth}
        strokeDasharray="6 6"
      />
      <line
        x1={x1}
        y1={y1}
        x2={curX}
        y2={curY}
        stroke={color}
        strokeWidth={activeWidth}
        strokeLinecap="round"
      />
      <circle
        cx={curX}
        cy={curY}
        r="6"
        fill={color}
        opacity={showDot ? 1 : 0}
      />
    </>
  );
}
