'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, pop, wave } from '../sceneUtils';

/** Güneş enerjisinin organik molekül bağlarında kimyasal enerjiye dönüşüp serbest kalması. */
export function SunToBondScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-sun-1', 'c1-sun-2');
  const t = frame.currentTimeSec;
  const bondBreak = pop(p, 0.7, 0.96);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 14% 25%, #F2ECDC 0%, #DCE6DF 52%, #CAD9CF 100%)' }}
    >
      <div className="max-w-4xl">
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#B45309]">Enerjinin Kaynağı ve Dönüşümü</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Güneş’ten Kimyasal Bağlara</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="c1Sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left: Sun emitting photon wave */}
        <g transform="translate(170 250)">
          <circle r={96 + wave(t, 1.5) * 6} fill="url(#c1Sun)" opacity="0.45" />
          <circle r="58" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <circle r="42" fill="#FDE68A" />
          <text y="98" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Güneş Enerjisi</text>
          <text y="122" textAnchor="middle" fill="#335046" fontSize="13.5" fontWeight="600">Temel enerji kaynağı</text>
        </g>

        {/* Energy flow path Sun -> Organic molecule */}
        <path
          d="M 245 250 C 370 190, 420 290, 520 250"
          fill="none"
          stroke="#D97706"
          strokeWidth="4.5"
          strokeDasharray="12 10"
          strokeDashoffset={-t * 60}
        />
        <circle cx={245 + ((t * 140) % 275)} cy={250 + Math.sin(((t * 140) % 275) * 0.024) * 26} r="7.5" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />

        {/* Center: Organic molecule hexagonal ring storing bond energy */}
        <g transform="translate(640 250)">
          <circle r="112" fill="#F5F8F6" stroke="#059669" strokeOpacity="0.3" strokeWidth="2" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a1 = (i * Math.PI) / 3 - Math.PI / 6;
            const a2 = ((i + 1) * Math.PI) / 3 - Math.PI / 6;
            const r = 82 + (i === 1 ? bondBreak * 16 : 0);
            const x1 = Math.cos(a1) * r;
            const y1 = Math.sin(a1) * r;
            const x2 = Math.cos(a2) * r;
            const y2 = Math.sin(a2) * r;
            const glowing = p > 0.35 && i % 2 === 0;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={glowing ? '#D97706' : '#059669'}
                strokeWidth={glowing ? 7 : 5}
                strokeOpacity={i === 1 ? 1 - bondBreak * 0.65 : 0.95}
              />
            );
          })}
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const r = 82;
            return (
              <g key={`c-${i}`} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r})`}>
                <circle r="15" fill="#065F46" stroke="#F5F8F6" strokeWidth="2.5" />
                <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">C</text>
              </g>
            );
          })}
          <text y="4" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">Kimyasal</text>
          <text y="24" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">Enerji</text>
          <text y="142" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="800">Karbonhidrat · Yağ · Protein</text>
          <text y="165" textAnchor="middle" fill="#335046" fontSize="13.5" fontWeight="600">Atom bağlarındaki potansiyel enerji</text>
        </g>

        {/* Right: Release of energy for life processes */}
        <path
          d="M 760 250 L 925 250"
          fill="none"
          stroke="#059669"
          strokeWidth="4.5"
          strokeDasharray="10 10"
          strokeDashoffset={-t * 50}
        />
        <g transform="translate(1075 250)" opacity={0.45 + 0.55 * pop(p, 0.25, 0.65)}>
          {[
            { y: -115, title: 'Büyüme', sub: 'Hücresel sentez', color: '#047857' },
            { y: 0, title: 'Organların Çalışması', sub: 'İç denge & taşınım', color: '#0369A1' },
            { y: 115, title: 'Fiziksel Etkinlik', sub: 'Hareket & iş', color: '#B45309' },
          ].map((b) => (
            <g key={b.title} transform={`translate(0 ${b.y})`}>
              <rect x="-128" y="-36" width="256" height="72" rx="16" fill="#F5F8F6" stroke={b.color} strokeWidth="2.5" />
              <circle cx="-96" cy="0" r="10" fill={b.color} />
              <text x="-74" y="-3" fill="#0E241E" fontSize="16" fontWeight="800">{b.title}</text>
              <text x="-74" y="18" fill={b.color} fontSize="13" fontWeight="700">{b.sub}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/** Anabolizma / Katabolizma ve merkezdeki canlı ATP <-> ADP + Pi döngüsü. */
export function MetabolismAtpScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-atp-1', 'c1-atp-2');
  const t = frame.currentTimeSec;
  const rot = (t * 42) % 360;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 55%, #E7F0EA 0%, #D7E3DB 56%, #C7D7CD 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#047857]">Hücresel Enerji Transferi</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Anabolizma, Katabolizma ve ATP</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        {/* Energy shuttle arrows drawn FIRST (underneath cards and opaque label pills) */}
        <g opacity={0.45 + 0.55 * pop(p, 0.1, 0.55)}>
          <path d="M 355 265 L 490 265" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 8" strokeDashoffset={t * 40} />
          <path d="M 790 265 L 925 265" stroke="#D97706" strokeWidth="4" strokeDasharray="8 8" strokeDashoffset={t * 40} />
        </g>

        {/* Left: Anabolizma (Endergonik) */}
        <g transform="translate(195 265)">
          <rect x="-150" y="-135" width="300" height="270" rx="22" fill="#F5F8F6" stroke="#0284C7" strokeWidth="2.8" />
          <text y="-92" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="800" letterSpacing="1.4">YAPIM TEPKİMELERİ</text>
          <text y="-60" textAnchor="middle" fill="#0E241E" fontSize="26" fontWeight="900">Anabolizma</text>
          {[0, 1, 2].map((i) => {
            const k = 0.5 + 0.5 * Math.sin(t * 1.4);
            const dx = (i - 1) * (48 - k * 24);
            return <circle key={i} cx={dx} cy={12} r="18" fill="#0284C7" fillOpacity="0.88" />;
          })}
          <rect x="-102" y="64" width="204" height="42" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <text y="90" textAnchor="middle" fill="#0C4A6E" fontSize="14.5" fontWeight="800">Endergonik (Enerji Alır)</text>
        </g>

        {/* Right: Katabolizma (Ekzergonik) */}
        <g transform="translate(1085 265)">
          <rect x="-150" y="-135" width="300" height="270" rx="22" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.8" />
          <text y="-92" textAnchor="middle" fill="#B45309" fontSize="13.5" fontWeight="800" letterSpacing="1.4">YIKIM TEPKİMELERİ</text>
          <text y="-60" textAnchor="middle" fill="#0E241E" fontSize="26" fontWeight="900">Katabolizma</text>
          {[0, 1, 2].map((i) => {
            const k = 0.5 + 0.5 * Math.sin(t * 1.4 + 1.2);
            const dx = (i - 1) * (20 + k * 34);
            return <circle key={i} cx={dx} cy={12} r="18" fill="#D97706" fillOpacity="0.9" />;
          })}
          <rect x="-104" y="64" width="208" height="42" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text y="90" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="800">Ekzergonik (Enerji Verir)</text>
        </g>

        {/* Center ATP <-> ADP + Pi turbine */}
        <g transform="translate(640 265)">
          <circle r="154" fill="#F5F8F6" fillOpacity="0.55" stroke="#059669" strokeOpacity="0.32" strokeWidth="3" />
          <g transform={`rotate(${rot})`}>
            <path d="M 0 -154 A 154 154 0 0 1 133 77" fill="none" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
            <path d="M 0 154 A 154 154 0 0 1 -133 -77" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Top node: ATP */}
          <rect x="-92" y="-114" width="184" height="64" rx="16" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <text y="-84" textAnchor="middle" fill="#451A03" fontSize="22" fontWeight="900">ATP</text>
          <text y="-64" textAnchor="middle" fill="#78350F" fontSize="12.5" fontWeight="700">Adenozin Trifosfat</text>

          {/* Bottom node: ADP + Pi */}
          <rect x="-92" y="50" width="184" height="64" rx="16" fill="#065F46" stroke="#047857" strokeWidth="2.5" />
          <text y="79" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">ADP + Pᵢ</text>
          <text y="99" textAnchor="middle" fill="#D1FAE5" fontSize="12.5" fontWeight="600">İnorganik fosfat</text>

          {/* Opaque label pills so strokes NEVER cross through text */}
          <g transform="translate(-172 0)">
            <rect x="-78" y="-28" width="156" height="56" rx="14" fill="#F5F8F6" stroke="#059669" strokeWidth="2.2" />
            <text y="-4" textAnchor="middle" fill="#065F46" fontSize="15.5" fontWeight="800">Fosforilasyon</text>
            <text y="16" textAnchor="middle" fill="#335046" fontSize="12.5" fontWeight="700">ATP sentezi</text>
          </g>

          <g transform="translate(172 0)">
            <rect x="-80" y="-28" width="160" height="56" rx="14" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.2" />
            <text y="-4" textAnchor="middle" fill="#92400E" fontSize="15.5" fontWeight="800">Defosforilasyon</text>
            <text y="16" textAnchor="middle" fill="#335046" fontSize="12.5" fontWeight="700">Su ile hidroliz</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Joseph Priestley'in iki fanus karşılaştırması. */
export function PriestleyJarScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-priestley-1', 'c1-priestley-2');
  const t = frame.currentTimeSec;
  const candleDim = Math.max(0.18, 1 - pop(p, 0.35, 0.85) * 0.85);
  const plantGlow = 0.4 + 0.6 * pop(p, 0.2, 0.7);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 70% 30%, #EFE9DC 0%, #E2DACB 58%, #D4CAB8 100%)' }}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#92400E]">Klasik Deney · Temsilî Görsel</div>
          <h3 className="text-xl sm:text-3xl font-extrabold text-[#1C1917] mt-0.5">Joseph Priestley Fanus Deneyi</h3>
        </div>
        <div className="hidden sm:block rounded-full border border-[#059669]/40 bg-[#D1FAE5] px-3.5 py-1 text-xs font-extrabold text-[#065F46]">
          Yeşil bitki → Havayı temizler
        </div>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        {/* Wooden table surface */}
        <rect x="60" y="425" width="1160" height="18" rx="6" fill="#78716C" />

        {/* Left Bell Jar: Candle + Mouse (NO Plant) */}
        <g transform="translate(350 425)">
          <path d="M -185 0 L -185 -210 C -185 -340, 185 -340, 185 -210 L 185 0 Z" fill="#FFFFFF" fillOpacity="0.48" stroke="#78716C" strokeWidth="3.5" />
          <circle cx="0" cy="-318" r="14" fill="#78716C" />
          <rect x="-78" y="-115" width="26" height="115" rx="4" fill="#F5F5F4" stroke="#A8A29E" strokeWidth="1.5" />
          <ellipse cx="-65" cy="-136" rx={9 * candleDim + 2} ry={22 * candleDim + 2} fill="#F59E0B" opacity={candleDim} />
          {candleDim < 0.65 && (
            <path
              d={`M -65 -140 Q ${-55 + wave(t, 2) * 10} -175 -70 -215`}
              fill="none"
              stroke="#57534E"
              strokeWidth="3"
              opacity={0.75}
            />
          )}
          <g transform="translate(55 -28)" opacity={0.5 + candleDim * 0.5}>
            <ellipse cx="0" cy="0" rx="34" ry="20" fill="#78716C" />
            <circle cx="-22" cy="-16" r="10" fill="#A8A29E" />
            <circle cx="-28" cy="-4" r="3" fill="#1C1917" />
            <path d="M 32 4 Q 60 12 72 -4" fill="none" stroke="#78716C" strokeWidth="3" />
          </g>
          <rect x="-165" y="34" width="330" height="44" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text y="62" textAnchor="middle" fill="#991B1B" fontSize="15" fontWeight="800">Bitkisiz · Mum söner, fare yaşayamaz</text>
        </g>

        {/* Right Bell Jar: Candle + Mouse + Green Plant */}
        <g transform="translate(930 425)">
          <path d="M -215 0 L -215 -220 C -215 -355, 215 -355, 215 -220 L 215 0 Z" fill="#D1FAE5" fillOpacity={0.35 * plantGlow} stroke="#059669" strokeWidth="3.5" />
          <circle cx="0" cy="-330" r="14" fill="#059669" />

          <rect x="-135" y="-118" width="26" height="118" rx="4" fill="#FFFFFF" stroke="#A8A29E" strokeWidth="1.5" />
          <circle cx="-122" cy="-148" r={28 + wave(t, 4) * 3} fill="#F59E0B" opacity="0.28" />
          <ellipse cx="-122" cy="-144" rx="11" ry={25 + wave(t, 6) * 2.5} fill="#F59E0B" />

          <g transform={`translate(${125} ${-30 + wave(t, 2.2) * 2})`}>
            <ellipse cx="0" cy="0" rx="34" ry="20" fill="#57534E" />
            <circle cx="-22" cy="-16" r="10" fill="#78716C" />
            <circle cx="-28" cy="-4" r="3" fill="#FFFFFF" />
            <path d="M 32 4 Q 60 12 72 -4" fill="none" stroke="#57534E" strokeWidth="3" />
          </g>

          <g transform="translate(0 0)">
            <path d="M -40 -52 L 40 -52 L 28 0 L -28 0 Z" fill="#B45309" />
            <path d="M 0 -52 L 0 -175" stroke="#047857" strokeWidth="6" strokeLinecap="round" />
            {[
              { d: 'M 0 -105 C -55 -115, -75 -165, -20 -170 C -5 -150, 0 -125, 0 -105 Z', c: '#059669' },
              { d: 'M 0 -118 C 58 -128, 78 -178, 22 -184 C 6 -162, 0 -138, 0 -118 Z', c: '#10B981' },
              { d: 'M 0 -158 C -38 -195, -20 -248, 0 -255 C 20 -248, 38 -195, 0 -158 Z', c: '#047857' },
            ].map((leaf, idx) => (
              <path key={idx} d={leaf.d} fill={leaf.c} stroke="#064E3B" strokeWidth="1.4" />
            ))}
          </g>

          {[0, 1, 2, 3].map((i) => {
            const rise = ((t * 42 + i * 38) % 140);
            const bx = -40 + i * 28 + Math.sin(t * 2 + i) * 6;
            return <circle key={i} cx={bx} cy={-165 - rise} r="4.8" fill="#059669" opacity={1 - rise / 140} />;
          })}

          <rect x="-155" y="34" width="310" height="44" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <text y="62" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="800">Bitkili · Fare yaşar, mum yanar</text>
        </g>
      </svg>
    </div>
  );
}

/** Fotosentezin genel denklemi: girenler -> ışık + klorofil merceği -> ürünler. */
export function EquationFlowScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-eq-1', 'c1-eq-2');
  const t = frame.currentTimeSec;
  const outAppear = 0.25 + 0.75 * pop(p, 0.35, 0.75);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 45%, #E8EFEA 0%, #D7E3DB 56%, #C7D7CD 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#047857]">Genel Kimyasal Denklem</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Fotosentez Denklemi</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        {/* Reactants */}
        <g transform="translate(230 245)">
          <rect x="-165" y="-115" width="330" height="230" rx="22" fill="#F5F8F6" stroke="#0284C7" strokeWidth="2.8" />
          <text y="-76" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800" letterSpacing="1.5">TEPKİMEYE GİRENLER</text>
          <text y="-26" textAnchor="middle" fill="#0E241E" fontSize="34" fontWeight="900">6CO₂</text>
          <text y="0" textAnchor="middle" fill="#335046" fontSize="14" fontWeight="600">Karbondioksit</text>
          <text y="34" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="900">+</text>
          <text y="78" textAnchor="middle" fill="#0369A1" fontSize="34" fontWeight="900">12H₂O</text>
          <text y="102" textAnchor="middle" fill="#335046" fontSize="14" fontWeight="600">Su</text>
        </g>

        {/* Center Optical Catalyst Arrow: Light + Chlorophyll */}
        <g transform="translate(640 245)">
          <line x1="-195" y1="0" x2="170" y2="0" stroke="#D97706" strokeWidth="6" strokeDasharray="16 10" strokeDashoffset={-t * 58} />
          <polygon points="170,-16 205,0 170,16" fill="#D97706" />
          <rect x="-128" y="-86" width="256" height="60" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text y="-58" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="800">Işık Enerjisi</text>
          <text y="-37" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700">Güneş fotonları</text>

          <rect x="-128" y="26" width="256" height="60" rx="16" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
          <text y="54" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="800">Klorofil</text>
          <text y="75" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="700">Işığı soğuran pigment</text>
        </g>

        {/* Products */}
        <g transform="translate(1050 245)" opacity={outAppear}>
          <rect x="-165" y="-128" width="330" height="256" rx="22" fill="#F5F8F6" stroke="#059669" strokeWidth="2.8" />
          <text y="-86" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800" letterSpacing="1.5">AÇIĞA ÇIKAN ÜRÜNLER</text>
          <text y="-38" textAnchor="middle" fill="#B45309" fontSize="32" fontWeight="900">C₆H₁₂O₆</text>
          <text y="-14" textAnchor="middle" fill="#335046" fontSize="14" fontWeight="600">Glikoz (organik besin)</text>
          <text y="24" textAnchor="middle" fill="#047857" fontSize="28" fontWeight="900">+ 6O₂</text>
          <text y="46" textAnchor="middle" fill="#335046" fontSize="14" fontWeight="600">Oksijen gazı</text>
          <text y="84" textAnchor="middle" fill="#0369A1" fontSize="26" fontWeight="900">+ 6H₂O</text>
          <text y="106" textAnchor="middle" fill="#335046" fontSize="14" fontWeight="600">Su</text>
        </g>

        {/* Summary pill */}
        <rect x="290" y="420" width="700" height="54" rx="14" fill="#F5F8F6" stroke="#059669" strokeWidth="2.2" />
        <text x="640" y="453" textAnchor="middle" fill="#0E241E" fontSize="18.5" fontWeight="800">
          6CO₂ + 12H₂O  →  C₆H₁₂O₆ + 6O₂ + 6H₂O
        </text>
      </svg>
    </div>
  );
}
