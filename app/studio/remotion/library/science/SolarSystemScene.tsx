'use client';
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SolarSystemSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CalloutAnnotation, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { SOLAR_SYSTEM_BODIES } from './scienceMath';

export interface SolarSystemSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const SolarSystemScene: React.FC<SolarSystemSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneProgress } = useSceneSyncClock(scene);

  const config: SolarSystemSceneConfig =
    scene.componentConfig?.kind === 'SolarSystemScene'
      ? scene.componentConfig
      : {
          kind: 'SolarSystemScene',
          scaleMode: 'educational-readable',
          focusBodies: ['Dünya', 'Mars', 'Jüpiter'],
          orbitalSpeedMultiplier: 1,
          showOrbits: true,
          showInfoCallouts: true,
        };

  const tSec = frame / Math.max(1, fps);
  const sunX = 760;
  const sunY = 580;

  const focusLower = config.focusBodies.map((b) => b.toLowerCase());
  const focusedPlanets = SOLAR_SYSTEM_BODIES.filter(
    (p) => focusLower.includes(p.id) || focusLower.includes(p.nameTr.toLowerCase())
  );
  const activePlanet =
    focusedPlanets.length > 0
      ? focusedPlanets[Math.min(focusedPlanets.length - 1, Math.floor(sceneProgress * focusedPlanets.length))]
      : SOLAR_SYSTEM_BODIES[2]; // Dünya

  const isComparison = config.scaleMode === 'relative-size-comparison';

  // Compute planet positions
  const planetCoords = SOLAR_SYSTEM_BODIES.map((p, idx) => {
    const angularSpeed = (1 / Math.sqrt(p.distanceAu)) * 0.42 * config.orbitalSpeedMultiplier;
    const baseAngle = idx * 0.85 - Math.PI / 4;
    const angle = baseAngle + tSec * angularSpeed;
    return {
      planet: p,
      x: sunX + Math.cos(angle) * p.orbitRadiusPx,
      y: sunY + Math.sin(angle) * (p.orbitRadiusPx * 0.52), // elliptical perspective
    };
  });

  const activeCoord = planetCoords.find((c) => c.planet.id === activePlanet.id) || planetCoords[2];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · GÜNEŞ SİSTEMİ VE GEZEGENLER"
      accentColor="#FBBF24"
      theme="dark"
      eyebrow={`ASTRONOMİ · ${
        isComparison ? 'GÖRELİ BOYUT KARŞILAŞTIRMASI (ÖLÇEK: DÜNYA = 1)' : 'EĞİTSEL YÖRÜNGE MODELİ (MESAFELER ÖLÇEKLİ)'
      }`}
      bottomBanner={`${activePlanet.nameTr} (${activePlanet.category}) · Güneş'e uzaklık: ${activePlanet.distanceAu} AB · Dolama süresi: ${activePlanet.orbitalPeriodDays} gün · ${activePlanet.fact}`}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Starfield */}
        {Array.from({ length: 42 }, (_, i) => {
          const sx = (i * 197 + 80) % 1860;
          const sy = (i * 131 + 140) % 920;
          return <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 2.2 : 1.2} fill="#E2E8F0" fillOpacity={0.5} />;
        })}

        {isComparison ? (
          /* Relative Size Comparison Lineup */
          <g transform="translate(0, 560)">
            {/* Sun edge */}
            <circle cx={60} cy={0} r={220} fill="#F59E0B" />
            <text x={110} y={-140} fill="#FDE047" fontSize={22} fontWeight={800}>
              Güneş (109× Dünya)
            </text>
            {SOLAR_SYSTEM_BODIES.map((p, idx) => {
              const px = 380 + idx * 185;
              const r = Math.max(8, Math.min(72, p.relativeDiameterEarth * 6.4));
              const isFocus = p.id === activePlanet.id;
              return (
                <g key={p.id} transform={`translate(${px}, 0)`}>
                  {isFocus && <circle cx={0} cy={0} r={r + 14} fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="6 4" />}
                  {p.ringColor && (
                    <ellipse cx={0} cy={0} rx={r * 1.8} ry={r * 0.45} fill="none" stroke={p.ringColor} strokeWidth={5} />
                  )}
                  <circle cx={0} cy={0} r={r} fill={p.color} stroke="#F8FAFC" strokeWidth={1.5} />
                  <text x={0} y={r + 36} textAnchor="middle" fill="#F8FAFC" fontSize={18} fontWeight={800}>
                    {p.nameTr}
                  </text>
                  <text x={0} y={r + 60} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={600}>
                    {p.relativeDiameterEarth}× Dünya
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          /* Elliptical Orbit View */
          <g>
            {/* Orbits */}
            {config.showOrbits &&
              SOLAR_SYSTEM_BODIES.map((p) => (
                <ellipse
                  key={p.id}
                  cx={sunX}
                  cy={sunY}
                  rx={p.orbitRadiusPx}
                  ry={p.orbitRadiusPx * 0.52}
                  fill="none"
                  stroke={p.id === activePlanet.id ? '#38BDF8' : '#334155'}
                  strokeWidth={p.id === activePlanet.id ? 2.5 : 1.4}
                  strokeDasharray={p.id === activePlanet.id ? undefined : '5 5'}
                />
              ))}

            {/* Sun */}
            <circle cx={sunX} cy={sunY} r={66} fill="#F59E0B" fillOpacity={0.25} />
            <circle cx={sunX} cy={sunY} r={46} fill="#FBBF24" stroke="#FEF08A" strokeWidth={4} />
            <text x={sunX} y={sunY + 6} textAnchor="middle" fill="#451A03" fontSize={18} fontWeight={900}>
              GÜNEŞ
            </text>

            {/* Planets */}
            {planetCoords.map(({ planet, x, y }) => {
              const isFocus = planet.id === activePlanet.id;
              return (
                <g key={planet.id}>
                  {planet.ringColor && (
                    <ellipse
                      cx={x}
                      cy={y}
                      rx={planet.visualRadiusPx * 1.85}
                      ry={planet.visualRadiusPx * 0.55}
                      fill="none"
                      stroke={planet.ringColor}
                      strokeWidth={4}
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={planet.visualRadiusPx}
                    fill={planet.color}
                    stroke={isFocus ? '#FFFFFF' : '#0F172A'}
                    strokeWidth={isFocus ? 3 : 1.5}
                  />
                  <text
                    x={x}
                    y={y - planet.visualRadiusPx - 10}
                    textAnchor="middle"
                    fill={isFocus ? '#FDE047' : '#CBD5E1'}
                    fontSize={isFocus ? 18 : 14}
                    fontWeight={isFocus ? 900 : 700}
                  >
                    {planet.nameTr}
                  </text>
                </g>
              );
            })}

            {config.showInfoCallouts && (
              <CalloutAnnotation
                anchor={{ x: activeCoord.x, y: activeCoord.y }}
                title={`${activePlanet.nameTr} · ${activePlanet.category}`}
                subtitle={`${activePlanet.distanceAu} AB · Çap: ${activePlanet.relativeDiameterEarth}× Dünya`}
                offsetX={240}
                offsetY={-110}
                accentColor={activePlanet.color}
                theme="dark"
                progress={1}
              />
            )}
          </g>
        )}

        {/* Right Side Scale Note & Planet Cards */}
        <g transform="translate(1410, 260)">
          <rect x={0} y={0} width={440} height={580} rx={18} fill="rgba(15, 23, 42, 0.88)" stroke="#334155" strokeWidth={2} />
          <text x={24} y={38} fill="#FBBF24" fontSize={14} fontWeight={800} letterSpacing="0.1em">
            BİLİMSEL VERİ VE ÖLÇEK NOTU
          </text>
          <text x={24} y={64} fill="#94A3B8" fontSize={13} fontWeight={500}>
            Görünürlük için çap ve yörüngeler ölçeklenmiştir.
          </text>
          {SOLAR_SYSTEM_BODIES.map((p, idx) => {
            const isSel = p.id === activePlanet.id;
            const y = 94 + idx * 58;
            return (
              <g key={p.id} transform={`translate(20, ${y})`}>
                <rect
                  x={0}
                  y={0}
                  width={400}
                  height={48}
                  rx={10}
                  fill={isSel ? 'rgba(251, 191, 36, 0.18)' : 'rgba(30, 41, 59, 0.5)'}
                  stroke={isSel ? '#FBBF24' : 'transparent'}
                  strokeWidth={2}
                />
                <circle cx={24} cy={24} r={10} fill={p.color} />
                <text x={46} y={29} fill="#F8FAFC" fontSize={17} fontWeight={800}>
                  {p.nameTr}
                </text>
                <text x={384} y={29} textAnchor="end" fill="#CBD5E1" fontSize={14} fontWeight={600}>
                  {p.distanceAu} AB · {p.orbitalPeriodDays} gün
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </LibrarySceneFrame>
  );
};
