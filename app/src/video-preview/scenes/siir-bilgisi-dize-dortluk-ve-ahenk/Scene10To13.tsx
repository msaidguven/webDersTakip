'use client';

import React from 'react';
import { CheckCircle2, HelpCircle, Layers, Music2, AlignLeft } from 'lucide-react';
import { AnimatedFlowLine } from '../../kit';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CinematicCameraLayer,
  PaperSheet,
  ParallaxDepthLayer,
  POEM_COLORS,
  PoetryReveal,
  PoetryStage,
  r2,
  SABAH_GUNESI_POEM_LINES,
  SoundWaveBars,
  ThinkTimerPill,
} from './shared';

/** SAHNE 10 — İki Metnin Yapısı */
export function PoemScene10ProseStructure(props: PreviewSceneProps) {
  const proseFocus = cueProgress(props, 'paragraf içinde', 0.16, 0.42, 1.4);
  const stackFocus = cueProgress(props, 'dizeler alt alta', 0.4, 0.66, 1.4);
  const frameFocus = cueProgress(props, 'dörtlük gibi gruplar', 0.58, 0.82, 1.3);

  return (
    <PoetryStage
      ariaLabel="İki Metnin Yapısı — Şiirde dikey dizilim ve dörtlük, düzyazıda yatay cümle ve paragraf"
      eyebrow="6. Sınıf · Türkçe · Biçimsel Yapı"
      title="İki Metnin Yapısı"
      rightTag="Dikey vs. Yatay"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="perspective-shift">
        <div className="absolute top-[134px] bottom-[92px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-stretch">
          {/* Left: Vertical Poem Structure */}
          <div
            className="col-span-6 min-h-0 rounded-[26px] bg-white p-7 shadow-md border-[3px] flex flex-col justify-between"
            style={{ borderColor: stackFocus > 0.15 ? POEM_COLORS.amber : '#DDD5C5' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[22px] font-black text-amber-900">Şiir: Dize – Dörtlük</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-bold">
                  Alt Alta ↓
                </span>
              </div>

              <div
                className="mt-5 rounded-2xl p-4 border-2 space-y-2.5"
                style={{
                  borderColor: frameFocus > 0.25 ? POEM_COLORS.amber : '#E5DEC9',
                  backgroundColor: frameFocus > 0.25 ? '#FFFBEB' : '#FAFAF9',
                }}
              >
                {[
                  '1. Dize — kısa satır',
                  '2. Dize — ritmik durak',
                  '3. Dize — ses uyumu',
                  '4. Dize — dörtlük tamamlanır',
                ].map((label, idx) => (
                  <div
                    key={label}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-[19px] font-bold text-slate-900"
                    style={{
                      transform: `translate3d(0, ${r2((1 - easeOutCubic(clamp01(stackFocus * 2 - idx * 0.25))) * 10)}px, 0)`,
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[19px] font-bold text-slate-700">
              Biçim, ölçü ve ahenk ön plandadır.
            </div>
          </div>

          {/* Right: Horizontal Prose Structure */}
          <div
            className="col-span-6 min-h-0 rounded-[26px] bg-white p-7 shadow-md border-[3px] flex flex-col justify-between"
            style={{ borderColor: proseFocus > 0.15 ? POEM_COLORS.teal : '#CBD5E1' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[22px] font-black text-teal-900">Düzyazı: Cümle – Paragraf</span>
                <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[18px] font-bold">
                  Yan Yana →
                </span>
              </div>

              <div className="mt-5 rounded-2xl p-5 bg-teal-50/60 border-2 border-teal-200">
                <p className="text-[21px] font-semibold text-slate-900 leading-[1.65]">
                  Bir gezi yazısında cümleler yan yana ilerler. Düşünce ve gözlemler paragraf bütünlüğü içinde açıklanır. Satır sonuna gelindiğinde yeni satıra geçilir.
                </p>
                {/* Horizontal flow arrow */}
                <div className="mt-4 h-2.5 rounded-full bg-teal-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-700"
                    style={{ width: `${r2(Math.max(16, easeOutCubic(proseFocus) * 100))}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="text-[19px] font-bold text-slate-700">
              Cümle ve paragraf düzeni ön plandadır.
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 11 — Şiirin Üç Önemli Özelliği (Özet) */
export function PoemScene11ConceptSummary(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, 'her satıra dize', 0.15);
  const show2 = hasReachedCue(props, 'Dört dize', 0.36);
  const show3 = hasReachedCue(props, 'ahenk denir', 0.58);
  const showRepeatNote = hasReachedCue(props, 'Kelime tekrarları', 0.78);

  const link12 = cueProgress(props, 'Dört dize', 0.36, 0.56, 1.0);
  const link23 = cueProgress(props, 'ahenk denir', 0.58, 0.78, 1.0);

  return (
    <PoetryStage
      ariaLabel="Şiirin Üç Önemli Özelliği — Dize, Dörtlük ve Ahenk özeti"
      eyebrow="6. Sınıf · Türkçe · Büyük Özet"
      title="Şiirin Üç Önemli Özelliği"
      rightTag="Dize – Dörtlük – Ahenk"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[138px] bottom-[92px] left-[60px] right-[60px] flex flex-col justify-center gap-6">
        <div className="relative grid grid-cols-3 gap-7 items-stretch">
          {/* Connector SVG behind cards */}
          <svg
            width="1160"
            height="100"
            viewBox="0 0 1160 100"
            className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none z-0"
            aria-hidden="true"
          >
            <AnimatedFlowLine x1={350} y1={50} x2={410} y2={50} progress={link12} color={POEM_COLORS.amber} keepDotAtEnd />
            <AnimatedFlowLine x1={748} y1={50} x2={808} y2={50} progress={link23} color={POEM_COLORS.teal} keepDotAtEnd />
          </svg>

          {/* Card 1: Dize (visible at t=0 so first frame is rich) */}
          <div className="relative z-10 rounded-[26px] bg-white border-[3px] border-amber-500 p-6 shadow-md flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-amber-900 text-[22px] font-black">
              <AlignLeft className="w-6 h-6" />
              1. Dize
            </div>
            <div className="px-4 py-3 rounded-xl bg-amber-50 border-2 border-amber-300 text-[20px] font-bold text-slate-900">
              Tek bir şiir satırı
            </div>
            <p className="text-[19px] font-semibold text-slate-700">
              {show1 ? 'Şiiri oluşturan her satıra dize (mısra) denir.' : 'Şiirin en küçük satır birimi.'}
            </p>
          </div>

          {/* Card 2: Dörtlük */}
          <PoetryReveal t={show2 ? 1 : 0} className="relative z-10 flex">
            <div className="w-full rounded-[26px] bg-white border-[3px] border-teal-600 p-6 shadow-md flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-teal-900 text-[22px] font-black">
                <Layers className="w-6 h-6" />
                2. Dörtlük
              </div>
              <div className="grid grid-cols-1 gap-1.5 p-2.5 rounded-xl bg-teal-50 border-2 border-teal-300">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="px-3 py-0.5 rounded bg-white text-[18px] font-bold text-teal-900">
                    {n}. dize
                  </div>
                ))}
              </div>
              <p className="text-[19px] font-semibold text-slate-700">
                Dört dizenin bir araya gelmesiyle oluşur.
              </p>
            </div>
          </PoetryReveal>

          {/* Card 3: Ahenk */}
          <PoetryReveal t={show3 ? 1 : 0} className="relative z-10 flex">
            <div className="w-full rounded-[26px] bg-white border-[3px] border-sky-600 p-6 shadow-md flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-sky-900 text-[22px] font-black">
                <Music2 className="w-6 h-6" />
                3. Ahenk
              </div>
              <div className="flex justify-center py-1 rounded-xl bg-sky-50 border border-sky-200">
                <SoundWaveBars
                  sceneTime={props.sceneTime}
                  activeStrength={1}
                  regularity={1}
                  barCount={14}
                  width={260}
                  height={64}
                  color="#0284C7"
                />
              </div>
              <p className="text-[19px] font-semibold text-slate-700">
                Ses uyumu, ritim ve akıcılık kazandırır.
              </p>
            </div>
          </PoetryReveal>
        </div>

        <PoetryReveal t={showRepeatNote ? 1 : 0} className="flex justify-center">
          <div className="px-7 py-2.5 rounded-full bg-amber-100 border-2 border-amber-500 text-amber-950 text-[21px] font-black shadow-sm">
            Kelime tekrarları da şiirde ahenk oluşturur.
          </div>
        </PoetryReveal>
      </div>
    </PoetryStage>
  );
}

/** SAHNE 12 — Öğrendiklerini Uygula (Kontrol Sorusu) */
export function PoemScene12FinalKnowledgeCheck(props: PreviewSceneProps) {
  const showAnswer = hasReachedCue(props, 'Evet, dört dize', 0.6);
  const frameP = cueProgress(props, 'bir dörtlük meydana getiriyor', 0.68, 0.94, 1.5);

  return (
    <PoetryStage
      ariaLabel="Öğrendiklerini Uygula — Yeni şiir örneği üzerinde dize ve dörtlük sayma"
      eyebrow="6. Sınıf · Türkçe · Kontrol Sorusu"
      title="Öğrendiklerini Uygula"
      rightTag={showAnswer ? '4 Dize – 1 Dörtlük' : 'Kaç Dize? Kaç Dörtlük?'}
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[90px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0 relative">
          <div
            className="rounded-[26px] border-[4px] p-1"
            style={{
              borderColor: showAnswer ? POEM_COLORS.teal : 'transparent',
              backgroundColor: showAnswer ? 'rgba(204,251,241,0.32)' : 'transparent',
            }}
          >
            <PaperSheet className="px-8 py-6">
              <div className="space-y-3.5">
                {SABAH_GUNESI_POEM_LINES.map((line, idx) => (
                  <div
                    key={line}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border-2"
                    style={{
                      borderColor: showAnswer ? POEM_COLORS.teal : '#E6DEC9',
                    }}
                  >
                    <span className="text-[23px] font-bold text-slate-900 truncate">
                      {line}
                    </span>
                    {showAnswer && (
                      <span className="px-3 py-0.5 rounded-full bg-teal-700 text-white text-[18px] font-black shrink-0">
                        {idx + 1}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </PaperSheet>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-6 items-start">
          <div className="w-full rounded-3xl bg-white border-2 border-amber-400 p-6 shadow-md">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-amber-800">
              Soru
            </div>
            <div className="mt-2 text-[26px] font-black text-slate-900 leading-snug">
              Bu şiir parçası kaç dizeden ve kaç dörtlükten oluşur?
            </div>
          </div>

          {!showAnswer && (
            <ThinkTimerPill
              props={props}
              answerPhrase="Evet, dört dize"
              fallbackProgress={0.6}
              totalSec={4}
            />
          )}

          {showAnswer && (
            <PoetryReveal t={Math.max(0.2, frameP)} className="w-full">
              <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-600 p-6 shadow-md">
                <div className="flex items-center gap-2.5 text-emerald-800 text-[20px] font-black">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span>4 Dize – 1 Dörtlük</span>
                </div>
                <p className="mt-2 text-[19px] font-bold text-slate-800">
                  Dört ayrı satır bir araya gelerek tek bir dörtlük oluşturur.
                </p>
              </div>
            </PoetryReveal>
          )}
        </div>
      </div>
    </PoetryStage>
  );
}

/** SAHNE 13 — Kapanış: Düşün ve Yorumla */
export function PoemScene13ReflectionEnding(props: PreviewSceneProps) {
  const poemGlow = hasReachedCue(props, 'şiirle anlatmak mı', 0.25);
  const proseGlow = hasReachedCue(props, 'düzyazıyla anlatmak mı', 0.45);
  const driftX = r2(lerp(-12, 12, props.progress));

  return (
    <PoetryStage
      ariaLabel="Şiir mi, Düzyazı mı — Kapanış düşünme etkinliği"
      eyebrow="6. Sınıf · Türkçe · Kapanış"
      title="Şiir mi, Düzyazı mı?"
      rightTag="Düşün ve Yorumla"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-out">
        <div className="absolute top-[136px] bottom-[90px] left-[64px] right-[64px] flex flex-col justify-center gap-6">
          <div className="grid grid-cols-12 gap-7 items-stretch">
            <ParallaxDepthLayer progress={props.progress} depth={-0.2} className="col-span-6 flex">
              <div
                className="w-full rounded-[24px] bg-white p-6 shadow-md border-[3px]"
                style={{
                  borderColor: poemGlow ? POEM_COLORS.amber : '#DDD5C5',
                  backgroundColor: poemGlow ? '#FFFBEB' : '#FFFFFF',
                }}
              >
                <div className="text-[19px] font-black text-amber-900 mb-3">Şiir Sayfası</div>
                <div className="space-y-2 text-[22px] font-bold text-slate-900">
                  <div>Uzakta rüzgâr eser,</div>
                  <div>Sevgiyle dolar gönül.</div>
                  <div>Ritim kalbe dokunur,</div>
                  <div>Duygular dizede yaşar.</div>
                </div>
              </div>
            </ParallaxDepthLayer>

            <ParallaxDepthLayer progress={props.progress} depth={0.2} className="col-span-6 flex">
              <div
                className="w-full rounded-[24px] bg-white p-6 shadow-md border-[3px]"
                style={{
                  borderColor: proseGlow ? POEM_COLORS.teal : '#CBD5E1',
                  backgroundColor: proseGlow ? '#F0FDFA' : '#FFFFFF',
                }}
              >
                <div className="text-[19px] font-black text-teal-900 mb-3">Düzyazı Sayfası</div>
                <p className="text-[21px] font-semibold text-slate-900 leading-[1.6]">
                  Duygularımızı anlaşılır cümlelerle ve düzenli paragraflarla da anlatabiliriz. Her iki anlatım biçimi okuyucuda farklı etkiler bırakır.
                </p>
              </div>
            </ParallaxDepthLayer>
          </div>

          <div
            className="mx-auto max-w-[960px] rounded-full bg-white border-2 border-amber-500 px-8 py-3.5 shadow-lg flex items-center gap-3.5"
            style={{ transform: `translate3d(${driftX}px, 0, 0)` }}
          >
            <HelpCircle className="w-7 h-7 text-amber-700 shrink-0" />
            <span className="text-[24px] font-black text-slate-900 text-center">
              Bir duyguyu şiirle mi, düzyazıyla mı anlatmak daha etkili?
            </span>
          </div>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}
