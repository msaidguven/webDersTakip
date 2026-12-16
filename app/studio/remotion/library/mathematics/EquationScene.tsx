'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { EquationSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface EquationSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

function highlightUnknown(expr: string): React.ReactNode {
  const parts = expr.split(/([a-zA-ZçğıöşüÇĞİÖŞÜ])/g);
  return parts.map((p, idx) =>
    /^[a-zA-ZçğıöşüÇĞİÖŞÜ]$/.test(p) ? (
      <span key={idx} style={{ color: '#FDE047', fontWeight: 900 }}>
        {p}
      </span>
    ) : (
      <span key={idx}>{p}</span>
    )
  );
}

export const EquationScene: React.FC<EquationSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: EquationSceneConfig =
    scene.componentConfig?.kind === 'EquationScene'
      ? scene.componentConfig
      : {
          kind: 'EquationScene',
          initialLeft: '2x + 4',
          initialRight: '14',
          steps: [
            {
              id: 'st-1',
              operationLabel: '+4 terimi karşıya −4 olarak geçer',
              leftExpr: '2x',
              rightExpr: '14 − 4',
              movedTerm: { term: '4', fromSide: 'left', toSide: 'right', newSign: '−4' },
            },
            {
              id: 'st-2',
              operationLabel: 'Sağ taraf sadeleştirilir',
              leftExpr: '2x',
              rightExpr: '10',
            },
            {
              id: 'st-3',
              operationLabel: 'Her iki taraf 2 ile bölünür',
              leftExpr: 'x',
              rightExpr: '5',
            },
          ],
        };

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
      chapterLabel="MATEMATİK · DENKLEM ÇÖZÜMÜ"
      accentColor="#38BDF8"
      theme="dark"
      eyebrow={`BİRİNCİ DERECEDEN DENKLEM · BAŞLANGIÇ: ${config.initialLeft} = ${config.initialRight}`}
      bottomBanner={
        activeStep
          ? `Adım ${activeIdx + 1}/${stepCount}: ${activeStep.operationLabel} → ${activeStep.leftExpr} = ${activeStep.rightExpr}`
          : 'Eşitliğin her iki tarafına aynı işlem uygulandığında denge korunur.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 88,
          right: 88,
          bottom: 145,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        {/* Initial Equation Pill */}
        <div
          style={{
            padding: '18px 48px',
            borderRadius: 18,
            background: 'rgba(15, 23, 42, 0.9)',
            border: '2px solid #475569',
            fontSize: 44,
            fontWeight: 800,
            color: '#E2E8F0',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <span>{highlightUnknown(config.initialLeft)}</span>
          <span style={{ color: '#38BDF8' }}>=</span>
          <span>{highlightUnknown(config.initialRight)}</span>
        </div>

        {/* Step-by-step rows */}
        <div style={{ width: '100%', maxWidth: 1320, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {config.steps.slice(0, 5).map((st, idx) => {
            const visible = idx <= activeIdx;
            const isCurrent = idx === activeIdx;
            const rowOpacity = visible
              ? interpolate(sceneProgress, [idx / Math.max(1, stepCount), (idx + 0.3) / Math.max(1, stepCount)], [0.35, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                })
              : 0.14;

            return (
              <div
                key={st.id}
                style={{
                  opacity: visible ? Math.max(0.85, rowOpacity) : 0.14,
                  display: 'grid',
                  gridTemplateColumns: '440px 1fr',
                  alignItems: 'center',
                  gap: 24,
                  padding: '16px 28px',
                  borderRadius: 18,
                  background: isCurrent
                    ? isFinal
                      ? 'rgba(16, 185, 129, 0.18)'
                      : 'rgba(56, 189, 248, 0.16)'
                    : 'rgba(15, 23, 42, 0.72)',
                  border: `2px solid ${
                    isCurrent ? (isFinal ? '#22C55E' : '#38BDF8') : 'rgba(51, 65, 85, 0.7)'
                  }`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: isCurrent ? '#38BDF8' : '#334155',
                      color: isCurrent ? '#0F172A' : '#E2E8F0',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 16,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#F8FAFC' }}>{st.operationLabel}</div>
                    {st.movedTerm && (
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#FACC15', marginTop: 2 }}>
                        Terim Transferi: {st.movedTerm.term} → {st.movedTerm.newSign || st.movedTerm.term} (
                        {st.movedTerm.fromSide === 'left' ? 'Sol → Sağ' : 'Sağ → Sol'})
                      </div>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: isCurrent && isFinal ? 44 : 36,
                    fontWeight: 900,
                    color: isCurrent && isFinal ? '#4ADE80' : '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 22,
                  }}
                >
                  <span>{highlightUnknown(st.leftExpr)}</span>
                  <span style={{ color: '#38BDF8' }}>=</span>
                  <span>{highlightUnknown(st.rightExpr)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
