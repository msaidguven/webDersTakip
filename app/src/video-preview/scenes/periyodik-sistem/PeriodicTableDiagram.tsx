'use client';

import React from 'react';
import { PS_COLORS, r2 } from './shared';

export type ElementCategory = 'metal' | 'ametal' | 'yarimetal' | 'soygaz';

export interface PTElement {
  z: number;
  sym: string;
  name: string;
  period: number; // 1..7 (8 = Lanthanide, 9 = Actinide)
  group: number; // 1..18 (for L/A, visual col 3..17)
  cat: ElementCategory;
  isLanthanide?: boolean;
  isActinide?: boolean;
}

const ELEMENTS: PTElement[] = [
  // Period 1
  { z: 1, sym: 'H', name: 'Hidrojen', period: 1, group: 1, cat: 'ametal' },
  { z: 2, sym: 'He', name: 'Helyum', period: 1, group: 18, cat: 'soygaz' },
  // Period 2
  { z: 3, sym: 'Li', name: 'Lityum', period: 2, group: 1, cat: 'metal' },
  { z: 4, sym: 'Be', name: 'Berilyum', period: 2, group: 2, cat: 'metal' },
  { z: 5, sym: 'B', name: 'Bor', period: 2, group: 13, cat: 'yarimetal' },
  { z: 6, sym: 'C', name: 'Karbon', period: 2, group: 14, cat: 'ametal' },
  { z: 7, sym: 'N', name: 'Azot', period: 2, group: 15, cat: 'ametal' },
  { z: 8, sym: 'O', name: 'Oksijen', period: 2, group: 16, cat: 'ametal' },
  { z: 9, sym: 'F', name: 'Flor', period: 2, group: 17, cat: 'ametal' },
  { z: 10, sym: 'Ne', name: 'Neon', period: 2, group: 18, cat: 'soygaz' },
  // Period 3
  { z: 11, sym: 'Na', name: 'Sodyum', period: 3, group: 1, cat: 'metal' },
  { z: 12, sym: 'Mg', name: 'Magnezyum', period: 3, group: 2, cat: 'metal' },
  { z: 13, sym: 'Al', name: 'Alüminyum', period: 3, group: 13, cat: 'metal' },
  { z: 14, sym: 'Si', name: 'Silisyum', period: 3, group: 14, cat: 'yarimetal' },
  { z: 15, sym: 'P', name: 'Fosfor', period: 3, group: 15, cat: 'ametal' },
  { z: 16, sym: 'S', name: 'Kükürt', period: 3, group: 16, cat: 'ametal' },
  { z: 17, sym: 'Cl', name: 'Klor', period: 3, group: 17, cat: 'ametal' },
  { z: 18, sym: 'Ar', name: 'Argon', period: 3, group: 18, cat: 'soygaz' },
  // Period 4
  { z: 19, sym: 'K', name: 'Potasyum', period: 4, group: 1, cat: 'metal' },
  { z: 20, sym: 'Ca', name: 'Kalsiyum', period: 4, group: 2, cat: 'metal' },
  { z: 21, sym: 'Sc', name: 'Skandiyum', period: 4, group: 3, cat: 'metal' },
  { z: 22, sym: 'Ti', name: 'Titanyum', period: 4, group: 4, cat: 'metal' },
  { z: 23, sym: 'V', name: 'Vanadyum', period: 4, group: 5, cat: 'metal' },
  { z: 24, sym: 'Cr', name: 'Krom', period: 4, group: 6, cat: 'metal' },
  { z: 25, sym: 'Mn', name: 'Mangan', period: 4, group: 7, cat: 'metal' },
  { z: 26, sym: 'Fe', name: 'Demir', period: 4, group: 8, cat: 'metal' },
  { z: 27, sym: 'Co', name: 'Kobalt', period: 4, group: 9, cat: 'metal' },
  { z: 28, sym: 'Ni', name: 'Nikel', period: 4, group: 10, cat: 'metal' },
  { z: 29, sym: 'Cu', name: 'Bakır', period: 4, group: 11, cat: 'metal' },
  { z: 30, sym: 'Zn', name: 'Çinko', period: 4, group: 12, cat: 'metal' },
  { z: 31, sym: 'Ga', name: 'Galyum', period: 4, group: 13, cat: 'metal' },
  { z: 32, sym: 'Ge', name: 'Germanyum', period: 4, group: 14, cat: 'yarimetal' },
  { z: 33, sym: 'As', name: 'Arsenik', period: 4, group: 15, cat: 'yarimetal' },
  { z: 34, sym: 'Se', name: 'Selenyum', period: 4, group: 16, cat: 'ametal' },
  { z: 35, sym: 'Br', name: 'Brom', period: 4, group: 17, cat: 'ametal' },
  { z: 36, sym: 'Kr', name: 'Kripton', period: 4, group: 18, cat: 'soygaz' },
  // Period 5
  { z: 37, sym: 'Rb', name: 'Rubidyum', period: 5, group: 1, cat: 'metal' },
  { z: 38, sym: 'Sr', name: 'Stronsiyum', period: 5, group: 2, cat: 'metal' },
  { z: 39, sym: 'Y', name: 'İtriyum', period: 5, group: 3, cat: 'metal' },
  { z: 40, sym: 'Zr', name: 'Zirkonyum', period: 5, group: 4, cat: 'metal' },
  { z: 41, sym: 'Nb', name: 'Niyobyum', period: 5, group: 5, cat: 'metal' },
  { z: 42, sym: 'Mo', name: 'Molibden', period: 5, group: 6, cat: 'metal' },
  { z: 43, sym: 'Tc', name: 'Teknesyum', period: 5, group: 7, cat: 'metal' },
  { z: 44, sym: 'Ru', name: 'Rutenyum', period: 5, group: 8, cat: 'metal' },
  { z: 45, sym: 'Rh', name: 'Rodyum', period: 5, group: 9, cat: 'metal' },
  { z: 46, sym: 'Pd', name: 'Paladyum', period: 5, group: 10, cat: 'metal' },
  { z: 47, sym: 'Ag', name: 'Gümüş', period: 5, group: 11, cat: 'metal' },
  { z: 48, sym: 'Cd', name: 'Kadmiyum', period: 5, group: 12, cat: 'metal' },
  { z: 49, sym: 'In', name: 'İndiyum', period: 5, group: 13, cat: 'metal' },
  { z: 50, sym: 'Sn', name: 'Kalay', period: 5, group: 14, cat: 'metal' },
  { z: 51, sym: 'Sb', name: 'Antimon', period: 5, group: 15, cat: 'yarimetal' },
  { z: 52, sym: 'Te', name: 'Tellür', period: 5, group: 16, cat: 'yarimetal' },
  { z: 53, sym: 'I', name: 'İyot', period: 5, group: 17, cat: 'ametal' },
  { z: 54, sym: 'Xe', name: 'Ksenon', period: 5, group: 18, cat: 'soygaz' },
  // Period 6
  { z: 55, sym: 'Cs', name: 'Sezyum', period: 6, group: 1, cat: 'metal' },
  { z: 56, sym: 'Ba', name: 'Baryum', period: 6, group: 2, cat: 'metal' },
  { z: 72, sym: 'Hf', name: 'Hafniyum', period: 6, group: 4, cat: 'metal' },
  { z: 73, sym: 'Ta', name: 'Tantal', period: 6, group: 5, cat: 'metal' },
  { z: 74, sym: 'W', name: 'Tungsten', period: 6, group: 6, cat: 'metal' },
  { z: 75, sym: 'Re', name: 'Renyum', period: 6, group: 7, cat: 'metal' },
  { z: 76, sym: 'Os', name: 'Osmiyum', period: 6, group: 8, cat: 'metal' },
  { z: 77, sym: 'Ir', name: 'İridyum', period: 6, group: 9, cat: 'metal' },
  { z: 78, sym: 'Pt', name: 'Platin', period: 6, group: 10, cat: 'metal' },
  { z: 79, sym: 'Au', name: 'Altın', period: 6, group: 11, cat: 'metal' },
  { z: 80, sym: 'Hg', name: 'Cıva', period: 6, group: 12, cat: 'metal' },
  { z: 81, sym: 'Tl', name: 'Talyum', period: 6, group: 13, cat: 'metal' },
  { z: 82, sym: 'Pb', name: 'Kurşun', period: 6, group: 14, cat: 'metal' },
  { z: 83, sym: 'Bi', name: 'Bizmut', period: 6, group: 15, cat: 'metal' },
  { z: 84, sym: 'Po', name: 'Polonyum', period: 6, group: 16, cat: 'yarimetal' },
  { z: 85, sym: 'At', name: 'Astatin', period: 6, group: 17, cat: 'ametal' },
  { z: 86, sym: 'Rn', name: 'Radon', period: 6, group: 18, cat: 'soygaz' },
  // Period 7
  { z: 87, sym: 'Fr', name: 'Fransiyum', period: 7, group: 1, cat: 'metal' },
  { z: 88, sym: 'Ra', name: 'Radyum', period: 7, group: 2, cat: 'metal' },
  { z: 104, sym: 'Rf', name: 'Rutherfordyum', period: 7, group: 4, cat: 'metal' },
  { z: 105, sym: 'Db', name: 'Dubniyum', period: 7, group: 5, cat: 'metal' },
  { z: 106, sym: 'Sg', name: 'Seaborgiyum', period: 7, group: 6, cat: 'metal' },
  { z: 107, sym: 'Bh', name: 'Bohriyum', period: 7, group: 7, cat: 'metal' },
  { z: 108, sym: 'Hs', name: 'Hassiyum', period: 7, group: 8, cat: 'metal' },
  { z: 109, sym: 'Mt', name: 'Meitneriyum', period: 7, group: 9, cat: 'metal' },
  { z: 110, sym: 'Ds', name: 'Darmstadtiyum', period: 7, group: 10, cat: 'metal' },
  { z: 111, sym: 'Rg', name: 'Röntgenyum', period: 7, group: 11, cat: 'metal' },
  { z: 112, sym: 'Cn', name: 'Kopernikyum', period: 7, group: 12, cat: 'metal' },
  { z: 113, sym: 'Nh', name: 'Nihonyum', period: 7, group: 13, cat: 'metal' },
  { z: 114, sym: 'Fl', name: 'Flerovyum', period: 7, group: 14, cat: 'metal' },
  { z: 115, sym: 'Mc', name: 'Moskovyum', period: 7, group: 15, cat: 'metal' },
  { z: 116, sym: 'Lv', name: 'Livermoryum', period: 7, group: 16, cat: 'metal' },
  { z: 117, sym: 'Ts', name: 'Tennessin', period: 7, group: 17, cat: 'ametal' },
  { z: 118, sym: 'Og', name: 'Oganesson', period: 7, group: 18, cat: 'soygaz' },
];

