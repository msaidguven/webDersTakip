'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, pop, wave } from '../sceneUtils';

/** Kloroplast kesiti: tilakoit zar (granum) ve stroma sıvısı haritası. */
export function ChloroplastMapScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-map-1', 'c2-map-2');
  const t = frame.currentTimeSec;
  const focusPulse = 0.5 + 0.5 * wave(t, 2.4);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 50%, #E7F0EE 0%, #D6E3DF 56%, #C5D6D0 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0369A1]">Kloroplast Anatomisi</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">İki Temel Aşama, İki Farklı Bölge</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(640 270)">
          <ellipse cx="0" cy="0" rx="420" ry="205" fill="#A7F3D0" fillOpacity="0.45" stroke="#059669" strokeWidth="6" />
          <ellipse cx="0" cy="0" rx="398" ry="184" fill="#D1FAE5" fillOpacity="0.72" stroke="#047857" strokeOpacity="0.55" strokeWidth="3" />

          {[-260, -180, -40, 120, 260, 310].map((x, i) => (
            <circle key={x} cx={x} cy={Math.sin(i * 1.9) * 105} r="5.5" fill="#047857" opacity="0.25" />
          ))}

          {/* Left granum stack */}
          {[-56, -24, 8, 40, 72].map((y, idx) => (
            <rect
              key={`g1-${idx}`}
              x="-245"
              y={y - 12}
              width="135"
              height="24"
              rx="12"
              fill="#059669"
              fillOpacity={0.82 + focusPulse * 0.14}
              stroke="#064E3B"
              strokeWidth="2"
            />
          ))}

          <line x1="-110" y1="8" x2="40" y2="-18" stroke="#047857" strokeWidth="10" strokeLinecap="round" />

          {/* Center-right granum stack */}
          {[-72, -40, -8, 24, 56].map((y, idx) => (
            <rect
              key={`g2-${idx}`}
              x="30"
              y={y - 12}
              width="125"
              height="24"
              rx="12"
              fill="#059669"
              fillOpacity={0.78 + focusPulse * 0.14}
              stroke="#064E3B"
              strokeWidth="2"
            />
          ))}

          {/* Callout 1: Granum / Thylakoid */}
          <g transform="translate(-495 -105)" opacity={0.55 + 0.45 * pop(p, 0.1, 0.5)}>
            <line x1="190" y1="100" x2="248" y2="100" stroke="#B45309" strokeWidth="3" strokeDasharray="6 6" />
            <rect x="-125" y="34" width="315" height="132" rx="18" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.8" />
            <text x="-103" y="72" fill="#B45309" fontSize="14" fontWeight="800">1. IŞIĞA BAĞIMLI EVRE</text>
            <text x="-103" y="106" fill="#0E241E" fontSize="22" fontWeight="900">Tilakoit Zar (Granum)</text>
            <text x="-103" y="136" fill="#335046" fontSize="14" fontWeight="600">Işık, klorofil, H₂O ve ETS</text>
          </g>

          {/* Callout 2: Stroma */}
          <g transform="translate(260 -15)" opacity={0.45 + 0.55 * pop(p, 0.4, 0.85)}>
            <line x1="-105" y1="55" x2="10" y2="55" stroke="#0369A1" strokeWidth="3" strokeDasharray="6 6" />
            <rect x="10" y="-12" width="345" height="132" rx="18" fill="#F5F8F6" stroke="#0284C7" strokeWidth="2.8" />
            <text x="34" y="26" fill="#0369A1" fontSize="14" fontWeight="800">2. IŞIKTAN BAĞIMSIZ EVRE</text>
            <text x="34" y="60" fill="#0E241E" fontSize="22" fontWeight="900">Stroma Sıvısı</text>
            <text x="34" y="90" fill="#335046" fontSize="14" fontWeight="600">Calvin döngüsü · CO₂ tutulumu</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Tilakoit zarda klorofil -> ETS elektron akışı -> fotofosforilasyon (ATP). */
