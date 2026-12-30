'use client';

import React, { useEffect, useRef } from 'react';
import { VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeInOutCubic, easeOutBack, lerp } from '../../timeline';

/**
 * Semantic color palette for "Türkçenin Ses Laboratuvarı":
 * - Vowels (ünlü): Turkuaz (#0D9488)
 * - Consonants (ünsüz): Koyu lacivert (#0F172A)
 * - Dropped letters (kaybolan): Kırmızı (#E11D48)
 * - Inserted letters (türeyen): Yeşil (#059669)
 * - Narrowed vowels (daralan): Mor (#7C3AED)
 * - Important rules (kurallar): Turuncu (#D97706)
 */
export const LAB_COLORS = {
  bgText: '#0F172A',
  muted: '#475569',
  surface: '#FFFFFF',
  border: '#CBD5E1',
  consonant: '#0F172A',
  consonantBg: '#F8FAFC',
  consonantBorder: '#CBD5E1',
  vowel: '#0F766E',
  vowelBg: '#CCFBF1',
  vowelBorder: '#14B8A6',
  drop: '#BE123C',
  dropBg: '#FFE4E6',
  dropBorder: '#F43F5E',
  insert: '#047857',
  insertBg: '#D1FAE5',
  insertBorder: '#10B981',
  narrow: '#6D28D9',
  narrowBg: '#EDE9FE',
  narrowBorder: '#8B5CF6',
  rule: '#B45309',
  ruleBg: '#FEF3C7',
  ruleBorder: '#F59E0B',
  info: '#0369A1',
  infoBg: '#E0F2FE',
  infoBorder: '#38BDF8',
} as const;

const VOWELS = new Set(['A', 'E', 'I', 'İ', 'O', 'Ö', 'U', 'Ü']);

export function isTurkishVowel(ch: string): boolean {
  return VOWELS.has(ch.toLocaleUpperCase('tr-TR'));
}

export function r2(n: number): string {
  return n.toFixed(2);
}

export type LabSfxKind = ShortEventSfxKind | 'whoosh' | 'correct' | 'wrong';

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: LabSfxKind,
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
          kind === 'correct' ? 'victory' : kind === 'wrong' ? 'impact' : kind;
        const p = kind === 'wrong' ? 0.85 : pitchMul;
        playShortEventSfx(mapped, volume, p);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Shared 1280x720 stage wrapper using clean light digital language lab theme. */
