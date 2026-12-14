'use client';
import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const HistoryIslamInstitutionsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const s1 = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const s2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 20), fps, config: { damping: 14 } });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Sosyal Bilgiler" accentColor="#34D399">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Left: Hz. Muhammed Dönemi */}
        <g transform={`translate(130, 235) scale(${s1})`} style={{ transformOrigin: '400px 260px' }}>
          <rect width="800" height="530" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#34D399" strokeWidth="2.5" />
          <text x="400" y="54" textAnchor="middle" fill="#34D399" fontSize="27" fontWeight="800">
            Hz. Muhammed Dönemi Kurumları
          </text>
          {[
            { t: 'Mescid-i Nebevî ve Suffe', d: 'İslam medeniyetinin ilk eğitim kurumu kabul edilir.' },
            { t: 'Küttâb', d: 'Çocuklara ilk dinî eğitim ve okuma yazmanın verildiği kurumlar.' },
            { t: 'Medine Vesikası', d: 'Toplumsal barışı sağlayan insanlık tarihinin ilk yazılı anayasası.' },
            { t: 'Tıbb-ı Nebevî', d: 'Hz. Muhammed’in sağlık ve temizlikle ilgili tavsiyeleri.' },
          ].map((item, i) => (
            <g key={item.t} transform={`translate(36, ${88 + i * 105})`}>
              <rect width="728" height="90" rx="12" fill="rgba(6, 11, 24, 0.72)" stroke="rgba(52, 211, 153, 0.35)" />
              <text x="22" y="36" fill="#34D399" fontSize="21" fontWeight="800">{item.t}</text>
              <text x="22" y="68" fill="#E2E8F0" fontSize="18">{item.d}</text>
            </g>
          ))}
        </g>

        {/* Right: Dört Halife Dönemi */}
        <g transform={`translate(990, 235) scale(${s2})`} style={{ transformOrigin: '400px 260px' }}>
          <rect width="800" height="530" rx="24" fill="rgba(15, 28, 56, 0.88)" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="400" y="54" textAnchor="middle" fill="#FBBF24" fontSize="27" fontWeight="800">
            Dört Halife Dönemi Kurumlaşma
          </text>

          <g transform="translate(36, 92)">
            <rect width="728" height="122" rx="14" fill="rgba(251, 191, 36, 0.1)" stroke="rgba(251, 191, 36, 0.4)" />
            <text x="24" y="38" fill="#FEF08A" fontSize="22" fontWeight="800">
              Hz. Ebu Bekir &amp; Hz. Osman Dönemi
            </text>
            <text x="24" y="72" fill="#E2E8F0" fontSize="19">• Kur&apos;an-ı Kerim Hz. Ebu Bekir döneminde kitap hâline getirildi.</text>
            <text x="24" y="102" fill="#E2E8F0" fontSize="19">• Kur&apos;an-ı Kerim Hz. Osman döneminde çoğaltıldı.</text>
          </g>

          <g transform="translate(36, 238)">
            <rect width="728" height="254" rx="14" fill="rgba(56, 189, 248, 0.1)" stroke="rgba(56, 189, 248, 0.4)" />
            <text x="24" y="42" fill="#38BDF8" fontSize="22" fontWeight="800">
              Hz. Ömer Dönemi Devlet Teşkilatı
            </text>
            <text x="24" y="92" fill="#E2E8F0" fontSize="20">✓ Kadılık Makamı: Adalet işleri düzenlendi.</text>
            <text x="24" y="138" fill="#E2E8F0" fontSize="20">✓ Beytülmal: Devlet hazinesi kuruldu.</text>
            <text x="24" y="184" fill="#FBBF24" fontSize="20" fontWeight="700">
              ✓ Hicri Takvim: 622 Hicret yılı başlangıç kabul edildi.
            </text>
          </g>
        </g>
      </svg>
    </SceneChrome>
  );
};
