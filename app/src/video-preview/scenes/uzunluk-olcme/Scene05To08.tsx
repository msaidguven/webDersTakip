'use client';

import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, MathStage, r2 } from './shared';
import { UnitStaircaseSvg } from './MotionWidgets';

/** SAHNE 05 — Uzunluk Birimlerinin Sıralanışı (process-flow) */
export function UzunlukScene05(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kmHmCue = hasReachedCue(props, 'kilometre, hektometre', 0.2);
  const damMCue = hasReachedCue(props, 'dekametre, metre', 0.34);
  const subCue = hasReachedCue(props, 'desimetre, santimetre ve milimetredir', 0.48);
  const centerCue = hasReachedCue(props, 'Metre tam ortadadır', 0.62);
  const dirCue = hasReachedCue(props, 'Solunda daha büyük birimler', 0.74);

  const units = [
    { sym: 'km', name: 'Kilometre', visible: kmHmCue, group: 'upper' },
    { sym: 'hm', name: 'Hektometre', visible: kmHmCue, group: 'upper' },
    { sym: 'dam', name: 'Dekametre', visible: damMCue, group: 'upper' },
    { sym: 'm', name: 'Metre', visible: true, group: 'base' },
    { sym: 'dm', name: 'Desimetre', visible: subCue, group: 'lower' },
    { sym: 'cm', name: 'Santimetre', visible: subCue, group: 'lower' },
    { sym: 'mm', name: 'Milimetre', visible: subCue, group: 'lower' },
  ];

  return (
    <MathStage
      ariaLabel="Uzunluk birimlerinin büyükten küçüğe sırası"
      title="Birimlerin Büyükten Küçüğe Sırası"
      rightTag="7 Uzunluk Birimi"
      caption={subCue ? 'km → hm → dam → m → dm → cm → mm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-6">
        {/* Yatay eksen üzerinde kayarak yerleşen 7 basamak */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-extrabold text-amber-900">
              ← Daha Büyük Birimler
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[13px] font-extrabold text-blue-900">
              Merkez: Metre (m)
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[13px] font-extrabold text-emerald-900">
              Daha Küçük Birimler →
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-center">
            {units.map((u) => {
              const isMeter = u.sym === 'm';
              const cardStyle = isMeter
                ? 'bg-blue-600 text-white border-blue-700 shadow-lg scale-105'
                : u.group === 'upper'
                  ? 'bg-amber-50 text-amber-950 border-amber-300'
                  : 'bg-emerald-50 text-emerald-950 border-emerald-300';
              return (
                <div
                  key={u.sym}
                  className={`rounded-2xl border-2 p-4 text-center transition-all duration-500 ${cardStyle} ${
                    u.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="text-[30px] font-black">{u.sym}</div>
                  <div
                    className={`text-[13px] font-bold mt-1 ${
                      isMeter ? 'text-blue-100' : 'text-slate-700'
                    }`}
                  >
                    {u.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Alt bilgi bandı */}
        <div className="grid grid-cols-2 gap-4">
          <CueReveal visible={centerCue}>
            <div className="rounded-xl bg-blue-50 border border-blue-300 p-4 text-[16px] font-bold text-blue-950">
              Metre (m) sıralamanın tam ortasındadır.
            </div>
          </CueReveal>
          <CueReveal visible={dirCue}>
            <div className="rounded-xl bg-white/95 border border-slate-200 p-4 text-[16px] font-bold text-slate-800">
              Bu sıralama, dönüşüm yaparken yönümüzü belirler.
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 06 — Alt Basamağa Geçerken Çarpma (spatial-transformation) */
export function UzunlukScene06(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoStepsCue = hasReachedCue(props, 'iki basamak aşağı ineriz', 0.22);
  const multCue = hasReachedCue(props, '10 ile çarpılır', 0.36);
  const step1Cue = hasReachedCue(props, '1 sayısı 10 olur', 0.50);
  const step2Cue = hasReachedCue(props, '10 sayısı 100 olur', 0.66);
  const resultCue = hasReachedCue(props, '100 santimetre', 0.82);

  const hopP = easeOutCubic(
    cueProgress(props, 'iki basamak aşağı ineriz', 0.22, 0.85, 2.5)
  );

  return (
    <MathStage
      ariaLabel="Alt basamağa geçerken çarpma sahnesi"
      title="Küçük Birime Geçerken Ne Olur?"
      rightTag="Alt Basamak = ×10"
      caption={resultCue ? 'Alt basamak = ×10 · 1 m = 100 cm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 shrink-0">
          <UnitStaircaseSvg
            fromUnit="m"
            toUnit="cm"
            hopProgress={hopP}
            mode="down"
            valueLabels={['1 m', '10 dm', '100 cm']}
            className="w-full h-[215px]"
          />
        </div>

        {/* Adım adım dönüşüm hareketi */}
        <div className="grid grid-cols-3 gap-3 items-stretch">
          <div className="rounded-xl bg-white/95 border-2 border-blue-400 shadow-sm p-3 flex flex-col justify-center">
            <span className="text-[12px] font-extrabold uppercase tracking-wider text-blue-800">
              Başlangıç
            </span>
            <div className="text-[28px] font-black text-slate-900">1 m</div>
          </div>

          <CueReveal visible={step1Cue || multCue} className="flex">
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 shadow-sm p-3 flex flex-col justify-center w-full">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-900">
                  1. Adım (m → dm)
                </span>
                <ArrowDownRight className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="text-[24px] font-black text-emerald-950">1 × 10 = 10 dm</div>
            </div>
          </CueReveal>

          <CueReveal visible={step2Cue || resultCue} className="flex">
            <div className="rounded-xl bg-emerald-100 border-2 border-emerald-500 shadow-sm p-3 flex flex-col justify-center w-full">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-950">
                  2. Adım (dm → cm)
                </span>
                <ArrowDownRight className="w-4 h-4 text-emerald-800" />
              </div>
              <div className="text-[24px] font-black text-emerald-950">10 × 10 = 100 cm</div>
            </div>
          </CueReveal>
        </div>

        {twoStepsCue && (
          <div className="rounded-xl bg-blue-50 border border-blue-200 px-5 py-2 text-center text-[15px] font-bold text-blue-950 shrink-0">
            Daha küçük bir birime geçerken aynı uzunluğun sayısal değeri büyür.
          </div>
        )}
      </div>
    </MathStage>
  );
}

/** SAHNE 07 — Üst Basamağa Geçerken Bölme (before-after) */
export function UzunlukScene07(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const upCue = hasReachedCue(props, 'iki basamak yukarı çıkarız', 0.22);
  const divCue = hasReachedCue(props, "10'a böleriz", 0.36);
  const step1Cue = hasReachedCue(props, '100, 10 olur', 0.50);
  const step2Cue = hasReachedCue(props, '10, 1 olur', 0.66);
  const finalCue = hasReachedCue(props, '1 metreye eşit', 0.82);

  const hopUpP = easeOutCubic(
    cueProgress(props, 'iki basamak yukarı çıkarız', 0.22, 0.85, 2.5)
  );

  return (
    <MathStage
      ariaLabel="Üst basamağa geçerken bölme sahnesi"
      title="Büyük Birime Geçerken Ne Olur?"
      rightTag="Üst Basamak = ÷10"
      caption={finalCue ? 'Üst basamak = ÷10 · 100 cm = 1 m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 shrink-0">
          <UnitStaircaseSvg
            fromUnit="cm"
            toUnit="m"
            hopProgress={hopUpP}
            mode="up"
            valueLabels={['100 cm', '10 dm', '1 m']}
            className="w-full h-[215px]"
          />
        </div>

        <div className="grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-4 rounded-xl bg-white/95 border-2 border-amber-400 shadow-sm p-3 text-center flex flex-col justify-center">
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-amber-800">
              Başlangıç Değeri
            </div>
            <div className="text-[28px] font-black text-slate-900">100 cm</div>
          </div>

          <div className="col-span-4 flex flex-col justify-center gap-2">
            <CueReveal visible={step1Cue || divCue}>
              <div className="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 flex items-center justify-between">
                <span className="text-[12px] font-extrabold text-amber-900">1. Adım</span>
                <span className="text-[17px] font-black text-amber-950">100 ÷ 10 = 10 dm</span>
              </div>
            </CueReveal>
            <CueReveal visible={step2Cue}>
              <div className="rounded-xl bg-amber-100 border border-amber-400 px-3 py-2 flex items-center justify-between">
                <span className="text-[12px] font-extrabold text-amber-950">2. Adım</span>
                <span className="text-[17px] font-black text-amber-950">10 ÷ 10 = 1 m</span>
              </div>
            </CueReveal>
            {!step1Cue && !divCue && (
              <div className="flex items-center justify-center py-2 text-amber-700">
                <ArrowUpRight className="w-8 h-8" />
              </div>
            )}
          </div>

          <div
            className={`col-span-4 rounded-xl border-2 shadow-sm p-3 text-center flex flex-col justify-center transition-all duration-500 ${
              finalCue
                ? 'opacity-100 border-emerald-500 bg-emerald-50'
                : 'opacity-100 border-slate-300 bg-slate-50'
            }`}
          >
            <div className="text-[12px] font-extrabold uppercase tracking-wider text-emerald-800">
              {upCue ? 'Hedef (2 basamak yukarı)' : 'Hedef Birim'}
            </div>
            <div className="text-[28px] font-black text-slate-900">
              {finalCue ? '1 m' : '? m'}
            </div>
          </div>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 08 — Bir Metre Kaç Birimdir? (data-visualization) */
export function UzunlukScene08(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dmCue = hasReachedCue(props, '10 desimetredir', 0.22);
  const cmCue = hasReachedCue(props, '100 santimetreye eşittir', 0.42);
  const mmCue = hasReachedCue(props, '1000 milimetre', 0.60);
  const sameCue = hasReachedCue(props, 'gerçek uzunluk değişmedi', 0.78);

  const subLevel = mmCue ? 3 : cmCue ? 2 : dmCue ? 1 : 0;

  return (
    <MathStage
      ariaLabel="1 metrenin farklı gösterimleri sahnesi"
      title="1 Metrenin Farklı Gösterimleri"
      rightTag="Uzunluk Sabit Kalır"
      caption={mmCue ? '1 m = 10 dm = 100 cm = 1000 mm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-5">
        {/* Sabit dış sınırlı ölçüm çubuğu */}
        <div
          className={`rounded-2xl bg-white/95 border-2 p-5 shadow-sm transition-colors duration-300 ${
            sameCue ? 'border-emerald-500' : 'border-blue-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[15px] font-extrabold text-slate-800">
              Fiziksel Çubuk Uzunluğu (Sabit 1 m)
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-900 font-black text-[14px]">
              {subLevel === 3
                ? '1000 mm'
                : subLevel === 2
                  ? '100 cm'
                  : subLevel === 1
                    ? '10 dm'
                    : '1 m'}
            </span>
          </div>

          <svg viewBox="0 0 1000 110" className="w-full h-[96px]">
            {/* Sabit dış sınırlar */}
            <line x1="20" y1="10" x2="20" y2="100" stroke="#059669" strokeWidth="4" />
            <line x1="980" y1="10" x2="980" y2="100" stroke="#059669" strokeWidth="4" />
            <rect
              x="20"
              y="24"
              width="960"
              height="52"
              rx="6"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="3"
            />
            {/* Dinamik bölme çizgileri */}
            {subLevel >= 1 &&
              Array.from({ length: 9 }).map((_, i) => {
                const x = 20 + ((i + 1) * 960) / 10;
                return (
                  <line
                    key={`dm-${i}`}
                    x1={r2(x)}
                    y1="24"
                    x2={r2(x)}
                    y2="76"
                    stroke="#1D4ED8"
                    strokeWidth="2.5"
                  />
                );
              })}
            {subLevel >= 2 &&
              Array.from({ length: 99 }).map((_, i) => {
                const x = 20 + ((i + 1) * 960) / 100;
                return (
                  <line
                    key={`cm-${i}`}
                    x1={r2(x)}
                    y1="44"
                    x2={r2(x)}
                    y2="76"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                  />
                );
              })}
            {subLevel >= 3 &&
              Array.from({ length: 199 }).map((_, i) => {
                const x = 20 + ((i + 1) * 960) / 200;
                return (
                  <line
                    key={`mm-${i}`}
                    x1={r2(x)}
                    y1="60"
                    x2={r2(x)}
                    y2="76"
                    stroke="#059669"
                    strokeWidth="0.9"
                  />
                );
              })}
          </svg>
        </div>

        {/* Eşitlik kartları */}
        <div className="grid grid-cols-4 gap-3">
          <div className="rounded-xl bg-blue-600 text-white p-4 text-center shadow-sm">
            <div className="text-[28px] font-black">1 m</div>
            <div className="text-[13px] font-bold text-blue-100 mt-1">Temel Birim</div>
          </div>

          <CueReveal visible={dmCue}>
            <div className="rounded-xl bg-white/95 border-2 border-sky-300 p-4 text-center shadow-sm">
              <div className="text-[28px] font-black text-sky-900">10 dm</div>
              <div className="text-[13px] font-bold text-slate-600 mt-1">On desimetre</div>
            </div>
          </CueReveal>

          <CueReveal visible={cmCue}>
            <div className="rounded-xl bg-white/95 border-2 border-blue-400 p-4 text-center shadow-sm">
              <div className="text-[28px] font-black text-blue-900">100 cm</div>
              <div className="text-[13px] font-bold text-slate-600 mt-1">Yüz santimetre</div>
            </div>
          </CueReveal>

          <CueReveal visible={mmCue}>
            <div className="rounded-xl bg-white/95 border-2 border-emerald-400 p-4 text-center shadow-sm">
              <div className="text-[28px] font-black text-emerald-900">1000 mm</div>
              <div className="text-[13px] font-bold text-slate-600 mt-1">Bin milimetre</div>
            </div>
          </CueReveal>
        </div>

        {sameCue && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-2.5 text-center text-[16px] font-extrabold text-emerald-950">
            Ölçtüğümüz gerçek uzunluk değişmez; yalnızca ölçü birimi değişir!
          </div>
        )}
      </div>
    </MathStage>
  );
}
