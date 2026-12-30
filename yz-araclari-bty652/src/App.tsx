import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Maximize2,
  Minimize2,
  Subtitles,
  SkipBack,
  Volume2,
  VolumeX,
  Loader2,
  AudioLines,
} from 'lucide-react';
import { NARRATION_SENTENCES } from './data/narration';
import { clamp, compileTimeline, formatTime, getSnapshot } from './engine/timeline';
import { StageChrome } from './components/StageChrome';
import { IntroScene } from './scenes/IntroScene';
import { Chapter1Scene } from './scenes/Chapter1Scene';
import { Chapter2Scene } from './scenes/Chapter2Scene';
import { Chapter3Scene } from './scenes/Chapter3Scene';
import { Chapter4Scene } from './scenes/Chapter4Scene';
import { Chapter5Scene } from './scenes/Chapter5Scene';
import { OutroScene } from './scenes/OutroScene';

const SPEEDS = [1, 1.25, 1.5, 2];
const AZURE_VOICES = [
  { id: 'tr-TR-Grant:MAI-Voice-2.1', label: 'Grant HD (Erkek · Eğitsel)' },
  { id: 'tr-TR-Elif:MAI-Voice-2.1', label: 'Elif HD (Kadın · Doğal)' },
  { id: 'tr-TR-Aydin:MAI-Voice-2.1', label: 'Aydın HD (Erkek · Doğal)' },
  { id: 'tr-TR-Harper:MAI-Voice-2.1', label: 'Harper HD (Kadın · Anlatıcı)' },
  { id: 'en-US-Ava:DragonHDOmniLatestNeural', label: 'Ava DragonHD (Kadın)' },
  { id: 'en-US-Andrew:DragonHDOmniLatestNeural', label: 'Andrew DragonHD (Erkek)' },
];

type TtsState = 'idle' | 'generating' | 'ready' | 'error';

