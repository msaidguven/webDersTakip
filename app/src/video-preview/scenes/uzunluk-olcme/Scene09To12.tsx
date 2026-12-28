'use client';

import React from 'react';
import { CheckCircle2, Scissors } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  MathStage,
  PhotoCard,
  ThinkTimerPill,
  UZ_COLORS,
  r2,
} from './shared';
import { UnitStaircaseSvg } from './MotionWidgets';

/** SAHNE 09 — Metreyi Kilometreye Çevirmek (timeline-map) */
export function UzunlukScene09(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const startCue = hasReachedCue(props, 'Üç bin metre', 0.18);
  const threeUpCue = hasReachedCue(props, 'üç basamak yukarı', 0.36);
  const divCue = hasReachedCue(props, "Her basamakta 10'a böleriz", 0.56);
  const resultCue = hasReachedCue(props, '3 kilometre', 0.78);

  const markerP = easeOutCubic(
    cueProgress(props, 'üç basamak yukarı', 0.36, 0.85, 2.5)
  );

  return (
    <MathStage
      ariaLabel="Metreyi kilometreye çevirmek sahnesi"
      title="Büyük Mesafelerde Birim Dönüşümü"
      rightTag="m → km"
      caption={resultCue ? '3000 m = 3 km' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
        {/* 3 basamaklı merdiven animasyonu */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-3 shrink-0">
          <div className="flex items-center justify-between px-2 mb-1">
            <span className="text-[13px] font-extrabold text-sky-900">
              3 basamak yukarı çık = ÷ 1000
            </span>
            <span className="text-[14px] font-black text-blue-800">
              {resultCue ? '3 km' : startCue ? '3000 m' : 'Yol Uzunluğu'}
            </span>
          </div>
          <UnitStaircaseSvg
            fromUnit="m"
            toUnit="km"
            hopProgress={markerP}
            mode="up"
            valueLabels={['3000 m', '300 dam', '30 hm', '3 km']}
            className="w-full h-[215px]"
          />
        </div>

        {/* 3 bölme adımı */}
        <div className="grid grid-cols-3 gap-3">
          <CueReveal visible={threeUpCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-center">
              <div className="text-[12px] font-extrabold text-amber-800">1. Basamak (m → dam)</div>
              <div className="text-[22px] font-black text-amber-950 mt-0.5">3000 ÷ 10 = 300</div>
            </div>
          </CueReveal>
          <CueReveal visible={divCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-center">
              <div className="text-[12px] font-extrabold text-amber-800">2. Basamak (dam → hm)</div>
              <div className="text-[22px] font-black text-amber-950 mt-0.5">300 ÷ 10 = 30</div>
            </div>
          </CueReveal>
          <CueReveal visible={resultCue}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 p-3 text-center">
              <div className="text-[12px] font-extrabold text-emerald-800">3. Basamak (hm → km)</div>
              <div className="text-[22px] font-black text-emerald-950 mt-0.5">30 ÷ 10 = 3 km</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 10 — Farklı Birimlerdeki Uzunlukları Karşılaştırma (before-after) */
export function UzunlukScene10(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoUnitsCue = hasReachedCue(props, 'biri santimetre, diğeri metre', 0.2);
  const noDirectCue = hasReachedCue(props, 'doğrudan bakarak karar veremeyiz', 0.4);
  const convertCue = hasReachedCue(props, 'aynı ölçü birimine dönüştürürüz', 0.62);
  const compareCue = hasReachedCue(props, 'daha büyük olduğunu', 0.8);

  const barScaleP = easeOutCubic(
    cueProgress(props, 'aynı ölçü birimine dönüştürürüz', 0.62, 0.9, 1.8)
  );
  const bar1WidthPct = lerp(74, 76, barScaleP);

  return (
    <MathStage
      ariaLabel="Farklı birimlerdeki uzunlukları karşılaştırma sahnesi"
      title="Karşılaştırmadan Önce Birimleri Eşitle"
      rightTag="Karşılaştırma Yöntemi"
      caption={compareCue ? 'Önce birimleri eşitle! 1,52 m < 1,60 m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol/Ana: Karşılaştırma çubukları */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5 flex flex-col justify-center gap-5">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[15px] font-extrabold text-slate-700">1. Uzunluk</span>
              <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-950 font-black text-[20px]">
                {convertCue ? '152 cm = 1,52 m' : '152 cm'}
              </span>
            </div>
            <div className="w-full h-9 rounded-lg bg-slate-200/70 overflow-hidden flex items-center">
              <div
                className="h-full bg-blue-600 rounded-lg transition-all duration-500 flex items-center justify-end pr-3 text-white font-black text-[14px]"
                style={{ width: `${r2(bar1WidthPct)}%` }}
              >
                {convertCue ? '1,52 m' : '152 cm'}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div
              className={`px-5 py-2 rounded-full border-2 font-black text-[22px] transition-all duration-500 ${
                compareCue
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                  : noDirectCue
                    ? 'bg-amber-50 border-amber-400 text-amber-900'
                    : 'bg-slate-100 border-slate-300 text-slate-700'
              }`}
            >
              {compareCue ? '1,52 m < 1,60 m' : noDirectCue ? '? (Birimler farklı)' : 'Karşılaştır'}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[15px] font-extrabold text-slate-700">2. Uzunluk</span>
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-950 font-black text-[20px]">
                1,60 m
              </span>
            </div>
            <div className="w-full h-9 rounded-lg bg-slate-200/70 overflow-hidden flex items-center">
              <div
                className="h-full bg-emerald-600 rounded-lg flex items-center justify-end pr-3 text-white font-black text-[14px]"
                style={{ width: '80%' }}
              >
                1,60 m
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Adım adım kural kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-300 p-4">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-800">
              Dikkat
            </div>
            <div className="text-[19px] font-black text-slate-900 mt-1">
              {twoUnitsCue
                ? '152 cm ve 1,60 m farklı birimlerde verilmiştir.'
                : 'Uzunlukları karşılaştırırken birimlere dikkat etmeliyiz.'}
            </div>
          </div>

          <CueReveal visible={noDirectCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-[15px] font-bold text-amber-950">
              152 sayısı 1,60’tan büyük görünse de birimler farklı olduğu için doğrudan karar veremeyiz.
            </div>
          </CueReveal>

          <CueReveal visible={convertCue}>
            <div className="rounded-xl bg-blue-50 border border-blue-300 p-4 text-[16px] font-black text-blue-950">
              Dönüşüm: 152 cm ÷ 100 = 1,52 m
            </div>
          </CueReveal>

          <CueReveal visible={compareCue}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
              <div className="text-[16px] font-black text-emerald-950">
                1,60 m uzunluğu 1,52 m’den daha büyüktür.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 11 — Terzinin Kumaş Problemi (interface-simulation) */
export function UzunlukScene11(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cut1Cue = hasReachedCue(props, 'otuz santimetre', 0.28);
  const cut2Cue = hasReachedCue(props, 'dört desimetre', 0.44);
  const questionCue = hasReachedCue(props, 'kaç santimetre kumaş kalır', 0.56);
  const convertCue = hasReachedCue(props, 'santimetre cinsinden ifade etmeliyiz', 0.8);

  const tapeP = easeOutCubic(
    cueProgress(props, 'otuz santimetre', 0.28, 0.72, 2.0)
  );

  return (
    <MathStage
      ariaLabel="Terzinin kumaş problemi sahnesi"
      title="Bir Terzinin Kumaşı"
      rightTag="Günlük Yaşam Problemi"
      caption={questionCue ? 'Başlangıç: 2 m · Kesilen: 30 cm ve 4 dm · Kalan: ? cm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Gerçek kumaş kesim fotoğrafı ve yatay kumaş şeridi */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <PhotoCard
            fileName="fabric-measuring.jpg"
            alt="Terzi kumaş kesimi"
            label="Terzi Atölyesi"
            sublabel="Başlangıç kumaşı: 2 m"
            accentColor={UZ_COLORS.violet}
            imgHeightClass="h-[195px]"
          />

          <div className="flex-1 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col justify-center">
            <div className="flex items-center justify-between text-[13px] font-extrabold text-slate-700 mb-2">
              <span>2 m Kumaş Şeridi</span>
              <span className="text-violet-800">Kesim İşaretleri</span>
            </div>
            <div className="w-full h-12 rounded-xl border-2 border-violet-400 bg-violet-50 overflow-hidden flex">
              <div
                className="h-full bg-rose-500 text-white font-black text-[14px] flex items-center justify-center transition-all duration-500"
                style={{ width: cut1Cue ? '15%' : '0%' }}
              >
                {cut1Cue ? '30 cm' : ''}
              </div>
              <div
                className="h-full bg-amber-500 text-white font-black text-[14px] flex items-center justify-center transition-all duration-500"
                style={{ width: cut2Cue ? '20%' : '0%' }}
              >
                {cut2Cue ? '4 dm' : ''}
              </div>
              <div className="flex-1 h-full flex items-center justify-center text-[16px] font-black text-violet-950">
                {questionCue ? 'Kalan: ? cm' : 'Toplam 2 m'}
              </div>
            </div>
            {/* İlerleyen ölçüm şeridi çizgisi */}
            <div className="mt-2 flex items-center gap-2 text-[12px] font-bold text-violet-800">
              <span>Ölçüm Şeridi:</span>
              <div className="flex-1 h-3 rounded-md bg-slate-100 border border-slate-200 overflow-hidden">
                <div
                  className="h-full bg-violet-600"
                  style={{ width: `${r2(tapeP * 35)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: Verilenler ve soru */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-violet-300 p-4">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-violet-800">
              Verilenler
            </div>
            <div className="mt-2 space-y-1.5 text-[18px] font-black text-slate-900">
              <div>Başlangıç: 2 m</div>
              {cut1Cue && <div className="text-rose-700">1. Kesim: 30 cm</div>}
              {cut2Cue && <div className="text-amber-700">2. Kesim: 4 dm</div>}
            </div>
          </div>

          {questionCue && !convertCue && (
            <ThinkTimerPill
              sceneTime={props.sceneTime}
              durationSec={props.durationSec}
              wordTimings={props.wordTimings}
              targetPhrase="santimetre cinsinden ifade etmeliyiz"
              fallbackProgress={0.78}
            />
          )}

          <CueReveal visible={questionCue}>
            <div className="rounded-xl bg-amber-50 border-2 border-amber-400 p-4 flex items-center gap-3">
              <Scissors className="w-6 h-6 text-amber-800 shrink-0" />
              <div className="text-[18px] font-black text-amber-950">
                Geriye kaç santimetre kumaş kalır?
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={convertCue}>
            <div className="rounded-xl bg-blue-50 border border-blue-300 p-4 text-[15px] font-extrabold text-blue-950">
              İpucu: Önce tüm uzunlukları santimetreye (cm) çevirelim!
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 12 — Terzi Probleminin Çözümü (process-flow) */
export function UzunlukScene12(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1Cue = hasReachedCue(props, 'iki metreyi santimetreye', 0.14);
  const s2Cue = hasReachedCue(props, 'dört desimetreyi santimetreye', 0.34);
  const s3Cue = hasReachedCue(props, 'otuz artı kırktan yetmiş', 0.54);
  const s4Cue = hasReachedCue(props, 'iki yüzden yetmişi çıkaralım', 0.72);
  const ansCue = hasReachedCue(props, 'yüz otuz santimetre', 0.86);

  const separateP = easeOutCubic(
    cueProgress(props, 'iki yüzden yetmişi çıkaralım', 0.72, 0.94, 1.8)
  );
  const cutGapPx = lerp(0, 28, separateP);

  return (
    <MathStage
      ariaLabel="Terzi probleminin çözümü sahnesi"
      title="Kumaşın Kalan Uzunluğunu Bulalım"
      rightTag="Adım Adım Çözüm"
      caption={ansCue ? '2 m = 200 cm · 4 dm = 40 cm · 200 − 70 = 130 cm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-center gap-4">
        {/* Fiziksel olarak ayrılan kumaş görselleştirmesi */}
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-5">
          <div className="flex items-center justify-between text-[14px] font-extrabold text-slate-700 mb-3">
            <span>Toplam Kumaş: {s1Cue ? '200 cm' : '2 m'}</span>
            <span className="text-emerald-800">
              {ansCue ? 'Kalan Kumaş: 130 cm' : 'Kesilen parçalar ayrılıyor'}
            </span>
          </div>

          <div className="flex items-center w-full h-14">
            {/* Kesilen bölüm (70 cm = %35) */}
            <div
              className="h-full flex rounded-xl overflow-hidden border-2 border-rose-400 transition-all duration-500"
              style={{ width: '35%', marginRight: `${r2(cutGapPx)}px`, opacity: s4Cue ? 0.65 : 1 }}
            >
              <div className="w-[43%] bg-rose-500 text-white font-black text-[15px] flex items-center justify-center">
                30 cm
              </div>
              <div className="w-[57%] bg-amber-500 text-white font-black text-[15px] flex items-center justify-center">
                {s2Cue ? '40 cm' : '4 dm'}
              </div>
            </div>

            {/* Kalan bölüm (130 cm = %65) */}
            <div className="flex-1 h-full rounded-xl bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-[22px] font-black text-emerald-950">
              {ansCue ? '130 cm (Kalan)' : s1Cue ? 'Kalan Bölüm' : '200 cm'}
            </div>
          </div>
        </div>

        {/* 4 çözüm adımı */}
        <div className="grid grid-cols-4 gap-3">
          <CueReveal visible={s1Cue}>
            <div className="rounded-xl bg-blue-50 border border-blue-300 p-4 text-center">
              <div className="text-[12px] font-extrabold uppercase text-blue-800">1. Dönüşüm</div>
              <div className="text-[22px] font-black text-blue-950 mt-1">2 m = 200 cm</div>
            </div>
          </CueReveal>
          <CueReveal visible={s2Cue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-center">
              <div className="text-[12px] font-extrabold uppercase text-amber-800">2. Dönüşüm</div>
              <div className="text-[22px] font-black text-amber-950 mt-1">4 dm = 40 cm</div>
            </div>
          </CueReveal>
          <CueReveal visible={s3Cue}>
            <div className="rounded-xl bg-rose-50 border border-rose-300 p-4 text-center">
              <div className="text-[12px] font-extrabold uppercase text-rose-800">3. Toplama</div>
              <div className="text-[22px] font-black text-rose-950 mt-1">30 + 40 = 70 cm</div>
            </div>
          </CueReveal>
          <CueReveal visible={s4Cue}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 p-4 text-center">
              <div className="text-[12px] font-extrabold uppercase text-emerald-800">4. Çıkarma</div>
              <div className="text-[22px] font-black text-emerald-950 mt-1">200 − 70 = 130 cm</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}
