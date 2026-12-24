'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import {
  AlertCircle,
  ArrowLeft,
  Captions,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ListVideo,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Mic,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { playSceneTransitionSfx } from '../sfx';
import { buildTimelineSpans, clamp01, easeOutCubic, findActiveSpan, formatTime, pickSubtitleSentence } from '../timeline';
import type {
  PreviewLessonProject,
  PreviewNarrationSegment,
  PreviewSceneProps,
  PreviewWordTiming,
  SceneTransitionType,
} from '../types';

interface VideoPreviewPlayerProps {
  project: PreviewLessonProject;
  sceneComponents: Record<string, React.ComponentType<PreviewSceneProps>>;
  defaultShowSubtitles?: boolean;
  hideStageCounter?: boolean;
  studentMode?: boolean;
  inlineMode?: boolean;
  autoPlay?: boolean;
  defaultVoice?: string;
  defaultTtsRate?: string;
  enableTransitionSfx?: boolean;
  aspectRatio?: '16:9' | '9:16';
  onClose?: () => void;
}

interface SceneAudioEntry {
  url: string;
  durationSec: number;
  fromCache: boolean;
  voice: string;
  wordTimings?: PreviewWordTiming[];
}

const R2_TTS_PREFIX = 'video-preview-tts';
const R2_PUBLIC_BASE_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

interface R2PreviewTtsResult {
  audioUrl: string;
  durationSec: number;
  wordTimings: PreviewWordTiming[];
}

