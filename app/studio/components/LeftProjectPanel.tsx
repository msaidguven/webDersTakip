'use client';
import React from 'react';
import { ArrowDown, ArrowUp, Film, Plus, Trash2 } from 'lucide-react';
import { ProjectMetadata, SceneDefinition } from '../types/scenePlan';

interface LeftProjectPanelProps {
  metadata: ProjectMetadata;
  scenes: SceneDefinition[];
  selectedSceneId: string;
  onUpdateMetadata: (patch: Partial<ProjectMetadata>) => void;
  onSelectScene: (sceneId: string) => void;
  onAddScene: () => void;
  onDeleteScene: (sceneId: string) => void;
  onMoveScene: (sceneId: string, dir: -1 | 1) => void;
}

export const LeftProjectPanel: React.FC<LeftProjectPanelProps> = ({
  metadata,
  scenes,
  selectedSceneId,
  onUpdateMetadata,
  onSelectScene,
  onAddScene,
  onDeleteScene,
  onMoveScene,
}) => {
  return (
    <aside className="panel panel-left">
      <div className="panel-header">
        <span>Proje ve Sahneler</span>
        <span className="badge">{scenes.length} Sahne</span>
      </div>

      <div className="panel-body">
        {/* Project Metadata */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: 10,
            marginBottom: 14,
          }}
        >
          <div className="field-group">
            <label className="field-label">Proje Adı</label>
            <input
              value={metadata.title}
              onChange={(e) => onUpdateMetadata({ title: e.target.value })}
            />
          </div>

          <div className="grid-2">
            <div className="field-group">
              <label className="field-label">Sınıf</label>
              <input
                type="number"
                min={1}
                max={12}
                value={metadata.grade}
                onChange={(e) => onUpdateMetadata({ grade: Number(e.target.value) || 6 })}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Ders</label>
              <input
                value={metadata.subject}
                onChange={(e) => onUpdateMetadata({ subject: e.target.value })}
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Ünite</label>
            <input
              value={metadata.unit}
              onChange={(e) => onUpdateMetadata({ unit: e.target.value })}
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label className="field-label">Konu</label>
            <input
              value={metadata.topic}
              onChange={(e) => onUpdateMetadata({ topic: e.target.value })}
            />
          </div>
        </div>

        {/* Scene List Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            Sahne Listesi
          </span>
          <button className="btn btn-primary" style={{ padding: '4px 8px', fontSize: 11 }} onClick={onAddScene}>
            <Plus size={13} />
            Sahne Ekle
          </button>
        </div>

        {/* Scene Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {scenes.map((scene, idx) => {
            const active = scene.id === selectedSceneId;
            return (
              <div
                key={scene.id}
                onClick={() => onSelectScene(scene.id)}
                style={{
                  padding: '9px 10px',
                  borderRadius: 8,
                  border: active ? '1px solid var(--accent-cyan)' : '1px solid var(--border)',
                  background: active ? 'rgba(34, 211, 238, 0.1)' : 'var(--bg-card)',
                  cursor: 'pointer',
                  transition: 'all 0.12s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <Film size={13} color={active ? '#22D3EE' : '#94A3B8'} style={{ flexShrink: 0 }} />
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: 12,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {scene.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: '#94A3B8',
                      flexShrink: 0,
                    }}
                  >
                    {scene.startTime.toFixed(1)}s–{(scene.startTime + scene.duration).toFixed(1)}s
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: 6,
                  }}
                >
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                    {scene.animationType} · {scene.duration}s
                  </span>
                  <div style={{ display: 'flex', gap: 4 }} onClick={(e) => e.stopPropagation()}>
                    <button
                      className="btn btn-icon"
                      style={{ width: 22, height: 22 }}
                      title="Yukarı Taşı"
                      disabled={idx === 0}
                      onClick={() => onMoveScene(scene.id, -1)}
                    >
                      <ArrowUp size={11} />
                    </button>
                    <button
                      className="btn btn-icon"
                      style={{ width: 22, height: 22 }}
                      title="Aşağı Taşı"
                      disabled={idx === scenes.length - 1}
                      onClick={() => onMoveScene(scene.id, 1)}
                    >
                      <ArrowDown size={11} />
                    </button>
                    <button
                      className="btn btn-icon"
                      style={{ width: 22, height: 22, color: '#FB7185' }}
                      title="Sahneyi Sil"
                      disabled={scenes.length <= 1}
                      onClick={() => onDeleteScene(scene.id)}
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
