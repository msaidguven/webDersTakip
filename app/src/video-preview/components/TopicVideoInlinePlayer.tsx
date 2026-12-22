'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Loader2, Play, Sparkles, Video } from 'lucide-react';
import type { LoadedTopicVideoPreview, TopicVideoPreviewMeta } from '../topicVideoRegistry';
import { VideoPreviewPlayer } from './VideoPreviewPlayer';

interface TopicVideoInlinePlayerProps {
  meta: TopicVideoPreviewMeta;
  gradeName: string;
  lessonName: string;
  /** Incrementing this counter from outside (e.g. toolbar button) triggers immediate load & play. */
  playSignal?: number;
}

export default function TopicVideoInlinePlayer({
  meta,
  gradeName,
  lessonName,
  playSignal = 0,
}: TopicVideoInlinePlayerProps) {
  const [activated, setActivated] = useState(false);
  const [loaded, setLoaded] = useState<LoadedTopicVideoPreview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isActivated = activated || playSignal > 0;
  const minutes = Math.max(1, Math.round(meta.durationSec / 60));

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

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#020617] text-white shadow-xl">
      {/* Subtle grid & radial glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 20%, rgba(56, 189, 248, 0.22), transparent 52%), radial-gradient(circle at 82% 80%, rgba(99, 102, 241, 0.22), transparent 55%), linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e1b4b 100%)',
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
      <div className="relative z-10 flex items-center justify-between gap-2 p-3 sm:p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-sky-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          Etkileşimli Video Ders
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
          <Video className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
          {minutes} dk · {meta.sceneCount} Sahne
        </span>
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
