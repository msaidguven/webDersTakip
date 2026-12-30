import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 1 – AÇILIŞ: BİRÇOK GÖREV, BİRÇOK ARAÇ (18s)
 * Camera glides through one connected digital space where 5 AI processes
 * happen simultaneously as living events: text synthesis, photo transformation,
 * sound wave analysis, live translation arc, and numerical data → chart.
 */
export const Scene01Opening: React.FC<SceneProps> = ({ elapsed }) => {
  // Cinematic camera zoom & slight lateral glide converging to center question
  const glideIn = easeOutCubic(range(elapsed, 0, 12));
  const focusCenter = easeInOutCubic(range(elapsed, 11, 14.5));
  const camScale = lerp(1.06, 0.96, glideIn) + focusCenter * 0.04;
  const camX = Math.sin(elapsed * 0.28) * 14 * (1 - focusCenter);
  const camY = Math.cos(elapsed * 0.22) * 8 * (1 - focusCenter);

  // Live typing for text generation module
  const textTarget = 'Güneş enerjisi doğayı korur...';
  const charCount = Math.floor(range(elapsed, 0.4, 5.2) * textTarget.length);
  const typedText = textTarget.slice(0, charCount);

  // Photo scanner transform sweep (left = raw monochrome, right = stylized vivid)
  const scanPct = easeInOutCubic(range(elapsed, 1.0, 6.2));

  // Translation bridge cycle
  const transT = range(elapsed, 1.8, 10.5);
  const transText =
    transT < 0.35 ? 'Merhaba Dünya' : transT < 0.7 ? 'Hello World' : 'Bonjour le Monde';
  const transLang = transT < 0.35 ? 'TR' : transT < 0.7 ? 'EN' : 'FR';

  // Rising data bars
  const barHeights = [34, 62, 48, 86, 72, 104, 92];
  const barGrow = easeOutCubic(range(elapsed, 3.2, 8.8));

  // Dim constellation slightly when central question rises
  const fieldOpacity = lerp(1, 0.28, focusCenter);
  const questionEnter = easeOutCubic(range(elapsed, 11.4, 13.0));
  const titleEnter = easeOutCubic(range(elapsed, 13.2, 15.0));

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* Connected 3D-like orbital canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: '640px 360px',
          opacity: fieldOpacity,
          transition: 'opacity 0.2s linear',
        }}
      >
        {/* Glowing neural conduits connecting all 5 events to the central core */}
        <svg width="1280" height="720" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="s1LineCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="s1LineViolet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="s1Wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
            <radialGradient id="s1CoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#6366f1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
            <clipPath id="s1PhotoSplit">
              <rect x="0" y="0" width={Math.max(2, scanPct * 250)} height="130" rx="10" />
            </clipPath>
          </defs>

          {/* Orbit rings around central AI hub */}
          <ellipse
            cx="640"
            cy="345"
            rx="390"
            ry="175"
            fill="none"
            stroke="rgba(56,189,248,0.16)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="640"
            cy="345"
            rx="250"
            ry="112"
            fill="none"
            stroke="rgba(167,139,250,0.16)"
            strokeWidth="1.2"
          />

          {/* Curved fiber links to the 5 living stations */}
          {[
            'M 640 345 C 480 280, 380 210, 260 195',
            'M 640 345 C 790 270, 900 205, 1020 195',
            'M 640 345 C 500 390, 380 430, 280 455',
            'M 640 345 C 780 395, 885 435, 990 465',
            'M 640 345 C 640 245, 640 190, 640 148',
          ].map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="url(#s1LineCyan)" strokeWidth="2.5" />
              <circle r="4.5" fill={i % 2 === 0 ? '#67e8f9' : '#c4b5fd'}>
                <animateMotion
                  dur={`${2.6 + i * 0.45}s`}
                  repeatCount="indefinite"
                  path={d}
                  begin={`${i * 0.25}s`}
                />
              </circle>
            </g>
          ))}

          {/* Central pulsing AI core */}
          <circle cx="640" cy="345" r="145" fill="url(#s1CoreGlow)" />
          <circle
            cx="640"
            cy="345"
            r={52 + Math.sin(elapsed * 2.4) * 3}
            fill="rgba(10,18,38,0.88)"
            stroke="#22d3ee"
            strokeWidth="2.4"
          />
          <circle
            cx="640"
            cy="345"
            r={34 + Math.cos(elapsed * 3.1) * 2}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.6"
            strokeDasharray="10 6"
            transform={`rotate(${elapsed * 24} 640 345)`}
          />
          <circle cx="640" cy="345" r="12" fill="#67e8f9" />
          <circle cx="640" cy="345" r="6" fill="#ffffff" />

          {/* Event 1: Top-Center Live Translation Arc */}
          <g transform="translate(500, 96)">
            <rect
              width="280"
              height="68"
              rx="16"
              fill="rgba(9,16,34,0.82)"
              stroke="rgba(103,232,249,0.45)"
              strokeWidth="1.5"
            />
            <text
              x="22"
              y="26"
              fill="#67e8f9"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.2"
            >
              ÇEVİRİ AKIŞI · {transLang}
            </text>
            <text x="22" y="50" fill="#f8fafc" fontSize="20" fontWeight="700">
              {transText}
            </text>
            <circle cx="250" cy="34" r="14" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" />
            <text x="250" y="38" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              ⇄
            </text>
          </g>

          {/* Event 2: Left-Top Text Synthesis */}
          <g transform="translate(92, 148)">
            <rect
              width="270"
              height="118"
              rx="16"
              fill="rgba(9,16,34,0.84)"
              stroke="rgba(56,189,248,0.42)"
              strokeWidth="1.5"
            />
            <text x="18" y="28" fill="#38bdf8" fontSize="11" fontWeight="700" letterSpacing="1.1">
              METİN OLUŞTURMA
            </text>
            <text x="18" y="62" fill="#f1f5f9" fontSize="16" fontWeight="600">
              {typedText.slice(0, 18)}
            </text>
            <text x="18" y="88" fill="#f1f5f9" fontSize="16" fontWeight="600">
              {typedText.slice(18)}
              {Math.floor(elapsed * 3) % 2 === 0 && (
                <tspan fill="#22d3ee">▌</tspan>
              )}
            </text>
            <rect x="18" y="102" width={Math.max(8, range(elapsed, 0.4, 5.2) * 234)} height="3" rx="2" fill="#22d3ee" />
          </g>

          {/* Event 3: Right-Top Photo -> Stylized Artwork Scanner */}
          <g transform="translate(918, 140)">
            <rect
              width="274"
              height="156"
              rx="16"
              fill="rgba(9,16,34,0.84)"
              stroke="rgba(167,139,250,0.45)"
              strokeWidth="1.5"
            />
            <text x="16" y="24" fill="#c4b5fd" fontSize="11" fontWeight="700" letterSpacing="1.1">
              GÖRSEL DÖNÜŞÜM
            </text>
            <g transform="translate(12, 34)">
              {/* Raw grayscale landscape */}
              <rect width="250" height="110" rx="10" fill="#1e293b" />
              <circle cx="195" cy="30" r="14" fill="#64748b" />
              <polygon points="0,110 75,45 145,110" fill="#334155" />
              <polygon points="90,110 175,38 250,110" fill="#475569" />
              {/* Vivid AI-transformed overlay revealed by moving scan line */}
              <g clipPath="url(#s1PhotoSplit)">
                <rect width="250" height="110" rx="10" fill="url(#s1LineViolet)" opacity="0.92" />
                <circle cx="195" cy="30" r="15" fill="#fde047" />
                <polygon points="0,110 75,45 145,110" fill="#0f766e" />
                <polygon points="90,110 175,38 250,110" fill="#4338ca" />
                <rect y="92" width="250" height="18" fill="#0ea5e9" opacity="0.55" />
              </g>
              {/* Moving laser scan bar */}
              <line
                x1={scanPct * 250}
                y1="0"
                x2={scanPct * 250}
                y2="110"
                stroke="#67e8f9"
                strokeWidth="3"
              />
            </g>
          </g>

          {/* Event 4: Left-Bottom Harmonic Sound Wave */}
          <g transform="translate(106, 396)">
            <rect
              width="290"
              height="122"
              rx="16"
              fill="rgba(9,16,34,0.84)"
              stroke="rgba(244,114,182,0.42)"
              strokeWidth="1.5"
            />
            <text x="18" y="26" fill="#f472b6" fontSize="11" fontWeight="700" letterSpacing="1.1">
              SES DALGALARI
            </text>
            {Array.from({ length: 24 }).map((_, i) => {
              const amp =
                12 +
                28 *
                  Math.abs(Math.sin(elapsed * 4.5 + i * 0.42)) *
                  Math.sin((i / 23) * Math.PI);
              return (
                <rect
                  key={i}
                  x={22 + i * 10.4}
                  y={72 - amp / 2}
                  width="5"
                  height={amp}
                  rx="2.5"
                  fill="url(#s1Wave)"
                />
              );
            })}
            <text x="18" y="106" fill="#94a3b8" fontSize="12">
              Frekans algılama · Doğal konuşma
            </text>
          </g>

          {/* Event 5: Right-Bottom Data -> Chart */}
          <g transform="translate(886, 392)">
            <rect
              width="296"
              height="138"
              rx="16"
              fill="rgba(9,16,34,0.84)"
              stroke="rgba(16,185,129,0.44)"
              strokeWidth="1.5"
            />
            <text x="18" y="26" fill="#34d399" fontSize="11" fontWeight="700" letterSpacing="1.1">
              VERİ → GRAFİK
            </text>
            <g transform="translate(22, 118)">
              {barHeights.map((h, i) => {
                const curH = h * barGrow * (0.94 + 0.06 * Math.sin(elapsed * 2 + i));
                return (
                  <rect
                    key={i}
                    x={i * 35}
                    y={-curH * 0.72}
                    width="22"
                    height={curH * 0.72}
                    rx="4"
                    fill={i === 5 ? '#34d399' : '#0891b2'}
                    opacity={0.88}
                  />
                );
              })}
              {/* Trend polyline */}
              <polyline
                fill="none"
                stroke="#fde047"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={barHeights
                  .map((h, i) => `${i * 35 + 11},${-(h * barGrow * 0.72) - 4}`)
                  .join(' ')}
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Central Curiosity Hook & Title Reveal */}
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
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            opacity: questionEnter,
            transform: `translateY(${(1 - questionEnter) * 24}px)`,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: '#f8fafc',
            textShadow: '0 8px 40px rgba(0,0,0,0.85)',
          }}
        >
          Yapay zekâ her işi <span style={{ color: '#22d3ee' }}>aynı şekilde</span> mi yapar?
        </div>

        <div
          style={{
            marginTop: 28,
            opacity: titleEnter,
            transform: `translateY(${(1 - titleEnter) * 20}px)`,
            padding: '14px 32px',
            borderRadius: 999,
            background: 'rgba(6, 12, 26, 0.88)',
            border: '1px solid rgba(34, 211, 238, 0.5)',
            boxShadow: '0 0 40px rgba(34, 211, 238, 0.25)',
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              background: 'linear-gradient(90deg, #67e8f9, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Yapay Zekâ Araçları — Fikirden Sorumlu Kullanıma
          </span>
        </div>
      </div>
    </div>
  );
};
