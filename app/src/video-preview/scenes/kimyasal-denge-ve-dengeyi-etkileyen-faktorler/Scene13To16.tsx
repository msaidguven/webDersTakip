'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Scale } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { StagePointerCursor } from '../../kit';
import { ChemStage, CueReveal, n2, useChemSfx } from './shared';

/** SAHNE 13 — Qc NEDİR? (interface-simulation) */
export function ChemScene13QcDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fieldsOpen = hasReachedCue(props, 'herhangi bir anındaki derişim', 0.20);
  const sameForm = hasReachedCue(props, 'Kc ile aynı matematiksel biçimde', 0.42);
  const instantVals = hasReachedCue(props, 'o andaki derişimleri kullanan', 0.58);
  const qcLabel = hasReachedCue(props, 'tepkime oranı, yani Qc', 0.74);
  const compareStep = hasReachedCue(props, 'Kc ile karşılaştırarak', 0.88);
  const cursorT = easeOutCubic(cueProgress(props, 'o andaki derişimleri kullanan', 0.45, 0.75, 1.5));

  useChemSfx(qcLabel, props.isPlaying, 'soft-pop', 0.13);

  return (
    <ChemStage
      ariaLabel="Qc Tepkime Oranı Nedir"
      eyebrow="Bölüm C • Tepkime Oranı"
      title="Sistem Şu Anda Dengede mi?"
      tag="Qc vs Kc"
      caption="Qc, sistemin herhangi bir anındaki derişimlerle hesaplanan tepkime oranıdır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Laboratuvar Hesaplama Arayüzü */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col justify-center gap-4 relative">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-[19px] font-black text-slate-900">Anlık Derişim Analiz Paneli</span>
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[13px] font-bold">
              t = herhangi bir an
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <div className="text-[14px] font-bold text-blue-950">Anlık [Tepken]</div>
              <div className="text-[28px] font-black text-blue-900 mt-1">
                {fieldsOpen ? '0,50 M' : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="text-[14px] font-bold text-emerald-950">Anlık [Ürün]</div>
              <div className="text-[28px] font-black text-emerald-900 mt-1">
                {instantVals ? '1,00 M' : '—'}
              </div>
            </div>
          </div>

          <CueReveal visible={sameForm}>
            <div className="rounded-xl bg-slate-50 border border-slate-300 p-4 flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-900">
                Q<sub>c</sub> = [Ürün]<sub>t</sub> / [Tepken]<sub>t</sub>
              </span>
              <span className="text-[22px] font-black text-teal-700">
                {qcLabel ? 'Qc = 2,00' : '...'}
              </span>
            </div>
          </CueReveal>

          {!thumbnail && (
            <StagePointerCursor
              x={n2(140 + cursorT * 260)}
              y={n2(115 + cursorT * 85)}
              opacity={fieldsOpen && !compareStep ? 1 : 0}
              clicking={instantVals}
            />
          )}
        </div>

        {/* Sağ: Karşılaştırma Paneli */}
        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-blue-300 p-5 shadow-sm">
            <div className="text-[15px] font-bold text-blue-950">Bilinen Denge Sabiti</div>
            <div className="text-[30px] font-black text-blue-900 mt-1">K<sub>c</sub> (Denge Anı)</div>
          </div>
          <CueReveal visible={qcLabel}>
            <div className="rounded-2xl bg-white border-2 border-teal-400 p-5 shadow-sm">
              <div className="text-[15px] font-bold text-teal-950">Anlık Tepkime Oranı</div>
              <div className="text-[30px] font-black text-teal-800 mt-1">Q<sub>c</sub> (Şu An)</div>
            </div>
          </CueReveal>
          <CueReveal visible={compareStep}>
            <div className="rounded-xl bg-teal-600 text-white px-4 py-3 text-center text-[16px] font-extrabold">
              Q<sub>c</sub> ile K<sub>c</sub> karşılaştırılarak yön belirlenir
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 14 — Qc = Kc (data-visualization) */
export function ChemScene14QcEqualsKc(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eqReached = hasReachedCue(props, 'Kc değerine eşitse', 0.25);
  const balanced = hasReachedCue(props, 'sistem dengededir', 0.42);
  const sameRate = hasReachedCue(props, 'tepkime hızları eşittir', 0.70);

  useChemSfx(balanced, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Qc Eşittir Kc"
      eyebrow="Bölüm C • Denge Durumu"
      title="Sistem Dengedeyse"
      tag="Qc = Kc"
      caption="Qc = Kc olduğunda sistem dengededir; ileri ve geri hızlar eşittir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col items-center justify-center gap-6">
        <div className="w-full max-w-[780px] rounded-2xl bg-white border-2 border-emerald-400 shadow-md p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-[26px] font-black text-emerald-900">
              <Scale className="w-8 h-8 text-emerald-600" />
              <span>Q<sub>c</sub> = K<sub>c</sub></span>
            </div>
            <CueReveal visible={balanced}>
              <span className="px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-950 text-[16px] font-black flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                Sistem Dengede
              </span>
            </CueReveal>
          </div>

          {/* Eşitlik Çubuğu */}
          <div className="relative h-14 rounded-xl bg-slate-100 border border-slate-200 flex items-center px-6">
            <div
              className="h-3 rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: eqReached ? '50%' : '35%' }}
            />
            <div className="w-4 h-9 rounded bg-slate-700 mx-2" />
            <div className="text-[16px] font-black text-slate-900 ml-2">
              K<sub>c</sub> Hedef Çizgisi
            </div>
          </div>

          <CueReveal visible={sameRate}>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-center text-[16px] font-bold text-emerald-950">
                v<sub>ileri</sub> = v<sub>geri</sub>
              </div>
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-center text-[16px] font-bold text-sky-950">
                Derişimler sabit kalır
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 15 — Qc < Kc (process-flow) */
export function ChemScene15QcLessThanKc(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const riseStep = hasReachedCue(props, "büyüyerek Kc'ye ulaşması", 0.44);
  const prodUp = hasReachedCue(props, 'ürün derişimlerinin artması', 0.62);
  const fwdArrow = hasReachedCue(props, 'ürünler yönüne ilerler', 0.84);

  useChemSfx(fwdArrow, props.isPlaying, 'correct', 0.14);

  const barHeight = riseStep ? 78 : 34;

  return (
    <ChemStage
      ariaLabel="Qc Küçüktür Kc"
      eyebrow="Bölüm C • Yön Tahmini"
      title="Ürün Oluşumu Yönünde İlerleme"
      tag="Qc < Kc"
      caption="Qc < Kc ise sistem dengeye ulaşmak için ürünler (ileri) yönüne ilerler"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col justify-between">
          <div className="text-[20px] font-black text-slate-900">Q<sub>c</sub> ve K<sub>c</sub> Seviyesi</div>
          <div className="flex-1 flex items-end justify-center gap-12 py-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 rounded-t-xl bg-sky-500 transition-all duration-700" style={{ height: `${barHeight * 2}px` }} />
              <span className="text-[18px] font-black text-sky-950">Q<sub>c</sub></span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 rounded-t-xl bg-emerald-600" style={{ height: '156px' }} />
              <span className="text-[18px] font-black text-emerald-950">K<sub>c</sub></span>
            </div>
          </div>
          <div className="text-center text-[18px] font-black text-sky-900">
            Q<sub>c</sub> &lt; K<sub>c</sub> → Q<sub>c</sub> büyümeli
          </div>
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col justify-center gap-4">
          <CueReveal visible={prodUp}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 text-emerald-950">
              <div className="text-[20px] font-black">[Ürünler] Artar, [Tepkenler] Azalır</div>
              <div className="text-[15px] font-semibold mt-1">
                Pay büyüdükçe ve payda küçüldükçe Q<sub>c</sub> değeri K<sub>c</sub> değerine eşitlenir.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={fwdArrow}>
            <div className="rounded-2xl bg-blue-600 text-white p-5 flex items-center justify-center gap-3 shadow-md">
              <span className="text-[22px] font-black">Tepkime Ürünler Yönüne İlerler</span>
              <ArrowRight className="w-7 h-7" />
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 16 — Qc > Kc (process-flow) */
export function ChemScene16QcGreaterThanKc(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dropStep = hasReachedCue(props, "küçülerek Kc'ye ulaşması", 0.45);
  const reactUp = hasReachedCue(props, 'Tepkenler yeniden oluşur', 0.72);
  const revArrow = hasReachedCue(props, 'tepkenler yönüne ilerler', 0.86);

  useChemSfx(revArrow, props.isPlaying, 'correct', 0.14);

  const barHeight = dropStep ? 68 : 108;

  return (
    <ChemStage
      ariaLabel="Qc Büyüktür Kc"
      eyebrow="Bölüm C • Yön Tahmini"
      title="Tepkenler Yönünde İlerleme"
      tag="Qc > Kc"
      caption="Qc > Kc ise fazla ürünler tüketilir ve sistem tepkenler (geri) yönüne ilerler"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col justify-between">
          <div className="text-[20px] font-black text-slate-900">Q<sub>c</sub> ve K<sub>c</sub> Seviyesi</div>
          <div className="flex-1 flex items-end justify-center gap-12 py-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 rounded-t-xl bg-orange-500 transition-all duration-700" style={{ height: `${barHeight * 1.7}px` }} />
              <span className="text-[18px] font-black text-orange-950">Q<sub>c</sub></span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 rounded-t-xl bg-emerald-600" style={{ height: '115px' }} />
              <span className="text-[18px] font-black text-emerald-950">K<sub>c</sub></span>
            </div>
          </div>
          <div className="text-center text-[18px] font-black text-orange-900">
            Q<sub>c</sub> &gt; K<sub>c</sub> → Q<sub>c</sub> küçülmeli
          </div>
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col justify-center gap-4">
          <CueReveal visible={reactUp}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-5 text-orange-950">
              <div className="text-[20px] font-black">[Ürünler] Azalır, [Tepkenler] Artar</div>
              <div className="text-[15px] font-semibold mt-1">
                Ürünler tüketilerek tepkenlere dönüşür ve Q<sub>c</sub> değeri K<sub>c</sub> değerine iner.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={revArrow}>
            <div className="rounded-2xl bg-orange-600 text-white p-5 flex items-center justify-center gap-3 shadow-md">
              <ArrowLeft className="w-7 h-7" />
              <span className="text-[22px] font-black">Tepkime Tepkenler Yönüne İlerler</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
