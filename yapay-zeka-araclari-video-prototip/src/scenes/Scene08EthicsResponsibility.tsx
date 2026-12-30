import React from 'react';
import { SceneProps } from '../types';
import { easeOutCubic, range } from '../math';

/**
 * SAHNE 8 – ETİK, TELİF VE SORUMLULUK (28s)
 * Three architectural pillars converging on a central human compass of responsibility:
 * 1. Mahremiyet / İzinsiz Fotoğraf
 * 2. Telif / Kaynak Gösterme
 * 3. Denetlenmemiş Öneri
 */
export const Scene08EthicsResponsibility: React.FC<SceneProps> = ({ elapsed }) => {
  const p1 = easeOutCubic(range(elapsed, 0.8, 2.6));
  const p2 = easeOutCubic(range(elapsed, 7.6, 9.4));
  const p3 = easeOutCubic(range(elapsed, 14.8, 16.6));
  const core = easeOutCubic(range(elapsed, 19.6, 21.8));

  const pillars = [
    {
      x: 240,
      color: '#38bdf8',
      icon: '🔒',
      title: 'Mahremiyet',
      bad: 'İzinsiz fotoğraf paylaşma',
      good: 'Kişisel veriye ve izne saygı',
      reveal: p1,
    },
    {
      x: 640,
      color: '#fbbf24',
      icon: '©️',
      title: 'Telif ve Emek',
      bad: 'Kaynak göstermeden sahiplenme',
      good: 'Emeği tanıma, kaynak gösterme',
      reveal: p2,
    },
    {
      x: 1040,
      color: '#34d399',
      icon: '⚖️',
      title: 'Denetim',
      bad: 'Öneriyi kontrolsüz kullanma',
      good: 'Son kararı insan olarak verme',
      reveal: p3,
    },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 76, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', color: '#34d399' }}>
          ETİK · TELİF · İNSAN SORUMLULUĞU
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
          Sorumluluk <span style={{ color: '#fbbf24' }}>İnsana Aittir</span>
        </div>
      </div>

      {/* Connecting Energy Arcs */}
      <svg width="1280" height="720" style={{ position: 'absolute', inset: 0 }}>
        {pillars.map((p, i) => (
          <g key={p.title} opacity={p.reveal}>
            <path
              d={`M ${p.x} 415 C ${p.x} 475, 640 462, 640 508`}
              fill="none"
              stroke={p.color}
              strokeWidth="2.5"
              strokeOpacity="0.6"
            />
            <circle r="5" fill={p.color}>
              <animateMotion
                dur={`${2.1 + i * 0.25}s`}
                repeatCount="indefinite"
                path={`M ${p.x} 415 C ${p.x} 475, 640 462, 640 508`}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* 3 Pillars */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 170,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 26,
        }}
      >
        {pillars.map((p) => (
          <div
            key={p.title}
            className="glass-panel"
            style={{
              borderRadius: 22,
              padding: 24,
              borderColor: `${p.color}88`,
              opacity: p.reveal,
              transform: `translateY(${(1 - p.reveal) * 26}px)`,
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 10 }}>{p.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: p.color, marginBottom: 14 }}>
              {p.title}
            </div>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                background: 'rgba(244,63,94,0.14)',
                border: '1px solid rgba(244,63,94,0.34)',
                color: '#fecdd3',
                fontSize: 13,
                marginBottom: 10,
              }}
            >
              ✕ {p.bad}
            </div>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                background: 'rgba(16,185,129,0.16)',
                border: '1px solid rgba(52,211,153,0.4)',
                color: '#d1fae5',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              ✓ {p.good}
            </div>
          </div>
        ))}
      </div>

      {/* Central Human Responsibility Core */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 160,
          top: 506,
          opacity: core,
          transform: `scale(${0.94 + 0.06 * core})`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '14px 34px',
            borderRadius: 999,
            background: 'rgba(6, 20, 26, 0.94)',
            border: '2px solid rgba(52, 211, 153, 0.65)',
            boxShadow: '0 0 40px rgba(16, 185, 129, 0.28)',
            fontSize: 21,
            fontWeight: 800,
            color: '#f8fafc',
          }}
        >
          “Yapay zekâyı kullanmak kadar, <span style={{ color: '#34d399' }}>nasıl kullandığımız</span> da önemlidir.”
        </div>
      </div>
    </div>
  );
};