export function TurkceLabStage({
  ariaLabel,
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
      theme="bilisim"
      ariaLabel={ariaLabel}
      eyebrow={'\u00A0'}
      title={title}
      rightTag={tag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/** Deterministic cue-driven reveal wrapper (zero CSS transition dependency). */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 12,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0px, 0)' : `translate3d(0, ${offsetY}px, 0)`,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

export type TileRole = 'consonant' | 'vowel' | 'drop' | 'insert' | 'narrow' | 'rule';

export function getTilePalette(role: TileRole) {
  switch (role) {
    case 'vowel':
      return {
        color: LAB_COLORS.vowel,
        bg: LAB_COLORS.vowelBg,
        border: LAB_COLORS.vowelBorder,
      };
    case 'drop':
      return {
        color: LAB_COLORS.drop,
        bg: LAB_COLORS.dropBg,
        border: LAB_COLORS.dropBorder,
      };
    case 'insert':
      return {
        color: LAB_COLORS.insert,
        bg: LAB_COLORS.insertBg,
        border: LAB_COLORS.insertBorder,
      };
    case 'narrow':
      return {
        color: LAB_COLORS.narrow,
        bg: LAB_COLORS.narrowBg,
        border: LAB_COLORS.narrowBorder,
      };
    case 'rule':
      return {
        color: LAB_COLORS.rule,
        bg: LAB_COLORS.ruleBg,
        border: LAB_COLORS.ruleBorder,
      };
    default:
      return {
        color: LAB_COLORS.consonant,
        bg: LAB_COLORS.consonantBg,
        border: LAB_COLORS.consonantBorder,
      };
  }
}

export interface LetterTileSpec {
  char: string;
  role?: TileRole;
  /** Physical offset in pixels */
  dx?: number;
  dy?: number;
  scale?: number;
  opacity?: number;
  strike?: boolean;
  widthPx?: number;
}

/**
 * Physical moving letter tile for deterministic word transformation animations.
 * Automatically colors vowels turquoise and consonants dark navy unless overridden.
 */
export function LetterRow({
  letters,
  tileSize = 68,
  gap = 10,
  fontSize = 36,
}: {
  letters: LetterTileSpec[];
  tileSize?: number;
  gap?: number;
  fontSize?: number;
}) {
  return (
    <div className="inline-flex items-center justify-center" style={{ gap: `${gap}px` }}>
      {letters.map((item, idx) => {
        const autoRole: TileRole =
          item.role ?? (isTurkishVowel(item.char) ? 'vowel' : 'consonant');
        const pal = getTilePalette(autoRole);
        const w = item.widthPx ?? tileSize;
        const opacity = item.opacity ?? 1;
        const scale = item.scale ?? 1;
        const dx = item.dx ?? 0;
        const dy = item.dy ?? 0;

        return (
          <div
            key={`${idx}-${item.char}`}
            className="relative flex items-center justify-center rounded-2xl font-black shadow-sm shrink-0"
            style={{
              width: `${r2(w)}px`,
              height: `${tileSize}px`,
              fontSize: `${fontSize}px`,
              color: pal.color,
              backgroundColor: pal.bg,
              border: `2.5px solid ${pal.border}`,
              opacity: Number(opacity.toFixed(3)),
              transform: `translate3d(${r2(dx)}px, ${r2(dy)}px, 0) scale(${scale.toFixed(3)})`,
            }}
          >
            <span>{item.char}</span>
            {item.strike && (
              <span
                className="absolute inset-x-2 h-[3.5px] rounded-full"
                style={{
                  backgroundColor: LAB_COLORS.drop,
                  transform: 'rotate(-16deg)',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Reusable physical drop animation for a single word:
 * e.g. prefix="AK", dropped="I", suffix="L", extra="IMIZ"
 * As dropT goes 0..1, `dropped` turns red, shrinks/lifts, and `suffix+extra` physically slide left to close the gap.
 */
export function DropTransformRow({
  prefix,
  dropped,
  suffix,
  extra,
  dropT,
  highlightVowel = true,
  tileSize = 62,
  gap = 8,
  fontSize = 32,
}: {
  prefix: string;
  dropped: string;
  suffix: string;
  extra: string;
  dropT: number;
  highlightVowel?: boolean;
  tileSize?: number;
  gap?: number;
  fontSize?: number;
}) {
  const t = easeInOutCubic(clamp01(dropT));
  const collapsePx = (tileSize + gap) * t;
  const dropOpacity = clamp01(1 - t * 1.45);
  const dropScale = lerp(1, 0.25, t);
  const dropDy = lerp(0, -34, t);

  const tiles: LetterTileSpec[] = [];
  for (const ch of prefix) {
    tiles.push({ char: ch });
  }
  tiles.push({
    char: dropped,
    role: t > 0.08 ? 'drop' : highlightVowel ? 'vowel' : 'consonant',
    dy: dropDy,
    scale: dropScale,
    opacity: dropOpacity,
    strike: t > 0.12 && t < 0.75,
  });
  for (const ch of suffix) {
    tiles.push({ char: ch, dx: -collapsePx });
  }
  for (const ch of extra) {
    tiles.push({ char: ch, dx: -collapsePx });
  }

  return (
    <div
      className="inline-flex items-center justify-center"
      style={{ transform: `translate3d(${r2(collapsePx / 2)}px, 0, 0)` }}
    >
      <LetterRow letters={tiles} tileSize={tileSize} gap={gap} fontSize={fontSize} />
    </div>
  );
}

/**
 * Reusable physical epenthesis (türeme) animation:
 * e.g. left="DAR", inserted="A", right="CIK"
 * As insertT goes 0..1, `left` and `right` slide apart and `inserted` pops in green in the middle.
 */
export function InsertTransformRow({
  left,
  inserted,
  right,
  insertT,
  tileSize = 62,
  gap = 8,
  fontSize = 32,
}: {
  left: string;
  inserted: string;
  right: string;
  insertT: number;
  tileSize?: number;
  gap?: number;
  fontSize?: number;
}) {
  const t = clamp01(insertT);
  const pop = easeOutBack(t);
  const spreadPx = ((tileSize + gap) / 2) * (1 - easeInOutCubic(t));

  const tiles: LetterTileSpec[] = [];
  for (const ch of left) {
    tiles.push({ char: ch, dx: spreadPx });
  }
  tiles.push({
    char: inserted,
    role: 'insert',
    scale: lerp(0.1, 1, pop),
    opacity: clamp01(t * 1.8),
    dy: lerp(18, 0, pop),
  });
  for (const ch of right) {
    tiles.push({ char: ch, dx: -spreadPx });
  }

  return <LetterRow letters={tiles} tileSize={tileSize} gap={gap} fontSize={fontSize} />;
}

/** Centered HTML/CSS thinking countdown timer (height 48px), placed safely above y >= 635. */
export function ThinkTimerPill({
  label = 'Düşünme Süresi',
  secondsLeft,
  progress,
}: {
  label?: string;
  secondsLeft: number;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-amber-50 text-amber-950 shadow-md border-2 border-amber-400">
      <div className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap">{label}</span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-200 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}
