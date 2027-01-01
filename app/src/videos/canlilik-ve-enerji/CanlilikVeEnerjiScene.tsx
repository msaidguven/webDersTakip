'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  phraseProgress,
  type CinematicCameraPreset,
} from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { Chapter1Energy } from './components/Chapter1Energy';
import { Chapter2Reactions } from './components/Chapter2Reactions';
import { Chapter3ATP } from './components/Chapter3ATP';
import { Chapter4Cycle } from './components/Chapter4Cycle';
import { ChapterBumperStage, IntroStage, OutroStage } from './components/IntroBumperOutro';
import { QuizStage, SummaryStage } from './components/SummaryQuizStage';
import { CHAPTERS, CHAPTER_BUMPERS, CHAPTER_QUIZZES, CHAPTER_SUMMARIES } from './data';
import { PALETTE, clamp01 } from './sceneUtils';

interface CuePanelText {
  title: string;
  bullets: string[];
  accent: string;
}

const CUE_PANELS: Record<string, CuePanelText> = {
  'ch1-needs': {
    title: 'Canlılık ve Enerji',
    bullets: ['Büyüme ve doku onarımı', 'Organların düzenli çalışması', 'Vücut sıcaklığı ve hareket'],
    accent: PALETTE.amber,
  },
  'ch1-sun': {
    title: 'Enerjinin Kaynağı',
    bullets: ['İş yapabilme yeteneğidir', 'Temel kaynak: besinler', 'Nihai kaynak: Güneş'],
    accent: PALETTE.amber,
  },
  'ch1-types': {
    title: 'Enerji Türleri',
    bullets: ['Kinetik: hareket enerjisi', 'Potansiyel: depolanmış enerji', 'Birbirine dönüşebilir'],
    accent: PALETTE.indigoBright,
  },
  'ch1-store': {
    title: 'Organik Depolama',
    bullets: ['Üreticiler ışığı yakalar', 'Karbonhidrat, yağ, protein', 'Bağlarda potansiyel enerji'],
    accent: PALETTE.emerald,
  },
  'ch1-covalent': {
    title: 'Kimyasal Enerji',
    bullets: ['Kovalent bağlarda depolanır', 'Atomları bir arada tutar', 'Bir potansiyel enerji türüdür'],
    accent: PALETTE.amber,
  },
  'ch1-compare': {
    title: 'Enerji Dönüşümü',
    bullets: ['Oktan → piston hareketi', 'Besin bağları koparılır', 'Kinetik + ısı enerjisi çıkar'],
    accent: PALETTE.coral,
  },
  'ch2-endergonic': {
    title: 'Endergonik Tepkime',
    bullets: ['Serbest enerji girişi gerekir', 'Ürün enerjisi daha yüksektir', 'Dışarıdan enerji alır'],
    accent: PALETTE.emerald,
  },
  'ch2-anabolism': {
    title: 'Yapım (Anabolizma)',
    bullets: ['Protein sentezi', 'DNA replikasyonu', 'Aktif taşıma'],
    accent: PALETTE.emerald,
  },
  'ch2-exergonic': {
    title: 'Ekzergonik Tepkime',
    bullets: ['Serbest enerji salınır', 'Yıkım (katabolizma) olayıdır', 'Örnek: hücresel solunum'],
    accent: PALETTE.coral,
  },
  'ch2-coupling': {
    title: 'Enerji Eşleşmesi',
    bullets: ['İki süreç birbirine bağımlıdır', 'Ekzergonik enerji üretir', 'Endergonik süreci iter'],
    accent: PALETTE.amber,
  },
  'ch3-bridge': {
    title: 'Aracı Molekül: ATP',
    bullets: ['Doğrudan aktarım yapılamaz', 'İki tepkime arası köprüdür', 'Adenozin trifosfat'],
    accent: PALETTE.amber,
  },
  'ch3-structure': {
    title: 'ATP’nin Yapısı',
    bullets: ['Adenin + Riboz + 3 Fosfat', 'Yüksek enerjili bağlar', 'Enerji fosfat bağlarındadır'],
    accent: PALETTE.indigo,
  },
  'ch3-carrier': {
    title: 'Evrensel Taşıyıcı',
    bullets: ['Kısa süreli enerji saklar', 'Hızla reaksiyona aktarır', 'Hücrede ortaktır'],
    accent: PALETTE.amber,
  },
  'ch4-phos': {
    title: 'Fosforilasyon',
    bullets: ['ADP + Pi + Enerji → ATP + H₂O', 'Dehidrasyon tepkimesidir', 'Enerji gerektirir'],
    accent: PALETTE.emerald,
  },
  'ch4-dephos': {
    title: 'Defosforilasyon',
    bullets: ['ATP + H₂O → ADP + Pi + Enerji', 'Hidroliz tepkimesidir', 'Yüksek enerjili bağ kopar'],
    accent: PALETTE.coral,
  },
  'ch4-uses': {
    title: 'Enerjinin Kullanımı',
    bullets: ['Biyosentez ve aktif taşıma', 'Kas kasılması', 'Sinirsel iletim'],
    accent: PALETTE.indigoBright,
  },
  'ch4-cycle': {
    title: 'ATP Döngüsü',
    bullets: ['Kesintisiz devam eder', 'Yıkımdan yapıma enerji taşır', 'Canlılığın sürüş motorudur'],
    accent: PALETTE.amber,
  },
};

