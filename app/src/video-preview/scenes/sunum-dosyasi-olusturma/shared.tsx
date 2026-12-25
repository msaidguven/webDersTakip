'use client';

import React, { useEffect, useRef } from 'react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic } from '../../timeline';

/**
 * Soft Steel Slate (Gündüz/Sınıf Ekranı Dostu) Renk Paleti
 */
export const SD_COLORS = {
  bgStart: '#E4ECF7',
  bgMid: '#DCE6F3',
  bgEnd: '#D2DFEF',
  panel: '#F8FBFF',
  panelAlt: '#EEF4FC',
  border: '#9BB4D4',
  borderStrong: '#6B89AE',
  text: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#475569',
  white: '#FFFFFF',
  blue: '#2563EB',
  blueDark: '#1E40AF',
  blueSoft: '#EFF6FF',
  sky: '#0284C7',
  skySoft: '#F0F9FF',
  teal: '#0D9488',
  tealDark: '#0F766E',
  tealSoft: '#ECFDF5',
  green: '#059669',
  greenSoft: '#ECFDF5',
  amber: '#D97706',
  amberSoft: '#FFFBEB',
  orange: '#EA580C',
  orangeSoft: '#FFF7ED',
  red: '#DC2626',
  redSoft: '#FEF2F2',
  purple: '#7C3AED',
  purpleSoft: '#F5F3FF',
} as const;

/** Plays a subtle SFX once when `active` flips true while `isPlaying` is true. */
export function useCueSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.28,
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

export function SlideStageBg({ accent = SD_COLORS.sky }: { accent?: string }) {
  const id = accent.replace('#', '');
  return (
    <g>
      <defs>
        <linearGradient id={`sd-bg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={SD_COLORS.bgStart} />
          <stop offset="55%" stopColor={SD_COLORS.bgMid} />
          <stop offset="100%" stopColor={SD_COLORS.bgEnd} />
        </linearGradient>
        <radialGradient id={`sd-glow-${id}`} cx="86%" cy="14%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.11" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`sd-glow2-${id}`} cx="10%" cy="88%" r="45%">
          <stop offset="0%" stopColor={SD_COLORS.teal} stopOpacity="0.09" />
          <stop offset="100%" stopColor={SD_COLORS.teal} stopOpacity="0" />
        </radialGradient>
        <filter id={`sd-shadow-${id}`} x="-10%" y="-12%" width="120%" height="132%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#1E293B" floodOpacity="0.1" />
        </filter>
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-glow-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-glow2-${id})`} />
      <g opacity="0.18">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`vx-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke="#94B0D4" strokeWidth="1" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`hy-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke="#94B0D4" strokeWidth="1" />
        ))}
      </g>
    </g>
  );
}

export function SlideHeader({
  title,
  subtitle,
  thumbnail,
  accent = SD_COLORS.sky,
}: {
  title: string;
  subtitle?: string;
  thumbnail?: boolean;
  accent?: string;
}) {
  if (thumbnail) return null;
  return (
    <g transform="translate(640, 62)" textAnchor="middle">
      <text y="0" fill={SD_COLORS.text} fontSize="34" fontWeight="800">
        {title}
      </text>
      {subtitle && (
        <text y="28" fill={accent} fontSize="18" fontWeight="700">
          {subtitle}
        </text>
      )}
    </g>
  );
}

/** Altyazı şeridinin üstünde (y=588) duran kısa özet hapı — y>=635 güvenlik bölgesine girmez */
export function KeyBadge({
  text,
  accent = SD_COLORS.sky,
  y = 588,
  appear = 1,
}: {
  text: string;
  accent?: string;
  y?: number;
  appear?: number;
}) {
  const t = easeOutCubic(clamp01(appear));
  if (t <= 0.02) return null;
  const w = Math.min(1040, Math.max(300, text.length * 10.6 + 68));
  return (
    <g transform={`translate(640, ${y})`} opacity={t}>
      <rect
        x={-w / 2}
        y="-22"
        width={w}
        height="44"
        rx="22"
        fill={SD_COLORS.panel}
        stroke={accent}
        strokeWidth="2.5"
      />
      <text x="0" y="7" textAnchor="middle" fill={SD_COLORS.text} fontSize="18" fontWeight="800">
        {text}
      </text>
    </g>
  );
}

