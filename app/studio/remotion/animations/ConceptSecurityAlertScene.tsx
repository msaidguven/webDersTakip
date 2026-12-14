'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const ConceptSecurityAlertScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const enter = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const pulse = 0.94 + 0.06 * Math.sin((frame * speed) / 5);

  const packetX = interpolate((frame * speed) % 60, [0, 60], [600, 1080]);

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Bilişim Teknolojileri" accentColor="#FB7185">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Left: Crack Warning */}
        <g transform={`translate(160, 250) scale(${enter})`} style={{ transformOrigin: '360px 260px' }}>
          <rect x="0" y="0" width="700" height="510" rx="24" fill="rgba(45, 14, 28, 0.72)" stroke="#FB7185" strokeWidth="3" />
          <g transform={`translate(350, 150) scale(${pulse})`}>
            <circle cx="0" cy="0" r="85" fill="rgba(251, 113, 133, 0.18)" stroke="#FB7185" strokeWidth="4" />
            <text x="0" y="24" textAnchor="middle" fill="#FB7185" fontSize="64">⚠️</text>
          </g>
          <text x="350" y="280" textAnchor="middle" fill="#FECDD3" fontSize="28" fontWeight="800">
            Lisanssız ve Kırılmış (Crack&apos;li) Yazılım
          </text>
          <text x="60" y="340" fill="#E2E8F0" fontSize="22">• Lisans korumasının yasa dışı kaldırılmasıdır.</text>
          <text x="60" y="385" fill="#FB7185" fontSize="22" fontWeight="700">✗ Zararlı yazılım (virüs/trojan) bulaşma riski</text>
          <text x="60" y="430" fill="#FB7185" fontSize="22" fontWeight="700">✗ Veri kaybı, yasal ve etik sorumluluk</text>
        </g>

        {/* Animated Malware Packet moving across */}
        <line x1="860" y1="440" x2="1080" y2="440" stroke="#FB7185" strokeWidth="4" strokeDasharray="10 8" />
        <circle cx={packetX} cy="440" r="14" fill="#FB7185" />

        {/* Right: Difference from Freeware */}
        <g transform="translate(1080, 250)">
          <rect x="0" y="0" width="680" height="510" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="3" />
          <text x="340" y="65" textAnchor="middle" fill="#FBBF24" fontSize="28" fontWeight="800">
            Dikkat Edilmesi Gereken Fark
          </text>
          <rect x="55" y="110" width="570" height="145" rx="16" fill="rgba(251, 113, 133, 0.14)" stroke="#FB7185" />
          <text x="340" y="165" textAnchor="middle" fill="#FECDD3" fontSize="24" fontWeight="800">
            Crack&apos;li Yazılım ≠ Freeware
          </text>
          <text x="340" y="212" textAnchor="middle" fill="#E2E8F0" fontSize="20">
            Kırılmış yazılımlar yasal ücretsiz yazılım değildir!
          </text>

          <rect x="55" y="295" width="570" height="155" rx="16" fill="rgba(52, 211, 153, 0.12)" stroke="#34D399" />
          <text x="340" y="348" textAnchor="middle" fill="#34D399" fontSize="23" fontWeight="800">
            Yasal Alternatifler
          </text>
          <text x="340" y="395" textAnchor="middle" fill="#E2E8F0" fontSize="20">
            Açık kaynak kodlu veya Freeware yazılımları tercih edin.
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
