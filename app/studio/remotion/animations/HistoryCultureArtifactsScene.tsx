'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const HistoryCultureArtifactsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const s1 = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const s2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 18), fps, config: { damping: 14 } });
  const carve = interpolate(frame * speed, [15, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Sosyal Bilgiler" accentColor="#34D399">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Card 1: Sosyal Yapı & Demircilik */}
        <g transform={`translate(130, 235) scale(${s1})`} style={{ transformOrigin: '270px 260px' }}>
          <rect width="530" height="530" rx="22" fill="rgba(15, 28, 56, 0.88)" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="265" y="54" textAnchor="middle" fill="#38BDF8" fontSize="25" fontWeight="800">
            Sosyal Yapı ve Geçim
          </text>
          <rect x="45" y="95" width="440" height="110" rx="14" fill="rgba(56, 189, 248, 0.12)" stroke="#38BDF8" />
          <text x="265" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="23" fontWeight="800">
            Oguş (Aile) → Boy → Devlet
          </text>
          <text x="265" y="176" textAnchor="middle" fill="#CBD5E1" fontSize="18">
            Sülalelerin birleşmesiyle Boylar oluşur.
          </text>
          <text x="45" y="265" fill="#FEF08A" fontSize="22" fontWeight="700">• Bozkırda Hayvancılık</text>
          <text x="65" y="302" fill="#E2E8F0" fontSize="19">At ve koyun yetiştiriciliği temel geçimdir.</text>
          <text x="45" y="365" fill="#22D3EE" fontSize="22" fontWeight="700">• Demircilik ve Madencilik</text>
          <text x="65" y="402" fill="#E2E8F0" fontSize="19">Kılıç, mızrak ve ok ucu (Temren) üretildi.</text>
        </g>

        {/* Card 2: Orhun Kitabeleri & Balbal */}
        <g transform={`translate(700, 235) scale(${s2})`} style={{ transformOrigin: '270px 260px' }}>
          <rect width="520" height="530" rx="22" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="260" y="54" textAnchor="middle" fill="#FBBF24" fontSize="25" fontWeight="800">
            Orhun Kitabeleri ve Balballar
          </text>

          {/* Orhun Stele Vector Illustration */}
          <g transform="translate(150, 95)">
            <rect x="10" y="245" width="200" height="32" rx="6" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
            <path d="M 45 245 L 55 25 Q 110 -5 165 25 L 175 245 Z" fill="#334155" stroke="#CBD5E1" strokeWidth="3" />
            {/* Animated carved script lines */}
            {[0, 1, 2, 3].map((c) => (
              <line
                key={c}
                x1={76 + c * 22}
                y1="52"
                x2={76 + c * 22}
                y2={52 + 165 * carve}
                stroke="#FBBF24"
                strokeWidth="3"
                strokeDasharray="8 5"
              />
            ))}
          </g>
          <text x="260" y="418" textAnchor="middle" fill="#FEF08A" fontSize="21" fontWeight="800">
            II. Göktürk Dönemi · İlk Yazılı Belgeler
          </text>
          <text x="260" y="465" textAnchor="middle" fill="#E2E8F0" fontSize="18">
            Balbal taşları: Türk heykel sanatının en eski örnekleri
          </text>
        </g>

        {/* Card 3: Uygurlar & Bezeklik Mağarası */}
        <g transform={`translate(1260, 235) scale(${s2})`} style={{ transformOrigin: '265px 260px' }}>
          <rect width="530" height="530" rx="22" fill="rgba(15, 28, 56, 0.88)" stroke="#34D399" strokeWidth="2.5" />
          <text x="265" y="54" textAnchor="middle" fill="#34D399" fontSize="25" fontWeight="800">
            Uygur Sanatı ve Bezeklik
          </text>
          {/* Arch Cave Mural Frame */}
          <path
            d="M 115 340 L 115 180 Q 265 75 415 180 L 415 340 Z"
            fill="rgba(52, 211, 153, 0.14)"
            stroke="#34D399"
            strokeWidth="3"
          />
          <circle cx="265" cy="215" r="56" fill="rgba(251, 191, 36, 0.2)" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="265" y="223" textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="800">Minyatür</text>
          <text x="265" y="405" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">
            Bezeklik Mağarası Minyatürleri
          </text>
          <text x="265" y="445" textAnchor="middle" fill="#CBD5E1" fontSize="18">
            Yerleşik hayatla tapınak mimarisi ve
          </text>
          <text x="265" y="472" textAnchor="middle" fill="#CBD5E1" fontSize="18">
            minyatür sanatı gelişmiştir.
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
