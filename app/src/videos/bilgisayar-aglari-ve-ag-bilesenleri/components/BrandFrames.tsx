'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
} from '@/app/src/video-core/motion';
import { BUMPER_INFO, CHAPTERS, PALETTE } from '../data';
import { easeOutCubic, clamp01 } from '../sceneUtils';
import {
  LaptopIllustration,
  ModemRouterIllustration,
  PillLabel,
  PrinterIllustration,
  ServerRackIllustration,
} from './NetworkIllustrations';

interface IntroProps {
  progress: number;
  frame?: VideoFrameContext;
}

const INTRO_WIRE_PATH = 'M 225 235 C 345 145, 420 140, 520 175 L 760 175 C 865 140, 940 145, 1060 235';

function quadPoint(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
    y: mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1],
  };
}

function sampleIntroWire(u: number) {
  const c = ((u % 1) + 1) % 1;
  if (c < 0.34) {
    return quadPoint(c / 0.34, [225, 235], [360, 130], [520, 175]);
  }
  if (c < 0.66) {
    const k = (c - 0.34) / 0.32;
    return { x: 520 + (760 - 520) * k, y: 175 };
  }
  return quadPoint((c - 0.66) / 0.34, [760, 175], [920, 130], [1060, 235]);
}

export function IntroScene({ progress, frame }: IntroProps) {
  const t = easeOutCubic(clamp01(progress * 2.2));
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const packet1 = sampleIntroWire(timeSec * 0.22 + 0.14);
  const packet2 = sampleIntroWire(timeSec * 0.22 + 0.56);
  const packet3 = sampleIntroWire(1 - ((timeSec * 0.18 + 0.32) % 1));

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        padding: 'clamp(6px, 2.2cqw, 26px) clamp(10px, 3.6cqw, 44px)',
        background: `radial-gradient(ellipse at 50% 18%, #E6EDF4 0%, ${PALETTE.bgTop} 52%, ${PALETTE.bgBottom} 100%)`,
        color: PALETTE.ink,
      }}
    >
      {/* Arka plan teknik ızgara — derinlikli paralaks */}
      <ParallaxDepthLayer
        progress={progress}
        depth={-0.5}
        travelX={22}
        travelY={8}
        className="absolute -inset-6 pointer-events-none"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(${PALETTE.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${PALETTE.gridLine} 1px, transparent 1px)`,
            backgroundSize: '46px 46px',
          }}
        />
      </ParallaxDepthLayer>

      {/* Çok katmanlı canlı cihaz ağı — t=0 karesinde tamamen görünür */}
      <CinematicCameraLayer
        progress={progress}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.035}
        panYFrom={0}
        panYTo={-4}
        className="absolute inset-x-0 top-0 w-full h-[58%] pointer-events-none"
      >
        <svg
          viewBox="0 0 1280 410"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="introWire" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={PALETTE.cyan} />
              <stop offset="48%" stopColor={PALETTE.indigo} />
              <stop offset="100%" stopColor={PALETTE.teal} />
            </linearGradient>
          </defs>

          {/* Yumuşak alt ağ gölge yolu (bağlantıyı belirginleştirir) */}
          <path
            d={INTRO_WIRE_PATH}
            fill="none"
            stroke="rgba(15, 23, 42, 0.12)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Ana canlı ağ hattı — t=0 karesinde TAM GÖRÜNÜR */}
          <path
            d={INTRO_WIRE_PATH}
            fill="none"
            stroke="url(#introWire)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* İnce kesikli kılavuz */}
          <path
            d={INTRO_WIRE_PATH}
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="1.8"
            strokeDasharray="10 14"
            strokeDashoffset={-timeSec * 36}
            opacity="0.78"
          />

          {/* Bağlantılar üzerinde akan veri paketleri */}
          <g transform={`translate(${packet1.x}, ${packet1.y})`}>
            <rect x="-12" y="-8" width="24" height="16" rx="4" fill={PALETTE.amberBright} stroke={PALETTE.ink} strokeWidth="2" />
            <path d="M -9 -5 L 0 2 L 9 -5" fill="none" stroke={PALETTE.ink} strokeWidth="1.6" />
          </g>
          <g transform={`translate(${packet2.x}, ${packet2.y})`}>
            <rect x="-11" y="-8" width="22" height="16" rx="4" fill={PALETTE.cyan} stroke={PALETTE.ink} strokeWidth="2" />
            <circle cx="0" cy="0" r="2.6" fill="#F8FAFC" />
          </g>
          <g transform={`translate(${packet3.x}, ${packet3.y})`}>
            <circle r="8.5" fill={PALETTE.teal} stroke="#F8FAFC" strokeWidth="2" />
          </g>

          {/* 4 Gerçek Çok Katmanlı Cihaz İllüstrasyonu */}
          <LaptopIllustration
            x={210}
            y={220}
            scale={0.92}
            accent={PALETTE.cyan}
            label="Bilgisayar"
            subLabel="Ağ Cihazı"
          />
          <PillLabel x={210} y={306} text="İstemci" width={108} border={PALETTE.cyan} />

          <ModemRouterIllustration
            x={515}
            y={180}
            scale={0.86}
            accent={PALETTE.indigo}
            showWifi
            waveTime={timeSec}
            title="MODEM"
          />
          <PillLabel x={515} y={248} text="Modem" width={104} border={PALETTE.indigo} />

          <ServerRackIllustration
            x={765}
            y={170}
            scale={0.78}
            accent={PALETTE.teal}
            units={4}
            pulseTime={timeSec}
          />
          <PillLabel x={765} y={260} text="Sunucu" width={106} border={PALETTE.teal} />

          <PrinterIllustration
            x={1065}
            y={220}
            scale={0.92}
            accent={PALETTE.amber}
            printingProgress={(timeSec * 0.25) % 1}
          />
          <PillLabel x={1065} y={306} text="Yazıcı" width={104} border={PALETTE.amber} />
        </svg>
      </CinematicCameraLayer>

      {/* Üst rozet */}
      <div className="relative z-10 flex items-center justify-between">
        <div
          className="inline-flex items-center gap-1.5 rounded-full font-bold tracking-wide shadow-sm"
          style={{
            padding: 'clamp(2px, 0.5cqw, 6px) clamp(7px, 1.3cqw, 16px)',
            fontSize: 'clamp(7px, 1.15cqw, 14px)',
            background: PALETTE.surface,
            border: `1.5px solid ${PALETTE.border}`,
            color: PALETTE.ink,
          }}
        >
          <span
            className="rounded-full shrink-0"
            style={{
              width: 'clamp(5px, 0.8cqw, 10px)',
              height: 'clamp(5px, 0.8cqw, 10px)',
              background: PALETTE.cyan,
            }}
          />
          5. Sınıf · Bilişim Teknolojileri ve Yazılım
        </div>
        <div
          className="inline-flex items-center rounded-full font-bold uppercase tracking-wider shadow-sm"
          style={{
            padding: 'clamp(2px, 0.4cqw, 5px) clamp(6px, 1.1cqw, 14px)',
            fontSize: 'clamp(6px, 0.95cqw, 12px)',
            background: PALETTE.ink,
            color: PALETTE.inkLight,
          }}
        >
          6 Bölüm
        </div>
      </div>

      {/* Ana başlık */}
      <div
        className="relative z-10 text-center max-w-4xl mx-auto mt-auto"
        style={{
          marginBottom: 'clamp(6px, 1.7cqw, 20px)',
          transform: `translate3d(0, ${(1 - t) * 14}px, 0)`,
        }}
      >
        <h1
          className="font-extrabold tracking-tight leading-tight"
          style={{
            fontSize: 'clamp(14px, 4.3cqw, 54px)',
            color: PALETTE.ink,
          }}
        >
          Bilgisayar Ağları ve{' '}
          <span style={{ color: PALETTE.cyan }}>Ağ Bileşenleri</span>
        </h1>
        <p
          className="font-medium mx-auto max-w-3xl"
          style={{
            marginTop: 'clamp(2px, 0.7cqw, 10px)',
            fontSize: 'clamp(7px, 1.45cqw, 18px)',
            color: PALETTE.inkSoft,
          }}
        >
          İki cihaz arasındaki görünmez köprüler nasıl kurulur, veri paketleri hedefine nasıl ulaşır?
        </p>
      </div>

      {/* 6 duraklı bölüm yol haritası */}
      <div
        className="relative z-10 grid grid-cols-6 items-stretch"
        style={{
          gap: 'clamp(3px, 0.8cqw, 10px)',
          paddingRight: 'clamp(0px, 4.8cqw, 56px)',
        }}
      >
        {CHAPTERS.map((ch, idx) => (
          <div
            key={ch.id}
            className="rounded-lg border text-left h-full flex flex-col justify-center shadow-sm"
            style={{
              padding: 'clamp(3px, 0.7cqw, 9px) clamp(4px, 0.85cqw, 11px)',
              minHeight: 'clamp(24px, 4.6cqw, 56px)',
              background: 'rgba(241, 245, 249, 0.96)',
              borderColor: idx === 0 ? PALETTE.cyan : PALETTE.border,
              borderTopWidth: '3px',
              borderTopColor: BUMPER_INFO[ch.id]?.accent ?? PALETTE.cyan,
            }}
          >
            <div
              className="font-extrabold tracking-wider"
              style={{
                fontSize: 'clamp(5.5px, 0.85cqw, 11px)',
                color: BUMPER_INFO[ch.id]?.accent ?? PALETTE.cyan,
              }}
            >
              0{ch.id}
            </div>
            <div
              className="font-bold leading-snug line-clamp-2"
              style={{
                fontSize: 'clamp(5.5px, 0.95cqw, 11.5px)',
                color: PALETTE.ink,
              }}
            >
              {ch.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BumperProps {
  chapterId: number;
  progress: number;
}

export function ChapterBumper({ chapterId, progress }: BumperProps) {
  const info = BUMPER_INFO[chapterId] ?? BUMPER_INFO[1];
  const isHistory = chapterId === 1;
  const isSlate = chapterId === 5;
  const t = easeOutCubic(clamp01(progress * 2.4));

  const bg = isSlate
    ? `radial-gradient(circle at 50% 45%, #2D3E52 0%, ${PALETTE.slateTop} 60%, #151E2E 100%)`
    : isHistory
      ? `radial-gradient(circle at 50% 45%, #F5EFE3 0%, ${PALETTE.historyTop} 55%, ${PALETTE.historyBottom} 100%)`
      : `radial-gradient(circle at 50% 45%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`;

  const ink = isSlate ? PALETTE.inkLight : PALETTE.ink;
  const inkSoft = isSlate ? PALETTE.inkLightSoft : PALETTE.inkSoft;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center px-8 py-10"
      style={{ background: bg, color: ink }}
    >
      {/* Arka plan teknik devre ve eş merkezli halkalar */}
      <svg
        viewBox="0 0 1280 720"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {[190, 310, 440].map((r, i) => (
          <circle
            key={r}
            cx="640"
            cy="360"
            r={r + t * 18}
            fill="none"
            stroke={info.accent}
            strokeWidth={i === 0 ? 2.5 : 1.5}
            strokeDasharray={i === 1 ? '10 14' : undefined}
            opacity={isSlate ? 0.28 - i * 0.06 : 0.22 - i * 0.05}
          />
        ))}
        <path
          d="M 0 160 H 310 L 380 230 H 470"
          fill="none"
          stroke={info.accent}
          strokeWidth="3"
          opacity={isSlate ? 0.42 : 0.3}
        />
        <path
          d="M 810 490 H 900 L 960 560 H 1280"
          fill="none"
          stroke={info.accent}
          strokeWidth="3"
          opacity={isSlate ? 0.42 : 0.3}
        />
        <circle cx="470" cy="230" r="8" fill={info.accent} opacity="0.65" />
        <circle cx="810" cy="490" r="8" fill={info.accent} opacity="0.65" />
      </svg>

      <SceneRevealMask
        progress={clamp01(0.35 + progress * 1.4)}
        mode="wipe-up"
        className="relative z-10 text-center max-w-3xl"
      >
        <div
          className="inline-flex items-center gap-3 rounded-full px-5 py-2 mb-5 text-sm font-extrabold tracking-widest uppercase shadow-sm"
          style={{
            background: isSlate ? '#0F172A' : PALETTE.surface,
            border: `2px solid ${info.accent}`,
            color: isSlate ? PALETTE.inkLight : info.accent,
          }}
        >
          <span>Bölüm {info.number}</span>
          <span>/</span>
          <span>06</span>
        </div>

        <h2
          className="font-extrabold tracking-tight leading-tight text-4xl sm:text-6xl"
          style={{ color: ink }}
        >
          {info.title}
        </h2>

        <div
          className="mx-auto my-5 h-1.5 rounded-full"
          style={{
            width: `${Math.round(90 + t * 140)}px`,
            background: info.accent,
          }}
        />

        <p
          className="text-lg sm:text-2xl font-medium leading-relaxed"
          style={{ color: inkSoft }}
        >
          {info.subtitle}
        </p>
      </SceneRevealMask>
    </div>
  );
}

