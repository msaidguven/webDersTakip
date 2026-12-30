import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Maximize2,
  Minimize2,
  Subtitles,
  Volume2,
  VolumeX,
  Mic,
  Loader2,
} from 'lucide-react';
import {
  SCENES,
  TOTAL_DURATION,
  getSceneAtTime,
  getSceneStartTime,
} from '../videoData';
import { formatTime } from '../math';
import { CanvasBackdrop } from './CanvasBackdrop';
import { Scene01Opening } from '../scenes/Scene01Opening';
import { Scene02TechVsTool } from '../scenes/Scene02TechVsTool';
import { Scene03SelectTool } from '../scenes/Scene03SelectTool';
import { Scene04PromptOutput } from '../scenes/Scene04PromptOutput';
import { Scene05CreativityHuman } from '../scenes/Scene05CreativityHuman';
import { Scene06EfficiencyAccuracy } from '../scenes/Scene06EfficiencyAccuracy';
import { Scene07Deepfake } from '../scenes/Scene07Deepfake';
import { Scene08EthicsResponsibility } from '../scenes/Scene08EthicsResponsibility';
import { Scene09Closing } from '../scenes/Scene09Closing';

const SPEEDS = [0.75, 1, 1.25, 1.5];

const AZURE_VOICES = [
  { id: 'tr-TR-Grant:MAI-Voice-2.1', label: 'Grant (Erkek · MAI-2.1)' },
  { id: 'tr-TR-Elif:MAI-Voice-2.1', label: 'Elif (Kadın · MAI-2.1)' },
  { id: 'tr-TR-Aydin:MAI-Voice-2.1', label: 'Aydın (Erkek · MAI-2.1)' },
  { id: 'tr-TR-Harper:MAI-Voice-2.1', label: 'Harper (Kadın · MAI-2.1)' },
  { id: 'tr-TR-AhmetNeural', label: 'Ahmet (Erkek · Neural)' },
  { id: 'tr-TR-EmelNeural', label: 'Emel (Kadın · Neural)' },
];

interface SceneAudioEntry {
  audioUrl: string;
  durationSec: number;
  voice: string;
}

function getSceneNarrationText(sceneId: string): string {
  const sc = SCENES.find((s) => s.id === sceneId);
  if (!sc) return '';
  return sc.cues.map((c) => c.text.trim()).filter(Boolean).join(' ');
}

