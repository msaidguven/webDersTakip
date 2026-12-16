'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { LightRefractionSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { AnimatedRay } from '../../components/AnimatedRay';
import { CalloutAnnotation, computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { computeRefractionGeometry } from './scienceMath';

export interface LightRefractionSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const LightRefractionScene: React.FC<LightRefractionSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: LightRefractionSceneConfig =
    scene.componentConfig?.kind === 'LightRefractionScene'
      ? scene.componentConfig
      : {
          kind: 'LightRefractionScene',
          topMedium: { name: 'Hava (Az Yoğun)', refractiveIndex: 1.0, tint: '#0F172A' },
          bottomMedium: { name: 'Su (Çok Yoğun)', refractiveIndex: 1.33, tint: '#0C4A6E' },
          incidenceAngleDeg: 45,
          showNormalLine: true,
          showSpeedChangeParticles: true,
        };

  const resolveMark = (mark: string | undefined, start: number, dur: number) => {
    if (mark) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: { mode: 'bookmark', bookmark: mark, durationSec: dur },
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    return interpolate(sceneProgress, [start, Math.min(1, start + dur)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  };

  const incidentProg = resolveMark(config.cueMarks?.incidentMark, 0.08, 0.28);
  const normalProg = resolveMark(config.cueMarks?.boundaryHitMark, 0.26, 0.2);
  const refractedProg = resolveMark(config.cueMarks?.refractedMark, 0.42, 0.32);
  const angleProg = interpolate(sceneProgress, [0.65, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const boundaryY = 560;
  const hitX = 960;
  const geom = computeRefractionGeometry({
    hitX,
    hitY: boundaryY,
    incidenceAngleDeg: config.incidenceAngleDeg,
    n1: config.topMedium.refractiveIndex,
    n2: config.bottomMedium.refractiveIndex,
    rayLength: 290,
    normalLength: 260,
    arcRadius: 92,
  });

  const pulseTop = (frame / Math.max(1, fps * 1.1)) % 1;
  const pulseBottom = ((frame / Math.max(1, fps * 1.1)) * geom.speedRatio) % 1;
  const towardNormal = config.bottomMedium.refractiveIndex > config.topMedium.refractiveIndex;

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · IŞIĞIN KIRILMASI"
      accentColor="#38BDF8"
      theme="dark"
      eyebrow={`SNELL YASASI · ${config.topMedium.name} → ${config.bottomMedium.name}`}
      bottomBanner={
        geom.isTotalInternalReflection
          ? `Tam İç Yansıma! Sınır açısı aşıldığı için ışın diğer ortama geçemeden yansıdı.`
          : towardNormal
            ? `Az yoğun ortamdan (n=${config.topMedium.refractiveIndex}) çok yoğun ortama (n=${config.bottomMedium.refractiveIndex}) geçen ışın yavaşlar (×${geom.speedRatio}) ve normale yaklaşarak kırılır (${geom.incidenceAngleDeg}° → ${geom.refractedAngleDeg}°).`
            : `Çok yoğun ortamdan (n=${config.topMedium.refractiveIndex}) az yoğun ortama (n=${config.bottomMedium.refractiveIndex}) geçen ışın hızlanır (×${geom.speedRatio}) ve normalden uzaklaşarak kırılır (${geom.incidenceAngleDeg}° → ${geom.refractedAngleDeg}°).`
      }
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Top Medium */}
        <rect x={120} y={240} width={1680} height={boundaryY - 240} rx={16} fill={config.topMedium.tint} fillOpacity={0.55} />
        {/* Bottom Medium */}
        <rect x={120} y={boundaryY} width={1680} height={350} rx={16} fill={config.bottomMedium.tint} fillOpacity={0.72} />
        {/* Boundary line */}
        <line x1={120} y1={boundaryY} x2={1800} y2={boundaryY} stroke="#7DD3FC" strokeWidth={4} />

        {/* Medium labels */}
        <g>
          <rect x={156} y={270} width={330} height={64} rx={12} fill="rgba(15,23,42,0.85)" stroke="#475569" strokeWidth={1.5} />
          <text x={176} y={298} fill="#F8FAFC" fontSize={20} fontWeight={800}>
            1. Ortam: {config.topMedium.name}
          </text>
          <text x={176} y={322} fill="#94A3B8" fontSize={16} fontWeight={600}>
            Kırıcılık İndisi n₁ = {config.topMedium.refractiveIndex} · Hız: v₁
          </text>

          <rect x={156} y={boundaryY + 28} width={330} height={64} rx={12} fill="rgba(15,23,42,0.85)" stroke="#0284C7" strokeWidth={1.5} />
          <text x={176} y={boundaryY + 56} fill="#F8FAFC" fontSize={20} fontWeight={800}>
            2. Ortam: {config.bottomMedium.name}
          </text>
          <text x={176} y={boundaryY + 80} fill="#7DD3FC" fontSize={16} fontWeight={600}>
            Kırıcılık İndisi n₂ = {config.bottomMedium.refractiveIndex} · Hız: {geom.speedRatio}·v₁
          </text>
        </g>

        {/* Normal Line */}
        {config.showNormalLine && (
          <g opacity={normalProg}>
            <line
              x1={geom.normalTop.x}
              y1={geom.normalTop.y}
              x2={geom.normalBottom.x}
              y2={geom.normalBottom.y}
              stroke="#38BDF8"
              strokeWidth={3}
              strokeDasharray="10 8"
            />
            <text x={geom.normalTop.x + 16} y={geom.normalTop.y + 18} fill="#38BDF8" fontSize={18} fontWeight={800}>
              Normal (N)
            </text>
          </g>
        )}

        {/* Unbent reference line (dashed) */}
        <line
          x1={hitX}
          y1={boundaryY}
          x2={hitX + (hitX - geom.incidentStart.x)}
          y2={boundaryY + (boundaryY - geom.incidentStart.y)}
          stroke="#64748B"
          strokeWidth={2}
          strokeDasharray="6 6"
          opacity={refractedProg * 0.7}
        />

        {/* Incident & Refracted Rays */}
        <AnimatedRay
          from={geom.incidentStart}
          to={geom.hitPoint}
          progress={incidentProg}
          color="#FACC15"
          strokeWidth={5.5}
          pulsePhase={config.showSpeedChangeParticles ? pulseTop : undefined}
          arrowAtEnd={true}
        />
        <AnimatedRay
          from={geom.hitPoint}
          to={geom.refractedEnd}
          progress={refractedProg}
          color={geom.isTotalInternalReflection ? '#F472B6' : '#22D3EE'}
          strokeWidth={5.5}
          pulsePhase={config.showSpeedChangeParticles ? pulseBottom : undefined}
          arrowAtEnd={true}
        />

        {/* Angle Arcs */}
        {angleProg > 0.05 && (
          <g opacity={angleProg}>
            {geom.incidentArcPath && <path d={geom.incidentArcPath} fill="none" stroke="#FACC15" strokeWidth={4} />}
            {geom.refractedArcPath && <path d={geom.refractedArcPath} fill="none" stroke="#22D3EE" strokeWidth={4} />}
            <text
              x={geom.incidentLabelPos.x}
              y={geom.incidentLabelPos.y}
              textAnchor="middle"
              fill="#FDE047"
              fontSize={19}
              fontWeight={800}
            >
              θ₁ = {geom.incidenceAngleDeg}°
            </text>
            <text
              x={geom.refractedLabelPos.x}
              y={geom.refractedLabelPos.y}
              textAnchor="middle"
              fill="#67E8F9"
              fontSize={19}
              fontWeight={800}
            >
              θ₂ = {geom.refractedAngleDeg}°
            </text>
          </g>
        )}

        <CalloutAnnotation
          anchor={{
            x: (geom.incidentStart.x + geom.hitPoint.x) / 2,
            y: (geom.incidentStart.y + geom.hitPoint.y) / 2,
          }}
          title="Gelen Işın"
          subtitle={`Ortam hızı: v₁`}
          offsetX={-240}
          offsetY={-20}
          accentColor="#FACC15"
          theme="dark"
          progress={incidentProg}
        />
        <CalloutAnnotation
          anchor={{
            x: geom.hitPoint.x + (geom.refractedEnd.x - geom.hitPoint.x) * 0.72,
            y: geom.hitPoint.y + (geom.refractedEnd.y - geom.hitPoint.y) * 0.72,
          }}
          title={geom.isTotalInternalReflection ? 'Tam İç Yansıma' : 'Kırılan Işın'}
          subtitle={towardNormal ? 'Normale yaklaşır (yavaşlar)' : 'Normalden uzaklaşır (hızlanır)'}
          offsetX={260}
          offsetY={10}
          accentColor="#22D3EE"
          theme="dark"
          progress={refractedProg}
        />
      </svg>
    </LibrarySceneFrame>
  );
};
