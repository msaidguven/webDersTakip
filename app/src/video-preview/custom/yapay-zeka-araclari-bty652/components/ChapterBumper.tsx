import React from 'react';
import { easeOutBack, easeOutCubic, clamp } from '../engine/timeline';

interface ChapterBumperProps {
  chapterNum: number;
  title: string;
  accent: string;
  accentSoft: string;
  progress: number; // 0..1 across ~3.5s
}

export const ChapterBumper: React.FC<ChapterBumperProps> = ({
  chapterNum,
  title,
  accent,
  accentSoft,
  progress,
}) => {
  const enter = easeOutCubic(clamp(progress / 0.28));
  const pop = easeOutBack(clamp((progress - 0.1) / 0.35));
  const exit = progress > 0.84 ? (progress - 0.84) / 0.16 : 0;
  const ringRotate = progress * 110;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(135deg, ${accentSoft} 0%, #ffffff 55%, ${accentSoft} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        opacity: 1 - exit * 0.9,
      }}
    >
      {/* Kinetic background geometry */}
      <svg
        width="1280"
        height="720"
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0 }}
      >
        <g transform={`translate(640, 360) rotate(${ringRotate})`}>
          <circle
            r={230 * (0.7 + enter * 0.3)}
            fill="none"
            stroke={accent}
            strokeOpacity={0.14}
            strokeWidth={2}
            strokeDasharray="16 14"
          />
          <circle
            r={310 * (0.75 + enter * 0.25)}
            fill="none"
            stroke={accent}
            strokeOpacity={0.09}
            strokeWidth={1.5}
          />
          <rect
            x={-180}
            y={-180}
            width={360}
            height={360}
            rx={48}
            fill="none"
            stroke={accent}
            strokeOpacity={0.08}
            strokeWidth={2}
            transform="rotate(45)"
          />
        </g>
        {/* Horizontal sweep lines */}
        <line
          x1={0}
          y1={190}
          x2={1280 * enter}
          y2={190}
          stroke={accent}
          strokeOpacity={0.18}
          strokeWidth={2}
        />
        <line
          x1={1280 * (1 - enter)}
          y1={530}
          x2={1280}
          y2={530}
          stroke={accent}
          strokeOpacity={0.18}
          strokeWidth={2}
        />
      </svg>

      {/* Main badge */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          transform: `translateY(${(1 - enter) * 26}px) scale(${0.92 + pop * 0.08})`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 20px',
            borderRadius: 999,
            background: accent,
            color: '#ffffff',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 2.2,
            boxShadow: `0 12px 30px ${accent}44`,
          }}
        >
          <span>BÖLÜM {chapterNum} / 5</span>
        </div>

        <h1
          className="display-font"
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: '#0f172a',
            textAlign: 'center',
            maxWidth: 960,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h1>

        <div
          style={{
            width: `${Math.min(180, 180 * enter)}px`,
            height: 6,
            borderRadius: 999,
            background: accent,
          }}
        />
      </div>
    </div>
  );
};
