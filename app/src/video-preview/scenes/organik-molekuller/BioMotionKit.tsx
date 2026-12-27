'use client';

import React from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  FlaskConical,
  HelpCircle,
  Microscope,
  Sparkles,
  Zap,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit/VideoStageFrame';
import { clamp01, easeOutCubic, lerp } from '../../timeline';
import { videoAssetUrl } from '../../videoAssetUrl';

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export const BIO_PALETTE = {
  ink: '#0F172A',
  muted: '#334155',
  subtle: '#475569',
  teal: '#0D9488',
  tealSoft: '#CCFBF1',
  tealDark: '#0F766E',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  amber: '#D97706',
  amberSoft: '#FEF3C7',
  orange: '#EA580C',
  orangeSoft: '#FFEDD5',
  purple: '#7C3AED',
  purpleSoft: '#EDE9FE',
  green: '#16A34A',
  greenSoft: '#DCFCE7',
  rose: '#E11D48',
  roseSoft: '#FFE4E6',
  border: '#CBD5E1',
  cardBg: 'rgba(255, 255, 255, 0.94)',
} as const;

export function BioStage({
  title,
  rightTag,
  caption,
  thumbnail = false,
  children,
}: {
  title: string;
  eyebrow?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel={title}
      title={title}
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      <div
        className={`absolute left-12 right-12 top-[134px] ${
          caption ? 'bottom-[144px]' : 'bottom-[92px]'
        } flex flex-col justify-center overflow-hidden`}
      >
        {children}
      </div>
    </VideoStageFrame>
  );
}

