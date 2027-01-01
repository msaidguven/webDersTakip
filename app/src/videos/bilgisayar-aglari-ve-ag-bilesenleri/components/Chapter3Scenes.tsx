'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { PALETTE } from '../data';
import { clamp01, hasReachedPhrase, lerp } from '../sceneUtils';
import {
  LaptopIllustration,
  ModemRouterIllustration,
  NetworkCardIllustration,
  PillLabel,
  ServerRackIllustration,
  TabletIllustration,
  WifiArcs,
} from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 3: Temel Ağ Bileşenleri
 * Gerçek NIC kartı -> Sunucu rafı/İstemci -> Antenli Modem (analog->dijital) ->
 * Kablosuz ağda fiziksel donanım & kopan sinyalin geri yansıması.
 */
export function Chapter3Scenes({ cue, progress, frame }: Props) {
  const t = clamp01(progress);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const isNic = cue === 'nic-data';
  const isServer = cue === 'server-client';
  const isModem = cue === 'modem-media';
  const isMissing = cue === 'wireless-missing';

  const missingDrop = isMissing && (frame ? hasReachedPhrase(frame, 'eksik', 0.44) : t > 0.44);

  const headline = isNic
    ? 'Ağ Kartı (Ethernet Kartı) ve Veri'
    : isServer
      ? 'Sunucu (Server) ve İstemci (Client)'
      : isModem
        ? 'Modem, İletim Ortamı ve Ağ Yazılımı'
        : 'Kablosuz Ağda da Fiziksel Donanım Şart';

  // Eksik modem sahnesinde radyo sinyalinin çarpıp geri dönmesi
  const signalCycle = (timeSec * 0.72) % 1;
  const signalX = missingDrop
    ? signalCycle < 0.5
      ? lerp(395, 675, signalCycle * 2)
      : lerp(675, 420, (signalCycle - 0.5) * 2)
    : lerp(395, 815, signalCycle);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        padding: 'clamp(6px, 1.8cqw, 22px) clamp(10px, 3cqw, 38px)',
        background: `radial-gradient(ellipse at 50% 25%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`,
        color: PALETTE.ink,
      }}
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div>
          <div
            className="inline-flex items-center gap-1.5 rounded-full font-extrabold uppercase tracking-wider"
            style={{
              padding: 'clamp(2px, 0.35cqw, 4px) clamp(6px, 1cqw, 12px)',
              marginBottom: 'clamp(2px, 0.45cqw, 6px)',
              fontSize: 'clamp(6px, 0.95cqw, 12px)',
              background: PALETTE.surface,
              border: `1.5px solid ${PALETTE.indigo}`,
              color: PALETTE.indigo,
            }}
          >
            Bölüm 03 · Temel Bileşenler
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
          {isNic
            ? 'Ağ kartı iletişim kapısıdır; dosya, fotoğraf ve iletiler veridir.'
            : isServer
              ? 'Sunucu hizmet verir, istemci talep eder.'
              : isModem
                ? 'Modem sinyali dijitale çevirir; kuralları ağ yazılımı yönetir.'
                : 'Kablosuz adaptör ve modem gibi fiziksel donanımlar zorunludur.'}
        </div>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        <CinematicCameraLayer
          progress={t}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.03}
          className="w-full h-full flex items-center justify-center"
        >
          <svg
            viewBox="0 0 1200 420"
            className="w-full h-full max-h-[430px]"
            role="img"
            aria-label={headline}
          >
            {/* 1. AĞ KARTI (NIC) VE VERİ */}
            {isNic && (
              <g>
                {/* Kesitli bilgisayar kasası */}
                <rect x="115" y="76" width="380" height="260" rx="22" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="4" />
                <rect x="135" y="96" width="340" height="220" rx="14" fill="#CBD5E1" opacity="0.45" />
                <text x="270" y="128" textAnchor="middle" fontSize="17" fontWeight="900" fill={PALETTE.ink}>
                  Bilgisayar Kasası (İç Kesit)
                </text>

                {/* Gerçek Ethernet Ağ Kartı illüstrasyonu */}
                <NetworkCardIllustration x={315} y={222} scale={1.18} accent={PALETTE.cyan} pulseTime={timeSec} />
                <PillLabel x={305} y={310} text="Ağ Kartı (Ethernet NIC)" width={212} height={30} border={PALETTE.teal} fontSize={13} />

                {/* Ethernet kablo kesiti (RJ45 uçtan çıkan) */}
                <rect x="420" y="206" width="600" height="14" rx="7" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth="2.5" />
                {/* İç renkli bakır teller */}
                <line x1="425" y1="213" x2="1015" y2="213" stroke="#99F6E4" strokeWidth="2" strokeDasharray="12 10" strokeDashoffset={-timeSec * 45} />

                {/* Akan veri paketleri */}
                {[
                  { label: 'Dosya', color: PALETTE.cyan, offset: 0 },
                  { label: 'Fotoğraf', color: PALETTE.amberBright, offset: 0.33 },
                  { label: 'İleti', color: PALETTE.indigo, offset: 0.66 },
                ].map((item) => {
                  const vx = lerp(520, 995, (timeSec * 0.25 + item.offset) % 1);
                  return (
                    <g key={item.label} transform={`translate(${vx}, 213)`}>
                      <rect x="-48" y="-24" width="96" height="48" rx="10" fill={item.color} stroke={PALETTE.ink} strokeWidth="2.5" />
                      <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="800" fill={item.label === 'Fotoğraf' ? PALETTE.ink : PALETTE.inkLight}>
                        {item.label}
                      </text>
                    </g>
                  );
                })}

                <PillLabel
                  x={760}
                  y={322}
                  text="Ağda taşınan her bilgiye VERİ denir"
                  width={360}
                  height={42}
                  bg={PALETTE.ink}
                  border={PALETTE.ink}
                  textColor={PALETTE.inkLight}
                  fontSize={15}
                />
              </g>
            )}

            {/* 2. SUNUCU VE İSTEMCİ */}
            {isServer && (
              <g>
                {/* İstemci -> Sunucu kabloları */}
                <path d="M 295 130 Q 520 130 815 190" fill="none" stroke={PALETTE.cyan} strokeWidth="4.5" />
                <path d="M 295 288 Q 520 288 815 225" fill="none" stroke={PALETTE.indigo} strokeWidth="4.5" />

                {/* Gerçek Tablet & Laptop İstemcileri */}
                <TabletIllustration x={200} y={130} scale={1.08} accent={PALETTE.cyan} label="İstemci" />
                <PillLabel x={200} y={200} text="Tablet · Talep Eder" width={164} height={28} border={PALETTE.cyan} fontSize={12.5} />

                <LaptopIllustration x={200} y={292} scale={0.94} accent={PALETTE.indigo} label="İstemci" subLabel="Bilgisayar" />
                <PillLabel x={200} y={368} text="Bilgisayar · Talep Eder" width={186} height={28} border={PALETTE.indigo} fontSize={12.5} />

                {/* Hareketli Talep & Veri paketleri */}
                {(() => {
                  const u = (timeSec * 0.36) % 1;
                  return (
                    <>
                      <g transform={`translate(${lerp(335, 765, u)}, ${lerp(130, 185, u)})`}>
                        <rect x="-46" y="-16" width="92" height="32" rx="16" fill={PALETTE.amberBright} stroke={PALETTE.ink} strokeWidth="2.2" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="12.5" fontWeight="800" fill={PALETTE.ink}>Talep</text>
                      </g>
                      <g transform={`translate(${lerp(765, 335, u)}, ${lerp(230, 286, u)})`}>
                        <rect x="-46" y="-16" width="92" height="32" rx="16" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth="2.2" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="12.5" fontWeight="800" fill={PALETTE.inkLight}>Veri</text>
                      </g>
                    </>
                  );
                })()}

                {/* Sağ: Gerçek Çok Katmanlı Sunucu Rafı */}
                <ServerRackIllustration x={945} y={196} scale={1.38} accent={PALETTE.teal} units={5} pulseTime={timeSec} />
                <PillLabel x={945} y={356} text="Sunucu (Server) · Kesintisiz Hizmet" width={310} height={36} border={PALETTE.teal} fontSize={14} />
              </g>
            )}

            {/* 3. MODEM, KABLO/RADYO VE AĞ YAZILIMI */}
            {isModem && (
              <g>
                {/* Dış hat: Dalgalı analog sinyal */}
                <path
                  d={`M 105 188 ${Array.from({ length: 6 })
                    .map((_, i) => `Q ${130 + i * 52} ${i % 2 === 0 ? 132 : 244} ${156 + i * 52} 188`)
                    .join(' ')}`}
                  fill="none"
                  stroke={PALETTE.amber}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <PillLabel x={256} y={96} text="Dış Hat Analog Sinyali" width={206} border={PALETTE.amber} />

                {/* Merkez: Antenli Modem/Router */}
                <ModemRouterIllustration
                  x={545}
                  y={188}
                  scale={1.18}
                  accent={PALETTE.cyan}
                  showWifi
                  waveTime={timeSec}
                  title="MODEM"
                />
                <PillLabel x={545} y={266} text="Sinyal Çevirici" width={144} height={28} border={PALETTE.cyan} fontSize={12.5} />

                {/* Sağ üst: Fiber/Ethernet kablo kesiti + kare dijital dalga */}
                <path
                  d="M 655 158 H 712 V 126 H 762 V 158 H 812 V 126 H 862 V 158 H 915"
                  fill="none"
                  stroke={PALETTE.cyan}
                  strokeWidth="5"
                />
                <rect x="915" y="138" width="44" height="22" rx="4" fill="#334155" stroke={PALETTE.ink} strokeWidth="2" />
                <PillLabel x={1050} y={148} text="Ağ Kablosu" width={132} height={36} border={PALETTE.cyan} />

                {/* Sağ alt: Yayılan Wi-Fi radyo dalgaları */}
                <WifiArcs x={665} y={248} direction="right" color={PALETTE.indigo} time={timeSec} count={4} radiusBase={26} gap={26} />
                <TabletIllustration x={945} y={246} scale={0.54} accent={PALETTE.indigo} />
                <PillLabel x={1068} y={248} text="Radyo Dalgası" width={146} height={36} border={PALETTE.indigo} />

                {/* Ağ yazılımı alt şeridi */}
                <PillLabel
                  x={600}
                  y={356}
                  text="Ağ Yazılımı: Kuralları Koyar ve Trafiği Yönetir"
                  width={490}
                  height={44}
                  bg={PALETTE.teal}
                  border={PALETTE.teal}
                  textColor={PALETTE.inkLight}
                  fontSize={15.5}
                />
              </g>
            )}

            {/* 4. KABLOSUZDA DONANIM & EKSİK BİLEŞEN (TAM YENİDEN ÇİZİM) */}
            {isMissing && (
              <g>
                {/* Sol: Dizüstü Bilgisayar + iç kablosuz ağ adaptörü & anteni */}
                <LaptopIllustration
                  x={225}
                  y={202}
                  scale={1.24}
                  accent={PALETTE.indigo}
                  label="Dizüstü Bilgisayar"
                  subLabel={missingDrop ? 'Sinyal Yok!' : 'Kablosuz Bağlı'}
                />
                {/* Adaptör rozeti (kablo olmadan bile fiziksel donanım!) */}
                <PillLabel
                  x={225}
                  y={300}
                  text="Kablosuz Ağ Adaptörü"
                  width={200}
                  height={32}
                  bg={PALETTE.indigo}
                  border={PALETTE.indigo}
                  textColor={PALETTE.inkLight}
                  fontSize={13}
                />

                {/* Yayılan Wi-Fi radyo dalgaları (sol laptop tarafından yayılır) */}
                <WifiArcs
                  x={374}
                  y={196}
                  direction="right"
                  color={missingDrop ? PALETTE.coral : PALETTE.indigo}
                  time={timeSec}
                  count={3}
                  radiusBase={24}
                  gap={24}
                />

                {/* Orta iletişim koridoru */}
                <line
                  x1="448"
                  y1="196"
                  x2={missingDrop ? 682 : 825}
                  y2="196"
                  stroke={missingDrop ? PALETTE.coral : PALETTE.green}
                  strokeWidth="3.5"
                  strokeDasharray="10 10"
                  opacity="0.7"
                />

                {/* Eksik bileşen bariyeri & geri seken sinyal */}
                {missingDrop && (
                  <g transform="translate(682, 196)">
                    <line x1="0" y1="-64" x2="0" y2="64" stroke={PALETTE.coral} strokeWidth="4" strokeDasharray="6 6" />
                    <circle r="18" fill="#FEE2E2" stroke={PALETTE.coral} strokeWidth="3" />
                    <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke={PALETTE.coral} strokeWidth="3.2" strokeLinecap="round" />
                  </g>
                )}

                {/* Canlı hareket eden veri/sinyal paketi (kopuksa geri döner!) */}
                <g transform={`translate(${signalX}, 196)`}>
                  <circle
                    r="11"
                    fill={missingDrop ? PALETTE.coral : PALETTE.green}
                    stroke="#F8FAFC"
                    strokeWidth="2.5"
                  />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="900" fill="#FFFFFF">
                    {missingDrop && signalCycle >= 0.5 ? '↩' : '→'}
                  </text>
                </g>

                {missingDrop && (
                  <PillLabel
                    x={556}
                    y={142}
                    text="Sinyal Geri Dönüyor"
                    width={178}
                    height={30}
                    bg="#FEE2E2"
                    border={PALETTE.coral}
                    textColor={PALETTE.coral}
                    fontSize={12.5}
                  />
                )}

                {/* Sağ: Antenli Modem (eksikken hayalet taslak + X) */}
                <ModemRouterIllustration
                  x={945}
                  y={202}
                  scale={1.34}
                  accent={missingDrop ? PALETTE.coral : PALETTE.green}
                  ghost={missingDrop}
                  showWifi={!missingDrop}
                  waveTime={timeSec}
                  title={missingDrop ? 'MODEM EKSİK' : 'MODEM'}
                />
                <PillLabel
                  x={945}
                  y={300}
                  text={missingDrop ? 'Bağlantı Kesildi' : 'Fiziksel Donanım'}
                  width={182}
                  height={32}
                  bg={missingDrop ? '#FEE2E2' : '#DCFCE7'}
                  border={missingDrop ? PALETTE.coral : PALETTE.green}
                  textColor={missingDrop ? PALETTE.coral : PALETTE.green}
                  fontSize={13}
                />

                {/* Alt durum bandı */}
                <PillLabel
                  x={590}
                  y={364}
                  text={
                    missingDrop
                      ? 'Bir bileşen eksikse veri aktarımı gerçekleşmez!'
                      : 'Kablo olmasa da donanımlar çalışmaya devam eder'
                  }
                  width={500}
                  height={44}
                  bg={missingDrop ? PALETTE.coral : PALETTE.ink}
                  border={missingDrop ? PALETTE.coral : PALETTE.ink}
                  textColor={PALETTE.inkLight}
                  fontSize={15.5}
                />
              </g>
            )}
          </svg>
        </CinematicCameraLayer>
      </div>
    </div>
  );
}
