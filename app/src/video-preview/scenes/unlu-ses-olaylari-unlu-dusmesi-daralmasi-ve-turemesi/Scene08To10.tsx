'use client';

import React from 'react';
import { CinematicCameraLayer } from '../../kit';
import type { PreviewSceneProps } from '../../types';
import {
  clamp01,
  cueProgress,
  easeInOutCubic,
  hasReachedCue,
} from '../../timeline';
import {
  CueReveal,
  DropTransformRow,
  InsertTransformRow,
  LAB_COLORS,
  LetterRow,
  TurkceLabStage,
  useSceneSfx,
} from './shared';

/** SAHNE 08 – Kelimenin İçine Yeni Ses Geliyor (macro-focus, iris-reveal) */
export function Scene08UnluTuremesi(props: PreviewSceneProps) {
  const darT = cueProgress(props, 'dar kelimesine', 0.34, 0.52, 1.0);
  const showAz = hasReachedCue(props, 'az kelimesine', 0.56);
  const azT = cueProgress(props, 'azıcık', 0.6, 0.72, 0.85);
  const showBir = hasReachedCue(props, 'bir kelimesine', 0.73);
  const birT = cueProgress(props, 'biricik', 0.76, 0.86, 0.85);
  const showGenc = hasReachedCue(props, 'genç kelimesi', 0.87);
  const gencT = cueProgress(props, 'gencecik', 0.9, 0.98, 0.85);

  useSceneSfx(darT > 0.2, props.isPlaying, 'correct', 0.12);
  useSceneSfx(showAz, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showBir, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showGenc, props.isPlaying, 'pop', 0.11);

  return (
    <TurkceLabStage
      ariaLabel="Dar, az, bir ve genç kelimelerine küçültme eki geldiğinde araya yeni ünlü türemesi"
      eyebrow="Ünlü Türemesi · Yeni Ses"
      title="Kelimenin İçine Yeni Ses Geliyor"
      tag="Türeme"
      caption="Kelimenin arasına yeni ünlü eklenir."
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.05}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
          {/* Left Hero: DAR + CIK -> DARACIK */}
          <div className="col-span-6 flex flex-col items-center justify-center gap-5 p-6 rounded-3xl bg-white/95 border-2 border-emerald-200 shadow-md h-full max-h-[380px]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-[18px] font-extrabold">
              Tek Heceli Kök + -cik Eki
            </div>

            <div className="py-2">
              <InsertTransformRow
                left="DAR"
                inserted="A"
                right="CIK"
                insertT={darT}
                tileSize={60}
                gap={7}
                fontSize={30}
              />
            </div>

            <div className="text-[20px] font-extrabold text-emerald-800 text-center">
              {darT > 0.5 ? 'Araya yeni A ünlüsü türedi: DARACIK' : 'DAR + CIK → Araya yeni ünlü girer'}
            </div>
          </div>

          {/* Right Column: Sequential Examples */}
          <div className="col-span-6 flex flex-col justify-center gap-4">
            <CueReveal visible={showAz}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  AZ + CIK <span className="text-emerald-700">(+I)</span>
                </div>
                <InsertTransformRow
                  left="AZ"
                  inserted="I"
                  right="CIK"
                  insertT={azT}
                  tileSize={44}
                  gap={5}
                  fontSize={22}
                />
              </div>
            </CueReveal>

            <CueReveal visible={showBir}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  BİR + CİK <span className="text-emerald-700">(+İ)</span>
                </div>
                <InsertTransformRow
                  left="BİR"
                  inserted="İ"
                  right="CİK"
                  insertT={birT}
                  tileSize={44}
                  gap={5}
                  fontSize={22}
                />
              </div>
            </CueReveal>

            <CueReveal visible={showGenc}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  GENÇ + CİK <span className="text-emerald-700">(+E)</span>
                </div>
                <InsertTransformRow
                  left="GENC"
                  inserted="E"
                  right="CİK"
                  insertT={gencT}
                  tileSize={40}
                  gap={4}
                  fontSize={20}
                />
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}

/** SAHNE 09 – Küçücük Kelimesine Dikkat (before-after, masked-reveal) */
export function Scene09KucucukDikkat(props: PreviewSceneProps) {
  const dropT = cueProgress(props, 'küçük kelimesine', 0.3, 0.62, 1.0);
  const showWarning = hasReachedCue(props, 'burada k sesi', 0.64);

  useSceneSfx(dropT > 0.2, props.isPlaying, 'whoosh', 0.13);
  useSceneSfx(showWarning, props.isPlaying, 'wrong', 0.12);

  return (
    <TurkceLabStage
      ariaLabel="Küçük kelimesine cük eki geldiğinde k ünsüzünün düşerek küçücük oluşması"
      eyebrow="Karıştırılan Durum · Ünsüz Düşmesi"
      title="Küçücük Kelimesine Dikkat"
      tag="Tuzak"
      caption="Her -cik eki ünlü türetmez."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
        <div className="w-full max-w-[940px] p-7 rounded-3xl bg-white/95 border-2 border-slate-200 shadow-lg flex flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-rose-50 border border-rose-300 text-rose-800 text-[18px] font-black">
              KÜÇÜK + CÜK → KÜÇÜCÜK
            </span>
            <span className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[18px] font-black">
              Ünlü Türemesi DEĞİL
            </span>
          </div>

          <div className="py-3">
            <DropTransformRow
              prefix="KÜÇÜ"
              dropped="K"
              suffix=""
              extra="CÜK"
              dropT={dropT}
              highlightVowel={false}
              tileSize={66}
              gap={8}
              fontSize={32}
            />
          </div>

          <CueReveal visible={showWarning}>
            <div className="px-6 py-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 text-[20px] font-extrabold text-center">
              Burada yeni ünlü türemedi; kökteki <span className="underline">K ünsüzü düştü</span>! (Ünsüz Düşmesi)
            </div>
          </CueReveal>
        </div>
      </div>
    </TurkceLabStage>
  );
}

