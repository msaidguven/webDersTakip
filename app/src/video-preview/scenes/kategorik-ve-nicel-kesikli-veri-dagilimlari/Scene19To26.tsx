'use client';

import React from 'react';
import {
  cueProgress,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, MAT_COLORS, MatematikStage, useMatSfx } from './shared';

// =====================================================================
// SAHNE 19 – Aritmetik ortalama
// =====================================================================
export function Scene19ArithmeticMean(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const sumReady = hasReachedCue(props, 'toplamı otuz altıdır', 0.34);
  const countReady = hasReachedCue(props, 'dört veri bulunduğuna göre', 0.52);
  const divP = easeOutCubic(cueProgress(props, 'otuz altıyı dörde böleriz', 0.60, 0.82, 1.3));
  const done = hasReachedCue(props, 'Sonuç dokuzdur', 0.84);

  useMatSfx(sumReady, isPlaying, 'tick', 0.14);
  useMatSfx(done, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Aritmetik Ortalama" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">6 + 8 + 10 + 12 = 36 · 36 ÷ 4 = 9</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const values = [6, 8, 10, 12];

  return (
    <MatematikStage
      ariaLabel="Aritmetik Ortalama"
      title="Aritmetik Ortalama"
      rightTag="Eşit Paylaştırma"
      caption="Aritmetik Ortalama = Toplam ÷ Veri Sayısı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        {/* Sol: Eşitlenen Sütunlar */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">
            {divP > 0.4 ? '4 Eşit Parçaya Dengeleniyor (Her Biri 9)' : 'Veri Değerleri: 6, 8, 10, 12'}
          </div>
          <svg viewBox="0 0 580 260" className="w-full h-[260px] my-auto">
            <line x1="40" y1="220" x2="540" y2="220" stroke="#94A3B8" strokeWidth="3" />
            {/* Ortalama 9 referans çizgisi */}
            {divP > 0.1 && (
              <line
                x1="40"
                y1={220 - 9 * 14}
                x2="540"
                y2={220 - 9 * 14}
                stroke="#0D9488"
                strokeWidth="2.5"
                strokeDasharray="8 6"
              />
            )}
            {values.map((v, i) => {
              const cur = lerp(v, 9, divP);
              const h = cur * 14;
              const x = 100 + i * 115;
              return (
                <g key={v}>
                  <rect
                    x={x - 32}
                    y={(220 - h).toFixed(1)}
                    width="64"
                    height={h.toFixed(1)}
                    rx="10"
                    fill={divP > 0.7 ? '#0D9488' : '#2563EB'}
                  />
                  <text
                    x={x}
                    y={(208 - h).toFixed(1)}
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="22"
                    fontWeight="900"
                  >
                    {Math.round(cur)}
                  </text>
                  <text x={x} y="246" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">
                    {i + 1}. veri
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Sağ: Adım Adım Hesap */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-blue-700">1. Adım: Topla</div>
            <div className="text-[26px] font-black text-slate-900 mt-1">
              6 + 8 + 10 + 12 = {sumReady ? '36' : '?'}
            </div>
          </div>

          <CueReveal visible={countReady}>
            <div className="rounded-2xl bg-white/95 border-2 border-indigo-200 p-5 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-indigo-700">2. Adım: Veri Sayısına Böl</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">36 ÷ 4</div>
            </div>
          </CueReveal>

          <CueReveal visible={done}>
            <div className="rounded-2xl bg-teal-600 text-white p-5 shadow-md text-center">
              <div className="text-[15px] font-bold uppercase opacity-90">Aritmetik Ortalama</div>
              <div className="text-[38px] font-black">9</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 20 – Ortalama veri grubunda bulunmayabilir
// =====================================================================
export function Scene20MeanNotInData(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const show255 = hasReachedCue(props, 'toplamı iki yüz elli beş', 0.30);
  const show15 = hasReachedCue(props, 'on beş verinin', 0.48);
  const show17 = hasReachedCue(props, 'on beşe böldüğümüzde on yedi', 0.68);
  const showNote = hasReachedCue(props, 'aritmetik ortalamasıdır', 0.85);

  useMatSfx(show17, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Ortalama Veri Grubunda Olmayabilir" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">255 ÷ 15 = 17</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Ortalama Her Zaman Bir Veri Değildir"
      title="Ortalama Her Zaman Bir Veri Değildir"
      rightTag="Temsil Ölçüsü"
      caption="255 ÷ 15 = 17"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">Hesaplama Adımı</div>
          <div className="space-y-4 my-auto">
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">15 Verinin Toplamı</span>
              <span className="text-[28px] font-black text-blue-800">{show255 ? '255' : '...'}</span>
            </div>
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-4 flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">Veri Sayısı</span>
              <span className="text-[28px] font-black text-indigo-800">{show15 ? '15' : '...'}</span>
            </div>
            <div
              className="rounded-xl border-2 p-5 text-center transition-all duration-400"
              style={{
                borderColor: show17 ? '#0D9488' : '#CBD5E1',
                backgroundColor: show17 ? '#CCFBF1' : '#F8FAFC',
              }}
            >
              <span className="text-[32px] font-black text-teal-900">
                {show17 ? '255 ÷ 15 = 17' : '255 ÷ 15 = ?'}
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">Sayı Doğrusu Üzerinde Ortalama</div>
          <svg viewBox="0 0 500 220" className="w-full h-[220px] my-auto">
            <line x1="30" y1="150" x2="470" y2="150" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            {[10, 12, 14, 16, 18, 20, 22].map((n) => {
              const x = 50 + (n - 10) * 33;
              const isDataPoint = n === 12 || n === 14 || n === 16 || n === 18 || n === 20 || n === 22;
              return (
                <g key={n}>
                  <line x1={x} y1="142" x2={x} y2="158" stroke="#64748B" strokeWidth="2.5" />
                  <text x={x} y="182" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">
                    {n}
                  </text>
                  {isDataPoint && <circle cx={x} cy="120" r="9" fill="#2563EB" />}
                </g>
              );
            })}
            {show17 && (
              <g>
                <line x1={50 + 7 * 33} y1="45" x2={50 + 7 * 33} y2="150" stroke="#0D9488" strokeWidth="4" strokeDasharray="6 4" />
                <rect x={50 + 7 * 33 - 68} y="18" width="136" height="36" rx="10" fill="#0D9488" />
                <text x={50 + 7 * 33} y="42" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
                  Ortalama: 17
                </text>
              </g>
            )}
          </svg>
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 font-bold text-[15px] text-center">
            {showNote ? '17 grupta yer almasa da aritmetik ortalamadır ✓' : 'Ortalama bir denge noktasıdır'}
          </div>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 21 – Ortanca (medyan)
// =====================================================================
export function Scene21Median(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const sorted = hasReachedCue(props, 'küçükten büyüğe sıralarız', 0.16);
  const countSeven = hasReachedCue(props, 'yedi sayıdan oluşan', 0.44);
  const pickFourth = hasReachedCue(props, 'dördüncü sayıdır', 0.64);
  const show14 = hasReachedCue(props, 'ortancası on dörttür', 0.82);

  useMatSfx(show14, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Ortanca Değer" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">10, 12, 12, [14], 15, 20, 52</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const nums = [10, 12, 12, 14, 15, 20, 52];

  return (
    <MatematikStage
      ariaLabel="Ortanca Değer"
      title="Ortanca Değer"
      rightTag="7 Verilik Sıralı Dizi"
      caption="Ortanca = Sıralı Dizinin Ortası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-6">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-8 shadow-sm">
          <div className="text-[20px] font-black text-slate-700 mb-6 text-center">
            {sorted ? 'Küçükten Büyüğe Sıralı Veri Grubu (7 Veri)' : 'Veri Grubu'}
          </div>
          <svg viewBox="0 0 1060 220" className="w-full h-[220px]">
            {nums.map((n, idx) => {
              const x = 110 + idx * 140;
              const isCenter = idx === 3;
              const eliminated = pickFourth && !isCenter;
              return (
                <g key={`${n}-${idx}`}>
                  {/* Eşleşme yayları */}
                  {pickFourth && idx < 3 && (
                    <path
                      d={`M ${x} 165 Q 530 ${205 - idx * 12} ${110 + (6 - idx) * 140} 165`}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                  )}
                  <rect
                    x={x - 46}
                    y={isCenter && show14 ? 26 : 44}
                    width="92"
                    height={isCenter && show14 ? 104 : 84}
                    rx="18"
                    fill={isCenter && pickFourth ? '#CCFBF1' : '#EFF6FF'}
                    stroke={isCenter && pickFourth ? '#0D9488' : eliminated ? '#CBD5E1' : '#2563EB'}
                    strokeWidth={isCenter && pickFourth ? 4 : 2.5}
                    opacity={eliminated ? 0.42 : 1}
                  />
                  <text
                    x={x}
                    y={isCenter && show14 ? 92 : 98}
                    textAnchor="middle"
                    fill={isCenter && pickFourth ? '#0F766E' : '#0F172A'}
                    fontSize={isCenter && show14 ? 38 : 30}
                    fontWeight="900"
                    opacity={eliminated ? 0.45 : 1}
                  >
                    {n}
                  </text>
                  {countSeven && (
                    <text x={x} y="152" textAnchor="middle" fill="#64748B" fontSize="14" fontWeight="800">
                      {idx + 1}.
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <CueReveal visible={show14}>
          <div className="mx-auto px-8 py-3.5 rounded-2xl bg-teal-600 text-white font-black text-[24px] shadow-md">
            4. Sayı = 14 → Ortanca (Medyan) = 14
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 22 – Çift sayıda veride ortanca
// =====================================================================
export function Scene22EvenMedian(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showMiddle = hasReachedCue(props, 'altı ve sekizdir', 0.34);
  const showSum = hasReachedCue(props, 'on dört eder', 0.62);
  const showDiv = hasReachedCue(props, 'yedi buluruz', 0.80);

  useMatSfx(showDiv, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Çift Sayıda Veride Ortanca" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">(6 + 8) ÷ 2 = 7</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="İki Ortadaki Sayının Ortalaması"
      title="İki Ortadaki Sayının Ortalaması"
      rightTag="Çift Sayıda Veri (4)"
      caption="(6 + 8) ÷ 2 = 7"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-5">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 shadow-sm flex items-center justify-center gap-6">
          {[4, 6, 8, 10].map((n, i) => {
            const isMid = i === 1 || i === 2;
            return (
              <div
                key={n}
                className="w-24 h-24 rounded-2xl border-2 flex items-center justify-center font-black text-[34px] transition-all duration-400"
                style={{
                  borderColor: isMid && showMiddle ? '#2563EB' : '#CBD5E1',
                  backgroundColor: isMid && showMiddle ? '#DBEAFE' : '#F8FAFC',
                  color: isMid && showMiddle ? '#1E40AF' : '#475569',
                  opacity: showMiddle && !isMid ? 0.4 : 1,
                }}
              >
                {n}
              </div>
            );
          })}
        </div>

        <svg viewBox="0 0 1168 220" className="w-full flex-1 min-h-0">
          <rect x="164" y="10" width="840" height="200" rx="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <text x="584" y="56" textAnchor="middle" fill="#475569" fontSize="20" fontWeight="800">
            Ortadaki iki sayının aritmetik ortalaması alınır:
          </text>

          <text x="350" y="130" textAnchor="middle" fill="#1E40AF" fontSize="38" fontWeight="900">
            6 + 8 = {showSum ? '14' : '?'}
          </text>

          <line x1="530" y1="118" x2="620" y2="118" stroke="#0D9488" strokeWidth="4" />
          <polygon points="616,110 634,118 616,126" fill="#0D9488" />

          <text x="810" y="130" textAnchor="middle" fill="#0F766E" fontSize="38" fontWeight="900">
            14 ÷ 2 = {showDiv ? '7' : '?'}
          </text>

          {showDiv && (
            <text x="584" y="185" textAnchor="middle" fill="#0F766E" fontSize="22" fontWeight="900">
              Ortanca = 7 ✓
            </text>
          )}
        </svg>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 23 – Açıklık
// =====================================================================
export function Scene23Range(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showMin = hasReachedCue(props, 'en küçük sayı on', 0.42);
  const showMax = hasReachedCue(props, 'en büyük sayı elli ikidir', 0.58);
  const spanP = easeOutCubic(cueProgress(props, 'kırk iki buluruz', 0.68, 0.90, 1.2));

  useMatSfx(spanP > 0.85, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Açıklık Nedir?" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-4xl font-black text-slate-900">52 − 10 = 42</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const pts = [10, 12, 14, 15, 20, 52];
  const mapX = (v: number) => 100 + ((v - 10) / 42) * 900;

  return (
    <MatematikStage
      ariaLabel="Açıklık Nedir?"
      title="Açıklık Nedir?"
      rightTag="Yayılım Ölçüsü"
      caption="Açıklık = En Büyük − En Küçük"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 shadow-sm flex-1 min-h-0 flex items-center">
          <svg viewBox="0 0 1100 280" className="w-full h-full">
            <line x1="60" y1="190" x2="1040" y2="190" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />

            {/* Ölçüm çizgisi 10 -> 52 */}
            {showMax && (
              <g>
                <line
                  x1={mapX(10)}
                  y1="86"
                  x2={lerp(mapX(10), mapX(52), Math.max(0.15, spanP)).toFixed(1)}
                  y2="86"
                  stroke="#D97706"
                  strokeWidth="5"
                />
                <line x1={mapX(10)} y1="74" x2={mapX(10)} y2="180" stroke="#D97706" strokeWidth="2.5" strokeDasharray="5 4" />
                <line x1={mapX(52)} y1="74" x2={mapX(52)} y2="180" stroke="#D97706" strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x="440" y="34" width="220" height="40" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
                <text x="550" y="61" textAnchor="middle" fill="#B45309" fontSize="22" fontWeight="900">
                  {spanP > 0.6 ? '52 − 10 = 42' : 'Fark Ölçülüyor...'}
                </text>
              </g>
            )}

            {pts.map((v) => {
              const cx = mapX(v);
              const isMin = v === 10 && showMin;
              const isMax = v === 52 && showMax;
              return (
                <g key={v}>
                  <circle
                    cx={cx.toFixed(1)}
                    cy="190"
                    r={isMin || isMax ? 14 : 9}
                    fill={isMin ? '#2563EB' : isMax ? '#E11D48' : '#64748B'}
                  />
                  <text
                    x={cx.toFixed(1)}
                    y="232"
                    textAnchor="middle"
                    fill={isMin ? '#1E40AF' : isMax ? '#BE123C' : '#334155'}
                    fontSize={isMin || isMax ? 24 : 18}
                    fontWeight="900"
                  >
                    {v}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-6 py-3.5 text-center font-black text-[22px] text-amber-950">
          En Büyük (52) − En Küçük (10) = 42
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 24 – Tepe değer
// =====================================================================
export function Scene24Mode(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const show12 = hasReachedCue(props, 'tepe değer on ikidir', 0.45);
  const showNone = hasReachedCue(props, 'bütün değerlerin tekrar sayısı aynıysa', 0.66);
  const showMulti = hasReachedCue(props, 'birden fazla tepe değer', 0.84);

  useMatSfx(show12, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Tepe Değer" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Tepe Değer = En Yüksek Frekans (12)</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  const bars = [
    { val: '10', count: 1, x: 100 },
    { val: '12', count: 2, x: 215, isMode: true },
    { val: '14', count: 1, x: 330 },
    { val: '15', count: 1, x: 445 },
    { val: '20', count: 1, x: 560 },
    { val: '52', count: 1, x: 675 },
  ];

  return (
    <MatematikStage
      ariaLabel="En Çok Tekrarlanan Değer"
      title="En Çok Tekrarlanan Değer"
      rightTag="Tepe Değer (Mod)"
      caption="Tepe Değer = En Yüksek Frekans"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-7 items-stretch">
        {/* Sol: Nokta Yığını */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">Veri Frekansları: 10, 12, 12, 14, 15, 20, 52</div>
          <svg viewBox="0 0 760 240" className="w-full h-[240px] my-auto">
            <line x1="40" y1="195" x2="720" y2="195" stroke="#94A3B8" strokeWidth="3" />
            {bars.map((b) => (
              <g key={b.val}>
                {Array.from({ length: b.count }).map((_, k) => (
                  <circle
                    key={k}
                    cx={b.x}
                    cy={158 - k * 54}
                    r="21"
                    fill={b.isMode && show12 ? '#0D9488' : '#2563EB'}
                  />
                ))}
                <text x={b.x} y="226" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
                  {b.val}
                </text>
              </g>
            ))}
            {show12 && (
              <text x="215" y="64" textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="900">
                2 kez (Tepe Değer)
              </text>
            )}
          </svg>
        </div>

        {/* Sağ: Özel Durumlar */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-5">
            <div className="text-[14px] font-extrabold uppercase text-teal-700">Örneğimiz</div>
            <div className="text-[24px] font-black text-teal-950">Tepe Değer = 12</div>
          </div>

          <CueReveal visible={showNone}>
            <div className="rounded-2xl bg-white border border-slate-300 p-5">
              <div className="text-[14px] font-extrabold uppercase text-slate-600">Eşit Frekans (4, 6, 8, 10)</div>
              <div className="text-[20px] font-black text-slate-900">Tepe değer bulunmaz</div>
            </div>
          </CueReveal>

          <CueReveal visible={showMulti}>
            <div className="rounded-2xl bg-white border border-indigo-300 p-5">
              <div className="text-[14px] font-extrabold uppercase text-indigo-700">Eşit En Yüksek (3, 3, 7, 7, 9)</div>
              <div className="text-[20px] font-black text-slate-900">Birden fazla tepe değer: 3 ve 7</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 25 – Hangi temsil ölçüsünü seçmeliyiz?
// =====================================================================
export function Scene25MeasureSelection(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const showMean = hasReachedCue(props, 'aritmetik ortalama', 0.28);
  const showMedian = hasReachedCue(props, 'uç değerler varsa ortanca', 0.54);
  const showMode = hasReachedCue(props, 'tepe değere bakarız', 0.78);

  useMatSfx(showMode, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Doğru Ölçüyü Seç" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-blue-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Dağılımı İncele, Ölçüyü Seç</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  return (
    <MatematikStage
      ariaLabel="Doğru Ölçüyü Seç"
      title="Doğru Ölçüyü Seç"
      rightTag="Karar Rehberi"
      caption="Dağılımı İncele, Ölçüyü Seç"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 gap-6 items-stretch">
        {/* 1. Dengeli Dağılım -> Ortalama */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-6 flex flex-col justify-between shadow-sm"
          style={{ borderColor: showMean ? MAT_COLORS.blue : MAT_COLORS.border }}
        >
          <div className="text-[20px] font-black text-slate-900">1. Dengeli Dağılım</div>
          <svg viewBox="0 0 320 170" className="w-full h-[170px] my-auto">
            {[40, 70, 95, 70, 40].map((h, i) => (
              <rect key={i} x={35 + i * 54} y={145 - h} width="38" height={h} rx="8" fill="#2563EB" />
            ))}
            <line x1="160" y1="20" x2="160" y2="155" stroke="#0F172A" strokeWidth="3" strokeDasharray="5 4" />
          </svg>
          <div className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-black text-[18px] text-center">
            Aritmetik Ortalama
          </div>
        </div>

        {/* 2. Uç Değerli -> Ortanca */}
        <CueReveal visible={showMedian} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-teal-500 p-6 flex flex-col justify-between shadow-sm">
            <div className="text-[20px] font-black text-slate-900">2. Uç Değer Varsa</div>
            <svg viewBox="0 0 320 170" className="w-full h-[170px] my-auto">
              {[75, 82, 78, 80, 20].map((h, i) => (
                <rect key={i} x={35 + i * 54} y={145 - h} width="38" height={h} rx="8" fill={i === 4 ? '#E11D48' : '#0D9488'} />
              ))}
              <line x1="115" y1="20" x2="115" y2="155" stroke="#0F766E" strokeWidth="3" strokeDasharray="5 4" />
            </svg>
            <div className="px-4 py-2.5 rounded-xl bg-teal-600 text-white font-black text-[18px] text-center">
              Ortanca (Medyan)
            </div>
          </div>
        </CueReveal>

        {/* 3. En Sık Tekrarlı -> Tepe Değer */}
        <CueReveal visible={showMode} className="min-h-0 flex">
          <div className="w-full rounded-2xl bg-white/95 border-2 border-amber-500 p-6 flex flex-col justify-between shadow-sm">
            <div className="text-[20px] font-black text-slate-900">3. En Çok Tercih Edilen</div>
            <svg viewBox="0 0 320 170" className="w-full h-[170px] my-auto">
              {[35, 115, 45, 30, 40].map((h, i) => (
                <rect key={i} x={35 + i * 54} y={145 - h} width="38" height={h} rx="8" fill={i === 1 ? '#D97706' : '#94A3B8'} />
              ))}
            </svg>
            <div className="px-4 py-2.5 rounded-xl bg-amber-600 text-white font-black text-[18px] text-center">
              Tepe Değer (Mod)
            </div>
          </div>
        </CueReveal>
      </div>
    </MatematikStage>
  );
}

// =====================================================================
// SAHNE 26 – Ortalama ve ortanca karşılaştırması (Uç Değer)
// =====================================================================
export function Scene26OutlierEffect(props: PreviewSceneProps) {
  const { thumbnail, isPlaying } = props;
  const addOutlier = hasReachedCue(props, 'bir öğrencinin ise on aldığını', 0.28);
  const pullP = easeOutCubic(cueProgress(props, 'aritmetik ortalamasını aşağı çeker', 0.42, 0.65, 1.3));
  const showMedianSafe = hasReachedCue(props, 'ortanca daha güvenilir olabilir', 0.68);

  useMatSfx(addOutlier, isPlaying, 'wrong', 0.14);
  useMatSfx(showMedianSafe, isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MatematikStage ariaLabel="Uç Değerlerin Etkisi" thumbnail>
        <div className="w-full h-full flex items-center justify-center px-16">
          <div className="bg-white rounded-2xl border-2 border-rose-500 p-8 shadow-md text-center">
            <div className="text-3xl font-black text-slate-900">Uç Değer → Ortalama Daha Çok Etkilenir</div>
          </div>
        </div>
      </MatematikStage>
    );
  }

  // 9 öğrenci 80 civarı, 1 öğrenci 10
  const mapX = (score: number) => 90 + (score / 100) * 960;
  const meanScore = lerp(80, 73, pullP);

  return (
    <MatematikStage
      ariaLabel="Uç Değerlerin Etkisi"
      title="Uç Değerlerin Etkisi"
      rightTag="Sınıf Not Örneği"
      caption="Uç Değer → Ortalama Daha Çok Etkilenir"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-6 shadow-sm flex-1 min-h-0 flex items-center">
          <svg viewBox="0 0 1120 280" className="w-full h-full">
            <line x1="60" y1="210" x2="1060" y2="210" stroke="#94A3B8" strokeWidth="4" />
            {[10, 20, 40, 60, 73, 80, 100].map((tick) => (
              <g key={tick}>
                <line x1={mapX(tick)} y1="202" x2={mapX(tick)} y2="218" stroke="#64748B" strokeWidth="2" />
                <text x={mapX(tick)} y="242" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">
                  {tick}
                </text>
              </g>
            ))}

            {/* 9 öğrenci 80 civarı */}
            {[76, 78, 79, 80, 80, 81, 82, 82, 82].map((sc, idx) => (
              <circle key={idx} cx={mapX(sc)} cy={175 - (idx % 3) * 26} r="10" fill="#2563EB" />
            ))}

            {/* Uç Değer: 10 */}
            {addOutlier && (
              <g>
                <circle cx={mapX(10)} cy="175" r="14" fill="#E11D48" />
                <text x={mapX(10)} y="146" textAnchor="middle" fill="#BE123C" fontSize="18" fontWeight="900">
                  10 (Uç Değer)
                </text>
              </g>
            )}

            {/* Ortalama Çizgisi (80 -> 73) */}
            <line
              x1={mapX(meanScore).toFixed(1)}
              y1="52"
              x2={mapX(meanScore).toFixed(1)}
              y2="210"
              stroke="#E11D48"
              strokeWidth="4"
            />
            <rect x={mapX(meanScore) - 78} y="16" width="156" height="36" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            <text x={mapX(meanScore)} y="40" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">
              Ortalama: {Math.round(meanScore)}
            </text>

            {/* Ortanca Çizgisi (80'de sabit) */}
            <line x1={mapX(80)} y1="88" x2={mapX(80)} y2="210" stroke="#0D9488" strokeWidth="4" strokeDasharray="6 4" />
            <rect x={mapX(80) + 12} y="66" width="142" height="34" rx="10" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
            <text x={mapX(80) + 83} y="89" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="900">
              Ortanca: 80
            </text>
          </svg>
        </div>

        <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 px-6 py-3.5 text-center font-black text-[20px] text-teal-950">
          {showMedianSafe
            ? 'Ortanca uç değerlerden ortalama kadar etkilenmez ✓'
            : '10 puanı aritmetik ortalamayı aşağı çekiyor'}
        </div>
      </div>
    </MatematikStage>
  );
}
