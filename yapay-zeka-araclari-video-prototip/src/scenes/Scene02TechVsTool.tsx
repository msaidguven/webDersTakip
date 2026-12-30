import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 2 – TEKNOLOJİ VE ARAÇ AYRIMI (30s)
 * Continuous morphing metaphor: Electric Power Grid -> AI Infrastructure Layer.
 * Smooth historical milestones woven into the infrastructure ribbon (1950, 1956, 2009).
 */
export const Scene02TechVsTool: React.FC<SceneProps> = ({ elapsed }) => {
  // Morph factor: 0 = electric grid & appliances, 1 = AI technology & tools
  const morph = easeInOutCubic(range(elapsed, 6.2, 10.6));
  // Split emphasis highlight for definition callouts
  const infraTag = easeOutCubic(range(elapsed, 9.8, 11.4));
  const toolTag = easeOutCubic(range(elapsed, 13.8, 15.6));
  // Subtle historical ribbon slides in along bottom-middle
  const historyReveal = easeOutCubic(range(elapsed, 20.6, 22.8));

  const accentColor = morph < 0.5 ? '#fbbf24' : '#22d3ee';
  const pulseColor = morph < 0.5 ? '#f59e0b' : '#38bdf8';

  const appliances = [
    { x: 185, labelA: 'Lamba', subA: 'Aydınlatır', labelB: 'Metin Yazarı', subB: 'Yazı üretir', iconA: '💡', iconB: '✍️' },
    { x: 485, labelA: 'Fırın', subA: 'Isıtır', labelB: 'Görsel Üretici', subB: 'Görsel çizer', iconA: '🔥', iconB: '🎨' },
    { x: 785, labelA: 'Televizyon', subA: 'Gösterir', labelB: 'Sesli Asistan', subB: 'Konuşur / anlar', iconA: '📺', iconB: '🎙️' },
    { x: 1085, labelA: 'Buzdolabı', subA: 'Soğutur', labelB: 'Çevirmen', subB: 'Dil çevirir', iconA: '❄️', iconB: '🌐' },
  ];

  const historyItems = [
    { year: '1950', name: 'Alan Turing', desc: '“Makineler düşünebilir mi?” sorusunu sordu.' },
    { year: '1956', name: 'John McCarthy', desc: '“Yapay Zekâ” terimini kullandı (Dartmouth).' },
    { year: '2009', name: 'Fei-Fei Li', desc: 'ImageNet ile makinelerin görerek öğrenmesine öncülük etti.' },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* Top title transitioning seamlessly */}
      <div
        style={{
          position: 'absolute',
          top: 76,
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 5,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 28,
            fontWeight: 800,
            color: '#f8fafc',
          }}
        >
          <span style={{ opacity: 1 - morph, position: morph > 0.5 ? 'absolute' : 'relative', color: '#fbbf24' }}>
            Elektrik Şebekesi ve Ev Aletleri
          </span>
          <span style={{ opacity: morph, position: morph <= 0.5 ? 'absolute' : 'relative', color: '#22d3ee' }}>
            Yapay Zekâ Teknolojisi ve Araçları
          </span>
        </div>
      </div>

      {/* Main continuous SVG diagram */}
      <svg width="1280" height="720" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s2CoreAmber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s2CoreCyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central Infrastructure Core */}
        <circle cx="640" cy="215" r="140" fill="url(#s2CoreAmber)" opacity={1 - morph} />
        <circle cx="640" cy="215" r="140" fill="url(#s2CoreCyan)" opacity={morph} />

        {/* Rotating ring */}
        <circle
          cx="640"
          cy="215"
          r={lerp(72, 82, morph)}
          fill="none"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeDasharray={morph < 0.5 ? '18 10' : '6 8'}
          transform={`rotate(${elapsed * 22} 640 215)`}
        />

        {/* Core housing */}
        <rect
          x="455"
          y="155"
          width="370"
          height="120"
          rx="28"
          fill="rgba(9, 16, 34, 0.92)"
          stroke={accentColor}
          strokeWidth="2.8"
        />

        {/* Core text switches smoothly */}
        <g opacity={1 - morph}>
          <text x="640" y="205" textAnchor="middle" fill="#fbbf24" fontSize="22" fontWeight="800">
            ⚡ ELEKTRİK ŞEBEKESİ
          </text>
          <text x="640" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="500">
            Ortak enerji altyapısı
          </text>
        </g>
        <g opacity={morph}>
          <text x="640" y="205" textAnchor="middle" fill="#67e8f9" fontSize="22" fontWeight="800">
            🧠 YAPAY ZEKÂ TEKNOLOJİSİ
          </text>
          <text x="640" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="500">
            Veri, algoritma ve model altyapısı
          </text>
        </g>

        {/* Energy / Neural conduits from infrastructure down to 4 tools */}
        {appliances.map((item, i) => {
          const path = `M 640 275 C 640 330, ${item.x} 315, ${item.x} 375`;
          return (
            <g key={item.x}>
              <path
                d={path}
                fill="none"
                stroke={pulseColor}
                strokeOpacity="0.45"
                strokeWidth="4"
              />
              <circle r="6" fill={morph < 0.5 ? '#fde047' : '#67e8f9'}>
                <animateMotion
                  dur={`${1.9 + i * 0.18}s`}
                  repeatCount="indefinite"
                  path={path}
                  begin={`${i * 0.3}s`}
                />
              </circle>
              <circle r="4" fill="#ffffff">
                <animateMotion
                  dur={`${1.9 + i * 0.18}s`}
                  repeatCount="indefinite"
                  path={path}
                  begin={`${i * 0.3 + 0.9}s`}
                />
              </circle>
            </g>
          );
        })}

        {/* 4 Device / AI Tool nodes */}
        {appliances.map((item, i) => {
          const cardPop = easeOutCubic(range(elapsed, 0.8 + i * 0.35, 2.0 + i * 0.35));
          return (
            <g
              key={item.x}
              transform={`translate(${item.x - 108}, ${lerp(405, 378, cardPop)})`}
              opacity={cardPop}
            >
              <rect
                width="216"
                height="108"
                rx="18"
                fill="rgba(10, 17, 36, 0.9)"
                stroke={accentColor}
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              {/* Appliance layer */}
              <g opacity={1 - morph}>
                <text x="108" y="42" textAnchor="middle" fontSize="28">
                  {item.iconA}
                </text>
                <text x="108" y="72" textAnchor="middle" fill="#fef3c7" fontSize="18" fontWeight="700">
                  {item.labelA}
                </text>
                <text x="108" y="92" textAnchor="middle" fill="#94a3b8" fontSize="13">
                  {item.subA}
                </text>
              </g>
              {/* AI Tool layer */}
              <g opacity={morph}>
                <text x="108" y="42" textAnchor="middle" fontSize="28">
                  {item.iconB}
                </text>
                <text x="108" y="72" textAnchor="middle" fill="#e0f2fe" fontSize="18" fontWeight="700">
                  {item.labelB}
                </text>
                <text x="108" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="13">
                  {item.subB}
                </text>
              </g>
            </g>
          );
        })}

        {/* Floating clarification tags */}
        <g opacity={infraTag} transform={`translate(${865 + (1 - infraTag) * 18}, 182)`}>
          <rect width="275" height="62" rx="14" fill="rgba(8,47,73,0.78)" stroke="#22d3ee" strokeWidth="1.4" />
          <text x="16" y="26" fill="#67e8f9" fontSize="12" fontWeight="800" letterSpacing="1">
            ALTYAPI (TEKNOLOJİ)
          </text>
          <text x="16" y="47" fill="#e2e8f0" fontSize="13">
            Sistemin çalışmasını sağlayan temel güç
          </text>
        </g>

        <g opacity={toolTag} transform={`translate(76, 315)`}>
          <rect width="315" height="44" rx="999" fill="rgba(76,29,149,0.55)" stroke="#a78bfa" strokeWidth="1.4" />
          <text x="157" y="27" textAnchor="middle" fill="#ede9fe" fontSize="13" fontWeight="700">
            ARAÇ = Belirli bir işi yapan uygulama
          </text>
        </g>
      </svg>

      {/* Subtle woven historical ribbon (not separate heavy bio cards) */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 92,
          opacity: historyReveal,
          transform: `translateY(${(1 - historyReveal) * 26}px)`,
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: 16,
            padding: '14px 26px',
            background: 'rgba(6, 12, 26, 0.86)',
            border: '1px solid rgba(56, 189, 248, 0.34)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {/* Connecting timeline spine */}
          <div
            style={{
              position: 'absolute',
              top: 23,
              left: 48,
              right: 48,
              height: 2,
              background: 'linear-gradient(90deg, #f59e0b, #22d3ee, #a78bfa)',
              opacity: 0.45,
            }}
          />
          {historyItems.map((h, i) => {
            const itemT = easeOutCubic(range(elapsed, 21.0 + i * 1.4, 22.6 + i * 1.4));
            return (
              <div
                key={h.year}
                style={{
                  position: 'relative',
                  opacity: itemT,
                  transform: `translateY(${(1 - itemT) * 10}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: 999,
                      background: i === 0 ? '#f59e0b' : i === 1 ? '#22d3ee' : '#a78bfa',
                      color: '#040814',
                      fontSize: 12,
                      fontWeight: 800,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {h.year}
                  </span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>{h.name}</span>
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.35, color: '#cbd5e1' }}>{h.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