/** SAHNE 10 – Üç Farklı Ses Değişimi (data-visualization, slide-left) */
export function Scene10UcSesOlayiKarsilastirma(props: PreviewSceneProps) {
  const showDusme = hasReachedCue(props, 'ünlü düşmesinde', 0.16);
  const dusmeT = cueProgress(props, 'ünlü düşmesinde', 0.18, 0.4, 1.0);

  const showDaralma = hasReachedCue(props, 'ünlü daralmasında', 0.42);
  const daralmaT = cueProgress(props, 'ünlü daralmasında', 0.44, 0.65, 1.0);

  const showTureme = hasReachedCue(props, 'ünlü türemesinde', 0.66);
  const turemeT = cueProgress(props, 'ünlü türemesinde', 0.68, 0.88, 1.0);

  useSceneSfx(showDusme, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showDaralma, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showTureme, props.isPlaying, 'pop', 0.11);

  const daralmaE = easeInOutCubic(clamp01(daralmaT));

  return (
    <TurkceLabStage
      ariaLabel="Ünlü düşmesi, ünlü daralması ve ünlü türemesinin yan yana karşılaştırılması"
      eyebrow="Karşılaştırma · Üç Temel Olay"
      title="Üç Farklı Ses Değişimi"
      tag="Karşılaştır"
      caption="Düşme – Daralma – Türeme"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-3 gap-5 items-stretch">
        {/* Column 1: Ünlü Düşmesi */}
        <div
          className="flex flex-col items-center justify-between p-5 rounded-3xl bg-white/95 border-2 shadow-md"
          style={{
            borderColor: showDusme ? LAB_COLORS.dropBorder : LAB_COLORS.border,
          }}
        >
          <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-900 text-[19px] font-black">
            1. Ünlü Düşmesi
          </span>
          <div className="text-[20px] font-bold text-slate-700 text-center">
            Kelime içindeki bir ünlü <span className="text-rose-700 font-black">kaybolur</span>.
          </div>
          <div className="py-2">
            <DropTransformRow
              prefix="AK"
              dropped="I"
              suffix="L"
              extra="IMIZ"
              dropT={dusmeT}
              tileSize={38}
              gap={4}
              fontSize={19}
            />
          </div>
          <div className="w-full py-2 rounded-xl bg-rose-50 text-rose-900 text-[19px] font-extrabold text-center">
            AKIL → AKLIMIZ (-I)
          </div>
        </div>

        {/* Column 2: Ünlü Daralması */}
        <CueReveal visible={showDaralma} className="h-full">
          <div
            className="h-full flex flex-col items-center justify-between p-5 rounded-3xl bg-white/95 border-2 shadow-md"
            style={{ borderColor: LAB_COLORS.narrowBorder }}
          >
            <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-900 text-[19px] font-black">
              2. Ünlü Daralması
            </span>
            <div className="text-[20px] font-bold text-slate-700 text-center">
              Geniş ünlü dar ünlüye <span className="text-violet-700 font-black">dönüşür</span>.
            </div>
            <div className="py-2">
              <LetterRow
                tileSize={38}
                gap={4}
                fontSize={19}
                letters={[
                  { char: 'İ' },
                  { char: 'Z' },
                  { char: 'L' },
                  {
                    char: daralmaE >= 0.5 ? 'İ' : 'E',
                    role: daralmaE > 0.1 ? 'narrow' : 'vowel',
                  },
                  { char: 'Y' },
                  { char: 'O' },
                  { char: 'R' },
                ]}
              />
            </div>
            <div className="w-full py-2 rounded-xl bg-violet-50 text-violet-900 text-[19px] font-extrabold text-center">
              İZLE → İZLİYOR (E→İ)
            </div>
          </div>
        </CueReveal>

        {/* Column 3: Ünlü Türemesi */}
        <CueReveal visible={showTureme} className="h-full">
          <div
            className="h-full flex flex-col items-center justify-between p-5 rounded-3xl bg-white/95 border-2 shadow-md"
            style={{ borderColor: LAB_COLORS.insertBorder }}
          >
            <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[19px] font-black">
              3. Ünlü Türemesi
            </span>
            <div className="text-[20px] font-bold text-slate-700 text-center">
              Araya yeni bir ünlü <span className="text-emerald-700 font-black">eklenir</span>.
            </div>
            <div className="py-2">
              <InsertTransformRow
                left="DAR"
                inserted="A"
                right="CIK"
                insertT={turemeT}
                tileSize={38}
                gap={4}
                fontSize={19}
              />
            </div>
            <div className="w-full py-2 rounded-xl bg-emerald-50 text-emerald-900 text-[19px] font-extrabold text-center">
              DAR → DARACIK (+A)
            </div>
          </div>
        </CueReveal>
      </div>
    </TurkceLabStage>
  );
}
