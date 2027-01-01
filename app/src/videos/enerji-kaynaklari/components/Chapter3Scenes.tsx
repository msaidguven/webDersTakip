'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import {
  CinematicCameraLayer,
  hasReachedPhrase,
} from '@/app/src/video-core/motion';
import { getCueProgress, wave } from '../sceneUtils';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/**
 * Sahne 3.1: Enerji Kaynağı Olarak Güneş
 * Merkezde Güneş'ten uzanan ışınların rüzgâr, su döngüsü ve biyokütleye bağlanması;
 * sağ altta yalıtılmış iki istisna: Nükleer ve Jeotermal.
 */
export function SunOriginScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-sun-1', 'c3-sun-2');
  const t = frame.currentTimeSec;
  const exceptionHighlight = hasReachedPhrase(frame, 'Nükleer ve jeotermal', 0.25);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 26% 34%, #F2ECDF 0%, #DCE4EE 52%, #C9D5E4 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Temel Enerji Kaynağı
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Güneş ve İki İstisna
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.045}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Sol: Güneş */}
          <g transform="translate(215 268)">
            <circle r={126 + wave(t, 0.45) * 7} fill="#F59E0B" fillOpacity="0.24" />
            <circle r="86" fill="#F59E0B" stroke="#B45309" strokeWidth="4" />
            <circle r="58" fill="#FDE68A" />
            <text y="6" textAnchor="middle" fill="#78350F" fontSize="24" fontWeight="900">Güneş</text>
            <text y="128" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="800">Temel Kaynak</text>
          </g>

          {/* Enerji akış ışınları (önce çizilir ki etiketlerin altında kalsın) */}
          <g stroke="#D97706" strokeWidth="5" strokeDasharray="12 9" strokeDashoffset={-t * 58} fill="none">
            <path d="M 305 220 C 410 155, 470 118, 560 118" />
            <path d="M 315 268 L 560 268" />
            <path d="M 305 316 C 410 380, 470 418, 560 418" />
          </g>

          {/* Güneş kaynaklı 3 ana mekanizma */}
          {/* 1. Rüzgâr */}
          <g transform="translate(705 118)">
            <rect x="-148" y="-56" width="296" height="112" rx="20" fill="#F8FAFC" stroke="#0D9488" strokeWidth="2.8" />
            <path d="M -112 -8 Q -84 -24 -56 -8" stroke="#0D9488" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M -116 14 Q -84 0 -52 14" stroke="#0D9488" strokeWidth="4" fill="none" strokeLinecap="round" />
            <text x="-28" y="-6" fill="#0F172A" fontSize="21" fontWeight="900">Rüzgâr Oluşumu</text>
            <text x="-28" y="20" fill="#475569" fontSize="13.5" fontWeight="700">Sıcaklık ve basınç farkı</text>
          </g>

          {/* 2. Su Döngüsü */}
          <g transform="translate(705 268)">
            <rect x="-148" y="-56" width="296" height="112" rx="20" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.8" />
            <path d="M -86 -26 C -68 2, -68 22, -86 28 C -104 22, -104 2, -86 -26 Z" fill="#0284C7" />
            <text x="-28" y="-6" fill="#0F172A" fontSize="21" fontWeight="900">Su Döngüsü</text>
            <text x="-28" y="20" fill="#475569" fontSize="13.5" fontWeight="700">Buharlaşma ve yağış</text>
          </g>

          {/* 3. Biyokütle */}
          <g transform="translate(705 418)">
            <rect x="-148" y="-56" width="296" height="112" rx="20" fill="#F8FAFC" stroke="#059669" strokeWidth="2.8" />
            <path d="M -86 22 C -114 0, -110 -34, -68 -24 C -62 -4, -74 14, -86 22 Z" fill="#059669" />
            <text x="-28" y="-6" fill="#0F172A" fontSize="21" fontWeight="900">Biyokütle Enerjisi</text>
            <text x="-28" y="20" fill="#475569" fontSize="13.5" fontWeight="700">Fotosentez ve bitkiler</text>
          </g>

          {/* Sağda Yalıtılmış İstisna Adası */}
          <g transform="translate(1070 268)">
            <rect
              x="-168"
              y="-196"
              width="336"
              height="392"
              rx="24"
              fill={exceptionHighlight ? '#FEF2F2' : '#F8FAFC'}
              stroke="#DC2626"
              strokeWidth={exceptionHighlight ? 3.5 : 2.5}
              strokeDasharray="10 7"
            />
            <rect x="-126" y="-216" width="252" height="38" rx="19" fill="#DC2626" />
            <text y="-192" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" letterSpacing="1.1">
              GÜNEŞ DIŞI İSTİSNALAR
            </text>

            {/* Nükleer */}
            <g transform="translate(0 -74)">
              <rect x="-132" y="-66" width="264" height="132" rx="18" fill="#F8FAFC" stroke="#7C3AED" strokeWidth="2.5" />
              <circle cx="-78" cy="0" r="24" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
              <circle cx="-78" cy="0" r="9" fill="#7C3AED" />
              <text x="-38" y="-6" fill="#0F172A" fontSize="20" fontWeight="900">Nükleer</text>
              <text x="-38" y="18" fill="#475569" fontSize="13" fontWeight="700">Atom çekirdeği</text>
            </g>

            {/* Jeotermal */}
            <g transform="translate(0 86)">
              <rect x="-132" y="-66" width="264" height="132" rx="18" fill="#F8FAFC" stroke="#EA580C" strokeWidth="2.5" />
              <circle cx="-78" cy="0" r="24" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.5" />
              <path d="M -86 10 Q -78 -12 -70 10 Z" fill="#EA580C" />
              <text x="-38" y="-6" fill="#0F172A" fontSize="20" fontWeight="900">Jeotermal</text>
              <text x="-38" y="18" fill="#475569" fontSize="13" fontWeight="700">Yer içi magma ısısı</text>
            </g>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/**
 * Sahne 3.2: Santralde Enerji Dönüşüm Zinciri
 * Akışkan (su/buhar jeti) → Dönen türbin → Bakır sargılı jeneratör → Şehir/Lamba.
 */