interface OutroProps {
  progress: number;
  frame?: VideoFrameContext;
}

export function OutroScene({ progress, frame }: OutroProps) {
  const pulse = clamp01(progress * 1.3);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const takeaways = [
    { num: '01', title: 'Tarihsel Süreç', note: 'Dumandan dijital ağlara', color: PALETTE.amber },
    { num: '02', title: 'Ağ ve Amaçlar', note: 'Veri, donanım, iletişim', color: PALETTE.cyan },
    { num: '03', title: 'Temel Bileşenler', note: 'Ağ kartı, sunucu, modem', color: PALETTE.indigo },
    { num: '04', title: 'Veri İletimi', note: 'Paket, rota, trafik', color: PALETTE.teal },
    { num: '05', title: 'Karbon Ayak İzi', note: 'Enerjiyi bilinçli kullan', color: PALETTE.green },
    { num: '06', title: 'Doğrulama', note: 'Sorgula ve çıkarım yap', color: PALETTE.amber },
  ];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center px-6 py-7 sm:px-12"
      style={{
        background: `radial-gradient(ellipse at 50% 42%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`,
        color: PALETTE.ink,
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${PALETTE.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${PALETTE.gridLine} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }}
      />

      {/* Birleştirici arka plan ağ halkaları */}
      <svg
        viewBox="0 0 1280 720"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M 220 265 H 1060 M 220 420 H 1060 M 400 265 V 420 M 640 265 V 420 M 880 265 V 420"
          stroke={PALETTE.cyan}
          strokeWidth="3"
          strokeDasharray="10 10"
          strokeDashoffset={-timeSec * 24}
          opacity="0.32"
        />
        <circle cx="640" cy="342" r="240" fill="none" stroke={PALETTE.indigo} strokeWidth="2" opacity="0.16" />
        <circle cx="640" cy="342" r="330" fill="none" stroke={PALETTE.teal} strokeWidth="1.5" strokeDasharray="8 12" opacity="0.16" />
      </svg>

      <div className="relative z-10 text-center mb-5">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold mb-2.5 shadow-sm"
          style={{
            background: PALETTE.ink,
            color: PALETTE.inkLight,
          }}
        >
          Yolculuk Tamamlandı
        </div>
        <h2
          className="font-extrabold tracking-tight text-3xl sm:text-5xl"
          style={{ color: PALETTE.ink }}
        >
          Artık Görünmez Ağları Görebiliyorsun
        </h2>
      </div>

      {/* Birleşen ekosistem düğümleri */}
      <div className="relative z-10 w-full max-w-5xl grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
        {takeaways.map((item, idx) => {
          const active = pulse > idx * 0.08;
          return (
            <div
              key={item.num}
              className="rounded-2xl p-4 border-2 flex items-center gap-3.5 transition-all duration-500 shadow-sm"
              style={{
                background: PALETTE.surface,
                borderColor: active ? item.color : PALETTE.border,
                transform: active ? 'translateY(0)' : 'translateY(6px)',
              }}
            >
              <div
                className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-base shadow-sm"
                style={{
                  background: item.color,
                  color: PALETTE.inkLight,
                }}
              >
                {item.num}
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-base leading-tight" style={{ color: PALETTE.ink }}>
                  {item.title}
                </div>
                <div className="text-sm font-medium leading-snug" style={{ color: PALETTE.inkSoft }}>
                  {item.note}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p
        className="relative z-10 mt-5 text-base sm:text-lg font-bold text-center"
        style={{ color: PALETTE.teal }}
      >
        5. Sınıf · Bilgisayar Ağları ve Ağ Bileşenleri
      </p>
    </div>
  );
}
