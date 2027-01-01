'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { PALETTE } from '../data';
import { clamp01, hasReachedPhrase, lerp } from '../sceneUtils';
import {
  LaptopIllustration,
  PillLabel,
  PrinterIllustration,
  SmartphoneIllustration,
  SwitchHubIllustration,
  TabletIllustration,
  WifiArcs,
} from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 2: Bilgisayar Ağı ve Amaçları
 * Gerçek çok katmanlı cihazlar: en az iki cihaz -> 3 paylaşım olayı -> internetsiz yerel ağ.
 */
export function Chapter2Scenes({ cue, progress, frame }: Props) {
  const t = clamp01(progress);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const isMin = cue === 'min-network';
  const isPurposes = cue === 'purposes';
  const isDaily = cue === 'daily';

  const activePurpose = isPurposes
    ? frame
      ? hasReachedPhrase(frame, 'iletişim', 0.67)
        ? 2
        : hasReachedPhrase(frame, 'donanım', 0.34)
          ? 1
          : 0
      : t < 0.34
        ? 0
        : t < 0.67
          ? 1
          : 2
    : -1;

  const offlineActive = isDaily && (frame ? hasReachedPhrase(frame, 'olmasa', 0.38) : t > 0.38);

  const headline = isMin
    ? 'Ağ Kurmak İçin En Az İki Cihaz Yeterli'
    : isPurposes
      ? activePurpose === 0
        ? '1. Amaç: Veri Paylaşımı'
        : activePurpose === 1
          ? '2. Amaç: Donanım Paylaşımı'
          : '3. Amaç: Anlık İletişim'
      : offlineActive
        ? 'İnternet Olmadan da Yerel Ağ Çalışır'
        : 'Günlük Yaşamda Bilgisayar Ağları';

  // İnternet kopukken yukarı giden paketin çarpıp geri dönmesi
  const bouncePhase = Math.sin(timeSec * 3.5) * 0.5 + 0.5;
  const upPacketY = offlineActive ? lerp(180, 128, bouncePhase) : lerp(180, 92, (timeSec * 0.55) % 1);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        padding: 'clamp(6px, 1.8cqw, 22px) clamp(10px, 3cqw, 38px)',
        background: `radial-gradient(ellipse at 50% 20%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`,
        color: PALETTE.ink,
      }}
    >
      {/* Üst başlık */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div>
          <div
            className="inline-flex items-center gap-1.5 rounded-full font-extrabold uppercase tracking-wider"
            style={{
              padding: 'clamp(2px, 0.35cqw, 4px) clamp(6px, 1cqw, 12px)',
              marginBottom: 'clamp(2px, 0.45cqw, 6px)',
              fontSize: 'clamp(6px, 0.95cqw, 12px)',
              background: PALETTE.surface,
              border: `1.5px solid ${PALETTE.cyan}`,
              color: PALETTE.cyan,
            }}
          >
            Bölüm 02 · Ağ ve Amaçları
          </div>
          <h2
            className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(11px, 3cqw, 36px)' }}
          >
            {headline}
          </h2>
        </div>

        <div
          className="rounded-lg font-bold border shadow-sm"
          style={{
            padding: 'clamp(2px, 0.6cqw, 8px) clamp(6px, 1.1cqw, 14px)',
            fontSize: 'clamp(6px, 1.1cqw, 13.5px)',
            background: PALETTE.surface,
            borderColor: PALETTE.border,
            color: PALETTE.inkSoft,
          }}
        >
          {isMin
            ? 'Bilgisayar, telefon, tablet ve yazıcı bir ağ oluşturabilir.'
            : isPurposes
              ? 'Harici bellek olmadan dosya, ortak yazıcı ve mesaj paylaşımı.'
              : 'Okul laboratuvarı, evdeki Wi-Fi ve mobil ağlar birer ağ örneğidir.'}
        </div>
      </div>

      {/* Ana SVG sahne */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        <CinematicCameraLayer
          progress={t}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.028}
          className="w-full h-full flex items-center justify-center"
        >
          <svg
            viewBox="0 0 1200 420"
            className="w-full h-full max-h-[430px]"
            role="img"
            aria-label={headline}
          >
            {/* Ana kablolu bağlantılar */}
            <line x1="295" y1="196" x2="520" y2="196" stroke={PALETTE.cyan} strokeWidth="6" strokeLinecap="round" />
            <line x1="680" y1="196" x2="905" y2="196" stroke={activePurpose === 1 ? PALETTE.amberBright : PALETTE.teal} strokeWidth="6" strokeLinecap="round" />
            {/* Canlı hareketli kesikli akış */}
            <line
              x1="295"
              y1="196"
              x2="905"
              y2="196"
              stroke="#F8FAFC"
              strokeWidth="2"
              strokeDasharray="10 14"
              strokeDashoffset={-timeSec * 42}
              opacity="0.7"
            />

            {/* Telefon & tablet alt bağlantıları (min-network ve daily) */}
            {(isMin || isDaily) && (
              <g>
                <path d="M 555 224 Q 470 280 410 318" fill="none" stroke={PALETTE.indigo} strokeWidth="4" strokeDasharray="8 6" />
                <path d="M 645 224 Q 730 280 790 318" fill="none" stroke={PALETTE.amber} strokeWidth="4" strokeDasharray="8 6" />
                <WifiArcs x={545} y={248} direction="left" color={PALETTE.indigo} time={timeSec} count={2} radiusBase={14} gap={13} />
                <WifiArcs x={655} y={248} direction="right" color={PALETTE.amber} time={timeSec} count={2} radiusBase={14} gap={13} />

                <SmartphoneIllustration x={385} y={335} scale={0.78} accent={PALETTE.indigo} />
                <PillLabel x={300} y={348} text="Telefon" width={92} height={28} border={PALETTE.indigo} fontSize={12.5} />

                <TabletIllustration x={815} y={335} scale={0.8} accent={PALETTE.amber} />
                <PillLabel x={918} y={348} text="Tablet" width={88} height={28} border={PALETTE.amber} fontSize={12.5} />
              </g>
            )}

            {/* Sol Bilgisayar */}
            <LaptopIllustration
              x={210}
              y={192}
              scale={1.08}
              accent={PALETTE.cyan}
              label="Bilgisayar 1"
              subLabel="Ağa Bağlı"
            />

            {/* Sağ Cihaz (Yazıcı / Bilgisayar 2) */}
            {activePurpose === 1 ? (
              <g>
                <PrinterIllustration
                  x={985}
                  y={194}
                  scale={1.18}
                  accent={PALETTE.amberBright}
                  printingProgress={(timeSec * 0.4) % 1}
                />
                <PillLabel x={985} y={280} text="Ortak Yazıcı" width={144} border={PALETTE.amberBright} />
              </g>
            ) : (
              <LaptopIllustration
                x={985}
                y={192}
                scale={1.08}
                accent={PALETTE.teal}
                label="Bilgisayar 2"
                subLabel={offlineActive ? 'Yerel Bağlı' : 'Ağa Bağlı'}
              />
            )}

            {/* Merkez Switch / Yerel Ağ Düğümü */}
            <SwitchHubIllustration
              x={600}
              y={196}
              scale={1.02}
              accent={PALETTE.cyan}
              label="YEREL AĞ"
              pulseTime={timeSec}
            />

            {/* Üstte İnternet Bulut Kapısı (daily sahnesinde koparılır!) */}
            {isDaily && (
              <g>
                <line
                  x1="600"
                  y1="168"
                  x2="600"
                  y2={offlineActive ? 132 : 96}
                  stroke={offlineActive ? PALETTE.coral : PALETTE.green}
                  strokeWidth="5"
                  strokeDasharray={offlineActive ? '7 7' : undefined}
                />

                {/* Kopma işareti */}
                {offlineActive && (
                  <g transform="translate(600, 118)">
                    <circle r="15" fill={PALETTE.coral} stroke="#F8FAFC" strokeWidth="2.5" />
                    <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                  </g>
                )}

                {/* Giden/geri dönen paket */}
                <circle
                  cx={600}
                  cy={upPacketY}
                  r="7"
                  fill={offlineActive ? PALETTE.coral : PALETTE.green}
                  stroke="#0F172A"
                  strokeWidth="2"
                />

                {/* Bulut simgesi + durum rozeti */}
                <g transform="translate(600, 62)">
                  <ellipse cx="-66" cy="8" rx="40" ry="20" fill={offlineActive ? '#FEE2E2' : '#DCFCE7'} stroke={offlineActive ? PALETTE.coral : PALETTE.green} strokeWidth="2.5" />
                  <ellipse cx="66" cy="8" rx="40" ry="20" fill={offlineActive ? '#FEE2E2' : '#DCFCE7'} stroke={offlineActive ? PALETTE.coral : PALETTE.green} strokeWidth="2.5" />
                  <rect x="-112" y="-22" width="224" height="44" rx="22" fill={offlineActive ? '#FEE2E2' : '#DCFCE7'} stroke={offlineActive ? PALETTE.coral : PALETTE.green} strokeWidth="3" />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="14.5" fontWeight="800" fill={offlineActive ? PALETTE.coral : PALETTE.green}>
                    {offlineActive ? 'İnternet Yok (Kopuk)' : 'İnternet Bağlı'}
                  </text>
                </g>
              </g>
            )}

            {/* Hareketli Veri / Yazıcı / Mesaj Paketi */}
            {(isMin || offlineActive) && (
              <g transform={`translate(${lerp(315, 885, (timeSec * 0.35) % 1)}, 148)`}>
                <rect x="-54" y="-16" width="108" height="32" rx="16" fill={PALETTE.amberBright} stroke={PALETTE.ink} strokeWidth="2.2" />
                <text textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="800" fill={PALETTE.ink}>
                  {offlineActive ? 'Yerel Dosya' : 'Veri Akışı'}
                </text>
              </g>
            )}

            {isPurposes && (
              <g>
                {/* Amaçlara göre hareketli görsel olay */}
                <g transform={`translate(${lerp(315, 885, (timeSec * 0.42) % 1)}, 138)`}>
                  <rect
                    x="-76"
                    y="-22"
                    width="152"
                    height="44"
                    rx="12"
                    fill={activePurpose === 0 ? PALETTE.cyan : activePurpose === 1 ? PALETTE.amberBright : PALETTE.indigo}
                    stroke={PALETTE.ink}
                    strokeWidth="2.5"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="14"
                    fontWeight="800"
                    fill={activePurpose === 1 ? PALETTE.ink : PALETTE.inkLight}
                  >
                    {activePurpose === 0 ? 'Dosya / Video' : activePurpose === 1 ? 'Baskı Emri' : 'Anlık Mesaj'}
                  </text>
                </g>

                {/* Alt 3 amaç rozeti */}
                {[
                  { x: 260, label: '1. Veri Paylaşımı', desc: 'Belge ve görsel aktar', color: PALETTE.cyan },
                  { x: 600, label: '2. Donanım Paylaşımı', desc: 'Tek yazıcıyla tasarruf', color: PALETTE.amber },
                  { x: 940, label: '3. İletişim', desc: 'Anlık ileti ve iş birliği', color: PALETTE.indigo },
                ].map((item, idx) => {
                  const isAct = activePurpose === idx;
                  return (
                    <g key={item.label} transform={`translate(${item.x}, 352)`}>
                      <rect
                        x="-132"
                        y="-32"
                        width="264"
                        height="64"
                        rx="16"
                        fill={isAct ? item.color : PALETTE.surface}
                        stroke={item.color}
                        strokeWidth="3"
                      />
                      <text y="-8" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="800" fill={isAct ? PALETTE.inkLight : PALETTE.ink}>
                        {item.label}
                      </text>
                      <text y="14" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill={isAct ? PALETTE.inkLight : PALETTE.inkSoft}>
                        {item.desc}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {offlineActive && (
              <PillLabel
                x={600}
                y={278}
                text="Yerel paylaşım internetsiz de devam eder!"
                width={384}
                height={38}
                bg={PALETTE.ink}
                border={PALETTE.ink}
                textColor={PALETTE.inkLight}
                fontSize={14}
              />
            )}
          </svg>
        </CinematicCameraLayer>
      </div>
    </div>
  );
}
