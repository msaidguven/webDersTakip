'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React, { useEffect, useRef, useState } from 'react';
import { projectLonLat } from '../../../studio/data/eurasiaGeoData';

export type VideoSubjectTheme = 'fen' | 'sosyal' | 'bilisim' | 'matematik';

interface ThemeTokens {
  bg: string;
  accent: string;
  accentSoft: string;
  border: string;
  frameAccent: string;
  eyebrowColor: string;
  pattern: 'lab-grid' | 'atlas-frame' | 'dot-grid' | 'coord-grid';
}

export const VIDEO_SUBJECT_THEMES: Record<VideoSubjectTheme, ThemeTokens> = {
  fen: {
    bg: 'linear-gradient(135deg, #EBF3FA 0%, #E2ECF7 55%, #D9E6F3 100%)',
    accent: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.10)',
    border: '#9FB8D6',
    frameAccent: '#0D9488',
    eyebrowColor: '#0F766E',
    pattern: 'lab-grid',
  },
  sosyal: {
    bg: 'linear-gradient(135deg, #F8F5EE 0%, #F2EFE7 58%, #EAE6DC 100%)',
    accent: '#0F766E',
    accentSoft: 'rgba(180, 83, 9, 0.08)',
    border: '#D6CCB8',
    frameAccent: '#B45309',
    eyebrowColor: '#0F766E',
    pattern: 'atlas-frame',
  },
  bilisim: {
    bg: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
    accent: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.09)',
    border: '#CBD5E1',
    frameAccent: '#0284C7',
    eyebrowColor: '#0369A1',
    pattern: 'dot-grid',
  },
  matematik: {
    bg: 'linear-gradient(135deg, #F5F7FB 0%, #EEF2F9 60%, #E6ECF7 100%)',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.09)',
    border: '#C7D4EA',
    frameAccent: '#2563EB',
    eyebrowColor: '#1D4ED8',
    pattern: 'coord-grid',
  },
};

/**
 * Shared 1280x720 responsive HTML/CSS stage with 4 subject-themed studio frames.
 * Keeps the inner canvas clean and breathable while reserving y >= 635 for subtitles.
 */
