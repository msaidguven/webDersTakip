'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_DETAILS, VIDEO_META } from '../data';
import { easeOutBack, easeOutCubic, segProgress, wave } from '../sceneUtils';
import {
  EURASIA_BOUNDS,
  INDEPENDENT_TURKIC_NAMES,
  projectGeo,
  useProjectedCountries,
} from './TurkicMap';

const INTRO_MAP_BOUNDS = {
  minLon: 12,
  maxLon: 112,
  minLat: 22,
  maxLat: 71,
};

function EurasiaBackdrop({
  t,
  highlightSweep = 1,
  bounds = EURASIA_BOUNDS,
  arcLift = 125,
}: {
  t: number;
  highlightSweep?: number;
  bounds?: typeof EURASIA_BOUNDS;
  arcLift?: number;
}) {
  const countries = useProjectedCountries(bounds, 1280, 720);
  const [adriaticX, adriaticY] = projectGeo(19.2, 42.5, bounds, 1280, 720);
  const [wallX, wallY] = projectGeo(108.5, 40.2, bounds, 1280, 720);
  const [ankaraX, ankaraY] = projectGeo(32.85, 39.93, bounds, 1280, 720);
  const [bakuX, bakuY] = projectGeo(49.87, 40.4, bounds, 1280, 720);
  const [astanaX, astanaY] = projectGeo(71.43, 51.16, bounds, 1280, 720);
  const [tashX, tashY] = projectGeo(69.24, 41.3, bounds, 1280, 720);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="absolute inset-0 h-full w-full pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silkArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="50%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* Subtle meridian & parallel graticule */}
      <g stroke="#57534E" strokeOpacity="0.1" strokeWidth="1">
        {[20, 40, 60, 80, 100].map((lon) => {
          const [x] = projectGeo(lon, 40, bounds, 1280, 720);
          return <line key={`lon-${lon}`} x1={x} y1="0" x2={x} y2="720" />;
        })}
        {[30, 40, 50, 60].map((lat) => {
          const [, y] = projectGeo(50, lat, bounds, 1280, 720);
          return <line key={`lat-${lat}`} x1="0" y1={y} x2="1280" y2={y} />;
        })}
      </g>

      {/* Real Eurasia landmass */}
      <g>
        {countries.map((c) => {
          const isInd = INDEPENDENT_TURKIC_NAMES.has(c.nameEn);
          return (
            <path
              key={c.id}
              d={c.d}
              fill={isInd ? '#0F766E' : '#CFC5B2'}
              fillOpacity={isInd ? 0.24 : 0.42}
              stroke={isInd ? '#0F766E' : '#9C8F78'}
              strokeOpacity={isInd ? 0.55 : 0.42}
              strokeWidth={isInd ? 1.5 : 0.9}
            />
          );
        })}
      </g>

      {/* Sweeping cultural corridor arc */}
      <path
        d={`M ${adriaticX} ${adriaticY} Q ${(adriaticX + wallX) * 0.5} ${adriaticY - arcLift} ${wallX} ${wallY}`}
        fill="none"
        stroke="url(#silkArcGrad)"
        strokeWidth="4.5"
        strokeDasharray="1400"
        strokeDashoffset={1400 * (1 - highlightSweep)}
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Glowing city links */}
      <g opacity={highlightSweep * 0.85}>
        <line x1={ankaraX} y1={ankaraY} x2={bakuX} y2={bakuY} stroke="#B45309" strokeWidth="2.4" strokeDasharray="6 6" strokeDashoffset={-t * 28} />
        <line x1={bakuX} y1={bakuY} x2={astanaX} y2={astanaY} stroke="#0F766E" strokeWidth="2.2" strokeDasharray="6 6" strokeDashoffset={-t * 28} />
        <line x1={bakuX} y1={bakuY} x2={tashX} y2={tashY} stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="6 6" strokeDashoffset={-t * 28} />
        {[
          [adriaticX, adriaticY, '#B45309'],
          [ankaraX, ankaraY, '#B91C1C'],
          [bakuX, bakuY, '#0F766E'],
          [astanaX, astanaY, '#0F766E'],
          [tashX, tashY, '#1D4ED8'],
          [wallX, wallY, '#1D4ED8'],
        ].map(([cx, cy, color], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy})`}>
            <circle r={9 + wave(t, 2.2, idx) * 2.5} fill={String(color)} fillOpacity="0.22" />
            <circle r="4.5" fill={String(color)} stroke="#FAF7F2" strokeWidth="1.8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function IntroScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const arcReveal = 0.45 + 0.55 * easeOutCubic(segProgress(progress, 0, 0.7));
  const titleIn = easeOutCubic(segProgress(progress, 0, 0.4));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-start overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #F3EEE3 0%, #E7DFCF 58%, #D9CFBD 100%)',
        padding: '2.5cqw 4cqw',
      }}
    >
      <EurasiaBackdrop
        t={t}
        highlightSweep={arcReveal}
        bounds={INTRO_MAP_BOUNDS}
        arcLift={95}
      />

      {/* Top badge */}
      <div className="relative z-10 flex items-center justify-between">
        <div
          className="inline-flex items-center rounded-full border border-[#0F766E]/40 bg-[#FAF7F2]/95 font-extrabold uppercase tracking-[0.14em] text-[#0F766E] shadow-sm"
          style={{ padding: '0.45cqw 1.3cqw', fontSize: '1.05cqw', gap: '0.65cqw' }}
        >
          <span
            className="inline-block rounded-full bg-[#0F766E]"
            style={{ width: '0.6cqw', height: '0.6cqw' }}
          />
          {VIDEO_META.grade} · {VIDEO_META.lesson}
        </div>
        <div
          className="rounded-full border border-[#B45309]/35 bg-[#FEF3C7]/95 font-bold text-[#92400E] shadow-sm"
          style={{ padding: '0.42cqw 1.2cqw', fontSize: '1.02cqw' }}
        >
          Ünite: {VIDEO_META.unit}
        </div>
      </div>

      {/* Upper-band hero title (clean corridor above map arc and city links) */}
      <div
        className="relative z-10 flex flex-col items-start max-w-[74%]"
        style={{
          marginTop: '1.3cqw',
          opacity: 0.78 + 0.22 * titleIn,
          transform: `translateY(${(1 - titleIn) * 0.9}cqw)`,
        }}
      >
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#B45309]"
          style={{ fontSize: '1.05cqw', marginBottom: '0.4cqw' }}
        >
          Adriyatik Denizi’nden Büyük Çin Seddi’ne
        </div>
        <h1
          className="font-black leading-[1.08] text-[#1C1917]"
          style={{
            fontSize: '3.55cqw',
            textShadow: '0 2px 10px rgba(243, 238, 227, 0.95)',
          }}
        >
          Ülkemizin Türk Dünyasıyla{' '}
          <span style={{ display: 'block', color: '#0F766E' }}>Kültürel İş birlikleri</span>
        </h1>
        <p
          className="font-semibold text-[#44403C] rounded-xl bg-[#FAF7F2]/90 border border-[#1C1917]/10 shadow-sm"
          style={{
            fontSize: '1.2cqw',
            marginTop: '0.75cqw',
            padding: '0.4cqw 0.95cqw',
          }}
        >
          Ortak dil, tarih ve kültür köprüleri · Kurumlar · Kültür elçileri
        </p>
      </div>

      {/* Bottom 3-chapter roadmap */}
      <div className="relative z-10 mt-auto grid grid-cols-3" style={{ gap: '1.4cqw' }}>
        {[1, 2, 3].map((id, i) => {
          const ch = CHAPTER_DETAILS[id];
          const cardIn = easeOutCubic(segProgress(progress, 0.12 + i * 0.1, 0.55 + i * 0.1));
          return (
            <div
              key={id}
              className="rounded-2xl border bg-[#FAF7F2]/95 shadow-sm flex items-center"
              style={{
                borderColor: `${ch.accent}44`,
                padding: '1cqw 1.3cqw',
                gap: '0.9cqw',
                opacity: 0.85 + 0.15 * cardIn,
              }}
            >
              <div
                className="flex shrink-0 items-center justify-center rounded-xl font-black text-[#FAF7F2]"
                style={{
                  backgroundColor: ch.accent,
                  width: '2.9cqw',
                  height: '2.9cqw',
                  fontSize: '1.25cqw',
                }}
              >
                0{id}
              </div>
              <div className="min-w-0">
                <div
                  className="font-extrabold uppercase tracking-wider"
                  style={{ color: ch.accent, fontSize: '0.9cqw' }}
                >
                  {ch.label}
                </div>
                <div
                  className="font-extrabold text-[#1C1917] leading-tight truncate"
                  style={{ fontSize: '1.2cqw' }}
                >
                  {ch.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ChapterBumper({ chapterId, progress }: { chapterId: number; progress: number }) {
  const ch = CHAPTER_DETAILS[chapterId];
  if (!ch) return null;
  const popIn = easeOutBack(segProgress(progress, 0, 0.45));
  const lineGrow = easeOutCubic(segProgress(progress, 0.08, 0.65));

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 50% 45%, #F4EFE5 0%, #E7DFD0 60%, #D9CFC0 100%)`,
      }}
    >
      {/* Subtle geometric Seljuk-inspired 8-pointed star watermark */}
      <svg
        viewBox="0 0 1280 720"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{ opacity: 0.09 }}
      >
        <g transform="translate(640 360)" fill="none" stroke={ch.accent} strokeWidth="2.5">
          <rect x="-190" y="-190" width="380" height="380" rx="8" />
          <rect x="-190" y="-190" width="380" height="380" rx="8" transform="rotate(45)" />
          <circle r="310" strokeDasharray="10 12" />
          <circle r="355" strokeWidth="1.2" />
        </g>
      </svg>

      <div
        className="relative z-10 flex flex-col items-center text-center max-w-[78%]"
        style={{ transform: `scale(${0.92 + 0.08 * popIn})` }}
      >
        <div
          className="rounded-full font-black uppercase tracking-[0.22em] text-[#FAF7F2] shadow-sm"
          style={{
            backgroundColor: ch.accent,
            padding: '0.55cqw 1.8cqw',
            fontSize: '1.15cqw',
            marginBottom: '1.4cqw',
          }}
        >
          {ch.label}
        </div>
        <h2
          className="font-black text-[#1C1917] leading-[1.15]"
          style={{ fontSize: '4.1cqw' }}
        >
          {ch.title}
        </h2>
        <div
          className="rounded-full"
          style={{
            height: '0.35cqw',
            width: `${4 + 14 * lineGrow}cqw`,
            backgroundColor: ch.accent,
            margin: '1.3cqw 0',
          }}
        />
        <p
          className="font-bold text-[#44403C]"
          style={{ fontSize: '1.65cqw' }}
        >
          {ch.subtitle}
        </p>
      </div>
    </div>
  );
}

