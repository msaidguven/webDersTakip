'use client';
import React from 'react';
import Link from "@/app/src/components/AppLink";
import {
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { formatPlayerTime } from './timelineAdapter';
import type { PlayerBookmarkItem, PlayerSceneItem, TopicQuizLink } from './types';

interface LearningOverlayProps {
  activeScene: PlayerSceneItem | undefined;
  bookmarks: PlayerBookmarkItem[];
  selectedQuizOption: number | null;
  onSelectQuizOption: (sceneId: string, optionIdx: number) => void;
  onJumpToTime: (timeSec: number) => void;
  isVideoCompletedOverlayVisible: boolean;
  totalDurationSec: number;
  watchedPercentage: number;
  onDismissCompletionOverlay: () => void;
  onRestartVideo: () => void;
  topicQuizLink?: TopicQuizLink | null;
}

export const LearningOverlay: React.FC<LearningOverlayProps> = ({
  activeScene,
  bookmarks,
  selectedQuizOption,
  onSelectQuizOption,
  onJumpToTime,
  isVideoCompletedOverlayVisible,
  totalDurationSec,
  watchedPercentage,
  onDismissCompletionOverlay,
  onRestartVideo,
  topicQuizLink,
}) => {
  return (
    <div className="flex flex-col gap-3">
      {/* Video End Summary Card */}
      {isVideoCompletedOverlayVisible && (
        <div className="rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-50 to-cyan-50 p-4 shadow-sm dark:border-emerald-500/40 dark:from-emerald-950/40 dark:to-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-emerald-950 dark:text-emerald-200">
                  Dersi Tamamladın!
                </h2>
                <p className="mt-0.5 text-xs text-emerald-800 sm:text-sm dark:text-slate-300">
                  Toplam süre: <span className="font-mono font-bold">{formatPlayerTime(totalDurationSec)}</span> · İzleme ilerlemesi:{' '}
                  <span className="font-bold">%{Math.max(100, watchedPercentage)}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onRestartVideo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Baştan İzle
              </button>

              {topicQuizLink?.topicHref && (
                <Link
                  href={topicQuizLink.topicHref}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950"
                >
                  <span>Konu Testine Geç</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}

              <button
                type="button"
                onClick={onDismissCompletionOverlay}
                className="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-black/5 dark:text-slate-400 dark:hover:bg-white/5"
              >
                Kapat
              </button>
            </div>
          </div>

          {bookmarks.length > 0 && (
            <div className="mt-3 border-t border-emerald-200/80 pt-3 dark:border-emerald-500/20">
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Önemli Kavramlara Hızlı Dönüş
              </div>
              <div className="flex flex-wrap gap-1.5">
                {bookmarks.slice(0, 8).map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    onClick={() => onJumpToTime(bm.timeSec)}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Bookmark className="h-3 w-3 text-amber-500" />
                    <span>{bm.label}</span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {formatPlayerTime(bm.timeSec)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Active Scene Pedagogical Summary & Interactive Quiz Card */}
      {activeScene && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {activeScene.title}
            </h2>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {formatPlayerTime(activeScene.startSec)} – {formatPlayerTime(activeScene.endSec)}
            </span>
          </div>

          {activeScene.learningObjective && (
            <p className="mt-1.5 text-xs text-slate-700 sm:text-sm dark:text-cyan-200">
              <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                Öğrenme Amacı:{' '}
              </span>
              {activeScene.learningObjective}
            </p>
          )}

          {activeScene.highlights.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {activeScene.highlights.map((h) => {
                const relatedBm = bookmarks.find(
                  (b) =>
                    b.sceneId === activeScene.id &&
                    b.label.toLocaleLowerCase('tr-TR').includes(h.toLocaleLowerCase('tr-TR'))
                );
                return relatedBm ? (
                  <button
                    key={h}
                    type="button"
                    onClick={() => onJumpToTime(relatedBm.timeSec)}
                    className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 transition hover:border-cyan-400 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
                  >
                    {h} · {formatPlayerTime(relatedBm.timeSec)}
                  </button>
                ) : (
                  <span
                    key={h}
                    className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
                  >
                    {h}
                  </span>
                );
              })}
            </div>
          )}

          {activeScene.reinforcementQuestion && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                Pekiştirme Sorusu
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {activeScene.reinforcementQuestion.question}
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {activeScene.reinforcementQuestion.options.map((opt, idx) => {
                  const chosen = selectedQuizOption === idx;
                  const isCorrect = idx === activeScene.reinforcementQuestion!.correctIndex;
                  const showResult = selectedQuizOption !== null;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onSelectQuizOption(activeScene.id, idx)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition sm:text-sm ${
                        showResult && isCorrect
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-100'
                          : showResult && chosen && !isCorrect
                            ? 'border-rose-400 bg-rose-100 text-rose-950 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-100'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/60'
                      }`}
                    >
                      <span>{opt}</span>
                      {showResult && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {showResult && chosen && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedQuizOption !== null && (
                <p className="mt-2.5 text-xs text-emerald-800 sm:text-sm dark:text-emerald-200">
                  {activeScene.reinforcementQuestion.explanation}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
