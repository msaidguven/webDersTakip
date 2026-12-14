'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';

interface SyncOverlayLayerProps {
  scene: SceneDefinition;
}

/**
 * Audio-synchronized HTML/SVG overlay layer for scenes with syncCues or sentenceTimings.
 * Renders crisp Turkish highlights and active narration captions without baking text into images.
 */
export const SyncOverlayLayer: React.FC<SyncOverlayLayerProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / Math.max(1, fps);

  const cues = scene.syncCues || [];
  const sentences = scene.sceneAudio?.sentenceTimings || [];

  if (cues.length === 0 && sentences.length === 0) return null;

  const activeCues = cues.filter((c) => currentSec >= c.startSec && currentSec <= c.endSec + 0.35);
  const activeSentence = sentences.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 35,
        fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Active synchronized highlight badges (top-right safe zone) */}
      {activeCues.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 92,
            right: 64,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 10,
            maxWidth: 480,
          }}
        >
          {activeCues.slice(0, 2).map((cue) => {
            const localFrame = Math.max(0, (currentSec - cue.startSec) * fps);
            const opacity = interpolate(localFrame, [0, 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const translateX = interpolate(localFrame, [0, 12], [24, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const isHighlight = cue.action === 'highlight' || cue.action === 'focus';

            return (
              <div
                key={cue.id}
                style={{
                  opacity,
                  transform: `translateX(${translateX}px)`,
                  padding: '10px 18px',
                  borderRadius: 12,
                  background: isHighlight
                    ? 'rgba(14, 116, 144, 0.9)'
                    : 'rgba(15, 23, 42, 0.84)',
                  border: isHighlight
                    ? '1.5px solid rgba(34, 211, 238, 0.85)'
                    : '1px solid rgba(148, 163, 184, 0.35)',
                  color: '#F8FAFC',
                  fontSize: 20,
                  fontWeight: 700,
                  boxShadow: '0 10px 28px rgba(2, 6, 23, 0.45)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {isHighlight ? '✦ ' : ''}
                {cue.text}
              </div>
            );
          })}
        </div>
      )}

      {/* Active synchronized caption bar (bottom safe zone) */}
      {activeSentence && (
        <div
          style={{
            position: 'absolute',
            left: 96,
            right: 96,
            bottom: 34,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              background: 'rgba(4, 10, 24, 0.82)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              color: '#F8FAFC',
              fontSize: 24,
              fontWeight: 600,
              lineHeight: 1.4,
              textAlign: 'center',
              maxWidth: 1420,
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
            }}
          >
            {activeSentence.text}
          </div>
        </div>
      )}
    </div>
  );
};
