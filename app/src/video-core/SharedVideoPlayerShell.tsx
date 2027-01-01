'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import styles from './SharedVideoPlayerShell.module.css';

export interface SharedPlayerTimelineSegment {
  id: string | number;
  startSec: number;
  endSec: number;
  durationSec: number;
  title: string;
}

export interface SharedVideoPlayerShellProps {
  rootRef?: React.RefObject<HTMLDivElement | null>;
  rootStyle?: React.CSSProperties;
  viewportRef?: React.RefObject<HTMLDivElement | null>;
  audioSlot?: React.ReactNode;
  stageContent: React.ReactNode;
  stageBackground?: string;
  viewportOverlaySlot?: React.ReactNode;
  subtitleSlot?: React.ReactNode;
  extraActionsSlot?: React.ReactNode;
  adminSlot?: React.ReactNode;
  errorSlot?: React.ReactNode;
  playing: boolean;
  buffering?: boolean;
  currentTimeSec: number;
  totalDurationSec: number;
  segments: SharedPlayerTimelineSegment[];
  seekStepSec?: number;
  volume: number;
  muted: boolean;
  speed: number;
  speeds: readonly number[];
  showSubtitles: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onSeekToSec: (sec: number) => void;
  onStepChapter: (delta: -1 | 1) => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onSpeedChange: (speed: number) => void;
  onCycleSpeed: () => void;
  onToggleSubtitles: () => void;
  onToggleFullscreen: () => void;
  formatClock: (sec: number) => string;
}

