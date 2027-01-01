'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { findNewVideoEntryBySlug } from '@/app/src/videos/registry';
import { VideoLessonPlayer } from '@/app/src/video-core/VideoLessonPlayer';
import type { VideoLessonDefinition, VideoLessonStatus } from '@/app/src/video-core/types';

interface VideoPreviewClientProps {
  slug: string;
  isAdmin: boolean;
  initialStatus: VideoLessonStatus;
  initialVoice?: string;
}

export default function VideoPreviewClient({
  slug,
  isAdmin,
  initialStatus,
  initialVoice,
}: VideoPreviewClientProps) {
  const [definition, setDefinition] = useState<VideoLessonDefinition | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const entry = findNewVideoEntryBySlug(slug);
    if (!entry) {
      setError('Bu slug ile kayıtlı yeni bir video bulunamadı.');
      return;
    }
    let cancelled = false;
    entry
      .load()
      .then((def) => {
        if (!cancelled) setDefinition(def);
      })
      .catch(() => {
        if (!cancelled) setError('Video yüklenemedi.');
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-medium text-rose-800">
        {error}
      </div>
    );
  }

  if (!definition) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-slate-600">
        <Loader2 className="h-7 w-7 animate-spin text-sky-600" />
        <p className="text-sm font-medium">Video önizleme yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h1 className="text-lg font-bold text-slate-900 sm:text-xl">{definition.title}</h1>
        <p className="text-xs text-slate-600 sm:text-sm">
          {definition.grade} · {definition.lesson}
          {definition.outcome ? ` · ${definition.outcome}` : ''}
        </p>
      </div>
      <VideoLessonPlayer
        definition={definition}
        previewMode
        isAdmin={isAdmin}
        initialStatus={initialStatus}
        initialVoice={initialVoice}
      />
    </div>
  );
}
