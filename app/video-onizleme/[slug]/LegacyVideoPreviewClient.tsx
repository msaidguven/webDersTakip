'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import {
  findTopicVideoPreviewBySlug,
  type LoadedTopicVideoPreview,
} from '@/app/src/video-preview/topicVideoRegistry';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';

const YzAraclariBty652Player = dynamic(
  () => import('@/app/src/video-preview/custom/yapay-zeka-araclari-bty652/YzAraclariBty652Player'),
  { ssr: false },
);

interface LegacyVideoPreviewClientProps {
  slug: string;
  isAdmin?: boolean;
}

export default function LegacyVideoPreviewClient({
  slug,
  isAdmin = false,
}: LegacyVideoPreviewClientProps) {
  const [loaded, setLoaded] = useState<LoadedTopicVideoPreview | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const isCustomBty652 = slug === 'yapay-zeka-araclari-bty652';
  const meta = isCustomBty652 ? null : findTopicVideoPreviewBySlug(slug);
  const error = !isCustomBty652 && !meta ? 'Bu slug ile kayıtlı eski video bulunamadı.' : loadError;

  useEffect(() => {
    if (isCustomBty652 || !meta) return;
    let cancelled = false;
    meta
      .load()
      .then((res) => {
        if (!cancelled) setLoaded(res);
      })
      .catch(() => {
        if (!cancelled) setLoadError('Eski video önizleme yüklenemedi.');
      });
    return () => {
      cancelled = true;
    };
  }, [isCustomBty652, meta]);

  if (isCustomBty652) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <YzAraclariBty652Player isAdmin={isAdmin} />
      </main>
    );
  }

  if (error) {
    return (
      <div className="mx-auto my-12 max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-medium text-rose-800">
        {error}
      </div>
    );
  }

  if (!loaded) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-slate-600">
        <Loader2 className="h-7 w-7 animate-spin text-sky-600" />
        <p className="text-sm font-medium">Video önizleme yükleniyor...</p>
      </div>
    );
  }

  return (
    <VideoPreviewPlayer
      project={loaded.project}
      sceneComponents={loaded.sceneComponents}
      hideStageCounter={loaded.hideStageCounter ?? true}
      hideSyncBadge={loaded.hideSyncBadge ?? true}
      defaultShowSubtitles={loaded.defaultShowSubtitles ?? true}
      enableTransitionSfx={loaded.enableTransitionSfx ?? true}
      defaultVoice={loaded.defaultVoice}
      aspectRatio={loaded.aspectRatio}
    />
  );
}
