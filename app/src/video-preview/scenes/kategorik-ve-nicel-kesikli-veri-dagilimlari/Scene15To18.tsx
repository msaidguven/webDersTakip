'use client';

import React from 'react';
import {
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  MatematikStage,
  ThinkTimerBar,
  useMatSfx,
} from './shared';

// =====================================================================
// SAHNE 15 – Kök-yaprak gösteriminin mantığı
// =====================================================================
export function Scene15StemLeafIntro(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const splitP = easeOutCubic(cueProgress(props, 'sayıları basamaklarına ayırırız', 0.25, 0.55, 1.4));
  const showStem = hasReachedCue(props, 'onlar basamağı kök', 0.52);
  const showLeaf = hasReachedCue(props, 'birler basamağı ise yaprak', 0.72);

  useMatSfx(showStem, isPlaying, 'tick', 0.15);
  useMatSfx(showLeaf, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kök-Yaprak Gösterimi" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">24 → 2 | 4</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const digit2X = lerp(586, 490, splitP);
  const digit4X = lerp(694, 790, splitP);

  return (
    <MatematikStage
      ariaLabel="Sayıları Kök ve Yapraklarına Ayır"
      title="Sayıları Kök ve Yapraklarına Ayır"
      rightTag="Basamak Değeri"
      caption="24 → 2 | 4"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex items-center justify-center">
        <svg viewBox="0 0 1168 410" className="w-full h-full max-h-[410px]">
          <rect x="134" y="20" width="900" height="370" rx="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />

          {/* Başlıklar */}
          <text
            x="490"
            y="84"
            textAnchor="middle"
            fill="#1D4ED8"
            fontSize="26"
            fontWeight="900"
            opacity={showStem ? 1 : 0.25}
          >
            KÖK (Onlar)
          </text>
          <text
            x="790"
            y="84"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="26"
            fontWeight="900"
            opacity={showLeaf ? 1 : 0.25}
          >
            YAPRAK (Birler)
          </text>

          {/* Düşey Ayırıcı Çizgi */}
          <line
            x1="640"
            y1="55"
            x2="640"
            y2={lerp(55, 345, Math.max(0.25, splitP)).toFixed(1)}
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* 2 Rakamı (Kök) */}
          <g transform={`translate(${digit2X.toFixed(1)}, 210)`}>
            <rect x="-52" y="-62" width="104" height="124" rx="20" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3.5" />
            <text x="0" y="24" textAnchor="middle" fill="#1E3A8A" fontSize="68" fontWeight="900">
              2
            </text>
          </g>

          {/* 4 Rakamı (Yaprak) */}
          <g transform={`translate(${digit4X.toFixed(1)}, 210)`}>
            <rect x="-52" y="-62" width="104" height="124" rx="20" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="24" textAnchor="middle" fill="#0F766E" fontSize="68" fontWeight="900">
              4
            </text>
          </g>

          {/* Alt açıklama */}
          <text x="584" y="362" textAnchor="middle" fill="#475569" fontSize="20" fontWeight="800">
            {showLeaf
              ? '24 sayısı değerini kaybetmeden 2 | 4 biçiminde düzenlendi'
              : 'İki basamaklı sayı kök ve yaprağına ayrılıyor'}
          </text>
        </svg>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 16 – Kök-yaprak tablosunun oluşturulması
// =====================================================================
export function Scene16StemLeafConstruction(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const sortP = hasReachedCue(props, 'küçükten büyüğe sıralayalım', 0.14);
  const put8 = hasReachedCue(props, 'kökü sıfır, yaprağı sekiz', 0.28);
  const put12 = hasReachedCue(props, 'kök bir, yaprak ikidir', 0.44);
  const put15a = hasReachedCue(props, 'kök bir, yaprak beştir', 0.58);
  const put15b = hasReachedCue(props, 'beş yaprağını iki kez yazarız', 0.72);
  const put23 = hasReachedCue(props, 'kök iki, yaprak üçtür', 0.86);

  useMatSfx(put8, isPlaying, 'tick', 0.13);
  useMatSfx(put15b, isPlaying, 'tick', 0.14);
  useMatSfx(put23, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Kök-Yaprak Tablosu" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center font-mono text-3xl font-black text-slate-900">
            0 | 8 · 1 | 2 5 5 · 2 | 3
          </div>
        </div>
      </MatematikStage>
    );
  }

  const chips = [
    { val: '8', placed: put8 },
    { val: '12', placed: put12 },
    { val: '15', placed: put15a },
    { val: '15', placed: put15b },
    { val: '23', placed: put23 },
  ];

  return (
    <MatematikStage
      ariaLabel="Kök-Yaprak Tablosu Oluşturma"
      title="Kök-Yaprak Tablosu Oluşturma"
      rightTag="Veri Seti: 8, 12, 15, 15, 23"
      caption="Her Veri Korunur"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        {/* Üst: Sıralı Veri Şeridi */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <span className="text-[18px] font-black text-slate-700">
            {sortP ? 'Sıralı Veriler:' : 'Veri Grubu:'}
          </span>
          <div className="flex items-center gap-4">
            {chips.map((c, idx) => (
              <div
                key={idx}
                className="w-16 h-12 rounded-xl border-2 flex items-center justify-center font-black text-[22px] transition-all duration-300"
                style={{
                  borderColor: c.placed ? '#0D9488' : '#2563EB',
                  backgroundColor: c.placed ? '#CCFBF1' : '#EFF6FF',
                  color: c.placed ? '#0F766E' : '#1E40AF',
                  opacity: c.placed ? 0.5 : 1,
                }}
              >
                {c.val}
              </div>
            ))}
          </div>
          <span className="text-[15px] font-bold text-slate-500">Küçükten büyüğe</span>
        </div>

        {/* Alt: Kök-Yaprak Tablosu SVG */}
        <svg viewBox="0 0 1168 330" className="w-full flex-1 min-h-0">
          <rect x="184" y="6" width="800" height="316" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="184" y="6" width="800" height="58" rx="22" fill="#EFF6FF" />
          <text x="380" y="44" textAnchor="middle" fill="#1E40AF" fontSize="24" fontWeight="900">
            Kök
          </text>
          <text x="680" y="44" textAnchor="middle" fill="#0F766E" fontSize="24" fontWeight="900">
            Yaprak
          </text>
          <line x1="500" y1="14" x2="500" y2="310" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <line x1="204" y1="64" x2="964" y2="64" stroke="#CBD5E1" strokeWidth="2" />

          {/* Satır 0 */}
          <text x="380" y="122" textAnchor="middle" fill="#1E3A8A" fontSize="34" fontWeight="900">
            0
          </text>
          {put8 && (
            <g>
              <rect x="550" y="84" width="54" height="52" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
              <text x="577" y="120" textAnchor="middle" fill="#0F766E" fontSize="32" fontWeight="900">
                8
              </text>
            </g>
          )}

          {/* Satır 1 */}
          <text x="380" y="202" textAnchor="middle" fill="#1E3A8A" fontSize="34" fontWeight="900">
            1
          </text>
          {put12 && (
            <g>
              <rect x="550" y="164" width="54" height="52" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
              <text x="577" y="200" textAnchor="middle" fill="#0F766E" fontSize="32" fontWeight="900">
                2
              </text>
            </g>
          )}
          {put15a && (
            <g>
              <rect x="626" y="164" width="54" height="52" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
              <text x="653" y="200" textAnchor="middle" fill="#0F766E" fontSize="32" fontWeight="900">
                5
              </text>
            </g>
          )}
          {put15b && (
            <g>
              <rect x="702" y="164" width="54" height="52" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="729" y="200" textAnchor="middle" fill="#B45309" fontSize="32" fontWeight="900">
                5
              </text>
            </g>
          )}

          {/* Satır 2 */}
          <text x="380" y="282" textAnchor="middle" fill="#1E3A8A" fontSize="34" fontWeight="900">
            2
          </text>
          {put23 && (
            <g>
              <rect x="550" y="244" width="54" height="52" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
              <text x="577" y="280" textAnchor="middle" fill="#0F766E" fontSize="32" fontWeight="900">
                3
              </text>
            </g>
          )}
        </svg>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 17 – Tek basamaklı ve tekrarlanan veriler
// =====================================================================
export function Scene17StemLeafSpecialCases(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showZero = hasReachedCue(props, 'kök kısmına sıfır yazarız', 0.28);
  const showEight = hasReachedCue(props, 'sekiz sayısı sıfır kökünün yaprağı', 0.48);
  const showRepeat = hasReachedCue(props, 'tekrar sayısı kadar yazarız', 0.70);

  useMatSfx(showRepeat, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Sıfır Kökü ve Tekrarlanan Sayılar" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Tek Basamaklı Veri → 0 Kökü</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Sıfır Kökü ve Tekrarlanan Sayılar"
      title="Sıfır Kökü ve Tekrarlanan Sayılar"
      rightTag="İki Kritik Kural"
      caption="Tek Basamaklı Veri → 0 Kökü"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
        {/* Sol: Tek Basamaklı 8 */}
        <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[22px] font-black text-slate-900">1. Tek Basamaklı Sayı: 8</div>
          <svg viewBox="0 0 460 200" className="w-full h-[200px] my-auto">
            <rect x="40" y="30" width="90" height="90" rx="18" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />
            <text x="85" y="88" textAnchor="middle" fill="#1E40AF" fontSize="42" fontWeight="900">
              8
            </text>
            <line x1="150" y1="75" x2="210" y2="75" stroke="#2563EB" strokeWidth="4" />
            <polygon points="206,67 224,75 206,83" fill="#2563EB" />

            <rect x="240" y="25" width="180" height="100" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="330" y1="36" x2="330" y2="114" stroke="#334155" strokeWidth="4" />
            <text x="285" y="88" textAnchor="middle" fill="#1D4ED8" fontSize="38" fontWeight="900" opacity={showZero ? 1 : 0.25}>
              0
            </text>
            <text x="375" y="88" textAnchor="middle" fill="#0F766E" fontSize="38" fontWeight="900" opacity={showEight ? 1 : 0.25}>
              8
            </text>
            <text x="330" y="168" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              Onlar basamağı olmadığı için kök 0 olur
            </text>
          </svg>
        </div>

        {/* Sağ: Tekrarlanan 15, 15 */}
        <CueReveal visible={showRepeat} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-amber-400 p-6 flex flex-col justify-between shadow-sm">
            <div className="text-[22px] font-black text-slate-900">2. Tekrarlanan Sayılar: 15, 15</div>
            <svg viewBox="0 0 460 200" className="w-full h-[200px] my-auto">
              <rect x="25" y="30" width="76" height="80" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="63" y="82" textAnchor="middle" fill="#B45309" fontSize="34" fontWeight="900">
                15
              </text>
              <rect x="115" y="30" width="76" height="80" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <text x="153" y="82" textAnchor="middle" fill="#B45309" fontSize="34" fontWeight="900">
                15
              </text>

              <line x1="205" y1="70" x2="245" y2="70" stroke="#D97706" strokeWidth="4" />
              <polygon points="241,62 257,70 241,78" fill="#D97706" />

              <rect x="266" y="25" width="174" height="100" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
              <line x1="330" y1="36" x2="330" y2="114" stroke="#334155" strokeWidth="4" />
              <text x="298" y="86" textAnchor="middle" fill="#1D4ED8" fontSize="36" fontWeight="900">
                1
              </text>
              <text x="364" y="86" textAnchor="middle" fill="#B45309" fontSize="36" fontWeight="900">
                5
              </text>
              <text x="404" y="86" textAnchor="middle" fill="#B45309" fontSize="36" fontWeight="900">
                5
              </text>
              <text x="230" y="168" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
                Her tekrar için yaprak ayrı ayrı yazılır
              </text>
            </svg>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 18 – Kök-yaprak düşünme etkinliği
// =====================================================================
export function Scene18StemLeafPractice(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.73);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.73);

  useMatSfx(showAnswer, isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Sıra Sende: Kök-Yaprak" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-amber-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Kökleri Bul, Yaprakları Sırala</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Sıra Sende: Kök-Yaprak"
      title="Sıra Sende"
      rightTag="Düşünme Etkinliği"
      caption="Kökleri Bul, Yaprakları Sırala"
    >
      <div className="absolute top-[134px] bottom-[154px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200 px-6 py-3.5 flex items-center justify-between shadow-sm">
          <span className="text-[20px] font-black text-slate-900">
            Hangi sayılar aynı kökte bulunur?
          </span>
          <div className="flex items-center gap-3">
            {[8, 12, 15, 15, 23].map((n, i) => (
              <span
                key={i}
                className="px-4 py-1.5 rounded-xl bg-blue-50 border-2 border-blue-300 font-black text-[22px] text-blue-900"
              >
                {n}
              </span>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 1168 270" className="w-full flex-1 min-h-0">
          <rect x="224" y="6" width="720" height="254" rx="22" fill="#FFFFFF" stroke={showAnswer ? '#0D9488' : '#CBD5E1'} strokeWidth="3" />
          <line x1="480" y1="20" x2="480" y2="246" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <text x="360" y="48" textAnchor="middle" fill="#1E40AF" fontSize="22" fontWeight="900">
            Kök
          </text>
          <text x="690" y="48" textAnchor="middle" fill="#0F766E" fontSize="22" fontWeight="900">
            Yaprak
          </text>

          {[
            { stem: '0', leaves: '8', y: 105, highlight: false },
            { stem: '1', leaves: '2   5   5', y: 165, highlight: true },
            { stem: '2', leaves: '3', y: 225, highlight: false },
          ].map((row) => (
            <g key={row.stem}>
              <text x="360" y={row.y} textAnchor="middle" fill="#1E3A8A" fontSize="30" fontWeight="900">
                {row.stem}
              </text>
              {showAnswer ? (
                <g>
                  {row.highlight && (
                    <rect x="520" y={row.y - 34} width="240" height="44" rx="10" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
                  )}
                  <text
                    x="550"
                    y={row.y}
                    fill={row.highlight ? '#0F766E' : '#334155'}
                    fontSize="30"
                    fontWeight="900"
                  >
                    {row.leaves}
                  </text>
                </g>
              ) : (
                <text x="600" y={row.y} fill="#94A3B8" fontSize="26" fontWeight="800">
                  ?
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      {!showAnswer && remainingSec > 0 && (
        <ThinkTimerBar y={548} label="Düşün" remainingSec={remainingSec} totalSec={7} />
      )}
    </MatematikStage>
  );
}
