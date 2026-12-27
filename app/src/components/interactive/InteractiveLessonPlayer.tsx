'use client';

// Etkileşimli ders yönlendiricisi (v1 → v2 → v3 versiyonlu mimari).
// /api/interactive-lesson yanıtındaki `version` alanına göre uygun oynatıcıyı yükler:
// - version === 3 → PlayerV3 (Atom Keşif Dünyası)
// - version === 2 → PlayerV2 (oyunlaştırılmış yeni deneyim)
// - version === 1 (veya tanımsız) → InteractiveLessonPlayerV1 (mevcut v1 oynatıcı, hiç bozulmadan)
import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { Loader2, X } from 'lucide-react';
import { retryDynamicImport } from '@/app/src/lib/dynamicRetry';
import type { HydratedLesson } from '@/app/src/lib/interactiveLesson/types';
import { isHydratedV2, type HydratedLessonV2 } from '@/app/src/lib/interactiveLesson/typesV2';
import { isHydratedV3, type HydratedLessonV3 } from '@/app/src/lib/interactiveLesson/typesV3';
import { isHydratedV4Video, type HydratedLessonV4Video } from '@/app/src/lib/interactiveLesson/typesV4Video';
import { resolveTopicSimulation } from '@/app/src/lib/topicSimulations';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { InteractiveLessonErrorBoundary } from './InteractiveLessonErrorBoundary';

const SimulationModal = dynamic(() => import('@/app/src/components/SimulationModal'), { ssr: false });

function PlayerChunkLoading() {
  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#171440] p-6 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Etkileşimli ders oynatıcısı yükleniyor"
    >
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-sky-300" aria-label="Yükleniyor" />
        <p className="text-sm font-bold text-sky-100">Oynatıcı açılıyor…</p>
      </div>
    </div>
  );
}

const PlayerV1 = dynamic(() => retryDynamicImport(() => import('./InteractiveLessonPlayerV1')), {
  ssr: false,
  loading: PlayerChunkLoading,
});
const PlayerV2 = dynamic(() => retryDynamicImport(() => import('./v2/PlayerV2')), {
  ssr: false,
  loading: PlayerChunkLoading,
});
const PlayerV3 = dynamic(() => retryDynamicImport(() => import('./v3/PlayerV3')), {
  ssr: false,
  loading: PlayerChunkLoading,
});
const VideoInteractiveLessonPlayer = dynamic(
  () => retryDynamicImport(() => import('./v2-video/VideoInteractiveLessonPlayer')),
  { ssr: false, loading: PlayerChunkLoading },
);

type Props = { topicId: number; topicTitle?: string; eyebrowText?: string; adminPreview?: boolean; onClose: () => void };
type LoadedLesson = (HydratedLesson & { version?: 1 }) | HydratedLessonV2 | HydratedLessonV3 | HydratedLessonV4Video;

export default function InteractiveLessonPlayer({ topicId, topicTitle, eyebrowText, adminPreview = false, onClose }: Props) {
  useDismissOnBack(true, onClose);
  const [lesson, setLesson] = useState<LoadedLesson | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [simOpen, setSimOpen] = useState(false);

  const simulation = useMemo(
    () => resolveTopicSimulation({ topicId, topicTitle: topicTitle ?? '', eyebrowText }),
    [topicId, topicTitle, eyebrowText],
  );

  useEffect(() => {
    const controller = new AbortController();
    const qs = adminPreview ? '&preview=1' : '';
    fetch(`/api/interactive-lesson?topicId=${topicId}${qs}`, { signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as ({ error?: string } & Partial<LoadedLesson>) | null;
        if (!res.ok || !data) {
          throw new Error(data?.error || 'Etkileşimli ders şu an yüklenemedi. Lütfen tekrar dene.');
        }
        setError(null);
        setLesson(data as LoadedLesson);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Etkileşimli ders yüklenemedi');
      });
    return () => controller.abort();
  }, [adminPreview, topicId, reloadTick]);

  if (lesson) {
    return (
      <>
        <InteractiveLessonErrorBoundary onClose={onClose} resetKey={`${topicId}-${reloadTick}`}>
          {isHydratedV4Video(lesson) ? (
            <VideoInteractiveLessonPlayer
              topicId={topicId}
              topicTitle={lesson.topicTitle || topicTitle || 'Etkileşimli Ders'}
              topicPath={lesson.topicRoute}
              eyebrowText={eyebrowText}
              introSummary={lesson.introSummary}
              introOutcomes={lesson.introOutcomes}
              steps={lesson.steps}
              onClose={onClose}
            />
          ) : isHydratedV3(lesson) ? (
            <PlayerV3
              lesson={lesson}
              onClose={onClose}
              simulationTitle={simulation?.title}
              onOpenSimulation={simulation ? () => setSimOpen(true) : undefined}
            />
          ) : isHydratedV2(lesson) ? (
            <PlayerV2
              lesson={lesson}
              onClose={onClose}
              simulationTitle={simulation?.title}
              onOpenSimulation={simulation ? () => setSimOpen(true) : undefined}
            />
          ) : (
            <PlayerV1
              topicId={topicId}
              onClose={onClose}
              initialLesson={lesson}
              simulationTitle={simulation?.title}
              onOpenSimulation={simulation ? () => setSimOpen(true) : undefined}
            />
          )}
        </InteractiveLessonErrorBoundary>
        {simOpen && simulation && (
          <SimulationModal
            title={simulation.title}
            subtitle={simulation.subtitle}
            src={simulation.src}
            onClose={() => setSimOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#171440] p-6 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Etkileşimli ders yükleniyor"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Kapat"
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      {error ? (
        <div className="max-w-md space-y-4 text-center">
          <p className="text-lg font-bold text-rose-200">{error}</p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setReloadTick((n) => n + 1);
              }}
              className="rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-extrabold text-slate-950"
            >
              Tekrar Dene
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white/15 px-5 py-2.5 text-sm font-extrabold text-white"
            >
              Kapat
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-sky-300" aria-label="Yükleniyor" />
          <p className="text-sm font-bold text-sky-100">Ders hazırlanıyor…</p>
        </div>
      )}
    </div>
  );
}
