'use client';

import React from 'react';

export const SHORT_VIEWBOX = '0 0 1080 1920';
export const SAFE_X = 64;
export const SAFE_W = 952;

/**
 * Deterministic overshoot spring pop curve for Shorts motion (0 -> ~1.16 -> 0.97 -> 1.0).
 * Returns 0 when `ageSec <= 0`.
 */
export function springPop(ageSec: number, durationSec = 0.34): number {
  if (ageSec <= 0) return 0;
  const t = Math.min(1, ageSec / Math.max(0.08, durationSec));
  if (t >= 1) return 1;
  // Damped under-damped spring approximation (snappy, zero overshoot jitter)
  const decay = Math.exp(-5.4 * t);
  const osc = Math.cos(10.8 * t);
  return Math.max(0, 1 - decay * osc);
}

/**
 * Subtle damped screen-shake offset in SVG pixels right after an impact moment.
 */
export function impactShake(ageSec: number, amplitude = 11, durationSec = 0.24): { x: number; y: number } {
  if (ageSec <= 0 || ageSec >= durationSec) return { x: 0, y: 0 };
  const decay = 1 - ageSec / durationSec;
  return {
    x: Number((Math.sin(ageSec * 72) * amplitude * decay).toFixed(2)),
    y: Number((Math.cos(ageSec * 84) * amplitude * 0.7 * decay).toFixed(2)),
  };
}

/** Canlı anime / manga renk paleti (kalın mürekkep kontur + parlak cel-shaded tonlar) */
export const ANIME = {
  ink: '#0F172A',
  white: '#FFFFFF',
  cream: '#FFFDF7',
  yellowBg1: '#FEF9C3',
  yellowBg2: '#FDE68A',
  cyanBg1: '#E0F2FE',
  cyanBg2: '#BAE6FD',
  pinkBg1: '#FFE4E6',
  pinkBg2: '#FECDD3',
  mintBg1: '#DCFCE7',
  mintBg2: '#A7F3D0',
  lavenderBg1: '#F3E8FF',
  lavenderBg2: '#DDD6FE',
  coral: '#F43F5E',
  coralDark: '#BE123C',
  sky: '#0EA5E9',
  skyDark: '#0369A1',
  gold: '#FACC15',
  amber: '#F59E0B',
  amberDark: '#92400E',
  mint: '#10B981',
  mintDark: '#065F46',
  violet: '#8B5CF6',
  violetDark: '#5B21B6',
  skin: '#FDE2C4',
  skinShadow: '#F5C49B',
  hair: '#1E293B',
  hairHighlight: '#3B82F6',
  blush: '#FDA4AF',
};

/**
 * Anime / manga arka planı:
 * Yumuşak renk gradyanı + opsiyonel hız/aksiyon çizgileri (speed lines) + halftone köşe noktaları.
 */
export function AnimeStageBg({
  topColor,
  bottomColor,
  burstColor = '#FFFFFF',
  showSpeedLines = true,
  centerX = 540,
  centerY = 620,
}: {
  topColor: string;
  bottomColor: string;
  burstColor?: string;
  showSpeedLines?: boolean;
  centerX?: number;
  centerY?: number;
}) {
  const gradId = `anime-bg-${topColor.replace('#', '')}-${bottomColor.replace('#', '')}`;
  const rays = 24;
  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="100%" stopColor={bottomColor} />
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill={`url(#${gradId})`} />

      {/* Manga speed lines */}
      {showSpeedLines && (
        <g opacity="0.34">
          {Array.from({ length: rays }).map((_, idx) => {
            const angle = (idx * 360) / rays;
            const width = idx % 3 === 0 ? 34 : 18;
            return (
              <g key={idx} transform={`translate(${centerX}, ${centerY}) rotate(${angle})`}>
                <polygon points={`220,-${width / 2} 1450,-${width * 2.2} 1450,${width * 2.2} 220,${width / 2}`} fill={burstColor} />
              </g>
            );
          })}
        </g>
      )}

      {/* Halftone nokta dokusu (üst & alt köşeler) */}
      <g opacity="0.16" fill={ANIME.ink}>
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 9 }).map((__, c) => (
            <circle
              key={`t-${r}-${c}`}
              cx={54 + c * 42}
              cy={56 + r * 38}
              r={Math.max(2.2, 8.2 - r * 1.1 - c * 0.5)}
            />
          ))
        )}
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <circle
              key={`b-${r}-${c}`}
              cx={1026 - c * 44}
              cy={1868 - r * 38}
              r={Math.max(2.2, 8 - r * 1.15 - c * 0.55)}
            />
          ))
        )}
      </g>
    </g>
  );
}

