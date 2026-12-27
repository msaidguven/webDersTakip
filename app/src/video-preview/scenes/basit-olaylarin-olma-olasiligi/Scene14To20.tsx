'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Users } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FractionDisplay,
  MathStage,
  PhotoCard,
  useSceneSfx,
} from './shared';

/** SAHNE 14 — VİŞNELİ, ÇİLEKLİ VE LİMONLU ŞEKER PROBLEMI (knowledge-challenge) */
export function Scene14CandyProblem(props: PreviewSceneProps) {
  const showOrder = hasReachedCue(props, 'Limonlu şeker seçilme olasılığı', 0.4);
  useSceneSfx(showOrder, props.isPlaying, 'pop', 0.18);

  return (
    <MathStage ariaLabel="Limonlu Şeker Kaç Tane?" title="Limonlu Şeker Kaç Tane?" tag="Bölüm C · Problem">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/fruit-candies.jpg`}
          alt="Meyveli sert şekerler"
          label="Şeker Kutusu"
          sublabel="Vişneli, çilekli ve limonlu"
          className="col-span-5"
          imgClassName="object-cover"
        />

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 text-center shadow-sm">
              <div className="text-[16px] font-extrabold text-rose-800">Vişneli</div>
              <div className="text-[40px] font-black text-rose-950 mt-1">6</div>
              <div className="text-[15px] font-bold text-rose-700">şeker</div>
            </div>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 text-center shadow-sm">
              <div className="text-[16px] font-extrabold text-amber-800">Limonlu</div>
              <div className="text-[40px] font-black text-amber-950 mt-1 flex items-center justify-center">
                <HelpCircle className="w-10 h-10 text-amber-700" />
              </div>
              <div className="text-[15px] font-bold text-amber-700">gizli sayı</div>
            </div>
            <div className="rounded-2xl bg-red-50 border-2 border-red-300 p-5 text-center shadow-sm">
              <div className="text-[16px] font-extrabold text-red-800">Çilekli</div>
              <div className="text-[40px] font-black text-red-950 mt-1">9</div>
              <div className="text-[15px] font-bold text-red-700">şeker</div>
            </div>
          </div>

          <CueReveal visible={showOrder}>
            <div className="rounded-2xl bg-white border-2 border-blue-600 p-5 shadow-sm text-center">
              <div className="text-[22px] font-black text-slate-900">
                Vişneli &lt; Limonlu &lt; Çilekli
              </div>
              <div className="text-[17px] font-semibold text-slate-600 mt-1">
                Limonlu şeker sayısı 6’dan fazla, 9’dan az olmalıdır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 15 — BİLİNMEYEN SAYIYI BULMA (process-flow) */
export function Scene15CandyInequality(props: PreviewSceneProps) {
  const showGt = hasReachedCue(props, 'altıdan fazla olmalı.', 0.3);
  const showLt = hasReachedCue(props, 'dokuzdan az olmalı.', 0.55);
  const showCombined = hasReachedCue(props, 'altı küçüktür x küçüktür dokuz', 0.78);
  const moveT = easeOutCubic(cueProgress(props, 'altıdan fazla olmalı.', 0.28, 0.8, 1.4));

  useSceneSfx(showCombined, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Eşitsizlik Kurma" title="Eşitsizlik Kurma" tag="Sayı Doğrusu">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
          <div className="relative h-[130px] flex items-center justify-center">
            <div className="w-[820px] h-2 bg-slate-300 rounded-full relative">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: showCombined ? '46%' : '0%', marginLeft: '27%' }}
              />
            </div>

            {/* Point 6 */}
            <div className="absolute left-[260px] flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white border-4 border-rose-600" />
              <span className="mt-3 text-[26px] font-black text-slate-900">6</span>
            </div>

            {/* Moving x */}
            <div
              className="absolute flex flex-col items-center"
              style={{
                left: `${Math.round(lerp(180, 560, moveT))}px`,
                top: '4px',
              }}
            >
              <div className="px-4 py-1.5 rounded-xl bg-amber-500 text-white text-[24px] font-black shadow-md">
                x
              </div>
            </div>

            {/* Point 9 */}
            <div className="absolute right-[260px] flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-white border-4 border-red-600" />
              <span className="mt-3 text-[26px] font-black text-slate-900">9</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <CueReveal visible={showGt}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-200 p-5 text-center">
              <div className="text-[28px] font-black text-blue-900">x &gt; 6</div>
              <div className="text-[16px] font-bold text-blue-800 mt-1">6’dan fazla</div>
            </div>
          </CueReveal>
          <CueReveal visible={showLt}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-200 p-5 text-center">
              <div className="text-[28px] font-black text-blue-900">x &lt; 9</div>
              <div className="text-[16px] font-bold text-blue-800 mt-1">9’dan az</div>
            </div>
          </CueReveal>
          <CueReveal visible={showCombined}>
            <div className="rounded-2xl bg-blue-600 text-white p-5 text-center shadow-md">
              <div className="text-[28px] font-black">6 &lt; x &lt; 9</div>
              <div className="text-[16px] font-bold mt-1">Birleşik Eşitsizlik</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 16 — EŞİTSİZLİĞİN ÇÖZÜMÜ (data-visualization) */
export function Scene16CandySolution(props: PreviewSceneProps) {
  const show7 = hasReachedCue(props, 'Yedi, altıdan büyük', 0.3);
  const show8 = hasReachedCue(props, 'Sekiz de aynı koşulları sağlar.', 0.56);
  const showFinal = hasReachedCue(props, 'yalnızca yedi veya sekiz olabilir.', 0.78);

  useSceneSfx(show7, props.isPlaying, 'pop', 0.16);
  useSceneSfx(show8, props.isPlaying, 'pop', 0.16, 1.08);
  useSceneSfx(showFinal, props.isPlaying, 'correct', 0.2);

  const nums = [5, 6, 7, 8, 9, 10];

  return (
    <MathStage ariaLabel="Olası Tam Sayılar" title="Olası Tam Sayılar" tag="6 < x < 9 Çözümü">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
          <div className="grid grid-cols-6 gap-4 items-center">
            {nums.map((n) => {
              const is7 = n === 7 && show7;
              const is8 = n === 8 && show8;
              const active = is7 || is8;
              const outOfRange = n <= 6 || n >= 9;
              return (
                <div
                  key={n}
                  className="rounded-2xl border-2 py-8 flex flex-col items-center justify-center transition-all duration-500"
                  style={{
                    borderColor: active ? '#059669' : '#CBD5E1',
                    backgroundColor: active ? '#ECFDF5' : '#F8FAFC',
                    opacity: outOfRange ? 0.35 : 1,
                    transform: active ? 'scale(1.06)' : 'scale(1)',
                  }}
                >
                  <span className={`text-[44px] font-black ${active ? 'text-emerald-800' : 'text-slate-700'}`}>
                    {n}
                  </span>
                  {active && (
                    <span className="mt-2 inline-flex items-center gap-1 text-[15px] font-extrabold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Uygun
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <CueReveal visible={showFinal}>
          <div className="rounded-2xl bg-emerald-600 text-white px-8 py-5 text-center text-[26px] font-black shadow-md">
            Limonlu Şeker Sayısı: x = 7 veya x = 8
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 17 — SINIF BAŞKANI PROBLEMI (before-after) */
export function Scene17ClassPresident(props: PreviewSceneProps) {
  const showEqual = hasReachedCue(props, 'olasılıkları eşittir.', 0.72);
  useSceneSfx(showEqual, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Kız ve Erkek Öğrencilerin Şansı" title="Kız ve Erkek Öğrencilerin Şansı" tag="Günlük Hayat">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border-2 border-rose-300 p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="text-[24px] font-black text-rose-950">Kız Öğrenciler</div>
              <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-900 text-[20px] font-black">
                12 Çıktı
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-12 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center">
                  <Users className="w-5 h-5 text-rose-600" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border-2 border-blue-300 p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="text-[24px] font-black text-blue-950">Erkek Öğrenciler</div>
              <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-900 text-[20px] font-black">
                12 Çıktı
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <CueReveal visible={showEqual}>
          <div className="rounded-2xl bg-emerald-600 text-white px-7 py-5 text-center text-[24px] font-black shadow-md">
            12 = 12 → Başkanın Kız veya Erkek Olma Olasılıkları Eşittir
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 18 — EŞİT ŞANS KAVRAMI (interface-simulation) */
export function Scene18EqualChance(props: PreviewSceneProps) {
  const scanT = cueProgress(props, 'gerçekleşme şansı birbirine eşitse', 0.15, 0.75, 2.4);
  const showRule = hasReachedCue(props, 'olasılık değeri de birbirine eşittir.', 0.6);
  const activeIdx = Math.floor(scanT * 4) % 4;
  const opts = ['A', 'B', 'C', 'D'];

  useSceneSfx(showRule, props.isPlaying, 'pop', 0.18);

  return (
    <MathStage ariaLabel="Her Çıktının Şansı Aynı mı?" title="Her Çıktının Şansı Aynı mı?" tag="Bölüm D · Eşit Şans">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/test-answer-sheet.png`}
          alt="Dört seçenekli optik cevap kâğıdı"
          label="Özdeş Test Kâğıdı"
          sublabel="A, B, C ve D seçenekleri"
          className="col-span-5"
        />

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="text-[18px] font-extrabold text-blue-700 mb-4">Seçeneklerin Şansı</div>
            <div className="grid grid-cols-4 gap-4">
              {opts.map((o, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={o}
                    className="rounded-2xl border-2 py-5 flex flex-col items-center justify-center transition-all duration-300"
                    style={{
                      borderColor: isActive ? '#2563EB' : '#CBD5E1',
                      backgroundColor: isActive ? '#DBEAFE' : '#F8FAFC',
                    }}
                  >
                    <span className="text-[32px] font-black text-slate-900">{o}</span>
                    <span className="text-[14px] font-bold text-blue-800 mt-1">Eşit Şans</span>
                  </div>
                );
              })}
            </div>
          </div>

          <CueReveal visible={showRule}>
            <div className="rounded-2xl bg-blue-600 text-white p-5 text-[21px] font-bold shadow-md">
              Bütün olası durumların gerçekleşme şansı aynıysa her bir çıktının olasılık değeri eşittir.
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 19 — BİRİM OLASILIK FORMÜLÜ (macro-focus) */
export function Scene19UnitProbabilityFormula(props: PreviewSceneProps) {
  const showDenom = hasReachedCue(props, 'olasılığı bir bölü n olur.', 0.35);
  const showLabel = hasReachedCue(props, 'birim olasılık denir.', 0.72);
  useSceneSfx(showLabel, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Birim Olasılık" title="Birim Olasılık" tag="1 / n Formülü">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col items-center justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-blue-600 px-16 py-10 shadow-lg flex items-center gap-12">
          <div className="flex flex-col items-center">
            <div className="text-[64px] font-black text-blue-700 leading-none">
              {showDenom ? '1' : '?'}
            </div>
            <div className="w-24 h-1.5 bg-slate-800 rounded-full my-3" />
            <div className="text-[64px] font-black text-slate-900 leading-none">n</div>
          </div>

          <div className="flex flex-col gap-3 max-w-[440px]">
            <div className="text-[24px] font-black text-slate-900">
              n: Eşit şanslı toplam olası durum sayısı
            </div>
            <div className="text-[20px] font-semibold text-slate-600">
              Her bir çıktının gerçekleşme olasılığı 1/n değerine eşittir.
            </div>
          </div>
        </div>

        <CueReveal visible={showLabel}>
          <div className="px-8 py-4 rounded-2xl bg-emerald-600 text-white text-[26px] font-black shadow-md">
            Birim Olasılık = 1 / n
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 20 — DÖRT SEÇENEKLİ TEST (spatial-transformation) */
export function Scene20FourChoiceExample(props: PreviewSceneProps) {
  const showBars = hasReachedCue(props, 'eşit şansa sahiptir.', 0.35);
  const showPick = hasReachedCue(props, 'dörtte birdir.', 0.7);
  useSceneSfx(showPick, props.isPlaying, 'correct', 0.18);

  const opts = ['A', 'B', 'C', 'D'];

  return (
    <MathStage ariaLabel="Dört Seçenekten Birini Seçmek" title="Dört Seçenekten Birini Seçmek" tag="Örnek: 1/4">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-4 gap-6">
          {opts.map((o, idx) => {
            const picked = showPick && idx === 1;
            return (
              <div
                key={o}
                className="rounded-3xl bg-white border-2 p-6 flex flex-col items-center justify-between gap-4 shadow-sm transition-all duration-500"
                style={{
                  borderColor: picked ? '#059669' : showBars ? '#2563EB' : '#CBD5E1',
                  backgroundColor: picked ? '#ECFDF5' : '#FFFFFF',
                  transform: picked ? 'translateY(-8px)' : 'translateY(0px)',
                }}
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-800 text-white text-[32px] font-black flex items-center justify-center">
                  {o}
                </div>
                <CueReveal visible={showBars}>
                  <FractionDisplay numerator={1} denominator={4} size="lg" color="text-blue-800" barColor="bg-blue-800" />
                </CueReveal>
                {picked && (
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[15px] font-extrabold">
                    Seçildi
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <CueReveal visible={showPick}>
          <div className="rounded-2xl bg-blue-600 text-white px-7 py-4 flex items-center justify-center gap-4 text-[24px] font-black shadow-md">
            <span>4 Eşit Seçenek</span>
            <ArrowRight className="w-6 h-6" />
            <span>Her Birinin Olasılığı: 1/4</span>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}
