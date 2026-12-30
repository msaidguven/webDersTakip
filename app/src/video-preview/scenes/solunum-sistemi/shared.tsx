'use client';

import React from 'react';
import { clamp01, easeOutCubic, lerp } from '../../timeline';

export const SS_COLORS = {
  o2: '#0284C7',
  o2Bright: '#38BDF8',
  o2Soft: '#E0F2FE',
  o2Border: '#7DD3FC',
  co2: '#EA580C',
  co2Bright: '#FB923C',
  co2Soft: '#FFF7ED',
  co2Border: '#FDBA74',
  diaphragm: '#D97706',
  diaphragmSoft: '#FEF3C7',
  lungHealthy: '#F48FB1',
  lungHealthyDark: '#C25B7E',
  lungLight: '#FCE4EC',
  lungDamaged: '#8B7E74',
  lungDamagedLight: '#B8ADA4',
  airway: '#BAE6FD',
  airwayStroke: '#0369A1',
  cartilage: '#64748B',
  green: '#059669',
  greenSoft: '#ECFDF5',
  greenBorder: '#6EE7B7',
  rose: '#E11D48',
  roseSoft: '#FFF1F2',
  roseBorder: '#FDA4AF',
  indigo: '#4F46E5',
  indigoSoft: '#EEF2FF',
  teal: '#0D9488',
  tealSoft: '#F0FDFA',
  ink: '#0F172A',
  body: '#334155',
  muted: '#475569',
  border: '#CBD5E1',
} as const;

export function r2(n: number): number {
  return Number(n.toFixed(2));
}

