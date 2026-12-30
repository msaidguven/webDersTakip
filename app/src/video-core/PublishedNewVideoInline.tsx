'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { findNewVideoEntryBySlug } from '@/app/src/videos/registry';
import { VideoLessonPlayer } from './VideoLessonPlayer';
import type { VideoLessonDefinition } from './types';

interface PublishedNewVideoInlineProps {
  slug: string;
  voice?: string;
  playSignal?: number;
  isAdmin?: boolean;
}

export default function PublishedNewVideoInline({
  slug,
  voice,
  playSignal = 0,
  isAdmin = false,
}: PublishedNewVideoInlineProps) {
  const [definition, setDefinition] = useState<VideoLessonDefinition | null>(null);
  const [error, setError] = useState(false);

  const entry = findNewVideoEntryBySlug(slug);

  useEffect(() => {
    if (!entry) return;
    let cancelled = false;
    entry
      .load()
      .then((def) => {
        if (!cancelled) setDefinition(def);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [entry]);

  if (!entry || error) return null;

  if (!definition) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-600">
        <Loader2 className="h-6 w-6 animate-spin text-sky-600" />
      </div>
    );
  }

  return (
    <VideoLessonPlayer
      definition={definition}
      previewMode={false}
      isAdmin={isAdmin}
      initialStatus="published"
      initialVoice={voice}
      playSignal={playSignal}
    />
  );
}
