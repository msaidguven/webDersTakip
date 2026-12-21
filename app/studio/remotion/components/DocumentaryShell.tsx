'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { formatProjectBadge, getLessonTheme } from '../theme/lessonTheme';

interface DocumentaryShellProps {
  scene: SceneDefinition;
  chapterIndex: number;
  totalChapters: number;
  chapterLabel: string;
  accentColor?: string;
  showTopHud?: boolean;
  theme?: 'dark' | 'light' | 'balanced' | 'documentary' | 'legacy-dark' | 'legacy-light' | 'legacy-balanced';
  children: React.ReactNode;
}

export const DocumentaryShell: React.FC<DocumentaryShellProps> = ({
  scene,
  chapterIndex,
  totalChapters,
  chapterLabel,
  accentColor = '#22D3EE',
  showTopHud = true,
  theme = 'dark',
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const hudOpacity = interpolate(frame, [0, 8], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const sceneProgress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const overallProgress = ((chapterIndex - 1 + sceneProgress) / Math.max(1, totalChapters)) * 100;

  const tokens = getLessonTheme(theme);
  const isLight = theme !== 'dark' && theme !== 'legacy-dark';
  const isBalanced = theme === 'balanced' || theme === 'legacy-balanced';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        fontFamily: tokens.fontFamily,
        color: tokens.text,
        overflow: 'hidden',
        backgroundColor: tokens.background,
      }}
    >
      {/* Main cinematic stage */}
      <div style={{ position: 'absolute', inset: 0 }}>{children}</div>

      {/* Minimalist top chapter indicator */}
      {showTopHud && (
        <div
          style={{
            position: 'absolute',
            top: 32,
            left: 64,
            right: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: hudOpacity,
            pointerEvents: 'none',
            zIndex: 30,
          }}
        >
          {chapterLabel ? <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              ...(isBalanced
                ? {
                    padding: '7px 16px',
                    borderRadius: 999,
                    background: 'rgba(255, 255, 255, 0.88)',
                    border: '1px solid #CBD5E1',
                    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)',
                  }
                : {}),
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: accentColor,
                boxShadow: isLight || isBalanced ? 'none' : `0 0 16px ${accentColor}`,
              }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: isLight || isBalanced ? '#1E293B' : '#E2E8F0',
              }}
            >
              {String(chapterIndex).padStart(2, '0')} / {String(totalChapters).padStart(2, '0')} · {chapterLabel}
            </span>
          </div> : <div />}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '7px 16px',
              borderRadius: 999,
              background: isLight
                ? 'rgba(255, 255, 255, 0.92)'
                : isBalanced
                  ? 'rgba(244, 246, 249, 0.94)'
                  : 'rgba(10, 22, 46, 0.58)',
              border: isLight || isBalanced
                ? '1px solid #CBD5E1'
                : '1px solid rgba(148, 163, 184, 0.22)',
              boxShadow: isLight || isBalanced ? '0 3px 12px rgba(15, 23, 42, 0.12)' : 'none',
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: isLight || isBalanced ? '#0369A1' : '#22D3EE',
                letterSpacing: '0.08em',
              }}
            >
              DERS TAKİP
            </span>
            <span
              style={{
                width: 1,
                height: 14,
                background: isLight || isBalanced ? '#CBD5E1' : 'rgba(148,163,184,0.3)',
              }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: isLight || isBalanced ? '#334155' : '#CBD5E1',
              }}
            >
              {scene.projectGrade !== undefined && scene.projectSubject
                ? formatProjectBadge(scene.projectGrade, scene.projectSubject)
                : scene.overlays.badgeText || formatProjectBadge(6, 'Sosyal Bilgiler')}
            </span>
          </div>
        </div>
      )}

      {/* Ultra-slim progress bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          background: isLight || isBalanced
            ? 'rgba(15, 23, 42, 0.1)'
            : 'rgba(148, 163, 184, 0.14)',
          zIndex: 40,
        }}
      >
        <div
          style={{
            width: `${Math.min(100, Math.max(0, overallProgress))}%`,
            height: '100%',
            background: isLight || isBalanced ? accentColor : `linear-gradient(90deg, #06B6D4, ${accentColor})`,
          }}
        />
      </div>
    </div>
  );
};