export function CueReveal({
  visible,
  children,
  className = '',
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-all duration-300 ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(10px)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

export function InfoStepCard({
  badge,
  title,
  detail,
  accent = BIO_PALETTE.teal,
  visible = true,
  active = false,
}: {
  badge: string;
  title: string;
  detail?: string;
  accent?: string;
  visible?: boolean;
  active?: boolean;
}) {
  return (
    <CueReveal visible={visible}>
      <div
        className="rounded-2xl border bg-white/95 px-4 py-3 shadow-sm transition-colors"
        style={{
          borderColor: active ? accent : '#CBD5E1',
          borderWidth: active ? 2 : 1,
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[13px] font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            {badge}
          </span>
          <span className="text-[19px] font-bold text-slate-900 leading-snug">{title}</span>
        </div>
        {detail && <p className="mt-1 text-[16px] font-medium text-slate-700 leading-snug">{detail}</p>}
      </div>
    </CueReveal>
  );
}

/** Animated shaded atom sphere for molecular models */
export function AtomBall({
  cx,
  cy,
  r,
  label,
  color,
  textColor = '#FFFFFF',
  opacity = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  label: string;
  color: string;
  textColor?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${r2(cx)}, ${r2(cy)})`} opacity={r2(opacity)}>
      <circle cx={0} cy={3} r={r} fill="#0F172A" opacity={0.12} />
      <circle cx={0} cy={0} r={r} fill={color} stroke="#0F172A" strokeWidth={1.5} strokeOpacity={0.25} />
      <circle cx={-r * 0.28} cy={-r * 0.28} r={r * 0.34} fill="#FFFFFF" opacity={0.32} />
      <text
        x={0}
        y={5}
        textAnchor="middle"
        fill={textColor}
        fontSize={Math.max(12, Math.round(r * 0.72))}
        fontWeight="800"
      >
        {label}
      </text>
    </g>
  );
}

/** Scene 01: Microscope zoom into living cell with moving organic molecules */
export function CellInteriorVisual({
  progress,
  showMolecules,
  showStructures,
  speedBoost,
}: {
  progress: number;
  showMolecules: boolean;
  showStructures: boolean;
  speedBoost: boolean;
}) {
  const zoom = lerp(0.86, 1.08, easeOutCubic(clamp01(progress * 1.4)));
  const membraneAlpha = showStructures ? 0.28 : 0.45;
  const molShift = progress * (speedBoost ? 28 : 14);

  const molecules = [
    { x: -115, y: -45, label: 'Glikoz', color: BIO_PALETTE.amber },
    { x: 95, y: -55, label: 'Protein', color: BIO_PALETTE.purple },
    { x: -85, y: 65, label: 'Lipit', color: BIO_PALETTE.orange },
    { x: 110, y: 55, label: 'Enzim', color: BIO_PALETTE.sky },
    { x: 5, y: -90, label: 'ATP', color: BIO_PALETTE.green },
    { x: 0, y: 92, label: 'DNA', color: BIO_PALETTE.blue },
  ];

  return (
    <div className="relative h-[410px] w-full rounded-3xl border border-slate-300/80 bg-white/90 shadow-sm overflow-hidden">
      <svg viewBox="0 0 680 410" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="cellCyto" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#ECFEFF" />
            <stop offset="70%" stopColor="#CFFAFE" />
            <stop offset="100%" stopColor="#99F6E4" />
          </radialGradient>
        </defs>
        <g transform={`translate(340, 205) scale(${r2(zoom)})`}>
          {/* Cell membrane */}
          <ellipse
            cx={0}
            cy={0}
            rx={245}
            ry={158}
            fill="url(#cellCyto)"
            fillOpacity={membraneAlpha + 0.5}
            stroke={BIO_PALETTE.tealDark}
            strokeWidth={showStructures ? 7 : 5}
            strokeDasharray={showStructures ? 'none' : '12 4'}
          />
          {/* Nucleus */}
          <circle
            cx={-22}
            cy={-8}
            r={54}
            fill="#EDE9FE"
            stroke={BIO_PALETTE.purple}
            strokeWidth={showStructures ? 3.5 : 2}
          />
          <text x={-22} y={-2} textAnchor="middle" fill="#4C1D95" fontSize="14" fontWeight="800">
            Çekirdek
          </text>
          {/* Mitochondrion */}
          <ellipse
            cx={128}
            cy={12}
            rx={42}
            ry={22}
            fill="#FFEDD5"
            stroke={BIO_PALETTE.orange}
            strokeWidth={2.5}
          />
          <path d="M 98 12 Q 112 2 126 12 T 156 12" fill="none" stroke={BIO_PALETTE.orange} strokeWidth={2} />

          {/* Moving organic molecules */}
          {molecules.map((m, i) => {
            const dx = r2(Math.sin(molShift + i * 1.3) * 10);
            const dy = r2(Math.cos(molShift + i * 1.1) * 8);
            const op = showMolecules ? 1 : 0.72;
            return (
              <g key={m.label} transform={`translate(${r2(m.x + dx)}, ${r2(m.y + dy)})`} opacity={op}>
                <circle r={22} fill={m.color} fillOpacity={0.18} stroke={m.color} strokeWidth={2.5} />
                <text y={5} textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
                  {m.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/** 6 Organic Molecule Groups Radial Showcase */
export function SixGroupsVisual({ stage }: { stage: number }) {
  const groups = [
    { name: 'Karbohidrat', sub: 'Öncelikli enerji', color: BIO_PALETTE.amber, bg: BIO_PALETTE.amberSoft },
    { name: 'Lipit', sub: 'Zar ve depo', color: BIO_PALETTE.orange, bg: BIO_PALETTE.orangeSoft },
    { name: 'Protein', sub: 'Yapı ve işlev', color: BIO_PALETTE.purple, bg: BIO_PALETTE.purpleSoft },
    { name: 'Enzim', sub: 'Biyokatalizör', color: BIO_PALETTE.sky, bg: BIO_PALETTE.skySoft },
    { name: 'Nükleik Asit', sub: 'Genetik bilgi', color: BIO_PALETTE.blue, bg: BIO_PALETTE.blueSoft },
    { name: 'Vitamin', sub: 'Düzenleyici', color: BIO_PALETTE.green, bg: BIO_PALETTE.greenSoft },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {groups.map((g, i) => {
        const revealed = i === 0 || stage >= i;
        const active = stage === i;
        return (
          <div
            key={g.name}
            className="rounded-2xl border bg-white/95 p-5 shadow-sm transition-all duration-300"
            style={{
              opacity: revealed ? 1 : 0.25,
              borderColor: active ? g.color : '#CBD5E1',
              borderWidth: active ? 2.5 : 1.5,
              transform: active ? 'translateY(-3px)' : 'translateY(0px)',
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[18px] font-black"
                style={{ backgroundColor: g.bg, color: g.color }}
              >
                {i + 1}
              </span>
              <span
                className="rounded-full px-3 py-1 text-[13px] font-bold"
                style={{ backgroundColor: g.bg, color: '#0F172A' }}
              >
                {g.sub}
              </span>
            </div>
            <h3 className="mt-4 text-[24px] font-extrabold text-slate-900">{g.name}</h3>
          </div>
        );
      })}
    </div>
  );
}

/** Real Wikimedia Commons specimen/model card with magnification framing */
export function SpecimenPhotoCard({
  imageFile,
  alt,
  captionLabel,
  badge,
  accent = BIO_PALETTE.teal,
  zoomProgress = 0,
}: {
  imageFile: string;
  alt: string;
  captionLabel: string;
  badge: string;
  accent?: string;
  zoomProgress?: number;
}) {
  const scale = lerp(1, 1.06, easeOutCubic(clamp01(zoomProgress)));
  return (
    <div className="flex h-[390px] min-h-0 flex-col overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-sm">
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Microscope className="h-5 w-5" style={{ color: accent }} />
          <span className="text-[17px] font-bold text-slate-900">{captionLabel}</span>
        </div>
        <span
          className="rounded-full px-3 py-0.5 text-[13px] font-bold text-white"
          style={{ backgroundColor: accent }}
        >
          {badge}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-slate-50 p-3 flex items-center justify-center">
        <img
          src={videoAssetUrl(`organik-molekuller/${imageFile}`)}
          alt={alt}
          className="h-full w-full object-contain transition-transform duration-300"
          style={{ transform: `scale(${r2(scale)})` }}
        />
      </div>
    </div>
  );
}

/** Atom bonding diagram for C, H, O, N, S, P */
export function AtomBondingDiagram({
  atoms,
  centerLabel = 'C',
  progress,
}: {
  atoms: Array<{ symbol: string; name: string; color: string; visible: boolean }>;
  centerLabel?: string;
  progress: number;
}) {
  const angleStep = (Math.PI * 2) / Math.max(1, atoms.length);
  const pulse = r2(1 + Math.sin(progress * Math.PI * 2) * 0.04);

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <circle cx={320} cy={195} r={126} fill="none" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 6" />
        {atoms.map((a, idx) => {
          const angle = -Math.PI / 2 + idx * angleStep;
          const dist = a.visible ? 114 : 124;
          const ax = r2(320 + Math.cos(angle) * dist);
          const ay = r2(195 + Math.sin(angle) * dist);
          const labelDist = dist + 48;
          return (
            <g key={`${a.symbol}-${idx}`} opacity={a.visible ? 1 : 0.22}>
              <line
                x1={320}
                y1={195}
                x2={ax}
                y2={ay}
                stroke={a.visible ? '#0F766E' : '#94A3B8'}
                strokeWidth={a.visible ? 5 : 2}
                strokeLinecap="round"
              />
              <AtomBall cx={ax} cy={ay} r={26} label={a.symbol} color={a.color} />
              <text
                x={r2(320 + Math.cos(angle) * labelDist)}
                y={r2(195 + Math.sin(angle) * labelDist + 5)}
                textAnchor="middle"
                fill="#0F172A"
                fontSize="14"
                fontWeight="700"
              >
                {a.name}
              </text>
            </g>
          );
        })}
        <g transform={`translate(320, 195) scale(${pulse})`}>
          <AtomBall cx={0} cy={0} r={38} label={centerLabel} color="#1E293B" />
        </g>
      </svg>
    </div>
  );
}

/** Monomer / Polymer / Dehydration / Hydrolysis animated SVG reaction */
export function PolymerReactionDiagram({
  mode,
  bondProgress,
  waterVisible,
  unitLabel = 'Monomer',
  bondLabel = 'Kovalent Bağ',
  accent = BIO_PALETTE.teal,
}: {
  mode: 'monomer' | 'polymer' | 'dehydration' | 'hydrolysis';
  bondProgress: number;
  waterVisible: boolean;
  unitLabel?: string;
  bondLabel?: string;
  accent?: string;
}) {
  const p = easeOutCubic(clamp01(bondProgress));
  const gap =
    mode === 'dehydration'
      ? lerp(155, 72, p)
      : mode === 'hydrolysis'
        ? lerp(72, 165, p)
        : mode === 'polymer'
          ? lerp(140, 82, p)
          : 0;

  const showWater = waterVisible && (mode === 'dehydration' || mode === 'hydrolysis');
  const waterY =
    mode === 'dehydration'
      ? lerp(245, 325, p)
      : lerp(82, 132, p);

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {mode === 'monomer' ? (
          <g>
            <polygon
              points="320,105 398,150 398,240 320,285 242,240 242,150"
              fill={BIO_PALETTE.tealSoft}
              stroke={accent}
              strokeWidth={4}
            />
            <text x={320} y={202} textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="800">
              {unitLabel}
            </text>
            <text x={320} y={335} textAnchor="middle" fill="#334155" fontSize="17" fontWeight="700">
              En küçük yapı birimi
            </text>
          </g>
        ) : (
          <g>
            {[-1.5, -0.5, 0.5, 1.5].map((slot, idx) => {
              if ((mode === 'dehydration' || mode === 'hydrolysis') && (idx === 0 || idx === 3)) {
                return null;
              }
              const cx = r2(320 + slot * gap);
              return (
                <g key={idx}>
                  {idx < 3 && !(mode !== 'polymer' && (idx === 0 || idx === 2)) && (
                    <line
                      x1={cx + 26}
                      y1={195}
                      x2={r2(320 + (slot + 1) * gap - 26)}
                      y2={195}
                      stroke={mode === 'hydrolysis' && p > 0.5 ? '#E11D48' : accent}
                      strokeWidth={mode === 'hydrolysis' && p > 0.5 ? 2.5 : 6}
                      strokeDasharray={mode === 'hydrolysis' && p > 0.5 ? '6 6' : 'none'}
                    />
                  )}
                  <circle cx={cx} cy={195} r={34} fill={BIO_PALETTE.tealSoft} stroke={accent} strokeWidth={3.5} />
                  <text x={cx} y={200} textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">
                    {unitLabel}
                  </text>
                </g>
              );
            })}

            <text
              x={320}
              y={mode === 'polymer' ? 115 : 48}
              textAnchor="middle"
              fill={accent}
              fontSize="17"
              fontWeight="800"
            >
              {bondLabel}
            </text>

            {showWater && (
              <g transform={`translate(320, ${r2(waterY)})`}>
                <rect x={-68} y={-20} width={136} height={40} rx={20} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
                <text x={0} y={6} textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="800">
                  H₂O {mode === 'dehydration' ? '↑ Çıkar' : '↓ Katılır'}
                </text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

/** Dynamic Test Tube & Reagent Color Reaction Lab */
export function ReagentLabVisual({
  reagentName,
  targetName,
  startColor,
  endColor,
  endLabel,
  reactionProgress,
  needsHeat = false,
  hasBubbles = false,
}: {
  reagentName: string;
  targetName: string;
  startColor: string;
  endColor: string;
  endLabel: string;
  reactionProgress: number;
  needsHeat?: boolean;
  hasBubbles?: boolean;
}) {
  const p = easeOutCubic(clamp01(reactionProgress));
  const dropY = lerp(45, 165, clamp01(p * 2.2));
  const dropOpacity = p < 0.45 ? 1 : 0;

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {/* Dropper */}
        <path d="M 308 18 L 332 18 L 326 62 L 314 62 Z" fill="#475569" />
        <rect x={312} y={8} width={16} height={14} rx={6} fill="#0284C7" />
        <text x={410} y={42} fill="#0F172A" fontSize="16" fontWeight="800">
          Ayıraç: {reagentName}
        </text>

        {/* Falling reagent drop */}
        <circle cx={320} cy={r2(dropY)} r={7} fill={endColor} opacity={r2(dropOpacity)} />

        {/* Test Tube */}
        <rect x={265} y={110} width={110} height={210} rx={55} fill="#F8FAFC" stroke="#64748B" strokeWidth={4} />
        <rect x={256} y={102} width={128} height={14} rx={7} fill="#E2E8F0" stroke="#64748B" strokeWidth={2.5} />

        {/* Liquid inside tube (base + color transition) */}
        <clipPath id="tubeClip">
          <rect x={269} y={114} width={102} height={202} rx={51} />
        </clipPath>
        <g clipPath="url(#tubeClip)">
          <rect x={265} y={185} width={110} height={135} fill={startColor} />
          <rect x={265} y={185} width={110} height={135} fill={endColor} opacity={r2(p)} />
          {hasBubbles &&
            [0, 1, 2, 3, 4].map((b) => {
              const by = r2(300 - ((p * 110 + b * 22) % 105));
              const bx = 290 + b * 15;
              return <circle key={b} cx={bx} cy={by} r={5} fill="#FFFFFF" fillOpacity={0.75} />;
            })}
        </g>

        {/* Heat flame if required */}
        {needsHeat && (
          <g transform="translate(320, 344)">
            <path d="M 0 -18 Q 16 0 0 18 Q -16 0 0 -18 Z" fill="#F97316" opacity={r2(0.4 + p * 0.6)} />
            <path d="M 0 -8 Q 8 2 0 12 Q -8 2 0 -8 Z" fill="#FACC15" />
            <text x={55} y={6} fill="#C2410C" fontSize="14" fontWeight="800">
              Isıtma
            </text>
          </g>
        )}

        {/* Result Pill */}
        <g transform="translate(320, 365)" opacity={p > 0.45 ? 1 : 0.35}>
          <text x={-165} y={-120} textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700">
            Örnek: {targetName}
          </text>
          <text x={175} y={-120} textAnchor="middle" fill="#0F172A" fontSize="17" fontWeight="800">
            {endLabel}
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Dynamic Curve Chart for Enzyme Activation Energy / Temperature / pH */
export function EnzymeCurveDiagram({
  kind,
  curveProgress,
  highlightPeak,
}: {
  kind: 'activation' | 'temperature' | 'ph' | 'surface';
  curveProgress: number;
  highlightPeak: boolean;
}) {
  const p = easeOutCubic(clamp01(curveProgress));
  const dashOffset = r2((1 - p) * 420);

  return (
    <div className="h-[390px] w-full rounded-3xl border border-slate-300 bg-white/95 shadow-sm overflow-hidden">
      <svg viewBox="0 0 640 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        {/* Axes */}
        <line x1={80} y1={325} x2={580} y2={325} stroke="#334155" strokeWidth={3} />
        <line x1={80} y1={325} x2={80} y2={55} stroke="#334155" strokeWidth={3} />

        {kind === 'activation' && (
          <g>
            <text x={330} y={362} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">
              Tepkime İlerlemesi
            </text>
            <text x={44} y={190} textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" transform="rotate(-90 44 190)">
              Enerji
            </text>
            {/* Uncatalyzed high peak */}
            <path
              d="M 105 220 Q 250 40 380 265 L 540 265"
              fill="none"
              stroke="#DC2626"
              strokeWidth={4}
              strokeDasharray="8 6"
            />
            <text x={245} y={82} textAnchor="middle" fill="#DC2626" fontSize="14" fontWeight="800">
              Enzimsiz (Yüksek Ea)
            </text>
            {/* Catalyzed lower peak */}
            <path
              d="M 105 220 Q 250 135 380 265 L 540 265"
              fill="none"
              stroke="#0D9488"
              strokeWidth={5}
              strokeDasharray="420"
              strokeDashoffset={dashOffset}
            />
            <text x={275} y={158} textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="800" opacity={highlightPeak ? 1 : 0.4}>
              Enzimli (Düşük Ea)
            </text>
          </g>
        )}

        {(kind === 'temperature' || kind === 'ph') && (
          <g>
            <text x={330} y={362} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">
              {kind === 'temperature' ? 'Sıcaklık (°C)' : 'pH Değeri (0 – 14)'}
            </text>
            <text x={44} y={190} textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" transform="rotate(-90 44 190)">
              Tepkime Hızı
            </text>
            <path
              d="M 110 315 Q 250 300 320 105 Q 390 300 520 315"
              fill="none"
              stroke="#0284C7"
              strokeWidth={5}
              strokeDasharray="420"
              strokeDashoffset={dashOffset}
            />
            {highlightPeak && (
              <g>
                <line x1={320} y1={105} x2={320} y2={325} stroke="#D97706" strokeWidth={2.5} strokeDasharray="5 5" />
                <circle cx={320} cy={105} r={8} fill="#D97706" />
                <text x={320} y={84} textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="800">
                  Optimum Nokta
                </text>
              </g>
            )}
          </g>
        )}

        {kind === 'surface' && (
          <g>
            <text x={330} y={362} textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">
              Substrat Yüzey Alanı
            </text>
            <text x={44} y={190} textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="700" transform="rotate(-90 44 190)">
              Tepkime Hızı
            </text>
            <path
              d="M 110 305 L 520 105"
              fill="none"
              stroke="#16A34A"
              strokeWidth={5}
              strokeDasharray="460"
              strokeDashoffset={r2((1 - p) * 460)}
            />
            <text x={420} y={120} fill="#166534" fontSize="15" fontWeight="800" opacity={highlightPeak ? 1 : 0.4}>
              Yüzey arttıkça hız artar
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** ThinkTimer Pill placed cleanly below question text */
export function BioThinkTimer({
  remainingSec,
  visible,
}: {
  remainingSec: number;
  visible: boolean;
}) {
  if (!visible || remainingSec <= 0) return null;
  const shown = Math.max(1, Math.ceil(remainingSec));
  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 shadow-sm">
      <HelpCircle className="h-4 w-4 text-amber-700" />
      <span className="text-[15px] font-bold text-amber-950">Düşünme Süresi: {shown} sn</span>
    </div>
  );
}

export { Activity, AlertCircle, ArrowRight, CheckCircle2, Droplets, Flame, FlaskConical, HelpCircle, Sparkles, Zap };
