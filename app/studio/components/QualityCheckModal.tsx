'use client';
import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { QualityCheckReport } from '../types/scenePlan';

interface QualityCheckModalProps {
  report: QualityCheckReport;
  onClose: () => void;
}

export const QualityCheckModal: React.FC<QualityCheckModalProps> = ({ report, onClose }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 110,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 720,
          maxHeight: '88vh',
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
            {report.publishable ? (
              <ShieldCheck size={16} color="#34D399" />
            ) : (
              <ShieldAlert size={16} color="#FB7185" />
            )}
            <span>Otomatik Kalite Kontrol Raporu (QC)</span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto' }}>
          {/* Summary Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              borderRadius: 10,
              background: report.publishable
                ? 'rgba(16, 185, 129, 0.12)'
                : 'rgba(244, 63, 94, 0.14)',
              border: report.publishable
                ? '1px solid rgba(16, 185, 129, 0.45)'
                : '1px solid rgba(244, 63, 94, 0.5)',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: report.publishable ? '#34D399' : '#FB7185',
                }}
              >
                {report.publishable
                  ? 'Yayınlanabilir — Tüm Kritik Kontrollerden Geçti'
                  : 'Yayın Engellendi — Kritik Kalite Hataları Giderilmeli'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>
                {report.passCount} Geçti · {report.warnCount} Uyarı · {report.failCount} Hata
              </div>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 24,
                fontWeight: 900,
                color: report.publishable ? '#34D399' : '#FB7185',
              }}
            >
              %{report.score}
            </div>
          </div>

          {/* Human Review Banner (Honest Pedagogical/Historical Gate) */}
          {report.needsHumanReview && report.humanReviewReasons.length > 0 && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                color: '#FDE68A',
                fontSize: 11,
                lineHeight: 1.5,
              }}
            >
              <strong>İnsan Onayı Gerekli:</strong> {report.humanReviewReasons.join(' ')}
            </div>
          )}

          {/* Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {report.items.map((item) => {
              const color =
                item.status === 'pass'
                  ? '#34D399'
                  : item.status === 'warn'
                    ? '#FBBF24'
                    : '#FB7185';
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: 'var(--bg-card)',
                    border: `1px solid ${item.status === 'fail' ? 'rgba(244,63,94,0.45)' : 'var(--border)'}`,
                  }}
                >
                  {item.status === 'pass' ? (
                    <CheckCircle2 size={16} color={color} style={{ marginTop: 1, flexShrink: 0 }} />
                  ) : (
                    <AlertTriangle size={16} color={color} style={{ marginTop: 1, flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC' }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>
                      {item.detail}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color,
                      padding: '2px 8px',
                      borderRadius: 999,
                      border: `1px solid ${color}55`,
                    }}
                  >
                    {item.status === 'pass' ? 'GEÇTİ' : item.status === 'warn' ? 'UYARI' : 'HATA'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
