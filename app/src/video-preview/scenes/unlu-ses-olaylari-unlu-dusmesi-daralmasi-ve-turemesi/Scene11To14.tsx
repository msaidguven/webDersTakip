'use client';

import React from 'react';
import { CinematicCameraLayer } from '../../kit';
import type { PreviewSceneProps } from '../../types';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  hasReachedCue,
} from '../../timeline';
import {
  CueReveal,
  DropTransformRow,
  InsertTransformRow,
  LAB_COLORS,
  LetterRow,
  ThinkTimerPill,
  TurkceLabStage,
  useSceneSfx,
} from './shared';

/** SAHNE 11 – Şimdi Sıra Sende (knowledge-challenge, 5s pauseBefore answer) */
export function Scene11SoruZihni(props: PreviewSceneProps) {
  const showThink = hasReachedCue(props, 'hatalı kelimeyi bul', 0.36);
  const revealAnswer = hasReachedCue(props, 'doğru yazımı', 0.68);
  const answerDropT = cueProgress(props, 'doğru yazımı', 0.68, 0.88, 1.0);

  const remaining = cueRemainingSec(props, 'doğru yazımı', 0.68);
  const secondsLeft = Math.max(1, Math.min(5, Math.ceil(remaining)));
  const thinkProgress = clamp01(1 - remaining / 5);

  useSceneSfx(revealAnswer, props.isPlaying, 'correct', 0.14);

  return (
    <TurkceLabStage
      ariaLabel="Zihini kelimesindeki ünlü düşmesi yazım hatasını bulma sorusu"
      eyebrow="Etkileşimli Kontrol · 1. Soru"
      title="Şimdi Sıra Sende"
      tag="Soru 1"
      caption="Hatalı kelimeyi bul!"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-between py-2">
        {/* Question Sentence Card */}
        <div className="w-full max-w-[1000px] px-7 py-4 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm text-center">
          <p className="text-[24px] font-bold text-slate-900 leading-snug">
            “Sibirya’daki göçebe okulda okuyan çocukların{' '}
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 font-black">
              {revealAnswer ? 'zihni' : 'zihini'}
            </span>{' '}
            çok berraktı.”
          </p>
        </div>

        {/* Center Word Transformation */}
        <div className="flex flex-col items-center justify-center gap-3 p-5 rounded-3xl bg-white/95 border-2 border-sky-200 shadow-md min-w-[660px]">
          <DropTransformRow
            prefix="ZİH"
            dropped="İ"
            suffix="N"
            extra="İ"
            dropT={revealAnswer ? answerDropT : 0}
            tileSize={64}
            gap={8}
            fontSize={32}
          />
          {!revealAnswer ? (
            <div className="text-[19px] font-bold text-slate-600">
              İkinci hecedeki dar ünlüye dikkat et!
            </div>
          ) : (
            <div className="text-[21px] font-black text-emerald-800">
              ✓ Doğru yazım: ZİHNİ (ünlü düşmesi gerçekleşir)
            </div>
          )}
        </div>

        {/* Think Timer OR Explanation */}
        <div className="h-[52px] flex items-center justify-center">
          {showThink && !revealAnswer && (
            <ThinkTimerPill secondsLeft={secondsLeft} progress={thinkProgress} />
          )}
          {revealAnswer && (
            <div className="px-6 py-2 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[19px] font-extrabold">
              ZİHİN + İ → ZİHNİ (son hecedeki İ sesi düşer)
            </div>
          )}
        </div>
      </div>
    </TurkceLabStage>
  );
}

