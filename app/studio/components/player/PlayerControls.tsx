'use client';
import React, { useState } from 'react';
import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Gauge,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatPlayerTime } from './timelineAdapter';
import {
  PLAYBACK_SPEED_OPTIONS,
  type PlaybackSpeedOption,
  type PlayerSourceMode,
  type PlayerSubtitleMode,
} from './types';

interface PlayerControlsProps {
  isPlaying: boolean;
  currentSec: number;
  totalDurationSec: number;
  activeSceneIndex: number;
  totalScenes: number;
  volume: number;
  isMuted: boolean;
  playbackRate: PlaybackSpeedOption;
  subtitleMode: PlayerSubtitleMode;
  hasSubtitles: boolean;
  isFullscreen: boolean;
  showSceneList: boolean;
  sourceMode: PlayerSourceMode;
  hasMp4Option: boolean;
  onTogglePlay: () => void;
  onSeekRelative: (deltaSec: number) => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onPlaybackRateChange: (rate: PlaybackSpeedOption) => void;
  onSubtitleModeChange: (mode: PlayerSubtitleMode) => void;
  onToggleSceneList: () => void;
  onToggleFullscreen: () => void;
  onSourceModeChange?: (mode: PlayerSourceMode) => void;
}

const SUBTITLE_LABELS: Record<PlayerSubtitleMode, string> = {
  off: 'Kapalı',
  sentence: 'Cümle',
  'word-highlight': 'Kelime Vurgusu',
  'concept-highlight': 'Kavram Vurgusu',
};

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  currentSec,
  totalDurationSec,
  activeSceneIndex,
  totalScenes,
  volume,
  isMuted,
  playbackRate,
  subtitleMode,
  hasSubtitles,
  isFullscreen,
  showSceneList,
  sourceMode,
  hasMp4Option,
  onTogglePlay,
  onSeekRelative,
  onPrevScene,
  onNextScene,
  onToggleMute,
  onVolumeChange,
  onPlaybackRateChange,
  onSubtitleModeChange,
  onToggleSceneList,
  onToggleFullscreen,
  onSourceModeChange,
}) => {
  const [openMenu, setOpenMenu] = useState<'speed' | 'subtitle' | null>(null);

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-white">
      {/* Left Cluster: Play, -10s/+10s, Prev/Next Scene, Time */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
          className="inline-flex h-10 min-w-[44px] items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-3 text-xs font-bold text-slate-950 transition hover:bg-cyan-400 sm:h-9 sm:px-3.5"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
          <span className="hidden sm:inline">{isPlaying ? 'Duraklat' : 'Oynat'}</span>
        </button>

        <button
          type="button"
          onClick={() => onSeekRelative(-10)}
          title="10 saniye geri"
          aria-label="10 saniye geri"
          className="inline-flex h-10 min-w-[42px] items-center justify-center gap-0.5 rounded-xl bg-white/10 px-2 text-[11px] font-bold text-slate-100 transition hover:bg-white/20 sm:h-9"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>10</span>
        </button>

        <button
          type="button"
          onClick={() => onSeekRelative(10)}
          title="10 saniye ileri"
          aria-label="10 saniye ileri"
          className="inline-flex h-10 min-w-[42px] items-center justify-center gap-0.5 rounded-xl bg-white/10 px-2 text-[11px] font-bold text-slate-100 transition hover:bg-white/20 sm:h-9"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>10</span>
        </button>

        {totalScenes > 1 && (
          <div className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              disabled={activeSceneIndex <= 0}
              onClick={onPrevScene}
              title="Önceki sahne"
              aria-label="Önceki sahne"
              className="inline-flex h-9 w-8 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={activeSceneIndex >= totalScenes - 1}
              onClick={onNextScene}
              title="Sonraki sahne"
              aria-label="Sonraki sahne"
              className="inline-flex h-9 w-8 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-white/20 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        <span className="ml-1 font-mono text-[11px] font-semibold text-slate-200 sm:text-xs">
          {formatPlayerTime(currentSec)}{' '}
          <span className="text-slate-400">/ {formatPlayerTime(totalDurationSec)}</span>
        </span>
      </div>

      {/* Right Cluster: Volume, Speed, Subtitles, Source Switch, Scene List, Fullscreen */}
      <div className="relative flex items-center gap-1 sm:gap-1.5">
        {/* Volume */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-100 transition hover:bg-white/20 sm:h-9 sm:w-9"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4 text-rose-300" />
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
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Ses düzeyi"
            className="hidden h-1.5 w-16 cursor-pointer accent-cyan-400 lg:block"
          />
        </div>

        {/* Speed Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'speed' ? null : 'speed'))}
            aria-label="Oynatma hızı"
            className="inline-flex h-10 items-center gap-1 rounded-xl bg-white/10 px-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/20 sm:h-9"
          >
            <Gauge className="h-3.5 w-3.5 text-cyan-300" />
            <span>{playbackRate}x</span>
          </button>
          {openMenu === 'speed' && (
            <div className="absolute right-0 bottom-12 z-40 w-28 rounded-xl border border-white/15 bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-md">
              {PLAYBACK_SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => {
                    onPlaybackRateChange(rate);
                    setOpenMenu(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    playbackRate === rate
                      ? 'bg-cyan-500 text-slate-950'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span>{rate}x</span>
                  {rate === 1 && <span className="text-[10px] opacity-75">Normal</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Subtitle Menu */}
        {hasSubtitles && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'subtitle' ? null : 'subtitle'))}
              aria-label="Altyazı ayarları"
              title={`Altyazı: ${SUBTITLE_LABELS[subtitleMode]}`}
              className={`inline-flex h-10 items-center gap-1 rounded-xl px-2.5 text-xs font-bold transition sm:h-9 ${
                subtitleMode === 'off'
                  ? 'bg-white/10 text-slate-300 hover:bg-white/20'
                  : 'bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50 hover:bg-cyan-500/35'
              }`}
            >
              <Captions className="h-4 w-4" />
              <span className="hidden xl:inline">{SUBTITLE_LABELS[subtitleMode]}</span>
            </button>
            {openMenu === 'subtitle' && (
              <div className="absolute right-0 bottom-12 z-40 w-44 rounded-xl border border-white/15 bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-md">
                {(Object.keys(SUBTITLE_LABELS) as PlayerSubtitleMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      onSubtitleModeChange(mode);
                      setOpenMenu(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                      subtitleMode === mode
                        ? 'bg-cyan-500 text-slate-950'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <span>{SUBTITLE_LABELS[mode]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Source Switch (only when MP4 and Remotion are both available) */}
        {hasMp4Option && onSourceModeChange && (
          <button
            type="button"
            onClick={() => onSourceModeChange(sourceMode === 'mp4' ? 'remotion' : 'mp4')}
            title={sourceMode === 'mp4' ? 'Canlı Sahne Moduna Geç' : 'MP4 Video Moduna Geç'}
            className="hidden h-9 items-center rounded-xl bg-white/10 px-2.5 text-[11px] font-bold text-slate-200 transition hover:bg-white/20 sm:inline-flex"
          >
            {sourceMode === 'mp4' ? 'MP4' : 'Canlı'}
          </button>
        )}

        {/* Scene Navigator Toggle */}
        <button
          type="button"
          onClick={onToggleSceneList}
          aria-label="Sahne listesini aç veya kapat"
          className={`inline-flex h-10 items-center gap-1 rounded-xl px-2.5 text-xs font-bold transition sm:h-9 ${
            showSceneList
              ? 'bg-white/20 text-white'
              : 'bg-white/10 text-slate-300 hover:bg-white/20'
          }`}
        >
          <ListVideo className="h-4 w-4" />
          <span className="hidden md:inline">Sahneler</span>
        </button>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-100 transition hover:bg-white/20 sm:h-9 sm:w-9"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
