'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { InformaticsSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface InterfaceSimulationSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Yazılım Arayüzü, Veri Tabanı Tablosu ve Dijital Vatandaşlık Simülasyonu Sahnesi:
 * Uygulama penceresi, izin/lisans/gizlilik diyaloğu veya veri tabanı kayıt akışını
 * etkileşimli UI penceresi içinde adım adım gösterir.
 */
export const InterfaceSimulationScene: React.FC<InterfaceSimulationSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: InformaticsSceneConfig =
    scene.componentConfig?.kind === 'InterfaceSimulationScene'
      ? scene.componentConfig
      : {
          kind: 'InterfaceSimulationScene',
          nodes: [
            { id: 'ui1', label: 'Uygulama İzin Penceresi', role: 'Gizlilik Denetimi' },
            { id: 'ui2', label: 'Konum & Kamera İzni', role: 'Kullanıcı Onayı' },
            { id: 'ui3', label: 'Güvenli Dijital Ayak İzi', role: 'Dijital Vatandaşlık' },
          ],
          codeOrAlgorithmSteps: [
            { id: 'st1', line: '1. Uygulama gereksiz konum izni istiyor', activeVariables: 'Risk: Yüksek' },
            { id: 'st2', line: '2. Gizlilik ayarlarından izin sınırlandırılır', activeVariables: 'Durum: Denetlendi' },
            { id: 'st3', line: '3. Kişisel veriler korunarak güvenli kullanım sağlanır', activeVariables: 'Güvenlik: Aktif' },
          ],
        };

  const nodes = config.nodes;
  const steps = config.codeOrAlgorithmSteps || [];
  const stepCount = Math.max(1, steps.length);

  let activeIdx = Math.min(stepCount - 1, Math.floor(sceneProgress * (stepCount + 0.25)));
  for (let i = stepCount - 1; i >= 0; i--) {
    const tr = steps[i]?.trigger;
    if (tr) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: tr, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeIdx = i;
        break;
      }
    }
  }
  const activeStep = steps[activeIdx];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="BİLİŞİM · ARAYÜZ VE DİJİTAL VATANDAŞLIK"
      accentColor="#0EA5E9"
      theme="light"
      eyebrow="DİJİTAL VATANDAŞLIK · UYGULAMA VE VERİ SİMÜLASYONU"
      bottomBanner={
        activeStep
          ? `${activeStep.line} (${activeStep.activeVariables || 'Tamamlandı'})`
          : 'Bilinçli dijital vatandaş kişisel verilerini ve telif haklarını korur.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 80,
          right: 80,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.95fr',
          gap: 24,
        }}
      >
        {/* Sol: Simüle Edilen Yazılım Penceresi */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            border: '2px solid #CBD5E1',
            boxShadow: '0 20px 44px rgba(15, 23, 42, 0.1)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Pencere Başlık Çubuğu */}
          <div
            style={{
              background: '#0F172A',
              padding: '14px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, background: '#EF4444' }} />
              <span style={{ width: 12, height: 12, borderRadius: 999, background: '#F59E0B' }} />
              <span style={{ width: 12, height: 12, borderRadius: 999, background: '#10B981' }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#CBD5E1' }}>
              DersTakip · Sistem & Arayüz Simülatörü
            </span>
          </div>

          {/* Pencere İçeriği: Etkileşimli Modüller */}
          <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16, flex: 1, justifyContent: 'center' }}>
            {nodes.map((node, idx) => {
              const p = interpolate(sceneProgress, [0.06 + idx * 0.14, 0.25 + idx * 0.14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const isActive = idx === Math.min(nodes.length - 1, activeIdx);
              return (
                <div
                  key={node.id}
                  style={{
                    opacity: 0.35 + p * 0.65,
                    padding: '18px 22px',
                    borderRadius: 16,
                    background: isActive ? '#E0F2FE' : '#F8FAFC',
                    border: `2.5px solid ${isActive ? '#0284C7' : '#E2E8F0'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 900, color: '#0284C7', letterSpacing: '0.08em' }}>
                      {node.role.toLocaleUpperCase('tr-TR')}
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginTop: 4 }}>
                      {node.label}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '8px 16px',
                      borderRadius: 999,
                      background: isActive ? '#0284C7' : '#CBD5E1',
                      color: '#FFFFFF',
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    {isActive ? 'AKTİF' : 'HAZIR'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sağ: Karar ve Güvenlik Adımları */}
        <div
          style={{
            background: '#0F172A',
            color: '#F8FAFC',
            borderRadius: 24,
            padding: '26px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#38BDF8' }}>
            UYGULAMA VE GÜVENLİK KARARLARI
          </div>
          {steps.map((st, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <div
                key={st.id}
                style={{
                  padding: '16px 20px',
                  borderRadius: 16,
                  background: isCurrent ? 'rgba(14, 165, 233, 0.2)' : '#1E293B',
                  border: `2px solid ${isCurrent ? '#38BDF8' : '#334155'}`,
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 800, color: isCurrent ? '#FDE047' : '#F8FAFC' }}>
                  {st.line}
                </div>
                {st.activeVariables && (
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#38BDF8', marginTop: 6 }}>
                    {st.activeVariables}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