export function CueReveal({
  show,
  y = 14,
  className = '',
  style,
  children,
}: {
  show: boolean;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: `translate3d(0, ${show ? 0 : y}px, 0)`,
        pointerEvents: show ? 'auto' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function ThinkTimerPill({
  remainingSec,
  totalSec = 5,
  label = 'Düşünme süresi',
}: {
  remainingSec: number;
  totalSec?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(totalSec, remainingSec));
  const display = Math.max(1, Math.ceil(clamped));
  const ratio = clamp01(clamped / Math.max(1, totalSec));
  return (
    <div
      className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-amber-50 border-2 border-amber-400 shadow-sm"
      style={{ height: 48 }}
    >
      <div className="w-7 h-7 rounded-full bg-amber-500 text-white font-black text-[16px] flex items-center justify-center shrink-0">
        {display}
      </div>
      <div className="text-[18px] font-bold text-amber-950 whitespace-nowrap">{label}</div>
      <div className="w-20 h-2.5 rounded-full bg-amber-200 overflow-hidden shrink-0">
        <div
          className="h-full bg-amber-500 rounded-full"
          style={{ width: `${Math.round(ratio * 100)}%` }}
        />
      </div>
    </div>
  );
}

export type HighlightOrgan =
  | 'none'
  | 'nose'
  | 'pharynx'
  | 'larynx'
  | 'trachea'
  | 'bronchi'
  | 'lungs'
  | 'right-lung'
  | 'left-lung'
  | 'heart'
  | 'diaphragm'
  | 'all';

/**
 * Reusable anatomical torso + respiratory system vector diagram.
 * Scientific accuracy: right lung (viewer's left) has 3 lobes and is larger;
 * left lung (viewer's right) has 2 lobes and cardiac notch for the heart.
 */
export function RespiratorySystemSvg({
  highlight = 'none',
  breathAmount = 0,
  showLobes = false,
  showHeart = false,
  showDiaphragm = true,
  showParticles = false,
  particleMode = 'o2',
  particleProgress = 0,
  damaged = false,
  className = 'w-full h-full',
}: {
  highlight?: HighlightOrgan;
  breathAmount?: number; // 0 = rest, 1 = full inhale
  showLobes?: boolean;
  showHeart?: boolean;
  showDiaphragm?: boolean;
  showParticles?: boolean;
  particleMode?: 'o2' | 'co2' | 'both';
  particleProgress?: number;
  damaged?: boolean;
  className?: string;
}) {
  const b = clamp01(breathAmount);
  const lungScaleX = r2(1 + b * 0.08);
  const lungScaleY = r2(1 + b * 0.06);
  const diaphragmY = r2(lerp(0, 18, b));
  const diaphragmCtrlY = r2(lerp(332, 368, b));

  const isOn = (organ: HighlightOrgan) =>
    highlight === 'all' || highlight === organ;

  const lungFill = damaged ? SS_COLORS.lungDamagedLight : '#F9A8B8';
  const lungStroke = damaged ? '#57534E' : '#BE185D';

  const pt = clamp01(particleProgress);
  const particles = [0, 0.25, 0.5, 0.75];

  return (
    <svg viewBox="0 0 420 440" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ss-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="ss-lung-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={damaged ? '#A8A29E' : '#FDA4AF'} />
          <stop offset="100%" stopColor={damaged ? '#78716C' : '#F472B6'} />
        </linearGradient>
      </defs>

      {/* Translucent human upper body silhouette */}
      <path
        d="M210 22 C182 22 162 42 162 72 C162 94 173 114 186 122 L186 146 C132 154 78 176 68 230 L56 392 C55 410 68 422 86 422 L334 422 C352 422 365 410 364 392 L352 230 C342 176 288 154 234 146 L234 122 C247 114 258 94 258 72 C258 42 238 22 210 22 Z"
        fill="url(#ss-body-grad)"
        stroke="#94A3B8"
        strokeWidth="2.5"
      />

      {/* Soft ribcage guide arcs */}
      <g opacity={0.35 + b * 0.25} stroke="#64748B" strokeWidth="2.2" fill="none">
        {[0, 1, 2, 3].map((i) => {
          const y = 212 + i * 28;
          const spread = r2(b * 6);
          return (
            <React.Fragment key={i}>
              <path d={`M196 ${y} Q${126 - spread} ${y + 2} ${112 - spread} ${y + 18}`} />
              <path d={`M224 ${y} Q${294 + spread} ${y + 2} ${308 + spread} ${y + 18}`} />
            </React.Fragment>
          );
        })}
      </g>

      {/* Nose & upper airway */}
      <path
        d="M196 64 C202 58 218 58 224 64 C228 74 224 88 210 92 C196 88 192 74 196 64 Z"
        fill={isOn('nose') ? '#38BDF8' : '#BAE6FD'}
        stroke={isOn('nose') ? '#0369A1' : '#0284C7'}
        strokeWidth={isOn('nose') ? 3 : 2}
      />
      {/* Pharynx */}
      <rect
        x="200"
        y="92"
        width="20"
        height="26"
        rx="6"
        fill={isOn('pharynx') ? '#2DD4BF' : '#BAE6FD'}
        stroke={isOn('pharynx') ? '#0F766E' : '#0284C7'}
        strokeWidth={isOn('pharynx') ? 3 : 2}
      />
      {/* Larynx */}
      <rect
        x="196"
        y="118"
        width="28"
        height="20"
        rx="7"
        fill={isOn('larynx') ? '#60A5FA' : '#93C5FD'}
        stroke={isOn('larynx') ? '#1D4ED8' : '#0369A1'}
        strokeWidth={isOn('larynx') ? 3 : 2}
      />

      {/* Trachea with cartilage rings */}
      <rect
        x="200"
        y="138"
        width="20"
        height="72"
        rx="6"
        fill={isOn('trachea') ? '#7DD3FC' : '#BAE6FD'}
        stroke={isOn('trachea') ? '#0369A1' : '#0284C7'}
        strokeWidth={isOn('trachea') ? 3 : 2}
      />
      {[148, 160, 172, 184, 196].map((ry) => (
        <line
          key={ry}
          x1="201"
          y1={ry}
          x2="219"
          y2={ry}
          stroke={isOn('trachea') ? '#1E3A8A' : '#475569'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}

      {/* Bronchi */}
      <path
        d="M206 206 C192 222 174 236 154 248"
        fill="none"
        stroke={isOn('bronchi') ? '#0284C7' : '#38BDF8'}
        strokeWidth={isOn('bronchi') ? 10 : 8}
        strokeLinecap="round"
      />
      <path
        d="M214 206 C228 222 246 236 266 248"
        fill="none"
        stroke={isOn('bronchi') ? '#0284C7' : '#38BDF8'}
        strokeWidth={isOn('bronchi') ? 10 : 8}
        strokeLinecap="round"
      />

      {/* Right Lung (anatomical right = viewer left, 3 lobes, larger) */}
      <g
        style={{
          transformOrigin: '165px 270px',
          transform: `scale(${lungScaleX}, ${lungScaleY})`,
        }}
      >
        <path
          d="M192 208 C154 208 112 232 104 282 C98 318 106 346 130 350 C156 354 184 344 192 326 Z"
          fill="url(#ss-lung-grad)"
          stroke={isOn('lungs') || isOn('right-lung') ? '#9D174D' : lungStroke}
          strokeWidth={isOn('lungs') || isOn('right-lung') ? 3.5 : 2.2}
          opacity={highlight === 'left-lung' ? 0.45 : 0.96}
        />
        {showLobes && (
          <g stroke="#9D174D" strokeWidth="2.4" strokeDasharray="5 4" fill="none">
            <path d="M108 262 Q150 256 190 264" />
            <path d="M104 304 Q148 296 190 306" />
          </g>
        )}
        {/* Inner bronchioles */}
        <g stroke="#FFF1F2" strokeWidth="2" strokeLinecap="round" opacity="0.65" fill="none">
          <path d="M174 236 L146 254 L126 270" />
          <path d="M158 248 L150 286 L134 316" />
          <path d="M166 266 L174 302" />
        </g>
      </g>

      {/* Left Lung (anatomical left = viewer right, 2 lobes, cardiac notch) */}
      <g
        style={{
          transformOrigin: '255px 270px',
          transform: `scale(${lungScaleX}, ${lungScaleY})`,
        }}
      >
        <path
          d="M228 208 C266 208 308 232 316 282 C322 318 314 346 290 350 C266 354 246 346 238 332 C246 318 246 292 228 278 Z"
          fill={lungFill}
          stroke={isOn('lungs') || isOn('left-lung') ? '#9D174D' : lungStroke}
          strokeWidth={isOn('lungs') || isOn('left-lung') ? 3.5 : 2.2}
          opacity={highlight === 'right-lung' ? 0.45 : 0.96}
        />
        {showLobes && (
          <path
            d="M234 276 Q272 268 314 282"
            stroke="#9D174D"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            fill="none"
          />
        )}
        <g stroke="#FFF1F2" strokeWidth="2" strokeLinecap="round" opacity="0.65" fill="none">
          <path d="M246 236 L274 254 L294 270" />
          <path d="M262 248 L272 288 L286 318" />
        </g>
      </g>

      {/* Heart positioned at left cardiac notch */}
      {(showHeart || highlight === 'heart') && (
        <path
          d="M228 286 C216 274 202 286 208 304 C214 322 228 332 232 336 C236 332 250 322 256 304 C262 286 244 274 232 286 Z"
          fill="#E11D48"
          stroke={isOn('heart') ? '#881337' : '#9F1239'}
          strokeWidth={isOn('heart') ? 3.5 : 2}
        />
      )}

      {/* Diaphragm */}
      {showDiaphragm && (
        <path
          d={`M100 ${366 + diaphragmY} Q210 ${diaphragmCtrlY} 320 ${366 + diaphragmY}`}
          fill="none"
          stroke={isOn('diaphragm') ? '#B45309' : '#D97706'}
          strokeWidth={isOn('diaphragm') ? 11 : 8}
          strokeLinecap="round"
        />
      )}

      {/* Flowing O2 / CO2 particles */}
      {showParticles &&
        particles.map((offset, idx) => {
          const p = (pt + offset) % 1;
          const isCo2 = particleMode === 'co2' || (particleMode === 'both' && idx % 2 === 1);
          const t = isCo2 ? 1 - p : p;
          const py = r2(lerp(56, 250, t));
          const px = r2(
            t < 0.72
              ? 210 + Math.sin(t * Math.PI * 3 + idx) * 4
              : lerp(210, idx % 2 === 0 ? 156 : 264, (t - 0.72) / 0.28)
          );
          return (
            <circle
              key={`p-${idx}`}
              cx={px}
              cy={py}
              r={isCo2 ? 5.5 : 6}
              fill={isCo2 ? SS_COLORS.co2 : SS_COLORS.o2}
              stroke="#FFFFFF"
              strokeWidth="1.5"
              opacity={t > 0.04 && t < 0.96 ? 1 : 0}
            />
          );
        })}
    </svg>
  );
}

/**
 * Side anatomical cross-section of nose, pharynx, larynx (with vocal cords), and trachea.
 */
export function NoseAirwayCrossSectionSvg({
  highlightStage = 'none',
  flowProgress = 0,
  showVocalVibration = false,
  className = 'w-full h-full',
}: {
  highlightStage?: 'none' | 'hairs' | 'mucus' | 'capillaries' | 'pharynx' | 'larynx' | 'trachea';
  flowProgress?: number;
  showVocalVibration?: boolean;
  className?: string;
}) {
  const f = clamp01(flowProgress);
  const vib = showVocalVibration ? r2(Math.sin(f * Math.PI * 10) * 3.5) : 0;
  const airDotX = (t: number) => r2(t < 0.45 ? lerp(64, 240, t / 0.45) : 244 + Math.sin(t * Math.PI * 4) * 3);
  const airDotY = (t: number) =>
    r2(t < 0.45 ? lerp(138, 128, t / 0.45) : lerp(128, 355, (t - 0.45) / 0.55));

  return (
    <svg viewBox="0 0 420 390" className={className} aria-hidden="true">
      {/* Head profile silhouette */}
      <path
        d="M110 40 C220 26 328 74 334 188 C338 258 310 326 286 376 L158 376 L160 286 C158 262 126 266 116 244 C108 228 118 214 106 202 C94 190 112 178 108 164 L78 148 C68 142 74 128 88 122 L116 106 Z"
        fill="#FEF3E7"
        stroke="#C29B7B"
        strokeWidth="2.5"
      />

      {/* Nasal cavity */}
      <path
        d="M94 134 C124 108 188 100 244 122 C264 130 272 152 266 186 L264 366 L224 366 L224 186 C224 166 208 162 186 164 C150 168 116 162 94 148 Z"
        fill="#E0F2FE"
        stroke="#0284C7"
        strokeWidth="2.5"
      />

      {/* Nasal hairs (dust filter) */}
      <g
        stroke={highlightStage === 'hairs' ? '#0F172A' : '#475569'}
        strokeWidth={highlightStage === 'hairs' ? 3 : 2}
        strokeLinecap="round"
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 104 + i * 8;
          return (
            <React.Fragment key={i}>
              <line x1={x} y1="152" x2={x + 4} y2="140" />
              <line x1={x + 3} y1="126" x2={x + 7} y2="136" />
            </React.Fragment>
          );
        })}
      </g>
      {/* Dust particles trapped by hairs */}
      {[0, 1, 2].map((i) => (
        <circle
          key={`dust-${i}`}
          cx={112 + i * 10}
          cy={141 - (i % 2) * 5}
          r={highlightStage === 'hairs' ? 4.5 : 3.2}
          fill="#78716C"
          opacity={highlightStage === 'hairs' ? 1 : 0.65}
        />
      ))}

      {/* Mucus moist lining */}
      <path
        d="M138 114 C168 106 206 108 232 122"
        fill="none"
        stroke={highlightStage === 'mucus' ? '#0D9488' : '#5EEAD4'}
        strokeWidth={highlightStage === 'mucus' ? 9 : 5}
        strokeLinecap="round"
      />

      {/* Warming capillaries */}
      <g
        stroke={highlightStage === 'capillaries' ? '#DC2626' : '#F87171'}
        strokeWidth={highlightStage === 'capillaries' ? 3.5 : 2}
        fill="none"
      >
        <path d="M156 158 Q174 146 192 158" />
        <path d="M178 162 Q196 150 214 162" />
        <path d="M158 124 Q182 134 206 126" />
      </g>

      {/* Pharynx highlight zone */}
      <rect
        x="224"
        y="174"
        width="40"
        height="54"
        rx="8"
        fill={highlightStage === 'pharynx' ? 'rgba(13, 148, 136, 0.35)' : 'rgba(56, 189, 248, 0.14)'}
        stroke={highlightStage === 'pharynx' ? '#0F766E' : 'transparent'}
        strokeWidth="2.5"
      />

      {/* Larynx highlight zone + vocal cords */}
      <rect
        x="222"
        y="234"
        width="44"
        height="48"
        rx="10"
        fill={highlightStage === 'larynx' ? 'rgba(37, 99, 235, 0.28)' : 'rgba(56, 189, 248, 0.12)'}
        stroke={highlightStage === 'larynx' ? '#1D4ED8' : 'transparent'}
        strokeWidth="2.5"
      />
      <path
        d={`M226 254 Q244 ${254 + vib} 262 254`}
        stroke={highlightStage === 'larynx' || showVocalVibration ? '#1D4ED8' : '#64748B'}
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M226 264 Q244 ${264 - vib} 262 264`}
        stroke={highlightStage === 'larynx' || showVocalVibration ? '#1D4ED8' : '#64748B'}
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Trachea cartilage rings */}
      {[294, 310, 326, 342, 358].map((y) => (
        <line
          key={y}
          x1="224"
          y1={y}
          x2="264"
          y2={y}
          stroke={highlightStage === 'trachea' ? '#0F766E' : '#64748B'}
          strokeWidth={highlightStage === 'trachea' ? 4.5 : 3}
          strokeLinecap="round"
        />
      ))}

      {/* Traveling air particles */}
      {[0, 0.22, 0.44, 0.66, 0.85].map((off, i) => {
        const t = (f + off) % 1;
        return (
          <circle
            key={`air-${i}`}
            cx={airDotX(t)}
            cy={airDotY(t)}
            r="5.5"
            fill={SS_COLORS.o2}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        );
      })}
    </svg>
  );
}

/**
 * Reusable Alveolus & Capillary cross-section with directional O2 and CO2 gas exchange.
 */
export function AlveolusGasExchangeSvg({
  o2Progress = 0,
  co2Progress = 0,
  highlightCapillary = false,
  className = 'w-full h-full',
}: {
  o2Progress?: number; // 0..1 O2 moving alveolus -> capillary
  co2Progress?: number; // 0..1 CO2 moving capillary -> alveolus
  highlightCapillary?: boolean;
  className?: string;
}) {
  const o2t = easeOutCubic(clamp01(o2Progress));
  const co2t = easeOutCubic(clamp01(co2Progress));

  return (
    <svg viewBox="0 0 560 360" className={className} aria-hidden="true">
      {/* Bronchiole stem */}
      <rect x="24" y="142" width="110" height="58" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />

      {/* Alveolus air sac */}
      <circle cx="242" cy="171" r="122" fill="#F0F9FF" stroke="#0284C7" strokeWidth="5" />
      <circle cx="242" cy="171" r="110" fill="none" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="6 6" />
      <text x="210" y="106" textAnchor="middle" fill="#0369A1" fontSize="22" fontWeight="800">
        Alveol
      </text>

      {/* Thin capillary blood vessel wrapping around the right side */}
      <path
        d="M362 42 C448 82 468 248 362 302"
        fill="none"
        stroke={highlightCapillary ? '#DC2626' : '#EF4444'}
        strokeWidth="44"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        d="M362 42 C448 82 468 248 362 302"
        fill="none"
        stroke={highlightCapillary ? '#B91C1C' : '#DC2626'}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M342 66 C408 102 424 232 342 276"
        fill="none"
        stroke="#DC2626"
        strokeWidth="2.5"
        strokeDasharray="6 4"
      />
      <text x="488" y="176" textAnchor="middle" fill="#991B1B" fontSize="20" fontWeight="800">
        Kılcal
      </text>
      <text x="488" y="200" textAnchor="middle" fill="#991B1B" fontSize="20" fontWeight="800">
        damar
      </text>

      {/* O2 direction arrow (Alveolus -> Blood) */}
      <g opacity={o2t > 0.02 ? 1 : 0.2}>
        <line x1="258" y1="146" x2={r2(lerp(270, 396, o2t))} y2="146" stroke={SS_COLORS.o2} strokeWidth="5" strokeLinecap="round" />
        {o2t > 0.3 && (
          <polygon points="396,136 414,146 396,156" fill={SS_COLORS.o2} />
        )}
        <text x="325" y="114" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="800">
          O₂ → Kan
        </text>
      </g>

      {/* CO2 direction arrow (Blood -> Alveolus) */}
      <g opacity={co2t > 0.02 ? 1 : 0.2}>
        <line x1="408" y1="214" x2={r2(lerp(396, 266, co2t))} y2="214" stroke={SS_COLORS.co2} strokeWidth="5" strokeLinecap="round" />
        {co2t > 0.3 && (
          <polygon points="266,204 248,214 266,224" fill={SS_COLORS.co2} />
        )}
        <text x="325" y="256" textAnchor="middle" fill="#C2410C" fontSize="18" fontWeight="800">
          CO₂ → Alveol
        </text>
      </g>

      {/* O2 particles crossing */}
      {[0, 0.35, 0.7].map((d, i) => {
        const t = clamp01((o2t - d * 0.25) / 0.75);
        return (
          <circle
            key={`o2-${i}`}
            cx={r2(lerp(205 + i * 24, 412, t))}
            cy={r2(146 + (i - 1) * 14)}
            r="9"
            fill={SS_COLORS.o2}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        );
      })}

      {/* CO2 particles crossing */}
      {[0, 0.35, 0.7].map((d, i) => {
        const t = clamp01((co2t - d * 0.25) / 0.75);
        return (
          <circle
            key={`co2-${i}`}
            cx={r2(lerp(414, 214 + i * 18, t))}
            cy={r2(214 + (i - 1) * 14)}
            r="8.5"
            fill={SS_COLORS.co2}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}
