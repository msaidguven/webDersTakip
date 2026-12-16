'use client';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ListVideo, Play, RotateCcw } from 'lucide-react';
import ThemeToggle from '@/app/src/components/ThemeToggle';
import type { StudioProject } from '../types/scenePlan';
import { LearningOverlay } from './player/LearningOverlay';
import { PlayerControls } from './player/PlayerControls';
import { PlayerTimeline } from './player/PlayerTimeline';
import { PlayerVideo, type PlayerEngineHandle } from './player/PlayerVideo';
import {
  fetchServerVideoProgress,
  loadLocalVideoProgress,
  mergeVideoProgress,
  persistServerVideoProgress,
  saveLocalVideoProgress,
} from './player/progressService';
import { SceneNavigator } from './player/SceneNavigator';
import { SubtitleRenderer } from './player/SubtitleRenderer';
import {
  buildPlayerTimelineFromProject,
  chunkWordsForPlayerSubtitle,
  findActiveSceneIndexAtTime,
  formatPlayerTime,
  resolveActiveSubtitleState,
} from './player/timelineAdapter';
import type {
  PlaybackSpeedOption,
  PlayerSourceMode,
  PlayerSubtitleMode,
  StudentLearningNote,
  StudentVideoProgressRecord,
  TopicQuizLink,
} from './player/types';

export interface StudentScenePlayerProps {
  project: StudioProject;
  videoId?: string;
  renderedVideoUrl?: string | null;
  isDraftPreview?: boolean;
  topicQuizLink?: TopicQuizLink | null;
}

const PROGRESS_SAVE_INTERVAL_SEC = 8;

