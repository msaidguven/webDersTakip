'use client';

import React from 'react';
import { CheckCircle2, Flame, Snowflake, XCircle } from 'lucide-react';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CHEM_COLORS,
  ChemStage,
  CueReveal,
  EquilibriumMolecules,
  ThinkTimerPill,
  useChemSfx,
} from './shared';

/** SAHNE 08 — HOMOJEN VE HETEROJEN DENGE (before-after) */
export function ChemScene08HomogeneousHeterogeneous(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const homoShow = hasReachedCue(props, 'aynı fiziksel fazdaysa', 0.24);
  const heteroShow = hasReachedCue(props, 'farklı bir fiziksel fazdaysa', 0.58);
  const solidGas = hasReachedCue(props, 'katı ve gaz maddelerin', 0.80);

  useChemSfx(heteroShow, props.isPlaying, 'soft-pop', 0.13);

  return (
    <ChemStage
      ariaLabel="Homojen ve Heterojen Denge"
      eyebrow="Bölüm B • Denge Sabiti"
      title="Aynı Fazda mı, Farklı Fazlarda mı?"
      tag="Homojen vs Heterojen"
      caption="Tüm maddeler aynı fazdaysa homojen, en az biri farklı fazdaysa heterojen dengedir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Homojen Denge */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-5 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Homojen Denge</span>
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-300 text-sky-950 text-[14px] font-extrabold">
              Aynı Faz (Gaz)
            </span>
          </div>

          <div className="shrink-0 px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-center text-[20px] font-bold text-sky-950">
            N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g)
          </div>

          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 420 200" className="w-full h-full">
              <EquilibriumMolecules
                boxX={15}
                boxY={15}
                boxW={390}
                boxH={170}
                totalCount={12}
                productRatio={0.45}
                timeSec={props.sceneTime}
                showBonds
              />
            </svg>
          </div>

          <CueReveal visible={homoShow}>
            <div className="text-[15px] font-bold text-slate-700 text-center">
              Bütün maddeler tek bir gaz fazında bulunur.
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Heterojen Denge */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-400 shadow-sm p-5 flex flex-col gap-3 transition-opacity duration-500 ${
            heteroShow ? 'opacity-100' : 'opacity-35'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Heterojen Denge</span>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-950 text-[14px] font-extrabold">
              Farklı Faz (Katı + Gaz)
            </span>
          </div>

          <div className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-center text-[20px] font-bold text-amber-950">
            CaCO<sub>3</sub>(k) ⇌ CaO(k) + CO<sub>2</sub>(g)
          </div>

          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 420 200" className="w-full h-full">
              {/* Katı taban katmanı */}
              <rect x={24} y={142} width={372} height={44} rx={8} fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
              <text x={210} y={169} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0F172A">
                Katı Faz: CaCO₃(k) ve CaO(k)
              </text>
              {/* Üstte gaz molekülleri */}
              <EquilibriumMolecules
                boxX={24}
                boxY={14}
                boxW={372}
                boxH={120}
                totalCount={8}
                productRatio={1}
                timeSec={props.sceneTime}
                productColor={CHEM_COLORS.heat}
              />
            </svg>
          </div>

          <CueReveal visible={solidGas}>
            <div className="text-[15px] font-bold text-slate-700 text-center">
              Katı yüzey ve gaz fazı bir arada bulunur.
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 09 — Kc NEDİR? (data-visualization) */
export function ChemScene09KcDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ratioShow = hasReachedCue(props, 'matematiksel oran', 0.30);
  const numShow = hasReachedCue(props, 'Ürünlerin denge derişimlerinin çarpımını', 0.50);
  const denShow = hasReachedCue(props, 'tepkenlerin denge derişimlerinin çarpımına', 0.68);
  const kcBadge = hasReachedCue(props, 'denge sabiti, yani Kc', 0.84);

  useChemSfx(kcBadge, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Kc Denge Sabiti Nedir"
      eyebrow="Bölüm B • Denge Sabiti"
      title="Denge Sabiti Bize Ne Söyler?"
      tag="Kc Bağıntısı"
      caption="Derişimler türünden denge sabiti (Kc), ürün ve tepken derişimlerinin oranıdır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Sabit Denge Derişimleri */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col justify-center gap-4">
          <div className="text-[18px] font-black text-slate-900">Denge Anında Sabit Derişimler</div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3.5">
            <div className="text-[15px] font-bold text-emerald-950">Ürünler (Pay)</div>
            <div className="text-[22px] font-black text-emerald-900 mt-1">[C] ve [D]</div>
          </div>
          <div className="rounded-xl bg-blue-50 border border-blue-300 p-3.5">
            <div className="text-[15px] font-bold text-blue-950">Tepkenler (Payda)</div>
            <div className="text-[22px] font-black text-blue-900 mt-1">[A] ve [B]</div>
          </div>
        </div>

        {/* Sağ: Kc Formül İnşası */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-teal-400 shadow-sm p-6 flex flex-col items-center justify-center gap-5">
          <CueReveal visible={ratioShow || true}>
            <div className="flex items-center gap-5">
              <div
                className={`text-[44px] font-black transition-all duration-300 ${
                  kcBadge ? 'text-teal-700 scale-105' : 'text-slate-900'
                }`}
              >
                K<sub>c</sub> =
              </div>

              <div className="flex flex-col items-center gap-2">
                <div
                  className={`px-6 py-3 rounded-xl border-2 text-[24px] font-black transition-all duration-300 ${
                    numShow ? 'bg-emerald-50 border-emerald-400 text-emerald-950 opacity-100' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-50'
                  }`}
                >
                  Ürünlerin denge derişimleri
                </div>
                <div className="w-full h-1 bg-slate-700 rounded-full" />
                <div
                  className={`px-6 py-3 rounded-xl border-2 text-[24px] font-black transition-all duration-300 ${
                    denShow ? 'bg-blue-50 border-blue-400 text-blue-950 opacity-100' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-50'
                  }`}
                >
                  Tepkenlerin denge derişimleri
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={kcBadge}>
            <div className="px-5 py-2.5 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[16px] font-extrabold">
              Derişimler türünden denge sabiti (K<sub>c</sub>)
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 10 — Kc BAĞINTISINDA KATSAYILAR (spatial-transformation) */
export function ChemScene10StoichiometricPowers(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const coeffsHighlight = hasReachedCue(props, 'önündeki katsayılar', 0.22);
  const powersMove = hasReachedCue(props, 'üs olarak yazılır', 0.42);
  const acPow = hasReachedCue(props, 'ikinci kuvvete yükseltilir', 0.65);
  const bPow = hasReachedCue(props, 'üssü de bir olur', 0.84);

  useChemSfx(powersMove, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(bPow, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Kc Bağıntısında Katsayılar"
      eyebrow="Bölüm B • Matematiksel Bağıntı"
      title="Tepkime Katsayıları Üs Olur"
      tag="Katsayı → Üs"
      caption="Denge denklemindeki stokiyometrik katsayılar derişimlerin üssüne yazılır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col items-center justify-center gap-6">
        {/* Üst: Tepkime Denklemi */}
        <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-sm px-10 py-5 flex items-center gap-4 text-[38px] font-black text-slate-900">
          <span className={coeffsHighlight ? 'text-blue-700 underline decoration-4' : ''}>2</span>
          <span>A(g) +</span>
          <span className={coeffsHighlight ? 'text-teal-700 underline decoration-4' : ''}>1</span>
          <span>B(g) ⇌</span>
          <span className={coeffsHighlight ? 'text-emerald-700 underline decoration-4' : ''}>2</span>
          <span>C(g)</span>
        </div>

        {/* Alt: Kc İfadesi */}
        <CueReveal visible={powersMove || true}>
          <div className="rounded-2xl bg-white border-2 border-teal-400 shadow-md px-12 py-6 flex items-center gap-6">
            <span className="text-[42px] font-black text-teal-800">
              K<sub>c</sub> =
            </span>
            <div className="flex flex-col items-center gap-2">
              <div className="text-[36px] font-black text-emerald-900">
                [C]<sup className={`text-[24px] ${acPow ? 'text-emerald-600' : 'text-slate-400'}`}>2</sup>
              </div>
              <div className="w-56 h-1 bg-slate-700 rounded-full" />
              <div className="text-[36px] font-black text-blue-900 flex items-center gap-3">
                <span>
                  [A]<sup className={`text-[24px] ${acPow ? 'text-blue-600' : 'text-slate-400'}`}>2</sup>
                </span>
                <span>·</span>
                <span>
                  [B]<sup className={`text-[24px] ${bPow ? 'text-teal-600' : 'text-slate-400'}`}>1</sup>
                </span>
              </div>
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 11 — SAF KATI VE SAF SIVILAR NEDEN YAZILMAZ? (macro-focus) */
export function ChemScene11PureSolidsLiquids(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gasOk = hasReachedCue(props, 'Gaz hâlindeki maddeler', 0.24);
  const aqOk = hasReachedCue(props, 'Sulu çözeltide bulunan maddeler', 0.42);
  const solidNo = hasReachedCue(props, 'Saf katılar ve saf sıvılar', 0.60);
  const constNote = hasReachedCue(props, 'derişimleri sabit kabul edilir', 0.78);

  useChemSfx(solidNo, props.isPlaying, 'soft-alert', 0.13);

  const items = [
    { title: 'Gaz (g)', desc: 'Derişimi değişebilir', included: true, active: gasOk || true },
    { title: 'Sulu Çözelti (suda)', desc: 'Derişimi değişebilir', included: true, active: aqOk },
    { title: 'Saf Katı (k)', desc: 'Derişimi sabit kabul edilir', included: false, active: solidNo },
    { title: 'Saf Sıvı (s)', desc: 'Derişimi sabit kabul edilir', included: false, active: solidNo },
  ];

  return (
    <ChemStage
      ariaLabel="Saf Katı ve Saf Sıvılar Kc Bağıntısına Yazılmaz"
      eyebrow="Bölüm B • Yazım Kuralı"
      title="Her Madde Kc Bağıntısına Girmez"
      tag="Gaz & Suda: Dahil"
      caption="Gaz ve sulu çözeltiler Kc bağıntısına alınır; saf katı ve saf sıvılar alınmaz"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-5">
        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4">
          {items.map((item, idx) => (
            <CueReveal key={item.title} visible={idx === 0 || item.active}>
              <div
                className={`h-full rounded-2xl bg-white border-2 p-5 flex flex-col items-center justify-center gap-3 shadow-sm ${
                  item.included ? 'border-emerald-400' : 'border-rose-300'
                }`}
              >
                {item.included ? (
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                ) : (
                  <XCircle className="w-10 h-10 text-rose-600" />
                )}
                <div className="text-[20px] font-black text-slate-900 text-center">{item.title}</div>
                <div className="text-[14px] font-semibold text-slate-600 text-center">{item.desc}</div>
                <span
                  className={`px-3 py-1 rounded-full text-[13px] font-extrabold ${
                    item.included
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-300'
                      : 'bg-rose-50 text-rose-900 border border-rose-300'
                  }`}
                >
                  {item.included ? 'Bağıntıya DAHİL' : 'Bağıntıya HARİÇ'}
                </span>
              </div>
            </CueReveal>
          ))}
        </div>

        <CueReveal visible={constNote}>
          <div className="rounded-2xl bg-slate-100 border border-slate-300 px-6 py-3.5 text-center text-[18px] font-bold text-slate-900">
            Örnek: C(k) + H<sub>2</sub>O(g) ⇌ CO(g) + H<sub>2</sub>(g) &nbsp;→&nbsp; K<sub>c</sub> = ([CO]·[H<sub>2</sub>]) / [H<sub>2</sub>O]
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 12 — Kc DEĞERİNİ NELER DEĞİŞTİRİR? (knowledge-challenge) */
export function ChemScene12KcTemperatureOnly(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const volChange = hasReachedCue(props, 'hacmini artırdık', 0.16);
  const answerShow = hasReachedCue(props, 'Hayır', 0.48);
  const tempOnly = hasReachedCue(props, 'tek faktör sıcaklıktır', 0.72);
  const remSec = cueRemainingSec(props, 'Hayır', 0.48);
  const showTimer = hasReachedCue(props, 'Peki Kc değeri de değişir mi', 0.25) && !answerShow && remSec > 0;

  useChemSfx(answerShow, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Kc Değerini Değiştiren Tek Faktör Sıcaklıktır"
      eyebrow="Bölüm B • Kavram Kontrolü"
      title="Kc Değişir mi?"
      tag="Yalnızca Sıcaklık"
      caption="Derişim ve hacim değişimi denge konumunu etkiler; Kc değerini yalnızca sıcaklık değiştirir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="px-5 py-2.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 text-[20px] font-black">
            Soru: Derişim veya hacim değişirse K<sub>c</sub> değeri değişir mi?
          </div>
          {showTimer && <ThinkTimerPill active remainingSec={remSec} label="Düşün" />}
        </div>

        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5">
          <div className="rounded-2xl bg-white border-2 border-slate-300 p-5 flex flex-col items-center justify-center gap-2 shadow-sm">
            <span className="text-[20px] font-black text-slate-900">Derişim Değişimi</span>
            <CueReveal visible={answerShow}>
              <span className="px-4 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-900 text-[16px] font-extrabold">
                K<sub>c</sub> Değişmez
              </span>
            </CueReveal>
          </div>

          <div
            className={`rounded-2xl bg-white border-2 p-5 flex flex-col items-center justify-center gap-2 shadow-sm transition-all ${
              volChange ? 'border-teal-400' : 'border-slate-300'
            }`}
          >
            <span className="text-[20px] font-black text-slate-900">Hacim Değişimi</span>
            <CueReveal visible={answerShow}>
              <span className="px-4 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-900 text-[16px] font-extrabold">
                K<sub>c</sub> Değişmez
              </span>
            </CueReveal>
          </div>

          <div
            className={`rounded-2xl bg-white border-2 p-5 flex flex-col items-center justify-center gap-2 shadow-sm transition-all ${
              tempOnly ? 'border-orange-500 bg-orange-50/40' : 'border-slate-300'
            }`}
          >
            <div className="flex items-center gap-2 text-[20px] font-black text-slate-900">
              <Flame className="w-5 h-5 text-orange-600" />
              <Snowflake className="w-5 h-5 text-sky-600" />
              <span>Sıcaklık Değişimi</span>
            </div>
            <CueReveal visible={tempOnly}>
              <span className="px-4 py-1.5 rounded-full bg-orange-100 border border-orange-400 text-orange-950 text-[16px] font-black">
                K<sub>c</sub> DEĞİŞİR!
              </span>
            </CueReveal>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}