export const VideoPlayer: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  // Azure TTS state (click-to-synthesize with local disk cache)
  const [selectedVoice, setSelectedVoice] = useState<string>('tr-TR-Grant:MAI-Voice-2.1');
  const [audioMap, setAudioMap] = useState<Record<string, SceneAudioEntry>>({});
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [synthProgress, setSynthProgress] = useState('');
  const [ttsError, setTtsError] = useState<string | null>(null);

  const playerWrapRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeAudioSceneRef = useRef<string | null>(null);
  const isScrubbingRef = useRef(false);
  const lastFrameRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  timeRef.current = time;

  // Responsive 1280x720 scaling to fit viewport cleanly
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
    return () => ro.disconnect();
  }, []);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Check local disk cache on mount / voice change (zero Azure cost)
  useEffect(() => {
    let cancelled = false;
    const probeCache = async () => {
      const rate = selectedVoice.includes(':') ? '0%' : '-2%';
      const found: Record<string, SceneAudioEntry> = {};
      for (const s of SCENES) {
        const text = getSceneNarrationText(s.id);
        if (!text) continue;
        try {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, voice: selectedVoice, rate, checkOnly: true }),
          });
          if (!res.ok) continue;
          const data = await res.json();
          if (data?.audioUrl) {
            found[s.id] = {
              audioUrl: data.audioUrl,
              durationSec: Number(data.durationSec) || s.duration,
              voice: selectedVoice,
            };
          }
        } catch {
          // Ignore network probe error
        }
      }
      if (!cancelled) {
        setAudioMap(found);
      }
    };
    probeCache();
    return () => {
      cancelled = true;
    };
  }, [selectedVoice]);

  // High-precision rAF clock
  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = Math.min(0.08, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const next = timeRef.current + dt * speed;
      if (next >= TOTAL_DURATION) {
        setTime(TOTAL_DURATION);
        setIsPlaying(false);
        return;
      }
      setTime(next);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const { scene, index: sceneIndex, elapsed, progress } = useMemo(
    () => getSceneAtTime(time),
    [time],
  );

  // Sync HTMLAudioElement with active scene, play/pause, speed, and mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = isMuted;
    audio.playbackRate = speed;

    const entry = audioMap[scene.id];
    if (!entry) {
      if (!audio.paused) audio.pause();
      activeAudioSceneRef.current = null;
      return;
    }

    if (activeAudioSceneRef.current !== `${scene.id}|${entry.audioUrl}`) {
      activeAudioSceneRef.current = `${scene.id}|${entry.audioUrl}`;
      audio.src = entry.audioUrl;
      audio.currentTime = Math.min(elapsed, Math.max(0, entry.durationSec - 0.1));
    } else if (Math.abs(audio.currentTime - elapsed) > 0.65 && elapsed < entry.durationSec) {
      audio.currentTime = elapsed;
    }

    if (isPlaying && elapsed < entry.durationSec - 0.1) {
      audio.play().catch(() => {
        // Browser autoplay guard — user can click play
      });
    } else if (!audio.paused) {
      audio.pause();
    }
  }, [scene.id, elapsed, isPlaying, isMuted, speed, audioMap]);

  // Active subtitle cue
  const activeCue = useMemo(() => {
    return scene.cues.find((c) => elapsed >= c.start && elapsed <= c.end) || null;
  }, [scene, elapsed]);

  // Smooth fade-in / fade-out between scenes
  const sceneTransitionOpacity = useMemo(() => {
    const fadeIn = Math.min(1, elapsed / 0.45);
    const fadeOut = Math.min(1, (scene.duration - elapsed) / 0.35);
    return Math.min(fadeIn, sceneIndex === SCENES.length - 1 ? 1 : fadeOut);
  }, [elapsed, scene.duration, sceneIndex]);

  const synthesizeScenes = useCallback(
    async (targets: typeof SCENES) => {
      if (isSynthesizing || targets.length === 0) return;
      setIsSynthesizing(true);
      setTtsError(null);
      const rate = selectedVoice.includes(':') ? '0%' : '-2%';

      try {
        for (let i = 0; i < targets.length; i++) {
          const target = targets[i];
          setSynthProgress(`${i + 1}/${targets.length} · ${target.title}`);
          const text = getSceneNarrationText(target.id);
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, voice: selectedVoice, rate }),
          });
          const data = await res.json();
          if (!res.ok || data?.error) {
            throw new Error(data?.error || `Sahne ${target.number} seslendirilemedi.`);
          }
          setAudioMap((prev) => ({
            ...prev,
            [target.id]: {
              audioUrl: data.audioUrl,
              durationSec: Number(data.durationSec) || target.duration,
              voice: selectedVoice,
            },
          }));
        }
        setSynthProgress('Hazır ✓');
      } catch (err) {
        setTtsError(err instanceof Error ? err.message : 'Seslendirme hatası.');
        setSynthProgress('');
      } finally {
        setIsSynthesizing(false);
      }
    },
    [isSynthesizing, selectedVoice],
  );

  const togglePlay = useCallback(() => {
    if (timeRef.current >= TOTAL_DURATION - 0.05) {
      setTime(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  }, []);

  const jumpToScene = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, idx));
    setTime(getSceneStartTime(clamped));
  }, []);

  const handleRestart = useCallback(() => {
    setTime(0);
    setIsPlaying(true);
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const i = SPEEDS.indexOf(prev);
      return SPEEDS[(i + 1) % SPEEDS.length];
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!playerWrapRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await playerWrapRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if blocked by browser
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        setTime((t) => Math.min(TOTAL_DURATION, t + 5));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        setTime((t) => Math.max(0, t - 5));
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'c') {
        setShowSubtitles((s) => !s);
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted((m) => !m);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePlay, toggleFullscreen]);

  // Scrubbing logic
  const scrubFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setTime(ratio * TOTAL_DURATION);
  }, []);

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubFromClientX(e.clientX);
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    scrubFromClientX(e.clientX);
  };

  const onTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const renderScene = () => {
    const props = { progress, elapsed, duration: scene.duration, isPlaying };
    switch (scene.id) {
      case 'scene-01':
        return <Scene01Opening {...props} />;
      case 'scene-02':
        return <Scene02TechVsTool {...props} />;
      case 'scene-03':
        return <Scene03SelectTool {...props} />;
      case 'scene-04':
        return <Scene04PromptOutput {...props} />;
      case 'scene-05':
        return <Scene05CreativityHuman {...props} />;
      case 'scene-06':
        return <Scene06EfficiencyAccuracy {...props} />;
      case 'scene-07':
        return <Scene07Deepfake {...props} />;
      case 'scene-08':
        return <Scene08EthicsResponsibility {...props} />;
      case 'scene-09':
        return <Scene09Closing {...props} />;
      default:
        return null;
    }
  };

  const globalRatio = TOTAL_DURATION > 0 ? time / TOTAL_DURATION : 0;
  const readyCount = SCENES.filter((s) => Boolean(audioMap[s.id])).length;

  return (
    <div className="player-wrap" ref={playerWrapRef}>
      <audio ref={audioRef} preload="auto" />

      <div
        className="stage-viewport"
        ref={viewportRef}
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? 'Videoyu duraklat' : 'Videoyu oynat'}
      >
        <CanvasBackdrop mood={scene.mood} elapsedGlobal={time} />

        <div
          className="stage-scaler"
          style={{
            transform: `translate(-50%, -50%) scale(${stageScale})`,
          }}
        >
          <div className="scene-layer" style={{ opacity: sceneTransitionOpacity }}>
            {renderScene()}
          </div>

          <div className="stage-hud-top">
            <div className="hud-chip">
              <span className="hud-chip-num">
                {String(scene.number).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
              </span>
              <span>{scene.title}</span>
            </div>
            <div className="hud-chip" style={{ fontSize: 12, color: '#cbd5e1' }}>
              <span>{scene.subtitle}</span>
            </div>
          </div>

          <div className="stage-vignette" />

          {showSubtitles && activeCue && (
            <div className="stage-subtitle">
              <div className="subtitle-box">{activeCue.text}</div>
            </div>
          )}
        </div>

        {!isPlaying && time === 0 && (
          <div
            className="start-overlay"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
          >
            <div className="big-play-btn" aria-label="Başlat">
              <Play size={34} fill="currentColor" style={{ marginLeft: 4 }} />
            </div>
          </div>
        )}
      </div>

      {/* Control deck */}
      <div className="controls-deck">
        <div
          className="timeline-track"
          ref={trackRef}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={onTrackPointerUp}
        >
          <div className="timeline-bg">
            <div className="timeline-fill" style={{ width: `${globalRatio * 100}%` }} />
          </div>
          {SCENES.slice(1).map((s, idx) => {
            const left = (getSceneStartTime(idx + 1) / TOTAL_DURATION) * 100;
            return <div key={s.id} className="timeline-marker" style={{ left: `${left}%` }} />;
          })}
          <div className="timeline-thumb" style={{ left: `${globalRatio * 100}%` }} />
        </div>

        <div className="controls-row">
          <div className="controls-left">
            <button type="button" className="ctrl-btn ctrl-btn-primary" onClick={togglePlay}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
              <span>{isPlaying ? 'Duraklat' : time >= TOTAL_DURATION - 0.1 ? 'Tekrar' : 'Oynat'}</span>
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => jumpToScene(sceneIndex - 1)}
              title="Önceki sahne"
              aria-label="Önceki sahne"
            >
              <SkipBack size={15} />
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => jumpToScene(sceneIndex + 1)}
              title="Sonraki sahne"
              aria-label="Sonraki sahne"
            >
              <SkipForward size={15} />
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={handleRestart}
              title="Baştan başlat"
              aria-label="Baştan başlat"
            >
              <RotateCcw size={15} />
            </button>
            <span className="time-readout">
              {formatTime(time)} / {formatTime(TOTAL_DURATION)}
            </span>
          </div>

          <div className="controls-right">
            <button
              type="button"
              className={`ctrl-btn ${!isMuted ? 'ctrl-btn-active' : ''}`}
              onClick={() => setIsMuted((m) => !m)}
              title="Sesi aç / kapat (M)"
              aria-label="Sesi aç veya kapat"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <button
              type="button"
              className={`ctrl-btn ${showSubtitles ? 'ctrl-btn-active' : ''}`}
              onClick={() => setShowSubtitles((s) => !s)}
              title="Altyazı (C)"
            >
              <Subtitles size={15} />
              <span>Altyazı</span>
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={cycleSpeed}
              title="Oynatma hızı"
            >
              {speed}x
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={toggleFullscreen}
              title="Tam ekran (F)"
              aria-label="Tam ekran"
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>

        {/* Azure Speech TTS Bar */}
        <div className="tts-bar">
          <div className="tts-left">
            <select
              className="tts-select"
              value={selectedVoice}
              onChange={(e) => {
                setSelectedVoice(e.target.value);
                setTtsError(null);
                setSynthProgress('');
              }}
              aria-label="Azure ses seçimi"
            >
              {AZURE_VOICES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="ctrl-btn ctrl-btn-tts"
              disabled={isSynthesizing}
              onClick={() => synthesizeScenes([scene])}
            >
              {isSynthesizing ? <Loader2 size={14} className="spin" /> : <Mic size={14} />}
              <span>Bu Sahneyi Seslendir</span>
            </button>

            <button
              type="button"
              className="ctrl-btn ctrl-btn-tts"
              disabled={isSynthesizing}
              onClick={() => synthesizeScenes(SCENES)}
            >
              {isSynthesizing ? <Loader2 size={14} className="spin" /> : <Mic size={14} />}
              <span>Tümünü Seslendir ({SCENES.length})</span>
            </button>
          </div>

          <div className="tts-right">
            {ttsError ? (
              <span className="tts-status tts-status-err">Hata: {ttsError}</span>
            ) : isSynthesizing ? (
              <span className="tts-status">Seslendiriliyor: {synthProgress}</span>
            ) : (
              <span className={`tts-status ${readyCount === SCENES.length ? 'tts-status-ok' : ''}`}>
                Azure Ses: {readyCount}/{SCENES.length} hazır
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Scene selector pills */}
      <div className="chapter-strip" aria-label="Sahneler">
        {SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`chapter-pill ${idx === sceneIndex ? 'active' : ''}`}
            onClick={() => jumpToScene(idx)}
          >
            <span className="chapter-pill-num">
              S{String(s.number).padStart(2, '0')}
              {audioMap[s.id] && <span className="chapter-audio-dot" title="Ses hazır" />}
            </span>
            <span className="chapter-pill-title">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="hint-line">
        Kısayollar: Boşluk (Oynat / Duraklat) · ← / → (5 sn atla) · M (Ses) · C (Altyazı) · F (Tam ekran)
      </div>
    </div>
  );
};
