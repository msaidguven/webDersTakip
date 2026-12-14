'use client';
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { computeReflectionGeometry } from '../../utils/physicsMath';
import { AnimatedRay } from '../components/AnimatedRay';
import { SceneChrome } from '../components/SceneChrome';

export const SpecularReflectionScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;

  const mirrorY = 670;
  const angleDeg = Math.max(10, Math.min(68, scene.params.incidenceAngleDeg || 42));
  const rayCount = Math.max(2, Math.min(5, scene.params.rayCount || 3));

  const hitXs = Array.from({ length: rayCount }, (_, i) => {
    const span = 420;
    const start = 960 - span / 2;
    return rayCount === 1 ? 960 : start + (span / (rayCount - 1)) * i;
  });

  const incidentProgress = interpolate(frame * speed, [10, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reflectedProgress = interpolate(frame * speed, [62, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulsePhase = ((frame * speed) % 50) / 50;

  return (
    <SceneChrome scene={scene}>
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          transform: `translate(${ox}px, ${oy}px) scale(${scale})`,
          transformOrigin: '960px 540px',
        }}
      >
        <defs>
          <linearGradient id="mirrorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Polished Flat Mirror */}
        <rect x="420" y={mirrorY} width="1080" height="16" rx="6" fill="url(#mirrorGrad)" />
        {/* Mirror hatching underneath to indicate reflective back */}
        {Array.from({ length: 34 }, (_, i) => {
          const x = 440 + i * 32;
          return (
            <line
              key={i}
              x1={x}
              y1={mirrorY + 16}
              x2={x - 16}
              y2={mirrorY + 34}
              stroke="#475569"
              strokeWidth="2.5"
            />
          );
        })}

        <text x="960" y={mirrorY + 68} textAnchor="middle" fill="#94A3B8" fontSize="24" fontWeight="700">
          Parlak ve Düzgün Yüzey (Düzlem Ayna)
        </text>

        {/* Parallel Incident & Parallel Reflected Rays */}
        {hitXs.map((hx, i) => {
          const geo = computeReflectionGeometry(hx, mirrorY, angleDeg, 350, 260, 80, 0);
          return (
            <g key={i}>
              <AnimatedRay
                from={geo.incidentStart}
                to={geo.hitPoint}
                progress={incidentProgress}
                color={scene.params.incidentColor}
                strokeWidth={5.5}
                pulsePhase={pulsePhase}
              />
              <AnimatedRay
                from={geo.hitPoint}
                to={geo.reflectedEnd}
                progress={reflectedProgress}
                color={scene.params.reflectedColor}
                strokeWidth={5.5}
                pulsePhase={pulsePhase}
              />
              {incidentProgress >= 0.98 && (
                <circle cx={hx} cy={mirrorY} r="7" fill="#FFFFFF" opacity="0.9" />
              )}
            </g>
          );
        })}

        {scene.params.showLabels && (
          <>
            <rect
              x="440"
              y="265"
              width="270"
              height="48"
              rx="12"
              fill="rgba(254, 240, 138, 0.12)"
              stroke="rgba(254, 240, 138, 0.45)"
            />
            <text x="575" y="297" textAnchor="middle" fill={scene.params.incidentColor} fontSize="22" fontWeight="700">
              Paralel Gelen Işınlar
            </text>

            <rect
              x="1205"
              y="265"
              width="290"
              height="48"
              rx="12"
              fill="rgba(34, 211, 238, 0.14)"
              stroke="rgba(34, 211, 238, 0.45)"
            />
            <text x="1350" y="297" textAnchor="middle" fill={scene.params.reflectedColor} fontSize="22" fontWeight="700">
              Paralel Yansıyan Işınlar
            </text>

            <rect
              x="795"
              y="218"
              width="330"
              height="44"
              rx="999"
              fill="rgba(52, 211, 153, 0.15)"
              stroke="rgba(52, 211, 153, 0.5)"
            />
            <text x="960" y="247" textAnchor="middle" fill="#34D399" fontSize="21" fontWeight="700">
              ✓ Net Görüntü Oluşur
            </text>
          </>
        )}
      </svg>
    </SceneChrome>
  );
};
