'use client';

import React from 'react';
import { CheckCircle2, Droplets, Music2, Sparkles, UtensilsCrossed } from 'lucide-react';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BIR_ELLERI_POEM_LINES,
  CinematicCameraLayer,
  PaperSheet,
  ParallaxDepthLayer,
  POEM_COLORS,
  PoetryReveal,
  PoetryStage,
  r2,
  SceneRevealMask,
  SEKIZ_DIZE_LINES,
  SoundWaveBars,
  ThinkTimerPill,
} from './shared';

/** SAHNE 5 — Şimdi Sen Say! (8 dize = ? dörtlük) */
export function PoemScene05EightLinesQuestion(props: PreviewSceneProps) {
  const showAnswer = hasReachedCue(props, 'Evet! Sekiz dize', 0.81);
  const splitP = cueProgress(props, 'iki dörtlük oluşturur', 0.82, 0.96, 1.4);
  const splitGap = r2(lerp(6, 26, easeOutCubic(splitP)));

  return (
    <PoetryStage
      ariaLabel="Şimdi Sen Say — Sekiz satırın düşünme süresinden sonra iki dörtlüğe ayrılması"
      eyebrow="6. Sınıf · Türkçe · Düşünme Etkinliği"
      title="Şimdi Sen Say!"
      rightTag={showAnswer ? '8 Dize = 2 Dörtlük' : '8 Dize = ? Dörtlük'}
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] bottom-[88px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-center min-h-0 overflow-hidden">
        {/* Left: 8 lines splitting into 2 groups after thinking pause */}
        <div className="col-span-7 min-h-0 h-full flex flex-col justify-center" style={{ gap: `${splitGap}px` }}>
          {[0, 1].map((grpIdx) => {
            const slice = SEKIZ_DIZE_LINES.slice(grpIdx * 4, grpIdx * 4 + 4);
            return (
              <div
                key={grpIdx}
                className="relative rounded-2xl px-5 py-2.5 border-[3px]"
                style={{
                  backgroundColor: showAnswer
                    ? grpIdx === 0
                      ? '#ECFDF5'
                      : '#FEF3C7'
                    : '#FFFFFF',
                  borderColor: showAnswer
                    ? grpIdx === 0
                      ? POEM_COLORS.teal
                      : POEM_COLORS.amber
                    : '#DDD5C5',
                }}
              >
                {showAnswer && (
                  <div
                    className="absolute -top-3.5 right-4 px-3.5 py-0.5 rounded-full text-[18px] font-black text-white shadow-sm"
                    style={{
                      backgroundColor: grpIdx === 0 ? POEM_COLORS.teal : POEM_COLORS.amber,
                    }}
                  >
                    {grpIdx + 1}. Dörtlük
                  </div>
                )}
                <div className="space-y-1">
                  {slice.map((line) => (
                    <div
                      key={line}
                      className="text-[20px] font-bold text-slate-900 leading-[1.35] truncate"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: question, timer pill, then answer */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-6 items-start">
          <div className="w-full rounded-3xl bg-white border-2 border-amber-400 p-6 shadow-md">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-amber-800">
              Soru
            </div>
            <div className="mt-2 text-[28px] font-black text-slate-900 leading-snug">
              8 dize kaç dörtlük oluşturur?
            </div>
          </div>

          {!showAnswer && (
            <ThinkTimerPill
              props={props}
              answerPhrase="Evet! Sekiz dize"
              fallbackProgress={0.81}
              totalSec={4}
            />
          )}

          {showAnswer && (
            <PoetryReveal t={splitP > 0.01 ? splitP : 1} className="w-full">
              <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-600 p-6 shadow-md">
                <div className="flex items-center gap-2.5 text-emerald-800 text-[19px] font-black">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span>2 Dörtlük</span>
                </div>
                <div className="mt-2 text-[24px] font-black text-slate-900">
                  8 Dize ÷ 4 = 2 Dörtlük
                </div>
              </div>
            </PoetryReveal>
          )}
        </div>
      </div>
    </PoetryStage>
  );
}

/** SAHNE 6 — Şiirin Müziği: Ahenk */
export function PoemScene06HarmonyDiscovery(props: PreviewSceneProps) {
  const waveRegular = cueProgress(props, 'akıcı ve müzikal', 0.45, 0.72, 1.4);
  const showDef = hasReachedCue(props, 'ahenk denir', 0.72);
  const highlightLines = cueProgress(props, 'Kelimelerin ve seslerin', 0.25, 0.55, 1.6);

  const sampleLines = [
    'Uzak coğrafyada bir çocuk güler,',
    'Bir elleri süt olur akşamları.',
  ];

  return (
    <PoetryStage
      ariaLabel="Şiirin Müziği: Ahenk — Şiir okuyan öğrenci ve ritmik ses dalgaları"
      eyebrow="6. Sınıf · Türkçe · Ahenk"
      title="Şiirin Müziği: Ahenk"
      rightTag="Ses Uyumu + Ritim"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking">
        <div className="absolute top-[136px] bottom-[92px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-center">
          {/* Left: Clean stylized student reading aloud + rhythmic arcs */}
          <div className="col-span-5 min-h-0 flex flex-col items-center justify-center">
            <div className="w-full rounded-[28px] bg-white border-2 border-teal-200 p-6 shadow-md flex flex-col items-center">
              <svg
                width="260"
                height="200"
                viewBox="0 0 260 200"
                aria-hidden="true"
                className="overflow-visible"
              >
                {/* Soft acoustic halo */}
                <circle cx="96" cy="96" r="68" fill="#CCFBF1" opacity="0.45" />
                {/* Stylized minimal student silhouette (educational subject focus) */}
                <circle cx="96" cy="64" r="28" fill="#0F766E" />
                <path d="M52 152C52 118 70 98 96 98C122 98 140 118 140 152" fill="#134E4A" />
                {/* Open book held in front */}
                <rect x="64" y="138" width="64" height="36" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
                <line x1="96" y1="138" x2="96" y2="174" stroke="#B45309" strokeWidth="2.5" />
                {/* Radiating rhythmic arcs synced to sceneTime */}
                {[1, 2, 3].map((ring) => {
                  const rBase = 30 + ring * 26;
                  const pulse = Number((0.55 + 0.45 * Math.sin(props.sceneTime * 3.8 - ring * 0.9)).toFixed(2));
                  return (
                    <path
                      key={ring}
                      d={`M ${r2(138 + ring * 18)} ${r2(54 - ring * 8)} Q ${r2(158 + ring * 22)} 82 ${r2(138 + ring * 18)} ${r2(110 + ring * 8)}`}
                      fill="none"
                      stroke={ring === 2 ? '#D97706' : '#0F766E'}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      opacity={r2(pulse * (0.4 + 0.6 * Math.max(0.4, waveRegular)))}
                      data-radius={rBase}
                    />
                  );
                })}
              </svg>
              <div className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[18px] font-bold">
                <Music2 className="w-5 h-5 text-teal-700" />
                Sesli Okuma ve Ritim
              </div>
            </div>
          </div>

          {/* Right: Synchronized sound waves + poem lines + concept tag */}
          <div className="col-span-7 min-h-0 flex flex-col justify-center gap-5">
            <div className="rounded-[26px] bg-white border-2 border-slate-200 p-6 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[18px] font-extrabold uppercase tracking-wider text-teal-800">
                  Düzenli Ses Dalgaları
                </span>
                <span className="text-[18px] font-bold text-amber-800">
                  {waveRegular > 0.35 ? 'Akıcı ve Müzikal' : 'Ritim Algılanıyor'}
                </span>
              </div>
              <div className="flex justify-center">
                <SoundWaveBars
                  sceneTime={props.sceneTime}
                  activeStrength={0.75 + 0.25 * waveRegular}
                  regularity={0.35 + 0.65 * waveRegular}
                  barCount={22}
                  width={540}
                  height={110}
                />
              </div>
            </div>

            <PaperSheet className="px-7 py-5" ruled={false}>
              <div className="space-y-2.5">
                {sampleLines.map((line, i) => {
                  const p = easeOutCubic(clamp01(highlightLines * 1.4 - i * 0.3));
                  return (
                    <div
                      key={line}
                      className="text-[24px] font-bold px-4 py-2 rounded-xl border-2"
                      style={{
                        backgroundColor: p > 0.35 ? '#FEF3C7' : '#FFFFFF',
                        borderColor: p > 0.35 ? POEM_COLORS.amberBright : '#E7DEC9',
                        color: POEM_COLORS.ink,
                      }}
                    >
                      {line}
                    </div>
                  );
                })}
              </div>
            </PaperSheet>

            <PoetryReveal t={showDef ? 1 : 0}>
              <div className="inline-flex items-center gap-3 px-7 py-2.5 rounded-full bg-teal-700 text-white text-[22px] font-black shadow-md">
                Ahenk = Ses Uyumu + Ritim
              </div>
            </PoetryReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 7 — Tekrarlar Şiire Ritim Katar */
const REPETITION_LINES = [
  { pre: '', hit: 'Bir', post: ' rüzgâr eser serince,' },
  { pre: '', hit: 'Bir', post: ' kuş konar yeşil dala.' },
  { pre: '', hit: 'Bir', post: ' gülüş yayılır ince,' },
  { pre: '', hit: 'Bir', post: ' neşe doğar yarına.' },
] as const;

export function PoemScene07WordRepetition(props: PreviewSceneProps) {
  const showRepeat = cueProgress(props, 'birden fazla kez', 0.28, 0.56, 1.8);
  const rhythmP = cueProgress(props, 'ritim kazandırır', 0.52, 0.78, 1.6);
  const meaningShow = hasReachedCue(props, 'duyguyu ve düşünceyi', 0.75);

  const pulseWave = (idx: number) => {
    if (rhythmP < 0.05) return 1;
    return Number((1 + 0.06 * Math.max(0, Math.sin(props.sceneTime * 4.5 - idx * 0.9))).toFixed(2));
  };

  return (
    <PoetryStage
      ariaLabel="Tekrarlar Şiire Ritim Katar — Kelime tekrarının görsel ritmi"
      eyebrow="6. Sınıf · Türkçe · Kelime Tekrarı"
      title="Tekrarlar Şiire Ritim Katar"
      rightTag="Ritim + Vurgu"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="pan-right">
        <div className="absolute top-[134px] bottom-[92px] left-[72px] right-[72px] flex flex-col items-center justify-center gap-6">
          <div className="relative w-[960px]">
            <PaperSheet className="px-10 py-8 relative">
              {/* Left-side vertical rhythm arc connecting the repeated word "Bir" */}
              <svg
                width="74"
                height="268"
                viewBox="0 0 74 268"
                className="absolute left-3 top-7 pointer-events-none"
                aria-hidden="true"
              >
                {[0, 1, 2].map((i) => {
                  const y1 = 30 + i * 68;
                  const y2 = y1 + 68;
                  const segP = clamp01((rhythmP * 3) - i);
                  return (
                    <path
                      key={i}
                      d={`M 54 ${y1} Q 14 ${(y1 + y2) / 2} 54 ${y2}`}
                      fill="none"
                      stroke={POEM_COLORS.amber}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="110"
                      strokeDashoffset={r2((1 - segP) * 110)}
                    />
                  );
                })}
              </svg>

              <div className="space-y-4 pl-14">
                {REPETITION_LINES.map((row, idx) => {
                  const isHit = showRepeat > idx * 0.2 || idx === 0;
                  return (
                    <div
                      key={row.post}
                      className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white border border-amber-200/80"
                    >
                      <span
                        className="inline-flex items-center justify-center px-4 py-1 rounded-xl text-[26px] font-black shrink-0 border-2"
                        style={{
                          backgroundColor: isHit ? '#FEF3C7' : '#F8FAFC',
                          borderColor: isHit ? POEM_COLORS.amber : '#CBD5E1',
                          color: isHit ? '#92400E' : '#334155',
                          transform: `scale(${pulseWave(idx)})`,
                        }}
                      >
                        {row.hit}
                      </span>
                      <span className="text-[26px] font-bold text-slate-900">
                        {row.post}
                      </span>
                    </div>
                  );
                })}
              </div>
            </PaperSheet>
          </div>

          <PoetryReveal t={meaningShow ? 1 : 0}>
            <div className="flex items-center gap-4 px-8 py-2.5 rounded-full bg-amber-100 border-2 border-amber-600 text-amber-950 text-[22px] font-black shadow-sm">
              <Sparkles className="w-5 h-5 text-amber-700" />
              Kelime Tekrarı = Ritim + Vurgu
            </div>
          </PoetryReveal>
        </div>
      </CinematicCameraLayer>
    </PoetryStage>
  );
}

/** SAHNE 8 — "Bir elleri..." Şiir Örneği */
export function PoemScene08RepetitionExample(props: PreviewSceneProps) {
  const hl2 = cueProgress(props, 'Bir elleri süt olur', 0.16, 0.38, 1.4);
  const hl4 = cueProgress(props, 'Bir elleri peynir olur', 0.38, 0.6, 1.4);
  const connectP = cueProgress(props, 'aynı sözlerle başlıyor', 0.56, 0.78, 1.4);
  const meaningShow = hasReachedCue(props, 'bolluk ve bereket', 0.8);

  return (
    <PoetryStage
      ariaLabel="Tekrarın Gücünü Keşfet — Bir elleri süt olur ve Bir elleri peynir olur dizelerinin bağlantısı"
      eyebrow="6. Sınıf · Türkçe · Örnek İnceleme"
      title="Tekrarın Gücünü Keşfet"
      rightTag='"Bir elleri..." Tekrarı'
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[92px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-center">
        <div className="col-span-8 min-h-0 relative">
          <PaperSheet className="px-9 py-7 relative">
            {/* Connector linking line 2 and line 4 */}
            <svg
              width="48"
              height="180"
              viewBox="0 0 48 180"
              className="absolute right-2 top-[92px] pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M 8 18 Q 40 90 8 162"
                fill="none"
                stroke={POEM_COLORS.amber}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="180"
                strokeDashoffset={r2((1 - connectP) * 180)}
              />
              {connectP > 0.85 && (
                <circle cx="8" cy="18" r="5" fill={POEM_COLORS.amber} />
              )}
              {connectP > 0.85 && (
                <circle cx="8" cy="162" r="5" fill={POEM_COLORS.amber} />
              )}
            </svg>

            <div className="space-y-3.5 pr-6">
              {BIR_ELLERI_POEM_LINES.map((line, idx) => {
                const isLine2 = idx === 1;
                const isLine4 = idx === 3;
                const active =
                  (isLine2 && hl2 > 0.1) || (isLine4 && hl4 > 0.1);
                const startsWithBir = isLine2 || isLine4;
                const rest = startsWithBir ? line.replace('Bir elleri ', '') : line;

                return (
                  <div
                    key={line}
                    className="flex items-center gap-3.5 px-5 py-3 rounded-2xl border-2"
                    style={{
                      backgroundColor: active ? '#FFFBEB' : '#FFFFFF',
                      borderColor: active ? POEM_COLORS.amber : '#E6DEC9',
                    }}
                  >
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[18px] font-black shrink-0"
                      style={{
                        backgroundColor: active ? POEM_COLORS.amber : '#F1ECE1',
                        color: active ? '#FFFFFF' : '#475569',
                      }}
                    >
                      {idx + 1}
                    </span>

                    {startsWithBir ? (
                      <div className="text-[24px] font-bold text-slate-900 flex items-center flex-wrap gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-lg font-black border"
                          style={{
                            backgroundColor: active ? '#FEF3C7' : '#F8FAFC',
                            borderColor: active ? POEM_COLORS.amber : 'transparent',
                            color: active ? '#92400E' : '#0F172A',
                          }}
                        >
                          Bir elleri
                        </span>
                        <span>{rest}</span>
                      </div>
                    ) : (
                      <span className="text-[24px] font-bold text-slate-900">
                        {line}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </PaperSheet>
        </div>

        {/* Right: Symbolic cues opened ONLY when mentioned in narration */}
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <PoetryReveal t={hl2}>
            <div className="rounded-2xl bg-white border-2 border-sky-300 px-5 py-4 shadow-sm flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                <Droplets className="w-6 h-6 text-sky-700" />
              </div>
              <div>
                <div className="text-[18px] font-black text-sky-900">2. Dize</div>
                <div className="text-[19px] font-bold text-slate-800">&ldquo;Bir elleri süt olur&rdquo;</div>
              </div>
            </div>
          </PoetryReveal>

          <PoetryReveal t={hl4}>
            <div className="rounded-2xl bg-white border-2 border-amber-300 px-5 py-4 shadow-sm flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-6 h-6 text-amber-800" />
              </div>
              <div>
                <div className="text-[18px] font-black text-amber-900">4. Dize</div>
                <div className="text-[19px] font-bold text-slate-800">&ldquo;Bir elleri peynir olur&rdquo;</div>
              </div>
            </div>
          </PoetryReveal>

          <PoetryReveal t={meaningShow ? 1 : 0}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 px-5 py-4 shadow-md">
              <div className="text-[18px] font-extrabold uppercase tracking-wider text-emerald-800">
                Anlama Katkısı
              </div>
              <div className="mt-1 text-[23px] font-black text-slate-900">
                Bolluk ve bereket
              </div>
              <div className="text-[18px] font-semibold text-slate-700">
                Tekrar ritim ve duyguyu güçlendirir.
              </div>
            </div>
          </PoetryReveal>
        </div>
      </div>
    </PoetryStage>
  );
}

/** SAHNE 9 — Şiir mi, Düzyazı mı? */
export function PoemScene09ProseComparison(props: PreviewSceneProps) {
  const poemP = cueProgress(props, 'duygu ve hayaller', 0.22, 0.54, 1.5);
  const proseP = cueProgress(props, 'tamamlanmış cümlelerle', 0.58, 0.9, 1.5);

  return (
    <PoetryStage
      ariaLabel="Şiir mi, Düzyazı mı — İki metin türünün yan yana karşılaştırılması"
      eyebrow="6. Sınıf · Türkçe · Karşılaştırma"
      title="Şiir mi, Düzyazı mı?"
      rightTag="Biçimsel Fark"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[136px] bottom-[92px] left-[64px] right-[64px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-7 items-stretch">
        {/* Left: Poem */}
        <div
          className="col-span-6 min-h-0 flex flex-col justify-between rounded-[26px] bg-white p-7 shadow-md border-[3px]"
          style={{ borderColor: poemP > 0.15 ? POEM_COLORS.amber : '#DDD5C5' }}
        >
          <div>
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-black">
              ŞİİR
            </div>
            <div className="mt-6 space-y-4">
              <div className="px-5 py-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[25px] font-bold text-slate-900">
                Yeşil ovalarda oynar çocuklar,
              </div>
              <div className="px-5 py-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[25px] font-bold text-slate-900">
                Kuşlar gibi özgürce kanat çırpar.
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-[21px] font-black text-amber-900">
              Şiir: Dizeler ve Ahenk
            </div>
          </div>
        </div>

        {/* Right: Prose (masked reveal when narration reaches it, dim preview at t=0) */}
        <div
          className="col-span-6 min-h-0 flex flex-col justify-between rounded-[26px] bg-white p-7 shadow-md border-[3px]"
          style={{
            borderColor: proseP > 0.15 ? POEM_COLORS.teal : '#CBD5E1',
            opacity: r2(Math.max(0.32, easeOutCubic(proseP))),
          }}
        >
          <ParallaxDepthLayer progress={proseP} depth={0.08}>
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-teal-100 text-teal-900 text-[18px] font-black">
              DÜZYAZI
            </div>
            <SceneRevealMask progress={Math.max(0.18, proseP)} mode="wipe-right" className="mt-6">
              <p className="text-[24px] font-semibold text-slate-900 leading-[1.6] bg-teal-50/60 border border-teal-200 rounded-2xl p-6">
                &ldquo;Danimarka&rsquo;nın geniş ovalarında yaşayan çocuklar, doğayla iç içe son derece mutlu bir yaşam sürdürürler.&rdquo;
              </p>
            </SceneRevealMask>
          </ParallaxDepthLayer>

          <div className="pt-4 border-t border-slate-200">
            <div className="text-[21px] font-black text-teal-900">
              Düzyazı: Cümleler ve Paragraflar
            </div>
          </div>
        </div>
      </div>
    </PoetryStage>
  );
}
