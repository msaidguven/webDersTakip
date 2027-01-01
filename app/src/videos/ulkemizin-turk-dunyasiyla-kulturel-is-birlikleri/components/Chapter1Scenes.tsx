'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { resolveMediaAssetUrl } from '@/app/src/lib/mediaArchive';
import { easeOutCubic, phraseProgress, segProgress, wave } from '../sceneUtils';
import {
  AUTONOMOUS_TURKIC_POINTS,
  EURASIA_BOUNDS,
  INDEPENDENT_TURKIC_NAMES,
  OTHER_STATE_TURKIC_NAMES,
  projectGeo,
  useProjectedCountries,
} from './TurkicMap';

const ATATURK_LOCAL_PATH = '/video-assets/sevr-antlasmasi-ve-tepkiler/mustafa-kemal-ataturk.jpg';
const ATATURK_PHOTO = resolveMediaAssetUrl(ATATURK_LOCAL_PATH);

export function Chapter1Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  if (cue === 'c1-scope') {
    return <ScopeMapScene frame={frame} progress={progress} />;
  }
  if (cue === 'c1-groups') {
    return <PoliticalGroupsScene frame={frame} progress={progress} />;
  }
  return <AtaturkBridgeScene frame={frame} progress={progress} />;
}

/** 1.1: Adriyatik Denizi'nden Büyük Çin Seddi'ne Türk Dünyası — 11,2M km² & 250M nüfus */
function ScopeMapScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const countries = useProjectedCountries(EURASIA_BOUNDS, 1280, 560);
  const t = frame.currentTimeSec;
  const sid = frame.sentence?.id ?? '';
  const isPart2 = sid === 'c1-scope-2';

  const sweep = isPart2
    ? 0.55 + 0.45 * easeOutCubic(progress)
    : 0.35 + 0.3 * easeOutCubic(progress);

  const areaReveal = isPart2
    ? phraseProgress(frame, '11,2 milyon', 0.32, 0.62)
    : 0;
  const popReveal = isPart2
    ? phraseProgress(frame, '250 milyonluk', 0.58, 0.88)
    : 0;

  const [adrX, adrY] = projectGeo(19.2, 42.5, EURASIA_BOUNDS, 1280, 560);
  const [wallX, wallY] = projectGeo(108.5, 40.2, EURASIA_BOUNDS, 1280, 560);
  const [midX, midY] = projectGeo(63, 47.5, EURASIA_BOUNDS, 1280, 560);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #F2ECE0 0%, #E7DFD0 60%, #DDD3C1 100%)',
        padding: '2.2cqw 3.2cqw 1.6cqw',
      }}
    >
      <div className="relative z-10 flex items-end justify-between" style={{ gap: '1cqw' }}>
        <div>
          <div
            className="font-extrabold uppercase tracking-[0.18em] text-[#0F766E]"
            style={{ fontSize: '0.95cqw' }}
          >
            Bölüm 01 · Coğrafi Kapsam
          </div>
          <h3
            className="font-black text-[#1C1917] leading-tight"
            style={{ fontSize: '2.3cqw' }}
          >
            Adriyatik Denizi’nden Büyük Çin Seddi’ne
          </h3>
        </div>
        <div className="flex items-center" style={{ gap: '0.8cqw' }}>
          <div
            className="rounded-xl border-2 border-[#0F766E]/50 bg-[#FAF7F2]/95 font-black text-[#0F766E] shadow-sm"
            style={{
              padding: '0.45cqw 1.05cqw',
              fontSize: '1.18cqw',
              opacity: isPart2 ? 0.68 + 0.32 * areaReveal : 0.68,
            }}
          >
            11,2 Milyon km²
          </div>
          <div
            className="rounded-xl border-2 border-[#B45309]/50 bg-[#FEF3C7]/95 font-black text-[#92400E] shadow-sm"
            style={{
              padding: '0.45cqw 1.05cqw',
              fontSize: '1.18cqw',
              opacity: isPart2 ? 0.68 + 0.32 * popReveal : 0.68,
            }}
          >
            250 Milyon Nüfus
          </div>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-2xl border border-[#1C1917]/12 bg-[#D9E3E0]/55 mt-2">
        <CinematicCameraLayer
          preset={isPart2 ? 'pan-right' : 'zoom-in'}
          progress={progress}
          className="w-full h-full"
        >
          <svg
            viewBox="0 0 1280 560"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="c1Corridor" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B45309" />
                <stop offset="50%" stopColor="#0F766E" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>

            {/* Meridian / parallel grid */}
            <g stroke="#57534E" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 6">
              {[20, 40, 60, 80, 100].map((lon) => {
                const [x] = projectGeo(lon, 40, EURASIA_BOUNDS, 1280, 560);
                return <line key={lon} x1={x} y1="0" x2={x} y2="560" />;
              })}
              {[30, 40, 50, 60].map((lat) => {
                const [, y] = projectGeo(50, lat, EURASIA_BOUNDS, 1280, 560);
                return <line key={lat} x1="0" y1={y} x2="1280" y2={y} />;
              })}
            </g>

            {/* Real Natural Earth countries */}
            <g>
              {countries.map((c) => {
                const isInd = INDEPENDENT_TURKIC_NAMES.has(c.nameEn);
                const isOther = OTHER_STATE_TURKIC_NAMES.has(c.nameEn);
                return (
                  <path
                    key={c.id}
                    d={c.d}
                    fill={isInd ? '#0F766E' : isOther ? '#D97706' : '#E7E0D2'}
                    fillOpacity={isInd ? 0.8 : isOther ? 0.34 : 0.94}
                    stroke={isInd ? '#064E3B' : '#9C8F78'}
                    strokeWidth={isInd ? 1.8 : 0.9}
                  />
                );
              })}
            </g>

            {/* East-West Corridor Span Curve */}
            <path
              d={`M ${adrX} ${adrY} Q ${midX} ${midY - 125} ${wallX} ${wallY}`}
              fill="none"
              stroke="url(#c1Corridor)"
              strokeWidth="6"
              strokeDasharray="1400"
              strokeDashoffset={1400 * (1 - sweep)}
              strokeLinecap="round"
            />

            {/* Animated pulse dot traveling along corridor */}
            <circle
              cx={adrX + (wallX - adrX) * ((t * 0.18) % 1)}
              cy={
                (1 - ((t * 0.18) % 1)) * (1 - ((t * 0.18) % 1)) * adrY +
                2 * (1 - ((t * 0.18) % 1)) * ((t * 0.18) % 1) * (midY - 125) +
                ((t * 0.18) % 1) * ((t * 0.18) % 1) * wallY
              }
              r="7.5"
              fill="#F59E0B"
              stroke="#FAF7F2"
              strokeWidth="2.5"
            />

            {/* Endpoints with opaque pills */}
            <g transform={`translate(${adrX} ${adrY})`}>
              <circle r={11 + wave(t, 2.5) * 2.5} fill="#B45309" fillOpacity="0.24" />
              <circle r="6" fill="#B45309" stroke="#FAF7F2" strokeWidth="2" />
              <rect x="-58" y="14" width="166" height="32" rx="10" fill="#FAF7F2" stroke="#B45309" strokeWidth="2" />
              <text x="25" y="35" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="900">
                Adriyatik Denizi
              </text>
            </g>

            <g transform={`translate(${wallX} ${wallY})`}>
              <circle r={11 + wave(t, 2.5, 1.4) * 2.5} fill="#1D4ED8" fillOpacity="0.24" />
              <circle r="6" fill="#1D4ED8" stroke="#FAF7F2" strokeWidth="2" />
              <rect x="-126" y="14" width="166" height="32" rx="10" fill="#FAF7F2" stroke="#1D4ED8" strokeWidth="2" />
              <text x="-43" y="35" textAnchor="middle" fill="#1E3A8A" fontSize="14.5" fontWeight="900">
                Büyük Çin Seddi
              </text>
            </g>

            {/* Center bridge badge */}
            <g transform={`translate(${midX} ${midY - 72})`}>
              <rect x="-165" y="-22" width="330" height="44" rx="14" fill="#FAF7F2" stroke="#0F766E" strokeWidth="2.2" />
              <text y="6" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900">
                Ortak Dil · Ortak Tarih · Ortak Kültür
              </text>
            </g>
          </svg>
        </CinematicCameraLayer>
      </div>
    </div>
  );
}

