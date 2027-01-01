'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from "@/app/src/components/AppLink";
import { buildPreviewTtsHashPayload } from '../ttsHashPayload';
import {
  AlertCircle,
  ArrowLeft,
  Captions,
  ChevronLeft,
  ChevronRight,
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
} from 'lucide-react';
import {
  setShortBgmVolume,
  startShortBgmLoop,
  stopShortBgmLoop,
} from '../sfx';
import {
  buildTimelineSpans,
  clamp01,
  easeOutCubic,
  estimateWordTimingsFromNarration,
  findActiveSpan,
  formatTime,
  pickSubtitleSentence,
} from '../timeline';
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
  hideSyncBadge?: boolean;
  studentMode?: boolean;
  inlineMode?: boolean;
  autoPlay?: boolean;
  defaultVoice?: string;
  defaultTtsRate?: string;
  defaultTtsStyle?: string;
  enableTransitionSfx?: boolean;
  aspectRatio?: '16:9' | '9:16';
  /** Yalnızca belirtilen sahne ID'lerini sırayla oynatır (etkileşimli ders entegrasyonu için). */
  sceneIds?: string[];
  /** Etkileşimli ders içi sade oynatıcı modu (video player görünümünü gizler, yalnızca temel kontrolleri tutar). */
  lessonMode?: boolean;
  /** Etkileşimli ders modunda alt kontrol çubuğuna Geri/İleri butonlarını tek çubukta birleştirmek için eklenir. */
  lessonNav?: {
    canPrev: boolean;
    onPrev: () => void;
    onNext: () => void;
    nextLabel: string;
    completed?: boolean;
  };
  /** Oynatma son sahnenin sonuna ulaştığında bir kez çağrılır. */
  onComplete?: () => void;
  onClose?: () => void;
}

interface SceneAudioEntry {
  url: string;
  /** Original HTTP(S) URL (e.g. R2) so long-video blob eviction can fall back to HTTP cache. */
  sourceUrl?: string;
  durationSec: number;
  fromCache: boolean;
  voice: string;
  wordTimings?: PreviewWordTiming[];
}

