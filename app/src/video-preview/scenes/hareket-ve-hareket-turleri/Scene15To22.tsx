'use client';

import React from 'react';
import { CheckCircle2, Gauge } from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  HhtStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useHhtSfx,
} from './shared';

const EYEBROW = '9. Sınıf • Fizik • Kuvvet ve Hareket';

/** SAHNE 15 — İvme Nedir? (process-flow) */
export function HhtScene15IvmeNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const accelT = easeInOutCubic(cueProgress(props, 'Hızının zamanla değiştiğini', 0.1, 0.65, 1.5));
  const showRatio = hasReachedCue(props, 'oranına ivme denir', 0.52);
  const showVec = hasReachedCue(props, 'Vektörel bir büyüklüktür', 0.80);

  useHhtSfx(showRatio, props.isPlaying, 'soft-pop', 0.16);

  const curSpeed = Math.round(lerp(10, 20, accelT));
  const carX = lerp(90, 500, accelT * accelT * 0.6 + accelT * 0.4);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="İvme Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-amber-800">İvme = Δv / Δt (10 → 20 m/s)</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="İvme Nedir?"
      eyebrow={EYEBROW}
      title="İvme Nedir?"
      tag="Hızlanan Hareket • Vektörel"
      caption="İvme = Birim zamandaki hız değişimi."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[15px] font-bold">
              Hızlanan Otomobil
            </span>
            <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-900 text-[15px] font-black">
              Anlık Hız: {curSpeed} m/s
            </span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              <rect x="40" y="235" width="680" height="22" rx="8" fill="#CBD5E1" />
              <g transform={`translate(${r2(carX)}, 165)`}>
                <rect x="0" y="16" width="130" height="44" rx="12" fill="#D97706" />
                <path d="M 22 16 L 40 0 L 92 0 L 110 16 Z" fill="#B45309" />
                <circle cx="30" cy="62" r="13" fill="#0F172A" />
                <circle cx="100" cy="62" r="13" fill="#0F172A" />
              </g>
              {/* Büyüyen hız vektörü */}
              <line
                x1={r2(carX + 140)}
                y1="196"
                x2={r2(carX + 140 + lerp(45, 130, accelT))}
                y2="196"
                stroke="#0284C7"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <polygon
                points={`${r2(carX + 154 + lerp(45, 130, accelT))},196 ${r2(carX + 136 + lerp(45, 130, accelT))},185 ${r2(carX + 136 + lerp(45, 130, accelT))},207`}
                fill="#0284C7"
              />
              <rect x="70" y="55" width="145" height="36" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="142" y="79" textAnchor="middle" fill="#0C4A6E" fontSize="15" fontWeight="900">
                İlk: 10 m/s
              </text>
              <rect x="530" y="55" width="155" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="607" y="79" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">
                Son: 20 m/s
              </text>
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">Gözlem</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">10 m/s → 20 m/s</div>
            <p className="text-[15px] text-slate-700 mt-1">Hız zamanla artış gösteriyor.</p>
          </div>
          <CueReveal visible={showRatio}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">İvme (a)</div>
              <p className="text-[15px] text-amber-900 mt-1">Hız değişiminin geçen zamana oranıdır.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showVec}>
            <div className="rounded-2xl bg-white border border-sky-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Vektörel Büyüklük</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 16 — İvme Formülü (macro-focus) */