export function CanlilikVeEnerjiScene(frame: VideoFrameContext) {
  const { currentTimeSec, chapterId, sentence, sentenceProgress, sentenceDurationSec, chapterProgress } = frame;
  const cue = sentence?.cue || 'intro';
  const chapterMeta = CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0];
  const isIntro = cue === 'intro';
  const isBumper = cue === 'bumper';
  const isOutro = cue === 'outro';
  const isSummary = cue === 'summary';
  const isQuiz = cue === 'quiz-question' || cue === 'quiz-think' || cue === 'quiz-answer';
  const isFullStage = isIntro || isBumper || isOutro;
  const panel = CUE_PANELS[cue] ?? CUE_PANELS['ch1-needs'];
  const bumper = CHAPTER_BUMPERS[chapterId] ?? CHAPTER_BUMPERS[1];

  const isContentScene = !isFullStage && !isSummary && !isQuiz;
  const cameraPresets: CinematicCameraPreset[] = ['zoom-in', 'pan-right', 'tracking', 'zoom-out'];
  const cameraPreset = cameraPresets[Math.max(0, chapterId - 1) % cameraPresets.length] ?? 'zoom-in';
  const syncedProgress = isContentScene
    ? Math.max(sentenceProgress, phraseProgress(frame, 'enerji', 0.15, 0.85))
    : sentenceProgress;

  const svgStage = (
    <svg
      viewBox="0 0 1280 720"
      role="img"
      aria-label={`Canlılık ve Enerji - ${chapterMeta.title}`}
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
    >
      <defs>
        <linearGradient id="cve-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
        <pattern id="cve-dots" x="0" y="0" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#CFC4AE" opacity="0.5" />
        </pattern>
      </defs>

      {/* Sıcak Biyofizik Atlası zemini */}
      <rect x={0} y={0} width={1280} height={720} fill="url(#cve-bg)" />
      <rect x={0} y={0} width={1280} height={720} fill="url(#cve-dots)" />

      {/* Tam ekran Giriş, Bölüm Geçiş Kartı veya Kapanış */}
      {isIntro && <IntroStage p={sentenceProgress} t={currentTimeSec} />}
      {isBumper && (
        <ChapterBumperStage
          chapterNum={chapterId}
          title={bumper.title}
          subtitle={bumper.subtitle}
          accent={bumper.accent}
          accentSoft={bumper.accentSoft}
          p={sentenceProgress}
          t={currentTimeSec}
        />
      )}
      {isOutro && <OutroStage p={sentenceProgress} t={currentTimeSec} />}

      {/* Üst bölüm bandı ve bölüm içi ilerleme çubuğu (yalnızca ders bölümlerinde) */}
      {!isFullStage && (
        <g>
          <rect x={44} y={26} width={1192} height={60} rx={18} fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth={2} />
          <rect x={60} y={40} width={124} height={32} rx={16} fill={PALETTE.ink} />
          <text x={122} y={62} textAnchor="middle" fontSize={16} fontWeight={800} fill={PALETTE.surface}>
            BÖLÜM {chapterMeta.id} / 4
          </text>
          <text x={204} y={63} fontSize={22} fontWeight={800} fill={PALETTE.ink}>
            {chapterMeta.title}
          </text>
          <text x={1212} y={62} textAnchor="end" fontSize={16} fontWeight={700} fill={PALETTE.inkMuted}>
            12. Sınıf · Biyoloji
          </text>
          {/* İnce bölüm ilerleme çizgisi */}
          <rect x={60} y={81} width={1160} height={4} rx={2} fill={PALETTE.border} opacity={0.5} />
          <rect x={60} y={81} width={1160 * clamp01(chapterProgress)} height={4} rx={2} fill={PALETTE.amber} />
        </g>
      )}

      {/* Özet veya Soru tam sahne */}
      {!isFullStage && isSummary && <SummaryStage summary={CHAPTER_SUMMARIES[chapterId] ?? CHAPTER_SUMMARIES[1]} />}

      {!isFullStage && isQuiz && (
        <QuizStage
          quiz={CHAPTER_QUIZZES[chapterId] ?? CHAPTER_QUIZZES[1]}
          mode={cue as 'quiz-question' | 'quiz-think' | 'quiz-answer'}
          sentenceProgress={sentenceProgress}
          sentenceDurationSec={sentenceDurationSec}
        />
      )}

      {/* Normal anlatım sahnesi: Sol metin sütunu + Sağ animasyon sahnesi (ASLA çakışmaz) */}
      {isContentScene && (
        <>
          {/* Sol metin sütunu (x=44..408) */}
          <g transform="translate(44, 150)">
            <rect x={0} y={0} width={366} height={488} rx={26} fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth={2.5} />
            <rect x={28} y={36} width={58} height={7} rx={3.5} fill={panel.accent} />

            <foreignObject x={28} y={60} width={310} height={96}>
              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 32,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color: PALETTE.ink,
                }}
              >
                {panel.title}
              </div>
            </foreignObject>

            {panel.bullets.slice(0, 3).map((b, i) => (
              <g key={b} transform={`translate(28, ${188 + i * 84})`}>
                <circle cx={10} cy={13} r={6.5} fill={panel.accent} />
                <foreignObject x={28} y={-6} width={280} height={74}>
                  <div
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: 19.5,
                      fontWeight: 700,
                      lineHeight: 1.28,
                      color: PALETTE.inkSoft,
                      paddingRight: 10,
                    }}
                  >
                    {b}
                  </div>
                </foreignObject>
              </g>
            ))}

            {/* Alt kazanım rozeti */}
            <rect x={28} y={422} width={310} height={38} rx={12} fill={PALETTE.surfaceSoft} />
            <text x={183} y={447} textAnchor="middle" fontSize={15} fontWeight={700} fill={PALETTE.inkMuted}>
              Kazanım 12.2.1.1 · Canlılık ve Enerji
            </text>
          </g>

          {/* Sağ animasyon sahnesi */}
          {chapterId === 1 && <Chapter1Energy cue={cue} p={sentenceProgress} t={currentTimeSec} />}
          {chapterId === 2 && <Chapter2Reactions cue={cue} p={sentenceProgress} t={currentTimeSec} />}
          {chapterId === 3 && <Chapter3ATP cue={cue} p={sentenceProgress} t={currentTimeSec} />}
          {chapterId === 4 && <Chapter4Cycle cue={cue} p={sentenceProgress} t={currentTimeSec} />}
        </>
      )}
    </svg>
  );

  if (isContentScene) {
    return (
      <CinematicCameraLayer progress={syncedProgress} preset={cameraPreset} zoomFrom={1.0} zoomTo={1.035}>
        {svgStage}
      </CinematicCameraLayer>
    );
  }
  return svgStage;
}
