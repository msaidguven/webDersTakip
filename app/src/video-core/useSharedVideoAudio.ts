'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { buildPreviewTtsHashPayload } from '@/app/src/video-preview/ttsHashPayload';
import { DEFAULT_VIDEO_TTS_RATE, type VideoWordTiming } from './types';

const R2_TTS_PREFIX = 'video-preview-tts';
const R2_PUBLIC_BASE_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

export interface SharedAudioSentence {
  id: string;
  text: string;
}

export interface SharedResolvedAudio {
  url: string;
  durationSec?: number;
  wordTimings?: VideoWordTiming[];
}

export interface UseSharedVideoAudioParams {
  sentences: SharedAudioSentence[];
  sceneIdPrefix: string;
  activeVoice: string;
  rate?: string;
  playing: boolean;
  muted: boolean;
  volume: number;
  speed: number;
  activeSentence: SharedAudioSentence | null;
  sentenceTimeSec: number;
  isPausedAfterSentence: boolean;
  /** Yalnızca R2'de varsa çekmek veya eksikse /api/video-preview/tts ile üretmek için (varsayılan: true) */
  allowOnDemandTts?: boolean;
  /** Admin görünümünde sayfa açılışında R2'deki mevcut sesleri salt-okunur kontrol eder (TTS tetiklemez). */
  probeR2OnMount?: boolean;
  /** Gerçek ses süresi ölçüldüğünde üst bileşenin tek timeline'ını doğrudan günceller. */
  onAudioDuration?: (sentenceId: string, durationSec: number) => void;
  /** R2/TTS yanıtında kelime zamanlaması geldiğinde üst bileşene iletir. */
  onAudioWordTimings?: (sentenceId: string, wordTimings: VideoWordTiming[]) => void;
}

async function computeTtsHash(voice: string, rate: string, text: string): Promise<string> {
  const payload = buildPreviewTtsHashPayload({ voice, rate, text });
  const encoded = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 24);
}