export function OutroScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const fade = easeOutCubic(segProgress(progress, 0, 0.55));

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #F2ECE0 0%, #E5DCCB 58%, #D4C8B4 100%)',
        padding: '3cqw 5cqw',
      }}
    >
      <EurasiaBackdrop t={t} highlightSweep={0.85 + 0.15 * fade} />

      <div
        className="relative z-10 flex flex-col items-center text-center rounded-3xl border-2 border-[#0F766E]/35 bg-[#FAF7F2]/95 shadow-lg max-w-[78%]"
        style={{ padding: '2.8cqw 3.8cqw' }}
      >
        <div
          className="rounded-full bg-[#0F766E] text-[#FAF7F2] font-extrabold uppercase tracking-[0.18em]"
          style={{ fontSize: '1.05cqw', padding: '0.45cqw 1.4cqw', marginBottom: '1cqw' }}
        >
          Büyük Resim · Ders Tamamlandı
        </div>
        <h2
          className="font-black text-[#1C1917] leading-tight"
          style={{ fontSize: '3.2cqw' }}
        >
          Ortak Dil, Tarih ve Kültür Köprüleri
        </h2>
        <div
          className="grid grid-cols-3 w-full"
          style={{ gap: '1.2cqw', marginTop: '1.8cqw' }}
        >
          {[
            { label: 'Coğrafya', value: '11,2 M km²', sub: '250 M nüfus', color: '#0F766E' },
            { label: 'Kurumlar & Hat', value: 'TDT · TİKA · YTB', sub: 'Demir İpek Yolu', color: '#1D4ED8' },
            { label: 'Kültür Elçileri', value: 'Bilim · Sanat · Spor', sub: 'AKM & TÜRKSOY', color: '#B45309' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border bg-[#F5F0E6]"
              style={{ borderColor: `${item.color}40`, padding: '1.1cqw 1cqw' }}
            >
              <div
                className="font-extrabold uppercase tracking-wider"
                style={{ color: item.color, fontSize: '0.9cqw' }}
              >
                {item.label}
              </div>
              <div
                className="font-black text-[#1C1917]"
                style={{ fontSize: '1.45cqw', marginTop: '0.3cqw' }}
              >
                {item.value}
              </div>
              <div
                className="font-semibold text-[#57534E]"
                style={{ fontSize: '1.02cqw', marginTop: '0.15cqw' }}
              >
                {item.sub}
              </div>
            </div>
          ))}
        </div>
        <p
          className="font-bold text-[#44403C]"
          style={{ fontSize: '1.25cqw', marginTop: '1.5cqw' }}
        >
          Bir sonraki derste görüşmek üzere!
        </p>
      </div>
    </div>
  );
}
