import React from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { BitRobot } from './BitRobot';
import { easeOutCubic, clamp } from '../engine/timeline';

interface QuizSceneShellProps {
  chapterNum: number;
  accent: string;
  accentSoft: string;
  summaryPoints: string[];
  question: string;
  answer: string;
  summaryProgress: number; // 0..1 while summary spoken
  questionStarted: boolean;
  isWaiting: boolean;
  pauseRemainingSec: number;
  pauseTotalSec: number;
  answerProgress: number; // 0..1 after pause finishes
  time: number;
}

export const QuizSceneShell: React.FC<QuizSceneShellProps> = ({
  chapterNum,
  accent,
  accentSoft,
  summaryPoints,
  question,
  answer,
  summaryProgress,
  questionStarted,
  isWaiting,
  pauseRemainingSec,
  pauseTotalSec,
  answerProgress,
  time,
}) => {
  const showAnswer = answerProgress > 0.01;
  const countdownRatio = pauseTotalSec > 0 ? clamp(pauseRemainingSec / pauseTotalSec) : 0;
  const circumference = 2 * Math.PI * 30;
  const dashOffset = circumference * (1 - countdownRatio);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        padding: '84px 72px 104px',
        display: 'grid',
        gridTemplateColumns: '1fr 1.25fr',
        gap: 36,
        alignItems: 'center',
      }}
    >
      {/* Sol: Bölüm Özeti */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 24,
          padding: '28px 28px',
          border: `2px solid ${accent}33`,
          boxShadow: '0 18px 40px rgba(15, 23, 42, 0.07)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `translateY(${(1 - easeOutCubic(clamp(summaryProgress * 2))) * 24}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              background: accentSoft,
              color: accent,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1.2,
              padding: '5px 12px',
              borderRadius: 999,
            }}
          >
            BÖLÜM {chapterNum} ÖZETİ
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {summaryPoints.map((pt, idx) => {
            const p = easeOutCubic(clamp(summaryProgress * 1.4 - idx * 0.22));
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  opacity: Math.max(0.25, p),
                  transform: `translateX(${(1 - p) * -12}px)`,
                }}
              >
                <CheckCircle2
                  size={22}
                  color={accent}
                  style={{ flexShrink: 0, marginTop: 2 }}
                />
                <span
                  style={{
                    fontSize: 19,
                    lineHeight: 1.38,
                    fontWeight: 600,
                    color: '#1e293b',
                  }}
                >
                  {pt}
                </span>
              </div>
            );
          })}
        </div>

        {/* Robot alt köşe */}
        <svg width="160" height="108" viewBox="-60 -58 120 128" style={{ alignSelf: 'center', marginTop: 4 }}>
          <BitRobot
            x={0}
            y={8}
            scale={0.8}
            accent={accent}
            time={time}
            mood={showAnswer ? 'happy' : questionStarted ? 'curious' : 'neutral'}
            lookDir={1}
          />
        </svg>
      </div>

      {/* Sağ: Bölüm Sorusu + 4 sn Geri Sayım + Cevap */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: '#ffffff',
            borderRadius: 24,
            padding: '28px 32px',
            border: `2.5px solid ${questionStarted ? accent : '#cbd5e1'}`,
            boxShadow: '0 20px 44px rgba(15, 23, 42, 0.08)',
            opacity: questionStarted ? 1 : 0.45,
            transform: `scale(${questionStarted ? 1 : 0.97})`,
            transition: 'opacity 0.35s ease, transform 0.35s ease, border-color 0.35s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <HelpCircle size={24} color={accent} />
            <span
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: accent,
              }}
            >
              KENDİNİ DENE
            </span>
          </div>
          <p
            className="display-font"
            style={{
              fontSize: 27,
              lineHeight: 1.32,
              fontWeight: 700,
              color: '#0f172a',
            }}
          >
            {question}
          </p>
        </div>

        {/* 4 saniyelik düşünme sayacı veya cevap */}
        <div style={{ minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {isWaiting && !showAnswer && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                background: '#ffffff',
                padding: '16px 28px',
                borderRadius: 999,
                border: `2px solid ${accent}44`,
                boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)',
              }}
            >
              <svg width="74" height="74" viewBox="0 0 74 74">
                <circle
                  cx={37}
                  cy={37}
                  r={30}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={6}
                />
                <circle
                  cx={37}
                  cy={37}
                  r={30}
                  fill="none"
                  stroke={accent}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 37 37)"
                />
                <text
                  x={37}
                  y={44}
                  textAnchor="middle"
                  fontSize={24}
                  fontWeight={800}
                  fill="#0f172a"
                >
                  {Math.ceil(pauseRemainingSec)}
                </text>
              </svg>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>
                  Düşünme süresi
                </div>
                <div style={{ fontSize: 14, color: '#475569' }}>
                  Cevabı zihninde hazırla…
                </div>
              </div>
            </div>
          )}

          {showAnswer && (
            <div
              style={{
                width: '100%',
                background: accentSoft,
                border: `2.5px solid ${accent}`,
                borderRadius: 20,
                padding: '22px 26px',
                transform: `translateY(${(1 - easeOutCubic(answerProgress)) * 18}px)`,
                opacity: Math.min(1, answerProgress * 1.4),
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 1.4,
                  color: accent,
                  marginBottom: 8,
                }}
              >
                CEVAP
              </div>
              <p
                style={{
                  fontSize: 21,
                  lineHeight: 1.38,
                  fontWeight: 700,
                  color: '#0f172a',
                }}
              >
                {answer}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
