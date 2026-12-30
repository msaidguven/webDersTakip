import React from 'react';
import { CHAPTERS } from '../data/narration';
import type { PlaybackSnapshot } from '../types';

interface StageChromeProps {
  snapshot: PlaybackSnapshot;
  showSubtitles: boolean;
  onJumpChapter: (idx: number) => void;
}

const FIVE_STEPS = CHAPTERS.filter((c) => c.index >= 1 && c.index <= 5);

export const StageChrome: React.FC<StageChromeProps> = ({
  snapshot,
  showSubtitles,
}) => {
  const { chapter, sentence, isThinkPause, pauseRemainingSec } = snapshot;
  const isBumper = snapshot.scene.sceneId.endsWith('-bumper');

  return (
    <>
      {/* Üst güvenli alan: küçük 5 adımlı ilerleme çubuğu */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 54,
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: isBumper ? 'transparent' : 'rgba(255, 255, 255, 0.84)',
          backdropFilter: isBumper ? 'none' : 'blur(10px)',
          borderBottom: isBumper ? 'none' : '1px solid rgba(15, 23, 42, 0.08)',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: chapter.meta.accent,
            }}
          />
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 0.8,
              color: '#0f172a',
              textTransform: 'uppercase',
            }}
          >
            {chapter.meta.index >= 1 && chapter.meta.index <= 5
              ? `Bölüm ${chapter.meta.index} · ${chapter.meta.title}`
              : chapter.meta.title}
          </span>
        </div>

        {/* 5 adımlı ilerleme çubuğu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {FIVE_STEPS.map((st) => {
            const done = chapter.meta.index > st.index;
            const active = chapter.meta.index === st.index;
            return (
              <div
                key={st.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <div
                  style={{
                    width: active ? 42 : 24,
                    height: 8,
                    borderRadius: 999,
                    background: done || active ? st.accent : 'rgba(15, 23, 42, 0.14)',
                    opacity: done ? 0.65 : active ? 1 : 0.7,
                    transition: 'width 0.3s ease, background 0.3s ease',
                  }}
                />
              </div>
            );
          })}
          <span
            style={{
              marginLeft: 6,
              fontSize: 12,
              fontWeight: 700,
              color: '#475569',
            }}
          >
            BTY.6.5.2
          </span>
        </div>
      </div>

      {/* Alt güvenli alan: altyazı */}
      {showSubtitles && (
        <div
          className="desktop-subtitle-hide-mobile"
          style={{
            position: 'absolute',
            left: 56,
            right: 56,
            bottom: 18,
            minHeight: 54,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 25,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              maxWidth: 1020,
              background: 'rgba(15, 23, 42, 0.9)',
              color: '#f8fafc',
              padding: '10px 22px',
              borderRadius: 14,
              fontSize: 19,
              lineHeight: 1.38,
              fontWeight: 500,
              textAlign: 'center',
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.28)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            {isThinkPause
              ? `Düşünme süresi… (${Math.ceil(pauseRemainingSec)} sn)`
              : sentence.text}
          </div>
        </div>
      )}
    </>
  );
};
