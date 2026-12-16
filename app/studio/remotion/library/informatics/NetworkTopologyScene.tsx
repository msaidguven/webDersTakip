'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { InformaticsSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { AnimatedVectorArrow, computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface NetworkTopologySceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const ROLE_COLORS: Record<string, string> = {
  client: '#38BDF8',
  router: '#A855F7',
  switch: '#6366F1',
  server: '#10B981',
  cloud: '#F59E0B',
  firewall: '#EF4444',
};

function getRoleColor(role: string): string {
  const r = role.toLowerCase();
  if (r.includes('istemci') || r.includes('client') || r.includes('bilgisayar')) return ROLE_COLORS.client;
  if (r.includes('yönlendirici') || r.includes('router') || r.includes('modem')) return ROLE_COLORS.router;
  if (r.includes('anahtar') || r.includes('switch')) return ROLE_COLORS.switch;
  if (r.includes('sunucu') || r.includes('server')) return ROLE_COLORS.server;
  if (r.includes('bulut') || r.includes('cloud') || r.includes('internet')) return ROLE_COLORS.cloud;
  if (r.includes('güvenlik') || r.includes('firewall')) return ROLE_COLORS.firewall;
  return '#38BDF8';
}

/**
 * Ağ Topolojileri ve İnternet Çalışma Mantığı Sahnesi:
 * İstemci, modem/yönlendirici, anahtar, sunucu ve bulut düğümlerini gerçekçi
 * koordinatlarla konumlandırır ve protokol/veri akışı oklarıyla canlandırır.
 */
export const NetworkTopologyScene: React.FC<NetworkTopologySceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: InformaticsSceneConfig =
    scene.componentConfig?.kind === 'NetworkTopologyScene'
      ? scene.componentConfig
      : {
          kind: 'NetworkTopologyScene',
          nodes: [
            { id: 'n1', label: 'Öğrenci Bilgisayarı', role: 'İstemci (Client)', x: 260, y: 560 },
            { id: 'n2', label: 'Modem / Router', role: 'Yönlendirici', x: 700, y: 560 },
            { id: 'n3', label: 'İnternet Bulutu', role: 'WAN / ISS', x: 1140, y: 420 },
            { id: 'n4', label: 'Eğitim Sunucusu', role: 'Web Sunucusu', x: 1580, y: 560 },
          ],
          packetsOrConnections: [
            { id: 'c1', fromId: 'n1', toId: 'n2', protocolOrLabel: 'LAN · Yerel İstek', status: 'normal' },
            { id: 'c2', fromId: 'n2', toId: 'n3', protocolOrLabel: 'IP Yönlendirme', status: 'normal' },
            { id: 'c3', fromId: 'n3', toId: 'n4', protocolOrLabel: 'HTTPS (443)', status: 'encrypted' },
          ],
        };

  const nodes = config.nodes;
  const connections = config.packetsOrConnections || [];

  // Düğüm koordinatları 1920x1080 güvenli sahne alanına yerleştirilir
  const resolvedNodes = nodes.map((n, idx) => {
    const fallbackX = 280 + ((idx * 1360) / Math.max(1, nodes.length - 1));
    const fallbackY = idx % 2 === 0 ? 590 : 450;
    const x = n.x !== undefined ? Math.max(220, Math.min(1700, n.x)) : fallbackX;
    const y = n.y !== undefined ? Math.max(320, Math.min(780, n.y)) : fallbackY;
    return { ...n, x, y, color: getRoleColor(n.role) };
  });

  const nodeMap = new Map(resolvedNodes.map((n) => [n.id, n]));

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="BİLİŞİM TEKNOLOJİLERİ · AĞ MİMARİSİ"
      accentColor="#38BDF8"
      theme="dark"
      eyebrow="BİLGİSAYAR AĞLARI VE İNTERNET ÇALIŞMA MANTIĞI"
      bottomBanner="Veri isteği yerel ağdan (LAN) yönlendiriciye, oradan IP protokolü ile hedef sunucuya ulaşır."
    >
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Bağlantı Okları ve Akan Veri Tanecikleri */}
        {connections.map((conn, idx) => {
          const from = nodeMap.get(conn.fromId);
          const to = nodeMap.get(conn.toId);
          if (!from || !to) return null;

          const p = conn.trigger
            ? computeTriggerProgressAtSec({
                currentSec,
                trigger: conn.trigger,
                audio: scene.sceneAudio,
                scene,
              }).progress
            : interpolate(sceneProgress, [0.12 + idx * 0.18, 0.42 + idx * 0.18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });

          const strokeColor =
            conn.status === 'blocked'
              ? '#EF4444'
              : conn.status === 'encrypted'
                ? '#10B981'
                : '#38BDF8';

          return (
            <AnimatedVectorArrow
              key={conn.id}
              waypoints={[
                { x: from.x, y: from.y },
                { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 55 },
                { x: to.x, y: to.y },
              ]}
              smoothRoute={true}
              progress={p}
              color={strokeColor}
              strokeWidth={5}
              label={conn.protocolOrLabel}
              travelingBeadCount={p > 0.25 ? 2 : 0}
              dashed={conn.status === 'blocked'}
            />
          );
        })}

        {/* Ağ Düğümleri */}
        {resolvedNodes.map((node, idx) => {
          const p = node.trigger
            ? computeTriggerProgressAtSec({
                currentSec,
                trigger: node.trigger,
                audio: scene.sceneAudio,
                scene,
              }).progress
            : interpolate(sceneProgress, [0.04 + idx * 0.08, 0.2 + idx * 0.08], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.back(1.3)),
              });

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y}) scale(${0.7 + p * 0.3})`}
              opacity={p}
            >
              <circle r={66} fill="#0F172A" stroke={node.color} strokeWidth={4} />
              <circle r={54} fill={`${node.color}1E`} />
              <text
                x={0}
                y={-6}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize={16}
                fontWeight={800}
              >
                {node.role.slice(0, 16)}
              </text>
              <text
                x={0}
                y={18}
                textAnchor="middle"
                fill={node.color}
                fontSize={13}
                fontWeight={700}
              >
                {node.id.toUpperCase()}
              </text>
              <rect
                x={-110}
                y={82}
                width={220}
                height={40}
                rx={12}
                fill="#0F172A"
                stroke={node.color}
                strokeWidth={2}
              />
              <text
                x={0}
                y={107}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize={16}
                fontWeight={800}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </LibrarySceneFrame>
  );
};
