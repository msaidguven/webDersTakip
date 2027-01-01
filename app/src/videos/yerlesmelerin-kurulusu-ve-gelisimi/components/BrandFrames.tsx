'use client';

import React, { useMemo } from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_DETAILS, VIDEO_META } from '../data';
import { buildTurkeyMapPaths, buildWorldMapPaths } from '../geoUtils';
import { easeOutCubic, segProgress } from '../sceneUtils';

export function IntroScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const titleIn = easeOutCubic(segProgress(progress, 0.0, 0.35));
  const roadIn = easeOutCubic(segProgress(progress, 0.15, 0.55));
  const world = useMemo(() => buildWorldMapPaths(1280, 720, 20), []);

  const chapters = [1, 2, 3, 4].map((id) => CHAPTER_DETAILS[id]);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'linear-gradient(135deg, #DCE6DF 0%, #CFDCD3 48%, #C4D4CA 100%)',
        padding: '4.2cqw 5cqw',
      }}
    >
      {/* Subtle real world map silhouette behind */}
      <svg
        viewBox="0 0 1280 720"
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity="0.14">
          <path d={world.landD} fill="#0F2620" stroke="#0F2620" strokeWidth="0.6" />
        </g>
        {/* Topographic contour arcs */}
        <g fill="none" stroke="#0F2620" strokeOpacity="0.09" strokeWidth="1.8">
          <path d="M -20 560 C 260 470, 520 620, 840 500 C 1030 430, 1180 480, 1300 420" />
          <path d="M -20 610 C 260 520, 520 670, 840 550 C 1030 480, 1180 530, 1300 470" />
          <path d="M -20 660 C 260 570, 520 710, 840 600 C 1030 530, 1180 580, 1300 520" />
        </g>
        {/* Subtle pulsing latitude line */}
        <line
          x1="0"
          y1="360"
          x2="1280"
          y2="360"
          stroke="#B45309"
          strokeOpacity="0.22"
          strokeWidth="1.4"
          strokeDasharray="10 10"
          strokeDashoffset={-t * 14}
        />
      </svg>

      {/* Top badge row */}
      <div className="relative z-10 flex items-center justify-between">
        <div
          className="inline-flex items-center rounded-full border border-[#0F2620]/20 bg-[#EDF2EE]/90 font-extrabold uppercase text-[#0F2620]"
          style={{
            padding: '0.5cqw 1.3cqw',
            fontSize: '1.1cqw',
            letterSpacing: '0.14em',
          }}
        >
          {VIDEO_META.grade} · {VIDEO_META.lesson}
        </div>
        <div
          className="inline-flex items-center rounded-full border border-[#B45309]/30 bg-[#F4EFE4]/90 font-bold text-[#92400E]"
          style={{ padding: '0.45cqw 1.15cqw', fontSize: '1.05cqw' }}
        >
          {VIDEO_META.unit}
        </div>
      </div>

      {/* Main title + evolution silhouette */}
      <div
        className="relative z-10"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 1fr',
          alignItems: 'center',
          gap: '2.5cqw',
        }}
      >
        <div
          style={{
            opacity: 0.72 + titleIn * 0.28,
            transform: `translateY(${(1 - titleIn) * 14}px)`,
          }}
        >
          <div
            className="font-extrabold uppercase text-[#B45309]"
            style={{ fontSize: '1.15cqw', letterSpacing: '0.18em', marginBottom: '0.8cqw' }}
          >
            Mağaradan Metropole Yolculuk
          </div>
          <h1
            className="font-black text-[#0F2620] tracking-tight"
            style={{ fontSize: '4.1cqw', lineHeight: 1.07 }}
          >
            Yerleşmelerin Kuruluşu ve Gelişimi
          </h1>
          <p
            className="text-[#1F3A32] font-medium"
            style={{ fontSize: '1.45cqw', marginTop: '1.3cqw', lineHeight: 1.45, maxWidth: '46cqw' }}
          >
            İnsanların barınak seçiminden ilk köylere, dünya haritasındaki doğal sınırlardan Anadolu’nun tarihî odaklarına uzanan coğrafi hikâye.
          </p>
        </div>

        {/* Right: Layered settlement evolution vignette */}
        <div>
          <svg viewBox="0 0 460 280" className="w-full h-auto" aria-label="Yerleşme evrimi illüstrasyonu">
            <defs>
              <linearGradient id="introSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EBF0EC" />
                <stop offset="100%" stopColor="#CFDCD3" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="444" height="264" rx="22" fill="url(#introSky)" stroke="#0F2620" strokeOpacity="0.18" strokeWidth="2" />
            {/* Sun */}
            <circle cx="378" cy="68" r="28" fill="#F59E0B" fillOpacity="0.72" />
            <circle cx="378" cy="68" r="18" fill="#FDE68A" />
            {/* Distant hills */}
            <path d="M 8 200 Q 110 130, 215 185 T 452 168 L 452 272 L 8 272 Z" fill="#9BB5A4" />
            <path d="M 8 220 Q 140 165, 290 212 T 452 198 L 452 272 L 8 272 Z" fill="#779984" />
            {/* Ground */}
            <rect x="8" y="222" width="444" height="50" rx="0" fill="#0F2620" fillOpacity="0.12" />

            {/* 1. Cave left */}
            <g transform="translate(26 146)">
              <path d="M 0 76 L 14 14 Q 44 -6, 74 16 L 94 76 Z" fill="#78716C" stroke="#44403C" strokeWidth="2" />
              <path d="M 28 76 Q 28 38, 48 38 Q 68 38, 68 76 Z" fill="#1C1917" />
              <circle cx="48" cy="67" r="6" fill="#F59E0B" opacity={0.75 + 0.25 * Math.sin(t * 5)} />
            </g>

            {/* 2. Mudbrick / Village center */}
            <g transform="translate(152 166)">
              <rect x="0" y="18" width="54" height="38" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2" />
              <polygon points="-6,18 27,-4 60,18" fill="#92400E" />
              <rect x="20" y="34" width="14" height="22" fill="#451A03" />
              <rect x="64" y="24" width="46" height="32" rx="3" fill="#E7C8A0" stroke="#78350F" strokeWidth="2" />
              <rect x="74" y="32" width="10" height="10" fill="#78350F" />
              <rect x="92" y="32" width="10" height="10" fill="#78350F" />
            </g>

            {/* 3. Metropolis right */}
            <g transform="translate(298 112)">
              <rect x="0" y="42" width="32" height="68" rx="2" fill="#334155" />
              <rect x="36" y="10" width="36" height="100" rx="2" fill="#1E293B" />
              <rect x="76" y="28" width="34" height="82" rx="2" fill="#475569" />
              <rect x="114" y="52" width="26" height="58" rx="2" fill="#0F2620" />
              {[0, 1, 2, 3].map((row) => (
                <g key={row}>
                  <rect x="44" y={22 + row * 18} width="6" height="8" fill="#FDE68A" fillOpacity="0.78" />
                  <rect x="58" y={22 + row * 18} width="6" height="8" fill="#E0F2FE" fillOpacity="0.72" />
                </g>
              ))}
            </g>

            {/* Connecting arrow arc */}
            <path
              d="M 74 134 Q 210 68, 344 102"
              fill="none"
              stroke="#B45309"
              strokeWidth="2.6"
              strokeDasharray="7 6"
              strokeDashoffset={-t * 28}
            />
            <polygon points="348,103 336,95 339,107" fill="#B45309" />
            <rect x="128" y="64" width="144" height="26" rx="13" fill="#F4EFE4" stroke="#B45309" strokeWidth="1.5" />
            <text x="200" y="81" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="800">Tarihsel Dönüşüm</text>

            {/* Base labels */}
            <rect x="28" y="233" width="90" height="24" rx="12" fill="#EDF2EE" stroke="#44403C" strokeWidth="1.2" />
            <text x="73" y="249" textAnchor="middle" fill="#1C1917" fontSize="11.5" fontWeight="800">Mağara</text>
            <rect x="164" y="233" width="90" height="24" rx="12" fill="#EDF2EE" stroke="#92400E" strokeWidth="1.2" />
            <text x="209" y="249" textAnchor="middle" fill="#78350F" fontSize="11.5" fontWeight="800">İlk Köy</text>
            <rect x="320" y="233" width="102" height="24" rx="12" fill="#EDF2EE" stroke="#1E293B" strokeWidth="1.2" />
            <text x="371" y="249" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Metropol</text>
          </svg>
        </div>
      </div>

      {/* Bottom 4-chapter roadmap */}
      <div
        className="relative z-10"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.3cqw',
          opacity: 0.72 + roadIn * 0.28,
          transform: `translateY(${(1 - roadIn) * 10}px)`,
        }}
      >
        {chapters.map((ch) => (
          <div
            key={ch.id}
            className="rounded-xl border border-[#0F2620]/15 bg-[#EDF2EE]/88"
            style={{ padding: '1.0cqw 1.25cqw' }}
          >
            <div
              className="font-extrabold uppercase"
              style={{ color: ch.accent, fontSize: '0.92cqw', letterSpacing: '0.12em' }}
            >
              {ch.label}
            </div>
            <div
              className="font-extrabold text-[#0F2620]"
              style={{ fontSize: '1.15cqw', marginTop: '0.35cqw', lineHeight: 1.25 }}
            >
              {ch.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChapterBumper({ chapterId, progress }: { chapterId: number; progress: number }) {
  const meta = CHAPTER_DETAILS[chapterId] ?? CHAPTER_DETAILS[1];
  const enter = easeOutCubic(segProgress(progress, 0.0, 0.4));

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #E8E2D5 0%, #D9E2DB 55%, #C9D8CE 100%)',
        padding: '4cqw',
      }}
    >
      <svg
        viewBox="0 0 1280 720"
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#0F2620" strokeOpacity="0.09" strokeWidth="2">
          <circle cx="640" cy="360" r="240" strokeDasharray="8 10" />
          <circle cx="640" cy="360" r="340" />
          <line x1="120" y1="360" x2="1160" y2="360" strokeDasharray="5 9" />
        </g>
      </svg>

      <div
        className="relative z-10 text-center max-w-[78cqw]"
        style={{
          opacity: 0.72 + enter * 0.28,
          transform: `translateY(${(1 - enter) * 16}px)`,
        }}
      >
        <div
          className="inline-flex items-center rounded-full font-extrabold uppercase text-[#F8FAFC]"
          style={{
            backgroundColor: meta.accent,
            padding: '0.55cqw 1.6cqw',
            fontSize: '1.15cqw',
            letterSpacing: '0.18em',
          }}
        >
          {meta.label}
        </div>
        <h2
          className="font-black text-[#0F2620] tracking-tight"
          style={{ fontSize: '4.1cqw', lineHeight: 1.12, marginTop: '1.6cqw' }}
        >
          {meta.title}
        </h2>
        <div
          className="mx-auto rounded-full"
          style={{
            width: '10cqw',
            height: '0.35cqw',
            backgroundColor: meta.accent,
            marginTop: '1.6cqw',
          }}
        />
        <p
          className="font-semibold text-[#1F3A32]"
          style={{ fontSize: '1.75cqw', marginTop: '1.5cqw', lineHeight: 1.4 }}
        >
          {meta.subtitle}
        </p>
      </div>
    </div>
  );
}

export function OutroScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const enter = easeOutCubic(segProgress(progress, 0.0, 0.4));
  const turkey = useMemo(() => buildTurkeyMapPaths(1280, 720, 90), []);

  const nodes = [
    { label: 'Mağara', sub: 'Paleolitik', color: '#78716C' },
    { label: 'İlk Köy', sub: 'Neolitik', color: '#047857' },
    { label: 'Höyük & Şehir', sub: 'Maden / Ticaret', color: '#B45309' },
    { label: 'Metropol', sub: 'Sanayi / Hizmet', color: '#0369A1' },
  ];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #DCE6DF 0%, #CFDCD3 52%, #E5DFD3 100%)',
        padding: '4cqw 5cqw',
      }}
    >
      <svg
        viewBox="0 0 1280 720"
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g opacity="0.11">
          {turkey.provinces.map((p) => (
            <path key={p.name} d={p.d} fill="#0F2620" stroke="#DFE7E1" strokeWidth="0.6" />
          ))}
        </g>
        <path
          d="M 160 440 Q 640 280, 1120 440"
          fill="none"
          stroke="#B45309"
          strokeOpacity="0.3"
          strokeWidth="2.5"
          strokeDasharray="10 8"
          strokeDashoffset={-t * 24}
        />
      </svg>

      <div
        className="relative z-10 text-center w-full"
        style={{
          opacity: 0.75 + enter * 0.25,
          transform: `translateY(${(1 - enter) * 12}px)`,
        }}
      >
        <div
          className="inline-flex items-center rounded-full border border-[#0F2620]/20 bg-[#EDF2EE]/90 font-extrabold uppercase text-[#047857]"
          style={{ padding: '0.45cqw 1.35cqw', fontSize: '1.08cqw', letterSpacing: '0.16em' }}
        >
          Büyük Resim · {VIDEO_META.grade} Coğrafya
        </div>

        <h2
          className="font-black text-[#0F2620]"
          style={{ fontSize: '3.6cqw', lineHeight: 1.15, marginTop: '1.2cqw' }}
        >
          Doğa İmkân Sunar, İnsan Yerleşmeyi Büyütür
        </h2>

        <div
          className="mx-auto"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            maxWidth: '82cqw',
            gap: '1.5cqw',
            marginTop: '3.2cqw',
          }}
        >
          {nodes.map((node, idx) => (
            <div
              key={node.label}
              className="rounded-2xl border border-[#0F2620]/15 bg-[#EDF2EE]/92 shadow-sm text-center"
              style={{ padding: '1.6cqw 1.2cqw' }}
            >
              <div
                className="mx-auto rounded-full flex items-center justify-center font-black text-[#F8FAFC]"
                style={{
                  width: '3.2cqw',
                  height: '3.2cqw',
                  backgroundColor: node.color,
                  fontSize: '1.3cqw',
                }}
              >
                {idx + 1}
              </div>
              <div className="font-black text-[#0F2620]" style={{ fontSize: '1.55cqw', marginTop: '0.9cqw' }}>
                {node.label}
              </div>
              <div className="font-bold" style={{ color: node.color, fontSize: '1.05cqw', marginTop: '0.25cqw' }}>
                {node.sub}
              </div>
            </div>
          ))}
        </div>

        <div
          className="inline-flex items-center rounded-full border border-[#0F2620]/20 bg-[#0F2620] text-[#EDF2EE] font-extrabold"
          style={{
            marginTop: '3.2cqw',
            padding: '0.75cqw 2.0cqw',
            fontSize: '1.25cqw',
            letterSpacing: '0.04em',
          }}
        >
          DersTakip · {VIDEO_META.title}
        </div>
      </div>
    </div>
  );
}
