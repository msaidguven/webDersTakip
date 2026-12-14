'use client';
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { AnimatedRay } from '../components/AnimatedRay';
import { SceneChrome } from '../components/SceneChrome';

export const PerpendicularRayScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;

  const mirrorY = 690;
  const hitX = 960;
  const topY = 265;

  const downProgress = interpolate(frame * speed, [10, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const returnProgress = interpolate(frame * speed, [72, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulsePhase = ((frame * speed) % 45) / 45;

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
          <linearGradient id="mirrorBar5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Horizontal Mirror */}
        <rect x="440" y={mirrorY} width="1040" height="16" rx="6" fill="url(#mirrorBar5)" />
        {Array.from({ length: 32 }, (_, i) => {
          const x = 460 + i * 32;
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

        {/* Normal Line (N) */}
        {scene.params.showNormal && (
          <line
            x1={hitX}
            y1={topY - 35}
            x2={hitX}
            y2={mirrorY}
            stroke="#94A3B8"
            strokeWidth="4"
            strokeDasharray="12 10"
          />
        )}

        {/* 90 deg indicator between ray and mirror */}
        <path
          d={`M ${hitX} ${mirrorY - 28} L ${hitX + 28} ${mirrorY - 28} L ${hitX + 28} ${mirrorY}`}
          fill="none"
          stroke="#A78BFA"
          strokeWidth="3"
        />
        <text x={hitX + 42} y={mirrorY - 12} fill="#A78BFA" fontSize="20" fontWeight="700">
          90° (Yüzeye Dik)
        </text>

        {/* Incident Ray straight down along Normal */}
        <AnimatedRay
          from={{ x: hitX, y: topY }}
          to={{ x: hitX, y: mirrorY }}
          progress={downProgress}
          color={scene.params.incidentColor}
          strokeWidth={7}
          pulsePhase={pulsePhase}
        />

        {/* Reflected Ray straight back up along Normal (slight visual offset or overlapping arrow) */}
        <AnimatedRay
          from={{ x: hitX, y: mirrorY }}
          to={{ x: hitX, y: topY }}
          progress={returnProgress}
          color={scene.params.reflectedColor}
          strokeWidth={5}
          pulsePhase={pulsePhase}
        />

        {/* Hit point flash */}
        {downProgress >= 0.98 && (
          <circle cx={hitX} cy={mirrorY} r="12" fill="#FFFFFF" stroke="#22D3EE" strokeWidth="3" />
        )}

        {/* Angle Callout Boxes */}
        {scene.params.showAngles && (
          <g>
            <rect
              x="510"
              y="330"
              width="310"
              height="115"
              rx="16"
              fill="rgba(15, 28, 56, 0.85)"
              stroke={scene.params.incidentColor}
              strokeWidth="2"
            />
            <text x="535" y="372" fill={scene.params.incidentColor} fontSize="22" fontWeight="800">
              Gelme Açısı = 0°
            </text>
            <text x="535" y="408" fill="#CBD5E1" fontSize="18">
              Işın normal ile 0° açı yapar.
            </text>

            <rect
              x="1100"
              y="330"
              width="330"
              height="115"
              rx="16"
              fill="rgba(15, 28, 56, 0.85)"
              stroke={scene.params.reflectedColor}
              strokeWidth="2"
            />
            <text x="1125" y="372" fill={scene.params.reflectedColor} fontSize="22" fontWeight="800">
              Yansıma Açısı = 0°
            </text>
            <text x="1125" y="408" fill="#CBD5E1" fontSize="18">
              Kendi üzerinden geri döner.
            </text>
          </g>
        )}

        {scene.params.showLabels && (
          <text x={hitX} y={topY - 52} textAnchor="middle" fill="#F1F5F9" fontSize="22" fontWeight="800">
            Yüzey Normali (N) · Dik Gelen Işın
          </text>
        )}
      </svg>
    </SceneChrome>
  );
};