export default function App() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  // Azure TTS state
  const [voice, setVoice] = useState<string>('tr-TR-Grant:MAI-Voice-2.1');
  const [ttsState, setTtsState] = useState<TtsState>('idle');
  const [ttsDone, setTtsDone] = useState(0);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>({});
  const audioUrlsRef = useRef<Record<string, string>>({});
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeAudioIdRef = useRef<string | null>(null);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const draggingRef = useRef(false);

  const timeline = useMemo(
    () =>
      Object.keys(audioDurations).length > 0
        ? compileTimeline(audioDurations)
        : compileTimeline(),
    [audioDurations]
  );

  const speed = SPEEDS[speedIdx];
  const snapshot = useMemo(() => getSnapshot(time, timeline), [time, timeline]);

  // Revoke generated blob URLs on unmount
  useEffect(() => {
    return () => {
      for (const url of Object.values(audioUrlsRef.current)) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  // Responsive 16:9 canvas scaling (1280×720 virtual stage)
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

  // Fullscreen listener
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Playback loop (requestAnimationFrame)
  useEffect(() => {
    if (!playing) {
      lastFrameRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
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
  }, [playing, speed, timeline.totalDuration]);

  // Synchronize active Azure MP3 clip with timeline
  useEffect(() => {
    const audioEl = audioElRef.current;
    if (!audioEl) return;

    const currentId = snapshot.sentence.id;
    const url = audioUrlsRef.current[currentId];

    if (!playing || muted || !url || snapshot.isPausedAfterSentence) {
      if (!audioEl.paused) audioEl.pause();
      if (!url) activeAudioIdRef.current = null;
      return;
    }

    audioEl.playbackRate = speed;

    if (activeAudioIdRef.current !== currentId) {
      activeAudioIdRef.current = currentId;
      audioEl.src = url;
      audioEl.currentTime = Math.max(0, snapshot.sentenceTime);
      audioEl.play().catch(() => {});
    } else {
      const drift = Math.abs(audioEl.currentTime - snapshot.sentenceTime);
      if (drift > 0.35 && Number.isFinite(snapshot.sentenceTime)) {
        try {
          audioEl.currentTime = Math.max(0, snapshot.sentenceTime);
        } catch {
          // ignore seeking before metadata ready
        }
      }
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
      }
    }
  }, [
    playing,
    muted,
    speed,
    snapshot.sentence.id,
    snapshot.sentenceTime,
    snapshot.isPausedAfterSentence,
    ttsDone,
  ]);

  // Generate Azure voiceover for all sentences
  const handleGenerateAzureVoiceover = async () => {
    if (ttsState === 'generating') return;
    setTtsState('generating');
    setTtsError(null);
    setTtsDone(0);

    // Clear previous URLs when regenerating (e.g. voice switched)
    for (const url of Object.values(audioUrlsRef.current)) {
      URL.revokeObjectURL(url);
    }
    audioUrlsRef.current = {};
    activeAudioIdRef.current = null;

    const newUrls: Record<string, string> = {};
    const newDurations: Record<string, number> = {};
    const audioCtx = new AudioContext();

    try {
      const total = NARRATION_SENTENCES.length;
      let completed = 0;

      // Batch concurrency = 2 to stay gentle on Azure rate limits
      for (let i = 0; i < total; i += 2) {
        const batch = NARRATION_SENTENCES.slice(i, i + 2);
        await Promise.all(
          batch.map(async (sentence) => {
            const res = await fetch('/api/azure-tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: sentence.text, voice }),
            });
            if (!res.ok) {
              const errJson = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
              throw new Error(errJson.error || `HTTP ${res.status}`);
            }
            const buf = await res.arrayBuffer();
            const blob = new Blob([buf], { type: 'audio/mpeg' });
            const url = URL.createObjectURL(blob);
            newUrls[sentence.id] = url;

            try {
              const decoded = await audioCtx.decodeAudioData(buf.slice(0));
              newDurations[sentence.id] = Number(decoded.duration.toFixed(2));
            } catch {
              newDurations[sentence.id] = sentence.durationSec;
            }
            completed += 1;
            setTtsDone(completed);
          })
        );
      }

      audioUrlsRef.current = newUrls;
      setAudioDurations(newDurations);
      setTtsState('ready');
      setMuted(false);
    } catch (err) {
      for (const url of Object.values(newUrls)) URL.revokeObjectURL(url);
      setTtsState('error');
      setTtsError(err instanceof Error ? err.message : 'Seslendirme oluşturulamadı.');
    } finally {
      audioCtx.close().catch(() => {});
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying((p) => {
          if (!p && time >= timeline.totalDuration - 0.1) setTime(0);
          return !p;
        });
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setTime((t) => clamp(t + 10, 0, timeline.totalDuration));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setTime((t) => clamp(t - 10, 0, timeline.totalDuration));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [time, timeline.totalDuration]);

  const seekByClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / Math.max(1, rect.width));
      setTime(ratio * timeline.totalDuration);
    },
    [timeline.totalDuration]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekByClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    seekByClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const jumpToChapter = (chapterIndex: number) => {
    const found = timeline.chapters.find((c) => c.meta.index === chapterIndex);
    if (found) setTime(found.start);
  };

  const togglePlay = () => {
    if (!playing && time >= timeline.totalDuration - 0.15) {
      setTime(0);
    }
    setPlaying((p) => !p);
  };

  const toggleFullscreen = async () => {
    const el = viewportRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  // Expose debug hook for automated checks
  useEffect(() => {
    (window as unknown as { __YZ_PLAYER__?: { seek: (s: number) => void; play: (b: boolean) => void; duration: number; chapters: { id: string; start: number; end: number }[] } }).__YZ_PLAYER__ = {
      seek: (s: number) => {
        setPlaying(false);
        setTime(clamp(s, 0, timeline.totalDuration));
      },
      play: (b: boolean) => setPlaying(b),
      duration: timeline.totalDuration,
      chapters: timeline.chapters.map((c) => ({ id: c.meta.id, start: c.start, end: c.end })),
    };
  }, [timeline]);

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

  const globalPct = clamp(time / timeline.totalDuration) * 100;

  return (
    <main className="app-shell">
      <audio ref={audioElRef} preload="auto" />
      <div className="player-frame">
        {/* 16:9 Sinematik Sahne */}
        <div
          ref={viewportRef}
          className="stage-viewport"
          onClick={togglePlay}
          title={playing ? 'Duraklat (Boşluk)' : 'Oynat (Boşluk)'}
        >
          <div
            className="stage-canvas"
            style={{
              transform: `scale(${stageScale})`,
            }}
          >
            {renderScene()}
            <StageChrome
              snapshot={snapshot}
              showSubtitles={showSubtitles}
              onJumpChapter={jumpToChapter}
            />
          </div>
        </div>

        {/* Mobilde altyazı sahnenin altında ferah ve okunaklı */}
        {showSubtitles && (
          <div className="mobile-caption-box">
            {snapshot.isThinkPause
              ? `Düşünme süresi… (${Math.ceil(snapshot.pauseRemainingSec)} sn)`
              : snapshot.sentence.text}
          </div>
        )}

        {/* Oynatıcı Kontrolleri */}
        <div className="controls-deck">
          {/* Bölümlü ilerleme çubuğu */}
          <div
            ref={trackRef}
            className="timeline-track"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            {timeline.chapters.map((ch) => {
              const widthPct = (ch.duration / timeline.totalDuration) * 100;
              const localFill =
                time <= ch.start
                  ? 0
                  : time >= ch.end
                  ? 100
                  : ((time - ch.start) / Math.max(0.001, ch.duration)) * 100;
              return (
                <div
                  key={ch.meta.id}
                  className="timeline-segment"
                  style={{ width: `${widthPct}%` }}
                  title={`${ch.meta.shortLabel}: ${ch.meta.title} (${formatTime(ch.start)})`}
                >
                  <div
                    className="timeline-segment-fill"
                    style={{
                      width: `${localFill}%`,
                      background: ch.meta.accent,
                    }}
                  />
                </div>
              );
            })}
            <div
              className="timeline-knob"
              style={{
                left: `${globalPct}%`,
                borderColor: snapshot.chapter.meta.accent,
              }}
            />
          </div>

          {/* Bölüm atlama çipleri */}
          <div className="chapter-pills">
            {timeline.chapters.map((ch) => {
              const active = snapshot.chapter.meta.id === ch.meta.id;
              return (
                <button
                  key={ch.meta.id}
                  type="button"
                  className="chapter-pill"
                  onClick={() => jumpToChapter(ch.meta.index)}
                  style={{
                    borderColor: active ? ch.meta.accent : undefined,
                    background: active ? `${ch.meta.accent}33` : undefined,
                    color: active ? '#ffffff' : undefined,
                  }}
                >
                  <span
                    className="chapter-pill-dot"
                    style={{ background: ch.meta.accent }}
                  />
                  <span>{ch.meta.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Alt kontrol düğmeleri */}
          <div className="controls-row">
            <div className="controls-group">
              <button
                type="button"
                className="ctrl-btn ctrl-btn-primary"
                onClick={togglePlay}
                aria-label={playing ? 'Duraklat' : 'Oynat'}
              >
                {playing ? <Pause size={17} /> : <Play size={17} />}
                <span>{playing ? 'Duraklat' : 'Oynat'}</span>
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setTime(0)}
                title="Başa dön"
              >
                <SkipBack size={16} />
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setTime((t) => clamp(t - 10, 0, timeline.totalDuration))}
                title="10 sn geri (←)"
              >
                <RotateCcw size={15} />
                <span>10</span>
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setTime((t) => clamp(t + 10, 0, timeline.totalDuration))}
                title="10 sn ileri (→)"
              >
                <span>10</span>
                <RotateCw size={15} />
              </button>
              <span className="time-readout">
                {formatTime(time)} / {formatTime(timeline.totalDuration)}
              </span>
            </div>

            <div className="controls-group">
              {/* Azure Seslendirme seçici + butonu */}
              <select
                value={voice}
                onChange={(e) => setVoice(e.target.value)}
                disabled={ttsState === 'generating'}
                aria-label="Azure ses seçimi"
                className="ctrl-btn hide-sm"
                style={{ paddingRight: 10, cursor: 'pointer' }}
              >
                {AZURE_VOICES.map((v) => (
                  <option key={v.id} value={v.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                    Azure: {v.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className={`ctrl-btn ${ttsState === 'ready' ? 'ctrl-btn-active' : ''}`}
                onClick={handleGenerateAzureVoiceover}
                disabled={ttsState === 'generating'}
                title="Tüm cümleleri Azure TTS ile seslendir ve sahne sürelerini senkronla"
                style={{
                  borderColor: ttsState === 'error' ? '#f43f5e' : undefined,
                  color: ttsState === 'error' ? '#fda4af' : undefined,
                }}
              >
                {ttsState === 'generating' ? (
                  <Loader2 size={16} className="spin" />
                ) : (
                  <AudioLines size={16} />
                )}
                <span>
                  {ttsState === 'generating'
                    ? `Ses ${ttsDone}/${NARRATION_SENTENCES.length}`
                    : ttsState === 'ready'
                    ? 'Ses Hazır'
                    : 'Azure Seslendir'}
                </span>
              </button>

              {ttsState === 'ready' && (
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => setMuted((m) => !m)}
                  title={muted ? 'Sesi aç' : 'Sesi kapat'}
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              )}

              <span className="sentence-tag hide-sm" title="Aktif cümle kimliği">
                {snapshot.sentence.id}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                title="Oynatma hızı"
              >
                {speed}×
              </button>
              <button
                type="button"
                className={`ctrl-btn ${showSubtitles ? 'ctrl-btn-active' : ''}`}
                onClick={() => setShowSubtitles((s) => !s)}
                title="Altyazı aç/kapat"
              >
                <Subtitles size={17} />
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={toggleFullscreen}
                title="Tam ekran"
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            </div>
          </div>

          {ttsError && (
            <div
              style={{
                background: 'rgba(159, 18, 57, 0.22)',
                border: '1px solid rgba(251, 113, 133, 0.45)',
                color: '#ffe4e6',
                fontSize: 12.5,
                padding: '8px 12px',
                borderRadius: 10,
              }}
            >
              <strong>Azure Seslendirme Hatası:</strong> {ttsError}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
