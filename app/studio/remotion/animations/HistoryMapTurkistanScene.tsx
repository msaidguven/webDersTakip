'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const HistoryMapTurkistanScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;

  const mapReveal = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 16 } });
  const routeDraw = interpolate(frame * speed, [12, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const states = [
    { name: 'Asya Hun Devleti', sub: 'MÖ 220 · Teoman · Mete Han', x: 1080, y: 390, delay: 18, color: '#FBBF24' },
    { name: 'I. Göktürk Devleti', sub: 'Bumin Kağan · İlk "Türk" adı', x: 1020, y: 470, delay: 36, color: '#38BDF8' },
    { name: 'II. Göktürk Devleti', sub: 'Kutluk (İlteriş) Kağan · Orhun', x: 1120, y: 545, delay: 54, color: '#22D3EE' },
    { name: 'Uygurlar', sub: 'Karabalgasun · Manihaizm · Yerleşik Hayat', x: 960, y: 635, delay: 72, color: '#34D399' },
  ];

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Sosyal Bilgiler" accentColor="#FBBF24">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Map Frame */}
        <g opacity={mapReveal}>
          <rect x="110" y="220" width="1700" height="560" rx="24" fill="rgba(16, 24, 44, 0.88)" stroke="rgba(251, 191, 36, 0.45)" strokeWidth="2.5" />

          {/* Stylized Eurasian / Turkistan Steppe Contour */}
          <path
            d="M 280 510 Q 340 410 470 400 Q 670 360 880 340 Q 1120 300 1380 335 Q 1540 375 1620 460 Q 1550 610 1350 660 Q 1080 695 820 670 Q 520 655 340 600 Z"
            fill="rgba(251, 191, 36, 0.08)"
            stroke="rgba(251, 191, 36, 0.35)"
            strokeWidth="2.5"
          />

          {/* Hazar Denizi (West) */}
          <path
            d="M 250 430 Q 290 420 295 490 Q 305 585 265 620 Q 225 600 230 510 Z"
            fill="rgba(56, 189, 248, 0.35)"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <text x="262" y="655" textAnchor="middle" fill="#38BDF8" fontSize="20" fontWeight="700">
            Hazar Denizi (Batı)
          </text>

          {/* Kingan Dağları (East) */}
          {[0, 1, 2].map((i) => (
            <polygon
              key={i}
              points={`${1520 + i * 42},490 ${1555 + i * 42},415 ${1590 + i * 42},490`}
              fill="rgba(148, 163, 184, 0.35)"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
          ))}
          <text x="1595" y="528" textAnchor="middle" fill="#CBD5E1" fontSize="20" fontWeight="700">
            Kingan Dağları (Doğu)
          </text>

          {/* East-West Span Arrow */}
          <line
            x1="315"
            y1="285"
            x2={315 + 1250 * routeDraw}
            y2="285"
            stroke="#FBBF24"
            strokeWidth="3"
            strokeDasharray="10 8"
          />
          <text x="940" y="270" textAnchor="middle" fill="#FDE68A" fontSize="21" fontWeight="800">
            Türklerin İlk Ana Yurdu: Türkistan Coğrafyası
          </text>

          {/* Capital Pins: Ötüken & Karabalgasun */}
          <circle cx="1180" cy="445" r="10" fill="#FBBF24" />
          <text x="1200" y="452" fill="#FEF08A" fontSize="20" fontWeight="800">★ Ötüken</text>

          <circle cx="1060" cy="595" r="9" fill="#34D399" />
          <text x="1080" y="602" fill="#34D399" fontSize="19" fontWeight="800">★ Karabalgasun</text>
        </g>

        {/* Animated State Callouts on Left */}
        {states.map((st, idx) => {
          const sp = spring({
            frame: Math.max(0, Math.floor(frame * speed) - st.delay),
            fps,
            config: { damping: 14 },
          });
          return (
            <g key={st.name} transform={`translate(345, ${335 + idx * 96}) scale(${sp})`}>
              <rect width="535" height="78" rx="14" fill="rgba(9, 17, 36, 0.9)" stroke={st.color} strokeWidth="2" />
              <text x="20" y="34" fill={st.color} fontSize="22" fontWeight="800">{st.name}</text>
              <text x="20" y="62" fill="#E2E8F0" fontSize="17">{st.sub}</text>
            </g>
          );
        })}
      </svg>
    </SceneChrome>
  );
};