const LANTHANIDES = ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'];
const ACTINIDES = ['Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr'];

function catColors(cat: ElementCategory) {
  switch (cat) {
    case 'metal':
      return { fill: PS_COLORS.metalSoft, stroke: PS_COLORS.metal, text: PS_COLORS.metalText };
    case 'ametal':
      return { fill: PS_COLORS.ametalSoft, stroke: PS_COLORS.ametal, text: PS_COLORS.ametalText };
    case 'yarimetal':
      return { fill: PS_COLORS.yarimetalSoft, stroke: PS_COLORS.yarimetal, text: PS_COLORS.yarimetalText };
    case 'soygaz':
      return { fill: PS_COLORS.soygazSoft, stroke: PS_COLORS.soygaz, text: PS_COLORS.soygazText };
  }
}

export interface PeriodicTableDiagramProps {
  highlightCategory?: ElementCategory | 'all' | 'none';
  highlightPeriods?: number[];
  highlightGroups?: number[];
  highlightSymbols?: string[];
  /** 0..1 reveal of elements in atomic number order */
  atomicRevealProgress?: number;
  /** Shows A (1,2,13..18) vs B (3..12) group coloring */
  abMode?: 'none' | 'A' | 'B' | 'both';
  /** 0..1 vertical separation of Lanthanide / Actinide rows (Seaborg) */
  lanthanideDrop?: number;
  showLanthanides?: boolean;
  showGroupLabels?: boolean;
  showPeriodLabels?: boolean;
  /** Horizontal sweep bar along a period */
  sweepPeriod?: { period: number; progress: number } | null;
  /** Vertical sweep bar along a group */
  sweepGroup?: { group: number; progress: number } | null;
  dimNonHighlighted?: boolean;
  className?: string;
}

