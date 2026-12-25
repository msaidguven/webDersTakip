'use client';

import React, { useEffect, useRef, useState } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01 } from '../../timeline';

export const V5_COLORS = {
  bgStart: '#F4F6FA',
  bgEnd: '#EDF1F7',
  surface: '#FFFFFF',
  surfaceSoft: '#F1F5F9',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  text: '#0F172A',
  muted: '#475569',
  accent: '#0284C7',
  accentDark: '#0369A1',
  accentSoft: '#E0F2FE',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
  dark: '#0F172A',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic subtle SFX hook for key cue moments during playback. */
export function useV5Sfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.24,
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
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Clean modern light background (#F4F6FA -> #EDF1F7) with ultra-subtle dot grid. */
export function V5StageBg({ idPrefix = 'v5', accent = V5_COLORS.accent }: { idPrefix?: string; accent?: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={V5_COLORS.bgStart} />
          <stop offset="100%" stopColor={V5_COLORS.bgEnd} />
        </linearGradient>
        <radialGradient id={`${idPrefix}-glow`} cx="88%" cy="10%" r="48%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.06" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${idPrefix}-dots`} width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#CBD5E1" opacity="0.45" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#${idPrefix}-bg)`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#${idPrefix}-dots)`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#${idPrefix}-glow)`} />
    </g>
  );
}

/** Safe header band sitting at y: 55..115 inside 1280x720. */
export function V5Header({
  title,
  subtitle,
  thumbnail,
  accent = V5_COLORS.accent,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g textAnchor="middle">
      <text x="640" y="76" fill={V5_COLORS.text} fontSize="38" fontWeight="800" letterSpacing="-0.5">
        {title}
      </text>
      {subtitle && (
        <text x="640" y="106" fill={accent} fontSize="19" fontWeight="600">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** Original unbranded presentation editor chrome shell. */
export function EditorShell({
  x = 120,
  y = 136,
  w = 1040,
  h = 372,
  title = 'Cevre_Bilinci_Sunumu',
  activeMenu,
  children,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  title?: string;
  activeMenu?: string;
  children?: React.ReactNode;
}) {
  const menus = ['Dosya', 'Ekle', 'Tasarım', 'Geçişler', 'Animasyon'];
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="16"
        fill={V5_COLORS.surface}
        stroke={V5_COLORS.border}
        strokeWidth="2"
      />
      {/* Window Top Bar */}
      <rect x={x} y={y} width={w} height="44" rx="16" fill="#F8FAFC" />
      <rect x={x} y={y + 28} width={w} height="16" fill="#F8FAFC" />
      <line x1={x} y1={y + 44} x2={x + w} y2={y + 44} stroke={V5_COLORS.border} strokeWidth="1.5" />
      <circle cx={x + 24} cy={y + 22} r="5.5" fill="#CBD5E1" />
      <circle cx={x + 42} cy={y + 22} r="5.5" fill="#CBD5E1" />
      <circle cx={x + 60} cy={y + 22} r="5.5" fill="#CBD5E1" />
      <text x={x + 88} y={y + 27} fill={V5_COLORS.muted} fontSize="14" fontWeight="700">
        {title}
      </text>
      {/* Menu Strip */}
      <g transform={`translate(${x + 340}, ${y + 27})`}>
        {menus.map((m, i) => {
          const isAct = activeMenu === m;
          const mx = i * 96;
          return (
            <g key={m}>
              {isAct && (
                <rect
                  x={mx - 12}
                  y={-17}
                  width="82"
                  height="26"
                  rx="7"
                  fill={V5_COLORS.accentSoft}
                  stroke={V5_COLORS.accent}
                  strokeWidth="1.2"
                />
              )}
              <text
                x={mx + 29}
                y="0"
                textAnchor="middle"
                fill={isAct ? V5_COLORS.accentDark : V5_COLORS.muted}
                fontSize="14"
                fontWeight={isAct ? '800' : '600'}
              >
                {m}
              </text>
            </g>
          );
        })}
      </g>
      {children}
    </g>
  );
}

/** Crisp geometric pine/leaf illustration (zero emojis, zero characters). */
export function EcoGraphic({
  cx,
  cy,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
  blur = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  blur?: boolean;
}) {
  const sx = scale * scaleX;
  const sy = scale * scaleY;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${r2(sx)}, ${r2(sy)})`} opacity={blur ? 0.65 : 1}>
      <rect x="-78" y="-52" width="156" height="104" rx="10" fill="#E0F2FE" />
      <circle cx="42" cy="-24" r="14" fill="#FDE68A" />
      <path d="M-78,34 Q-32,8 12,26 T78,18 L78,52 L-78,52 Z" fill="#A7F3D0" />
      <path d="M-78,42 Q-20,24 32,38 T78,34 L78,52 L-78,52 Z" fill="#059669" opacity="0.85" />
      <rect x="-12" y="10" width="8" height="28" rx="3" fill="#78350F" />
      <circle cx="-8" cy="-4" r="22" fill="#10B981" />
      <circle cx="6" cy="4" r="15" fill="#059669" />
      <circle cx="-22" cy="4" r="13" fill="#34D399" />
    </g>
  );
}

/**
 * Centered thinking countdown timer (height 48px, centered at `y`).
 * Always place at least 48px below any centered caption text, and keep y <= 605.
 */
export function ThinkTimer({
  y,
  label = 'Düşün',
  value,
  progress,
}: {
  y: number;
  label?: string;
  value: number | string;
  progress: number;
}) {
  const p = clamp01(progress);
  const w = 220;
  const h = 48;
  return (
    <g transform={`translate(640, ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="24" fill={V5_COLORS.dark} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={36} height={36} rx="18" fill={V5_COLORS.warning} />
      <text x={-w / 2 + 24} y="6" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">
        {value}
      </text>
      <text x="-38" y="6" fill="#FFFFFF" fontSize="17" fontWeight="700">
        {label}
      </text>
      <rect x="34" y="-4" width="60" height="8" rx="4" fill="#334155" />
      <rect x="34" y="-4" width={Math.max(4, Math.round(60 * (1 - p)))} height="8" rx="4" fill={V5_COLORS.warning} />
    </g>
  );
}

/** Clean bottom caption bar resting safely at y: 528 (well above y>=635 subtitle zone). */
export function CaptionLine({ text, y = 528, color = V5_COLORS.muted }: { text: string; y?: number; color?: string }) {
  return (
    <text x="640" y={y} textAnchor="middle" fill={color} fontSize="21" fontWeight="600">
      {text}
    </text>
  );
}

/**
 * Responsive 1280x720 HTML/CSS cinema stage that scales proportionally
 * inside any 16:9 container (thumbnails, mobile, 1280x720, 1920x1080).
 */
export function Stage1280({
  children,
  ariaLabel,
  className = '',
}: {
  children: React.ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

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
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: 'linear-gradient(135deg, #F4F6FA 0%, #EDF1F7 60%, #E5ECF6 100%)',
      }}
    >
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ultra-subtle architectural dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            opacity: 0.28,
          }}
        />
        {/* Soft editorial ambient glow */}
        <div
          className="absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(2,132,199,0.10) 0%, rgba(2,132,199,0) 70%)',
          }}
        />
        {children}
      </div>
    </div>
  );
}

/** Realistic animated desktop cursor with optional click pulse ring. */
export function AnimatedCursor({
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
          style={{
            boxShadow: '0 0 0 6px rgba(14,165,233,0.18)',
          }}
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
