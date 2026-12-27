'use client';

import React from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, Gauge, HelpCircle, Layers, Zap } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  buildHorizontalSpringPath,
  CueReveal,
  EnergyMeterBar,
  ME_EYEBROW,
  MekStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useMeSfx,
} from './shared';

/** SAHNE 01 — Enerjinin Gizli Yolculuğu (knowledge-challenge) */
export function MekScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const slowTop = hasReachedCue(props, 'Henüz çok hızlı hareket etmiyoruz', 0.16);
  const descendT = easeInOutCubic(
    cueProgress(props, 'aşağı doğru inmeye başladığımızda', 0.32, 0.68, 2.2)
  );
  const askQuestion = hasReachedCue(props, 'Peki bizi hızlandıran enerji nereden geliyor', 0.68);
  const showFinalQuestion = hasReachedCue(props, 'biçim mi değiştiriyor', 0.85);

  const pauseRem = showFinalQuestion ? Math.max(0, props.durationSec - props.sceneTime) : 0;

  useMeSfx(descendT > 0.2, props.isPlaying, 'whoosh', 0.16);
  useMeSfx(askQuestion, props.isPlaying, 'soft-pop', 0.16);

  // Vagon eğri üzerinde tepeden aşağı iner: x in [110..620]
  const carProgress = lerp(0.08, 0.82, descendT);
  const carX = lerp(90, 620, carProgress);
  // Parabolik rampa profili: tepede y=95, ortada düşüş, dipte y=250
  const carY =
    carProgress < 0.25
      ? 95
      : 95 + 155 * easeInOutCubic((carProgress - 0.25) / 0.75);
  const speedPct = Math.round(lerp(18, 96, descendT));

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Enerjinin Gizli Yolculuğu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-6">
          <svg viewBox="0 0 700 320" className="w-full h-full">
            <path d="M 60 95 L 220 95 C 340 95, 390 250, 560 250 L 650 250" fill="none" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
            <circle cx="430" cy="200" r="22" fill="#D97706" />
          </svg>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Enerjinin Gizli Yolculuğu"
      eyebrow={ME_EYEBROW}
      title="Enerjinin Gizli Yolculuğu"
      tag="Merak Kancası"
      caption="Enerji kaybolur mu, dönüşür mü?"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Hız Treni Rampası
            </span>
            <span className="inline-flex items-center gap-2 text-[15px] font-bold text-slate-700">
              <Gauge className="w-4 h-4 text-sky-700" />
              Hız Göstergesi: <span className="text-sky-700 font-black">%{speedPct}</span>
            </span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 720 330" className="w-full h-full">
              {/* Destek ayakları */}
              {[130, 220, 320, 440, 560].map((px) => (
                <line key={px} x1={px} y1="100" x2={px} y2="295" stroke="#CBD5E1" strokeWidth="4" strokeDasharray="6 6" />
              ))}
              <rect x="30" y="290" width="660" height="10" rx="5" fill="#94A3B8" />
              {/* Ray profili */}
              <path
                d="M 50 95 L 220 95 C 340 95, 410 250, 560 250 L 660 250"
                fill="none"
                stroke="#0284C7"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Yüksek konum etiketi */}
              <rect x="64" y="42" width="160" height="32" rx="16" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
              <text x="144" y="63" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="800">
                {slowTop ? 'Yüksek Konum (Yavaş)' : 'Tepe Noktası'}
              </text>

              {/* Hareketli vagon */}
              <g transform={`translate(${r2(carX)}, ${r2(carY - 18)})`}>
                <rect x="-28" y="-14" width="56" height="28" rx="8" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
                <circle cx="-14" cy="16" r="6" fill="#0F172A" />
                <circle cx="14" cy="16" r="6" fill="#0F172A" />
              </g>

              {/* Hızlanma oku */}
              {descendT > 0.15 && (
                <g>
                  <line
                    x1={r2(carX + 36)}
                    y1={r2(carY - 14)}
                    x2={r2(carX + 36 + 65 * descendT)}
                    y2={r2(carY - 14)}
                    stroke="#E11D48"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${r2(carX + 46 + 65 * descendT)},${r2(carY - 14)} ${r2(carX + 30 + 65 * descendT)},${r2(carY - 23)} ${r2(carX + 30 + 65 * descendT)},${r2(carY - 5)}`}
                    fill="#E11D48"
                  />
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3.5">
          <PhotoCard
            src={`${ASSET_BASE}/hiz-treni.jpg`}
            alt="Lunapark hız treni"
            label="Lunapark Hız Treni"
            sublabel="Yüksekten inişte hız artışı"
            className="h-[205px] shrink-0"
          />
          <CueReveal visible={askQuestion}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-amber-900 font-black text-[17px]">
                <HelpCircle className="w-5 h-5 text-amber-700 shrink-0" />
                Bizi Hızlandıran Enerji?
              </div>
              <p className="text-[15px] font-semibold text-amber-950 mt-1">
                Bu enerji yol boyunca kaybolur mu, yoksa biçim mi değiştirir?
              </p>
            </div>
          </CueReveal>
          {showFinalQuestion && pauseRem > 0.2 && (
            <div className="flex justify-center">
              <ThinkTimerPill active remainingSec={pauseRem} label="Düşün" />
            </div>
          )}
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 02 — Mekanik Enerji Nedir? (process-flow) */
export function MekScene02Definition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showPos = hasReachedCue(props, 'bulunduğu konum', 0.12);
  const moveT = easeOutCubic(cueProgress(props, 'hareket ettiği için', 0.28, 0.62, 1.5));
  const showHeight = hasReachedCue(props, 'yerden yüksekte', 0.48);
  const showFormula = hasReachedCue(props, 'mekanik enerji denir', 0.72);

  useMeSfx(showHeight, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(showFormula, props.isPlaying, 'correct', 0.18);

  const ballX = lerp(160, 510, moveT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Mekanik Enerji" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[36px] font-black text-teal-800">E_M = E_K + E_P</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Mekanik Enerji"
      eyebrow={ME_EYEBROW}
      title="Mekanik Enerji"
      tag="Temel Tanım"
      caption="Mekanik Enerji = Kinetik + Potansiyel"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
              Havada İlerleyen Top
            </span>
            <span className="text-[15px] font-semibold text-slate-600">Konum + Hareket</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 660 340" className="w-full h-full">
              {/* Zemin */}
              <rect x="30" y="286" width="600" height="12" rx="6" fill="#94A3B8" />
              <text x="65" y="316" fill="#475569" fontSize="14" fontWeight="700">
                Referans Zemin (h = 0)
              </text>

              {/* Yükseklik çizgisi */}
              {showHeight && (
                <g>
                  <line x1={r2(ballX)} y1="125" x2={r2(ballX)} y2="286" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="7 5" />
                  <rect x={r2(ballX - 54)} y="192" width="108" height="30" rx="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x={r2(ballX)} y="212" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
                    Yükseklik (h)
                  </text>
                </g>
              )}

              {/* Hız vektörü */}
              {moveT > 0.08 && (
                <g>
                  <line x1={r2(ballX + 34)} y1="112" x2={r2(ballX + 122)} y2="112" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
                  <polygon
                    points={`${r2(ballX + 136)},112 ${r2(ballX + 116)},101 ${r2(ballX + 116)},123`}
                    fill="#D97706"
                  />
                  <text x={r2(ballX + 82)} y="95" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="900">
                    v (Hız)
                  </text>
                </g>
              )}

              {/* Hareket eden küre */}
              <circle cx={r2(ballX)} cy="112" r="28" fill="#0D9488" stroke="#115E59" strokeWidth="3" />
              <circle cx={r2(ballX - 8)} cy="103" r="7" fill="rgba(255,255,255,0.45)" />
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">1. Bileşen • Konum</div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">Potansiyel Enerji (E_P)</div>
            <p className="text-[15px] text-slate-700 mt-1">
              {showPos ? 'Yerden yüksekte bulunduğu için depolanır.' : 'Cismin bulunduğu konumdan kaynaklanır.'}
            </p>
          </div>

          <CueReveal visible={moveT > 0.1}>
            <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-700">2. Bileşen • Hareket</div>
              <div className="text-[20px] font-black text-slate-900 mt-0.5">Kinetik Enerji (E_K)</div>
              <p className="text-[15px] text-slate-700 mt-1">Cismin hareket hızından kaynaklanır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">Toplam Mekanik Enerji</div>
              <div className="text-[30px] font-black text-slate-900 tracking-tight mt-1">
                E_M = E_K + E_P
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 03 — Yer Çekimi Potansiyel Enerjisi (spatial-transformation) */
export function MekScene03GravitationalPE(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const riseT = easeInOutCubic(cueProgress(props, 'yerden ne kadar yüksekte', 0.08, 0.45, 1.8));
  const showEpGauge = hasReachedCue(props, 'potansiyel enerjiye', 0.25);
  const showSecondFloor = hasReachedCue(props, 'ikinci katındaki bir pencerenin', 0.52);
  const showGroundCompare = hasReachedCue(props, 'zemin seviyesindeki', 0.72);

  useMeSfx(showSecondFloor, props.isPlaying, 'soft-pop', 0.15);

  const ballY = lerp(262, 118, riseT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Konumdan Kaynaklanan Enerji" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[38px] font-black text-sky-800">E_P = m · g · h</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Konumdan Kaynaklanan Enerji"
      eyebrow={ME_EYEBROW}
      title="Konumdan Kaynaklanan Enerji"
      tag="Yer Çekimi Potansiyel Enerjisi"
      caption="E_P = m · g · h"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Okul Binası Yükseklik Modeli
            </span>
            <span className="text-[15px] font-bold text-slate-700">h arttıkça E_P artar</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 660 340" className="w-full h-full">
              {/* Zemin */}
              <rect x="30" y="286" width="600" height="14" rx="7" fill="#94A3B8" />
              {/* Okul cephesi (geometrik sade) */}
              <rect x="90" y="65" width="210" height="221" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
              <rect x="130" y="95" width="130" height="58" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <text x="195" y="130" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="800">
                2. Kat Penceresi
              </text>
              <rect x="130" y="195" width="130" height="58" rx="6" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
              <text x="195" y="229" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
                Zemin Kat
              </text>

              {/* Yükselen top */}
              <circle cx="385" cy={r2(ballY)} r="22" fill="#0284C7" stroke="#075985" strokeWidth="3" />
              {/* Yükseklik ölçüm çizgisi */}
              <line x1="440" y1={r2(ballY)} x2="440" y2="286" stroke="#0D9488" strokeWidth="3.5" />
              <line x1="428" y1={r2(ballY)} x2="452" y2={r2(ballY)} stroke="#0D9488" strokeWidth="3.5" />
              <line x1="428" y1="286" x2="452" y2="286" stroke="#0D9488" strokeWidth="3.5" />
              <rect x="462" y={r2((ballY + 286) / 2 - 15)} width="120" height="30" rx="15" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
              <text x="522" y={r2((ballY + 286) / 2 + 5)} textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="800">
                h = {Math.round(lerp(0, 6, riseT))} m
              </text>

              {/* Zemin seviyesi karşılaştırma topu */}
              {showGroundCompare && (
                <g>
                  <circle cx="385" cy="264" r="20" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" opacity="0.85" />
                  <text x="385" y="318" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800">
                    Zemin Seviyesi (h = 0)
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <EnergyMeterBar
              label="Yer Çekimi Potansiyel Enerjisi (E_P)"
              valueRatio={showEpGauge ? lerp(0.12, 0.92, riseT) : 0.12}
              valueText={riseT > 0.6 ? 'Yüksek' : 'Başlangıç'}
              color="#0284C7"
            />
          </div>

          <CueReveal visible={showSecondFloor}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-sky-950">2. Kat Penceresi &gt; Zemin Seviyesi</div>
              <p className="text-[15px] text-slate-700 mt-1">
                Aynı top daha yüksek konumda daha büyük potansiyel enerjiye sahiptir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showSecondFloor}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">Matematiksel Model</div>
              <div className="text-[32px] font-black text-slate-900 mt-1">E_P = m · g · h</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">
                m: Kütle • g: Yer çekimi ivmesi • h: Yükseklik
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 04 — Kütle ve Yükseklik Etkisi (data-visualization) */
export function MekScene04PotentialVariables(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showMassCompare = hasReachedCue(props, 'Aynı yükseklikte bulunan iki cisimden', 0.2);
  const showHeightCompare = hasReachedCue(props, 'kütleleri eşit iki cismi düşünelim', 0.56);

  useMeSfx(showMassCompare, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(showHeightCompare, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Kütle ve Yükseklik Etkisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Kütle ↑ E_P ↑ | Yükseklik ↑ E_P ↑</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Kütle ve Yükseklik Etkisi"
      eyebrow={ME_EYEBROW}
      title="Kütle ve Yükseklik Etkisi"
      tag="Değişken Analizi"
      caption="Kütle artarsa enerji artar. Yükseklik artarsa enerji artar."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* 1. Karşılaştırma: Kütle Etkisi */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-extrabold">
              1. Karşılaştırma • Yükseklik Sabit (h)
            </div>
            <h3 className="text-[22px] font-black text-slate-900 mt-2">Kütle Değişimi (m → 2m)</h3>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-3">
            <svg viewBox="0 0 460 160" className="w-full h-[145px]">
              <line x1="20" y1="142" x2="440" y2="142" stroke="#94A3B8" strokeWidth="4" />
              <line x1="40" y1="54" x2="420" y2="54" stroke="#0284C7" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx="135" cy="54" r="20" fill="#0284C7" />
              <text x="135" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">m</text>
              <circle cx="325" cy="54" r="28" fill="#0369A1" />
              <text x="325" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2m</text>
              <text x="230" y="128" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
                Aynı yükseklik (h)
              </text>
            </svg>
          </div>

          <div className="space-y-2.5">
            <EnergyMeterBar label="Kütle: m" valueRatio={0.45} valueText="E_P" color="#0284C7" />
            <EnergyMeterBar
              label="Kütle: 2m"
              valueRatio={showMassCompare ? 0.9 : 0.45}
              valueText={showMassCompare ? '2 · E_P' : 'E_P'}
              color="#0D9488"
            />
          </div>
        </div>

        {/* 2. Karşılaştırma: Yükseklik Etkisi */}
        <CueReveal visible={showHeightCompare} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[14px] font-extrabold">
                2. Karşılaştırma • Kütle Sabit (m)
              </div>
              <h3 className="text-[22px] font-black text-slate-900 mt-2">Yükseklik Değişimi (h → 2h)</h3>
            </div>

            <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-3">
              <svg viewBox="0 0 460 160" className="w-full h-[145px]">
                <line x1="20" y1="142" x2="440" y2="142" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="135" cy="96" r="22" fill="#D97706" />
                <text x="135" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">h</text>
                <circle cx="325" cy="42" r="22" fill="#B45309" />
                <text x="325" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">2h</text>
                <line x1="135" y1="118" x2="135" y2="142" stroke="#D97706" strokeWidth="3" />
                <line x1="325" y1="64" x2="325" y2="142" stroke="#B45309" strokeWidth="3" />
                <text x="230" y="128" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">
                  Eşit kütle (m)
                </text>
              </svg>
            </div>

            <div className="space-y-2.5">
              <EnergyMeterBar label="Yükseklik: h" valueRatio={0.45} valueText="E_P" color="#D97706" />
              <EnergyMeterBar label="Yükseklik: 2h" valueRatio={0.9} valueText="2 · E_P" color="#059669" />
            </div>
          </div>
        </CueReveal>
      </div>
    </MekStage>
  );
}

/** SAHNE 05 — Referans Noktası (before-after) */
export function MekScene05ReferencePoint(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveUp = easeOutCubic(cueProgress(props, 'üzerindeki konumlar pozitif', 0.2, 0.45, 1.3));
  const moveDown = easeOutCubic(cueProgress(props, 'altındaki konumlar ise negatif', 0.48, 0.72, 1.3));
  const showWarning = hasReachedCue(props, 'seçtiğimiz referans noktasına bağlıdır', 0.74);

  useMeSfx(showWarning, props.isPlaying, 'soft-alert', 0.16);

  const ballY = 170 - moveUp * 86 + moveDown * 172;

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Referans Noktası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-amber-800">+E_P | h = 0 | -E_P</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Referans Noktası"
      eyebrow={ME_EYEBROW}
      title="Referans Noktası"
      tag="İşaret ve Konum"
      caption="Referans noktasını unutma!"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 640 350" className="w-full h-full">
              {/* Üst bölge */}
              <rect x="40" y="20" width="560" height="145" rx="12" fill="rgba(5, 150, 105, 0.08)" />
              <text x="68" y="54" fill="#047857" fontSize="16" fontWeight="800">Üst Bölge (+h) → Pozitif E_P</text>

              {/* Referans çizgisi */}
              <line x1="40" y1="170" x2="600" y2="170" stroke="#0F172A" strokeWidth="4" strokeDasharray="10 6" />
              <rect x="64" y="152" width="196" height="36" rx="18" fill="#0F172A" />
              <text x="162" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
                Referans Noktası (0)
              </text>

              {/* Alt bölge */}
              <rect x="40" y="176" width="560" height="154" rx="12" fill="rgba(225, 29, 72, 0.08)" />
              <text x="68" y="310" fill="#BE123C" fontSize="16" fontWeight="800">Alt Bölge (-h) → Negatif E_P</text>

              {/* Dikey eksen ve küre */}
              <line x1="430" y1="30" x2="430" y2="320" stroke="#64748B" strokeWidth="3" />
              <circle
                cx="430"
                cy={r2(ballY)}
                r="24"
                fill={ballY < 165 ? '#059669' : ballY > 175 ? '#E11D48' : '#0284C7'}
                stroke="#0F172A"
                strokeWidth="3"
              />
              <rect x="470" y={r2(ballY - 17)} width="110" height="34" rx="17" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <text x="525" y={r2(ballY + 5)} textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="900">
                {ballY < 165 ? 'E_P > 0' : ballY > 175 ? 'E_P < 0' : 'E_P = 0'}
              </text>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-900 font-black text-[18px]">
              <ArrowUp className="w-5 h-5 text-emerald-700" />
              Referansın Üstü (+h)
            </div>
            <p className="text-[15px] text-slate-700 mt-1">Potansiyel enerji pozitif değer alır.</p>
          </div>

          <CueReveal visible={moveDown > 0.05}>
            <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-rose-900 font-black text-[18px]">
                <ArrowDown className="w-5 h-5 text-rose-700" />
                Referansın Altı (-h)
              </div>
              <p className="text-[15px] text-slate-700 mt-1">Potansiyel enerji negatif değer alabilir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showWarning}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-amber-950 font-black text-[17px]">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
                Dikkat!
              </div>
              <p className="text-[15px] font-semibold text-amber-950 mt-1">
                Referans noktası değiştiğinde potansiyel enerjinin büyüklüğü ve işareti değişebilir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 06 — Esneklik Potansiyel Enerjisi (macro-focus) */
export function MekScene06ElasticPE(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const compressT = easeInOutCubic(cueProgress(props, 'sıkıştırdığımızda veya gerdiğimizde', 0.34, 0.56, 1.4));
  const stretchT = easeInOutCubic(cueProgress(props, 'yayda esneklik potansiyel enerjisi', 0.56, 0.74, 1.4));
  const releaseT = easeInOutCubic(cueProgress(props, 'yay serbest bırakıldığında', 0.76, 0.96, 1.2));

  useMeSfx(compressT > 0.25, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(releaseT > 0.25, props.isPlaying, 'whoosh', 0.15);

  // Doğal uzunluk 340 -> sıkışınca 210 -> gerilince 450 -> bırakınca 340
  const springEndX =
    releaseT > 0
      ? lerp(450, 340, releaseT)
      : stretchT > 0
        ? lerp(210, 450, stretchT)
        : lerp(340, 210, compressT);
  const energyRatio =
    releaseT > 0
      ? lerp(0.88, 0.1, releaseT)
      : Math.max(0.08, Math.abs(springEndX - 340) / 130);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Esnek Cisimlerde Depolanan Enerji" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <svg viewBox="0 0 600 200" className="w-4/5 h-4/5">
            <path d={buildHorizontalSpringPath(80, 460, 100, 9, 24)} fill="none" stroke="#0D9488" strokeWidth="7" strokeLinejoin="round" />
          </svg>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Esnek Cisimlerde Depolanan Enerji"
      eyebrow={ME_EYEBROW}
      title="Esnek Cisimlerde Depolanan Enerji"
      tag="Esneklik Potansiyel Enerjisi"
      caption="Şekil değişimi = Depolanan enerji"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Canlı yay simülasyonu */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
              {releaseT > 0.4
                ? 'Serbest Bırakıldı'
                : stretchT > 0.2
                  ? 'Yay Geriliyor'
                  : compressT > 0.2
                    ? 'Yay Sıkıştırılıyor'
                    : 'Doğal Uzunluk'}
            </span>
            <span className="inline-flex items-center gap-1 text-[14px] font-bold text-teal-700">
              <Zap className="w-4 h-4" /> Esneklik Enerjisi
            </span>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-2">
            <svg viewBox="0 0 540 180" className="w-full h-[185px]">
              {/* Sabit duvar */}
              <rect x="42" y="34" width="18" height="112" rx="4" fill="#475569" />
              {/* Denge çizgisi */}
              <line x1="340" y1="26" x2="340" y2="154" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 5" />
              <text x="340" y="168" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="700">Denge</text>
              {/* Yay */}
              <path
                d={buildHorizontalSpringPath(60, springEndX, 90, 9, 22)}
                fill="none"
                stroke="#0D9488"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {/* Bağlı blok */}
              <rect x={r2(springEndX)} y="60" width="44" height="60" rx="8" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
            </svg>
          </div>

          <EnergyMeterBar
            label="Depolanan Esneklik Potansiyel Enerjisi"
            valueRatio={energyRatio}
            valueText={energyRatio > 0.5 ? 'Yüksek' : 'Düşük'}
            color="#0D9488"
          />
        </div>

        {/* Sağ: 4 gerçek esnek cisim fotoğrafı */}
        <div className="col-span-6 min-h-0 grid grid-cols-2 grid-rows-2 gap-3">
          <PhotoCard src={`${ASSET_BASE}/sikistirilmis-yay.jpg`} alt="Sıkıştırılmış metal yay" label="Sıkıştırılmış Yay" />
          <PhotoCard src={`${ASSET_BASE}/gerilmis-yay.jpg`} alt="Gerilmiş metal yay" label="Gerilmiş Yay" />
          <PhotoCard src={`${ASSET_BASE}/trambolin.jpg`} alt="Trambolin" label="Trambolin" />
          <PhotoCard src={`${ASSET_BASE}/gerilmis-lastik.jpg`} alt="Gerilmiş lastik" label="Esnek Lastik" />
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 07 — Yay Sabiti (data-visualization) */
export function MekScene07SpringConstant(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const forceT = easeInOutCubic(cueProgress(props, 'aynı kuvvet altında', 0.25, 0.7, 1.8));
  const showK = hasReachedCue(props, 'yay sabiti denir', 0.65);

  useMeSfx(showK, props.isPlaying, 'correct', 0.16);

  const softEndX = lerp(390, 215, forceT);
  const stiffEndX = lerp(390, 325, forceT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Yayın Sertliği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[36px] font-black text-sky-800">k = Yay Sabiti</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Yayın Sertliği"
      eyebrow={ME_EYEBROW}
      title="Yayın Sertliği"
      tag="Yay Sabiti (k)"
      caption="k = Yay sabiti"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Eşit Kuvvet (F) Karşılaştırması
            </span>
            <span className="text-[15px] font-bold text-slate-600">F aynı → Sıkışma miktarı farklı</span>
          </div>

          <div className="flex-1 min-h-0 flex items-center">
            <svg viewBox="0 0 660 280" className="w-full h-full">
              {/* Üst: Yumuşak yay */}
              <text x="65" y="42" fill="#0F766E" fontSize="17" fontWeight="900">Yumuşak Yay (Küçük k)</text>
              <rect x="42" y="56" width="16" height="68" rx="4" fill="#475569" />
              <path d={buildHorizontalSpringPath(58, softEndX, 90, 8, 18)} fill="none" stroke="#0D9488" strokeWidth="5.5" strokeLinejoin="round" />
              <rect x={r2(softEndX)} y="66" width="38" height="48" rx="7" fill="#0D9488" />
              {forceT > 0.1 && (
                <g>
                  <line x1={r2(softEndX + 100)} y1="90" x2={r2(softEndX + 46)} y2="90" stroke="#E11D48" strokeWidth="4.5" strokeLinecap="round" />
                  <polygon points={`${r2(softEndX + 40)},90 ${r2(softEndX + 54)},82 ${r2(softEndX + 54)},98`} fill="#E11D48" />
                  <text x={r2(softEndX + 115)} y="95" fill="#BE123C" fontSize="16" fontWeight="900">F</text>
                </g>
              )}

              {/* Alt: Sert yay */}
              <text x="65" y="170" fill="#0369A1" fontSize="17" fontWeight="900">Sert Yay (Büyük k)</text>
              <rect x="42" y="184" width="16" height="68" rx="4" fill="#475569" />
              <path d={buildHorizontalSpringPath(58, stiffEndX, 218, 8, 18)} fill="none" stroke="#0284C7" strokeWidth="8" strokeLinejoin="round" />
              <rect x={r2(stiffEndX)} y="194" width="38" height="48" rx="7" fill="#0284C7" />
              {forceT > 0.1 && (
                <g>
                  <line x1={r2(stiffEndX + 100)} y1="218" x2={r2(stiffEndX + 46)} y2="218" stroke="#E11D48" strokeWidth="4.5" strokeLinecap="round" />
                  <polygon points={`${r2(stiffEndX + 40)},218 ${r2(stiffEndX + 54)},210 ${r2(stiffEndX + 54)},226`} fill="#E11D48" />
                  <text x={r2(stiffEndX + 115)} y="223" fill="#BE123C" fontSize="16" fontWeight="900">F</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm">
            <div className="text-[18px] font-black text-teal-950">Yumuşak Yay</div>
            <p className="text-[15px] text-slate-700 mt-1">Aynı kuvvet altında daha kolay ve fazla sıkışır.</p>
          </div>

          <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
            <div className="text-[18px] font-black text-sky-950">Sert Yay</div>
            <p className="text-[15px] text-slate-700 mt-1">Aynı kuvvet altında daha az şekil değiştirir.</p>
          </div>

          <CueReveal visible={showK}>
            <div className="rounded-2xl bg-white border-2 border-sky-500 p-4 shadow-sm text-center">
              <div className="flex items-center justify-center gap-2 text-sky-800 font-extrabold text-[14px] uppercase tracking-wider">
                <Layers className="w-4 h-4" /> Sertlik Katsayısı
              </div>
              <div className="text-[32px] font-black text-slate-900 mt-1">k = Yay Sabiti</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}
