import React from 'react';
import type { ChapterQuizData, ChapterSummaryData } from '../data';
import { PALETTE, clamp01 } from '../sceneUtils';

interface SummaryProps {
  summary: ChapterSummaryData;
}

export function SummaryStage({ summary }: SummaryProps) {
  return (
    <g transform="translate(640, 380)">
      <rect x={-480} y={-205} width={960} height={410} rx={32} fill={PALETTE.surface} stroke={PALETTE.emerald} strokeWidth={4} />
      <rect x={-440} y={-165} width={240} height={46} rx={23} fill={PALETTE.emeraldSoft} />
      <text x={-320} y={-135} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.emerald}>
        {summary.title}
      </text>

      {summary.bullets.slice(0, 3).map((b, i) => (
        <g key={b} transform={`translate(-432, ${-58 + i * 96})`}>
          <circle cx={18} cy={14} r={14} fill={PALETTE.emerald} />
          <text x={18} y={20} textAnchor="middle" fontSize={17} fontWeight={900} fill={PALETTE.surface}>
            {i + 1}
          </text>
          <foreignObject x={48} y={-4} width={820} height={74}>
            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 23,
                fontWeight: 700,
                lineHeight: 1.3,
                color: PALETTE.ink,
              }}
            >
              {b}
            </div>
          </foreignObject>
        </g>
      ))}
    </g>
  );
}

interface QuizProps {
  quiz: ChapterQuizData;
  mode: 'quiz-question' | 'quiz-think' | 'quiz-answer';
  sentenceProgress: number;
  sentenceDurationSec: number;
}

export function QuizStage({ quiz, mode, sentenceProgress, sentenceDurationSec }: QuizProps) {
  const showAnswer = mode === 'quiz-answer';
  const isThinking = mode === 'quiz-think';
  // 4 saniyelik geri sayım (cümle okunması bitince veya tüm think segmentinde kalan saniye)
  const remaining = isThinking
    ? Math.max(1, Math.min(4, Math.ceil((1 - clamp01(sentenceProgress)) * Math.max(4, sentenceDurationSec))))
    : 0;
  const ringCircumference = 2 * Math.PI * 34;
  const ringOffset = ringCircumference * clamp01(sentenceProgress);

  return (
    <g transform="translate(640, 392)">
      {/* Ana soru kartı */}
      <rect x={-520} y={-246} width={1040} height={492} rx={30} fill={PALETTE.surface} stroke={PALETTE.indigo} strokeWidth={4} />

      {/* Üst etiket + 4sn sayaç */}
      <rect x={-480} y={-214} width={196} height={42} rx={21} fill={PALETTE.indigoSoft} />
      <text x={-382} y={-187} textAnchor="middle" fontSize={19} fontWeight={800} fill={PALETTE.indigo}>
        {showAnswer ? 'Doğru Cevap' : isThinking ? 'Düşünme Süresi' : 'Bölüm Sorusu'}
      </text>

      {isThinking && (
        <g transform="translate(442, -180)">
          <circle cx={0} cy={0} r={34} fill={PALETTE.amberSoft} stroke={PALETTE.border} strokeWidth={7} />
          <circle
            cx={0}
            cy={0}
            r={34}
            fill="none"
            stroke={PALETTE.amber}
            strokeWidth={7}
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringOffset}
            strokeLinecap="round"
            transform="rotate(-90)"
          />
          <text x={0} y={9} textAnchor="middle" fontSize={26} fontWeight={900} fill={PALETTE.ink}>
            {remaining}
          </text>
        </g>
      )}

      {/* Soru metni (SVG foreignObject ile temiz satır kırma) */}
      <foreignObject x={-480} y={-156} width={870} height={96}>
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 25,
            fontWeight: 800,
            lineHeight: 1.3,
            color: PALETTE.ink,
          }}
        >
          {quiz.question}
        </div>
      </foreignObject>

      {/* Şıklar (2x2 düzenli ızgara) */}
      {quiz.options.map((opt, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ox = col === 0 ? -480 : 20;
        const oy = row === 0 ? -42 : 48;
        const isCorrect = showAnswer && opt.key === quiz.correctKey;

        return (
          <g key={opt.key} transform={`translate(${ox}, ${oy})`}>
            <rect
              x={0}
              y={0}
              width={460}
              height={74}
              rx={18}
              fill={isCorrect ? PALETTE.emeraldSoft : PALETTE.surfaceSoft}
              stroke={isCorrect ? PALETTE.emerald : PALETTE.border}
              strokeWidth={isCorrect ? 4 : 2.5}
            />
            <circle cx={42} cy={37} r={22} fill={isCorrect ? PALETTE.emerald : PALETTE.surface} stroke={isCorrect ? PALETTE.emerald : PALETTE.indigo} strokeWidth={2.5} />
            <text
              x={42}
              y={44}
              textAnchor="middle"
              fontSize={20}
              fontWeight={900}
              fill={isCorrect ? PALETTE.surface : PALETTE.indigo}
            >
              {opt.key}
            </text>
            <text x={82} y={44} fontSize={21} fontWeight={700} fill={PALETTE.ink}>
              {opt.text}
            </text>
          </g>
        );
      })}

      {/* Açıklama yalnızca cevap açıldığında görünür (genişletilmiş alan: taşma/kesilme yok) */}
      {showAnswer && (
        <foreignObject x={-480} y={142} width={960} height={86}>
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 19,
              fontWeight: 700,
              lineHeight: 1.35,
              color: PALETTE.emerald,
              display: 'flex',
              alignItems: 'center',
              height: '100%',
            }}
          >
            {quiz.explanation}
          </div>
        </foreignObject>
      )}
    </g>
  );
}
