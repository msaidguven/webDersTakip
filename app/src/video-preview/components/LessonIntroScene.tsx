'use client';

import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../timeline';
import type { PreviewSceneProps } from '../types';

export interface LessonIntroSceneConfig {
  gradeLabel: string;
  subjectLabel: string;
  unitLabel: string;
  topicTitle: string;
  accentColor: string;
  secondaryColor?: string;
  learningPoints: [string, string, string];
  startPointTitle: string;
  startPointHint: string;
}

function wrapTitle(title: string, maxChars = 30): string[] {
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export function createLessonIntroScene(config: LessonIntroSceneConfig) {
  const secondary = config.secondaryColor || '#38bdf8';
  const titleLines = wrapTitle(config.topicTitle, 28);
  const titleFontSize = titleLines.length > 1 ? 52 : 58;

  return function LessonIntroScene({ progress, sceneTime, thumbnail }: PreviewSceneProps) {
    const badgeIn = easeOutCubic(segment(progress, 0, 0.16));
    const titleIn = easeOutBack(segment(progress, 0.04, 0.24));
    const goalHeaderIn = easeOutCubic(segment(progress, 0.24, 0.36));
    const startIn = easeOutCubic(segment(progress, 0.72, 0.92));
    const orbitRot = Number(((sceneTime * 10) % 360).toFixed(2));
    const arrowBob = Number((Math.sin(sceneTime * 3.2) * 4).toFixed(2));
    const accentSlug = config.accentColor.replace('#', '');
    const secondarySlug = secondary.replace('#', '');

    if (thumbnail) {
      return (
        <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label={config.topicTitle}>
          <rect x="0" y="0" width="1280" height="720" fill="#0f172a" fillOpacity="0.06" />
          <rect x="96" y="138" width="1088" height="444" rx="44" fill="#ffffff" fillOpacity="0.96" stroke={config.accentColor} strokeWidth="8" />
          <rect x="150" y="198" width="320" height="58" rx="29" fill={config.accentColor} />
          <text x="310" y="236" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800">
            DERS GİRİŞİ
          </text>
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="150"
              y={340 + idx * 74}
              fill="#0f172a"
              fontSize={titleLines.length > 1 ? 58 : 66}
              fontWeight="900"
            >
              {line}
            </text>
          ))}
          <text x="150" y={520} fill="#475569" fontSize="30" fontWeight="700">
            {config.gradeLabel} • {config.subjectLabel}
          </text>
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label={`${config.topicTitle} Giriş`}>
        <defs>
          <radialGradient id={`introGlow-${accentSlug}`} cx="85%" cy="18%" r="55%">
            <stop offset="0%" stopColor={config.accentColor} stopOpacity="0.2" />
            <stop offset="100%" stopColor={config.accentColor} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`introGlow2-${secondarySlug}`} cx="12%" cy="82%" r="48%">
            <stop offset="0%" stopColor={secondary} stopOpacity="0.18" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0" />
          </radialGradient>
          <filter id={`introCardShadow-${accentSlug}`} x="-8%" y="-12%" width="116%" height="136%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Subtle geometric atmosphere */}
        <rect x="0" y="0" width="1280" height="720" fill={`url(#introGlow-${accentSlug})`} />
        <rect x="0" y="0" width="1280" height="720" fill={`url(#introGlow2-${secondarySlug})`} />
        <g opacity="0.08">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 108} y1="0" x2={i * 108} y2="720" stroke={config.accentColor} strokeWidth="1" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 104} x2="1280" y2={i * 104} stroke={config.accentColor} strokeWidth="1" />
          ))}
        </g>

        {/* Decorative animated orbital accent on top right */}
        <g transform="translate(1110, 155)" opacity="0.45">
          <g transform={`rotate(${orbitRot})`}>
            <circle r="118" fill="none" stroke={config.accentColor} strokeWidth="2.5" strokeDasharray="16 14" />
            <circle cx="118" cy="0" r="6" fill={config.accentColor} />
          </g>
          <g transform={`rotate(${Number((-orbitRot * 1.4).toFixed(2))})`}>
            <circle r="84" fill="none" stroke={secondary} strokeWidth="2" strokeDasharray="8 10" opacity="0.8" />
            <circle cx="-84" cy="0" r="4.5" fill={secondary} />
          </g>
          <circle r="38" fill={config.accentColor} fillOpacity="0.1" />
        </g>

        {/* Top eyebrow: Grade • Subject • Unit */}
        <g transform={`translate(76, ${78 - (1 - badgeIn) * 14})`} opacity={1}>
          <rect width="690" height="44" rx="22" fill="#0f172a" />
          <circle cx="26" cy="22" r="7" fill={secondary} />
          <text x="46" y="29" fill="#f8fafc" fontSize="18" fontWeight="700">
            {config.gradeLabel}  •  {config.subjectLabel}
          </text>
        </g>

        <text
          x="76"
          y="156"
          fill={config.accentColor}
          fontSize="19"
          fontWeight="800"
          letterSpacing="0.8"
          opacity={1}
        >
          {config.unitLabel.toUpperCase()}
        </text>

        {/* Lesson Title Hero */}
        <g transform={`translate(76, ${214 + (1 - titleIn) * 18})`} opacity={1}>
          <rect x="0" y="-44" width="10" height={titleLines.length > 1 ? 128 : 66} rx="5" fill={config.accentColor} />
          {titleLines.map((line, idx) => (
            <text
              key={line}
              x="28"
              y={idx * 62}
              fill="#0f172a"
              fontSize={titleFontSize}
              fontWeight="900"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Learning goals section */}
        <g transform={`translate(76, ${titleLines.length > 1 ? 344 : 292})`} opacity={1}>
          <g opacity={0.9 + goalHeaderIn * 0.1}>
            <text x="0" y="0" fill="#334155" fontSize="19" fontWeight="800" letterSpacing="0.5">
              BU DERSTE NELER ÖĞRENECEĞİZ?
            </text>
          </g>

          <g transform="translate(0, 22)">
            {config.learningPoints.map((point, idx) => {
              const cardStagger = easeOutBack(segment(progress, 0.14 + idx * 0.11, 0.34 + idx * 0.11));
              const liftY = Number(((1 - cardStagger) * 14).toFixed(2));
              return (
                <g
                  key={point}
                  transform={`translate(${idx * 384}, ${liftY})`}
                  opacity={1}
                  filter={`url(#introCardShadow-${accentSlug})`}
                >
                  <rect
                    width="360"
                    height="128"
                    rx="20"
                    fill="#ffffff"
                    fillOpacity="0.98"
                    stroke={idx === 1 ? secondary : config.accentColor}
                    strokeWidth={2}
                  />
                  {/* Soft top color bar */}
                  <rect
                    x="0"
                    y="0"
                    width="360"
                    height="7"
                    rx="3.5"
                    fill={idx === 1 ? secondary : config.accentColor}
                  />
                  <circle cx="38" cy="48" r="19" fill={idx === 1 ? secondary : config.accentColor} />
                  <text
                    x="38"
                    y="55"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="19"
                    fontWeight="900"
                  >
                    {idx + 1}
                  </text>
                  <foreignObject x="70" y="24" width="272" height="88">
                    <div
                      style={{
                        color: '#0f172a',
                        fontSize: '18.5px',
                        lineHeight: '1.35',
                        fontWeight: 700,
                        fontFamily: 'system-ui, -apple-system, sans-serif',
                        display: 'flex',
                        alignItems: 'center',
                        height: '100%',
                      }}
                    >
                      {point}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </g>
        </g>

        {/* Where do we start? Roadmap banner */}
        <g transform={`translate(76, ${530 + (1 - startIn) * 16})`} opacity={1}>
          <rect
            width="1128"
            height="92"
            rx="22"
            fill="#0f172a"
            stroke={startIn > 0.15 ? secondary : '#334155'}
            strokeWidth="2.5"
          />
          <rect x="20" y="22" width="194" height="48" rx="14" fill={config.accentColor} />
          <text x="117" y="53" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
            NEREDEN BAŞLIYORUZ?
          </text>
          <text x="236" y="45" fill="#f8fafc" fontSize="22" fontWeight="800">
            {config.startPointTitle}
          </text>
          <text x="236" y="71" fill="#cbd5e1" fontSize="15" fontWeight="500">
            {config.startPointHint}
          </text>
          <g transform={`translate(${1050 + arrowBob}, 46)`}>
            <circle r="24" fill={secondary} fillOpacity="0.22" stroke={secondary} strokeWidth="2.5" />
            <text x="0" y="8" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="900">
              →
            </text>
          </g>
        </g>
      </svg>
    );
  };
}
