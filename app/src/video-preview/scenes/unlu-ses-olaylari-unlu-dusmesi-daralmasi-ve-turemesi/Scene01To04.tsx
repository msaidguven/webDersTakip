'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
} from '../../kit';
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
  DropTransformRow,
  LAB_COLORS,
  LetterRow,
  TurkceLabStage,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 01 – Kelimelerin Gizemli Değişimi (macro-focus, zoom-in) */
export function Scene01KelimelerinDegisimi(props: PreviewSceneProps) {
  const suffixT = cueProgress(props, 'ek getirdiğimizde', 0.22, 0.42, 0.9);
  const dropT = cueProgress(props, 'ses kayboldu', 0.44, 0.68, 1.0);
  const showRule = hasReachedCue(props, 'ünlü düşmesi', 0.72);

  useSceneSfx(suffixT > 0.1, props.isPlaying, 'pop', 0.12);
  useSceneSfx(dropT > 0.15, props.isPlaying, 'whoosh', 0.14);
  useSceneSfx(showRule, props.isPlaying, 'correct', 0.12);

  const camT = easeInOutCubic(clamp01(props.progress));
  const e = easeInOutCubic(dropT);
  const suffixSlide = easeOutBack(suffixT);

  // Physical horizontal assembly: AKIL + IMIZ -> AKLIMIZ
  // Letters: A K I L   +   I M I Z
  const tileSize = 76;
  const gap = 10;
  const step = tileSize + gap; // 86px
  const dropOpacity = clamp01(1 - e * 1.5);
  const dropScale = lerp(1, 0.2, e);
  const dropDy = lerp(0, -46, e);
  const collapseShift = -step * e;
  const suffixApproachX = lerp(90, 0, suffixSlide) + collapseShift;

  return (
    <TurkceLabStage
      ariaLabel="Akıl kelimesine ek gelince I harfinin düşerek aklımız kelimesine dönüşmesi"
      eyebrow="Türkçenin Ses Laboratuvarı · Açılış"
      title="Kelimelerin Gizemli Değişimi"
      tag="Keşif"
      caption="Bir harf kaybolursa ne olur?"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={camT}
        preset="zoom-in"
        zoomFrom={1.0}
        zoomTo={1.06}
        originXPercent={50}
        originYPercent={52}
      >
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
          {/* Background subtle soundwave lab indicator */}
          <ParallaxDepthLayer progress={camT} depth={-0.6} className="w-full flex justify-center">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/95 border border-slate-200 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              <span className="text-[20px] font-bold text-slate-700">
                Renk Kodu:{' '}
                <span className="text-teal-700 font-extrabold">Ünlü</span> ·{' '}
                <span className="text-slate-900 font-extrabold">Ünsüz</span> ·{' '}
                <span className="text-rose-700 font-extrabold">Kaybolan Ses</span>
              </span>
            </div>
          </ParallaxDepthLayer>

          {/* Main Physical Typography Stage (always crisp at t=0) */}
          <div className="relative flex items-center justify-center px-10 py-9 rounded-3xl bg-white/95 border-2 border-slate-200 shadow-lg min-w-[780px]">
            <div
              className="flex items-center justify-center"
              style={{
                transform: `translate3d(${r2((step * e) / 2)}px, 0, 0)`,
              }}
            >
              {/* AKIL */}
              <LetterRow
                tileSize={tileSize}
                gap={gap}
                fontSize={40}
                letters={[
                  { char: 'A' },
                  { char: 'K' },
                  {
                    char: 'I',
                    role: e > 0.06 ? 'drop' : 'vowel',
                    dy: dropDy,
                    scale: dropScale,
                    opacity: dropOpacity,
                    strike: e > 0.12 && e < 0.75,
                  },
                  { char: 'L', dx: collapseShift },
                ]}
              />

              {/* + IMIZ Suffix */}
              {suffixT > 0.02 && (
                <div
                  className="inline-flex items-center"
                  style={{
                    marginLeft: '14px',
                    opacity: clamp01(suffixT * 1.8),
                    transform: `translate3d(${r2(suffixApproachX)}px, 0, 0)`,
                  }}
                >
                  {e < 0.45 && (
                    <span
                      className="text-[36px] font-black text-amber-600 mr-3"
                      style={{ opacity: clamp01(1 - e * 2.3) }}
                    >
                      +
                    </span>
                  )}
                  <LetterRow
                    tileSize={tileSize}
                    gap={gap}
                    fontSize={40}
                    letters={[
                      { char: 'I' },
                      { char: 'M' },
                      { char: 'I' },
                      { char: 'Z' },
                    ]}
                  />
                </div>
              )}
            </div>

            {/* Subtle particle burst when I drops */}
            {e > 0.15 && e < 0.95 && (
              <svg
                viewBox="0 0 120 80"
                className="absolute -top-6 left-[34%] w-[120px] h-[80px] pointer-events-none"
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((i) => {
                  const angle = -Math.PI * (0.15 + i * 0.175);
                  const dist = lerp(8, 38, e);
                  const px = 60 + Number((Math.cos(angle) * dist).toFixed(2));
                  const py = 64 + Number((Math.sin(angle) * dist).toFixed(2));
                  return (
                    <circle
                      key={i}
                      cx={r2(px)}
                      cy={r2(py)}
                      r={r2(lerp(5, 1.5, e))}
                      fill={LAB_COLORS.drop}
                      opacity={clamp01(1 - e)}
                    />
                  );
                })}
              </svg>
            )}
          </div>

          {/* Rule Reveal */}
          <CueReveal visible={showRule}>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-sm">
              <span className="px-3 py-1 rounded-lg bg-rose-100 text-rose-800 text-[19px] font-black">
                I düştü
              </span>
              <span className="text-[22px] font-extrabold text-slate-900">
                AKIL + IMIZ → <span className="text-teal-700">AKLIMIZ</span> (Ünlü Düşmesi)
              </span>
            </div>
          </CueReveal>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}