export function VideoStageFrame({
  theme,
  ariaLabel,
  eyebrow,
  title,
  rightTag,
  caption,
  thumbnail = false,
  showFrame = true,
  children,
}: {
  theme: VideoSubjectTheme;
  ariaLabel: string;
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  showFrame?: boolean;
  children: React.ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const tokens = VIDEO_SUBJECT_THEMES[theme];

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={ariaLabel}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ background: tokens.bg }}
    >
      <div
        className="text-slate-900"
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle subject-specific backdrop texture */}
        {tokens.pattern === 'dot-grid' && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              opacity: 0.28,
            }}
          />
        )}
        {(tokens.pattern === 'lab-grid' || tokens.pattern === 'coord-grid') && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, ${tokens.border} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.border} 1px, transparent 1px)`,
              backgroundSize: tokens.pattern === 'coord-grid' ? '40px 40px' : '80px 80px',
              opacity: tokens.pattern === 'coord-grid' ? 0.22 : 0.28,
            }}
          />
        )}
        {tokens.pattern === 'atlas-frame' && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 86% 14%, rgba(15,118,110,0.08), transparent 46%), radial-gradient(circle at 14% 86%, rgba(180,83,9,0.07), transparent 46%)',
            }}
          />
        )}

        {/* Subject-themed outer architectural frame & subtle corner brackets */}
        {showFrame && (
          <div
            className="absolute inset-[20px] rounded-[20px] pointer-events-none"
            style={{
              border: `1.5px solid ${tokens.border}`,
              boxShadow:
                theme === 'sosyal'
                  ? `inset 0 0 0 5px rgba(255,255,255,0.45), inset 0 0 0 6px ${tokens.border}`
                  : 'inset 0 1px 0 rgba(255,255,255,0.7)',
            }}
          >
            {/* 4 crisp corner accents */}
            <span
              className="absolute -top-[1.5px] -left-[1.5px] w-7 h-7 rounded-tl-[20px]"
              style={{ borderTop: `3px solid ${tokens.frameAccent}`, borderLeft: `3px solid ${tokens.frameAccent}` }}
            />
            <span
              className="absolute -top-[1.5px] -right-[1.5px] w-7 h-7 rounded-tr-[20px]"
              style={{ borderTop: `3px solid ${tokens.frameAccent}`, borderRight: `3px solid ${tokens.frameAccent}` }}
            />
            <span
              className="absolute -bottom-[1.5px] -left-[1.5px] w-7 h-7 rounded-bl-[20px]"
              style={{ borderBottom: `3px solid ${tokens.frameAccent}`, borderLeft: `3px solid ${tokens.frameAccent}` }}
            />
            <span
              className="absolute -bottom-[1.5px] -right-[1.5px] w-7 h-7 rounded-br-[20px]"
              style={{ borderBottom: `3px solid ${tokens.frameAccent}`, borderRight: `3px solid ${tokens.frameAccent}` }}
            />
          </div>
        )}

        {/* Optional clean header inside safe zone y: 34..118 */}
        {!thumbnail && title && (() => {
          const titleFontSize =
            title.length > 56 ? 28 : title.length > 44 ? 32 : title.length > 35 ? 36 : 42;
          return (
            <div className="absolute top-[34px] left-[56px] right-[56px] z-20 flex items-end justify-between gap-4 pointer-events-none max-h-[92px] overflow-hidden">
              <div className="min-w-0 flex-1">
                {eyebrow && (
                  <div
                    className="text-[16px] font-extrabold uppercase tracking-[0.14em] truncate"
                    style={{ color: tokens.eyebrowColor }}
                  >
                    {eyebrow}
                  </div>
                )}
                <h2
                  className="font-black text-slate-900 tracking-tight leading-[1.12] mt-0.5 line-clamp-2 break-words"
                  style={{ fontSize: `${titleFontSize}px` }}
                >
                  {title}
                </h2>
              </div>
              {rightTag && (
                <div className="px-4 py-1.5 rounded-full bg-white/90 border border-slate-200/90 text-[18px] font-bold text-slate-600 shadow-sm shrink-0">
                  {rightTag}
                </div>
              )}
            </div>
          );
        })()}

        {/* Breathable Main Stage Content */}
        {children}

        {/* Optional safe caption strictly above y >= 635 subtitle zone */}
        {!thumbnail && caption && (() => {
          const captionFontSize =
            caption.length > 96 ? 15 : caption.length > 78 ? 16 : caption.length > 58 ? 18 : 21;
          return (
            <div
              data-stage-caption="true"
              className="absolute left-1/2 -translate-x-1/2 top-[586px] z-20 max-w-[1160px] max-h-[44px] px-7 py-1 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm font-bold text-slate-700 leading-snug text-center line-clamp-2 break-words overflow-hidden"
              style={{ fontSize: `${captionFontSize}px` }}
            >
              {caption}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

/** Projects (lon, lat) into the 1280x720 stage using Natural Earth 50m Mercator bounds. */
export function geoToStage1280(lon: number, lat: number): [number, number] {
  const [x1920, y1080] = projectLonLat(lon, lat);
  return [Math.round(((x1920 / 1920) * 1280) * 100) / 100, Math.round(((y1080 / 1080) * 720) * 100) / 100];
}

/** Computes clamped (cx, cy) in 1280x720 image space so eurasia-physical.jpg always fills 100% of the frame. */
export function getClampedMapCenter(
  centerLon: number,
  centerLat: number,
  zoom: number
): [number, number] {
  const z = Math.max(1, zoom);
  const [rawX, rawY] = geoToStage1280(centerLon, centerLat);
  const halfW = 640 / z;
  const halfH = 360 / z;
  const cx = Math.max(halfW, Math.min(1280 - halfW, rawX));
  const cy = Math.max(halfH, Math.min(720 - halfH, rawY));
  return [cx, cy];
}

/** Projects (lon, lat) into 1280x720 centered on clamped (centerLon, centerLat) at given zoom. */
export function projectCenteredMap(
  lon: number,
  lat: number,
  centerLon: number,
  centerLat: number,
  zoom: number
): [number, number] {
  const [x, y] = geoToStage1280(lon, lat);
  const [cx, cy] = getClampedMapCenter(centerLon, centerLat, zoom);
  return [640 + (x - cx) * zoom, 360 + (y - cy) * zoom];
}

/**
 * Centered & edge-clamped Natural Earth map: pans (centerLon, centerLat) to (640, 360)
 * and clamps viewport bounds so western/edge regions (e.g. Anatolia) never leave empty strips.
 */
export function CenteredAtlasMap({
  centerLon = 35.2,
  centerLat = 39.1,
  zoom = 4.4,
  children,
}: {
  centerLon?: number;
  centerLat?: number;
  zoom?: number;
  children?: React.ReactNode;
}) {
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const [cx, cy] = getClampedMapCenter(centerLon, centerLat, zoom);
  return (
    <svg
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="1280" height="720" fill="#D3E5F2" />
      <g transform={`translate(640, 360) scale(${r2(zoom)}) translate(${r2(-cx)}, ${r2(-cy)})`}>
        <image
          href={videoAssetUrl('maps/eurasia-physical.jpg')}
          x="0"
          y="0"
          width="1280"
          height="720"
          preserveAspectRatio="none"
        />
      </g>
      {children}
    </svg>
  );
}

/**
 * Reusable Natural Earth 50m Eurasia topographic vector map (0 quota, accurate coastlines).
 * Drop into any History, Social Studies, or Geography scene with camera zoom/pan.
 */
export function EurasiaAtlasMap({
  cameraScale = 1,
  cameraOriginX = 640,
  cameraOriginY = 360,
  children,
}: {
  cameraScale?: number;
  cameraOriginX?: number;
  cameraOriginY?: number;
  children?: React.ReactNode;
}) {
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return (
    <svg
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="1280" height="720" fill="#D3E5F2" />
      <g
        transform={`translate(${r2(cameraOriginX)}, ${r2(cameraOriginY)}) scale(${r2(cameraScale)}) translate(${r2(-cameraOriginX)}, ${r2(-cameraOriginY)})`}
      >
        <image
          href={videoAssetUrl('maps/eurasia-physical.jpg')}
          x="0"
          y="0"
          width="1280"
          height="720"
          preserveAspectRatio="none"
        />
        {children}
      </g>
    </svg>
  );
}

/** Crisp animated desktop pointer cursor for live interface simulations. */
export function StagePointerCursor({
  x,
  y,
  clicking = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  clicking?: boolean;
  opacity?: number;
}) {
  if (opacity <= 0.01) return null;
  return (
    <div
      className="absolute pointer-events-none z-30"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${clicking ? 0.9 : 1})`,
        opacity,
      }}
    >
      {clicking && (
        <div
          className="absolute -left-3.5 -top-3.5 w-8 h-8 rounded-full border-2 border-sky-500/80"
          style={{ boxShadow: '0 0 0 6px rgba(14,165,233,0.18)' }}
        />
      )}
      <svg width="28" height="32" viewBox="0 0 28 32" fill="none" style={{ filter: 'drop-shadow(0 4px 8px rgba(15,23,42,0.28))' }}>
        <path
          d="M4 3L23 16.2L14.5 18.2L18.8 27.6L14.8 29.5L10.4 20.1L4 25.5V3Z"
          fill="#0F172A"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