/** Markasız özgün sunum stüdyosu penceresi */
export function AppWindow({
  x,
  y,
  w,
  h,
  title = 'Sunum Stüdyosu — cevremizi-koruyalim',
  activeMenu,
  menus = ['Dosya', 'Giriş', 'Ekle', 'Tasarım', 'Geçiş', 'Animasyon'],
  accent = SD_COLORS.sky,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  activeMenu?: string;
  menus?: string[];
  accent?: string;
  children?: React.ReactNode;
}) {
  const maxMenuSlots = Math.max(1, Math.floor((w - 30) / 80));
  const visibleMenus = menus.slice(0, maxMenuSlots);
  const shadowId = `sd-shadow-${accent.replace('#', '')}`;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="0"
        y="0"
        width={w}
        height={h}
        rx="18"
        fill={SD_COLORS.panel}
        stroke={SD_COLORS.borderStrong}
        strokeWidth="2.5"
        filter={`url(#${shadowId})`}
      />
      {/* Title bar */}
      <rect x="0" y="0" width={w} height="38" rx="18" fill="#CBD9EC" />
      <rect x="0" y="20" width={w} height="18" fill="#CBD9EC" />
      <circle cx="22" cy="19" r="5.5" fill="#EF4444" />
      <circle cx="40" cy="19" r="5.5" fill="#F59E0B" />
      <circle cx="58" cy="19" r="5.5" fill="#10B981" />
      <text x={w / 2} y="24" textAnchor="middle" fill={SD_COLORS.text} fontSize="13.5" fontWeight="700">
        {title}
      </text>
      {/* Menu strip */}
      <rect x="0" y="38" width={w} height="30" fill="#E3ECF7" />
      <line x1="0" y1="68" x2={w} y2="68" stroke={SD_COLORS.border} strokeWidth="1.5" />
      {visibleMenus.map((m, i) => {
        const isActive = activeMenu === m;
        const mx = 18 + i * 80;
        return (
          <g key={m} transform={`translate(${mx}, 43)`}>
            {isActive && <rect x="-8" y="-2" width="72" height="22" rx="6" fill={SD_COLORS.blue} />}
            <text
              x="28"
              y="14"
              textAnchor="middle"
              fill={isActive ? SD_COLORS.white : SD_COLORS.textSecondary}
              fontSize="13"
              fontWeight={isActive ? '800' : '600'}
            >
              {m}
            </text>
          </g>
        );
      })}
      <g>{children}</g>
    </g>
  );
}

