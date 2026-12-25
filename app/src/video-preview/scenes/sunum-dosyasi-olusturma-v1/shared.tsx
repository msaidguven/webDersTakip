'use client';

import React from 'react';
import { clamp01, easeOutCubic } from '../../timeline';

/**
 * Soft Steel Slate (Gündüz/Sınıf Ekranı Dostu) Renk Paleti
 * - Arka plan: saf beyaz olmayan mat açık çelik-mavi gradyan
 * - Kartlar: yüksek kontrastlı koyu yazı (#0F172A / #334155) + doygun kenarlıklar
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
      </defs>
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-bg-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-glow-${id})`} />
      <rect x="0" y="0" width="1280" height="720" fill={`url(#sd-glow2-${id})`} />
      <g opacity="0.2">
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
    <g transform="translate(640, 58)" textAnchor="middle">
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

export function BottomNote({
  text,
  accent = SD_COLORS.sky,
  appear = 1,
}: {
  text: string;
  accent?: string;
  appear?: number;
}) {
  const t = easeOutCubic(clamp01(appear));
  if (t <= 0.02) return null;
  const w = Math.min(1080, Math.max(400, text.length * 11.2 + 80));
  return (
    <g transform={`translate(640, ${660 + (1 - t) * 14})`} opacity={t}>
      <rect
        x={-w / 2}
        y="-24"
        width={w}
        height="48"
        rx="24"
        fill={SD_COLORS.panel}
        stroke={accent}
        strokeWidth="2.5"
      />
      <text x="0" y="7" textAnchor="middle" fill={SD_COLORS.text} fontSize="19" fontWeight="700">
        {text}
      </text>
    </g>
  );
}

/** Markasız genel sunum yazılımı pencere çerçevesi */
export function AppWindow({
  x,
  y,
  w,
  h,
  title = 'Sunum Çalışma Alanı',
  activeMenu,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  activeMenu?: string;
  children?: React.ReactNode;
}) {
  const menus = ['Dosya', 'Giriş', 'Ekle', 'Tasarım', 'Geçiş', 'Animasyon'];
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Soft shadow */}
      <rect x="6" y="10" width={w} height={h} rx="18" fill="#64748B" fillOpacity="0.18" />
      {/* Window body */}
      <rect x="0" y="0" width={w} height={h} rx="18" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
      {/* Title bar */}
      <rect x="0" y="0" width={w} height="38" rx="18" fill="#CBD9EC" />
      <rect x="0" y="20" width={w} height="18" fill="#CBD9EC" />
      <circle cx="22" cy="19" r="5.5" fill="#EF4444" />
      <circle cx="40" cy="19" r="5.5" fill="#F59E0B" />
      <circle cx="58" cy="19" r="5.5" fill="#10B981" />
      <text x={w / 2} y="24" textAnchor="middle" fill={SD_COLORS.text} fontSize="14" fontWeight="700">
        {title}
      </text>
      {/* Menu strip */}
      <rect x="0" y="38" width={w} height="30" fill="#E3ECF7" />
      <line x1="0" y1="68" x2={w} y2="68" stroke={SD_COLORS.border} strokeWidth="1.5" />
      {menus.map((m, i) => {
        const isActive = activeMenu === m;
        const mx = 18 + i * 76;
        return (
          <g key={m} transform={`translate(${mx}, 43)`}>
            {isActive && <rect x="-6" y="-2" width="66" height="22" rx="6" fill={SD_COLORS.blue} />}
            <text x="27" y="14" textAnchor="middle" fill={isActive ? SD_COLORS.white : SD_COLORS.textSecondary} fontSize="13" fontWeight={isActive ? '800' : '600'}>
              {m}
            </text>
          </g>
        );
      })}
      {/* Content */}
      <g>{children}</g>
    </g>
  );
}

/** 2D modern öğrenci karakteri (sınıf ve diyalog sahneleri için) */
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
  mood?: 'happy' | 'confused' | 'sad' | 'focused';
  pointing?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Torso */}
      <path
        d="M-36,92 C-36,52 -24,38 0,38 C24,38 36,52 36,92 Z"
        fill={shirtColor}
        stroke={SD_COLORS.text}
        strokeWidth="2"
      />
      {/* Arm */}
      {pointing ? (
        <g>
          <path d="M28,50 L72,18" stroke={shirtColor} strokeWidth="16" strokeLinecap="round" />
          <circle cx="75" cy="16" r="8" fill="#F6C9A4" stroke={SD_COLORS.text} strokeWidth="1.8" />
        </g>
      ) : (
        <path d="M32,54 L46,84" stroke={shirtColor} strokeWidth="14" strokeLinecap="round" />
      )}
      {/* Neck */}
      <rect x="-8" y="24" width="16" height="18" rx="6" fill="#F6C9A4" />
      {/* Head */}
      <circle cx="0" cy="0" r="28" fill="#F6C9A4" stroke={SD_COLORS.text} strokeWidth="2" />
      {/* Hair */}
      <path d="M-28,-2 C-28,-26 -12,-34 0,-34 C16,-34 29,-24 28,-2 C20,-12 -10,-16 -28,-2 Z" fill={hairColor} />
      {/* Eyes */}
      <circle cx="-9" cy="-2" r="3" fill={SD_COLORS.text} />
      <circle cx="9" cy="-2" r="3" fill={SD_COLORS.text} />
      {/* Mouth */}
      {mood === 'happy' && <path d="M-9,11 Q0,20 9,11" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />}
      {mood === 'confused' && <path d="M-8,14 Q0,9 8,14" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />}
      {mood === 'sad' && <path d="M-9,16 Q0,8 9,16" fill="none" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />}
      {mood === 'focused' && <line x1="-7" y1="12" x2="7" y2="12" stroke={SD_COLORS.text} strokeWidth="2.5" strokeLinecap="round" />}
      {/* Question mark when confused */}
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
      {clicking && <circle cx="0" cy="0" r="14" fill={SD_COLORS.sky} fillOpacity="0.25" stroke={SD_COLORS.sky} strokeWidth="2" />}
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

/** Futbol topu vektörü (en-boy oranı sahnesinde orantılı/sündürülmüş gösterim için) */
export function FootballIcon({ scaleX = 1, scaleY = 1, blurred = false }: { scaleX?: number; scaleY?: number; blurred?: boolean }) {
  return (
    <g transform={`scale(${scaleX}, ${scaleY})`} opacity={blurred ? 0.62 : 1}>
      <circle cx="0" cy="0" r="56" fill="#FFFFFF" stroke="#0F172A" strokeWidth={blurred ? '5' : '3'} />
      <polygon points="0,-18 17,-5 11,15 -11,15 -17,-5" fill="#1E293B" />
      <line x1="0" y1="-18" x2="0" y2="-54" stroke="#1E293B" strokeWidth="3" />
      <line x1="17" y1="-5" x2="50" y2="-18" stroke="#1E293B" strokeWidth="3" />
      <line x1="-17" y1="-5" x2="-50" y2="-18" stroke="#1E293B" strokeWidth="3" />
      <line x1="11" y1="15" x2="34" y2="44" stroke="#1E293B" strokeWidth="3" />
      <line x1="-11" y1="15" x2="-34" y2="44" stroke="#1E293B" strokeWidth="3" />
      <path d="M-24,-48 L0,-54 L24,-48" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" opacity="0.25" />
    </g>
  );
}
