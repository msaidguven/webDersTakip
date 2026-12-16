'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { FractionSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, PartitionMergeGroup, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface FractionSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const FractionScene: React.FC<FractionSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: FractionSceneConfig =
    scene.componentConfig?.kind === 'FractionScene'
      ? scene.componentConfig
      : {
          kind: 'FractionScene',
          visualModel: 'circle-pie',
          fractions: [
            { numerator: 3, denominator: 4, label: '3/4 Kesri', color: '#7C3AED' },
            { numerator: 6, denominator: 8, label: 'Denk Kesir: 6/8', color: '#0EA5E9' },
          ],
          operation: 'equivalent',
          steps: [
            { id: 'f1', caption: 'Bütün 4 eş parçaya ayrılır, 3 parçası seçilir.', activeParts: 3, totalParts: 4 },
            { id: 'f2', caption: 'Her parça 2’ye bölünür: 6/8 kesri 3/4 ile denktir.', activeParts: 6, totalParts: 8 },
          ],
        };

  let activeStepIdx = Math.min(config.steps.length - 1, Math.floor(sceneProgress * config.steps.length));
  for (let i = config.steps.length - 1; i >= 0; i--) {
    const tr = config.steps[i].trigger;
    if (tr) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: tr, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeStepIdx = i;
        break;
      }
    }
  }

  const activeStep = config.steps[activeStepIdx] || config.steps[0];
  const splitProg = interpolate(sceneProgress, [0.1, 0.45, 0.85], [0.2, 1, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const fracList = config.fractions.slice(0, 3);
  const isNumberLine = config.visualModel === 'number-line';

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="MATEMATİK · KESİRLER VE PARÇA-BÜTÜN MODELİ"
      accentColor="#8B5CF6"
      theme="dark"
      eyebrow={`KESİRLER · ${
        config.operation === 'equivalent'
          ? 'DENK KESİRLER'
          : config.operation === 'addition'
            ? 'KESİRLERDE TOPLAMA'
            : config.operation === 'subtraction'
              ? 'KESİRLERDE ÇIKARMA'
              : config.operation === 'comparison'
                ? 'KESİRLERİ KARŞILAŞTIRMA'
                : 'PARÇA VE BÜTÜN İLİŞKİSİ'
      }`}
      bottomBanner={activeStep?.caption || 'Pay seçilen parça sayısını, payda bütünün kaç eş parçaya bölündüğünü gösterir.'}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {isNumberLine ? (
          /* Number line model */
          <g>
            <line x1={220} y1={520} x2={1700} y2={520} stroke="#38BDF8" strokeWidth={5} />
            {Array.from({ length: activeStep.totalParts + 1 }, (_, idx) => {
              const x = 260 + (idx / activeStep.totalParts) * 1400;
              const isSelected = idx === activeStep.activeParts;
              return (
                <g key={idx}>
                  <line
                    x1={x}
                    y1={isSelected ? 485 : 502}
                    x2={x}
                    y2={isSelected ? 555 : 538}
                    stroke={isSelected ? '#FACC15' : '#94A3B8'}
                    strokeWidth={isSelected ? 5 : 3}
                  />
                  <text
                    x={x}
                    y={592}
                    textAnchor="middle"
                    fill={isSelected ? '#FDE047' : '#CBD5E1'}
                    fontSize={isSelected ? 26 : 20}
                    fontWeight={800}
                  >
                    {idx}/{activeStep.totalParts}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          /* Circle Pie or Grid Bar models via PartitionMergeGroup */
          fracList.map((f, idx) => {
            const spacing = 1480 / Math.max(1, fracList.length);
            const cx = 220 + spacing * (idx + 0.5);
            const cy = 500;
            const color = f.color || (idx === 0 ? '#7C3AED' : idx === 1 ? '#0EA5E9' : '#10B981');
            const useStepValues = fracList.length === 1 || (config.operation !== 'equivalent' && idx === 0);
            const activeCount = useStepValues ? activeStep.activeParts : f.numerator;
            const totalCount = useStepValues ? activeStep.totalParts : f.denominator;

            return (
              <g key={idx}>
                <PartitionMergeGroup
                  mode={config.visualModel === 'grid-bar' ? 'grid-bar' : 'circle-pie'}
                  direction="split"
                  center={{ x: cx, y: cy }}
                  radius={155}
                  width={Math.min(440, spacing - 80)}
                  height={120}
                  totalParts={totalCount}
                  activePartCount={Math.min(activeCount, totalCount)}
                  progress={splitProg}
                  maxSplitDistancePx={18}
                  activeFill={color}
                  inactiveFill="rgba(148, 163, 184, 0.18)"
                  strokeColor="#F8FAFC"
                  strokeWidth={2.5}
                />

                {/* Symbolic Fraction Card */}
                <g transform={`translate(${cx}, 725)`}>
                  <rect x={-110} y={-54} width={220} height={116} rx={16} fill="rgba(15, 23, 42, 0.9)" stroke={color} strokeWidth={2.5} />
                  <text x={0} y={-14} textAnchor="middle" fill="#FDE047" fontSize={34} fontWeight={900}>
                    {activeCount}
                  </text>
                  <line x1={-36} y1={0} x2={36} y2={0} stroke="#F8FAFC" strokeWidth={3.5} />
                  <text x={0} y={36} textAnchor="middle" fill="#38BDF8" fontSize={34} fontWeight={900}>
                    {totalCount}
                  </text>
                  {f.label && (
                    <text x={0} y={88} textAnchor="middle" fill="#CBD5E1" fontSize={18} fontWeight={700}>
                      {f.label}
                    </text>
                  )}
                </g>
              </g>
            );
          })
        )}

        {/* Pay / Payda Legend */}
        <g transform="translate(76, 260)">
          <rect x={0} y={0} width={360} height={92} rx={14} fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth={1.5} />
          <text x={20} y={36} fill="#FDE047" fontSize={18} fontWeight={800}>
            Pay (Üst): Alınan eş parça sayısı
          </text>
          <text x={20} y={68} fill="#38BDF8" fontSize={18} fontWeight={800}>
            Payda (Alt): Bütünün bölündüğü eş parça
          </text>
        </g>
      </svg>
    </LibrarySceneFrame>
  );
};
