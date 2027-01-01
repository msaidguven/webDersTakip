'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { PALETTE } from '../data';
import { clamp01, easeOutCubic, lerp } from '../sceneUtils';
import {
  LaptopIllustration,
  PillLabel,
  SmartphoneIllustration,
  SwitchHubIllustration,
  TabletIllustration,
} from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 4: Ağ Üzerinde Veri İletimi
 * Canlı paketleme -> çoklu yönlendiricili rota -> alıcıda birleşme -> trafik darboğazı.
 */
export function Chapter4Scenes({ cue, progress, frame }: Props) {
  const t = clamp01(progress);
  const eased = easeOutCubic(t);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const isPacket = cue === 'packetize';
  const isRoute = cue === 'route';
  const isReassemble = cue === 'reassemble';
  const isTraffic = cue === 'traffic';

  const headline = isPacket
    ? '1. Aşama: Paketlenme ve Etiketleme'
    : isRoute
      ? '2. Aşama: Farklı Rotalardan Yönlendirme'
      : isReassemble
        ? '3. Aşama: Sıraya Göre Birleşme'
        : 'Ağ Trafiği ve Gecikmeler';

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
              border: `1.5px solid ${isTraffic ? PALETTE.coral : PALETTE.teal}`,
              color: isTraffic ? PALETTE.coral : PALETTE.teal,
            }}
          >
            Bölüm 04 · Veri İletimi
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
          {isPacket
            ? 'Her pakette gönderici, alıcı adresi ve sıra numarası vardır.'
            : isRoute
              ? 'Yönlendiriciler paketler için en uygun yolu seçer.'
              : isReassemble
                ? 'Farklı sırada gelseler de sıra numarasıyla birleşirler.'
                : 'Aynı anda çok veri gelince yığılma ve bekleme oluşur.'}
        </div>
      </div>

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
            {/* 1. PAKETLENME */}
            {isPacket && (
              <g>
                {/* Sol büyük dosya (katlı köşe + şeritler) */}
                <g transform="translate(215, 200)">
                  <rect x="-102" y="-92" width="204" height="184" rx="18" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="4" />
                  {/* Katlı köşe efekti */}
                  <polygon points="62,-92 102,-52 62,-52" fill="#CBD5E1" stroke={PALETTE.ink} strokeWidth="2.5" strokeLinejoin="round" />
                  <rect x="-78" y="-58" width="128" height="14" rx="5" fill="#94A3B8" opacity="0.5" />
                  <rect x="-78" y="-32" width="156" height="30" rx="8" fill={PALETTE.cyan} />
                  <rect x="-78" y="8" width="156" height="30" rx="8" fill={PALETTE.amberBright} />
                  <rect x="-78" y="48" width="156" height="30" rx="8" fill={PALETTE.teal} />
                  <text y="120" textAnchor="middle" fontSize="16" fontWeight="800" fill={PALETTE.ink}>
                    Büyük Veri Dosyası
                  </text>
                </g>

                {/* Bölünme okları */}
                {[110, 205, 300].map((py, idx) => (
                  <path
                    key={py}
                    d={`M 335 200 Q 410 ${idx === 0 ? 130 : idx === 2 ? 270 : 200} 480 ${py}`}
                    fill="none"
                    stroke={idx === 0 ? PALETTE.cyan : idx === 1 ? PALETTE.amberBright : PALETTE.teal}
                    strokeWidth="4.5"
                    strokeDasharray="9 7"
                    strokeDashoffset={-timeSec * 36}
                  />
                ))}

                {/* 3 etiketli veri paketi */}
                {[
                  { num: '#1', y: 110, color: PALETTE.cyan, ink: PALETTE.inkLight },
                  { num: '#2', y: 205, color: PALETTE.amberBright, ink: PALETTE.ink },
                  { num: '#3', y: 300, color: PALETTE.teal, ink: PALETTE.inkLight },
                ].map((pkt, i) => {
                  const shift = lerp(495, 560 + i * 16, eased);
                  return (
                    <g key={pkt.num} transform={`translate(${shift}, ${pkt.y})`}>
                      <rect x="0" y="-36" width="445" height="72" rx="14" fill={PALETTE.surface} stroke={pkt.color} strokeWidth="4" />
                      <rect x="12" y="-24" width="60" height="48" rx="10" fill={pkt.color} />
                      <text x="42" y="0" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="900" fill={pkt.ink}>
                        {pkt.num}
                      </text>
                      {/* Mini başlık / zarf etiketi */}
                      <text x="90" y="-9" fontSize="14.5" fontWeight="800" fill={PALETTE.ink}>
                        Gönderici: A  ·  Alıcı: B
                      </text>
                      <text x="90" y="14" fontSize="13" fontWeight="700" fill={PALETTE.inkSoft}>
                        Sıra Numarası: {pkt.num.replace('#', '')} / 3
                      </text>
                      {/* Veri yükü çubukları */}
                      <rect x="330" y="-14" width="90" height="10" rx="4" fill={pkt.color} opacity="0.7" />
                      <rect x="330" y="4" width="64" height="10" rx="4" fill={pkt.color} opacity="0.4" />
                    </g>
                  );
                })}
              </g>
            )}

            {/* 2. YÖNLENDİRME (3 FARKLI ROTA & MINI ROUTER DÜĞÜMLERİ) */}
            {isRoute && (
              <g>
                {/* Rotalar */}
                <path d="M 215 210 Q 600 40 985 210" fill="none" stroke={PALETTE.cyan} strokeWidth="5.5" strokeDasharray="12 7" opacity="0.85" />
                <path d="M 215 210 H 985" fill="none" stroke={PALETTE.amberBright} strokeWidth="5.5" strokeDasharray="12 7" opacity="0.85" />
                <path d="M 215 210 Q 600 380 985 210" fill="none" stroke={PALETTE.teal} strokeWidth="5.5" strokeDasharray="12 7" opacity="0.85" />

                {/* Yönlendirici ara düğümleri */}
                {[
                  { x: 600, y: 125, label: 'Rota A', border: PALETTE.cyan, pillY: 74 },
                  { x: 600, y: 210, label: 'Rota B', border: PALETTE.amberBright, pillY: 162 },
                  { x: 600, y: 295, label: 'Rota C', border: PALETTE.teal, pillY: 348 },
                ].map((r) => (
                  <g key={r.label}>
                    <g transform={`translate(${r.x}, ${r.y})`}>
                      <circle r="20" fill="#0F172A" stroke={r.border} strokeWidth="3.5" />
                      <path d="M -8 0 H 8 M 3 -5 L 8 0 L 3 5" fill="none" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                    <PillLabel
                      x={r.x}
                      y={r.pillY}
                      text={r.label}
                      width={106}
                      height={32}
                      bg={PALETTE.ink}
                      border={r.border}
                      textColor={PALETTE.inkLight}
                      fontSize={13.5}
                    />
                  </g>
                ))}

                {/* Gönderici & Alıcı Gerçek Cihazlar */}
                <LaptopIllustration x={145} y={208} scale={0.92} accent={PALETTE.ink} label="Gönderici" />
                <PillLabel x={145} y={282} text="Gönderici" width={118} height={28} border={PALETTE.ink} fontSize={12.5} />

                <LaptopIllustration x={1055} y={208} scale={0.92} accent={PALETTE.teal} label="Alıcı" />
                <PillLabel x={1055} y={282} text="Alıcı" width={98} height={28} border={PALETTE.teal} fontSize={12.5} />

                {/* Hareketli paketler — her biri kendi eğrisinin üstünde */}
                {(() => {
                  const u1 = (timeSec * 0.28 + 0.08) % 1;
                  const u2 = (timeSec * 0.24 + 0.35) % 1;
                  const u3 = (timeSec * 0.26 + 0.62) % 1;
                  const bez = (u: number, cy: number) => ({
                    x: (1 - u) * (1 - u) * 215 + 2 * (1 - u) * u * 600 + u * u * 985,
                    y: (1 - u) * (1 - u) * 210 + 2 * (1 - u) * u * cy + u * u * 210,
                  });
                  const p1 = bez(u1, 40);
                  const p2 = bez(u2, 210);
                  const p3 = bez(u3, 380);
                  return (
                    <>
                      <g transform={`translate(${p1.x}, ${p1.y})`}>
                        <rect x="-26" y="-18" width="52" height="36" rx="8" fill={PALETTE.cyan} stroke={PALETTE.ink} strokeWidth="2.5" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="900" fill={PALETTE.inkLight}>#1</text>
                      </g>
                      <g transform={`translate(${p2.x}, ${p2.y})`}>
                        <rect x="-26" y="-18" width="52" height="36" rx="8" fill={PALETTE.amberBright} stroke={PALETTE.ink} strokeWidth="2.5" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="900" fill={PALETTE.ink}>#2</text>
                      </g>
                      <g transform={`translate(${p3.x}, ${p3.y})`}>
                        <rect x="-26" y="-18" width="52" height="36" rx="8" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth="2.5" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="900" fill={PALETTE.inkLight}>#3</text>
                      </g>
                    </>
                  );
                })()}
              </g>
            )}

            {/* 3. ALICIDA BİRLEŞME */}
            {isReassemble && (
              <g>
                {/* Sol: Karışık varış sırası */}
                <PillLabel x={250} y={62} text="Geliş Sırası (Karışık)" width={220} height={32} border={PALETTE.border} fontSize={14} />

                {/* Kılavuz hatlar */}
                {[
                  { fromY: 138, toY: 278, color: PALETTE.teal },
                  { fromY: 215, toY: 138, color: PALETTE.cyan },
                  { fromY: 292, toY: 208, color: PALETTE.amberBright },
                ].map((line, i) => (
                  <path
                    key={i}
                    d={`M 335 ${line.fromY} C 520 ${line.fromY}, 560 ${line.toY}, 715 ${line.toY}`}
                    fill="none"
                    stroke={line.color}
                    strokeWidth="3"
                    strokeDasharray="8 7"
                    opacity="0.45"
                  />
                ))}

                {/* Sağ: Sıralı hedef ekran / dosya çerçevesi */}
                <PillLabel x={840} y={62} text="Alıcıda Yeniden Birleşme" width={246} height={32} border={PALETTE.teal} textColor={PALETTE.teal} fontSize={14} />
                <rect x="705" y="92" width="270" height="232" rx="22" fill={PALETTE.surface} stroke={PALETTE.teal} strokeWidth="4" strokeDasharray="10 6" />
                {[138, 208, 278].map((slotY, i) => (
                  <rect key={slotY} x="735" y={slotY - 26} width="210" height="52" rx="12" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 4">
                    <title>Sıra {i + 1}</title>
                  </rect>
                ))}

                {/* Hareket eden paketler */}
                {[
                  { label: '#3', y: 138, color: PALETTE.teal, targetY: 278, ink: PALETTE.inkLight },
                  { label: '#1', y: 215, color: PALETTE.cyan, targetY: 138, ink: PALETTE.inkLight },
                  { label: '#2', y: 292, color: PALETTE.amberBright, targetY: 208, ink: PALETTE.ink },
                ].map((pkt) => (
                  <g key={pkt.label} transform={`translate(${lerp(250, 840, eased)}, ${lerp(pkt.y, pkt.targetY, eased)})`}>
                    <rect x="-86" y="-24" width="172" height="48" rx="12" fill={pkt.color} stroke={PALETTE.ink} strokeWidth="3" />
                    <text textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" fill={pkt.ink}>
                      Paket {pkt.label}
                    </text>
                  </g>
                ))}

                {eased > 0.68 && (
                  <PillLabel
                    x={840}
                    y={362}
                    text="Özgün Veri Eksiksiz Oluşturuldu!"
                    width={318}
                    height={42}
                    bg={PALETTE.green}
                    border={PALETTE.green}
                    textColor={PALETTE.inkLight}
                    fontSize={15}
                  />
                )}
              </g>
            )}

            {/* 4. AĞ TRAFİĞİ VE GECİKME */}
            {isTraffic && (
              <g>
                {/* Sol: Gerçek çoklu cihazlar */}
                {[
                  { y: 100, type: 'laptop' },
                  { y: 215, type: 'tablet' },
                  { y: 330, type: 'phone' },
                ].map((dev, idx) => (
                  <g key={dev.type}>
                    <line x1="255" y1={dev.y} x2="480" y2="215" stroke={PALETTE.coral} strokeWidth="4.5" strokeDasharray="8 6" strokeDashoffset={-timeSec * 36} />
                    {dev.type === 'laptop' && <LaptopIllustration x={165} y={dev.y} scale={0.72} accent={PALETTE.coral} label={`Cihaz ${idx + 1}`} />}
                    {dev.type === 'tablet' && <TabletIllustration x={165} y={dev.y} scale={0.76} accent={PALETTE.amberBright} label={`Cihaz ${idx + 1}`} />}
                    {dev.type === 'phone' && <SmartphoneIllustration x={165} y={dev.y} scale={0.78} accent={PALETTE.coral} label={`Cihaz ${idx + 1}`} />}
                  </g>
                ))}

                {/* Merkez: Aşırı yüklenmiş Switch + Yığılma kuyruğu */}
                <g transform="translate(560, 215)">
                  <rect x="-98" y="-96" width="196" height="192" rx="22" fill="#FEE2E2" stroke={PALETTE.coral} strokeWidth="4.5" />
                  <text y="-64" textAnchor="middle" fontSize="16" fontWeight="900" fill={PALETTE.coral}>
                    YIĞILMA!
                  </text>
                  <SwitchHubIllustration x={0} y={-20} scale={0.92} overloaded label="YOĞUN TRAFİK" pulseTime={timeSec} />
                  {/* Kuyrukta bekleyen paketler */}
                  {[-54, -22, 10, 42].map((px, i) => {
                    const jitter = Math.sin(timeSec * 5 + i * 1.4) * 4;
                    return (
                      <rect
                        key={px}
                        x={px - 11}
                        y={32 + jitter}
                        width="22"
                        height="22"
                        rx="5"
                        fill={i % 2 === 0 ? PALETTE.amberBright : PALETTE.coral}
                        stroke={PALETTE.ink}
                        strokeWidth="2"
                      />
                    );
                  })}
                  <text y="74" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={PALETTE.ink}>
                    Paketler Sırada Bekliyor
                  </text>
                </g>

                {/* Yavaş çıkış hattı */}
                <line x1="658" y1="215" x2="845" y2="215" stroke={PALETTE.amber} strokeWidth="6" strokeDasharray="10 12" />

                {/* Sağ: Gerçek Laptop üzerinde takılan video / web ekranı */}
                <LaptopIllustration x={985} y={208} scale={1.45} accent={PALETTE.amberBright} dark>
                  <g>
                    {/* Yükleniyor halkası */}
                    <circle cx="0" cy="-14" r="14" fill="none" stroke="#334155" strokeWidth="4" />
                    <path
                      d="M 0 -28 A 14 14 0 0 1 14 -14"
                      fill="none"
                      stroke={PALETTE.amberBright}
                      strokeWidth="4"
                      strokeLinecap="round"
                      transform={`rotate(${(timeSec * 180) % 360} 0 -14)`}
                    />
                    <rect x="-44" y="10" width="88" height="8" rx="4" fill="#334155" />
                    <rect x="-44" y="10" width={lerp(18, 62, t)} height="8" rx="4" fill={PALETTE.amberBright} />
                    <text y="26" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={PALETTE.amberBright}>
                      Yükleniyor...
                    </text>
                  </g>
                </LaptopIllustration>
                <PillLabel x={985} y={322} text="Gecikme · Video Duraklıyor" width={232} height={34} border={PALETTE.amberBright} textColor={PALETTE.amber} fontSize={13} />
              </g>
            )}
          </svg>
        </CinematicCameraLayer>
      </div>
    </div>
  );
}
