'use client';

import React from 'react';
import { BarChart3, CheckCircle2, PieChart, TrendingUp } from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedBarChart,
  AnimatedLineChart,
  CueReveal,
  describeArc,
  describePieWedge,
  MATH_COLORS,
  MathStage,
  polarToCartesian,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 07 — DEĞİŞİM MİKTARINI HESAPLAYALIM (process-flow) */
export function Scene07BabyWeightSolution(props: PreviewSceneProps) {
  const showCemreSub = hasReachedCue(props, "5600'den 3200'ü çıkarırsak", 0.18);
  const showCemreRes = hasReachedCue(props, '2400 gram', 0.3);
  const showBugraFocus = hasReachedCue(props, 'Buğra bebeğe bakalım', 0.42);
  const showBugraSub = hasReachedCue(props, "4800'den 4000'i çıkarınca", 0.55);
  const showBugraRes = hasReachedCue(props, '800 gram', 0.66);
  const showCompare = hasReachedCue(props, '2400 gram, 800 gramdan büyüktür', 0.78);
  const showWinner = hasReachedCue(props, "bebek Cemre'dir", 0.9);

  useSceneSfx(showWinner, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage
      ariaLabel="Değişim Miktarını Hesaplayalım"
      title="Değişim Miktarını Hesaplayalım"
      tag="Adım Adım Çözüm"
      caption="Artış miktarı = Bitiş değeri − Başlangıç değeri"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col justify-center gap-5">
        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Cemre Kartı */}
          <div
            className={`col-span-6 rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between transition-all ${
              showWinner ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-blue-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[22px] font-black text-blue-900">Cemre Bebek</span>
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[15px] font-bold">
                3200 g → 5600 g
              </span>
            </div>

            <div className="my-5 rounded-xl bg-slate-50 border border-slate-200 p-5 text-center">
              <CueReveal visible={showCemreSub}>
                <div className="text-[32px] font-black text-slate-900 tabular-nums">
                  5600 − 3200
                </div>
              </CueReveal>
              <CueReveal visible={showCemreRes}>
                <div className="mt-2 text-[38px] font-black text-emerald-700 tabular-nums">
                  = 2400 g
                </div>
              </CueReveal>
            </div>

            <div className="text-[17px] font-bold text-slate-600">
              3 aylık net kütle artışı
            </div>
          </div>

          {/* Buğra Kartı */}
          <div
            className={`col-span-6 rounded-2xl bg-white border-2 p-6 shadow-sm flex flex-col justify-between transition-all ${
              showBugraFocus ? 'border-amber-400 opacity-100' : 'border-slate-200 opacity-45'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[22px] font-black text-amber-900">Buğra Bebek</span>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[15px] font-bold">
                4000 g → 4800 g
              </span>
            </div>

            <div className="my-5 rounded-xl bg-slate-50 border border-slate-200 p-5 text-center">
              <CueReveal visible={showBugraSub}>
                <div className="text-[32px] font-black text-slate-900 tabular-nums">
                  4800 − 4000
                </div>
              </CueReveal>
              <CueReveal visible={showBugraRes}>
                <div className="mt-2 text-[38px] font-black text-amber-700 tabular-nums">
                  = 800 g
                </div>
              </CueReveal>
            </div>

            <div className="text-[17px] font-bold text-slate-600">
              3 aylık net kütle artışı
            </div>
          </div>
        </div>

        {/* Alt Karşılaştırma Bandı */}
        <CueReveal visible={showCompare}>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-8 py-4 flex items-center justify-between shadow-sm">
            <div className="text-[28px] font-black text-slate-900 tabular-nums">
              2400 g &gt; 800 g
            </div>
            <CueReveal visible={showWinner}>
              <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl bg-emerald-600 text-white text-[22px] font-black shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
                Cevap: Cemre
              </div>
            </CueReveal>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 08 — HANGİ GRAFİK DAHA UYGUN? (before-after) */
export function Scene08ColumnLineComparison(props: PreviewSceneProps) {
  const colFocus = hasReachedCue(props, 'bağımsız kategorilerin', 0.22);
  const colGrow = easeOutCubic(cueProgress(props, 'bağımsız kategorilerin', 0.22, 0.45, 0.9));
  const lineFocus = hasReachedCue(props, 'zaman içindeki sürekli değişimi', 0.48);
  const lineDraw = easeOutCubic(cueProgress(props, 'zaman içindeki sürekli değişimi', 0.48, 0.72, 1.0));
  const colFinal = hasReachedCue(props, 'miktar karşılaştırması', 0.75);
  const lineFinal = hasReachedCue(props, 'zamana bağlı değişimi', 0.88);

  return (
    <MathStage
      ariaLabel="Hangi Grafik Daha Uygun?"
      title="Hangi Grafik Daha Uygun?"
      tag="Sütun vs Çizgi"
      caption="Veri türüne uygun grafik seç!"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Sütun Grafiği */}
        <div
          className={`col-span-6 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden transition-all ${
            colFinal || (colFocus && !lineFocus) ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[20px] font-black text-blue-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Sütun: Kategoriler
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[14px] font-extrabold">
              Miktar Karşılaştırması
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={480}
              height={295}
              maxY={50}
              yTicks={[0, 25, 50]}
              groups={[
                { label: 'Hikâye', values: [{ value: 40, color: MATH_COLORS.blue, growth: Math.max(0.2, colGrow) }] },
                { label: 'Bilim', values: [{ value: 25, color: MATH_COLORS.emerald, growth: Math.max(0.2, colGrow) }] },
                { label: 'Macera', values: [{ value: 35, color: MATH_COLORS.amber, growth: Math.max(0.2, colGrow) }] },
              ]}
            />
          </div>
        </div>

        {/* Sağ: Çizgi Grafiği */}
        <div
          className={`col-span-6 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden transition-all ${
            lineFinal || lineFocus ? 'border-emerald-500 ring-2 ring-emerald-100 opacity-100' : 'border-slate-200 opacity-35'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[20px] font-black text-emerald-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Çizgi: Zaman
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px] font-extrabold">
              Sürekli Değişim
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedLineChart
              width={480}
              height={295}
              minY={0}
              maxY={50}
              yTicks={[0, 25, 50]}
              xLabels={['H1', 'H2', 'H3', 'H4']}
              series={[
                {
                  id: 'degisim',
                  label: 'Değişim',
                  color: MATH_COLORS.emerald,
                  lineProgress: lineFocus ? lineDraw : 0,
                  points: [
                    { value: 20, pointReveal: lineFocus ? 1 : 0.4 },
                    { value: 30, pointReveal: lineFocus ? 1 : 0.4 },
                    { value: 25, pointReveal: lineFocus ? 1 : 0.4 },
                    { value: 40, pointReveal: lineFocus ? 1 : 0.4 },
                  ],
                },
              ]}
            />
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 09 — VERİYE UYGUN GRAFİK HANGİSİ? (knowledge-challenge) */
export function Scene09ChartSelection(props: PreviewSceneProps) {
  const showCol = hasReachedCue(props, 'sevdiği dersleri karşılaştırmak', 0.14);
  const colT = easeOutCubic(cueProgress(props, 'sevdiği dersleri karşılaştırmak', 0.14, 0.34, 0.8));
  const showLine = hasReachedCue(props, 'aylara göre', 0.38);
  const lineT = easeOutCubic(cueProgress(props, 'çizgi grafiği uygundur', 0.48, 0.65, 0.8));
  const showPie = hasReachedCue(props, 'toplam çalışma süresinin', 0.68);
  const pieT = easeOutCubic(cueProgress(props, 'daire grafiğini', 0.76, 0.9, 0.8));

  return (
    <MathStage
      ariaLabel="Veriye Uygun Grafik Hangisi?"
      title="Veriye Uygun Grafik Hangisi?"
      tag="Grafik Seçimi"
      caption="Verinin yapısına göre Sütun, Çizgi veya Daire grafiği seçilir"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* 1. Sütun */}
        <div className="col-span-4 rounded-2xl bg-white border-2 border-blue-400 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-[13px] font-extrabold uppercase">
              Araştırma 1
            </span>
            <div className="text-[20px] font-black text-slate-900 mt-2">
              Sevilen derslerin karşılaştırılması
            </div>
          </div>
          <div className="h-[170px] flex items-center justify-center">
            <AnimatedBarChart
              width={280}
              height={170}
              maxY={30}
              yTicks={[0, 15, 30]}
              showValues={false}
              groups={[
                { label: 'Mat', values: [{ value: 24, color: MATH_COLORS.blue, growth: showCol ? Math.max(0.2, colT) : 0.4 }] },
                { label: 'Fen', values: [{ value: 18, color: MATH_COLORS.emerald, growth: showCol ? Math.max(0.2, colT) : 0.4 }] },
                { label: 'Tür', values: [{ value: 20, color: MATH_COLORS.amber, growth: showCol ? Math.max(0.2, colT) : 0.4 }] },
              ]}
            />
          </div>
          <div className="px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-center text-[17px] font-black text-blue-900">
            Sütun = Miktar karşılaştırması
          </div>
        </div>

        {/* 2. Çizgi */}
        <CueReveal visible={showLine} className="col-span-4 flex">
          <div className="w-full rounded-2xl bg-white border-2 border-emerald-400 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[13px] font-extrabold uppercase">
                Araştırma 2
              </span>
              <div className="text-[20px] font-black text-slate-900 mt-2">
                Aylara göre okunan kitap sayısı
              </div>
            </div>
            <div className="h-[170px] flex items-center justify-center">
              <AnimatedLineChart
                width={280}
                height={170}
                minY={0}
                maxY={10}
                yTicks={[0, 5, 10]}
                xLabels={['Oca', 'Şub', 'Mar', 'Nis']}
                showValues={false}
                series={[
                  {
                    id: 'kitap',
                    label: 'Kitap',
                    color: MATH_COLORS.emerald,
                    lineProgress: lineT,
                    points: [
                      { value: 3, pointReveal: 1 },
                      { value: 6, pointReveal: 1 },
                      { value: 5, pointReveal: 1 },
                      { value: 8, pointReveal: 1 },
                    ],
                  },
                ]}
              />
            </div>
            <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-[17px] font-black text-emerald-900">
              Çizgi = Zamana bağlı değişim
            </div>
          </div>
        </CueReveal>

        {/* 3. Daire */}
        <CueReveal visible={showPie} className="col-span-4 flex">
          <div className="w-full rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-[13px] font-extrabold uppercase">
                Araştırma 3
              </span>
              <div className="text-[20px] font-black text-slate-900 mt-2">
                Çalışma süresinin derslere dağılımı
              </div>
            </div>
            <div className="h-[170px] flex items-center justify-center">
              <svg viewBox="0 0 180 180" className="w-[160px] h-[160px]">
                <path d={describePieWedge(90, 90, 74, 0, Math.max(10, 180 * pieT))} fill={MATH_COLORS.blue} stroke="#FFF" strokeWidth={2} />
                {pieT > 0.3 && (
                  <path d={describePieWedge(90, 90, 74, 180, 180 + 110 * pieT)} fill={MATH_COLORS.emerald} stroke="#FFF" strokeWidth={2} />
                )}
                {pieT > 0.5 && (
                  <path d={describePieWedge(90, 90, 74, 290, 290 + 70 * pieT)} fill={MATH_COLORS.amber} stroke="#FFF" strokeWidth={2} />
                )}
              </svg>
            </div>
            <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-center text-[17px] font-black text-amber-900">
              Daire = Oransal dağılım
            </div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 10 — BİR BÜTÜNÜN PARÇALARI (spatial-transformation) */
export function Scene10PieChartDefinition(props: PreviewSceneProps) {
  const show360 = hasReachedCue(props, '360 derecedir', 0.22);
  const splitT = easeOutCubic(cueProgress(props, 'bir açı kaplar', 0.45, 0.68, 1.0));
  const bigGrowT = easeOutCubic(cueProgress(props, 'Büyük miktarlar', 0.68, 0.85, 0.9));

  const bigAngle = lerp(140, 230, bigGrowT);

  return (
    <MathStage
      ariaLabel="Bir Bütünün Parçaları"
      title="Bir Bütünün Parçaları"
      tag="Daire Grafiği Mantığı"
      caption="Tam daire = 360° · Dilimler = Oransal paylar"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white border-2 border-slate-200 p-6 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 360 340" className="w-full h-full max-h-[340px]">
            {/* Tam daire */}
            <circle cx="180" cy="170" r="126" fill="#EFF6FF" stroke="#2563EB" strokeWidth={3} />
            {/* Dilim 1 (Büyük) */}
            {splitT > 0.05 && (
              <path
                d={describePieWedge(180, 170, 126, 0, bigAngle * splitT)}
                fill={MATH_COLORS.blue}
                fillOpacity={0.85}
                stroke="#FFFFFF"
                strokeWidth={3}
              />
            )}
            {/* Dilim 2 (Küçük) */}
            {splitT > 0.2 && (
              <path
                d={describePieWedge(180, 170, 126, bigAngle * splitT, 360)}
                fill={MATH_COLORS.amber}
                fillOpacity={0.85}
                stroke="#FFFFFF"
                strokeWidth={3}
              />
            )}
            {/* Merkez nokta */}
            <circle cx="180" cy="170" r="5" fill="#0F172A" />
            {/* 360 derece dış yay vurgusu */}
            {show360 && (
              <g>
                <circle
                  cx="180"
                  cy="170"
                  r="142"
                  fill="none"
                  stroke="#059669"
                  strokeWidth={3}
                  strokeDasharray="8 6"
                />
                <rect x="134" y="10" width="92" height="32" rx="16" fill="#059669" />
                <text x="180" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
                  360°
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-blue-400 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-blue-700">Temel İlke</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">Tam daire = 360°</div>
            <div className="text-[17px] font-semibold text-slate-600 mt-1">
              Daire grafiğinde tüm dilimlerin merkez açıları toplamı daima 360 derecedir.
            </div>
          </div>

          <CueReveal visible={splitT > 0.2}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm">
              <div className="text-[22px] font-black text-slate-900">Dilimler = Oransal paylar</div>
              <div className="text-[17px] font-semibold text-slate-600 mt-1">
                Büyük miktarlar daha geniş merkez açılarla, küçük miktarlar daha dar açılarla gösterilir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 11 — MERKEZ AÇIYI BULALIM (macro-focus) */
export function Scene11CentralAngle(props: PreviewSceneProps) {
  const arcT = easeOutCubic(cueProgress(props, 'merkez açı belirler', 0.1, 0.35, 1.0));
  const showRatio = hasReachedCue(props, 'toplam içindeki payını', 0.38);
  const show360Mul = hasReachedCue(props, '360 dereceyle çarparız', 0.62);
  const showSummary = hasReachedCue(props, 'Merkez açı', 0.85, 2);

  const angle = lerp(25, 108, arcT);
  const [rx, ry] = polarToCartesian(180, 175, 120, angle);

  return (
    <MathStage
      ariaLabel="Merkez Açıyı Bulalım"
      title="Merkez Açıyı Bulalım"
      tag="Merkez Açı Formülü"
      caption="Her dilimin merkez açısı, toplam içindeki payıyla doğru orantılıdır"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex items-center justify-center">
          <svg viewBox="0 0 360 350" className="w-full h-full max-h-[340px]">
            <circle cx="180" cy="175" r="120" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
            <path d={describePieWedge(180, 175, 120, 0, angle)} fill={MATH_COLORS.blueSoft} stroke={MATH_COLORS.blue} strokeWidth={3} />
            <line x1="180" y1="175" x2="180" y2="55" stroke="#0F172A" strokeWidth={3} />
            <line x1="180" y1="175" x2={r2(rx)} y2={r2(ry)} stroke="#0F172A" strokeWidth={3} />
            <path d={describeArc(180, 175, 44, 0, angle)} fill="none" stroke="#D97706" strokeWidth={4} />
            <circle cx="180" cy="175" r="5" fill="#0F172A" />
            <text x="206" y="140" fill="#B45309" fontSize="20" fontWeight="900">
              Merkez Açı
            </text>
          </svg>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="rounded-2xl bg-white border-2 border-blue-500 p-7 shadow-sm">
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700 mb-4">
              Merkez Açı Hesaplama Formülü
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[28px] font-black text-slate-900">
              <span>Merkez Açı =</span>
              <CueReveal visible={showRatio}>
                <div className="inline-flex flex-col items-center px-3 py-1 rounded-xl bg-blue-50 border border-blue-200">
                  <span className="text-[22px] text-blue-900 border-b-2 border-slate-800 pb-1 px-2">
                    Veri Miktarı
                  </span>
                  <span className="text-[22px] text-slate-800 pt-1 px-2">
                    Toplam Miktar
                  </span>
                </div>
              </CueReveal>
              <CueReveal visible={show360Mul}>
                <span className="text-[30px] text-emerald-700">× 360°</span>
              </CueReveal>
            </div>
          </div>

          <CueReveal visible={showSummary}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 flex items-center gap-3 shadow-sm">
              <PieChart className="w-7 h-7 text-amber-700 shrink-0" />
              <span className="text-[19px] font-bold text-amber-950">
                Oranı 360° ile çarpmak, parçanın dairedeki gerçek açısını verir.
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 12 — 18 SAATİN 4 SAATİ KAÇ DERECE? (process-flow) */
export function Scene12TrainingAngleExample(props: PreviewSceneProps) {
  const show4h = hasReachedCue(props, '4 saati', 0.22);
  const showThink =
    hasReachedCue(props, 'kaç dereceyle', 0.36) &&
    !hasReachedCue(props, 'Dört saati toplam 18 saate böleriz', 0.58);
  const thinkRem = cueRemainingSec(props, 'Dört saati toplam 18 saate böleriz', 0.58);
  const thinkProg = clamp01(1 - thinkRem / 1.5);

  const showDiv = hasReachedCue(props, 'Dört saati toplam 18 saate böleriz', 0.58);
  const showMul = hasReachedCue(props, '360 dereceyle çarparız', 0.74);
  const showAns = hasReachedCue(props, '80 derece', 0.88);
  const wedgeT = easeOutCubic(cueProgress(props, '80 derece', 0.88, 0.98, 0.8));

  useSceneSfx(showAns, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage
      ariaLabel="18 Saatin 4 Saati Kaç Derece?"
      title="18 Saatin 4 Saati Kaç Derece?"
      tag="Çözümlü Örnek 1"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-3">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <div className="col-span-5 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col items-center justify-center">
            <svg viewBox="0 0 320 300" className="w-full h-full max-h-[290px]">
              <circle cx="160" cy="150" r="115" fill="#F1F5F9" stroke="#94A3B8" strokeWidth={2.5} />
              <path
                d={describePieWedge(160, 150, 115, 0, showAns ? 80 * wedgeT : show4h ? 32 : 0)}
                fill={MATH_COLORS.blue}
                stroke="#FFFFFF"
                strokeWidth={3}
              />
              <circle cx="160" cy="150" r="4" fill="#0F172A" />
              <text x="160" y="290" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
                Toplam: 18 saat
              </text>
              {showAns && (
                <text x="208" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">
                  80°
                </text>
              )}
            </svg>
          </div>

          <div className="col-span-7 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[15px] font-extrabold text-blue-700 uppercase">Verilenler</div>
                <div className="text-[22px] font-black text-slate-900 mt-1">
                  Toplam: 18 saat · Antrenman: 4 saat
                </div>
              </div>
            </div>

            <CueReveal visible={showDiv}>
              <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 shadow-sm flex flex-wrap items-center gap-4 text-[30px] font-black text-slate-900">
                <div className="inline-flex flex-col items-center px-3 py-1 rounded-xl bg-blue-50 border border-blue-200">
                  <span className="border-b-2 border-slate-800 px-3 pb-0.5 text-blue-900">4</span>
                  <span className="px-3 pt-0.5">18</span>
                </div>
                <CueReveal visible={showMul}>
                  <span className="text-blue-700">× 360°</span>
                </CueReveal>
                <CueReveal visible={showAns}>
                  <span className="px-4 py-1.5 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-emerald-900">
                    = 80°
                  </span>
                </CueReveal>
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Merkez açıyı hesapla" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </MathStage>
  );
}
