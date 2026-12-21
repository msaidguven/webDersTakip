'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { HistoricalEventSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, normalizeTurkishToken, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { getLessonTheme } from '../../theme/lessonTheme';

function splitNarrationSentences(text: string): Array<{ text: string; start: number }> {
  const result: Array<{ text: string; start: number }> = [];
  const dottedAbbreviations = [...text.matchAll(/\b(?:[A-ZÇĞİÖŞÜ]\.){2,}/gu)];
  const knownAbbreviation = /\b(?:Dr|Prof|Doç|Sn|vb|vs|örn|bkz|No)\.$/iu;
  let sentenceStart = 0;

  for (let index = 0; index < text.length; index++) {
    const punctuation = text[index];
    if (punctuation !== '.' && punctuation !== '?' && punctuation !== '!') continue;
    if (punctuation === '.') {
      const betweenDigits = /\d/.test(text[index - 1] || '') && /\d/.test(text[index + 1] || '');
      const inDottedAbbreviation = dottedAbbreviations.some(
        (match) => index >= (match.index || 0) && index < (match.index || 0) + match[0].length
      );
      const prefix = text.slice(Math.max(sentenceStart, index - 12), index + 1);
      if (betweenDigits || inDottedAbbreviation || knownAbbreviation.test(prefix)) continue;
    }
    if (index + 1 < text.length && !/\s/u.test(text[index + 1])) continue;

    let end = index + 1;
    while (end < text.length && /[.!?]/u.test(text[end])) end++;
    const raw = text.slice(sentenceStart, end);
    const leadingWhitespace = raw.length - raw.trimStart().length;
    const sentence = raw.trim();
    if (sentence) result.push({ text: sentence, start: sentenceStart + leadingWhitespace });
    sentenceStart = end;
    index = end - 1;
  }

  const tail = text.slice(sentenceStart);
  const leadingWhitespace = tail.length - tail.trimStart().length;
  if (tail.trim()) result.push({ text: tail.trim(), start: sentenceStart + leadingWhitespace });
  return result;
}

export interface HistoricalEventSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Tarihî Olay ve Belgesel Sahneleme:
 * Bir antlaşma, kongre, muharebe veya dönüm noktasını tarih-mekân plakası,
 * aşamalı neden-gelişme-sonuç akışı ve birincil kaynak notuyla canlandırır.
 */