export function SharedVideoPlayerShell({
  rootRef,
  rootStyle,
  viewportRef,
  audioSlot,
  stageContent,
  stageBackground,
  viewportOverlaySlot,
  subtitleSlot,
  extraActionsSlot,
  adminSlot,
  errorSlot,
  playing,
  buffering = false,
  currentTimeSec,
  totalDurationSec,
  segments,
  seekStepSec = 10,
  volume,
  muted,
  speed,
  speeds,
  showSubtitles,
  isFullscreen,
  onTogglePlay,
  onSeekToSec,
  onStepChapter,
  onToggleMute,
  onVolumeChange,
  onSpeedChange,
  onCycleSpeed,
  onToggleSubtitles,
  onToggleFullscreen,
  formatClock,
}: SharedVideoPlayerShellProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const [showBufferingPill, setShowBufferingPill] = useState(false);

  // Kısa sahne/cümle geçişlerinde (önbellekteki sesler <450ms) "yükleniyor" yazısının yanıp sönmesini önler.
  useEffect(() => {
    if (!(playing && buffering)) {
      const resetId = requestAnimationFrame(() => setShowBufferingPill(false));
      return () => cancelAnimationFrame(resetId);
    }
    const timer = window.setTimeout(() => setShowBufferingPill(true), 450);
    return () => window.clearTimeout(timer);
  }, [playing, buffering]);

  const safeTotal = Math.max(0.001, totalDurationSec);
  const globalPct = Math.min(100, Math.max(0, (currentTimeSec / safeTotal) * 100));

  const seekByClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
    onSeekToSec(ratio * totalDurationSec);
  };

  return (
    <div ref={rootRef} style={rootStyle} className={styles.root}>
      {audioSlot}

      <div
        ref={viewportRef}
        className={styles.stageViewport}
        style={stageBackground ? { background: stageBackground } : undefined}
        onClick={onTogglePlay}
        role="button"
        tabIndex={0}
        aria-label={playing ? 'Videoyu duraklat' : 'Videoyu oynat'}
        title={playing ? 'Duraklat' : 'Oynat'}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onTogglePlay();
          }
        }}
      >
        {stageContent}

        {!playing && (
          <div className={styles.centerPlayOverlay}>
            <div className={styles.centerPlayBtn}>
              <Play size={30} fill="currentColor" style={{ marginLeft: 4 }} />
            </div>
          </div>
        )}

        {showBufferingPill && (
          <div className={styles.bufferingOverlay}>
            <div className={styles.bufferingPill}>
              <Loader2 size={17} className={styles.spin} />
              <span>Ses ve sahne yükleniyor…</span>
            </div>
          </div>
        )}

        {viewportOverlaySlot}
      </div>

      {subtitleSlot}

      <div className={styles.controlsDeck}>
        <div
          ref={trackRef}
          className={styles.timelineTrack}
          role="slider"
          aria-label="Video ilerleme çubuğu"
          aria-valuemin={0}
          aria-valuemax={Math.round(totalDurationSec)}
          aria-valuenow={Math.round(currentTimeSec)}
          tabIndex={0}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            seekByClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            seekByClientX(e.clientX);
          }}
          onPointerUp={(e) => {
            draggingRef.current = false;
            try {
              e.currentTarget.releasePointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }}
        >
          {segments.map((seg) => {
            const widthPct = (seg.durationSec / safeTotal) * 100;
            const localFill =
              currentTimeSec <= seg.startSec
                ? 0
                : currentTimeSec >= seg.endSec
                  ? 100
                  : ((currentTimeSec - seg.startSec) / Math.max(0.001, seg.durationSec)) * 100;
            return (
              <div
                key={seg.id}
                className={styles.timelineSegment}
                style={{ width: `${widthPct}%` }}
                title={seg.title}
              >
                <div className={styles.timelineSegmentFill} style={{ width: `${localFill}%` }} />
              </div>
            );
          })}
          <div className={styles.timelineKnob} style={{ left: `${globalPct}%` }} />
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.controlsGroup}>
            <button
              type="button"
              className={styles.playBtn}
              onClick={onTogglePlay}
              aria-label={playing ? 'Duraklat' : 'Oynat'}
            >
              {playing ? (
                <Pause size={18} fill="currentColor" />
              ) : (
                <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
              )}
            </button>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.hideSm}`}
              onClick={() => onStepChapter(-1)}
              title="Önceki bölüm"
              aria-label="Önceki bölüm"
            >
              <SkipBack size={14} />
            </button>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.hideSm}`}
              onClick={() => onSeekToSec(Math.max(0, currentTimeSec - seekStepSec))}
              title={`${seekStepSec} sn geri`}
              aria-label={`${seekStepSec} saniye geri`}
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.hideSm}`}
              onClick={() => onSeekToSec(Math.min(totalDurationSec, currentTimeSec + seekStepSec))}
              title={`${seekStepSec} sn ileri`}
              aria-label={`${seekStepSec} saniye ileri`}
            >
              <RotateCw size={14} />
            </button>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.hideSm}`}
              onClick={() => onStepChapter(1)}
              title="Sonraki bölüm"
              aria-label="Sonraki bölüm"
            >
              <SkipForward size={14} />
            </button>

            <div className={styles.volumeWrap}>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={onToggleMute}
                title={muted ? 'Sesi aç' : 'Sesi kapat'}
                aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
              >
                {muted || volume <= 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Ses düzeyi"
                className={styles.volumeSlider}
              />
            </div>

            <span className={styles.timeReadout}>
              {formatClock(currentTimeSec)} / {formatClock(totalDurationSec)}
            </span>
          </div>

          <div className={styles.controlsGroup}>
            <div className={styles.speedGroup} role="group" aria-label="Oynatma hızı">
              {speeds.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  className={`${styles.speedBtn} ${speed === sp ? styles.speedBtnActive : ''}`}
                  onClick={() => onSpeedChange(sp)}
                >
                  {sp}x
                </button>
              ))}
            </div>
            <button
              type="button"
              className={styles.speedCycleBtn}
              onClick={onCycleSpeed}
              title="Oynatma hızı"
            >
              {speed}x
            </button>

            {extraActionsSlot}
            <button
              type="button"
              className={`${styles.iconBtn} ${showSubtitles ? styles.iconBtnActive : ''}`}
              onClick={onToggleSubtitles}
              title="Altyazı aç/kapat"
              aria-label="Altyazı aç veya kapat"
            >
              <Subtitles size={16} />
            </button>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={onToggleFullscreen}
              title="Tam ekran"
              aria-label="Tam ekran"
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>

        {adminSlot}
        {errorSlot}
      </div>
    </div>
  );
}

export { styles as sharedPlayerStyles };
