'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const HistoryStateTimelineScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const s1 = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const s2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 20), fps, config: { damping: 14 } });

  const pincer = interpolate(frame * speed, [25, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Sosyal Bilgiler" accentColor="#38BDF8">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Left: Devlet Yönetimi */}
        <g transform={`translate(130, 235) scale(${s1})`} style={{ transformOrigin: '410px 260px' }}>
          <rect width="800" height="530" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="400" y="54" textAnchor="middle" fill="#FBBF24" fontSize="27" fontWeight="800">
            Devlet Yönetimi ve Hukuk
          </text>
          {[
            { t: 'Kut Anlayışı', d: 'Devleti yönetme yetkisinin Gök Tanrı tarafından verilmesi' },
            { t: 'Kurultay (Toy) & Hatun', d: 'Devlet işlerinin görüşüldüğü meclis; Hatun da oy hakkına sahiptir' },
            { t: 'Töre & Yargu', d: 'Hükümdarın yetkisini sınırlandıran yazısız hukuk ve yüksek mahkeme' },
          ].map((item, i) => (
            <g key={item.t} transform={`translate(40, ${90 + i * 136})`}>
              <rect width="720" height="114" rx="14" fill="rgba(6, 11, 24, 0.7)" stroke="rgba(251, 191, 36, 0.35)" />
              <text x="24" y="42" fill="#FEF08A" fontSize="23" fontWeight="800">{item.t}</text>
              <text x="24" y="82" fill="#E2E8F0" fontSize="19">{item.d}</text>
            </g>
          ))}
        </g>

        {/* Right: Ordu Yapısı & Turan Taktiği */}
        <g transform={`translate(990, 235) scale(${s2})`} style={{ transformOrigin: '410px 260px' }}>
          <rect width="800" height="530" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#22D3EE" strokeWidth="2.5" />
          <text x="400" y="54" textAnchor="middle" fill="#22D3EE" fontSize="27" fontWeight="800">
            Ordu Yapısı: Onluk Sistem ve Turan Taktiği
          </text>

          {/* Onluk Sistem Hierarchy */}
          <rect x="45" y="88" width="710" height="130" rx="14" fill="rgba(34, 211, 238, 0.1)" stroke="rgba(34, 211, 238, 0.35)" />
          <text x="400" y="122" textAnchor="middle" fill="#38BDF8" fontSize="21" fontWeight="800">
            Mete Han · MÖ 209 Onluk Sistem &amp; Ordu-Millet Anlayışı
          </text>
          <text x="400" y="160" textAnchor="middle" fill="#E2E8F0" fontSize="20">
            10 (Onbaşı) → 100 (Yüzbaşı) → 1000 (Binbaşı) → 10.000 (Tümen)
          </text>
          <text x="400" y="196" textAnchor="middle" fill="#94A3B8" fontSize="17">
            Herkes asker sayıldığı için paralı askerlik bulunmaz.
          </text>

          {/* Animated Turan Taktiği Diagram */}
          <rect x="45" y="242" width="710" height="250" rx="14" fill="rgba(6, 11, 24, 0.72)" stroke="#1E2F54" />
          <text x="400" y="280" textAnchor="middle" fill="#34D399" fontSize="21" fontWeight="800">
            Turan Taktiği (Sahte Geri Çekilme &amp; Pusu)
          </text>
          {/* Enemy center */}
          <circle cx="400" cy="390" r="24" fill="rgba(251, 113, 133, 0.35)" stroke="#FB7185" strokeWidth="2.5" />
          <text x="400" y="397" textAnchor="middle" fill="#FECDD3" fontSize="15" fontWeight="700">Düşman</text>
          {/* Left & right pincer arcs */}
          <path
            d="M 220 420 Q 250 320 365 365"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="5"
            strokeDasharray="180"
            strokeDashoffset={180 * (1 - pincer)}
          />
          <path
            d="M 580 420 Q 550 320 435 365"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="5"
            strokeDasharray="180"
            strokeDashoffset={180 * (1 - pincer)}
          />
          <text x="400" y="468" textAnchor="middle" fill="#94A3B8" fontSize="17">
            Merkez geri çekilirken kanatlar çemberi kapatır.
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
