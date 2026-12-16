'use client';
import React from 'react';
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Download,
  Film,
  Loader2,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { RenderJobStatus } from '../types/scenePlan';

interface RenderExportModalProps {
  job: RenderJobStatus | null;
  onClose: () => void;
  onCancel?: (jobId: string) => void;
  onRetry?: (jobId: string) => void;
}

function getStatusLabel(status: RenderJobStatus['status']): string {
  switch (status) {
    case 'queued':
      return 'Render bekliyor';
    case 'bundling':
    case 'processing':
      return 'Render hazırlanıyor / devam ediyor';
    case 'rendering':
    case 'encoding':
      return 'Render devam ediyor';
    case 'uploading':
      return 'Render yükleniyor';
    case 'done':
    case 'completed':
      return 'Render tamamlandı';
    case 'cancelled':
      return 'Render iptal edildi';
    case 'error':
    case 'failed':
      return 'Render başarısız oldu';
    default:
      return String(status);
  }
}

export const RenderExportModal: React.FC<RenderExportModalProps> = ({
  job,
  onClose,
  onCancel,
  onRetry,
}) => {
  if (!job) return null;

  const isCompleted = job.status === 'done' || job.status === 'completed';
  const isFailed = job.status === 'error' || job.status === 'failed';
  const isCancelled = job.status === 'cancelled';
  const isActive = !isCompleted && !isFailed && !isCancelled;
  const canCancel = isActive && Boolean(onCancel) && job.jobId !== 'baslatiliyor';
  const canRetry = (isFailed || isCancelled) && Boolean(onRetry) && job.jobId !== 'hata';
  const sizeMb =
    typeof job.outputSize === 'number' && job.outputSize > 0
      ? `${(job.outputSize / (1024 * 1024)).toFixed(2)} MB`
      : null;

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
            {job.cacheHit && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 11,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(52, 211, 153, 0.16)',
                  color: '#34D399',
                  border: '1px solid rgba(52, 211, 153, 0.35)',
                }}
              >
                <Sparkles size={11} /> Önbellekten
              </span>
            )}
          </div>
          <button className="btn btn-icon" onClick={onClose} aria-label="Kapat">
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isCompleted ? (
              <CheckCircle2 size={20} color="#34D399" />
            ) : isFailed ? (
              <AlertCircle size={20} color="#FB7185" />
            ) : isCancelled ? (
              <Ban size={20} color="#FBBF24" />
            ) : (
              <Loader2 size={20} color="#22D3EE" className="spin" />
            )}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{job.message}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                {getStatusLabel(job.status)} · İş No: {job.jobId.slice(0, 12)}
                {typeof job.attemptCount === 'number' && job.attemptCount > 0
                  ? ` · Deneme ${job.attemptCount}/${job.maxAttempts ?? 3}`
                  : ''}
                {sizeMb ? ` · Boyut: ${sizeMb}` : ''}
              </div>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#22D3EE' }}>
              %{Math.round(job.progress)}
            </span>
          </div>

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
                background: isFailed
                  ? '#FB7185'
                  : isCancelled
                    ? '#FBBF24'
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

          {(canCancel || canRetry) && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              {canCancel && onCancel && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => onCancel(job.jobId)}
                  style={{
                    borderColor: 'rgba(251, 191, 36, 0.45)',
                    color: '#FDE68A',
                  }}
                >
                  <Ban size={14} /> İptal Et
                </button>
              )}
              {canRetry && onRetry && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onRetry(job.jobId)}
                >
                  <RefreshCw size={14} /> Yeniden Dene
                </button>
              )}
            </div>
          )}

          {isCompleted && job.outputUrl && (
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
                  download={`${job.projectId || 'ders-takip-video'}.mp4`}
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
