'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { CellStructureSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface CellStructureSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const ORGANELLE_POSITIONS: Record<string, { x: number; y: number; color: string; r: number }> = {
  cekirdek: { x: 860, y: 540, color: '#8B5CF6', r: 78 },
  nucleus: { x: 860, y: 540, color: '#8B5CF6', r: 78 },
  mitokondri: { x: 670, y: 455, color: '#F97316', r: 38 },
  mitochondria: { x: 670, y: 455, color: '#F97316', r: 38 },
  kloroplast: { x: 1055, y: 435, color: '#22C55E', r: 40 },
  chloroplast: { x: 1055, y: 435, color: '#22C55E', r: 40 },
  koful: { x: 1050, y: 635, color: '#06B6D4', r: 54 },
  vacuole: { x: 1050, y: 635, color: '#06B6D4', r: 54 },
  ribozom: { x: 710, y: 650, color: '#F43F5E', r: 18 },
  golgi: { x: 960, y: 690, color: '#EAB308', r: 34 },
  endoplazmik: { x: 770, y: 515, color: '#38BDF8', r: 30 },
  zar: { x: 560, y: 540, color: '#38BDF8', r: 24 },
  duvar: { x: 515, y: 540, color: '#10B981', r: 24 },
};

export const CellStructureScene: React.FC<CellStructureSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: CellStructureSceneConfig =
    scene.componentConfig?.kind === 'CellStructureScene'
      ? scene.componentConfig
      : {
          kind: 'CellStructureScene',
          cellType: 'plant',
          organelles: [
            { id: 'cekirdek', name: 'Çekirdek', functionSummary: 'Hücrenin yönetim ve kalıtım merkezidir.' },
            { id: 'mitokondri', name: 'Mitokondri', functionSummary: 'Hücre için enerji (ATP) üretir.' },
            { id: 'kloroplast', name: 'Kloroplast', functionSummary: 'Bitki hücresinde fotosentez yapar.' },
            { id: 'koful', name: 'Koful', functionSummary: 'Su ve atık maddeleri depolar.' },
          ],
        };

  const isPlant = config.cellType === 'plant';
  const cellProg = interpolate(sceneProgress, [0, 0.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Active organelle determined by trigger or timeline slice
  let activeIdx = Math.min(config.organelles.length - 1, Math.floor(sceneProgress * config.organelles.length));
  for (let i = config.organelles.length - 1; i >= 0; i--) {
    const trig = config.organelles[i].trigger;
    if (trig) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: trig, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeIdx = i;
        break;
      }
    }
  }

  const activeOrg = config.organelles[activeIdx] || config.organelles[0];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · HÜCRE VE ORGANELLER"
      accentColor={isPlant ? '#10B981' : '#A855F7'}
      theme="dark"
      eyebrow={`MİKROSKOBİK YAPI · ${
        config.cellType === 'plant'
          ? 'BİTKİ HÜCRESİ (KÖŞELİ + HÜCRE DUVARI)'
          : config.cellType === 'animal'
            ? 'HAYVAN HÜCRESİ (YUVARLAK)'
            : 'BİTKİ VE HAYVAN HÜCRESİ KARŞILAŞTIRMASI'
      }`}
      bottomBanner={
        activeOrg ? `${activeOrg.name}: ${activeOrg.functionSummary}` : 'Hücre canlılığın temel yapı birimidir.'
      }
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Cell Body */}
        <g opacity={cellProg} transform={`scale(${0.92 + cellProg * 0.08})`} style={{ transformOrigin: '860px 550px' }}>
          {isPlant ? (
            <>
              {/* Cell Wall */}
              <polygon
                points="520,360 680,290 1040,290 1200,360 1200,740 1040,810 680,810 520,740"
                fill="#064E3B"
                fillOpacity={0.45}
                stroke="#10B981"
                strokeWidth={14}
                strokeLinejoin="round"
              />
              {/* Cell Membrane */}
              <polygon
                points="544,376 690,312 1030,312 1176,376 1176,724 1030,788 690,788 544,724"
                fill="#0F766E"
                fillOpacity={0.38}
                stroke="#34D399"
                strokeWidth={5}
                strokeLinejoin="round"
              />
            </>
          ) : (
            <ellipse
              cx={860}
              cy={550}
              rx={340}
              ry={250}
              fill="#3B0764"
              fillOpacity={0.45}
              stroke="#C084FC"
              strokeWidth={8}
            />
          )}

          {/* Cytoplasm subtle dots */}
          {[
            [640, 560],
            [730, 390],
            [980, 390],
            [1110, 540],
            [820, 710],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={4} fill="#94A3B8" fillOpacity={0.45} />
          ))}

          {/* Organelles */}
          {config.organelles.map((org, idx) => {
            const key = org.id.toLowerCase();
            const pos = ORGANELLE_POSITIONS[key] || {
              x: 720 + (idx % 3) * 140,
              y: 440 + Math.floor(idx / 3) * 150,
              color: '#38BDF8',
              r: 32,
            };
            const isActive = idx === activeIdx;

            return (
              <g key={org.id}>
                {isActive && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={pos.r + 18}
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth={3.5}
                    strokeDasharray="8 6"
                  />
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={pos.r}
                  fill={pos.color}
                  fillOpacity={isActive ? 0.92 : 0.65}
                  stroke="#F8FAFC"
                  strokeWidth={isActive ? 3.5 : 2}
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={pos.r >= 50 ? 18 : 14}
                  fontWeight={800}
                >
                  {org.name}
                </text>
              </g>
            );
          })}
        </g>

        {/* Right Side Organelle Index Panel */}
        <g transform="translate(1310, 290)">
          <rect x={0} y={0} width={520} height={540} rx={20} fill="rgba(15, 23, 42, 0.88)" stroke="#334155" strokeWidth={2} />
          <text x={28} y={44} fill="#34D399" fontSize={15} fontWeight={800} letterSpacing="0.12em">
            ORGANEL REHBERİ ({config.organelles.length})
          </text>
          {config.organelles.slice(0, 6).map((org, idx) => {
            const isActive = idx === activeIdx;
            const y = 76 + idx * 74;
            return (
              <g key={org.id} transform={`translate(24, ${y})`}>
                <rect
                  x={0}
                  y={0}
                  width={472}
                  height={62}
                  rx={12}
                  fill={isActive ? 'rgba(16, 185, 129, 0.22)' : 'rgba(30, 41, 59, 0.6)'}
                  stroke={isActive ? '#34D399' : '#334155'}
                  strokeWidth={isActive ? 2.5 : 1}
                />
                <text x={18} y={26} fill={isActive ? '#6EE7B7' : '#F8FAFC'} fontSize={18} fontWeight={800}>
                  {idx + 1}. {org.name}
                </text>
                <text x={18} y={48} fill="#CBD5E1" fontSize={14} fontWeight={500}>
                  {org.functionSummary.slice(0, 56)}
                </text>
              </g>
            );
          })}
        </g>

        {/* Active Organelle Leader & Left Detail Card (Zero Overlap) */}
        {activeOrg && (() => {
          const pos = ORGANELLE_POSITIONS[activeOrg.id.toLowerCase()] || { x: 860, y: 540, color: '#38BDF8', r: 36 };
          return (
            <g>
              <line
                x1={420}
                y1={390}
                x2={pos.x}
                y2={pos.y}
                stroke={pos.color}
                strokeWidth={2.5}
                strokeDasharray="7 6"
              />
              <circle cx={pos.x} cy={pos.y} r={8} fill={pos.color} stroke="#FFFFFF" strokeWidth={2.5} />
              <g transform="translate(76, 310)">
                <rect x={0} y={0} width={350} height={160} rx={18} fill="rgba(15, 23, 42, 0.94)" stroke={pos.color} strokeWidth={2.5} />
                <text x={22} y={36} fill={pos.color} fontSize={13} fontWeight={800} letterSpacing="0.1em">
                  SEÇİLİ ORGANEL
                </text>
                <text x={22} y={70} fill="#F8FAFC" fontSize={26} fontWeight={900}>
                  {activeOrg.name}
                </text>
                <foreignObject x={22} y={84} width={306} height={64}>
                  <div style={{ color: '#CBD5E1', fontSize: 16, lineHeight: 1.38, fontWeight: 500 }}>
                    {activeOrg.functionSummary}
                  </div>
                </foreignObject>
              </g>
            </g>
          );
        })()}
      </svg>
    </LibrarySceneFrame>
  );
};
