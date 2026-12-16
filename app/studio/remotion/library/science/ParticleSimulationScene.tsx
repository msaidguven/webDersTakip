'use client';
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleSimulationSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface ParticleSimulationSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const STATE_META: Record<'solid' | 'liquid' | 'gas', { title: string; color: string; desc: string }> = {
  solid: {
    title: 'KATI HÂL',
    color: '#38BDF8',
    desc: 'Tanecikler düzenli dizilir; yalnızca bulundukları yerde titreşim hareketi yaparlar.',
  },
  liquid: {
    title: 'SIVI HÂL',
    color: '#22C55E',
    desc: 'Tanecikler birbiri üzerinden kayarak öteleme, dönme ve titreşim hareketi yapar.',
  },
  gas: {
    title: 'GAZ HÂL',
    color: '#F97316',
    desc: 'Tanecikler arası boşluk çok fazladır; her yöne çok hızlı öteleme hareketi yaparlar.',
  },
};

export const ParticleSimulationScene: React.FC<ParticleSimulationSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { sceneProgress } = useSceneSyncClock(scene);

  const config: ParticleSimulationSceneConfig =
    scene.componentConfig?.kind === 'ParticleSimulationScene'
      ? scene.componentConfig
      : {
          kind: 'ParticleSimulationScene',
          states: ['solid', 'liquid', 'gas'],
          temperatureC: 25,
          animateHeatingOrCooling: 'heating',
          particleCount: 30,
        };

  const tSec = frame / Math.max(1, fps);
  const effectiveTemp =
    config.animateHeatingOrCooling === 'heating'
      ? Math.round(config.temperatureC + sceneProgress * 110)
      : config.animateHeatingOrCooling === 'cooling'
        ? Math.round(config.temperatureC - sceneProgress * 80)
        : config.temperatureC;

  const states = config.states.slice(0, 3);
  const panelWidth = states.length === 1 ? 920 : states.length === 2 ? 780 : 520;
  const gap = 44;
  const totalW = states.length * panelWidth + (states.length - 1) * gap;
  const startX = (1920 - totalW) / 2;
  const boxY = 300;
  const boxH = 440;

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · MADDENİN TANECİKLİ YAPISI"
      accentColor="#38BDF8"
      theme="dark"
      eyebrow={`TANECİK SİMÜLASYONU · SICAKLIK: ${effectiveTemp}°C (${
        config.animateHeatingOrCooling === 'heating'
          ? 'ISITMA · KİNETİK ENERJİ ARTAR'
          : config.animateHeatingOrCooling === 'cooling'
            ? 'SOĞUTMA · KİNETİK ENERJİ AZALIR'
            : 'SABİT SICAKLIK'
      })`}
      bottomBanner={`Sıcaklık arttıkça taneciklerin titreşim/öteleme hızı ve aralarındaki ortalama mesafe artar.`}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {states.map((st, sIdx) => {
          const meta = STATE_META[st];
          const px = startX + sIdx * (panelWidth + gap);
          const count = Math.min(36, Math.max(12, Math.round(config.particleCount / states.length) + 12));

          return (
            <g key={st}>
              <rect
                x={px}
                y={boxY}
                width={panelWidth}
                height={boxH}
                rx={22}
                fill="rgba(15, 23, 42, 0.85)"
                stroke={meta.color}
                strokeWidth={3}
              />
              <text x={px + panelWidth / 2} y={boxY + 42} textAnchor="middle" fill={meta.color} fontSize={24} fontWeight={900}>
                {meta.title}
              </text>

              {/* Particles */}
              {Array.from({ length: count }, (_, idx) => {
                const cols = Math.ceil(Math.sqrt(count));
                const row = Math.floor(idx / cols);
                const col = idx % cols;

                let cx = px + panelWidth / 2;
                let cy = boxY + 240;

                if (st === 'solid') {
                  // Tightly packed regular lattice with small vibration
                  const spacing = 42;
                  const gridW = (cols - 1) * spacing;
                  const rows = Math.ceil(count / cols);
                  const gridH = (rows - 1) * spacing;
                  const baseX = px + panelWidth / 2 - gridW / 2 + col * spacing;
                  const baseY = boxY + 250 - gridH / 2 + row * spacing;
                  const amp = 2.8;
                  cx = baseX + Math.sin(tSec * 16 + idx * 1.7) * amp;
                  cy = baseY + Math.cos(tSec * 18 + idx * 2.3) * amp;
                } else if (st === 'liquid') {
                  // Lower half of container, sliding around each other
                  const innerW = panelWidth - 90;
                  const baseX = px + 45 + ((idx * 97) % innerW);
                  const baseY = boxY + 240 + ((idx * 61) % 150);
                  cx = baseX + Math.sin(tSec * 3.5 + idx * 1.9) * 26;
                  cy = baseY + Math.cos(tSec * 2.9 + idx * 1.3) * 18;
                } else {
                  // Gas: full container, fast large translation
                  const innerW = panelWidth - 80;
                  const innerH = boxH - 130;
                  const speed = 1.6 + (idx % 4) * 0.35;
                  const rawX = ((idx * 137 + tSec * 140 * speed * (idx % 2 === 0 ? 1 : -1)) % innerW + innerW) % innerW;
                  const rawY = ((idx * 89 + tSec * 115 * speed * (idx % 3 === 0 ? 1 : -1)) % innerH + innerH) % innerH;
                  cx = px + 40 + rawX;
                  cy = boxY + 84 + rawY;
                }

                return (
                  <g key={idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={14}
                      fill={meta.color}
                      fillOpacity={0.85}
                      stroke="#F8FAFC"
                      strokeWidth={2}
                    />
                    {st === 'gas' && (
                      <line
                        x1={cx}
                        y1={cy}
                        x2={cx - (idx % 2 === 0 ? 16 : -16)}
                        y2={cy - (idx % 3 === 0 ? 14 : -14)}
                        stroke={meta.color}
                        strokeWidth={2.5}
                        strokeOpacity={0.55}
                      />
                    )}
                  </g>
                );
              })}

              {/* Description below box */}
              <rect
                x={px}
                y={boxY + boxH + 18}
                width={panelWidth}
                height={92}
                rx={14}
                fill="rgba(15, 23, 42, 0.72)"
                stroke="#334155"
                strokeWidth={1.5}
              />
              <foreignObject x={px + 16} y={boxY + boxH + 28} width={panelWidth - 32} height={76}>
                <div style={{ color: '#E2E8F0', fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>
                  {meta.desc}
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </LibrarySceneFrame>
  );
};
