'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, lerp, pop, wave } from '../sceneUtils';
import { LabBackdrop } from './BrandFrames';

/** Elektriksel alan kavramı ve hayalî pozitif test yükü (+q₀): E = F / q₀. */
export function TestChargeFieldScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-test-1', 'c3-test-2');
  const t = frame.currentTimeSec;
  const orbitAngle = -0.35 + Math.sin(t * 0.7) * 0.28;
  const r = 182;
  const qx = Math.cos(orbitAngle) * r;
  const qy = Math.sin(orbitAngle) * r;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="field" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Vektörel Nicelik · Test Yükü Yaklaşımı
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Elektriksel Alan ve Hayalî Test Yükü: E = F / q₀
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="c3SourceGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#0F766E" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
          </radialGradient>
          <marker id="c3ArrowTeal" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F766E" />
          </marker>
          <marker id="c3ArrowBlue" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Left: Source charge + field rings + moving +q0 test charge (keeps >=48px margin from right card) */}
        <g transform="translate(345 268)">
          <circle r="215" fill="url(#c3SourceGlow)" />
          {[85, 134, 182].map((rr, i) => (
            <circle
              key={rr}
              r={rr + wave(t, 0.45, i * 0.7) * 4}
              fill="none"
              stroke="#0F766E"
              strokeOpacity={0.38 - i * 0.08}
              strokeWidth="2"
              strokeDasharray="8 8"
            />
          ))}

          {/* Source charge +Q */}
          <circle r="48" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
          <circle cx="-14" cy="-14" r="14" fill="#FCA5A5" fillOpacity="0.45" />
          <text y="12" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">+Q</text>

          {/* Radial line to test charge */}
          <line x1="0" y1="0" x2={qx} y2={qy} stroke="#475569" strokeWidth="2.5" strokeDasharray="6 6" />

          {/* Test charge +q0 */}
          <g transform={`translate(${qx} ${qy})`}>
            {/* Force arrow F pointing radially outward */}
            <line
              x1={Math.cos(orbitAngle) * 26}
              y1={Math.sin(orbitAngle) * 26}
              x2={Math.cos(orbitAngle) * 86}
              y2={Math.sin(orbitAngle) * 86}
              stroke="#1D4ED8"
              strokeWidth="6"
              markerEnd="url(#c3ArrowBlue)"
            />
            <circle r="26" fill="#0F766E" stroke="#F8FAFC" strokeWidth="3" />
            <text y="7" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">+q₀</text>
            <rect
              x={Math.cos(orbitAngle) * 60 - 20}
              y={Math.sin(orbitAngle) * 60 - 44}
              width="40"
              height="26"
              rx="10"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="2"
            />
            <text
              x={Math.cos(orbitAngle) * 60}
              y={Math.sin(orbitAngle) * 60 - 26}
              textAnchor="middle"
              fill="#1E3A8A"
              fontSize="15.5"
              fontWeight="900"
            >
              F
            </text>
          </g>

          <rect x="-134" y="198" width="268" height="36" rx="18" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2" />
          <text y="221" textAnchor="middle" fill="#115E59" fontSize="15" fontWeight="900">
            Test yükü (+q₀) etkiyi algılar
          </text>
        </g>

        {/* Right: Formula & conceptual cards */}
        <g transform="translate(720 82)">
          <rect x="0" y="0" width="490" height="175" rx="24" fill="#0F172A" />
          <text x="245" y="42" textAnchor="middle" fill="#5EEAD4" fontSize="14" fontWeight="900" letterSpacing="2">
            BİRİM YÜK BAŞINA KUVVET
          </text>
          <text x="245" y="112" textAnchor="middle" fill="#F8FAFC" fontSize="62" fontWeight="900">
            E = F / q₀
          </text>
          <text x="245" y="150" textAnchor="middle" fill="#CBD5E1" fontSize="16.5" fontWeight="600">
            Vektörel nicelik · Birim: N / C
          </text>

          <g transform="translate(0 206)" opacity={0.5 + 0.5 * pop(p, 0.25, 0.85)}>
            <rect x="0" y="0" width="490" height="168" rx="22" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.6" />
            {[
              { y: 42, color: '#DC2626', text: 'Yük çevresindeki etki bölgesidir.' },
              { y: 92, color: '#0F766E', text: 'Ölçüm için hayalî pozitif +q₀ konur.' },
              { y: 142, color: '#1D4ED8', text: 'E vektörü, F kuvveti ile aynı yönlüdür.' },
            ].map((row) => (
              <g key={row.text} transform={`translate(30 ${row.y})`}>
                <circle cx="0" cy="-6" r="8" fill={row.color} />
                <text x="22" y="0" fill="#0F172A" fontSize="19.5" fontWeight="800">{row.text}</text>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

/** Noktasal yükün elektriksel alanı: E = k · q / d² ve uzaklıkla zayıflama. */
export function PointChargeFieldScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c3-point-1', 'c3-point-2');
  const t = frame.currentTimeSec;
  const activeIdx = Math.floor((t * 0.55) % 3);

  const probes = [
    { x: 250, label: 'd', eq: 'E', len: 132, color: '#DC2626' },
    { x: 470, label: '2d', eq: 'E / 4', len: 68, color: '#0F766E' },
    { x: 690, label: '3d', eq: 'E / 9', len: 38, color: '#1D4ED8' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="default" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#1D4ED8]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Noktasal Yük Alanı
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Uzaklaştıkça Alan Karesiyle Zayıflar: E = k · q / d²
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="c3pRed" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
            <path d="M 0 1 L 7 4.5 L 0 8 z" fill="#DC2626" />
          </marker>
          <marker id="c3pTeal" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
            <path d="M 0 1 L 7 4.5 L 0 8 z" fill="#0F766E" />
          </marker>
          <marker id="c3pBlue" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
            <path d="M 0 1 L 7 4.5 L 0 8 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Main stage */}
        <g transform="translate(64 46)">
          <rect x="0" y="0" width="1152" height="318" rx="24" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.4" />

          {/* Ruler line */}
          <line x1="90" y1="215" x2="1070" y2="215" stroke="#64748B" strokeWidth="3" strokeDasharray="8 6" />

          {/* Source charge +q at left */}
          <g transform="translate(115 215)">
            <circle r="44" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
            <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">+q</text>
          </g>

          {/* Probe points d, 2d, 3d */}
          {probes.map((pr, idx) => {
            const highlighted = idx === activeIdx;
            const px = pr.x + 120;
            const marker =
              idx === 0 ? 'url(#c3pRed)' : idx === 1 ? 'url(#c3pTeal)' : 'url(#c3pBlue)';
            const grow = lerp(0.75, 1, pop(p, idx * 0.16, idx * 0.16 + 0.4));
            return (
              <g key={pr.label} transform={`translate(${px} 215)`}>
                {/* Vertical field vector showing magnitude */}
                <line
                  x1="0"
                  y1="-14"
                  x2="0"
                  y2={-14 - pr.len * grow}
                  stroke={pr.color}
                  strokeWidth={highlighted ? 8 : 6}
                  markerEnd={marker}
                />
                {/* Value pill above arrow */}
                <rect
                  x="-42"
                  y={-56 - pr.len * grow}
                  width="84"
                  height="32"
                  rx="16"
                  fill={highlighted ? pr.color : '#FFFFFF'}
                  stroke={pr.color}
                  strokeWidth="2.4"
                />
                <text
                  y={-35 - pr.len * grow}
                  textAnchor="middle"
                  fill={highlighted ? '#FFFFFF' : pr.color}
                  fontSize="16"
                  fontWeight="900"
                >
                  {pr.eq}
                </text>

                {/* Probe dot */}
                <circle r={highlighted ? 12 : 9} fill={pr.color} stroke="#FFFFFF" strokeWidth="2.5" />

                {/* Distance label */}
                <text y="42" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">
                  {pr.label}
                </text>
              </g>
            );
          })}

          {/* Formula card in top-right of stage */}
          <g transform="translate(868 28)">
            <rect x="0" y="0" width="256" height="92" rx="18" fill="#0F172A" />
            <text x="128" y="34" textAnchor="middle" fill="#93C5FD" fontSize="12.5" fontWeight="900" letterSpacing="1.6">
              MATEMATİKSEL MODEL
            </text>
            <text x="128" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="29" fontWeight="900">
              E = k · q / d²
            </text>
          </g>
        </g>

        {/* Bottom 3 comparison pills */}
        <g transform="translate(64 398)">
          {[
            { x: 0, text: 'd uzaklığında → Alan şiddeti E', color: '#DC2626' },
            { x: 392, text: '2d uzaklığında → Alan şiddeti E/4', color: '#0F766E' },
            { x: 784, text: '3d uzaklığında → Alan şiddeti E/9', color: '#1D4ED8' },
          ].map((b) => (
            <g key={b.text} transform={`translate(${b.x} 0)`}>
              <rect x="0" y="0" width="368" height="72" rx="18" fill="#F8FAFC" stroke={b.color} strokeWidth="2.6" />
              <text x="184" y="43" textAnchor="middle" fill="#0F172A" fontSize="17.5" fontWeight="900">
                {b.text}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/** Pozitif dışarı, negatif içeri alan çizgileri ve dipol yapısı. */
export function DipoleFieldLinesScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden p-4 sm:p-6">
      <LabBackdrop variant="field" />
      <div className="relative z-10" style={{ maxWidth: '68cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.16em] text-[#0F766E]"
          style={{ fontSize: 'clamp(7px, 0.9cqw, 12px)' }}
        >
          Alan Çizgileri ve Yönleri
        </div>
        <h3
          className="font-extrabold text-[#0F172A] leading-tight"
          style={{ fontSize: 'clamp(10px, 2.25cqw, 30px)', marginTop: '0.2cqw' }}
        >
          Pozitiften Dışarı, Negatife İçeri Doğru
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 540"
        className="relative z-10 w-full h-auto flex-1 min-h-0"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <marker id="dipRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 1 L 7 4 L 0 7 z" fill="#DC2626" />
          </marker>
          <marker id="dipBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 1 L 7 4 L 0 7 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Panel 1: Isolated + charge */}
        <g transform="translate(215 245)">
          <rect x="-155" y="-175" width="310" height="350" rx="24" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2.6" />
          {angles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={Math.cos(rad) * 42}
                y1={Math.sin(rad) * 42}
                x2={Math.cos(rad) * 108}
                y2={Math.sin(rad) * 108}
                stroke="#DC2626"
                strokeWidth="3.5"
                markerEnd="url(#dipRed)"
              />
            );
          })}
          <circle r="34" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">+</text>
          <text y="148" textAnchor="middle" fill="#991B1B" fontSize="18" fontWeight="900">
            Dışarı Doğru
          </text>
        </g>

        {/* Panel 2: Isolated - charge */}
        <g transform="translate(555 245)">
          <rect x="-155" y="-175" width="310" height="350" rx="24" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2.6" />
          {angles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={Math.cos(rad) * 112}
                y1={Math.sin(rad) * 112}
                x2={Math.cos(rad) * 48}
                y2={Math.sin(rad) * 48}
                stroke="#1D4ED8"
                strokeWidth="3.5"
                markerEnd="url(#dipBlue)"
              />
            );
          })}
          <circle r="34" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
          <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="900">−</text>
          <text y="148" textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="900">
            İçeri Doğru
          </text>
        </g>

        {/* Panel 3: Dipole + and - connected (keep arcs well above bottom label) */}
        <g transform="translate(970 245)">
          <rect x="-235" y="-175" width="470" height="350" rx="24" fill="#F8FAFC" stroke="#0F766E" strokeWidth="2.8" />

          <g transform="translate(0 -16)">
            {[-96, -60, -28, 0, 28, 60, 96].map((arc, idx) => (
              <path
                key={arc}
                d={
                  arc === 0
                    ? 'M -105 0 L 105 0'
                    : `M -102 ${arc > 0 ? 12 : -12} C -40 ${arc * 1.35}, 40 ${arc * 1.35}, 102 ${arc > 0 ? 12 : -12}`
                }
                fill="none"
                stroke="#0F766E"
                strokeWidth={Math.abs(arc) < 40 ? 3.5 : 2.5}
                strokeDasharray="10 8"
                strokeDashoffset={-t * (36 + idx * 3)}
              />
            ))}

            <g transform="translate(-112 0)">
              <circle r="36" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
              <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">+</text>
            </g>
            <g transform="translate(112 0)">
              <circle r="36" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
              <text y="11" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontWeight="900">−</text>
            </g>
          </g>

          <text y="148" textAnchor="middle" fill="#115E59" fontSize="18" fontWeight="900">
            Elektriksel Dipol: +’dan −’ye
          </text>
        </g>

        {/* Bottom concise summary strip */}
        <g transform="translate(60 448)">
          <rect x="0" y="0" width="1145" height="58" rx="16" fill="#0F172A" />
          <text x="572" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="19" fontWeight="800">
            Alan çizgileri pozitif yükten çıkar, negatif yükte son bulur ve birbirini kesmez.
          </text>
        </g>
      </svg>
    </div>
  );
}
