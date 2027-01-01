'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, lerp, pop, wave } from '../sceneUtils';
import { LabBackdrop } from './BrandFrames';

/** Antik Yunanca "electron" (kehribar) kökeni: sürtülen kehribarın hafif parçacıkları çekmesi. */
export function ElectronOriginScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-origin-1', 'c1-origin-2');
  const t = frame.currentTimeSec;
  const attract = pop(p, 0.25, 0.85);
  const rubShift = Math.sin(t * 2.6) * (1 - attract * 0.65) * 18;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="warm" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#B45309]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Tarihsel Köken · Elektrostatik Etkileşim
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Kehribardan “Electron”a: İlk Elektriksel Gözlem
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="woolGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Left: Amber crystal rubbed with wool */}
        <g transform="translate(360 270)">
          {/* Soft electrostatic halo */}
          <ellipse cx="0" cy="0" rx={145 + wave(t, 0.8) * 6} ry={108 + wave(t, 0.8) * 5} fill="#F59E0B" fillOpacity="0.14" />
          <ellipse cx="0" cy="0" rx="115" ry="82" fill="none" stroke="#B45309" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="8 8" />

          {/* Wool cloth waving on top */}
          <g transform={`translate(${rubShift} -98)`}>
            <path
              d="M -115 24 C -92 -28, -22 -42, 42 -26 C 86 -16, 118 8, 108 32 C 88 46, 38 30, -8 40 C -58 50, -104 42, -115 24 Z"
              fill="url(#woolGrad)"
              stroke="#475569"
              strokeWidth="2.8"
            />
            <path d="M -72 6 Q -18 -8 58 10" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <path d="M -52 24 Q 4 12 72 22" fill="none" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="-56" y="-58" width="112" height="28" rx="14" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
            <text y="-39" textAnchor="middle" fill="#1E293B" fontSize="13.5" fontWeight="800">Yün Kumaş</text>
          </g>

          {/* Faceted Amber Crystal */}
          <g transform="translate(0 18)">
            <polygon
              points="-118,-10 -56,-56 54,-48 118,-6 82,58 -24,68 -96,42"
              fill="url(#amberGrad)"
              stroke="#78350F"
              strokeWidth="3.5"
            />
            <polygon points="-56,-56 4,-10 -24,68 -96,42" fill="#FDE68A" fillOpacity="0.28" />
            <polygon points="54,-48 4,-10 82,58 118,-6" fill="#78350F" fillOpacity="0.2" />
            <line x1="-118" y1="-10" x2="4" y2="-10" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.7" />
            <line x1="4" y1="-10" x2="54" y2="-48" stroke="#FEF3C7" strokeWidth="2" strokeOpacity="0.7" />

            {/* Accumulated negative charges on amber surface */}
            {[
              [-66, 20],
              [-14, 44],
              [44, 34],
              [78, 4],
            ].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx} ${cy})`}>
                <circle r="13" fill="#1D4ED8" stroke="#F8FAFC" strokeWidth="2" />
                <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">−</text>
              </g>
            ))}

            <rect x="-92" y="186" width="184" height="36" rx="18" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
            <text y="209" textAnchor="middle" fill="#92400E" fontSize="16" fontWeight="900">Kehribar (Electron)</text>
          </g>

          {/* Rising light paper/straw specks pulled toward amber (stay above bottom badge) */}
          {[
            { x0: -110, y0: 174, x1: -62, y1: 102 },
            { x0: -32, y0: 178, x1: -14, y1: 108 },
            { x0: 44, y0: 176, x1: 38, y1: 104 },
            { x0: 112, y0: 170, x1: 80, y1: 98 },
          ].map((s, i) => {
            const k = pop(attract, i * 0.08, 0.72 + i * 0.07);
            const sx = lerp(s.x0, s.x1, k);
            const sy = lerp(s.y0, s.y1, k) + Math.sin(t * 2 + i) * 3;
            return (
              <g key={i} transform={`translate(${sx} ${sy})`}>
                <line x1={s.x0 - sx} y1={s.y0 - sy} x2="0" y2="8" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity={0.35 * k} />
                <rect x="-12" y="-7" width="24" height="14" rx="3" fill="#F8FAFC" stroke="#475569" strokeWidth="1.6" transform={`rotate(${i * 22 - 20})`} />
                <text x="0" y="3" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="900">+</text>
              </g>
            );
          })}
        </g>

        {/* Right: Etymology + Definition Cards (well-separated from amber diagram) */}
        <g transform="translate(720 110)">
          <rect x="0" y="0" width="490" height="148" rx="22" fill="#F8FAFC" stroke="#B45309" strokeWidth="2.8" />
          <rect x="24" y="24" width="142" height="30" rx="15" fill="#FEF3C7" />
          <text x="95" y="44" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="900">ANTİK YUNANCA</text>
          <text x="24" y="92" fill="#0F172A" fontSize="34" fontWeight="900">electron  →  Elektrik</text>
          <text x="24" y="124" fill="#334155" fontSize="17" fontWeight="600">
            Anlamı: Sürtüldüğünde hafif cisimleri çeken kehribar
          </text>

          <g transform="translate(0 182)">
            <rect x="0" y="0" width="490" height="156" rx="22" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2.8" />
            <rect x="24" y="24" width="180" height="30" rx="15" fill="#DBEAFE" />
            <text x="114" y="44" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="900">ELEKTRİKSEL KUVVET</text>
            <foreignObject x="24" y="66" width="442" height="78">
              <div style={{ color: '#0F172A', fontSize: '19px', lineHeight: 1.4, fontWeight: 700 }}>
                Yüklü cisimlerin birbirine uyguladığı itme veya çekme şeklindeki elektrostatik etkileşimlerdir.
              </div>
            </foreignObject>
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Günlük hayatta elektriksel kuvvetin 4 somut fiziksel örneği. */
export function DailyForcesScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-daily-1', 'c1-daily-2');
  const t = frame.currentTimeSec;
  const sparkOn = Math.sin(t * 7) > 0.35;

  const cards = [
    { x: 64, y: 20, title: 'Yün Kazak ve Saçlar', sub: 'Sürtünme ile yüklenme', color: '#B45309', idx: 0 },
    { x: 656, y: 20, title: 'Fotokopi Makinesi', sub: 'Toneri kâğıda yapıştırma', color: '#1D4ED8', idx: 1 },
    { x: 64, y: 280, title: 'Elektrostatik Boyama', sub: 'Araç yüzeyine homojen boya', color: '#0F766E', idx: 2 },
    { x: 656, y: 280, title: 'Şimşek Olayı', sub: 'Bulut-yer arası boşalım', color: '#DC2626', idx: 3 },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="default" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Günlük Hayat ve Teknoloji
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Elektriksel Kuvvet Nerelerde Görülür?
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        {cards.map((c) => {
          const op = 0.48 + 0.52 * pop(p, c.idx * 0.18, c.idx * 0.18 + 0.3);
          return (
            <g key={c.title} transform={`translate(${c.x} ${c.y})`} opacity={op}>
              <rect x="0" y="0" width="560" height="232" rx="22" fill="#F8FAFC" stroke={c.color} strokeWidth="2.8" />
              <rect x="0" y="0" width="560" height="8" rx="4" fill={c.color} />

              {/* Left illustration viewport */}
              <rect x="20" y="26" width="218" height="182" rx="16" fill="#E2E8F0" fillOpacity="0.6" />

              {/* 1. Wool sweater & lifted hair */}
              {c.idx === 0 && (
                <g transform="translate(129 118)">
                  <circle cx="0" cy="24" r="34" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
                  <path d="M -24 2 C -46 -32, -32 -66, -12 -52" fill="none" stroke="#451A03" strokeWidth="5" strokeLinecap="round" transform={`rotate(${wave(t, 0.7) * 5})`} />
                  <path d="M -6 -8 C -14 -48, 0 -76, 8 -58" fill="none" stroke="#451A03" strokeWidth="5" strokeLinecap="round" />
                  <path d="M 14 -6 C 34 -46, 48 -68, 30 -44" fill="none" stroke="#451A03" strokeWidth="5" strokeLinecap="round" transform={`rotate(${-wave(t, 0.7) * 5})`} />
                  <circle cx="-40" cy="-38" r="10" fill="#DC2626" />
                  <text x="-40" y="-34" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">+</text>
                  <circle cx="42" cy="-34" r="10" fill="#1D4ED8" />
                  <text x="42" y="-30" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">−</text>
                  <rect x="-56" y="54" width="112" height="22" rx="8" fill="#B45309" />
                </g>
              )}

              {/* 2. Photocopier drum + toner */}
              {c.idx === 1 && (
                <g transform="translate(129 116)">
                  <rect x="-82" y="28" width="164" height="32" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.2" />
                  <circle cx="0" cy="-16" r="38" fill="#64748B" stroke="#0F172A" strokeWidth="3" />
                  <circle cx="0" cy="-16" r="16" fill="#CBD5E1" />
                  {[0, 1, 2, 3, 4].map((i) => {
                    const k = (t * 0.8 + i * 0.2) % 1;
                    return (
                      <circle
                        key={i}
                        cx={-36 + i * 18}
                        cy={lerp(-4, 24, k)}
                        r="4.5"
                        fill="#0F172A"
                      />
                    );
                  })}
                  <circle cx="48" cy="-32" r="10" fill="#DC2626" />
                  <text x="48" y="-28" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">+</text>
                  <circle cx="-48" cy="44" r="10" fill="#1D4ED8" />
                  <text x="-48" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">−</text>
                </g>
              )}

              {/* 3. Electrostatic car painting */}
              {c.idx === 2 && (
                <g transform="translate(129 116)">
                  {/* Spray gun */}
                  <path d="M -86 -8 L -42 -8 L -34 -2 L -34 10 L -42 16 L -86 16 Z" fill="#334155" />
                  <rect x="-78" y="16" width="16" height="32" rx="4" fill="#0F766E" />
                  {/* Car door panel */}
                  <path d="M 38 -52 L 82 -52 L 82 54 L 22 54 L 22 -18 Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="3" />
                  <circle cx="62" cy="10" r="10" fill="#DC2626" />
                  <text x="62" y="14" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">+</text>
                  {/* Curved paint droplets */}
                  {[-24, -8, 8, 24].map((dy, i) => (
                    <path
                      key={i}
                      d={`M -30 4 C -4 ${dy * 1.4}, 10 ${dy * 0.9}, 28 ${dy}`}
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      strokeDashoffset={-t * 50}
                    />
                  ))}
                  <circle cx="-24" cy="4" r="8" fill="#1D4ED8" />
                  <text x="-24" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">−</text>
                </g>
              )}

              {/* 4. Lightning bolt */}
              {c.idx === 3 && (
                <g transform="translate(129 116)">
                  <path
                    d="M -68 -24 C -68 -52, -32 -64, -14 -48 C 2 -68, 42 -60, 48 -34 C 74 -34, 82 0, 56 6 L -54 6 C -80 6, -84 -20, -68 -24 Z"
                    fill="#475569"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                  />
                  <polygon
                    points="-6,6 -22,36 -2,36 -16,74 26,26 4,26 16,6"
                    fill={sparkOn ? '#FACC15' : '#F59E0B'}
                    stroke="#B45309"
                    strokeWidth="2"
                  />
                  <rect x="-82" y="68" width="164" height="10" rx="5" fill="#15803D" />
                  <text x="-44" y="-12" textAnchor="middle" fill="#93C5FD" fontSize="18" fontWeight="900">−</text>
                  <text x="18" y="-12" textAnchor="middle" fill="#93C5FD" fontSize="18" fontWeight="900">−</text>
                </g>
              )}

              {/* Right text area */}
              <foreignObject x="262" y="54" width="276" height="140">
                <div style={{ fontFamily: 'inherit' }}>
                  <div style={{ color: c.color, fontSize: '13px', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Örnek 0{c.idx + 1}
                  </div>
                  <div style={{ color: '#0F172A', fontSize: '26px', fontWeight: 900, lineHeight: 1.15, marginTop: '6px' }}>
                    {c.title}
                  </div>
                  <div style={{ color: '#334155', fontSize: '17px', fontWeight: 600, lineHeight: 1.35, marginTop: '10px' }}>
                    {c.sub}
                  </div>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Aynı cins yükler birbirini iter, zıt cins yükler birbirini çeker. */
export function AttractRepelScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c1-interact-1', 'c1-interact-2');
  const t = frame.currentTimeSec;
  const shift = 14 + Math.sin(t * 2.2) * 14 + pop(p, 0.15, 0.85) * 20;

  const rows = [
    { y: 105, c1: '#DC2626', s1: '+', c2: '#DC2626', s2: '+', label: 'Aynı Cins (+ / +)', action: 'BİRBİRİNİ İTER', repel: true, accent: '#DC2626' },
    { y: 270, c1: '#1D4ED8', s1: '−', c2: '#1D4ED8', s2: '−', label: 'Aynı Cins (− / −)', action: 'BİRBİRİNİ İTER', repel: true, accent: '#1D4ED8' },
    { y: 435, c1: '#DC2626', s1: '+', c2: '#1D4ED8', s2: '−', label: 'Zıt Cins (+ / −)', action: 'BİRBİRİNİ ÇEKER', repel: false, accent: '#0F766E' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="field" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Temel Etkileşim Kuralı
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Aynı Yükler İter, Zıt Yükler Çeker
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="arArrowRed" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
          <marker id="arArrowBlue" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
          <marker id="arArrowTeal" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F766E" />
          </marker>
        </defs>

        {rows.map((r) => {
          const offset = r.repel ? 132 + shift * 0.75 : 152 - shift * 0.85;
          const marker = r.repel ? (r.c1 === '#DC2626' ? 'url(#arArrowRed)' : 'url(#arArrowBlue)') : 'url(#arArrowTeal)';
          return (
            <g key={r.label} transform={`translate(640 ${r.y})`}>
              <rect x="-560" y="-66" width="1120" height="132" rx="22" fill="#F8FAFC" stroke={r.accent} strokeOpacity="0.45" strokeWidth="2.4" />

              {/* Left label pill */}
              <g transform="translate(-410 0)">
                <text y="6" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
                  {r.label}
                </text>
              </g>

              {/* Center interaction axis */}
              <line x1="-220" y1="0" x2="220" y2="0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="8 8" />

              {/* Left charge + force arrow */}
              <g transform={`translate(${-offset} 0)`}>
                <line
                  x1={r.repel ? -42 : 42}
                  y1="0"
                  x2={r.repel ? -98 : 88}
                  y2="0"
                  stroke={r.accent}
                  strokeWidth="5.5"
                  markerEnd={marker}
                />
                <circle r="36" fill={r.c1} stroke="#0F172A" strokeOpacity="0.25" strokeWidth="3" />
                <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">{r.s1}</text>
              </g>

              {/* Right charge + force arrow */}
              <g transform={`translate(${offset} 0)`}>
                <line
                  x1={r.repel ? 42 : -42}
                  y1="0"
                  x2={r.repel ? 98 : -88}
                  y2="0"
                  stroke={r.accent}
                  strokeWidth="5.5"
                  markerEnd={marker}
                />
                <circle r="36" fill={r.c2} stroke="#0F172A" strokeOpacity="0.25" strokeWidth="3" />
                <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">{r.s2}</text>
              </g>

              {/* Right result badge */}
              <g transform="translate(410 0)">
                <rect x="-118" y="-26" width="236" height="52" rx="26" fill={r.accent} />
                <text y="7" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900" letterSpacing="0.8">
                  {r.action}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
