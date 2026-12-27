'use client';

import React from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, FractionDisplay, MathStage, PhotoCard, useSceneSfx } from './shared';

/** SAHNE 28 — OLMAMA OLASILIĞI (process-flow) */
export function Scene28ComplementProbability(props: PreviewSceneProps) {
  const showSplit = hasReachedCue(props, 'toplamı daima birdir.', 0.25);
  const showFormula = hasReachedCue(props, 'birden A’nın olasılığını çıkarırız.', 0.55);
  const showResult = hasReachedCue(props, 'A olayının olmama olasılığıdır.', 0.8);
  useSceneSfx(showResult, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Bir Olayın Gerçekleşmemesi" title="Bir Olayın Gerçekleşmemesi" tag="Olmama Olasılığı">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-7">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between text-[20px] font-black text-slate-900">
            <span>Bütün = 1</span>
            <span>P(A) + P(A olmama) = 1</span>
          </div>

          <div className="h-[74px] w-full rounded-2xl overflow-hidden border-2 border-slate-300 flex">
            <div
              className="h-full bg-blue-600 text-white flex items-center justify-center text-[22px] font-black transition-all duration-700"
              style={{ width: showSplit ? '38%' : '50%' }}
            >
              A Olması: P(A)
            </div>
            <div
              className="h-full bg-amber-500 text-slate-950 flex items-center justify-center text-[22px] font-black transition-all duration-700"
              style={{ width: showSplit ? '62%' : '50%' }}
            >
              A Olmaması: 1 − P(A)
            </div>
          </div>
        </div>

        <CueReveal visible={showFormula || showResult}>
          <div className="rounded-2xl bg-blue-600 text-white px-8 py-5 flex items-center justify-center gap-5 text-[28px] font-black shadow-md">
            <span>P(A olmama) = 1 − P(A)</span>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 29 — SARI OLMAMA OLASILIĞI PROBLEMI (knowledge-challenge) */
export function Scene29YellowComplementProblem(props: PreviewSceneProps) {
  const showQuestion = hasReachedCue(props, 'sarı olmama olasılığı kaçtır?', 0.42);
  const showHint = hasReachedCue(props, 'toplamının bir olduğunu biliyoruz.', 0.72);
  useSceneSfx(showQuestion, props.isPlaying, 'pop', 0.18);

  return (
    <MathStage ariaLabel="Sarı Olmama Olasılığı Kaçtır?" title="Sarı Olmama Olasılığı Kaçtır?" tag="Örnek Problem">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/glass-marbles.jpg`}
          alt="Bilye torbası"
          label="Bilye Torbası"
          sublabel="Sarı bilyeler ve diğerleri"
          className="col-span-5"
          imgClassName="object-cover"
        />

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="rounded-3xl bg-white border-2 border-amber-400 p-7 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-[16px] font-extrabold uppercase text-amber-700">Verilen Bilgi</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">P(Sarı) =</div>
            </div>
            <FractionDisplay numerator={4} denominator={11} size="xl" color="text-amber-900" barColor="bg-amber-900" />
          </div>

          <CueReveal visible={showQuestion}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-6 flex items-center justify-between">
              <span className="text-[24px] font-black text-blue-950">P(Sarı değil) = ?</span>
              {showHint && (
                <span className="px-4 py-2 rounded-xl bg-blue-600 text-white text-[17px] font-bold">
                  P(Sarı) + P(Sarı değil) = 1
                </span>
              )}
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 30 — SARI OLMAMA OLASILIĞININ ÇÖZÜMÜ (macro-focus) */
export function Scene30YellowComplementSolution(props: PreviewSceneProps) {
  const showStep1 = hasReachedCue(props, 'Bir, on bir bölü on birdir.', 0.25);
  const showStep2 = hasReachedCue(props, 'payları çıkarabiliriz.', 0.52);
  const showStep3 = hasReachedCue(props, 'sarı olmama olasılığı on birde yedidir.', 0.78);

  useSceneSfx(showStep1, props.isPlaying, 'pop', 0.16);
  useSceneSfx(showStep3, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Kesirle Çözüm" title="Kesirle Çözüm" tag="Adım Adım İşlem">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-5">
        <div className="rounded-2xl bg-white border-2 border-slate-300 px-8 py-5 flex items-center justify-center gap-6 shadow-sm">
          <span className="text-[40px] font-black text-slate-900">1</span>
          <span className="text-[36px] font-black text-slate-600">−</span>
          <FractionDisplay numerator={4} denominator={11} size="lg" />
        </div>

        <CueReveal visible={showStep1}>
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 px-8 py-5 flex items-center justify-center gap-6 shadow-sm">
            <FractionDisplay numerator={11} denominator={11} size="lg" color="text-blue-900" barColor="bg-blue-900" />
            <span className="text-[36px] font-black text-blue-900">−</span>
            <FractionDisplay numerator={4} denominator={11} size="lg" color="text-blue-900" barColor="bg-blue-900" />
            {showStep2 && (
              <>
                <span className="text-[36px] font-black text-blue-900">=</span>
                <FractionDisplay
                  numerator="11 − 4"
                  denominator={11}
                  size="lg"
                  color="text-blue-900"
                  barColor="bg-blue-900"
                />
              </>
            )}
          </div>
        </CueReveal>

        <CueReveal visible={showStep3}>
          <div className="rounded-2xl bg-emerald-600 text-white px-8 py-5 flex items-center justify-center gap-6 shadow-md">
            <span className="text-[26px] font-black">Sarı Olmama Olasılığı =</span>
            <FractionDisplay numerator={7} denominator={11} size="lg" color="text-white" barColor="bg-white" />
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 31 — ÖNEMLİ DİKKAT: BİLEŞİK KESİR (before-after) */
export function Scene31ProbabilityFractionWarning(props: PreviewSceneProps) {
  const showInvalid = hasReachedCue(props, 'birden büyük bir kesir', 0.45);
  useSceneSfx(showInvalid, props.isPlaying, 'wrong', 0.18);

  return (
    <MathStage ariaLabel="Olasılık Değeri Birden Büyük Olamaz" title="Olasılık Değeri Birden Büyük Olamaz" tag="Önemli Dikkat">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-2 gap-8">
          <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-400 p-7 flex flex-col items-center gap-4 shadow-sm">
            <div className="inline-flex items-center gap-2 text-[20px] font-black text-emerald-900">
              <CheckCircle2 className="w-6 h-6" /> Uygun Kesir (0 ile 1 arasında)
            </div>
            <FractionDisplay numerator={3} denominator={4} size="xl" color="text-emerald-950" barColor="bg-emerald-950" />
            <div className="text-[18px] font-bold text-emerald-800">Pay &lt; Payda → 0 ≤ 3/4 ≤ 1</div>
          </div>

          <div
            className="rounded-3xl bg-rose-50 border-2 border-rose-400 p-7 flex flex-col items-center gap-4 shadow-sm transition-opacity duration-500"
            style={{ opacity: showInvalid ? 1 : 0.35 }}
          >
            <div className="inline-flex items-center gap-2 text-[20px] font-black text-rose-900">
              <XCircle className="w-6 h-6" /> Olasılık Değeri Olamaz!
            </div>
            <FractionDisplay numerator={5} denominator={4} size="xl" color="text-rose-950" barColor="bg-rose-950" />
            <div className="text-[18px] font-bold text-rose-800">5/4 &gt; 1 (Sınır dışına taşar)</div>
          </div>
        </div>

        <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-6 py-4 flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0" />
          <span className="text-[20px] font-bold text-amber-950">
            Sonucu yazarken mutlaka 0 ≤ P(A) ≤ 1 sınırları içinde olduğunu kontrol etmeliyiz.
          </span>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 32 — OLASILIK FORMÜLÜ (macro-focus) */
export function Scene32SimpleProbabilityFormula(props: PreviewSceneProps) {
  const showNum = hasReachedCue(props, 'Pay kısmına istediğimiz olayın çıktı sayısını yazarız.', 0.25);
  const showDen = hasReachedCue(props, 'Payda kısmına deneydeki bütün olası çıktıların sayısını yazarız.', 0.55);
  const showDone = hasReachedCue(props, 'bütün çıktıların sayısına bölünmesiyle bulunur.', 0.8);
  useSceneSfx(showDone, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Basit Olayın Olma Olasılığı" title="Basit Olayın Olma Olasılığı" tag="Bölüm F · Ana Formül">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col items-center justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-blue-600 px-14 py-10 shadow-lg flex items-center gap-8">
          <div className="text-[48px] font-black text-blue-700">P(A) =</div>
          <div className="flex flex-col items-center">
            <div
              className="px-6 py-3 rounded-2xl text-[30px] font-black transition-all duration-500"
              style={{
                backgroundColor: showNum ? '#DBEAFE' : '#F1F5F9',
                color: '#1E3A8A',
              }}
            >
              İstenen çıktı sayısı
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full my-3" />
            <div
              className="px-6 py-3 rounded-2xl text-[30px] font-black transition-all duration-500"
              style={{
                backgroundColor: showDen ? '#ECFDF5' : '#F1F5F9',
                color: '#065F46',
              }}
            >
              Tüm çıktıların sayısı
            </div>
          </div>
        </div>

        <CueReveal visible={showDone}>
          <div className="text-[22px] font-extrabold text-slate-700">
            İstenen çıktı sayısını, deneydeki bütün çıktıların sayısına böleriz.
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 33 — OLASILIK HESAPLAMA ADIMLARI (process-flow) */
export function Scene33ProbabilityCalculationSteps(props: PreviewSceneProps) {
  const step1 = hasReachedCue(props, 'Birinci adımda', 0.08);
  const step2 = hasReachedCue(props, 'İkinci adımda', 0.34);
  const step3 = hasReachedCue(props, 'Üçüncü adımda', 0.6);
  const step4 = hasReachedCue(props, 'en sade hâline getiririz.', 0.84);
  const lineT = easeOutCubic(cueProgress(props, 'İkinci adımda', 0.25, 0.85, 1.5));

  useSceneSfx(step4, props.isPlaying, 'correct', 0.18);

  const steps = [
    { num: '1', title: 'İstenen Çıktıları Say', desc: 'Olayı sağlayan durumları belirle', visible: step1 || true },
    { num: '2', title: 'Bütün Çıktıları Say', desc: 'Deneydeki toplam durumu bul', visible: step2 },
    { num: '3', title: 'Kesri Yaz ve Sadeleştir', desc: 'Paya isteneni, paydaya toplamı yaz', visible: step3 || step4 },
  ];

  return (
    <MathStage ariaLabel="Üç Hesaplama Adımı" title="Üç Hesaplama Adımı" tag="Çözüm Stratejisi">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 gap-6 items-stretch">
          {steps.map((s, i) => (
            <CueReveal key={s.num} visible={s.visible}>
              <div className="h-full rounded-3xl bg-white border-2 border-blue-200 p-7 flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="w-12 h-12 rounded-2xl bg-blue-600 text-white text-[24px] font-black flex items-center justify-center">
                    {s.num}
                  </span>
                  {i < 2 && <ArrowRight className="w-6 h-6 text-blue-400" />}
                </div>
                <div className="mt-5">
                  <div className="text-[24px] font-black text-slate-900">{s.title}</div>
                  <div className="text-[18px] font-semibold text-slate-600 mt-2">{s.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>

        <div className="rounded-2xl bg-blue-50 border border-blue-200 px-6 py-4 flex items-center justify-center gap-4 text-[19px] font-black text-blue-950">
          <span>Adım 1: İstenen</span>
          <ArrowRight className="w-5 h-5 text-blue-600" />
          <span>Adım 2: Toplam</span>
          <ArrowRight className="w-5 h-5 text-blue-600" />
          <span>Adım 3: Sadeleştir ({Math.round(lineT * 100)}%)</span>
        </div>
      </div>
    </MathStage>
  );
}
