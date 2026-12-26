'use client';

import React, { useEffect, useRef } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { geoToStage1280 } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx } from '../../sfx';
import { clamp01, easeOutCubic } from '../../timeline';
import { ASSET_BASE } from '../../data/turkistanVeIslamMedeniyetiProject';

export { ASSET_BASE };

export const HIST_COLORS = {
  ink: '#0F172A',
  muted: '#475569',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  amber: '#B45309',
  amberSoft: '#FEF3C7',
  sky: '#0369A1',
  skySoft: '#E0F2FE',
  emerald: '#047857',
  emeraldSoft: '#D1FAE5',
  border: '#CBD5E1',
  parchment: '#FDFBF7',
} as const;

export function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function drawDash(length: number, progress: number) {
  const p = clamp01(progress);
  return {
    strokeDasharray: `${length}`,
    strokeDashoffset: `${r2(length * (1 - p))}`,
  };
}

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  type: 'whoosh' | 'pop' | 'tick' | 'impact' | 'chime',
  volume = 0.14
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (type === 'whoosh') {
        playSceneTransitionSfx('crossfade', volume);
      } else {
        playShortEventSfx(type === 'chime' ? 'victory' : type, volume);
      }
    }
  }, [active, isPlaying, type, volume]);
}

/** SVG Marker rendered inside EurasiaAtlasMap using Natural Earth 50m projection */
export function GeoMarker({
  lon,
  lat,
  label,
  t = 1,
  color = HIST_COLORS.teal,
  dyLabel = -20,
  pulse = false,
  sublabel,
}: {
  lon: number;
  lat: number;
  label: string;
  t?: number;
  color?: string;
  dyLabel?: number;
  pulse?: boolean;
  sublabel?: string;
}) {
  const [x, y] = geoToStage1280(lon, lat);
  const p = easeOutCubic(clamp01(t));
  const pillW = Math.max(108, label.length * 9.2 + 24);
  const labelY = y + dyLabel;

  return (
    <g opacity={r2(Math.max(0.2, p))}>
      {pulse && p > 0.3 && (
        <circle
          cx={x}
          cy={y}
          r={r2(10 + 14 * p)}
          fill="none"
          stroke={color}
          strokeWidth="2"
          opacity={r2(0.55 * (1 - p * 0.5))}
        />
      )}
      <circle cx={x} cy={y} r={r2(6.5 * Math.max(0.65, p))} fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
      <rect
        x={r2(x - pillW / 2)}
        y={r2(labelY + (sublabel ? -18 : -14))}
        width={r2(pillW)}
        height={sublabel ? 40 : 28}
        rx="14"
        fill="#FFFFFF"
        fillOpacity="0.96"
        stroke={color}
        strokeWidth="1.8"
      />
      <text
        x={r2(x)}
        y={r2(labelY + (sublabel ? -1 : 5))}
        textAnchor="middle"
        fill={HIST_COLORS.ink}
        fontSize="14"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={r2(x)}
          y={r2(labelY + 16)}
          textAnchor="middle"
          fill={color}
          fontSize="11.5"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
}

/** Curved geographic route drawn progressively between two (lon, lat) points */
export function GeoArcRoute({
  from,
  to,
  t = 1,
  color = HIST_COLORS.amber,
  strokeWidth = 3.5,
  arcLift = -42,
  dashed = false,
}: {
  from: [number, number];
  to: [number, number];
  t?: number;
  color?: string;
  strokeWidth?: number;
  arcLift?: number;
  dashed?: boolean;
}) {
  const [x1, y1] = geoToStage1280(from[0], from[1]);
  const [x2, y2] = geoToStage1280(to[0], to[1]);
  const mx = r2((x1 + x2) / 2);
  const my = r2((y1 + y2) / 2 + arcLift);
  const dist = Math.hypot(x2 - x1, y2 - y1) * 1.25 + 60;
  const p = easeOutCubic(clamp01(t));

  return (
    <path
      d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeDasharray={dashed ? '10 7' : `${r2(dist)}`}
      strokeDashoffset={dashed ? undefined : `${r2(dist * (1 - p))}`}
      opacity={dashed ? r2(Math.max(0.25, p)) : 0.92}
    />
  );
}

/** Museum-grade historical photograph card using object-contain (no cropping, overflow-hidden) */
export function MuseumPhotoCard({
  src,
  alt,
  title,
  subtitle,
  badge,
  accentColor = HIST_COLORS.teal,
  zoom = 1,
  panX = 0,
  panY = 0,
  imgHeight = 290,
  isRepresentative = false,
}: {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  badge?: string;
  accentColor?: string;
  zoom?: number;
  panX?: number;
  panY?: number;
  imgHeight?: number;
  isRepresentative?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-2xl bg-white border border-slate-200 shadow-md overflow-hidden min-h-0">
      <div
        className="w-full bg-slate-100/90 overflow-hidden shrink-0 flex items-center justify-center p-2"
        style={{ height: imgHeight }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain rounded-lg transition-transform duration-300"
          style={{
            transform: `translate(${r2(panX)}px, ${r2(panY)}px) scale(${r2(zoom)})`,
          }}
        />
      </div>
      <div className="px-4 py-3 bg-white border-t border-slate-200/80 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[17px] font-extrabold text-slate-900 truncate">{title}</div>
          {subtitle && (
            <div className="text-[13.5px] font-semibold text-slate-600 truncate mt-0.5">{subtitle}</div>
          )}
        </div>
        {(badge || isRepresentative) && (
          <span
            className="shrink-0 px-3 py-1 rounded-full text-[12px] font-extrabold border"
            style={{
              backgroundColor: `${accentColor}14`,
              color: accentColor,
              borderColor: `${accentColor}40`,
            }}
          >
            {isRepresentative ? 'Tarihî Temsil' : badge}
          </span>
        )}
      </div>
    </div>
  );
}

/** Crisp horizontal or vertical question option card with deferred answer reveal */
export function QuizOptionRow({
  letter,
  text,
  isCorrect,
  revealed,
  activeHighlight = false,
}: {
  letter: string;
  text: string;
  isCorrect: boolean;
  revealed: boolean;
  activeHighlight?: boolean;
}) {
  const borderColor = revealed
    ? isCorrect
      ? '#059669'
      : '#CBD5E1'
    : activeHighlight
      ? '#0F766E'
      : '#CBD5E1';
  const bgColor = revealed
    ? isCorrect
      ? '#ECFDF5'
      : '#F8FAFC'
    : '#FFFFFF';

  return (
    <div
      className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl border-2 shadow-sm transition-colors duration-300"
      style={{
        borderColor,
        backgroundColor: bgColor,
        opacity: revealed && !isCorrect ? 0.65 : 1,
      }}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className="w-9 h-9 rounded-lg flex items-center justify-center text-[17px] font-black shrink-0"
          style={{
            backgroundColor: revealed && isCorrect ? '#059669' : '#E2E8F0',
            color: revealed && isCorrect ? '#FFFFFF' : '#0F172A',
          }}
        >
          {letter}
        </span>
        <span className="text-[20px] font-bold text-slate-900 truncate">{text}</span>
      </div>
      {revealed && isCorrect && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[14px] font-extrabold shrink-0">
          <CheckCircle2 className="w-4 h-4" />
          Doğru Cevap
        </span>
      )}
    </div>
  );
}

/** Smoothly reveals a secondary card/step only when its narration cue is reached */
export function CueReveal({
  show,
  children,
  className = '',
}: {
  show: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-all duration-300 ${className}`}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0px)' : 'translateY(10px)',
        pointerEvents: show ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/** Clean HTML thinking pill (avoids SVG ThinkTimer collision rules while showing clear countdown) */
export function ThinkingBadge({
  active,
  answered,
  label = 'Düşünme Süresi',
}: {
  active: boolean;
  answered: boolean;
  label?: string;
}) {
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm text-[15px] font-extrabold"
      style={{
        backgroundColor: answered ? '#ECFDF5' : active ? '#FEF3C7' : '#FFFFFF',
        borderColor: answered ? '#059669' : active ? '#D97706' : '#CBD5E1',
        color: answered ? '#065F46' : active ? '#92400E' : '#334155',
      }}
    >
      {answered ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
      <span>{answered ? 'Cevap Açıklandı' : label}</span>
    </div>
  );
}
