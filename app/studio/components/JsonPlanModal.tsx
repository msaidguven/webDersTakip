'use client';
import React, { useState } from 'react';
import { Check, Code2, Download, X } from 'lucide-react';
import { validateScenePlan } from '../schema/scenePlanSchema';
import { StudioProject } from '../types/scenePlan';

interface JsonPlanModalProps {
  project: StudioProject;
  onClose: () => void;
  onApplyProject: (next: StudioProject) => void;
}

export const JsonPlanModal: React.FC<JsonPlanModalProps> = ({
  project,
  onClose,
  onApplyProject,
}) => {
  const [text, setText] = useState(() => JSON.stringify(project, null, 2));
  const [error, setError] = useState<string | null>(null);

  const handleApply = () => {
    try {
      const parsed = JSON.parse(text);
      const result = validateScenePlan(parsed);
      if (!result.success) {
        const firstErr = result.error.issues[0];
        setError(`Şema doğrulama hatası (${firstErr.path.join('.')}): ${firstErr.message}`);
        return;
      }
      setError(null);
      onApplyProject(result.data as StudioProject);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? `JSON sözdizimi hatası: ${err.message}` : 'Geçersiz JSON');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ders-takip-sahne-plani.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 820,
          height: '86vh',
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-bright)',
          borderRadius: 12,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Code2 size={16} color="#22D3EE" />
            <span>Yapay Zekâ JSON Sahne Planı (Zod Doğrulamalı)</span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
            Yapay zekâ tarafından üretilen sahne planını buraya yapıştırıp doğrulayabilir veya mevcut projeyi JSON olarak dışa aktarabilirsiniz.
          </p>

          {error && (
            <div
              style={{
                padding: '8px 12px',
                borderRadius: 6,
                background: 'rgba(251, 113, 133, 0.14)',
                border: '1px solid rgba(251, 113, 133, 0.45)',
                color: '#FECDD3',
                fontSize: 12,
              }}
            >
              {error}
            </div>
          )}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              flex: 1,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              lineHeight: 1.5,
              resize: 'none',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn" onClick={handleDownloadJson}>
              <Download size={14} />
              JSON İndir
            </button>
            <button className="btn btn-primary" onClick={handleApply}>
              <Check size={14} />
              Doğrula ve Stüdyoya Uygula
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
