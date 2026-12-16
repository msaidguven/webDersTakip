'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { GraphSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface GraphSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const CHART_PALETTE = ['#38BDF8', '#22C55E', '#F59E0B', '#A855F7', '#F43F5E', '#14B8A6'];

export const GraphScene: React.FC<GraphSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: GraphSceneConfig =
    scene.componentConfig?.kind === 'GraphScene'
      ? scene.componentConfig
      : {
          kind: 'GraphScene',
          chartType: 'coordinate',
          xAxisLabel: 'Zaman (saat)',
          yAxisLabel: 'Yol (km)',
          xDomain: [0, 5],
          yDomain: [0, 120],
          points: [
            { id: 'p1', x: 1, y: 25, label: '(1, 25)' },
            { id: 'p2', x: 2, y: 50, label: '(2, 50)' },
            { id: 'p3', x: 3, y: 75, label: '(3, 75)' },
            { id: 'p4', x: 4, y: 100, label: '(4, 100)' },
          ],
          connectAsCurve: 'linear',
        };

  const chartType = config.chartType || 'coordinate';
  const axisProg = interpolate(sceneProgress, [0.02, 0.24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const left = 260;
  const right = 1480;
  const top = 280;
  const bottom = 820;
  const plotW = right - left;
  const plotH = bottom - top;

  const [xMin, xMax] = config.xDomain;
  const [yMin, yMax] = config.yDomain;
  const xSpan = Math.max(1e-6, xMax - xMin);
  const ySpan = Math.max(1e-6, yMax - yMin);

  const mapX = (vx: number) => left + ((vx - xMin) / xSpan) * plotW;
  const mapY = (vy: number) => bottom - ((vy - yMin) / ySpan) * plotH;

  const pointStates = config.points.map((pt, idx) => {
    const p = pt.trigger
      ? computeTriggerProgressAtSec({ currentSec, trigger: pt.trigger, audio: scene.sceneAudio, scene }).progress
      : interpolate(sceneProgress, [0.22 + idx * 0.12, 0.36 + idx * 0.12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
    return { pt, prog: p, sx: mapX(pt.x), sy: mapY(pt.y) };
  });

  const curveProg = interpolate(sceneProgress, [0.55, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="MATEMATİK · VERİ ANALİZİ VE GRAFİKLER"
      accentColor="#0EA5E9"
      theme="dark"
      eyebrow={`GRAFİK MODELİ · ${
        chartType === 'bar'
          ? 'SÜTUN GRAFİĞİ'
          : chartType === 'pie'
            ? 'DAİRE GRAFİĞİ'
            : chartType === 'line'
              ? 'ÇİZGİ GRAFİĞİ'
              : 'KOORDİNAT SİSTEMİ'
      }`}
      bottomBanner={`X Ekseni: ${config.xAxisLabel} · Y Ekseni: ${config.yAxisLabel} · Toplam ${config.points.length} veri noktası`}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {chartType === 'pie' ? (
          /* Pie Chart */
          (() => {
            const total = config.points.reduce((s, p) => s + Math.max(0, p.y), 0) || 1;
            const cx = 760;
            const cy = 560;
            const r = 220;
            let accAngle = -Math.PI / 2;
            return (
              <g>
                {config.points.map((pt, idx) => {
                  const frac = Math.max(0, pt.y) / total;
                  const sliceAngle = frac * Math.PI * 2 * axisProg;
                  const x1 = cx + Math.cos(accAngle) * r;
                  const y1 = cy + Math.sin(accAngle) * r;
                  const x2 = cx + Math.cos(accAngle + sliceAngle) * r;
                  const y2 = cy + Math.sin(accAngle + sliceAngle) * r;
                  const largeArc = sliceAngle > Math.PI ? 1 : 0;
                  const midAngle = accAngle + sliceAngle / 2;
                  const lx = cx + Math.cos(midAngle) * (r * 0.65);
                  const ly = cy + Math.sin(midAngle) * (r * 0.65);
                  accAngle += sliceAngle;
                  const color = CHART_PALETTE[idx % CHART_PALETTE.length];
                  return (
                    <g key={pt.id}>
                      <path
                        d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={color}
                        stroke="#0F172A"
                        strokeWidth={3}
                      />
                      {axisProg > 0.6 && (
                        <text x={lx} y={ly} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800}>
                          %{Math.round(frac * 100)}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })()
        ) : (
          /* Coordinate / Bar / Line Chart */
          <g>
            {/* Axes */}
            <line
              x1={left}
              y1={bottom}
              x2={left + plotW * axisProg}
              y2={bottom}
              stroke="#94A3B8"
              strokeWidth={4}
            />
            <line
              x1={left}
              y1={bottom}
              x2={left}
              y2={bottom - plotH * axisProg}
              stroke="#94A3B8"
              strokeWidth={4}
            />
            <text x={right + 16} y={bottom + 6} fill="#38BDF8" fontSize={20} fontWeight={800}>
              {config.xAxisLabel}
            </text>
            <text x={left} y={top - 22} textAnchor="middle" fill="#38BDF8" fontSize={20} fontWeight={800}>
              {config.yAxisLabel}
            </text>

            {/* Grid ticks */}
            {[0.25, 0.5, 0.75, 1].map((t, i) => {
              const gy = bottom - plotH * t;
              const val = Math.round(yMin + ySpan * t);
              return (
                <g key={i} opacity={axisProg * 0.65}>
                  <line x1={left} y1={gy} x2={right} y2={gy} stroke="#334155" strokeWidth={1.5} strokeDasharray="6 6" />
                  <text x={left - 16} y={gy + 6} textAnchor="end" fill="#94A3B8" fontSize={16} fontWeight={700}>
                    {val}
                  </text>
                </g>
              );
            })}

            {chartType === 'bar' ? (
              pointStates.map(({ pt, prog, sx, sy }, idx) => {
                const barW = Math.min(90, plotW / Math.max(2, pointStates.length * 1.8));
                const barH = (bottom - sy) * prog;
                const color = CHART_PALETTE[idx % CHART_PALETTE.length];
                return (
                  <g key={pt.id}>
                    <rect
                      x={sx - barW / 2}
                      y={bottom - barH}
                      width={barW}
                      height={Math.max(0, barH)}
                      rx={8}
                      fill={color}
                    />
                    <text x={sx} y={bottom - barH - 12} textAnchor="middle" fill="#F8FAFC" fontSize={18} fontWeight={800} opacity={prog}>
                      {pt.y}
                    </text>
                    <text x={sx} y={bottom + 28} textAnchor="middle" fill="#CBD5E1" fontSize={17} fontWeight={700}>
                      {pt.label || pt.x}
                    </text>
                  </g>
                );
              })
            ) : (
              <>
                {/* Polyline / Linear connection */}
                {config.connectAsCurve && config.connectAsCurve !== 'none' && pointStates.length >= 2 && (
                  <path
                    d={pointStates.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.sx} ${p.sy}`).join(' ')}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={4.5}
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - curveProg}
                  />
                )}

                {/* Points */}
                {pointStates.map(({ pt, prog, sx, sy }, idx) => {
                  const color = CHART_PALETTE[idx % CHART_PALETTE.length];
                  return (
                    <g key={pt.id} opacity={prog}>
                      <line x1={sx} y1={bottom} x2={sx} y2={sy} stroke="#475569" strokeWidth={1.5} strokeDasharray="4 4" />
                      <circle cx={sx} cy={sy} r={10 * prog} fill={color} stroke="#FFFFFF" strokeWidth={3} />
                      <text x={sx} y={sy - 18} textAnchor="middle" fill="#FDE047" fontSize={17} fontWeight={800}>
                        {pt.label || `(${pt.x}, ${pt.y})`}
                      </text>
                      <text x={sx} y={bottom + 28} textAnchor="middle" fill="#CBD5E1" fontSize={16} fontWeight={700}>
                        {pt.x}
                      </text>
                    </g>
                  );
                })}
              </>
            )}
          </g>
        )}

        {/* Right Side Data Table */}
        <g transform="translate(1540, 290)">
          <rect x={0} y={0} width={310} height={480} rx={18} fill="rgba(15, 23, 42, 0.88)" stroke="#334155" strokeWidth={2} />
          <text x={24} y={40} fill="#38BDF8" fontSize={15} fontWeight={800} letterSpacing="0.1em">
            VERİ TABLOSU
          </text>
          {config.points.slice(0, 7).map((pt, idx) => (
            <g key={pt.id} transform={`translate(20, ${68 + idx * 54})`}>
              <rect x={0} y={0} width={270} height={44} rx={10} fill="rgba(30, 41, 59, 0.65)" />
              <circle cx={20} cy={22} r={7} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
              <text x={38} y={28} fill="#F8FAFC" fontSize={17} fontWeight={700}>
                {pt.label || `x=${pt.x}`}
              </text>
              <text x={252} y={28} textAnchor="end" fill="#7DD3FC" fontSize={17} fontWeight={800}>
                {pt.y}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </LibrarySceneFrame>
  );
};
