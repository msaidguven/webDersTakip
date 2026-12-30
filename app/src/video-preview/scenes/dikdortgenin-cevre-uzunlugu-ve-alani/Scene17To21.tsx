'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueProgress, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
import { COLORS, CueReveal, FormulaBadge, RectStage, r2, useSceneSfx } from './shared';

/** SAHNE 17 – Bir Salon Kaç Fayansla Kaplanır? */
export function Scene17FloorTilingIntro(props: PreviewSceneProps) {
  const showFloor = hasReachedCue(props, 'toplam alanını', 0.22);
  const showTile = hasReachedCue(props, 'bir fayansın alanını', 0.45);
  const showFormula = hasReachedCue(props, 'böleriz', 0.65);
  const showAns = hasReachedCue(props, 'kaç fayans', 0.86);

  useSceneSfx(showFormula, props.isPlaying, 'pop', 0.14);

  return (
    <RectStage
      ariaLabel="Salon zeminini fayanslarla kaplama probleminde alan bölme ilişkisi"
      title="Bir Salon Kaç Fayansla Kaplanır?"
      tag="Kaplama"
      caption="Fayans sayısı = Zemin alanı ÷ Fayans alanı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <div className="grid grid-cols-12 gap-6 w-full flex-1 min-h-0 items-center">
          {/* Floor */}
          <div className="col-span-7 flex flex-col items-center">
            <svg viewBox="0 0 600 300" className="w-full h-[290px]" aria-hidden="true">
              <rect x="80" y="36" width="440" height="220" rx="6" fill="#EFF6FF" stroke={COLORS.blue} strokeWidth="5" />
              {showFloor &&
                Array.from({ length: 4 }).map((_, r) =>
                  Array.from({ length: 8 }).map((_, c) => (
                    <rect
                      key={`fl-${r}-${c}`}
                      x={80 + c * 55}
                      y={36 + r * 55}
                      width="55"
                      height="55"
                      fill={(r + c) % 2 === 0 ? '#DBEAFE' : '#EFF6FF'}
                      stroke="#93C5FD"
                      strokeWidth="1.2"
                      opacity={showAns ? 1 : 0.45}
                    />
                  ))
                )}
              <text x="300" y="286" textAnchor="middle" fill={COLORS.blueText} fontSize="21" fontWeight="800">
                Salon Zemin Alanı
              </text>
            </svg>
          </div>

          <div className="col-span-1 text-center text-[40px] font-black text-slate-500">÷</div>

          {/* Single Tile */}
          <div className="col-span-4 flex flex-col items-center">
            <CueReveal visible={showTile}>
              <svg viewBox="0 0 260 220" className="w-full h-[220px]" aria-hidden="true">
                <rect x="65" y="25" width="130" height="130" rx="6" fill="#CCFBF1" stroke={COLORS.teal} strokeWidth="5" />
                <text x="130" y="98" textAnchor="middle" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                  1 Fayans
                </text>
                <text x="130" y="190" textAnchor="middle" fill={COLORS.tealText} fontSize="20" fontWeight="800">
                  Fayans Alanı
                </text>
              </svg>
            </CueReveal>
          </div>
        </div>

        <CueReveal visible={showFormula}>
          <FormulaBadge tone="green" className="text-[24px] py-3">
            <span>Fayans Sayısı = Zemin Alanı ÷ 1 Fayans Alanı</span>
          </FormulaBadge>
        </CueReveal>
      </div>
    </RectStage>
  );
}