const LONG_VIDEO_SCENE_THRESHOLD = 25;
const AUDIO_BLOB_WINDOW_BEHIND = 2;
const AUDIO_BLOB_WINDOW_AHEAD = 5;
const IMAGE_PRELOAD_LOOKAHEAD = 2;
const MAX_DECODED_IMAGE_CACHE = 40;
const MAX_STUDENT_AUDIO_RETRIES = 2;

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
  style?: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<string> {
  const payload = buildPreviewTtsHashPayload(params);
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
  style?: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<R2PreviewTtsResult | null> {
  if (!R2_PUBLIC_BASE_URL || typeof crypto === 'undefined' || !crypto.subtle) {
    return null;
  }
  try {
    const hash = await computePreviewTtsHash(params);
    const metaUrl = `${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`;
    const res = await fetch(metaUrl, { method: 'GET', cache: 'no-cache' });
    if (!res.ok) return null;
    const meta = (await res.json()) as {
      durationSec?: unknown;
      audioKey?: unknown;
      wordTimings?: unknown;
    };
    if (typeof meta.durationSec !== 'number' || meta.durationSec <= 0) {
      return null;
    }
    const resolvedKey =
      typeof meta.audioKey === 'string' && meta.audioKey.trim()
        ? meta.audioKey.trim().replace(/^\/+/, '')
        : `${R2_TTS_PREFIX}/${hash}.mp3`;
    return {
      audioUrl: `${R2_PUBLIC_BASE_URL}/${resolvedKey}`,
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
  const durationSec =
    transition === 'masked-reveal' || transition === 'iris-reveal' || transition === 'scale-morph'
      ? 0.48
      : 0.35;
  const t = easeOutCubic(clamp01(sceneTime / durationSec));
  if (t >= 1) return {};
  switch (transition) {
    case 'slide-left':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translateX(${((1 - t) * 40).toFixed(2)}px)`,
      };
    case 'camera-pan':
      return {
        opacity: 0.35 + 0.65 * t,
        transform: `translate3d(${((1 - t) * 64).toFixed(2)}px, 0, 0) scale(${(1.03 - 0.03 * t).toFixed(4)})`,
      };
    case 'zoom-through':
      return {
        opacity: 0.2 + 0.8 * t,
        transform: `scale(${(0.95 + 0.05 * t).toFixed(4)})`,
      };
    case 'scale-morph':
      return {
        opacity: 0.3 + 0.7 * t,
        transform: `scale(${(1.06 - 0.06 * t).toFixed(4)})`,
      };
    case 'wipe-up':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translateY(${((1 - t) * 28).toFixed(2)}px)`,
      };
    case 'layered-slide':
      return {
        opacity: 0.4 + 0.6 * t,
        transform: `translate3d(${((1 - t) * -36).toFixed(2)}px, ${((1 - t) * 14).toFixed(2)}px, 0)`,
      };
    case 'masked-reveal': {
      const rightInset = ((1 - t) * 100).toFixed(2);
      return {
        clipPath: `inset(0 ${rightInset}% 0 0)`,
        opacity: 0.6 + 0.4 * t,
      };
    }
    case 'iris-reveal': {
      const radiusPct = (18 + t * 92).toFixed(2);
      return {
        clipPath: `circle(${radiusPct}% at 50% 50%)`,
        opacity: 0.55 + 0.45 * t,
      };
    }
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
  hideSyncBadge = false,
  studentMode = false,
  inlineMode = false,
  autoPlay = false,
  defaultVoice,
  defaultTtsRate = '-12%',
  defaultTtsStyle,
  enableTransitionSfx,
  aspectRatio = '16:9',
  sceneIds,
  lessonMode = false,
  lessonNav,
  onComplete,
  onClose,
}: VideoPreviewPlayerProps) {
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);
  const completedEmittedRef = useRef(false);
  const isVertical = aspectRatio === '9:16';
  const sfxEnabled = false;
  void enableTransitionSfx;
  const [audioMap, setAudioMap] = useState<Record<string, SceneAudioEntry>>({});
  const [audioLoadingIds, setAudioLoadingIds] = useState<Record<string, boolean>>({});
  const [audioErrors, setAudioErrors] = useState<Record<string, string>>({});
  const [studentAudioRetries, setStudentAudioRetries] = useState<Record<string, number>>({});
  const [silentFallbackScenes, setSilentFallbackScenes] = useState<Record<string, boolean>>({});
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
      .map((ch, idx) => {
        const scenes = ch.sceneIds
          .map((id) => byId.get(id))
          .filter((sc): sc is NonNullable<typeof sc> => Boolean(sc));
        const durationSec = scenes.reduce((sum, sc) => sum + sc.durationSec, 0);
        return {
          ...ch,
          _sortOrder: typeof ch.order === 'number' && Number.isFinite(ch.order) ? ch.order : idx + 1,
          _originalIndex: idx,
          scenes,
          durationSec,
        };
      })
      .filter((ch) => ch.scenes.length > 0)
      .sort((a, b) => a._sortOrder - b._sortOrder || a._originalIndex - b._originalIndex);
  }, [project.chapters, effectiveAllScenes]);

  const activeChapter = useMemo(
    () =>
      selectedChapterId === 'all'
        ? null
        : resolvedChapters.find((ch) => ch.id === selectedChapterId) ?? null,
    [resolvedChapters, selectedChapterId]
  );

  const effectiveScenes = useMemo(() => {
    if (sceneIds && sceneIds.length > 0) {
      const byId = new Map(effectiveAllScenes.map((sc) => [sc.id, sc]));
      const filtered = sceneIds
        .map((id) => byId.get(id))
        .filter((sc): sc is NonNullable<typeof sc> => Boolean(sc));
      if (filtered.length > 0) return filtered;
    }
    return activeChapter ? activeChapter.scenes : effectiveAllScenes;
  }, [sceneIds, activeChapter, effectiveAllScenes]);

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
  const [audioReadyUrl, setAudioReadyUrl] = useState<string | null>(null);
  const [audioPlaybackErrorUrl, setAudioPlaybackErrorUrl] = useState<string | null>(null);
  const [audioWaitingUrl, setAudioWaitingUrl] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [showSubtitles, setShowSubtitles] = useState(defaultShowSubtitles);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const [isLandscapeRotated, setIsLandscapeRotated] = useState(false);
  const orientationLockedRef = useRef(false);

  const playerRootRef = useRef<HTMLDivElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nextAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeSceneTimeRef = useRef(0);
  const activeSpanRef = useRef(spans[0]);
  const activeAudioRef = useRef<SceneAudioEntry | undefined>(undefined);
  const playbackRateRef = useRef(playbackRate);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const rafRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const audioMapRef = useRef(audioMap);
  const autoRequestedRef = useRef<Set<string>>(new Set());
  const imageProbeRef = useRef<HTMLDivElement | null>(null);
  const decodedImagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const [probedState, setProbedState] = useState<{ scope: string; ids: string[] }>({
    scope: '',
    ids: [],
  });

  useEffect(() => {
    audioMapRef.current = audioMap;
  }, [audioMap]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
  }, [playbackRate, volume, isMuted]);

  // Revoke object URLs on unmount to avoid memory leaks
  useEffect(() => {
    const decodedImages = decodedImagesRef.current;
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
      decodedImages.clear();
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
  const activeError = audioErrors[active.span.scene.id];
  const activeAudioUrl = activeAudio?.url ?? null;
  const activeAudioFailed = Boolean(
    activeError || (activeAudioUrl && audioPlaybackErrorUrl === activeAudioUrl)
  );
  const activeRetryKey = `${selectedVoice}::${active.span.scene.id}`;
  const activeRetryCount = studentAudioRetries[activeRetryKey] ?? 0;
  const allowSilentFallback = Boolean(silentFallbackScenes[activeRetryKey]);
  const isInNarrationTail = Boolean(
    activeAudio && active.sceneTime >= activeAudio.durationSec - 0.02
  );
  const isActiveAudioReady = Boolean(
    activeAudioUrl &&
      (audioReadyUrl === activeAudioUrl || activeAudioUrl.startsWith('blob:'))
  );
  const isActiveAudioWaiting = Boolean(
    activeAudioUrl && audioWaitingUrl === activeAudioUrl
  );
  const isStudentAudioRetrying = Boolean(
    studentMode &&
      isPlaying &&
      activeAudioFailed &&
      !allowSilentFallback &&
      !isInNarrationTail &&
      activeRetryCount < MAX_STUDENT_AUDIO_RETRIES
  );
  const showStudentAudioErrorOverlay = Boolean(
    studentMode &&
      isPlaying &&
      activeAudioFailed &&
      !allowSilentFallback &&
      !isInNarrationTail &&
      activeRetryCount >= MAX_STUDENT_AUDIO_RETRIES
  );
  const holdForAudioError = Boolean(isStudentAudioRetrying || showStudentAudioErrorOverlay);
  const waitingForAudio = Boolean(
    isPlaying &&
      !isInNarrationTail &&
      !activeAudioFailed &&
      (studentMode
        ? !activeAudioUrl || !isActiveAudioReady || isActiveAudioWaiting
        : activeAudioUrl && (!isActiveAudioReady || isActiveAudioWaiting))
  );

  const effectiveWordTimings = useMemo(() => {
    const real = activeAudio?.wordTimings;
    if (real && real.length > 0) return real;
    return estimateWordTimingsFromNarration(active.span.scene, activeAudio?.durationSec);
  }, [activeAudio?.wordTimings, activeAudio?.durationSec, active.span.scene]);
  const nextSceneSpan = spans[active.span.index + 1];
  const nextAudio = nextSceneSpan ? audioMap[nextSceneSpan.scene.id] : undefined;
  useEffect(() => {
    activeSceneTimeRef.current = active.sceneTime;
    activeSpanRef.current = active.span;
    activeAudioRef.current = activeAudio;
  }, [active.sceneTime, active.span, activeAudio]);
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

  // Word-by-word 3-word karaoke chunk for 9:16 Shorts captions
  const karaokeChunk = useMemo(() => {
    if (!isVertical || !effectiveWordTimings || effectiveWordTimings.length === 0) {
      return null;
    }
    const words = effectiveWordTimings;
    let activeIdx = -1;
    for (let i = 0; i < words.length; i++) {
      if (active.sceneTime >= words[i].startSec - 0.04) {
        activeIdx = i;
      } else {
        break;
      }
    }
    if (activeIdx < 0) activeIdx = 0;
    const chunkSize = 3;
    const chunkStart = Math.floor(activeIdx / chunkSize) * chunkSize;
    return {
      words: words.slice(chunkStart, chunkStart + chunkSize),
      activeLocalIdx: activeIdx - chunkStart,
    };
  }, [isVertical, effectiveWordTimings, active.sceneTime]);

  // Subtle upbeat procedural BGM loop for 9:16 Shorts (zero external assets)
  useEffect(() => {
    if (!isVertical || !isPlaying || !sfxEnabled || isMuted || volume <= 0) {
      stopShortBgmLoop();
      return;
    }
    startShortBgmLoop(Math.min(0.11, volume * 0.085));
    return () => {
      stopShortBgmLoop();
    };
  }, [isVertical, isPlaying, sfxEnabled, isMuted, volume]);

  useEffect(() => {
    if (!isVertical) return;
    setShortBgmVolume(isMuted || !sfxEnabled ? 0 : Math.min(0.11, volume * 0.085));
  }, [isVertical, isMuted, sfxEnabled, volume]);

  const applyAudioSettings = useCallback((audio: HTMLAudioElement) => {
    const rate = playbackRateRef.current;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
    audio.volume = isMutedRef.current ? 0 : volumeRef.current;
    audio.muted = isMutedRef.current;
  }, []);

  // Sync HTMLAudioElement volume/mute/playbackRate
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
    audio.defaultPlaybackRate = playbackRate;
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

  // Track real <audio> readiness / buffering / error state so the timeline waits
  // until narration audio is actually ready before advancing.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      applyAudioSettings(audio);
    };
    const handleReady = () => {
      applyAudioSettings(audio);
      const src = audio.getAttribute('src');
      if (!src) return;
      setAudioReadyUrl(src);
      setAudioPlaybackErrorUrl((prev) => (prev === src ? null : prev));
      setAudioWaitingUrl((prev) => (prev === src ? null : prev));
    };
    const handlePlaying = () => {
      applyAudioSettings(audio);
      const src = audio.getAttribute('src');
      if (!src) return;
      setAudioReadyUrl(src);
      setAudioPlaybackErrorUrl((prev) => (prev === src ? null : prev));
      setAudioWaitingUrl((prev) => (prev === src ? null : prev));
    };
    const handleWaiting = () => {
      const src = audio.getAttribute('src');
      if (!src) return;
      setAudioWaitingUrl(src);
    };
    const handleError = () => {
      const src = audio.getAttribute('src');
      if (!src) return;
      setAudioPlaybackErrorUrl(src);
      setAudioWaitingUrl((prev) => (prev === src ? null : prev));
    };
    const handleEnded = () => {
      const src = audio.getAttribute('src');
      setAudioWaitingUrl((prev) => (src && prev === src ? null : prev));
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('loadeddata', handleReady);
    audio.addEventListener('canplay', handleReady);
    audio.addEventListener('canplaythrough', handleReady);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('loadeddata', handleReady);
      audio.removeEventListener('canplay', handleReady);
      audio.removeEventListener('canplaythrough', handleReady);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [applyAudioSettings]);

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
      applyAudioSettings(audio);
      // On natural scene transitions (tiny elapsed time), start cleanly at 0 so
      // the first syllable is never cut off.
      const startAt = targetTime > 0.25 ? targetTime : 0;
      const applyStartTime = () => {
        applyAudioSettings(audio);
        if (startAt > 0) {
          try {
            audio.currentTime = startAt;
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
      applyAudioSettings(audio);
      audio.play().catch((err: unknown) => {
        // Autoplay policy blocked: pause so user sees Play and one tap starts audio+video in sync
        if (err && typeof err === 'object' && 'name' in err && (err as { name?: string }).name === 'NotAllowedError') {
          setIsPlaying(false);
        }
      });
    } else {
      audio.pause();
    }
  }, [activeAudio, applyAudioSettings, isPlaying]);

  // Pause audio once narration finishes its tail so it never bleeds into the next scene
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeAudio) return;
    if (audio.getAttribute('src') !== activeAudio.url) return;
    if (active.sceneTime >= activeAudio.durationSec && !audio.paused) {
      audio.pause();
    }
  }, [activeAudio, active.sceneTime]);

  // Smooth deterministic rAF loop:
  // - Holds completely while waitingForAudio so visuals never race ahead of audio.
  // - Uses audio.currentTime as master clock while narration is playing so scene
  //   audio never drifts or skips mid-sentence.
  useEffect(() => {
    if (!isPlaying || waitingForAudio || holdForAudioError) {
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

      const audio = audioRef.current;
      const curSpan = activeSpanRef.current;
      const curAudio = activeAudioRef.current;
      const useAudioClock = Boolean(
        audio &&
          curAudio &&
          audio.getAttribute('src') === curAudio.url &&
          audio.readyState >= 2 &&
          !audio.paused &&
          !audio.ended
      );

      if (useAudioClock && audio && curSpan) {
        const syncedTime = Math.min(curSpan.endSec, curSpan.startSec + audio.currentTime);
        setCurrentTime((prev) => {
          if (syncedTime >= totalDurationSec) {
            setIsPlaying(false);
            if (!completedEmittedRef.current) {
              completedEmittedRef.current = true;
              setTimeout(() => onCompleteRef.current?.(), 0);
            }
            return totalDurationSec;
          }
          return Math.abs(syncedTime - prev) > 0.004 ? syncedTime : prev;
        });
      } else {
        setCurrentTime((prev) => {
          const next = prev + deltaSec;
          if (next >= totalDurationSec) {
            setIsPlaying(false);
            if (!completedEmittedRef.current) {
              completedEmittedRef.current = true;
              setTimeout(() => onCompleteRef.current?.(), 0);
            }
            return totalDurationSec;
          }
          return next;
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, waitingForAudio, holdForAudioError, playbackRate, totalDurationSec]);

  const sceneIdsKey = sceneIds?.join('|') ?? '';
  useEffect(() => {
    completedEmittedRef.current = false;
    activeSceneTimeRef.current = 0;
    lastFrameTsRef.current = null;
  }, [sceneIdsKey]);

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(totalDurationSec, sec));
      if (clamped < totalDurationSec) {
        completedEmittedRef.current = false;
      }
      setCurrentTime(clamped);
      lastFrameTsRef.current = null;
      const target = findActiveSpan(spans, clamped);
      activeSceneTimeRef.current = target.sceneTime;
      const targetAudio = audioMapRef.current[target.span.scene.id];
      const audio = audioRef.current;
      if (audio && targetAudio && audio.getAttribute('src') === targetAudio.url && audio.readyState >= 1) {
        try {
          audio.currentTime = Math.min(target.sceneTime, Math.max(0, targetAudio.durationSec - 0.05));
        } catch {
          // ignore
        }
      }
    },
    [spans, totalDurationSec]
  );

  const togglePlay = useCallback(() => {
    if (currentTime >= totalDurationSec) {
      completedEmittedRef.current = false;
      activeSceneTimeRef.current = 0;
      if (audioRef.current) {
        try {
          audioRef.current.currentTime = 0;
        } catch {
          // ignore
        }
      }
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
    activeSceneTimeRef.current = 0;
    setSelectedChapterId(chapterId);
    setCurrentTime(0);
    lastFrameTsRef.current = null;
  }, []);

  // Preserve the user's current scene & intra-scene offset when background audio
  // preloading updates earlier scenes' durations and shifts timeline spans.
  const prevSpansKeyRef = useRef<string>('');
  useEffect(() => {
    const key = spans.map((sp) => `${sp.scene.id}:${sp.startSec.toFixed(2)}`).join('|');
    if (!prevSpansKeyRef.current) {
      prevSpansKeyRef.current = key;
      return;
    }
    if (prevSpansKeyRef.current === key) return;
    prevSpansKeyRef.current = key;

    const currentActiveSpan = activeSpanRef.current;
    if (!currentActiveSpan) return;
    const updatedSpan = spans.find((sp) => sp.scene.id === currentActiveSpan.scene.id);
    if (!updatedSpan) return;
    const clampedOffset = Math.max(
      0,
      Math.min(updatedSpan.scene.durationSec, activeSceneTimeRef.current)
    );
    const alignedTime = Math.min(totalDurationSec, updatedSpan.startSec + clampedOffset);
    setCurrentTime((prev) => (Math.abs(alignedTime - prev) > 0.05 ? alignedTime : prev));
  }, [spans, totalDurationSec]);

  const resolveAudioToPlayableUrl = useCallback(
    async (rawUrl: string, preloadBinary: boolean): Promise<string> => {
      if (!preloadBinary || rawUrl.startsWith('blob:')) return rawUrl;
      try {
        const res = await fetch(rawUrl, { method: 'GET', cache: 'force-cache' });
        if (!res.ok) return rawUrl;
        const blob = await res.blob();
        if (blob.size === 0) return rawUrl;
        return URL.createObjectURL(blob);
      } catch {
        return rawUrl;
      }
    },
    []
  );

  const synthesizeScene = useCallback(
    async (
      sceneId: string,
      text: string,
      segments?: PreviewNarrationSegment[],
      options?: { preloadBinary?: boolean; cacheOnly?: boolean }
    ) => {
      const preloadBinary = Boolean(options?.preloadBinary);
      const cacheOnly = Boolean(options?.cacheOnly);
      if (!cacheOnly) {
        setAudioLoadingIds((prev) => ({ ...prev, [sceneId]: true }));
        setAudioErrors((prev) => {
          const next = { ...prev };
          delete next[sceneId];
          return next;
        });
      }

      try {
        const ttsRate = defaultTtsRate;
        const r2Hit = await tryLoadPreviewTtsFromR2({
          voice: selectedVoice,
          rate: ttsRate,
          style: defaultTtsStyle,
          text,
          segments,
        });
        if (r2Hit) {
          const playableUrl = await resolveAudioToPlayableUrl(r2Hit.audioUrl, preloadBinary);
          setAudioMap((prev) => {
            if (prev[sceneId]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[sceneId].url);
            return {
              ...prev,
              [sceneId]: {
                url: playableUrl,
                sourceUrl: r2Hit.audioUrl,
                durationSec: r2Hit.durationSec,
                fromCache: true,
                voice: selectedVoice,
                wordTimings: r2Hit.wordTimings,
              },
            };
          });
          return;
        }

        if (cacheOnly) return;

        const res = await fetch('/api/video-preview/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sceneId,
            text,
            segments,
            voice: selectedVoice,
            rate: ttsRate,
            ...(defaultTtsStyle ? { style: defaultTtsStyle } : {}),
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

        const resolvedUrl = await resolveAudioToPlayableUrl(url, preloadBinary);
        const sourceUrl = data.audioUrl && !data.audioUrl.startsWith('blob:') ? data.audioUrl : undefined;
        setAudioMap((prev) => {
          if (prev[sceneId]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[sceneId].url);
          return {
            ...prev,
            [sceneId]: {
              url: resolvedUrl,
              sourceUrl,
              durationSec: data.durationSec || 10,
              fromCache: Boolean(data.fromCache),
              voice: selectedVoice,
              wordTimings: Array.isArray(data.wordTimings) ? data.wordTimings : undefined,
            },
          };
        });
      } catch (err) {
        if (!cacheOnly) {
          const message = err instanceof Error ? err.message : 'Seslendirme hatası.';
          setAudioErrors((prev) => ({ ...prev, [sceneId]: message }));
        }
      } finally {
        if (!cacheOnly) {
          setAudioLoadingIds((prev) => ({ ...prev, [sceneId]: false }));
        }
      }
    },
    [defaultTtsRate, defaultTtsStyle, resolveAudioToPlayableUrl, selectedVoice]
  );

  const synthesizeAllScenes = useCallback(async () => {
    setIsBatchGenerating(true);
    try {
      const pendingScenes = project.scenes.filter(
        (scene) => audioMapRef.current[scene.id]?.voice !== selectedVoice
      );
      if (pendingScenes.length === 0) return;

      // For Gemini TTS, check R2 first and send all remaining scenes in ONE single API call.
      if (selectedVoice.startsWith('gemini:') && pendingScenes.length > 1) {
        const uncachedScenes: typeof pendingScenes = [];
        for (const scene of pendingScenes) {
          const r2Hit = await tryLoadPreviewTtsFromR2({
            voice: selectedVoice,
            rate: defaultTtsRate,
            style: defaultTtsStyle,
            text: scene.narrationScript,
            segments: scene.narrationSegments,
          });
          if (r2Hit) {
            setAudioMap((prev) => {
              if (prev[scene.id]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[scene.id].url);
              return {
                ...prev,
                [scene.id]: {
                  url: r2Hit.audioUrl,
                  sourceUrl: r2Hit.audioUrl,
                  durationSec: r2Hit.durationSec,
                  fromCache: true,
                  voice: selectedVoice,
                  wordTimings: r2Hit.wordTimings,
                },
              };
            });
          } else {
            uncachedScenes.push(scene);
          }
        }

        if (uncachedScenes.length > 0) {
          setAudioLoadingIds((prev) => {
            const next = { ...prev };
            for (const s of uncachedScenes) next[s.id] = true;
            return next;
          });
          try {
            const res = await fetch('/api/video-preview/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                mode: 'batch',
                voice: selectedVoice,
                rate: defaultTtsRate,
                items: uncachedScenes.map((s) => ({
                  sceneId: s.id,
                  text: s.narrationScript,
                  segments: s.narrationSegments,
                })),
              }),
            });
            const data = (await res.json()) as {
              ok: boolean;
              error?: string;
              results?: Array<{
                sceneId: string;
                audioUrl?: string;
                audioBase64?: string;
                mimeType?: string;
                durationSec: number;
                fromCache?: boolean;
                wordTimings?: PreviewWordTiming[];
              }>;
            };
            if (!res.ok || !data.ok || !Array.isArray(data.results)) {
              throw new Error(data.error || 'Toplu seslendirme üretilemedi.');
            }
            for (const item of data.results) {
              let url = item.audioUrl;
              if (!url && item.audioBase64) {
                const binary = atob(item.audioBase64);
                const bytes = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                const blob = new Blob([bytes], { type: item.mimeType || 'audio/mpeg' });
                url = URL.createObjectURL(blob);
              }
              if (!url) continue;
              const resolvedUrl = url;
              setAudioMap((prev) => {
                if (prev[item.sceneId]?.url.startsWith('blob:')) URL.revokeObjectURL(prev[item.sceneId].url);
                return {
                  ...prev,
                  [item.sceneId]: {
                    url: resolvedUrl,
                    sourceUrl:
                      item.audioUrl && !item.audioUrl.startsWith('blob:') ? item.audioUrl : undefined,
                    durationSec: item.durationSec || 10,
                    fromCache: Boolean(item.fromCache),
                    voice: selectedVoice,
                    wordTimings: Array.isArray(item.wordTimings) ? item.wordTimings : undefined,
                  },
                };
              });
            }
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Toplu seslendirme hatası.';
            setAudioErrors((prev) => {
              const next = { ...prev };
              for (const s of uncachedScenes) next[s.id] = message;
              return next;
            });
          } finally {
            setAudioLoadingIds((prev) => {
              const next = { ...prev };
              for (const s of uncachedScenes) next[s.id] = false;
              return next;
            });
          }
        }
        return;
      }

      for (const scene of pendingScenes) {
        await synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments);
      }
    } finally {
      setIsBatchGenerating(false);
    }
  }, [defaultTtsRate, defaultTtsStyle, project.scenes, selectedVoice, synthesizeScene]);

  // In preview mode, check R2 cache only (no TTS API cost) for the active + next scene.
  // In studentMode, prioritize active + next scene immediately, then preload remaining
  // scenes in the background. On long videos (25+ scenes), keep MP3 Blob URLs only inside
  // a sliding window (previous 2 / next 5 scenes) and let HTTP cache serve the rest.
  useEffect(() => {
    let cancelled = false;
    const isLongVideo = spans.length >= LONG_VIDEO_SCENE_THRESHOLD;
    const activeIdx = active.span.index;
    const isInBlobWindow = (sceneId: string) => {
      if (!isLongVideo) return true;
      const idx = spans.findIndex((sp) => sp.scene.id === sceneId);
      if (idx < 0) return false;
      return idx >= activeIdx - AUDIO_BLOB_WINDOW_BEHIND && idx <= activeIdx + AUDIO_BLOB_WINDOW_AHEAD;
    };

    const currentScene = active.span.scene;
    const nextScene = spans[activeIdx + 1]?.scene;
    const priorityTargets = [currentScene, nextScene].filter(
      (s): s is NonNullable<typeof s> => Boolean(s)
    );

    if (!studentMode) {
      for (const scene of priorityTargets) {
        const key = `${selectedVoice}::${scene.id}`;
        if (autoRequestedRef.current.has(key)) continue;
        if (audioMapRef.current[scene.id]?.voice === selectedVoice) continue;
        autoRequestedRef.current.add(key);
        void synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments, {
          preloadBinary: false,
          cacheOnly: true,
        });
      }
      return;
    }

    for (let i = 0; i < priorityTargets.length; i++) {
      const scene = priorityTargets[i];
      const key = `${selectedVoice}::${scene.id}`;
      if (autoRequestedRef.current.has(key)) continue;
      if (audioMapRef.current[scene.id]?.voice === selectedVoice) continue;
      autoRequestedRef.current.add(key);
      // Active scene streams immediately; next scene preloads full MP3 blob
      void synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments, {
        preloadBinary: i > 0,
      });
    }

    // Queue all remaining scenes in order (forward from current, then earlier scenes)
    const startIdx = activeIdx;
    const orderedScenes = [
      ...project.scenes.slice(startIdx),
      ...project.scenes.slice(0, startIdx),
    ];

    const runBackgroundPreload = async () => {
      const CONCURRENCY = 3;
      const queue = orderedScenes.filter((scene) => {
        const key = `${selectedVoice}::${scene.id}`;
        if (autoRequestedRef.current.has(key)) return false;
        if (audioMapRef.current[scene.id]?.voice === selectedVoice) return false;
        return true;
      });
      if (queue.length === 0) return;

      let cursor = 0;
      const worker = async () => {
        while (!cancelled && cursor < queue.length) {
          const scene = queue[cursor++];
          if (!scene) break;
          const key = `${selectedVoice}::${scene.id}`;
          if (autoRequestedRef.current.has(key)) continue;
          if (audioMapRef.current[scene.id]?.voice === selectedVoice) continue;
          autoRequestedRef.current.add(key);
          await synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments, {
            preloadBinary: isInBlobWindow(scene.id),
          });
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(CONCURRENCY, queue.length) }, () => worker())
      );
    };

    void runBackgroundPreload();

    return () => {
      cancelled = true;
    };
  }, [studentMode, active.span.index, active.span.scene, spans, project.scenes, selectedVoice, synthesizeScene]);

  // On long videos (25+ scenes), evict MP3 Blob URLs outside the active sliding window
  // (previous 2 / next 5) back to their HTTP-cached sourceUrl to keep mobile RAM low.
  useEffect(() => {
    if (spans.length < LONG_VIDEO_SCENE_THRESHOLD) return;
    const activeIdx = active.span.index;
    const keepIds = new Set(
      spans
        .slice(
          Math.max(0, activeIdx - AUDIO_BLOB_WINDOW_BEHIND),
          Math.min(spans.length, activeIdx + AUDIO_BLOB_WINDOW_AHEAD + 1)
        )
        .map((sp) => sp.scene.id)
    );
    const currentAudioSrc = audioRef.current?.getAttribute('src') ?? null;

    setAudioMap((prev) => {
      let changed = false;
      const next: Record<string, SceneAudioEntry> = { ...prev };
      for (const [sceneId, entry] of Object.entries(prev)) {
        if (keepIds.has(sceneId)) continue;
        if (!entry.url.startsWith('blob:') || !entry.sourceUrl) continue;
        if (currentAudioSrc === entry.url) continue;
        URL.revokeObjectURL(entry.url);
        next[sceneId] = { ...entry, url: entry.sourceUrl };
        changed = true;
      }
      return changed ? next : prev;
    });
  }, [active.span.index, spans]);

  const probeScopeKey = `${project.id}::${sceneIdsKey}`;
  const probedSceneIdSet = useMemo(
    () => new Set(probedState.scope === probeScopeKey ? probedState.ids : []),
    [probedState, probeScopeKey]
  );

  // Briefly render the next 1-2 unprobed scenes offscreen, collect all <img> and SVG <image>
  // URLs, warm + decode() them in memory, and immediately unmount the probe nodes.
  const imageProbeTargets = useMemo(() => {
    const targets: typeof spans = [];
    for (let offset = 1; offset <= IMAGE_PRELOAD_LOOKAHEAD; offset++) {
      const sp = spans[active.span.index + offset];
      if (!sp) break;
      if (probedSceneIdSet.has(sp.scene.id)) continue;
      if (!sceneComponents[sp.scene.id]) continue;
      targets.push(sp);
    }
    return targets;
  }, [active.span.index, spans, sceneComponents, probedSceneIdSet]);

  const imageProbeKey = imageProbeTargets.map((sp) => sp.scene.id).join('|');
  useEffect(() => {
    if (!imageProbeKey) return;
    const container = imageProbeRef.current;
    if (!container) return;

    const urls = new Set<string>();
    container.querySelectorAll('img').forEach((img) => {
      const raw = img.getAttribute('src') || img.currentSrc;
      if (raw) urls.add(raw);
    });
    container.querySelectorAll('image').forEach((svgImg) => {
      const raw =
        svgImg.getAttribute('href') ||
        svgImg.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (raw) urls.add(raw);
    });

    const cache = decodedImagesRef.current;
    urls.forEach((url) => {
      if (cache.has(url)) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      cache.set(url, img);
      if (cache.size > MAX_DECODED_IMAGE_CACHE) {
        const oldestKey = cache.keys().next().value;
        if (oldestKey) cache.delete(oldestKey);
      }
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {
          // ignore decode errors for missing/CORS-restricted assets
        });
      }
    });

    const newlyProbed = imageProbeKey.split('|').filter(Boolean);
    if (newlyProbed.length === 0) return;
    const rafId = requestAnimationFrame(() => {
      setProbedState((prev) => {
        const baseIds = prev.scope === probeScopeKey ? prev.ids : [];
        const merged = new Set([...baseIds, ...newlyProbed]);
        if (prev.scope === probeScopeKey && merged.size === baseIds.length) {
          return prev;
        }
        return { scope: probeScopeKey, ids: Array.from(merged) };
      });
    });
    return () => cancelAnimationFrame(rafId);
  }, [imageProbeKey, probeScopeKey]);

  // Retry failed active-scene narration automatically up to 2 times in studentMode
  // before showing the manual retry / silent-continue overlay.
  const retryActiveSceneAudio = useCallback(() => {
    const scene = active.span.scene;
    const entry = audioMapRef.current[scene.id];
    if (entry && audioPlaybackErrorUrl === entry.url) {
      setAudioPlaybackErrorUrl(null);
      setAudioWaitingUrl(null);
      const audio = audioRef.current;
      if (audio) {
        audio.removeAttribute('src');
        audio.src = entry.url;
        audio.load();
        if (isPlaying) {
          void audio.play().catch(() => {
            // handled by error/autoplay listeners
          });
        }
      }
      return;
    }
    void synthesizeScene(scene.id, scene.narrationScript, scene.narrationSegments, {
      preloadBinary: false,
    });
  }, [active.span.scene, audioPlaybackErrorUrl, isPlaying, synthesizeScene]);

  useEffect(() => {
    if (!isStudentAudioRetrying) return;
    const delayMs = activeRetryCount === 0 ? 1500 : 3000;
    const timerId = window.setTimeout(() => {
      setStudentAudioRetries((prev) => ({
        ...prev,
        [activeRetryKey]: (prev[activeRetryKey] ?? 0) + 1,
      }));
      retryActiveSceneAudio();
    }, delayMs);
    return () => window.clearTimeout(timerId);
  }, [isStudentAudioRetrying, activeRetryCount, activeRetryKey, retryActiveSceneAudio]);

  const handleRetryActiveAudio = useCallback(() => {
    setStudentAudioRetries((prev) => ({ ...prev, [activeRetryKey]: 0 }));
    setSilentFallbackScenes((prev) => {
      if (!prev[activeRetryKey]) return prev;
      const next = { ...prev };
      delete next[activeRetryKey];
      return next;
    });
    setIsPlaying(true);
    retryActiveSceneAudio();
  }, [activeRetryKey, retryActiveSceneAudio]);

  const handleContinueSilently = useCallback(() => {
    setSilentFallbackScenes((prev) => ({ ...prev, [activeRetryKey]: true }));
    setIsPlaying(true);
  }, [activeRetryKey]);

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
      const isPlayerRangeInput =
        target instanceof HTMLInputElement && target.dataset.playerRange === 'true';
      if (
        !isPlayerRangeInput &&
        (target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement)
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
      ref={playerRootRef}
      className={
        inlineMode
          ? 'text-slate-100 outline-none'
          : 'min-h-screen bg-[#303B4B] text-slate-100'
      }
      tabIndex={inlineMode ? 0 : undefined}
      onKeyDown={inlineMode && !isFullscreen ? handlePlayerKeyDown : undefined}
    >
      <audio ref={audioRef} preload="auto" />
      <audio ref={nextAudioRef} preload="auto" muted className="hidden" aria-hidden="true" />
      {imageProbeTargets.length > 0 && (
        <div
          ref={imageProbeRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-[-9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
        >
          {imageProbeTargets.map((sp) => {
            const ProbeComponent = sceneComponents[sp.scene.id];
            if (!ProbeComponent) return null;
            return (
              <ProbeComponent
                key={sp.scene.id}
                progress={0.75}
                sceneTime={sp.scene.durationSec * 0.75}
                durationSec={sp.scene.durationSec}
                isPlaying={false}
              />
            );
          })}
        </div>
      )}

      {/* Top header */}
      {!inlineMode && (
      <header className="border-b border-slate-500/30 bg-[#263140]/90 backdrop-blur">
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
                {project.gradeLabel} • {project.subjectLabel} •{' '}
                {studentMode
                  ? 'Video Ders'
                  : selectedVoice.startsWith('gemini:')
                    ? 'Gemini TTS Destekli Önizleme'
                    : 'Azure TTS Destekli Önizleme'}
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
                    setAudioMap((prev) => {
                      Object.values(prev).forEach((entry) => {
                        if (entry.url.startsWith('blob:')) URL.revokeObjectURL(entry.url);
                      });
                      return {};
                    });
                    setAudioReadyUrl(null);
                    setAudioPlaybackErrorUrl(null);
                    setAudioWaitingUrl(null);
                    autoRequestedRef.current.clear();
                  }}
                  aria-label="Ses seçimi"
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200"
                >
                  <optgroup label="Gemini TTS (Shorts / Doğal Ses)">
                    <option value="gemini:Kore">Gemini Kore (Kadın · Enerjik &amp; Net)</option>
                    <option value="gemini:Puck">Gemini Puck (Erkek · Canlı &amp; Genç)</option>
                    <option value="gemini:Zephyr">Gemini Zephyr (Kadın · Samimi)</option>
                    <option value="gemini:Aoede">Gemini Aoede (Kadın · Anlatıcı)</option>
                    <option value="gemini:Charon">Gemini Charon (Erkek · Derin)</option>
                  </optgroup>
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
          {resolvedChapters.length > 0 && (!sceneIds || sceneIds.length === 0) && (
            <div
              role="tablist"
              aria-label="Video bölümleri"
              className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-500/35 bg-[#263140]/90 p-1.5 [scrollbar-width:thin]"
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
                {selectedVoice.startsWith('gemini:') ? 'Gemini TTS' : 'Azure TTS'} hatası: {activeError}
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
            className={`relative flex flex-col overflow-hidden ${
              isFullscreen
                ? isLandscapeRotated
                  ? 'fixed left-1/2 top-1/2 z-[9999] rounded-none border-0 bg-black shadow-2xl'
                  : isPseudoFullscreen
                    ? 'fixed inset-0 z-[9999] h-full w-full rounded-none border-0 bg-black shadow-2xl'
                    : 'h-full w-full rounded-none border-0 bg-black shadow-2xl'
                : lessonMode
                  ? 'w-full bg-transparent'
                  : 'w-full rounded-2xl border border-slate-500/35 bg-[#263140] shadow-2xl'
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
                    : lessonMode
                      ? 'mx-auto w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))]'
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
                className={`pointer-events-none absolute left-2 right-2 top-1.5 z-10 flex items-center gap-1.5 sm:left-3 sm:right-3 sm:top-2.5 sm:gap-2 ${
                  inlineMode || isVertical ? 'justify-end' : 'justify-between'
                }`}
              >
                {!inlineMode && !isVertical && !lessonMode && (
                  <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md sm:gap-2 sm:px-3 sm:py-1 sm:text-[11px]">
                    <span
                      className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                      style={{ backgroundColor: active.span.scene.accentColor }}
                    />
                    <span>{active.span.scene.badgeLabel}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  {studentMode && activeIsLoading && !activeAudio && !waitingForAudio && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold text-sky-300 backdrop-blur-md">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Ses hazırlanıyor...
                    </span>
                  )}
                  {!studentMode && !hideSyncBadge && activeAudio && (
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
                style={
                  isVertical && active.span.index === 0
                    ? undefined
                    : getTransitionStyle(active.span.scene.transition, active.sceneTime)
                }
              >
                {ActiveSceneComponent ? (
                  <ActiveSceneComponent
                    progress={active.progress}
                    sceneTime={active.sceneTime}
                    durationSec={active.span.scene.durationSec}
                    isPlaying={isPlaying}
                    wordTimings={effectiveWordTimings}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400">
                    Sahne bileşeni bulunamadı: {active.span.scene.id}
                  </div>
                )}
              </div>

              {/* Optional Captions: Karaoke 3-word pop for 9:16 Shorts, sentence bar for 16:9 */}
              {showSubtitles && isVertical && karaokeChunk && karaokeChunk.words.length > 0 && (
                <div className="pointer-events-none absolute bottom-[10.5%] left-3 right-3 z-10 flex justify-center">
                  <div className="inline-flex max-w-[94%] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-2xl border-2 border-slate-950 bg-slate-950/88 px-3.5 py-2 shadow-xl backdrop-blur-sm">
                    {karaokeChunk.words.map((w, idx) => {
                      const isActiveWord = idx === karaokeChunk.activeLocalIdx;
                      return (
                        <span
                          key={`${w.startSec}-${idx}`}
                          className={`inline-block text-[15px] font-black leading-tight tracking-tight transition-transform duration-100 ${
                            isActiveWord
                              ? 'scale-110 text-[#FACC15]'
                              : 'text-white/90'
                          }`}
                        >
                          {w.word}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
              {showSubtitles && (!isVertical || !karaokeChunk) && currentSubtitle && (
                <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex justify-center">
                  <p
                    className={`line-clamp-2 rounded-xl border border-white/10 bg-slate-950/85 text-center leading-snug text-slate-100 shadow-lg backdrop-blur-md ${
                      isFullscreen
                        ? 'max-w-5xl px-6 py-3 text-lg sm:text-xl lg:text-2xl'
                        : 'max-w-3xl px-4 py-2 text-xs sm:text-sm'
                    }`}
                  >
                    {currentSubtitle}
                  </p>
                </div>
              )}

              {/* Buffering / Auto-Retry Indicator while waiting for scene narration audio */}
              {(waitingForAudio || isStudentAudioRetrying) && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-slate-950/20">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-slate-950/85 px-4 py-2 text-xs font-semibold text-sky-100 shadow-2xl backdrop-blur">
                    <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                    <span>
                      {isStudentAudioRetrying ? 'Ses tekrar deneniyor...' : 'Ses yükleniyor...'}
                    </span>
                  </div>
                </div>
              )}

              {/* Student-mode audio error overlay with retry + optional silent continue */}
              {showStudentAudioErrorOverlay && (
                <div
                  className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex max-w-xs flex-col items-center gap-3 rounded-2xl border border-amber-400/40 bg-slate-950/92 px-5 py-4 text-center shadow-2xl">
                    <AlertCircle className="h-6 w-6 text-amber-400" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white">Ses yüklenemedi</p>
                      <p className="text-xs leading-relaxed text-slate-300">
                        Bağlantı veya yoğunluk nedeniyle bu sahnenin sesi alınamadı.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRetryActiveAudio}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-sky-400"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                        Tekrar Dene
                      </button>
                      <button
                        type="button"
                        onClick={handleContinueSilently}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                      >
                        Sessiz devam et
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Subtle Paused Indicator */}
              {!isPlaying && !showStudentAudioErrorOverlay && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-slate-950/20">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white shadow-2xl backdrop-blur">
                    <Play className="ml-1 h-7 w-7 fill-white" />
                  </div>
                </div>
              )}
            </div>
            </div>

            {/* Player Controls — hem normal hem tam ekranda sahnenin altında ayrı bölüm, videoyu kapatmaz */}
            {lessonMode ? (
              <div className="shrink-0 border-t border-slate-300/70 bg-[#F4F7FB]">
                <div className="mx-auto h-[3px] w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] overflow-hidden bg-slate-300/60">
                  <div
                    className="h-full transition-all duration-150"
                    style={{
                      width: `${progressPercent}%`,
                      backgroundColor: active.span.scene.accentColor,
                    }}
                  />
                </div>
                <div className="mx-auto flex w-full max-w-[min(94vw,calc((100dvh-118px)*16/9))] items-center justify-between gap-2 py-2">
                  {lessonNav ? (
                    <button
                      type="button"
                      onClick={lessonNav.onPrev}
                      disabled={!lessonNav.canPrev}
                      className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 text-xs font-bold text-slate-800 transition hover:bg-slate-200 disabled:opacity-40 sm:h-9 sm:px-3.5 sm:text-sm"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Geri</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-[#E9EEF5]/80 px-2 py-1">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-blue-600 px-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
                      title={isPlaying ? 'Duraklat' : 'Oynat'}
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                      <span>{isPlaying ? 'Duraklat' : 'Oynat'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-[#F8FAFC] text-slate-700 transition hover:bg-slate-200"
                      title={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                    >
                      {isMuted || volume === 0 ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSubtitles((s) => !s)}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                        showSubtitles
                          ? 'border-blue-500/50 bg-blue-50 text-blue-700'
                          : 'border-slate-300 bg-[#F8FAFC] text-slate-600 hover:bg-slate-200'
                      }`}
                      title="Altyazıyı göster/gizle"
                    >
                      <Captions className="h-3.5 w-3.5" />
                    </button>
                    <span className="hidden pl-1 font-mono text-[11px] font-semibold tabular-nums text-slate-600 sm:inline">
                      {formatTime(currentTime)} / {formatTime(totalDurationSec)}
                    </span>
                  </div>

                  {lessonNav ? (
                    <button
                      type="button"
                      onClick={lessonNav.onNext}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold text-white transition sm:h-9 sm:px-4 sm:text-sm ${
                        lessonNav.completed
                          ? 'bg-emerald-600 shadow-md shadow-emerald-600/20 hover:bg-emerald-700'
                          : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      <span>{lessonNav.nextLabel}</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-600 sm:hidden">
                      {formatTime(currentTime)} / {formatTime(totalDurationSec)}
                    </span>
                  )}
                </div>
              </div>
            ) : (
            <div
              className={`shrink-0 border-t border-slate-500/35 bg-[#263140] ${
                isFullscreen
                  ? 'px-3 py-1.5 sm:px-4 sm:py-2.5'
                  : inlineMode
                    ? 'px-2 py-2 sm:px-3 sm:py-2.5'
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
                  data-player-range="true"
                  min={0}
                  max={totalDurationSec}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  onPointerUp={(e) => {
                    e.currentTarget.blur();
                    playerRootRef.current?.focus({ preventScroll: true });
                  }}
                  aria-label="Video zaman çizelgesi"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>

              {/* Control buttons row */}
              <div className={`flex items-center justify-between gap-1 sm:gap-1.5 ${isFullscreen ? 'flex-nowrap overflow-x-auto sm:flex-wrap sm:gap-2' : inlineMode ? 'flex-nowrap overflow-x-auto' : 'flex-wrap gap-2'}`}>
                <div className={`flex items-center gap-1 ${inlineMode || isFullscreen ? 'shrink-0 flex-nowrap sm:flex-wrap' : 'flex-wrap'}`}>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-sky-500 text-slate-950 transition hover:bg-sky-400 ${inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'}`}
                    title={isPlaying ? 'Durdur (Space)' : 'Oynat (Space)'}
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToScene(active.span.index - 1)}
                    disabled={active.span.index === 0}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 disabled:opacity-40 ${inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'}`}
                    title="Önceki sahne"
                  >
                    <SkipBack className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime - 5)}
                    className={`shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'hidden h-8 w-8 sm:inline-flex' : 'inline-flex h-9 w-9'}`}
                    title="5 sn geri"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => seekTo(currentTime + 5)}
                    className={`shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'hidden h-8 w-8 sm:inline-flex' : 'inline-flex h-9 w-9'}`}
                    title="5 sn ileri"
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToScene(active.span.index + 1)}
                    disabled={active.span.index === spans.length - 1}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 disabled:opacity-40 ${inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'}`}
                    title="Sonraki sahne"
                  >
                    <SkipForward className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>

                  {/* Volume control */}
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'}`}
                    title={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                  >
                    {isMuted || volume === 0 ? <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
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

                  <span className="ml-0.5 whitespace-nowrap font-mono text-[10.5px] tabular-nums text-slate-300 sm:ml-1 sm:text-xs">
                    {formatTime(currentTime)}<span className="mx-0.5 text-slate-500 sm:mx-1">/</span>{formatTime(totalDurationSec)}
                  </span>
                </div>

                <div className={`flex items-center gap-1 ${inlineMode || isFullscreen ? 'shrink-0 flex-nowrap sm:flex-wrap' : 'flex-wrap'}`}>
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
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-50"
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
                      className="inline-flex h-7 min-w-[34px] shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 px-1.5 text-[11px] font-bold text-sky-300 transition hover:border-slate-700 hover:text-white sm:h-8 sm:min-w-[42px] sm:px-2 sm:text-xs"
                      title="Oynatma hızını değiştir"
                    >
                      {playbackRate}x
                    </button>
                  ) : (
                    <div className="flex shrink-0 items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-[11px]">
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
                    onClick={() => setShowSubtitles((s) => !s)}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg border transition ${
                      inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'
                    } ${
                      showSubtitles
                        ? 'border-sky-500/50 bg-sky-500/15 text-sky-300'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                    title="Anlatım altyazısını göster/gizle"
                  >
                    <Captions className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:bg-slate-800 ${
                      inlineMode && !isFullscreen ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-9 w-9'
                    }`}
                    title="Tam ekran (F)"
                  >
                    {isFullscreen ? <Minimize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                  </button>
                </div>
              </div>
            </div>
            )}
          </div>

          {!lessonMode && !inlineMode && (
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
