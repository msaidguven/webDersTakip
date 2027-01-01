'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, pop, wave } from '../sceneUtils';

/** Stroma sıvısı ve 1946 Melvin Calvin keşfi. */
export function CalvinIntroScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-intro-1', 'c3-intro-2');
  const t = frame.currentTimeSec;
  const ringRot = (t * 24) % 360;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 55% 45%, #E7F0EA 0%, #D7E3DB 56%, #C6D7CC 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#047857]">Işıktan Bağımsız Evre · Stroma</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Calvin Döngüsü ve 1946 Keşfi</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(390 270)">
          <ellipse cx="0" cy="0" rx="280" ry="175" fill="#D1FAE5" fillOpacity="0.72" stroke="#059669" strokeWidth="4" />
          <text y="-128" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="800" letterSpacing="1.6">STROMA SIVISI</text>

          {[-45, -18, 9].map((y) => (
            <rect key={y} x="-200" y={y} width="76" height="16" rx="8" fill="#047857" opacity="0.35" />
          ))}

          <g transform="translate(45 12)">
            <circle r="92" fill="#F5F8F6" stroke="#059669" strokeOpacity="0.35" strokeWidth="3" />
            <g transform={`rotate(${ringRot})`}>
              <path d="M 0 -92 A 92 92 0 0 1 80 46" fill="none" stroke="#059669" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M 0 92 A 92 92 0 0 1 -80 -46" fill="none" stroke="#D97706" strokeWidth="6.5" strokeLinecap="round" />
            </g>
            <text y="-6" textAnchor="middle" fill="#0E241E" fontSize="22" fontWeight="900">Calvin</text>
            <text y="20" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800">Döngüsü</text>
          </g>
        </g>

        <g transform="translate(955 270)" opacity={0.45 + 0.55 * pop(p, 0.25, 0.72)}>
          <rect x="-220" y="-145" width="440" height="290" rx="24" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.8" />
          <rect x="-92" y="-112" width="184" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text y="-88" textAnchor="middle" fill="#92400E" fontSize="15.5" fontWeight="800">1946 · NOBEL ÖDÜLÜ</text>

          <circle cx="0" cy="-22" r="34" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <circle cx="0" cy="-22" r={12 + wave(t, 2) * 2} fill="#059669" />
          <text y="48" textAnchor="middle" fill="#0E241E" fontSize="26" fontWeight="900">Melvin Calvin</text>
          <text y="76" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="700">ve arkadaşları</text>
          <text y="114" textAnchor="middle" fill="#335046" fontSize="14.5" fontWeight="600">Karbon metabolizmasını tamamen açıkladılar.</text>
        </g>
      </svg>
    </div>
  );
}

/** Calvin döngüsü enerji bilançosu: 12 ATP + 12 NADPH + 6 ATP -> 2 PGAL. */
export function CalvinCycleScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-cycle-1', 'c3-cycle-2');
  const t = frame.currentTimeSec;
  const dash = -(t * 48);
  const pgalGlow = 0.5 + 0.5 * pop(p, 0.45, 0.85);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 50%, #E7F0EA 0%, #D7E3DB 56%, #C6D7CC 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#047857]">Enerji ve Karbon Bilançosu</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Calvin Döngüsü: Toplam 18 ATP → 2 PGAL</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <circle cx="640" cy="265" r="158" fill="none" stroke="#059669" strokeOpacity="0.24" strokeWidth="14" />
        <circle
          cx="640"
          cy="265"
          r="158"
          fill="none"
          stroke="#059669"
          strokeWidth="6"
          strokeDasharray="24 22"
          strokeDashoffset={dash}
          strokeLinecap="round"
        />

        <circle cx="640" cy="265" r="96" fill="#F5F8F6" stroke="#059669" strokeWidth="3" />
        <text x="640" y="238" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">STROMA</text>
        <text x="640" y="272" textAnchor="middle" fill="#0E241E" fontSize="24" fontWeight="900">Calvin</text>
        <text x="640" y="304" textAnchor="middle" fill="#0E241E" fontSize="20" fontWeight="800">Döngüsü</text>

        {/* Top Input: CO2 */}
        <g transform="translate(640 58)">
          <rect x="-118" y="-28" width="236" height="56" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.8" />
          <text y="6" textAnchor="middle" fill="#0C4A6E" fontSize="20" fontWeight="900">CO₂ Tüketilir</text>
          <path d="M 0 28 L 0 56" stroke="#0284C7" strokeWidth="4" />
        </g>

        {/* Left Input/Output */}
        <g transform="translate(230 265)">
          <rect x="-175" y="-110" width="350" height="220" rx="22" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.8" />
          <text y="-72" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="800">1. AŞAMA ENERJİ HARCAMASI</text>
          <text y="-32" textAnchor="middle" fill="#92400E" fontSize="23.5" fontWeight="900">12 ATP → 12 ADP + 12 Pᵢ</text>
          <line x1="-130" y1="0" x2="130" y2="0" stroke="rgba(14,36,30,0.16)" strokeWidth="2" />
          <text y="42" textAnchor="middle" fill="#BE185D" fontSize="22.5" fontWeight="900">12 NADPH → 12 NADP⁺</text>
          <text y="76" textAnchor="middle" fill="#335046" fontSize="13.5" fontWeight="600">Işığa bağımlı evreden aktarılır</text>
        </g>

        <path d="M 405 265 L 480 265" stroke="#D97706" strokeWidth="4.5" strokeDasharray="8 6" strokeDashoffset={dash} />

        {/* Right Stage 2 */}
        <g transform="translate(1045 265)" opacity={pgalGlow}>
          <rect x="-175" y="-110" width="350" height="220" rx="22" fill="#F5F8F6" stroke="#059669" strokeWidth="2.8" />
          <text y="-72" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">2. AŞAMA VE ÜRÜN</text>
          <text y="-32" textAnchor="middle" fill="#B45309" fontSize="24" fontWeight="900">+ 6 ATP harcanır</text>
          <text y="2" textAnchor="middle" fill="#335046" fontSize="14.5" fontWeight="700">Toplam: 12 + 6 = 18 ATP</text>
          <rect x="-125" y="28" width="250" height="58" rx="14" fill="#059669" />
          <text y="64" textAnchor="middle" fill="#FFFFFF" fontSize="23" fontWeight="900">2 PGAL Sentezlenir</text>
        </g>

        <path d="M 798 265 L 870 265" stroke="#059669" strokeWidth="4.5" strokeDasharray="8 6" strokeDashoffset={dash} />

        <rect x="315" y="452" width="650" height="46" rx="14" fill="#F5F8F6" stroke="#059669" strokeWidth="2" />
        <text x="640" y="481" textAnchor="middle" fill="#0E241E" fontSize="16" fontWeight="800">
          PGAL: Fosfogliseraldehit (organik besin sentezi için temel molekül)
        </text>
      </svg>
    </div>
  );
}

