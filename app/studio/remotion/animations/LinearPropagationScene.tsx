'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { AnimatedRay } from '../components/AnimatedRay';
import { SceneChrome } from '../components/SceneChrome';

export const LinearPropagationScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;

  const sourceProgress = spring({ frame, fps, config: { damping: 14 } });
  const radialProgress = interpolate(frame * speed, [8, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const seeingIncidentProgress = interpolate(frame * speed, [42, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const seeingReflectedProgress = interpolate(frame * speed, [82, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulsePhase = ((frame * speed) % 45) / 45;

  // Radial source on left side
  const sunPos = { x: 380, y: 470 };
  const rayCount = Math.max(4, Math.min(8, scene.params.rayCount || 6));
  const radialAngles = Array.from({ length: rayCount }, (_, i) => -75 + (150 / (rayCount - 1)) * i);

  // Right side: Seeing mechanism + Moon example
  const lampPos = { x: 980, y: 310 };
  const objectPos = { x: 1250, y: 590 };
  const eyePos = { x: 1560, y: 340 };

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
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left Card: Linear Propagation */}
        <rect
          x="90"
          y="210"
          width="660"
          height="570"
          rx="24"
          fill="rgba(15, 28, 56, 0.55)"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="2"
        />
        <text x="130" y="262" fill="#22D3EE" fontSize="24" fontWeight="700">
          Işık Her Yöne Doğrusal Yayılır
        </text>

        {/* Sun / Light Source */}
        <circle cx={sunPos.x} cy={sunPos.y} r={115 * sourceProgress} fill="url(#sunGlow)" />
        <circle
          cx={sunPos.x}
          cy={sunPos.y}
          r={48 * sourceProgress}
          fill="#FEF08A"
          stroke="#F59E0B"
          strokeWidth="4"
        />

        {radialAngles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const from = { x: sunPos.x + Math.cos(rad) * 58, y: sunPos.y + Math.sin(rad) * 58 };
          const to = { x: sunPos.x + Math.cos(rad) * 285, y: sunPos.y + Math.sin(rad) * 285 };
          return (
            <AnimatedRay
              key={idx}
              from={from}
              to={to}
              progress={radialProgress}
              color={scene.params.incidentColor}
              strokeWidth={5}
              pulsePhase={pulsePhase}
            />
          );
        })}

        {scene.params.showLabels && (
          <text x={sunPos.x} y={sunPos.y + 84} textAnchor="middle" fill="#FEF08A" fontSize="21" fontWeight="700">
            Işık Kaynağı
          </text>
        )}

        {/* Right Card: Seeing & Reflection */}
        <rect
          x="810"
          y="210"
          width="1020"
          height="570"
          rx="24"
          fill="rgba(15, 28, 56, 0.55)"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="2"
        />
        <text x="850" y="262" fill="#22D3EE" fontSize="24" fontWeight="700">
          Görme Olayı: Yansıyan Işık Göze Ulaşır
        </text>

        {/* Light source (Sun / Lamp) */}
        <circle cx={lampPos.x} cy={lampPos.y} r="36" fill="#FEF08A" stroke="#F59E0B" strokeWidth="3" />
        <text x={lampPos.x} y={lampPos.y - 52} textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="600">
          {scene.params.showMoonExample ? 'Güneş' : 'Işık Kaynağı'}
        </text>

        {/* Object / Moon */}
        <circle
          cx={objectPos.x}
          cy={objectPos.y}
          r="56"
          fill={scene.params.showMoonExample ? '#CBD5E1' : '#38BDF8'}
          stroke="#94A3B8"
          strokeWidth="3"
        />
        {scene.params.showMoonExample && (
          <>
            <circle cx={objectPos.x - 18} cy={objectPos.y - 12} r="10" fill="#94A3B8" opacity="0.55" />
            <circle cx={objectPos.x + 16} cy={objectPos.y + 18} r="14" fill="#94A3B8" opacity="0.45" />
          </>
        )}
        <text x={objectPos.x} y={objectPos.y + 92} textAnchor="middle" fill="#E2E8F0" fontSize="21" fontWeight="700">
          {scene.params.showMoonExample ? 'Ay (Işık Kaynağı Değildir)' : 'Cisim'}
        </text>

        {/* Incident Ray: Source -> Object */}
        <AnimatedRay
          from={{ x: lampPos.x + 28, y: lampPos.y + 28 }}
          to={{ x: objectPos.x - 38, y: objectPos.y - 42 }}
          progress={seeingIncidentProgress}
          color={scene.params.incidentColor}
          strokeWidth={6}
          pulsePhase={pulsePhase}
        />

        {/* Reflected Ray: Object -> Eye */}
        <AnimatedRay
          from={{ x: objectPos.x + 42, y: objectPos.y - 36 }}
          to={{ x: eyePos.x - 48, y: eyePos.y + 24 }}
          progress={seeingReflectedProgress}
          color={scene.params.reflectedColor}
          strokeWidth={6}
          pulsePhase={pulsePhase}
        />

        {/* Observer Eye */}
        <g transform={`translate(${eyePos.x}, ${eyePos.y})`}>
          <path
            d="M -45 0 Q 0 -36 45 0 Q 0 36 -45 0 Z"
            fill="#F8FAFC"
            stroke="#22D3EE"
            strokeWidth="3"
          />
          <circle cx="0" cy="0" r="15" fill="#0284C7" />
          <circle cx="0" cy="0" r="7" fill="#0F172A" />
          <circle cx="-4" cy="-4" r="3" fill="#FFFFFF" />
          <text x="0" y="64" textAnchor="middle" fill="#22D3EE" fontSize="21" fontWeight="700">
            Göz (Dünya)
          </text>
        </g>

        {scene.params.showLabels && (
          <>
            <text x="1030" y="485" fill={scene.params.incidentColor} fontSize="20" fontWeight="600">
              Gelen Işın
            </text>
            <text x="1420" y="505" fill={scene.params.reflectedColor} fontSize="20" fontWeight="600">
              Yansıyan Işın
            </text>
          </>
        )}
      </svg>
    </SceneChrome>
  );
};
