'use client';
import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getNarrativeStyle } from '../../types/narrativeLibrary';
import { SceneDefinition, SceneVisualType } from '../../types/scenePlan';
import { CinematicCameraRig } from '../components/CinematicCameraRig';
import { DocumentaryShell } from '../components/DocumentaryShell';
import { renderNarrativeArchetypeWidget } from './NarrativeVisualWidgets';

interface DynamicLessonSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

// Verified geographic coordinates (lon, lat) for historical/geography map pinpointing
const KNOWN_GEO_POINTS: { keywords: string[]; label: string; lon: number; lat: number }[] = [
  { keywords: ['medine', 'yesrib', 'suffe', 'mescid'], label: 'Medine', lon: 39.61, lat: 24.47 },
  { keywords: ['mekke', 'kabe', 'hicaz'], label: 'Mekke', lon: 39.83, lat: 21.42 },
  { keywords: ['şam', 'emevi', 'emevî'], label: 'Şam', lon: 36.29, lat: 33.51 },
  { keywords: ['bağdat', 'beytülhikme', 'abbasi', 'abbâsî'], label: 'Bağdat', lon: 44.36, lat: 33.31 },
  { keywords: ['samarra'], label: 'Samarra', lon: 43.88, lat: 34.2 },
  { keywords: ['kurtuba', 'endülüs'], label: 'Kurtuba', lon: -4.78, lat: 37.88 },
  { keywords: ['kudüs'], label: 'Kudüs', lon: 35.21, lat: 31.77 },
  { keywords: ['kahire', 'mısır'], label: 'Kahire', lon: 31.24, lat: 30.04 },
  { keywords: ['istanbul', 'konstantin'], label: 'İstanbul', lon: 28.98, lat: 41.01 },
  { keywords: ['ankara', 'anadolu'], label: 'Ankara', lon: 32.86, lat: 39.93 },
  { keywords: ['buhara', 'ibn-i sina', 'ibn sina'], label: 'Buhara', lon: 64.42, lat: 39.77 },
  { keywords: ['semerkand', 'türkistan'], label: 'Semerkand', lon: 66.96, lat: 39.65 },
  { keywords: ['ötüken', 'hun', 'göktürk'], label: 'Ötüken', lon: 102.8, lat: 47.2 },
];

// Simple equirectangular projection for Mediterranean / Middle East / Central Asia region (-10..110 lon, 15..55 lat)
function projectGeo(lon: number, lat: number): [number, number] {
  const x = ((lon + 12) / 125) * 920 + 40;
  const y = ((56 - lat) / 42) * 480 + 40;
  return [x, y];
}

// Vibrant Pro Editorial palettes per subject/visual type: lively, colorful, never harsh white or gloomy dark
interface VisualPalette {
  main: string;
  secondary: string;
  soft: string;
  badgeText: string;
  stageBg: string;
  orbA: string;
  orbB: string;
  cardShadow: string;
}

