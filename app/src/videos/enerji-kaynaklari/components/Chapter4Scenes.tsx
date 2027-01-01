'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import {
  CinematicCameraLayer,
  hasReachedPhrase,
} from '@/app/src/video-core/motion';
import { getCueProgress, pop, wave } from '../sceneUtils';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/**
 * Sahne 4.1: Enerji Verimliliği, Isı Yalıtımı ve LED vs Akkor Lamba
 */
export function EfficiencyAndInsulationScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-eff-1', 'c4-eff-2');
  const t = frame.currentTimeSec;
  const ledFocus = hasReachedPhrase(frame, 'LED', 0.58);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #E8F2F1 0%, #D6E3E6 56%, #C5D5DC 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Enerji Verimliliği
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Isı Yalıtımı ve LED Teknolojisi
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.04}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* SOL BLOK: Isı Yalıtımlı vs Yalıtımsız Ev */}
          <g transform="translate(56 44)">
            <rect x="0" y="0" width="600" height="452" rx="24" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.8" />
            <text x="300" y="42" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900" letterSpacing="1">
              BİNALARDA ISI YALITIMI
            </text>

            {/* Yalıtımsız ev */}
            <g transform="translate(154 252)">
              <polygon points="-98,-44 0,-118 98,-44" fill="#94A3B8" stroke="#334155" strokeWidth="3" />
              <rect x="-82" y="-44" width="164" height="122" fill="#E2E8F0" stroke="#334155" strokeWidth="3" />
              <text y="16" textAnchor="middle" fill="#991B1B" fontSize="17" fontWeight="900">Yalıtımsız</text>
              <text y="38" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Yüksek ısı kaybı</text>
              {/* Dışarı kaçan kırmızı ısı okları */}
              {[-62, 0, 62].map((dx, i) => (
                <path
                  key={dx}
                  d={`M ${dx} ${-76 + Math.abs(dx) * 0.25} L ${dx + (i - 1) * 14} ${-132 + wave(t, 0.8, i) * 5}`}
                  stroke="#DC2626"
                  strokeWidth="4"
                  strokeDasharray="8 6"
                  strokeDashoffset={-t * 42}
                  fill="none"
                />
              ))}
              <rect x="-86" y="102" width="172" height="36" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
              <text y="125" textAnchor="middle" fill="#991B1B" fontSize="13.5" fontWeight="800">Çok yakıt tüketir</text>
            </g>

            {/* Yalıtımlı ev */}
            <g transform="translate(446 252)">
              <polygon points="-106,-44 0,-126 106,-44" fill="#0F766E" stroke="#134E4A" strokeWidth="3" />
              <rect x="-90" y="-44" width="180" height="130" rx="4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="10" />
              <rect x="-78" y="-32" width="156" height="106" fill="#F8FAFC" />
              <text y="16" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="900">Yalıtımlı</text>
              <text y="38" textAnchor="middle" fill="#0F766E" fontSize="13.5" fontWeight="700">Isı içeride kalır</text>
              <rect x="-86" y="102" width="172" height="36" rx="10" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
              <text y="125" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="800">Aynı konfor, az enerji</text>
            </g>
          </g>

          {/* SAĞ BLOK: Akkor Lamba vs LED Lamba */}
          <g transform="translate(690 44)">
            <rect
              x="0"
              y="0"
              width="534"
              height="452"
              rx="24"
              fill="#F8FAFC"
              stroke={ledFocus ? '#059669' : '#0F172A'}
              strokeOpacity={ledFocus ? 1 : 0.2}
              strokeWidth={ledFocus ? 3.5 : 2.8}
            />
            <text x="267" y="42" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900" letterSpacing="1">
              AYDINLATMA KARŞILAŞTIRMASI
            </text>

            {/* Akkor Lamba */}
            <g transform="translate(142 222)">
              <circle cy="-36" r="52" fill="#FED7AA" stroke="#EA580C" strokeWidth="3" />
              <path d="M -18 -20 L -8 -48 L 0 -30 L 8 -48 L 18 -20" fill="none" stroke="#9A3412" strokeWidth="3" />
              <rect x="-20" y="12" width="40" height="28" rx="6" fill="#64748B" />
              <text y="76" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">Akkor Lamba</text>
              <rect x="-92" y="96" width="184" height="58" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
              <text y="120" textAnchor="middle" fill="#991B1B" fontSize="13.5" fontWeight="800">Yüksek ısı kaybı</text>
              <text y="140" textAnchor="middle" fill="#991B1B" fontSize="13.5" fontWeight="800">Fazla elektrik tüketir</text>
            </g>

            {/* LED Lamba */}
            <g transform="translate(392 222)">
              <circle cy="-36" r={60 + wave(t, 0.7) * 4} fill="#A7F3D0" fillOpacity="0.45" />
              <path d="M -38 -18 A 40 40 0 1 1 38 -18 L 24 12 L -24 12 Z" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
              <rect x="-20" y="12" width="40" height="28" rx="6" fill="#475569" />
              <text y="76" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">LED Lamba</text>
              <rect x="-92" y="96" width="184" height="58" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
              <text y="120" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="800">Minimum ısı kaybı</text>
              <text y="140" textAnchor="middle" fill="#065F46" fontSize="13.5" fontWeight="800">Aynı ışık, az enerji</text>
            </g>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 4.2: A Sınıfı Enerji Etiketi
 * Ev aletinde A–G renk ölçekli etiket ve elektrik sayacı kadranı karşılaştırması.
 */
