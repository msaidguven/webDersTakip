'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { phraseProgress, wave } from '../sceneUtils';

export function Chapter3Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  if (cue === 'c3-ambassadors') {
    return <AmbassadorsGalleryScene frame={frame} progress={progress} />;
  }
  return <HeritageWorkshopScene frame={frame} progress={progress} />;
}

/** 3.1: Oktay Sinanoğlu, Barış Manço, Naim Süleymanoğlu (temsilî vektör sahneleme) */
function AmbassadorsGalleryScene({
  frame,
}: {
  frame: VideoFrameContext;
  progress: number;
}) {
  const sid = frame.sentence?.id ?? '';
  const active = sid === 'c3-amb-1' ? 1 : sid === 'c3-amb-2' ? 2 : 3;
  const t = frame.currentTimeSec;
  const rot = (t * 36) % 360;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #F4EEE2 0%, #E7DFCF 60%, #D9CFC0 100%)',
        padding: '2.1cqw 3.2cqw 1.7cqw',
      }}
    >
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <div
            className="font-extrabold uppercase tracking-[0.18em] text-[#B45309]"
            style={{ fontSize: '0.95cqw' }}
          >
            Bölüm 03 · Kültür Elçilerimiz (Temsilî Vektör İllüstrasyon)
          </div>
          <h3
            className="font-black text-[#1C1917] leading-tight"
            style={{ fontSize: '2.3cqw' }}
          >
            Bilim, Sanat ve Sporla Ortak Kültür
          </h3>
        </div>
      </div>

      <svg
        viewBox="0 0 1280 510"
        className="relative z-10 w-full flex-1 min-h-0 mt-2"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Ribbon track connecting all three cultural stages */}
        <path
          d="M 100 390 Q 640 445 1180 390"
          fill="none"
          stroke="#B45309"
          strokeOpacity="0.28"
          strokeWidth="6"
        />

        {/* STAGE 1: Prof. Dr. Oktay Sinanoğlu */}
        <g transform="translate(220 235)" opacity={active === 1 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-182"
            width="360"
            height="378"
            rx="28"
            fill={active === 1 ? '#CCFBF1' : '#FAF7F2'}
            stroke="#0F766E"
            strokeWidth={active === 1 ? 4 : 2.2}
          />
          {/* Atom/Molecule rings + Turkish language shield/book */}
          <g transform="translate(0 -52)">
            <g transform={`rotate(${rot})`}>
              <ellipse rx="72" ry="26" fill="none" stroke="#0F766E" strokeWidth="3.5" />
            </g>
            <g transform={`rotate(${-rot + 60})`}>
              <ellipse rx="72" ry="26" fill="none" stroke="#1D4ED8" strokeWidth="3.5" />
            </g>
            <circle r="24" fill="#0F766E" />
            <text y="7" textAnchor="middle" fill="#FAF7F2" fontSize="18" fontWeight="900">
              26
            </text>
            <rect x="-52" y="42" width="104" height="30" rx="10" fill="#FAF7F2" stroke="#0F766E" strokeWidth="2" />
            <text y="62" textAnchor="middle" fill="#064E3B" fontSize="13.5" fontWeight="900">
              En Genç Prof.
            </text>
          </g>
          <text y="78" textAnchor="middle" fill="#064E3B" fontSize="22" fontWeight="900">
            Oktay Sinanoğlu
          </text>
          <rect x="-126" y="98" width="252" height="34" rx="11" fill="#0F766E" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15" fontWeight="800">
            Türkçenin Korunması
          </text>
          <text y="160" textAnchor="middle" fill="#334155" fontSize="14.5" fontWeight="700">
            Bilim ve Dil Mücadelesi
          </text>
        </g>

        {/* STAGE 2: Barış Manço */}
        <g transform="translate(640 235)" opacity={active === 2 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-182"
            width="360"
            height="378"
            rx="28"
            fill={active === 2 ? '#FEF3C7' : '#FAF7F2'}
            stroke="#B45309"
            strokeWidth={active === 2 ? 4 : 2.2}
          />
          {/* Musical notes + globe + proverb ribbons */}
          <g transform="translate(0 -52)">
            <circle r="66" fill="#D97706" fillOpacity="0.16" stroke="#B45309" strokeWidth="2.5" />
            {/* Stylized guitar / lute body + neck */}
            <g transform={`rotate(${wave(t, 1.8) * 5})`}>
              <ellipse cx="0" cy="14" rx="34" ry="26" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
              <circle cx="0" cy="14" r="10" fill="#FEF3C7" />
              <rect x="-6" y="-56" width="12" height="58" rx="4" fill="#78350F" />
            </g>
            {/* Floating musical notes */}
            <text x="-52" y="-26" fill="#B45309" fontSize="28" fontWeight="900" transform={`translate(0 ${wave(t, 2.4) * 6})`}>♪</text>
            <text x="44" y="-18" fill="#1D4ED8" fontSize="28" fontWeight="900" transform={`translate(0 ${wave(t, 2.4, 1.5) * 6})`}>♫</text>
          </g>
          <text y="78" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="900">
            Barış Manço
          </text>
          <rect x="-126" y="98" width="252" height="34" rx="11" fill="#B45309" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15" fontWeight="800">
            Atasözleri ve Deyimler
          </text>
          <text y="160" textAnchor="middle" fill="#334155" fontSize="14.5" fontWeight="700">
            Eserleriyle Kültür Elçisi
          </text>
        </g>

        {/* STAGE 3: Naim Süleymanoğlu */}
        <g transform="translate(1060 235)" opacity={active === 3 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-182"
            width="360"
            height="378"
            rx="28"
            fill={active === 3 ? '#DBEAFE' : '#FAF7F2'}
            stroke="#1D4ED8"
            strokeWidth={active === 3 ? 4 : 2.2}
          />
          {/* Barbell + Gold Medal + Sound waves */}
          <g transform="translate(0 -52)">
            {/* Sound waves symbolizing being the voice of Turks in Bulgaria */}
            <circle r={48 + wave(t, 2.6) * 6} fill="none" stroke="#1D4ED8" strokeOpacity="0.26" strokeWidth="3" />
            <circle r={66 + wave(t, 2.6, 1) * 6} fill="none" stroke="#1D4ED8" strokeOpacity="0.16" strokeWidth="2.5" />
            {/* Barbell */}
            <g transform={`translate(0 ${-Math.abs(wave(t, 1.5)) * 12})`}>
              <line x1="-68" y1="0" x2="68" y2="0" stroke="#1E3A8A" strokeWidth="7" strokeLinecap="round" />
              <rect x="-78" y="-28" width="16" height="56" rx="5" fill="#1E3A8A" />
              <rect x="-58" y="-20" width="12" height="40" rx="4" fill="#B45309" />
              <rect x="62" y="-28" width="16" height="56" rx="5" fill="#1E3A8A" />
              <rect x="46" y="-20" width="12" height="40" rx="4" fill="#B45309" />
            </g>
            {/* Gold medal */}
            <circle cx="0" cy="48" r="18" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            <text x="0" y="54" textAnchor="middle" fill="#451A03" fontSize="14" fontWeight="900">1</text>
          </g>
          <text y="78" textAnchor="middle" fill="#1E3A8A" fontSize="22" fontWeight="900">
            Naim Süleymanoğlu
          </text>
          <rect x="-126" y="98" width="252" height="34" rx="11" fill="#1D4ED8" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15" fontWeight="800">
            “Cep Herkülü” · Halter
          </text>
          <text y="160" textAnchor="middle" fill="#334155" fontSize="14.5" fontWeight="700">
            Bulgaristan Türklerinin Sesi
          </text>
        </g>
      </svg>
    </div>
  );
}

/** 3.2: Atatürk Kültür Merkezi (18 şahsiyet) & TÜRKSOY (Ressamlar Buluşması) */
function HeritageWorkshopScene({ frame }: { frame: VideoFrameContext; progress: number }) {
  const sid = frame.sentence?.id ?? '';
  const isTurksoy = sid === 'c3-her-2';
  const count18 = Math.max(
    1,
    Math.round(
      18 *
        (isTurksoy
          ? 1
          : phraseProgress(frame, '18 önemli', 0.25, 0.78)),
    ),
  );
  const t = frame.currentTimeSec;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #F3EDE0 0%, #E7DFD0 60%, #DDD2BE 100%)',
        padding: '2.2cqw 3.2cqw 1.8cqw',
      }}
    >
      <div className="relative z-10">
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#B45309]"
          style={{ fontSize: '0.95cqw' }}
        >
          Bölüm 03 · Ortak Miras Çalışmaları
        </div>
        <h3
          className="font-black text-[#1C1917] leading-tight"
          style={{ fontSize: '2.3cqw' }}
        >
          Atatürk Kültür Merkezi ve TÜRKSOY
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 500"
        className="relative z-10 w-full flex-1 min-h-0 mt-2"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Left Wing: Atatürk Kültür Merkezi Başkanlığı (18 Şahsiyet) */}
        <g transform="translate(330 248)" opacity={!isTurksoy ? 1 : 0.76}>
          <rect
            x="-265"
            y="-196"
            width="530"
            height="392"
            rx="30"
            fill={!isTurksoy ? '#FEF3C7' : '#FAF7F2'}
            stroke="#B45309"
            strokeWidth={!isTurksoy ? 4 : 2.2}
          />
          {/* Open manuscript + floating translation pages */}
          <g transform="translate(0 -52)">
            <path d="M -115 -40 Q -55 -68 0 -40 L 0 58 Q -55 34 -115 58 Z" fill="#FAF7F2" stroke="#78350F" strokeWidth="3" />
            <path d="M 115 -40 Q 55 -68 0 -40 L 0 58 Q 55 34 115 58 Z" fill="#FAF7F2" stroke="#78350F" strokeWidth="3" />
            {[-22, -4, 14].map((ly) => (
              <React.Fragment key={ly}>
                <line x1="-92" y1={ly} x2="-22" y2={ly} stroke="#B45309" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
                <line x1="22" y1={ly} x2="92" y2={ly} stroke="#0F766E" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
              </React.Fragment>
            ))}
            {/* Counter badge 18 */}
            <circle cx="0" cy="-68" r="36" fill="#B45309" stroke="#FAF7F2" strokeWidth="4" />
            <text x="0" y="-58" textAnchor="middle" fill="#FAF7F2" fontSize="28" fontWeight="900">
              {count18}
            </text>
          </g>
          <text y="66" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900">
            Atatürk Kültür Merkezi Başkanlığı
          </text>
          <rect x="-178" y="90" width="356" height="40" rx="12" fill="#B45309" />
          <text y="116" textAnchor="middle" fill="#FAF7F2" fontSize="16" fontWeight="800">
            18 Önemli Şahsiyetin Yaşam Öyküsü
          </text>
          <text y="162" textAnchor="middle" fill="#44403C" fontSize="15.5" fontWeight="700">
            Yabancı dillere çeviri ve tanıtım
          </text>
        </g>

        {/* Right Wing: TÜRKSOY (Ressamlar Buluşması) */}
        <g transform="translate(950 248)" opacity={isTurksoy ? 1 : 0.76}>
          <rect
            x="-265"
            y="-196"
            width="530"
            height="392"
            rx="30"
            fill={isTurksoy ? '#CCFBF1' : '#FAF7F2'}
            stroke="#0F766E"
            strokeWidth={isTurksoy ? 4 : 2.2}
          />
          {/* Painting Easel + Palette + Animated Brush */}
          <g transform="translate(0 -52)">
            {/* Easel legs */}
            <line x1="-65" y1="62" x2="0" y2="-82" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <line x1="65" y1="62" x2="0" y2="-82" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            {/* Canvas */}
            <rect x="-86" y="-68" width="172" height="108" rx="10" fill="#FAF7F2" stroke="#0F766E" strokeWidth="3.5" />
            {/* Geometric star painting on canvas */}
            <g transform="translate(0 -14)">
              <rect x="-26" y="-26" width="52" height="52" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2.5" />
              <rect x="-26" y="-26" width="52" height="52" fill="#D97706" fillOpacity="0.24" stroke="#B45309" strokeWidth="2.5" transform="rotate(45)" />
              <circle r="10" fill="#1D4ED8" />
            </g>
            {/* Artist palette */}
            <g transform={`translate(96 22) rotate(${wave(t, 1.5) * 6})`}>
              <ellipse rx="36" ry="24" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
              <circle cx="-14" cy="-6" r="6" fill="#B91C1C" />
              <circle cx="4" cy="-10" r="6" fill="#0F766E" />
              <circle cx="18" cy="2" r="6" fill="#1D4ED8" />
              <circle cx="-2" cy="10" r="5.5" fill="#D97706" />
            </g>
          </g>
          <text y="66" textAnchor="middle" fill="#064E3B" fontSize="22" fontWeight="900">
            TÜRKSOY
          </text>
          <rect x="-178" y="90" width="356" height="40" rx="12" fill="#0F766E" />
          <text y="116" textAnchor="middle" fill="#FAF7F2" fontSize="16" fontWeight="800">
            Uluslararası Türk Kültürü Teşkilatı
          </text>
          <text y="162" textAnchor="middle" fill="#44403C" fontSize="15.5" fontWeight="700">
            Ressamlar buluşması ve sanat etkinlikleri
          </text>
        </g>
      </svg>
    </div>
  );
}