async function computePreviewTtsHash(params: {
  voice: string;
  rate: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<string> {
  const validSegments = Array.isArray(params.segments)
    ? params.segments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
    : [];
  const normalizedSegments = validSegments.map((s) => ({
    text: s.text.trim(),
    pauseAfterSec: Number(s.pauseAfterSec || 0),
  }));
  const payload = JSON.stringify({
    v: 1,
    voice: params.voice,
    rate: params.rate,
    text: normalizedSegments.length > 0 ? '' : params.text.trim(),
    segments: normalizedSegments,
  });
  const encoded = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 24);
}

/**
 * Checks Cloudflare R2 directly for cached preview TTS metadata + MP3 so
 * repeat video views consume 0.0 Cloud Run CPU. Returns null on cache miss.
 */
async function tryLoadPreviewTtsFromR2(params: {
  voice: string;
  rate: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<R2PreviewTtsResult | null> {
  if (!R2_PUBLIC_BASE_URL || typeof crypto === 'undefined' || !crypto.subtle) {
    return null;
  }
  try {
    const hash = await computePreviewTtsHash(params);
    const metaUrl = `${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`;
    const res = await fetch(metaUrl, { method: 'GET', cache: 'force-cache' });
    if (!res.ok) return null;
    const meta = (await res.json()) as {
      durationSec?: unknown;
      wordTimings?: unknown;
    };
    if (typeof meta.durationSec !== 'number' || meta.durationSec <= 0) {
      return null;
    }
    return {
      audioUrl: `${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.mp3`,
      durationSec: meta.durationSec,
      wordTimings: Array.isArray(meta.wordTimings)
        ? (meta.wordTimings as PreviewWordTiming[])
        : [],
    };
  } catch {
    return null;
  }
}

function getTransitionStyle(transition: SceneTransitionType, sceneTime: number): React.CSSProperties {
  const t = easeOutCubic(clamp01(sceneTime / 0.35));
  if (t >= 1) return {};
  switch (transition) {
    case 'slide-left':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translateX(${(1 - t) * 40}px)`,
      };
    case 'zoom-through':
      return {
        opacity: 0.2 + 0.8 * t,
        transform: `scale(${0.95 + 0.05 * t})`,
      };
    case 'wipe-up':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translateY(${(1 - t) * 28}px)`,
      };
    case 'fade':
    case 'crossfade':
    default:
      return {
        opacity: 0.2 + 0.8 * t,
      };
  }
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2] as const;

const VOICE_SAMPLE_TEXT =
  'Merhaba! Bugün yapay zekâ araçlarını tanıyacağız. İyi bir prompt yazdığımızda sonuçlar nasıl değişir, deepfake içerikleri nasıl fark edilir? Hazırsan başlayalım!';

export function VideoPreviewPlayer({
  project,
  sceneComponents,
  defaultShowSubtitles = false,
  hideStageCounter = false,
  studentMode = false,
  inlineMode = false,
  autoPlay = false,
  defaultVoice,
  defaultTtsRate = '-12%',
  enableTransitionSfx,
  aspectRatio = '16:9',
  onClose,
}: VideoPreviewPlayerProps) {
  const isVertical = aspectRatio === '9:16';
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(enableTransitionSfx ?? isVertical);
  const [audioMap, setAudioMap] = useState<Record<string, SceneAudioEntry>>({});
  const [audioLoadingIds, setAudioLoadingIds] = useState<Record<string, boolean>>({});
  const [audioErrors, setAudioErrors] = useState<Record<string, string>>({});
  const [selectedVoice, setSelectedVoice] = useState<string>(defaultVoice ?? 'tr-TR-Grant:MAI-Voice-2.1');
  const [isBatchGenerating, setIsBatchGenerating] = useState(false);
  const [isTestingVoice, setIsTestingVoice] = useState(false);
  const [voiceTestError, setVoiceTestError] = useState<string | null>(null);
  const voiceSampleCacheRef = useRef<Record<string, string>>({});
  const voiceSampleAudioRef = useRef<HTMLAudioElement | null>(null);

  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');

  // Use real synthesized audio durations whenever available so narration is never cut off
  // and no dead silence stalls the transition between scenes.
  const effectiveAllScenes = useMemo(
    () =>
      project.scenes.map((scene) => {
        const audio = audioMap[scene.id];
        if (!audio) return scene;
        return {
          ...scene,
          durationSec: Number((audio.durationSec + 0.35).toFixed(2)),
        };
      }),
    [project.scenes, audioMap]
  );

  const resolvedChapters = useMemo(() => {
    const raw = project.chapters;
    if (!raw || raw.length === 0) return [];
    const byId = new Map(effectiveAllScenes.map((sc) => [sc.id, sc]));
    return raw
      .map((ch) => {
        const scenes = ch.sceneIds
          .map((id) => byId.get(id))
          .filter((sc): sc is NonNullable<typeof sc> => Boolean(sc));
        const durationSec = scenes.reduce((sum, sc) => sum + sc.durationSec, 0);
        return {
          ...ch,
          scenes,
          durationSec,
        };
      })
      .filter((ch) => ch.scenes.length > 0);
  }, [project.chapters, effectiveAllScenes]);

  const activeChapter = useMemo(
    () =>
      selectedChapterId === 'all'
        ? null
        : resolvedChapters.find((ch) => ch.id === selectedChapterId) ?? null,
    [resolvedChapters, selectedChapterId]
  );

  const effectiveScenes = useMemo(
    () => (activeChapter ? activeChapter.scenes : effectiveAllScenes),
    [activeChapter, effectiveAllScenes]
  );

  const allDurationSec = useMemo(
    () => effectiveAllScenes.reduce((sum, sc) => sum + sc.durationSec, 0),
    [effectiveAllScenes]
  );

  const { spans, totalDurationSec } = useMemo(
    () => buildTimelineSpans(effectiveScenes),
    [effectiveScenes]
  );

  const totalAudioSec = useMemo(
    () => Object.values(audioMap).reduce((sum, a) => sum + a.durationSec, 0),
    [audioMap]
  );

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(Boolean(autoPlay));
  const [playbackRate, setPlaybackRate] = useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [showSubtitles, setShowSubtitles] = useState(defaultShowSubtitles);
  const [showInlineScenes, setShowInlineScenes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const [isLandscapeRotated, setIsLandscapeRotated] = useState(false);
  const orientationLockedRef = useRef(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nextAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeSceneTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const audioMapRef = useRef(audioMap);
  const autoRequestedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    audioMapRef.current = audioMap;
  }, [audioMap]);

  // Revoke object URLs on unmount to avoid memory leaks
  useEffect(() => {
    return () => {
      Object.values(audioMapRef.current).forEach((entry) => {
        if (entry.url.startsWith('blob:')) URL.revokeObjectURL(entry.url);
      });
      Object.values(voiceSampleCacheRef.current).forEach((url) => {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
      });
      if (voiceSampleAudioRef.current) {
        voiceSampleAudioRef.current.pause();
        voiceSampleAudioRef.current = null;
      }
    };
  }, []);

  const handleTestVoice = useCallback(async () => {
    setVoiceTestError(null);
    if (voiceSampleAudioRef.current) {
      voiceSampleAudioRef.current.pause();
    }
    const playUrl = (url: string) => {
      const el = new Audio(url);
      el.volume = isMuted ? 0 : volume;
      voiceSampleAudioRef.current = el;
      void el.play().catch((err) => {
        setVoiceTestError(err instanceof Error ? err.message : 'Ses oynatılamadı.');
      });
    };

    const cached = voiceSampleCacheRef.current[selectedVoice];
    if (cached) {
      playUrl(cached);
      return;
    }

    setIsTestingVoice(true);
    try {
      const sampleRate = selectedVoice.includes(':') ? '0%' : '-2%';
      const r2Hit = await tryLoadPreviewTtsFromR2({
        voice: selectedVoice,
        rate: sampleRate,
        text: VOICE_SAMPLE_TEXT,
      });
      if (r2Hit) {
        voiceSampleCacheRef.current[selectedVoice] = r2Hit.audioUrl;
        playUrl(r2Hit.audioUrl);
        return;
      }

      const res = await fetch('/api/video-preview/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneId: `voice-sample-${selectedVoice.replace(/[^a-zA-Z0-9_-]/g, '_')}`,
          text: VOICE_SAMPLE_TEXT,
          voice: selectedVoice,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        mimeType?: string;
        audioUrl?: string;
        audioBase64?: string;
      };
      if (!res.ok || !data.ok || (!data.audioUrl && !data.audioBase64)) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      let url = data.audioUrl;
      if (!url && data.audioBase64) {
        const binary = atob(data.audioBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || 'audio/mpeg' });
        url = URL.createObjectURL(blob);
      }
      if (!url) {
        throw new Error('Ses URL veya verisi alınamadı.');
      }
      voiceSampleCacheRef.current[selectedVoice] = url;
      playUrl(url);
    } catch (err) {
      setVoiceTestError(err instanceof Error ? err.message : 'Örnek ses üretilemedi.');
    } finally {
      setIsTestingVoice(false);
    }
  }, [selectedVoice, isMuted, volume]);

  const active = useMemo(
    () => findActiveSpan(spans, currentTime),
    [spans, currentTime]
  );

  const activeAudio = audioMap[active.span.scene.id];
  const prevSceneIdRef = useRef<string | null>(null);

  useEffect(() => {
    const currentSceneId = active.span.scene.id;
    const prevSceneId = prevSceneIdRef.current;
    prevSceneIdRef.current = currentSceneId;
    if (prevSceneId && prevSceneId !== currentSceneId && isPlaying && sfxEnabled && !isMuted && volume > 0) {
      playSceneTransitionSfx(active.span.scene.transition, volume);
    }
  }, [active.span.scene.id, active.span.scene.transition, isPlaying, sfxEnabled, isMuted, volume]);
  const nextSceneSpan = spans[active.span.index + 1];
  const nextAudio = nextSceneSpan ? audioMap[nextSceneSpan.scene.id] : undefined;
  useEffect(() => {
    activeSceneTimeRef.current = active.sceneTime;
  }, [active.sceneTime]);
  const subtitleProgress = useMemo(() => {
    if (activeAudio && activeAudio.durationSec > 0) {
      return Math.min(1, active.sceneTime / activeAudio.durationSec);
    }
    return active.progress;
  }, [activeAudio, active.sceneTime, active.progress]);
  const currentSubtitle = useMemo(
    () => pickSubtitleSentence(active.span.scene.narrationScript, subtitleProgress),
    [active.span.scene.narrationScript, subtitleProgress]
  );

  // Sync HTMLAudioElement volume/mute/playbackRate
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
    audio.playbackRate = playbackRate;
  }, [volume, isMuted, playbackRate]);

  // Preload next scene's audio so scene transitions do not stall on MP3 decoding
  useEffect(() => {
    const nextEl = nextAudioRef.current;
    if (!nextEl) return;
    if (!nextAudio) {
      if (nextEl.getAttribute('src')) {
        nextEl.removeAttribute('src');
        nextEl.load();
      }
      return;
    }
    if (nextEl.getAttribute('src') !== nextAudio.url) {
      nextEl.setAttribute('src', nextAudio.url);
      nextEl.load();
    }
  }, [nextAudio]);

  // Load and sync active scene audio element (only re-runs on scene/play/audio change, not 60fps)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!activeAudio) {
      audio.pause();
      if (audio.getAttribute('src')) {
        audio.removeAttribute('src');
        audio.load();
      }
      return;
    }

    const targetTime = Math.min(activeSceneTimeRef.current, Math.max(0, activeAudio.durationSec - 0.05));
    const srcChanged = audio.getAttribute('src') !== activeAudio.url;
    if (srcChanged) {
      audio.setAttribute('src', activeAudio.url);
      const applyStartTime = () => {
        if (targetTime > 0.08) {
          try {
            audio.currentTime = targetTime;
          } catch {
            // ignore seek before ready
          }
        }
      };
      if (audio.readyState >= 1) {
        applyStartTime();
      } else {
        audio.addEventListener('loadedmetadata', applyStartTime, { once: true });
      }
    }

    if (isPlaying && activeSceneTimeRef.current < activeAudio.durationSec) {
      audio.play().catch(() => {
        // Browser autoplay policy may block until user interacts
      });
    } else {
      audio.pause();
    }
  }, [activeAudio, isPlaying]);

  // Keep audio in sync on large seeks/drifts without calling play() 60 times/sec
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeAudio) return;
    if (audio.getAttribute('src') !== activeAudio.url) return;
    if (audio.readyState < 1) return;

    const drift = Math.abs(audio.currentTime - active.sceneTime);
    if (drift > 0.65 && active.sceneTime < activeAudio.durationSec) {
      try {
        audio.currentTime = Math.min(active.sceneTime, activeAudio.durationSec);
      } catch {
        // ignore
      }
    }
    if (active.sceneTime >= activeAudio.durationSec && !audio.paused) {
      audio.pause();
    }
  }, [activeAudio, active.sceneTime]);

  // Smooth deterministic rAF loop
  useEffect(() => {
    if (!isPlaying) {
      lastFrameTsRef.current = null;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = (now: number) => {
      if (lastFrameTsRef.current === null) {
        lastFrameTsRef.current = now;
      }
      const deltaSec = ((now - lastFrameTsRef.current) / 1000) * playbackRate;
      lastFrameTsRef.current = now;

      setCurrentTime((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDurationSec) {
          setIsPlaying(false);
          return totalDurationSec;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, playbackRate, totalDurationSec]);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(totalDurationSec, sec));
      setCurrentTime(clamped);
    },
    [totalDurationSec]
  );

  const togglePlay = useCallback(() => {
    if (currentTime >= totalDurationSec) {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  }, [currentTime, totalDurationSec]);

  const jumpToScene = useCallback(
    (index: number) => {
      const safeIndex = Math.max(0, Math.min(spans.length - 1, index));
      seekTo(spans[safeIndex].startSec);
    },
    [spans, seekTo]
  );

  const selectChapter = useCallback((chapterId: string) => {
    setSelectedChapterId(chapterId);
    setCurrentTime(0);
    lastFrameTsRef.current = null;
  }, []);

  const synthesizeScene = useCallback(
    async (sceneId: string, text: string, segments?: PreviewNarrationSegment[]) => {
      setAudioLoadingIds((prev) => ({ ...prev, [sceneId]: true }));
      setAudioErrors((prev) => {
        const next = { ...prev };
        delete next[sceneId];
        return next;
      });

      try {
        const ttsRate = defaultTtsRate;
        const r2Hit = await tryLoadPreviewTtsFromR2({
          voice: selectedVoice,
          rate: ttsRate,
          text,
          segments,
        });
        if (r2Hit) {
          setAudioMap((prev) => {
            if (prev[sceneId]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[sceneId].url);
            return {
              ...prev,
              [sceneId]: {
                url: r2Hit.audioUrl,
                durationSec: r2Hit.durationSec,
                fromCache: true,
                voice: selectedVoice,
                wordTimings: r2Hit.wordTimings,
              },
            };
          });
          return;
        }

        const res = await fetch('/api/video-preview/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sceneId,
            text,
            segments,
            voice: selectedVoice,
            rate: ttsRate,
          }),
        });
        const data = (await res.json()) as {
          ok: boolean;
          audioUrl?: string;
          audioBase64?: string;
          mimeType?: string;
          durationSec?: number;
          fromCache?: boolean;
          wordTimings?: PreviewWordTiming[];
          error?: string;
        };

        if (!res.ok || !data.ok || (!data.audioUrl && !data.audioBase64)) {
          throw new Error(data.error || 'Seslendirme üretilemedi.');
        }

        let url = data.audioUrl;
        if (!url && data.audioBase64) {
          const binary = atob(data.audioBase64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          const blob = new Blob([bytes], { type: data.mimeType || 'audio/mpeg' });
          url = URL.createObjectURL(blob);
        }
        if (!url) {
          throw new Error('Ses URL veya verisi alınamadı.');
        }

        const resolvedUrl = url;
        setAudioMap((prev) => {
          if (prev[sceneId]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[sceneId].url);
          return {
            ...prev,
            [sceneId]: {
              url: resolvedUrl,
              durationSec: data.durationSec || 10,
              fromCache: Boolean(data.fromCache),
              voice: selectedVoice,
              wordTimings: Array.isArray(data.wordTimings) ? data.wordTimings : undefined,
            },
          };
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Seslendirme hatası.';
        setAudioErrors((prev) => ({ ...prev, [sceneId]: message }));
      } finally {
        setAudioLoadingIds((prev) => ({ ...prev, [sceneId]: false }));
      }
    },
    [defaultTtsRate, selectedVoice]
  );

  const synthesizeAllScenes = useCallback(async () => {
    setIsBatchGenerating(true);
    for (const scene of project.scenes) {
      if (audioMapRef.current[scene.id]?.voice === selectedVoice) continue;
      await synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments);
    }
    setIsBatchGenerating(false);
  }, [project.scenes, selectedVoice, synthesizeScene]);

  // In studentMode, automatically load active scene narration + prefetch next scene
  useEffect(() => {
    if (!studentMode) return;
    const currentScene = active.span.scene;
    const nextScene = spans[active.span.index + 1]?.scene;
    const targets = [currentScene, nextScene].filter(
      (s): s is NonNullable<typeof s> => Boolean(s)
    );

    for (const scene of targets) {
      const key = `${selectedVoice}::${scene.id}`;
      if (autoRequestedRef.current.has(key)) continue;
      if (audioMapRef.current[scene.id]?.voice === selectedVoice) continue;
      autoRequestedRef.current.add(key);
      void synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments);
    }
  }, [studentMode, active.span.index, active.span.scene, spans, selectedVoice, synthesizeScene]);

  const checkMobilePortrait = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const isPortrait = window.innerHeight > window.innerWidth;
    const isTouchOrSmall =
      window.matchMedia?.('(pointer: coarse)').matches ||
      Math.min(window.innerWidth, window.innerHeight) <= 900;
    return isPortrait && isTouchOrSmall;
  }, []);

  const unlockOrientation = useCallback(() => {
    if (!orientationLockedRef.current) return;
    orientationLockedRef.current = false;
    try {
      const orientation = screen.orientation as ScreenOrientation & {
        unlock?: () => void;
      };
      orientation?.unlock?.();
    } catch {
      // ignore
    }
  }, []);

  const exitPseudoFullscreen = useCallback(() => {
    setIsPseudoFullscreen(false);
    setIsLandscapeRotated(false);
    setIsFullscreen(false);
    unlockOrientation();
  }, [unlockOrientation]);

  const toggleFullscreen = useCallback(async () => {
    const el = stageContainerRef.current as
      | (HTMLDivElement & { webkitRequestFullscreen?: () => Promise<void> | void })
      | null;
    if (!el) return;

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const fsElement = doc.fullscreenElement || doc.webkitFullscreenElement;

    if (fsElement || isPseudoFullscreen) {
      try {
        if (fsElement) {
          if (doc.exitFullscreen) {
            await doc.exitFullscreen();
          } else if (doc.webkitExitFullscreen) {
            await doc.webkitExitFullscreen();
          }
        }
      } catch {
        // ignore
      } finally {
        exitPseudoFullscreen();
      }
      return;
    }

    let enteredNativeFs = false;
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
        enteredNativeFs = true;
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
        enteredNativeFs = true;
      }
    } catch {
      enteredNativeFs = false;
    }

    let lockedLandscape = false;
    if (enteredNativeFs) {
      try {
        const orientation = screen.orientation as ScreenOrientation & {
          lock?: (type: 'landscape' | 'portrait' | 'any' | 'natural') => Promise<void>;
        };
        if (typeof orientation?.lock === 'function') {
          await orientation.lock('landscape');
          lockedLandscape = true;
          orientationLockedRef.current = true;
        }
      } catch {
        lockedLandscape = false;
      }
    }

    if (enteredNativeFs) {
      setIsFullscreen(true);
      setIsPseudoFullscreen(false);
      setIsLandscapeRotated(!lockedLandscape && checkMobilePortrait());
    } else {
      // Fallback for iOS Safari / browsers without Element Fullscreen API
      setIsPseudoFullscreen(true);
      setIsFullscreen(true);
      setIsLandscapeRotated(checkMobilePortrait());
    }
  }, [checkMobilePortrait, exitPseudoFullscreen, isPseudoFullscreen]);

  useEffect(() => {
    const onFsChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      const fs = (doc.fullscreenElement || doc.webkitFullscreenElement) === stageContainerRef.current;
      if (fs) {
        setIsFullscreen(true);
        setIsPseudoFullscreen(false);
        if (!orientationLockedRef.current) {
          setIsLandscapeRotated(checkMobilePortrait());
        }
      } else {
        setIsFullscreen(false);
        setIsPseudoFullscreen(false);
        setIsLandscapeRotated(false);
        unlockOrientation();
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, [checkMobilePortrait, unlockOrientation]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onResizeOrRotate = () => {
      if (orientationLockedRef.current) {
        setIsLandscapeRotated(false);
        return;
      }
      setIsLandscapeRotated(checkMobilePortrait());
    };
    window.addEventListener('resize', onResizeOrRotate);
    window.addEventListener('orientationchange', onResizeOrRotate);
    return () => {
      window.removeEventListener('resize', onResizeOrRotate);
      window.removeEventListener('orientationchange', onResizeOrRotate);
    };
  }, [isFullscreen, checkMobilePortrait]);

  useEffect(() => {
    if (!isPseudoFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isPseudoFullscreen]);

  useEffect(() => {
    return () => {
      unlockOrientation();
    };
  }, [unlockOrientation]);

  const handlePlayerKeyDown = useCallback(
    (e: KeyboardEvent | React.KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        seekTo(currentTime + 5);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        seekTo(currentTime - 5);
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        jumpToScene(active.span.index + 1);
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        jumpToScene(active.span.index - 1);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (isPseudoFullscreen) {
          e.preventDefault();
          exitPseudoFullscreen();
        } else if (onClose && !document.fullscreenElement) {
          onClose();
        }
      }
    },
    [active.span.index, currentTime, exitPseudoFullscreen, isPseudoFullscreen, jumpToScene, onClose, seekTo, toggleFullscreen, togglePlay]
  );

  useEffect(() => {
    if (inlineMode && !isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => handlePlayerKeyDown(e);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inlineMode, isFullscreen, handlePlayerKeyDown]);

  const ActiveSceneComponent = sceneComponents[active.span.scene.id];
  const progressPercent = totalDurationSec > 0 ? (currentTime / totalDurationSec) * 100 : 0;
  const voicedCount = Object.keys(audioMap).length;
  const activeIsLoading = Boolean(audioLoadingIds[active.span.scene.id]);
  const activeError = audioErrors[active.span.scene.id];

  const sceneListItems = spans.map((sp) => {
    const isActive = sp.index === active.span.index;
    const ThumbComponent = sceneComponents[sp.scene.id];
    const hasAudio = Boolean(audioMap[sp.scene.id]);
    const isLoading = Boolean(audioLoadingIds[sp.scene.id]);

    return (
      <button
        key={sp.scene.id}
        type="button"
        onClick={() => jumpToScene(sp.index)}
        className={`flex items-center gap-3 rounded-xl border p-2 text-left transition ${
          isActive
            ? 'border-sky-500/70 bg-sky-500/10'
            : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900'
        }`}
      >
        <div
          className={`relative shrink-0 overflow-hidden rounded-lg border border-white/10 ${
            isVertical ? 'aspect-[9/16] w-12' : 'aspect-video w-24'
          }`}
          style={{ background: sp.scene.backgroundGradient }}
        >
          {ThumbComponent && (
            <ThumbComponent
              progress={0.65}
              sceneTime={sp.scene.durationSec * 0.65}
              durationSec={sp.scene.durationSec}
              isPlaying={false}
              thumbnail
            />
          )}
          <span className="absolute bottom-1 right-1 rounded bg-slate-950/85 px-1 text-[9px] font-bold text-slate-200">
            {formatTime(sp.scene.durationSec)}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {sp.scene.order === 0 ? 'Giriş' : `Sahne ${sp.scene.order}`}
            </span>
            {isLoading && <Loader2 className="h-3 w-3 animate-spin text-sky-400" />}
            {!isLoading && hasAudio && <CheckCircle2 className="h-3 w-3 text-emerald-400" />}
          </div>
          <div className="truncate text-xs font-bold text-white">{sp.scene.title}</div>
          <div className="truncate text-[11px] text-slate-400">
            {formatTime(sp.startSec)} – {formatTime(sp.endSec)}
          </div>
        </div>
      </button>
    );
  });

  return (
    <div
      className={
        inlineMode
          ? 'text-slate-100 outline-none'
          : 'min-h-screen bg-[#020617] text-slate-100'
      }
      tabIndex={inlineMode ? 0 : undefined}
      onKeyDown={inlineMode && !isFullscreen ? handlePlayerKeyDown : undefined}
    >
      <audio ref={audioRef} preload="auto" />
      <audio ref={nextAudioRef} preload="auto" muted className="hidden" aria-hidden="true" />

      {/* Top header */}
      {!inlineMode && (
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Konuya Dön
              </button>
            ) : (
              <Link
                href={project.sourceRoute}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Konu Sayfası
              </Link>
            )}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                {project.gradeLabel} • {project.subjectLabel} • {studentMode ? 'Video Ders' : 'Azure TTS Destekli Önizleme'}
              </div>
              <h1 className="text-base font-bold text-white sm:text-lg">{project.topicTitle}</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {!studentMode && (
              <>
                <select
                  value={selectedVoice}
                  onChange={(e) => {
                    setSelectedVoice(e.target.value);
                    setVoiceTestError(null);
                  }}
                  aria-label="Azure ses seçimi"
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200"
                >
                  <optgroup label="Yeni Nesil Türkçe HD (MAI-Voice-2.1)">
                    <option value="tr-TR-Elif:MAI-Voice-2.1">Elif HD (Kadın · Doğal TR)</option>
                    <option value="tr-TR-Aydin:MAI-Voice-2.1">Aydın HD (Erkek · Doğal TR)</option>
                    <option value="tr-TR-Grant:MAI-Voice-2.1">Grant HD (Erkek · Eğitsel TR)</option>
                    <option value="tr-TR-Harper:MAI-Voice-2.1">Harper HD (Kadın · Anlatıcı TR)</option>
                  </optgroup>
                </select>
                <button
                  type="button"
                  onClick={handleTestVoice}
                  disabled={isTestingVoice}
                  title={VOICE_SAMPLE_TEXT}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/50 bg-sky-500/15 px-2.5 py-1.5 font-semibold text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-60"
                >
                  {isTestingVoice ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Volume2 className="h-3.5 w-3.5" />}
                  {isTestingVoice ? 'Üretiliyor...' : 'Sesi Dene'}
                </button>
                <button
                  type="button"
                  onClick={synthesizeAllScenes}
                  disabled={isBatchGenerating}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
                >
                  {isBatchGenerating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Mic className="h-3.5 w-3.5" />}
                  {isBatchGenerating ? 'Seslendiriliyor...' : `Tümünü Seslendir (${voicedCount}/${spans.length})`}
                </button>
              </>
            )}
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-semibold text-sky-300">
              {spans.length} Sahne • {formatTime(totalDurationSec)}
            </span>
          </div>
        </div>
      </header>
      )}

      <main
        className={
          inlineMode
            ? 'flex flex-col gap-2.5'
            : 'mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-4 py-5 sm:px-6 xl:grid-cols-[minmax(0,1fr)_360px]'
        }
      >
        {/* Left: Player Stage + Controls */}
        <section className="flex flex-col gap-3">
          {resolvedChapters.length > 0 && (
            <div
              role="tablist"
              aria-label="Video bölümleri"
              className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-800/80 bg-slate-950/80 p-1.5 [scrollbar-width:thin]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedChapterId === 'all'}
                onClick={() => selectChapter('all')}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  selectedChapterId === 'all'
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span>Tümü</span>
                <span
                  className={`rounded px-1 text-[10px] font-bold tabular-nums ${
                    selectedChapterId === 'all'
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {formatTime(allDurationSec)}
                </span>
              </button>
              {resolvedChapters.map((ch, idx) => {
                const isSelected = selectedChapterId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    title={ch.subtitle ?? ch.title}
                    onClick={() => selectChapter(ch.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-sky-500 text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <span className="max-w-[190px] truncate">
                      {idx + 1}. {ch.title}
                    </span>
                    <span
                      className={`rounded px-1 text-[10px] font-bold tabular-nums ${
                        isSelected
                          ? 'bg-slate-950/20 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {formatTime(ch.durationSec)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          {!studentMode && voiceTestError && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              Ses testi hatası ({selectedVoice}): {voiceTestError}
            </div>
          )}
          {!studentMode && activeError && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs text-rose-200">
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Azure TTS hatası: {activeError}
              </span>
              <button
                type="button"
                onClick={() =>
                  synthesizeScene(
                    active.span.scene.id,
                    active.span.scene.narrationScript,
                    active.span.scene.narrationSegments
                  )
                }
                className="rounded-md border border-rose-400/50 px-2 py-1 font-bold hover:bg-rose-500/20"
              >
                Tekrar Dene
              </button>
            </div>
          )}

          <div
            ref={stageContainerRef}
            className={`relative flex flex-col overflow-hidden shadow-2xl ${
              isFullscreen
                ? isLandscapeRotated
                  ? 'fixed left-1/2 top-1/2 z-[9999] rounded-none border-0 bg-black'
                  : isPseudoFullscreen
                    ? 'fixed inset-0 z-[9999] h-full w-full rounded-none border-0 bg-black'
                    : 'h-full w-full rounded-none border-0 bg-black'
                : 'w-full rounded-2xl border border-slate-800 bg-slate-950'
            }`}
            style={
              isFullscreen && isLandscapeRotated
                ? {
                    width: '100dvh',
                    height: '100dvw',
                    transform: 'translate(-50%, -50%) rotate(90deg)',
                    transformOrigin: 'center center',
                  }
                : undefined
            }
          >
            {/* 16:9 or 9:16 Stage */}
            <div
              ref={stageWrapperRef}
              className={
                isFullscreen
                  ? 'flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden bg-black'
                  : isVertical
                    ? 'flex w-full items-center justify-center bg-slate-950/90 py-4'
                    : 'w-full'
              }
              style={isFullscreen ? { containerType: 'size' } : undefined}
            >
              <div
                onClick={togglePlay}
                className={`relative cursor-pointer overflow-hidden transition-[background] duration-700 ${
                  isVertical
                    ? isFullscreen
                      ? 'aspect-[9/16] rounded-none'
                      : 'aspect-[9/16] w-full max-w-[360px] rounded-[28px] border border-white/15 shadow-2xl sm:max-w-[380px]'
                    : isFullscreen
                      ? 'aspect-video'
                      : 'aspect-video w-full'
                }`}
                style={{
                  background: active.span.scene.backgroundGradient,
                  ...(isFullscreen
                    ? isVertical
                      ? {
                          width: 'min(100cqw, calc(100cqh * 9 / 16))',
                          height: 'min(100cqh, calc(100cqw * 16 / 9))',
                        }
                      : {
                          width: 'min(100cqw, calc(100cqh * 16 / 9))',
                          height: 'min(100cqh, calc(100cqw * 9 / 16))',
                        }
                    : undefined),
                }}
              >
              {/* Top overlay badge */}
              <div
                className={`pointer-events-none absolute left-3 right-3 top-2.5 z-10 flex items-center gap-2 ${
                  inlineMode ? 'justify-end' : 'justify-between'
                }`}
              >
                {!inlineMode && (
                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active.span.scene.accentColor }}
                    />
                    <span>{active.span.scene.badgeLabel}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  {studentMode && activeIsLoading && !activeAudio && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold text-sky-300 backdrop-blur-md">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Ses hazırlanıyor...
                    </span>
                  )}
                  {!studentMode && activeAudio && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/80 px-2.5 py-1 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
                      <CheckCircle2 className="h-3 w-3" />
                      Ses Senkron ({formatTime(activeAudio.durationSec)})
                    </span>
                  )}
                  {!hideStageCounter && (
                    <div className="hidden rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 text-[10px] font-semibold text-slate-200 backdrop-blur-md sm:block">
                      {active.span.index + 1} / {spans.length}
                    </div>
                  )}
                </div>
              </div>

              {/* Active bespoke animated SVG scene */}
              <div
                className="h-full w-full will-change-transform"
                style={getTransitionStyle(active.span.scene.transition, active.sceneTime)}
              >
                {ActiveSceneComponent ? (
                  <ActiveSceneComponent
                    progress={active.progress}
                    sceneTime={active.sceneTime}
                    durationSec={active.span.scene.durationSec}
                    isPlaying={isPlaying}
                    wordTimings={activeAudio?.wordTimings}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    Sahne bileşeni bulunamadı: {active.span.scene.id}
                  </div>
                )}
              </div>

              {/* Optional Sentence-by-Sentence Subtitle bar (max 2 lines) */}
              {showSubtitles && currentSubtitle && (
                <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex justify-center">
                  <p className="line-clamp-2 max-w-3xl rounded-xl border border-white/10 bg-slate-950/85 px-4 py-2 text-center text-xs leading-snug text-slate-100 shadow-lg backdrop-blur-md sm:text-sm">
                    {currentSubtitle}
                  </p>
                </div>
              )}

              {/* Subtle Paused Indicator */}
              {!isPlaying && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-slate-950/20">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white shadow-2xl backdrop-blur">
                    <Play className="ml-1 h-7 w-7 fill-white" />
                  </div>
                </div>
              )}
            </div>
            </div>

            {/* Player Controls — hem normal hem tam ekranda sahnenin altında ayrı bölüm, videoyu kapatmaz */}
            <div
              className={`shrink-0 border-t border-slate-800/90 bg-slate-950 ${
                isFullscreen
                  ? 'px-3 py-1.5 sm:px-4 sm:py-2.5'
                  : inlineMode
                    ? 'px-2.5 py-2.5 sm:px-3'
                    : 'px-4 py-2.5'
              }`}
            >
              {/* Timeline Scrubber with Scene Markers */}
              <div className="group relative mb-2.5 flex items-center">
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: active.span.scene.accentColor,
                    }}
                  />
                  {spans.slice(1).map((sp) => (
                    <div
                      key={sp.scene.id}
                      className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-slate-950/90"
                      style={{ left: `${(sp.startSec / totalDurationSec) * 100}%` }}
                    />
                  ))}
                </div>
                <div
                  className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow transition-transform group-hover:scale-125"
                  style={{
                    left: `${progressPercent}%`,
                    backgroundColor: active.span.scene.accentColor,
                  }}
                />
                <input
                  type="range"
                  min={0}
                  max={totalDurationSec}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  aria-label="Video zaman çizelgesi"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>

              {/* Control buttons row */}
              <div className={`flex items-center justify-between gap-1.5 ${isFullscreen ? 'flex-nowrap overflow-x-auto sm:flex-wrap sm:gap-2' : inlineMode ? 'flex-nowrap overflow-x-auto' : 'flex-wrap gap-2'}`}>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className={`inline-flex items-center justify-center rounded-lg bg-sky-500 text-slate-950 transition hover:bg-sky-400 ${inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'}`}
                    title={isPlaying ? 'Durdur (Space)' : 'Oynat (Space)'}
                  >
                    {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToScene(active.span.index - 1)}
                    disabled={active.span.index === 0}
                    className={`inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 disabled:opacity-40 ${inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'}`}
                    title="Önceki sahne"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime - 5)}
                    className={`items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'hidden h-8 w-8 sm:inline-flex' : 'inline-flex h-9 w-9'}`}
                    title="5 sn geri"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime + 5)}
                    className={`items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'hidden h-8 w-8 sm:inline-flex' : 'inline-flex h-9 w-9'}`}
                    title="5 sn ileri"
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToScene(active.span.index + 1)}
                    disabled={active.span.index === spans.length - 1}
                    className={`inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 disabled:opacity-40 ${inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'}`}
                    title="Sonraki sahne"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>

                  {/* Volume control */}
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className={`inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'}`}
                    title={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                  >
                    {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  {(!inlineMode || isFullscreen) && (
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setVolume(val);
                        if (val > 0 && isMuted) setIsMuted(false);
                      }}
                      aria-label="Ses seviyesi"
                      className="hidden h-1.5 w-16 cursor-pointer accent-sky-400 sm:block"
                    />
                  )}

                  <span className="ml-1 whitespace-nowrap font-mono text-[11px] tabular-nums text-slate-300 sm:text-xs">
                    {formatTime(currentTime)} <span className="text-slate-600">/</span> {formatTime(totalDurationSec)}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {/* Synthesize current scene button */}
                  {!studentMode && (
                    <button
                      type="button"
                      onClick={() =>
                        synthesizeScene(
                          active.span.scene.id,
                          active.span.scene.narrationScript,
                          active.span.scene.narrationSegments
                        )
                      }
                      disabled={activeIsLoading}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-50"
                      title="Aktif sahneyi Azure Speech ile seslendir"
                    >
                      {activeIsLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Mic className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{activeAudio ? 'Yeniden Seslendir' : 'Bu Sahneyi Seslendir'}</span>
                    </button>
                  )}

                  {/* Speed selector */}
                  {inlineMode && !isFullscreen ? (
                    <button
                      type="button"
                      onClick={() => {
                        const idx = SPEED_OPTIONS.indexOf(playbackRate);
                        setPlaybackRate(SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length]);
                      }}
                      className="inline-flex h-8 min-w-[42px] items-center justify-center rounded-lg border border-slate-800 bg-slate-900 px-2 text-xs font-bold text-sky-300 transition hover:border-slate-700 hover:text-white"
                      title="Oynatma hızını değiştir"
                    >
                      {playbackRate}x
                    </button>
                  ) : (
                    <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-[11px]">
                      {SPEED_OPTIONS.map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setPlaybackRate(spd)}
                          className={`rounded-md px-1.5 py-1 font-semibold transition ${
                            playbackRate === spd ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSfxEnabled((v) => !v)}
                    className={`inline-flex items-center justify-center rounded-lg border transition ${
                      inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'
                    } ${
                      sfxEnabled
                        ? 'border-amber-400/60 bg-amber-500/15 text-amber-300'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                    title={sfxEnabled ? 'Geçiş seslerini kapat' : 'Geçiş seslerini aç'}
                    aria-label={sfxEnabled ? 'Geçiş seslerini kapat' : 'Geçiş seslerini aç'}
                  >
                    <Sparkles className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSubtitles((s) => !s)}
                    className={`inline-flex items-center justify-center rounded-lg border transition ${
                      inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'
                    } ${
                      showSubtitles
                        ? 'border-sky-500/50 bg-sky-500/15 text-sky-300'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                    title="Anlatım altyazısını göster/gizle"
                  >
                    <Captions className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className={`inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${
                      inlineMode && !isFullscreen ? 'h-8 w-8' : 'h-9 w-9'
                    }`}
                    title="Tam ekran (F)"
                  >
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-900/95 px-3 py-2 text-xs">
            <button
              type="button"
              onClick={() => jumpToScene(active.span.index - 1)}
              disabled={active.span.index === 0}
              className="inline-flex items-center gap-1 font-semibold text-slate-300 transition hover:text-white disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Önceki Sahne
            </button>
            <span className="truncate font-medium text-slate-300">
              {totalAudioSec > 0 && !studentMode ? `Üretilen Ses: ${formatTime(totalAudioSec)} • ` : ''}
              {active.span.scene.title}
            </span>
            <div className="flex items-center gap-3">
              {inlineMode && (
                <button
                  type="button"
                  onClick={() => setShowInlineScenes((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-2.5 py-1 font-semibold text-sky-300 transition hover:border-sky-500/50 hover:text-white"
                >
                  <ListVideo className="h-3.5 w-3.5" />
                  <span>Sahneler ({spans.length})</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showInlineScenes ? 'rotate-180' : ''}`} />
                </button>
              )}
              <button
                type="button"
                onClick={() => jumpToScene(active.span.index + 1)}
                disabled={active.span.index === spans.length - 1}
                className="inline-flex items-center gap-1 font-semibold text-slate-300 transition hover:text-white disabled:opacity-40"
              >
                Sonraki Sahne
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {inlineMode && showInlineScenes && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/95 p-3">
              <div className="grid max-h-[300px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                {sceneListItems}
              </div>
            </div>
          )}
        </section>

        {/* Right: Scene List with Live SVG Thumbnails + Audio Status */}
        {!inlineMode && (
        <aside className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/90 p-3">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-white">Sahneler ({spans.length})</h2>
            {!studentMode && (
              <span className="text-[11px] font-medium text-emerald-400">
                {voicedCount}/{spans.length} sesli
              </span>
            )}
          </div>

          <div className="flex max-h-[640px] flex-col gap-2 overflow-y-auto pr-1">
            {sceneListItems}
          </div>
        </aside>
        )}
      </main>
    </div>
  );
}
