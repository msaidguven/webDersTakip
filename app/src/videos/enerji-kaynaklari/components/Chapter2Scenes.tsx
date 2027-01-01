'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  phraseProgress,
} from '@/app/src/video-core/motion';
import { getCueProgress, wave } from '../sceneUtils';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/**
 * Sahne 2.1: Sürekli Doğal Akış
 * Güneş, rüzgâr, dağ/şelale ve deniz dalgasının tek bir canlı panoramada
 * sürekli yenilendiğini gösterir.
 */
export function NatureFlowScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-flow-1', 'c2-flow-2');
  const t = frame.currentTimeSec;
  const bladeRot = (t * 68) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 75% 22%, #ECF5F2 0%, #D9E5E8 54%, #C7D7DE 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#047857]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Yenilenebilen Enerji
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Doğanın Sürekli ve Tükenmeyen Akışı
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="tracking"
        panXFrom={16}
        panXTo={-16}
        panYFrom={4}
        panYTo={-4}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Güneş ve ışınlar */}
          <g transform="translate(1070 112)">
            <circle r={66 + wave(t, 0.4) * 5} fill="#F59E0B" fillOpacity="0.22" />
            <circle r="44" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
            <circle r="30" fill="#FDE68A" />
            {[0, 1, 2, 3].map((i) => (
              <line
                key={i}
                x1={-55 - i * 8}
                y1={28 + i * 16}
                x2={-180 - i * 10}
                y2={98 + i * 18}
                stroke="#F59E0B"
                strokeWidth="3.5"
                strokeDasharray="10 10"
                strokeDashoffset={-t * 50}
              />
            ))}
          </g>

          {/* Arka dağ sırası */}
          <path d="M 40 390 L 210 165 L 365 390 Z" fill="#64748B" />
          <path d="M 210 165 L 256 232 L 218 220 L 185 244 L 168 225 Z" fill="#F1F5F9" />
          <path d="M 250 390 L 455 130 L 675 390 Z" fill="#475569" />
          <path d="M 455 130 L 516 208 L 468 192 L 424 222 L 398 196 Z" fill="#F8FAFC" />

          {/* Akan nehir / şelale */}
          <path
            d="M 420 265 C 445 305, 435 345, 468 388 L 560 388 C 520 340, 535 295, 490 265 Z"
            fill="#0284C7"
          />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${448 + i * 24} 285 Q ${458 + i * 20} 325 ${478 + i * 22} 372`}
              stroke="#BAE6FD"
              strokeWidth="3"
              strokeDasharray="8 10"
              strokeDashoffset={-t * 55}
              fill="none"
            />
          ))}

          {/* Rüzgâr akımları & türbin */}
          {[140, 178, 214].map((ry, idx) => (
            <path
              key={ry}
              d={`M 60 ${ry} Q 160 ${ry - 18 + wave(t, 0.5, idx) * 8} 290 ${ry}`}
              stroke="#0D9488"
              strokeWidth="3.5"
              strokeDasharray="16 12"
              strokeDashoffset={-t * 72}
              fill="none"
            />
          ))}
          <g transform="translate(804 388)">
            <line x1="0" y1="0" x2="0" y2="-160" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
            <g transform={`translate(0 -160) rotate(${bladeRot})`}>
              <path d="M 0 0 L -8 -78 Q 0 -92 8 -78 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
              <path d="M 0 0 L 72 34 Q 80 48 64 48 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
              <path d="M 0 0 L -72 34 Q -80 48 -64 48 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
              <circle r="10" fill="#059669" stroke="#0F172A" strokeWidth="2" />
            </g>
          </g>

          {/* Yeşil zemin ve deniz */}
          <rect x="40" y="384" width="760" height="44" rx="8" fill="#059669" />
          <path
            d={`M 760 390 Q ${860 + wave(t, 0.5) * 18} 374 960 390 T 1240 390 L 1240 428 L 760 428 Z`}
            fill="#0284C7"
          />

          {/* Güneş paneli */}
          <g transform="translate(970 378)">
            <line x1="0" y1="0" x2="0" y2="-32" stroke="#334155" strokeWidth="8" />
            <polygon points="-46,-28 46,-28 32,-68 -32,-68" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="-18" y1="-28" x2="-12" y2="-68" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="18" y1="-28" x2="12" y2="-68" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="-39" y1="-48" x2="39" y2="-48" stroke="#93C5FD" strokeWidth="1.5" />
          </g>

          {/* Alt 3 özellik rozeti */}
          <g transform="translate(640 474)">
            <rect x="-540" y="-26" width="320" height="52" rx="16" fill="#F8FAFC" stroke="#059669" strokeWidth="2.5" />
            <text x="-380" y="6" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="800">Kısa sürede yenilenir</text>

            <rect x="-160" y="-26" width="320" height="52" rx="16" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
            <text x="0" y="6" textAnchor="middle" fill="#075985" fontSize="16.5" fontWeight="800">Kullanıldıkça tükenmez</text>

            <rect x="220" y="-26" width="320" height="52" rx="16" fill="#F8FAFC" stroke="#0D9488" strokeWidth="2.5" />
            <text x="380" y="6" textAnchor="middle" fill="#115E59" fontSize="16.5" fontWeight="800">Çevre dostudur</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 2.2: Yedi Yenilenebilen Enerji Türü
 * Tek bir bütünleşik sahnede 7 çalışan mikro-illüstrasyon.
 */
export function RenewableTypesScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c2-types-1', 'c2-types-2');
  const t = frame.currentTimeSec;
  const secondRow = phraseProgress(frame, 'Jeotermal', 0.48, 0.9, 0.8);
  const rot = (t * 82) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #E8F1F4 0%, #D6E3E8 56%, #C5D5DD 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#047857]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Doğanın Portföyü
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Yedi Yenilenebilen Enerji Türü
        </h3>
      </div>

      <ParallaxDepthLayer progress={p} depth={0.25} travelX={14} travelY={6} className="relative z-10 w-full flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* ÜST SIRA: 4 Tür */}
          {/* 1. Güneş */}
          <g transform="translate(178 148)">
            <rect x="-132" y="-102" width="264" height="204" rx="20" fill="#F8FAFC" stroke="#D97706" strokeWidth="2.8" />
            <circle cx="-42" cy="-30" r="24" fill="#F59E0B" />
            <polygon points="8,14 82,14 68,-34 18,-34" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2" />
            <line x1="38" y1="-34" x2="36" y2="14" stroke="#93C5FD" strokeWidth="1.5" />
            <line x1="13" y1="-10" x2="75" y2="-10" stroke="#93C5FD" strokeWidth="1.5" />
            <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Güneş</text>
            <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Işıma → Elektrik</text>
          </g>

          {/* 2. Rüzgâr */}
          <g transform="translate(486 148)">
            <rect x="-132" y="-102" width="264" height="204" rx="20" fill="#F8FAFC" stroke="#0D9488" strokeWidth="2.8" />
            <line x1="0" y1="22" x2="0" y2="-36" stroke="#334155" strokeWidth="6" />
            <g transform={`translate(0 -36) rotate(${rot})`}>
              <path d="M 0 0 L -5 -40 L 5 -40 Z" fill="#0D9488" />
              <path d="M 0 0 L 36 18 L 30 26 Z" fill="#0D9488" />
              <path d="M 0 0 L -36 18 L -30 26 Z" fill="#0D9488" />
              <circle r="6" fill="#0F172A" />
            </g>
            <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Rüzgâr</text>
            <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Hava akımı → Türbin</text>
          </g>

          {/* 3. Hidroelektrik */}
          <g transform="translate(794 148)">
            <rect x="-132" y="-102" width="264" height="204" rx="20" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.8" />
            <rect x="-76" y="-44" width="52" height="68" fill="#0284C7" />
            <polygon points="-24,-48 18,-48 36,24 -24,24" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <path d="M 22 0 Q 52 0 64 24" stroke="#38BDF8" strokeWidth="7" fill="none" strokeDasharray="8 6" strokeDashoffset={-t * 48} />
            <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Hidroelektrik</text>
            <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Baraj &amp; akan su</text>
          </g>

          {/* 4. Biyokütle */}
          <g transform="translate(1102 148)">
            <rect x="-132" y="-102" width="264" height="204" rx="20" fill="#F8FAFC" stroke="#059669" strokeWidth="2.8" />
            <path d="M 0 18 L 0 -30" stroke="#047857" strokeWidth="5" />
            <path d="M 0 -4 C -42 -10, -48 -52, -6 -50 C -2 -34, 0 -18, 0 -4 Z" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            <path d="M 0 -16 C 42 -22, 48 -62, 6 -58 C 2 -42, 0 -28, 0 -16 Z" fill="#059669" stroke="#065F46" strokeWidth="2" />
            <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Biyokütle</text>
            <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Organik atık &amp; bitki</text>
          </g>

          {/* ALT SIRA: 3 Tür */}
          <g opacity={0.72 + 0.28 * secondRow}>
            {/* 5. Jeotermal */}
            <g transform="translate(310 398)">
              <rect x="-152" y="-102" width="304" height="204" rx="20" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2.8" />
              <rect x="-90" y="0" width="180" height="24" rx="4" fill="#7F1D1D" />
              <path d="M -28 0 Q -20 -36 -30 -56" stroke="#F97316" strokeWidth="6" fill="none" strokeDasharray="8 6" strokeDashoffset={-t * 44} />
              <path d="M 0 0 Q 10 -34 0 -64" stroke="#FB923C" strokeWidth="6" fill="none" strokeDasharray="8 6" strokeDashoffset={-t * 50} />
              <path d="M 28 0 Q 38 -30 28 -52" stroke="#F97316" strokeWidth="6" fill="none" strokeDasharray="8 6" strokeDashoffset={-t * 42} />
              <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Jeotermal</text>
              <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Yer altı sıcak su &amp; buhar</text>
            </g>

            {/* 6. Dalga */}
            <g transform="translate(640 398)">
              <rect x="-152" y="-102" width="304" height="204" rx="20" fill="#F8FAFC" stroke="#0369A1" strokeWidth="2.8" />
              <path
                d={`M -96 -6 Q -48 ${-36 + wave(t, 0.8) * 14} 0 -6 T 96 -6 L 96 24 L -96 24 Z`}
                fill="#0284C7"
              />
              <rect
                x="-18"
                y={-28 + wave(t, 0.8) * 8}
                width="36"
                height="24"
                rx="6"
                fill="#F59E0B"
                stroke="#78350F"
                strokeWidth="2"
              />
              <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Dalga</text>
              <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">Deniz yüzeyi hareketi</text>
            </g>

            {/* 7. Hidrojen */}
            <g transform="translate(970 398)">
              <rect x="-152" y="-102" width="304" height="204" rx="20" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2.8" />
              <circle cx="-24" cy="-22" r="22" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="3" />
              <circle cx="24" cy="-22" r="22" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="3" />
              <text x="-24" y="-15" textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="900">H</text>
              <text x="24" y="-15" textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="900">H</text>
              <text y="62" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Hidrojen</text>
              <text y="84" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700">H₂ temiz yakıt hücresi</text>
            </g>
          </g>
        </svg>
      </ParallaxDepthLayer>
    </div>
  );
}

/**
 * Sahne 2.3: XII. Yüzyılda El-Cezeri'nin Su Makineleri (Temsilî Görsel)
 * Akan suyun ahşap kepçeli çarkı ve bağlı dişli mekanizmasını döndürdüğü animasyon.
 */
export function CezeriScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const wheelRot = (t * 28) % 360;
  const gearRot = (-t * 56) % 360;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 30% 35%, #EFE9DC 0%, #E2D9C8 56%, #D3C8B5 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="warm" />

      <div className="relative z-10 flex items-end justify-between" style={{ paddingRight: '22cqw' }}>
        <div>
          <div
            className="font-extrabold uppercase tracking-[0.16em] text-[#92400E]"
            style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
          >
            Tarihsel Miras · Temsilî Görsel
          </div>
          <h3
            className="font-black text-[#1C1917] leading-tight"
            style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
          >
            XII. Yüzyılda El-Cezeri’nin Su Makineleri
          </h3>
        </div>
      </div>

      <CinematicCameraLayer
        progress={frame.sentenceProgress}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.04}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Akan nehir kanalı */}
          <rect x="60" y="388" width="760" height="72" rx="10" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${90 + i * 145} 422 Q ${130 + i * 145} 406 ${175 + i * 145} 422`}
              stroke="#BAE6FD"
              strokeWidth="4"
              strokeDasharray="14 10"
              strokeDashoffset={-t * 60}
              fill="none"
            />
          ))}

          {/* Su çarkı destek ayağı */}
          <polygon points="340,420 390,235 440,420" fill="none" stroke="#57534E" strokeWidth="14" strokeLinejoin="round" />

          {/* Dönen ahşap su çarkı */}
          <g transform={`translate(390 245) rotate(${wheelRot})`}>
            <circle r="142" fill="none" stroke="#78350F" strokeWidth="18" />
            <circle r="110" fill="none" stroke="#92400E" strokeWidth="6" />
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 45})`}>
                <line x1="0" y1="0" x2="0" y2="142" stroke="#78350F" strokeWidth="10" />
                <rect x="-16" y="136" width="32" height="22" rx="4" fill="#B45309" stroke="#451A03" strokeWidth="2" />
              </g>
            ))}
            <circle r="24" fill="#451A03" stroke="#D97706" strokeWidth="4" />
          </g>

          {/* Bağlı pirinç dişli */}
          <g transform={`translate(624 245) rotate(${gearRot})`}>
            <circle r="68" fill="#D97706" fillOpacity="0.22" stroke="#92400E" strokeWidth="12" />
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x="-8"
                y="-84"
                width="16"
                height="20"
                rx="3"
                fill="#B45309"
                transform={`rotate(${i * 30})`}
              />
            ))}
            <circle r="22" fill="#92400E" />
          </g>

          {/* Bağlantı mili */}
          <line x1="390" y1="245" x2="624" y2="245" stroke="#451A03" strokeWidth="10" strokeDasharray="12 8" />

          {/* Sağ bilgi paneli (çizimden ≥ 40px uzakta) */}
          <g transform="translate(868 78)">
            <rect x="0" y="0" width="356" height="378" rx="24" fill="#F8FAFC" stroke="#92400E" strokeWidth="2.8" />
            <text x="178" y="48" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800" letterSpacing="1.4">
              XII. YÜZYIL
            </text>
            <text x="178" y="84" textAnchor="middle" fill="#1C1917" fontSize="26" fontWeight="900">
              El-Cezeri
            </text>

            <g transform="translate(30 116)">
              <rect width="296" height="66" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
              <text x="148" y="29" textAnchor="middle" fill="#78350F" fontSize="15.5" fontWeight="800">
                Su makineleri tasarladı
              </text>
              <text x="148" y="51" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="700">
                Akan suyla dönen çark ve dişliler
              </text>
            </g>

            <g transform="translate(30 202)">
              <rect width="296" height="66" rx="14" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
              <text x="148" y="29" textAnchor="middle" fill="#065F46" fontSize="15.5" fontWeight="800">
                Su ve rüzgâr gücü
              </text>
              <text x="148" y="51" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="700">
                Doğal akışın erken dönem kullanımı
              </text>
            </g>

            <text x="178" y="330" textAnchor="middle" fill="#57534E" fontSize="13.5" fontWeight="700">
              Modern hidroelektriğin tarihsel temeli
            </text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}
