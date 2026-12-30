'use client';

import React from 'react';
import { Clock } from 'lucide-react';
import { clamp01, easeOutCubic } from '../../timeline';

export const CHEM_COLORS = {
  hydrogen: '#F8FAFC',
  hydrogenStroke: '#334155',
  oxygen: '#EF4444',
  oxygenStroke: '#991B1B',
  sulfur: '#F59E0B',
  sulfurStroke: '#92400E',
  iron: '#64748B',
  ironStroke: '#334155',
  rust: '#B45309',
  bond: '#475569',
  bondBroken: '#E11D48',
  bondNew: '#059669',
  teal: '#0D9488',
  sky: '#0284C7',
  emerald: '#059669',
  amber: '#D97706',
  rose: '#E11D48',
  ink: '#0F172A',
  muted: '#475569',
} as const;

export function r2(value: number): number {
  return Number(value.toFixed(2));
}

export function CueReveal({
  visible,
  children,
  className = '',
  style,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
        pointerEvents: visible ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Smoothly animates a reveal from 0..1 progress using easeOutCubic (deterministic, no CSS transition). */
export function revealStyle(t: number, travelPx = 14): React.CSSProperties {
  const e = easeOutCubic(clamp01(t));
  return {
    opacity: r2(e),
    transform: `translate3d(0, ${r2((1 - e) * travelPx)}px, 0)`,
  };
}

export function ThinkTimerPill({
  remainingSec,
  label = 'Düşün',
}: {
  remainingSec: number;
  label?: string;
}) {
  const sec = Math.max(1, Math.ceil(remainingSec));
  return (
    <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-amber-50 border-2 border-amber-400 shadow-sm text-amber-950 font-extrabold text-[20px]">
      <Clock className="w-5 h-5 text-amber-700" />
      <span>{label}:</span>
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-amber-500 text-white text-[20px] font-black">
        {sec}
      </span>
    </div>
  );
}

/** Reusable SVG atom sphere with glossy highlight and crisp readable symbol. */
export function AtomSphere({
  cx,
  cy,
  r = 22,
  element,
  showSymbol = false,
  opacity = 1,
  highlight = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  element: 'H' | 'O' | 'S' | 'Fe';
  showSymbol?: boolean;
  opacity?: number;
  highlight?: boolean;
}) {
  const palette =
    element === 'H'
      ? { fill: CHEM_COLORS.hydrogen, stroke: CHEM_COLORS.hydrogenStroke, text: '#0F172A' }
      : element === 'O'
        ? { fill: CHEM_COLORS.oxygen, stroke: CHEM_COLORS.oxygenStroke, text: '#FFFFFF' }
        : element === 'S'
          ? { fill: CHEM_COLORS.sulfur, stroke: CHEM_COLORS.sulfurStroke, text: '#0F172A' }
          : { fill: CHEM_COLORS.iron, stroke: CHEM_COLORS.ironStroke, text: '#FFFFFF' };

  const x = r2(cx);
  const y = r2(cy);
  return (
    <g opacity={r2(opacity)}>
      {highlight && (
        <circle
          cx={x}
          cy={y}
          r={r2(r + 7)}
          fill="none"
          stroke={element === 'O' ? '#EF4444' : element === 'H' ? '#0284C7' : '#D97706'}
          strokeWidth="3"
          opacity="0.55"
        />
      )}
      <circle cx={x} cy={y} r={r} fill={palette.fill} stroke={palette.stroke} strokeWidth="2.8" />
      <circle cx={r2(x - r * 0.3)} cy={r2(y - r * 0.3)} r={r2(r * 0.24)} fill="#FFFFFF" opacity={element === 'H' ? 0.9 : 0.42} />
      {showSymbol && (
        <text
          x={x}
          y={r2(y + r * 0.34)}
          textAnchor="middle"
          fontSize={Math.max(18, Math.round(r * 0.85))}
          fontWeight="900"
          fill={palette.text}
          fontFamily="inherit"
        >
          {element}
        </text>
      )}
    </g>
  );
}

/** H₂ diatomic molecule (2 white H atoms). */
export function H2Molecule({
  cx,
  cy,
  scale = 1,
  bondOpacity = 1,
  separation = 0,
  showSymbol = false,
  highlight = false,
  bondColor = CHEM_COLORS.bond,
}: {
  cx: number;
  cy: number;
  scale?: number;
  bondOpacity?: number;
  separation?: number;
  showSymbol?: boolean;
  highlight?: boolean;
  bondColor?: string;
}) {
  const half = (18 + separation) * scale;
  const r = 17 * scale;
  return (
    <g>
      {bondOpacity > 0.02 && (
        <line
          x1={r2(cx - half + r * 0.4)}
          y1={r2(cy)}
          x2={r2(cx + half - r * 0.4)}
          y2={r2(cy)}
          stroke={bondColor}
          strokeWidth={r2(5 * scale)}
          strokeLinecap="round"
          opacity={r2(bondOpacity)}
        />
      )}
      <AtomSphere cx={cx - half} cy={cy} r={r} element="H" showSymbol={showSymbol} highlight={highlight} />
      <AtomSphere cx={cx + half} cy={cy} r={r} element="H" showSymbol={showSymbol} highlight={highlight} />
    </g>
  );
}

/** O₂ diatomic molecule (2 red O atoms with double bond). */
export function O2Molecule({
  cx,
  cy,
  scale = 1,
  bondOpacity = 1,
  separation = 0,
  showSymbol = false,
  highlight = false,
  bondColor = CHEM_COLORS.bond,
}: {
  cx: number;
  cy: number;
  scale?: number;
  bondOpacity?: number;
  separation?: number;
  showSymbol?: boolean;
  highlight?: boolean;
  bondColor?: string;
}) {
  const half = (25 + separation) * scale;
  const r = 22 * scale;
  const off = 5 * scale;
  return (
    <g>
      {bondOpacity > 0.02 && (
        <g opacity={r2(bondOpacity)}>
          <line
            x1={r2(cx - half + r * 0.45)}
            y1={r2(cy - off)}
            x2={r2(cx + half - r * 0.45)}
            y2={r2(cy - off)}
            stroke={bondColor}
            strokeWidth={r2(4 * scale)}
            strokeLinecap="round"
          />
          <line
            x1={r2(cx - half + r * 0.45)}
            y1={r2(cy + off)}
            x2={r2(cx + half - r * 0.45)}
            y2={r2(cy + off)}
            stroke={bondColor}
            strokeWidth={r2(4 * scale)}
            strokeLinecap="round"
          />
        </g>
      )}
      <AtomSphere cx={cx - half} cy={cy} r={r} element="O" showSymbol={showSymbol} highlight={highlight} />
      <AtomSphere cx={cx + half} cy={cy} r={r} element="O" showSymbol={showSymbol} highlight={highlight} />
    </g>
  );
}

/** Bent H₂O molecule (1 red O atom + 2 white H atoms at ~104.5°). */
export function H2OMolecule({
  cx,
  cy,
  scale = 1,
  bondOpacity = 1,
  showSymbol = false,
  highlight = false,
  bondColor = CHEM_COLORS.bond,
}: {
  cx: number;
  cy: number;
  scale?: number;
  bondOpacity?: number;
  showSymbol?: boolean;
  highlight?: boolean;
  bondColor?: string;
}) {
  const rO = 23 * scale;
  const rH = 16 * scale;
  const dx = 31 * scale;
  const dy = 24 * scale;
  return (
    <g>
      {bondOpacity > 0.02 && (
        <g opacity={r2(bondOpacity)}>
          <line
            x1={r2(cx)}
            y1={r2(cy - 6 * scale)}
            x2={r2(cx - dx)}
            y2={r2(cy + dy - 6 * scale)}
            stroke={bondColor}
            strokeWidth={r2(5 * scale)}
            strokeLinecap="round"
          />
          <line
            x1={r2(cx)}
            y1={r2(cy - 6 * scale)}
            x2={r2(cx + dx)}
            y2={r2(cy + dy - 6 * scale)}
            stroke={bondColor}
            strokeWidth={r2(5 * scale)}
            strokeLinecap="round"
          />
        </g>
      )}
      <AtomSphere cx={cx - dx} cy={cy + dy - 6 * scale} r={rH} element="H" showSymbol={showSymbol} highlight={highlight} />
      <AtomSphere cx={cx + dx} cy={cy + dy - 6 * scale} r={rH} element="H" showSymbol={showSymbol} highlight={highlight} />
      <AtomSphere cx={cx} cy={cy - 6 * scale} r={rO} element="O" showSymbol={showSymbol} highlight={highlight} />
    </g>
  );
}

/** Shared compact legend chip for H and O atoms. */
export function AtomLegend() {
  return (
    <div className="inline-flex items-center gap-5 px-4 py-1.5 rounded-full bg-white/95 border border-slate-200 shadow-sm text-[18px] font-bold text-slate-800">
      <span className="inline-flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-slate-50 border-2 border-slate-700 inline-block" />
        Hidrojen (H)
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-red-500 border-2 border-red-800 inline-block" />
        Oksijen (O)
      </span>
    </div>
  );
}
