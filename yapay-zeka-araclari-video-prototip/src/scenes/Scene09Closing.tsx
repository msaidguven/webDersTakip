import React from 'react';
import { SceneProps } from '../types';
import { easeOutCubic, range } from '../math';

/**
 * SAHNE 9 – KAPANIŞ (26s)
 * Returns visually to Scene 1's laboratory — now harmonious and human-guided.
 * Features a calm 7s reflection question with an animated ring before revealing
 * the 3-pillar answer triad.
 */
export const Scene09Closing: React.FC<SceneProps> = ({ elapsed }) => {
  const orbitFade = easeOutCubic(range(elapsed, 0.4, 2.2));
  const questionIn = easeOutCubic(range(elapsed, 6.2, 7.8));
  const thinkProgress = range(elapsed, 7.8, 15.8);
  const answerIn = easeOutCubic(range(elapsed, 16.0, 17.8));

  const ringRadius = 38;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = circumference * (1 - thinkProgress);

  const orbitingLabels = [
    { label: 'Doğru Araç', angle: 0, color: '#22d3ee' },
    { label: 'Açık Komut', angle: 90, color: '#a78bfa' },
    { label: 'Doğrulama', angle: 180, color: '#34d399' },
    { label: 'Etik & Sorumluluk', angle: 270, color: '#fbbf24' },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* Harmonious Illuminated Lab Orbit */}
      <svg
        width="1280"
        height="720"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: orbitFade * (answerIn > 0.2 ? 0.55 : 0.9),
          transition: 'opacity 0.3s ease',
        }}
      >
        <defs>
          <radialGradient id="s9Core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="640" cy="360" r="290" fill="url(#s9Core)" />
        <ellipse
          cx="640"
          cy="360"
          rx="420"
          ry="178"
          fill="none"
          stroke="rgba(34,211,238,0.28)"
          strokeWidth="1.6"
          strokeDasharray="8 8"
        />
        <ellipse
          cx="640"
          cy="360"
          rx="280"
          ry="120"
          fill="none"
          stroke="rgba(251,191,36,0.22)"
          strokeWidth="1.4"
        />

        {/* Orbiting node chips */}
        {orbitingLabels.map((item) => {
          const rad = ((item.angle + elapsed * 12) * Math.PI) / 180;
          const x = 640 + Math.cos(rad) * 420;
          const y = 360 + Math.sin(rad) * 178;
          return (
            <g key={item.label} transform={`translate(${x}, ${y})`}>
              <circle r="10" fill={item.color} />
              <circle r="16" fill="none" stroke={item.color} strokeOpacity="0.45" />
            </g>
          );
        })}
      </svg>

      {/* Center Content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 100px',
          textAlign: 'center',
        }}
      >
        {/* Phase 1: Welcoming Return */}
        {elapsed < 6.8 && (
          <div style={{ opacity: orbitFade * (1 - questionIn) }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.14em', color: '#22d3ee', marginBottom: 10 }}>
              LABORATUVARA DÖNÜŞ
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, color: '#f8fafc', lineHeight: 1.25 }}>
              Artık kontrol <span style={{ color: '#fde047' }}>sende</span>.
            </div>
          </div>
        )}

        {/* Phase 2: Reflection Question + Thinking Ring */}
        {elapsed >= 6.0 && (
          <div
            style={{
              opacity: questionIn,
              transform: `translateY(${(1 - questionIn) * 18}px)`,
              maxWidth: 920,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#a78bfa', marginBottom: 10 }}>
              DÜŞÜNME SORUSU
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: '#f8fafc', lineHeight: 1.28 }}>
              Bir yapay zekâ aracından iyi sonuç almak için <span style={{ color: '#22d3ee' }}>en önemli şey</span> nedir?
            </div>

            {/* Thinking progress ring while pausing */}
            {thinkProgress > 0 && answerIn < 0.95 && (
              <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, opacity: 1 - answerIn }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r={ringRadius} fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="6" />
                  <circle
                    cx="45"
                    cy="45"
                    r={ringRadius}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    transform="rotate(-90 45 45)"
                  />
                  <text x="45" y="51" textAnchor="middle" fill="#67e8f9" fontSize="22" fontWeight="800" fontFamily="var(--font-mono)">
                    {Math.max(1, Math.ceil((1 - thinkProgress) * 8))}
                  </text>
                </svg>
              </div>
            )}

            {/* Answer Triad */}
            <div
              style={{
                marginTop: 26,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 18,
                opacity: answerIn,
                transform: `translateY(${(1 - answerIn) * 18}px)`,
              }}
            >
              {[
                { num: '1', label: 'Doğru Aracı Seçmek', color: '#22d3ee' },
                { num: '2', label: 'Açık Komut Vermek', color: '#a78bfa' },
                { num: '3', label: 'Çıktıyı Denetlemek', color: '#34d399' },
              ].map((a) => (
                <div
                  key={a.num}
                  className="glass-panel"
                  style={{
                    borderRadius: 18,
                    padding: '18px 20px',
                    borderColor: `${a.color}88`,
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 800, color: a.color, fontFamily: 'var(--font-mono)', marginBottom: 6 }}>
                    0{a.num}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#f8fafc' }}>{a.label}</div>
                </div>
              ))}
            </div>

            {/* Subtle closing badge */}
            <div
              style={{
                marginTop: 30,
                opacity: answerIn,
                fontSize: 13,
                fontWeight: 600,
                color: '#94a3b8',
                letterSpacing: '0.06em',
              }}
            >
              BTY.6.5.2 · Yapay Zekâ Araçları — Fikirden Sorumlu Kullanıma · DersTakip
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
