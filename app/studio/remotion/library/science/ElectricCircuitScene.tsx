'use client';
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { ElectricCircuitSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { computeCircuitMetrics } from './scienceMath';

export interface ElectricCircuitSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const ElectricCircuitScene: React.FC<ElectricCircuitSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: ElectricCircuitSceneConfig =
    scene.componentConfig?.kind === 'ElectricCircuitScene'
      ? scene.componentConfig
      : {
          kind: 'ElectricCircuitScene',
          topology: 'series',
          batteryVolts: 9,
          bulbCount: 2,
          switchState: 'toggle-on-cue',
          showElectronFlow: true,
          visualStyle: 'dual',
        };

  let isSwitchClosed = config.switchState === 'closed';
  if (config.switchState === 'toggle-on-cue') {
    const trigProg = config.switchToggleTrigger
      ? computeTriggerProgressAtSec({
          currentSec,
          trigger: config.switchToggleTrigger,
          audio: scene.sceneAudio,
          scene,
        }).progress
      : sceneProgress > 0.35
        ? 1
        : 0;
    isSwitchClosed = trigProg > 0.5;
  }

  const metrics = computeCircuitMetrics({
    topology: config.topology,
    batteryVolts: config.batteryVolts,
    bulbCount: config.bulbCount,
    isSwitchClosed,
  });

  const count = Math.min(4, Math.max(1, config.bulbCount));
  const electronPhase = ((frame / Math.max(1, fps)) * (0.45 + metrics.bulbBrightness * 0.45)) % 1;

  // Main loop geometry
  const leftX = 360;
  const rightX = 1480;
  const topY = 340;
  const bottomY = 740;

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · ELEKTRİK DEVRELERİ"
      accentColor="#F59E0B"
      theme="dark"
      eyebrow={`BASİT ELEKTRİK DEVRESİ · ${
        config.topology === 'parallel'
          ? 'PARALEL BAĞLAMA'
          : config.topology === 'series'
            ? 'SERİ BAĞLAMA'
            : 'TEK KOLLU DEVRE'
      }`}
      bottomBanner={
        metrics.isLit
          ? `Anahtar KAPALI · Devreden ${metrics.totalCurrentAmps} A akım geçiyor · Her ampul ${metrics.bulbVoltage} V gerilimle ışık veriyor.`
          : 'Anahtar AÇIK · Devre tamamlanmadığı için elektrik akımı geçmez ve ampuller yanmaz.'
      }
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Conductors */}
        {config.topology === 'parallel' && count > 1 ? (
          <g>
            {/* Outer bus */}
            <path
              d={`M ${leftX} ${bottomY} L ${leftX} ${topY} L ${rightX} ${topY} L ${rightX} ${bottomY} Z`}
              fill="none"
              stroke={metrics.isLit ? '#F59E0B' : '#64748B'}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Parallel branches */}
            {Array.from({ length: count }, (_, idx) => {
              const bx = leftX + 260 + idx * ((rightX - leftX - 420) / Math.max(1, count - 1));
              return (
                <line
                  key={idx}
                  x1={bx}
                  y1={topY}
                  x2={bx}
                  y2={bottomY}
                  stroke={metrics.isLit ? '#F59E0B' : '#64748B'}
                  strokeWidth={6}
                />
              );
            })}
          </g>
        ) : (
          <rect
            x={leftX}
            y={topY}
            width={rightX - leftX}
            height={bottomY - topY}
            rx={16}
            fill="none"
            stroke={metrics.isLit ? '#F59E0B' : '#64748B'}
            strokeWidth={7}
          />
        )}

        {/* Electron flow beads when closed */}
        {metrics.isLit &&
          config.showElectronFlow &&
          Array.from({ length: 14 }, (_, idx) => {
            const t = (idx / 14 + electronPhase) % 1;
            const perim = 2 * (rightX - leftX + (bottomY - topY));
            const d = t * perim;
            const w = rightX - leftX;
            const h = bottomY - topY;
            let ex = leftX;
            let ey = topY;
            if (d < w) {
              ex = leftX + d;
              ey = topY;
            } else if (d < w + h) {
              ex = rightX;
              ey = topY + (d - w);
            } else if (d < 2 * w + h) {
              ex = rightX - (d - w - h);
              ey = bottomY;
            } else {
              ex = leftX;
              ey = bottomY - (d - 2 * w - h);
            }
            return (
              <circle
                key={idx}
                cx={ex}
                cy={ey}
                r={7}
                fill="#38BDF8"
                stroke="#E0F2FE"
                strokeWidth={2}
              />
            );
          })}

        {/* Battery (Left side) */}
        <g transform={`translate(${leftX}, ${(topY + bottomY) / 2})`}>
          <rect x={-48} y={-74} width={96} height={148} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
          <line x1={-28} y1={-22} x2={28} y2={-22} stroke="#F8FAFC" strokeWidth={6} />
          <line x1={-15} y1={14} x2={15} y2={14} stroke="#94A3B8" strokeWidth={8} />
          <text x={0} y={-36} textAnchor="middle" fill="#22D3EE" fontSize={22} fontWeight={900}>
            +
          </text>
          <text x={0} y={40} textAnchor="middle" fill="#94A3B8" fontSize={22} fontWeight={900}>
            −
          </text>
          <text x={-72} y={6} textAnchor="end" fill="#F8FAFC" fontSize={22} fontWeight={800}>
            Pil ({config.batteryVolts} V)
          </text>
        </g>

        {/* Switch (Bottom wire) */}
        <g transform={`translate(${(leftX + rightX) / 2}, ${bottomY})`}>
          <rect x={-80} y={-24} width={160} height={48} rx={10} fill="#050C1B" />
          <circle cx={-48} cy={0} r={9} fill="#E2E8F0" />
          <circle cx={48} cy={0} r={9} fill="#E2E8F0" />
          <line
            x1={-48}
            y1={0}
            x2={48}
            y2={isSwitchClosed ? 0 : -42}
            stroke={isSwitchClosed ? '#22C55E' : '#EF4444'}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <text x={0} y={44} textAnchor="middle" fill={isSwitchClosed ? '#4ADE80' : '#FCA5A5'} fontSize={20} fontWeight={800}>
            Anahtar ({isSwitchClosed ? 'KAPALI' : 'AÇIK'})
          </text>
        </g>

        {/* Bulbs */}
        {Array.from({ length: count }, (_, idx) => {
          const bx =
            config.topology === 'parallel' && count > 1
              ? leftX + 260 + idx * ((rightX - leftX - 420) / Math.max(1, count - 1))
              : leftX + 260 + idx * ((rightX - leftX - 520) / Math.max(1, count - 1));
          const by = config.topology === 'parallel' && count > 1 ? (topY + bottomY) / 2 : topY;

          return (
            <g key={idx} transform={`translate(${count === 1 ? (leftX + rightX) / 2 : bx}, ${by})`}>
              {metrics.isLit && (
                <circle
                  cx={0}
                  cy={0}
                  r={64 + metrics.bulbBrightness * 24}
                  fill="#FDE047"
                  fillOpacity={0.25 * metrics.bulbBrightness}
                />
              )}
              <circle
                cx={0}
                cy={0}
                r={36}
                fill={metrics.isLit ? '#FEF08A' : '#1E293B'}
                fillOpacity={metrics.isLit ? 0.35 + metrics.bulbBrightness * 0.65 : 0.9}
                stroke={metrics.isLit ? '#FACC15' : '#94A3B8'}
                strokeWidth={4}
              />
              {/* Schematic X */}
              <line x1={-20} y1={-20} x2={20} y2={20} stroke={metrics.isLit ? '#CA8A04' : '#64748B'} strokeWidth={3.5} />
              <line x1={-20} y1={20} x2={20} y2={-20} stroke={metrics.isLit ? '#CA8A04' : '#64748B'} strokeWidth={3.5} />
              <text x={0} y={-52} textAnchor="middle" fill="#F8FAFC" fontSize={18} fontWeight={800}>
                Ampul {idx + 1}
              </text>
            </g>
          );
        })}

        {/* Telemetry HUD */}
        <g transform="translate(1540, 340)">
          <rect x={0} y={0} width={300} height={240} rx={18} fill="rgba(15, 23, 42, 0.9)" stroke="#334155" strokeWidth={2} />
          <text x={24} y={40} fill="#38BDF8" fontSize={15} fontWeight={800} letterSpacing="0.1em">
            DEVRE ÖLÇÜM PANELİ
          </text>
          <text x={24} y={84} fill="#CBD5E1" fontSize={19} fontWeight={700}>
            Bağlantı: {config.topology === 'parallel' ? 'Paralel' : config.topology === 'series' ? 'Seri' : 'Basit'}
          </text>
          <text x={24} y={122} fill="#CBD5E1" fontSize={19} fontWeight={700}>
            Gerilim: {config.batteryVolts} V
          </text>
          <text x={24} y={160} fill="#FACC15" fontSize={19} fontWeight={800}>
            Akım: {metrics.totalCurrentAmps} A
          </text>
          <text x={24} y={198} fill={metrics.isLit ? '#4ADE80' : '#94A3B8'} fontSize={19} fontWeight={800}>
            Parlaklık: %{Math.round(metrics.bulbBrightness * 100)}
          </text>
        </g>
      </svg>
    </LibrarySceneFrame>
  );
};
