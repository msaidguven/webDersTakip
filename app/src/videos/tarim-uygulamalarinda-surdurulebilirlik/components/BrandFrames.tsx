'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_BUMPER_INFO, CHAPTERS, PALETTE, VIDEO_META } from '../data';
import { clamp01, easeOutBack, easeOutCubic, segProgress } from '../sceneUtils';

interface IntroProps {
  progress: number;
  frame: VideoFrameContext;
}

export function IntroScene({ progress, frame }: IntroProps) {
  const tTitle = easeOutCubic(clamp01(0.35 + progress * 1.4));
  const tSun = easeOutCubic(clamp01(frame.sentenceTimeSec / 3.5));
  const roadmapChapters = CHAPTERS.filter((c) => c.id >= 1 && c.id <= 4);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="w-full h-full block"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="tu-intro-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCE7DF" />
          <stop offset="55%" stopColor="#D3E0D6" />
          <stop offset="100%" stopColor="#C4D6C8" />
        </linearGradient>
        <linearGradient id="tu-hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8EB49B" />
          <stop offset="100%" stopColor="#6D987D" />
        </linearGradient>
        <linearGradient id="tu-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F8A68" />
          <stop offset="100%" stopColor="#356B4E" />
        </linearGradient>
        <linearGradient id="tu-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#265A40" />
          <stop offset="100%" stopColor="#163B2A" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill="url(#tu-intro-bg)" />

      {/* İnce meridyen/izohips arka plan */}
      <g fill="none" stroke={PALETTE.ink} strokeOpacity="0.06" strokeWidth="1.5">
        <path d="M -40 160 Q 320 110 640 165 T 1320 150" />
        <path d="M -40 210 Q 320 160 640 215 T 1320 200" />
        <path d="M -40 260 Q 320 210 640 265 T 1320 250" />
        <circle cx="1010" cy="180" r="190" />
        <circle cx="1010" cy="180" r="140" />
        <circle cx="1010" cy="180" r="90" />
      </g>

      {/* Yükselen güneş */}
      <g transform={`translate(1010, ${225 - tSun * 28})`}>
        <circle r="76" fill={PALETTE.amberLight} opacity="0.26" />
        <circle r="54" fill={PALETTE.amberLight} opacity="0.52" />
        <circle r="38" fill={PALETTE.amber} />
      </g>

      {/* Katmanlı tarım tepeleri ve teras çizgileri */}
      <path d="M 0 430 Q 260 350 560 410 T 1280 375 V 720 H 0 Z" fill="url(#tu-hill-far)" />
      <g fill="none" stroke="#DCE9DF" strokeOpacity="0.28" strokeWidth="2">
        <path d="M 0 470 Q 280 398 580 452 T 1280 422" />
        <path d="M 0 500 Q 280 430 580 482 T 1280 454" />
      </g>

      <path d="M 0 505 Q 350 425 720 495 T 1280 465 V 720 H 0 Z" fill="url(#tu-hill-mid)" />
      {/* Tarla şeritleri (perspektif) */}
      <g stroke="#B8D8C1" strokeOpacity="0.28" strokeWidth="2.4" fill="none">
        <path d="M 90 720 L 290 485" />
        <path d="M 220 720 L 385 480" />
        <path d="M 370 720 L 495 482" />
        <path d="M 520 720 L 605 492" />
        <path d="M 880 720 L 820 490" />
        <path d="M 1030 720 L 945 482" />
        <path d="M 1185 720 L 1070 478" />
      </g>

      {/* Sağ tepede agrivoltaik güneş paneli ve minik drone silueti */}
      <g transform="translate(950, 442)">
        <line x1="26" y1="22" x2="26" y2="54" stroke="#1E352B" strokeWidth="4" />
        <polygon points="0,24 58,8 68,28 10,44" fill={PALETTE.slate} stroke="#E4EEF5" strokeWidth="1.5" />
        <line x1="29" y1="16" x2="39" y2="36" stroke="#9AC0E0" strokeWidth="1" />
        <line x1="12" y1="30" x2="62" y2="18" stroke="#9AC0E0" strokeWidth="1" />
      </g>
      <g transform="translate(1055, 420)">
        <line x1="26" y1="22" x2="26" y2="54" stroke="#1E352B" strokeWidth="4" />
        <polygon points="0,24 58,8 68,28 10,44" fill={PALETTE.slate} stroke="#E4EEF5" strokeWidth="1.5" />
        <line x1="29" y1="16" x2="39" y2="36" stroke="#9AC0E0" strokeWidth="1" />
        <line x1="12" y1="30" x2="62" y2="18" stroke="#9AC0E0" strokeWidth="1" />
      </g>

      {/* Ön plan koyu yeşil tepe */}
      <path d="M 0 585 Q 320 535 640 578 T 1280 560 V 720 H 0 Z" fill="url(#tu-hill-front)" />

      {/* Sol üst sınıf / ders rozeti */}
      <g transform={`translate(76, ${74 + (1 - tTitle) * 10})`}>
        <rect width="232" height="38" rx="19" fill={PALETTE.ink} />
        <text
          x="116"
          y="25"
          textAnchor="middle"
          fill={PALETTE.inkLight}
          fontSize="16"
          fontWeight="800"
          letterSpacing="1"
        >
          {VIDEO_META.grade} • {VIDEO_META.lesson}
        </text>
      </g>

      {/* Ana başlık */}
      <g transform={`translate(76, ${168 + (1 - tTitle) * 14})`} opacity={0.45 + 0.55 * tTitle}>
        <text x="0" y="0" fill={PALETTE.ink} fontSize="58" fontWeight="900" letterSpacing="-0.5">
          Tarım Uygulamalarında
        </text>
        <text x="0" y="80" fill={PALETTE.green} fontSize="62" fontWeight="900" letterSpacing="-0.5">
          Sürdürülebilirlik
        </text>
        <rect x="0" y="104" width="140" height="7" rx="3.5" fill={PALETTE.amber} />
      </g>

      {/* Alt yol haritası — 4 bölüm */}
      <g transform="translate(76, 610)">
        {roadmapChapters.map((ch, idx) => {
          const x = idx * 288;
          const info = CHAPTER_BUMPER_INFO[ch.id];
          const appear = easeOutCubic(segProgress(progress, idx * 0.1, idx * 0.1 + 0.3));
          return (
            <g
              key={ch.id}
              transform={`translate(${x}, ${(1 - appear) * 8})`}
              opacity={0.78 + 0.22 * appear}
            >
              <rect
                width="266"
                height="74"
                rx="14"
                fill={PALETTE.surface}
                fillOpacity="0.96"
                stroke={info.accent}
                strokeWidth="2.5"
              />
              <rect x="12" y="16" width="42" height="42" rx="10" fill={info.accent} />
              <text
                x="33"
                y="43"
                textAnchor="middle"
                fill={PALETTE.inkLight}
                fontSize="18"
                fontWeight="900"
              >
                {info.number}
              </text>
              <foreignObject x="64" y="12" width="190" height="52">
                <div
                  style={{
                    color: PALETTE.ink,
                    fontSize: '14px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    display: 'flex',
                    alignItems: 'center',
                    height: '100%',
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
  );
}

interface BumperProps {
  chapterId: number;
  progress: number;
}

export function ChapterBumper({ chapterId, progress }: BumperProps) {
  const info = CHAPTER_BUMPER_INFO[chapterId] ?? CHAPTER_BUMPER_INFO[1];
  const t = easeOutBack(clamp01(0.35 + progress * 1.6));
  const barW = 120 + easeOutCubic(progress) * 160;

  return (
    <svg
      viewBox="0 0 1280 720"
      className="w-full h-full block"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`tu-bumper-bg-${chapterId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor="#C8D9CE" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill={`url(#tu-bumper-bg-${chapterId})`} />

      {/* İnce izohips halkaları */}
      <g fill="none" stroke={info.accent} strokeOpacity="0.13" strokeWidth="2.5">
        <circle cx="640" cy="360" r="245" />
        <circle cx="640" cy="360" r="320" strokeDasharray="10 10" />
        <circle cx="640" cy="360" r="395" />
      </g>

      {/* Sol & sağ topoğrafik çizgiler */}
      <g fill="none" stroke={PALETTE.ink} strokeOpacity="0.06" strokeWidth="2">
        <path d="M 0 120 Q 200 180 420 110" />
        <path d="M 0 580 Q 220 510 460 590" />
        <path d="M 860 125 Q 1080 180 1280 120" />
        <path d="M 840 600 Q 1080 520 1280 585" />
      </g>

      {/* Büyük bölüm numarası */}
      <g transform={`translate(640, 222) scale(${0.92 + 0.08 * t})`}>
        <rect x="-74" y="-66" width="148" height="106" rx="26" fill={info.accent} />
        <text
          x="0"
          y="10"
          textAnchor="middle"
          fill={PALETTE.inkLight}
          fontSize="64"
          fontWeight="900"
          letterSpacing="2"
        >
          {info.number}
        </text>
      </g>

      {/* Etiket */}
      <text
        x="640"
        y="318"
        textAnchor="middle"
        fill={info.accent}
        fontSize="18"
        fontWeight="900"
        letterSpacing="4"
      >
        BÖLÜM {chapterId} / 4
      </text>

      {/* Başlık */}
      <foreignObject x="160" y="340" width="960" height="120">
        <div
          style={{
            color: PALETTE.ink,
            fontSize: '48px',
            fontWeight: 900,
            lineHeight: 1.15,
            textAlign: 'center',
          }}
        >
          {info.title}
        </div>
      </foreignObject>

      {/* Vurgu çizgisi */}
      <rect x={640 - barW / 2} y="458" width={barW} height="6" rx="3" fill={info.accent} />

      {/* Alt başlık */}
      <foreignObject x="220" y="484" width="840" height="80">
        <div
          style={{
            color: PALETTE.inkSoft,
            fontSize: '23px',
            fontWeight: 700,
            lineHeight: 1.35,
            textAlign: 'center',
          }}
        >
          {info.subtitle}
        </div>
      </foreignObject>
    </svg>
  );
}

export function OutroScene({ progress }: IntroProps) {
  const t = easeOutCubic(clamp01(0.3 + progress * 1.4));
  const badges = [
    { label: 'Ekonomik • Sosyal • Çevresel', color: PALETTE.green },
    { label: 'Hidroponik & Agrivoltaik', color: PALETTE.amber },
    { label: 'Akuaponik • Dikey • Tarım 4.0', color: PALETTE.slate },
    { label: 'Mavi • Yeşil • Gri Su Dengesi', color: PALETTE.blueWater },
  ];

  return (
    <svg
      viewBox="0 0 1280 720"
      className="w-full h-full block"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="tu-outro-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCE7DF" />
          <stop offset="100%" stopColor="#BFD3C6" />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-outro-bg)" />

      {/* Işıma ve büyük denge halkası */}
      <circle cx="640" cy="310" r="240" fill={PALETTE.surface} fillOpacity="0.45" />
      <circle
        cx="640"
        cy="310"
        r="240"
        fill="none"
        stroke={PALETTE.green}
        strokeWidth="3"
        strokeOpacity="0.28"
        strokeDasharray="10 8"
      />

      {/* Alt tepeler */}
      <path d="M 0 545 Q 320 475 640 530 T 1280 510 V 720 H 0 Z" fill="#3D7B5A" />
      <path d="M 0 605 Q 380 550 760 600 T 1280 580 V 720 H 0 Z" fill="#1D4C36" />

      {/* Merkez filiz + damla + güneş simgesi */}
      <g transform={`translate(640, 215) scale(${0.9 + 0.1 * t})`}>
        <circle r="76" fill={PALETTE.green} />
        {/* Yapraklar */}
        <path d="M 0 36 V -8" stroke="#EAF5ED" strokeWidth="6" strokeLinecap="round" />
        <path d="M 0 10 C -36 8, -42 -26, -8 -28 C -2 -8, -1 2, 0 10 Z" fill="#A9E2B9" />
        <path d="M 0 4 C 36 2, 42 -32, 8 -34 C 2 -14, 1 -4, 0 4 Z" fill="#EAF5ED" />
        {/* Küçük su damlası */}
        <path
          d="M 0 -46 C 9 -32, 11 -24, 0 -20 C -11 -24, -9 -32, 0 -46 Z"
          fill={PALETTE.blueWaterLight}
        />
      </g>

      {/* Başlık */}
      <text
        x="640"
        y="348"
        textAnchor="middle"
        fill={PALETTE.ink}
        fontSize="48"
        fontWeight="900"
      >
        Gelecek, Bugünkü Dengeyle Başlar
      </text>

      <foreignObject x="220" y="370" width="840" height="72">
        <div
          style={{
            color: PALETTE.inkSoft,
            fontSize: '21px',
            fontWeight: 700,
            lineHeight: 1.35,
            textAlign: 'center',
          }}
        >
          Sürdürülebilir tarım; toprağı, suyu ve gıda güvencesini gelecek nesillere taşıyan ortak sorumluluğumuzdur.
        </div>
      </foreignObject>

      {/* 4 özet rozeti */}
      <g transform="translate(120, 466)">
        {badges.map((b, i) => (
          <g key={b.label} transform={`translate(${i * 265}, 0)`}>
            <rect width="248" height="48" rx="24" fill={b.color} />
            <text
              x="124"
              y="30"
              textAnchor="middle"
              fill={PALETTE.inkLight}
              fontSize="14"
              fontWeight="800"
            >
              {b.label}
            </text>
          </g>
        ))}
      </g>

      <text
        x="640"
        y="655"
        textAnchor="middle"
        fill={PALETTE.inkLight}
        fontSize="20"
        fontWeight="800"
        letterSpacing="1"
      >
        DersTakip.net • 11. Sınıf Coğrafya
      </text>
    </svg>
  );
}
