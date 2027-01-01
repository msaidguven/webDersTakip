'use client';

import React, { useMemo } from 'react';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { buildTurkeyMapPaths } from '../geoUtils';
import { easeOutCubic, segProgress, wave } from '../sceneUtils';

function SceneHeader({ eyebrow, title, accent = '#92400E' }: { eyebrow: string; title: string; accent?: string }) {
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

interface SitePin {
  name: string;
  lon: number;
  lat: number;
  dx: number;
  dy: number;
  kind: 'cave' | 'hoyuk' | 'temple';
}

const ANATOLIA_SITES: SitePin[] = [
  // Mağaralar
  { name: 'Yarımburgaz', lon: 28.65, lat: 41.07, dx: -12, dy: -26, kind: 'cave' },
  { name: 'Beldibi', lon: 30.56, lat: 36.72, dx: -52, dy: 24, kind: 'cave' },
  { name: 'Çarkını', lon: 30.48, lat: 37.05, dx: -56, dy: -16, kind: 'cave' },
  { name: 'Üçağızlı', lon: 35.95, lat: 36.02, dx: 0, dy: 26, kind: 'cave' },
  // Höyükler
  { name: 'Yassıhöyük', lon: 31.98, lat: 39.65, dx: -18, dy: -24, kind: 'hoyuk' },
  { name: 'Alacahöyük', lon: 34.83, lat: 40.23, dx: 0, dy: -24, kind: 'hoyuk' },
  { name: 'Kültepe', lon: 35.63, lat: 38.85, dx: 48, dy: -16, kind: 'hoyuk' },
  { name: 'Aşıklıhöyük', lon: 34.23, lat: 38.35, dx: 24, dy: 24, kind: 'hoyuk' },
  { name: 'Çatalhöyük', lon: 32.83, lat: 37.67, dx: -20, dy: 26, kind: 'hoyuk' },
  { name: 'Arslantepe', lon: 38.36, lat: 38.38, dx: 42, dy: -20, kind: 'hoyuk' },
  // Tapınak
  { name: 'Göbeklitepe', lon: 38.92, lat: 37.22, dx: 18, dy: 26, kind: 'temple' },
];

/** 4.1 Gerçek Türkiye Haritası üzerinde Anadolu Mağara ve Höyük Yerleşmeleri */
function AnatoliaMapScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const map = useMemo(() => buildTurkeyMapPaths(1120, 420, 16), []);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(145deg, #ECE5D8 0%, #DFD6C6 60%, #D6CEC0 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Tarihî Odaklar · Gerçek 10m Harita" title="Anadolu’da Mağaralar, Höyükler ve Göbeklitepe" accent="#92400E" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <clipPath id="c4AnatoliaClip">
              <rect x="0" y="0" width="1120" height="432" rx="22" />
            </clipPath>
          </defs>
          <g transform="translate(80 10)">
            <rect x="0" y="0" width="1120" height="432" rx="22" fill="#D5E3EA" stroke="#78350F" strokeOpacity="0.28" strokeWidth="2.4" />
            <g clipPath="url(#c4AnatoliaClip)">
              {map.neighbors.map((n) => (
                <path key={n.isoA3} d={n.d} fill="#DDD8CE" stroke="#A8A29E" strokeWidth="0.6" />
              ))}
              {map.provinces.map((p) => (
                <path key={p.name} d={p.d} fill="#E7DFCE" stroke="#B6AC9A" strokeWidth="0.8" />
              ))}
              {map.lakes.map((l) => (
                <path key={l.name} d={l.d} fill="#0284C7" fillOpacity="0.58" />
              ))}
              {map.rivers.map((r) => (
                <path key={r.name} d={r.d} fill="none" stroke="#0284C7" strokeOpacity="0.4" strokeWidth="1" />
              ))}
            </g>

            {/* Site pins & non-overlapping opaque pills */}
            {ANATOLIA_SITES.map((s, idx) => {
              const [px, py] = map.proj.project([s.lon, s.lat]);
              const fill = s.kind === 'cave' ? '#475569' : s.kind === 'temple' ? '#B45309' : '#047857';
              const pillBg = s.kind === 'cave' ? '#E2E8F0' : s.kind === 'temple' ? '#FEF3C7' : '#D1FAE5';
              const textW = Math.max(82, s.name.length * 7.8 + 18);
              const lx = px + s.dx;
              const ly = py + s.dy;
              return (
                <g key={s.name}>
                  <line x1={px} y1={py} x2={lx} y2={ly} stroke={fill} strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx={px} cy={py} r={8 + wave(t, 2, idx) * 1.6} fill={fill} fillOpacity="0.28" />
                  <circle cx={px} cy={py} r="5.5" fill={fill} stroke="#EDF2EE" strokeWidth="2" />
                  <rect
                    x={lx - textW / 2}
                    y={ly - 12}
                    width={textW}
                    height="24"
                    rx="10"
                    fill={pillBg}
                    stroke={fill}
                    strokeWidth="1.6"
                  />
                  <text x={lx} y={ly + 4} textAnchor="middle" fill="#0F2620" fontSize="11.5" fontWeight="900">
                    {s.name}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Bottom legend */}
          <g transform="translate(175 466)">
            <rect x="0" y="0" width="930" height="48" rx="16" fill="#EDF2EE" stroke="#78350F" strokeOpacity="0.24" strokeWidth="2" />
            <circle cx="52" cy="24" r="7" fill="#475569" />
            <text x="72" y="29" fill="#1E293B" fontSize="13.5" fontWeight="900">Mağara Yerleşmeleri (4)</text>

            <circle cx="332" cy="24" r="7" fill="#047857" />
            <text x="352" y="29" fill="#065F46" fontSize="13.5" fontWeight="900">Höyük Yerleşmeleri (6)</text>

            <circle cx="628" cy="24" r="7" fill="#B45309" />
            <text x="648" y="29" fill="#92400E" fontSize="13.5" fontWeight="900">İlk Tapınak: Göbeklitepe</text>
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 4.2 Çatalhöyük (Konya): Bitişik nizam kerpiç evler ve damdan girilen mimari kesiti */
function CatalhoyukScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const enter = easeOutCubic(segProgress(progress, 0.05, 0.45));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #ECE2D0 0%, #DFD0B8 58%, #D4C3A6 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <div className="flex items-end justify-between relative z-10" style={{ marginBottom: '0.5cqw' }}>
        <SceneHeader eyebrow="Konya · Temsilî Mimari Kesit" title="Çatalhöyük: Bitişik Nizam Kerpiç Evler" accent="#92400E" />
        <div
          className="rounded-full bg-[#0369A1] text-[#F8FAFC] font-extrabold shrink-0"
          style={{ padding: '0.35cqw 1.05cqw', fontSize: '0.96cqw', marginBottom: '0.5cqw' }}
        >
          UNESCO Dünya Miras Listesi
        </div>
      </div>

      <CinematicCameraLayer progress={progress} preset="pan-right" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#EFE7D8" stroke="#78350F" strokeOpacity="0.22" strokeWidth="2" />
          {/* Warm ground base */}
          <rect x="28" y="408" width="1224" height="102" fill="#B59E7E" />

          {/* Adjoining mudbrick houses (NO streets between them!) */}
          <g transform="translate(115 170)" opacity={0.78 + 0.22 * enter}>
            {/* House 1 */}
            <rect x="0" y="68" width="235" height="172" fill="#D4B288" stroke="#78350F" strokeWidth="3.5" />
            <rect x="24" y="96" width="187" height="122" fill="#8C6D4E" />
            {/* Wooden ladder descending from roof opening */}
            <rect x="78" y="54" width="68" height="18" fill="#451A03" />
            <line x1="94" y1="62" x2="80" y2="218" stroke="#FDE68A" strokeWidth="5" />
            <line x1="126" y1="62" x2="112" y2="218" stroke="#FDE68A" strokeWidth="5" />
            {[0, 1, 2, 3, 4].map((r) => (
              <line key={r} x1={91 - r * 2.8} y1={90 + r * 28} x2={123 - r * 2.8} y2={90 + r * 28} stroke="#FDE68A" strokeWidth="3.5" />
            ))}
            {/* Hearth glow */}
            <ellipse cx="164" cy="204" rx="24" ry="12" fill="#F59E0B" opacity={0.68 + 0.25 * wave(t, 4)} />

            {/* House 2 — directly attached wall! */}
            <rect x="235" y="42" width="270" height="198" fill="#C9A377" stroke="#78350F" strokeWidth="3.5" />
            <rect x="262" y="72" width="216" height="146" fill="#7D5F42" />
            <rect x="336" y="28" width="70" height="18" fill="#451A03" />
            <line x1="354" y1="36" x2="342" y2="218" stroke="#FDE68A" strokeWidth="5" />
            <line x1="386" y1="36" x2="374" y2="218" stroke="#FDE68A" strokeWidth="5" />
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <line key={r} x1={352 - r * 2} y1={66 + r * 28} x2={384 - r * 2} y2={66 + r * 28} stroke="#FDE68A" strokeWidth="3.5" />
            ))}

            {/* House 3 — directly attached wall! */}
            <rect x="505" y="64" width="245" height="176" fill="#D4B288" stroke="#78350F" strokeWidth="3.5" />
            <rect x="530" y="92" width="195" height="126" fill="#8C6D4E" />
            <rect x="596" y="50" width="66" height="18" fill="#451A03" />
            <line x1="612" y1="58" x2="600" y2="218" stroke="#FDE68A" strokeWidth="5" />
            <line x1="644" y1="58" x2="632" y2="218" stroke="#FDE68A" strokeWidth="5" />
            {[0, 1, 2, 3, 4].map((r) => (
              <line key={r} x1={610 - r * 2.4} y1={86 + r * 28} x2={642 - r * 2.4} y2={86 + r * 28} stroke="#FDE68A" strokeWidth="3.5" />
            ))}

            {/* House 4 */}
            <rect x="750" y="80" width="295" height="160" fill="#C9A377" stroke="#78350F" strokeWidth="3.5" />
            <rect x="778" y="108" width="240" height="112" fill="#7D5F42" />
            <rect x="862" y="66" width="66" height="18" fill="#451A03" />
            <line x1="878" y1="74" x2="866" y2="220" stroke="#FDE68A" strokeWidth="5" />
            <line x1="910" y1="74" x2="898" y2="220" stroke="#FDE68A" strokeWidth="5" />
            {[0, 1, 2, 3].map((r) => (
              <line key={r} x1={876 - r * 2.4} y1={102 + r * 30} x2={908 - r * 2.4} y2={102 + r * 30} stroke="#FDE68A" strokeWidth="3.5" />
            ))}

            {/* Roof walking path indicator */}
            <path d="M 30 48 L 220 48 L 245 20 L 495 20 L 520 44 L 740 44 L 765 60 L 1015 60" fill="none" stroke="#047857" strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={-t * 28} />
          </g>

          {/* Annotation pills */}
          <rect x="115" y="66" width="320" height="52" rx="14" fill="#EDF2EE" stroke="#047857" strokeWidth="2.2" />
          <text x="275" y="89" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">Damlarda Ulaşım Yolu</text>
          <text x="275" y="107" textAnchor="middle" fill="#1F3A32" fontSize="12.5" fontWeight="700">Evler arasında sokak yoktur</text>

          <rect x="490" y="66" width="310" height="52" rx="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
          <text x="645" y="89" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">Damdan Merdivenle Giriş</text>
          <text x="645" y="107" textAnchor="middle" fill="#451A03" fontSize="12.5" fontWeight="700">Çatıdaki açıklıktan içeri inilir</text>

          <rect x="850" y="66" width="310" height="52" rx="14" fill="#EDF2EE" stroke="#78350F" strokeWidth="2.2" />
          <text x="1005" y="89" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">Bitişik Nizam Kerpiç</text>
          <text x="1005" y="107" textAnchor="middle" fill="#44403C" fontSize="12.5" fontWeight="700">Ortak duvarlı savunma dokusu</text>

          <rect x="270" y="446" width="740" height="42" rx="21" fill="#0F2620" />
          <text x="640" y="472" textAnchor="middle" fill="#FDE68A" fontSize="15" fontWeight="800">
            Çatalhöyük (Konya) · Neolitik yerleşik hayatın en özgün örneklerinden biridir
          </text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 4.3 Göbeklitepe (Şanlıurfa): Şehir hayatından önce inşa edilen ilk tapınak yapısı */
function GobeklitepeScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const enter = easeOutCubic(segProgress(progress, 0.05, 0.45));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(155deg, #EAE1D0 0%, #D9CCB4 58%, #CFC0A4 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Şanlıurfa · Temsilî Çizim" title="Göbeklitepe: İlk Tapınak Yapısı" accent="#92400E" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="28" y="18" width="1224" height="492" rx="26" fill="#EFE8DA" stroke="#78350F" strokeOpacity="0.24" strokeWidth="2" />

          {/* Circular stone sanctuary ring (top-front perspective) */}
          <g transform="translate(460 286)" opacity={0.78 + 0.22 * enter}>
            {/* Outer warm aura */}
            <ellipse cx="0" cy="40" rx="295" ry="125" fill="#C9B390" stroke="#78350F" strokeWidth="4" />
            <ellipse cx="0" cy="40" rx="242" ry="96" fill="#E3D5BC" stroke="#92400E" strokeWidth="3" strokeDasharray="12 6" />

            {/* Peripheral T-shaped pillars around ring */}
            {[-190, -110, 110, 190].map((px, i) => (
              <g key={px} transform={`translate(${px} ${i === 1 || i === 2 ? -24 : 18})`}>
                <rect x="-14" y="-44" width="28" height="86" rx="3" fill="#D6C7AE" stroke="#57534E" strokeWidth="2.4" />
                <rect x="-32" y="-70" width="64" height="28" rx="4" fill="#E7DFCE" stroke="#57534E" strokeWidth="2.4" />
              </g>
            ))}

            {/* Two iconic central T-shaped limestone pillars */}
            {[-52, 52].map((cx) => (
              <g key={cx} transform={`translate(${cx} 16)`}>
                <ellipse cx="0" cy="80" rx="28" ry="8" fill="#44403C" fillOpacity="0.25" />
                <rect x="-20" y="-74" width="40" height="154" rx="4" fill="#E7DFCE" stroke="#57534E" strokeWidth="3" />
                <rect x="-44" y="-114" width="88" height="44" rx="5" fill="#F4EFE4" stroke="#57534E" strokeWidth="3" />
                {/* Subtle relief carving line */}
                <line x1="0" y1="-56" x2="0" y2="38" stroke="#A8A29E" strokeWidth="2.2" strokeDasharray="5 5" />
              </g>
            ))}
          </g>

          {/* Right side: Historical significance timeline */}
          <g transform="translate(835 128)">
            <rect x="0" y="0" width="370" height="292" rx="22" fill="#EDF2EE" stroke="#92400E" strokeWidth="2.5" />
            <text x="185" y="42" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900">Neden Benzersiz?</text>

            {/* Timeline vertical track */}
            <line x1="56" y1="78" x2="56" y2="232" stroke="#B45309" strokeWidth="4" strokeDasharray="8 6" strokeDashoffset={-t * 20} />

            {[
              { y: 92, color: '#B45309', t1: 'Avcı-Toplayıcı Topluluklar', t2: 'Henüz yerleşik şehir yoktu' },
              { y: 162, color: '#047857', t1: 'İlk Tapınak Yapısı', t2: 'Dairesel planlı T biçimli sütunlar' },
              { y: 232, color: '#0369A1', t1: 'Şehir Hayatından Önce', t2: 'Şanlıurfa · Tarihî dönüm noktası' },
            ].map((item) => (
              <g key={item.t1} transform={`translate(0 ${item.y})`}>
                <circle cx="56" cy="0" r="12" fill={item.color} stroke="#EDF2EE" strokeWidth="3" />
                <text x="86" y="-4" fill="#0F2620" fontSize="16" fontWeight="900">{item.t1}</text>
                <text x="86" y="18" fill="#44403C" fontSize="13.5" fontWeight="700">{item.t2}</text>
              </g>
            ))}
          </g>

          <rect x="260" y="450" width="760" height="40" rx="20" fill="#0F2620" />
          <text x="640" y="476" textAnchor="middle" fill="#FDE68A" fontSize="14.5" fontWeight="800">
            Göbeklitepe (Şanlıurfa) · Şehir hayatından önce inşa edilen ilk tapınak yapısıdır
          </text>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

export function Chapter4Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  switch (cue) {
    case 'c4-anatolia-map':
      return <AnatoliaMapScene progress={progress} frame={frame} />;
    case 'c4-catalhoyuk':
      return <CatalhoyukScene progress={progress} frame={frame} />;
    case 'c4-gobeklitepe':
      return <GobeklitepeScene progress={progress} frame={frame} />;
    default:
      return <AnatoliaMapScene progress={progress} frame={frame} />;
  }
}
