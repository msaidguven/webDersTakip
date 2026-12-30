'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import {
  COLORS,
  CueReveal,
  FormulaBadge,
  RectStage,
  ThinkTimerPill,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 12 – Alan Aynı, Çevre Farklı (2×12 vs 4×6 halılar, aynı ölçek) */
export function Scene12SameAreaDifferentPerimeter(props: PreviewSceneProps) {
  const showFirst = hasReachedCue(props, 'iki ve on iki', 0.14);
  const showFirstP = hasReachedCue(props, '28 metredir', 0.30);
  const showSecond = hasReachedCue(props, 'dört ve altı', 0.50);
  const showSecondP = hasReachedCue(props, '20 metredir', 0.68);
  const showDiff = hasReachedCue(props, 'farklı olabilir', 0.84);

  useSceneSfx(showSecondP, props.isPlaying, 'pop', 0.14);

  const u = 32; // exact same unit scale
  return (
    <RectStage
      ariaLabel="Alanı 24 metrekare olan 2x12 ve 4x6 halıların çevrelerinin karşılaştırılması"
      title="Alan Aynı, Çevre Farklı"
      tag="Alan = 24 m²"
      caption="24 m² = 24 m² ama 28 m ≠ 20 m"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <svg viewBox="0 0 1168 330" className="w-full h-[330px]" aria-hidden="true">
          {/* Carpet 1: 2 x 12 */}
          <g opacity={1}>
            <text x={290} y={76} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              1. Halı: 2 m × 12 m
            </text>
            <rect
              x={290 - (12 * u) / 2}
              y={110}
              width={12 * u}
              height={2 * u}
              rx={4}
              fill="#DBEAFE"
              stroke={showFirstP ? COLORS.red : COLORS.blue}
              strokeWidth={showFirstP ? '6' : '3.5'}
            />
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`c1v-${i}`}
                x1={290 - (12 * u) / 2 + (i + 1) * u}
                y1={110}
                x2={290 - (12 * u) / 2 + (i + 1) * u}
                y2={110 + 2 * u}
                stroke="#93C5FD"
                strokeWidth="1.2"
              />
            ))}
            <line
              x1={290 - (12 * u) / 2}
              y1={110 + u}
              x2={290 + (12 * u) / 2}
              y2={110 + u}
              stroke="#93C5FD"
              strokeWidth="1.2"
            />
            {showFirst && (
              <>
                <text x={290} y={208} textAnchor="middle" fill={COLORS.blueText} fontSize="20" fontWeight="800">
                  Alan = 2 × 12 = 24 m²
                </text>
              </>
            )}
            {showFirstP && (
              <text x={290} y={244} textAnchor="middle" fill={COLORS.redText} fontSize="23" fontWeight="900">
                Çevre = 2 × (2 + 12) = 28 m
              </text>
            )}
          </g>

          {/* Carpet 2: 4 x 6 */}
          <g opacity={showSecond ? 1 : 0.25} style={{ transition: 'opacity 350ms ease' }}>
            <text x={850} y={64} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              2. Halı: 4 m × 6 m
            </text>
            <rect
              x={850 - (6 * u) / 2}
              y={88}
              width={6 * u}
              height={4 * u}
              rx={4}
              fill="#CCFBF1"
              stroke={showSecondP ? COLORS.green : COLORS.teal}
              strokeWidth={showSecondP ? '6' : '3.5'}
            />
            {Array.from({ length: 5 }).map((_, i) => (
              <line
                key={`c2v-${i}`}
                x1={850 - (6 * u) / 2 + (i + 1) * u}
                y1={88}
                x2={850 - (6 * u) / 2 + (i + 1) * u}
                y2={88 + 4 * u}
                stroke="#5EEAD4"
                strokeWidth="1.2"
              />
            ))}
            {Array.from({ length: 3 }).map((_, i) => (
              <line
                key={`c2h-${i}`}
                x1={850 - (6 * u) / 2}
                y1={88 + (i + 1) * u}
                x2={850 + (6 * u) / 2}
                y2={88 + (i + 1) * u}
                stroke="#5EEAD4"
                strokeWidth="1.2"
              />
            ))}
            {showSecond && (
              <text x={850} y={248} textAnchor="middle" fill={COLORS.tealText} fontSize="20" fontWeight="800">
                Alan = 4 × 6 = 24 m²
              </text>
            )}
            {showSecondP && (
              <text x={850} y={284} textAnchor="middle" fill={COLORS.greenText} fontSize="23" fontWeight="900">
                Çevre = 2 × (4 + 6) = 20 m
              </text>
            )}
          </g>
        </svg>

        <CueReveal visible={showDiff}>
          <FormulaBadge tone="amber" className="text-[22px]">
            <span>Alanları eşit olsa da çevreleri farklıdır: 28 m &gt; 20 m</span>
          </FormulaBadge>
        </CueReveal>
      </div>
    </RectStage>
  );
}