/** SAHNE 02 – Kaybolan Ünlü Harf (spatial-transformation, sequential examples) */
export function Scene02UnluDusmesi(props: PreviewSceneProps) {
  const splitT = cueProgress(props, 'akıl kelimesine', 0.18, 0.3, 0.7);
  const akilDropT = cueProgress(props, 'ı sesi düşer', 0.28, 0.44, 0.9);
  const showBurun = hasReachedCue(props, 'burun kelimesine', 0.46);
  const burunDropT = cueProgress(props, 'burnunu', 0.52, 0.64, 0.85);
  const showAlin = hasReachedCue(props, 'alın kelimesine', 0.65);
  const alinDropT = cueProgress(props, 'alnından', 0.7, 0.8, 0.85);
  const showGonul = hasReachedCue(props, 'gönül kelimesi', 0.82);
  const gonulDropT = cueProgress(props, 'gönlümce', 0.86, 0.96, 0.85);

  useSceneSfx(akilDropT > 0.2, props.isPlaying, 'whoosh', 0.12);
  useSceneSfx(showBurun, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showAlin, props.isPlaying, 'pop', 0.11);
  useSceneSfx(showGonul, props.isPlaying, 'pop', 0.11);

  const syllableGap = lerp(0, 18, easeInOutCubic(splitT)) * (1 - easeInOutCubic(akilDropT));

  return (
    <TurkceLabStage
      ariaLabel="İki heceli sözcüklerde son hecedeki dar ünlünün düşmesi"
      eyebrow="Ünlü Düşmesi · Kural ve Örnekler"
      title="Kaybolan Ünlü Harf"
      tag="Kural"
      caption="İkinci hecedeki dar ünlü kaybolur."
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking" zoomFrom={1} zoomTo={1.03}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
          {/* Left Hero: AKIL -> A | KIL -> AKLIMIZ (always crisp at t=0) */}
          <div className="col-span-6 flex flex-col items-center justify-center gap-5 p-6 rounded-3xl bg-white/95 border-2 border-slate-200 shadow-md h-full max-h-[380px]">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-teal-50 border border-teal-300 text-teal-900 text-[18px] font-extrabold">
              2 Heceli Kök + Ünlüyle Başlayan Ek
            </div>

            {/* Syllable separation indicator */}
            <div className="flex items-center justify-center gap-2 text-[20px] font-bold text-slate-600">
              <span>1. Hece: A</span>
              <span className="text-slate-300">|</span>
              <span className="text-teal-700 font-extrabold">
                2. Hece: K<span className="underline decoration-rose-500 decoration-2">I</span>L
              </span>
            </div>

            <div style={{ transform: `translate3d(${r2(-syllableGap / 2)}px, 0, 0)` }}>
              <DropTransformRow
                prefix="AK"
                dropped="I"
                suffix="L"
                extra="IMIZ"
                dropT={akilDropT}
                tileSize={58}
                gap={7}
                fontSize={30}
              />
            </div>

            <div className="text-[20px] font-bold text-slate-700 text-center">
              {akilDropT > 0.6 ? (
                <span className="text-teal-800 font-extrabold">
                  Sonuç: AKLIMIZ (düşen ses yazılmaz)
                </span>
              ) : (
                <span>A · KIL + IMIZ → dar ünlü (I) düşer</span>
              )}
            </div>
          </div>

          {/* Right Column: Sequential Examples */}
          <div className="col-span-6 flex flex-col justify-center gap-4">
            <CueReveal visible={showBurun}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  BURUN + UNU
                </div>
                <DropTransformRow
                  prefix="BUR"
                  dropped="U"
                  suffix="N"
                  extra="UNU"
                  dropT={burunDropT}
                  tileSize={44}
                  gap={5}
                  fontSize={22}
                />
              </div>
            </CueReveal>

            <CueReveal visible={showAlin}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  ALIN + INDAN
                </div>
                <DropTransformRow
                  prefix="AL"
                  dropped="I"
                  suffix="N"
                  extra="INDAN"
                  dropT={alinDropT}
                  tileSize={40}
                  gap={4}
                  fontSize={20}
                />
              </div>
            </CueReveal>

            <CueReveal visible={showGonul}>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl bg-white/95 border-2 border-slate-200 shadow-sm">
                <div className="text-[19px] font-extrabold text-slate-700 shrink-0">
                  GÖNÜL + ÜMCE
                </div>
                <DropTransformRow
                  prefix="GÖN"
                  dropped="Ü"
                  suffix="L"
                  extra="ÜMCE"
                  dropT={gonulDropT}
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

/** SAHNE 03 – Kelimeyi Doğru Yazalım (before-after, scale-morph) */
export function Scene03DogruYazim(props: PreviewSceneProps) {
  const wrongCue = hasReachedCue(props, 'gönülümce değil', 0.35);
  const extractT = cueProgress(props, 'gönlümce yazarız', 0.4, 0.72, 1.0);
  const showRight = hasReachedCue(props, 'dikkat et', 0.74);

  useSceneSfx(wrongCue, props.isPlaying, 'wrong', 0.13);
  useSceneSfx(showRight, props.isPlaying, 'correct', 0.14);

  return (
    <TurkceLabStage
      ariaLabel="Gönülümce yanlış yazımından gereksiz ü harfinin çıkarılarak gönlümce doğru yazımına dönüşmesi"
      eyebrow="Doğru Yazım · Karşılaştırma"
      title="Kelimeyi Doğru Yazalım"
      tag="Yazım"
      caption="Gönlümce doğru yazımdır."
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.04}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
          {/* Interactive Extraction Stage */}
          <div className="w-full max-w-[920px] p-7 rounded-3xl bg-white/95 border-2 border-slate-200 shadow-lg flex flex-col items-center gap-6">
            <div className="flex items-center justify-between w-full px-2">
              <span className="px-4 py-1.5 rounded-full bg-rose-50 border border-rose-300 text-rose-800 text-[19px] font-extrabold">
                Hatalı Yazım: GÖNÜLÜMCE ❌
              </span>
              <span className="px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[19px] font-extrabold">
                Doğru Yazım: GÖNLÜMCE ✓
              </span>
            </div>

            {/* Physical Extraction */}
            <div className="py-3">
              <DropTransformRow
                prefix="GÖN"
                dropped="Ü"
                suffix="L"
                extra="ÜMCE"
                dropT={extractT}
                tileSize={68}
                gap={8}
                fontSize={34}
              />
            </div>

            <CueReveal visible={showRight}>
              <div className="px-6 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-[21px] font-extrabold text-center">
                Düşen ünlüyü yazmaya devam edersek yazım hatası olur!
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}

/** SAHNE 04 – İkilemelerde Kural Değişiyor (before-after, camera-pan) */
export function Scene04IkilemeIstisnasi(props: PreviewSceneProps) {
  const protectT = cueProgress(props, 'omuz kelimesindeki', 0.32, 0.56, 0.9);
  const showWrong = hasReachedCue(props, 'omuz omza', 0.65);

  useSceneSfx(protectT > 0.25, props.isPlaying, 'correct', 0.13);
  useSceneSfx(showWrong, props.isPlaying, 'wrong', 0.13);

  const approachPx = Number((Math.sin(clamp01(protectT) * Math.PI) * 14).toFixed(2));

  return (
    <TurkceLabStage
      ariaLabel="İkilemelerde ünlü düşmesinin gerçekleşmediğini gösteren omuz omuza örneği"
      eyebrow="Önemli İstisna · İkilemeler"
      title="İkilemelerde Kural Değişiyor"
      tag="İstisna"
      caption="İkilemelerde ünlü düşmesi olmaz."
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="pan-right" panXFrom={14} panXTo={-14}>
        <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col items-center justify-center gap-6">
          {/* Correct Reduplication */}
          <div className="w-full max-w-[960px] p-6 rounded-3xl bg-white/95 border-2 border-emerald-300 shadow-md flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[18px] font-extrabold">
                İkileme Kuralı
              </span>
              <span className="text-[22px] font-black text-emerald-800">
                OMUZ OMUZA ✓ (U harfi korunur)
              </span>
            </div>

            <div className="flex items-center justify-center gap-6">
              <div style={{ transform: `translate3d(${r2(approachPx)}px, 0, 0)` }}>
                <LetterRow
                  tileSize={58}
                  gap={7}
                  fontSize={30}
                  letters={[
                    { char: 'O' },
                    { char: 'M' },
                    { char: 'U', role: protectT > 0.1 ? 'rule' : 'vowel' },
                    { char: 'Z' },
                  ]}
                />
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-900 text-[20px] font-black">
                Korunur
              </div>

              <div style={{ transform: `translate3d(${r2(-approachPx)}px, 0, 0)` }}>
                <LetterRow
                  tileSize={58}
                  gap={7}
                  fontSize={30}
                  letters={[
                    { char: 'O' },
                    { char: 'M' },
                    { char: 'U', role: protectT > 0.1 ? 'rule' : 'vowel' },
                    { char: 'Z' },
                    { char: 'A' },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Wrong Comparison */}
          <CueReveal visible={showWrong} className="w-full max-w-[960px]">
            <div className="p-4 rounded-2xl bg-rose-50/95 border-2 border-rose-300 flex items-center justify-between px-8 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="px-3.5 py-1 rounded-lg bg-rose-600 text-white text-[18px] font-black">
                  YANLIŞ ❌
                </span>
                <span className="text-[28px] font-black text-rose-900 tracking-wide line-through decoration-rose-600 decoration-4">
                  OMUZ OMZA
                </span>
              </div>
              <span className="text-[20px] font-bold text-rose-900">
                İkilemelerde ünlü düşürülmez!
              </span>
            </div>
          </CueReveal>
        </div>
      </CinematicCameraLayer>
    </TurkceLabStage>
  );
}
