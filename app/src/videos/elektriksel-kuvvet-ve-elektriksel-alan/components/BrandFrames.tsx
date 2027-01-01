'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTERS, CHAPTER_SUBTITLES, VIDEO_META } from '../data';
import { pop, wave } from '../sceneUtils';

/**
 * Sınıf dostu mat çelik-laboratuvar grisi zemin + düşük opaklıklı (0.07-0.11)
 * fizik/elektrostatik vektör arka planı (milimetrik ızgara, eşpotansiyel yaylar, açı işaretleri).
 */
export function LabBackdrop({ variant = 'default' }: { variant?: 'default' | 'warm' | 'field' }) {
  const bg =
    variant === 'warm'
      ? 'radial-gradient(ellipse at 18% 22%, #ECE8DF 0%, #DCE3EC 52%, #CBD5E1 100%)'
      : variant === 'field'
        ? 'radial-gradient(ellipse at 78% 18%, #E1ECF0 0%, #D9E2EC 54%, #CBD5E1 100%)'
        : 'radial-gradient(ellipse at 25% 15%, #E8EEF5 0%, #DCE3EC 52%, #CBD5E1 100%)';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: bg }}>
      <svg
        viewBox="0 0 1280 720"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="labMinorGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0F172A" strokeWidth="0.6" strokeOpacity="0.065" />
          </pattern>
          <pattern id="labMajorGrid" width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" fill="url(#labMinorGrid)" />
            <path d="M 160 0 L 0 0 0 160" fill="none" stroke="#0F172A" strokeWidth="1" strokeOpacity="0.09" />
          </pattern>
        </defs>
        <rect width="1280" height="720" fill="url(#labMajorGrid)" />

        {/* Subtle equipotential dipole rings */}
        <g fill="none" stroke="#0F766E" strokeOpacity="0.08" strokeWidth="1.4">
          <circle cx="190" cy="540" r="140" />
          <circle cx="190" cy="540" r="220" strokeDasharray="8 10" />
          <circle cx="1100" cy="170" r="130" />
          <circle cx="1100" cy="170" r="215" strokeDasharray="8 10" />
        </g>

        {/* Faint sweeping field line arcs */}
        <g fill="none" stroke="#1D4ED8" strokeOpacity="0.065" strokeWidth="1.5">
          <path d="M 80 650 C 320 460, 740 520, 1220 260" />
          <path d="M 160 710 C 420 530, 820 580, 1260 360" />
          <path d="M -20 220 C 260 40, 620 120, 980 -10" />
        </g>

        {/* Delicate protractor / axis crosshair */}
        <g stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1.2">
          <line x1="640" y1="0" x2="640" y2="18" />
          <line x1="640" y1="702" x2="640" y2="720" />
          <line x1="0" y1="360" x2="18" y2="360" />
          <line x1="1262" y1="360" x2="1280" y2="360" />
        </g>
      </svg>
    </div>
  );
}

