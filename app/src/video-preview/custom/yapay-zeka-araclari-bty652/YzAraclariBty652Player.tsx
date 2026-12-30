'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioLines, Loader2 } from 'lucide-react';
import {
  SharedVideoPlayerShell,
  sharedPlayerStyles,
} from '@/app/src/video-core/SharedVideoPlayerShell';
import { useSharedVideoAudio } from '@/app/src/video-core/useSharedVideoAudio';
import { NARRATION_SENTENCES } from './data/narration';
import { clamp, compileTimeline, getSnapshot } from './engine/timeline';
import { StageChrome } from './components/StageChrome';
import { IntroScene } from './scenes/IntroScene';
import { Chapter1Scene } from './scenes/Chapter1Scene';
import { Chapter2Scene } from './scenes/Chapter2Scene';
import { Chapter3Scene } from './scenes/Chapter3Scene';
import { Chapter4Scene } from './scenes/Chapter4Scene';
import { Chapter5Scene } from './scenes/Chapter5Scene';
import { OutroScene } from './scenes/OutroScene';
import styles from './YzAraclariBty652Player.module.css';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
const DEFAULT_AZURE_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
const DEFAULT_TTS_RATE = '-12%';

const AZURE_VOICES = [
  { id: 'tr-TR-Grant:MAI-Voice-2.1', label: 'Grant HD (Eğitsel)' },
  { id: 'tr-TR-Elif:MAI-Voice-2.1', label: 'Elif HD (Doğal)' },
  { id: 'tr-TR-Aydin:MAI-Voice-2.1', label: 'Aydın HD (Doğal)' },
  { id: 'tr-TR-Harper:MAI-Voice-2.1', label: 'Harper HD (Anlatıcı)' },
  { id: 'en-US-Ava:DragonHDOmniLatestNeural', label: 'Ava DragonHD' },
  { id: 'en-US-Andrew:DragonHDOmniLatestNeural', label: 'Andrew DragonHD' },
];

type TtsState = 'idle' | 'generating' | 'ready' | 'error';

