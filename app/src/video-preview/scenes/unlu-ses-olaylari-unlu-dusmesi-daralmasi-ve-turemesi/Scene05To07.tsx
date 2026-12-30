'use client';

import React from 'react';
import { CinematicCameraLayer } from '../../kit';
import type { PreviewSceneProps } from '../../types';
import {
  clamp01,
  cueProgress,
  easeInOutCubic,
  easeOutBack,
  hasReachedCue,
  lerp,
} from '../../timeline';
import {
  CueReveal,
  LAB_COLORS,
  LetterRow,
  TurkceLabStage,
  useSceneSfx,
} from './shared';

/** Reusable narrowing row: e.g. İZLE + YOR -> İZLİYOR */
function NarrowRow({
  stem,
  oldVowel,
  newVowel,
  suffix = 'YOR',
  narrowT,
  tileSize = 46,
  gap = 5,
  fontSize = 23,
}: {
  stem: string;
  oldVowel: string;
  newVowel: string;
  suffix?: string;
  narrowT: number;
  tileSize?: number;
  gap?: number;
  fontSize?: number;
}) {
  const t = easeInOutCubic(clamp01(narrowT));
  const morphChar = t >= 0.5 ? newVowel : oldVowel;
  // Shrinks at midpoint then pops into the narrowed purple vowel
  const midDip = Number((1 - Math.sin(t * Math.PI) * 0.28).toFixed(2));
  const dipDy = Number((-Math.sin(t * Math.PI) * 8).toFixed(2));

  const letters = [
    ...[...stem].map((c) => ({ char: c })),
    {
      char: morphChar,
      role: (t > 0.08 ? 'narrow' : 'vowel') as 'narrow' | 'vowel',
      scale: midDip,
      dy: dipDy,
    },
    ...[...suffix].map((c) => ({ char: c })),
  ];

  return <LetterRow letters={letters} tileSize={tileSize} gap={gap} fontSize={fontSize} />;
}

/** SAHNE 05 – Geniş Ünlüler Daralıyor (spatial-transformation, scale-morph) */
export function Scene05UnluDaralmasi(props: PreviewSceneProps) {
  const izleT = cueProgress(props, 'izle kelimesine', 0.36, 0.54, 1.0);
  const showAra = hasReachedCue(props, 'ara kelimesine', 0.58);
  const araT = cueProgress(props, 'arıyor', 0.62, 0.72, 0.8);
  const showIste = hasReachedCue(props, 'iste kelimesine', 0.74);
  const isteT = cueProgress(props, 'i sesine', 0.77, 0.86, 0.8, 2);
  const showBekle = hasReachedCue(props, 'bekle kelimesinde', 0.86);
  const bekleT = cueProgress(props, 'daralarak', 0.89, 0.98, 0.8, 2);

  useSceneSfx(izleT > 0.2, props.isPlaying, 'whoosh', 0.13);
  useSceneSfx(showAra, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showIste, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showBekle, props.isPlaying, 'pop', 0.11);

  return (
    <TurkceLabStage
      ariaLabel="Sonu a veya e geniş ünlüsüyle biten fiillere -yor eki geldiğinde ünlü daralması"
      eyebrow="Ünlü Daralması · Geniş → Dar"
      title="Geniş Ünlüler Daralıyor"
      tag="Daralma"
      caption="Geniş ünlü → Dar ünlü"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.04}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
          {/* Left Hero: İZLE + YOR -> İZLİYOR (crisp at t=0) */}
          <div className="col-span-6 flex flex-col items-center justify-center gap-5 p-6 rounded-3xl bg-white/95 border-2 border-violet-200 shadow-md h-full max-h-[380px]">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-300 text-violet-900 text-[18px] font-extrabold">
              a / e (Geniş) → ı / i / u / ü (Dar)
            </div>

            <div className="py-2">
              <NarrowRow
                stem="İZL"
                oldVowel="E"
                newVowel="İ"
                suffix="YOR"
                narrowT={izleT}
                tileSize={64}
                gap={7}
                fontSize={32}
              />
            </div>

            <div className="flex items-center gap-3 text-[21px] font-extrabold">
              <span className="px-3 py-1 rounded-lg bg-teal-100 text-teal-900">E</span>
              <span className="text-slate-400">→</span>
              <span className="px-3 py-1 rounded-lg bg-violet-100 text-violet-900">İ (Daraldı)</span>
            </div>
          </div>

          {/* Right Column: Sequential Examples */}
          <div className="col-span-6 flex flex-col justify-center gap-4">
            <CueReveal visible={showAra}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  ARA + YOR <span className="text-violet-700">(A→I)</span>
                </div>
                <NarrowRow stem="AR" oldVowel="A" newVowel="I" narrowT={araT} />
              </div>
            </CueReveal>

            <CueReveal visible={showIste}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  İSTE + YOR <span className="text-violet-700">(E→İ)</span>
                </div>
                <NarrowRow stem="İST" oldVowel="E" newVowel="İ" narrowT={isteT} />
              </div>
            </CueReveal>

            <CueReveal visible={showBekle}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  BEKLE + YOR <span className="text-violet-700">(E→İ)</span>
                </div>
                <NarrowRow stem="BEKL" oldVowel="E" newVowel="İ" narrowT={bekleT} />
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}

