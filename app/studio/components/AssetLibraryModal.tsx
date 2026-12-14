'use client';
import React, { useState } from 'react';
import { Database, ShieldCheck, X } from 'lucide-react';
import { STUDIO_ASSET_LIBRARY } from '../data/assetLibrary';
import { AssetCategory, MediaAssetLibraryItem } from '../types/scenePlan';

interface AssetLibraryModalProps {
  onClose: () => void;
  onAttachAsset?: (item: MediaAssetLibraryItem) => void;
}

const CATEGORIES: { value: AssetCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'map', label: 'Haritalar' },
  { value: 'artifact', label: 'Tarihî Eserler' },
  { value: 'background', label: 'Arka Planlar' },
  { value: 'illustration', label: 'İllüstrasyonlar' },
  { value: 'object', label: 'Nesneler' },
  { value: 'music', label: 'Müzikler' },
  { value: 'sfx', label: 'Ses Efektleri' },
];

export const AssetLibraryModal: React.FC<AssetLibraryModalProps> = ({ onClose, onAttachAsset }) => {
  const [filter, setFilter] = useState<AssetCategory | 'all'>('all');

  const items =
    filter === 'all'
      ? STUDIO_ASSET_LIBRARY
      : STUDIO_ASSET_LIBRARY.filter((a) => a.category === filter);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(2, 6, 23, 0.84)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 115,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 860,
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
            <Database size={16} color="#22D3EE" />
            <span>Görsel &amp; Medya Varlık Kütüphanesi ({STUDIO_ASSET_LIBRARY.length} Doğrulanmış Varlık)</span>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, padding: '10px 14px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className="btn"
              style={{
                padding: '4px 10px',
                fontSize: 11,
                borderColor: filter === c.value ? 'var(--accent-cyan)' : 'var(--border)',
                color: filter === c.value ? '#22D3EE' : 'var(--text-secondary)',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="panel-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, overflowY: 'auto' }}>
          {items.map((item) => {
            const isImage = item.previewUrl.endsWith('.jpg') || item.previewUrl.endsWith('.png');
            return (
              <div
                key={item.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {isImage && (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    style={{
                      width: '100%',
                      height: 112,
                      objectFit: 'cover',
                      borderRadius: 6,
                      border: '1px solid var(--border)',
                    }}
                  />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <strong style={{ fontSize: 12, color: '#F8FAFC' }}>{item.name}</strong>
                  <span className="badge">{item.category}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <div><strong>Kaynak:</strong> {item.source}</div>
                  <div><strong>Lisans:</strong> {item.license} · <strong>Biçim:</strong> {item.format}</div>
                  <div><strong>Ders:</strong> {item.subject} · {item.topic}</div>
                </div>
                {item.historicalVerificationNote && (
                  <div
                    style={{
                      fontSize: 10,
                      color: '#FDE68A',
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      borderRadius: 6,
                      padding: '6px 8px',
                      display: 'flex',
                      gap: 6,
                      alignItems: 'flex-start',
                    }}
                  >
                    <ShieldCheck size={13} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{item.historicalVerificationNote}</span>
                  </div>
                )}
                {onAttachAsset && (
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
                    <button
                      className="btn btn-primary"
                      style={{ fontSize: 11, padding: '4px 10px' }}
                      onClick={() => {
                        onAttachAsset(item);
                        onClose();
                      }}
                    >
                      Seçili Sahneye Ekle
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