export function PeriodicTableDiagram({
  highlightCategory = 'all',
  highlightPeriods,
  highlightGroups,
  highlightSymbols,
  atomicRevealProgress = 1,
  abMode = 'none',
  lanthanideDrop = 1,
  showLanthanides = true,
  showGroupLabels = false,
  showPeriodLabels = false,
  sweepPeriod = null,
  sweepGroup = null,
  dimNonHighlighted = true,
  className = '',
}: PeriodicTableDiagramProps) {
  const cellW = 48;
  const cellH = 44;
  const gap = 4;
  const padL = showPeriodLabels ? 36 : 12;
  const padT = showGroupLabels ? 30 : 12;

  const isAGroup = (g: number) => g <= 2 || g >= 13;

  return (
    <svg
      viewBox="0 0 980 490"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="Modern Periyodik Tablo"
    >
      {/* Group headers 1..18 */}
      {showGroupLabels &&
        Array.from({ length: 18 }, (_, i) => i + 1).map((g) => {
          const x = padL + (g - 1) * (cellW + gap) + cellW / 2;
          const active = highlightGroups?.includes(g);
          return (
            <text
              key={`g-${g}`}
              x={x}
              y={18}
              textAnchor="middle"
              fontSize={12}
              fontWeight={active ? 900 : 700}
              fill={active ? PS_COLORS.accentText : '#475569'}
            >
              {g}
            </text>
          );
        })}

      {/* Period labels 1..7 */}
      {showPeriodLabels &&
        Array.from({ length: 7 }, (_, i) => i + 1).map((p) => {
          const y = padT + (p - 1) * (cellH + gap) + cellH / 2 + 5;
          const active = highlightPeriods?.includes(p);
          return (
            <text
              key={`p-${p}`}
              x={16}
              y={y}
              textAnchor="middle"
              fontSize={13}
              fontWeight={active ? 900 : 700}
              fill={active ? PS_COLORS.accentText : '#475569'}
            >
              {p}
            </text>
          );
        })}

      {/* Period sweep beam (rendered behind cells to avoid SHAPE_TEXT_OVERLAP) */}
      {sweepPeriod && (
        <rect
          x={padL - 4}
          y={padT + (sweepPeriod.period - 1) * (cellH + gap) - 3}
          width={r2(Math.max(0.05, sweepPeriod.progress) * (18 * (cellW + gap) + 4))}
          height={cellH + 6}
          rx={8}
          fill="rgba(13, 148, 136, 0.14)"
          stroke={PS_COLORS.accent}
          strokeWidth={2.5}
        />
      )}

      {/* Group sweep beam (rendered behind cells to avoid SHAPE_TEXT_OVERLAP) */}
      {sweepGroup && (
        <rect
          x={padL + (sweepGroup.group - 1) * (cellW + gap) - 3}
          y={padT - 4}
          width={cellW + 6}
          height={r2(Math.max(0.05, sweepGroup.progress) * (7 * (cellH + gap) + 4))}
          rx={8}
          fill="rgba(2, 132, 199, 0.14)"
          stroke={PS_COLORS.metal}
          strokeWidth={2.5}
        />
      )}

      {/* Main 1..7 period elements */}
      {ELEMENTS.map((el) => {
        const x = padL + (el.group - 1) * (cellW + gap);
        const y = padT + (el.period - 1) * (cellH + gap);

        const maxVisibleZ = Math.ceil(atomicRevealProgress * 118);
        const isRevealed = el.z <= maxVisibleZ;

        const hasFilter =
          highlightCategory !== 'all' ||
          (highlightPeriods && highlightPeriods.length > 0) ||
          (highlightGroups && highlightGroups.length > 0) ||
          (highlightSymbols && highlightSymbols.length > 0) ||
          abMode !== 'none';

        let isHighlighted = true;
        if (hasFilter) {
          const catMatch =
            highlightCategory === 'all' ? false : highlightCategory === el.cat;
          const perMatch = highlightPeriods?.includes(el.period) ?? false;
          const grpMatch = highlightGroups?.includes(el.group) ?? false;
          const symMatch = highlightSymbols?.includes(el.sym) ?? false;
          const abMatch =
            abMode === 'both' ||
            (abMode === 'A' && isAGroup(el.group)) ||
            (abMode === 'B' && !isAGroup(el.group));
          isHighlighted = catMatch || perMatch || grpMatch || symMatch || abMatch;
        }

        const c = catColors(el.cat);
        let fill: string = c.fill;
        let stroke: string = c.stroke;
        let textCol: string = c.text;

        if (abMode !== 'none') {
          if (isAGroup(el.group) && (abMode === 'A' || abMode === 'both')) {
            fill = '#E0F2FE';
            stroke = '#0284C7';
            textCol = '#0369A1';
          } else if (!isAGroup(el.group) && (abMode === 'B' || abMode === 'both')) {
            fill = '#FEF3C7';
            stroke = '#D97706';
            textCol = '#92400E';
          } else {
            fill = '#F1F5F9';
            stroke = '#CBD5E1';
            textCol = '#64748B';
          }
        }

        const opacity = !isRevealed
          ? 0.14
          : hasFilter && !isHighlighted && dimNonHighlighted
            ? 0.25
            : 1;

        const isPinnedSym = highlightSymbols?.includes(el.sym);

        return (
          <g key={el.z} style={{ opacity }}>
            <rect
              x={x}
              y={y}
              width={cellW}
              height={cellH}
              rx={6}
              fill={fill}
              stroke={isPinnedSym ? PS_COLORS.atomNo : stroke}
              strokeWidth={isPinnedSym ? 2.5 : 1.4}
            />
            <text
              x={x + 5}
              y={y + 12}
              fontSize={9.5}
              fontWeight={700}
              fill={PS_COLORS.atomNo}
            >
              {el.z}
            </text>
            <text
              x={x + cellW / 2}
              y={y + 31}
              textAnchor="middle"
              fontSize={16}
              fontWeight={900}
              fill={textCol}
            >
              {el.sym}
            </text>
          </g>
        );
      })}

      {/* Lanthanide & Actinide rows */}
      {showLanthanides && (
        <g
          transform={`translate(0, ${r2((1 - lanthanideDrop) * -10)})`}
          style={{ opacity: r2(0.45 + 0.55 * lanthanideDrop) }}
        >
          {LANTHANIDES.map((sym, idx) => {
            const x = padL + (idx + 2) * (cellW + gap);
            const y = padT + 7 * (cellH + gap) + 14;
            const c = catColors('metal');
            const dimmed =
              (highlightCategory !== 'all' && highlightCategory !== 'metal' && dimNonHighlighted) ||
              (abMode !== 'none' && dimNonHighlighted);
            return (
              <g key={`la-${sym}`} style={{ opacity: dimmed ? 0.25 : 1 }}>
                <rect
                  x={x}
                  y={y}
                  width={cellW}
                  height={cellH - 4}
                  rx={6}
                  fill={c.fill}
                  stroke={c.stroke}
                  strokeWidth={1.3}
                />
                <text
                  x={x + 5}
                  y={y + 11}
                  fontSize={9}
                  fontWeight={700}
                  fill={PS_COLORS.atomNo}
                >
                  {57 + idx}
                </text>
                <text
                  x={x + cellW / 2}
                  y={y + 28}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={800}
                  fill={c.text}
                >
                  {sym}
                </text>
              </g>
            );
          })}
          {ACTINIDES.map((sym, idx) => {
            const x = padL + (idx + 2) * (cellW + gap);
            const y = padT + 7 * (cellH + gap) + 14 + (cellH - 4) + gap;
            const c = catColors('metal');
            const dimmed =
              (highlightCategory !== 'all' && highlightCategory !== 'metal' && dimNonHighlighted) ||
              (abMode !== 'none' && dimNonHighlighted);
            return (
              <g key={`ac-${sym}`} style={{ opacity: dimmed ? 0.25 : 1 }}>
                <rect
                  x={x}
                  y={y}
                  width={cellW}
                  height={cellH - 4}
                  rx={6}
                  fill={c.fill}
                  stroke={c.stroke}
                  strokeWidth={1.3}
                />
                <text
                  x={x + 5}
                  y={y + 11}
                  fontSize={9}
                  fontWeight={700}
                  fill={PS_COLORS.atomNo}
                >
                  {89 + idx}
                </text>
                <text
                  x={x + cellW / 2}
                  y={y + 28}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={800}
                  fill={c.text}
                >
                  {sym}
                </text>
              </g>
            );
          })}
        </g>
      )}

    </svg>
  );
}