export function EnergyLabelScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const bands = [
    { label: 'A', w: 120, c: '#059669' },
    { label: 'B', w: 150, c: '#10B981' },
    { label: 'C', w: 180, c: '#84CC16' },
    { label: 'D', w: 210, c: '#EAB308' },
    { label: 'E', w: 240, c: '#F59E0B' },
    { label: 'F', w: 270, c: '#F97316' },
    { label: 'G', w: 300, c: '#DC2626' },
  ];
  const slowDial = (t * 28) % 360;
  const fastDial = (t * 145) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #E7F0F2 0%, #D4E2E8 56%, #C3D4DE 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#047857]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Bilinçli Cihaz Seçimi
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          A Sınıfı Enerji Etiketi
        </h3>
      </div>

      <CinematicCameraLayer
        progress={frame.sentenceProgress}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.035}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Sol: Büyük A–G Enerji Etiketi */}
          <g transform="translate(110 42)">
            <rect width="480" height="456" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.2" strokeWidth="3" />
            <rect x="28" y="28" width="424" height="48" rx="12" fill="#1E3A8A" />
            <text x="240" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900" letterSpacing="1.2">
              ENERJİ SINIFI ETİKETİ
            </text>

            {bands.map((b, i) => {
              const y = 104 + i * 46;
              const isA = b.label === 'A';
              return (
                <g key={b.label} transform={`translate(34 ${y})`}>
                  <path
                    d={`M 0 0 L ${b.w - 18} 0 L ${b.w} 17 L ${b.w - 18} 34 L 0 34 Z`}
                    fill={b.c}
                    stroke={isA ? '#064E3B' : 'none'}
                    strokeWidth={isA ? 3 : 0}
                  />
                  <text x="18" y="23" fill="#FFFFFF" fontSize="18" fontWeight="900">
                    {b.label}
                  </text>
                  {isA && (
                    <g transform="translate(332 17)">
                      <rect x="-42" y="-17" width="114" height="34" rx="10" fill="#064E3B" />
                      <text x="15" y="6" textAnchor="middle" fill="#D1FAE5" fontSize="14.5" fontWeight="900">
                        EN VERİMLİ
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* Sağ: İki buzdolabı + elektrik sayacı karşılaştırması */}
          <g transform="translate(656 42)">
            <rect width="514" height="456" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.5" />
            <text x="257" y="44" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              Aynı Hizmet · Farklı Tüketim
            </text>

            {/* A Sınıfı Cihaz */}
            <g transform="translate(136 218)">
              <rect x="-74" y="-134" width="148" height="206" rx="16" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
              <line x1="-74" y1="-58" x2="74" y2="-58" stroke="#059669" strokeWidth="3" />
              <rect x="44" y="-108" width="10" height="32" rx="4" fill="#047857" />
              <rect x="44" y="-36" width="10" height="46" rx="4" fill="#047857" />
              <circle cx="0" cy="-98" r="22" fill="#059669" />
              <text y="-90" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">A</text>

              {/* Yavaş sayaç */}
              <g transform="translate(0 132)">
                <circle r="38" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
                <line x1="0" y1="0" x2={Math.sin((slowDial * Math.PI) / 180) * 26} y2={-Math.cos((slowDial * Math.PI) / 180) * 26} stroke="#065F46" strokeWidth="3.5" strokeLinecap="round" />
                <circle r="4" fill="#065F46" />
                <text y="60" textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="800">Az elektrik harcar</text>
              </g>
            </g>

            {/* Düşük Verimli Cihaz */}
            <g transform="translate(378 218)">
              <rect x="-74" y="-134" width="148" height="206" rx="16" fill="#FEF2F2" stroke="#DC2626" strokeWidth="3.5" />
              <line x1="-74" y1="-58" x2="74" y2="-58" stroke="#DC2626" strokeWidth="3" />
              <rect x="44" y="-108" width="10" height="32" rx="4" fill="#B91C1C" />
              <rect x="44" y="-36" width="10" height="46" rx="4" fill="#B91C1C" />
              <circle cx="0" cy="-98" r="22" fill="#DC2626" />
              <text y="-90" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">F</text>

              {/* Hızlı sayaç */}
              <g transform="translate(0 132)">
                <circle r="38" fill="#FEE2E2" stroke="#DC2626" strokeWidth="3" />
                <line x1="0" y1="0" x2={Math.sin((fastDial * Math.PI) / 180) * 26} y2={-Math.cos((fastDial * Math.PI) / 180) * 26} stroke="#991B1B" strokeWidth="3.5" strokeLinecap="round" />
                <circle r="4" fill="#991B1B" />
                <text y="60" textAnchor="middle" fill="#991B1B" fontSize="14.5" fontWeight="800">Çok elektrik harcar</text>
              </g>
            </g>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 4.3: Elektrikli Araçlarda Rejeneratif Frenleme
 * Araç yavaşlarken tekerlekten jeneratöre dönen kinetik enerjinin elektrik
 * akımına çevrilerek tabandaki bataryayı şarj etmesi.
 */
export function RegenerativeBrakingScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-reg-1', 'c4-reg-2');
  const t = frame.currentTimeSec;
  const wheelRot = (t * 165) % 360;
  const batteryLevel = 0.25 + pop(p, 0.1, 0.92) * 0.65;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #E8F1F6 0%, #D4E1EC 56%, #C2D2E2 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Dönüşüm Teknolojisi
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Rejeneratif Frenleme
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="tracking"
        panXFrom={-16}
        panXTo={16}
        panYFrom={2}
        panYTo={-2}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Yol */}
          <rect x="60" y="378" width="1160" height="28" rx="8" fill="#334155" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={95 + i * 160} y="389" width="76" height="6" rx="3" fill="#CBD5E1" />
          ))}

          {/* Elektrikli araç kesit gövdesi */}
          <g transform="translate(640 282)">
            {/* Gövde kabuğu */}
            <path
              d="M -320 40 L -305 -32 C -290 -70, -210 -86, -135 -88 L -65 -148 C -20 -168, 120 -168, 185 -132 L 265 -68 L 325 -32 C 344 -14, 342 22, 325 40 Z"
              fill="#F8FAFC"
              stroke="#1E293B"
              strokeWidth="4"
            />
            {/* Camlar */}
            <path d="M -52 -136 C -15 -152, 108 -150, 160 -122 L 204 -80 L -100 -80 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />

            {/* Araç tabanındaki batarya paketi */}
            <rect x="-152" y="2" width="286" height="44" rx="10" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.8" />
            <rect x="134" y="14" width="12" height="20" rx="3" fill="#0F172A" />
            <rect
              x="-144"
              y="8"
              width={270 * batteryLevel}
              height="32"
              rx="6"
              fill="#059669"
            />
            <text x="-9" y="30" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">
              BATARYA %{Math.round(batteryLevel * 100)}
            </text>

            {/* Ön tekerlekten bataryaya enerji dönüş yolu */}
            <path
              d="M 218 32 L 218 -18 L 146 24"
              fill="none"
              stroke="#059669"
              strokeWidth="6"
              strokeDasharray="10 8"
              strokeDashoffset={-t * 60}
            />

            {/* Arka Tekerlek */}
            <g transform="translate(-218 52)">
              <circle r="52" fill="#1E293B" />
              <circle r="28" fill="#CBD5E1" />
              <g transform={`rotate(${wheelRot})`}>
                <line x1="-22" y1="0" x2="22" y2="0" stroke="#334155" strokeWidth="5" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#334155" strokeWidth="5" />
              </g>
            </g>

            {/* Ön Tekerlek + Jeneratör */}
            <g transform="translate(218 52)">
              <circle r="52" fill="#1E293B" />
              <circle r="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
              <g transform={`rotate(${wheelRot})`}>
                <line x1="-22" y1="0" x2="22" y2="0" stroke="#B45309" strokeWidth="5" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#B45309" strokeWidth="5" />
              </g>
            </g>

            {/* Fren / yavaşlama göstergesi */}
            <g transform="translate(390 -44)">
              <rect x="-12" y="-36" width="160" height="58" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="68" y="-12" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="900">YAVAŞLAMA</text>
              <text x="68" y="8" textAnchor="middle" fill="#B45309" fontSize="12.5" fontWeight="800">Fren devrede</text>
            </g>
          </g>

          {/* Alt 3 adımlı dönüşüm şeridi */}
          <g transform="translate(640 468)">
            <rect x="-520" y="-30" width="300" height="60" rx="16" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
            <text x="-370" y="-4" textAnchor="middle" fill="#075985" fontSize="15.5" fontWeight="900">1. Kinetik Enerji</text>
            <text x="-370" y="18" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">Dönen tekerlekler</text>

            <polygon points="-202,-10 -174,0 -202,10" fill="#059669" />

            <rect x="-150" y="-30" width="300" height="60" rx="16" fill="#F8FAFC" stroke="#D97706" strokeWidth="2.5" />
            <text x="0" y="-4" textAnchor="middle" fill="#92400E" fontSize="15.5" fontWeight="900">2. Elektrik Enerjisi</text>
            <text x="0" y="18" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">Jeneratör dönüşümü</text>

            <polygon points="168,-10 196,0 168,10" fill="#059669" />

            <rect x="220" y="-30" width="300" height="60" rx="16" fill="#D1FAE5" stroke="#059669" strokeWidth="2.5" />
            <text x="370" y="-4" textAnchor="middle" fill="#065F46" fontSize="15.5" fontWeight="900">3. Batarya Şarjı</text>
            <text x="370" y="18" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="700">Isı kaybı yerine geri kazanım</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}
