'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { ExperimentSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface ExperimentSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const PHASE_META: Record<'setup' | 'action' | 'observation' | 'conclusion', { label: string; color: string }> = {
  setup: { label: '1. DÜZENEK', color: '#38BDF8' },
  action: { label: '2. İŞLEM', color: '#F59E0B' },
  observation: { label: '3. GÖZLEM', color: '#A855F7' },
  conclusion: { label: '4. SONUÇ', color: '#22C55E' },
};

export const ExperimentScene: React.FC<ExperimentSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: ExperimentSceneConfig =
    scene.componentConfig?.kind === 'ExperimentScene'
      ? scene.componentConfig
      : {
          kind: 'ExperimentScene',
          experimentTitle: scene.overlays.titleText,
          hypothesis: 'Değişkenler kontrollü biçimde test edildiğinde neden-sonuç ilişkisi gözlemlenir.',
          variables: {
            independent: 'Bağımsız Değişken (Değiştirilen)',
            dependent: 'Bağımlı Değişken (Ölçülen)',
            controlled: ['Ortam sıcaklığı', 'Kullanılan düzenek'],
          },
          materials: ['Beherglas', 'Ölçüm aracı', 'Gözlem kayıt tablosu'],
          safetyNotes: ['Laboratuvar güvenliği kurallarına uyulmalıdır.'],
          stages: [
            { id: 's1', phase: 'setup', label: 'Düzenek Kurulumu', visualNote: 'Malzemeler yerleştirilir.' },
            { id: 's2', phase: 'action', label: 'Deneyin Uygulanması', visualNote: 'Bağımsız değişken değiştirilir.' },
            { id: 's3', phase: 'observation', label: 'Gözlem ve Ölçüm', visualNote: 'Değişimler kaydedilir.' },
            { id: 's4', phase: 'conclusion', label: 'Bilimsel Çıkarım', visualNote: 'Hipotez test edilir.' },
          ],
        };

  let activeIdx = Math.min(config.stages.length - 1, Math.floor(sceneProgress * config.stages.length));
  for (let i = config.stages.length - 1; i >= 0; i--) {
    const trig = config.stages[i].trigger;
    if (trig) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: trig, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeIdx = i;
        break;
      }
    }
  }

  const activeStage = config.stages[activeIdx] || config.stages[0];
  const progressAnim = interpolate(sceneProgress, [0, 0.15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · BİLİMSEL DENEY LABORATUVARI"
      accentColor="#22C55E"
      theme="dark"
      eyebrow={`BİLİMSEL SÜREÇ · ${config.experimentTitle}`}
      subtitle={`Hipotez: ${config.hypothesis}`}
      bottomBanner={
        config.safetyNotes && config.safetyNotes.length > 0
          ? `Güvenlik ve Çıkarım: ${config.safetyNotes[0]}`
          : `${activeStage.label}: ${activeStage.visualNote}`
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 76,
          right: 76,
          bottom: 148,
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 36,
          opacity: progressAnim,
        }}
      >
        {/* Left: Stages Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {config.stages.slice(0, 4).map((st, idx) => {
            const meta = PHASE_META[st.phase];
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <div
                key={st.id}
                style={{
                  padding: '20px 24px',
                  borderRadius: 18,
                  background: isActive ? 'rgba(30, 41, 59, 0.96)' : 'rgba(15, 23, 42, 0.72)',
                  border: `2px solid ${isActive ? meta.color : isDone ? '#334155' : 'rgba(51,65,85,0.5)'}`,
                  boxShadow: isActive ? `0 12px 32px ${meta.color}25` : 'none',
                  transform: isActive ? 'translateX(8px)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: `${meta.color}24`,
                      color: meta.color,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {meta.label}
                  </span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC' }}>{st.label}</span>
                </div>
                <div style={{ fontSize: 18, color: '#CBD5E1', lineHeight: 1.4 }}>{st.visualNote}</div>
              </div>
            );
          })}
        </div>

        {/* Right: Variables & Materials Lab Card */}
        <div
          style={{
            padding: 28,
            borderRadius: 22,
            background: 'rgba(15, 23, 42, 0.88)',
            border: '2px solid #334155',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.14em', color: '#38BDF8' }}>
            DENEY DEĞİŞKENLERİ VE MALZEMELER
          </div>

          {config.variables?.independent && (
            <div style={{ padding: '14px 18px', borderRadius: 12, background: 'rgba(56, 189, 248, 0.12)', borderLeft: '4px solid #38BDF8' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#7DD3FC' }}>BAĞIMSIZ DEĞİŞKEN (DEĞİŞTİRİLEN)</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#F8FAFC', marginTop: 4 }}>{config.variables.independent}</div>
            </div>
          )}

          {config.variables?.dependent && (
            <div style={{ padding: '14px 18px', borderRadius: 12, background: 'rgba(245, 158, 11, 0.12)', borderLeft: '4px solid #F59E0B' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#FCD34D' }}>BAĞIMLI DEĞİŞKEN (ÖLÇÜLEN)</div>
              <div style={{ fontSize: 19, fontWeight: 700, color: '#F8FAFC', marginTop: 4 }}>{config.variables.dependent}</div>
            </div>
          )}

          {config.variables?.controlled && config.variables.controlled.length > 0 && (
            <div style={{ padding: '14px 18px', borderRadius: 12, background: 'rgba(34, 197, 94, 0.12)', borderLeft: '4px solid #22C55E' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#86EFAC' }}>KONTROL EDİLEN (SABİT) DEĞİŞKENLER</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: '#E2E8F0', marginTop: 4 }}>
                {config.variables.controlled.join(' · ')}
              </div>
            </div>
          )}

          {config.materials && config.materials.length > 0 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#94A3B8', marginBottom: 8 }}>KULLANILAN MALZEMELER</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {config.materials.map((m, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: '#1E293B',
                      border: '1px solid #475569',
                      color: '#E2E8F0',
                      fontSize: 16,
                      fontWeight: 600,
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
