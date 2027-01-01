'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getCueProgress, pop, wave } from '../sceneUtils';

/** Fotosentez hız ölçümü (CO2 tüketimi / O2 üretimi) ve 5 ana faktör. */
export function MeasurementFactorsScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-meas-1', 'c4-meas-2');
  const t = frame.currentTimeSec;

  const factors = [
    { title: 'Işık Şiddeti', kind: 'Çevresel', color: '#B45309', soft: '#FEF3C7' },
    { title: 'Işığın Dalga Boyu', kind: 'Çevresel', color: '#BE185D', soft: '#FCE7F3' },
    { title: 'Ortam Sıcaklığı', kind: 'Çevresel', color: '#C2410C', soft: '#FFEDD5' },
    { title: 'Klorofil Miktarı', kind: 'Genetik', color: '#047857', soft: '#D1FAE5' },
    { title: 'CO₂ Yoğunluğu', kind: 'Çevresel', color: '#0369A1', soft: '#E0F2FE' },
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 25% 25%, #E7ECEF 0%, #D7E2E0 56%, #C6D6D2 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6D28D9]">Ölçüm ve Belirleyiciler</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Fotosentez Hızını Etkileyen Faktörler</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(260 270)">
          <rect x="-185" y="-155" width="370" height="310" rx="24" fill="#F5F8F6" stroke="#0284C7" strokeWidth="2.8" />
          <text y="-114" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800" letterSpacing="1.6">HIZ NASIL ÖLÇÜLÜR?</text>

          <rect x="-70" y="-82" width="140" height="150" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          {[0, 1, 2, 3, 4].map((i) => {
            const rise = (t * 48 + i * 28) % 126;
            const bx = -38 + (i % 3) * 38;
            return <circle key={i} cx={bx} cy={52 - rise} r={6 + (i % 2) * 3} fill="#059669" opacity={1 - rise / 130} />;
          })}

          <text y="102" textAnchor="middle" fill="#0E241E" fontSize="18" fontWeight="800">Birim zamanda:</text>
          <text y="128" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">Üretilen O₂ veya Tüketilen CO₂</text>
        </g>

        <g transform="translate(560 72)">
          {factors.map((f, idx) => {
            const y = idx * 84;
            const a = 0.45 + 0.55 * pop(p, idx * 0.1 + 0.1, idx * 0.1 + 0.45);
            return (
              <g key={f.title} transform={`translate(0 ${y})`} opacity={a}>
                <rect x="0" y="0" width="600" height="66" rx="16" fill="#F5F8F6" stroke={f.color} strokeWidth="2.4" />
                <circle cx="38" cy="33" r={11 + wave(t, 2, idx) * 1.5} fill={f.color} />
                <text x="68" y="39" fill="#0E241E" fontSize="22" fontWeight="800">{f.title}</text>
                <rect x="468" y="17" width="112" height="32" rx="10" fill={f.soft} stroke={f.color} strokeWidth="1.5" />
                <text x="524" y="38" textAnchor="middle" fill={f.color} fontSize="14" fontWeight="800">{f.kind}</text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/** Işık şiddeti ve CO2 yoğunluğu doygunluk eğrileri. */
export function SaturationCurvesScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-curve-1', 'c4-curve-2');
  const draw1 = 0.25 + 0.75 * pop(p, 0.05, 0.55);
  const draw2 = 0.25 + 0.75 * pop(p, 0.35, 0.85);

  const curvePath = 'M 60 270 C 120 130, 210 95, 290 92 L 450 92';
  const len = 520;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 45%, #E7EEF0 0%, #D6E2E0 56%, #C5D5D2 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0369A1]">Sınırlandırıcı Etki Grafikleri</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Doygunluk Noktası ve Sabitlenme</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        {/* Left Chart: Light Intensity */}
        <g transform="translate(80 95)">
          <rect x="0" y="0" width="510" height="350" rx="22" fill="#F5F8F6" stroke="#D97706" strokeWidth="2.5" />
          <text x="255" y="38" textAnchor="middle" fill="#92400E" fontSize="20" fontWeight="900">Işık Şiddeti — Fotosentez Hızı</text>

          <line x1="60" y1="270" x2="465" y2="270" stroke="#334155" strokeWidth="3" />
          <line x1="60" y1="270" x2="60" y2="62" stroke="#334155" strokeWidth="3" />
          <text x="260" y="324" textAnchor="middle" fill="#0E241E" fontSize="15" fontWeight="800">Işık Şiddeti →</text>

          <line x1="285" y1="92" x2="285" y2="270" stroke="#D97706" strokeOpacity="0.65" strokeDasharray="6 6" strokeWidth="2.2" />
          <rect x="236" y="276" width="98" height="24" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
          <text x="285" y="292" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">Doygunluk</text>

          <path
            d={curvePath}
            fill="none"
            stroke="#D97706"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - draw1)}
          />
          {draw1 > 0.7 && (
            <g>
              <rect x="326" y="58" width="94" height="24" rx="8" fill="#FEF3C7" />
              <text x="373" y="74" textAnchor="middle" fill="#92400E" fontSize="13.5" fontWeight="800">Sabit kalır</text>
            </g>
          )}
        </g>

        {/* Right Chart: CO2 Concentration */}
        <g transform="translate(690 95)">
          <rect x="0" y="0" width="510" height="350" rx="22" fill="#F5F8F6" stroke="#0284C7" strokeWidth="2.5" />
          <text x="255" y="38" textAnchor="middle" fill="#0C4A6E" fontSize="20" fontWeight="900">CO₂ Yoğunluğu — Fotosentez Hızı</text>

          <line x1="60" y1="270" x2="465" y2="270" stroke="#334155" strokeWidth="3" />
          <line x1="60" y1="270" x2="60" y2="62" stroke="#334155" strokeWidth="3" />
          <text x="260" y="324" textAnchor="middle" fill="#0E241E" fontSize="15" fontWeight="800">CO₂ Yoğunluğu →</text>

          <line x1="285" y1="92" x2="285" y2="270" stroke="#0284C7" strokeOpacity="0.65" strokeDasharray="6 6" strokeWidth="2.2" />
          <rect x="236" y="276" width="98" height="24" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
          <text x="285" y="292" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">Doygunluk</text>

          <path
            d={curvePath}
            fill="none"
            stroke="#0284C7"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - draw2)}
          />
          {draw2 > 0.7 && (
            <g>
              <rect x="326" y="58" width="94" height="24" rx="8" fill="#E0F2FE" />
              <text x="373" y="74" textAnchor="middle" fill="#0C4A6E" fontSize="13.5" fontWeight="800">Sabit kalır</text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}

/** Minimum kuralı: en alçak tahta (sınırlayıcı CO2) fotosentez hızını belirler. */
export function MinimumRuleBarrelScene({ frame }: { frame: VideoFrameContext }) {
  const p = getCueProgress(frame.sentence?.id, frame.sentenceProgress, 'c4-min-1', 'c4-min-2');
  const t = frame.currentTimeSec;
  const fillRatio = 0.25 + 0.75 * pop(p, 0.1, 0.75);
  const maxWaterHeight = 148;
  const waterH = maxWaterHeight * fillRatio;

  const staves = [
    { label: 'Sıcaklık', sub: 'İdeal', height: 280, color: '#C2410C', fill: '#F5F8F6' },
    { label: 'Klorofil', sub: 'İdeal', height: 280, color: '#047857', fill: '#F5F8F6' },
    { label: 'CO₂', sub: 'Sınırlı!', height: 148, color: '#0369A1', fill: '#E0F2FE', limiting: true },
    { label: 'Işık', sub: 'Yeterli', height: 255, color: '#B45309', fill: '#F5F8F6' },
  ];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6"
      style={{ background: 'radial-gradient(ellipse at 50% 60%, #EAE8F2 0%, #D9E2DF 56%, #C8D6D1 100%)' }}
    >
      <div>
        <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6D28D9]">Biyolojik İlke</div>
        <h3 className="text-xl sm:text-3xl font-extrabold text-[#0E241E] mt-0.5">Minimum Kuralı</h3>
      </div>

      <svg viewBox="0 0 1280 540" className="w-full h-auto flex-1 min-h-0" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(150 420)">
          <rect
            x="24"
            y={-waterH}
            width="516"
            height={waterH}
            rx="8"
            fill="#0284C7"
            fillOpacity="0.22"
          />
          <line
            x1="24"
            y1={-waterH}
            x2="540"
            y2={-waterH}
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeDasharray="10 6"
          />

          {fillRatio > 0.85 && (
            <circle cx={340} cy={-140 + ((t * 95) % 130)} r="7.5" fill="#0284C7" opacity="0.9" />
          )}

          {staves.map((s, idx) => {
            const x = 24 + idx * 134;
            return (
              <g key={s.label} transform={`translate(${x} 0)`}>
                <rect
                  x="0"
                  y={-s.height}
                  width="114"
                  height={s.height}
                  rx="12"
                  fill={s.fill}
                  stroke={s.color}
                  strokeWidth={s.limiting ? 4 : 2.5}
                />
                <text x="57" y={-s.height / 2 - 4} textAnchor="middle" fill="#0E241E" fontSize="20" fontWeight="900">
                  {s.label}
                </text>
                <text x="57" y={-s.height / 2 + 22} textAnchor="middle" fill={s.color} fontSize="14.5" fontWeight="800">
                  {s.sub}
                </text>
              </g>
            );
          })}

          <rect x="0" y="0" width="564" height="16" rx="6" fill="#475569" />
          <text x="282" y="48" textAnchor="middle" fill="#1F3A32" fontSize="16" fontWeight="800">
            Su (fotosentez hızı) yalnızca en kısa tahtanın seviyesine kadar yükselebilir.
          </text>
        </g>

        <g transform="translate(960 265)">
          <rect x="-215" y="-135" width="430" height="270" rx="24" fill="#F5F8F6" stroke="#7C3AED" strokeWidth="2.8" />
          <text y="-86" textAnchor="middle" fill="#6D28D9" fontSize="14" fontWeight="800" letterSpacing="1.6">MİNİMUM KURALI</text>
          <text y="-40" textAnchor="middle" fill="#0E241E" fontSize="26" fontWeight="900">Sınırlayıcı Faktör</text>
          <text y="6" textAnchor="middle" fill="#335046" fontSize="16" fontWeight="600">Sıcaklık ve klorofil ideal olsa da</text>
          <text y="34" textAnchor="middle" fill="#0369A1" fontSize="18" fontWeight="800">CO₂ azsa hız CO₂’ye bağlıdır.</text>
          <rect x="-155" y="64" width="310" height="44" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.8" />
          <text y="92" textAnchor="middle" fill="#5B21B6" fontSize="15" fontWeight="800">Hızı en az olan faktör belirler</text>
        </g>
      </svg>
    </div>
  );
}