async function tryFetchFromR2(
  voice: string,
  rate: string,
  text: string,
): Promise<SharedResolvedAudio | null> {
  if (!R2_PUBLIC_BASE_URL || typeof crypto === 'undefined' || !crypto.subtle) return null;
  const trimmed = text.trim();
  if (!trimmed) return null;
  try {
    const hash = await computeTtsHash(voice, rate, trimmed);
    const metaRes = await fetch(`${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`, {
      method: 'GET',
      cache: 'no-cache',
    });
    if (!metaRes.ok) return null;
    const meta = (await metaRes.json()) as {
      audioKey?: string;
      durationSec?: number;
      wordTimings?: unknown;
    };
    if (typeof meta.audioKey === 'string' && meta.audioKey.trim()) {
      return {
        url: `${R2_PUBLIC_BASE_URL}/${meta.audioKey.replace(/^\/+/, '')}`,
        durationSec:
          typeof meta.durationSec === 'number' && meta.durationSec > 0
            ? meta.durationSec
            : undefined,
        wordTimings: Array.isArray(meta.wordTimings)
          ? (meta.wordTimings as VideoWordTiming[])
          : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function useSharedVideoAudio({
  sentences,
  sceneIdPrefix,
  activeVoice,
  rate = DEFAULT_VIDEO_TTS_RATE,
  playing,
  muted,
  volume,
  speed,
  activeSentence,
  sentenceTimeSec,
  isPausedAfterSentence,
  allowOnDemandTts = true,
  probeR2OnMount = false,
  onAudioDuration,
  onAudioWordTimings,
}: UseSharedVideoAudioParams) {
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlsRef = useRef<Record<string, string>>({});
  const failedAudioRef = useRef<Set<string>>(new Set());
  const inFlightAudioRef = useRef<Record<string, Promise<SharedResolvedAudio | null>>>({});
  const preloadedAudioElsRef = useRef<Record<string, HTMLAudioElement>>({});
  const warmStartedRef = useRef<Record<string, boolean>>({});
  const activeAudioKeyRef = useRef<string | null>(null);
  const pendingSeekSecRef = useRef<number | null>(null);

  const [audioTick, setAudioTick] = useState(0);
  const [audioDurations, setAudioDurations] = useState<Record<string, number>>({});
  const [cachedKeysByVoice, setCachedKeysByVoice] = useState<Record<string, Record<string, true>>>({});
  const [isBuffering, setIsBuffering] = useState(false);

  const recordResolvedAudio = useCallback(
    (cacheKey: string, sentenceId: string, resolved: SharedResolvedAudio, preloadAudio = true) => {
      const voiceKey = cacheKey.slice(0, cacheKey.indexOf('|'));
      audioUrlsRef.current[cacheKey] = resolved.url;
      if (preloadAudio && !preloadedAudioElsRef.current[cacheKey]) {
        const pre = new Audio();
        pre.preload = 'auto';
        pre.src = resolved.url;
        preloadedAudioElsRef.current[cacheKey] = pre;
      }
      if (typeof resolved.durationSec === 'number' && resolved.durationSec > 0) {
        setAudioDurations((prev) =>
          prev[sentenceId] === resolved.durationSec
            ? prev
            : { ...prev, [sentenceId]: resolved.durationSec! },
        );
        onAudioDuration?.(sentenceId, resolved.durationSec);
      }
      if (resolved.wordTimings && resolved.wordTimings.length > 0) {
        onAudioWordTimings?.(sentenceId, resolved.wordTimings);
      }
      setCachedKeysByVoice((prev) => {
        if (prev[voiceKey]?.[sentenceId]) return prev;
        return {
          ...prev,
          [voiceKey]: {
            ...(prev[voiceKey] || {}),
            [sentenceId]: true,
          },
        };
      });
      setAudioTick((n) => n + 1);
    },
    [onAudioDuration, onAudioWordTimings],
  );

  const ensureSentenceAudio = useCallback(
    async (sentence: SharedAudioSentence, targetVoice: string): Promise<SharedResolvedAudio | null> => {
      const cacheKey = `${targetVoice}|${sentence.id}`;
      const existingUrl = audioUrlsRef.current[cacheKey];
      if (existingUrl) {
        return { url: existingUrl, durationSec: audioDurations[sentence.id] };
      }

      const pending = inFlightAudioRef.current[cacheKey];
      if (pending) return pending;

      const job = (async (): Promise<SharedResolvedAudio | null> => {
        const r2Hit = await tryFetchFromR2(targetVoice, rate, sentence.text);
        if (r2Hit) {
          recordResolvedAudio(cacheKey, sentence.id, r2Hit);
          return r2Hit;
        }

        if (!allowOnDemandTts) {
          failedAudioRef.current.add(cacheKey);
          setAudioTick((n) => n + 1);
          return null;
        }

        try {
          const payloadBody = JSON.stringify({
            sceneId: `${sceneIdPrefix}-${sentence.id}`,
            voice: targetVoice,
            rate,
            text: sentence.text,
          });
          let res = await fetch('/api/video-preview/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payloadBody,
          });
          if (res.status === 429) {
            await new Promise((resolve) => setTimeout(resolve, 1800));
            res = await fetch('/api/video-preview/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: payloadBody,
            });
          }
          if (!res.ok) {
            if (res.status !== 429) {
              failedAudioRef.current.add(cacheKey);
              setAudioTick((n) => n + 1);
            }
            return null;
          }

          const data = (await res.json()) as {
            audioUrl?: string;
            audioBase64?: string;
            durationSec?: number;
            wordTimings?: unknown;
          };

          let url: string | null = null;
          if (data.audioUrl) {
            url = data.audioUrl;
          } else if (data.audioBase64) {
            const bin = atob(data.audioBase64);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
          }
          if (!url) return null;

          const resolved: SharedResolvedAudio = {
            url,
            durationSec:
              typeof data.durationSec === 'number' && data.durationSec > 0
                ? data.durationSec
                : undefined,
            wordTimings: Array.isArray(data.wordTimings)
              ? (data.wordTimings as VideoWordTiming[])
              : undefined,
          };
          recordResolvedAudio(cacheKey, sentence.id, resolved);
          return resolved;
        } catch {
          failedAudioRef.current.add(cacheKey);
          setAudioTick((n) => n + 1);
          return null;
        }
      })();

      inFlightAudioRef.current[cacheKey] = job;
      try {
        return await job;
      } finally {
        delete inFlightAudioRef.current[cacheKey];
      }
    },
    [allowOnDemandTts, audioDurations, rate, recordResolvedAudio, sceneIdPrefix],
  );

  // Cleanup blob URLs on unmount
  useEffect(() => {
    const urls = audioUrlsRef.current;
    return () => {
      for (const url of Object.values(urls)) {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
      }
    };
  }, []);

  const activeSentenceId = activeSentence?.id ?? null;

  // Admin görünümünde sayfa açıldığında R2'de hangi cümlelerin zaten hazır olduğunu salt-okunur kontrol et (TTS tetiklemez).
  useEffect(() => {
    if (!probeR2OnMount || sentences.length === 0 || !R2_PUBLIC_BASE_URL) return;
    let cancelled = false;
    const runProbe = async () => {
      for (let i = 0; i < sentences.length; i += 6) {
        if (cancelled) break;
        const batch = sentences.slice(i, i + 6);
        await Promise.all(
          batch.map(async (s) => {
            const key = `${activeVoice}|${s.id}`;
            if (audioUrlsRef.current[key]) return;
            const r2Hit = await tryFetchFromR2(activeVoice, rate, s.text);
            if (!cancelled && r2Hit) {
              recordResolvedAudio(key, s.id, r2Hit, false);
            }
          }),
        );
      }
    };
    void runProbe();
    return () => {
      cancelled = true;
    };
  }, [probeR2OnMount, activeVoice, rate, sentences, recordResolvedAudio]);

  // Arka planda kalan cümleleri sırayla önceden yükle (nazik eşzamanlılık: 2 istek)
  useEffect(() => {
    if (!playing || muted || sentences.length === 0) return;
    const warmMap = warmStartedRef.current;
    if (warmMap[activeVoice]) return;
    warmMap[activeVoice] = true;

    let cancelled = false;
    const runBackgroundPreload = async () => {
      const startIdx = Math.max(
        0,
        activeSentenceId ? sentences.findIndex((s) => s.id === activeSentenceId) : 0,
      );
      const order = [...sentences.slice(startIdx), ...sentences.slice(0, startIdx)];
      for (let i = 0; i < order.length; i += 2) {
        if (cancelled) break;
        const batch = order.slice(i, i + 2);
        await Promise.all(
          batch.map((s) => {
            const key = `${activeVoice}|${s.id}`;
            if (audioUrlsRef.current[key] || failedAudioRef.current.has(key)) {
              return Promise.resolve(null);
            }
            return ensureSentenceAudio(s, activeVoice);
          }),
        );
      }
    };
    void runBackgroundPreload();
    return () => {
      cancelled = true;
    };
  }, [playing, muted, activeVoice, activeSentenceId, sentences, ensureSentenceAudio]);

  // Tekil ses / zaman çizelgesi senkronizasyonu: ses hazır değilse oynatıcı bekler (isBuffering)
  useEffect(() => {
    const audioEl = audioElRef.current;
    if (!audioEl) return;

    audioEl.volume = muted ? 0 : volume;
    audioEl.muted = muted;

    if (!playing || !activeSentence || muted || volume <= 0 || isPausedAfterSentence) {
      if (!audioEl.paused) audioEl.pause();
      if (isBuffering) requestAnimationFrame(() => setIsBuffering(false));
      return;
    }

    const cacheKey = `${activeVoice}|${activeSentence.id}`;
    const url = audioUrlsRef.current[cacheKey];
    const failed = failedAudioRef.current.has(cacheKey);

    if (failed) {
      if (!audioEl.paused) audioEl.pause();
      if (isBuffering) requestAnimationFrame(() => setIsBuffering(false));
      return;
    }

    if (!url) {
      if (!audioEl.paused) audioEl.pause();
      if (!isBuffering) requestAnimationFrame(() => setIsBuffering(true));
      void ensureSentenceAudio(activeSentence, activeVoice).then((res) => {
        if (!res) failedAudioRef.current.add(cacheKey);
        setAudioTick((n) => n + 1);
      });
      return;
    }

    audioEl.playbackRate = speed;

    if (activeAudioKeyRef.current !== cacheKey) {
      activeAudioKeyRef.current = cacheKey;
      pendingSeekSecRef.current = sentenceTimeSec > 0.15 ? Math.max(0, sentenceTimeSec) : null;
      audioEl.src = url;
      if (audioEl.readyState < 2) {
        if (!isBuffering) requestAnimationFrame(() => setIsBuffering(true));
      } else if (isBuffering) {
        requestAnimationFrame(() => setIsBuffering(false));
      }
      audioEl.play().catch(() => {});
    } else {
      const drift = Math.abs(audioEl.currentTime - sentenceTimeSec);
      if (drift > 0.45 && Number.isFinite(sentenceTimeSec) && audioEl.readyState >= 2) {
        try {
          audioEl.currentTime = Math.max(0, sentenceTimeSec);
        } catch {
          // ignore
        }
      }
      if (audioEl.readyState >= 2 && isBuffering) {
        requestAnimationFrame(() => setIsBuffering(false));
      }
      if (audioEl.paused && audioEl.readyState >= 2) {
        audioEl.play().catch(() => {});
      }
    }
  }, [
    playing,
    muted,
    volume,
    speed,
    activeVoice,
    isBuffering,
    activeSentence,
    sentenceTimeSec,
    isPausedAfterSentence,
    audioTick,
    ensureSentenceAudio,
  ]);

  const cachedCountForVoice = cachedKeysByVoice[activeVoice]
    ? Object.keys(cachedKeysByVoice[activeVoice]).length
    : 0;

  const audioElementProps = {
    ref: audioElRef,
    preload: 'auto' as const,
    onLoadedMetadata: () => {
      const el = audioElRef.current;
      const pending = pendingSeekSecRef.current;
      if (el && pending !== null) {
        pendingSeekSecRef.current = null;
        try {
          el.currentTime = pending;
        } catch {
          // ignore
        }
      }
    },
    onCanPlay: () => {
      setIsBuffering(false);
      if (playing && !muted && volume > 0 && !isPausedAfterSentence) {
        audioElRef.current?.play().catch(() => {});
      }
    },
    onCanPlayThrough: () => {
      setIsBuffering(false);
    },
    onLoadedData: () => {
      setIsBuffering(false);
    },
    onPlaying: () => {
      setIsBuffering(false);
    },
    onTimeUpdate: () => {
      setIsBuffering(false);
    },
    onWaiting: () => {
      if (playing && !muted && !isPausedAfterSentence) {
        setIsBuffering(true);
      }
    },
    onError: () => {
      setIsBuffering(false);
    },
  };

  return {
    audioElRef,
    audioElementProps,
    audioDurations,
    isBuffering,
    cachedCountForVoice,
    ensureSentenceAudio,
    registerExternalAudio: recordResolvedAudio,
  };
}
