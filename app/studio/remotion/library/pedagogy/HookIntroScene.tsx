'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { CONCEPT_FLOW_DARK_PALETTE } from '../../theme/lessonTheme';

const HOOK_PARTICLES = Array.from({ length: 12 }, (_, idx) => ({
  x: ((idx * 137) % 92) + 4,
  y: ((idx * 89) % 88) + 6,
  size: (idx % 3) + 2,
  speed: 0.12 + (idx % 4) * 0.05,
  opacity: 0.12 + (idx % 3) * 0.05,
}));

const HookDocumentaryBackdrop: React.FC<{ frame: number }> = ({ frame }) => {
  const gridOffsetX = (frame * 0.35) % 120;
  const gridOffsetY = (frame * 0.2) % 120;
  const compassAngle = frame * 0.08;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern
            id="hook-doc-grid"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridOffsetX} ${gridOffsetY})`}
          >
            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hook-doc-grid)" />
      </svg>
      <svg
        width="720"
        height="720"
        viewBox="0 0 400 400"
        fill="none"
        style={{ position: 'absolute', right: -140, bottom: -160, transform: `rotate(${compassAngle}deg)`, opacity: 0.07 }}
      >
        <circle cx="200" cy="200" r="180" stroke="#FBBF24" strokeWidth="1.2" strokeDasharray="6 10" />
        <circle cx="200" cy="200" r="135" stroke="#22D3EE" strokeWidth="1" />
        <circle cx="200" cy="200" r="85" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 8" />
      </svg>
      {HOOK_PARTICLES.map((p, idx) => {
        const yPos = (p.y - frame * p.speed + 100) % 100;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${yPos}%`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: idx % 2 === 0 ? '#FBBF24' : '#22D3EE',
              opacity: p.opacity,
            }}
          />
        );
      })}
    </div>
  );
};

const renderHookCardIcon = (idx: number, stroke: string, fill: string) => {
  const kind = idx % 3;
  if (kind === 0) {
    return (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="22" fill={fill} stroke={stroke} strokeWidth="2.6" />
        <path d="M32 18V32L41 37" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 1) {
    return (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path d="M32 10L40 26L57 28L44 40L47 56L32 48L17 56L20 40L7 28L24 26L32 10Z" fill={fill} stroke={stroke} strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="21" fill={fill} stroke={stroke} strokeWidth="2.6" />
      <circle cx="32" cy="32" r="10" stroke={stroke} strokeWidth="2.4" />
      <circle cx="32" cy="32" r="3.5" fill={stroke} />
    </svg>
  );
};

export interface HookIntroSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Merak Uyandıran Pedagojik Ders Girişi Sahnesi:
 * Dersin başında öğrencinin dikkatini çeken merak sorusunu ve temel öğrenme
 * hedeflerini odak dağıtmayan yalın bir kompozisyonla sunar.
 */
export const HookIntroScene: React.FC<HookIntroSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);

  const config: PedagogicalFrameSceneConfig =
    scene.componentConfig?.kind === 'HookIntroScene'
      ? scene.componentConfig
      : {
          kind: 'HookIntroScene',
          curiosityQuestion: scene.learningObjective || 'Bu derste hangi temel kavramı keşfedeceğiz?',
          keyTakeaways: [
            { id: 'h1', title: 'Temel Kavramın Görsel Mantığı' },
            { id: 'h2', title: 'Günlük Yaşamla Bağlantı' },
            { id: 'h3', title: 'Örneklerle Pekiştirme' },
          ],
        };

  const questionScale = interpolate(sceneProgress, [0, 0.25], [0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const takeaways = config.keyTakeaways || [];
  if (frame === 0) console.info('[trigger-starts]', scene.id, takeaways.map((item) => ({ item: item.title, startSec: item.trigger ? computeTriggerProgressAtSec({ currentSec: 0, trigger: item.trigger, audio: scene.sceneAudio, scene }).window.startSec : null })));

  const accentKeys = ['cyan', 'purple', 'amber'] as const;

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
      theme={scene.lessonTheme || 'legacy-dark'}
      eyebrow=""
      bottomBanner={undefined}
    >
      <HookDocumentaryBackdrop frame={frame} />
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 88,
          right: 88,
          bottom: 110,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 32,
        }}
      >
        <div
          style={{
            transform: `scale(${questionScale})`,
            background: CONCEPT_FLOW_DARK_PALETTE.cardBg,
            border: `2px solid ${CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}`,
            borderRadius: 24,
            padding: '36px 44px',
            boxShadow: `0 18px 46px ${CONCEPT_FLOW_DARK_PALETTE.accents.cyan.glow}`,
            display: 'flex',
            alignItems: 'center',
            gap: 32,
          }}
        >
          <div style={{ flexShrink: 0, filter: `drop-shadow(0 0 18px ${CONCEPT_FLOW_DARK_PALETTE.accents.cyan.glow})` }}>
            <svg width="88" height="88" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="24" fill={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.softBg} stroke={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke} strokeWidth="2.8" />
              <path d="M25 24C25 20.1 28.1 17 32 17C35.9 17 39 20.1 39 24C39 27.5 36.2 29.3 33.8 31.2C32.4 32.3 32 33.4 32 36" stroke={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke} strokeWidth="3" strokeLinecap="round" />
              <circle cx="32" cy="44" r="2.6" fill={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke} />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.16em', color: CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke }}>
              MERAK SORUSU
            </div>
            <div style={{ fontSize: 44, fontWeight: 750, color: CONCEPT_FLOW_DARK_PALETTE.titleText, marginTop: 10, lineHeight: 1.25 }}>
              {config.curiosityQuestion || scene.overlays.titleText}
            </div>
          </div>
        </div>

        {takeaways.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(3, takeaways.length)}, 1fr)`,
              gap: 24,
            }}
          >
            {takeaways.map((item, idx) => {
              const p = item.trigger
                ? computeTriggerProgressAtSec({
                    currentSec,
                    trigger: item.trigger,
                    audio: scene.sceneAudio,
                    scene,
                  }).progress
                : interpolate(sceneProgress, [0.22 + idx * 0.16, 0.42 + idx * 0.16], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
              const accent = CONCEPT_FLOW_DARK_PALETTE.accents[accentKeys[idx % accentKeys.length]];
              return (
                <div
                  key={item.id}
                  style={{
                    opacity: 0.25 + p * 0.75,
                    transform: `translateY(${(1 - p) * 16}px)`,
                    background: CONCEPT_FLOW_DARK_PALETTE.cardBg,
                    border: `1.5px solid ${p > 0.1 ? accent.stroke : CONCEPT_FLOW_DARK_PALETTE.cardBorder}`,
                    boxShadow: p > 0.1 ? `0 14px 36px ${accent.glow}` : 'none',
                    borderRadius: 20,
                    padding: '28px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: 16,
                  }}
                >
                  <div style={{ filter: `drop-shadow(0 0 14px ${accent.glow})` }}>
                    {renderHookCardIcon(idx, accent.stroke, accent.softBg)}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: CONCEPT_FLOW_DARK_PALETTE.titleText, lineHeight: 1.38 }}>
                    {item.title}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </LibrarySceneFrame>
  );
};