/** PGAL moleküllerinden üretilen organik bileşikler ve azotlu organik bazlar. */
export function PgalSynthesisScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-pgal-1', 'c3-pgal-2');
  const t = frame.currentTimeSec;
  const nitrogenActive = pop(p, 0.45, 0.85);

  const outputs = [
    { x: 1020, y: 80, label: 'Glikoz', color: '#B45309', sub: 'Karbonhidrat' },
    { x: 1020, y: 170, label: 'Yağ Asidi', color: '#C2410C', sub: 'Lipit yapı taşı' },
    { x: 1020, y: 260, label: 'Gliserol', color: '#C2410C', sub: 'Lipit yapı taşı' },
    { x: 1020, y: 350, label: 'Amino Asit', color: '#0369A1', sub: 'Protein yapı taşı' },
    { x: 1020, y: 440, label: 'Vitamin', color: '#047857', sub: 'Düzenleyici molekül' },
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 25% 50%, #E7F0EA 0%, #D7E3DB 56%, #C6D7CC 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#047857]">Biyosentez Kavşağı</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">PGAL’den Organik Çeşitlilik</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(260 245)">
          <circle r={110 + wave(t, 1.5) * 4} fill="#10B981" fillOpacity="0.2" />
          <circle r="86" fill="#047857" stroke="#064E3B" strokeWidth="4" />
          <text y="-16" textAnchor="middle" fill="#D1FAE5" fontSize="14.5" fontWeight="700">TEMEL ÜRÜN</text>
          <text y="26" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">PGAL</text>
        </g>

        {outputs.map((o, idx) => (
          <g key={o.label} opacity={0.45 + 0.55 * pop(p, idx * 0.08, idx * 0.08 + 0.4)}>
            <path
              d={`M 346 245 C 570 245, 620 ${o.y}, 845 ${o.y}`}
              fill="none"
              stroke={o.color}
              strokeWidth="3.8"
              strokeDasharray="10 8"
              strokeDashoffset={-t * 44}
            />
            <rect x="850" y={o.y - 34} width="320" height="68" rx="16" fill="#F5F8F6" stroke={o.color} strokeWidth="2.4" />
            <circle cx="884" cy={o.y} r="10" fill={o.color} />
            <text x="908" y={o.y - 2} fill="#0E241E" fontSize="20" fontWeight="800">{o.label}</text>
            <text x="908" y={o.y + 19} fill={o.color} fontSize="13.5" fontWeight="700">{o.sub}</text>
          </g>
        ))}

        <g transform="translate(260 445)" opacity={0.45 + 0.55 * nitrogenActive}>
          <path d="M 0 -114 L 0 -46" stroke="#BE185D" strokeWidth="4.5" strokeDasharray="8 6" strokeDashoffset={-t * 40} />
          <rect x="-175" y="-44" width="350" height="86" rx="18" fill="#FCE7F3" stroke="#BE185D" strokeWidth="2.8" />
          <text y="-10" textAnchor="middle" fill="#9D174D" fontSize="14" fontWeight="800">+ AZOT TUZLARI KATILIMIYLA</text>
          <text y="22" textAnchor="middle" fill="#831843" fontSize="22" fontWeight="900">Azotlu Organik Bazlar</text>
        </g>
      </svg>
    </div>
  );
}
