'use client';

import React from 'react';
import { clamp01, easeInOutCubic, easeOutCubic, lerp } from '../timeline';

export type CinematicCameraPreset =
  | 'zoom-in'
  | 'zoom-out'
  | 'pan-right'
  | 'pan-left'
  | 'pan-up'
  | 'tracking'
  | 'perspective-shift';

export interface CinematicCameraLayerProps {
  /** 0..1 deterministic progress (typically cueProgress or scene progress) */
  progress: number;
  /** High-level cinematic camera behavior preset */
  preset?: CinematicCameraPreset;
  /** Custom zoom start/end override */
  zoomFrom?: number;
  zoomTo?: number;
  /** Custom pixel pan start/end override in 1280x720 stage coordinates */
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  /** Optional subtle 3D perspective tilt (degrees) */
  tiltXDeg?: number;
  tiltYDeg?: number;
  /** Transform origin percentage (default 50% 50%) */
  originXPercent?: number;
  originYPercent?: number;
  /** Clamps translation so zoomed frames stay cleanly inside the 1280x720 viewport */
  clampToBounds?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const PRESET_DEFAULTS: Record<
  CinematicCameraPreset,
  {
    zoomFrom: number;
    zoomTo: number;
    panXFrom: number;
    panXTo: number;
    panYFrom: number;
    panYTo: number;
    tiltXDeg: number;
    tiltYDeg: number;
  }
> = {
  'zoom-in': { zoomFrom: 1.0, zoomTo: 1.07, panXFrom: 0, panXTo: 0, panYFrom: 0, panYTo: -8, tiltXDeg: 0, tiltYDeg: 0 },
  'zoom-out': { zoomFrom: 1.08, zoomTo: 1.0, panXFrom: 0, panXTo: 0, panYFrom: -6, panYTo: 0, tiltXDeg: 0, tiltYDeg: 0 },
  'pan-right': { zoomFrom: 1.04, zoomTo: 1.04, panXFrom: 20, panXTo: -20, panYFrom: 0, panYTo: 0, tiltXDeg: 0, tiltYDeg: 0 },
  'pan-left': { zoomFrom: 1.04, zoomTo: 1.04, panXFrom: -20, panXTo: 20, panYFrom: 0, panYTo: 0, tiltXDeg: 0, tiltYDeg: 0 },
  'pan-up': { zoomFrom: 1.04, zoomTo: 1.04, panXFrom: 0, panXTo: 0, panYFrom: 14, panYTo: -14, tiltXDeg: 0, tiltYDeg: 0 },
  tracking: { zoomFrom: 1.02, zoomTo: 1.06, panXFrom: 24, panXTo: -24, panYFrom: 6, panYTo: -6, tiltXDeg: 0, tiltYDeg: 0 },
  'perspective-shift': { zoomFrom: 1.0, zoomTo: 1.05, panXFrom: -10, panXTo: 10, panYFrom: 0, panYTo: -4, tiltXDeg: 1.6, tiltYDeg: -2.2 },
};

/**
 * Deterministic cinematic camera layer for 1280x720 /video-onizleme scenes.
 * Supports zoom-in, zoom-out, pan, tracking and subtle perspective shifts
 * anchored to cueProgress or scene progress without breaking t=0 clarity.
 */
export function CinematicCameraLayer({
  progress,
  preset = 'zoom-in',
  zoomFrom,
  zoomTo,
  panXFrom,
  panXTo,
  panYFrom,
  panYTo,
  tiltXDeg,
  tiltYDeg,
  originXPercent = 50,
  originYPercent = 50,
  clampToBounds = true,
  className = 'absolute inset-0',
  style,
  children,
}: CinematicCameraLayerProps) {
  const base = PRESET_DEFAULTS[preset];
  const eased = easeInOutCubic(clamp01(progress));

  const zoom = lerp(zoomFrom ?? base.zoomFrom, zoomTo ?? base.zoomTo, eased);
  let x = lerp(panXFrom ?? base.panXFrom, panXTo ?? base.panXTo, eased);
  let y = lerp(panYFrom ?? base.panYFrom, panYTo ?? base.panYTo, eased);

  if (clampToBounds && zoom >= 1) {
    const maxX = 640 * (zoom - 1);
    const maxY = 360 * (zoom - 1);
    x = Math.max(-maxX, Math.min(maxX, x));
    y = Math.max(-maxY, Math.min(maxY, y));
  }

  const rx = lerp(0, tiltXDeg ?? base.tiltXDeg, eased);
  const ry = lerp(0, tiltYDeg ?? base.tiltYDeg, eased);
  const hasTilt = Math.abs(rx) > 0.01 || Math.abs(ry) > 0.01;

  return (
    <div
      className={className}
      style={{
        perspective: hasTilt ? 1400 : undefined,
        ...style,
      }}
    >
      <div
        className="w-full h-full"
        style={{
          transformOrigin: `${originXPercent}% ${originYPercent}%`,
          transform: hasTilt
            ? `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${zoom.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
            : `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${zoom.toFixed(4)})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export interface ParallaxDepthLayerProps {
  /** 0..1 deterministic progress */
  progress: number;
  /** Depth multiplier: negative for background, 0 for focal plane, positive for foreground */
  depth: number;
  /** Max horizontal travel in pixels at depth=1 (default 24px) */
  travelX?: number;
  /** Max vertical travel in pixels at depth=1 (default 10px) */
  travelY?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Adds subtle deterministic parallax depth between background, focal, and foreground layers.
 */
export function ParallaxDepthLayer({
  progress,
  depth,
  travelX = 24,
  travelY = 10,
  className = '',
  style,
  children,
}: ParallaxDepthLayerProps) {
  const eased = easeInOutCubic(clamp01(progress));
  const centered = eased - 0.5;
  const dx = centered * travelX * depth;
  const dy = centered * travelY * depth;

  return (
    <div
      className={className}
      style={{
        transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`,
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export type SceneRevealMode = 'wipe-right' | 'wipe-up' | 'iris' | 'split-curtain';

export interface SceneRevealMaskProps {
  /** 0..1 deterministic reveal progress (use cueProgress to sync with narration) */
  progress: number;
  mode?: SceneRevealMode;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Deterministic masked reveal (scene reveal) for introducing environments, diagrams, or comparisons
 * with cinematic wipe, iris, or split-curtain transitions.
 */
export function SceneRevealMask({
  progress,
  mode = 'wipe-right',
  className = '',
  style,
  children,
}: SceneRevealMaskProps) {
  const t = easeOutCubic(clamp01(progress));
  let clipPath: string | undefined;

  if (t < 0.999) {
    if (mode === 'wipe-right') {
      clipPath = `inset(0 ${((1 - t) * 100).toFixed(2)}% 0 0)`;
    } else if (mode === 'wipe-up') {
      clipPath = `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0)`;
    } else if (mode === 'iris') {
      clipPath = `circle(${(t * 100).toFixed(2)}% at 50% 50%)`;
    } else if (mode === 'split-curtain') {
      const side = ((1 - t) * 50).toFixed(2);
      clipPath = `inset(0 ${side}% 0 ${side}%)`;
    }
  }

  return (
    <div
      className={className}
      style={{
        clipPath,
        opacity: t <= 0.01 ? 0 : 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
