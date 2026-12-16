'use client';
import React, { useState } from 'react';
import { Bookmark, CheckCircle2, ListVideo, Plus, StickyNote, Trash2 } from 'lucide-react';
import { formatPlayerTime } from './timelineAdapter';
import type { PlayerBookmarkItem, PlayerSceneItem, StudentLearningNote } from './types';

interface SceneNavigatorProps {
  scenes: PlayerSceneItem[];
  bookmarks: PlayerBookmarkItem[];
  activeSceneIndex: number;
  completedSceneIds: string[];
  totalDurationSec: number;
  currentSec: number;
  notes: StudentLearningNote[];
  onJumpToScene: (index: number) => void;
  onJumpToTime: (timeSec: number) => void;
  onAddNote: (text: string) => void;
  onDeleteNote: (noteId: string) => void;
}

type NavigatorTab = 'scenes' | 'concepts' | 'notes';

export const SceneNavigator: React.FC<SceneNavigatorProps> = ({
  scenes,
  bookmarks,
  activeSceneIndex,
  completedSceneIds,
  totalDurationSec,
  currentSec,
  notes,
  onJumpToScene,
  onJumpToTime,
  onAddNote,
  onDeleteNote,
}) => {
  const [activeTab, setActiveTab] = useState<NavigatorTab>('scenes');
  const [noteDraft, setNoteDraft] = useState('');

  const completedSet = new Set(completedSceneIds);

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteDraft('');
  };

  return (
    <aside className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none">
      {/* Tabs */}
      <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => setActiveTab('scenes')}
          className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold transition ${
            activeTab === 'scenes'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <ListVideo className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>Sahneler ({scenes.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('concepts')}
          className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold transition ${
            activeTab === 'concepts'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5 text-amber-500" />
          <span>Kavram ({bookmarks.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('notes')}
          className={`flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold transition ${
            activeTab === 'notes'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          <StickyNote className="h-3.5 w-3.5 text-emerald-500" />
          <span>Not ({notes.length})</span>
        </button>
      </div>

      {/* Tab 1: Scenes */}
      {activeTab === 'scenes' && (
        <>
          <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span>{completedSceneIds.length} / {scenes.length} sahne tamamlandı</span>
            <span className="font-mono">Toplam {formatPlayerTime(totalDurationSec)}</span>
          </div>

          <div className="flex max-h-[520px] flex-col gap-2 overflow-y-auto pr-1">
            {scenes.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              const isDone = completedSet.has(scene.id);
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => onJumpToScene(idx)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    isActive
                      ? 'border-cyan-500 bg-cyan-50/90 dark:border-cyan-400 dark:bg-cyan-500/15'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                          isDone
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : isActive
                              ? 'bg-cyan-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                              : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                      </span>
                      <span
                        className={`text-xs font-bold sm:text-sm ${
                          isActive
                            ? 'text-cyan-900 dark:text-cyan-200'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {scene.title}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {formatPlayerTime(scene.startSec)} · {Math.round(scene.durationSec)}s
                    </span>
                  </div>
                  {scene.learningObjective && (
                    <p className="mt-1.5 pl-7 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {scene.learningObjective}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Tab 2: Key Concepts / Bookmarks */}
      {activeTab === 'concepts' && (
        <div className="flex max-h-[520px] flex-col gap-2 overflow-y-auto pr-1">
          {bookmarks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Bu ders için işaretlenmiş kavram zaman damgası bulunmuyor.
            </div>
          ) : (
            bookmarks.map((bm) => (
              <button
                key={bm.id}
                type="button"
                onClick={() => onJumpToTime(bm.timeSec)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-amber-400 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-amber-500/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-amber-200">
                    {bm.label}
                  </span>
                  <span className="shrink-0 rounded-md bg-amber-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                    {formatPlayerTime(bm.timeSec)}
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                  {bm.sceneTitle}
                </div>
                {bm.description && (
                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {bm.description}
                  </p>
                )}
              </button>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Student Learning Notes */}
      {activeTab === 'notes' && (
        <div className="flex flex-col gap-3">
          <form onSubmit={handleSubmitNote} className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Zaman damgası</span>
              <span className="font-mono font-bold text-cyan-700 dark:text-cyan-300">
                {formatPlayerTime(currentSec)}
              </span>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                maxLength={280}
                placeholder="Bu anla ilgili kısa not al…"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="submit"
                disabled={!noteDraft.trim()}
                aria-label="Not ekle"
                className="inline-flex items-center justify-center rounded-xl bg-cyan-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-cyan-500 disabled:opacity-40 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-1">
            {notes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Henüz not eklemedin. Önemli gördüğün anlarda kısa notlar alabilirsin.
              </div>
            ) : (
              notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToTime(n.timeSec)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-cyan-700 hover:underline dark:text-cyan-300"
                    >
                      <span className="rounded bg-cyan-100 px-1.5 py-0.5 font-mono dark:bg-cyan-500/20">
                        {formatPlayerTime(n.timeSec)}
                      </span>
                      <span className="truncate">{n.sceneTitle}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(n.id)}
                      aria-label="Notu sil"
                      className="rounded p-1 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-800 dark:text-slate-200">{n.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
