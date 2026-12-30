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

/** SAHNE 01 – Aynı Büyüklük, Farklı Şekil (2×12 vs 4×6, exact same unit scale) */
export function Scene01RectangleIntro(props: PreviewSceneProps) {
  const fillCue = cueProgress(props, 'kapladığı yer aynı', 0.25, 0.50, 0.8);
  const fenceCue = cueProgress(props, 'çit miktarı farklı', 0.55, 0.80, 0.9);
  const showTagline = hasReachedCue(props, 'birlikte keşfedelim', 0.78);

  useSceneSfx(fillCue > 0.05, props.isPlaying, 'pop', 0.14);
  useSceneSfx(fenceCue > 0.05, props.isPlaying, 'whoosh', 0.14);

  const u = 32; // exact same unit size for both shapes (area = 24 squares each!)
  const w1 = 12 * u; // 384
  const h1 = 2 * u; // 64
  const w2 = 6 * u; // 192
  const h2 = 4 * u; // 128

  const x1 = 120;
  const y1 = 190;
  const x2 = 680;
  const y2 = 158;

  const p1 = 2 * (w1 + h1);
  const p2 = 2 * (w2 + h2);
  const dash1 = p1 * (1 - fenceCue);
  const dash2 = p2 * (1 - fenceCue);

  return (
    <RectStage
      ariaLabel="Aynı alana sahip 2x12 ve 4x6 dikdörtgen oyun alanlarının karşılaştırması"
      title="Aynı Büyüklük, Farklı Şekil"
      tag="Keşif"
      caption="Aynı alan, farklı çevre olabilir!"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between">
        <div className="text-center">
          <span className="inline-flex items-center px-5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[21px] font-extrabold shadow-sm">
            Hangisinin etrafına daha fazla çit gerekir?
          </span>
        </div>

        <svg viewBox="0 0 1168 350" className="w-full h-[350px]" aria-hidden="true">
          {/* Garden 1: 2 x 12 */}
          <g>
            <text x={x1 + w1 / 2} y={y1 - 38} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              1. Oyun Alanı (2 × 12)
            </text>
            <rect
              x={x1}
              y={y1}
              width={w1}
              height={h1}
              rx={4}
              fill={fillCue > 0 ? '#DBEAFE' : '#FFFFFF'}
              stroke="#94A3B8"
              strokeWidth="2.5"
            />
            {/* Exact 12x2 unit grid */}
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`v1-${i}`}
                x1={x1 + (i + 1) * u}
                y1={y1}
                x2={x1 + (i + 1) * u}
                y2={y1 + h1}
                stroke="#93C5FD"
                strokeWidth="1.2"
                opacity={0.45 + 0.55 * fillCue}
              />
            ))}
            <line
              x1={x1}
              y1={y1 + u}
              x2={x1 + w1}
              y2={y1 + u}
              stroke="#93C5FD"
              strokeWidth="1.2"
              opacity={0.45 + 0.55 * fillCue}
            />
            {/* Animated fence highlight */}
            {fenceCue > 0.01 && (
              <rect
                x={x1}
                y={y1}
                width={w1}
                height={h1}
                rx={4}
                fill="none"
                stroke={COLORS.red}
                strokeWidth="6"
                strokeDasharray={r2(p1)}
                strokeDashoffset={r2(dash1)}
              />
            )}
            <text x={x1 + w1 / 2} y={y1 + h1 + 28} textAnchor="middle" fill={COLORS.muted} fontSize="20" fontWeight="700">
              12 br
            </text>
            <text x={x1 - 18} y={y1 + h1 / 2 + 7} textAnchor="end" fill={COLORS.muted} fontSize="20" fontWeight="700">
              2 br
            </text>
            <text x={x1 + w1 / 2} y={y1 + h1 + 64} textAnchor="middle" fill={COLORS.blueText} fontSize="20" fontWeight="800">
              Alan = 24 br²
            </text>
            {fenceCue > 0.7 && (
              <text x={x1 + w1 / 2} y={y1 + h1 + 92} textAnchor="middle" fill={COLORS.redText} fontSize="20" fontWeight="800">
                Çevre = 28 br (daha uzun çit)
              </text>
            )}
          </g>

          {/* Garden 2: 4 x 6 */}
          <g>
            <text x={x2 + w2 / 2} y={y2 - 38} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              2. Oyun Alanı (4 × 6)
            </text>
            <rect
              x={x2}
              y={y2}
              width={w2}
              height={h2}
              rx={4}
              fill={fillCue > 0 ? '#CCFBF1' : '#FFFFFF'}
              stroke="#94A3B8"
              strokeWidth="2.5"
            />
            {Array.from({ length: 5 }).map((_, i) => (
              <line
                key={`v2-${i}`}
                x1={x2 + (i + 1) * u}
                y1={y2}
                x2={x2 + (i + 1) * u}
                y2={y2 + h2}
                stroke="#5EEAD4"
                strokeWidth="1.2"
                opacity={0.45 + 0.55 * fillCue}
              />
            ))}
            {Array.from({ length: 3 }).map((_, i) => (
              <line
                key={`h2-${i}`}
                x1={x2}
                y1={y2 + (i + 1) * u}
                x2={x2 + w2}
                y2={y2 + (i + 1) * u}
                stroke="#5EEAD4"
                strokeWidth="1.2"
                opacity={0.45 + 0.55 * fillCue}
              />
            ))}
            {fenceCue > 0.01 && (
              <rect
                x={x2}
                y={y2}
                width={w2}
                height={h2}
                rx={4}
                fill="none"
                stroke={COLORS.green}
                strokeWidth="6"
                strokeDasharray={r2(p2)}
                strokeDashoffset={r2(dash2)}
              />
            )}
            <text x={x2 + w2 / 2} y={y2 + h2 + 28} textAnchor="middle" fill={COLORS.muted} fontSize="20" fontWeight="700">
              6 br
            </text>
            <text x={x2 - 18} y={y2 + h2 / 2 + 7} textAnchor="end" fill={COLORS.muted} fontSize="20" fontWeight="700">
              4 br
            </text>
            <text x={x2 + w2 / 2} y={y2 + h2 + 64} textAnchor="middle" fill={COLORS.tealText} fontSize="20" fontWeight="800">
              Alan = 24 br²
            </text>
            {fenceCue > 0.7 && (
              <text x={x2 + w2 / 2} y={y2 + h2 + 92} textAnchor="middle" fill={COLORS.greenText} fontSize="20" fontWeight="800">
                Çevre = 20 br (daha kısa çit)
              </text>
            )}
          </g>
        </svg>

        <div className="flex justify-center">
          <CueReveal visible={showTagline}>
            <div className="px-6 py-2 rounded-full bg-blue-600 text-white text-[20px] font-extrabold shadow-md">
              Alanları eşit (24 br²), çevreleri farklı!
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 02 – Dikdörtgenin Çevresi (ABCD kenarları sırayla aydınlanır) */
export function Scene02PerimeterDefinition(props: PreviewSceneProps) {
  const trace = cueProgress(props, 'bütün kenarlarının toplamıdır', 0.08, 0.45, 2.2);
  const allLit = hasReachedCue(props, 'dört kenarın tamamını', 0.50);
  const showFormula = hasReachedCue(props, 'Ç parantez içinde ABCD', 0.70);

  useSceneSfx(allLit, props.isPlaying, 'pop', 0.14);
  useSceneSfx(showFormula, props.isPlaying, 'correct', 0.15);

  const rx = 310;
  const ry = 80;
  const rw = 440;
  const rh = 240;

  // 4 segments progress 0..1
  const s1 = allLit ? 1 : Math.min(1, Math.max(0, trace * 4));
  const s2 = allLit ? 1 : Math.min(1, Math.max(0, trace * 4 - 1));
  const s3 = allLit ? 1 : Math.min(1, Math.max(0, trace * 4 - 2));
  const s4 = allLit ? 1 : Math.min(1, Math.max(0, trace * 4 - 3));

  return (
    <RectStage
      ariaLabel="ABCD dikdörtgeninin dört kenarının sırayla vurgulanması ve çevre formülü"
      title="Dikdörtgenin Çevresi"
      tag="Tanım"
      caption="Ç(ABCD) = |AB| + |BC| + |CD| + |DA|"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-between">
        <svg viewBox="0 0 1060 380" className="w-full h-[380px]" aria-hidden="true">
          {/* Base rectangle */}
          <rect x={rx} y={ry} width={rw} height={rh} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" rx={4} />

          {/* Corner dots */}
          {[
            { cx: rx, cy: ry, label: 'A', dx: -24, dy: -12 },
            { cx: rx + rw, cy: ry, label: 'B', dx: 24, dy: -12 },
            { cx: rx + rw, cy: ry + rh, label: 'C', dx: 24, dy: 24 },
            { cx: rx, cy: ry + rh, label: 'D', dx: -24, dy: 24 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.cx} cy={pt.cy} r="7" fill={COLORS.blue} />
              <text
                x={pt.cx + pt.dx}
                y={pt.cy + pt.dy}
                textAnchor="middle"
                fill={COLORS.text}
                fontSize="26"
                fontWeight="900"
              >
                {pt.label}
              </text>
            </g>
          ))}

          {/* AB */}
          <line
            x1={rx}
            y1={ry}
            x2={rx + rw * s1}
            y2={ry}
            stroke={COLORS.blue}
            strokeWidth="8"
            strokeLinecap="round"
            opacity={s1 > 0.01 ? 1 : 0}
          />
          {s1 > 0.4 && (
            <text x={rx + rw / 2} y={ry - 20} textAnchor="middle" fill={COLORS.blueText} fontSize="22" fontWeight="800">
              |AB|
            </text>
          )}

          {/* BC */}
          <line
            x1={rx + rw}
            y1={ry}
            x2={rx + rw}
            y2={ry + rh * s2}
            stroke={COLORS.teal}
            strokeWidth="8"
            strokeLinecap="round"
            opacity={s2 > 0.01 ? 1 : 0}
          />
          {s2 > 0.4 && (
            <text x={rx + rw + 36} y={ry + rh / 2 + 8} textAnchor="start" fill={COLORS.tealText} fontSize="22" fontWeight="800">
              |BC|
            </text>
          )}

          {/* CD */}
          <line
            x1={rx + rw}
            y1={ry + rh}
            x2={rx + rw - rw * s3}
            y2={ry + rh}
            stroke={COLORS.blue}
            strokeWidth="8"
            strokeLinecap="round"
            opacity={s3 > 0.01 ? 1 : 0}
          />
          {s3 > 0.4 && (
            <text x={rx + rw / 2} y={ry + rh + 36} textAnchor="middle" fill={COLORS.blueText} fontSize="22" fontWeight="800">
              |CD|
            </text>
          )}

          {/* DA */}
          <line
            x1={rx}
            y1={ry + rh}
            x2={rx}
            y2={ry + rh - rh * s4}
            stroke={COLORS.teal}
            strokeWidth="8"
            strokeLinecap="round"
            opacity={s4 > 0.01 ? 1 : 0}
          />
          {s4 > 0.4 && (
            <text x={rx - 36} y={ry + rh / 2 + 8} textAnchor="end" fill={COLORS.tealText} fontSize="22" fontWeight="800">
              |DA|
            </text>
          )}

          <text x={rx + rw / 2} y={ry + rh / 2 + 8} textAnchor="middle" fill={COLORS.muted} fontSize="22" fontWeight="700">
            Dış sınır uzunluğu = Çevre
          </text>
        </svg>

        <CueReveal visible={showFormula}>
          <FormulaBadge tone="blue" className="text-[26px]">
            <span>Ç(ABCD) = |AB| + |BC| + |CD| + |DA|</span>
          </FormulaBadge>
        </CueReveal>
      </div>
    </RectStage>
  );
}