/** Kalın mürekkep konturlu, hard shadow'lu manga panel kartı */
export function MangaCard({
  x,
  y,
  w,
  h,
  fill = ANIME.cream,
  accent = ANIME.ink,
  rx = 34,
  shadowOffset = 9,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  accent?: string;
  rx?: number;
  shadowOffset?: number;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={shadowOffset} y={shadowOffset} width={w} height={h} rx={rx} fill={ANIME.ink} />
      <rect x="0" y="0" width={w} height={h} rx={rx} fill={fill} stroke={accent} strokeWidth="6" />
      {children}
    </g>
  );
}

/** Çizgi roman patlama rozeti ("DUR!", "AHA!", "SÜPER!") */
export function StarburstBadge({
  cx,
  cy,
  label,
  fill = ANIME.gold,
  textColor = ANIME.ink,
  outerR = 92,
  innerR = 68,
  rotate = -8,
  fontSize = 36,
}: {
  cx: number;
  cy: number;
  label: string;
  fill?: string;
  textColor?: string;
  outerR?: number;
  innerR?: number;
  rotate?: number;
  fontSize?: number;
}) {
  const spikes = 12;
  const points: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / spikes - Math.PI / 2;
    points.push(`${(Math.cos(angle) * r).toFixed(1)},${(Math.sin(angle) * r).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotate})`}>
      <polygon points={points.join(' ')} fill={ANIME.ink} transform="translate(5, 7)" />
      <polygon points={points.join(' ')} fill={fill} stroke={ANIME.ink} strokeWidth="5" strokeLinejoin="round" />
      <text
        y={fontSize * 0.34}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="900"
        letterSpacing="0.5"
      >
        {label}
      </text>
    </g>
  );
}

/** Manga konuşma balonu (kuyruklu) */
export function SpeechBubble({
  x,
  y,
  w,
  h,
  tailSide = 'left',
  fill = ANIME.white,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tailSide?: 'left' | 'right' | 'bottom';
  fill?: string;
  children: React.ReactNode;
}) {
  const tail =
    tailSide === 'left'
      ? `M ${-4} ${h * 0.52} L ${-42} ${h * 0.66} L ${4} ${h * 0.72}`
      : tailSide === 'right'
        ? `M ${w + 4} ${h * 0.52} L ${w + 42} ${h * 0.66} L ${w - 4} ${h * 0.72}`
        : `M ${w * 0.38} ${h - 2} L ${w * 0.32} ${h + 36} L ${w * 0.54} ${h - 2}`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="7" y="8" width={w} height={h} rx="34" fill={ANIME.ink} />
      <rect x="0" y="0" width={w} height={h} rx="34" fill={fill} stroke={ANIME.ink} strokeWidth="6" />
      <path d={tail} fill={fill} stroke={ANIME.ink} strokeWidth="6" strokeLinejoin="round" />
      <rect
        x={tailSide === 'left' ? -2 : tailSide === 'right' ? w - 10 : w * 0.36}
        y={tailSide === 'bottom' ? h - 10 : h * 0.5}
        width={tailSide === 'bottom' ? w * 0.2 : 12}
        height={tailSide === 'bottom' ? 12 : h * 0.24}
        fill={fill}
      />
      {children}
    </g>
  );
}

/** Anime üst bölüm şeridi (safe-zone içinde: y >= 170) */
export function AnimeHeader({
  tag,
  title,
  tagBg = ANIME.coral,
  thumbnail,
}: {
  tag: string;
  title: string;
  tagBg?: string;
  thumbnail?: boolean;
}) {
  return (
    <g transform="translate(540, 178)" textAnchor="middle">
      <g transform="translate(0, 0)">
        <rect x="-180" y="-24" width="360" height="48" rx="24" fill={ANIME.ink} transform="translate(4, 5)" />
        <rect x="-180" y="-24" width="360" height="48" rx="24" fill={tagBg} stroke={ANIME.ink} strokeWidth="4.5" />
        <text y="9" fill={ANIME.white} fontSize="24" fontWeight="900" letterSpacing="1.6">
          {tag}
        </text>
      </g>
      <text
        y="94"
        fill={ANIME.white}
        stroke={ANIME.ink}
        strokeWidth="12"
        paintOrder="stroke fill"
        fontSize={thumbnail ? 62 : 66}
        fontWeight="900"
        letterSpacing="-1"
      >
        {title}
      </text>
    </g>
  );
}

export type MascotMood = 'panic' | 'think' | 'idea' | 'happy' | 'cheer';

/**
 * Sevimli cel-shaded chibi / anime teknoloji öğrencisi maskotu.
 * Konuşurken/oynarken hafif nefes alıp salınır (timeSec üzerinden yumuşak hareket).
 */
