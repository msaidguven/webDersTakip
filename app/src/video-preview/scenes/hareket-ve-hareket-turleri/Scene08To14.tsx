'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, Compass, Gauge, Timer } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, HhtStage, PhotoCard, r2, useHhtSfx } from './shared';

const EYEBROW = '9. Sınıf • Fizik • Kuvvet ve Hareket';

/** SAHNE 08 — Sürat Nedir? (process-flow) */
export function HhtScene08SuratNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const walkT = easeInOutCubic(cueProgress(props, '20 metre uzunluğundaki koridoru', 0.08, 0.56, 1.5));
  const showDiv = hasReachedCue(props, 'Alınan yolu geçen zamana böleriz', 0.48);
  const showUnit = hasReachedCue(props, 'Sürat skaler bir niceliktir', 0.72);

  useHhtSfx(showDiv, props.isPlaying, 'soft-pop', 0.16);

  const runnerX = lerp(90, 670, walkT);
  const elapsedSec = walkT * 5;
  const distM = walkT * 20;

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Sürat Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-emerald-800">v = 20 m / 5 s = 4 m/s</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Sürat Nedir?"
      eyebrow={EYEBROW}
      title="Sürat Nedir?"
      tag="Skaler Nicelik • m/s"
      caption="Sürat = Alınan yol / Zaman."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[15px] font-bold">
              20 Metrelik Okul Koridoru
            </span>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-900 text-[15px] font-black">
              <Timer className="w-4 h-4 text-emerald-700" />
              {elapsedSec.toFixed(1)} s
            </div>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              <rect x="60" y="220" width="640" height="24" rx="10" fill="#E2E8F0" />
              <rect x="60" y="220" width={r2(Math.max(12, runnerX - 60))} height="24" rx="10" fill="#10B981" />
              {[0, 5, 10, 15, 20].map((m) => {
                const mx = 90 + (m / 20) * 580;
                return (
                  <g key={m}>
                    <line x1={mx} y1="244" x2={mx} y2="262" stroke="#64748B" strokeWidth="2.5" />
                    <text x={mx} y="284" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700">
                      {m} m
                    </text>
                  </g>
                );
              })}

              {/* Öğrenci */}
              <g transform={`translate(${r2(runnerX)}, 0)`}>
                <circle cx="0" cy="128" r="20" fill="#059669" />
                <rect x="-18" y="155" width="36" height="62" rx="10" fill="#047857" />
                <rect x="-50" y="70" width="100" height="30" rx="15" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
                <text x="0" y="90" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="800">
                  {distM.toFixed(0)} m
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">Verilenler</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Yol = 20 m • Zaman = 5 s</div>
          </div>

          <CueReveal visible={showDiv}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Hesaplama</div>
              <div className="text-[26px] font-black text-emerald-950 mt-1">v = 20 / 5 = 4 m/s</div>
            </div>
          </CueReveal>

          <CueReveal visible={showUnit}>
            <div className="rounded-2xl bg-white border border-emerald-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Skaler Nicelik</div>
              <p className="text-[15px] text-slate-700 mt-1">Birim zamanda alınan yoldur; yön belirtmez.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 09 — Anlık Sürat (interface-simulation) */