export function HhtScene16IvmeFormulu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showSub = hasReachedCue(props, 'Son hızdan ilk hızı çıkarır', 0.12);
  const showDiv = hasReachedCue(props, 'Geçen zamana böleriz', 0.35);
  const showCalc = hasReachedCue(props, '10 bölü 5', 0.65);
  const showRes = hasReachedCue(props, '2 metre bölü saniye karedir', 0.80);

  useHhtSfx(showRes, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="İvme Formülü" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-sky-800">a = (20 − 10) / 5 = 2 m/s²</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="İvme Formülü"
      eyebrow={EYEBROW}
      title="İvme Formülü"
      tag="SI Birimi: m/s²"
      caption="a = (vson − vilk) / Δt."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col gap-5 overflow-hidden">
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <CueReveal visible={showSub}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">1. Formül</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">a = (vₛₒₙ − vᵢₗₖ) / Δt</div>
            </div>
          </CueReveal>
          <CueReveal visible={showDiv}>
            <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-700">2. Değerler</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">(20 − 10) / 5</div>
            </div>
          </CueReveal>
          <CueReveal visible={showRes || showCalc}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-800">3. İvme</div>
              <div className="text-[28px] font-black text-sky-950 mt-1">
                {showRes ? 'a = 2 m/s²' : '10 / 5'}
              </div>
            </div>
          </CueReveal>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 900 220" className="w-full h-full">
            <line x1="90" y1="180" x2="820" y2="180" stroke="#334155" strokeWidth="3.5" />
            <line x1="90" y1="180" x2="90" y2="30" stroke="#334155" strokeWidth="3.5" />
            <text x="835" y="185" fill="#334155" fontSize="15" fontWeight="800">t (s)</text>
            <text x="90" y="20" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="800">v (m/s)</text>
            <line
              x1="90"
              y1="125"
              x2={showDiv ? '740' : '400'}
              y2={showDiv ? '50' : '90'}
              stroke="#0284C7"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="90" cy="125" r="7" fill="#0F172A" />
            <text x="115" y="120" fill="#0F172A" fontSize="14" fontWeight="800">vᵢₗₖ = 10</text>
            {showDiv && (
              <g>
                <circle cx="740" cy="50" r="7" fill="#0284C7" />
                <text x="720" y="38" textAnchor="end" fill="#0369A1" fontSize="14" fontWeight="800">vₛₒₙ = 20 (t = 5 s)</text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 17 — Sabit Hız ve Sıfır İvme (before-after) */
export function HhtScene17SabitHiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'Aynı hızla hareket ediyorsa', 0.08, 0.56, 1.4));
  const showFlat = hasReachedCue(props, 'Hızında değişim olmaz', 0.42);
  const showZero = hasReachedCue(props, 'İvme de sıfırdır', 0.72);

  useHhtSfx(showZero, props.isPlaying, 'soft-pop', 0.16);

  const carX = lerp(90, 560, moveT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Sabit Hız ve Sıfır İvme" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-emerald-800">Sabit Hız (15 m/s) → a = 0</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Sabit Hız ve Sıfır İvme"
      eyebrow={EYEBROW}
      title="Sabit Hız ve Sıfır İvme"
      tag="Δv = 0 → a = 0"
      caption="Sabit hız → Sıfır ivme."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-emerald-900 mb-2 shrink-0">Eşit Sürede Eşit Mesafe (15 m/s)</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 600 320" className="w-full h-full">
              <rect x="40" y="215" width="520" height="18" rx="6" fill="#CBD5E1" />
              {[100, 220, 340, 460].map((tx, idx) => (
                <g key={tx}>
                  <line x1={tx} y1="215" x2={tx} y2="238" stroke="#059669" strokeWidth="3" />
                  <text x={tx} y="260" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="800">
                    {idx} s
                  </text>
                </g>
              ))}
              <g transform={`translate(${r2(carX * 0.72)}, 145)`}>
                <rect x="0" y="16" width="110" height="40" rx="10" fill="#059669" />
                <circle cx="25" cy="58" r="11" fill="#0F172A" />
                <circle cx="85" cy="58" r="11" fill="#0F172A" />
              </g>
              <rect x="210" y="55" width="180" height="36" rx="18" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
              <text x="300" y="79" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">
                v = 15 m/s (Sabit)
              </text>
            </svg>
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
            <div className="text-[15px] font-extrabold text-slate-800 mb-2 shrink-0">Hız–Zaman Grafiği</div>
            <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 540 210" className="w-full h-full">
                <line x1="70" y1="175" x2="490" y2="175" stroke="#334155" strokeWidth="3" />
                <line x1="70" y1="175" x2="70" y2="25" stroke="#334155" strokeWidth="3" />
                <line
                  x1="70"
                  y1="95"
                  x2={r2(lerp(180, 460, showFlat ? 1 : moveT))}
                  y2="95"
                  stroke="#059669"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text x="275" y="78" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">
                  15 m/s (Yatay Doğru)
                </text>
              </svg>
            </div>
          </div>

          <CueReveal visible={showZero}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[18px] font-black text-emerald-950">İvme = 0 m/s²</div>
                <div className="text-[15px] text-emerald-900">Hız değişimi olmadığı için ivme sıfırdır.</div>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[18px] font-black">a = 0</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 18 — Otomobil Göstergesi: Düşün ve Yorumla (knowledge-challenge) */
export function HhtScene18DusunmeSorusu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showQuestion = hasReachedCue(props, 'Anlık sürati mi', 0.14);
  const showHint = hasReachedCue(props, 'Hangi yöne gittiğini', 0.36);
  // pauseAfterSec: 4 sonrası (~0.885) cevap açılır
  const showAnswer = hasReachedCue(props, 'Bu nedenle gösterilen değer anlık sürattir', 0.89);
  const timerRem = cueRemainingSec(props, 'Gösterge yalnızca aracın süratini', 0.64);
  const showTimer = showHint && !showAnswer && timerRem > 0.1;

  useHhtSfx(showAnswer, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Otomobil Göstergesi Sorusu" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/speedometer.jpg`} alt="Hız kadranı" label="80 km/h" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-center">
            <div className="text-[22px] font-black text-amber-800">Anlık Sürat mi, Anlık Hız mı?</div>
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Otomobil Göstergesi Sorusu"
      eyebrow={EYEBROW}
      title="Düşün ve Yorumla"
      tag="Soru • 4 sn Düşün"
      caption={showAnswer ? 'Cevap: Anlık sürat.' : 'Gösterge hangi büyüklüğü ölçer?'}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 min-h-0 flex flex-col overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/speedometer.jpg`}
            alt="Otomobil hız göstergesi"
            label="Gösterge Değeri: 80 km/h"
            sublabel="Yön oku veya pusula yok"
            className="flex-1 min-h-0"
          />
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showQuestion || props.progress >= 0}>
            <div className="rounded-2xl bg-white border-2 border-amber-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-wider text-amber-700">
                <Gauge className="w-5 h-5" />
                Düşünme Sorusu
              </div>
              <div className="text-[24px] font-black text-slate-900 mt-1.5">
                Otomobilin kadranındaki gösterge anlık sürati mi, yoksa anlık hızı mı ölçer?
              </div>
              {showHint && (
                <p className="text-[17px] text-slate-700 mt-2 font-medium">
                  İpucu: Gösterge aracın hangi yöne gittiğini gösteriyor mu?
                </p>
              )}
            </div>
          </CueReveal>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill active={true} remainingSec={timerRem} />
            </div>
          )}

          <CueReveal visible={showAnswer}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="flex items-center gap-2.5 text-[22px] font-black text-emerald-950">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                Cevap: Anlık Sürat
              </div>
              <p className="text-[17px] text-emerald-900 mt-1.5 font-medium">
                Gösterge yalnızca büyüklüğü (80 km/h) gösterir; hareket yönünü belirtmez.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 19 — Öteleme Hareketi (spatial-transformation) */
export function HhtScene19OtelemeHareketi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showPoints = hasReachedCue(props, 'Bütün parçaları', 0.16);
  const moveT = easeInOutCubic(cueProgress(props, 'Aynı yönde', 0.34, 0.78, 1.4));
  const showLabel = hasReachedCue(props, 'Öteleme hareketi denir', 0.78);

  useHhtSfx(showLabel, props.isPlaying, 'correct', 0.15);

  const shiftX = lerp(0, 260, moveT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Öteleme Hareketi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-sky-800">Öteleme Hareketi</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Öteleme Hareketi"
      eyebrow={EYEBROW}
      title="Öteleme Hareketi"
      tag="Aynı Yön • Eşit Yer Değiştirme"
      caption="Öteleme = Aynı yönde, eşit yer değiştirme."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-sky-900 mb-2 shrink-0">Üç Noktanın Eşit Yer Değiştirmesi</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              <rect x="40" y="245" width="680" height="16" rx="6" fill="#CBD5E1" />
              {/* Referans izleri */}
              {moveT > 0.05 && (
                <g opacity="0.85">
                  <line x1="125" y1="185" x2={r2(125 + shiftX)} y2="185" stroke="#E11D48" strokeWidth="3" strokeDasharray="6 5" />
                  <line x1="200" y1="160" x2={r2(200 + shiftX)} y2="160" stroke="#059669" strokeWidth="3" strokeDasharray="6 5" />
                  <line x1="275" y1="185" x2={r2(275 + shiftX)} y2="185" stroke="#D97706" strokeWidth="3" strokeDasharray="6 5" />
                </g>
              )}

              {/* Otomobil gövdesi */}
              <g transform={`translate(${r2(100 + shiftX)}, 145)`}>
                <rect x="0" y="20" width="200" height="58" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
                <path d="M 35 20 L 60 -10 L 145 -10 L 168 20 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
                <circle cx="42" cy="82" r="16" fill="#0F172A" />
                <circle cx="158" cy="82" r="16" fill="#0F172A" />
                {/* 3 İşaretli Nokta */}
                <circle cx="25" cy="40" r={showPoints ? 9 : 6} fill="#E11D48" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="100" cy="15" r={showPoints ? 9 : 6} fill="#059669" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="175" cy="40" r={showPoints ? 9 : 6} fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
              </g>
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
            <div className="text-[18px] font-black text-slate-900">Bütün Parçalar Birlikte</div>
            <p className="text-[15px] text-slate-700 mt-1">Arka, orta ve ön noktaların hepsi aynı yönde ilerler.</p>
          </div>
          <CueReveal visible={showLabel}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-4 shadow-sm">
              <div className="text-[20px] font-black text-sky-950">Öteleme Hareketi</div>
              <p className="text-[15px] text-sky-900 mt-1">Noktalar arası mesafe değişmeden aynı miktarda yer değiştirme yapılır.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 20 — Öteleme Hareketi Örnekleri (interface-simulation) */
export function HhtScene20OtelemeOrnekleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const arrowT = easeOutCubic(cueProgress(props, 'Havada ilerleyen bir ok', 0.25, 0.50, 1.0));
  const nailT = easeOutCubic(cueProgress(props, 'Çakılmakta olan bir çivi', 0.45, 0.70, 1.0));
  const slideT = easeOutCubic(cueProgress(props, 'Kaydıraktan kayan bir çocuk', 0.65, 0.92, 1.0));

  useHhtSfx(arrowT > 0.2, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Öteleme Örnekleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center font-black text-[20px]">Ok</div>
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center font-black text-[20px]">Çivi</div>
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center font-black text-[20px]">Kaydırak</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Öteleme Örnekleri"
      eyebrow={EYEBROW}
      title="Öteleme Hareketi Örnekleri"
      tag="Doğrusal İlerleme"
      caption="Öteleme hareketine üç örnek."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch overflow-hidden">
        {/* 1. Ok */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-4 flex flex-col">
          <div className="text-[18px] font-black text-slate-900 mb-2 shrink-0">1. Havada İlerleyen Ok</div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 320 260" className="w-full h-full">
              <line x1="30" y1="130" x2="290" y2="130" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
              <g transform={`translate(${r2(lerp(40, 170, arrowT))}, 130)`}>
                <line x1="0" y1="0" x2="95" y2="0" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
                <polygon points="110,0 90,-10 90,10" fill="#0284C7" />
              </g>
            </svg>
          </div>
          <div className="text-[15px] text-slate-600 font-semibold mt-2 shrink-0">Doğrusal yönde ilerler</div>
        </div>

        {/* 2. Çivi */}
        <CueReveal visible={nailT > 0.02} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-emerald-200 shadow-sm p-4 flex flex-col">
            <div className="text-[18px] font-black text-slate-900 mb-2 shrink-0">2. Çakılan Çivi</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
              <svg viewBox="0 0 320 260" className="w-full h-full">
                <rect x="60" y="175" width="200" height="55" rx="8" fill="#D97706" opacity="0.25" stroke="#B45309" strokeWidth="2" />
                <g transform={`translate(160, ${r2(lerp(40, 105, nailT))})`}>
                  <rect x="-18" y="0" width="36" height="10" rx="3" fill="#334155" />
                  <rect x="-4" y="10" width="8" height="72" fill="#475569" />
                  <polygon points="-4,82 4,82 0,94" fill="#475569" />
                </g>
              </svg>
            </div>
            <div className="text-[15px] text-slate-600 font-semibold mt-2 shrink-0">Düşey doğrultuda iner</div>
          </div>
        </CueReveal>

        {/* 3. Kaydırak */}
        <CueReveal visible={slideT > 0.02} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 shadow-sm p-4 flex flex-col">
            <div className="text-[18px] font-black text-slate-900 mb-2 shrink-0">3. Kaydırakta Kayan Çocuk</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
              <svg viewBox="0 0 320 260" className="w-full h-full">
                <line x1="65" y1="65" x2="255" y2="205" stroke="#0D9488" strokeWidth="10" strokeLinecap="round" />
                <g transform={`translate(${r2(lerp(80, 225, slideT))}, ${r2(lerp(52, 160, slideT))})`}>
                  <circle cx="0" cy="-16" r="13" fill="#D97706" />
                  <rect x="-12" y="-2" width="24" height="24" rx="7" fill="#B45309" />
                </g>
              </svg>
            </div>
            <div className="text-[15px] text-slate-600 font-semibold mt-2 shrink-0">Eğik düzlemde kayar</div>
          </div>
        </CueReveal>
      </div>
    </HhtStage>
  );
}

/** SAHNE 21 — Dönme Hareketi (macro-focus) */
export function HhtScene21DonmeHareketi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAxis = hasReachedCue(props, 'Sabit bir eksen etrafında', 0.12);
  const showCircle = hasReachedCue(props, 'Çembersel yörüngeler', 0.38);
  const spinDeg = props.progress * 540;

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Dönme Hareketi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-sky-800">Dönme = Sabit Eksen Çevresinde</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Dönme Hareketi"
      eyebrow={EYEBROW}
      title="Dönme Hareketi"
      tag="Sabit Eksen • Çembersel Yörünge"
      caption="Dönme = Sabit eksen çevresinde hareket."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 440 340" className="w-full h-full">
            {showCircle && (
              <circle cx="220" cy="170" r="115" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 6" />
            )}
            <g transform={`translate(220, 170) rotate(${r2(spinDeg)})`}>
              {[0, 120, 240].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <rect x="-14" y="-110" width="28" height="100" rx="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
                </g>
              ))}
              {/* Uçtaki işaretli nokta */}
              <circle cx="0" cy="-115" r="10" fill="#E11D48" stroke="#FFFFFF" strokeWidth="3" />
            </g>
            {/* Sabit merkez eksen */}
            <circle cx="220" cy="170" r={showAxis ? 16 : 12} fill="#0F172A" stroke="#FFFFFF" strokeWidth="4" />
            {showAxis && (
              <text x="220" y="316" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">
                Sabit Dönme Ekseni
              </text>
            )}
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
            <div className="text-[20px] font-black text-slate-900">Sabit Eksen</div>
            <p className="text-[16px] text-slate-700 mt-1">Merkez noktası yer değiştirmez, sabit kalır.</p>
          </div>
          <CueReveal visible={showCircle}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm">
              <div className="text-[20px] font-black text-sky-950">Çembersel Yörünge</div>
              <p className="text-[16px] text-sky-900 mt-1">
                Pervanenin ucundaki kırmızı nokta eksene eşit uzaklıkta çember çizer.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 22 — Dönme Hareketi Örnekleri (process-flow) */
export function HhtScene22DonmeOrnekleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const show1 = hasReachedCue(props, 'Rüzgâr türbini pervanesi', 0.04);
  const show2 = hasReachedCue(props, 'Saatin dişli çarkları', 0.25);
  const show3 = hasReachedCue(props, 'Tavan vantilatörünün pervaneleri', 0.48);
  const show4 = hasReachedCue(props, 'Dönme dolabın', 0.68);
  const rotDeg = props.progress * 360;

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Dönme Örnekleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/wind-turbine.jpg`} alt="Rüzgâr türbini" label="Rüzgâr Türbini" />
          <PhotoCard src={`${ASSET_BASE}/ferris-wheel.jpg`} alt="Dönme dolap" label="Dönme Dolap" />
        </div>
      </HhtStage>
    );
  }

  const cards = [
    { visible: show1, src: `${ASSET_BASE}/wind-turbine.jpg`, alt: 'Rüzgâr türbini', title: 'Rüzgâr Türbini', sub: 'Kendi ekseni etrafında' },
    { visible: show2, src: `${ASSET_BASE}/analog-clock.jpg`, alt: 'Analog saat mekanizması', title: 'Saat Mekanizması', sub: 'Dişli ve ibreler döner' },
    { visible: show3, src: `${ASSET_BASE}/ceiling-fan.jpg`, alt: 'Tavan vantilatörü', title: 'Tavan Vantilatörü', sub: 'Sabit eksen çevresinde' },
    { visible: show4, src: `${ASSET_BASE}/ferris-wheel.jpg`, alt: 'Dönme dolap', title: 'Dönme Dolap', sub: 'Sistem eksen çevresinde' },
  ];

  return (
    <HhtStage
      ariaLabel="Dönme Örnekleri"
      eyebrow={EYEBROW}
      title="Dönme Hareketi Örnekleri"
      tag="4 Gerçek Örnek"
      caption="Ortak özellik: Eksen çevresinde dönüş."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {cards.map((c) => (
          <CueReveal key={c.title} visible={c.visible} className="min-h-0 flex">
            <PhotoCard src={c.src} alt={c.alt} label={c.title} sublabel={c.sub} className="w-full min-h-0">
              <svg viewBox="0 0 100 100" className="absolute top-2 right-2 w-10 h-10 bg-white/90 rounded-full p-1 shadow">
                <g transform={`translate(50,50) rotate(${r2(rotDeg)})`}>
                  <circle cx="0" cy="0" r="34" fill="none" stroke="#0D9488" strokeWidth="7" strokeDasharray="45 20" />
                </g>
              </svg>
            </PhotoCard>
          </CueReveal>
        ))}
      </div>
    </HhtStage>
  );
}
