'use client';
import React from 'react';
import { AudioLines, Bookmark, Eye, Layers, Sparkles, Type } from 'lucide-react';
import { StudioProject } from '../types/scenePlan';

interface BottomTimelinePanelProps {
  project: StudioProject;
  currentFrame: number;
  totalDurationSec: number;
  selectedSceneId: string;
  waveformBars: number[];
  onSeekToSec: (sec: number) => void;
  onSelectScene: (sceneId: string) => void;
  onOpenAudioModal: () => void;
}

export const BottomTimelinePanel: React.FC<BottomTimelinePanelProps> = ({
  project,
  currentFrame,
  totalDurationSec,
  selectedSceneId,
  waveformBars,
  onSeekToSec,
  onSelectScene,
  onOpenAudioModal,
}) => {
  const fps = project.project.fps || 30;
  const currentSec = currentFrame / fps;
  const playheadPct = Math.min(100, Math.max(0, (currentSec / Math.max(1, totalDurationSec)) * 100));

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeekToSec(ratio * totalDurationSec);
  };

  const trackLabelStyle: React.CSSProperties = {
    width: 145,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '0 10px',
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    borderRight: '1px solid var(--border)',
    background: 'var(--bg-panel-alt)',
  };

  const trackLaneStyle: React.CSSProperties = {
    flex: 1,
    position: 'relative',
    background: 'rgba(6, 11, 24, 0.55)',
    overflow: 'hidden',
  };

  const rulerTicks = Array.from({ length: Math.ceil(totalDurationSec / 5) + 1 }, (_, i) => i * 5);

  return (
    <section className="panel" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="panel-header" style={{ padding: '6px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>Zaman Çizelgesi (5 Katman)</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>
            Toplam: {totalDurationSec.toFixed(1)} sn · Sahne + Ses Senkronu
          </span>
        </div>
        <button className="btn" style={{ padding: '3px 9px', fontSize: 11 }} onClick={onOpenAudioModal}>
          <AudioLines size={13} color="#22D3EE" />
          {project.audio.fileName ? `Ses: ${project.audio.fileName}` : 'Seslendirme / Azure TTS'}
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, position: 'relative' }}>
        {/* Time Ruler */}
        <div style={{ display: 'flex', height: 24, borderBottom: '1px solid var(--border)' }}>
          <div style={trackLabelStyle}>Zaman</div>
          <div
            onClick={handleRulerClick}
            style={{ ...trackLaneStyle, cursor: 'pointer', background: 'var(--bg-panel-alt)' }}
          >
            {rulerTicks.map((t) => (
              <div
                key={t}
                style={{
                  position: 'absolute',
                  left: `${(t / Math.max(1, totalDurationSec)) * 100}%`,
                  top: 0,
                  bottom: 0,
                  borderLeft: '1px solid var(--border-bright)',
                  paddingLeft: 4,
                  fontSize: 10,
                  lineHeight: '24px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                }}
              >
                {t}s
              </div>
            ))}
          </div>
        </div>

        {/* 5 Layers Container with shared Playhead */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', minHeight: 0 }}>
          {/* Layer 1: Seslendirme */}
          <div style={{ display: 'flex', flex: 1, borderBottom: '1px solid var(--border)' }}>
            <div style={trackLabelStyle}>
              <AudioLines size={13} color="#34D399" />
              1. Seslendirme
            </div>
            <div style={trackLaneStyle} onClick={handleRulerClick}>
              {project.audio.url ? (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: `${Math.min(
                      100,
                      ((project.audio.durationInSeconds || totalDurationSec) / totalDurationSec) * 100
                    )}%`,
                    top: 3,
                    bottom: 3,
                    background: 'rgba(52, 211, 153, 0.16)',
                    border: '1px solid rgba(52, 211, 153, 0.45)',
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    padding: '0 4px',
                  }}
                >
                  {waveformBars.map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: `${Math.max(18, h * 100)}%`,
                        background: '#34D399',
                        opacity: 0.75,
                        borderRadius: 1,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    position: 'absolute',
                    inset: 3,
                    border: '1px dashed var(--border-bright)',
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: 10,
                    fontSize: 11,
                    color: 'var(--text-muted)',
                  }}
                >
                  Ses dosyası yok — SSML yer imleri aktif (ses eklemek için tıklayın)
                </div>
              )}

              {/* Azure Bookmark Markers */}
              {project.audio.bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  title={`Bookmark ${bm.id} (${bm.timeSec}s): ${bm.label}`}
                  style={{
                    position: 'absolute',
                    left: `${(bm.timeSec / Math.max(1, totalDurationSec)) * 100}%`,
                    top: 2,
                    bottom: 2,
                    borderLeft: '2px solid #FBBF24',
                    pointerEvents: 'none',
                  }}
                >
                  <Bookmark size={10} color="#FBBF24" style={{ marginLeft: 2 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Layer 2: Animasyonlar */}
          <div style={{ display: 'flex', flex: 1, borderBottom: '1px solid var(--border)' }}>
            <div style={trackLabelStyle}>
              <Layers size={13} color="#22D3EE" />
              2. Animasyonlar
            </div>
            <div style={trackLaneStyle}>
              {project.scenes.map((scene) => {
                const leftPct = (scene.startTime / Math.max(1, totalDurationSec)) * 100;
                const widthPct = (scene.duration / Math.max(1, totalDurationSec)) * 100;
                const active = scene.id === selectedSceneId;
                return (
                  <div
                    key={scene.id}
                    onClick={() => {
                      onSelectScene(scene.id);
                      onSeekToSec(scene.startTime);
                    }}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      top: 3,
                      bottom: 3,
                      background: active ? 'rgba(34, 211, 238, 0.28)' : 'rgba(56, 189, 248, 0.14)',
                      border: active ? '1px solid #22D3EE' : '1px solid rgba(56, 189, 248, 0.35)',
                      borderRadius: 4,
                      padding: '0 6px',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 10,
                      fontWeight: 600,
                      color: '#E2E8F0',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    {scene.title}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 3: Metinler */}
          <div style={{ display: 'flex', flex: 1, borderBottom: '1px solid var(--border)' }}>
            <div style={trackLabelStyle}>
              <Type size={13} color="#FBBF24" />
              3. Metinler
            </div>
            <div style={trackLaneStyle}>
              {project.scenes.map((scene) => {
                const leftPct = (scene.startTime / Math.max(1, totalDurationSec)) * 100;
                const widthPct = (scene.duration / Math.max(1, totalDurationSec)) * 100;
                return (
                  <div
                    key={scene.id}
                    onClick={() => onSeekToSec(scene.startTime)}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      top: 4,
                      bottom: 4,
                      background: 'rgba(251, 191, 36, 0.14)',
                      border: '1px solid rgba(251, 191, 36, 0.35)',
                      borderRadius: 4,
                      padding: '0 6px',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 10,
                      color: '#FDE68A',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    {scene.overlays.titleText}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 4: Görseller */}
          <div style={{ display: 'flex', flex: 1, borderBottom: '1px solid var(--border)' }}>
            <div style={trackLabelStyle}>
              <Eye size={13} color="#A78BFA" />
              4. Görseller
            </div>
            <div style={trackLaneStyle}>
              {project.scenes.map((scene) => {
                const leftPct = (scene.startTime / Math.max(1, totalDurationSec)) * 100;
                const widthPct = (scene.duration / Math.max(1, totalDurationSec)) * 100;
                return (
                  <div
                    key={scene.id}
                    onClick={() => onSeekToSec(scene.startTime)}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      top: 4,
                      bottom: 4,
                      background: 'rgba(167, 139, 250, 0.14)',
                      border: '1px solid rgba(167, 139, 250, 0.35)',
                      borderRadius: 4,
                      padding: '0 6px',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 10,
                      color: '#DDD6FE',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    SVG: {scene.params.surfaceType} ({scene.elements.length} öge)
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 5: Efektler */}
          <div style={{ display: 'flex', flex: 1 }}>
            <div style={trackLabelStyle}>
              <Sparkles size={13} color="#FB7185" />
              5. Efektler
            </div>
            <div style={trackLaneStyle}>
              {project.scenes.map((scene) => {
                const leftPct = (scene.startTime / Math.max(1, totalDurationSec)) * 100;
                const widthPct = (scene.duration / Math.max(1, totalDurationSec)) * 100;
                return (
                  <div
                    key={scene.id}
                    onClick={() => onSeekToSec(scene.startTime)}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      top: 4,
                      bottom: 4,
                      background: 'rgba(251, 113, 133, 0.14)',
                      border: '1px solid rgba(251, 113, 133, 0.35)',
                      borderRadius: 4,
                      padding: '0 6px',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 10,
                      color: '#FECDD3',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                    }}
                  >
                    Spring Giriş + Foton Işınımı ({scene.params.raySpeed}x)
                  </div>
                );
              })}
            </div>
          </div>

          {/* Global Playhead Needle across the 5 lanes */}
          <div
            style={{
              position: 'absolute',
              left: `calc(145px + (100% - 145px) * ${playheadPct / 100})`,
              top: 0,
              bottom: 0,
              width: 2,
              background: '#22D3EE',
              boxShadow: '0 0 8px #22D3EE',
              pointerEvents: 'none',
              zIndex: 20,
            }}
          />
        </div>
      </div>
    </section>
  );
};
