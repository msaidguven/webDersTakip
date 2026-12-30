'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueProgress, hasReachedCue } from '../../timeline';
import { COLORS, CueReveal, FormulaBadge, RectStage, useSceneSfx } from './shared';

/** SAHNE 07 – Dikdörtgenin Alanı (Birim karelerle boşluksuz kaplama) */
export function Scene07AreaDefinition(props: PreviewSceneProps) {
  const fillProg = cueProgress(props, 'karelerle kaplayalım', 0.16, 0.56, 2.0);
  const showNoGap = hasReachedCue(props, 'boşluk kalmamalı', 0.45);
  const showNoOverlap = hasReachedCue(props, 'üst üste gelmemeli', 0.62);
  const showSymbol = hasReachedCue(props, 'A parantez içinde ABCD', 0.78);

  useSceneSfx(showSymbol, props.isPlaying, 'correct', 0.15);

  const cols = 6;
  const rows = 4;
  const cell = 64;
  const startX = 120;
  const startY = 74;
  const total = cols * rows;
  const visibleCount = Math.floor(fillProg * total);

  return (
    <RectStage
      ariaLabel="Dikdörtgen yüzeyinin birim karelerle boşluksuz ve üst üste binmeden kaplanması"
      title="Dikdörtgenin Alanı"
      tag="Tanım"
      caption="A(ABCD) — Yüzeyin kapladığı büyüklük"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 380" className="w-full h-[380px]" aria-hidden="true">
            <rect
              x={startX}
              y={startY}
              width={cols * cell}
              height={rows * cell}
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="4"
            />
            {Array.from({ length: total }).map((_, idx) => {
              const r = Math.floor(idx / cols);
              const c = idx % cols;
              const isVisible = idx < visibleCount;
              return (
                <rect
                  key={idx}
                  x={startX + c * cell + 2}
                  y={startY + r * cell + 2}
                  width={cell - 4}
                  height={cell - 4}
                  rx={4}
                  fill={(r + c) % 2 === 0 ? '#DBEAFE' : '#BFDBFE'}
                  stroke={COLORS.blue}
                  strokeWidth="1.5"
                  opacity={isVisible ? 1 : 0.08}
                  style={{ transition: 'opacity 180ms ease' }}
                />
              );
            })}
            <text x={startX - 18} y={startY - 12} fill={COLORS.text} fontSize="22" fontWeight="900">A</text>
            <text x={startX + cols * cell + 14} y={startY - 12} fill={COLORS.text} fontSize="22" fontWeight="900">B</text>
            <text x={startX + cols * cell + 14} y={startY + rows * cell + 22} fill={COLORS.text} fontSize="22" fontWeight="900">C</text>
            <text x={startX - 18} y={startY + rows * cell + 22} fill={COLORS.text} fontSize="22" fontWeight="900">D</text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[20px] font-extrabold text-slate-900">Kaplama Kuralları</div>
            <div className="mt-3 space-y-2.5 text-[19px] font-bold">
              <CueReveal visible={showNoGap}>
                <div className="flex items-center gap-2 text-emerald-800">✓ Boşluk kalmamalı</div>
              </CueReveal>
              <CueReveal visible={showNoOverlap}>
                <div className="flex items-center gap-2 text-emerald-800">✓ Üst üste gelmemeli</div>
              </CueReveal>
            </div>
          </div>

          <CueReveal visible={showSymbol}>
            <FormulaBadge tone="blue" className="w-full text-[32px] py-4">
              <span>A(ABCD)</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 08 – Alan Formülü Nasıl Bulunur? (5×3 birim kareler → çarpım) */
export function Scene08AreaFormula(props: PreviewSceneProps) {
  const rowHighlight = hasReachedCue(props, '5 birim kare', 0.14);
  const colHighlight = hasReachedCue(props, '3 birim kare', 0.34);
  const showMult = hasReachedCue(props, 'çarpabiliriz', 0.56);
  const showRes = hasReachedCue(props, 'on beş eder', 0.72);
  const showGeneral = hasReachedCue(props, 'iki kenar uzunluğunu', 0.85);

  useSceneSfx(showRes, props.isPlaying, 'correct', 0.15);

  const cols = 5;
  const rows = 3;
  const cell = 72;
  const sx = 140;
  const sy = 90;

  return (
    <RectStage
      ariaLabel="5x3 birim kareli dikdörtgenden alan formülünün elde edilmesi"
      title="Alan Formülü Nasıl Bulunur?"
      tag="Formül"
      caption="Alan = Uzun Kenar × Kısa Kenar"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 360" className="w-full h-[360px]" aria-hidden="true">
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((_, c) => {
                const isFirstRow = r === 0 && rowHighlight;
                const isFirstCol = c === 0 && colHighlight;
                const fill = isFirstRow
                  ? '#BFDBFE'
                  : isFirstCol
                    ? '#99F6E4'
                    : '#F8FAFC';
                const stroke = isFirstRow
                  ? COLORS.blue
                  : isFirstCol
                    ? COLORS.teal
                    : '#94A3B8';
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={sx + c * cell}
                      y={sy + r * cell}
                      width={cell}
                      height={cell}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isFirstRow || isFirstCol ? '3' : '1.5'}
                    />
                    <text
                      x={sx + c * cell + cell / 2}
                      y={sy + r * cell + cell / 2 + 7}
                      textAnchor="middle"
                      fill={COLORS.text}
                      fontSize="18"
                      fontWeight="700"
                      opacity={showRes ? 1 : 0.35}
                    >
                      {r * cols + c + 1}
                    </text>
                  </g>
                );
              })
            )}
            <text x={sx + (cols * cell) / 2} y={sy - 20} textAnchor="middle" fill={COLORS.blueText} fontSize="24" fontWeight="900">
              5 birim (satır)
            </text>
            <text x={sx - 18} y={sy + (rows * cell) / 2 + 8} textAnchor="end" fill={COLORS.tealText} fontSize="24" fontWeight="900">
              3 birim
            </text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={showMult}>
            <FormulaBadge tone="blue" className="w-full text-[28px] py-3">
              <span>5 × 3</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showRes}>
            <FormulaBadge tone="green" className="w-full text-[32px] py-3.5">
              <span>= 15 birim kare</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showGeneral}>
            <div className="rounded-2xl bg-white border-2 border-slate-300 p-4 shadow-sm text-center text-[21px] font-extrabold text-slate-900">
              Alan = Uzun Kenar × Kısa Kenar
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 09 – 7 × 12 Metrelik Bahçe */
export function Scene09GardenAreaExample(props: PreviewSceneProps) {
  const showShort = hasReachedCue(props, '7 metre', 0.14);
  const showLong = hasReachedCue(props, '12 metre', 0.32);
  const showGrid = cueProgress(props, 'çarparız', 0.45, 0.72, 1.0);
  const showResult = hasReachedCue(props, '84 metrekaredir', 0.80);

  useSceneSfx(showResult, props.isPlaying, 'correct', 0.15);

  const cols = 12;
  const rows = 7;
  const u = 38;
  const gw = cols * u; // 456
  const gh = rows * u; // 266
  const gx = 100;
  const gy = 64;

  return (
    <RectStage
      ariaLabel="7 metre ve 12 metre kenarlı bahçenin alanının 84 metrekare olarak hesaplanması"
      title="7 × 12 Metrelik Bahçe"
      tag="Örnek"
      caption="7 × 12 = 84 m²"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 380" className="w-full h-[380px]" aria-hidden="true">
            <rect x={gx} y={gy} width={gw} height={gh} rx={6} fill="#ECFDF5" stroke={COLORS.green} strokeWidth="5" />
            {/* Exact 12x7 unit lines */}
            {Array.from({ length: cols - 1 }).map((_, i) => (
              <line
                key={`gc-${i}`}
                x1={gx + (i + 1) * u}
                y1={gy}
                x2={gx + (i + 1) * u}
                y2={gy + gh}
                stroke="#6EE7B7"
                strokeWidth="1.4"
                opacity={0.25 + 0.75 * showGrid}
              />
            ))}
            {Array.from({ length: rows - 1 }).map((_, i) => (
              <line
                key={`gr-${i}`}
                x1={gx}
                y1={gy + (i + 1) * u}
                x2={gx + gw}
                y2={gy + (i + 1) * u}
                stroke="#6EE7B7"
                strokeWidth="1.4"
                opacity={0.25 + 0.75 * showGrid}
              />
            ))}
            {showShort && (
              <text x={gx - 18} y={gy + gh / 2 + 8} textAnchor="end" fill={COLORS.tealText} fontSize="24" fontWeight="900">
                7 m
              </text>
            )}
            {showLong && (
              <text x={gx + gw / 2} y={gy - 18} textAnchor="middle" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                12 m
              </text>
            )}
            {showResult && (
              <g>
                <rect x={gx + gw / 2 - 86} y={gy + gh / 2 - 30} width="172" height="60" rx="14" fill="#FFFFFF" stroke={COLORS.green} strokeWidth="3" />
                <text x={gx + gw / 2} y={gy + gh / 2 + 9} textAnchor="middle" fill={COLORS.greenText} fontSize="28" fontWeight="900">
                  84 m²
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800 space-y-1.5">
            <div>Kısa kenar: 7 metre</div>
            <div>Uzun kenar: 12 metre</div>
          </div>
          <CueReveal visible={showGrid > 0.2}>
            <FormulaBadge tone="blue" className="w-full text-[26px] py-3">
              <span>Alan = 7 × 12</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showResult}>
            <FormulaBadge tone="green" className="w-full text-[30px] py-3.5">
              <span>= 84 m²</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 10 – Eksik Kenarı Bulalım (104 m², 13 m → 8 m) */
export function Scene10UnknownSideCalculation(props: PreviewSceneProps) {
  const showSide = hasReachedCue(props, '13 metre', 0.22);
  const showQuestion = hasReachedCue(props, 'hangi işlemi', 0.44);
  const showDiv = hasReachedCue(props, 'kenara böleriz', 0.64);
  const showAns = hasReachedCue(props, '8 eder', 0.80);

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.16);

  const rx = 120;
  const ry = 80;
  const rw = 390; // 13 * 30
  const rh = 240; // 8 * 30

  return (
    <RectStage
      ariaLabel="Alanı 104 metrekare ve uzun kenarı 13 metre olan salonun kısa kenarını bölmeyle bulma"
      title="Eksik Kenarı Bulalım"
      tag="Bölme İşlemi"
      caption="104 ÷ 13 = 8 m"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 380" className="w-full h-[380px]" aria-hidden="true">
            <rect
              x={rx}
              y={ry}
              width={rw}
              height={rh}
              rx={8}
              fill={showAns ? '#ECFDF5' : '#EFF6FF'}
              stroke={showAns ? COLORS.green : COLORS.blue}
              strokeWidth="5"
            />
            <text x={rx + rw / 2} y={ry + rh / 2 + 10} textAnchor="middle" fill={COLORS.text} fontSize="34" fontWeight="900">
              Alan = 104 m²
            </text>
            {showSide && (
              <text x={rx + rw / 2} y={ry - 20} textAnchor="middle" fill={COLORS.blueText} fontSize="26" fontWeight="900">
                13 m
              </text>
            )}
            <text
              x={rx - 22}
              y={ry + rh / 2 + 10}
              textAnchor="end"
              fill={showAns ? COLORS.greenText : COLORS.amberText}
              fontSize="28"
              fontWeight="900"
            >
              {showAns ? '8 m' : showQuestion ? '? m' : ''}
            </text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[20px] font-bold text-slate-800">
            Alanı ve bir kenarı biliyorsak diğer kenar için çarpmanın tersini kullanırız.
          </div>
          <CueReveal visible={showDiv}>
            <FormulaBadge tone="blue" className="w-full text-[24px] py-3">
              <span>Kısa Kenar = Alan ÷ Uzun Kenar</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={showAns}>
            <FormulaBadge tone="green" className="w-full text-[28px] py-3.5">
              <span>104 ÷ 13 = 8 m ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 11 – Neden Kare Kullanılır? (Daire, üçgen, kare karşılaştırması) */
export function Scene11UnitSquareReason(props: PreviewSceneProps) {
  const showGaps = hasReachedCue(props, 'boşluklar kalır', 0.22);
  const showTriangles = hasReachedCue(props, 'Üçgenler', 0.44);
  const showSquares = hasReachedCue(props, 'Kareler yan yana', 0.66);
  const showConclusion = hasReachedCue(props, 'birim kareler kullanılır', 0.84);

  useSceneSfx(showSquares, props.isPlaying, 'correct', 0.14);

  return (
    <RectStage
      ariaLabel="Daire, üçgen ve kare ile yüzey kaplama karşılaştırması"
      title="Neden Kare Kullanılır?"
      tag="Kavram"
      caption="Birim kare = Boşluksuz kaplama"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0 items-stretch">
          {/* Circles */}
          <div className="rounded-2xl bg-white border-2 border-rose-200 p-4 shadow-sm flex flex-col items-center justify-between">
            <div className="text-[20px] font-extrabold text-rose-900">Daire</div>
            <svg viewBox="0 0 240 160" className="w-full h-[170px]" aria-hidden="true">
              <rect x="20" y="10" width="200" height="140" fill={showGaps ? '#FFE4E6' : '#F8FAFC'} stroke="#CBD5E1" strokeWidth="2.5" />
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) => (
                  <circle
                    key={`c-${r}-${c}`}
                    cx={45 + c * 50}
                    cy={34 + r * 46}
                    r="22"
                    fill="#FFFFFF"
                    stroke="#E11D48"
                    strokeWidth="2.5"
                  />
                ))
              )}
            </svg>
            <div className="text-[18px] font-bold text-rose-800">
              {showGaps ? '✕ Boşluk kalır' : 'Yan yana dizilince...'}
            </div>
          </div>

          {/* Triangles */}
          <CueReveal visible={showTriangles} className="h-full">
            <div className="h-full rounded-2xl bg-white border-2 border-amber-200 p-4 shadow-sm flex flex-col items-center justify-between">
              <div className="text-[20px] font-extrabold text-amber-900">Üçgen</div>
              <svg viewBox="0 0 240 160" className="w-full h-[170px]" aria-hidden="true">
                <rect x="20" y="10" width="200" height="140" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="2.5" />
                {[0, 1, 2, 3].map((c) => (
                  <g key={`t-${c}`}>
                    <polygon
                      points={`${20 + c * 50},10 ${70 + c * 50},10 ${20 + c * 50},80`}
                      fill="#FEF3C7"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${70 + c * 50},10 ${70 + c * 50},80 ${20 + c * 50},80`}
                      fill="#FDE68A"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${20 + c * 50},80 ${70 + c * 50},80 ${20 + c * 50},150`}
                      fill="#FDE68A"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${70 + c * 50},80 ${70 + c * 50},150 ${20 + c * 50},150`}
                      fill="#FEF3C7"
                      stroke="#D97706"
                      strokeWidth="2"
                    />
                  </g>
                ))}
              </svg>
              <div className="text-[18px] font-bold text-amber-900">! Yön çevirme gerekir</div>
            </div>
          </CueReveal>

          {/* Squares */}
          <CueReveal visible={showSquares} className="h-full">
            <div className="h-full rounded-2xl bg-white border-2 border-emerald-400 p-4 shadow-sm flex flex-col items-center justify-between ring-2 ring-emerald-100">
              <div className="text-[20px] font-extrabold text-emerald-900">Birim Kare</div>
              <svg viewBox="0 0 240 160" className="w-full h-[170px]" aria-hidden="true">
                <rect x="20" y="10" width="200" height="140" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
                {[0, 1, 2].map((r) =>
                  [0, 1, 2, 3].map((c) => (
                    <rect
                      key={`s-${r}-${c}`}
                      x={20 + c * 50}
                      y={10 + r * 46.66}
                      width="50"
                      height="46.66"
                      fill={(r + c) % 2 === 0 ? '#D1FAE5' : '#A7F3D0'}
                      stroke="#059669"
                      strokeWidth="1.8"
                    />
                  ))
                )}
              </svg>
              <div className="text-[18px] font-extrabold text-emerald-800">✓ Tam ve boşluksuz</div>
            </div>
          </CueReveal>
        </div>

        <div className="flex justify-center mt-4">
          <CueReveal visible={showConclusion}>
            <FormulaBadge tone="green" className="text-[21px]">
              <span>Alan ölçümünde standart birim olarak kareler kullanılır.</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}