/** SAHNE 13 – Kenarlar Yaklaştıkça Çevre (Alan 36 cm²: 2×18 → 6×6) */
export function Scene13SameArea36(props: PreviewSceneProps) {
  const morph = cueProgress(props, '6 santimetreye 6', 0.45, 0.72, 1.1);
  const showNewP = hasReachedCue(props, '24 santimetredir', 0.74);
  const showConclusion = hasReachedCue(props, 'çevre küçülmüştür', 0.86);

  useSceneSfx(showNewP, props.isPlaying, 'correct', 0.15);

  const u = 32;
  const e = easeInOutCubic(morph);
  const curW = lerp(18, 6, e);
  const curH = lerp(2, 6, e);
  const rw = curW * u;
  const rh = curH * u;
  const cx = 584;
  const cy = 175;
  const curPerim = Math.round(2 * (curW + curH));

  return (
    <RectStage
      ariaLabel="Alanı 36 santimetrekare olan 2x18 dikdörtgenin 6x6 kareye dönüşümü"
      title="Kenarlar Yaklaştıkça Çevre"
      tag="Alan = 36 cm²"
      caption="40 cm → 24 cm"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <svg viewBox="0 0 1168 340" className="w-full h-[340px]" aria-hidden="true">
          <rect
            x={r2(cx - rw / 2)}
            y={r2(cy - rh / 2)}
            width={r2(rw)}
            height={r2(rh)}
            rx={6}
            fill={morph > 0.65 ? '#D1FAE5' : '#DBEAFE'}
            stroke={morph > 0.65 ? COLORS.green : COLORS.blue}
            strokeWidth="5"
          />
          <text
            x={cx}
            y={r2(cy - rh / 2 - 18)}
            textAnchor="middle"
            fill={morph > 0.65 ? COLORS.greenText : COLORS.blueText}
            fontSize="24"
            fontWeight="900"
          >
            {curW.toFixed(0)} cm
          </text>
          <text
            x={r2(cx - rw / 2 - 18)}
            y={cy + 8}
            textAnchor="end"
            fill={morph > 0.65 ? COLORS.greenText : COLORS.blueText}
            fontSize="24"
            fontWeight="900"
          >
            {curH.toFixed(0)} cm
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="900">
            Alan = 36 cm²
          </text>
          <text
            x={cx}
            y={r2(cy + rh / 2 + 44)}
            textAnchor="middle"
            fill={morph > 0.65 ? COLORS.greenText : COLORS.redText}
            fontSize="26"
            fontWeight="900"
          >
            Çevre = {curPerim} cm
          </text>
        </svg>

        <div className="flex gap-4">
          <FormulaBadge tone="red" className="text-[21px]">
            <span>2 × 18 → Ç = 40 cm</span>
          </FormulaBadge>
          <CueReveal visible={showConclusion}>
            <FormulaBadge tone="green" className="text-[21px]">
              <span>6 × 6 (Kare) → Ç = 24 cm (En küçük!)</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 14 – Çevre Aynı, Alan Farklı (Ç=20 m: 2×8, 3×7, 5×5 + bar chart) */
export function Scene14SamePerimeterDifferentArea(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, '16 metrekare', 0.24);
  const show2 = hasReachedCue(props, '21 metrekare', 0.50);
  const show3 = hasReachedCue(props, '25 metrekare', 0.78);

  useSceneSfx(show3, props.isPlaying, 'correct', 0.15);

  const items = [
    { label: '2 × 8 m', area: 16, max: 25, w: 8, h: 2, color: '#2563EB', fill: '#DBEAFE', visible: true, showArea: show1 },
    { label: '3 × 7 m', area: 21, max: 25, w: 7, h: 3, color: '#0D9488', fill: '#CCFBF1', visible: show2, showArea: show2 },
    { label: '5 × 5 m', area: 25, max: 25, w: 5, h: 5, color: '#059669', fill: '#D1FAE5', visible: show3, showArea: show3 },
  ];

  const u = 28;
  return (
    <RectStage
      ariaLabel="Çevresi 20 metre olan 2x8, 3x7 ve 5x5 şekillerinin alanlarının karşılaştırılması"
      title="Çevre Aynı, Alan Farklı"
      tag="Ç = 20 m"
      caption="16 m² → 21 m² → 25 m²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 gap-6 items-stretch">
        {items.map((it) => {
          const barPct = Math.round((it.area / it.max) * 100);
          return (
            <CueReveal key={it.label} visible={it.visible} className="h-full">
              <div
                className="h-full rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-between items-center"
                style={{ borderColor: it.color }}
              >
                <div className="text-[22px] font-black text-slate-900">{it.label}</div>
                <svg viewBox="0 0 260 170" className="w-full h-[170px]" aria-hidden="true">
                  <rect
                    x={130 - (it.w * u) / 2}
                    y={85 - (it.h * u) / 2}
                    width={it.w * u}
                    height={it.h * u}
                    rx={4}
                    fill={it.fill}
                    stroke={it.color}
                    strokeWidth="4"
                  />
                  <text x="130" y={160} textAnchor="middle" fill={COLORS.muted} fontSize="18" fontWeight="700">
                    Çevre = 20 m
                  </text>
                </svg>

                <div className="w-full">
                  <div className="flex justify-between text-[18px] font-extrabold mb-1.5" style={{ color: it.color }}>
                    <span>Alan</span>
                    <span>{it.showArea ? `${it.area} m²` : '? m²'}</span>
                  </div>
                  <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: it.showArea ? `${barPct}%` : '0%', background: it.color }}
                    />
                  </div>
                </div>
              </div>
            </CueReveal>
          );
        })}
      </div>
    </RectStage>
  );
}

