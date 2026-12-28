'use client';

import React from 'react';
import { clamp01, easeInOutCubic, lerp } from '../../timeline';
import { ALL_UNITS, r2 } from './shared';

/**
 * Interactive 7-step diagonal staircase (km -> mm) with physical hopping ball/value
 * and curved jump arrows showing ×10 (down) or ÷10 (up).
 */
export function UnitStaircaseSvg({
  fromUnit,
  toUnit,
  hopProgress,
  mode,
  valueLabels,
  className = 'w-full h-[250px]',
}: {
  fromUnit: (typeof ALL_UNITS)[number];
  toUnit: (typeof ALL_UNITS)[number];
  /** 0..1 deterministic progress along the hops from `fromUnit` to `toUnit` */
  hopProgress: number;
  mode: 'down' | 'up';
  /** Value text shown inside the moving badge at each hop index (0..|to-from|) */
  valueLabels: string[];
  className?: string;
}) {
  const fromIdx = ALL_UNITS.indexOf(fromUnit);
  const toIdx = ALL_UNITS.indexOf(toUnit);
  const totalHops = Math.max(1, Math.abs(toIdx - fromIdx));
  const stepDir = toIdx >= fromIdx ? 1 : -1;

  const p = clamp01(hopProgress);
  const scaled = p * totalHops;
  const currentHop = Math.min(totalHops - 1, Math.floor(scaled));
  const localT = clamp01(scaled - currentHop);
  const easedT = easeInOutCubic(localT);

  const stepW = 104;
  const stepH = 26;
  const startX = 48;
  const startY = 58;

  const getStepCenter = (idx: number) => ({
    x: startX + idx * stepW + stepW / 2,
    y: startY + idx * stepH,
  });

  const cA = getStepCenter(fromIdx + currentHop * stepDir);
  const cB = getStepCenter(fromIdx + (currentHop + 1) * stepDir);
  const ballX = lerp(cA.x, cB.x, easedT);
  const arcLift = Math.sin(easedT * Math.PI) * 34;
  const ballY = lerp(cA.y, cB.y, easedT) - 24 - arcLift;

  const activeStepIdx =
    p >= 0.99 ? toIdx : fromIdx + (localT > 0.5 ? currentHop + 1 : currentHop) * stepDir;
  const labelIdx = Math.min(
    valueLabels.length - 1,
    p >= 0.99 ? totalHops : Math.round(scaled)
  );
  const activeValue = valueLabels[labelIdx] ?? valueLabels[0] ?? '';

  const accent = mode === 'down' ? '#059669' : '#D97706';
  const accentSoft = mode === 'down' ? '#D1FAE5' : '#FEF3C7';
  const opText = mode === 'down' ? '×10' : '÷10';

  return (
    <svg viewBox="0 0 820 265" className={className}>
      {/* Draw 7 steps */}
      {ALL_UNITS.map((u, idx) => {
        const x = startX + idx * stepW;
        const y = startY + idx * stepH;
        const isMinMax =
          idx >= Math.min(fromIdx, toIdx) && idx <= Math.max(fromIdx, toIdx);
        const isActive = idx === activeStepIdx;
        const isMeter = u === 'm';

        return (
          <g key={u}>
            {/* Step riser */}
            <rect
              x={x}
              y={y}
              width={stepW - 4}
              height={260 - y}
              rx="6"
              fill={
                isActive
                  ? accentSoft
                  : isMinMax
                    ? '#EFF6FF'
                    : isMeter
                      ? '#E0F2FE'
                      : '#F1F5F9'
              }
              stroke={
                isActive ? accent : isMinMax ? '#60A5FA' : isMeter ? '#3B82F6' : '#CBD5E1'
              }
              strokeWidth={isActive ? '3' : '1.8'}
            />
            {/* Top tread */}
            <rect
              x={x}
              y={y}
              width={stepW - 4}
              height="10"
              rx="4"
              fill={isActive ? accent : isMinMax ? '#3B82F6' : '#94A3B8'}
            />
            <text
              x={x + (stepW - 4) / 2}
              y={y + 34}
              textAnchor="middle"
              fill={isActive ? '#0F172A' : '#334155'}
              fontSize="20"
              fontWeight="900"
            >
              {u}
            </text>
          </g>
        );
      })}

      {/* Draw completed jump arcs */}
      {Array.from({ length: totalHops }).map((_, hIdx) => {
        const a = getStepCenter(fromIdx + hIdx * stepDir);
        const b = getStepCenter(fromIdx + (hIdx + 1) * stepDir);
        const midX = (a.x + b.x) / 2;
        const midY = Math.min(a.y, b.y) - 46;
        const shown = p > hIdx / totalHops + 0.02;
        if (!shown) return null;

        return (
          <g key={`arc-${hIdx}`}>
            <path
              d={`M ${r2(a.x)} ${r2(a.y - 10)} Q ${r2(midX)} ${r2(midY)} ${r2(b.x)} ${r2(b.y - 10)}`}
              fill="none"
              stroke={accent}
              strokeWidth="3"
              strokeDasharray="6 5"
            />
            <rect
              x={r2(midX - 24)}
              y={r2(midY - 10)}
              width="48"
              height="22"
              rx="8"
              fill={accent}
            />
            <text
              x={r2(midX)}
              y={r2(midY + 6)}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="900"
            >
              {opText}
            </text>
          </g>
        );
      })}

      {/* Moving value badge */}
      <g transform={`translate(${r2(ballX)}, ${r2(ballY)})`}>
        <rect
          x="-42"
          y="-16"
          width="84"
          height="32"
          rx="16"
          fill="#0F172A"
          stroke={accent}
          strokeWidth="3"
        />
        <text
          x="0"
          y="6"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="900"
        >
          {activeValue}
        </text>
      </g>
    </svg>
  );
}