/** 1.2: Siyasi yapılarına göre 3 grup */
function PoliticalGroupsScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const countries = useProjectedCountries(EURASIA_BOUNDS, 980, 540);
  const sid = frame.sentence?.id ?? '';
  const activeGroup = sid === 'c1-groups-1' ? 1 : sid === 'c1-groups-2' ? 2 : 3;

  const groupCards = [
    {
      num: 1,
      title: 'Bağımsız Türk Devletleri',
      color: '#0F766E',
      bg: '#CCFBF1',
      list: 'Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan, Türkmenistan, KKTC',
    },
    {
      num: 2,
      title: 'Özerk Türk Toplulukları',
      color: '#1D4ED8',
      bg: '#DBEAFE',
      list: 'Gagavuz Yeri, Tataristan, Başkurdistan, Altay, Sincan Uygur Özerk Bölgesi',
    },
    {
      num: 3,
      title: 'Farklı Devletlerdeki Türk Nüfus',
      color: '#B45309',
      bg: '#FEF3C7',
      list: 'Bulgaristan, Yunanistan, Kosova, Irak, İran',
    },
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #F2ECE0 0%, #E7DFD0 60%, #DDD3C1 100%)',
        padding: '2.1cqw 3cqw 1.6cqw',
      }}
    >
      <div className="relative z-10">
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#0F766E]"
          style={{ fontSize: '0.95cqw' }}
        >
          Bölüm 01 · Siyasi Yapılara Göre
        </div>
        <h3
          className="font-black text-[#1C1917] leading-tight"
          style={{ fontSize: '2.25cqw' }}
        >
          Türk Dünyasında Üç Farklı Grup
        </h3>
      </div>

      <div
        className="relative z-10 flex-1 min-h-0 items-stretch"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 8fr) minmax(0, 4fr)',
          gap: '1.3cqw',
          marginTop: '0.9cqw',
        }}
      >
        {/* Left: Real Map */}
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: '1.2cqw',
            border: '2px solid rgba(28, 25, 23, 0.14)',
            backgroundColor: 'rgba(217, 227, 224, 0.65)',
          }}
        >
          <svg viewBox="0 0 980 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {countries.map((c) => {
              const isInd = INDEPENDENT_TURKIC_NAMES.has(c.nameEn);
              const isOther = OTHER_STATE_TURKIC_NAMES.has(c.nameEn);
              let fill = '#E9E2D4';
              let fillOpacity = 0.92;
              let stroke = '#A39782';
              let strokeWidth = 0.9;
              if (isInd) {
                fill = '#0F766E';
                fillOpacity = activeGroup === 1 ? 0.92 : 0.62;
                stroke = '#064E3B';
                strokeWidth = activeGroup === 1 ? 2.1 : 1.2;
              } else if (isOther) {
                fill = '#B45309';
                fillOpacity = activeGroup === 3 ? 0.88 : 0.36;
                stroke = '#78350F';
                strokeWidth = activeGroup === 3 ? 2.1 : 1.1;
              }
              return (
                <path
                  key={c.id}
                  d={c.d}
                  fill={fill}
                  fillOpacity={fillOpacity}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
              );
            })}

            {/* Autonomous Turkic pins (Group 2) */}
            {AUTONOMOUS_TURKIC_POINTS.map((pt) => {
              const [px, py] = projectGeo(pt.lon, pt.lat, EURASIA_BOUNDS, 980, 540);
              const show = activeGroup >= 2;
              const pillW = Math.max(108, pt.name.length * 8.6 + 26);
              return (
                <g key={pt.name} opacity={show ? 1 : 0.65}>
                  <circle
                    cx={px}
                    cy={py}
                    r={activeGroup === 2 ? 11 : 7}
                    fill="#1D4ED8"
                    fillOpacity="0.28"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r="5.5"
                    fill="#1D4ED8"
                    stroke="#FAF7F2"
                    strokeWidth="2"
                  />
                  <rect
                    x={px + pt.labelDx - pillW / 2}
                    y={py + pt.labelDy - 12}
                    width={pillW}
                    height="24"
                    rx="8"
                    fill="#FAF7F2"
                    stroke="#1D4ED8"
                    strokeWidth="1.6"
                  />
                  <text
                    x={px + pt.labelDx}
                    y={py + pt.labelDy + 4}
                    textAnchor="middle"
                    fill="#1E3A8A"
                    fontSize="12"
                    fontWeight="800"
                  >
                    {pt.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: 3 stacked legend/group cards */}
        <div className="flex flex-col justify-between" style={{ gap: '0.85cqw' }}>
          {groupCards.map((g) => {
            const isActive = g.num === activeGroup;
            const pulse = isActive ? easeOutCubic(segProgress(progress, 0, 0.35)) : 0;
            return (
              <div
                key={g.num}
                className="flex-1 flex flex-col justify-center rounded-2xl border-2 transition-colors"
                style={{
                  borderColor: isActive ? g.color : `${g.color}38`,
                  backgroundColor: isActive ? g.bg : '#FAF7F2',
                  padding: '0.85cqw 1.05cqw',
                  opacity: isActive ? 1 : 0.76,
                  transform: isActive ? `translateX(${-pulse * 0.25}cqw)` : undefined,
                }}
              >
                <div className="flex items-center" style={{ gap: '0.6cqw', marginBottom: '0.3cqw' }}>
                  <span
                    className="inline-block rounded-full shrink-0"
                    style={{ width: '0.9cqw', height: '0.9cqw', backgroundColor: g.color }}
                  />
                  <span
                    className="font-black text-[#1C1917] leading-tight"
                    style={{ fontSize: '1.16cqw' }}
                  >
                    {g.num}. {g.title}
                  </span>
                </div>
                <p
                  className="font-semibold text-[#44403C] leading-snug"
                  style={{ fontSize: '0.98cqw' }}
                >
                  {g.list}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** 1.3: Atatürk'ün 1933 öngörüsü ve 1991'de Türkiye'nin ilk tanıması */
function AtaturkBridgeScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const countries = useProjectedCountries(
    { minLon: 25, maxLon: 82, minLat: 34, maxLat: 56 },
    560,
    300,
  );
  const t = frame.currentTimeSec;
  const is1991 = frame.sentence?.id === 'c1-history-2';
  const bridgeDraw = is1991 ? easeOutCubic(progress) : 0.25 + 0.15 * wave(t, 1.2);

  const miniBounds = { minLon: 25, maxLon: 82, minLat: 34, maxLat: 56 };
  const [ankX, ankY] = projectGeo(32.85, 39.93, miniBounds, 560, 300);
  const capitals: Array<[string, number, number]> = [
    ['Bakü', 49.87, 40.4],
    ['Aşkabat', 58.38, 37.96],
    ['Taşkent', 69.24, 41.3],
    ['Astana', 71.43, 51.16],
    ['Bişkek', 74.59, 42.87],
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 40%, #F4EEE2 0%, #E7DFCF 60%, #D9CFC0 100%)',
        padding: '2.2cqw 3.2cqw 1.8cqw',
      }}
    >
      <div className="relative z-10">
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#B45309]"
          style={{ fontSize: '0.95cqw' }}
        >
          Bölüm 01 · Tarihsel Öngörü ve Manevi Köprüler
        </div>
        <h3
          className="font-black text-[#1C1917] leading-tight"
          style={{ fontSize: '2.3cqw' }}
        >
          1933’ten 1991’e: İlk Tanıyan Devlet Türkiye
        </h3>
      </div>

      <div
        className="relative z-10 flex-1 min-h-0 items-center"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 4fr) minmax(0, 8fr)',
          gap: '1.8cqw',
          marginTop: '0.8cqw',
        }}
      >
        {/* Left: Framed Archival Photo of Atatürk */}
        <div className="flex flex-col items-center">
          <div
            className="w-full overflow-hidden"
            style={{
              aspectRatio: '4 / 4.2',
              maxHeight: '28cqw',
              borderRadius: '1.2cqw',
              border: '4px solid rgba(180, 83, 9, 0.6)',
              backgroundColor: '#D9CFC0',
            }}
          >
            <img
              src={ATATURK_PHOTO}
              alt="Mustafa Kemal Atatürk arşiv fotoğrafı"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
              onError={(e) => {
                if (e.currentTarget.dataset.fallbackApplied) return;
                e.currentTarget.dataset.fallbackApplied = '1';
                e.currentTarget.src = ATATURK_LOCAL_PATH;
              }}
            />
          </div>
          <div
            className="rounded-full bg-[#FAF7F2] font-black text-[#92400E]"
            style={{
              marginTop: '0.7cqw',
              padding: '0.3cqw 1cqw',
              fontSize: '1.02cqw',
              border: '1px solid rgba(180, 83, 9, 0.4)',
            }}
          >
            Mustafa Kemal Atatürk · 1933
          </div>
        </div>

        {/* Right: Timeline bridge 1933 -> 1991 + Real Mini Map */}
        <div className="flex flex-col justify-between h-full" style={{ gap: '1cqw' }}>
          {/* 1933 / 1991 bridge bar */}
          <div className="grid grid-cols-2" style={{ gap: '1.1cqw' }}>
            <div
              className="rounded-2xl border-2 bg-[#FAF7F2] shadow-sm"
              style={{
                borderColor: !is1991 ? '#B45309' : '#B4530944',
                padding: '0.9cqw 1.2cqw',
              }}
            >
              <div className="font-black text-[#B45309]" style={{ fontSize: '1.55cqw' }}>
                1933
              </div>
              <div className="font-bold text-[#1C1917] leading-snug" style={{ fontSize: '1.05cqw' }}>
                Dil, inanç ve tarih gibi manevi köprüleri sağlam tutma öğüdü
              </div>
            </div>
            <div
              className="rounded-2xl border-2 shadow-sm"
              style={{
                borderColor: is1991 ? '#0F766E' : '#0F766E44',
                backgroundColor: is1991 ? '#CCFBF1' : '#FAF7F2',
                padding: '0.9cqw 1.2cqw',
              }}
            >
              <div className="font-black text-[#0F766E]" style={{ fontSize: '1.55cqw' }}>
                1991
              </div>
              <div className="font-bold text-[#1C1917] leading-snug" style={{ fontSize: '1.05cqw' }}>
                Bağımsız Türk cumhuriyetlerini ilk tanıyan devlet Türkiye oldu
              </div>
            </div>
          </div>

          {/* Real mini map showing diplomatic bridges radiating from Ankara */}
          <div className="flex-1 min-h-0 overflow-hidden rounded-2xl border-2 border-[#0F766E]/35 bg-[#D9E3E0]/65">
            <svg viewBox="0 0 560 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {countries.map((c) => {
                const isInd = INDEPENDENT_TURKIC_NAMES.has(c.nameEn);
                return (
                  <path
                    key={c.id}
                    d={c.d}
                    fill={c.nameEn === 'Turkey' ? '#B91C1C' : isInd ? '#0F766E' : '#E9E2D4'}
                    fillOpacity={c.nameEn === 'Turkey' ? 0.85 : isInd ? 0.78 : 0.92}
                    stroke={isInd ? '#064E3B' : '#A39782'}
                    strokeWidth={isInd ? 1.5 : 0.8}
                  />
                );
              })}

              {/* Animated radiating bridges from Ankara */}
              {capitals.map(([name, lon, lat], i) => {
                const [cx, cy] = projectGeo(lon, lat, miniBounds, 560, 300);
                const mx = (ankX + cx) / 2;
                const my = Math.min(ankY, cy) - 24 - i * 4;
                return (
                  <g key={name}>
                    <path
                      d={`M ${ankX} ${ankY} Q ${mx} ${my} ${cx} ${cy}`}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="3"
                      strokeDasharray="400"
                      strokeDashoffset={400 * (1 - Math.min(1, bridgeDraw))}
                      strokeLinecap="round"
                    />
                    <circle cx={cx} cy={cy} r="5" fill="#FAF7F2" stroke="#0F766E" strokeWidth="2.4" />
                    <rect
                      x={cx - 32}
                      y={cy + 8}
                      width="64"
                      height="18"
                      rx="6"
                      fill="#FAF7F2"
                      stroke="#0F766E"
                      strokeWidth="1.2"
                    />
                    <text
                      x={cx}
                      y={cy + 21}
                      textAnchor="middle"
                      fill="#064E3B"
                      fontSize="10.5"
                      fontWeight="800"
                    >
                      {name}
                    </text>
                  </g>
                );
              })}

              <g transform={`translate(${ankX} ${ankY})`}>
                <circle r={9 + wave(t, 2.5) * 2} fill="#B91C1C" fillOpacity="0.25" />
                <circle r="6" fill="#FAF7F2" stroke="#B91C1C" strokeWidth="2.8" />
                <rect x="-36" y="10" width="72" height="20" rx="6" fill="#B91C1C" />
                <text y="24" textAnchor="middle" fill="#FAF7F2" fontSize="11.5" fontWeight="900">
                  Ankara
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
