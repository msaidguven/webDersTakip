'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Play, Sparkles, Video, Volume2 } from 'lucide-react';
import type { LoadedTopicVideoPreview, TopicVideoPreviewMeta } from '../topicVideoRegistry';
import type { PreviewNarrationSegment } from '../types';
import { buildPreviewTtsHashPayload } from '../ttsHashPayload';
import dynamic from 'next/dynamic';
import { VideoPreviewPlayer } from './VideoPreviewPlayer';

const YzAraclariBty652Player = dynamic(
  () => import('../custom/yapay-zeka-araclari-bty652/YzAraclariBty652Player'),
  { ssr: false }
);

const R2_PUBLIC_BASE_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');
const R2_TTS_PREFIX = 'video-preview-tts';
const DEFAULT_AZURE_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
const DEFAULT_TTS_RATE = '-12%';

async function computeTtsHash(params: {
  voice: string;
  rate: string;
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

async function isSceneCachedInR2(params: {
  voice: string;
  rate: string;
  text: string;
  segments?: PreviewNarrationSegment[];
}): Promise<boolean> {
  if (!R2_PUBLIC_BASE_URL || typeof crypto === 'undefined' || !crypto.subtle) return false;
  try {
    const hash = await computeTtsHash(params);
    const res = await fetch(`${R2_PUBLIC_BASE_URL}/${R2_TTS_PREFIX}/${hash}.json`, {
      method: 'GET',
      cache: 'force-cache',
    });
    if (!res.ok) return false;
    const meta = (await res.json()) as { durationSec?: unknown };
    return typeof meta.durationSec === 'number' && meta.durationSec > 0;
  } catch {
    return false;
  }
}

interface TopicVideoInlinePlayerProps {
  meta: TopicVideoPreviewMeta;
  gradeName: string;
  lessonName: string;
  /** Incrementing this counter from outside (e.g. toolbar button) triggers immediate load & play. */
  playSignal?: number;
  isAdmin?: boolean;
}

export default function TopicVideoInlinePlayer({
  meta,
  gradeName,
  lessonName,
  playSignal = 0,
  isAdmin = false,
}: TopicVideoInlinePlayerProps) {
  const [activated, setActivated] = useState(false);
  const [loaded, setLoaded] = useState<LoadedTopicVideoPreview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ttsState, setTtsState] = useState<{
    running: boolean;
    done: number;
    total: number;
    finished: boolean;
    err: string | null;
  }>({ running: false, done: 0, total: meta.sceneCount, finished: false, err: null });

  const canBatchTts = Boolean(isAdmin || process.env.NODE_ENV === 'development');

  const isActivated = activated || playSignal > 0;
  const minutes = Math.max(1, Math.round(meta.durationSec / 60));

  const handleSynthesizeAllToR2 = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      if (ttsState.running) return;
      setTtsState({ running: true, done: 0, total: meta.sceneCount, finished: false, err: null });
      try {
        const resLoaded = loaded ?? (await meta.load());
        if (!loaded) setLoaded(resLoaded);
        const scenes = resLoaded.project.scenes;
        const voice = resLoaded.defaultVoice || DEFAULT_AZURE_VOICE;
        const rate = DEFAULT_TTS_RATE;
        let doneCount = 0;
        let failCount = 0;

        setTtsState({ running: true, done: 0, total: scenes.length, finished: false, err: null });

        for (const scene of scenes) {
          const text = (scene.narrationScript || '').trim();
          const segments = scene.narrationSegments;
          if (!text && (!segments || segments.length === 0)) {
            doneCount++;
            setTtsState({ running: true, done: doneCount, total: scenes.length, finished: false, err: null });
            continue;
          }

          const cached = await isSceneCachedInR2({ voice, rate, text, segments });
          if (!cached) {
            const resp = await fetch('/api/video-preview/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sceneId: scene.id,
                voice,
                rate,
                text,
                segments,
              }),
            });
            const data = (await resp.json()) as { ok?: boolean; error?: string };
            if (!resp.ok || !data.ok) {
              failCount++;
            }
          }
          doneCount++;
          setTtsState({
            running: true,
            done: doneCount,
            total: scenes.length,
            finished: false,
            err: failCount > 0 ? `${failCount} sahnede hata oluştu` : null,
          });
        }

        setTtsState({
          running: false,
          done: doneCount,
          total: scenes.length,
          finished: failCount === 0,
          err: failCount > 0 ? `${failCount} sahne seslendirilemedi.` : null,
        });
      } catch (err) {
        setTtsState((prev) => ({
          ...prev,
          running: false,
          finished: false,
          err: err instanceof Error ? err.message : 'Seslendirme başarısız.',
        }));
      }
    },
    [loaded, meta, ttsState.running]
  );

  const startLoading = useCallback(() => {
    setActivated(true);
    setError(null);
    if (loaded) return;
    meta
      .load()
      .then((res) => {
        setLoaded(res);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Video anlatım yüklenemedi.');
      });
  }, [loaded, meta]);

  useEffect(() => {
    if (!isActivated || loaded) return;
    let cancelled = false;
    meta
      .load()
      .then((res) => {
        if (!cancelled) setLoaded(res);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Video anlatım yüklenemedi.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isActivated, loaded, meta]);

  if (isActivated && loaded) {
    return (
      <VideoPreviewPlayer
        project={loaded.project}
        sceneComponents={loaded.sceneComponents}
        hideStageCounter={loaded.hideStageCounter}
        defaultVoice={loaded.defaultVoice}
        studentMode
        inlineMode
        autoPlay
      />
    );
  }

  if (meta.slug === 'yapay-zeka-araclari-bty652') {
    return (
      <YzAraclariBty652Player
        playSignal={playSignal}
        isAdmin={isAdmin}
      />
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-500/35 bg-[#303B4B] text-white shadow-xl">
      {/* Subtle grid & radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 20%, rgba(56, 189, 248, 0.22), transparent 52%), radial-gradient(circle at 82% 80%, rgba(129, 140, 248, 0.20), transparent 55%), linear-gradient(135deg, #263140 0%, #303B4B 55%, #3C4B60 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top badges */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-sky-400/35 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          Etkileşimli Video Ders
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {canBatchTts && (
            <button
              type="button"
              onClick={handleSynthesizeAllToR2}
              disabled={ttsState.running}
              title="Eksik sahneleri Azure TTS ile seslendirip R2'ye yükle"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/45 bg-emerald-950/85 px-3 py-1 text-[11px] font-bold text-emerald-200 backdrop-blur-md transition hover:bg-emerald-900/90 disabled:opacity-70"
            >
              {ttsState.running ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-300" aria-hidden="true" />
                  Seslendiriliyor ({ttsState.done}/{ttsState.total})
                </>
              ) : ttsState.finished ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  Tümü Sesli ({ttsState.total}/{ttsState.total})
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  {ttsState.err ? ttsState.err : 'Tümünü Seslendir (R2)'}
                </>
              )}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
            <Video className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
            {minutes} dk · {meta.sceneCount} Sahne
          </span>
        </div>
      </div>

      {/* Center clickable facade */}
      {isActivated && !error ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-sky-400" />
          <div>
            <p className="text-sm font-bold text-white sm:text-base">{meta.title}</p>
            <p className="mt-1 text-xs text-slate-300">Video ders hazırlanıyor...</p>
          </div>
        </div>
      ) : error ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4 text-center">
          <p className="max-w-md text-sm font-semibold text-rose-200">{error}</p>
          <button
            type="button"
            onClick={startLoading}
            className="rounded-xl border border-sky-400/50 bg-sky-500/20 px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-500/30"
          >
            Tekrar Dene
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={startLoading}
          aria-label={`${meta.title} video dersini oynat`}
          className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-4 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 text-slate-950 shadow-[0_0_35px_rgba(56,189,248,0.55)] transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
          <div className="max-w-lg">
            <p className="text-base font-extrabold tracking-tight text-white drop-shadow sm:text-xl">
              {meta.title}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">
              {gradeName} · {lessonName} · İzlemek için tıkla
            </p>
          </div>
        </button>
      )}
    </div>
  );
}