/**
 * Physical zooming cone diagram showing 1 m -> 10 dm -> 10 cm -> 10 mm
 * with real geometric magnification trapezoids.
 */
export function ScaleZoomLadderSvg({
  dmProgress,
  cmProgress,
  mmProgress,
}: {
  dmProgress: number;
  cmProgress: number;
  mmProgress: number;
}) {
  const dmP = clamp01(dmProgress);
  const cmP = clamp01(cmProgress);
  const mmP = clamp01(mmProgress);

  return (
    <svg viewBox="0 0 640 310" className="w-full h-full">
      {/* Row 1: 1 m = 10 dm */}
      <text x="20" y="24" fill="#1E3A8A" fontSize="15" fontWeight="900">
        1 m = 10 dm
      </text>
      <rect x="20" y="34" width="600" height="44" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={`dm-${i}`}>
          <rect
            x={20 + i * 60}
            y="34"
            width="60"
            height="44"
            rx={i === 0 ? '8' : '0'}
            fill={i === 0 && dmP > 0.05 ? '#0284C7' : 'transparent'}
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <text
            x={50 + i * 60}
            y="61"
            textAnchor="middle"
            fill={i === 0 && dmP > 0.05 ? '#FFFFFF' : '#1E3A8A'}
            fontSize="12"
            fontWeight="800"
          >
            1 dm
          </text>
        </g>
      ))}

      {/* Magnification cone 1 -> 2 */}
      {dmP > 0.05 && (
        <polygon
          points={`20,78 80,78 ${r2(lerp(80, 620, dmP))},138 20,138`}
          fill="#0284C7"
          opacity={r2(0.14 * dmP)}
        />
      )}

      {/* Row 2: 1 dm = 10 cm */}
      {dmP > 0.05 && (
        <g opacity={r2(Math.min(1, dmP * 1.4))}>
          <text x="20" y="128" fill="#0369A1" fontSize="15" fontWeight="900">
            1 dm = 10 cm
          </text>
          <rect
            x="20"
            y="138"
            width={r2(lerp(60, 600, dmP))}
            height="44"
            rx="8"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="2.5"
          />
          {dmP > 0.5 &&
            Array.from({ length: 10 }).map((_, i) => (
              <g key={`cm-${i}`}>
                <rect
                  x={20 + i * 60}
                  y="138"
                  width="60"
                  height="44"
                  rx={i === 0 ? '8' : '0'}
                  fill={i === 0 && cmP > 0.05 ? '#059669' : 'transparent'}
                  stroke="#0284C7"
                  strokeWidth="1.5"
                />
                <text
                  x={50 + i * 60}
                  y="165"
                  textAnchor="middle"
                  fill={i === 0 && cmP > 0.05 ? '#FFFFFF' : '#0369A1'}
                  fontSize="12"
                  fontWeight="800"
                >
                  1 cm
                </text>
              </g>
            ))}
        </g>
      )}

      {/* Magnification cone 2 -> 3 */}
      {mmP > 0.05 && (
        <polygon
          points={`20,182 80,182 ${r2(lerp(80, 620, mmP))},242 20,242`}
          fill="#059669"
          opacity={r2(0.14 * mmP)}
        />
      )}

      {/* Row 3: 1 cm = 10 mm */}
      {mmP > 0.05 && (
        <g opacity={r2(Math.min(1, mmP * 1.4))}>
          <text x="20" y="232" fill="#047857" fontSize="15" fontWeight="900">
            1 cm = 10 mm
          </text>
          <rect
            x="20"
            y="242"
            width={r2(lerp(60, 600, mmP))}
            height="44"
            rx="8"
            fill="#D1FAE5"
            stroke="#059669"
            strokeWidth="2.5"
          />
          {mmP > 0.5 &&
            Array.from({ length: 10 }).map((_, i) => (
              <g key={`mm-${i}`}>
                <line
                  x1={20 + i * 60}
                  y1="242"
                  x2={20 + i * 60}
                  y2="286"
                  stroke="#059669"
                  strokeWidth="1.5"
                />
                <text
                  x={50 + i * 60}
                  y="269"
                  textAnchor="middle"
                  fill="#065F46"
                  fontSize="11"
                  fontWeight="900"
                >
                  1 mm
                </text>
              </g>
            ))}
        </g>
      )}
    </svg>
  );
}
