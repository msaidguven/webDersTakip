'use client';

import React from 'react';
import { ArrowRight, BarChart3, CheckCircle2, PieChart, TrendingUp } from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedBarChart,
  AnimatedLineChart,
  CueReveal,
  describePieWedge,
  MATH_COLORS,
  MathStage,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 13 — 400 SAYFA KAÇ DERECE? (interface-simulation) */
export function Scene13ReadingAngleExample(props: PreviewSceneProps) {
  const show400 = hasReachedCue(props, 'dört yüz sayfa', 0.16);
  const showThink =
    hasReachedCue(props, 'kaç derecelik', 0.28) &&
    !hasReachedCue(props, 'dört yüzü bin sayfaya böleriz', 0.5);
  const thinkRem = cueRemainingSec(props, 'dört yüzü bin sayfaya böleriz', 0.5);
  const thinkProg = clamp01(1 - thinkRem / 1.5);

  const showRawFrac = hasReachedCue(props, 'dört yüzü bin sayfaya böleriz', 0.5);
  const showSimp = hasReachedCue(props, 'beşte iki', 0.65);
  const showMul = hasReachedCue(props, '360 dereceyi çarptığımızda', 0.78);
  const showAns = hasReachedCue(props, '144 derece', 0.92);
  const wedgeT = easeOutCubic(cueProgress(props, '144 derece', 0.92, 0.99, 0.8));

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage
      ariaLabel="400 Sayfa Kaç Derece?"
      title="400 Sayfa Kaç Derece?"
      tag="Kesir Sadeleştirme"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-3">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <div className="col-span-5 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col items-center justify-center">
            <svg viewBox="0 0 320 300" className="w-full h-full max-h-[290px]">
              <circle cx="160" cy="150" r="115" fill="#F1F5F9" stroke="#94A3B8" strokeWidth={2.5} />
              <path
                d={describePieWedge(160, 150, 115, 0, showAns ? 144 * wedgeT : show400 ? 48 : 0)}
                fill={MATH_COLORS.emerald}
                stroke="#FFFFFF"
                strokeWidth={3}
              />
              <circle cx="160" cy="150" r="4" fill="#0F172A" />
              <text x="160" y="290" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
                Toplam: 1000 sayfa
              </text>
              {showAns && (
                <text x="216" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
                  144°
                </text>
              )}
            </svg>
          </div>

          <div className="col-span-7 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-white border-2 border-emerald-200 p-5 shadow-sm">
              <div className="text-[15px] font-extrabold text-emerald-700 uppercase">Kitap Okuma Verisi</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                5 Hafta Toplam: 1000 sayfa · 3. Hafta: 400 sayfa
              </div>
            </div>

            <CueReveal visible={showRawFrac}>
              <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 shadow-sm flex flex-wrap items-center gap-4 text-[28px] font-black text-slate-900">
                <div className="inline-flex flex-col items-center px-3 py-1 rounded-xl bg-slate-100 border border-slate-300">
                  <span className="border-b-2 border-slate-800 px-3 pb-0.5">400</span>
                  <span className="px-3 pt-0.5">1000</span>
                </div>

                <CueReveal visible={showSimp}>
                  <div className="inline-flex items-center gap-3">
                    <ArrowRight className="w-6 h-6 text-emerald-600" />
                    <div className="inline-flex flex-col items-center px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900">
                      <span className="border-b-2 border-emerald-800 px-3 pb-0.5">2</span>
                      <span className="px-3 pt-0.5">5</span>
                    </div>
                  </div>
                </CueReveal>

                <CueReveal visible={showMul}>
                  <span className="text-blue-700">× 360°</span>
                </CueReveal>

                <CueReveal visible={showAns}>
                  <span className="px-4 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-emerald-900">
                    = 144°
                  </span>
                </CueReveal>
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Sadeleştir ve açıyı bul" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 14 — AYNI VERİ, FARKLI GRAFİK (before-after) */
export function Scene14ChartTransformation(props: PreviewSceneProps) {
  const showSplit = hasReachedCue(props, 'farklı bir bilgiyi öne çıkarır', 0.2);
  const showSum = hasReachedCue(props, 'değerleri topladığımızda', 0.36);
  const showAngles = hasReachedCue(props, '360 dereceyle çarparak', 0.56);
  const pieT = easeOutCubic(cueProgress(props, '360 dereceyle çarparak', 0.56, 0.78, 1.0));
  const showReverse = hasReachedCue(props, 'gerçek miktarlara ulaşabiliriz', 0.78);

  return (
    <MathStage
      ariaLabel="Aynı Veri, Farklı Grafik"
      title="Aynı Veri, Farklı Grafik"
      tag="Grafikler Arası Dönüşüm"
      caption="4 + 2 + 2 = 8 saat  ↔  180° + 90° + 90° = 360°"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Sütun Grafiği */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-blue-400 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden">
          <div className="text-[19px] font-black text-blue-900 mb-1">Sütun Grafiği (Saat)</div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={420}
              height={270}
              maxY={5}
              yTicks={[0, 1, 2, 3, 4, 5]}
              groups={[
                { label: 'Ders', values: [{ value: 4, color: MATH_COLORS.blue }] },
                { label: 'Kitap', values: [{ value: 2, color: MATH_COLORS.emerald }] },
                { label: 'Spor', values: [{ value: 2, color: MATH_COLORS.amber }] },
              ]}
            />
          </div>
          <CueReveal visible={showSum}>
            <div className="mt-2 px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-center text-[18px] font-black text-blue-900">
              Toplam: 4 + 2 + 2 = 8 saat
            </div>
          </CueReveal>
        </div>

        {/* Orta Dönüşüm Oku */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${
              showAngles ? 'bg-blue-600 border-blue-700 text-white scale-110' : 'bg-white border-slate-300 text-slate-500'
            }`}
          >
            <ArrowRight className="w-7 h-7" />
          </div>
          <div className="text-center text-[15px] font-extrabold text-slate-700">
            Oran × 360°
          </div>
          <CueReveal visible={showReverse}>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-300 text-center text-[14px] font-bold text-emerald-900">
              Açıdan miktara dönüş de mümkün!
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Daire Grafiği */}
        <div
          className={`col-span-5 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden transition-all ${
            showSplit || showAngles ? 'border-emerald-400 opacity-100' : 'border-slate-200 opacity-35'
          }`}
        >
          <div className="text-[19px] font-black text-emerald-900 mb-1">Daire Grafiği (Merkez Açı)</div>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 260 230" className="w-full h-full max-h-[220px]">
              <circle cx="130" cy="115" r="96" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={2} />
              {showAngles && (
                <>
                  <path d={describePieWedge(130, 115, 96, 0, 180 * pieT)} fill={MATH_COLORS.blue} stroke="#FFF" strokeWidth={2.5} />
                  <path d={describePieWedge(130, 115, 96, 180 * pieT, 270 * pieT)} fill={MATH_COLORS.emerald} stroke="#FFF" strokeWidth={2.5} />
                  <path d={describePieWedge(130, 115, 96, 270 * pieT, 360 * pieT)} fill={MATH_COLORS.amber} stroke="#FFF" strokeWidth={2.5} />
                </>
              )}
              {pieT > 0.7 && (
                <>
                  <text x="176" y="122" textAnchor="middle" fill="#FFF" fontSize="18" fontWeight="900">180°</text>
                  <text x="86" y="158" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">90°</text>
                  <text x="86" y="80" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="900">90°</text>
                </>
              )}
            </svg>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-[17px] font-black text-emerald-900">
            Ders 180° · Kitap 90° · Spor 90°
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 15 — BİR GÜNÜMÜZ NASIL DAĞILIYOR? (data-visualization) */
export function Scene15DailyTimeDistribution(props: PreviewSceneProps) {
  const showSleep = hasReachedCue(props, 'uyku', 0.12);
  const showStudy = hasReachedCue(props, 'ders çalışma', 0.25);
  const showPlay = hasReachedCue(props, 'oyun', 0.38);
  const showOther = hasReachedCue(props, 'yemek gibi etkinliklere', 0.5);
  const show24 = hasReachedCue(props, '24 saati oluşturur', 0.65);

  const items = [
    { label: 'Uyku', hours: 8, deg: 120, start: 0, color: MATH_COLORS.blue, visible: showSleep },
    { label: 'Ders', hours: 6, deg: 90, start: 120, color: MATH_COLORS.emerald, visible: showStudy },
    { label: 'Oyun', hours: 5, deg: 75, start: 210, color: MATH_COLORS.amber, visible: showPlay },
    { label: 'Diğer', hours: 5, deg: 75, start: 285, color: MATH_COLORS.violet, visible: showOther },
  ];

  return (
    <MathStage
      ariaLabel="Bir Günümüz Nasıl Dağılıyor?"
      title="Bir Günümüz Nasıl Dağılıyor?"
      tag="Örnek Dağılım · 24 Saat"
      caption="Bir gün = 24 saat · Bütünün parçaları = Daire grafiği"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col items-center justify-center">
          <svg viewBox="0 0 340 320" className="w-full h-full max-h-[320px]">
            <circle cx="170" cy="155" r="122" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={2.5} />
            {items.map(
              (it) =>
                it.visible && (
                  <path
                    key={it.label}
                    d={describePieWedge(170, 155, 122, it.start, it.start + it.deg)}
                    fill={it.color}
                    stroke="#FFFFFF"
                    strokeWidth={3}
                  />
                )
            )}
            <circle cx="170" cy="155" r="34" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={2} />
            <text x="170" y="161" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              {show24 ? '24 sa' : '1 Gün'}
            </text>
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3">
          {items.map((it) => (
            <CueReveal key={it.label} visible={it.visible}>
              <div className="rounded-xl bg-white border-2 border-slate-200 px-5 py-3 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: it.color }} />
                  <span className="text-[20px] font-black text-slate-900">{it.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[18px] font-bold text-slate-700">{it.hours} saat</span>
                  <span className="px-3 py-1 rounded-lg bg-slate-100 text-[17px] font-black text-slate-900">
                    {it.deg}°
                  </span>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 16 — ÜÇ GRAFİK, ÜÇ FARKLI AMAÇ (process-flow) */
export function Scene16ChartTypesSummary(props: PreviewSceneProps) {
  const showCol = hasReachedCue(props, 'bağımsız verilerin miktarlarını', 0.1);
  const colT = easeOutCubic(cueProgress(props, 'bağımsız verilerin miktarlarını', 0.1, 0.28, 0.8));
  const showLine = hasReachedCue(props, 'zaman içindeki artış ve azalışları', 0.3);
  const lineT = easeOutCubic(cueProgress(props, 'zaman içindeki artış ve azalışları', 0.3, 0.48, 0.8));
  const showPie = hasReachedCue(props, 'oransal dağılımını', 0.5);
  const pieT = easeOutCubic(cueProgress(props, 'oransal dağılımını', 0.5, 0.68, 0.8));
  const showGroups = hasReachedCue(props, 'İki veya üç veri grubunu', 0.72);
  const showRatio = hasReachedCue(props, 'doğru oranı', 0.86);

  return (
    <MathStage
      ariaLabel="Üç Grafik, Üç Farklı Amaç"
      title="Üç Grafik, Üç Farklı Amaç"
      tag="Genel Özet"
      caption={showRatio ? 'Dönüşümlerde toplam miktar ve doğru oran korunur' : 'Sütun: Karşılaştır · Çizgi: Değişimi izle · Daire: Dağılımı gör'}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
          <div className="col-span-4 rounded-2xl bg-white border-2 border-blue-400 p-4 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
            <div className="flex items-center gap-2 text-[20px] font-black text-blue-900">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              Sütun: Karşılaştır
            </div>
            <div className="h-[175px]">
              <AnimatedBarChart
                width={280}
                height={175}
                maxY={50}
                yTicks={[0, 25, 50]}
                showValues={false}
                groups={[
                  { label: 'A', values: [{ value: 40, color: MATH_COLORS.blue, growth: showCol ? Math.max(0.25, colT) : 0.5 }] },
                  { label: 'B', values: [{ value: 25, color: MATH_COLORS.emerald, growth: showCol ? Math.max(0.25, colT) : 0.5 }] },
                  { label: 'C', values: [{ value: 35, color: MATH_COLORS.amber, growth: showCol ? Math.max(0.25, colT) : 0.5 }] },
                ]}
              />
            </div>
            <div className="text-[16px] font-bold text-slate-700 text-center">Bağımsız kategoriler</div>
          </div>

          <CueReveal visible={showLine} className="col-span-4 flex">
            <div className="w-full rounded-2xl bg-white border-2 border-emerald-400 p-4 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
              <div className="flex items-center gap-2 text-[20px] font-black text-emerald-900">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
                Çizgi: Değişimi izle
              </div>
              <div className="h-[175px]">
                <AnimatedLineChart
                  width={280}
                  height={175}
                  minY={0}
                  maxY={50}
                  yTicks={[0, 25, 50]}
                  xLabels={['1', '2', '3', '4']}
                  showValues={false}
                  series={[
                    {
                      id: 'sum',
                      label: 'Değişim',
                      color: MATH_COLORS.emerald,
                      lineProgress: lineT,
                      points: [
                        { value: 18, pointReveal: 1 },
                        { value: 32, pointReveal: 1 },
                        { value: 24, pointReveal: 1 },
                        { value: 44, pointReveal: 1 },
                      ],
                    },
                  ]}
                />
              </div>
              <div className="text-[16px] font-bold text-slate-700 text-center">Artış ve azalışlar</div>
            </div>
          </CueReveal>

          <CueReveal visible={showPie} className="col-span-4 flex">
            <div className="w-full rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
              <div className="flex items-center gap-2 text-[20px] font-black text-amber-900">
                <PieChart className="w-6 h-6 text-amber-600" />
                Daire: Dağılımı gör
              </div>
              <div className="h-[175px] flex items-center justify-center">
                <svg viewBox="0 0 180 180" className="w-[156px] h-[156px]">
                  <path d={describePieWedge(90, 90, 72, 0, Math.max(20, 180 * pieT))} fill={MATH_COLORS.blue} stroke="#FFF" strokeWidth={2} />
                  <path d={describePieWedge(90, 90, 72, 180, 180 + 90 * pieT)} fill={MATH_COLORS.emerald} stroke="#FFF" strokeWidth={2} />
                  <path d={describePieWedge(90, 90, 72, 270, 270 + 90 * pieT)} fill={MATH_COLORS.amber} stroke="#FFF" strokeWidth={2} />
                </svg>
              </div>
              <div className="text-[16px] font-bold text-slate-700 text-center">Bütünün parçaları (360°)</div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={showGroups}>
          <div className="rounded-xl bg-blue-50 border border-blue-200 px-6 py-2.5 text-center text-[18px] font-black text-blue-900">
            İkili veya üçlü veri grupları aynı grafikte karşılaştırılabilir
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 17 — ÜLKE NÜFUSU NASIL DEĞİŞİYOR? (knowledge-challenge) */
export function Scene17PopulationClosingQuestion(props: PreviewSceneProps) {
  const showChoices = hasReachedCue(props, 'çizgi grafiği mi, daire grafiği mi', 0.25);
  const showThink =
    hasReachedCue(props, 'çizgi grafiği mi, daire grafiği mi', 0.25) &&
    !hasReachedCue(props, 'Burada yıllar boyunca', 0.62);
  const thinkRem = cueRemainingSec(props, 'Burada yıllar boyunca', 0.62);
  const thinkProg = clamp01(1 - thinkRem / 3.0);

  const showTrend = hasReachedCue(props, 'Burada yıllar boyunca', 0.62);
  const trendT = easeOutCubic(cueProgress(props, 'Burada yıllar boyunca', 0.62, 0.85, 1.0));
  const showAnswer = hasReachedCue(props, 'çizgi grafiği daha uygun', 0.78);

  useSceneSfx(showAnswer, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage
      ariaLabel="Ülke Nüfusu Nasıl Değişiyor?"
      title="Ülke Nüfusu Nasıl Değişiyor?"
      tag="Kapanış Sorusu"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-3">
        <div className="rounded-2xl bg-white border-2 border-blue-300 px-6 py-4 shadow-sm flex items-center justify-between">
          <div className="text-[22px] font-black text-slate-900">
            Yıllara göre nüfus artışını göstermek için hangi grafik daha uygundur?
          </div>
          {showAnswer && (
            <span className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-[18px] font-black shrink-0">
              Cevap: Çizgi grafiği
            </span>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Seçenek A: Çizgi Grafiği */}
          <div
            className={`col-span-6 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden transition-all ${
              showAnswer ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[20px] font-black text-blue-900">A) Çizgi Grafiği</span>
              {showAnswer && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
            </div>
            <div className="flex-1 min-h-0">
              <AnimatedLineChart
                width={460}
                height={220}
                minY={0}
                maxY={100}
                yTicks={[0, 50, 100]}
                xLabels={['2021', '2022', '2023', '2024']}
                showValues={false}
                series={[
                  {
                    id: 'nufus',
                    label: 'Nüfus Eğilimi',
                    color: showAnswer ? MATH_COLORS.emerald : MATH_COLORS.blue,
                    lineProgress: showTrend ? Math.max(0.2, trendT) : 0.35,
                    points: [
                      { value: 30, pointReveal: 1 },
                      { value: 45, pointReveal: 1 },
                      { value: 65, pointReveal: showTrend ? 1 : 0.4 },
                      { value: 85, pointReveal: showTrend ? 1 : 0.4 },
                    ],
                  },
                ]}
              />
            </div>
          </div>

          {/* Seçenek B: Daire Grafiği */}
          <CueReveal visible={showChoices} className="col-span-6 flex">
            <div
              className={`w-full rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col items-center justify-between min-h-0 overflow-hidden transition-opacity ${
                showAnswer ? 'border-slate-200 opacity-45' : 'border-amber-300 opacity-100'
              }`}
            >
              <div className="w-full flex items-center justify-between">
                <span className="text-[20px] font-black text-amber-900">B) Daire Grafiği</span>
                <span className="text-[14px] font-bold text-slate-600">Oransal Dağılım</span>
              </div>
              <svg viewBox="0 0 200 200" className="w-[180px] h-[180px]">
                <path d={describePieWedge(100, 100, 80, 0, 150)} fill={MATH_COLORS.amber} stroke="#FFF" strokeWidth={2} />
                <path d={describePieWedge(100, 100, 80, 150, 270)} fill={MATH_COLORS.blue} stroke="#FFF" strokeWidth={2} />
                <path d={describePieWedge(100, 100, 80, 270, 360)} fill={MATH_COLORS.emerald} stroke="#FFF" strokeWidth={2} />
              </svg>
              <div className="text-[16px] font-bold text-slate-600">Bütünün parçalarını gösterir</div>
            </div>
          </CueReveal>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Biraz düşün" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 18 — ÖĞRENDİKLERİNİ KONTROL ET (interface-simulation) */
export function Scene18FinalKnowledgeCheck(props: PreviewSceneProps) {
  const showQ1 = hasReachedCue(props, 'Zamana bağlı değişimi', 0.1);
  const ans1 = hasReachedCue(props, 'Cevap çizgi grafiğidir', 0.28);

  const showQ2 = hasReachedCue(props, 'bütünün parçalarının dağılımını', 0.36);
  const ans2 = hasReachedCue(props, 'Cevap daire grafiğidir', 0.54);

  const showQ3 = hasReachedCue(props, 'Toplam 600 sayfanın 200 sayfası', 0.6);
  const showQ3Step = hasReachedCue(props, '360 dereceyle çarparız', 0.78);
  const ans3 = hasReachedCue(props, '120 derecedir', 0.86);

  const think1 = showQ1 && !ans1;
  const think2 = showQ2 && !ans2;
  const think3 = showQ3 && !showQ3Step;

  const rem1 = cueRemainingSec(props, 'Cevap çizgi grafiğidir', 0.28);
  const rem2 = cueRemainingSec(props, 'Cevap daire grafiğidir', 0.54);
  const rem3 = cueRemainingSec(props, '360 dereceyle çarparız', 0.78);

  const activeThink = think1 || think2 || think3;
  const activeRem = think1 ? rem1 : think2 ? rem2 : rem3;

  useSceneSfx(ans1, props.isPlaying, 'pop', 0.15);
  useSceneSfx(ans2, props.isPlaying, 'pop', 0.15);
  useSceneSfx(ans3, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage
      ariaLabel="Öğrendiklerini Kontrol Et"
      title="Öğrendiklerini Kontrol Et"
      tag="3 Soruluk Kontrol"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-3">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
          {/* Soru 1 */}
          <div className="col-span-4 rounded-2xl bg-white border-2 border-blue-300 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-[14px] font-extrabold">
                1. Soru
              </span>
              <div className="text-[20px] font-black text-slate-900 mt-3">
                Zamana bağlı değişimi hangi grafik gösterir?
              </div>
            </div>
            <CueReveal visible={ans1}>
              <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-4 text-center">
                <div className="text-[19px] font-black text-emerald-900">Çizgi Grafiği</div>
                <div className="text-[15px] font-bold text-emerald-800 mt-0.5">Çizgi = Zaman</div>
              </div>
            </CueReveal>
          </div>

          {/* Soru 2 */}
          <CueReveal visible={showQ2} className="col-span-4 flex">
            <div className="w-full rounded-2xl bg-white border-2 border-emerald-300 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[14px] font-extrabold">
                  2. Soru
                </span>
                <div className="text-[20px] font-black text-slate-900 mt-3">
                  Bir bütünün parçalarının dağılımını hangi grafik gösterir?
                </div>
              </div>
              <CueReveal visible={ans2}>
                <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-4 text-center">
                  <div className="text-[19px] font-black text-emerald-900">Daire Grafiği</div>
                  <div className="text-[15px] font-bold text-emerald-800 mt-0.5">Daire = Oran</div>
                </div>
              </CueReveal>
            </div>
          </CueReveal>

          {/* Soru 3 */}
          <CueReveal visible={showQ3} className="col-span-4 flex">
            <div className="w-full rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-[14px] font-extrabold">
                  3. Soru
                </span>
                <div className="text-[20px] font-black text-slate-900 mt-3">
                  600 sayfanın 200 sayfası kaç derecelik açıdır?
                </div>
              </div>

              <CueReveal visible={showQ3Step}>
                <div className="rounded-xl bg-slate-50 border border-slate-300 p-3 text-center text-[18px] font-black text-slate-900">
                  200 / 600 × 360°
                </div>
              </CueReveal>

              <CueReveal visible={ans3}>
                <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 p-3 flex items-center justify-center gap-3">
                  <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0">
                    <circle cx="32" cy="32" r="28" fill="#E2E8F0" />
                    <path d={describePieWedge(32, 32, 28, 0, 120)} fill={MATH_COLORS.emerald} />
                  </svg>
                  <div className="text-[22px] font-black text-emerald-900">= 120°</div>
                </div>
              </CueReveal>
            </div>
          </CueReveal>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {activeThink && (
            <ThinkTimerPill
              label="Cevabı düşün"
              secondsLeft={Math.ceil(activeRem)}
              progress={clamp01(1 - activeRem / 2.0)}
            />
          )}
        </div>
      </div>
    </MathStage>
  );
}