export const StudentScenePlayer: React.FC<StudentScenePlayerProps> = ({
  project,
  videoId,
  renderedVideoUrl = null,
  isDraftPreview = false,
  topicQuizLink = null,
}) => {
  const effectiveVideoId = videoId || project.project.id || 'default-studio-video';

  const engineRef = useRef<PlayerEngineHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const isAuthenticatedRef = useRef(false);
  const lastSavedPositionRef = useRef<number>(-1);
  const lastSavedAtMsRef = useRef<number>(0);

  const { alignedProject, scenes, bookmarks, totalDurationSec: plannedDurationSec } = useMemo(
    () => buildPlayerTimelineFromProject(project),
    [project]
  );

  const [measuredMp4DurationSec, setMeasuredMp4DurationSec] = useState<number | null>(null);
  const totalDurationSec = useMemo(
    () =>
      measuredMp4DurationSec && measuredMp4DurationSec > 0
        ? Math.max(measuredMp4DurationSec, plannedDurationSec)
        : plannedDurationSec,
    [measuredMp4DurationSec, plannedDurationSec]
  );

  const fps = alignedProject.project.fps || 30;
  const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));
  const hasMp4Option = Boolean(renderedVideoUrl);

  const [preferredSourceMode, setPreferredSourceMode] = useState<PlayerSourceMode | null>(null);
  const sourceMode: PlayerSourceMode = renderedVideoUrl
    ? (preferredSourceMode ?? 'mp4')
    : 'remotion';
  const [currentSec, setCurrentSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<PlaybackSpeedOption>(1);
  const [volume, setVolume] = useState(0.95);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSceneList, setShowSceneList] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(true);

  const hasAnySubtitles = useMemo(
    () => scenes.some((s) => s.wordTimings.length > 0 || s.sentenceTimings.length > 0),
    [scenes]
  );
  const hasAnyHighlights = useMemo(() => scenes.some((s) => s.highlights.length > 0), [scenes]);

  const [subtitleMode, setSubtitleMode] = useState<PlayerSubtitleMode>(() =>
    hasAnySubtitles ? (hasAnyHighlights ? 'concept-highlight' : 'word-highlight') : 'off'
  );

  const [completedSceneIds, setCompletedSceneIds] = useState<string[]>([]);
  const [watchedPercentage, setWatchedPercentage] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCompletionCard, setShowCompletionCard] = useState(false);
  const [resumePromptSec, setResumePromptSec] = useState<number | null>(null);
  const [notes, setNotes] = useState<StudentLearningNote[]>([]);
  const [quizChoicesByScene, setQuizChoicesByScene] = useState<Record<string, number>>({});

  const activeSceneIndex = useMemo(
    () => findActiveSceneIndexAtTime(scenes, currentSec, totalDurationSec),
    [scenes, currentSec, totalDurationSec]
  );
  const activeScene = scenes[activeSceneIndex];

  const activeSceneWordChunks = useMemo(
    () => (activeScene ? chunkWordsForPlayerSubtitle(activeScene.wordTimings) : []),
    [activeScene]
  );

  // MP4 modunda kendi SubtitleRenderer katmanımızı gösteririz; Remotion modunda SyncOverlayLayer zaten sahnenin içinde
  const subtitleState = useMemo(() => {
    if (sourceMode !== 'mp4') return null;
    return resolveActiveSubtitleState(activeScene, activeSceneWordChunks, currentSec, subtitleMode);
  }, [sourceMode, activeScene, activeSceneWordChunks, currentSec, subtitleMode]);

  const effectiveRemotionProject = useMemo<StudioProject>(
    () => ({
      ...alignedProject,
      audio: {
        ...alignedProject.audio,
        volume: isMuted ? 0 : volume,
      },
    }),
    [alignedProject, isMuted, volume]
  );

  // Load initial progress (localStorage + Supabase merge)
  useEffect(() => {
    let cancelled = false;

    const initProgress = async () => {
      const local = loadLocalVideoProgress(effectiveVideoId);
      const serverRes = await fetchServerVideoProgress(effectiveVideoId);
      if (cancelled) return;

      isAuthenticatedRef.current = serverRes.authenticated;
      const merged = mergeVideoProgress(local, serverRes.progress);
      if (!merged) return;

      setCompletedSceneIds(merged.completedSceneIds || []);
      setWatchedPercentage(merged.watchedPercentage || 0);
      setIsCompleted(Boolean(merged.completed));
      setNotes(merged.notes || []);

      if (merged.lastPosition >= 3 && merged.lastPosition < totalDurationSec - 2) {
        setResumePromptSec(merged.lastPosition);
      }
    };

    void initProgress();
    return () => {
      cancelled = true;
    };
  }, [effectiveVideoId, totalDurationSec]);

  const persistProgressNow = useCallback(
    (
      posSec: number,
      opts?: {
        forceServer?: boolean;
        completedOverride?: boolean;
        completedScenesOverride?: string[];
        notesOverride?: StudentLearningNote[];
      }
    ) => {
      const safeDur = Math.max(1, totalDurationSec);
      const pct = Math.max(
        watchedPercentage,
        Math.min(100, Math.round((Math.max(0, posSec) / safeDur) * 100))
      );
      const done = Boolean(opts?.completedOverride || isCompleted || pct >= 95);
      const doneScenes = opts?.completedScenesOverride ?? completedSceneIds;
      const currentNotes = opts?.notesOverride ?? notes;

      const record: StudentVideoProgressRecord = {
        videoId: effectiveVideoId,
        lastPosition: Number(Math.max(0, Math.min(safeDur, posSec)).toFixed(2)),
        duration: Number(safeDur.toFixed(2)),
        watchedPercentage: done ? 100 : pct,
        completedSceneIds: doneScenes,
        completed: done,
        lastWatchedAt: new Date().toISOString(),
        completedAt: done ? new Date().toISOString() : undefined,
        notes: currentNotes,
      };

      saveLocalVideoProgress(record);
      lastSavedPositionRef.current = record.lastPosition;
      lastSavedAtMsRef.current = Date.now();

      if (isAuthenticatedRef.current && (opts?.forceServer || Math.abs(posSec - lastSavedPositionRef.current) >= 0)) {
        void persistServerVideoProgress(record);
      }
    },
    [
      totalDurationSec,
      watchedPercentage,
      isCompleted,
      completedSceneIds,
      notes,
      effectiveVideoId,
    ]
  );

  // Track scene completions & throttled progress saves
  const handleTimeUpdate = useCallback(
    (nextSec: number) => {
      setCurrentSec(nextSec);

      // Mark scenes whose endSec has been passed (at least 85% through)
      const newlyCompleted: string[] = [];
      for (const s of scenes) {
        const threshold = s.startSec + s.durationSec * 0.85;
        if (nextSec >= threshold && !completedSceneIds.includes(s.id)) {
          newlyCompleted.push(s.id);
        }
      }

      let nextCompletedScenes = completedSceneIds;
      if (newlyCompleted.length > 0) {
        nextCompletedScenes = [...completedSceneIds, ...newlyCompleted];
        setCompletedSceneIds(nextCompletedScenes);
      }

      const pct = Math.min(100, Math.round((nextSec / Math.max(1, totalDurationSec)) * 100));
      if (pct > watchedPercentage) {
        setWatchedPercentage(pct);
      }

      const nowMs = Date.now();
      const elapsedSinceSaveSec = (nowMs - lastSavedAtMsRef.current) / 1000;
      const movedEnough = Math.abs(nextSec - lastSavedPositionRef.current) >= 4;

      if (
        (elapsedSinceSaveSec >= PROGRESS_SAVE_INTERVAL_SEC && movedEnough) ||
        newlyCompleted.length > 0
      ) {
        persistProgressNow(nextSec, {
          forceServer: newlyCompleted.length > 0,
          completedScenesOverride: nextCompletedScenes,
        });
      }
    },
    [scenes, completedSceneIds, totalDurationSec, watchedPercentage, persistProgressNow]
  );

  const handlePlayStateChange = useCallback(
    (playing: boolean) => {
      setIsPlaying(playing);
      if (!playing) {
        persistProgressNow(engineRef.current?.getCurrentSec() ?? currentSec, { forceServer: true });
      }
    },
    [currentSec, persistProgressNow]
  );

  const handleEnded = useCallback(() => {
    const allIds = scenes.map((s) => s.id);
    setCompletedSceneIds(allIds);
    setWatchedPercentage(100);
    setIsCompleted(true);
    setShowCompletionCard(true);
    persistProgressNow(totalDurationSec, {
      forceServer: true,
      completedOverride: true,
      completedScenesOverride: allIds,
    });
  }, [scenes, totalDurationSec, persistProgressNow]);

  // Controls auto-hide on inactivity while playing
  const bumpControlsActivity = useCallback(() => {
    setControlsVisible(true);
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
    }
    if (isPlaying) {
      idleTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 3200);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      return;
    }
    idleTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 3200);
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [isPlaying]);

  // Fullscreen state sync
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const seekToSec = useCallback(
    (sec: number, autoPlay = false) => {
      const clamped = Math.max(0, Math.min(totalDurationSec, sec));
      setResumePromptSec(null);
      setShowCompletionCard(false);
      engineRef.current?.seekToSec(clamped);
      setCurrentSec(clamped);
      if (autoPlay) {
        engineRef.current?.play();
      }
      bumpControlsActivity();
    },
    [totalDurationSec, bumpControlsActivity]
  );

  const jumpToScene = useCallback(
    (index: number) => {
      const clampedIdx = Math.max(0, Math.min(scenes.length - 1, index));
      const target = scenes[clampedIdx];
      if (!target) return;
      seekToSec(target.startSec, true);
    },
    [scenes, seekToSec]
  );

  const handleTogglePlay = useCallback(() => {
    setResumePromptSec(null);
    if (isPlaying) {
      engineRef.current?.pause();
    } else {
      engineRef.current?.play();
    }
    bumpControlsActivity();
  }, [isPlaying, bumpControlsActivity]);

  const handleToggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  }, []);

  // Keyboard shortcuts (ignored when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.code === 'Space' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seekToSec(currentSec + 10);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seekToSec(currentSec - 10);
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted((m) => !m);
      } else if (e.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePlay, seekToSec, currentSec, handleToggleFullscreen]);

  const handleAddNote = useCallback(
    (text: string) => {
      const note: StudentLearningNote = {
        id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        videoId: effectiveVideoId,
        sceneId: activeScene?.id || 'scene_0',
        sceneTitle: activeScene?.title || 'Ders',
        timeSec: Number(currentSec.toFixed(1)),
        text,
        createdAt: new Date().toISOString(),
      };
      const nextNotes = [note, ...notes];
      setNotes(nextNotes);
      persistProgressNow(currentSec, { forceServer: true, notesOverride: nextNotes });
    },
    [effectiveVideoId, activeScene, currentSec, notes, persistProgressNow]
  );

  const handleDeleteNote = useCallback(
    (noteId: string) => {
      const nextNotes = notes.filter((n) => n.id !== noteId);
      setNotes(nextNotes);
      persistProgressNow(currentSec, { forceServer: true, notesOverride: nextNotes });
    },
    [notes, currentSec, persistProgressNow]
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-[#060B17] dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-6 sm:py-5">
        {/* Top Header */}
        <header className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-200/80 bg-cyan-50 px-2.5 py-0.5 text-xs font-bold text-cyan-700 dark:border-transparent dark:bg-cyan-500/15 dark:text-cyan-300">
                {alignedProject.project.grade}. Sınıf · {alignedProject.project.subject}
              </span>
              {watchedPercentage > 0 && (
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  %{watchedPercentage} izlendi
                </span>
              )}
              {isDraftPreview && (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300">
                  Taslak Önizleme
                </span>
              )}
            </div>
            <h1 className="mt-1 truncate text-base font-bold text-slate-900 sm:text-xl dark:text-white">
              {alignedProject.project.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
              Sahne {activeSceneIndex + 1} / {scenes.length}
            </span>
            <button
              type="button"
              onClick={() => setShowSceneList((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-500/60"
            >
              <ListVideo className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden sm:inline">Sahne Paneli</span>
            </button>
            <ThemeToggle />
          </div>
        </header>

        {/* Resume Banner */}
        {resumePromptSec !== null && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-300 bg-cyan-50 px-4 py-2.5 text-xs dark:border-cyan-500/40 dark:bg-cyan-950/35">
            <span className="font-semibold text-cyan-950 dark:text-cyan-100">
              Bu derste daha önce{' '}
              <span className="font-mono font-bold">{formatPlayerTime(resumePromptSec)}</span>{' '}
              konumuna kadar izledin.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => seekToSec(resumePromptSec, true)}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3 py-1.5 font-bold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Kaldığım Yerden Devam Et
              </button>
              <button
                type="button"
                onClick={() => seekToSec(0, true)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Baştan Başla
              </button>
            </div>
          </div>
        )}

        {/* Main Responsive Layout */}
        <div
          className={`grid gap-4 ${
            showSceneList ? 'lg:grid-cols-[minmax(0,1fr)_350px]' : 'grid-cols-1'
          }`}
        >
          {/* Left: Video Stage + Learning Cards */}
          <div className="flex min-w-0 flex-col gap-3">
            <div
              ref={stageRef}
              onMouseMove={bumpControlsActivity}
              onTouchStart={bumpControlsActivity}
              className={`overflow-hidden bg-black shadow-xl dark:border-slate-800 ${
                isFullscreen
                  ? 'flex h-screen w-screen flex-col rounded-none border-0'
                  : 'relative rounded-2xl border border-slate-200'
              }`}
            >
              {/* 16:9 Video Canvas */}
              <div
                className={`relative w-full min-h-0 bg-black ${
                  isFullscreen ? 'flex-1' : 'aspect-video'
                }`}
              >
                <PlayerVideo
                  ref={engineRef}
                  sourceMode={sourceMode}
                  mp4Url={renderedVideoUrl}
                  project={effectiveRemotionProject}
                  fps={fps}
                  totalFrames={totalFrames}
                  totalDurationSec={totalDurationSec}
                  playbackRate={playbackRate}
                  volume={volume}
                  isMuted={isMuted}
                  isPlaying={isPlaying}
                  onTimeUpdate={handleTimeUpdate}
                  onPlayStateChange={handlePlayStateChange}
                  onEnded={handleEnded}
                  onTogglePlay={handleTogglePlay}
                  onLoadedDuration={(dur) => setMeasuredMp4DurationSec(dur)}
                />

                {/* MP4 mode synchronized smart subtitles */}
                <SubtitleRenderer
                  subtitleState={subtitleState}
                />
              </div>

              {/* Controls reserve their own space below the video frame. */}
              <div
                className={`relative z-30 shrink-0 bg-black px-3 py-2 transition-opacity duration-200 sm:px-4 ${
                  controlsVisible || !isPlaying
                    ? 'opacity-100'
                    : 'pointer-events-none opacity-0'
                }`}
              >
                <PlayerTimeline
                  currentSec={currentSec}
                  totalDurationSec={totalDurationSec}
                  scenes={scenes}
                  bookmarks={bookmarks}
                  onSeekSec={(sec) => seekToSec(sec, false)}
                />
                <PlayerControls
                    isPlaying={isPlaying}
                    currentSec={currentSec}
                    totalDurationSec={totalDurationSec}
                    activeSceneIndex={activeSceneIndex}
                    totalScenes={scenes.length}
                    volume={volume}
                    isMuted={isMuted}
                    playbackRate={playbackRate}
                    subtitleMode={subtitleMode}
                    hasSubtitles={sourceMode === 'mp4' && hasAnySubtitles}
                    isFullscreen={isFullscreen}
                    showSceneList={showSceneList}
                    sourceMode={sourceMode}
                    hasMp4Option={hasMp4Option}
                    onTogglePlay={handleTogglePlay}
                    onSeekRelative={(delta) => seekToSec(currentSec + delta, false)}
                    onPrevScene={() => jumpToScene(activeSceneIndex - 1)}
                    onNextScene={() => jumpToScene(activeSceneIndex + 1)}
                    onToggleMute={() => setIsMuted((m) => !m)}
                    onVolumeChange={(v) => {
                      setVolume(v);
                      if (v > 0 && isMuted) setIsMuted(false);
                    }}
                    onPlaybackRateChange={setPlaybackRate}
                    onSubtitleModeChange={setSubtitleMode}
                    onToggleSceneList={() => setShowSceneList((v) => !v)}
                    onToggleFullscreen={handleToggleFullscreen}
                    onSourceModeChange={(nextMode) => {
                      const savedSec = engineRef.current?.getCurrentSec() ?? currentSec;
                      engineRef.current?.pause();
                      setPreferredSourceMode(nextMode);
                      window.setTimeout(() => {
                        engineRef.current?.seekToSec(savedSec);
                      }, 80);
                    }}
                />
              </div>
            </div>

            {/* Active Scene Pedagogical Info + Quiz + End-of-Video Summary */}
            <LearningOverlay
              activeScene={activeScene}
              bookmarks={bookmarks}
              selectedQuizOption={
                activeScene ? (quizChoicesByScene[activeScene.id] ?? null) : null
              }
              onSelectQuizOption={(sceneId, optionIdx) =>
                setQuizChoicesByScene((prev) => ({ ...prev, [sceneId]: optionIdx }))
              }
              onJumpToTime={(timeSec) => seekToSec(timeSec, true)}
              isVideoCompletedOverlayVisible={showCompletionCard}
              totalDurationSec={totalDurationSec}
              watchedPercentage={watchedPercentage}
              onDismissCompletionOverlay={() => setShowCompletionCard(false)}
              onRestartVideo={() => seekToSec(0, true)}
              topicQuizLink={topicQuizLink}
            />
          </div>

          {/* Right / Bottom: Scene, Concept & Notes Navigator */}
          {showSceneList && (
            <SceneNavigator
              scenes={scenes}
              bookmarks={bookmarks}
              activeSceneIndex={activeSceneIndex}
              completedSceneIds={completedSceneIds}
              totalDurationSec={totalDurationSec}
              currentSec={currentSec}
              notes={notes}
              onJumpToScene={jumpToScene}
              onJumpToTime={(timeSec) => seekToSec(timeSec, true)}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
            />
          )}
        </div>
      </div>
    </div>
  );
};