/** SAHNE 12 – Doğru Kelimeyi Bul (knowledge-challenge, 5s pause before answer) */
export function Scene12SoruAzicik(props: PreviewSceneProps) {
  const showThink = hasReachedCue(props, 'düşün bakalım', 0.34);
  const revealAnswer = hasReachedCue(props, 'doğru yazım', 0.62);
  const insertT = cueProgress(props, 'doğru yazım', 0.62, 0.85, 1.0);

  const remaining = cueRemainingSec(props, 'doğru yazım', 0.62);
  const secondsLeft = Math.max(1, Math.min(5, Math.ceil(remaining)));
  const thinkProgress = clamp01(1 - remaining / 5);

  useSceneSfx(revealAnswer, props.isPlaying, 'correct', 0.14);

  return (
    <TurkceLabStage
      ariaLabel="Azcık kelimesindeki ünlü türemesi yazım hatasını düzeltme sorusu"
      eyebrow="Etkileşimli Kontrol · 2. Soru"
      title="Doğru Kelimeyi Bul"
      tag="Soru 2"
      caption="Azıcık doğru yazımdır."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-between py-2">
        {/* Question Sentence Card */}
        <div className="w-full max-w-[1000px] px-7 py-4 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm text-center">
          <p className="text-[24px] font-bold text-slate-900 leading-snug">
            “Sıcak çorbadan{' '}
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 font-black">
              {revealAnswer ? 'azıcık' : 'azcık'}
            </span>{' '}
            içince içi ısındı.”
          </p>
        </div>

        {/* Center Word Transformation */}
        <div className="flex flex-col items-center justify-center gap-3 p-5 rounded-3xl bg-white/95 border-2 border-emerald-200 shadow-md min-w-[660px]">
          <InsertTransformRow
            left="AZ"
            inserted="I"
            right="CIK"
            insertT={revealAnswer ? insertT : 0}
            tileSize={64}
            gap={8}
            fontSize={32}
          />
          {!revealAnswer ? (
            <div className="text-[19px] font-bold text-slate-600">
              “Azcık” kelimesi doğru yazılmış mı?
            </div>
          ) : (
            <div className="text-[21px] font-black text-emerald-800">
              ✓ Doğru yazım: AZICIK (araya I ünlüsü türer)
            </div>
          )}
        </div>

        {/* Think Timer OR Explanation */}
        <div className="h-[52px] flex items-center justify-center">
          {showThink && !revealAnswer && (
            <ThinkTimerPill secondsLeft={secondsLeft} progress={thinkProgress} />
          )}
          {revealAnswer && (
            <div className="px-6 py-2 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[19px] font-extrabold">
              AZ + CIK → AZICIK (Ünlü Türemesi)
            </div>
          )}
        </div>
      </div>
    </TurkceLabStage>
  );
}

/** SAHNE 13 – Öğrendiklerimizi Hatırlayalım (process-flow, layered-slide) */
export function Scene13GenelOzet(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, 'ünlü düşmesinde', 0.16);
  const show2 = hasReachedCue(props, 'ünlü daralmasında', 0.34);
  const show3 = hasReachedCue(props, 'ünlü türemesinde', 0.52);
  const showExceptions = hasReachedCue(props, 'ayrıca ikilemelerde', 0.72);

  useSceneSfx(show1, props.isPlaying, 'pop', 0.1);
  useSceneSfx(show2, props.isPlaying, 'pop', 0.1);
  useSceneSfx(show3, props.isPlaying, 'pop', 0.1);
  useSceneSfx(showExceptions, props.isPlaying, 'correct', 0.12);

  return (
    <TurkceLabStage
      ariaLabel="Ünlü düşmesi, daralması ve türemesi ile iki önemli istisnanın genel özeti"
      eyebrow="Genel Özet · Büyük Resim"
      title="Öğrendiklerimizi Hatırlayalım"
      tag="Özet"
      caption="Üç ses olayı, üç farklı değişim."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-5">
        <div className="grid grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="p-5 rounded-3xl bg-white/95 border-2 border-rose-200 shadow-sm flex flex-col items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[18px] font-black">
              Ünlü Düşmesi
            </span>
            <div className="text-[26px] font-black text-slate-900">
              AKIL → AKLIMIZ
            </div>
            <div className="text-[19px] font-bold text-slate-600 text-center">
              {show1 ? 'İkinci hecedeki dar ünlü kaybolur.' : 'Ses kaybı'}
            </div>
          </div>

          {/* Card 2 */}
          <CueReveal visible={show2}>
            <div className="p-5 rounded-3xl bg-white/95 border-2 border-violet-200 shadow-sm flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-violet-100 text-violet-900 text-[18px] font-black">
                Ünlü Daralması
              </span>
              <div className="text-[26px] font-black text-slate-900">
                İZLE → İZLİYOR
              </div>
              <div className="text-[19px] font-bold text-slate-600 text-center">
                Geniş ünlü dar ünlüye dönüşür.
              </div>
            </div>
          </CueReveal>

          {/* Card 3 */}
          <CueReveal visible={show3}>
            <div className="p-5 rounded-3xl bg-white/95 border-2 border-emerald-200 shadow-sm flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-black">
                Ünlü Türemesi
              </span>
              <div className="text-[26px] font-black text-slate-900">
                DAR → DARACIK
              </div>
              <div className="text-[19px] font-bold text-slate-600 text-center">
                Kelime arasına yeni ünlü gelir.
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Two Key Exceptions */}
        <CueReveal visible={showExceptions}>
          <div className="grid grid-cols-2 gap-5">
            <div className="px-6 py-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-[19px] font-extrabold text-center">
              İstisna 1: İkilemelerde ünlü düşmesi olmaz (omuz omuza)
            </div>
            <div className="px-6 py-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-[19px] font-extrabold text-center">
              İstisna 2: Her -yor eki daralma değildir (geliyor)
            </div>
          </div>
        </CueReveal>
      </div>
    </TurkceLabStage>
  );
}

