import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 5 – YARATICILIK VE İNSANIN ROLÜ (26s)
 * Human-led creative cosmos: Idea -> Prompt -> First Draft -> Human Refinement.
 * Rings, aurora colors, and explorer silhouette adjust live as human decisions apply.
 */
export const Scene05CreativityHuman: React.FC<SceneProps> = ({ elapsed }) => {
  const step1 = easeOutCubic(range(elapsed, 0.5, 2.2));
  const step2 = easeOutCubic(range(elapsed, 5.5, 7.2));
  const step3 = easeOutCubic(range(elapsed, 10.5, 12.2));
  const step4 = easeOutCubic(range(elapsed, 14.8, 17.5));
  const finalMsg = easeOutCubic(range(elapsed, 20.6, 22.4));

  // Planet transforms under human guidance
  const ringAngle = lerp(-12, -26, step4);
  const auroraOpacity = lerp(0.08, 0.72, step4);
  const explorerOpacity = easeInOutCubic(range(elapsed, 15.6, 17.8));

  const stages = [
    { num: '1', label: 'İnsan Fikri', sub: 'Hayal & amaç', active: step1, color: '#fde047' },
    { num: '2', label: 'Komut', sub: 'Açık tarif', active: step2, color: '#38bdf8' },
    { num: '3', label: 'İlk Çıktı', sub: 'Yapay zekâ taslağı', active: step3, color: '#c084fc' },
    { num: '4', label: 'İnsan Düzenlemesi', sub: 'Seçme & geliştirme', active: step4, color: '#34d399' },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* Live Cosmic Canvas */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 90,
          height: 360,
          borderRadius: 24,
          overflow: 'hidden',
          border: '1.5px solid rgba(192,132,252,0.42)',
          boxShadow: '0 24px 68px rgba(0,0,0,0.55)',
        }}
      >
        <svg width="1104" height="360" viewBox="0 0 1104 360" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="s5Space" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#090724" />
              <stop offset="55%" stopColor="#1e124d" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
            <radialGradient id="s5Planet" cx="35%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="52%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
            <linearGradient id="s5Aurora" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0" />
              <stop offset="40%" stopColor="#2dd4bf" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#f472b6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1104" height="360" fill="url(#s5Space)" />

          {/* Twinkling stars */}
          {Array.from({ length: 42 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 97 + 41) % 1104}
              cy={(i * 53 + 23) % 240}
              r={i % 5 === 0 ? 2.4 : 1.3}
              fill="#f8fafc"
              opacity={0.35 + 0.5 * Math.abs(Math.sin(elapsed * 1.4 + i))}
            />
          ))}

          {/* Aurora wave added in Human Refinement */}
          <path
            d={`M 0 110 Q 280 ${45 + Math.sin(elapsed * 1.2) * 14} 560 95 T 1104 70 L 1104 155 Q 720 190 380 135 T 0 175 Z`}
            fill="url(#s5Aurora)"
            opacity={auroraOpacity}
          />

          {/* Sketch wireframe appears first, then rich planet */}
          <g transform="translate(650, 165)" opacity={Math.max(0.25, step1)}>
            <circle
              r="92"
              fill="none"
              stroke="#fde047"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              opacity={1 - step3}
            />
            <g opacity={step3}>
              {/* Back half ring */}
              <ellipse
                rx="185"
                ry="38"
                fill="none"
                stroke="#f9a8d4"
                strokeWidth="10"
                strokeOpacity="0.55"
                transform={`rotate(${ringAngle})`}
              />
              {/* Planet sphere */}
              <circle r="92" fill="url(#s5Planet)" />
              {/* Front crescent highlight */}
              <ellipse
                rx="185"
                ry="38"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="4"
                strokeDasharray="280 300"
                transform={`rotate(${ringAngle})`}
              />
            </g>
          </g>

          {/* Small moon */}
          <circle
            cx={880 + Math.cos(elapsed * 0.5) * 16}
            cy={96 + Math.sin(elapsed * 0.5) * 8}
            r="22"
            fill="#e2e8f0"
            opacity={step3 * 0.9}
          />

          {/* Floating cliff & human explorer silhouette added by human choice */}
          <g opacity={explorerOpacity} transform={`translate(0, ${(1 - explorerOpacity) * 30})`}>
            <path d="M 110 360 L 160 280 L 290 258 L 395 292 L 450 360 Z" fill="#0f172a" />
            <path d="M 160 280 L 290 258 L 395 292" fill="none" stroke="#67e8f9" strokeWidth="2.5" opacity="0.65" />
            {/* Explorer silhouette */}
            <circle cx="275" cy="214" r="10" fill="#020617" stroke="#fde047" strokeWidth="1.5" />
            <path d="M 275 224 L 275 258 M 275 234 L 292 226 M 275 234 L 262 246 M 275 258 L 265 278 M 275 258 L 286 278" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* Live adjustment indicators during Step 4 */}
          {step4 > 0.05 && (
            <g transform="translate(26, 26)" opacity={step4}>
              <rect width="232" height="74" rx="14" fill="rgba(6,10,24,0.8)" stroke="rgba(52,211,153,0.6)" />
              <text x="16" y="25" fill="#6ee7b7" fontSize="11" fontWeight="800" letterSpacing="1">
                İNSAN KARARLARI
              </text>
              <text x="16" y="45" fill="#e2e8f0" fontSize="12">Halka Açısı: {Math.round(ringAngle)}° · Aurora: Açık</text>
              <text x="16" y="62" fill="#e2e8f0" fontSize="12">Kompozisyon: Kaşif eklendi ✓</text>
            </g>
          )}
        </svg>
      </div>

      {/* 4-Node Process Loop */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 474,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
      >
        {stages.map((s) => (
          <div
            key={s.num}
            className="glass-panel"
            style={{
              borderRadius: 16,
              padding: '12px 16px',
              borderColor: s.active > 0.2 ? s.color : 'rgba(148,163,184,0.2)',
              opacity: 0.4 + 0.6 * s.active,
              transform: `translateY(${(1 - s.active) * 8}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  background: s.active > 0.2 ? s.color : '#334155',
                  color: '#050814',
                  fontSize: 13,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.num}
              </span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>{s.label}</div>
                <div style={{ fontSize: 12, color: '#cbd5e1' }}>{s.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Core Takeaway Banner */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 562,
          display: 'flex',
          justifyContent: 'center',
          opacity: finalMsg,
          transform: `translateY(${(1 - finalMsg) * 14}px)`,
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.92)',
            border: '1.5px solid rgba(253, 224, 71, 0.6)',
            fontSize: 20,
            fontWeight: 800,
            color: '#fef9c3',
          }}
        >
          Yapay zekâ yardımcıdır. Yaratıcı kararları veren <span style={{ color: '#fde047' }}>insandır</span>.
        </div>
      </div>
    </div>
  );
};