/** SAHNE 03 – Çevrede Çift Sayı Kuralı (3×5, tek sayılar elenir) */
export function Scene03PerimeterEvenRule(props: PreviewSceneProps) {
  const showPairs = hasReachedCue(props, 'karşılıklı kenarlar', 0.14);
  const showTimesTwo = hasReachedCue(props, 'ikiyle çarparız', 0.44);
  const showEven = hasReachedCue(props, 'daima çift sayı', 0.62);
  const showOddElim = hasReachedCue(props, 'otuz yedi', 0.78);

  useSceneSfx(showEven, props.isPlaying, 'correct', 0.14);
  useSceneSfx(showOddElim, props.isPlaying, 'wrong', 0.16);

  const rx = 120;
  const ry = 80;
  const rw = 300; // 5 units * 60
  const rh = 180; // 3 units * 60

  const oddNums = [3, 13, 25, 37];

  return (
    <RectStage
      ariaLabel="Doğal sayı kenarlı dikdörtgende çevrenin neden çift sayı olduğu"
      title="Çevrede Çift Sayı Kuralı"
      tag="Kural"
      caption="Ç = 2 × (Kısa + Uzun)"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        {/* Left: 3x5 rectangle */}
        <div className="col-span-6 flex flex-col items-center">
          <svg viewBox="0 0 540 340" className="w-full h-[340px]" aria-hidden="true">
            <rect x={rx} y={ry} width={rw} height={rh} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" rx={4} />
            {/* Opposite long sides */}
            <line
              x1={rx}
              y1={ry}
              x2={rx + rw}
              y2={ry}
              stroke={showPairs ? COLORS.blue : '#64748B'}
              strokeWidth={showPairs ? '7' : '4'}
            />
            <line
              x1={rx}
              y1={ry + rh}
              x2={rx + rw}
              y2={ry + rh}
              stroke={showPairs ? COLORS.blue : '#64748B'}
              strokeWidth={showPairs ? '7' : '4'}
            />
            {/* Opposite short sides */}
            <line
              x1={rx}
              y1={ry}
              x2={rx}
              y2={ry + rh}
              stroke={showPairs ? COLORS.teal : '#64748B'}
              strokeWidth={showPairs ? '7' : '4'}
            />
            <line
              x1={rx + rw}
              y1={ry}
              x2={rx + rw}
              y2={ry + rh}
              stroke={showPairs ? COLORS.teal : '#64748B'}
              strokeWidth={showPairs ? '7' : '4'}
            />
            <text x={rx + rw / 2} y={ry - 18} textAnchor="middle" fill={COLORS.blueText} fontSize="22" fontWeight="800">
              5 cm
            </text>
            <text x={rx + rw / 2} y={ry + rh + 32} textAnchor="middle" fill={COLORS.blueText} fontSize="22" fontWeight="800">
              5 cm
            </text>
            <text x={rx - 18} y={ry + rh / 2 + 8} textAnchor="end" fill={COLORS.tealText} fontSize="22" fontWeight="800">
              3 cm
            </text>
            <text x={rx + rw + 18} y={ry + rh / 2 + 8} textAnchor="start" fill={COLORS.tealText} fontSize="22" fontWeight="800">
              3 cm
            </text>
            <text x={rx + rw / 2} y={ry + rh / 2 + 8} textAnchor="middle" fill={COLORS.text} fontSize="20" fontWeight="700">
              2 kısa + 2 uzun
            </text>
          </svg>
        </div>

        {/* Right: Calculation + eliminated odd numbers */}
        <div className="col-span-6 flex flex-col justify-center gap-5">
          <CueReveal visible={showTimesTwo}>
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-5 shadow-sm">
              <div className="text-[18px] font-bold text-slate-600 mb-2">Kısa ve uzun kenarı toplayıp 2 ile çarparız</div>
              <div className="text-[28px] font-black text-blue-900">Ç = 2 × (3 + 5) = 2 × 8</div>
            </div>
          </CueReveal>

          <CueReveal visible={showEven}>
            <FormulaBadge tone="green" className="w-full text-[26px] py-3">
              <span>Ç = 16 cm → Daima ÇİFT sayı!</span>
            </FormulaBadge>
          </CueReveal>

          <CueReveal visible={showOddElim}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 shadow-sm">
              <div className="text-[18px] font-extrabold text-rose-900 mb-3">Bu değerler çevre OLAMAZ (tek sayı):</div>
              <div className="flex items-center justify-around">
                {oddNums.map((n) => (
                  <div
                    key={n}
                    className="relative w-16 h-16 rounded-2xl bg-white border-2 border-rose-400 flex items-center justify-center text-[24px] font-black text-rose-800"
                  >
                    {n}
                    <span className="absolute inset-0 flex items-center justify-center text-rose-600 text-[44px] font-black opacity-75">
                      ×
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 04 – Bir Çevre, Üç Dikdörtgen (1×7 → 2×6 → 3×5, exact scale) */
export function Scene04SamePerimeterDifferentRectangles(props: PreviewSceneProps) {
  const showHalf = hasReachedCue(props, 'toplamının 8 santimetre', 0.16);
  const to2x6 = cueProgress(props, 'iki ve altı', 0.44, 0.58, 0.9);
  const to3x5 = cueProgress(props, 'üç ve beş', 0.64, 0.78, 0.9);
  const showAll = hasReachedCue(props, 'çevresi de 16', 0.84);

  useSceneSfx(to2x6 > 0.1, props.isPlaying, 'tick', 0.13);
  useSceneSfx(to3x5 > 0.1, props.isPlaying, 'tick', 0.13);

  const u = 52;
  const e1 = easeInOutCubic(to2x6);
  const e2 = easeInOutCubic(to3x5);
  const curW = lerp(lerp(7, 6, e1), 5, e2);
  const curH = lerp(lerp(1, 2, e1), 3, e2);

  const rw = curW * u;
  const rh = curH * u;
  const cx = 584;
  const cy = 200;

  return (
    <RectStage
      ariaLabel="Çevresi 16 cm olan 1x7, 2x6 ve 3x5 dikdörtgenlerinin dönüşümü"
      title="Bir Çevre, Üç Dikdörtgen"
      tag="Ç = 16 cm"
      caption="1 + 7 = 2 + 6 = 3 + 5 = 8"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between items-center">
        <CueReveal visible={showHalf}>
          <div className="px-5 py-1.5 rounded-full bg-blue-50 border border-blue-300 text-blue-900 text-[20px] font-extrabold">
            16 ÷ 2 = 8 cm → Kısa + Uzun kenar toplamı hep 8
          </div>
        </CueReveal>

        {!showAll ? (
          <svg viewBox="0 0 1168 320" className="w-full h-[320px]" aria-hidden="true">
            <rect
              x={r2(cx - rw / 2)}
              y={r2(cy - rh / 2)}
              width={r2(rw)}
              height={r2(rh)}
              rx={6}
              fill="#DBEAFE"
              stroke={COLORS.blue}
              strokeWidth="5"
            />
            <text
              x={cx}
              y={r2(cy - rh / 2 - 18)}
              textAnchor="middle"
              fill={COLORS.blueText}
              fontSize="24"
              fontWeight="900"
            >
              {curW.toFixed(0)} cm
            </text>
            <text
              x={r2(cx - rw / 2 - 20)}
              y={cy + 8}
              textAnchor="end"
              fill={COLORS.tealText}
              fontSize="24"
              fontWeight="900"
            >
              {curH.toFixed(0)} cm
            </text>
            <text x={cx} y={cy + 8} textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              Ç = 16 cm
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 1168 320" className="w-full h-[320px]" aria-hidden="true">
            {[
              { w: 7, h: 1, x: 200, color: '#2563EB', fill: '#DBEAFE' },
              { w: 6, h: 2, x: 600, color: '#0D9488', fill: '#CCFBF1' },
              { w: 5, h: 3, x: 960, color: '#4F46E5', fill: '#E0E7FF' },
            ].map((item) => {
              const su = 40;
              const sw = item.w * su;
              const sh = item.h * su;
              const sy = 165 - sh / 2;
              return (
                <g key={`${item.w}x${item.h}`}>
                  <rect
                    x={item.x - sw / 2}
                    y={sy}
                    width={sw}
                    height={sh}
                    rx={4}
                    fill={item.fill}
                    stroke={item.color}
                    strokeWidth="4"
                  />
                  <text
                    x={item.x}
                    y={sy - 14}
                    textAnchor="middle"
                    fill={COLORS.text}
                    fontSize="20"
                    fontWeight="800"
                  >
                    {item.h} × {item.w}
                  </text>
                  <text
                    x={item.x}
                    y={sy + sh + 30}
                    textAnchor="middle"
                    fill={COLORS.muted}
                    fontSize="19"
                    fontWeight="700"
                  >
                    Ç = 2 × ({item.h} + {item.w}) = 16
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        <div className="flex gap-4">
          <FormulaBadge tone="slate" className="text-[20px]">
            <span>1 × 7</span>
          </FormulaBadge>
          <FormulaBadge tone="teal" className="text-[20px]">
            <span>2 × 6</span>
          </FormulaBadge>
          <FormulaBadge tone="blue" className="text-[20px]">
            <span>3 × 5</span>
          </FormulaBadge>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 05 – Kare Neden Özeldir? (1×5, 2×4 ve tek 3×3 kare) */
export function Scene05SquareSpecialRectangle(props: PreviewSceneProps) {
  const morph = cueProgress(props, 'özel bir dikdörtgendir', 0.25, 0.55, 1.0);
  const showMeasure = hasReachedCue(props, '3 santimetredir', 0.62);
  const showCompare = hasReachedCue(props, 'yalnızca bir kare', 0.80);

  useSceneSfx(showMeasure, props.isPlaying, 'pop', 0.14);

  const u = 48;
  const e = easeInOutCubic(morph);
  const w = lerp(5, 3, e) * u;
  const h = lerp(1, 3, e) * u;

  return (
    <RectStage
      ariaLabel="Çevresi 12 cm olan kare ve dikdörtgenlerin karşılaştırılması"
      title="Kare Neden Özeldir?"
      tag="Ç = 12 cm"
      caption="12 ÷ 4 = 3 cm"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
        <div className="col-span-7 flex flex-col items-center">
          <svg viewBox="0 0 640 340" className="w-full h-[340px]" aria-hidden="true">
            <rect
              x={r2(320 - w / 2)}
              y={r2(170 - h / 2)}
              width={r2(w)}
              height={r2(h)}
              rx={6}
              fill={morph > 0.6 ? '#CCFBF1' : '#DBEAFE'}
              stroke={morph > 0.6 ? COLORS.teal : COLORS.blue}
              strokeWidth="5"
            />
            {showMeasure && (
              <>
                <text x="320" y={r2(170 - h / 2 - 16)} textAnchor="middle" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                  3 cm
                </text>
                <text x="320" y={r2(170 + h / 2 + 30)} textAnchor="middle" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                  3 cm
                </text>
                <text x={r2(320 - w / 2 - 18)} y="178" textAnchor="end" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                  3 cm
                </text>
                <text x={r2(320 + w / 2 + 18)} y="178" textAnchor="start" fill={COLORS.tealText} fontSize="22" fontWeight="900">
                  3 cm
                </text>
              </>
            )}
            <text x="320" y="178" textAnchor="middle" fill={COLORS.text} fontSize="22" fontWeight="800">
              {morph > 0.7 ? 'KARE (3 × 3)' : 'Dikdörtgen'}
            </text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-bold text-slate-600">Çevresi 12 cm olan kare:</div>
            <div className="text-[28px] font-black text-teal-800 mt-1">12 ÷ 4 = 3 cm</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">4 kenarı da birbirine eşittir.</div>
          </div>

          <CueReveal visible={showCompare}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-5 shadow-sm space-y-2">
              <div className="text-[19px] font-extrabold text-teal-950">Dikdörtgen seçenekleri: 1 × 5, 2 × 4</div>
              <div className="text-[20px] font-black text-teal-900">Kare seçeneği: Yalnızca 3 × 3 (Tek!)</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}

/** SAHNE 06 – En Küçük Kenar Kaçtır? (Ç=20 cm, kare olmayan → 1×9) */
export function Scene06MinimumSideExample(props: PreviewSceneProps) {
  const halfCue = hasReachedCue(props, 'ikiye bölelim', 0.42);
  const sumCue = hasReachedCue(props, 'toplamı 10 santimetredir', 0.54);
  const elimSquare = hasReachedCue(props, 'beşe beş seçemeyiz', 0.68);
  const answerCue = hasReachedCue(props, 'bir ve dokuz', 0.82);

  const remainSec = cueRemainingSec(props, 'ikiye bölelim', 0.42);
  const showTimer = !halfCue && remainSec > 0.05 && remainSec <= 3.3;

  useSceneSfx(answerCue, props.isPlaying, 'correct', 0.16);
  useSceneSfx(elimSquare, props.isPlaying, 'wrong', 0.14);

  const u = 42;
  const curW = answerCue ? 9 * u : elimSquare ? 5 * u : 6 * u;
  const curH = answerCue ? 1 * u : elimSquare ? 5 * u : 4 * u;

  return (
    <RectStage
      ariaLabel="Çevresi 20 cm olan kare olmayan dikdörtgende en küçük kenarın bulunması"
      title="En Küçük Kenar Kaçtır?"
      tag="Soru"
      caption="20 ÷ 2 = 10 → 1 + 9"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 flex flex-col items-center justify-center">
          <svg viewBox="0 0 640 310" className="w-full h-[290px]" aria-hidden="true">
            <rect
              x={r2(320 - curW / 2)}
              y={r2(145 - curH / 2)}
              width={r2(curW)}
              height={r2(curH)}
              rx={5}
              fill={answerCue ? '#D1FAE5' : elimSquare ? '#FFE4E6' : '#DBEAFE'}
              stroke={answerCue ? COLORS.green : elimSquare ? COLORS.red : COLORS.blue}
              strokeWidth="5"
              style={{ transition: 'all 450ms ease' }}
            />
            {elimSquare && !answerCue && (
              <g textAnchor="middle" fill={COLORS.redText} fontWeight="900">
                <text x="320" y="140" fontSize="32">
                  5 × 5
                </text>
                <text x="320" y="174" fontSize="24">
                  (Kare!) ✕
                </text>
              </g>
            )}
            {answerCue && (
              <>
                <text x="320" y={r2(145 - curH / 2 - 18)} textAnchor="middle" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  9 cm
                </text>
                <text x={r2(320 - curW / 2 - 18)} y="152" textAnchor="end" fill={COLORS.greenText} fontSize="24" fontWeight="900">
                  1 cm
                </text>
              </>
            )}
            {!elimSquare && (
              <text x="320" y="152" textAnchor="middle" fill={COLORS.text} fontSize="24" fontWeight="800">
                Ç = 20 cm
              </text>
            )}
          </svg>

          <div className="h-[52px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="Kısa kenar en az kaç cm?"
                secondsLeft={Math.ceil(remainSec)}
                progress={1 - remainSec / 3.0}
              />
            )}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-[19px] font-bold text-slate-800">
            Çevre = 20 cm, kare olmayacak. Kısa kenar en az kaç cm?
          </div>
          <CueReveal visible={sumCue}>
            <FormulaBadge tone="blue" className="w-full text-[22px]">
              <span>20 ÷ 2 = 10 cm (Kısa + Uzun)</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={elimSquare}>
            <FormulaBadge tone="red" className="w-full text-[21px]">
              <span>5 + 5 olamaz (Kare!)</span>
            </FormulaBadge>
          </CueReveal>
          <CueReveal visible={answerCue}>
            <FormulaBadge tone="green" className="w-full text-[24px]">
              <span>1 + 9 → En az 1 cm ✓</span>
            </FormulaBadge>
          </CueReveal>
        </div>
      </div>
    </RectStage>
  );
}
