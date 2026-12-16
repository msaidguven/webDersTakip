'use client';
import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import { AlertTriangle, Loader2, Play, RotateCw } from 'lucide-react';
import { ReflectionVideo } from '../../remotion/ReflectionVideo';
import type { StudioProject } from '../../types/scenePlan';
import type { PlaybackSpeedOption, PlayerSourceMode } from './types';

export interface PlayerEngineHandle {
  play: () => void;
  pause: () => void;
  seekToSec: (sec: number) => void;
  getCurrentSec: () => number;
}

interface PlayerVideoProps {
  sourceMode: PlayerSourceMode;
  mp4Url?: string | null;
  project: StudioProject;
  fps: number;
  totalFrames: number;
  totalDurationSec: number;
  playbackRate: PlaybackSpeedOption;
  volume: number;
  isMuted: boolean;
  isPlaying: boolean;
  onTimeUpdate: (sec: number) => void;
  onPlayStateChange: (playing: boolean) => void;
  onEnded: () => void;
  onTogglePlay: () => void;
  onLoadedDuration?: (durationSec: number) => void;
}

export const PlayerVideo = React.forwardRef<PlayerEngineHandle, PlayerVideoProps>(
  function PlayerVideo(
    {
      sourceMode,
      mp4Url,
      project,
      fps,
      totalFrames,
      totalDurationSec,
      playbackRate,
      volume,
      isMuted,
      isPlaying,
      onTimeUpdate,
      onPlayStateChange,
      onEnded,
      onTogglePlay,
      onLoadedDuration,
    },
    ref
  ) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const remotionRef = useRef<PlayerRef | null>(null);

    const [isBuffering, setIsBuffering] = useState(false);
    const [videoError, setVideoError] = useState<string | null>(null);
    const [retryNonce, setRetryNonce] = useState(0);

    const onTimeUpdateRef = useRef(onTimeUpdate);
    const onPlayStateChangeRef = useRef(onPlayStateChange);
    const onEndedRef = useRef(onEnded);
    const onLoadedDurationRef = useRef(onLoadedDuration);

    useEffect(() => {
      onTimeUpdateRef.current = onTimeUpdate;
      onPlayStateChangeRef.current = onPlayStateChange;
      onEndedRef.current = onEnded;
      onLoadedDurationRef.current = onLoadedDuration;
    }, [onTimeUpdate, onPlayStateChange, onEnded, onLoadedDuration]);

    useImperativeHandle(
      ref,
      () => ({
        play: () => {
          if (sourceMode === 'mp4' && mp4Url) {
            const v = videoRef.current;
            if (!v) return;
            v.play().catch(() => {
              onPlayStateChangeRef.current(false);
            });
          } else {
            remotionRef.current?.play();
          }
        },
        pause: () => {
          if (sourceMode === 'mp4' && mp4Url) {
            videoRef.current?.pause();
          } else {
            remotionRef.current?.pause();
          }
        },
        seekToSec: (sec: number) => {
          const clamped = Math.max(0, Math.min(totalDurationSec, sec));
          if (sourceMode === 'mp4' && mp4Url) {
            const v = videoRef.current;
            if (v) {
              v.currentTime = clamped;
            }
            onTimeUpdateRef.current(clamped);
          } else {
            const targetFrame = Math.max(
              0,
              Math.min(totalFrames - 1, Math.round(clamped * Math.max(1, fps)))
            );
            remotionRef.current?.seekTo(targetFrame);
            onTimeUpdateRef.current(targetFrame / Math.max(1, fps));
          }
        },
        getCurrentSec: () => {
          if (sourceMode === 'mp4' && mp4Url) {
            return videoRef.current?.currentTime ?? 0;
          }
          const frame = remotionRef.current?.getCurrentFrame() ?? 0;
          return frame / Math.max(1, fps);
        },
      }),
      [sourceMode, mp4Url, totalDurationSec, totalFrames, fps]
    );

    // Sync volume, mute and playbackRate on MP4 <video>
    useEffect(() => {
      if (sourceMode !== 'mp4' || !mp4Url) return;
      const v = videoRef.current;
      if (!v) return;
      v.volume = isMuted ? 0 : Math.max(0, Math.min(1, volume));
      v.muted = isMuted;
      v.playbackRate = playbackRate;
    }, [sourceMode, mp4Url, volume, isMuted, playbackRate]);

    // High-precision rAF sync loop driven by HTMLVideoElement.currentTime when playing
    useEffect(() => {
      if (sourceMode !== 'mp4' || !mp4Url) return;
      const v = videoRef.current;
      if (!v) return;

      let rafId = 0;
      const tick = () => {
        if (!v.paused && !v.ended) {
          onTimeUpdateRef.current(v.currentTime);
          rafId = window.requestAnimationFrame(tick);
        }
      };

      if (isPlaying) {
        rafId = window.requestAnimationFrame(tick);
      }

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, [sourceMode, mp4Url, isPlaying]);

    // Remotion Player event listeners
    useEffect(() => {
      if (sourceMode !== 'remotion') return;
      const player = remotionRef.current;
      if (!player) return;

      const onFrameUpdate = (e: { detail: { frame: number } }) => {
        onTimeUpdateRef.current(e.detail.frame / Math.max(1, fps));
      };
      const onPlay = () => onPlayStateChangeRef.current(true);
      const onPause = () => onPlayStateChangeRef.current(false);
      const onRemotionEnded = () => {
        onPlayStateChangeRef.current(false);
        onEndedRef.current();
      };

      player.addEventListener('frameupdate', onFrameUpdate);
      player.addEventListener('play', onPlay);
      player.addEventListener('pause', onPause);
      player.addEventListener('ended', onRemotionEnded);

      return () => {
        player.removeEventListener('frameupdate', onFrameUpdate);
        player.removeEventListener('play', onPlay);
        player.removeEventListener('pause', onPause);
        player.removeEventListener('ended', onRemotionEnded);
      };
    }, [sourceMode, fps]);

    // Clear error state when source changes
    useEffect(() => {
      setVideoError(null);
      setIsBuffering(false);
    }, [sourceMode, mp4Url, retryNonce]);

    const resolvedMp4Src =
      mp4Url && retryNonce > 0
        ? `${mp4Url}${mp4Url.includes('?') ? '&' : '?'}retry=${retryNonce}`
        : mp4Url || undefined;

    if (sourceMode === 'mp4' && resolvedMp4Src) {
      return (
        <div className="relative h-full w-full select-none bg-black">
          <video
            key={`${resolvedMp4Src}_${retryNonce}`}
            ref={videoRef}
            src={resolvedMp4Src}
            playsInline
            preload="metadata"
            onClick={onTogglePlay}
            onLoadStart={() => setIsBuffering(true)}
            onWaiting={() => setIsBuffering(true)}
            onCanPlay={() => setIsBuffering(false)}
            onLoadedMetadata={(e) => {
              setIsBuffering(false);
              const dur = e.currentTarget.duration;
              if (Number.isFinite(dur) && dur > 0) {
                onLoadedDurationRef.current?.(dur);
              }
            }}
            onTimeUpdate={(e) => onTimeUpdateRef.current(e.currentTarget.currentTime)}
            onPlay={() => onPlayStateChangeRef.current(true)}
            onPause={() => onPlayStateChangeRef.current(false)}
            onEnded={() => {
              onPlayStateChangeRef.current(false);
              onEndedRef.current();
            }}
            onError={() => {
              setIsBuffering(false);
              setVideoError('Video akışı yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.');
            }}
            className="h-full w-full cursor-pointer object-contain"
          />

          {/* Center Play Prompt when paused and no error */}
          {!isPlaying && !isBuffering && !videoError && (
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label="Videoyu oynat"
              className="group absolute inset-0 flex items-center justify-center bg-black/15 transition hover:bg-black/25"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-slate-950/75 text-white shadow-2xl backdrop-blur-md transition group-hover:scale-105 group-hover:bg-cyan-500 group-hover:text-slate-950 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
              </span>
            </button>
          )}

          {/* Buffering Indicator */}
          {isBuffering && !videoError && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                <span>Video yükleniyor…</span>
              </div>
            </div>
          )}

          {/* Error Recovery Overlay */}
          {videoError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-slate-950/92 p-6 text-center">
              <AlertTriangle className="h-10 w-10 text-amber-400" />
              <p className="max-w-md text-sm font-medium text-slate-200">{videoError}</p>
              <button
                type="button"
                onClick={() => setRetryNonce((n) => n + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                <RotateCw className="h-4 w-4" />
                Tekrar Dene
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="relative h-full w-full bg-slate-950">
        <Player
          ref={remotionRef}
          component={ReflectionVideo}
          inputProps={{ studioProject: project }}
          durationInFrames={totalFrames}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={fps}
          playbackRate={playbackRate}
          style={{ width: '100%', height: '100%' }}
          controls={false}
          clickToPlay={true}
          acknowledgeRemotionLicense
        />
      </div>
    );
  }
);
