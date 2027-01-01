'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { PALETTE } from '../data';
import { clamp01, easeOutCubic, hasReachedPhrase, lerp } from '../sceneUtils';
import {
  LaptopIllustration,
  ModemRouterIllustration,
  PillLabel,
  ServerRackIllustration,
  TabletIllustration,
} from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 1: İletişimin Tarihsel Gelişimi
 * Sıcak parşömen atmosferinden çelik-mavi dijital ağ atmosferine dönüşen canlı sahne.
 */
export function Chapter1Scenes({ cue, progress, frame }: Props) {
  const isDigital = cue === 'digital';
  const isTelegraph = cue === 'telegraph';
  const isLetter = cue === 'letter';
  const isSmoke = cue === 'smoke';

  const t = clamp01(progress);
  const eased = easeOutCubic(clamp01(t * 1.35));
  const timeSec = frame?.currentTimeSec ?? progress * 6;

  const weatherReached = frame
    ? hasReachedPhrase(frame, 'yağmur', 0.34)
    : t > 0.34;
  const weatherStrength = isSmoke
    ? weatherReached
      ? clamp01((t - 0.28) / 0.4)
      : clamp01(t * 0.4)
    : 0;

  const phoneReached = frame
    ? hasReachedPhrase(frame, 'telefon', 0.42)
    : t > 0.42;

  const bgStyle = isDigital
    ? `radial-gradient(ellipse at 55% 40%, #E7EEF5 0%, ${PALETTE.bgTop} 58%, ${PALETTE.bgBottom} 100%)`
    : `radial-gradient(ellipse at 30% 25%, #F4EEE2 0%, ${PALETTE.historyTop} 58%, ${PALETTE.historyBottom} 100%)`;

  const headline = isSmoke
    ? 'Dumanla İşaret: Hava Koşullarına Bağlı'
    : isLetter
      ? 'Mektup: Kalıcı Ama Yavaş'
      : isTelegraph
        ? 'Telgraf ve Telefon: Kabloyla Gelen Hız'
        : 'Dijital Ağlar: Yolculuğun Güncel Hâli';

  const subNote = isSmoke
    ? 'Yağmur, rüzgâr ve sis dumanı dağıtarak iletişimi zorlaştırır.'
    : isLetter
      ? 'Yazılı mesaj kalıcıdır ancak alıcıya ulaşması günler veya haftalar sürer.'
      : isTelegraph
        ? 'Elektrik sinyalleri mesajı, telefon ise sesi tellerle anlık taşır.'
        : 'Ortak amaç hep aynı kaldı: bilgiyi bir noktadan diğerine ulaştırmak.';

  // Mektup kıvrımlı rota boyunca ilerler (quadratic Bezier)
  const lu = easeOutCubic(t);
  const lx = (1 - lu) * (1 - lu) * 210 + 2 * (1 - lu) * lu * 590 + lu * lu * 970;
  const ly = (1 - lu) * (1 - lu) * 255 + 2 * (1 - lu) * lu * 135 + lu * lu * 235;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between transition-colors duration-700"
      style={{
        padding: 'clamp(6px, 1.8cqw, 22px) clamp(10px, 3cqw, 38px)',
        background: bgStyle,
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
              background: isDigital ? PALETTE.surface : PALETTE.surfaceWarm,
              border: `1.5px solid ${isDigital ? PALETTE.teal : PALETTE.amber}`,
              color: isDigital ? PALETTE.teal : PALETTE.amber,
            }}
          >
            Bölüm 01 · Tarihsel Gelişim
          </div>
          <h2
            className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(11px, 3cqw, 36px)' }}
          >
            {headline}
          </h2>
        </div>
        <div
          className="rounded-lg font-bold max-w-sm border shadow-sm"
          style={{
            padding: 'clamp(2px, 0.6cqw, 8px) clamp(6px, 1.1cqw, 14px)',
            fontSize: 'clamp(6px, 1.1cqw, 13.5px)',
            background: 'rgba(241, 245, 249, 0.96)',
            borderColor: PALETTE.border,
            color: PALETTE.inkSoft,
          }}
        >
          {subNote}
        </div>
      </div>

      {/* Ana animasyon sahnesi */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        <CinematicCameraLayer
          progress={t}
          preset={isDigital ? 'zoom-in' : 'pan-right'}
          zoomFrom={1.0}
          zoomTo={1.03}
          panXFrom={isDigital ? 0 : 8}
          panXTo={isDigital ? 0 : -8}
          className="w-full h-full flex items-center justify-center"
        >
          <svg
            viewBox="0 0 1200 420"
            className="w-full h-full max-h-[430px]"
            role="img"
            aria-label={headline}
          >
            {/* Alt katmanlı dağ/tepe manzarası — yalnızca tarih sahnelerinde */}
            {!isDigital && (
              <g>
                {/* Uzak güneş / sisli disk */}
                <circle
                  cx={isSmoke ? 920 : 250}
                  cy="96"
                  r="48"
                  fill="#FDE68A"
                  opacity={isSmoke ? Math.max(0.2, 0.55 - weatherStrength * 0.35) : 0.45}
                />
                {/* Uzak tepeler */}
                <path
                  d="M 0 355 Q 190 220 390 325 T 820 315 Q 1010 215 1200 340 V 420 H 0 Z"
                  fill="#D2C7B2"
                  opacity="0.72"
                />
                {/* Orta tepeler */}
                <path
                  d="M 0 375 Q 200 265 410 355 T 790 345 Q 995 255 1200 365 V 420 H 0 Z"
                  fill="#C2B59D"
                  opacity="0.82"
                />
                {/* Ön zemin */}
                <path
                  d="M 0 392 Q 300 338 600 385 T 1200 368 V 420 H 0 Z"
                  fill="#AEA086"
                  opacity="0.8"
                />
              </g>
            )}

            {/* 1. DUMAN SAHNESİ */}
            {isSmoke && (
              <g>
                {/* Sol tepe ateş düzeneği — odunlar, taş çember, alev */}
                <g transform="translate(215, 298)">
                  {/* Taşlar */}
                  {[-32, -16, 0, 16, 32].map((sx) => (
                    <ellipse key={sx} cx={sx} cy="16" rx="10" ry="6" fill="#57534E" stroke="#292524" strokeWidth="1.5" />
                  ))}
                  {/* Çapraz odunlar */}
                  <rect x="-26" y="4" width="52" height="9" rx="4" transform="rotate(-14)" fill="#78350F" />
                  <rect x="-26" y="4" width="52" height="9" rx="4" transform="rotate(14)" fill="#92400E" />
                  {/* Çok katmanlı alev */}
                  <path
                    d={`M 0 ${-36 - Math.sin(timeSec * 6) * 4} Q 20 -12 0 12 Q -20 -12 0 ${-36 - Math.sin(timeSec * 6) * 4} Z`}
                    fill={PALETTE.amberBright}
                  />
                  <path
                    d={`M 0 ${-20 - Math.sin(timeSec * 8) * 3} Q 10 -4 0 10 Q -10 -4 0 ${-20 - Math.sin(timeSec * 8) * 3} Z`}
                    fill="#FDE047"
                  />
                </g>

                {/* Yükselen ve rüzgârla dağılan hacimli duman bulutları */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const drift = Math.sin(timeSec * 1.4 + i) * 6;
                  const baseCy = 238 - i * 33;
                  const baseCx = 215 + i * 26 + weatherStrength * (135 + i * 78) + drift;
                  const dy = weatherStrength * (i % 2 === 0 ? -14 : 18);
                  const r = 18 + i * 7.5;
                  return (
                    <g key={i} opacity={Math.max(0.28, 0.85 - weatherStrength * 0.48)}>
                      <ellipse
                        cx={baseCx}
                        cy={baseCy + dy}
                        rx={r * (1 + weatherStrength * 0.55)}
                        ry={r * 0.68}
                        fill="#64748B"
                      />
                      <ellipse
                        cx={baseCx - r * 0.25}
                        cy={baseCy + dy - r * 0.14}
                        rx={r * 0.55}
                        ry={r * 0.35}
                        fill="#94A3B8"
                        opacity="0.65"
                      />
                    </g>
                  );
                })}

                {/* Sağ taş gözcü kulesi */}
                <g transform="translate(970, 265)">
                  <rect x="-24" y="-36" width="48" height="90" rx="4" fill="#78716C" stroke="#44403C" strokeWidth="2.5" />
                  <rect x="-32" y="-54" width="64" height="22" rx="4" fill="#57534E" stroke="#292524" strokeWidth="2" />
                  {/* Mazgallar */}
                  <rect x="-30" y="-66" width="14" height="12" rx="2" fill="#57534E" />
                  <rect x="-7" y="-66" width="14" height="12" rx="2" fill="#57534E" />
                  <rect x="16" y="-66" width="14" height="12" rx="2" fill="#57534E" />
                  {/* Gözcü penceresi */}
                  <rect x="-8" y="-16" width="16" height="22" rx="8" fill="#292524" />
                  {/* Küçük bayrak */}
                  <line x1="0" y1="-66" x2="0" y2="-100" stroke="#292524" strokeWidth="3" />
                  <path d="M 0 -100 L 28 -91 L 0 -82 Z" fill={PALETTE.amber} />
                </g>

                {/* Yağmur ve rüzgâr katmanı */}
                {weatherStrength > 0.08 && (
                  <g opacity={weatherStrength}>
                    {/* Kara bulut */}
                    <g transform="translate(610, 82)">
                      <ellipse cx="-65" cy="10" rx="52" ry="26" fill="#475569" />
                      <ellipse cx="0" cy="0" rx="70" ry="34" fill="#334155" />
                      <ellipse cx="68" cy="12" rx="50" ry="24" fill="#475569" />
                    </g>
                    {/* Eğik yağmur damlaları */}
                    {[470, 520, 570, 620, 670, 720, 770].map((x, idx) => {
                      const yOff = ((timeSec * 120 + idx * 35) % 90);
                      return (
                        <line
                          key={x}
                          x1={x}
                          y1={105 + yOff}
                          x2={x - 22}
                          y2={145 + yOff}
                          stroke={PALETTE.cyan}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      );
                    })}
                    {/* Rüzgâr akımları */}
                    <path
                      d="M 330 148 Q 450 128 575 150"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="12 10"
                      strokeDashoffset={-timeSec * 60}
                    />
                    <PillLabel
                      x={610}
                      y={38}
                      text="Rüzgâr · Yağmur · Sis Engeli"
                      width={270}
                      height={36}
                      border={PALETTE.coral}
                      textColor={PALETTE.coral}
                      fontSize={15}
                    />
                  </g>
                )}

                <PillLabel x={215} y={356} text="Gönderen Tepe" width={156} />
                <PillLabel x={970} y={356} text="Alıcı Gözcü Kulesi" width={176} />
              </g>
            )}

            {/* 2. MEKTUP SAHNESİ */}
            {isLetter && (
              <g>
                {/* Kıvrımlı posta yolu */}
                <path
                  d="M 210 255 Q 590 135 970 235"
                  fill="none"
                  stroke="#92400E"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.22"
                />
                <path
                  d="M 210 255 Q 590 135 970 235"
                  fill="none"
                  stroke="#78350F"
                  strokeWidth="5"
                  strokeDasharray="16 12"
                  strokeLinecap="round"
                  opacity="0.8"
                />

                {/* Yol kenarı mesafe işaretleri */}
                {[
                  { x: 390, y: 214, label: '1. Gün' },
                  { x: 590, y: 196, label: '4. Gün' },
                  { x: 790, y: 204, label: '1. Hafta' },
                ].map((m) => (
                  <g key={m.label}>
                    <line x1={m.x} y1={m.y + 8} x2={m.x} y2={m.y + 38} stroke="#57534E" strokeWidth="3.5" />
                    <PillLabel x={m.x} y={m.y + 52} text={m.label} width={86} height={26} fontSize={12} border="#78350F" />
                  </g>
                ))}

                {/* Üst zaman takvim göstergesi */}
                <PillLabel
                  x={600}
                  y={62}
                  text="Süre: Günler hatta Haftalar"
                  width={296}
                  height={44}
                  border={PALETTE.amber}
                  textColor={PALETTE.ink}
                  fontSize={16}
                />

                {/* Sol: Yazan Ev / Posta Masası */}
                <g transform="translate(185, 250)">
                  <rect x="-46" y="-32" width="92" height="72" rx="8" fill={PALETTE.surfaceWarm} stroke="#78350F" strokeWidth="3" />
                  <polygon points="-58,-30 0,-70 58,-30" fill="#B45309" stroke="#78350F" strokeWidth="2.5" strokeLinejoin="round" />
                  <rect x="-14" y="6" width="28" height="34" rx="4" fill="#78350F" />
                  <rect x="-32" y="-12" width="16" height="16" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.5" />
                  <rect x="16" y="-12" width="16" height="16" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.5" />
                </g>
                <PillLabel x={185} y={336} text="Gönderen" width={118} border="#78350F" />

                {/* Sağ: Alıcı Posta Kutusu */}
                <g transform="translate(995, 235)">
                  <rect x="-6" y="18" width="12" height="54" rx="3" fill="#57534E" />
                  <rect x="-42" y="-34" width="84" height="54" rx="14" fill="#334155" stroke="#0F172A" strokeWidth="3" />
                  <rect x="-24" y="-18" width="48" height="8" rx="4" fill="#FDE68A" />
                  <circle cx="30" cy="-2" r="5" fill={PALETTE.coral} />
                  <rect x="28" y="-36" width="6" height="34" rx="2" fill={PALETTE.coral} />
                  <polygon points="34,-36 52,-29 34,-22" fill={PALETTE.coral} />
                </g>
                <PillLabel x={995} y={336} text="Alıcı · Kalıcı Kayıt" width={174} border={PALETTE.ink} />

                {/* Hareket eden mühürlü zarf */}
                <g transform={`translate(${lx}, ${ly - 26}) rotate(${Math.sin(t * Math.PI * 2) * 4})`}>
                  <rect x="-52" y="-34" width="104" height="68" rx="8" fill="#FEF3C7" stroke={PALETTE.amber} strokeWidth="3.5" />
                  <path d="M -50 -32 L 0 8 L 50 -32" fill="none" stroke={PALETTE.amber} strokeWidth="3.5" strokeLinejoin="round" />
                  <circle cx="0" cy="8" r="10" fill={PALETTE.coral} stroke="#7F1D1D" strokeWidth="2" />
                </g>
              </g>
            )}

            {/* 3. TELGRAF & TELEFON SAHNESİ */}
            {isTelegraph && (
              <g>
                {/* Üst hat: Ahşap direkler & Telgraf teli */}
                <g>
                  {[210, 600, 990].map((px) => (
                    <g key={px}>
                      <rect x={px - 6} y="92" width="12" height="106" rx="3" fill="#78350F" />
                      <rect x={px - 24} y="106" width="48" height="8" rx="3" fill="#92400E" />
                      <circle cx={px - 18} cy="102" r="4" fill="#E0F2FE" stroke="#334155" strokeWidth="1.5" />
                      <circle cx={px + 18} cy="102" r="4" fill="#E0F2FE" stroke="#334155" strokeWidth="1.5" />
                    </g>
                  ))}
                  {/* Sarkıtlı tel */}
                  <path
                    d="M 210 102 Q 405 128 600 102 Q 795 128 990 102"
                    fill="none"
                    stroke={PALETTE.ink}
                    strokeWidth="4"
                  />
                  {/* Elektrik nokta-çizgi darbesi */}
                  {[0, 1, 2, 3, 4].map((idx) => {
                    const u = (timeSec * 0.45 + idx * 0.2) % 1;
                    const px = lerp(225, 975, u);
                    const py = u < 0.5
                      ? 102 + Math.sin(u * 2 * Math.PI) * 14
                      : 102 + Math.sin((u - 0.5) * 2 * Math.PI) * 14;
                    return idx % 2 === 0 ? (
                      <rect key={idx} x={px - 13} y={py - 7} width="26" height="14" rx="7" fill={PALETTE.amberBright} stroke={PALETTE.ink} strokeWidth="2" />
                    ) : (
                      <circle key={idx} cx={px} cy={py} r="7.5" fill={PALETTE.cyan} stroke={PALETTE.ink} strokeWidth="2" />
                    );
                  })}

                  {/* Sol & sağ telgraf istasyonu */}
                  <g transform="translate(150, 146)">
                    <rect x="-46" y="-26" width="92" height="52" rx="10" fill={PALETTE.surface} stroke={PALETTE.amber} strokeWidth="3" />
                    <rect x="-24" y="-6" width="48" height="10" rx="3" fill="#78350F" />
                    <circle cx="-14" cy="-12" r="6" fill={PALETTE.amberBright} />
                    <rect x="6" y="-12" width="18" height="8" rx="2" fill="#334155" />
                  </g>
                  <PillLabel x={150} y={194} text="Telgraf" width={96} border={PALETTE.amber} />
                  <PillLabel x={600} y={50} text="19. Yüzyıl · Elektrik Sinyalleri" width={300} height={36} border={PALETTE.amber} />
                  <PillLabel x={1050} y={194} text="Alıcı İstasyon" width={132} border={PALETTE.amber} />
                </g>

                {/* Alt hat: Klasik Telefonlar ve Canlı Ses Dalgası */}
                <g opacity={phoneReached ? 1 : 0.78}>
                  <path
                    d={`M 235 302 ${Array.from({ length: 10 })
                      .map((_, idx) => {
                        const x1 = 235 + idx * 73 + 36;
                        const amp = phoneReached ? (idx % 2 === 0 ? -36 : 36) * (0.7 + 0.3 * Math.sin(timeSec * 5 + idx)) : 0;
                        return `Q ${x1} ${302 + amp} ${235 + (idx + 1) * 73} 302`;
                      })
                      .join(' ')}`}
                    fill="none"
                    stroke={PALETTE.teal}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />

                  {/* Sol & Sağ Telefon İllüstrasyonu */}
                  {[165, 1035].map((tx, idx) => (
                    <g key={tx} transform={`translate(${tx}, 302)`}>
                      {/* Gövde */}
                      <rect x="-38" y="-16" width="76" height="46" rx="12" fill={PALETTE.teal} stroke={PALETTE.ink} strokeWidth="3" />
                      {/* Kadran */}
                      <circle cx="0" cy="8" r="14" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="2" />
                      <circle cx="0" cy="8" r="5" fill={PALETTE.teal} />
                      {/* Ahize */}
                      <path
                        d="M -42 -26 Q 0 -46 42 -26"
                        fill="none"
                        stroke={PALETTE.ink}
                        strokeWidth="12"
                        strokeLinecap="round"
                      />
                      <text y="50" textAnchor="middle" fontSize="13" fontWeight="800" fill={PALETTE.ink}>
                        {idx === 0 ? 'Telefon' : 'Anlık Ses'}
                      </text>
                    </g>
                  ))}

                  <PillLabel
                    x={600}
                    y={368}
                    text="Tellerle Anlık Ses İletişimi"
                    width={296}
                    height={36}
                    border={PALETTE.teal}
                  />
                </g>
              </g>
            )}

            {/* 4. DİJİTAL AĞLARA DÖNÜŞÜM */}
            {isDigital && (
              <g>
                {/* Akış hattı */}
                <path
                  d="M 110 190 H 710"
                  stroke={PALETTE.cyan}
                  strokeWidth="5"
                  strokeDasharray="10 8"
                  strokeDashoffset={-timeSec * 36}
                />

                {/* 4 Küçük Tarihsel İstasyon İkonu */}
                {[
                  { x: 145, label: 'Duman', color: '#64748B', icon: 'smoke' },
                  { x: 320, label: 'Mektup', color: PALETTE.amber, icon: 'letter' },
                  { x: 495, label: 'Telgraf', color: PALETTE.cyan, icon: 'telegraph' },
                  { x: 670, label: 'Telefon', color: PALETTE.teal, icon: 'phone' },
                ].map((step) => (
                  <g key={step.label} transform={`translate(${step.x}, 190)`}>
                    <circle r="48" fill={PALETTE.surface} stroke={step.color} strokeWidth="3.5" />
                    {step.icon === 'smoke' && (
                      <g>
                        <ellipse cx="0" cy="-6" rx="18" ry="11" fill="#64748B" />
                        <ellipse cx="10" cy="-18" rx="12" ry="8" fill="#94A3B8" />
                        <path d="M 0 10 Q 8 18 0 24 Q -8 18 0 10 Z" fill={PALETTE.amberBright} />
                      </g>
                    )}
                    {step.icon === 'letter' && (
                      <g>
                        <rect x="-20" y="-14" width="40" height="28" rx="4" fill="#FEF3C7" stroke={PALETTE.amber} strokeWidth="2.5" />
                        <path d="M -18 -12 L 0 3 L 18 -12" fill="none" stroke={PALETTE.amber} strokeWidth="2.5" />
                      </g>
                    )}
                    {step.icon === 'telegraph' && (
                      <g>
                        <line x1="-22" y1="0" x2="22" y2="0" stroke={PALETTE.ink} strokeWidth="3" />
                        <rect x="-18" y="-12" width="16" height="8" rx="4" fill={PALETTE.amberBright} />
                        <circle cx="12" cy="-8" r="5" fill={PALETTE.cyan} />
                      </g>
                    )}
                    {step.icon === 'phone' && (
                      <g>
                        <rect x="-16" y="-8" width="32" height="20" rx="6" fill={PALETTE.teal} />
                        <path d="M -18 -12 Q 0 -22 18 -12" fill="none" stroke={PALETTE.ink} strokeWidth="5" strokeLinecap="round" />
                      </g>
                    )}
                    <PillLabel x={0} y={68} text={step.label} width={96} height={28} border={step.color} fontSize={13} />
                  </g>
                ))}

                {/* Sağ: Modern Dijital Ağ Kümesi */}
                <g transform={`translate(970, 195) scale(${0.92 + eased * 0.08})`}>
                  <circle r="138" fill="#E0E7FF" opacity="0.55" stroke={PALETTE.indigo} strokeWidth="3" strokeDasharray="10 8" />
                  <line x1="-65" y1="40" x2="0" y2="-35" stroke={PALETTE.cyan} strokeWidth="3.5" />
                  <line x1="65" y1="40" x2="0" y2="-35" stroke={PALETTE.teal} strokeWidth="3.5" />
                  <line x1="-65" y1="40" x2="65" y2="40" stroke={PALETTE.indigo} strokeWidth="3.5" />
                  <ModemRouterIllustration x={0} y={-44} scale={0.62} accent={PALETTE.indigo} showWifi waveTime={timeSec} title="AĞ" />
                  <LaptopIllustration x={-72} y={48} scale={0.48} accent={PALETTE.cyan} />
                  <ServerRackIllustration x={72} y={38} scale={0.44} accent={PALETTE.teal} units={3} pulseTime={timeSec} />
                  <TabletIllustration x={0} y={62} scale={0.42} accent={PALETTE.amber} />
                  <PillLabel x={0} y={136} text="Bilgisayar Ağları" width={174} height={34} bg={PALETTE.indigo} border={PALETTE.indigo} textColor="#F8FAFC" fontSize={15} />
                </g>

                {/* Alt ortak amaç bandı */}
                <PillLabel
                  x={520}
                  y={365}
                  text="Ortak Amaç: Bilgiyi Bir Noktadan Diğerine Ulaştırmak"
                  width={540}
                  height={46}
                  bg={PALETTE.ink}
                  border={PALETTE.ink}
                  textColor={PALETTE.inkLight}
                  fontSize={16}
                />
              </g>
            )}
          </svg>
        </CinematicCameraLayer>
      </div>

      {/* Alt zaman çizelgesi çubuğu */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-4">
        {[
          { key: 'smoke', label: 'Duman' },
          { key: 'letter', label: 'Mektup' },
          { key: 'telegraph', label: 'Telgraf & Telefon' },
          { key: 'digital', label: 'Bilgisayar Ağları' },
        ].map((item) => {
          const active = cue === item.key;
          return (
            <div
              key={item.key}
              className="rounded-full px-3 sm:px-4 py-1 text-xs sm:text-sm font-extrabold border-2 transition-all"
              style={{
                background: active ? PALETTE.ink : PALETTE.surface,
                borderColor: active ? PALETTE.ink : PALETTE.border,
                color: active ? PALETTE.inkLight : PALETTE.inkSoft,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