export function IntroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const p = frame.sentence?.id === 'intro-1' ? frame.sentenceProgress * 0.5 : 0.5 + frame.sentenceProgress * 0.5;
  const roadReveal = pop(p, 0.2, 0.85);
  const pulse = wave(t, 0.65);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <LabBackdrop variant="field" />

      <svg
        viewBox="0 0 1280 720"
        className="relative z-10 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="introPosGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="introNegGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </radialGradient>
          <marker id="introArrowTeal" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F766E" />
          </marker>
        </defs>

        {/* Right hero: Interactive Dipole Field Lines */}
        <g transform="translate(915 305)">
          {/* Field lines arching from +q to -q */}
          {[-145, -88, -36, 0, 36, 88, 145].map((arc, idx) => {
            const pathD =
              arc === 0
                ? 'M -125 0 L 116 0'
                : `M -120 ${arc > 0 ? 12 : -12} C -55 ${arc * 1.35}, 55 ${arc * 1.35}, 115 ${arc > 0 ? 12 : -12}`;
            return (
              <path
                key={idx}
                d={pathD}
                fill="none"
                stroke="#0F766E"
                strokeWidth={Math.abs(arc) < 50 ? 3.2 : 2.3}
                strokeOpacity={Math.abs(arc) > 120 ? 0.55 : 0.85}
                strokeDasharray="10 8"
                strokeDashoffset={-t * (38 + idx * 3)}
                markerMid={arc === 0 ? 'url(#introArrowTeal)' : undefined}
              />
            );
          })}

          {/* Equipotential subtle ellipses */}
          <ellipse cx="-128" cy="0" rx={62 + pulse * 4} ry={62 + pulse * 4} fill="url(#introPosGlow)" opacity="0.65" />
          <ellipse cx="128" cy="0" rx={62 - pulse * 4} ry={62 - pulse * 4} fill="url(#introNegGlow)" opacity="0.65" />

          {/* +q sphere */}
          <g transform="translate(-128 0)">
            <circle r="46" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3.5" />
            <circle cx="-14" cy="-14" r="14" fill="#FCA5A5" fillOpacity="0.45" />
            <text y="12" textAnchor="middle" fill="#FFFFFF" fontSize="40" fontWeight="900">+</text>
            <rect x="-34" y="58" width="68" height="28" rx="14" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2" />
            <text y="77" textAnchor="middle" fill="#991B1B" fontSize="15" fontWeight="800">+q₁</text>
          </g>

          {/* -q sphere */}
          <g transform="translate(128 0)">
            <circle r="46" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3.5" />
            <circle cx="-14" cy="-14" r="14" fill="#93C5FD" fillOpacity="0.42" />
            <text y="12" textAnchor="middle" fill="#FFFFFF" fontSize="44" fontWeight="900">−</text>
            <rect x="-34" y="58" width="68" height="28" rx="14" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="2" />
            <text y="77" textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="800">−q₂</text>
          </g>

          {/* Formula badge underneath dipole (wide enough with breathing room) */}
          <g transform="translate(0 174)">
            <rect x="-215" y="-25" width="430" height="50" rx="16" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2" />
            <text y="6" textAnchor="middle" fill="#0F172A" fontSize="18.5" fontWeight="800">
              F = k · (q₁ · q₂) / d²   ·   E = F / q₀
            </text>
          </g>
        </g>

        {/* Left typography & badge */}
        <g transform="translate(72 132)">
          <rect x="0" y="0" width="232" height="36" rx="18" fill="#0F172A" />
          <text x="116" y="23" textAnchor="middle" fill="#F8FAFC" fontSize="14.5" fontWeight="800" letterSpacing="1.2">
            {VIDEO_META.grade.toUpperCase()} · {VIDEO_META.lesson.toUpperCase()}
          </text>

          <foreignObject x="0" y="56" width="610" height="190">
            <div style={{ fontFamily: 'inherit' }}>
              <h1
                style={{
                  margin: 0,
                  color: '#0F172A',
                  fontSize: '58px',
                  lineHeight: 1.06,
                  fontWeight: 900,
                  letterSpacing: '-0.025em',
                }}
              >
                Elektriksel Kuvvet ve Elektriksel Alan
              </h1>
              <p
                style={{
                  margin: '16px 0 0',
                  color: '#334155',
                  fontSize: '21px',
                  lineHeight: 1.4,
                  fontWeight: 600,
                }}
              >
                Görünmez etkileşimlerin Coulomb Yasası, alan vektörleri ve Faraday kafesiyle keşfi
              </p>
            </div>
          </foreignObject>
        </g>

        {/* Bottom 4-chapter roadmap */}
        <g transform="translate(72 545)" opacity={0.45 + 0.55 * roadReveal}>
          {CHAPTERS.map((ch, idx) => {
            const x = idx * 290;
            const colors = ['#B45309', '#1D4ED8', '#0F766E', '#DC2626'];
            const accent = colors[idx % colors.length];
            return (
              <g key={ch.id} transform={`translate(${x} 0)`}>
                <rect
                  x="0"
                  y="0"
                  width="268"
                  height="96"
                  rx="16"
                  fill="#F8FAFC"
                  fillOpacity="0.94"
                  stroke="#0F172A"
                  strokeOpacity="0.14"
                  strokeWidth="2"
                />
                <rect x="0" y="0" width="268" height="7" rx="3.5" fill={accent} />
                <text x="18" y="34" fill={accent} fontSize="13.5" fontWeight="900" letterSpacing="1">
                  BÖLÜM 0{ch.id}
                </text>
                <foreignObject x="18" y="42" width="232" height="48">
                  <div
                    style={{
                      color: '#0F172A',
                      fontSize: '15.5px',
                      lineHeight: 1.25,
                      fontWeight: 800,
                    }}
                  >
                    {ch.title}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export function BumperScene({ frame }: { frame: VideoFrameContext }) {
  const ch = CHAPTERS.find((c) => c.id === frame.chapterId) ?? CHAPTERS[0];
  const sub = CHAPTER_SUBTITLES[ch.id] ?? '';
  const t = frame.currentTimeSec;
  const p = pop(frame.sentenceProgress, 0, 0.55);
  const accentMap: Record<number, string> = {
    1: '#B45309',
    2: '#1D4ED8',
    3: '#0F766E',
    4: '#DC2626',
  };
  const accent = accentMap[ch.id] ?? '#1D4ED8';

  return (
    <div className="relative w-full h-full overflow-hidden">
      <LabBackdrop variant={ch.id === 1 ? 'warm' : ch.id >= 3 ? 'field' : 'default'} />
      <svg viewBox="0 0 1280 720" className="relative z-10 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Expanding concentric wave motif */}
        <g transform="translate(640 360)">
          {[140, 210, 290, 380].map((r, i) => (
            <circle
              key={r}
              r={r + wave(t, 0.4, i * 0.6) * 8}
              fill="none"
              stroke={accent}
              strokeOpacity={0.22 - i * 0.04}
              strokeWidth="2.5"
              strokeDasharray={i % 2 === 1 ? '10 10' : undefined}
            />
          ))}

          {/* Chapter number badge */}
          <g transform={`translate(0 ${-108 + (1 - p) * 14})`}>
            <rect x="-112" y="-22" width="224" height="44" rx="22" fill={accent} />
            <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" letterSpacing="2">
              BÖLÜM 0{ch.id} / 04
            </text>
          </g>

          {/* Main title */}
          <foreignObject x="-480" y="-58" width="960" height="128">
            <div style={{ textAlign: 'center', fontFamily: 'inherit' }}>
              <h2
                style={{
                  margin: 0,
                  color: '#0F172A',
                  fontSize: '54px',
                  fontWeight: 900,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                }}
              >
                {ch.title}
              </h2>
            </div>
          </foreignObject>

          {/* Subtitle pill */}
          <g transform="translate(0 102)">
            <rect x="-320" y="-25" width="640" height="50" rx="25" fill="#F8FAFC" stroke={accent} strokeOpacity="0.4" strokeWidth="2.2" />
            <text y="7" textAnchor="middle" fill="#334155" fontSize="20" fontWeight="700">
              {sub}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}

export function OutroScene({ frame }: { frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const nodes = [
    { x: 205, y: 315, color: '#B45309', code: '01', title: 'Elektriksel Kuvvet', eq: '+/− itme & çekme' },
    { x: 495, y: 315, color: '#1D4ED8', code: '02', title: 'Coulomb Yasası', eq: 'F = k·(q₁·q₂)/d²' },
    { x: 785, y: 315, color: '#0F766E', code: '03', title: 'Elektriksel Alan', eq: 'E = F/q₀ = k·q/d²' },
    { x: 1075, y: 315, color: '#DC2626', code: '04', title: 'Faraday Kafesi', eq: 'E = V/d · içte E = 0' },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden">
      <LabBackdrop variant="field" />
      <svg viewBox="0 0 1280 720" className="relative z-10 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Title */}
        <g transform="translate(640 128)">
          <rect x="-118" y="-24" width="236" height="36" rx="18" fill="#0F172A" />
          <text y="-1" textAnchor="middle" fill="#F8FAFC" fontSize="13.5" fontWeight="800" letterSpacing="1.6">
            BÜYÜK RESİM · FİNAL
          </text>
          <text y="58" textAnchor="middle" fill="#0F172A" fontSize="48" fontWeight="900" letterSpacing="-0.02em">
            Yükten Alana, Alandan Korumaya
          </text>
        </g>

        {/* Connecting energy line */}
        <path
          d="M 205 315 L 1075 315"
          stroke="#0F766E"
          strokeWidth="4.5"
          strokeDasharray="12 10"
          strokeDashoffset={-t * 48}
        />

        {/* Four concept nodes */}
        {nodes.map((n, i) => (
          <g key={n.code} transform={`translate(${n.x} ${n.y + wave(t, 0.35, i * 0.9) * 5})`}>
            <rect
              x="-122"
              y="-92"
              width="244"
              height="184"
              rx="22"
              fill="#F8FAFC"
              stroke={n.color}
              strokeWidth="3"
            />
            <circle cx="0" cy="-48" r="24" fill={n.color} />
            <text y="-41" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
              {n.code}
            </text>
            <text y="6" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">
              {n.title}
            </text>
            <rect x="-102" y="28" width="204" height="38" rx="12" fill="#E2E8F0" />
            <text y="53" textAnchor="middle" fill={n.color} fontSize="16" fontWeight="800">
              {n.eq}
            </text>
          </g>
        ))}

        {/* Closing banner */}
        <g transform="translate(640 532)">
          <rect x="-410" y="-36" width="820" height="72" rx="20" fill="#0F172A" />
          <text y="-2" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="800">
            Elektrostatik İlkeler Günlük Hayatın ve Teknolojinin Temelindedir
          </text>
          <text y="23" textAnchor="middle" fill="#CBD5E1" fontSize="15" fontWeight="600">
            11. Sınıf Fizik · DersTakip.net
          </text>
        </g>
      </svg>
    </div>
  );
}