export function TurbineChainScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-turb-1', 'c3-turb-2');
  const t = frame.currentTimeSec;
  const turbineRot = (t * 140) % 360;
  const genActive = hasReachedPhrase(frame, 'jeneratör', 0.56);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #E7EEF6 0%, #D4DFEC 56%, #C1CFE0 100%)',
        padding: '2.6cqw 3.4cqw 2.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[68cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 1.0cqw, 13px)' }}
        >
          Elektrik Üretim Mekanizması
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(13px, 2.55cqw, 33px)', marginTop: '0.2cqw' }}
        >
          Akışkandan Elektriğe Dönüşüm Zinciri
        </h3>
      </div>

      <CinematicCameraLayer
        progress={p}
        preset="pan-right"
        panXFrom={14}
        panXTo={-14}
        className="relative z-10 w-full flex-1 min-h-0"
      >
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Alt şasi / santral tabanı */}
          <rect x="64" y="346" width="1152" height="22" rx="8" fill="#475569" />

          {/* 1. AKIŞKAN BORUSU (Su / Buhar) */}
          <g transform="translate(178 240)">
            <rect x="-112" y="-58" width="224" height="116" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M ${-96 + i * 52} ${-22 + (i % 2) * 32} L ${-54 + i * 52} ${-22 + (i % 2) * 32}`}
                stroke="#0284C7"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="16 14"
                strokeDashoffset={-t * 95}
              />
            ))}
            <polygon points="112,-14 146,0 112,14" fill="#0284C7" />
            <rect x="-114" y="138" width="228" height="64" rx="16" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
            <text y="166" textAnchor="middle" fill="#075985" fontSize="16" fontWeight="900">1. Akışkan</text>
            <text y="188" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Kinetik Enerji</text>
          </g>

          {/* 2. TÜRBİN */}
          <g transform="translate(495 240)">
            <circle r="100" fill="#F8FAFC" stroke="#334155" strokeWidth="5" />
            <circle r="86" fill="#E2E8F0" />
            <g transform={`rotate(${turbineRot})`}>
              {Array.from({ length: 8 }).map((_, i) => (
                <path
                  key={i}
                  d="M 0 0 L -10 -78 L 12 -74 Z"
                  fill={i % 2 === 0 ? '#0D9488' : '#0284C7'}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                  transform={`rotate(${i * 45})`}
                />
              ))}
              <circle r="20" fill="#1E293B" />
            </g>
            {/* Şaft mili jeneratöre uzanır */}
            <rect x="98" y="-12" width="166" height="24" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />

            <rect x="-114" y="138" width="228" height="64" rx="16" fill="#F8FAFC" stroke="#0D9488" strokeWidth="2.5" />
            <text y="166" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900">2. Türbin</text>
            <text y="188" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Mekanik Enerji</text>
          </g>

          {/* 3. JENERATÖR */}
          <g transform="translate(835 240)">
            <rect
              x="-96"
              y="-92"
              width="192"
              height="184"
              rx="20"
              fill={genActive ? '#FEF3C7' : '#F8FAFC'}
              stroke={genActive ? '#D97706' : '#475569'}
              strokeWidth={genActive ? 4 : 3}
            />
            {/* Bakır bobin sargıları */}
            {[-54, -18, 18, 54].map((x) => (
              <rect key={x} x={x - 10} y="-66" width="20" height="132" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            ))}
            {/* Dönen mıknatıs çubuğu */}
            <g transform={`rotate(${turbineRot * 0.6})`}>
              <rect x="-42" y="-14" width="42" height="28" rx="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
              <rect x="0" y="-14" width="42" height="28" rx="4" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
              <text x="-21" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">N</text>
              <text x="21" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">S</text>
            </g>

            <rect x="-114" y="138" width="228" height="64" rx="16" fill="#F8FAFC" stroke="#D97706" strokeWidth="2.5" />
            <text y="166" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">3. Jeneratör</text>
            <text y="188" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Elektrik Enerjisi</text>
          </g>

          {/* Elektrik hattı */}
          <path
            d="M 932 240 L 1068 240"
            stroke="#D97706"
            strokeWidth="6"
            strokeDasharray="12 8"
            strokeDashoffset={-t * 72}
          />
          <polygon points="1062,226 1090,240 1062,254" fill="#D97706" />

          {/* 4. Yanan Ampul / Şebeke */}
          <g transform="translate(1138 236)">
            <circle r={52 + wave(t, 0.8) * 6} fill="#FDE047" fillOpacity={genActive ? 0.55 : 0.3} />
            <circle cy="-14" r="38" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
            <path d="M -14 0 Q 0 -28 14 0" fill="none" stroke="#B45309" strokeWidth="3" />
            <rect x="-16" y="20" width="32" height="24" rx="5" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <text y="82" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">Şebeke</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}