/** SAHNE 06 – Her -yor Daralma Oluşturmaz (before-after, layered-slide) */
export function Scene06HerYorDaralmaDegildir(props: PreviewSceneProps) {
  const soyleT = cueProgress(props, 'söyle kelimesinin', 0.28, 0.52, 1.0);
  const showGel = hasReachedCue(props, 'ancak gel', 0.56);
  const gelT = cueProgress(props, 'geliyor kelimesindeki', 0.62, 0.85, 0.9);

  useSceneSfx(soyleT > 0.2, props.isPlaying, 'correct', 0.13);
  useSceneSfx(showGel, props.isPlaying, 'wrong', 0.12);

  return (
    <TurkceLabStage
      ariaLabel="Söylüyor kelimesinde ünlü daralması varken geliyor kelimesinde olmamasının karşılaştırması"
      eyebrow="Kritik Ayrım · Kökün Son Harfi"
      title="Her -yor Daralma Oluşturmaz"
      tag="Dikkat"
      caption="Kökün son harfine dikkat et!"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-2 gap-6 items-stretch">
        {/* Left Card: SÖYLE -> SÖYLÜYOR (Always visible at t=0) */}
        <div className="flex flex-col items-center justify-center gap-5 p-6 rounded-3xl bg-white/95 border-2 border-violet-300 shadow-md">
          <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-900 text-[19px] font-black">
            Ünlü Daralması VAR ✓
          </span>
          <div className="text-[21px] font-bold text-slate-700">
            Kök: <span className="text-teal-700 font-black">SÖYLE</span> (son harf ünlü)
          </div>
          <NarrowRow
            stem="SÖYL"
            oldVowel="E"
            newVowel="Ü"
            suffix="YOR"
            narrowT={soyleT}
            tileSize={54}
            gap={6}
            fontSize={28}
          />
          <div className="px-4 py-2 rounded-xl bg-violet-50 border border-violet-200 text-violet-900 text-[19px] font-bold text-center">
            E geniş ünlüsü Ü dar ünlüsüne dönüştü
          </div>
        </div>

        {/* Right Card: GEL -> GELİYOR (Appears on cue) */}
        <CueReveal visible={showGel} className="h-full">
          <div className="h-full flex flex-col items-center justify-center gap-5 p-6 rounded-3xl bg-white/95 border-2 border-amber-300 shadow-md">
            <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-[19px] font-black">
              Ünlü Daralması YOK ✕
            </span>
            <div className="text-[21px] font-bold text-slate-700">
              Kök: <span className="text-slate-900 font-black">GEL</span> (son harf ünsüz)
            </div>
            <div className="flex items-center justify-center">
              <LetterRow
                tileSize={54}
                gap={6}
                fontSize={28}
                letters={[
                  { char: 'G' },
                  { char: 'E' },
                  { char: 'L', role: gelT > 0.1 ? 'rule' : 'consonant' },
                  {
                    char: 'İ',
                    role: 'vowel',
                    opacity: gelT > 0.05 ? 1 : 0.45,
                    dy: lerp(10, 0, easeOutBack(gelT)),
                  },
                  { char: 'Y' },
                  { char: 'O' },
                  { char: 'R' },
                ]}
              />
            </div>
            <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[19px] font-bold text-center">
              İ sesi -yor ekinin kendi yardımcı ünlüsüdür
            </div>
          </div>
        </CueReveal>
      </div>
    </TurkceLabStage>
  );
}