/** SAHNE 14 – Türkçeyi Daha İyi Anlamak (macro-focus, zoom-out closing) */
export function Scene14Kapanis(props: PreviewSceneProps) {
  const showReflection = hasReachedCue(props, 'konuşmayı kolaylaştırmakla', 0.25);
  const showClosing = hasReachedCue(props, 'doğru tanımakla başlar', 0.68);
  const morphT = easeInOutCubic(clamp01(props.progress * 1.4));

  return (
    <TurkceLabStage
      ariaLabel="Ses olaylarının Türkçeyi daha hızlı ve anlaşılır kılmasını özetleyen kapanış sahnesi"
      eyebrow="Kapanış · Düşün ve Keşfet"
      title="Türkçeyi Daha İyi Anlamak"
      tag="Sonuç"
      caption="Türkçeyi keşfetmeye devam et!"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-out" zoomFrom={1.06} zoomTo={1.0}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
          {/* Balanced 3 Concept Pillars */}
          <div className="w-full max-w-[1040px] grid grid-cols-3 gap-5">
            <div
              className="p-5 rounded-3xl bg-white/95 border-2 shadow-sm flex flex-col items-center gap-2"
              style={{ borderColor: LAB_COLORS.dropBorder }}
            >
              <LetterRow
                tileSize={40}
                gap={4}
                fontSize={19}
                letters={[
                  { char: 'A' },
                  { char: 'K' },
                  { char: 'L' },
                  { char: 'I', role: 'drop' },
                  { char: 'M' },
                  { char: 'I' },
                  { char: 'Z' },
                ]}
              />
              <span className="text-[20px] font-black text-rose-800 mt-1">Ünlü Düşmesi</span>
            </div>

            <div
              className="p-5 rounded-3xl bg-white/95 border-2 shadow-sm flex flex-col items-center gap-2"
              style={{ borderColor: LAB_COLORS.narrowBorder }}
            >
              <LetterRow
                tileSize={40}
                gap={4}
                fontSize={19}
                letters={[
                  { char: 'İ' },
                  { char: 'Z' },
                  { char: 'L' },
                  { char: morphT > 0.4 ? 'İ' : 'E', role: 'narrow' },
                  { char: 'Y' },
                  { char: 'O' },
                  { char: 'R' },
                ]}
              />
              <span className="text-[20px] font-black text-violet-800 mt-1">Ünlü Daralması</span>
            </div>

            <div
              className="p-5 rounded-3xl bg-white/95 border-2 shadow-sm flex flex-col items-center gap-2"
              style={{ borderColor: LAB_COLORS.insertBorder }}
            >
              <LetterRow
                tileSize={40}
                gap={4}
                fontSize={19}
                letters={[
                  { char: 'D' },
                  { char: 'A' },
                  { char: 'R' },
                  { char: 'A', role: 'insert' },
                  { char: 'C' },
                  { char: 'I' },
                  { char: 'K' },
                ]}
              />
              <span className="text-[20px] font-black text-emerald-800 mt-1">Ünlü Türemesi</span>
            </div>
          </div>

          <CueReveal visible={showReflection}>
            <div className="max-w-[920px] px-7 py-4 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-950 text-[21px] font-bold text-center shadow-sm">
              Ses olayları konuşmayı kolaylaştırır ve iletişimimizi daha akıcı, anlaşılır hâle getirir.
            </div>
          </CueReveal>

          <CueReveal visible={showClosing}>
            <div className="px-7 py-3 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-950 text-[20px] font-black">
              Türkçeyi doğru kullanmak, kelimeleri doğru tanımakla başlar!
            </div>
          </CueReveal>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}