/** 2D modern öğrenci karakteri */
export function StudentCharacter({
  x,
  y,
  scale = 1,
  shirtColor = '#2563EB',
  hairColor = '#1E293B',
  mood = 'happy',
  pointing = false,
}: {
  x: number;
  y: number;
  scale?: number;
  shirtColor?: string;
  hairColor?: string;
  mood?: 'happy' | 'confused' | 'sad' | 'focused' | 'squint';
  pointing?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-36,92 C-36,52 -24,38 0,38 C24,38 36,52 36,92 Z"
        fill={shirtColor}
        stroke={SD_COLORS.text}
        strokeWidth="2"
      />
      {pointing ? (
        <g>
          <path d="M28,50 L72,18" stroke={shirtColor} strokeWidth="15" strokeLinecap="round" />
          <circle cx="75" cy="16" r="8" fill="#F6C9A4" stroke={SD_COLORS.text} strokeWidth="1.8" />
        </g>
      ) : (
        <path d="M32,54 L44,84" stroke={shirtColor} strokeWidth="13" strokeLinecap="round" />
      )}
      <rect x="-8" y="24" width="16" height="18" rx="6" fill="#F6C9A4" />
      <circle cx="0" cy="0" r="28" fill="#F6C9A4" stroke={SD_COLORS.text} strokeWidth="2" />
      <path d="M-28,-2 C-28,-26 -12,-34 0,-34 C16,-34 29,-24 28,-2 C20,-12 -10,-16 -28,-2 Z" fill={hairColor} />
      {mood === 'squint' ? (
        <>
          <line x1="-14" y1="-2" x2="-4" y2="-1" stroke={SD_COLORS.text} strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="-1" x2="14" y2="-2" stroke={SD_COLORS.text} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="-9" cy="-2" r="3" fill={SD_COLORS.text} />
          <circle cx="9" cy="-2" r="3" fill={SD_COLORS.text} />
        </>
      )}
      {mood === 'happy' && (
        <path d="M-9,11 Q0,20 9,11" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'confused' && (
        <path d="M-8,14 Q0,9 8,14" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'sad' && (
        <path d="M-9,16 Q0,8 9,16" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {(mood === 'focused' || mood === 'squint') && (
        <line x1="-7" y1="12" x2="7" y2="12" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'confused' && (
        <g transform="translate(32, -32)">
          <circle r="14" fill={SD_COLORS.amberSoft} stroke={SD_COLORS.amber} strokeWidth="2" />
          <text y="6" textAnchor="middle" fill={SD_COLORS.amber} fontSize="18" fontWeight="900">
            ?
          </text>
        </g>
      )}
    </g>
  );
}

/** Net vektör fare imleci */
export function MouseCursor({ x, y, clicking = false }: { x: number; y: number; clicking?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {clicking && (
        <circle cx="0" cy="0" r="16" fill={SD_COLORS.sky} fillOpacity="0.24" stroke={SD_COLORS.sky} strokeWidth="2.5" />
      )}
      <polygon
        points="0,0 0,26 7,20 13,30 18,27 12,17 21,17"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Çevre temalı ağaç vektörü (en-boy oranı, hizalama ve medya sahnelerinde kullanılır) */
export function TreeIllustration({
  scaleX = 1,
  scaleY = 1,
  width = 110,
  height = 128,
}: {
  scaleX?: number;
  scaleY?: number;
  width?: number;
  height?: number;
}) {
  return (
    <g transform={`scale(${scaleX}, ${scaleY})`}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx="12" fill="#E0F2FE" stroke="#93C5FD" strokeWidth="2" />
      {/* Sun */}
      <circle cx={width * 0.24} cy={-height * 0.28} r="10" fill="#FBBF24" />
      {/* Hills */}
      <path
        d={`M${-width / 2},${height * 0.28} Q0,${height * 0.14} ${width / 2},${height * 0.3} L${width / 2},${height / 2 - 10} L${-width / 2},${height / 2 - 10} Z`}
        fill="#86EFAC"
      />
      {/* Trunk */}
      <rect x="-9" y="8" width="18" height="38" rx="4" fill="#92400E" />
      {/* Canopy */}
      <circle cx="0" cy="-12" r="28" fill="#16A34A" />
      <circle cx="-18" cy="2" r="20" fill="#15803D" />
      <circle cx="19" cy="4" r="19" fill="#22C55E" />
      <circle cx="0" cy="-28" r="18" fill="#4ADE80" opacity="0.65" />
    </g>
  );
}

/** Geri dönüşüm sembolü */
export function RecycleIcon({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle r="24" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
      <path d="M-8,-6 L0,-16 L8,-6 M4,-6 L10,6 L-2,6 M-10,6 L-4,-6" fill="none" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Dairesel 3-2-1 düşünme sayacı (y: kutu merkezi, yükseklik 48px) */
export function ThinkTimer({
  x = 640,
  y = 540,
  remaining,
  ratio,
  label = 'Düşünme Süresi',
}: {
  x?: number;
  y?: number;
  remaining: number;
  ratio: number;
  label?: string;
}) {
  const r = 16;
  const circ = Number((2 * Math.PI * r).toFixed(2));
  const offset = Number((circ * (1 - clamp01(ratio))).toFixed(2));
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-136" y="-24" width="272" height="48" rx="24" fill={SD_COLORS.white} stroke={SD_COLORS.amber} strokeWidth="2.5" />
      <g transform="translate(-96, 0)">
        <circle r={r} fill={SD_COLORS.amberSoft} stroke="#FDE68A" strokeWidth="4" />
        <circle
          r={r}
          fill="none"
          stroke={SD_COLORS.amber}
          strokeWidth="4"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90)"
        />
        <text y="5" textAnchor="middle" fill={SD_COLORS.text} fontSize="14" fontWeight="900">
          {remaining}
        </text>
      </g>
      <text x="16" y="6" textAnchor="middle" fill={SD_COLORS.text} fontSize="17" fontWeight="800">
        {label}
      </text>
    </g>
  );
}
