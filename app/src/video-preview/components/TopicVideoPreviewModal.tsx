'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import type { LoadedTopicVideoPreview, TopicVideoPreviewMeta } from '../topicVideoRegistry';
import { VideoPreviewPlayer } from './VideoPreviewPlayer';

interface TopicVideoPreviewModalProps {
  meta: TopicVideoPreviewMeta;
  onClose: () => void;
}

export default function TopicVideoPreviewModal({ meta, onClose }: TopicVideoPreviewModalProps) {
  const [loaded, setLoaded] = useState<LoadedTopicVideoPreview | null>(null);
  const [error, setError] = useState<string | null>(null);

  useDismissOnBack(true, onClose);

  useEffect(() => {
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
  }, [meta]);

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-[#020617]"
      role="dialog"
      aria-modal="true"
      aria-label={`${meta.title} Video Ders`}
    >
      {loaded ? (
        <VideoPreviewPlayer
          project={loaded.project}
          sceneComponents={loaded.sceneComponents}
          aspectRatio={loaded.aspectRatio}
          hideStageCounter={loaded.hideStageCounter}
          defaultVoice={loaded.defaultVoice}
          defaultShowSubtitles={loaded.defaultShowSubtitles}
          enableTransitionSfx={loaded.enableTransitionSfx}
          studentMode
          onClose={onClose}
        />
      ) : (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-slate-200">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="fixed right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          {error ? (
            <div className="max-w-md rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-center text-sm text-rose-200">
              <p className="font-semibold">{error}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Konu Sayfasına Dön
              </button>
            </div>
          ) : (
            <>
              <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
              <div className="text-center">
                <p className="text-sm font-bold text-white">{meta.title}</p>
                <p className="mt-1 text-xs text-slate-400">Etkileşimli video ders hazırlanıyor...</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
