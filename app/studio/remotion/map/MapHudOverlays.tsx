'use client';
import React from 'react';
import { GEO_DATASET_DOCUMENTATION } from '../../data/geo/geoCatalog';
import { GeoDatasetReference } from '../../types/sceneLibraryModels';

export interface MapTitlePlaqueProps {
  kicker: string;
  title: string;
  periodOrSubtitle?: string;
  accentColor?: string;
  missingBoundaryNotice?: string;
}

export const MapTitlePlaque: React.FC<MapTitlePlaqueProps> = ({
  kicker,
  title,
  periodOrSubtitle,
  accentColor = '#B45309',
  missingBoundaryNotice,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        bottom: 38,
        maxWidth: 680,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 28,
        pointerEvents: 'none',
      }}
    >
      {missingBoundaryNotice && (
        <div
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            background: 'rgba(254, 243, 199, 0.96)',
            border: '1.5px solid #D97706',
            color: '#92400E',
            fontSize: 13,
            fontWeight: 800,
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.1)',
          }}
        >
          ⚠ {missingBoundaryNotice}
        </div>
      )}

      <div
        style={{
          padding: '14px 22px',
          borderRadius: 16,
          background: 'rgba(255, 255, 255, 0.95)',
          border: `1.5px solid ${accentColor}`,
          boxShadow: '0 12px 30px rgba(15, 23, 42, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: '0.13em',
            textTransform: 'uppercase',
            color: accentColor,
          }}
        >
          <span>{kicker}</span>
          {periodOrSubtitle && (
            <>
              <span style={{ color: '#CBD5E1' }}>•</span>
              <span style={{ color: '#475569' }}>{periodOrSubtitle}</span>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: 26,
            fontWeight: 900,
            color: '#0F172A',
            marginTop: 4,
            lineHeight: 1.22,
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};

export interface MapTimelineOrLegendStripProps {
  mode: 'timeline' | 'legend';
  items: {
    id: string;
    topLabel?: string;
    label: string;
    color: string;
    active?: boolean;
  }[];
  geoDataset?: GeoDatasetReference;
}

export const MapTimelineOrLegendStrip: React.FC<MapTimelineOrLegendStripProps> = ({
  mode,
  items,
  geoDataset,
}) => {
  const doc = geoDataset ? GEO_DATASET_DOCUMENTATION[geoDataset.datasetId] : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        right: 56,
        bottom: 38,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 6,
        zIndex: 28,
        pointerEvents: 'none',
      }}
    >
      {items.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            padding: '10px 14px',
            borderRadius: 14,
            background: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #CBD5E1',
            boxShadow: '0 10px 26px rgba(15, 23, 42, 0.1)',
          }}
        >
          {items.map((it) => {
            const isActive = it.active ?? true;
            return (
              <div
                key={it.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 12px',
                  borderRadius: 10,
                  background: mode === 'timeline' && isActive ? `${it.color}18` : 'transparent',
                  border:
                    mode === 'timeline' && isActive
                      ? `1.5px solid ${it.color}`
                      : '1px solid transparent',
                  opacity: mode === 'timeline' ? (isActive ? 1 : 0.52) : 1,
                }}
              >
                {mode === 'legend' && (
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      background: it.color,
                      border: '1px solid rgba(15,23,42,0.2)',
                      display: 'inline-block',
                    }}
                  />
                )}
                <div>
                  {it.topLabel && (
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 900,
                        color: it.color,
                        letterSpacing: '0.06em',
                      }}
                    >
                      {it.topLabel}
                    </div>
                  )}
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A' }}>
                    {it.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {geoDataset && (
        <div
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            background: 'rgba(15, 23, 42, 0.76)',
            color: '#E2E8F0',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          Kaynak: {doc?.scale || ''} {geoDataset.sourceName} · Lisans: {geoDataset.license}
        </div>
      )}
    </div>
  );
};
