'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { GeometrySceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface GeometrySceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const GeometryScene: React.FC<GeometrySceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: GeometrySceneConfig =
    scene.componentConfig?.kind === 'GeometryScene'
      ? scene.componentConfig
      : {
          kind: 'GeometryScene',
          shapes: [
            {
              id: 'tri-1',
              shapeType: 'triangle',
              dimensionsLabel: 'Taban: 8 cm · Yükseklik: 6 cm · Alan: 24 cm²',
              highlightedEdgesOrAngles: ['60°', '60°', '60°'],
            },
          ],
          transformations: [
            { id: 't1', type: 'measure-perimeter', label: 'Kenar ve açı ölçümleri' },
            { id: 't2', type: 'fill-area', label: 'İç bölge (Alan) dolgusu' },
          ],
          showCoordinateGrid: true,
        };

  const drawProg = interpolate(sceneProgress, [0.05, 0.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const transforms = config.transformations || [];
  let activeTrIdx = transforms.length > 0 ? Math.min(transforms.length - 1, Math.floor(sceneProgress * transforms.length)) : -1;
  for (let i = transforms.length - 1; i >= 0; i--) {
    const tr = transforms[i].trigger;
    if (tr) {
      const p = computeTriggerProgressAtSec({ currentSec, trigger: tr, audio: scene.sceneAudio, scene }).progress;
      if (p > 0.05) {
        activeTrIdx = i;
        break;
      }
    }
  }
  const activeTransform = activeTrIdx >= 0 ? transforms[activeTrIdx] : undefined;
  const fillOpacity = activeTransform?.type === 'fill-area' ? 0.35 : 0.18;
  const rotationDeg = activeTransform?.type === 'rotate' ? interpolate(sceneProgress, [0.3, 0.8], [0, 30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;

  const shapes = config.shapes.slice(0, 3);
  const spacing = 1480 / Math.max(1, shapes.length);

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="MATEMATİK · GEOMETRİ VE ÖLÇME"
      accentColor="#10B981"
      theme="dark"
      eyebrow="KOORDİNAT VE ŞEKİL ANALİZİ"
      bottomBanner={
        activeTransform
          ? `${activeTransform.label} · ${shapes[0]?.dimensionsLabel || ''}`
          : shapes[0]?.dimensionsLabel || 'Geometrik şekiller kenar, köşe ve açı özellikleriyle tanımlanır.'
      }
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Coordinate axes if enabled */}
        {config.showCoordinateGrid !== false && (
          <g opacity={0.35}>
            <line x1={180} y1={560} x2={1740} y2={560} stroke="#64748B" strokeWidth={2} />
            <line x1={960} y1={260} x2={960} y2={860} stroke="#64748B" strokeWidth={2} />
          </g>
        )}

        {shapes.map((sh, idx) => {
          const cx = 220 + spacing * (idx + 0.5);
          const cy = 530;
          const color = idx === 0 ? '#10B981' : idx === 1 ? '#38BDF8' : '#F59E0B';

          return (
            <g
              key={sh.id}
              transform={`translate(${cx}, ${cy}) rotate(${rotationDeg}) scale(${0.8 + drawProg * 0.2})`}
              opacity={drawProg}
            >
              {sh.shapeType === 'triangle' && (
                <>
                  <polygon
                    points="0,-165 -170,130 170,130"
                    fill={color}
                    fillOpacity={fillOpacity}
                    stroke={color}
                    strokeWidth={5}
                    strokeLinejoin="round"
                  />
                  {/* Height line */}
                  <line x1={0} y1={-165} x2={0} y2={130} stroke="#FACC15" strokeWidth={3} strokeDasharray="8 6" />
                  <circle cx={0} cy={-165} r={7} fill="#FFFFFF" />
                  <circle cx={-170} cy={130} r={7} fill="#FFFFFF" />
                  <circle cx={170} cy={130} r={7} fill="#FFFFFF" />
                  <text x={0} y={-182} textAnchor="middle" fill="#F8FAFC" fontSize={20} fontWeight={800}>
                    A {sh.highlightedEdgesOrAngles?.[0] ? `(${sh.highlightedEdgesOrAngles[0]})` : ''}
                  </text>
                  <text x={-190} y={145} textAnchor="end" fill="#F8FAFC" fontSize={20} fontWeight={800}>
                    B {sh.highlightedEdgesOrAngles?.[1] ? `(${sh.highlightedEdgesOrAngles[1]})` : ''}
                  </text>
                  <text x={190} y={145} textAnchor="start" fill="#F8FAFC" fontSize={20} fontWeight={800}>
                    C {sh.highlightedEdgesOrAngles?.[2] ? `(${sh.highlightedEdgesOrAngles[2]})` : ''}
                  </text>
                </>
              )}

              {(sh.shapeType === 'rectangle' || sh.shapeType === 'square') && (
                <>
                  <rect
                    x={sh.shapeType === 'square' ? -140 : -190}
                    y={-130}
                    width={sh.shapeType === 'square' ? 280 : 380}
                    height={sh.shapeType === 'square' ? 280 : 260}
                    fill={color}
                    fillOpacity={fillOpacity}
                    stroke={color}
                    strokeWidth={5}
                  />
                  <text x={0} y={-148} textAnchor="middle" fill="#FDE047" fontSize={20} fontWeight={800}>
                    {sh.shapeType === 'square' ? 'Kare (Tüm kenarlar eşit)' : 'Dikdörtgen (90° dik açılar)'}
                  </text>
                </>
              )}

              {sh.shapeType === 'circle' && (
                <>
                  <circle cx={0} cy={0} r={155} fill={color} fillOpacity={fillOpacity} stroke={color} strokeWidth={5} />
                  <line x1={0} y1={0} x2={155} y2={0} stroke="#FACC15" strokeWidth={4} />
                  <circle cx={0} cy={0} r={6} fill="#FFFFFF" />
                  <text x={78} y={-14} textAnchor="middle" fill="#FDE047" fontSize={20} fontWeight={800}>
                    r (Yarıçap)
                  </text>
                </>
              )}

              {sh.shapeType === 'polygon' && (
                <polygon
                  points="0,-160 152,-50 94,130 -94,130 -152,-50"
                  fill={color}
                  fillOpacity={fillOpacity}
                  stroke={color}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              )}

              {sh.dimensionsLabel && (
                <text x={0} y={205} textAnchor="middle" fill="#CBD5E1" fontSize={19} fontWeight={700}>
                  {sh.dimensionsLabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </LibrarySceneFrame>
  );
};
