'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { resolveMediaAssetUrl } from '@/app/src/lib/mediaArchive';
import { easeOutCubic, phraseProgress, wave } from '../sceneUtils';
import {
  BTK_BOUNDS,
  EURASIA_BOUNDS,
  projectGeo,
  TDT_FOUNDING_NAMES,
  useProjectedCountries,
} from './TurkicMap';

const BAKU_LOCAL_PATH = '/video-assets/ulkemize-komsu-devletler/city-baku.jpg';
const BAKU_PHOTO = resolveMediaAssetUrl(BAKU_LOCAL_PATH);

export function Chapter2Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  if (cue === 'c2-tdt') {
    return <TdtEvolutionScene frame={frame} progress={progress} />;
  }
  if (cue === 'c2-institutions') {
    return <InstitutionsHubScene frame={frame} progress={progress} />;
  }
  return <DemirIpekYoluScene frame={frame} progress={progress} />;
}

/** 2.1: TDT (2009 -> 2021), 5 Asıl Üye, Celal-Abad 2025, 34 Harfli Ortak Türk Alfabesi */
function TdtEvolutionScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const countries = useProjectedCountries(EURASIA_BOUNDS, 780, 440);
  const t = frame.currentTimeSec;
  const sid = frame.sentence?.id ?? '';
  const isPart2 = sid === 'c2-tdt-2';
  const isPart3 = sid === 'c2-tdt-3';

  const celalReveal = isPart2
    ? phraseProgress(frame, 'Celal-Abad', 0.45, 0.85)
    : isPart3
      ? 1
      : 0;
  const alphaReveal = isPart3
    ? phraseProgress(frame, '34 harften', 0.25, 0.72)
    : 0;

  const [celalX, celalY] = projectGeo(72.99, 40.93, EURASIA_BOUNDS, 780, 440);
  const members: Array<[string, number, number]> = [
    ['Türkiye', 32.85, 39.93],
    ['Azerbaycan', 49.87, 40.4],
    ['Kazakistan', 66.92, 48.02],
    ['Özbekistan', 64.59, 41.38],
    ['Kırgızistan', 74.59, 42.87],
  ];

  const sampleLetters = ['A', 'B', 'Ç', 'Ğ', 'İ', 'Ö', 'Ş', 'Ü', 'Ə', 'Ñ', 'Q', 'W'];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 40%, #EFF2F7 0%, #E0E5EE 58%, #CFD7E4 100%)',
        padding: '2.1cqw 3cqw 1.6cqw',
      }}
    >
      <div className="relative z-10 flex items-end justify-between" style={{ gap: '1cqw' }}>
        <div>
          <div
            className="font-extrabold uppercase tracking-[0.18em] text-[#1D4ED8]"
            style={{ fontSize: '0.95cqw' }}
          >
            Bölüm 02 · Uluslararası Çatı Kuruluş
          </div>
          <h3
            className="font-black text-[#0F172A] leading-tight"
            style={{ fontSize: '2.25cqw' }}
          >
            Türk Devletleri Teşkilatı (TDT)
          </h3>
        </div>
        <div
          className="rounded-xl border-2 border-[#1D4ED8]/45 bg-[#FAF7F2] font-black text-[#1E3A8A]"
          style={{ padding: '0.4cqw 1.1cqw', fontSize: '1.15cqw' }}
        >
          2009 Konsey → 2021 TDT
        </div>
      </div>

      <div
        className="relative z-10 flex-1 min-h-0 items-stretch"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 7fr) minmax(0, 5fr)',
          gap: '1.3cqw',
          marginTop: '0.9cqw',
        }}
      >
        {/* Left: Real TDT Member Map */}
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: '1.2cqw',
            border: '2px solid rgba(29, 78, 216, 0.3)',
            backgroundColor: 'rgba(220, 231, 238, 0.78)',
          }}
        >
          <svg viewBox="0 0 780 440" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {countries.map((c) => {
              const isMember = TDT_FOUNDING_NAMES.has(c.nameEn);
              return (
                <path
                  key={c.id}
                  d={c.d}
                  fill={isMember ? '#1D4ED8' : '#E5E0D5'}
                  fillOpacity={isMember ? 0.78 : 0.92}
                  stroke={isMember ? '#1E3A8A' : '#94A3B8'}
                  strokeWidth={isMember ? 1.8 : 0.8}
                />
              );
            })}

            {/* Constellation links between the 5 full members */}
            <g stroke="#F59E0B" strokeWidth="2.8" strokeDasharray="7 6" strokeDashoffset={-t * 24}>
              {members.slice(0, -1).map((m, i) => {
                const [x1, y1] = projectGeo(m[1], m[2], EURASIA_BOUNDS, 780, 440);
                const [x2, y2] = projectGeo(members[i + 1][1], members[i + 1][2], EURASIA_BOUNDS, 780, 440);
                return <line key={m[0]} x1={x1} y1={y1} x2={x2} y2={y2} />;
              })}
            </g>

            {members.map(([name, lon, lat]) => {
              const [mx, my] = projectGeo(lon, lat, EURASIA_BOUNDS, 780, 440);
              return (
                <g key={name}>
                  <circle cx={mx} cy={my} r="5.5" fill="#FAF7F2" stroke="#1E3A8A" strokeWidth="2.4" />
                  <rect
                    x={mx - 42}
                    y={my - 28}
                    width="84"
                    height="20"
                    rx="7"
                    fill="#FAF7F2"
                    stroke="#1D4ED8"
                    strokeWidth="1.4"
                  />
                  <text
                    x={mx}
                    y={my - 14}
                    textAnchor="middle"
                    fill="#1E3A8A"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {name}
                  </text>
                </g>
              );
            })}

            {/* 2025 Tourism Capital Celal-Abad */}
            <g transform={`translate(${celalX} ${celalY})`} opacity={0.68 + 0.32 * celalReveal}>
              <circle r={12 + wave(t, 2.8) * 3} fill="#D97706" fillOpacity="0.28" />
              <circle r="6.5" fill="#D97706" stroke="#FAF7F2" strokeWidth="2.2" />
              <rect x="-78" y="13" width="156" height="32" rx="9" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
              <text y="33" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="900">
                Celal-Abad · 2025
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Milestones & 34-letter Common Turkic Alphabet wheel */}
        <div className="flex flex-col justify-between" style={{ gap: '0.9cqw' }}>
          <div
            className="rounded-2xl border-2 bg-[#FAF7F2] shadow-sm"
            style={{ borderColor: '#1D4ED840', padding: '1cqw 1.2cqw' }}
          >
            <div className="font-extrabold uppercase tracking-wider text-[#1D4ED8]" style={{ fontSize: '0.9cqw' }}>
              Kuruluş ve İsim Değişikliği
            </div>
            <div className="font-black text-[#0F172A] leading-snug" style={{ fontSize: '1.22cqw', marginTop: '0.25cqw' }}>
              2009: Türk Dili Konuşan Ülkeler İşbirliği Konseyi
            </div>
            <div className="font-black text-[#0F766E] leading-snug" style={{ fontSize: '1.22cqw', marginTop: '0.2cqw' }}>
              2021: Türk Devletleri Teşkilatı (TDT)
            </div>
          </div>

          <div
            className="rounded-2xl border-2 shadow-sm"
            style={{
              borderColor: isPart2 ? '#B45309' : '#B4530945',
              backgroundColor: isPart2 ? '#FEF3C7' : '#FAF7F2',
              padding: '0.95cqw 1.2cqw',
            }}
          >
            <div className="font-extrabold uppercase tracking-wider text-[#92400E]" style={{ fontSize: '0.9cqw' }}>
              2025 Turizm Başkenti
            </div>
            <div className="font-black text-[#1C1917]" style={{ fontSize: '1.3cqw', marginTop: '0.2cqw' }}>
              Celal-Abad (Kırgızistan)
            </div>
          </div>

          <div
            className="flex-1 min-h-0 flex flex-col justify-center rounded-2xl border-2 shadow-sm"
            style={{
              borderColor: isPart3 ? '#0F766E' : '#0F766E45',
              backgroundColor: isPart3 ? '#CCFBF1' : '#FAF7F2',
              padding: '0.95cqw 1.2cqw',
              opacity: 0.72 + 0.28 * (isPart3 ? Math.max(0.5, alphaReveal) : 0.6),
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-black text-[#0F766E]" style={{ fontSize: '1.25cqw' }}>
                Ortak Türk Alfabesi
              </span>
              <span
                className="rounded-full bg-[#0F766E] text-[#FAF7F2] font-black"
                style={{ fontSize: '1.05cqw', padding: '0.22cqw 0.75cqw' }}
              >
                34 Harf
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
                gap: '0.45cqw',
                marginTop: '0.7cqw',
              }}
            >
              {sampleLetters.map((ltr, idx) => (
                <div
                  key={ltr}
                  className="flex items-center justify-center rounded-lg border border-[#0F766E]/40 bg-[#FAF7F2] font-black text-[#064E3B]"
                  style={{
                    height: '2.35cqw',
                    fontSize: '1.15cqw',
                    transform:
                      isPart3 && idx / sampleLetters.length <= alphaReveal + 0.1
                        ? 'scale(1.05)'
                        : undefined,
                  }}
                >
                  {ltr}
                </div>
              ))}
            </div>
            <div
              className="font-semibold text-[#334155] text-right"
              style={{ fontSize: '0.85cqw', marginTop: '0.35cqw' }}
            >
              (Örnek harfler — toplam 34 harf önerisi)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2.2: Yunus Emre Enstitüsü, YTB (2010), TİKA — çok katmanlı vektör illüstrasyonlar */
function InstitutionsHubScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const sid = frame.sentence?.id ?? '';
  const active = sid === 'c2-inst-1' ? 1 : sid === 'c2-inst-2' ? 2 : 3;
  const t = frame.currentTimeSec;
  const rot = (t * 28) % 360;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #EFF2F7 0%, #E0E5EE 58%, #CFD7E4 100%)',
        padding: '2.2cqw 3.2cqw 1.8cqw',
      }}
    >
      <div className="relative z-10">
        <div
          className="font-extrabold uppercase tracking-[0.18em] text-[#1D4ED8]"
          style={{ fontSize: '0.95cqw' }}
        >
          Bölüm 02 · Kültürel ve Kalkınma Kurumları
        </div>
        <h3
          className="font-black text-[#0F172A] leading-tight"
          style={{ fontSize: '2.3cqw' }}
        >
          Türk Dünyasında İş Birliği Yürüten Kuruluşlar
        </h3>
      </div>

      <svg
        viewBox="0 0 1280 510"
        className="relative z-10 w-full flex-1 min-h-0 mt-2"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Connecting arched energy bridge underneath all 3 hubs */}
        <path
          d="M 225 220 Q 640 70 1055 220"
          fill="none"
          stroke="#1D4ED8"
          strokeOpacity="0.28"
          strokeWidth="5"
          strokeDasharray="10 10"
          strokeDashoffset={-t * 36}
        />

        {/* HUB 1: Yunus Emre Enstitüsü */}
        <g transform="translate(220 250)" opacity={active === 1 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-180"
            width="360"
            height="375"
            rx="28"
            fill={active === 1 ? '#CCFBF1' : '#FAF7F2'}
            stroke="#0F766E"
            strokeWidth={active === 1 ? 4 : 2.2}
          />
          {/* Rich illustration: Globe + Open Book + Arch */}
          <g transform="translate(0 -52)">
            <circle r="76" fill="#0F766E" fillOpacity="0.14" stroke="#0F766E" strokeWidth="2.5" />
            <ellipse rx="36" ry="76" fill="none" stroke="#0F766E" strokeWidth="2" strokeDasharray="5 5" />
            <line x1="-76" y1="0" x2="76" y2="0" stroke="#0F766E" strokeWidth="1.8" />
            {/* Open Book */}
            <path d="M -64 26 Q -32 8 0 26 L 0 68 Q -32 52 -64 68 Z" fill="#FAF7F2" stroke="#064E3B" strokeWidth="2.5" />
            <path d="M 64 26 Q 32 8 0 26 L 0 68 Q 32 52 64 68 Z" fill="#FAF7F2" stroke="#064E3B" strokeWidth="2.5" />
            <text x="-32" y="48" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900">A</text>
            <text x="32" y="48" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900">Ç</text>
            {/* Floating letters */}
            <text x="-48" y="-32" textAnchor="middle" fill="#B45309" fontSize="22" fontWeight="900" transform={`translate(0 ${wave(t, 2, 0) * 5})`}>Ğ</text>
            <text x="48" y="-26" textAnchor="middle" fill="#1D4ED8" fontSize="22" fontWeight="900" transform={`translate(0 ${wave(t, 2, 1.5) * 5})`}>Ş</text>
          </g>
          <text y="76" textAnchor="middle" fill="#064E3B" fontSize="22" fontWeight="900">
            Yunus Emre Enstitüsü
          </text>
          <rect x="-128" y="96" width="256" height="36" rx="12" fill="#0F766E" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15.5" fontWeight="800">
            Türkçe Öğretimi · Kültür-Sanat
          </text>
          <text y="162" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
            Yurt dışı kültür merkezleri
          </text>
        </g>

        {/* HUB 2: YTB (2010) */}
        <g transform="translate(640 250)" opacity={active === 2 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-180"
            width="360"
            height="375"
            rx="28"
            fill={active === 2 ? '#DBEAFE' : '#FAF7F2'}
            stroke="#1D4ED8"
            strokeWidth={active === 2 ? 4 : 2.2}
          />
          {/* Rich illustration: Graduation Cap + Rolled Diploma + Student Bridge */}
          <g transform="translate(0 -52)">
            <circle r="76" fill="#1D4ED8" fillOpacity="0.12" />
            {/* Graduation cap */}
            <polygon points="0,-58 76,-22 0,14 -76,-22" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M -42 -4 L -42 28 Q 0 50 42 28 L 42 -4" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2" />
            {/* Tassel */}
            <line x1="62" y1="-15" x2="62" y2="28" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            <circle cx="62" cy="30" r="6" fill="#F59E0B" />
            {/* Diploma scroll */}
            <rect x="-48" y="42" width="96" height="24" rx="12" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
            <rect x="-6" y="42" width="12" height="24" fill="#B91C1C" />
          </g>
          <text y="76" textAnchor="middle" fill="#1E3A8A" fontSize="22" fontWeight="900">
            YTB (2010)
          </text>
          <rect x="-128" y="96" width="256" height="36" rx="12" fill="#1D4ED8" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15.5" fontWeight="800">
            Türkiye Bursları Programı
          </text>
          <text y="162" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
            Uluslararası öğrenci eğitimi
          </text>
        </g>

        {/* HUB 3: TİKA */}
        <g transform="translate(1060 250)" opacity={active === 3 ? 1 : 0.72}>
          <rect
            x="-180"
            y="-180"
            width="360"
            height="375"
            rx="28"
            fill={active === 3 ? '#FEF3C7' : '#FAF7F2'}
            stroke="#B45309"
            strokeWidth={active === 3 ? 4 : 2.2}
          />
          {/* Rich illustration: Rotating Cooperation Gear + Architectural Dome */}
          <g transform="translate(0 -52)">
            <g transform={`rotate(${rot})`}>
              <circle r="54" fill="none" stroke="#B45309" strokeWidth="14" strokeDasharray="16 14" />
            </g>
            <circle r="44" fill="#FAF7F2" stroke="#92400E" strokeWidth="2.5" />
            {/* Restoration Dome Silhouette */}
            <path d="M -28 24 L -28 -2 Q 0 -36 28 -2 L 28 24 Z" fill="#B45309" />
            <rect x="-34" y="20" width="68" height="10" rx="3" fill="#78350F" />
            <line x1="0" y1="-34" x2="0" y2="-46" stroke="#78350F" strokeWidth="3" />
            <circle cx="0" cy="-48" r="4" fill="#D97706" />
          </g>
          <text y="76" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="900">
            TİKA
          </text>
          <rect x="-132" y="96" width="264" height="36" rx="12" fill="#B45309" />
          <text y="120" textAnchor="middle" fill="#FAF7F2" fontSize="15.5" fontWeight="800">
            Kalkınma ve İş Birliği
          </text>
          <text y="162" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
            Balkanlar’dan Türkistan’a
          </text>
        </g>
      </svg>
    </div>
  );
}

