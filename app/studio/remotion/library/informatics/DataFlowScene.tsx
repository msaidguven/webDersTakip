'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { InformaticsSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface DataFlowSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Veri Paketleri ve Siber Güvenlik Akış Sahnesi:
 * Şifreli (HTTPS/TLS), normal ve güvenlik duvarı tarafından engellenen (zararlı)
 * veri paketlerinin hat üzerindeki geçişini ve güvenlik denetimini canlandırır.
 */
export const DataFlowScene: React.FC<DataFlowSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: InformaticsSceneConfig =
    scene.componentConfig?.kind === 'DataFlowScene'
      ? scene.componentConfig
      : {
          kind: 'DataFlowScene',
          nodes: [
            { id: 'src', label: 'Kullanıcı Cihazı', role: 'Kaynak' },
            { id: 'fw', label: 'Güvenlik Duvarı (Firewall)', role: 'Filtre & Denetim' },
            { id: 'dst', label: 'Veri Merkezi / Sunucu', role: 'Hedef' },
          ],
          packetsOrConnections: [
            { id: 'p1', fromId: 'src', toId: 'dst', protocolOrLabel: 'HTTPS · Şifreli Paket', status: 'encrypted' },
            { id: 'p2', fromId: 'src', toId: 'fw', protocolOrLabel: 'Şüpheli İstek (Engellendi)', status: 'blocked' },
            { id: 'p3', fromId: 'src', toId: 'dst', protocolOrLabel: 'Doğrulanmış Yanıt', status: 'normal' },
          ],
        };

  const nodes = config.nodes;
  const packets = config.packetsOrConnections || [];

  const statusMeta = {
    encrypted: { label: 'ŞİFRELİ (GÜVENLİ)', color: '#10B981', bg: 'rgba(16, 185, 129, 0.16)' },
    normal: { label: 'STANDART VERİ', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.16)' },
    blocked: { label: 'ENGELLENDİ (TEHDİT)', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.18)' },
  };

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="BİLİŞİM · VERİ AKIŞI VE SİBER GÜVENLİK"
      accentColor="#10B981"
      theme="dark"
      eyebrow="VERİ PAKETLERİ · ŞİFRELEME VE GÜVENLİK DUVARI"
      bottomBanner="Şifreleme (HTTPS/TLS) veriyi gizler; güvenlik duvarı ise yetkisiz ve zararlı paketleri hedefe ulaşmadan durdurur."
    >
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 84,
          right: 84,
          bottom: 140,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {/* Üst Hat: Düğümler */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.max(2, nodes.length)}, 1fr)`,
            gap: 28,
            alignItems: 'center',
          }}
        >
          {nodes.map((node, idx) => {
            const p = node.trigger
              ? computeTriggerProgressAtSec({ currentSec, trigger: node.trigger, audio: scene.sceneAudio, scene }).progress
              : interpolate(sceneProgress, [0.05 + idx * 0.08, 0.2 + idx * 0.08], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
            const isFirewall = /güvenlik|firewall|denetim/i.test(`${node.label} ${node.role}`);
            const borderColor = isFirewall ? '#F59E0B' : '#38BDF8';
            return (
              <div
                key={node.id}
                style={{
                  opacity: p,
                  transform: `translateY(${(1 - p) * 14}px)`,
                  background: '#0F172A',
                  border: `3px solid ${borderColor}`,
                  borderRadius: 20,
                  padding: '22px 24px',
                  textAlign: 'center',
                  boxShadow: `0 12px 30px ${borderColor}22`,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, color: borderColor, letterSpacing: '0.12em' }}>
                  {node.role.toLocaleUpperCase('tr-TR')}
                </div>
                <div style={{ fontSize: 24, fontWeight: 900, color: '#F8FAFC', marginTop: 8 }}>
                  {node.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Orta & Alt Alan: Paket Akış Kanalları */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1, justifyContent: 'center' }}>
          {packets.map((pkt, idx) => {
            const st = pkt.status || 'normal';
            const meta = statusMeta[st];
            const progress = pkt.trigger
              ? computeTriggerProgressAtSec({ currentSec, trigger: pkt.trigger, audio: scene.sceneAudio, scene }).progress
              : interpolate(sceneProgress, [0.15 + idx * 0.16, 0.72 + idx * 0.08], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.inOut(Easing.cubic),
                });

            // Engellenen paket ortadaki güvenlik duvarında (%50) durur
            const maxTravel = st === 'blocked' ? 0.48 : 0.92;
            const packetXPercent = Math.min(maxTravel, progress * maxTravel) * 100;

            return (
              <div
                key={pkt.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: `2px solid ${meta.color}66`,
                  borderRadius: 18,
                  padding: '18px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#F8FAFC' }}>
                    {pkt.protocolOrLabel || `Paket ${idx + 1}`}
                  </span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: meta.bg,
                      border: `1.5px solid ${meta.color}`,
                      color: meta.color,
                      fontSize: 13,
                      fontWeight: 900,
                    }}
                  >
                    {meta.label}
                  </span>
                </div>

                {/* Kanal Çizgisi ve Hareketli Paket */}
                <div
                  style={{
                    position: 'relative',
                    height: 36,
                    borderRadius: 999,
                    background: '#1E293B',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${packetXPercent}%`,
                      background: `linear-gradient(90deg, ${meta.color}33, ${meta.color})`,
                    }}
                  />
                  {/* Ortada Firewall Çizgisi */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: 0,
                      bottom: 0,
                      width: 4,
                      background: '#F59E0B',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: `calc(${packetXPercent}% - 18px)`,
                      top: 4,
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: meta.color,
                      border: '2px solid #FFFFFF',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
