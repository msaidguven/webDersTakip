'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { LightReflectionSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeReflectionGeometry } from '../../../utils/physicsMath';
import { AnimatedRay } from '../../components/AnimatedRay';
import { CalloutAnnotation, computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface LightReflectionSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const LightReflectionScene: React.FC<LightReflectionSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: LightReflectionSceneConfig =
    scene.componentConfig?.kind === 'LightReflectionScene'
      ? scene.componentConfig
      : {
          kind: 'LightReflectionScene',
          stageVariant: 'angle-laws',
          ambientDarkness: 0.85,
          incidenceAngleDeg: 40,
          rayCount: 1,
          surfaceType: 'flat-mirror',
          showLightSource: true,
          showNormalLine: true,
          showAngleArcs: true,
          showObserverEye: false,
        };

  const resolveMark = (mark: string | undefined, fallbackStart: number, fallbackDur: number) => {
    if (mark) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: { mode: 'bookmark', bookmark: mark, durationSec: fallbackDur },
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    return interpolate(sceneProgress, [fallbackStart, Math.min(1, fallbackStart + fallbackDur)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  };

  const sourceProg = resolveMark(config.cueMarks?.sourceAppearMark, 0.02, 0.16);
  const mirrorProg = resolveMark(config.cueMarks?.mirrorAppearMark, 0.06, 0.18);
  const hitProg = resolveMark(config.cueMarks?.rayHitMark, 0.14, 0.25);
  const normalProg = resolveMark(config.cueMarks?.normalDrawMark, 0.34, 0.18);
  const reflectProg = resolveMark(config.cueMarks?.rayReflectMark, 0.44, 0.28);
  const angleProg = resolveMark(config.cueMarks?.angleRevealMark, 0.62, 0.22);

  const pulsePhase = (frame / Math.max(1, fps * 1.4)) % 1;
  const isSplit = config.surfaceType === 'split-comparison';
  const isRough = config.surfaceType === 'rough-surface';

  const centerHitX = isSplit ? 540 : 960;
  const mirrorY = 740;
  const geom = computeReflectionGeometry(centerHitX, mirrorY, config.incidenceAngleDeg, 350, 320, 108, 0);

  const rayOffsets = Array.from({ length: Math.min(5, Math.max(1, config.rayCount)) }, (_, i) => {
    const mid = (Math.min(5, Math.max(1, config.rayCount)) - 1) / 2;
    return (i - mid) * 76;
  });

  const roughAngles = [-26, 38, -12, 54, -42];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FEN BİLİMLERİ · OPTİK LABORATUVARI"
      accentColor="#FBBF24"
      theme="dark"
      eyebrow={`IŞIĞIN YANSIMASI · ${
        isSplit
          ? 'DÜZGÜN VE DAĞINIK YANSIMA KARŞILAŞTIRMASI'
          : isRough
            ? 'PÜRÜZLÜ YÜZEY (DAĞINIK YANSIMA)'
            : 'YANSIMA KANUNLARI'
      }`}
      backgroundGradient={`radial-gradient(circle at 50% 34%, rgba(15,35,66,${1 - config.ambientDarkness * 0.45}) 0%, #050C1B 68%, #02050D 100%)`}
      bottomBanner={
        config.showAngleArcs && !isSplit && !isRough
          ? `Yansıma Kanunu: Gelme Açısı (${config.incidenceAngleDeg}°) = Yansıma Açısı (${config.incidenceAngleDeg}°)`
          : isSplit
            ? 'Düzgün yüzeyde paralel gelen ışınlar paralel yansır; pürüzlü yüzeyde ışınlar farklı yönlere dağılır.'
            : 'Işık doğrusal yayılır ve yüzeyle karşılaştığında yön değiştirerek yansır.'
      }
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Left/Main Stage */}
        <g>
          {/* Mirror / Surface */}
          {!isRough ? (
            <g opacity={mirrorProg}>
              <rect
                x={isSplit ? 160 : 420}
                y={mirrorY}
                width={isSplit ? 740 : 1080}
                height={18}
                rx={4}
                fill="#94A3B8"
                stroke="#E2E8F0"
                strokeWidth={2}
              />
              {/* Mirror hatching */}
              {Array.from({ length: isSplit ? 18 : 26 }, (_, idx) => {
                const hx = (isSplit ? 180 : 440) + idx * 40;
                return (
                  <line
                    key={idx}
                    x1={hx}
                    y1={mirrorY + 18}
                    x2={hx - 14}
                    y2={mirrorY + 34}
                    stroke="#64748B"
                    strokeWidth={2.5}
                  />
                );
              })}
              <text
                x={centerHitX}
                y={mirrorY + 62}
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize={19}
                fontWeight={700}
              >
                Düzlem Ayna (Pürüzsüz Yüzey)
              </text>
            </g>
          ) : (
            <g opacity={mirrorProg}>
              <path
                d={`M 420 ${mirrorY} ` +
                  Array.from({ length: 18 }, (_, i) => {
                    const px = 420 + (i + 1) * 60;
                    const py = mirrorY + (i % 2 === 0 ? -16 : 12);
                    return `L ${px} ${py}`;
                  }).join(' ')}
                fill="none"
                stroke="#94A3B8"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <text x={960} y={mirrorY + 58} textAnchor="middle" fill="#CBD5E1" fontSize={19} fontWeight={700}>
                Pürüzlü Yüzey (Dağınık Yansıma)
              </text>
            </g>
          )}

          {/* Normal Line */}
          {config.showNormalLine && !isRough && (
            <g opacity={normalProg}>
              <line
                x1={geom.normalTop.x}
                y1={geom.normalTop.y + (1 - normalProg) * 280}
                x2={geom.normalBottom.x}
                y2={geom.normalBottom.y}
                stroke="#38BDF8"
                strokeWidth={3}
                strokeDasharray="10 8"
              />
              <text
                x={geom.normalTop.x}
                y={geom.normalTop.y - 16}
                textAnchor="middle"
                fill="#38BDF8"
                fontSize={20}
                fontWeight={800}
              >
                Normal (N) · 90°
              </text>
              {/* Right angle box */}
              <rect
                x={centerHitX}
                y={mirrorY - 24}
                width={24}
                height={24}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={2}
              />
            </g>
          )}

          {/* Rays */}
          {rayOffsets.map((dx, i) => {
            const g = computeReflectionGeometry(centerHitX + dx, mirrorY, config.incidenceAngleDeg, 340, 300, 104, 0);
            const roughEnd = isRough
              ? computeReflectionGeometry(
                  centerHitX + dx,
                  mirrorY,
                  Math.abs(roughAngles[i % roughAngles.length]),
                  310,
                  260,
                  90,
                  roughAngles[i % roughAngles.length] * 0.35
                ).reflectedEnd
              : g.reflectedEnd;

            return (
              <g key={i}>
                {config.showLightSource && (
                  <g opacity={sourceProg}>
                    <circle cx={g.incidentStart.x} cy={g.incidentStart.y} r={22} fill="#FDE047" fillOpacity={0.25} />
                    <circle cx={g.incidentStart.x} cy={g.incidentStart.y} r={11} fill="#FEF08A" stroke="#F59E0B" strokeWidth={3} />
                  </g>
                )}
                <AnimatedRay
                  from={g.incidentStart}
                  to={g.hitPoint}
                  progress={hitProg}
                  color="#FACC15"
                  strokeWidth={5}
                  pulsePhase={pulsePhase}
                  arrowAtEnd={true}
                />
                <AnimatedRay
                  from={g.hitPoint}
                  to={roughEnd}
                  progress={reflectProg}
                  color="#22D3EE"
                  strokeWidth={5}
                  pulsePhase={pulsePhase}
                  arrowAtEnd={true}
                />
              </g>
            );
          })}

          {/* Angle Arcs & Labels */}
          {config.showAngleArcs && !isRough && config.incidenceAngleDeg > 0 && angleProg > 0.05 && (
            <g opacity={angleProg}>
              <path d={geom.incidentArcPath} fill="none" stroke="#FACC15" strokeWidth={4} />
              <path d={geom.reflectedArcPath} fill="none" stroke="#22D3EE" strokeWidth={4} />
              <rect
                x={geom.incidentLabelPos.x - 52}
                y={geom.incidentLabelPos.y - 20}
                width={104}
                height={36}
                rx={8}
                fill="rgba(15,23,42,0.9)"
                stroke="#FACC15"
                strokeWidth={2}
              />
              <text
                x={geom.incidentLabelPos.x}
                y={geom.incidentLabelPos.y + 5}
                textAnchor="middle"
                fill="#FDE047"
                fontSize={19}
                fontWeight={800}
              >
                i = {config.incidenceAngleDeg}°
              </text>

              <rect
                x={geom.reflectedLabelPos.x - 52}
                y={geom.reflectedLabelPos.y - 20}
                width={104}
                height={36}
                rx={8}
                fill="rgba(15,23,42,0.9)"
                stroke="#22D3EE"
                strokeWidth={2}
              />
              <text
                x={geom.reflectedLabelPos.x}
                y={geom.reflectedLabelPos.y + 5}
                textAnchor="middle"
                fill="#67E8F9"
                fontSize={19}
                fontWeight={800}
              >
                r = {config.incidenceAngleDeg}°
              </text>
            </g>
          )}

          {/* Callouts for Incident & Reflected Rays */}
          {!isSplit && (
            <>
              <CalloutAnnotation
                anchor={{
                  x: (geom.incidentStart.x + geom.hitPoint.x) / 2,
                  y: (geom.incidentStart.y + geom.hitPoint.y) / 2,
                }}
                title="Gelen Işın"
                subtitle="Kaynaktan aynaya ulaşır"
                offsetX={-230}
                offsetY={-40}
                accentColor="#FACC15"
                theme="dark"
                progress={hitProg}
              />
              <CalloutAnnotation
                anchor={{
                  x: (geom.hitPoint.x + geom.reflectedEnd.x) / 2,
                  y: (geom.hitPoint.y + geom.reflectedEnd.y) / 2,
                }}
                title="Yansıyan Işın"
                subtitle="Aynı açıyla geri döner"
                offsetX={230}
                offsetY={-40}
                accentColor="#22D3EE"
                theme="dark"
                progress={reflectProg}
              />
            </>
          )}
        </g>

        {/* Right Split Comparison: Rough Surface */}
        {isSplit && (
          <g>
            <path
              d={`M 1020 ${mirrorY} ` +
                Array.from({ length: 12 }, (_, i) => {
                  const px = 1020 + (i + 1) * 60;
                  const py = mirrorY + (i % 2 === 0 ? -16 : 12);
                  return `L ${px} ${py}`;
                }).join(' ')}
              fill="none"
              stroke="#94A3B8"
              strokeWidth={7}
              strokeLinecap="round"
              opacity={mirrorProg}
            />
            <text x={1380} y={mirrorY + 62} textAnchor="middle" fill="#CBD5E1" fontSize={19} fontWeight={700}>
              Pürüzlü Yüzey (Dağınık Yansıma)
            </text>
            {[-120, 0, 120].map((dx, i) => {
              const g = computeReflectionGeometry(1380 + dx, mirrorY, 35, 320, 260, 80, 0);
              const scatter = computeReflectionGeometry(
                1380 + dx,
                mirrorY,
                Math.abs(roughAngles[i]),
                300,
                220,
                70,
                roughAngles[i] * 0.4
              );
              return (
                <g key={i}>
                  <AnimatedRay
                    from={g.incidentStart}
                    to={g.hitPoint}
                    progress={hitProg}
                    color="#FACC15"
                    strokeWidth={4.5}
                    pulsePhase={pulsePhase}
                  />
                  <AnimatedRay
                    from={g.hitPoint}
                    to={scatter.reflectedEnd}
                    progress={reflectProg}
                    color="#F472B6"
                    strokeWidth={4.5}
                    pulsePhase={pulsePhase}
                  />
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </LibrarySceneFrame>
  );
};
