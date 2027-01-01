'use client';

import React, { useMemo } from 'react';
import { CinematicCameraLayer, hasReachedPhrase } from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { buildWorldMapPaths } from '../geoUtils';
import { easeOutCubic, segProgress, wave } from '../sceneUtils';

function SceneHeader({ eyebrow, title, accent = '#0369A1' }: { eyebrow: string; title: string; accent?: string }) {
  return (
    <div className="relative z-10 shrink-0" style={{ marginBottom: '0.5cqw' }}>
      <div
        className="font-extrabold uppercase"
        style={{ color: accent, fontSize: '0.95cqw', letterSpacing: '0.16em' }}
      >
        {eyebrow}
      </div>
      <h3
        className="font-black text-[#0F2620]"
        style={{ fontSize: '2.25cqw', lineHeight: 1.15, marginTop: '0.15cqw' }}
      >
        {title}
      </h3>
    </div>
  );
}

/** 2.1 Gerçek Dünya Haritası: İklim kuşakları ve Kuzey/Güney Yarım Küre dağılışı */
function WorldClimateScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const world = useMemo(() => buildWorldMapPaths(1120, 440, 14), []);
  const y65N = world.proj.latToY(65);
  const y30N = world.proj.latToY(30);
  const y15N = world.proj.latToY(15);
  const y0 = world.proj.latToY(0);
  const y15S = world.proj.latToY(-15);
  const y30S = world.proj.latToY(-30);
  const y50S = world.proj.latToY(-50);

  const highlightHemi = hasReachedPhrase(frame, 'kuzey', 0.55) || progress > 0.55;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(145deg, #DCE7EA 0%, #CEE0DC 58%, #DAE4DA 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Doğal Faktörler · Gerçek Dünya Haritası" title="İklim Kuşakları ve Yarım Küre Dağılışı" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <clipPath id="c2WorldClip">
              <rect x="0" y="0" width="1120" height="440" rx="22" />
            </clipPath>
          </defs>
          {/* Map frame */}
          <g transform="translate(80 18)">
            <rect x="0" y="0" width="1120" height="440" rx="22" fill="#CEE1EC" stroke="#0369A1" strokeOpacity="0.32" strokeWidth="2.4" />
            <g clipPath="url(#c2WorldClip)">

            {/* Latitude climate bands behind land */}
            <rect x="0" y={0} width="1120" height={y65N} rx="18" fill="#94A3B8" fillOpacity="0.3" />
            <rect x="0" y={y65N} width="1120" height={y30N - y65N} fill="#047857" fillOpacity="0.22" />
            <rect x="0" y={y30N} width="1120" height={y15N - y30N} fill="#D97706" fillOpacity="0.22" />
            <rect x="0" y={y15N} width="1120" height={y15S - y15N} fill="#0284C7" fillOpacity="0.16" />
            <rect x="0" y={y30S} width="1120" height={y50S - y30S} fill="#047857" fillOpacity="0.18" />

            {/* Real world continents & rivers */}
            <path d={world.landD} fill="#8FA998" stroke="#0F2620" strokeOpacity="0.45" strokeWidth="1" />
            <path d={world.riversD} fill="none" stroke="#0284C7" strokeOpacity="0.55" strokeWidth="1" />

            {/* Equator dashed line */}
            <line x1="0" y1={y0} x2="1120" y2={y0} stroke="#B45309" strokeWidth={highlightHemi ? 3.5 : 2.2} strokeDasharray="10 8" strokeDashoffset={-t * 18} />
            <rect x="16" y={y0 - 15} width="128" height="30" rx="15" fill="#F4EFE4" stroke="#B45309" strokeWidth="1.8" />
            <text x="80" y={y0 + 5} textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="900">Ekvator (0°)</text>

            {/* Dense settlement pulse markers in middle latitudes */}
            {[
              [285, 118],
              [560, 108],
              [675, 126],
              [845, 132],
              [910, 146],
              [610, 136],
              [345, 132],
            ].map(([mx, my], idx) => (
              <g key={idx} transform={`translate(${mx} ${my})`}>
                <circle r={11 + wave(t, 2, idx) * 2.5} fill="#B45309" fillOpacity="0.28" />
                <circle r="6" fill="#B45309" stroke="#F4EFE4" strokeWidth="1.8" />
              </g>
            ))}

            {/* Right-side hemisphere indicator pills */}
            <rect x="920" y={y65N + 12} width="184" height="34" rx="12" fill="#EDF2EE" stroke="#047857" strokeWidth="2" />
            <text x="1012" y={y65N + 34} textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="900">Kuzey YK: Çok Yoğun</text>

            <rect x="920" y={y30S + 26} width="184" height="34" rx="12" fill="#EDF2EE" stroke="#475569" strokeWidth="2" />
            <text x="1012" y={y30S + 48} textAnchor="middle" fill="#1E293B" fontSize="12.5" fontWeight="800">Güney YK: Daha Az</text>
            </g>
          </g>

          {/* Bottom legend pills */}
          {[
            { x: 80, w: 256, label: 'Orta Kuşak: Yoğun', bg: '#D1FAE5', border: '#047857', color: '#065F46' },
            { x: 356, w: 246, label: 'Kutup: Soğuk / Seyrek', bg: '#E2E8F0', border: '#475569', color: '#1E293B' },
            { x: 622, w: 246, label: 'Çöller: Kurak / Seyrek', bg: '#FEF3C7', border: '#B45309', color: '#92400E' },
            { x: 888, w: 312, label: 'Kuzey YK Karaları > Güney YK', bg: '#E0F2FE', border: '#0369A1', color: '#0C4A6E' },
          ].map((item) => (
            <g key={item.label}>
              <rect x={item.x} y="476" width={item.w} height="42" rx="14" fill={item.bg} stroke={item.border} strokeWidth="2.2" />
              <text x={item.x + item.w / 2} y="502" textAnchor="middle" fill={item.color} fontSize="14" fontWeight="900">
                {item.label}
              </text>
            </g>
          ))}
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 2.2 Yükselti, Topoğrafya, Su Kaynakları ve Verimli Toprak kesiti */
function TopoWaterScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const enter = easeOutCubic(segProgress(progress, 0.05, 0.45));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #DFE8E2 0%, #CEE0D5 55%, #E3DDD0 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Doğal Faktörler · Yer Şekilleri ve Su" title="Yükselti, Su Kaynakları ve Verimli Toprak" accent="#047857" />
      <CinematicCameraLayer progress={progress} preset="pan-right" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#E6EFEA" stroke="#0F2620" strokeOpacity="0.16" strokeWidth="2" />

          {/* Mountain ridge on left -> alluvial plain on right */}
          <path d="M 28 380 L 120 185 L 220 265 L 340 122 L 485 290 L 620 355 L 1252 355 L 1252 510 L 28 510 Z" fill="#8D9E93" stroke="#334155" strokeWidth="2" />
          {/* Snow cap */}
          <polygon points="340,122 292,188 326,178 348,196 388,180" fill="#F1F5F9" />
          {/* Soil cross-section layers beneath plain */}
          <rect x="590" y="355" width="662" height="46" fill="#5B4636" />
          <rect x="590" y="401" width="662" height="50" fill="#7C5E44" />
          <rect x="590" y="451" width="662" height="59" fill="#9A7E64" />
          {/* Grass top edge */}
          <rect x="590" y="348" width="662" height="14" fill="#047857" />

          {/* Sparse mountain huts */}
          <g transform="translate(150 220)">
            <rect x="-14" y="-12" width="28" height="22" fill="#E7C8A0" stroke="#78350F" strokeWidth="2" />
            <polygon points="-18,-12 0,-26 18,-12" fill="#92400E" />
          </g>
          <g transform="translate(418 258)">
            <rect x="-14" y="-12" width="28" height="22" fill="#E7C8A0" stroke="#78350F" strokeWidth="2" />
            <polygon points="-18,-12 0,-26 18,-12" fill="#92400E" />
          </g>

          {/* Mountain label pill */}
          <rect x="78" y="48" width="290" height="58" rx="16" fill="#EDF2EE" stroke="#475569" strokeWidth="2.4" />
          <text x="223" y="74" textAnchor="middle" fill="#1E293B" fontSize="16" fontWeight="900">Dağlık &amp; Engebeli Alan</text>
          <text x="223" y="95" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">Ulaşım zor · Yerleşme seyrek</text>

          {/* Blue freshwater river channel cutting across plain */}
          <path d="M 650 352 Q 705 398, 760 352" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          <line x1="665" y1="364" x2="745" y2="364" stroke="#BAE6FD" strokeWidth="3" strokeDasharray="10 8" strokeDashoffset={-t * 30} />

          {/* Dense plain settlement */}
          <g transform="translate(835 348)" opacity={0.7 + 0.3 * enter}>
            {[0, 56, 112, 168, 224, 280].map((dx, i) => {
              const h = 42 + (i % 3) * 26;
              return (
                <g key={dx}>
                  <rect x={dx} y={-h} width="46" height={h} rx="3" fill={i % 2 === 0 ? '#E7C8A0' : '#F4EFE4'} stroke="#78350F" strokeWidth="2" />
                  <polygon points={`${dx - 4},${-h} ${dx + 23},${-h - 18} ${dx + 50},${-h}`} fill={i % 3 === 0 ? '#047857' : '#B45309'} />
                </g>
              );
            })}
          </g>

          {/* Plain label pill */}
          <rect x="755" y="138" width="388" height="58" rx="16" fill="#D1FAE5" stroke="#047857" strokeWidth="2.4" />
          <text x="949" y="164" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">Düzlük ve Alüvyal Ovalar</text>
          <text x="949" y="185" textAnchor="middle" fill="#1F3A32" fontSize="13" fontWeight="700">Tatlı su + verimli toprak → Yoğun yerleşme</text>

          {/* Soil layer annotation pills */}
          <rect x="615" y="370" width="230" height="32" rx="12" fill="#F4EFE4" stroke="#5B4636" strokeWidth="1.8" />
          <text x="730" y="391" textAnchor="middle" fill="#451A03" fontSize="13" fontWeight="900">Verimli Toprak Katmanı</text>

          <rect x="875" y="422" width="218" height="34" rx="12" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" />
          <text x="984" y="444" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="900">Tatlı Su Kaynağı</text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 2.3 Bitki Örtüsü: Amazon ve Kongo havzalarında gür yağmur ormanları */
function VegetationScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const world = useMemo(() => buildWorldMapPaths(1120, 440, 14), []);
  const amazon = world.proj.project([-62, -4]);
  const congo = world.proj.project([23, 0]);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #D8E6DC 0%, #C8DBD0 56%, #BBD0C4 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Doğal Faktörler · Bitki Örtüsü" title="Gür Yağmur Ormanları: Amazon ve Kongo" accent="#065F46" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <g transform="translate(80 18)">
            <rect x="0" y="0" width="1120" height="440" rx="22" fill="#CEE1EC" stroke="#065F46" strokeOpacity="0.3" strokeWidth="2.2" />
            <path d={world.landD} fill="#A3B9AA" stroke="#0F2620" strokeOpacity="0.45" strokeWidth="1" />
            <path d={world.riversD} fill="none" stroke="#0284C7" strokeOpacity="0.6" strokeWidth="1.2" />

            {/* Amazon dense canopy highlight */}
            <g transform={`translate(${amazon[0]} ${amazon[1]})`}>
              <circle r={42 + wave(t, 1.5) * 4} fill="#065F46" fillOpacity="0.34" stroke="#065F46" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="-12" cy="-6" r="14" fill="#14532D" />
              <circle cx="10" cy="-10" r="13" fill="#166534" />
              <circle cx="2" cy="8" r="15" fill="#15803D" />
            </g>
            <rect x={amazon[0] - 115} y={amazon[1] + 52} width="230" height="50" rx="14" fill="#EDF2EE" stroke="#065F46" strokeWidth="2.4" />
            <text x={amazon[0]} y={amazon[1] + 74} textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="900">Amazon Havzası</text>
            <text x={amazon[0]} y={amazon[1] + 92} textAnchor="middle" fill="#1F3A32" fontSize="12" fontWeight="700">Gür orman · Seyrek yerleşme</text>

            {/* Congo dense canopy highlight */}
            <g transform={`translate(${congo[0]} ${congo[1]})`}>
              <circle r={38 + wave(t, 1.5, 1.2) * 4} fill="#065F46" fillOpacity="0.34" stroke="#065F46" strokeWidth="2.5" strokeDasharray="6 5" />
              <circle cx="-10" cy="-5" r="13" fill="#14532D" />
              <circle cx="10" cy="-8" r="12" fill="#166534" />
              <circle cx="2" cy="7" r="13" fill="#15803D" />
            </g>
            <rect x={congo[0] - 112} y={congo[1] + 48} width="224" height="50" rx="14" fill="#EDF2EE" stroke="#065F46" strokeWidth="2.4" />
            <text x={congo[0]} y={congo[1] + 70} textAnchor="middle" fill="#065F46" fontSize="14.5" fontWeight="900">Kongo Havzası</text>
            <text x={congo[0]} y={congo[1] + 88} textAnchor="middle" fill="#1F3A32" fontSize="12" fontWeight="700">Sık bitki örtüsü · Sınırlı alan</text>
          </g>

          <rect x="260" y="476" width="760" height="42" rx="21" fill="#0F2620" />
          <text x="640" y="502" textAnchor="middle" fill="#EDF2EE" fontSize="15" fontWeight="800">
            Ekvator çevresindeki gür yağmur ormanları yerleşmenin gelişimini sınırlandırır
          </text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 2.4 Beşerî Faktörler, Göç Dengesi ve Deniz Dolgu Teknolojisi */
function HumanTechScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const fillGrow = easeOutCubic(segProgress(progress, 0.1, 0.6));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #DCE5EE 0%, #CFDCD9 58%, #E4E1D6 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Beşerî Faktörler ve Teknoloji" title="Göç, Ulaşım ve Deniz Dolgu Alanları" accent="#0369A1" />
      <CinematicCameraLayer progress={progress} preset="pan-left" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Left panel: Sea reclamation cross-section */}
          <g transform="translate(36 26)">
            <rect x="0" y="0" width="584" height="468" rx="24" fill="#EDF2EE" stroke="#0369A1" strokeOpacity="0.28" strokeWidth="2.4" />
            <text x="292" y="42" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="900">Teknoloji: Deniz Dolgu Alanı</text>
            {/* Sea */}
            <rect x="26" y="250" width="532" height="148" rx="12" fill="#0284C7" fillOpacity="0.72" />
            <path d={`M 26 250 Q ${140 + wave(t, 2) * 14} 238, 260 250 T 558 250`} fill="none" stroke="#BAE6FD" strokeWidth="4" />
            {/* Original land */}
            <path d="M 26 196 L 195 196 L 235 398 L 26 398 Z" fill="#78716C" />
            <rect x="26" y="186" width="170" height="16" fill="#047857" />
            {/* Reclaimed rock fill growing outward */}
            <path
              d={`M 195 196 L ${225 + fillGrow * 185} 196 L ${265 + fillGrow * 215} 398 L 235 398 Z`}
              fill="#B45309"
              fillOpacity="0.88"
              stroke="#78350F"
              strokeWidth="2"
              strokeDasharray="8 6"
            />
            <rect x="225" y="186" width={fillGrow * 185} height="16" fill="#334155" />
            {/* Buildings appearing on reclaimed area */}
            <g opacity={0.35 + fillGrow * 0.65}>
              <rect x="255" y="128" width="38" height="58" fill="#1E293B" />
              <rect x="304" y="106" width="44" height="80" fill="#0369A1" />
              <rect x="358" y="142" width="34" height="44" fill="#334155" />
            </g>
            <rect x="76" y="410" width="432" height="38" rx="14" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" />
            <text x="292" y="434" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="900">
              Dolgu ile yeni kıyı yerleşmeleri kazanılır
            </text>
          </g>

          {/* Right panel: Growth vs Decline balance */}
          <g transform="translate(660 26)">
            <rect x="0" y="0" width="584" height="468" rx="24" fill="#EDF2EE" stroke="#047857" strokeOpacity="0.28" strokeWidth="2.4" />
            <text x="292" y="42" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="900">Ekonomi, Ulaşım ve Göç Etkisi</text>

            {/* Growing hub */}
            <g transform="translate(292 152)">
              <rect x="-244" y="-66" width="488" height="122" rx="18" fill="#D1FAE5" stroke="#047857" strokeWidth="2.4" />
              <circle cx="-186" cy="-6" r="28" fill="#047857" />
              <path d="M -198 -6 L -186 -18 L -174 -6 M -186 -18 L -186 10" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" fill="none" />
              <text x="-138" y="-14" fill="#065F46" fontSize="17" fontWeight="900">Göç Alan ve Büyüyen Yerleşme</text>
              <text x="-138" y="14" fill="#1F3A32" fontSize="14" fontWeight="700">Gelişmiş ulaşım · Ekonomik çeşitlilik</text>
              <text x="-138" y="36" fill="#047857" fontSize="13" fontWeight="800">Nüfus ve alansal genişleme</text>
            </g>

            {/* Migration flow arrow */}
            <path d="M 292 268 L 292 218" stroke="#B45309" strokeWidth="5" strokeDasharray="7 5" strokeDashoffset={t * 36} />
            <polygon points="292,208 282,224 302,224" fill="#B45309" />

            {/* Shrinking hub */}
            <g transform="translate(292 332)">
              <rect x="-244" y="-60" width="488" height="122" rx="18" fill="#F4EFE4" stroke="#B45309" strokeWidth="2.4" />
              <circle cx="-186" cy="0" r="28" fill="#B45309" />
              <path d="M -198 0 L -186 12 L -174 0 M -186 12 L -186 -16" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" fill="none" />
              <text x="-138" y="-8" fill="#78350F" fontSize="17" fontWeight="900">Göç Veren ve Küçülen Yerleşme</text>
              <text x="-138" y="20" fill="#44403C" fontSize="14" fontWeight="700">Olumsuz doğal ve ekonomik koşullar</text>
              <text x="-138" y="42" fill="#92400E" fontSize="13" fontWeight="800">Nüfus kaybı ve daralma</text>
            </g>

            <rect x="92" y="410" width="400" height="38" rx="14" fill="#0F2620" />
            <text x="292" y="434" textAnchor="middle" fill="#EDF2EE" fontSize="13.5" fontWeight="800">
              Beşerî faktörler yerleşmenin yönünü belirler
            </text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

export function Chapter2Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  switch (cue) {
    case 'c2-world-climate':
      return <WorldClimateScene progress={progress} frame={frame} />;
    case 'c2-topo-water':
      return <TopoWaterScene progress={progress} frame={frame} />;
    case 'c2-vegetation':
      return <VegetationScene progress={progress} frame={frame} />;
    case 'c2-human-tech':
      return <HumanTechScene progress={progress} frame={frame} />;
    default:
      return <WorldClimateScene progress={progress} frame={frame} />;
  }
}
