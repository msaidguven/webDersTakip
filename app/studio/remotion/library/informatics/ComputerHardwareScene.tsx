'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { InformaticsSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface ComputerHardwareSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * 2.5D Bilgisayar Donanımı ve Sistem Mimarisi Sahnesi:
 * İşlemci (CPU), Bellek (RAM), Kalıcı Depolama (SSD) ve Giriş/Çıkış birimlerini
 * anakart veri yolu bağlantılarıyla katmanlı olarak canlandırır.
 */
export const ComputerHardwareScene: React.FC<ComputerHardwareSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: InformaticsSceneConfig =
    scene.componentConfig?.kind === 'ComputerHardwareScene'
      ? scene.componentConfig
      : {
          kind: 'ComputerHardwareScene',
          nodes: [
            { id: 'cpu', label: 'İşlemci (CPU)', role: 'Aritmetik, Mantık ve Kontrol Merkezi' },
            { id: 'ram', label: 'Ana Bellek (RAM)', role: 'Geçici ve Hızlı Çalışma Alanı' },
            { id: 'ssd', label: 'Depolama (SSD/HDD)', role: 'Kalıcı Veri ve Dosya Saklama' },
            { id: 'io', label: 'Giriş / Çıkış Birimleri', role: 'Klavye, Fare, Ekran ve Yazıcı' },
          ],
          packetsOrConnections: [
            { id: 'bus1', fromId: 'io', toId: 'cpu', protocolOrLabel: 'Girdi Sinyali', status: 'normal' },
            { id: 'bus2', fromId: 'ssd', toId: 'ram', protocolOrLabel: 'Program Yükleme', status: 'normal' },
            { id: 'bus3', fromId: 'ram', toId: 'cpu', protocolOrLabel: 'Yüksek Hızlı Veri Yolu', status: 'encrypted' },
          ],
        };

  const nodes = config.nodes;
  const count = nodes.length;

  const nodeProgresses = nodes.map((n, idx) => {
    if (n.trigger) {
      return computeTriggerProgressAtSec({ currentSec, trigger: n.trigger, audio: scene.sceneAudio, scene }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.65;
    return interpolate(sceneProgress, [start, Math.min(0.95, start + 0.18)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  let activeIdx = 0;
  for (let i = count - 1; i >= 0; i--) {
    if (nodeProgresses[i] > 0.05) {
      activeIdx = i;
      break;
    }
  }
  const activeNode = nodes[activeIdx] || nodes[0];

  const cardColors = ['#38BDF8', '#A855F7', '#10B981', '#F59E0B', '#F43F5E'];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="BİLİŞİM · BİLGİSAYAR DONANIMI"
      accentColor="#A855F7"
      theme="dark"
      eyebrow="SİSTEM MİMARİSİ · ANAKART VE DONANIM KATMANLARI"
      bottomBanner={`Odak Donanım: ${activeNode.label} — ${activeNode.role}`}
    >
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 80,
          right: 80,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.95fr',
          gap: 24,
        }}
      >
        {/* Sol: 2.5D Anakart Katman Düzeni */}
        <div
          style={{
            background: 'linear-gradient(145deg, #0F172A 0%, #1E293B 100%)',
            borderRadius: 26,
            border: '3px solid #334155',
            padding: 28,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 18,
            alignContent: 'center',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.45)',
          }}
        >
          {nodes.map((node, idx) => {
            const p = nodeProgresses[idx];
            const color = cardColors[idx % cardColors.length];
            const isActive = idx === activeIdx;
            return (
              <div
                key={node.id}
                style={{
                  opacity: 0.3 + p * 0.7,
                  transform: `perspective(900px) rotateX(6deg) translateY(${isActive ? -8 : 0}px)`,
                  background: isActive ? `${color}22` : '#0B1220',
                  border: `3px solid ${isActive ? color : '#334155'}`,
                  borderRadius: 18,
                  padding: '22px 20px',
                  boxShadow: isActive ? `0 16px 32px ${color}30` : '0 8px 18px rgba(0,0,0,0.35)',
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 900, color, letterSpacing: '0.12em' }}>
                  DONANIM BİRİMİ {idx + 1}
                </div>
                <div style={{ fontSize: 24, fontWeight: 900, color: '#F8FAFC', marginTop: 8 }}>
                  {node.label}
                </div>
                <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 8, lineHeight: 1.4 }}>
                  {node.role}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sağ: Veri Yolu ve Aktif Bileşen Açıklaması */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: 26,
            border: '2px solid #334155',
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#94A3B8' }}>
              ANAKART VERİ YOLU (SYSTEM BUS)
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, color: '#FDE047', marginTop: 12 }}>
              {activeNode.label}
            </div>
            <div style={{ fontSize: 21, color: '#E2E8F0', marginTop: 12, lineHeight: 1.5 }}>
              {activeNode.role}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', letterSpacing: '0.1em' }}>
              BİLEŞENLER ARASI VERİ İLETİMİ
            </div>
            {(config.packetsOrConnections || []).map((conn, idx) => (
              <div
                key={conn.id}
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: '#1E293B',
                  borderLeft: `5px solid ${cardColors[idx % cardColors.length]}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 16, fontWeight: 700, color: '#F8FAFC' }}>
                  {conn.fromId.toUpperCase()} → {conn.toId.toUpperCase()}
                </span>
                <span style={{ fontSize: 15, fontWeight: 700, color: '#38BDF8' }}>
                  {conn.protocolOrLabel || 'Veri Akışı'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