/** SAHNE 18 – Fayansların Toplam Fiyatı (400×500, 20×20 → 500 adet → 12.000 TL) */
export function Scene18TileCostExample(props: PreviewSceneProps) {
  const showSalon = hasReachedCue(props, '200 bin', 0.18);
  const showTile = hasReachedCue(props, '400 santimetrekaredir', 0.36);
  const showCount = hasReachedCue(props, '500 fayans', 0.56);
  const showPrice = hasReachedCue(props, '24 lira', 0.72);
  const showTotal = hasReachedCue(props, '12 bin lira', 0.84);

  useSceneSfx(showTotal, props.isPlaying, 'correct', 0.16);

  return (
    <RectStage
      ariaLabel="400x500 cm salonu 20x20 cm fayanslarla kaplama maliyeti hesabı"
      title="Fayansların Toplam Fiyatı"
      tag="Problem"
      caption="500 × 24 = 12.000 TL"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between">
        {/* Step cards */}
        <div className="grid grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border-2 border-blue-300 p-5 shadow-sm flex flex-col justify-between">
            <div className="text-[17px] font-extrabold text-blue-700 uppercase tracking-wide">1. Salon Alanı</div>
            <div className="text-[22px] font-bold text-slate-800 mt-2">400 cm × 500 cm</div>
            <CueReveal visible={showSalon}>
              <div className="text-[28px] font-black text-blue-900 mt-2">= 200.000 cm²</div>
            </CueReveal>
          </div>

          <CueReveal visible={showTile}>
            <div className="h-full rounded-2xl bg-white border-2 border-teal-300 p-5 shadow-sm flex flex-col justify-between">
              <div className="text-[17px] font-extrabold text-teal-700 uppercase tracking-wide">2. Bir Fayans Alanı</div>
              <div className="text-[22px] font-bold text-slate-800 mt-2">20 cm × 20 cm</div>
              <div className="text-[28px] font-black text-teal-900 mt-2">= 400 cm²</div>
            </div>
          </CueReveal>

          <CueReveal visible={showCount}>
            <div className="h-full rounded-2xl bg-white border-2 border-indigo-300 p-5 shadow-sm flex flex-col justify-between">
              <div className="text-[17px] font-extrabold text-indigo-700 uppercase tracking-wide">3. Fayans Adedi</div>
              <div className="text-[21px] font-bold text-slate-800 mt-2">200.000 ÷ 400</div>
              <div className="text-[28px] font-black text-indigo-900 mt-2">= 500 fayans</div>
            </div>
          </CueReveal>
        </div>

        {/* Visual cost bar */}
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[18px] font-bold text-emerald-900">4. Toplam Maliyet (Birim fiyat: {showPrice ? '24 TL' : '…'})</div>
            <div className="text-[26px] font-black text-slate-900">500 fayans × 24 TL</div>
          </div>
          <CueReveal visible={showTotal}>
            <div className="px-7 py-3 rounded-2xl bg-emerald-600 text-white text-[36px] font-black shadow-md">
              12.000 TL
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 19 – Daha Az Çit, Daha Az Maliyet (30 m² kaykay pisti: 1×30 vs 5×6) */
export function Scene19FenceMinimumPerimeter(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, '62 metredir', 0.34);
  const morph = cueProgress(props, 'beş metreye altı', 0.50, 0.72, 1.0);
  const show2 = hasReachedCue(props, '22 metre olur', 0.74);
  const showSave = hasReachedCue(props, 'maliyeti düşürürüz', 0.86);

  useSceneSfx(showSave, props.isPlaying, 'correct', 0.15);

  const u = 30;
  const e = easeInOutCubic(morph);
  const curW = lerp(30, 6, e);
  const curH = lerp(1, 5, e);
  const rw = Math.min(curW * u, 960);
  const rh = curH * u;
  const cx = 584;
  const cy = 165;

  return (
    <RectStage
      ariaLabel="30 metrekarelik kaykay pistinde 1x30 ve 5x6 seçeneklerinin çit uzunluklarının karşılaştırılması"
      title="Daha Az Çit, Daha Az Maliyet"
      tag="Alan = 30 m²"
      caption="62 m → 22 m"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <svg viewBox="0 0 1168 320" className="w-full h-[320px]" aria-hidden="true">
          <rect
            x={r2(cx - rw / 2)}
            y={r2(cy - rh / 2)}
            width={r2(rw)}
            height={r2(rh)}
            rx={6}
            fill={morph > 0.65 ? '#D1FAE5' : '#FFE4E6'}
            stroke={morph > 0.65 ? COLORS.green : COLORS.red}
            strokeWidth="6"
          />
          <text
            x={cx}
            y={r2(cy - rh / 2 - 16)}
            textAnchor="middle"
            fill={COLORS.text}
            fontSize="22"
            fontWeight="900"
          >
            {curW.toFixed(0)} m × {curH.toFixed(0)} m (Alan = 30 m²)
          </text>
          <text
            x={cx}
            y={r2(cy + rh / 2 + 40)}
            textAnchor="middle"
            fill={morph > 0.65 ? COLORS.greenText : COLORS.redText}
            fontSize="26"
            fontWeight="900"
          >
            Çevre = {morph > 0.65 ? '22 m' : '62 m'}
          </text>
        </svg>

        <div className="flex gap-4">
          <CueReveal visible={show1}>
            <FormulaBadge tone="red" className="text-[21px]">
              <span>1 × 30 → 62 m çit</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={show2}>
            <FormulaBadge tone="green" className="text-[21px]">
              <span>5 × 6 → 22 m çit (40 m tasarruf!)</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 20 – Geriye Ne Kadar Alan Kalır? (Voleybol sahası 15×24 − 9×18 = 198 m²) */
export function Scene20NestedAreaProblem(props: PreviewSceneProps) {
  const showOuter = hasReachedCue(props, '360 metrekaredir', 0.24);
  const showInner = hasReachedCue(props, '9 metreye 18', 0.44);
  const showInnerArea = hasReachedCue(props, '162 metrekaredir', 0.58);
  const showSub = hasReachedCue(props, 'çıkarma yaparız', 0.74);
  const showAns = hasReachedCue(props, '198 metrekaredir', 0.92);

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.16);

  const u = 18;
  const ow = 24 * u; // 432
  const oh = 15 * u; // 270
  const iw = 18 * u; // 324
  const ih = 9 * u; // 162
  const ox = 84;
  const oy = 56;
  const ix = ox + (ow - iw) / 2;
  const iy = oy + (oh - ih) / 2;

  return (
    <RectStage
      ariaLabel="Voleybol sahası 15x24 metreden 9x18 metre oyun alanı çıkarılarak kalan 198 metrekare alan"
      title="Geriye Ne Kadar Alan Kalır?"
      tag="İç İçe Alan"
      caption="360 − 162 = 198 m²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 600 370" className="w-full h-[370px]" aria-hidden="true">
            {/* Outer court */}
            <rect
              x={ox}
              y={oy}
              width={ow}
              height={oh}
              rx={6}
              fill={showSub ? '#FEF3C7' : '#DBEAFE'}
              stroke={showSub ? COLORS.amber : COLORS.blue}
              strokeWidth="4.5"
            />
            <text x={ox + ow / 2} y={oy - 16} textAnchor="middle" fill={COLORS.blueText} fontSize="21" fontWeight="900">
              24 m
            </text>
            <text x={ox - 16} y={oy + oh / 2 + 8} textAnchor="end" fill={COLORS.blueText} fontSize="21" fontWeight="900">
              15 m
            </text>

            {/* Inner court */}
            <g opacity={showInner ? 1 : 0.15} style={{ transition: 'opacity 400ms ease' }}>
              <rect
                x={ix}
                y={iy}
                width={iw}
                height={ih}
                rx={4}
                fill="#FFFFFF"
                stroke={COLORS.teal}
                strokeWidth="4"
              />
              <line x1={ix + iw / 2} y1={iy} x2={ix + iw / 2} y2={iy + ih} stroke={COLORS.teal} strokeWidth="2.5" strokeDasharray="6 4" />
              <text x={ix + iw / 2} y={iy + ih / 2 - 6} textAnchor="middle" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                Oyun Alanı: 9 × 18
              </text>
              {showInnerArea && (
                <text x={ix + iw / 2} y={iy + ih / 2 + 26} textAnchor="middle" fill={COLORS.tealText} fontSize="24" fontWeight="900">
                  162 m²
                </text>
              )}
            </g>

            {showSub && (
              <text x={ox + ow / 2} y={oy + oh - 16} textAnchor="middle" fill={COLORS.amberText} fontSize="19" fontWeight="900">
                Kalan Serbest Bölge
              </text>
            )}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={showOuter}>
            <FormulaBadge tone="blue" className="w-full text-[22px] py-3">
              <span>Dış saha: 15 × 24 = 360 m²</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showInnerArea}>
            <FormulaBadge tone="teal" className="w-full text-[22px] py-3">
              <span>İç alan: 9 × 18 = 162 m²</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showAns}>
            <FormulaBadge tone="amber" className="w-full text-[26px] py-3.5">
              <span>360 − 162 = 198 m² ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 21 – Neler Öğrendik? (Konu özeti) */
export function Scene21ConceptSummary(props: PreviewSceneProps) {
  const showP = hasReachedCue(props, 'bütün kenarların toplamıdır', 0.10);
  const showA = hasReachedCue(props, 'yüzeyin büyüklüğüdür', 0.24);
  const showOps = hasReachedCue(props, 'toplama yaparız', 0.36);
  const showDiv = hasReachedCue(props, 'bölme yaparız', 0.60);
  const showMax = hasReachedCue(props, 'kare en büyük alanı', 0.74);
  const showMin = hasReachedCue(props, 'çevreyi küçültür', 0.86);

  return (
    <RectStage
      ariaLabel="Çevre ve alan kavramlarının özet karşılaştırması"
      title="Neler Öğrendik?"
      tag="Özet"
      caption="Çevre = Toplama | Alan = Çarpma"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        {/* Left: Visual separation */}
        <div className="col-span-5 flex flex-col items-center">
          <svg viewBox="0 0 420 330" className="w-full h-[330px]" aria-hidden="true">
            <rect
              x="70"
              y="65"
              width="280"
              height="190"
              rx="8"
              fill={showA ? '#CCFBF1' : '#FFFFFF'}
              stroke={showP ? COLORS.blue : '#94A3B8'}
              strokeWidth={showP ? '10' : '4'}
            />
            {showA && (
              <text x="210" y="168" textAnchor="middle" fill={COLORS.tealText} fontSize="28" fontWeight="900">
                ALAN (İç Yüzey)
              </text>
            )}
            {showP && (
              <text x="210" y="42" textAnchor="middle" fill={COLORS.blueText} fontSize="23" fontWeight="900">
                ÇEVRE (Dış Sınır)
              </text>
            )}
          </svg>
        </div>

        {/* Right: Structured summary cards */}
        <div className="col-span-7 flex flex-col justify-center gap-3">
          <CueReveal visible={showOps}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 px-5 py-3 text-[20px] font-extrabold text-blue-950">
              Çevre = 2 × (Kısa + Uzun) → Toplama
            </div>
          </CueReveal>
          <CueReveal visible={showOps}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 px-5 py-3 text-[20px] font-extrabold text-teal-950">
              Alan = Uzun × Kısa → Çarpma
            </div>
          </CueReveal>
          <CueReveal visible={showDiv}>
            <div className="rounded-2xl bg-white border-2 border-slate-300 px-5 py-3 text-[20px] font-extrabold text-slate-900">
              Eksik kenar = Alan ÷ Bilinen kenar → Bölme
            </div>
          </CueReveal>
          <CueReveal visible={showMax}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 px-5 py-3 text-[20px] font-extrabold text-emerald-950">
              Sabit çevrede en büyük alan → Kare
            </div>
          </CueReveal>
          <CueReveal visible={showMin}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3 text-[20px] font-extrabold text-amber-950">
              Sabit alanda kareye yaklaştıkça → Çevre küçülür
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}
