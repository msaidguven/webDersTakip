'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SceneChrome } from '../components/SceneChrome';

export const ConceptCopyrightScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speed = scene.params.raySpeed || 1;
  const scale = scene.params.objectScale || 1;
  const ox = scene.params.offsetX || 0;
  const oy = scene.params.offsetY || 0;

  const step1 = spring({ frame: Math.floor(frame * speed), fps, config: { damping: 14 } });
  const step2 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 18), fps, config: { damping: 14 } });
  const step3 = spring({ frame: Math.max(0, Math.floor(frame * speed) - 36), fps, config: { damping: 14 } });
  const pulse = 0.92 + 0.08 * Math.sin((frame * speed) / 8);

  const flowProgress1 = interpolate(frame * speed, [12, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flowProgress2 = interpolate(frame * speed, [30, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneChrome scene={scene} subjectLabel="Ders Takip · 6. Sınıf Bilişim Teknolojileri" accentColor="#A78BFA">
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          transform: `translate(${ox}px, ${oy}px) scale(${scale})`,
          transformOrigin: '960px 540px',
        }}
      >
        {/* Node 1: Developer & Code */}
        <g transform={`translate(220, 320) scale(${step1})`} style={{ transformOrigin: '180px 150px' }}>
          <rect width="380" height="310" rx="22" fill="rgba(15, 28, 56, 0.85)" stroke="#38BDF8" strokeWidth="3" />
          <rect x="24" y="24" width="332" height="40" rx="10" fill="rgba(56, 189, 248, 0.15)" />
          <circle cx="48" cy="44" r="6" fill="#FB7185" />
          <circle cx="68" cy="44" r="6" fill="#FBBF24" />
          <circle cx="88" cy="44" r="6" fill="#34D399" />
          <text x="190" y="51" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="700">
            Yazılım Geliştirici
          </text>
          {/* Animated code lines */}
          {[0, 1, 2, 3].map((i) => {
            const w = [210, 270, 165, 240][i];
            const prog = interpolate(frame * speed, [10 + i * 6, 28 + i * 6], [0, w], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <rect
                key={i}
                x="38"
                y={94 + i * 32}
                width={prog}
                height="14"
                rx="7"
                fill={i % 2 === 0 ? '#22D3EE' : '#A78BFA'}
                opacity="0.85"
              />
            );
          })}
          <text x="190" y="262" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="700">
            Programcı Emeği &amp; Eser
          </text>
        </g>

        {/* Connector 1 -> 2 */}
        <line
          x1="605"
          y1="475"
          x2={605 + 145 * flowProgress1}
          y2="475"
          stroke="#A78BFA"
          strokeWidth="6"
          strokeDasharray="12 8"
        />
        {flowProgress1 > 0.9 && (
          <polygon points="750,464 772,475 750,486" fill="#A78BFA" />
        )}

        {/* Node 2: Copyright Shield */}
        <g transform={`translate(775, 300) scale(${step2})`} style={{ transformOrigin: '185px 175px' }}>
          <rect width="370" height="350" rx="24" fill="rgba(26, 20, 56, 0.88)" stroke="#A78BFA" strokeWidth="3" />
          <g transform={`translate(185, 130) scale(${pulse})`}>
            <path
              d="M 0 -75 L 68 -45 L 68 18 C 68 62 0 92 0 92 C 0 92 -68 62 -68 18 L -68 -45 Z"
              fill="rgba(167, 139, 250, 0.2)"
              stroke="#A78BFA"
              strokeWidth="4"
            />
            <text x="0" y="24" textAnchor="middle" fill="#FEF08A" fontSize="64" fontWeight="800">
              ©
            </text>
          </g>
          <text x="185" y="265" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="800">
            Telif Hakkı Koruması
          </text>
          <text x="185" y="302" textAnchor="middle" fill="#CBD5E1" fontSize="18">
            Kopyalama · Dağıtma · Değiştirme
          </text>
        </g>

        {/* Connector 2 -> 3 */}
        <line
          x1="1150"
          y1="475"
          x2={1150 + 145 * flowProgress2}
          y2="475"
          stroke="#22D3EE"
          strokeWidth="6"
          strokeDasharray="12 8"
        />
        {flowProgress2 > 0.9 && (
          <polygon points="1295,464 1317,475 1295,486" fill="#22D3EE" />
        )}

        {/* Node 3: License Contract */}
        <g transform={`translate(1320, 310) scale(${step3})`} style={{ transformOrigin: '190px 165px' }}>
          <rect width="390" height="330" rx="22" fill="rgba(15, 28, 56, 0.88)" stroke="#22D3EE" strokeWidth="3" />
          <text x="195" y="54" textAnchor="middle" fill="#22D3EE" fontSize="24" fontWeight="800">
            Yazılım Lisans Sözleşmesi
          </text>
          <rect x="34" y="78" width="322" height="160" rx="12" fill="rgba(6, 11, 24, 0.7)" stroke="#1E2F54" />
          <text x="54" y="114" fill="#34D399" fontSize="19" fontWeight="700">
            ✓ Kullanım haklarını belirler
          </text>
          <text x="54" y="148" fill="#34D399" fontSize="19" fontWeight="700">
            ✓ Kopyalama sınırlarını çizer
          </text>
          <text x="54" y="182" fill="#34D399" fontSize="19" fontWeight="700">
            ✓ Yasal &amp; güvenli kullanım sunar
          </text>
          <text x="54" y="216" fill="#FBBF24" fontSize="18" fontWeight="600">
            [✓] Sözleşmeyi Kabul Ediyorum
          </text>
          <text x="195" y="292" textAnchor="middle" fill="#94A3B8" fontSize="18">
            Sınırsız sahiplik değil, koşullu kullanım hakkı
          </text>
        </g>
      </svg>
    </SceneChrome>
  );
};