export const HistoricalEventScene: React.FC<HistoricalEventSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);

  const config: HistoricalEventSceneConfig =
    scene.componentConfig?.kind === 'HistoricalEventScene'
      ? scene.componentConfig
      : {
          kind: 'HistoricalEventScene',
          eventTitle: 'Amasya Genelgesi ve Millî Mücadele Çağrısı',
          dateLabel: '22 Haziran 1919',
          locationLabel: 'Amasya · Anadolu',
          stages: [
            {
              id: 'he-1',
              heading: 'Tarihsel Bağlam (Neden)',
              detail: 'Vatanın bütünlüğü ve milletin bağımsızlığı tehlike altındadır.',
            },
            {
              id: 'he-2',
              heading: 'Dönüm Noktası (Karar)',
              detail: 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.',
            },
            {
              id: 'he-3',
              heading: 'Tarihsel Sonuç',
              detail: 'Millî egemenliğe dayalı örgütlenme süreci resmen başlamıştır.',
            },
          ],
          primarySourceNote: 'Kaynak: Amasya Genelgesi 1. ve 3. maddeleri (1919)',
        };

  const stages = config.stages;
  const count = stages.length;
  const narration = scene.narrationText || '';
  const sentences = splitNarrationSentences(narration);
  const normalizedNarration = normalizeTurkishToken(narration);
  const measuredTimingEnd = Math.max(
    0,
    ...(scene.sceneAudio?.wordTimings || []).map((timing) => timing.endSec),
    ...(scene.sceneAudio?.sentenceTimings || []).map((timing) => timing.endSec)
  );
  const narrationDuration = scene.sceneAudio?.durationSec && scene.sceneAudio.durationSec > 0
    ? scene.sceneAudio.durationSec
    : measuredTimingEnd || scene.duration;
  const sentenceStarts = sentences.map((sentence) => {
    const normalizedPosition = normalizeTurkishToken(narration.slice(0, sentence.start)).length;
    return normalizedNarration.length > 0
      ? (normalizedPosition / normalizedNarration.length) * narrationDuration
      : 0;
  });
  const activeSentenceIdx = Math.max(
    0,
    sentenceStarts.reduce((active, startSec, idx) => currentSec >= startSec ? idx : active, 0)
  );
  const narrationViewportHeight = 520;
  const sentenceHeights = sentences.map((sentence) => Math.max(44, Math.ceil(sentence.text.length / 58) * 32 + 14));
  const sentenceOffsets = sentenceHeights.map((_, idx) => sentenceHeights.slice(0, idx).reduce((sum, height) => sum + height, 0));
  const maxScroll = Math.max(0, sentenceHeights.reduce((sum, height) => sum + height, 0) - narrationViewportHeight);
  const scrollTarget = (idx: number) => Math.min(maxScroll, Math.max(0, (sentenceOffsets[idx] || 0) - narrationViewportHeight * 0.34));
  const currentSentenceStart = sentenceStarts[activeSentenceIdx] || 0;
  const nextSentenceStart = sentenceStarts[activeSentenceIdx + 1] ?? narrationDuration;
  const sentenceProgress = interpolate(
    currentSec,
    [currentSentenceStart, Math.max(currentSentenceStart + 0.01, nextSentenceStart)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scrollFrom = activeSentenceIdx > 0 ? scrollTarget(activeSentenceIdx - 1) : 0;
  const narrationScroll = interpolate(sentenceProgress, [0, 1], [scrollFrom, scrollTarget(activeSentenceIdx)], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pagePadding = getLessonTheme(scene.lessonTheme || 'legacy-light').pagePadding;

  const progresses = stages.map((st, idx) => {
    if (st.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: st.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.68;
    return interpolate(sceneProgress, [start, Math.min(0.95, start + 0.18)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  if (frame === 0) console.info('[trigger-starts]', scene.id, stages.map((st) => ({ item: st.heading, startSec: st.trigger ? computeTriggerProgressAtSec({ currentSec: 0, trigger: st.trigger, audio: scene.sceneAudio, scene }).window.startSec : null })));

  const windows = stages.map((st) => st.trigger ? computeTriggerProgressAtSec({ currentSec, trigger: st.trigger, audio: scene.sceneAudio, scene }).window : null);
  let activeIdx = 0;
  for (let i = 0; i < count; i++) if (windows[i] && currentSec >= windows[i]!.startSec) activeIdx = i;
  if (currentSec < (windows.find(Boolean)?.startSec ?? 0)) activeIdx = -1;
  const activeStage = stages[activeIdx] || stages[0];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor="#D97706"
      theme="balanced"
      eyebrow=""
      title={config.eventTitle}
      bottomBanner={undefined}
    >
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: pagePadding,
          right: pagePadding,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '1.3fr 0.9fr',
          gap: 24,
        }}
      >
        {/* Sol: Aşamalı Olay Akışı */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: count > 4 ? 8 : 14, justifyContent: 'center' }}>
          {stages.map((st, idx) => {
            const p = progresses[idx];
            const isActive = idx === activeIdx;
            return (
              <div
                key={st.id}
                style={{
                  opacity: idx < activeIdx ? 0.72 : idx === activeIdx ? 1 : 0.24,
                  transform: `translateX(${(1 - p) * -14}px)`,
                  background: isActive ? '#FFFBEB' : '#FFFFFF',
                  border: `2.5px solid ${isActive ? '#D97706' : '#E2E8F0'}`,
                  borderLeft: `10px solid ${isActive ? '#B45309' : '#94A3B8'}`,
                  borderRadius: 18,
                  padding: count > 4 ? '12px 16px' : '20px 24px',
                  boxShadow: isActive ? '0 14px 30px rgba(217, 119, 6, 0.16)' : 'none',
                }}
              >
                <div style={{ fontSize: count > 4 ? 12 : 13, fontWeight: 900, color: '#B45309', letterSpacing: '0.1em' }}>
                  {st.heading.toLocaleUpperCase('tr-TR')}
                </div>
                <div style={{ fontSize: count > 4 ? 17 : 21, fontWeight: 700, color: '#1E293B', marginTop: count > 4 ? 4 : 8, lineHeight: 1.35 }}>
                  {st.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sağ: Tarihsel Belge & Birincil Kaynak Plakası */}
        <div
          style={{
            background: '#1C1917',
            color: '#F5F5F4',
            borderRadius: 24,
            padding: '28px 30px',
            border: '2px solid #78350F',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: 18,
            minHeight: 0,
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, flexShrink: 0 }}>
            {[config.dateLabel, config.locationLabel].filter((label): label is string => Boolean(label?.trim())).map((label) => (
              <span
                key={label}
                style={{
                  padding: '7px 12px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.09)',
                  border: '1px solid rgba(254,243,199,0.28)',
                  color: '#FEF3C7',
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                {label}
              </span>
            ))}
          </div>

          {sentences.length > 0 && <div
            style={{
              position: 'relative',
              flex: 1,
              minHeight: 0,
              overflow: 'hidden',
              maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
            }}
          >
            <div style={{ transform: `translateY(${-narrationScroll}px)`, willChange: 'transform' }}>
              {sentences.map((sentence, idx) => {
                const isActive = idx === activeSentenceIdx;
                const isRead = idx < activeSentenceIdx;
                return (
                  <div
                    key={`${idx}-${sentence.start}`}
                    style={{
                      minHeight: sentenceHeights[idx],
                      padding: '5px 4px 9px',
                      fontSize: isActive ? 24 : isRead ? 20 : 19,
                      fontWeight: isActive ? 800 : 600,
                      lineHeight: 1.38,
                      color: isActive ? '#FFF7ED' : isRead ? 'rgba(245,245,244,0.46)' : 'rgba(245,245,244,0.22)',
                      opacity: isActive ? 1 : isRead ? 0.82 : 0.58,
                    }}
                  >
                    {sentence.text}
                  </div>
                );
              })}
            </div>
          </div>}

          {config.primarySourceNote && <div
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.06)',
                borderLeft: '4px solid #F59E0B',
                fontSize: 14,
                lineHeight: 1.4,
                color: 'rgba(253,230,138,0.78)',
                flexShrink: 0,
              }}
            >
              {config.primarySourceNote}
            </div>}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