/** 2.3: Bakü-Tiflis-Kars Demiryolu Hattı (Demir İpek Yolu) + gerçek Bakü fotoğrafı */
function DemirIpekYoluScene({ frame, progress }: { frame: VideoFrameContext; progress: number }) {
  const countries = useProjectedCountries(BTK_BOUNDS, 780, 440);
  const t = frame.currentTimeSec;
  const trainProg = (t * 0.22 + progress * 0.4) % 1;

  const [karsX, karsY] = projectGeo(43.1, 40.6, BTK_BOUNDS, 780, 440);
  const [tiflisX, tiflisY] = projectGeo(44.8, 41.72, BTK_BOUNDS, 780, 440);
  const [bakuX, bakuY] = projectGeo(49.87, 40.4, BTK_BOUNDS, 780, 440);
  const [kazX, kazY] = projectGeo(59.2, 43.2, BTK_BOUNDS, 780, 440);

  // Piecewise linear train position Kars -> Tiflis -> Bakü
  let tx = karsX;
  let ty = karsY;
  if (trainProg < 0.5) {
    const k = trainProg / 0.5;
    tx = karsX + (tiflisX - karsX) * k;
    ty = karsY + (tiflisY - karsY) * k;
  } else {
    const k = (trainProg - 0.5) / 0.5;
    tx = tiflisX + (bakuX - tiflisX) * k;
    ty = tiflisY + (bakuY - tiflisY) * k;
  }

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 40% 45%, #F2ECE0 0%, #E7DFD0 60%, #D9CFC0 100%)',
        padding: '2.2cqw 3.2cqw 1.7cqw',
      }}
    >
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <div
            className="font-extrabold uppercase tracking-[0.18em] text-[#B91C1C]"
            style={{ fontSize: '0.95cqw' }}
          >
            Bölüm 02 · Ulaşım ve Lojistik Köprüsü
          </div>
          <h3
            className="font-black text-[#1C1917] leading-tight"
            style={{ fontSize: '2.3cqw' }}
          >
            Bakü–Tiflis–Kars: Demir İpek Yolu
          </h3>
        </div>
        <div
          className="rounded-xl border-2 border-[#B91C1C]/45 bg-[#FEF2F2] font-black text-[#991B1B]"
          style={{ padding: '0.4cqw 1.1cqw', fontSize: '1.1cqw' }}
        >
          Ticari &amp; Lojistik Bağlantı
        </div>
      </div>

      <div
        className="relative z-10 flex-1 min-h-0 items-stretch"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 8fr) minmax(0, 4fr)',
          gap: '1.4cqw',
          marginTop: '0.9cqw',
        }}
      >
        {/* Left: Real Regional Map with Animated Rail */}
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: '1.2cqw',
            border: '2px solid rgba(180, 83, 9, 0.4)',
            backgroundColor: 'rgba(215, 228, 232, 0.8)',
          }}
        >
          <CinematicCameraLayer preset="pan-right" progress={easeOutCubic(progress)} className="w-full h-full">
            <svg viewBox="0 0 780 440" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {countries.map((c) => {
                const isCorridor =
                  c.nameEn === 'Turkey' ||
                  c.nameEn === 'Georgia' ||
                  c.nameEn === 'Azerbaijan';
                const isCentralAsia =
                  c.nameEn === 'Kazakhstan' ||
                  c.nameEn === 'Turkmenistan' ||
                  c.nameEn === 'Uzbekistan';
                return (
                  <path
                    key={c.id}
                    d={c.d}
                    fill={isCorridor ? '#0F766E' : isCentralAsia ? '#1D4ED8' : '#E9E2D4'}
                    fillOpacity={isCorridor ? 0.72 : isCentralAsia ? 0.34 : 0.92}
                    stroke={isCorridor ? '#064E3B' : '#9C8F78'}
                    strokeWidth={isCorridor ? 2 : 0.9}
                  />
                );
              })}

              {/* Sea continuation to Central Asia */}
              <path
                d={`M ${bakuX} ${bakuY} Q ${(bakuX + kazX) / 2} ${bakuY - 26} ${kazX} ${kazY}`}
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="3.5"
                strokeDasharray="8 8"
                strokeDashoffset={-t * 32}
              />

              {/* Steel Rail Track: Kars -> Tiflis -> Baku */}
              <path
                d={`M ${karsX} ${karsY} L ${tiflisX} ${tiflisY} L ${bakuX} ${bakuY}`}
                fill="none"
                stroke="#1C1917"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M ${karsX} ${karsY} L ${tiflisX} ${tiflisY} L ${bakuX} ${bakuY}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeDasharray="10 8"
                strokeDashoffset={-t * 44}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Animated Train Marker */}
              <g transform={`translate(${tx} ${ty})`}>
                <rect x="-15" y="-10" width="30" height="20" rx="5" fill="#B91C1C" stroke="#FAF7F2" strokeWidth="2.5" />
                <circle cx="-7" cy="10" r="3.5" fill="#1C1917" />
                <circle cx="7" cy="10" r="3.5" fill="#1C1917" />
              </g>

              {/* Station labels with opaque pills */}
              {[
                { label: 'Kars', x: karsX, y: karsY, dx: -52, dy: 28, color: '#B91C1C' },
                { label: 'Tiflis', x: tiflisX, y: tiflisY, dx: 0, dy: -32, color: '#0F766E' },
                { label: 'Bakü', x: bakuX, y: bakuY, dx: 42, dy: 28, color: '#1D4ED8' },
              ].map((st) => (
                <g key={st.label}>
                  <circle cx={st.x} cy={st.y} r="6.5" fill="#FAF7F2" stroke={st.color} strokeWidth="3" />
                  <rect
                    x={st.x + st.dx - 38}
                    y={st.y + st.dy - 14}
                    width="76"
                    height="26"
                    rx="8"
                    fill="#FAF7F2"
                    stroke={st.color}
                    strokeWidth="2"
                  />
                  <text
                    x={st.x + st.dx}
                    y={st.y + st.dy + 4}
                    textAnchor="middle"
                    fill={st.color}
                    fontSize="13.5"
                    fontWeight="900"
                  >
                    {st.label}
                  </text>
                </g>
              ))}
            </svg>
          </CinematicCameraLayer>
        </div>

        {/* Right: Framed real photo of Baku + route summary */}
        <div className="flex flex-col justify-between" style={{ gap: '0.9cqw' }}>
          <div
            className="flex-1 min-h-0 overflow-hidden"
            style={{
              borderRadius: '1.2cqw',
              border: '4px solid rgba(29, 78, 216, 0.45)',
              backgroundColor: '#CBD5E1',
            }}
          >
            <img
              src={BAKU_PHOTO}
              alt="Bakü şehir manzarası"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                if (e.currentTarget.dataset.fallbackApplied) return;
                e.currentTarget.dataset.fallbackApplied = '1';
                e.currentTarget.src = BAKU_LOCAL_PATH;
              }}
            />
          </div>
          <div
            className="rounded-2xl border-2 border-[#B45309]/40 bg-[#FAF7F2]"
            style={{ padding: '0.9cqw 1.1cqw' }}
          >
            <div className="font-black text-[#92400E]" style={{ fontSize: '1.18cqw' }}>
              Bakü · Hazar Geçidi
            </div>
            <p className="font-semibold text-[#44403C] leading-snug" style={{ fontSize: '0.98cqw', marginTop: '0.25cqw' }}>
              Demir İpek Yolu, Türkiye’yi Kafkasya ve Orta Asya’ya kesintisiz bağlar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
