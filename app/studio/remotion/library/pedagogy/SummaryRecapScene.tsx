'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { CONCEPT_FLOW_DARK_PALETTE } from '../../theme/lessonTheme';
import { NarrationBand } from '../shared/NarrationBand';

export interface SummaryRecapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const SUMMARY_PARTICLES = Array.from({ length: 12 }, (_, idx) => ({
  x: ((idx * 137) % 92) + 4,
  y: ((idx * 89) % 88) + 6,
  size: (idx % 3) + 2,
  speed: 0.12 + (idx % 4) * 0.05,
  opacity: 0.12 + (idx % 3) * 0.05,
}));

const SummaryDocumentaryBackdrop: React.FC<{ frame: number }> = ({ frame }) => {
  const gridOffsetX = (frame * 0.35) % 120;
  const gridOffsetY = (frame * 0.2) % 120;
  const compassAngle = frame * 0.08;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern
            id="summary-doc-grid"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridOffsetX} ${gridOffsetY})`}
          >
            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#summary-doc-grid)" />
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
      {SUMMARY_PARTICLES.map((p, idx) => {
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

const ACCENT_SEQUENCE = ['amber', 'purple', 'cyan', 'amber', 'purple', 'cyan'] as const;

export const SummaryRecapScene: React.FC<SummaryRecapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);

  const config: PedagogicalFrameSceneConfig =
    scene.componentConfig?.kind === 'SummaryRecapScene'
      ? scene.componentConfig
      : {
          kind: 'SummaryRecapScene',
          curiosityQuestion: scene.overlays.titleText || 'Konu Özeti',
          keyTakeaways: [
            { id: 's1', title: 'Ana Kavram ve Tanım' },
            { id: 's2', title: 'Neden-Sonuç İlişkisi' },
            { id: 's3', title: 'Uygulama ve Örnekler' },
          ],
        };

  const items = (config.keyTakeaways || []).slice(0, 6);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
      theme="legacy-dark"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: CONCEPT_FLOW_DARK_PALETTE.backgroundRadial,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          padding: '84px 80px 220px',
          boxSizing: 'border-box',
        }}
      >
        <SummaryDocumentaryBackdrop frame={frame} />

        <h2
          style={{
            margin: 0,
            fontSize: 56,
            fontWeight: 750,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            color: CONCEPT_FLOW_DARK_PALETTE.titleText,
            textAlign: 'center',
            maxWidth: 1640,
          }}
        >
          {config.curiosityQuestion || scene.overlays.titleText || 'Konu Özeti'}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
            width: '100%',
            maxWidth: 1760,
          }}
        >
          {items.map((item, idx) => {
            const p = item.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: item.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : interpolate(sceneProgress, [0.1 + idx * 0.12, 0.28 + idx * 0.12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });

            const isVisible = p > 0.01;
            const opacity = interpolate(p, [0, 0.45], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const translateY = interpolate(p, [0, 0.55], [18, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });

            const accent = CONCEPT_FLOW_DARK_PALETTE.accents[ACCENT_SEQUENCE[idx % ACCENT_SEQUENCE.length]];

            return (
              <div
                key={item.id}
                style={{
                  opacity: isVisible ? opacity : 0,
                  transform: `translateY(${translateY}px)`,
                  backgroundColor: CONCEPT_FLOW_DARK_PALETTE.cardBg,
                  border: `2px solid ${isVisible ? accent.stroke : CONCEPT_FLOW_DARK_PALETTE.cardBorder}`,
                  boxShadow: isVisible ? `0 18px 46px ${accent.glow}` : 'none',
                  borderRadius: 24,
                  padding: '26px 28px',
                  minHeight: 196,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  gap: 12,
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: accent.stroke,
                  }}
                >
                  {idx + 1}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1.32,
                    color: CONCEPT_FLOW_DARK_PALETTE.titleText,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>

        <NarrationBand
          scene={scene}
          accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
        />
      </div>
    </DocumentaryShell>
  );
};