export function ThylakoidEtsScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-ets-1', 'c2-ets-2');
  const t = frame.currentTimeSec;
  const ePos = (t * 0.55) % 1;
  const eX = 310 + ePos * 560;
  const eY = 270 - Math.sin(ePos * Math.PI) * 55;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 25% 20%, #F1ECDC 0%, #DCE6DF 54%, #C9D9CF 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#B45309]">Tilakoit Zar · Fotofosforilasyon</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Işık, Klorofil ve ETS ile ATP Üretimi</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <rect x="90" y="210" width="1100" height="120" rx="28" fill="#A7F3D0" fillOpacity="0.55" stroke="#059669" strokeWidth="3" />
        <text x="120" y="198" fill="#065F46" fontSize="14" fontWeight="800">TİLAKOİT ZAR</text>

        <g>
          <polygon points="165,30 250,30 315,215 265,215" fill="#F59E0B" opacity="0.24" />
          <circle cx={210 + ((t * 90) % 75)} cy={55 + ((t * 150) % 145)} r="7.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <text x="165" y="26" fill="#92400E" fontSize="17" fontWeight="800">Işık Enerjisi</text>
        </g>

        <g transform="translate(290 270)">
          <rect x="-78" y="-76" width="156" height="152" rx="22" fill="#047857" stroke="#064E3B" strokeWidth="3" />
          <text y="-8" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">Klorofil</text>
          <text y="20" textAnchor="middle" fill="#D1FAE5" fontSize="13.5" fontWeight="600">Işığı soğurur</text>
        </g>

        {[500, 640, 780].map((x, idx) => (
          <g key={x} transform={`translate(${x} 270)`}>
            <rect x="-50" y="-58" width="100" height="116" rx="18" fill="#0369A1" stroke="#0C4A6E" strokeWidth="2.5" />
            <text y="-6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">ETS {idx + 1}</text>
            <text y="18" textAnchor="middle" fill="#E0F2FE" fontSize="12.5" fontWeight="600">e⁻ aktarımı</text>
          </g>
        ))}

        <path d="M 310 270 Q 590 165 870 270" fill="none" stroke="#B45309" strokeWidth="3.5" strokeDasharray="8 8" strokeOpacity="0.65" />
        <g transform={`translate(${eX} ${eY})`}>
          <circle r="18" fill="#F59E0B" opacity="0.28" />
          <circle r="11" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <text y="4" textAnchor="middle" fill="#451A03" fontSize="11" fontWeight="900">e⁻</text>
        </g>

        <g transform="translate(1035 270)" opacity={0.55 + 0.45 * pop(p, 0.2, 0.7)}>
          <rect x="-95" y="-82" width="190" height="164" rx="22" fill="#F5F8F6" stroke="#D97706" strokeWidth="3" />
          <text y="-40" textAnchor="middle" fill="#B45309" fontSize="13.5" fontWeight="800">FOTOFOSFORİLASYON</text>
          <text y="-4" textAnchor="middle" fill="#0E241E" fontSize="16.5" fontWeight="800">ADP + Pᵢ</text>
          <text y="22" textAnchor="middle" fill="#D97706" fontSize="18" fontWeight="900">↓</text>
          <rect x="-56" y="34" width="112" height="38" rx="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <text y="59" textAnchor="middle" fill="#451A03" fontSize="20" fontWeight="900">ATP</text>
        </g>

        <rect x="275" y="425" width="730" height="52" rx="14" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.2" />
        <text x="640" y="457" textAnchor="middle" fill="#0E241E" fontSize="17" fontWeight="800">
          Işık enerjisi + ETS elektron akışı → Fotofosforilasyon ile ATP sentezi
        </text>
      </svg>
    </div>
  );
}

