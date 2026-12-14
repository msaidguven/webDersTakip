'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  CheckCircle2,
  ListVideo,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import ThemeToggle from '@/app/src/components/ThemeToggle';
import { ReflectionVideo } from '../remotion/ReflectionVideo';
import { computeTotalDurationSec } from '../remotion/Root';
import { StudioProject } from '../types/scenePlan';

interface StudentScenePlayerProps {
  project: StudioProject;
  isDraftPreview?: boolean;
}

function formatSec(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const StudentScenePlayer: React.FC<StudentScenePlayerProps> = ({
  project,
  isDraftPreview = false,
}) => {
  const playerRef = useRef<PlayerRef | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const sortedScenes = useMemo(
    () => [...project.scenes].sort((a, b) => a.startTime - b.startTime),
    [project.scenes]
  );

  const fps = project.project.fps || 30;
  const totalDurationSec = useMemo(() => computeTotalDurationSec(project), [project]);
  const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));

  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [repeatSceneOnly, setRepeatSceneOnly] = useState(false);
  const [showSceneList, setShowSceneList] = useState(true);
  const [volume, setVolume] = useState(0.95);
  const [isMuted, setIsMuted] = useState(false);
  const [quizChoicesByScene, setQuizChoicesByScene] = useState<Record<string, number>>({});

  const autoAdvanceRef = useRef(autoAdvance);
  const repeatSceneOnlyRef = useRef(repeatSceneOnly);
  const sortedScenesRef = useRef(sortedScenes);
  const fpsRef = useRef(fps);
  const totalFramesRef = useRef(totalFrames);

  useEffect(() => {
    autoAdvanceRef.current = autoAdvance;
    repeatSceneOnlyRef.current = repeatSceneOnly;
    sortedScenesRef.current = sortedScenes;
    fpsRef.current = fps;
    totalFramesRef.current = totalFrames;
  }, [autoAdvance, repeatSceneOnly, sortedScenes, fps, totalFrames]);

  const currentSec = currentFrame / fps;

  const activeSceneIndex = useMemo(() => {
    const idx = sortedScenes.findIndex(
      (s) => currentSec >= s.startTime && currentSec < s.startTime + s.duration
    );
    if (idx >= 0) return idx;
    if (currentSec >= totalDurationSec - 0.1) return Math.max(0, sortedScenes.length - 1);
    return 0;
  }, [sortedScenes, currentSec, totalDurationSec]);

  const activeScene = sortedScenes[activeSceneIndex] || sortedScenes[0];
  const selectedQuizOption = activeScene ? (quizChoicesByScene[activeScene.id] ?? null) : null;

  // Listen to Remotion Player events
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const nextFrame = e.detail.frame;
      setCurrentFrame(nextFrame);

      if (!autoAdvanceRef.current || repeatSceneOnlyRef.current) {
        const curFps = fpsRef.current;
        const curSec = nextFrame / curFps;
        const scenes = sortedScenesRef.current;
        const active = scenes.find((s) => curSec >= s.startTime && curSec < s.startTime + s.duration);
        if (active) {
          const endFrame = Math.min(
            totalFramesRef.current - 1,
            Math.round((active.startTime + active.duration) * curFps) - 1
          );
          if (nextFrame >= endFrame) {
            player.pause();
            setRepeatSceneOnly(false);
          }
        }
      }
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    player.addEventListener('ended', onEnded);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
      player.removeEventListener('ended', onEnded);
    };
  }, []);

  const seekToFrame = (frame: number) => {
    const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(frame)));
    setCurrentFrame(clamped);
    playerRef.current?.seekTo(clamped);
  };

  const jumpToScene = (index: number, shouldPlay = true, onlyThisScene = false) => {
    const clampedIdx = Math.max(0, Math.min(sortedScenes.length - 1, index));
    const target = sortedScenes[clampedIdx];
    if (!target) return;
    setRepeatSceneOnly(onlyThisScene);
    seekToFrame(target.startTime * fps);
    if (shouldPlay) {
      playerRef.current?.play();
    }
  };

  const handleTogglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) player.pause();
    else player.play();
  };

  const handleReplayActiveScene = () => {
    jumpToScene(activeSceneIndex, true, true);
  };

  const handleFullscreen = () => {
    if (!stageRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      stageRef.current.requestFullscreen().catch(() => {});
    }
  };

  const effectiveProject = useMemo<StudioProject>(
    () => ({
      ...project,
      audio: {
        ...project.audio,
        volume: isMuted ? 0 : volume,
      },
    }),
    [project, isMuted, volume]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#060B17] dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6">
        {/* Top Bar */}
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan-200/80 bg-cyan-50 px-2.5 py-0.5 text-xs font-bold text-cyan-700 dark:border-transparent dark:bg-cyan-500/15 dark:text-cyan-300">
                {project.project.grade}. Sınıf · {project.project.subject}
              </span>
              {isDraftPreview && (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300">
                  Taslak Önizleme
                </span>
              )}
            </div>
            <h1 className="mt-1 text-base font-bold text-slate-900 sm:text-xl dark:text-white">
              {project.project.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
              Sahne {activeSceneIndex + 1} / {sortedScenes.length}
            </span>
            <button
              type="button"
              onClick={() => setShowSceneList((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-500/60"
            >
              <ListVideo className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span className="hidden sm:inline">Sahne Listesi</span>
            </button>
            <ThemeToggle />
          </div>
        </header>

        {/* Main Responsive Layout */}
        <div
          className={`grid gap-4 ${
            showSceneList ? 'lg:grid-cols-[minmax(0,1fr)_340px]' : 'grid-cols-1'
          }`}
        >
          {/* Left: Video Player + Controls + Active Scene Learning Card */}
          <div className="flex flex-col gap-3">
            <div
              ref={stageRef}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg dark:border-slate-800 dark:bg-black dark:shadow-2xl"
            >
              <div className="aspect-video w-full">
                <Player
                  ref={playerRef}
                  component={ReflectionVideo}
                  inputProps={{ studioProject: effectiveProject }}
                  durationInFrames={totalFrames}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={fps}
                  style={{ width: '100%', height: '100%' }}
                  controls={false}
                  clickToPlay={true}
                  acknowledgeRemotionLicense
                />
              </div>

              {/* Progress Bar with Scene Markers */}
              <div className="border-t border-slate-200 bg-white px-3 pt-3 pb-2 text-slate-800 sm:px-4 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-200">
                <div className="relative mb-2">
                  <input
                    type="range"
                    min={0}
                    max={Math.max(1, totalFrames - 1)}
                    value={currentFrame}
                    onChange={(e) => {
                      setRepeatSceneOnly(false);
                      seekToFrame(Number(e.target.value));
                    }}
                    aria-label="Video ilerleme çubuğu"
                    className="h-2 w-full cursor-pointer accent-cyan-600 dark:accent-cyan-400"
                  />
                  {/* Scene boundary ticks */}
                  <div className="pointer-events-none relative -mt-1.5 h-1.5 w-full">
                    {sortedScenes.slice(1).map((s) => (
                      <span
                        key={s.id}
                        style={{
                          left: `${Math.min(99, (s.startTime / Math.max(1, totalDurationSec)) * 100)}%`,
                        }}
                        className="absolute top-0 h-1.5 w-0.5 bg-cyan-600/70 dark:bg-cyan-400/70"
                      />
                    ))}
                  </div>
                </div>

                {/* Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      disabled={activeSceneIndex <= 0}
                      onClick={() => jumpToScene(activeSceneIndex - 1, true)}
                      title="Önceki Sahne"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Önceki</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex min-w-[96px] items-center justify-center gap-1.5 rounded-lg bg-cyan-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isPlaying ? 'Duraklat' : 'Oynat'}
                    </button>

                    <button
                      type="button"
                      disabled={activeSceneIndex >= sortedScenes.length - 1}
                      onClick={() => jumpToScene(activeSceneIndex + 1, true)}
                      title="Sonraki Sahne"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <span className="hidden sm:inline">Sonraki</span>
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleReplayActiveScene}
                      title="Yalnızca bu sahneyi tekrar dinle"
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-200 bg-cyan-50 px-2.5 py-1.5 text-xs font-semibold text-cyan-700 hover:bg-cyan-100 dark:border-cyan-500/40 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:bg-cyan-500/20"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Sahneyi Tekrar İzle</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-mono text-xs text-cyan-700 dark:text-cyan-300">
                      {formatSec(currentSec)} / {formatSec(totalDurationSec)}
                    </span>

                    <label className="hidden items-center gap-1.5 text-xs text-slate-600 sm:inline-flex dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={autoAdvance}
                        onChange={(e) => setAutoAdvance(e.target.checked)}
                        className="accent-cyan-600 dark:accent-cyan-400"
                      />
                      Oto Geçiş
                    </label>

                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      aria-label="Sesi Kapat veya Aç"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>

                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVolume(v);
                        if (v > 0 && isMuted) setIsMuted(false);
                      }}
                      aria-label="Ses düzeyi"
                      className="hidden w-16 accent-cyan-600 sm:block dark:accent-cyan-400"
                    />

                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      aria-label="Tam Ekran"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Scene Pedagogical Summary & Interactive Quiz Card */}
            {activeScene && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-none">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    {activeScene.title}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {formatSec(activeScene.startTime)} –{' '}
                    {formatSec(activeScene.startTime + activeScene.duration)}
                  </span>
                </div>

                {activeScene.learningObjective && (
                  <p className="mt-1.5 text-xs text-slate-700 sm:text-sm dark:text-cyan-200">
                    <span className="font-semibold text-cyan-700 dark:text-cyan-400">Öğrenme Amacı: </span>
                    {activeScene.learningObjective}
                  </p>
                )}

                {activeScene.highlights && activeScene.highlights.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeScene.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-200"
                      >
                        {h}
                      </span>
                    ))}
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
                        const isCorrect =
                          idx === activeScene.reinforcementQuestion!.correctIndex;
                        const showResult = selectedQuizOption !== null;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setQuizChoicesByScene((prev) => ({ ...prev, [activeScene.id]: idx }))
                            }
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

          {/* Right / Bottom: Scene List Panel */}
          {showSceneList && (
            <aside className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Ders Sahneleri ({sortedScenes.length})
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Toplam {formatSec(totalDurationSec)}
                </span>
              </div>

              <div className="flex max-h-[520px] flex-col gap-2 overflow-y-auto pr-1">
                {sortedScenes.map((scene, idx) => {
                  const isActive = idx === activeSceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => jumpToScene(idx, true, false)}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        isActive
                          ? 'border-cyan-500 bg-cyan-50/90 dark:border-cyan-400 dark:bg-cyan-500/15'
                          : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-xs font-bold sm:text-sm ${
                            isActive
                              ? 'text-cyan-900 dark:text-cyan-200'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {scene.title}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {formatSec(scene.duration)}
                        </span>
                      </div>
                      {scene.learningObjective && (
                        <p className="mt-1 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                          {scene.learningObjective}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