export function AnimeMascot({
  cx,
  cy,
  scale = 1,
  mood = 'happy',
  timeSec = 0,
  hoodieColor = ANIME.sky,
  speaking = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  mood?: MascotMood;
  timeSec?: number;
  hoodieColor?: string;
  speaking?: boolean;
}) {
  const bob = Number((Math.sin(timeSec * 3.8) * 5).toFixed(2));
  const tilt =
    mood === 'panic'
      ? Number((Math.sin(timeSec * 14) * 2.5).toFixed(2))
      : mood === 'think'
        ? -4
        : Number((Math.sin(timeSec * 2.1) * 1.5).toFixed(2));

  // Periodic natural eye blink (~every 3.1s for 0.14s)
  const blinkCycle = timeSec % 3.1;
  const isBlinking = speaking && blinkCycle > 2.94 && blinkCycle < 3.08;
  // Simple lively lip-sync mouth pulse while narrating
  const talkOpen = speaking ? 0.65 + 0.35 * Math.abs(Math.sin(timeSec * 13.5)) : 1;

  return (
    <g transform={`translate(${cx}, ${Number((cy + bob).toFixed(2))}) scale(${scale}) rotate(${tilt})`}>
      {/* Gövde / Hoodie */}
      <path
        d="M -68 118 C -72 52 -44 26 0 26 C 44 26 72 52 68 118 Z"
        fill={hoodieColor}
        stroke={ANIME.ink}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Hoodie gölge + şerit */}
      <path d="M -28 28 L -10 86 L 0 74 L 10 86 L 28 28" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" strokeLinejoin="round" />

      {/* Kol / El (mood'a göre poz) */}
      {mood === 'panic' && (
        <>
          <path d="M -62 70 C -106 40 -116 -2 -96 -28" fill="none" stroke={ANIME.ink} strokeWidth="22" strokeLinecap="round" />
          <path d="M -62 70 C -106 40 -116 -2 -96 -28" fill="none" stroke={hoodieColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="-96" cy="-32" r="18" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="5" />
          <path d="M 62 70 C 106 40 116 -2 96 -28" fill="none" stroke={ANIME.ink} strokeWidth="22" strokeLinecap="round" />
          <path d="M 62 70 C 106 40 116 -2 96 -28" fill="none" stroke={hoodieColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="96" cy="-32" r="18" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="5" />
        </>
      )}
      {mood === 'idea' && (
        <g>
          <path d="M 62 70 C 104 44 108 4 92 -28" fill="none" stroke={ANIME.ink} strokeWidth="22" strokeLinecap="round" />
          <path d="M 62 70 C 104 44 108 4 92 -28" fill="none" stroke={hoodieColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="92" cy="-32" r="17" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="5" />
          {/* Parlayan ampul */}
          <g transform="translate(116, -124)">
            <circle r="30" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="5" />
            <rect x="-10" y="24" width="20" height="12" rx="4" fill="#94A3B8" stroke={ANIME.ink} strokeWidth="4" />
            <path d="M -46 -4 L -58 -8 M 46 -4 L 58 -8 M 0 -46 L 0 -58 M -32 -34 L -42 -44 M 32 -34 L 42 -44" stroke={ANIME.amber} strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}
      {mood === 'cheer' && (
        <>
          <path d="M -62 66 C -98 28 -114 -16 -96 -52" fill="none" stroke={ANIME.ink} strokeWidth="22" strokeLinecap="round" />
          <path d="M -62 66 C -98 28 -114 -16 -96 -52" fill="none" stroke={hoodieColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="-96" cy="-56" r="18" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="5" />
          <path d="M 62 66 C 98 28 114 -16 96 -52" fill="none" stroke={ANIME.ink} strokeWidth="22" strokeLinecap="round" />
          <path d="M 62 66 C 98 28 114 -16 96 -52" fill="none" stroke={hoodieColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="96" cy="-56" r="18" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="5" />
        </>
      )}

      {/* Kulaklık */}
      <path d="M -86 -48 C -92 -136 92 -136 86 -48" fill="none" stroke={ANIME.ink} strokeWidth="16" strokeLinecap="round" />
      <path d="M -86 -48 C -92 -136 92 -136 86 -48" fill="none" stroke={ANIME.gold} strokeWidth="7" strokeLinecap="round" />

      {/* Arka saç */}
      <ellipse cx="0" cy="-64" rx="88" ry="82" fill={ANIME.hair} stroke={ANIME.ink} strokeWidth="6" />

      {/* Yüz */}
      <ellipse cx="0" cy="-48" rx="76" ry="68" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="6" />

      {/* Kulaklık kapakları */}
      <rect x="-98" y="-68" width="26" height="46" rx="13" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="5" />
      <rect x="72" y="-68" width="26" height="46" rx="13" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="5" />

      {/* Allık */}
      <ellipse cx="-44" cy="-30" rx="13" ry="7" fill={ANIME.blush} opacity="0.72" />
      <ellipse cx="44" cy="-30" rx="13" ry="7" fill={ANIME.blush} opacity="0.72" />

      {/* Gözler */}
      {isBlinking ? (
        <>
          <line x1="-42" y1="-48" x2="-14" y2="-48" stroke={ANIME.ink} strokeWidth="7" strokeLinecap="round" />
          <line x1="14" y1="-48" x2="42" y2="-48" stroke={ANIME.ink} strokeWidth="7" strokeLinecap="round" />
        </>
      ) : mood === 'happy' || mood === 'cheer' ? (
        <>
          <path d="M -42 -48 Q -28 -66 -14 -48" fill="none" stroke={ANIME.ink} strokeWidth="7" strokeLinecap="round" />
          <path d="M 14 -48 Q 28 -66 42 -48" fill="none" stroke={ANIME.ink} strokeWidth="7" strokeLinecap="round" />
        </>
      ) : mood === 'panic' ? (
        <>
          <circle cx="-28" cy="-48" r="16" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" />
          <circle cx="-28" cy="-48" r="5" fill={ANIME.ink} />
          <circle cx="28" cy="-48" r="16" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" />
          <circle cx="28" cy="-48" r="5" fill={ANIME.ink} />
        </>
      ) : (
        <>
          {/* Büyük parlak anime gözleri */}
          <ellipse cx="-28" cy="-48" rx="14" ry="18" fill={ANIME.ink} />
          <ellipse cx="-28" cy="-42" rx="9" ry="7" fill={ANIME.hairHighlight} />
          <circle cx="-32" cy="-55" r="5.5" fill={ANIME.white} />
          <circle cx="-22" cy="-41" r="2.8" fill={ANIME.white} />

          <ellipse cx="28" cy="-48" rx="14" ry="18" fill={ANIME.ink} />
          <ellipse cx="28" cy="-42" rx="9" ry="7" fill={ANIME.hairHighlight} />
          <circle cx="24" cy="-55" r="5.5" fill={ANIME.white} />
          <circle cx="34" cy="-41" r="2.8" fill={ANIME.white} />
        </>
      )}

      {/* Ağız */}
      {mood === 'panic' && (
        <ellipse
          cx="0"
          cy="-14"
          rx="16"
          ry={Number((20 * talkOpen).toFixed(2))}
          fill={ANIME.coralDark}
          stroke={ANIME.ink}
          strokeWidth="4.5"
        />
      )}
      {mood === 'think' && (
        <path
          d={speaking && talkOpen > 0.85 ? 'M -12 -14 Q 0 -4 12 -14' : 'M -12 -14 Q 0 -20 12 -14'}
          fill="none"
          stroke={ANIME.ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
      {(mood === 'idea' || mood === 'happy' || mood === 'cheer') && (
        <path
          d={`M -20 -20 Q 0 ${Number((6 * talkOpen).toFixed(2))} 20 -20 Z`}
          fill={ANIME.coral}
          stroke={ANIME.ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      )}

      {/* Ön kakül & sevimli tepe teli */}
      <path
        d="M -78 -62 C -70 -122 70 -122 78 -62 C 56 -88 38 -84 26 -68 C 12 -92 -6 -88 -18 -68 C -34 -90 -56 -86 -78 -62 Z"
        fill={ANIME.hair}
        stroke={ANIME.ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M 6 -136 Q 28 -166 44 -144 Q 24 -146 12 -128" fill={ANIME.hair} stroke={ANIME.ink} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M -42 -96 Q -18 -108 4 -98" fill="none" stroke={ANIME.hairHighlight} strokeWidth="5" strokeLinecap="round" opacity="0.8" />

      {/* Mood küçük efektleri */}
      {mood === 'panic' && (
        <path d="M 66 -84 C 78 -66 78 -52 66 -52 C 54 -52 54 -66 66 -84 Z" fill="#38BDF8" stroke={ANIME.ink} strokeWidth="4" />
      )}
      {mood === 'think' && (
        <g transform="translate(88, -112)">
          <circle r="24" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="4.5" />
          <text y="11" textAnchor="middle" fill={ANIME.violetDark} fontSize="34" fontWeight="900">
            ?
          </text>
        </g>
      )}
    </g>
  );
}

/** Alt güvenli alan etiketi (alt %18 TikTok/Shorts UI alanının üstünde kalır) */
export function AnimeFooterTag({ stepLabel }: { stepLabel: string }) {
  return (
    <g transform="translate(540, 1546)">
      <rect x="-250" y="-26" width="500" height="54" rx="27" fill={ANIME.ink} transform="translate(4, 5)" />
      <rect x="-250" y="-26" width="500" height="54" rx="27" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="4.5" />
      <text y="10" textAnchor="middle" fill={ANIME.ink} fontSize="24" fontWeight="900" letterSpacing="0.8">
        DERSTAKİP.NET • {stepLabel}
      </text>
    </g>
  );
}
