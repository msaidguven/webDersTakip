'use client';

import React from 'react';
import { BarChart3, CheckCircle2, HelpCircle, TrendingUp } from 'lucide-react';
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
  MATH_COLORS,
  MathStage,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 01 — VERİLERİN GİZLİ HİKÂYESİ (knowledge-challenge) */
export function Scene01DataAnalysisOpening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const groupCloser = easeOutCubic(cueProgress(props, 'karşılaştırmak istiyoruz', 0.16, 0.34, 0.9));
  const showQuestion1 = hasReachedCue(props, 'Sayıları yan yana yazmak yeterli mi?', 0.28);
  const showThink =
    hasReachedCue(props, 'Hangi sınıfın daha başarılı olduğunu', 0.44) &&
    !hasReachedCue(props, 'grafikler', 0.72);
  const thinkRem = cueRemainingSec(props, 'grafikler', 0.72);
  const thinkProg = clamp01(1 - thinkRem / 2.2);

  const showAxes = hasReachedCue(props, 'grafikler', 0.72);
  const axesT = easeOutCubic(cueProgress(props, 'grafikler', 0.72, 0.85, 0.8));
  const barsT = easeOutCubic(cueProgress(props, 'hikâyeyi görünür hâle getirir', 0.82, 0.96, 1.0));

  useSceneSfx(showAxes, props.isPlaying, 'whoosh', 0.2);

  const classData = [
    { name: '8-A', val: 420, color: MATH_COLORS.blue, bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-900' },
    { name: '8-B', val: 310, color: MATH_COLORS.amber, bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-900' },
    { name: '8-C', val: 485, color: MATH_COLORS.emerald, bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-900' },
  ];

  if (thumbnail) {
    return (
      <MathStage ariaLabel="Verilerin Gizli Hikâyesi" thumbnail>
        <div className="absolute inset-[32px] rounded-2xl bg-white border border-slate-200 p-6 flex items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[16px] font-extrabold text-blue-700 uppercase">8. Sınıf · Veri Analizi</div>
            <div className="text-[32px] font-black text-slate-900 leading-tight">Verilerin Gizli Hikâyesi</div>
          </div>
          <div className="w-[340px] h-[220px]">
            <AnimatedBarChart
              width={340}
              height={220}
              maxY={600}
              yTicks={[0, 200, 400, 600]}
              groups={classData.map((c) => ({
                label: c.name,
                values: [{ value: c.val, color: c.color }],
              }))}
            />
          </div>
        </div>
      </MathStage>
    );
  }

  return (
    <MathStage
      ariaLabel="Verilerin Gizli Hikâyesi"
      eyebrow="8. Sınıf · Matematik · Veri Analizi"
      title="Verilerin Gizli Hikâyesi"
      tag="13. Hafta · Giriş"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Sol: Sayısal Veriler */}
          <div className="col-span-5 rounded-2xl bg-white border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-center gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-extrabold uppercase tracking-wider text-blue-700">
                1 Aylık Soru Sayıları
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[14px] font-bold text-slate-700">
                Ham Veri
              </span>
            </div>

            <div className="space-y-3">
              {classData.map((c, idx) => (
                <div
                  key={c.name}
                  className={`px-5 py-3.5 rounded-xl border-2 ${c.bg} ${c.border} flex items-center justify-between shadow-sm transition-transform duration-500`}
                  style={{
                    transform: `translateX(${r2(lerp((idx - 1) * 14, 0, groupCloser))}px)`,
                  }}
                >
                  <span className={`text-[22px] font-black ${c.text}`}>{c.name} Sınıfı</span>
                  <span className="text-[26px] font-black text-slate-900 tabular-nums">{c.val} soru</span>
                </div>
              ))}
            </div>

            <CueReveal visible={showQuestion1}>
              <div className="mt-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-blue-600 shrink-0" />
                <span className="text-[18px] font-bold text-slate-800">
                  Sayılar mı, grafikler mi daha hızlı anlatır?
                </span>
              </div>
            </CueReveal>
          </div>

          {/* Sağ: Grafik Alanı */}
          <div className="col-span-7 rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-black text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                {showAxes ? 'Görsel Karşılaştırma' : 'Veriler Grafik Alanına Hazırlanıyor'}
              </span>
              {showAxes && (
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[14px] font-extrabold">
                  En yüksek: 8-C (485)
                </span>
              )}
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center pt-2">
              {showAxes ? (
                <AnimatedBarChart
                  width={560}
                  height={320}
                  maxY={600}
                  yTicks={[0, 150, 300, 450, 600]}
                  yLabel="Soru Sayısı"
                  axesProgress={axesT}
                  highlightMax={barsT > 0.85}
                  groups={classData.map((c) => ({
                    label: c.name,
                    values: [{ value: c.val, color: c.color, growth: Math.max(0.08, barsT) }],
                  }))}
                />
              ) : (
                <div className="w-full h-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/80 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="text-[22px] font-black text-slate-800">Veriler bize ne anlatıyor?</div>
                  <div className="text-[18px] font-semibold text-slate-600 max-w-[400px]">
                    Üç sınıfın sonuçlarını tek bakışta karşılaştırmak için eksenler oluşturuluyor.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Bir Bakışta Karşılaştır" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 02 — TEK GRAFİKTE BİRDEN FAZLA GRUP (process-flow) */
export function Scene02MultipleDataGroups(props: PreviewSceneProps) {
  const showGroup2 = hasReachedCue(props, 'İki farklı sınıfın', 0.28);
  const g2Grow = easeOutCubic(cueProgress(props, 'İki farklı sınıfın', 0.28, 0.5, 0.9));
  const showGroup3 = hasReachedCue(props, 'Üç farklı sınıfın', 0.55);
  const g3Grow = easeOutCubic(cueProgress(props, 'Üç farklı sınıfın', 0.55, 0.78, 0.9));
  const highlightDiff = hasReachedCue(props, 'farkları daha kolay görebiliriz', 0.82);

  useSceneSfx(showGroup2, props.isPlaying, 'pop', 0.16, 1.0);
  useSceneSfx(showGroup3, props.isPlaying, 'pop', 0.16, 1.15);

  const months = ['1. Ay', '2. Ay', '3. Ay'];
  const s1 = [240, 290, 340];
  const s2 = [200, 320, 390];
  const s3 = [280, 350, 440];

  const groups = months.map((m, i) => {
    const vals: { value: number; color: string; growth: number; highlighted?: boolean }[] = [
      { value: s1[i], color: MATH_COLORS.blue, growth: 1 },
    ];
    if (showGroup2) {
      vals.push({ value: s2[i], color: MATH_COLORS.emerald, growth: g2Grow });
    }
    if (showGroup3) {
      vals.push({
        value: s3[i],
        color: MATH_COLORS.amber,
        growth: g3Grow,
        highlighted: highlightDiff && i === 2,
      });
    }
    return { label: m, values: vals };
  });

  return (
    <MathStage
      ariaLabel="Tek Grafikte Birden Fazla Grup"
      title="Tek Grafikte Birden Fazla Grup"
      tag="Çoklu Veri Grupları"
      caption="Ortak ölçekte 2 veya 3 grubu karşılaştırmak farkları netleştirir"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[17px] font-black text-slate-900">Sınıfların Aylık Başarı Grafiği</span>
            <div className="flex items-center gap-3 text-[14px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-blue-800">
                <span className="w-3.5 h-3.5 rounded-sm bg-blue-600" /> 8-A
              </span>
              {showGroup2 && (
                <span className="inline-flex items-center gap-1.5 text-emerald-800">
                  <span className="w-3.5 h-3.5 rounded-sm bg-emerald-600" /> 8-B
                </span>
              )}
              {showGroup3 && (
                <span className="inline-flex items-center gap-1.5 text-amber-800">
                  <span className="w-3.5 h-3.5 rounded-sm bg-amber-600" /> 8-C
                </span>
              )}
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={640}
              height={330}
              maxY={500}
              yTicks={[0, 100, 200, 300, 400, 500]}
              yLabel="Puan / Soru"
              groups={groups}
            />
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-blue-400 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase text-blue-700">1. Aşama</div>
            <div className="text-[21px] font-black text-slate-900 mt-0.5">Tek grup</div>
            <div className="text-[16px] font-medium text-slate-600 mt-1">
              Yalnızca tek sınıfın gelişimi izlenir.
            </div>
          </div>

          <CueReveal visible={showGroup2}>
            <div className="rounded-2xl bg-white border-2 border-emerald-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-emerald-700">2. Aşama</div>
              <div className="text-[21px] font-black text-slate-900 mt-0.5">İkili veri grubu</div>
              <div className="text-[16px] font-medium text-slate-600 mt-1">
                İki sınıf aynı ölçekte karşılaştırılır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showGroup3}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-amber-700">3. Aşama</div>
              <div className="text-[21px] font-black text-slate-900 mt-0.5">Üçlü veri grubu</div>
              <div className="text-[16px] font-medium text-slate-600 mt-1">
                Üç grup yan yana dizilir, farklar netleşir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 03 — SÜTUN GRAFİĞİ NASIL ÇALIŞIR? (spatial-transformation) */
export function Scene03ColumnChartDefinition(props: PreviewSceneProps) {
  const showAxes = hasReachedCue(props, 'Sütun grafiğinde', 0.35);
  const axesT = easeOutCubic(cueProgress(props, 'kitap türlerini', 0.1, 0.35, 0.9));
  const bar1T = easeOutCubic(cueProgress(props, 'her kategori için bir sütun çizilir', 0.45, 0.65, 0.9));
  const bar23T = easeOutCubic(cueProgress(props, 'veri miktarını gösterir', 0.65, 0.84, 0.9));
  const highlightMax = hasReachedCue(props, 'değer de o kadar büyüktür', 0.86);

  useSceneSfx(bar1T > 0.1, props.isPlaying, 'pop', 0.16);

  const books = [
    { label: 'Hikâye', value: 40, color: MATH_COLORS.blue, growth: showAxes ? Math.max(0.06, bar1T) : 0 },
    { label: 'Bilim', value: 25, color: MATH_COLORS.emerald, growth: showAxes ? Math.max(0.04, bar23T) : 0 },
    { label: 'Macera', value: 35, color: MATH_COLORS.amber, growth: showAxes ? Math.max(0.04, bar23T) : 0 },
  ];

  return (
    <MathStage
      ariaLabel="Sütun Grafiği Nasıl Çalışır?"
      title="Sütun Grafiği Nasıl Çalışır?"
      tag="Sütun Grafiği"
      caption="Sütun yüksekliği = Veri miktarı"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden">
          <div className="text-[17px] font-black text-slate-900 mb-1">
            Okul Kütüphanesinde Tercih Edilen Kitap Türleri
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={640}
              height={330}
              maxY={50}
              yTicks={[0, 10, 20, 30, 40, 50]}
              yLabel="Kitap Sayısı"
              axesProgress={Math.max(0.35, axesT)}
              highlightMax={highlightMax}
              groups={books.map((b) => ({
                label: b.label,
                values: [{ value: b.value, color: b.color, growth: b.growth }],
              }))}
            />
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-4 shadow-sm">
            <div className="text-[15px] font-extrabold text-blue-800 uppercase">Temel Kural</div>
            <div className="text-[20px] font-black text-slate-900 mt-1">
              Sütun yüksekliği = Veri miktarı
            </div>
          </div>

          <CueReveal visible={bar1T > 0.2}>
            <div className="rounded-xl bg-white border-2 border-blue-400 px-4 py-3 flex items-center justify-between">
              <span className="text-[19px] font-extrabold text-blue-900">Hikâye</span>
              <span className="text-[22px] font-black text-slate-900">40</span>
            </div>
          </CueReveal>

          <CueReveal visible={bar23T > 0.2}>
            <div className="space-y-2.5">
              <div className="rounded-xl bg-white border-2 border-emerald-400 px-4 py-3 flex items-center justify-between">
                <span className="text-[19px] font-extrabold text-emerald-900">Bilim</span>
                <span className="text-[22px] font-black text-slate-900">25</span>
              </div>
              <div className="rounded-xl bg-white border-2 border-amber-400 px-4 py-3 flex items-center justify-between">
                <span className="text-[19px] font-extrabold text-amber-900">Macera</span>
                <span className="text-[22px] font-black text-slate-900">35</span>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 04 — DEĞİŞİMİN İZİNİ SÜR (data-visualization) */
export function Scene04LineChartDefinition(props: PreviewSceneProps) {
  const axesT = easeOutCubic(cueProgress(props, 'dört hafta boyunca', 0.05, 0.22, 0.8));
  const p12T = easeOutCubic(cueProgress(props, 'İlk hafta 20, ikinci hafta 30', 0.24, 0.42, 0.8));
  const p34T = easeOutCubic(cueProgress(props, 'Üçüncü hafta 25, dördüncü hafta 40', 0.44, 0.62, 0.8));
  const showLine = hasReachedCue(props, 'çizgilerle birleştiririz', 0.72);
  const lineT = easeOutCubic(cueProgress(props, 'çizgilerle birleştiririz', 0.72, 0.92, 1.3));
  const highlightTrend = hasReachedCue(props, 'arttığını veya azaldığını', 0.88);

  useSceneSfx(showLine, props.isPlaying, 'whoosh', 0.16);

  return (
    <MathStage
      ariaLabel="Değişimin İzini Sür"
      title="Değişimin İzini Sür"
      tag="Çizgi Grafiği"
      caption="Çizginin yönü ve eğimi zaman içindeki artış veya azalışı gösterir"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[17px] font-black text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Haftalık Çözülen Soru Sayısı
            </span>
            {highlightTrend && (
              <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-300 text-blue-900 text-[14px] font-extrabold">
                Artış → Azalış → Artış
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedLineChart
              width={640}
              height={330}
              minY={0}
              maxY={50}
              yTicks={[0, 10, 20, 30, 40, 50]}
              xLabels={['1. Hafta', '2. Hafta', '3. Hafta', '4. Hafta']}
              yLabel="Soru Sayısı"
              axesProgress={Math.max(0.4, axesT)}
              series={[
                {
                  id: 'soru',
                  label: 'Soru Sayısı',
                  color: MATH_COLORS.blue,
                  lineProgress: showLine ? lineT : 0,
                  points: [
                    { value: 20, pointReveal: Math.max(0.4, p12T) },
                    { value: 30, pointReveal: p12T },
                    { value: 25, pointReveal: p34T },
                    { value: 40, pointReveal: p34T },
                  ],
                },
              ]}
            />
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-sm">
            <div className="text-[15px] font-extrabold uppercase text-blue-700">Haftalık Kayıt</div>
            <div className="mt-2.5 space-y-2 text-[18px] font-bold text-slate-800">
              <div className="flex justify-between">
                <span>1. Hafta</span>
                <span className="font-black text-blue-700">20 soru</span>
              </div>
              <div className="flex justify-between">
                <span>2. Hafta</span>
                <span className="font-black text-blue-700">30 soru</span>
              </div>
              <CueReveal visible={p34T > 0.15}>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>3. Hafta</span>
                    <span className="font-black text-amber-700">25 soru</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4. Hafta</span>
                    <span className="font-black text-emerald-700">40 soru</span>
                  </div>
                </div>
              </CueReveal>
            </div>
          </div>

          <CueReveal visible={highlightTrend}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">Eğim = Değişim</div>
              <div className="text-[16px] font-semibold text-emerald-900 mt-1">
                Yukarı eğim artışı, aşağı eğim azalışı gösterir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 05 — KAÇ VERİ GRUBUNU KARŞILAŞTIRIYORUZ? (interface-simulation) */
export function Scene05DualTripleCharts(props: PreviewSceneProps) {
  const showDual = hasReachedCue(props, 'iki ayrı sütun', 0.2);
  const dualGrow = easeOutCubic(cueProgress(props, 'iki ayrı sütun', 0.2, 0.38, 0.8));
  const showTriple = hasReachedCue(props, 'Üç farklı ülkeye', 0.52);
  const tripleGrow = easeOutCubic(cueProgress(props, 'üç sütun kullanırız', 0.65, 0.85, 0.9));

  useSceneSfx(showTriple, props.isPlaying, 'whoosh', 0.18);

  return (
    <MathStage
      ariaLabel="Kaç Veri Grubunu Karşılaştırıyoruz?"
      title="Kaç Veri Grubunu Karşılaştırıyoruz?"
      tag="İkili ve Üçlü Grafikler"
      caption="Grafik adlandırması karşılaştırılan veri grubu sayısına göre yapılır"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: İkili Sütun Grafiği */}
        <div
          className={`col-span-6 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden transition-colors ${
            !showTriple ? 'border-blue-500' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[19px] font-black text-slate-900">İkili Sütun Grafiği</span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[14px] font-extrabold">
              2 Veri Grubu
            </span>
          </div>
          <div className="text-[15px] font-semibold text-slate-600 mb-2">
            Müze Ziyaretçileri (2024 vs 2025)
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={480}
              height={290}
              maxY={500}
              yTicks={[0, 250, 500]}
              groups={[
                {
                  label: 'Yaz',
                  values: [
                    { value: 320, color: MATH_COLORS.blue, growth: showDual ? Math.max(0.1, dualGrow) : 0.6 },
                    { value: 410, color: MATH_COLORS.emerald, growth: showDual ? dualGrow : 0 },
                  ],
                },
                {
                  label: 'Kış',
                  values: [
                    { value: 180, color: MATH_COLORS.blue, growth: showDual ? Math.max(0.1, dualGrow) : 0.6 },
                    { value: 240, color: MATH_COLORS.emerald, growth: showDual ? dualGrow : 0 },
                  ],
                },
              ]}
            />
          </div>
        </div>

        {/* Sağ: Üçlü Sütun Grafiği */}
        <div
          className={`col-span-6 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden transition-all duration-500 ${
            showTriple ? 'border-amber-500 opacity-100' : 'border-slate-200 opacity-35'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[19px] font-black text-slate-900">Üçlü Sütun Grafiği</span>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[14px] font-extrabold">
              3 Veri Grubu
            </span>
          </div>
          <div className="text-[15px] font-semibold text-slate-600 mb-2">
            Üç Farklı Ülkeye Gönderilen Çalışanlar
          </div>
          <div className="flex-1 min-h-0">
            <AnimatedBarChart
              width={480}
              height={290}
              maxY={50}
              yTicks={[0, 25, 50]}
              groups={[
                {
                  label: 'Mühendis',
                  values: [
                    { value: 20, color: MATH_COLORS.blue, growth: showTriple ? Math.max(0.1, tripleGrow) : 0 },
                    { value: 35, color: MATH_COLORS.emerald, growth: showTriple ? Math.max(0.1, tripleGrow) : 0 },
                    { value: 28, color: MATH_COLORS.amber, growth: showTriple ? tripleGrow : 0 },
                  ],
                },
                {
                  label: 'Tasarımcı',
                  values: [
                    { value: 15, color: MATH_COLORS.blue, growth: showTriple ? Math.max(0.1, tripleGrow) : 0 },
                    { value: 25, color: MATH_COLORS.emerald, growth: showTriple ? Math.max(0.1, tripleGrow) : 0 },
                    { value: 40, color: MATH_COLORS.amber, growth: showTriple ? tripleGrow : 0 },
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

/** SAHNE 06 — KİM DAHA FAZLA KİLO ALDI? (macro-focus) */
export function Scene06BabyWeightExample(props: PreviewSceneProps) {
  const showCemreStart = hasReachedCue(props, '3200 gram', 0.22);
  const cemreLineT = easeOutCubic(cueProgress(props, '5600 gramdır', 0.34, 0.5, 0.9));
  const showBugraStart = hasReachedCue(props, '4000 gramdan', 0.52);
  const bugraLineT = easeOutCubic(cueProgress(props, '4800 grama', 0.58, 0.7, 0.9));
  const showThink =
    hasReachedCue(props, 'hangi bebek daha fazla kilo almıştır?', 0.72) &&
    !hasReachedCue(props, 'farka bakmalıyız', 0.9);
  const thinkRem = cueRemainingSec(props, 'farka bakmalıyız', 0.9);
  const thinkProg = clamp01(1 - thinkRem / 2.0);
  const showHint = hasReachedCue(props, 'farka bakmalıyız', 0.9);

  return (
    <MathStage
      ariaLabel="Kim Daha Fazla Kilo Aldı?"
      title="Kim Daha Fazla Kilo Aldı?"
      tag="Örnek Problem"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[92px] flex flex-col justify-between gap-3">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <div className="col-span-7 rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[17px] font-black text-slate-900">
                Bebeklerin 3 Aylık Kütle Değişimi (g)
              </span>
              <div className="flex items-center gap-3 text-[14px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-blue-800">
                  <span className="w-3 h-3 rounded-full bg-blue-600" /> Cemre
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-800">
                  <span className="w-3 h-3 rounded-full bg-amber-600" /> Buğra
                </span>
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <AnimatedLineChart
                width={560}
                height={320}
                minY={2500}
                maxY={6000}
                yTicks={[3000, 4000, 5000, 6000]}
                xLabels={['Başlangıç', '3. Ay']}
                yLabel="Kütle (gram)"
                series={[
                  {
                    id: 'cemre',
                    label: 'Cemre',
                    color: MATH_COLORS.blue,
                    lineProgress: cemreLineT,
                    points: [
                      { value: 3200, pointReveal: showCemreStart ? 1 : 0.7 },
                      { value: 5600, pointReveal: cemreLineT > 0.2 ? 1 : 0 },
                    ],
                  },
                  {
                    id: 'bugra',
                    label: 'Buğra',
                    color: MATH_COLORS.amber,
                    lineProgress: bugraLineT,
                    points: [
                      { value: 4000, pointReveal: showBugraStart ? 1 : 0 },
                      { value: 4800, pointReveal: bugraLineT > 0.2 ? 1 : 0 },
                    ],
                  },
                ]}
              />
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-white border-2 border-blue-400 p-5 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase text-blue-700">1. Veri Grubu</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Cemre Bebek</div>
              <div className="text-[20px] font-bold text-blue-900 mt-1">3200 g → 5600 g</div>
            </div>

            <CueReveal visible={showBugraStart}>
              <div className="rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm">
                <div className="text-[14px] font-extrabold uppercase text-amber-700">2. Veri Grubu</div>
                <div className="text-[22px] font-black text-slate-900 mt-1">Buğra Bebek</div>
                <div className="text-[20px] font-bold text-amber-900 mt-1">4000 g → 4800 g</div>
              </div>
            </CueReveal>

            <CueReveal visible={showHint}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 shadow-sm flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                <span className="text-[18px] font-black text-emerald-950">
                  İpucu: Son değer ile ilk değer arasındaki farka bak!
                </span>
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Hangi bebek daha fazla aldı?" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </MathStage>
  );
}