function getAccentForVisualType(visualType: SceneVisualType): VisualPalette {
  switch (visualType) {
    case 'historical_map':
    case 'historical_scene':
    case 'timeline':
      return {
        main: '#D97706',
        secondary: '#EA580C',
        soft: '#FEF3C7',
        badgeText: '#92400E',
        stageBg: 'linear-gradient(135deg, #FEF6E4 0%, #F5ECFA 52%, #E8EEF9 100%)',
        orbA: 'rgba(245, 158, 11, 0.22)',
        orbB: 'rgba(99, 102, 241, 0.16)',
        cardShadow: '0 22px 52px rgba(146, 64, 14, 0.12), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    case 'geography_map':
      return {
        main: '#059669',
        secondary: '#0284C7',
        soft: '#D1FAE5',
        badgeText: '#065F46',
        stageBg: 'linear-gradient(135deg, #DCFCE7 0%, #E0F2FE 55%, #ECFEFF 100%)',
        orbA: 'rgba(16, 185, 129, 0.22)',
        orbB: 'rgba(14, 165, 233, 0.18)',
        cardShadow: '0 22px 52px rgba(6, 95, 70, 0.12), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    case 'science_experiment':
    case 'science_model':
      return {
        main: '#0284C7',
        secondary: '#4F46E5',
        soft: '#E0F2FE',
        badgeText: '#075985',
        stageBg: 'linear-gradient(135deg, #DBEAFE 0%, #E0F2FE 48%, #EDE9FE 100%)',
        orbA: 'rgba(14, 165, 233, 0.24)',
        orbB: 'rgba(99, 102, 241, 0.18)',
        cardShadow: '0 22px 52px rgba(30, 58, 138, 0.13), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    case 'math_step':
      return {
        main: '#7C3AED',
        secondary: '#2563EB',
        soft: '#EDE9FE',
        badgeText: '#5B21B6',
        stageBg: 'linear-gradient(135deg, #EDE9FE 0%, #E0E7FF 52%, #E0F2FE 100%)',
        orbA: 'rgba(124, 58, 237, 0.2)',
        orbB: 'rgba(37, 99, 235, 0.16)',
        cardShadow: '0 22px 52px rgba(91, 33, 182, 0.13), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    case 'turkish_analysis':
      return {
        main: '#E11D48',
        secondary: '#9333EA',
        soft: '#FFE4E6',
        badgeText: '#9F1239',
        stageBg: 'linear-gradient(135deg, #FFE4E6 0%, #FEF3C7 48%, #EDE9FE 100%)',
        orbA: 'rgba(225, 29, 72, 0.18)',
        orbB: 'rgba(147, 51, 234, 0.15)',
        cardShadow: '0 22px 52px rgba(159, 18, 57, 0.12), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    case 'summary_recap':
    case 'quiz_check':
      return {
        main: '#0D9488',
        secondary: '#2563EB',
        soft: '#CCFBF1',
        badgeText: '#115E59',
        stageBg: 'linear-gradient(135deg, #CCFBF1 0%, #E0F2FE 50%, #E0E7FF 100%)',
        orbA: 'rgba(13, 148, 136, 0.22)',
        orbB: 'rgba(59, 130, 246, 0.2)',
        cardShadow: '0 24px 56px rgba(15, 118, 110, 0.14), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
    default:
      return {
        main: '#2563EB',
        secondary: '#06B6D4',
        soft: '#DBEAFE',
        badgeText: '#1E40AF',
        stageBg: 'linear-gradient(135deg, #DBEAFE 0%, #ECFEFF 50%, #EEF2FF 100%)',
        orbA: 'rgba(37, 99, 235, 0.2)',
        orbB: 'rgba(6, 182, 212, 0.2)',
        cardShadow: '0 22px 52px rgba(30, 64, 175, 0.13), 0 4px 14px rgba(15, 23, 42, 0.05)',
      };
  }
}

function getVisualTypeLabel(visualType: SceneVisualType): string {
  const map: Record<SceneVisualType, string> = {
    intro_title: 'GİRİŞ SAHNESİ',
    historical_map: 'TARİH HARİTASI',
    historical_scene: 'TARİHÎ ANLATIM',
    timeline: 'KRONOLOJİ',
    geography_map: 'COĞRAFYA HARİTASI',
    science_experiment: 'FEN DENEYİ',
    science_model: 'BİLİMSEL MODEL',
    math_step: 'ADIM ADIM ÇÖZÜM',
    turkish_analysis: 'METİN ANALİZİ',
    concept_card: 'KAVRAM ANLATIMI',
    comparison: 'KARŞILAŞTIRMA',
    summary_recap: 'DERS ÖZETİ',
    quiz_check: 'PEKİŞTİRME SORUSU',
  };
  return map[visualType] || 'DERS SAHNESİ';
}

export const DynamicLessonScene: React.FC<DynamicLessonSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / Math.max(1, fps);

  const visualType: SceneVisualType = scene.visualType || 'concept_card';
  const styleDef = scene.narrativeStyle ? getNarrativeStyle(scene.narrativeStyle) : null;
  const basePalette = getAccentForVisualType(visualType);
  const palette: VisualPalette = styleDef
    ? {
        ...basePalette,
        main: styleDef.palette.primary,
        secondary: styleDef.palette.secondary,
        soft: styleDef.palette.surfaceTint,
        badgeText: styleDef.palette.badgeText,
        stageBg: styleDef.palette.stageGradient,
      }
    : basePalette;
  const accent = palette.main;
  const titleText = scene.overlays.titleText || scene.title;
  const onScreenTexts =
    scene.onScreenTexts && scene.onScreenTexts.length > 0
      ? scene.onScreenTexts
      : [scene.overlays.explanationText];
  const highlights = scene.highlights || [];
  const cues = scene.syncCues || [];
  const sentences = scene.sceneAudio?.sentenceTimings || [];
  const heroAsset = scene.assets?.find((a) => a.role === 'hero' || a.role === 'backdrop');

  const titleEnter = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const kenBurnsScale = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeSentence = sentences.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  // Deterministic, flicker-free active index for onScreenTexts (moves smoothly 0 -> 1 -> 2 without gaps or double-blinking)
  const activeItemIndex = (() => {
    const count = onScreenTexts.length;
    if (count <= 1) return 0;

    // Map each onScreenText to its earliest matching cue startSec (if any)
    const starts = onScreenTexts.map((txt, idx) => {
      const lower = txt.toLowerCase();
      const matched = cues.find(
        (c) =>
          c.text.toLowerCase() === lower ||
          (c.triggerPhrase && lower.includes(c.triggerPhrase.toLowerCase()))
      );
      return matched ? matched.startSec : (idx / count) * scene.duration;
    });

    // Enforce monotonic non-decreasing order so highlights never jump backwards or blink twice
    for (let i = 1; i < starts.length; i++) {
      if (starts[i] <= starts[i - 1]) {
        starts[i] = Number(((i / count) * scene.duration).toFixed(2));
      }
    }

    let activeIdx = 0;
    for (let i = 0; i < starts.length; i++) {
      if (currentSec >= starts[i]) activeIdx = i;
    }
    return activeIdx;
  })();

  // Deterministic, single-active highlight chip index (never lights two unrelated chips or blinks repeatedly)
  const activeHighlightIndex = (() => {
    const count = highlights.length;
    if (count === 0) return -1;
    if (activeSentence) {
      const sentenceLower = activeSentence.text.toLowerCase();
      const directIdx = highlights.findIndex((kw) => sentenceLower.includes(kw.toLowerCase()));
      if (directIdx >= 0) return directIdx;
    }
    // Smooth sequential progression across the scene duration
    const progressRatio = Math.max(0, Math.min(0.999, currentSec / Math.max(1, scene.duration)));
    return Math.floor(progressRatio * count);
  })();

  // Helper for geographic pins
  const isPinActive = (label: string, idx: number, total: number): boolean => {
    if (activeSentence && activeSentence.text.toLowerCase().includes(label.toLowerCase())) {
      return true;
    }
    const progressRatio = Math.max(0, Math.min(0.999, currentSec / Math.max(1, scene.duration)));
    return Math.floor(progressRatio * Math.max(1, total)) === idx;
  };

  // Smooth entrance animation for items without ever making unread items ghostly/unreadable
  const getItemEntrance = (idx: number): number =>
    interpolate(frame, [idx * 4, idx * 4 + 12], [0.75, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

  // Render "Label: Description" with strong typographic hierarchy
  const renderRichLine = (line: string, isActive: boolean) => {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 1 && colonIdx < 32) {
      const head = line.slice(0, colonIdx).trim();
      const body = line.slice(colonIdx + 1).trim();
      return (
        <>
          <span
            style={{
              fontWeight: 800,
              color: isActive ? palette.badgeText : '#0F172A',
            }}
          >
            {head}:{' '}
          </span>
          <span style={{ fontWeight: isActive ? 600 : 500, color: '#1E293B' }}>{body}</span>
        </>
      );
    }
    return <span style={{ fontWeight: isActive ? 700 : 600, color: '#0F172A' }}>{line}</span>;
  };

  const combinedSearchText = `${titleText} ${scene.narrationText || ''} ${highlights.join(' ')} ${onScreenTexts.join(' ')}`.toLowerCase();
  const matchedGeoPoints = KNOWN_GEO_POINTS.filter((pt) =>
    pt.keywords.some((kw) => combinedSearchText.includes(kw))
  ).slice(0, 6);

  const accentGradient = `linear-gradient(135deg, ${palette.main}, ${palette.secondary})`;

  // Broadcast-grade vibrant editorial card surface
  const cardSurfaceStyle: React.CSSProperties = {
    width: '100%',
    borderRadius: 26,
    background: 'rgba(255, 255, 255, 0.96)',
    border: '1.5px solid rgba(255, 255, 255, 0.98)',
    boxShadow: palette.cardShadow,
    overflow: 'hidden',
    position: 'relative',
  };

  const renderCardHeaderBar = (label: string) => (
    <>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 7,
          background: accentGradient,
          zIndex: 4,
        }}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '22px 32px 14px',
          borderBottom: '1px solid #E2E8F0',
          background: 'rgba(248, 250, 252, 0.72)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: accentGradient,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: palette.badgeText,
            }}
          >
            {label}
          </span>
        </div>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#64748B' }}>
          {onScreenTexts.length} Temel Nokta
        </span>
      </div>
    </>
  );

  // Camera config driven by selected narrative style (keeps typography sharp while adapting motion)
  const gentleCamera = styleDef
    ? {
        startX: 0,
        startY: 0,
        startZoom: styleDef.cameraProfile.startZoom,
        endX: styleDef.cameraProfile.panX * 0.4,
        endY: styleDef.cameraProfile.panY * 0.4,
        endZoom: visualType === 'quiz_check' ? 1 : styleDef.cameraProfile.endZoom,
        tiltX: 0,
        tiltY: 0,
        easing: styleDef.cameraProfile.easing,
      }
    : {
        startX: 0,
        startY: 0,
        startZoom: 1,
        endX: 0,
        endY: 0,
        endZoom: visualType === 'quiz_check' ? 1 : 1.015,
        tiltX: 0,
        tiltY: 0,
        easing: 'ease-out' as const,
      };

  const renderVisualCanvas = () => {
    // 1. Historical / Geography Map (clean atlas card + synced location pins)
    if (visualType === 'historical_map' || visualType === 'geography_map') {
      const payloadPoints = scene.visualPayload?.mapVisual?.points?.map((p) => ({
        keywords: [],
        label: p.label,
        lon: p.lon,
        lat: p.lat,
      }));
      const pins =
        payloadPoints && payloadPoints.length > 0
          ? payloadPoints
          : matchedGeoPoints.length > 0
            ? matchedGeoPoints
            : [
                { keywords: [], label: 'Anadolu', lon: 34.5, lat: 39.2 },
                { keywords: [], label: 'Akdeniz Havzası', lon: 25.0, lat: 35.5 },
              ];

      return (
        <div
          style={{
            ...cardSurfaceStyle,
            background: 'linear-gradient(155deg, #EEF3F8 0%, #E2EBF3 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <svg viewBox="0 0 1000 560" style={{ width: '100%', height: '100%' }}>
            <rect width="1000" height="560" fill="#DCE8F2" />
            {[120, 240, 360, 480].map((y) => (
              <line key={`lat-${y}`} x1={20} y1={y} x2={980} y2={y} stroke="rgba(71,85,105,0.16)" strokeDasharray="6 6" />
            ))}
            {[160, 320, 480, 640, 800].map((x) => (
              <line key={`lon-${x}`} x1={x} y1={20} x2={x} y2={540} stroke="rgba(71,85,105,0.16)" strokeDasharray="6 6" />
            ))}
            <path
              d="M 60 220 Q 170 160 290 190 Q 380 210 470 180 Q 620 140 820 130 L 950 180 L 940 360 Q 770 390 640 360 Q 520 430 430 470 Q 350 420 310 340 Q 210 320 90 300 Z"
              fill="#EAE4D3"
              stroke="#94A3B8"
              strokeWidth={2.5}
            />
            {pins.length >= 2 && (
              <polyline
                fill="none"
                stroke={accent}
                strokeWidth={3.5}
                strokeDasharray="10 8"
                strokeOpacity={0.85}
                points={pins.map((p) => projectGeo(p.lon, p.lat).join(',')).join(' ')}
              />
            )}
            {pins.map((pt, idx) => {
              const [cx, cy] = projectGeo(pt.lon, pt.lat);
              const active = isPinActive(pt.label, idx, pins.length);
              const pulseR = active ? 22 + Math.sin(frame * 0.25) * 6 : 12;

              return (
                <g key={pt.label}>
                  <circle cx={cx} cy={cy} r={pulseR} fill={active ? `${accent}33` : 'rgba(30, 41, 59, 0.12)'} />
                  <circle cx={cx} cy={cy} r={active ? 9 : 6} fill={active ? accent : '#334155'} stroke="#FFFFFF" strokeWidth={2.5} />
                  <rect
                    x={cx - 60}
                    y={cy - 46}
                    width={120}
                    height={30}
                    rx={8}
                    fill={active ? accent : '#1E293B'}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                  <text
                    x={cx}
                    y={cy - 26}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={16}
                    fontWeight={800}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    // 2. Timeline visual
    if (visualType === 'timeline') {
      return (
        <div style={cardSurfaceStyle}>
          {renderCardHeaderBar('KRONOLOJİK AKIŞ')}
          <div
            style={{
              padding: '28px 34px 34px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {onScreenTexts.map((step, idx) => {
              const active = idx === activeItemIndex;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    opacity: getItemEntrance(idx),
                    transform: `translateX(${active ? 6 : 0}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '50%',
                      background: active ? accentGradient : palette.soft,
                      border: `2px solid ${accent}`,
                      color: active ? '#FFFFFF' : palette.badgeText,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 900,
                      flexShrink: 0,
                      boxShadow: active ? `0 6px 16px ${palette.orbA}` : 'none',
                    }}
                  >
                    {idx + 1}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: '18px 22px',
                      borderRadius: 16,
                      background: active ? palette.soft : '#F8FAFC',
                      border: active ? `2px solid ${accent}` : '1.5px solid #DCE5F2',
                      fontSize: 23,
                      lineHeight: 1.4,
                      color: '#0F172A',
                    }}
                  >
                    {renderRichLine(step, active)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 3. Quiz / Reinforcement Check (clean broadcast exam card, no redundant bottom subtitle)
    if (visualType === 'quiz_check' && scene.reinforcementQuestion) {
      const rq = scene.reinforcementQuestion;
      const revealAnswer = currentSec >= scene.duration * 0.62;
      const letters = ['A', 'B', 'C', 'D', 'E'];

      return (
        <div
          style={{
            ...cardSurfaceStyle,
            maxWidth: 1480,
            margin: '0 auto',
            height: 'auto',
            minHeight: 540,
            padding: '44px 52px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 7,
              background: accentGradient,
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
              style={{
                padding: '8px 18px',
                borderRadius: 999,
                background: accentGradient,
                color: '#FFFFFF',
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                boxShadow: `0 6px 18px ${palette.orbA}`,
              }}
            >
              PEKİŞTİRME SORUSU
            </span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                background: palette.soft,
                color: palette.badgeText,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              {revealAnswer ? '✓ Doğru cevap açıklandı' : 'Cevabını düşün...'}
            </span>
          </div>

          <div style={{ fontSize: 32, fontWeight: 800, color: '#0F172A', lineHeight: 1.38 }}>
            {rq.question}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {rq.options.map((opt, idx) => {
              const isCorrect = idx === rq.correctIndex;
              const highlightCorrect = revealAnswer && isCorrect;
              return (
                <div
                  key={idx}
                  style={{
                    padding: '20px 24px',
                    borderRadius: 16,
                    background: highlightCorrect
                      ? 'linear-gradient(135deg, #ECFDF5, #D1FAE5)'
                      : '#F8FAFC',
                    border: highlightCorrect ? '2.5px solid #059669' : '1.5px solid #DCE5F2',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    fontSize: 23,
                    fontWeight: highlightCorrect ? 800 : 600,
                    color: '#0F172A',
                    boxShadow: highlightCorrect
                      ? '0 10px 26px rgba(5, 150, 105, 0.18)'
                      : '0 4px 12px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 11,
                      background: highlightCorrect
                        ? 'linear-gradient(135deg, #059669, #0D9488)'
                        : palette.soft,
                      color: highlightCorrect ? '#FFFFFF' : palette.badgeText,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {letters[idx] || idx + 1}
                  </span>
                  <span>{opt}</span>
                </div>
              );
            })}
          </div>

          {revealAnswer && (
            <div
              style={{
                padding: '18px 24px',
                borderRadius: 14,
                background: 'linear-gradient(135deg, #ECFDF5, #CCFBF1)',
                border: '1.5px solid #10B981',
                color: '#065F46',
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1.4,
              }}
            >
              ✓ Açıklama: {rq.explanation}
            </div>
          )}
        </div>
      );
    }

    // 4a. Narrative-specific specialized interactive visual engine (takes priority over static images whenever archetype or visualPayload is active)
    const archetype = scene.compositionArchetype || styleDef?.layoutArchetype;
    if (
      archetype &&
      visualType !== 'intro_title' &&
      visualType !== 'summary_recap'
    ) {
      const specialized = renderNarrativeArchetypeWidget(archetype, {
        scene,
        styleDef: styleDef || getNarrativeStyle('concept-explanation'),
        onScreenTexts,
        activeItemIndex,
        titleText,
      });
      if (specialized) return specialized;
    }

    // 4b. Visual Showcase Card: fallback when a scene has a bespoke illustration and no specialized widget
    if (heroAsset) {
      return (
        <div
          style={{
            ...cardSurfaceStyle,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 6,
              background: accentGradient,
              zIndex: 5,
            }}
          />
          <div
            style={{
              flex: 1.35,
              minHeight: 340,
              position: 'relative',
              overflow: 'hidden',
              background: '#E2E8F0',
            }}
          >
            <Img
              src={heroAsset.src}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${kenBurnsScale})`,
              }}
            />
          </div>
          <div
            style={{
              padding: '20px 26px 24px',
              background: '#FFFFFF',
              borderTop: '1px solid #DCE5F2',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {onScreenTexts.slice(0, 3).map((line, idx) => {
              const active = idx === activeItemIndex;
              return (
                <div
                  key={idx}
                  style={{
                    opacity: getItemEntrance(idx),
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: active ? palette.soft : '#F8FAFC',
                    border: active ? `1.5px solid ${accent}` : '1px solid #DCE5F2',
                    borderLeft: `5px solid ${active ? accent : '#94A3B8'}`,
                    fontSize: 21,
                    color: '#0F172A',
                    lineHeight: 1.36,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: active ? accentGradient : palette.soft,
                      color: active ? '#FFFFFF' : palette.badgeText,
                      fontSize: 14,
                      fontWeight: 900,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span>{renderRichLine(line, active)}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 5. Clean pro-editorial structured cards (no ghostly faded text; crisp hierarchy + active highlight)
    return (
      <div style={cardSurfaceStyle}>
        {renderCardHeaderBar(getVisualTypeLabel(visualType))}
        <div
          style={{
            padding: '28px 34px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {onScreenTexts.map((line, idx) => {
            const active = idx === activeItemIndex;
            return (
              <div
                key={idx}
                style={{
                  opacity: getItemEntrance(idx),
                  padding: '20px 24px',
                  borderRadius: 16,
                  background: active ? palette.soft : '#F8FAFC',
                  border: active ? `2px solid ${accent}` : '1.5px solid #DCE5F2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  fontSize: visualType === 'math_step' ? 27 : 24,
                  lineHeight: 1.42,
                  color: '#0F172A',
                  transform: active ? 'scale(1.015)' : 'scale(1)',
                  boxShadow: active
                    ? `0 10px 24px ${palette.orbA}`
                    : '0 3px 10px rgba(15, 23, 42, 0.04)',
                }}
              >
                <span
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: active ? accentGradient : palette.soft,
                    color: active ? '#FFFFFF' : palette.badgeText,
                    fontSize: 18,
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div style={{ flex: 1 }}>{renderRichLine(line, active)}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={getVisualTypeLabel(visualType)}
      accentColor={accent}
      theme="balanced"
    >
      <CinematicCameraRig
        camera={gentleCamera}
        transitionIn={scene.transitionIn === 'iris-glow' ? 'crossfade' : scene.transitionIn}
        transitionOut={scene.transitionOut}
        theme="balanced"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            // Vibrant, modern pro-editorial gradient canvas with soft ambient depth
            background: palette.stageBg,
            padding: visualType === 'quiz_check' ? '96px 72px 64px' : '104px 72px 118px',
            display: 'grid',
            gridTemplateColumns: visualType === 'quiz_check' ? '1fr' : '0.88fr 1.22fr',
            gap: 44,
            alignItems: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Soft ambient color accents (top-right & bottom-left) for studio depth */}
          <div
            style={{
              position: 'absolute',
              top: -140,
              right: -120,
              width: 560,
              height: 560,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${palette.orbA} 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -160,
              left: -120,
              width: 580,
              height: 580,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${palette.orbB} 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />
          {/* Left Narrative & Objective Column */}
          {visualType !== 'quiz_check' && (
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                opacity: titleEnter,
                transform: `translateY(${(1 - titleEnter) * 20}px)`,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignSelf: 'flex-start',
                  padding: '8px 18px',
                  borderRadius: 999,
                  background: accentGradient,
                  color: '#FFFFFF',
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  boxShadow: `0 6px 18px ${palette.orbA}`,
                }}
              >
                {styleDef && visualType !== 'intro_title' && visualType !== 'summary_recap'
                  ? `${styleDef.shortLabel.toUpperCase()} · ${getVisualTypeLabel(visualType)}`
                  : getVisualTypeLabel(visualType)}
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: visualType === 'intro_title' ? 54 : 44,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  color: '#0F172A',
                }}
              >
                {titleText}
              </h1>

              <div
                style={{
                  width: 84,
                  height: 6,
                  borderRadius: 999,
                  background: accentGradient,
                }}
              />

              {scene.learningObjective && (
                <div
                  style={{
                    padding: '16px 20px',
                    borderRadius: 16,
                    background: 'rgba(255, 255, 255, 0.86)',
                    border: '1px solid rgba(255, 255, 255, 0.95)',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
                    fontSize: 20,
                    lineHeight: 1.48,
                    color: '#1E293B',
                  }}
                >
                  <strong style={{ color: palette.badgeText }}>Öğrenme Amacı: </strong>
                  {scene.learningObjective}
                </div>
              )}

              {/* Synchronized Highlight Chips */}
              {highlights.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
                  {highlights.map((kw, idx) => {
                    const active = idx === activeHighlightIndex;
                    return (
                      <span
                        key={kw}
                        style={{
                          padding: '10px 18px',
                          borderRadius: 999,
                          background: active ? accentGradient : 'rgba(255, 255, 255, 0.92)',
                          color: active ? '#FFFFFF' : '#1E293B',
                          border: active ? '2px solid transparent' : `1.5px solid ${accent}44`,
                          fontSize: 19,
                          fontWeight: 800,
                          transform: active ? 'scale(1.06)' : 'scale(1)',
                          boxShadow: active
                            ? `0 10px 24px ${palette.orbA}`
                            : '0 4px 12px rgba(15, 23, 42, 0.05)',
                        }}
                      >
                        {kw}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Right / Full Dynamic Visual Stage */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height:
                visualType === 'quiz_check' || (!heroAsset && visualType !== 'historical_map' && visualType !== 'geography_map')
                  ? 'auto'
                  : '100%',
              minHeight: heroAsset || visualType === 'historical_map' || visualType === 'geography_map' ? 540 : 'auto',
            }}
          >
            {renderVisualCanvas()}
          </div>
        </div>
      </CinematicCameraRig>

      {/* Bottom Synchronized Subtitle Bar (omitted on quiz_check to avoid Mayer redundancy) */}
      {visualType !== 'quiz_check' && (activeSentence || scene.narrationText) && (
        <div
          style={{
            position: 'absolute',
            left: 72,
            right: 72,
            bottom: 22,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 35,
          }}
        >
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 14,
              background: 'rgba(15, 23, 42, 0.88)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              color: '#F8FAFC',
              fontSize: 22,
              fontWeight: 600,
              textAlign: 'center',
              maxWidth: 1520,
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.18)',
            }}
          >
            {activeSentence ? activeSentence.text : (scene.narrationText || '').slice(0, 150)}
          </div>
        </div>
      )}
    </DocumentaryShell>
  );
};
