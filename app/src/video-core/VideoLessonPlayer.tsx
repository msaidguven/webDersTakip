'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, CheckCircle2, Loader2 } from 'lucide-react';
import {
  SharedVideoPlayerShell,
  sharedPlayerStyles as styles,
} from './SharedVideoPlayerShell';
import { useSharedVideoAudio } from './useSharedVideoAudio';
import { useMobileLandscapeFullscreen } from './useMobileLandscapeFullscreen';
import { compileVideoTimeline, getVideoFrameContext } from './timeline';
import { getTransitionStyle } from './motion/cueSync';
import { useAuth } from '@/app/src/context/AuthContext';
import {
  AZURE_VIDEO_VOICES,
  DEFAULT_VIDEO_TTS_RATE,
  DEFAULT_VIDEO_VOICE,
  type VideoLessonDefinition,
  type VideoLessonStatus,
  type VideoWordTiming,
} from './types';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export interface VideoLessonPlayerProps {
  definition: VideoLessonDefinition;
  /** Önizleme ve yayınlama kontrolleri yalnızca önizleme modunda + admin ise gösterilir. */
  previewMode?: boolean;
  isAdmin?: boolean;
  initialStatus?: VideoLessonStatus;
  initialVoice?: string;
  playSignal?: number;
}

export function VideoLessonPlayer({
  definition,
  previewMode = false,
  isAdmin = false,
  initialStatus = 'draft',
  initialVoice,
  playSignal = 0,
}: VideoLessonPlayerProps) {
  const { viewAs } = useAuth();
  const effectiveIsAdmin = isAdmin && !viewAs;
  const [selectedVoice, setSelectedVoice] = useState(
    initialVoice || definition.defaultVoice || DEFAULT_VIDEO_VOICE,
  );
  const [status, setStatus] = useState<VideoLessonStatus>(initialStatus);
  const [savingStatus, setSavingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [ttsRunning, setTtsRunning] = useState(false);
  const [ttsProgress, setTtsProgress] = useState({ done: 0, total: definition.sentences.length });
  const [ttsError, setTtsError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {
    isFullscreen,
    toggleFullscreen: handleToggleFullscreen,
    rotatedStyle,
  } = useMobileLandscapeFullscreen(containerRef);
  const lastTickRef = useRef<number | null>(null);
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>({});
  const [audioWordTimings, setAudioWordTimings] = useState<Record<string, VideoWordTiming[]>>({});

  const handleAudioDuration = useCallback((sentenceId: string, durationSec: number) => {
    setAudioDurations((prev) =>
      prev[sentenceId] === durationSec ? prev : { ...prev, [sentenceId]: durationSec },
    );
  }, []);

  const handleAudioWordTimings = useCallback((sentenceId: string, timings: VideoWordTiming[]) => {
    if (!timings.length) return;
    setAudioWordTimings((prev) =>
      prev[sentenceId] === timings ? prev : { ...prev, [sentenceId]: timings },
    );
  }, []);

  const timeline = useMemo(
    () => compileVideoTimeline(definition.chapters, definition.sentences, audioDurations),
    [definition.chapters, definition.sentences, audioDurations],
  );

  const frame = useMemo(
    () => getVideoFrameContext(timeline, currentTimeSec, isPlaying, audioWordTimings),
    [timeline, currentTimeSec, isPlaying, audioWordTimings],
  );

  const activeTimedSentence = useMemo(
    () => timeline.sentences.find((s) => s.sentence.id === frame.sentence?.id) ?? null,
    [frame.sentence?.id, timeline.sentences],
  );

  const activeSentenceTimeSec = activeTimedSentence
    ? Math.max(0, currentTimeSec - activeTimedSentence.startSec)
    : 0;
  const isPausedAfterSentence = Boolean(
    activeTimedSentence && currentTimeSec >= activeTimedSentence.speechEndSec,
  );

  const {
    audioElementProps,
    isBuffering,
    cachedCountForVoice,
    ensureSentenceAudio,
  } = useSharedVideoAudio({
    sentences: definition.sentences,
    sceneIdPrefix: definition.slug,
    activeVoice: selectedVoice,
    rate: DEFAULT_VIDEO_TTS_RATE,
    playing: isPlaying,
    muted,
    volume,
    speed,
    activeSentence: frame.sentence,
    sentenceTimeSec: activeSentenceTimeSec,
    isPausedAfterSentence,
    allowOnDemandTts: true,
    probeR2OnMount: Boolean(isAdmin),
    onAudioDuration: handleAudioDuration,
    onAudioWordTimings: handleAudioWordTimings,
  });

  // Oynatma zamanlayıcısı — ses yüklenirken (isBuffering) zaman çizelgesi bekler.
  useEffect(() => {
    if (!isPlaying || isBuffering) {
      lastTickRef.current = null;
      return;
    }
    let rafId = 0;
    const step = (now: number) => {
      if (lastTickRef.current === null) lastTickRef.current = now;
      const dt = Math.min(0.1, (now - lastTickRef.current) / 1000) * speed;
      lastTickRef.current = now;
      setCurrentTimeSec((prev) => {
        const next = prev + dt;
        if (next >= timeline.totalDurationSec) {
          setIsPlaying(false);
          return timeline.totalDurationSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isBuffering, isPlaying, speed, timeline.totalDurationSec]);

  useEffect(() => {
    if (playSignal <= 0) return;
    const id = requestAnimationFrame(() => setIsPlaying(true));
    return () => cancelAnimationFrame(id);
  }, [playSignal]);

  const handleTogglePlay = useCallback(() => {
    if (currentTimeSec >= timeline.totalDurationSec) {
      setCurrentTimeSec(0);
    }
    setIsPlaying((p) => !p);
  }, [currentTimeSec, timeline.totalDurationSec]);

  const handleSeekByDelta = useCallback(
    (deltaSec: number) => {
      setCurrentTimeSec((prev) =>
        Math.min(timeline.totalDurationSec, Math.max(0, prev + deltaSec)),
      );
    },
    [timeline.totalDurationSec],
  );

  // Klavye kısayolları: Sol/Sağ oklarla 5 sn geri/ileri, Boşluk ile oynat/duraklat.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSeekByDelta(-5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSeekByDelta(5);
      } else if (e.key === ' ' && tag !== 'button') {
        e.preventDefault();
        handleTogglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSeekByDelta, handleTogglePlay]);

  const handleStepChapter = useCallback(
    (delta: number) => {
      const idx = timeline.chapters.findIndex((c) => c.meta.id === frame.chapterId);
      const nextIdx = Math.max(0, Math.min(timeline.chapters.length - 1, idx + delta));
      const target = timeline.chapters[nextIdx];
      if (target) setCurrentTimeSec(target.startSec);
    },
    [frame.chapterId, timeline.chapters],
  );

  const handleCycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const idx = SPEEDS.indexOf(prev);
      return SPEEDS[(idx + 1) % SPEEDS.length];
    });
  }, []);

  const handleGenerateAllAudio = useCallback(async () => {
    if (ttsRunning) return;
    setTtsRunning(true);
    setTtsError(null);
    setTtsProgress({ done: 0, total: definition.sentences.length });
    let failed = 0;

    for (let i = 0; i < definition.sentences.length; i++) {
      const s = definition.sentences[i];
      try {
        const result = await ensureSentenceAudio(s, selectedVoice);
        if (!result) failed++;
      } catch {
        failed++;
      }
      setTtsProgress({ done: i + 1, total: definition.sentences.length });
    }

    setTtsRunning(false);
    if (failed > 0) setTtsError(`${failed} cümle seslendirilemedi.`);
  }, [definition.sentences, ensureSentenceAudio, selectedVoice, ttsRunning]);

  const handleSavePublishState = useCallback(
    async (nextStatus: VideoLessonStatus) => {
      setSavingStatus(true);
      setStatusMessage(null);
      try {
        const res = await fetch(`/api/video-lessons/${encodeURIComponent(definition.slug)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: nextStatus,
            voice: selectedVoice,
            topicRoute: definition.topicRoute,
            title: definition.title,
          }),
        });
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as { error?: string };
          setStatusMessage(body.error || 'Kaydedilemedi.');
          return;
        }
        setStatus(nextStatus);
        setStatusMessage(
          nextStatus === 'published'
            ? 'Video yayınlandı. Konu sayfasında artık bu video gösterilir.'
            : 'Video taslağa alındı. Konu sayfasında varsa eski video gösterilmeye devam eder.',
        );
      } catch {
        setStatusMessage('Bağlantı hatası oluştu.');
      } finally {
        setSavingStatus(false);
      }
    },
    [definition.slug, definition.title, definition.topicRoute, selectedVoice],
  );

  const cachedCount = cachedCountForVoice;
  const Scene = definition.SceneComponent;
  const segments = useMemo(
    () =>
      timeline.chapters.map((ch) => ({
        id: ch.meta.id,
        startSec: ch.startSec,
        endSec: ch.endSec,
        durationSec: ch.durationSec,
        title: `${ch.meta.id}. ${ch.meta.title} (${formatClock(ch.startSec)})`,
      })),
    [timeline.chapters],
  );

  const stageTransitionStyle = useMemo(
    () => getTransitionStyle(frame.sentence?.transition, frame.cueElapsedSec),
    [frame.sentence?.transition, frame.cueElapsedSec],
  );
  const hasStageTransition = Object.keys(stageTransitionStyle).length > 0;

  return (
    <SharedVideoPlayerShell
      rootRef={containerRef}
      rootStyle={rotatedStyle}
      audioSlot={<audio {...audioElementProps} />}
      stageContent={
        hasStageTransition ? (
          <div style={{ width: '100%', height: '100%', ...stageTransitionStyle }}>
            <Scene {...frame} />
          </div>
        ) : (
          <Scene {...frame} />
        )
      }
      subtitleSlot={
        showSubtitles ? (
          <div aria-live="polite" className={styles.subtitleBar}>
            {frame.sentence?.text || ''}
          </div>
        ) : null
      }
      adminSlot={
        effectiveIsAdmin ? (
          <div className={`${styles.adminStrip} ${previewMode ? styles.adminStripBetween : ''}`}>
            {previewMode ? (
              <div className={styles.adminGroup}>
                <span
                  className={`${styles.statusBadge} ${
                    status === 'published' ? styles.statusPublished : styles.statusDraft
                  }`}
                >
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {status === 'published' ? 'Yayınlandı' : 'Taslak'}
                </span>
                <select
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  disabled={ttsRunning}
                  aria-label="Azure ses seçimi"
                  className={styles.adminSelect}
                >
                  {AZURE_VIDEO_VOICES.map((v) => (
                    <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleGenerateAllAudio}
                  disabled={ttsRunning}
                  className={`${styles.adminBtn} ${
                    cachedCount === definition.sentences.length ? styles.adminBtnReady : ''
                  }`}
                >
                  {ttsRunning ? (
                    <Loader2 size={13} className={styles.spin} aria-hidden="true" />
                  ) : (
                    <AudioLines size={13} aria-hidden="true" />
                  )}
                  {ttsRunning
                    ? `R2 ${ttsProgress.done}/${ttsProgress.total}`
                    : cachedCount === definition.sentences.length
                      ? 'Tümü R2’de'
                      : cachedCount > 0
                        ? `R2 ${cachedCount}/${definition.sentences.length} · Eksikleri Seslendir`
                        : 'Tümünü Seslendir (R2)'}
                </button>
              </div>
            ) : (
              <>
                <select
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  disabled={ttsRunning}
                  aria-label="Azure ses seçimi"
                  className={styles.adminSelect}
                >
                  {AZURE_VIDEO_VOICES.map((v) => (
                    <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleGenerateAllAudio}
                  disabled={ttsRunning}
                  className={`${styles.adminBtn} ${
                    cachedCount === definition.sentences.length ? styles.adminBtnReady : ''
                  }`}
                >
                  {ttsRunning ? (
                    <Loader2 size={13} className={styles.spin} aria-hidden="true" />
                  ) : (
                    <AudioLines size={13} aria-hidden="true" />
                  )}
                  {ttsRunning
                    ? `R2 ${ttsProgress.done}/${ttsProgress.total}`
                    : cachedCount === definition.sentences.length
                      ? 'Tümü R2’de'
                      : cachedCount > 0
                        ? `R2 ${cachedCount}/${definition.sentences.length} · Eksikleri Seslendir`
                        : 'Tümünü Seslendir (R2)'}
                </button>
              </>
            )}

            {previewMode && (
              <div className={styles.adminGroup}>
                {status === 'published' ? (
                  <button
                    type="button"
                    onClick={() => handleSavePublishState('draft')}
                    disabled={savingStatus}
                    className={styles.adminBtn}
                  >
                    Taslağa Al
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSavePublishState('published')}
                    disabled={savingStatus}
                    className={styles.publishBtn}
                  >
                    {savingStatus ? 'Kaydediliyor...' : 'Yayınla'}
                  </button>
                )}
              </div>
            )}
          </div>
        ) : null
      }
      errorSlot={
        effectiveIsAdmin ? (
          <>
            {ttsError && <div className={styles.errorBox}>{ttsError}</div>}
            {statusMessage && <div className={styles.statusMsg}>{statusMessage}</div>}
          </>
        ) : null
      }
      playing={isPlaying}
      buffering={isPlaying && isBuffering}
      currentTimeSec={currentTimeSec}
      totalDurationSec={timeline.totalDurationSec}
      segments={segments}
      seekStepSec={10}
      volume={volume}
      muted={muted}
      speed={speed}
      speeds={SPEEDS}
      showSubtitles={showSubtitles}
      isFullscreen={isFullscreen}
      onTogglePlay={handleTogglePlay}
      onSeekToSec={(sec) => setCurrentTimeSec(Math.max(0, Math.min(timeline.totalDurationSec, sec)))}
      onStepChapter={handleStepChapter}
      onToggleMute={() => setMuted((m) => !m)}
      onVolumeChange={(val) => {
        setVolume(val);
        if (val > 0 && muted) setMuted(false);
      }}
      onSpeedChange={setSpeed}
      onCycleSpeed={handleCycleSpeed}
      onToggleSubtitles={() => setShowSubtitles((v) => !v)}
      onToggleFullscreen={handleToggleFullscreen}
      formatClock={formatClock}
    />
  );
}
