'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { computeReflectionGeometry } from '../../utils/physicsMath';
import { AnimatedRay } from '../components/AnimatedRay';
import { SceneChrome } from '../components/SceneChrome';

export const ReflectionElementsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;

  const mirrorY = 690;
  const hitX = 960;
  const angleDeg = Math.max(5, Math.min(72, scene.params.incidenceAngleDeg ?? 40));

  const geo = computeReflectionGeometry(hitX, mirrorY, angleDeg, 390, 370, 128, 0);

  const normalProgress = interpolate(frame * speed, [4, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const incidentProgress = interpolate(frame * speed, [26, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reflectedProgress = interpolate(frame * speed, [78, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arcSpring = spring({
    frame: Math.max(0, Math.floor(frame * speed) - 92),
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const pulsePhase = ((frame * speed) % 52) / 52;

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
          <linearGradient id="mirrorBar4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Horizontal Mirror Surface */}
        <rect x="400" y={mirrorY} width="1120" height="16" rx="6" fill="url(#mirrorBar4)" />
        {Array.from({ length: 34 }, (_, i) => {
          const x = 420 + i * 32;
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

        {/* Perpendicular 90-degree square symbol at Normal base */}
        {scene.params.showNormal && normalProgress > 0.7 && (
          <path
            d={`M ${hitX} ${mirrorY - 24} L ${hitX + 24} ${mirrorY - 24} L ${hitX + 24} ${mirrorY}`}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
        )}

        {/* Surface Normal (N) */}
        {scene.params.showNormal && (
          <g>
            <line
              x1={hitX}
              y1={mirrorY}
              x2={hitX}
              y2={mirrorY - (mirrorY - geo.normalTop.y) * normalProgress}
              stroke="#94A3B8"
              strokeWidth="4"
              strokeDasharray="12 10"
            />
            {scene.params.showLabels && normalProgress > 0.85 && (
              <g>
                <rect
                  x={hitX - 95}
                  y={geo.normalTop.y - 48}
                  width="190"
                  height="38"
                  rx="10"
                  fill="rgba(15, 23, 42, 0.9)"
                  stroke="#94A3B8"
                />
                <text
                  x={hitX}
                  y={geo.normalTop.y - 22}
                  textAnchor="middle"
                  fill="#F1F5F9"
                  fontSize="20"
                  fontWeight="700"
                >
                  Yüzey Normali (N)
                </text>
              </g>
            )}
          </g>
        )}

        {/* Angle Arcs (strictly measured from Normal N) */}
        {scene.params.showAngles && arcSpring > 0.05 && (
          <g opacity={arcSpring}>
            {geo.incidentArcPath && (
              <path
                d={geo.incidentArcPath}
                fill="none"
                stroke={scene.params.incidentColor}
                strokeWidth="4.5"
              />
            )}
            {geo.reflectedArcPath && (
              <path
                d={geo.reflectedArcPath}
                fill="none"
                stroke={scene.params.reflectedColor}
                strokeWidth="4.5"
              />
            )}
            {/* Angle degree labels */}
            <g transform={`translate(${geo.incidentLabelPos.x - 42}, ${geo.incidentLabelPos.y - 8})`}>
              <rect
                x="-68"
                y="-22"
                width="136"
                height="36"
                rx="8"
                fill="rgba(9, 17, 36, 0.9)"
                stroke={scene.params.incidentColor}
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                fill={scene.params.incidentColor}
                fontSize="20"
                fontWeight="800"
              >
                i = {Math.round(geo.incidenceAngleDeg)}°
              </text>
            </g>

            <g transform={`translate(${geo.reflectedLabelPos.x + 42}, ${geo.reflectedLabelPos.y - 8})`}>
              <rect
                x="-68"
                y="-22"
                width="136"
                height="36"
                rx="8"
                fill="rgba(9, 17, 36, 0.9)"
                stroke={scene.params.reflectedColor}
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                fill={scene.params.reflectedColor}
                fontSize="20"
                fontWeight="800"
              >
                r = {Math.round(geo.reflectedAngleDeg)}°
              </text>
            </g>
          </g>
        )}

        {/* Incident Ray */}
        <AnimatedRay
          from={geo.incidentStart}
          to={geo.hitPoint}
          progress={incidentProgress}
          color={scene.params.incidentColor}
          strokeWidth={6}
          pulsePhase={pulsePhase}
        />

        {/* Reflected Ray */}
        <AnimatedRay
          from={geo.hitPoint}
          to={geo.reflectedEnd}
          progress={reflectedProgress}
          color={scene.params.reflectedColor}
          strokeWidth={6}
          pulsePhase={pulsePhase}
        />

        {/* Hit Point (Çarpma Noktası) */}
        <circle cx={hitX} cy={mirrorY} r="10" fill="#FFFFFF" stroke="#22D3EE" strokeWidth="3" />
        {scene.params.showLabels && (
          <text x={hitX} y={mirrorY + 64} textAnchor="middle" fill="#CBD5E1" fontSize="21" fontWeight="700">
            Çarpma Noktası · Düzlem Ayna
          </text>
        )}

        {/* Ray Labels */}
        {scene.params.showLabels && (
          <>
            <text
              x={geo.incidentStart.x - 15}
              y={geo.incidentStart.y - 16}
              textAnchor="middle"
              fill={scene.params.incidentColor}
              fontSize="24"
              fontWeight="800"
            >
              Gelen Işın
            </text>
            <text
              x={geo.reflectedEnd.x + 15}
              y={geo.reflectedEnd.y - 16}
              textAnchor="middle"
              fill={scene.params.reflectedColor}
              fontSize="24"
              fontWeight="800"
            >
              Yansıyan Işın
            </text>
          </>
        )}

        {/* İbnülheysem & Law Card */}
        <g transform="translate(1410, 260)">
          <rect
            x="0"
            y="0"
            width="430"
            height="195"
            rx="16"
            fill="rgba(15, 28, 56, 0.85)"
            stroke="rgba(52, 211, 153, 0.45)"
            strokeWidth="2"
          />
          <text x="24" y="38" fill="#34D399" fontSize="21" fontWeight="800">
            Yansıma Kanunları
          </text>
          <text x="24" y="74" fill="#E2E8F0" fontSize="18" fontWeight="500">
            1. Gelme açısı = Yansıma açısı ({Math.round(angleDeg)}° = {Math.round(angleDeg)}°)
          </text>
          <text x="24" y="106" fill="#E2E8F0" fontSize="18" fontWeight="500">
            2. Gelen ışın, normal ve yansıyan ışın
          </text>
          <text x="46" y="132" fill="#E2E8F0" fontSize="18" fontWeight="500">
            aynı düzlemdedir.
          </text>
          <text x="24" y="170" fill="#FBBF24" fontSize="17" fontWeight="700">
            ★ İbnülheysem tarafından geometrik kanıtlandı.
          </text>
        </g>

        {/* Left Info Card: Warning about measuring from Normal */}
        <g transform="translate(80, 260)">
          <rect
            x="0"
            y="0"
            width="420"
            height="135"
            rx="16"
            fill="rgba(15, 28, 56, 0.85)"
            stroke="rgba(251, 191, 36, 0.45)"
            strokeWidth="2"
          />
          <text x="24" y="38" fill="#FBBF24" fontSize="20" fontWeight="800">
            Dikkat!
          </text>
          <text x="24" y="74" fill="#E2E8F0" fontSize="18">
            Gelme ve yansıma açıları ayna yüzeyiyle
          </text>
          <text x="24" y="104" fill="#E2E8F0" fontSize="18">
            değil, yüzey normali (N) ile ölçülür.
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
