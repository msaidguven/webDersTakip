'use client';
import React, { useRef } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { Maximize2, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react';
import { ReflectionVideo } from '../remotion/ReflectionVideo';
import { StudioProject } from '../types/scenePlan';

interface CenterPreviewPanelProps {
  project: StudioProject;
  playerRef: React.RefObject<PlayerRef | null>;
  isPlaying: boolean;
  currentFrame: number;
  totalFrames: number;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSeekFrame: (frame: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
}

export const CenterPreviewPanel: React.FC<CenterPreviewPanelProps> = ({
  project,
  playerRef,
  isPlaying,
  currentFrame,
  totalFrames,
  volume,
  isMuted,
  onTogglePlay,
  onSeekFrame,
  onVolumeChange,
  onToggleMute,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const fps = project.project.fps || 30;
  const currentSec = currentFrame / fps;
  const totalSec = totalFrames / fps;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${ms}`;
  };

  const handleFullscreen = () => {
    if (!stageRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      stageRef.current.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section className="panel" style={{ background: '#050914' }}>
      <div className="panel-header">
        <span>Video Önizleme (16:9 · 1920×1080 · {fps} FPS)</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-cyan)' }}>
          {formatTime(currentSec)} / {formatTime(totalSec)}
        </span>
      </div>

      {/* 16:9 Video Canvas */}
      <div
        ref={stageRef}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
          minHeight: 0,
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 10,
            overflow: 'hidden',
            border: '1px solid var(--border-bright)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            background: '#040814',
          }}
        >
          <Player
            ref={playerRef}
            component={ReflectionVideo}
            inputProps={{ studioProject: project }}
            durationInFrames={Math.max(1, totalFrames)}
            compositionWidth={1920}
            compositionHeight={1080}
            fps={fps}
            style={{ width: '100%', height: '100%' }}
            controls={false}
            clickToPlay={true}
            acknowledgeRemotionLicense
          />
        </div>
      </div>

      {/* Transport Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 16px',
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-panel-alt)',
          flexShrink: 0,
        }}
      >
        <button
          className="btn btn-icon"
          title="1 sn Geri"
          onClick={() => onSeekFrame(Math.max(0, currentFrame - fps))}
        >
          <RotateCcw size={14} />
        </button>

        <button className="btn btn-primary" style={{ minWidth: 94 }} onClick={onTogglePlay}>
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          {isPlaying ? 'Duraklat' : 'Oynat'}
        </button>

        <button
          className="btn btn-icon"
          title="1 sn İleri"
          onClick={() => onSeekFrame(Math.min(totalFrames - 1, currentFrame + fps))}
        >
          <RotateCw size={14} />
        </button>

        {/* Scrubber */}
        <input
          type="range"
          min={0}
          max={Math.max(1, totalFrames - 1)}
          value={currentFrame}
          onChange={(e) => onSeekFrame(Number(e.target.value))}
          style={{ flex: 1 }}
        />

        {/* Volume */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button className="btn btn-icon" title="Sesi Kapat/Aç" onClick={onToggleMute}>
            {isMuted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            style={{ width: 70 }}
          />
        </div>

        <button className="btn btn-icon" title="Tam Ekran" onClick={handleFullscreen}>
          <Maximize2 size={14} />
        </button>
      </div>
    </section>
  );
};