/** SAHNE 15 – Aynı Tel, En Büyük Alan (40 cm tel: 1×19 → 10×10) */
export function Scene15WireMaximumArea(props: PreviewSceneProps) {
  const bend = cueProgress(props, 'yaklaştırıyoruz', 0.45, 0.72, 1.1);
  const showMax = hasReachedCue(props, '100 santimetrekare', 0.80);

  useSceneSfx(showMax, props.isPlaying, 'correct', 0.16);

  const u = 26;
  const e = easeInOutCubic(bend);
  const curW = lerp(19, 10, e);
  const curH = lerp(1, 10, e);
  const rw = curW * u;
  const rh = curH * u;
  const cx = 584;
  const cy = 180;
  const curArea = Math.round(curW * curH);

  return (
    <RectStage
      ariaLabel="40 santimetrelik kapalı telin 1x19 şeklinden 10x10 kareye dönüşmesi"
      title="Aynı Tel, En Büyük Alan"
      tag="Tel = 40 cm"
      caption="19 cm² → 100 cm²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <svg viewBox="0 0 1168 350" className="w-full h-[350px]" aria-hidden="true">
          <rect
            x={r2(cx - rw / 2)}
            y={r2(cy - rh / 2)}
            width={r2(rw)}
            height={r2(rh)}
            rx={6}
            fill={bend > 0.7 ? '#D1FAE5' : '#FEF3C7'}
            stroke={bend > 0.7 ? COLORS.green : COLORS.amber}
            strokeWidth="7"
          />
          <text
            x={cx}
            y={r2(cy - rh / 2 - 16)}
            textAnchor="middle"
            fill={COLORS.text}
            fontSize="23"
            fontWeight="900"
          >
            {curW.toFixed(0)} cm
          </text>
          <text
            x={r2(cx - rw / 2 - 18)}
            y={cy + 8}
            textAnchor="end"
            fill={COLORS.text}
            fontSize="23"
            fontWeight="900"
          >
            {curH.toFixed(0)} cm
          </text>
          <text
            x={cx}
            y={cy + 10}
            textAnchor="middle"
            fill={bend > 0.7 ? COLORS.greenText : COLORS.amberText}
            fontSize={bend > 0.7 ? '30' : '22'}
            fontWeight="900"
          >
            {curArea} cm²
          </text>
        </svg>

        <div className="flex gap-4">
          <FormulaBadge tone="amber" className="text-[21px]">
            <span>1 × 19 → 19 cm²</span>
          </FormulaBadge>
          <CueReveal visible={showMax}>
            <FormulaBadge tone="green" className="text-[22px]">
              <span>10 × 10 (Kare) → 100 cm² (En Büyük Alan!)</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 16 – En Büyük Alanı Bulalım (Ç=28 cm → 7×7 = 49 cm²) */
export function Scene16MaximumAreaExample(props: PreviewSceneProps) {
  const halfCue = hasReachedCue(props, 'ikiye bölelim', 0.42);
  const sumCue = hasReachedCue(props, '14 santimetredir', 0.56);
  const squareCue = hasReachedCue(props, '7 ve 7', 0.74);
  const ansCue = hasReachedCue(props, '49 santimetrekare', 0.86);

  const remainSec = cueRemainingSec(props, 'ikiye bölelim', 0.42);
  const showTimer = !halfCue && remainSec > 0.05 && remainSec <= 3.3;

  useSceneSfx(ansCue, props.isPlaying, 'correct', 0.16);

  const u = 32;
  const curW = squareCue ? 7 * u : 10 * u;
  const curH = squareCue ? 7 * u : 4 * u;

  return (
    <RectStage
      ariaLabel="Çevresi 28 cm olan dikdörtgenin en büyük alanının 49 cm² olarak bulunması"
      title="En Büyük Alanı Bulalım"
      tag="Ç = 28 cm"
      caption="28 ÷ 2 = 14 → 7 × 7 = 49 cm²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 310" className="w-full h-[290px]" aria-hidden="true">
            <rect
              x={r2(320 - curW / 2)}
              y={r2(150 - curH / 2)}
              width={r2(curW)}
              height={r2(curH)}
              rx={6}
              fill={squareCue ? '#D1FAE5' : '#DBEAFE'}
              stroke={squareCue ? COLORS.green : COLORS.blue}
              strokeWidth="5"
              style={{ transition: 'all 500ms ease' }}
            />
            {squareCue && (
              <>
                <text x="320" y={r2(150 - curH / 2 - 14)} textAnchor="middle" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  7 cm
                </text>
                <text x={r2(320 - curW / 2 - 18)} y="158" textAnchor="end" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  7 cm
                </text>
              </>
            )}
            <text x="320" y="158" textAnchor="middle" fill={COLORS.text} fontSize="28" fontWeight="900">
              {ansCue ? '49 cm²' : 'Ç = 28 cm'}
            </text>
          </svg>
          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="En fazla kaç cm²?"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 3.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-[19px] font-bold text-slate-800">
            Çevresi 28 cm olan dikdörtgenin alanı en fazla kaç cm² olabilir?
          </div>
          <CueReveal visible={sumCue}>
            <FormulaBadge tone="blue" className="w-full text-[22px]">
              <span>28 ÷ 2 = 14 cm</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={squareCue}>
            <FormulaBadge tone="teal" className="w-full text-[22px]">
              <span>Eşit seçelim: 7 cm ve 7 cm</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={ansCue}>
            <FormulaBadge tone="green" className="w-full text-[26px]">
              <span>7 × 7 = 49 cm² ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}
