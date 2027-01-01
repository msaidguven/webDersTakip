'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import { PALETTE } from '../data';
import { clamp01, lerp } from '../sceneUtils';
import {
  ModemRouterIllustration,
  PillLabel,
  ServerRackIllustration,
} from './NetworkIllustrations';

interface Props {
  cue: string;
  progress: number;
  frame?: VideoFrameContext;
}

/**
 * Bölüm 5: Ağ Teknolojileri ve Dijital Karbon Ayak İzi
 * Mat arduvaz koyu veri merkezi atmosferinden bilinçli alışkanlıklarla yeşil dengeye geçiş.
 */
export function Chapter5Scenes({ cue, progress, frame }: Props) {
  const t = clamp01(progress);
  const timeSec = frame?.currentTimeSec ?? progress * 6;
  const isEnergy = cue === 'energy';
  const isFootprint = cue === 'footprint';
  const isHabits = cue === 'habits';

  // Enerji göstergesi alışkanlıklarda belirgin şekilde düşer
  const meterLevel = isEnergy
    ? lerp(0.58, 0.88, t)
    : isFootprint
      ? lerp(0.84, 0.94, t)
      : lerp(0.88, 0.34, t);

  const headline = isEnergy
    ? 'Dev Sunucular Kesintisiz Elektrik Tüketir'
    : isFootprint
      ? 'Dijital Karbon Ayak İzi Nasıl Büyür?'
      : 'Küçük Alışkanlıklarla İzini Küçült';

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        padding: 'clamp(6px, 1.8cqw, 22px) clamp(10px, 3cqw, 38px)',
        background: `radial-gradient(ellipse at 50% 30%, #2B3B50 0%, ${PALETTE.slateTop} 60%, #151E2E 100%)`,
        color: PALETTE.inkLight,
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
              background: '#0F172A',
              border: `1.5px solid ${isHabits ? '#4ADE80' : '#FBBF24'}`,
              color: isHabits ? '#4ADE80' : '#FBBF24',
            }}
          >
            Bölüm 05 · Dijital Karbon Ayak İzi
          </div>
          <h2
            className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(11px, 3cqw, 36px)', color: PALETTE.inkLight }}
          >
            {headline}
          </h2>
        </div>

        {/* Canlı Enerji Sayacı */}
        <div
          className="rounded-xl px-4 py-2 border flex items-center gap-3 shadow-sm"
          style={{ background: '#0F172A', borderColor: '#475569' }}
        >
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
            Enerji Yükü
          </span>
          <div className="w-28 h-3 rounded-full bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.round(meterLevel * 100)}%`,
                background: isHabits ? '#4ADE80' : meterLevel > 0.78 ? '#F87171' : '#FBBF24',
              }}
            />
          </div>
          <span className="text-xs font-black tabular-nums w-9 text-right" style={{ color: isHabits ? '#4ADE80' : '#FBBF24' }}>
            {Math.round(meterLevel * 100)}%
          </span>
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
            {/* 1. VERİ MERKEZİ ENERJİ TÜKETİMİ */}
            {isEnergy && (
              <g>
                {/* Zemin perspektif çizgileri */}
                <path d="M 80 315 H 1120" stroke="#334155" strokeWidth="3" />
                {[200, 400, 600, 800, 1000].map((gx) => (
                  <line key={gx} x1={gx} y1="315" x2={gx + (gx - 600) * 0.16} y2="352" stroke="#334155" strokeWidth="2" />
                ))}

                {/* Elektrik akım hattı */}
                <path d="M 225 302 H 980" stroke="#FBBF24" strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={-timeSec * 40} opacity="0.85" />

                {/* 3 Gerçek LED Işıklı Sunucu Rafı */}
                <ServerRackIllustration x={225} y={196} scale={1.18} accent="#38BDF8" units={5} pulseTime={timeSec} />
                <ServerRackIllustration x={435} y={196} scale={1.18} accent="#38BDF8" units={5} pulseTime={timeSec + 1.2} warningUnit={1} />
                <ServerRackIllustration x={645} y={196} scale={1.18} accent="#38BDF8" units={5} pulseTime={timeSec + 2.4} />

                {/* Sağ üst: Dönen Soğutma Fanı Ünitesi */}
                <g transform="translate(945, 134)">
                  <rect x="-105" y="-56" width="210" height="112" rx="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="3.5" />
                  <g transform={`translate(-52, 0) rotate(${(timeSec * 140) % 360})`}>
                    <circle r="32" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
                    <path d="M 0 -26 C 12 -18 12 -6 0 0 C -12 -6 -12 -18 0 -26 Z" fill="#38BDF8" />
                    <path d="M 26 0 C 18 12 6 12 0 0 C 6 -12 18 -12 26 0 Z" fill="#38BDF8" />
                    <path d="M 0 26 C -12 18 -12 6 0 0 C 12 6 12 18 0 26 Z" fill="#38BDF8" />
                    <path d="M -26 0 C -18 -12 -6 -12 0 0 C -6 12 -18 12 -26 0 Z" fill="#38BDF8" />
                    <circle r="6" fill="#0F172A" />
                  </g>
                  <text x="38" y="-10" textAnchor="middle" fontSize="15" fontWeight="900" fill="#F8FAFC">Soğutma</text>
                  <text x="38" y="14" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7DD3FC">7/24 Aktif</text>
                </g>

                {/* Sağ alt: Modem */}
                <ModemRouterIllustration x={945} y={266} scale={0.92} accent="#FBBF24" showWifi waveTime={timeSec} title="MODEM" />

                <PillLabel
                  x={600}
                  y={374}
                  text="Paylaşım tasarruf sağlar ama sürekli elektrik harcar"
                  width={510}
                  height={42}
                  bg="#0F172A"
                  border="#38BDF8"
                  textColor="#F8FAFC"
                  fontSize={15}
                />
              </g>
            )}

            {/* 2. DİJİTAL KARBON AYAK İZİ */}
            {isFootprint && (
              <g>
                {/* Akış bağlantıları */}
                {[115, 210, 305].map((sy, idx) => (
                  <path
                    key={sy}
                    d={`M 390 ${sy} C 520 ${sy}, 560 210, 695 210`}
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="4.5"
                    strokeDasharray="10 7"
                    strokeDashoffset={-timeSec * (32 + idx * 5)}
                  />
                ))}

                {/* 3 Somut İkonlu Tüketim Kaynağı */}
                {[
                  { y: 115, label: 'Gereksiz Video İzleme', icon: 'video' },
                  { y: 210, label: 'Kullanılmayan Dosyalar', icon: 'folder' },
                  { y: 305, label: 'Büyük Gereksiz Ekler', icon: 'mail' },
                ].map((src) => (
                  <g key={src.label} transform={`translate(230, ${src.y})`}>
                    <rect x="-165" y="-32" width="330" height="64" rx="16" fill="#0F172A" stroke="#F87171" strokeWidth="3" />
                    <g transform="translate(-124, 0)">
                      <circle r="19" fill="#1E293B" stroke="#F87171" strokeWidth="2" />
                      {src.icon === 'video' && <polygon points="-5,-8 9,0 -5,8" fill="#FBBF24" />}
                      {src.icon === 'folder' && <path d="M -9 -6 H -2 L 1 -3 H 9 V 7 H -9 Z" fill="#38BDF8" />}
                      {src.icon === 'mail' && (
                        <g>
                          <rect x="-9" y="-6" width="18" height="12" rx="2" fill="none" stroke="#F87171" strokeWidth="2" />
                          <path d="M -9 -6 L 0 1 L 9 -6" fill="none" stroke="#F87171" strokeWidth="2" />
                        </g>
                      )}
                    </g>
                    <text x="16" textAnchor="middle" dominantBaseline="central" fontSize="15.5" fontWeight="800" fill="#F8FAFC">
                      {src.label}
                    </text>
                  </g>
                ))}

                {/* Sağ: Yükselen katmanlı sera gazı bulutu */}
                <g transform={`translate(865, 210) scale(${0.92 + t * 0.1})`}>
                  {/* Arka CO2 kabarcıkları */}
                  <circle cx="-118" cy="-86" r="18" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" opacity="0.7" />
                  <text x="-118" y="-86" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fill="#E2E8F0">CO₂</text>
                  <circle cx="114" cy="-98" r="22" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" opacity="0.75" />
                  <text x="114" y="-98" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fill="#E2E8F0">CO₂</text>

                  <circle cx="-106" cy="22" r="64" fill="#334155" stroke="#475569" strokeWidth="3" />
                  <circle cx="106" cy="22" r="64" fill="#334155" stroke="#475569" strokeWidth="3" />
                  <circle cx="0" cy="0" r="122" fill="#1E293B" stroke="#F87171" strokeWidth="5" />
                  <text y="-28" textAnchor="middle" fontSize="24" fontWeight="900" fill="#F8FAFC">
                    Dijital Karbon
                  </text>
                  <text y="6" textAnchor="middle" fontSize="24" fontWeight="900" fill="#FCA5A5">
                    Ayak İzi
                  </text>
                  <text y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#E2E8F0">
                    Atmosfere Sera Gazı Salımı
                  </text>
                </g>
              </g>
            )}

            {/* 3. ÇÖZÜM ALIŞKANLIKLARI (SOMUT MİNİ İLLÜSTRASYONLU) */}
            {isHabits && (
              <g>
                {[
                  { x: 225, title: 'Sekmeleri Kapat', note: 'Açık bırakma', color: '#38BDF8', kind: 'tabs' },
                  { x: 600, title: 'Dosyaları Temizle', note: 'Gereksizi sil', color: '#4ADE80', kind: 'trash' },
                  { x: 975, title: 'Tamamen Kapat', note: 'Bekletmede bırakma', color: '#FBBF24', kind: 'power' },
                ].map((h) => (
                  <g key={h.title} transform={`translate(${h.x}, 182)`}>
                    <rect x="-152" y="-102" width="304" height="204" rx="22" fill="#0F172A" stroke={h.color} strokeWidth="4" />

                    {/* Somut Mini Görsel */}
                    {h.kind === 'tabs' && (
                      <g transform="translate(0, -34)">
                        <rect x="-70" y="-26" width="140" height="54" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
                        <rect x="-62" y="-18" width="38" height="12" rx="3" fill="#38BDF8" />
                        <rect x="-18" y="-18" width="38" height="12" rx="3" fill="#475569" />
                        <path d="M 38 -16 L 46 -8 M 46 -16 L 38 -8" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" />
                        <rect x="-62" y="2" width="124" height="18" rx="4" fill="#334155" />
                      </g>
                    )}
                    {h.kind === 'trash' && (
                      <g transform="translate(0, -34)">
                        <rect x="-26" y="-14" width="52" height="44" rx="6" fill="#1E293B" stroke="#4ADE80" strokeWidth="2.8" />
                        <line x1="-34" y1="-16" x2="34" y2="-16" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
                        <rect x="-10" y="-25" width="20" height="9" rx="3" fill="#4ADE80" />
                        <line x1="-10" y1="-2" x2="-10" y2="18" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="0" y1="-2" x2="0" y2="18" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="10" y1="-2" x2="10" y2="18" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" />
                      </g>
                    )}
                    {h.kind === 'power' && (
                      <g transform="translate(0, -34)">
                        <circle r="28" fill="#1E293B" stroke="#FBBF24" strokeWidth="3.5" />
                        <path d="M -12 -10 A 15 15 0 1 0 12 -10" fill="none" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
                        <line x1="0" y1="-18" x2="0" y2="-2" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
                      </g>
                    )}

                    <text y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill="#F8FAFC">
                      {h.title}
                    </text>
                    <text y="66" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#CBD5E1">
                      {h.note}
                    </text>
                  </g>
                ))}

                <PillLabel
                  x={600}
                  y={352}
                  text="Küçük Adımlar = Daha Küçük Karbon Ayak İzi"
                  width={510}
                  height={48}
                  bg="#15803D"
                  border="#15803D"
                  textColor="#F8FAFC"
                  fontSize={16}
                />
              </g>
            )}
          </svg>
        </CinematicCameraLayer>
      </div>
    </div>
  );
}
