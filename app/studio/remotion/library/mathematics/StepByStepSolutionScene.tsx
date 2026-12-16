'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { StepByStepSolutionSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface StepByStepSolutionSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const StepByStepSolutionScene: React.FC<StepByStepSolutionSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: StepByStepSolutionSceneConfig =
    scene.componentConfig?.kind === 'StepByStepSolutionScene'
      ? scene.componentConfig
      : {
          kind: 'StepByStepSolutionScene',
          domain: 'mathematics',
          problemStatement: scene.overlays.titleText,
          givens: [{ label: 'Verilen', value: 'Problem verileri' }],
          goal: 'İstenen değeri adım adım bulmak',
          steps: [
            {
              id: 'step-1',
              stepNumber: 1,
              expression: 'Adım 1',
              explanation: scene.overlays.explanationText,
            },
          ],
        };

  const isScience = config.domain === 'science';
  const accent = isScience ? '#22C55E' : '#38BDF8';

  const stepCount = config.steps.length;
  let activeIdx = Math.min(stepCount - 1, Math.floor(sceneProgress * (stepCount + 0.25)));
  for (let i = stepCount - 1; i >= 0; i--) {
    const tr = config.steps[i].trigger;
    if (tr) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: tr, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeIdx = i;
        break;
      }
    }
  }

  const activeStep = config.steps[activeIdx] || config.steps[0];
  const isFinal = activeIdx === stepCount - 1;

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={isScience ? 'FEN BİLİMLERİ · ADIM ADIM ÇÖZÜM' : 'MATEMATİK · ADIM ADIM PROBLEM ÇÖZÜMÜ'}
      accentColor={accent}
      theme="dark"
      eyebrow={`ÇÖZÜM TAHTASI · HEDEF: ${config.goal}`}
      bottomBanner={
        activeStep
          ? `Adım ${activeStep.stepNumber}: ${activeStep.explanation}`
          : 'Verilenleri düzenleyip hedefe adım adım ulaşılır.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 76,
          right: 76,
          bottom: 145,
          display: 'grid',
          gridTemplateColumns: '460px 1fr',
          gap: 32,
        }}
      >
        {/* Left Column: Problem Statement & Givens */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              padding: 24,
              borderRadius: 18,
              background: 'rgba(15, 23, 42, 0.9)',
              border: `2px solid ${accent}66`,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: accent, marginBottom: 8 }}>
              SORU METNİ
            </div>
            <div style={{ fontSize: 21, fontWeight: 700, color: '#F8FAFC', lineHeight: 1.45 }}>
              {config.problemStatement}
            </div>
          </div>

          <div
            style={{
              padding: 24,
              borderRadius: 18,
              background: 'rgba(15, 23, 42, 0.85)',
              border: '2px solid #334155',
              flex: 1,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: '#FBBF24', marginBottom: 12 }}>
              VERİLENLER VE İSTENEN
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {config.givens.map((g, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    background: 'rgba(30, 41, 59, 0.7)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                    fontSize: 17,
                  }}
                >
                  <span style={{ color: '#94A3B8', fontWeight: 600 }}>{g.label}</span>
                  <span style={{ color: '#FDE047', fontWeight: 800 }}>{g.value}</span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 6,
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.45)',
                  color: '#6EE7B7',
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                İstenen: {config.goal}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Progressive Solution Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {config.steps.slice(0, 5).map((st, idx) => {
            const visible = idx <= activeIdx;
            const isCurrent = idx === activeIdx;
            const op = visible
              ? interpolate(sceneProgress, [idx / Math.max(1, stepCount), (idx + 0.25) / Math.max(1, stepCount)], [0.4, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                })
              : 0.14;

            return (
              <div
                key={st.id}
                style={{
                  opacity: visible ? Math.max(0.85, op) : 0.14,
                  padding: '18px 26px',
                  borderRadius: 18,
                  background: isCurrent
                    ? isFinal
                      ? 'rgba(16, 185, 129, 0.18)'
                      : 'rgba(56, 189, 248, 0.15)'
                    : 'rgba(15, 23, 42, 0.75)',
                  border: `2px solid ${isCurrent ? (isFinal ? '#22C55E' : accent) : '#334155'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: accent, marginBottom: 4 }}>
                    ADIM {st.stepNumber}
                  </div>
                  <div style={{ fontSize: 18, color: '#CBD5E1', fontWeight: 600 }}>{st.explanation}</div>
                </div>
                <div
                  style={{
                    padding: '10px 20px',
                    borderRadius: 12,
                    background: 'rgba(2, 6, 23, 0.65)',
                    color: isCurrent && isFinal ? '#4ADE80' : '#FFFFFF',
                    fontSize: 26,
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {st.expression}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
