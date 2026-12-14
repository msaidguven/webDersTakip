'use client';
import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const HistoryEmevilerAbbasilerScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const s1 = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const s2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 18), fps, config: { damping: 14 } });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Sosyal Bilgiler" accentColor="#FBBF24">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Left: Emeviler & Kurtuba Ulu Camii */}
        <g transform={`translate(120, 230) scale(${s1})`} style={{ transformOrigin: '390px 270px' }}>
          <rect width="780" height="540" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="390" y="54" textAnchor="middle" fill="#FBBF24" fontSize="27" fontWeight="800">
            Emevîler ve Endülüs Emevî Devleti
          </text>

          {/* Kurtuba Ulu Camii Double-Tier Striped Horseshoe Arches */}
          <g transform="translate(150, 82)">
            <rect x="0" y="0" width="480" height="175" rx="14" fill="rgba(6, 11, 24, 0.72)" stroke="#475569" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${65 + i * 145}, 24)`}>
                <path d="M 0 128 L 0 55 Q 32 5 64 55 L 64 128" fill="none" stroke="#FBBF24" strokeWidth="7" strokeDasharray="10 6" />
                <path d="M 10 128 L 10 75 Q 32 45 54 75 L 54 128" fill="none" stroke="#E2E8F0" strokeWidth="5" />
              </g>
            ))}
            <text x="240" y="164" textAnchor="middle" fill="#FDE68A" fontSize="16" fontWeight="700">
              Kurtuba Ulu Camii Kemerleri (Endülüs)
            </text>
          </g>

          <text x="48" y="310" fill="#E2E8F0" fontSize="20">• Abdülmelik: İlk müstakil İslam parası &amp; Arapça resmî dil.</text>
          <text x="48" y="355" fill="#E2E8F0" fontSize="20">• Endülüs: Kütüphaneleri ve Kurtuba Ulu Camii ile Avrupa&apos;yı etkiledi.</text>
          <text x="48" y="405" fill="#FB7185" fontSize="20" fontWeight="700">
            ⚠ Mevali Politikası: Arap olmayan Müslümanlara 2. sınıf muamele.
          </text>
          <text x="48" y="455" fill="#34D399" fontSize="19" fontWeight="700">
            ✓ Abbâsîler mevali politikasını terk edip eşitlikçi yaklaştı.
          </text>
        </g>

        {/* Right: Abbâsîler, Beytülhikme, İbn-i Sina & Samerra */}
        <g transform={`translate(950, 230) scale(${s2})`} style={{ transformOrigin: '420px 270px' }}>
          <rect width="850" height="540" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#22D3EE" strokeWidth="2.5" />
          <text x="425" y="54" textAnchor="middle" fill="#22D3EE" fontSize="27" fontWeight="800">
            Abbâsîler: Bilim, Sanat ve Mimari
          </text>

          {/* Samerra Ulu Camii Spiral Minaret Illustration */}
          <g transform="translate(595, 86)">
            <rect width="215" height="230" rx="14" fill="rgba(6, 11, 24, 0.72)" stroke="#38BDF8" />
            <rect x="42" y="182" width="130" height="16" fill="#CBD5E1" />
            <path
              d="M 55 182 L 75 145 L 140 145 L 160 182 Z M 72 145 L 84 112 L 131 112 L 143 145 Z M 84 112 L 93 82 L 122 82 L 131 112 Z M 94 82 L 101 56 L 114 56 L 121 82 Z"
              fill="rgba(251, 191, 36, 0.25)"
              stroke="#FBBF24"
              strokeWidth="2.5"
            />
            <text x="107" y="218" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="700">
              Samerra Sarmal Minare
            </text>
          </g>

          <g transform="translate(42, 92)">
            <rect width="530" height="105" rx="12" fill="rgba(34, 211, 238, 0.12)" stroke="#22D3EE" />
            <text x="20" y="36" fill="#22D3EE" fontSize="21" fontWeight="800">Beytülhikme (Bağdat)</text>
            <text x="20" y="72" fill="#E2E8F0" fontSize="18">Eski medeniyetlerin eserleri Arapçaya tercüme edildi.</text>
          </g>

          <g transform="translate(42, 214)">
            <rect width="530" height="105" rx="12" fill="rgba(52, 211, 153, 0.12)" stroke="#34D399" />
            <text x="20" y="36" fill="#34D399" fontSize="21" fontWeight="800">İbn-i Sina · el-Kânûn fi&apos;t-Tıbb</text>
            <text x="20" y="72" fill="#E2E8F0" fontSize="18">Tıp alanındaki eseriyle dünyaca tanındı.</text>
          </g>

          <text x="42" y="375" fill="#FEF08A" fontSize="21" fontWeight="700">
            • İslam Sanatları: Hüsn-ü Hat (güzel yazı) ve Tezhip (altınlama)
          </text>
          <text x="42" y="420" fill="#E2E8F0" fontSize="20">
            • Adalet Teşkilatı: Başkadılık anlamına gelen Kâdı&apos;l-kudâtlık kurumu
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
