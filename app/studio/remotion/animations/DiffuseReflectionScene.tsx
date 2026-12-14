'use client';
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { buildRoughSurfaceProfile, computeReflectionGeometry } from '../../utils/physicsMath';
import { AnimatedRay } from '../components/AnimatedRay';
import { SceneChrome } from '../components/SceneChrome';

export const DiffuseReflectionScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;
  const compare = scene.params.showComparison;

  const incidentProgress = interpolate(frame * speed, [10, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reflectedProgress = interpolate(frame * speed, [65, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulsePhase = ((frame * speed) % 50) / 50;

  const baseY = 685;
  const roughStartX = compare ? 995 : 590;
  const roughEndX = compare ? 1745 : 1340;
  const rough = buildRoughSurfaceProfile(roughStartX, roughEndX, baseY);

  // Specular mini comparison on the left if compare === true
  const specHitXs = [330, 470, 610];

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
        {compare && (
          <g>
            {/* Left Box: Düzgün Yansıma */}
            <rect
              x="120"
              y="215"
              width="740"
              height="565"
              rx="22"
              fill="rgba(15, 28, 56, 0.55)"
              stroke="rgba(52, 211, 153, 0.35)"
              strokeWidth="2"
            />
            <text x="160" y="264" fill="#34D399" fontSize="25" fontWeight="800">
              Düzgün Yansıma (Ayna / Durgun Su)
            </text>
            <rect x="210" y={baseY} width="540" height="12" rx="4" fill="#E0F2FE" />
            {specHitXs.map((hx, idx) => {
              const geo = computeReflectionGeometry(hx, baseY, 34, 290, 200, 60, 0);
              return (
                <g key={idx}>
                  <AnimatedRay
                    from={geo.incidentStart}
                    to={geo.hitPoint}
                    progress={incidentProgress}
                    color={scene.params.incidentColor}
                    strokeWidth={4.5}
                    pulsePhase={pulsePhase}
                  />
                  <AnimatedRay
                    from={geo.hitPoint}
                    to={geo.reflectedEnd}
                    progress={reflectedProgress}
                    color={scene.params.reflectedColor}
                    strokeWidth={4.5}
                    pulsePhase={pulsePhase}
                  />
                </g>
              );
            })}
            <text x="480" y={baseY + 52} textAnchor="middle" fill="#34D399" fontSize="21" fontWeight="700">
              ✓ Işınlar Paralel Yansır → Net Görüntü
            </text>
          </g>
        )}

        {/* Right / Main Box: Dağınık Yansıma */}
        <rect
          x={compare ? 930 : 340}
          y="215"
          width={compare ? 880 : 1240}
          height="565"
          rx="22"
          fill="rgba(15, 28, 56, 0.55)"
          stroke="rgba(251, 113, 133, 0.4)"
          strokeWidth="2"
        />
        <text
          x={compare ? 970 : 385}
          y="264"
          fill="#FB7185"
          fontSize="25"
          fontWeight="800"
        >
          Dağınık Yansıma (Pürüzlü Yüzey / Dalgalı Su)
        </text>

        {/* Rough Surface */}
        <path d={rough.fillPathD} fill="rgba(100, 116, 139, 0.35)" />
        <path d={rough.pathD} fill="none" stroke="#CBD5E1" strokeWidth="6" strokeLinejoin="round" />

        {/* 3 Parallel incoming rays reflecting at physically accurate local normals */}
        {rough.facets.map((facet, idx) => {
          // Incoming rays are strictly parallel (angle relative to vertical = 32 deg)
          const incAngleRad = (32 * Math.PI) / 180;
          const rayLen = 290;
          const incStart = {
            x: facet.hitPoint.x - Math.sin(incAngleRad) * rayLen,
            y: facet.hitPoint.y - Math.cos(incAngleRad) * rayLen,
          };

          // Local incidence angle = 32 - localTiltDeg (measured from local normal)
          const localIncidence = Math.max(-55, Math.min(68, 32 - facet.localTiltDeg));
          const geo = computeReflectionGeometry(
            facet.hitPoint.x,
            facet.hitPoint.y,
            localIncidence,
            rayLen,
            180,
            50,
            facet.localTiltDeg
          );

          return (
            <g key={idx}>
              <AnimatedRay
                from={incStart}
                to={facet.hitPoint}
                progress={incidentProgress}
                color={scene.params.incidentColor}
                strokeWidth={5}
                pulsePhase={pulsePhase}
              />
              <AnimatedRay
                from={facet.hitPoint}
                to={geo.reflectedEnd}
                progress={reflectedProgress}
                color="#FB7185"
                strokeWidth={5}
                pulsePhase={pulsePhase}
              />
              {incidentProgress >= 0.98 && (
                <circle cx={facet.hitPoint.x} cy={facet.hitPoint.y} r="6" fill="#FFFFFF" />
              )}
            </g>
          );
        })}

        <text
          x={compare ? 1370 : 960}
          y={baseY + 62}
          textAnchor="middle"
          fill="#FB7185"
          fontSize="22"
          fontWeight="700"
        >
          ✗ Işınlar Farklı Doğrultularda Dağılır → Net Görüntü Oluşmaz
        </text>
      </svg>
    </SceneChrome>
  );
};
