'use client';
import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const ConceptAiEthicsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const enter = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const enter2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 18), fps, config: { damping: 14 } });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Bilişim Teknolojileri" accentColor="#34D399">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Left: Official Platforms */}
        <g transform={`translate(160, 250) scale(${enter})`} style={{ transformOrigin: '370px 250px' }}>
          <rect x="0" y="0" width="740" height="510" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#34D399" strokeWidth="3" />
          <text x="370" y="60" textAnchor="middle" fill="#34D399" fontSize="28" fontWeight="800">
            Güvenilir Yazılım Platformları
          </text>
          <circle cx="370" cy="185" r="76" fill="rgba(52, 211, 153, 0.16)" stroke="#34D399" strokeWidth="3" />
          <text x="370" y="205" textAnchor="middle" fill="#34D399" fontSize="56">🛡️</text>
          <text x="60" y="325" fill="#E2E8F0" fontSize="22">✓ Yazılımlar yalnızca resmî mağazalardan indirilmelidir.</text>
          <text x="60" y="370" fill="#E2E8F0" fontSize="22">✓ Geliştirici ve dijital imza doğrulaması yapılmalıdır.</text>
          <text x="60" y="415" fill="#22D3EE" fontSize="22" fontWeight="700">✓ Bilinmeyen sitelerden indirilen dosyalara dikkat!</text>
        </g>

        {/* Right: AI Ethics */}
        <g transform={`translate(990, 250) scale(${enter2})`} style={{ transformOrigin: '380px 250px' }}>
          <rect x="0" y="0" width="770" height="510" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#22D3EE" strokeWidth="3" />
          <text x="385" y="60" textAnchor="middle" fill="#22D3EE" fontSize="28" fontWeight="800">
            Yapay Zekâ Etiği ve Doğrulama
          </text>
          {['Adalet ve Tarafsızlık', 'Doğruluk ve Şeffaflık', 'Telif Haklarına Saygı'].map((pill, i) => (
            <g key={pill} transform={`translate(75, ${110 + i * 76})`}>
              <rect width="620" height="56" rx="14" fill="rgba(34, 211, 238, 0.14)" stroke="rgba(34, 211, 238, 0.45)" />
              <text x="310" y="36" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="700">
                ✓ {pill}
              </text>
            </g>
          ))}
          <rect x="75" y="360" width="620" height="96" rx="14" fill="rgba(251, 191, 36, 0.14)" stroke="#FBBF24" />
          <text x="385" y="402" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800">
            Altın Kural: Doğrulama
          </text>
          <text x="385" y="436" textAnchor="middle" fill="#E2E8F0" fontSize="19">
            Yapay zekâ çıktıları birden fazla güvenilir kaynak ile teyit edilmelidir.
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
