'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { InformaticsSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface AlgorithmSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Adım Adım Algoritma, Akış Şeması ve Değişken İzleme Sahnesi:
 * Sol tarafta başla → girdi → karar (koşul) → işlem → çıktı akış şeması düğümlerini,
 * sağ tarafta ise adım adım kod yürütme satırlarını ve değişken durumunu gösterir.
 */
export const AlgorithmScene: React.FC<AlgorithmSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: InformaticsSceneConfig =
    scene.componentConfig?.kind === 'AlgorithmScene'
      ? scene.componentConfig
      : {
          kind: 'AlgorithmScene',
          nodes: [
            { id: 'start', label: 'Başla', role: 'Başlangıç' },
            { id: 'input', label: 'sayı ← Girdi Al', role: 'Girdi' },
            { id: 'cond', label: 'sayı % 2 == 0 ?', role: 'Karar Noktası' },
            { id: 'out', label: 'Sonucu Yazdır', role: 'Çıktı' },
          ],
          codeOrAlgorithmSteps: [
            { id: 's1', line: '1. Başla ve kullanıcıdan sayı oku', activeVariables: 'sayı = ?' },
            { id: 's2', line: '2. sayı ← 14 değerini ata', activeVariables: 'sayı = 14' },
            { id: 's3', line: '3. Eğer sayı mod 2 == 0 ise (Evet)', activeVariables: '14 % 2 = 0 → Doğru' },
            { id: 's4', line: '4. Ekrana "Çift Sayı" yazdır ve Bitir', activeVariables: 'Çıktı: "Çift Sayı"' },
          ],
        };

  const nodes = config.nodes;
  const steps = config.codeOrAlgorithmSteps || [];
  const stepCount = Math.max(1, steps.length);

  let activeStepIdx = Math.min(stepCount - 1, Math.floor(sceneProgress * (stepCount + 0.2)));
  for (let i = stepCount - 1; i >= 0; i--) {
    const tr = steps[i]?.trigger;
    if (tr) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: tr, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeStepIdx = i;
        break;
      }
    }
  }
  const activeStep = steps[activeStepIdx];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="BİLİŞİM · ALGORİTMA VE PROGRAMLAMA"
      accentColor="#F59E0B"
      theme="dark"
      eyebrow="AKIŞ ŞEMASI · KARAR NOKTALARI VE DEĞİŞKEN İZLEME"
      bottomBanner={
        activeStep
          ? `Yürütülen Adım: ${activeStep.line} (${activeStep.activeVariables || 'Değişken güncellendi'})`
          : 'Algoritmalar problemi sonlu ve sıralı adımlarla çözer.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 238,
          left: 78,
          right: 78,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.25fr',
          gap: 24,
        }}
      >
        {/* Sol: Akış Şeması (Flowchart) */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: 24,
            border: '2px solid #334155',
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', letterSpacing: '0.14em', marginBottom: 6 }}>
            AKIŞ ŞEMASI DİYAGRAMI
          </div>
          {nodes.map((node, idx) => {
            const isDecision = /karar|koşul|eğer|\?/i.test(`${node.label} ${node.role}`);
            const isTerminal = /başla|bitir|başlangıç|son/i.test(`${node.label} ${node.role}`);
            const nodeP = interpolate(
              sceneProgress,
              [0.05 + idx * 0.14, 0.22 + idx * 0.14],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
            );
            const isHighlighted = idx === Math.min(nodes.length - 1, activeStepIdx);

            const borderColor = isDecision ? '#F59E0B' : isTerminal ? '#10B981' : '#38BDF8';

            return (
              <React.Fragment key={node.id}>
                <div
                  style={{
                    opacity: 0.35 + nodeP * 0.65,
                    width: '88%',
                    padding: '14px 20px',
                    borderRadius: isTerminal ? 999 : isDecision ? 14 : 12,
                    background: isHighlighted ? `${borderColor}26` : '#1E293B',
                    border: `2.5px solid ${isHighlighted ? borderColor : '#475569'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: isHighlighted ? `0 8px 24px ${borderColor}33` : 'none',
                  }}
                >
                  <span style={{ fontSize: 19, fontWeight: 800, color: '#F8FAFC' }}>{node.label}</span>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: 999,
                      background: borderColor,
                      color: '#0F172A',
                      fontSize: 11,
                      fontWeight: 900,
                    }}
                  >
                    {node.role.toLocaleUpperCase('tr-TR')}
                  </span>
                </div>
                {idx < nodes.length - 1 && (
                  <div style={{ fontSize: 18, fontWeight: 900, color: borderColor, lineHeight: 1 }}>↓</div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Sağ: Adım Adım Kod Yürütme ve Değişken Belleği */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              background: '#020617',
              borderRadius: 24,
              border: '2px solid #334155',
              padding: '24px 28px',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              justifyContent: 'center',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: '#38BDF8', letterSpacing: '0.14em' }}>
              KOD / SÖZDE KOD YÜRÜTME ADIMLARI
            </div>
            {steps.map((st, idx) => {
              const isCurrent = idx === activeStepIdx;
              const isPast = idx < activeStepIdx;
              return (
                <div
                  key={st.id}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 14,
                    background: isCurrent ? 'rgba(245, 158, 11, 0.16)' : isPast ? 'rgba(16, 185, 129, 0.1)' : '#0F172A',
                    border: `2px solid ${isCurrent ? '#F59E0B' : isPast ? '#10B981' : '#1E293B'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: 19,
                      fontWeight: 700,
                      color: isCurrent ? '#FDE047' : '#E2E8F0',
                    }}
                  >
                    {st.line}
                  </span>
                  {st.activeVariables && (
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: 8,
                        background: isCurrent ? '#F59E0B' : '#1E293B',
                        color: isCurrent ? '#0F172A' : '#94A3B8',
                        fontSize: 14,
                        fontWeight: 800,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {st.activeVariables}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Canlı Değişken İzleme Kutusu */}
          <div
            style={{
              background: '#0F172A',
              borderRadius: 18,
              border: '2px solid #F59E0B',
              padding: '18px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 800, color: '#94A3B8', letterSpacing: '0.1em' }}>
              BELLEK / DEĞİŞKEN DURUMU
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: '#FDE047' }}>
              {activeStep?.activeVariables || 'Adım yürütülüyor...'}
            </span>
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