export function HhtScene09AnlikSurat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomT = easeOutCubic(cueProgress(props, 'Belirli bir andaki süratine', 0.05, 0.45, 1.2));
  const needleT = easeInOutCubic(cueProgress(props, 'Hız göstergesine baktığında', 0.25, 0.65, 1.2));
  const showVal = hasReachedCue(props, 'ne kadar hızlı ilerlediğini', 0.56);
  const showNoDir = hasReachedCue(props, 'Yön belirtmez', 0.78);

  useHhtSfx(showVal, props.isPlaying, 'soft-pop', 0.15);

  const speed = Math.round(lerp(0, 60, needleT));
  const needleDeg = lerp(-120, -25, needleT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Anlık Sürat" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/speedometer.jpg`} alt="Hız göstergesi" label="Hız Göstergesi" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-center">
            <div className="text-[28px] font-black text-sky-800">60 km/h</div>
            <div className="text-[16px] text-slate-600 mt-1">Anlık Sürat</div>
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Anlık Sürat"
      eyebrow={EYEBROW}
      title="Anlık Sürat"
      tag="60 km/h • Yön Yok"
      caption="Anlık sürat = O andaki sürat."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 min-h-0 flex flex-col overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/speedometer.jpg`}
            alt="Otomobil hız göstergesi"
            label="Otomobil Kadranı"
            sublabel="Belirli bir andaki sürati okur"
            className="flex-1 min-h-0"
            imgStyle={{ transform: `scale(${r2(lerp(1, 1.12, zoomT))})`, transition: 'transform 300ms ease-out' }}
          />
        </div>

        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center">
          <svg viewBox="0 0 300 260" className="w-full h-full max-h-[250px]">
            <path d="M 50 190 A 110 110 0 1 1 250 190" fill="none" stroke="#E2E8F0" strokeWidth="18" strokeLinecap="round" />
            <path
              d="M 50 190 A 110 110 0 0 1 150 60"
              fill="none"
              stroke="#0284C7"
              strokeWidth="18"
              strokeLinecap="round"
              opacity={needleT > 0.1 ? 0.9 : 0.25}
            />
            <g transform={`translate(150, 165) rotate(${r2(needleDeg)})`}>
              <line x1="0" y1="10" x2="0" y2="-86" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="11" fill="#0F172A" />
            </g>
            <rect x="82" y="198" width="136" height="40" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <text x="150" y="224" textAnchor="middle" fill="#0C4A6E" fontSize="20" fontWeight="900">
              {speed} km/h
            </text>
          </svg>
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showVal}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sky-900 font-black text-[18px]">
                <Gauge className="w-5 h-5 text-sky-700" />
                60 km/h
              </div>
              <p className="text-[15px] text-sky-950 mt-1">Aracın o anki sürat değeridir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showNoDir}>
            <div className="rounded-2xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Yön Belirtmez</div>
              <p className="text-[15px] text-slate-700 mt-1">Kadran kuzey ya da güney bilgisi vermez.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 10 — Ortalama Sürat (data-visualization) */
export function HhtScene10OrtalamaSurat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showDist = hasReachedCue(props, 'Toplam yolun', 0.08);
  const showTime = hasReachedCue(props, 'Toplam hareket süresine bölünmesiyle', 0.34);
  const showDiv = hasReachedCue(props, '100 bölü 20', 0.62);
  const showRes = hasReachedCue(props, '5 metre bölü saniyedir', 0.80);
  const runT = easeInOutCubic(cueProgress(props, 'Toplam yolun', 0.1, 0.72, 1.5));

  useHhtSfx(showRes, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Ortalama Sürat" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-emerald-800">vₒᵣₜ = 100 m / 20 s = 5 m/s</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Ortalama Sürat"
      eyebrow={EYEBROW}
      title="Ortalama Sürat"
      tag="100 m / 20 s = 5 m/s"
      caption="Ortalama sürat = Toplam yol / Toplam zaman."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col gap-5 overflow-hidden">
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <CueReveal visible={showDist}>
            <div className="rounded-2xl bg-white border border-emerald-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-700">Toplam Yol</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">100 m</div>
            </div>
          </CueReveal>
          <CueReveal visible={showTime}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">Toplam Süre</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">20 s</div>
            </div>
          </CueReveal>
          <CueReveal visible={showRes || showDiv}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Ortalama Sürat</div>
              <div className="text-[28px] font-black text-emerald-950 mt-1">
                {showRes ? '5 m/s' : '100 / 20'}
              </div>
            </div>
          </CueReveal>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 900 220" className="w-full h-full">
            <rect x="80" y="130" width="740" height="18" rx="9" fill="#E2E8F0" />
            <rect x="80" y="130" width={r2(Math.max(16, 740 * runT))} height="18" rx="9" fill="#059669" />
            <circle cx={r2(80 + 740 * runT)} cy="105" r="16" fill="#059669" stroke="#FFFFFF" strokeWidth="3" />
            <text x="80" y="180" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">0 m</text>
            <text x="450" y="180" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="900">
              Alınan Toplam Yol: {Math.round(100 * runT)} m • Süre: {Math.round(20 * runT)} s
            </text>
            <text x="820" y="180" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">100 m</text>
          </svg>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 11 — Hız Nedir? (spatial-transformation) */
export function HhtScene11HizNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const vecT = easeOutCubic(cueProgress(props, 'Birim zamandaki yer değiştirmedir', 0.16, 0.56, 1.2));
  const showDir = hasReachedCue(props, 'Yön bilgisi içerir', 0.45);
  const showFormula = hasReachedCue(props, 'Vektörel bir niceliktir', 0.70);

  useHhtSfx(showFormula, props.isPlaying, 'soft-pop', 0.16);

  const arrowEndX = lerp(220, 620, vecT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Hız Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[34px] font-black text-sky-800">v = Δx / Δt (Vektörel)</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Hız Nedir?"
      eyebrow={EYEBROW}
      title="Hız Nedir?"
      tag="Vektörel Nicelik • v = Δx / Δt"
      caption="Hız = Yer değiştirme / Zaman."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-sky-900 mb-2 shrink-0">Pozitif Yönde Yer Değiştirme ve Hız Vektörü</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              <line x1="80" y1="220" x2="690" y2="220" stroke="#334155" strokeWidth="4" />
              <polygon points="702,220 684,211 684,229" fill="#334155" />
              <circle cx="220" cy="220" r="10" fill="#0F172A" />
              <text x="220" y="255" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">xᵢₗₖ</text>

              {vecT > 0.04 && (
                <g>
                  <line x1="220" y1="150" x2={r2(arrowEndX - 10)} y2="150" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
                  <polygon
                    points={`${r2(arrowEndX)},150 ${r2(arrowEndX - 18)},138 ${r2(arrowEndX - 18)},162`}
                    fill="#0284C7"
                  />
                  <circle cx={r2(arrowEndX)} cy="220" r="11" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="335" y="96" width="160" height="36" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x="415" y="120" textAnchor="middle" fill="#0C4A6E" fontSize="17" fontWeight="900">
                    v = Δx / Δt
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">Tanım</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Birim Zamandaki Yer Değiştirme</div>
          </div>

          <CueReveal visible={showDir}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[18px] font-black text-sky-950">
                <Compass className="w-5 h-5 text-sky-700" />
                Yön Bilgisi İçerir
              </div>
              <p className="text-[15px] text-sky-900 mt-1">Hem büyüklük hem yön belirtir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Vektörel Nicelik • m/s</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 12 — Anlık Hız (before-after) */
export function HhtScene12AnlikHiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const carT = easeOutCubic(cueProgress(props, 'Belirli bir andaki hızıdır', 0.05, 0.45, 1.2));
  const showDirArrow = hasReachedCue(props, 'Süratinin yanında hareket yönünü', 0.35);
  const showVal = hasReachedCue(props, '60 kilometre', 0.62);
  const showEast = hasReachedCue(props, 'Doğuya gidiyorsa', 0.78);

  useHhtSfx(showEast, props.isPlaying, 'correct', 0.16);

  const carX = lerp(160, 420, carT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Anlık Hız" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-amber-800">60 km/h • Doğu Yönü</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Anlık Hız"
      eyebrow={EYEBROW}
      title="Anlık Hız"
      tag="Büyüklük + Yön"
      caption="Anlık hız = Büyüklük + Yön."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[15px] font-bold">
              Belirli Bir Anın Anlık Hızı
            </span>
            <span className="text-[15px] font-bold text-slate-600">Batı ← • → Doğu</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              <rect x="40" y="230" width="680" height="32" rx="8" fill="#CBD5E1" />
              <line x1="70" y1="246" x2="690" y2="246" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="16 14" />

              {/* Araç */}
              <g transform={`translate(${r2(carX)}, 158)`}>
                <rect x="0" y="22" width="140" height="44" rx="12" fill="#0284C7" />
                <path d="M 24 22 L 44 0 L 100 0 L 118 22 Z" fill="#0369A1" />
                <circle cx="32" cy="68" r="14" fill="#0F172A" />
                <circle cx="108" cy="68" r="14" fill="#0F172A" />
              </g>

              {/* Doğu yönlü hız vektörü */}
              {showDirArrow && (
                <g>
                  <line x1={r2(carX + 150)} y1="195" x2={r2(carX + 270)} y2="195" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />
                  <polygon
                    points={`${r2(carX + 286)},195 ${r2(carX + 264)},182 ${r2(carX + 264)},208`}
                    fill="#D97706"
                  />
                  <rect x={r2(carX + 145)} y="135" width="150" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <text x={r2(carX + 220)} y="159" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">
                    {showEast ? '60 km/h Doğu' : 'Yön: Doğu →'}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">1. Bileşen</div>
            <div className="text-[22px] font-black text-slate-900 mt-1">Büyüklük: 60 km/h</div>
          </div>

          <CueReveal visible={showVal || showDirArrow}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">2. Bileşen</div>
              <div className="flex items-center gap-2 text-[22px] font-black text-amber-950 mt-1">
                Yön: Doğu <ArrowRight className="w-6 h-6 text-amber-700" />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showEast}>
            <div className="rounded-2xl bg-white border-2 border-amber-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Anlık Hız Tanımlandı</div>
              <p className="text-[15px] text-slate-700 mt-1">60 km/h sürat + Doğu yönü = Anlık hız.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 13 — Ortalama Hız (data-visualization) */
export function HhtScene13OrtalamaHiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const vecT = easeOutCubic(cueProgress(props, 'Toplam yer değiştirmenin', 0.08, 0.45, 1.2));
  const showTime = hasReachedCue(props, 'Toplam zamana bölünmesiyle', 0.32);
  const showForty = hasReachedCue(props, '40 metre', 0.50);
  const showRes = hasReachedCue(props, '4 metre bölü saniye doğu yönündedir', 0.72);

  useHhtSfx(showRes, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Ortalama Hız" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-sky-800">vₒᵣₜ = 40 m Doğu / 10 s = 4 m/s Doğu</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Ortalama Hız"
      eyebrow={EYEBROW}
      title="Ortalama Hız"
      tag="40 m Doğu / 10 s"
      caption="Ortalama hız = Toplam yer değiştirme / Toplam zaman."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col gap-5 overflow-hidden">
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <CueReveal visible={showForty || vecT > 0.3}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">Yer Değiştirme (Δx)</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">40 m Doğu</div>
            </div>
          </CueReveal>
          <CueReveal visible={showTime}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">Toplam Süre (Δt)</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">10 s</div>
            </div>
          </CueReveal>
          <CueReveal visible={showRes}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-800">Ortalama Hız</div>
              <div className="text-[26px] font-black text-sky-950 mt-1">4 m/s Doğu</div>
            </div>
          </CueReveal>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 900 220" className="w-full h-full">
            <line x1="90" y1="145" x2="810" y2="145" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <circle cx="130" cy="145" r="10" fill="#0F172A" />
            <text x="130" y="182" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">Başlangıç (0 m)</text>

            <line
              x1="130"
              y1="95"
              x2={r2(lerp(130, 750, vecT))}
              y2="95"
              stroke="#0284C7"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {vecT > 0.85 && (
              <polygon points="766,95 744,82 744,108" fill="#0284C7" />
            )}
            <rect x="350" y="42" width="180" height="34" rx="17" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <text x="440" y="65" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="900">
              Δx = 40 m Doğu →
            </text>
            <circle cx={r2(lerp(130, 760, vecT))} cy="145" r="11" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 14 — Sürat ve Hız Arasındaki Fark (before-after) */
export function HhtScene14SuratVsHiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'Sürat yalnızca ne kadar hızlı', 0.14, 0.85, 1.5));
  const showDir = hasReachedCue(props, 'Hız ise hareketin yönünü de belirtir', 0.36);
  const showScalar = hasReachedCue(props, 'Sürat skaler', 0.56);
  const showVec = hasReachedCue(props, 'Hız vektöreldir', 0.68);

  useHhtSfx(showVec, props.isPlaying, 'soft-pop', 0.16);

  const car1X = lerp(420, 620, moveT);
  const car2X = lerp(340, 140, moveT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Sürat ve Hız Farkı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-teal-800">Sürat: Skaler • Hız: Vektörel</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Sürat ve Hız Farkı"
      eyebrow={EYEBROW}
      title="Sürat ve Hız Arasındaki Fark"
      tag="50 km/h Zıt Yönlü Araçlar"
      caption="Sürat: Skaler / Hız: Vektörel."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-teal-900 mb-2 shrink-0">Aynı Sürat (50 km/h), Farklı Yönler</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              {/* Üst şerit - Doğu */}
              <rect x="40" y="90" width="680" height="22" rx="6" fill="#E2E8F0" />
              <g transform={`translate(${r2(car1X)}, 40)`}>
                <rect x="0" y="14" width="110" height="36" rx="10" fill="#0284C7" />
                <circle cx="25" cy="52" r="11" fill="#0F172A" />
                <circle cx="85" cy="52" r="11" fill="#0F172A" />
              </g>
              {showDir && (
                <g>
                  <line x1={r2(car1X + 120)} y1="62" x2={r2(car1X + 190)} y2="62" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
                  <polygon points={`${r2(car1X + 202)},62 ${r2(car1X + 184)},52 ${r2(car1X + 184)},72`} fill="#0284C7" />
                </g>
              )}
              <text x="640" y="34" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">50 km/h Doğu →</text>

              {/* Alt şerit - Batı */}
              <rect x="40" y="250" width="680" height="22" rx="6" fill="#E2E8F0" />
              <g transform={`translate(${r2(car2X)}, 200)`}>
                <rect x="0" y="14" width="110" height="36" rx="10" fill="#D97706" />
                <circle cx="25" cy="52" r="11" fill="#0F172A" />
                <circle cx="85" cy="52" r="11" fill="#0F172A" />
              </g>
              {showDir && (
                <g>
                  <line x1={r2(car2X - 10)} y1="222" x2={r2(car2X - 80)} y2="222" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
                  <polygon points={`${r2(car2X - 92)},222 ${r2(car2X - 74)},212 ${r2(car2X - 74)},232`} fill="#D97706" />
                </g>
              )}
              <text x="140" y="192" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">← 50 km/h Batı</text>
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showScalar}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Süratleri</div>
              <div className="text-[22px] font-black text-emerald-950 mt-1">Eşit (50 km/h)</div>
              <p className="text-[15px] text-emerald-900 mt-1">Skaler olduğu için yalnızca büyüklüğe bakılır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showVec}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">Hızları</div>
              <div className="flex items-center gap-2 text-[22px] font-black text-amber-950 mt-1">
                <ArrowLeft className="w-5 h-5" /> Farklı <ArrowRight className="w-5 h-5" />
              </div>
              <p className="text-[15px] text-amber-900 mt-1">Yönleri zıt olduğu için hız vektörleri farklıdır.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}