interface YzAraclariBty652PlayerProps {
  playSignal?: number;
  isAdmin?: boolean;
}

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function YzAraclariBty652Player({
  playSignal = 0,
  isAdmin = false,
}: YzAraclariBty652PlayerProps) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stageScale, setStageScale] = useState(1);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

  const [voice, setVoice] = useState<string>(DEFAULT_AZURE_VOICE);
  const [ttsState, setTtsState] = useState<TtsState>('idle');
  const [ttsDone, setTtsDone] = useState(0);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>({});

  const rootRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  // Admin ses seçici / toplu R2 butonu yalnızca admin için görünür
  const canGenerateTts = Boolean(isAdmin);
  const activeVoice = canGenerateTts ? voice : DEFAULT_AZURE_VOICE;

  const handleAudioDuration = useCallback((sentenceId: string, durationSec: number) => {
    setAudioDurations((prev) =>
      prev[sentenceId] === durationSec ? prev : { ...prev, [sentenceId]: durationSec },
    );
  }, []);

  const timeline = useMemo(
    () =>
      Object.keys(audioDurations).length > 0
        ? compileTimeline(audioDurations)
        : compileTimeline(),
    [audioDurations]
  );

  const snapshot = useMemo(() => getSnapshot(time, timeline), [time, timeline]);

  const {
    audioElementProps,
    isBuffering,
    ensureSentenceAudio,
  } = useSharedVideoAudio({
    sentences: NARRATION_SENTENCES,
    sceneIdPrefix: 'bty652',
    activeVoice,
    rate: DEFAULT_TTS_RATE,
    playing,
    muted,
    volume,
    speed,
    activeSentence: snapshot.sentence,
    sentenceTimeSec: snapshot.sentenceTime,
    isPausedAfterSentence: snapshot.isPausedAfterSentence,
    allowOnDemandTts: true,
    onAudioDuration: handleAudioDuration,
  });

  useEffect(() => {
    if (playSignal <= 0) return;
    const id = requestAnimationFrame(() => setPlaying(true));
    return () => cancelAnimationFrame(id);
  }, [playSignal]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setStageScale(Math.min(rect.width / 1280, rect.height / 720));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Oynatma döngüsü — ses yüklenirken (isBuffering) zaman çizelgesi bekler
  useEffect(() => {
    if (!playing || isBuffering) {
      lastFrameRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000) * speed;
      lastFrameRef.current = now;
      setTime((prev) => {
        const next = prev + dt;
        if (next >= timeline.totalDuration) {
          setPlaying(false);
          return timeline.totalDuration;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, isBuffering, speed, timeline.totalDuration]);

  const handleAdminBatchVoiceover = async () => {
    if (!canGenerateTts || ttsState === 'generating') return;
    setTtsState('generating');
    setTtsError(null);
    setTtsDone(0);
    try {
      let completed = 0;
      for (const sentence of NARRATION_SENTENCES) {
        const res = await ensureSentenceAudio(sentence, voice);
        if (!res) throw new Error(`Ses üretilemedi: ${sentence.id}`);
        completed += 1;
        setTtsDone(completed);
      }
      setTtsState('ready');
      setMuted(false);
    } catch (err) {
      setTtsState('error');
      setTtsError(err instanceof Error ? err.message : 'Seslendirme oluşturulamadı.');
    }
  };

  const jumpToChapterOffset = (delta: number) => {
    const targetIdx = clamp(snapshot.chapter.meta.index + delta, 0, timeline.chapters.length - 1);
    const found = timeline.chapters.find((c) => c.meta.index === targetIdx);
    if (found) setTime(found.start);
  };

  const jumpToChapter = (chapterIndex: number) => {
    const found = timeline.chapters.find((c) => c.meta.index === chapterIndex);
    if (found) setTime(found.start);
  };

  const togglePlay = useCallback(() => {
    setPlaying((p) => {
      if (!p && time >= timeline.totalDuration - 0.15) setTime(0);
      return !p;
    });
  }, [time, timeline.totalDuration]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTime((t) => clamp(t - 5, 0, timeline.totalDuration));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTime((t) => clamp(t + 5, 0, timeline.totalDuration));
      } else if (e.key === ' ' && tag !== 'button') {
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [timeline.totalDuration, togglePlay]);

  const toggleFullscreen = async () => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const renderScene = () => {
    switch (snapshot.chapter.meta.id) {
      case 'intro':
        return <IntroScene snapshot={snapshot} />;
      case 'ch1':
        return <Chapter1Scene snapshot={snapshot} />;
      case 'ch2':
        return <Chapter2Scene snapshot={snapshot} />;
      case 'ch3':
        return <Chapter3Scene snapshot={snapshot} />;
      case 'ch4':
        return <Chapter4Scene snapshot={snapshot} />;
      case 'ch5':
        return <Chapter5Scene snapshot={snapshot} />;
      case 'outro':
        return <OutroScene snapshot={snapshot} />;
    }
  };

  const segments = useMemo(
    () =>
      timeline.chapters.map((ch) => ({
        id: ch.meta.id,
        startSec: ch.start,
        endSec: ch.end,
        durationSec: ch.duration,
        title: `${ch.meta.shortLabel}: ${ch.meta.title} (${formatClock(ch.start)})`,
      })),
    [timeline.chapters],
  );

  return (
    <SharedVideoPlayerShell
      rootRef={rootRef}
      viewportRef={viewportRef}
      audioSlot={<audio {...audioElementProps} />}
      stageContent={
        <div
          className={styles.stageCanvas}
          style={{ transform: `scale(${stageScale})` }}
        >
          {renderScene()}
          <StageChrome
            snapshot={snapshot}
            showSubtitles={showSubtitles}
            onJumpChapter={jumpToChapter}
          />
        </div>
      }
      subtitleSlot={
        showSubtitles ? (
          <div className={styles.mobileCaptionBox}>
            {snapshot.isThinkPause
              ? `Düşünme süresi… (${Math.ceil(snapshot.pauseRemainingSec)} sn)`
              : snapshot.sentence.text}
          </div>
        ) : null
      }
      adminSlot={
        canGenerateTts ? (
          <div className={sharedPlayerStyles.adminStrip}>
            <select
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              disabled={ttsState === 'generating'}
              aria-label="Azure ses seçimi"
              className={sharedPlayerStyles.adminSelect}
            >
              {AZURE_VOICES.map((v) => (
                <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {v.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className={`${sharedPlayerStyles.adminBtn} ${ttsState === 'ready' ? sharedPlayerStyles.adminBtnReady : ''}`}
              onClick={handleAdminBatchVoiceover}
              disabled={ttsState === 'generating'}
            >
              {ttsState === 'generating' ? (
                <Loader2 size={13} className={sharedPlayerStyles.spin} />
              ) : (
                <AudioLines size={13} />
              )}
              <span>
                {ttsState === 'generating'
                  ? `R2 ${ttsDone}/${NARRATION_SENTENCES.length}`
                  : ttsState === 'ready'
                  ? 'Tümü R2’de'
                  : 'Tümünü Seslendir (R2)'}
              </span>
            </button>
          </div>
        ) : null
      }
      errorSlot={
        canGenerateTts && ttsError ? (
          <div className={sharedPlayerStyles.errorBox}>
            <strong>Seslendirme Hatası:</strong> {ttsError}
          </div>
        ) : null
      }
      playing={playing}
      buffering={isBuffering}
      currentTimeSec={time}
      totalDurationSec={timeline.totalDuration}
      segments={segments}
      seekStepSec={10}
      volume={volume}
      muted={muted}
      speed={speed}
      speeds={SPEEDS}
      showSubtitles={showSubtitles}
      isFullscreen={isFullscreen}
      onTogglePlay={togglePlay}
      onSeekToSec={(sec) => setTime(clamp(sec, 0, timeline.totalDuration))}
      onStepChapter={jumpToChapterOffset}
      onToggleMute={() => setMuted((m) => !m)}
      onVolumeChange={(val) => {
        setVolume(val);
        if (val > 0 && muted) setMuted(false);
      }}
      onSpeedChange={setSpeed}
      onCycleSpeed={() => {
        const idx = SPEEDS.indexOf(speed);
        setSpeed(SPEEDS[(idx + 1) % SPEEDS.length]);
      }}
      onToggleSubtitles={() => setShowSubtitles((s) => !s)}
      onToggleFullscreen={toggleFullscreen}
      formatClock={formatClock}
    />
  );
}
