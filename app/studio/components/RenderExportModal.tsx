'use client';
import React from 'react';
import { AlertCircle, CheckCircle2, Download, Film, Loader2, X } from 'lucide-react';
import { RenderJobStatus } from '../types/scenePlan';

interface RenderExportModalProps {
  job: RenderJobStatus | null;
  onClose: () => void;
}

export const RenderExportModal: React.FC<RenderExportModalProps> = ({ job, onClose }) => {
  if (!job) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.84)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 110,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 740,
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-bright)',
          borderRadius: 12,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div className="panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Film size={16} color="#22D3EE" />
            <span>
              MP4 Video Dışa Aktarma ({job.quality === 'preview-720p' ? '1280×720' : '1920×1080'} · 30 FPS)
            </span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {job.status === 'done' ? (
              <CheckCircle2 size={20} color="#34D399" />
            ) : job.status === 'error' ? (
              <AlertCircle size={20} color="#FB7185" />
            ) : (
              <Loader2 size={20} color="#22D3EE" className="spin" />
            )}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{job.message}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                İş No: {job.jobId} · Durum: {job.status.toUpperCase()}
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#22D3EE' }}>
              %{Math.round(job.progress)}
            </span>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              width: '100%',
              height: 10,
              background: 'var(--bg-input)',
              borderRadius: 999,
              overflow: 'hidden',
              border: '1px solid var(--border)',
            }}
          >
            <div
              style={{
                width: `${Math.min(100, Math.max(0, job.progress))}%`,
                height: '100%',
                background:
                  job.status === 'error'
                    ? '#FB7185'
                    : 'linear-gradient(90deg, #06B6D4, #34D399)',
                transition: 'width 0.25s ease',
              }}
            />
          </div>

          {job.error && (
            <div
              style={{
                padding: 10,
                borderRadius: 8,
                background: 'rgba(251, 113, 133, 0.14)',
                border: '1px solid rgba(251, 113, 133, 0.45)',
                color: '#FECDD3',
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {job.error}
            </div>
          )}

          {job.status === 'done' && job.outputUrl && (
            <>
              <video
                src={job.outputUrl}
                controls
                autoPlay
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 8,
                  background: '#000',
                  border: '1px solid var(--border-bright)',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <a
                  href={job.downloadUrl || job.outputUrl}
                  download="ders-takip-lisans-turleri-pro.mp4"
                  className="btn btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  <Download size={14} />
                  Bilgisayara MP4 Kaydet
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
