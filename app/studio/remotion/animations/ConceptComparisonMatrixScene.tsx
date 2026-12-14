'use client';
import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

const ROWS = [
  { name: 'Lisanslı Yazılım', cost: 'Ücretli', code: 'Kapalı', limit: 'Lisans Sözleşmesi' },
  { name: 'Açık Kaynak Kodlu', cost: 'Genellikle Ücretsiz', code: 'Açık (Değiştirilebilir)', limit: 'Özgür Dağıtım' },
  { name: 'Freeware', cost: 'Tamamen Ücretsiz', code: 'Kapalı', limit: 'Süresiz Kullanım' },
  { name: 'Shareware', cost: 'Deneme Sonrası Ücretli', code: 'Kapalı', limit: 'Süre / Özellik Kısıtlı' },
  { name: 'Uygulama İçi Satın Alma', cost: 'Ek Özellikler Ücretli', code: 'Kapalı', limit: 'Temel Ücretsiz' },
];

export const ConceptComparisonMatrixScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const speed = scene.params.raySpeed || 1;

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Bilişim Teknolojileri" accentColor="#38BDF8">
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect x="130" y="230" width="1660" height="530" rx="22" fill="rgba(15, 28, 56, 0.88)" stroke="#38BDF8" strokeWidth="2.5" />

        {/* Table Header */}
        <rect x="130" y="230" width="1660" height="72" rx="22" fill="rgba(34, 211, 238, 0.16)" />
        <text x="175" y="275" fill="#22D3EE" fontSize="23" fontWeight="800">Lisans Türü</text>
        <text x="640" y="275" fill="#22D3EE" fontSize="23" fontWeight="800">Ücret Durumu</text>
        <text x="1030" y="275" fill="#22D3EE" fontSize="23" fontWeight="800">Kaynak Kodu</text>
        <text x="1420" y="275" fill="#22D3EE" fontSize="23" fontWeight="800">Kullanım Koşulu</text>

        {ROWS.map((row, idx) => {
          const op = interpolate(frame * speed, [8 + idx * 12, 22 + idx * 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = 315 + idx * 74;
          return (
            <g key={row.name} opacity={op}>
              <rect
                x="150"
                y={y}
                width="1620"
                height="62"
                rx="12"
                fill={idx % 2 === 0 ? 'rgba(6, 11, 24, 0.55)' : 'rgba(19, 33, 64, 0.55)'}
                stroke="rgba(56, 189, 248, 0.18)"
              />
              <text x="175" y={y + 39} fill="#FFFFFF" fontSize="22" fontWeight="700">{row.name}</text>
              <text x="640" y={y + 39} fill="#FEF08A" fontSize="21" fontWeight="600">{row.cost}</text>
              <text
                x="1030"
                y={y + 39}
                fill={row.code.startsWith('Açık') ? '#34D399' : '#CBD5E1'}
                fontSize="21"
                fontWeight="600"
              >
                {row.code}
              </text>
              <text x="1420" y={y + 39} fill="#38BDF8" fontSize="21">{row.limit}</text>
            </g>
          );
        })}

        {/* Common Ground Footer inside table */}
        <rect x="150" y="692" width="1620" height="52" rx="12" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(52, 211, 153, 0.4)" />
        <text x="960" y="725" textAnchor="middle" fill="#34D399" fontSize="21" fontWeight="700">
          Ortak Nokta: Tüm lisans türleri yasal sözleşme ilkesine ve telif haklarına dayanır.
        </text>
      </svg>
    </SceneChrome>
  );
};