/** SAHNE 07 – Demek ve Yemek Fiillerinin Özelliği (process-flow, iris-reveal) */
export function Scene07DemekVeYemek(props: PreviewSceneProps) {
  const deT = cueProgress(props, 'demek fiilinden', 0.25, 0.52, 1.0);
  const showYe = hasReachedCue(props, 'yemek fiilinden', 0.5);
  const yeT = cueProgress(props, 'yiyen', 0.54, 0.78, 1.0);
  const showNote = hasReachedCue(props, 'bu iki fiili', 0.8);

  useSceneSfx(deT > 0.2, props.isPlaying, 'pop', 0.12);
  useSceneSfx(yeT > 0.2, props.isPlaying, 'pop', 0.12);

  const deNarrow = easeInOutCubic(deT);
  const yeNarrow = easeInOutCubic(yeT);

  return (
    <TurkceLabStage
      ariaLabel="Demek ve yemek fiillerinde y kaynaştırma harfiyle oluşan ünlü daralması"
      eyebrow="Özel Durum · Kaynaştırma + Daralma"
      title="Demek ve Yemek Fiillerinin Özelliği"
      tag="Özel Kural"
      caption="Demek ve yemek fiillerine dikkat!"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
        <div className="w-full max-w-[1000px] grid grid-cols-2 gap-6">
          {/* DE -> DİYE */}
          <div className="p-6 rounded-3xl bg-white/95 border-2 border-violet-200 shadow-md flex flex-col items-center gap-4">
            <div className="text-[20px] font-extrabold text-slate-700">
              DE + <span className="text-amber-700">y</span> + e
            </div>
            <LetterRow
              tileSize={60}
              gap={8}
              fontSize={30}
              letters={[
                { char: 'D' },
                {
                  char: deNarrow >= 0.5 ? 'İ' : 'E',
                  role: deNarrow > 0.1 ? 'narrow' : 'vowel',
                  scale: Number((1 - Math.sin(deNarrow * Math.PI) * 0.22).toFixed(2)),
                },
                {
                  char: 'Y',
                  role: 'rule',
                  opacity: clamp01(0.35 + deNarrow * 0.85),
                },
                { char: 'E' },
              ]}
            />
            <div className="text-[19px] font-bold text-violet-900">
              {deNarrow > 0.6 ? 'DE → DİYE (E → İ daraldı)' : 'y kaynaştırma harfi daraltır'}
            </div>
          </div>

          {/* YE -> YİYEN */}
          <CueReveal visible={showYe}>
            <div className="p-6 rounded-3xl bg-white/95 border-2 border-violet-200 shadow-md flex flex-col items-center gap-4">
              <div className="text-[20px] font-extrabold text-slate-700">
                YE + <span className="text-amber-700">y</span> + en
              </div>
              <LetterRow
                tileSize={60}
                gap={8}
                fontSize={30}
                letters={[
                  { char: 'Y' },
                  {
                    char: yeNarrow >= 0.5 ? 'İ' : 'E',
                    role: yeNarrow > 0.1 ? 'narrow' : 'vowel',
                    scale: Number((1 - Math.sin(yeNarrow * Math.PI) * 0.22).toFixed(2)),
                  },
                  {
                    char: 'Y',
                    role: 'rule',
                    opacity: clamp01(0.35 + yeNarrow * 0.85),
                  },
                  { char: 'E' },
                  { char: 'N' },
                ]}
              />
              <div className="text-[19px] font-bold text-violet-900">
                {yeNarrow > 0.6 ? 'YE → YİYEN (E → İ daraldı)' : 'y kaynaştırma harfi daraltır'}
              </div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={showNote}>
          <div
            className="px-6 py-3 rounded-2xl border-2 text-[20px] font-extrabold shadow-sm"
            style={{
              backgroundColor: LAB_COLORS.ruleBg,
              borderColor: LAB_COLORS.ruleBorder,
              color: LAB_COLORS.rule,
            }}
          >
            -yor eki olmadan da y kaynaştırma harfiyle daralma oluşabilir!
          </div>
        </CueReveal>
      </div>
    </TurkceLabStage>
  );
}