/** Fotoliz (H2O parçalanması), O2 gaz çıkışı ve NADP+ -> NADPH indirgenmesi. */
export function PhotolysisNadphScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-photo-1', 'c2-photo-2');
  const t = frame.currentTimeSec;
  const split = pop(p, 0.15, 0.65);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 30% 60%, #E3EEF3 0%, #D6E4DF 56%, #C5D7D0 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0369A1]">Fotoliz ve Hidrojen Tutulumu</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Suyun Parçalanması, O₂ ve NADPH</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(275 275)">
          <circle r="118" fill="#E0F2FE" fillOpacity="0.65" stroke="#0284C7" strokeWidth="2.8" strokeDasharray="8 8" />
          <path d="M -145 -185 L -22 -28" stroke="#D97706" strokeWidth="5" strokeDasharray="10 8" strokeDashoffset={-t * 50} />
          <text x="-150" y="-198" fill="#92400E" fontSize="15.5" fontWeight="800">Işık</text>

          <g transform={`translate(0 ${wave(t, 1.5) * 4})`}>
            <circle cx="0" cy="-14" r="36" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
            <text y="-7" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">H₂O</text>
            <circle cx={-34 - split * 18} cy={28 + split * 12} r="18" fill="#0EA5E9" stroke="#0C4A6E" strokeWidth="2" />
            <text x={-34 - split * 18} y={33 + split * 12} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">H⁺</text>
            <circle cx={34 + split * 18} cy={28 + split * 12} r="18" fill="#0EA5E9" stroke="#0C4A6E" strokeWidth="2" />
            <text x={34 + split * 18} y={33 + split * 12} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">H⁺</text>
          </g>
          <text y="152" textAnchor="middle" fill="#0369A1" fontSize="18.5" fontWeight="800">Fotoliz</text>
          <text y="176" textAnchor="middle" fill="#335046" fontSize="13.5" fontWeight="600">Suyun ışıkla parçalanması</text>
        </g>

        <g transform="translate(880 155)">
          <path d="M -470 90 C -300 -10, -240 0, -120 0" fill="none" stroke="#059669" strokeWidth="4.5" strokeDasharray="10 10" strokeDashoffset={-t * 50} />
          <rect x="-120" y="-68" width="380" height="136" rx="22" fill="#F5F8F6" stroke="#059669" strokeWidth="2.8" />
          <text x="-90" y="-26" fill="#047857" fontSize="14" fontWeight="800">ATMOSFERE VERİLEN GAZ</text>
          <text x="-90" y="18" fill="#0E241E" fontSize="34" fontWeight="900">O₂ (Oksijen)</text>
          <text x="-90" y="46" fill="#335046" fontSize="14" fontWeight="600">Fotoliz sonucunda ortama salınır</text>
          {[0, 1, 2].map((i) => {
            const dy = ((t * 36 + i * 32) % 90);
            return <circle key={i} cx={195 + i * 22} cy={40 - dy} r={7 + (i % 2) * 3} fill="#059669" opacity={1 - dy / 95} />;
          })}
        </g>

        <g transform="translate(880 385)" opacity={0.5 + 0.5 * pop(p, 0.35, 0.8)}>
          <path d="M -470 -75 C -310 5, -230 0, -120 0" fill="none" stroke="#BE185D" strokeWidth="4.5" strokeDasharray="10 10" strokeDashoffset={-t * 50} />
          <rect x="-120" y="-70" width="380" height="140" rx="22" fill="#F5F8F6" stroke="#BE185D" strokeWidth="2.8" />
          <text x="-90" y="-28" fill="#BE185D" fontSize="14" fontWeight="800">HİDROJEN İNDİRGENMESİ</text>
          <text x="-90" y="16" fill="#831843" fontSize="26" fontWeight="900">NADP⁺  →  NADPH</text>
          <text x="-90" y="46" fill="#335046" fontSize="14" fontWeight="600">Hidrojen alarak Calvin döngüsüne taşınır</text>
        </g>
      </svg>
    </div>
  );
}
