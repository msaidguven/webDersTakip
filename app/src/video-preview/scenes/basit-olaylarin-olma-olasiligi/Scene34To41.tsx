'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  DieFace,
  FractionDisplay,
  MathStage,
  PhotoCard,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 34 — ZAR ÜZERİNDE ASAL SAYI GELMESİ (spatial-transformation) */
export function Scene34PrimeDiceProbability(props: PreviewSceneProps) {
  const showPrime = hasReachedCue(props, 'asal sayılar iki, üç ve beştir.', 0.54);
  const showCount = hasReachedCue(props, 'üç farklı çıktısı vardır.', 0.8);
  useSceneSfx(showPrime, props.isPlaying, 'pop', 0.18);

  const primes = new Set([2, 3, 5]);

  return (
    <MathStage ariaLabel="Zarın Üstüne Asal Sayı Gelmesi" title="Zarın Üstüne Asal Sayı Gelmesi" tag="Zar Problemi · Adım 1">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
          <div className="grid grid-cols-6 gap-5 justify-items-center">
            {([1, 2, 3, 4, 5, 6] as const).map((v) => {
              const isPrime = primes.has(v);
              const active = showPrime && isPrime;
              const dim = showPrime && !isPrime;
              return (
                <div
                  key={v}
                  className="flex flex-col items-center gap-2.5 transition-all duration-500"
                  style={{
                    transform: active ? 'translateY(-14px)' : 'translateY(0px)',
                  }}
                >
                  <DieFace value={v} size={86} highlighted={active} dimmed={dim} accent="blue" />
                  <span className={`text-[20px] font-black ${active ? 'text-blue-800' : 'text-slate-700'}`}>
                    {v} {active ? '(Asal)' : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <CueReveal visible={showCount}>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-300 px-6 py-4 text-[20px] font-bold text-slate-700">
              Not: 1 sayısı asal değildir. Tüm çıktılar: 6
            </div>
            <div className="rounded-2xl bg-blue-600 text-white px-6 py-4 text-[22px] font-black text-center">
              Asal Sayılar (2, 3, 5) → 3 Çıktı
            </div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 35 — ZAR PROBLEMININ ÇÖZÜMÜ (macro-focus) */
export function Scene35PrimeDiceSolution(props: PreviewSceneProps) {
  const showRaw = hasReachedCue(props, 'olasılığımız altıda üçtür.', 0.42);
  const showSimp = hasReachedCue(props, 'sonuç ikide bir olur.', 0.74);
  useSceneSfx(showSimp, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Üç Bölü Altı" title="Üç Bölü Altı" tag="Zar Problemi · Çözüm">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col items-center justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-blue-200 px-12 py-10 shadow-md flex items-center gap-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[16px] font-extrabold text-slate-600 uppercase">İlk Kesir</span>
            <FractionDisplay numerator={3} denominator={6} size="xl" />
          </div>

          <CueReveal visible={showRaw}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-blue-600" />
              <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 border border-blue-200">
                <span className="text-[15px] font-extrabold text-blue-800 uppercase">Sadeleştirme (÷ 3)</span>
                <FractionDisplay
                  numerator="3 ÷ 3"
                  denominator="6 ÷ 3"
                  size="lg"
                  color="text-blue-900"
                  barColor="bg-blue-900"
                />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSimp}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-emerald-600" />
              <div className="flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 text-white shadow-md">
                <span className="text-[15px] font-extrabold uppercase">En Sade Sonuç</span>
                <FractionDisplay numerator={1} denominator={2} size="xl" color="text-white" barColor="bg-white" />
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 36 — 1'DEN 18'E KART PROBLEMI (interface-simulation) */
export function Scene36NumberCardsProblem(props: PreviewSceneProps) {
  const showMult = hasReachedCue(props, 'Üç ile kalansız bölünebilen sayıları arıyoruz.', 0.4);
  const showCount = hasReachedCue(props, 'altı farklı çıktısı bulunur.', 0.78);
  const scanT = cueProgress(props, 'üç, altı, dokuz, on iki, on beş ve on sekizdir.', 0.45, 0.85, 2.2);
  useSceneSfx(showCount, props.isPlaying, 'pop', 0.18);

  const cards = Array.from({ length: 18 }, (_, i) => i + 1);
  const mults = [3, 6, 9, 12, 15, 18];
  const activeCount = showMult ? Math.max(1, Math.min(6, Math.ceil(scanT * 6))) : 0;
  const visibleMults = new Set(mults.slice(0, activeCount));

  return (
    <MathStage ariaLabel="Üçün Katı Olan Sayılar" title="Üçün Katı Olan Sayılar" tag="1–18 Kartları · Adım 1">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-5">
        <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 p-7 flex items-center justify-center shadow-sm">
          <div className="grid grid-cols-6 gap-4 w-full">
            {cards.map((n) => {
              const isHighlighted = visibleMults.has(n);
              return (
                <div
                  key={n}
                  className="h-[78px] rounded-2xl border-2 flex items-center justify-center text-[30px] font-black transition-all duration-300"
                  style={{
                    borderColor: isHighlighted ? '#2563EB' : '#CBD5E1',
                    backgroundColor: isHighlighted ? '#2563EB' : '#F8FAFC',
                    color: isHighlighted ? '#FFFFFF' : '#1E293B',
                    transform: isHighlighted ? 'scale(1.06)' : 'scale(1)',
                  }}
                >
                  {n}
                </div>
              );
            })}
          </div>
        </div>

        <CueReveal visible={showCount}>
          <div className="rounded-2xl bg-blue-600 text-white px-7 py-4 flex items-center justify-between shadow-md">
            <span className="text-[20px] font-bold">3’ün Katları: 3, 6, 9, 12, 15, 18</span>
            <span className="text-[22px] font-black bg-white/15 px-5 py-1.5 rounded-xl">
              İstenen: 6 Çıktı · Toplam: 18 Kart
            </span>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 37 — KART PROBLEMININ ÇÖZÜMÜ (process-flow) */
export function Scene37NumberCardsSolution(props: PreviewSceneProps) {
  const showRaw = hasReachedCue(props, 'olasılık kesrimiz on sekizde altıdır.', 0.45);
  const showSimp = hasReachedCue(props, 'sonuç üçte bir olur.', 0.75);
  useSceneSfx(showSimp, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Altıda Bir Değil, Üçte Bir" title="Altıda Bir Değil, Üçte Bir" tag="1–18 Kartları · Çözüm">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col items-center justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-blue-200 px-12 py-10 shadow-md flex items-center gap-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[16px] font-extrabold text-slate-600 uppercase">6 / 18</span>
            <FractionDisplay numerator={6} denominator={18} size="xl" />
          </div>

          <CueReveal visible={showRaw}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-blue-600" />
              <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 border border-blue-200">
                <span className="text-[15px] font-extrabold text-blue-800 uppercase">Sadeleştirme (÷ 6)</span>
                <FractionDisplay
                  numerator="6 ÷ 6"
                  denominator="18 ÷ 6"
                  size="lg"
                  color="text-blue-900"
                  barColor="bg-blue-900"
                />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSimp}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-emerald-600" />
              <div className="flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 text-white shadow-md">
                <span className="text-[15px] font-extrabold uppercase">Sonuç</span>
                <FractionDisplay numerator={1} denominator={3} size="xl" color="text-white" barColor="bg-white" />
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 38 — OTOBÜS KOLTUK PROBLEMI (knowledge-challenge) */
export function Scene38BusSeatProblem(props: PreviewSceneProps) {
  const showPrimes = hasReachedCue(props, 'on dört koltuğun numarası asal sayıdır.', 0.25);
  const showCounts = hasReachedCue(props, 'İstenen durum sayımız on dört', 0.68);
  useSceneSfx(showCounts, props.isPlaying, 'pop', 0.18);

  const primeSeats = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]);

  return (
    <MathStage ariaLabel="Günlük Hayatta Olasılık" title="Günlük Hayatta Olasılık" tag="Otobüs Koltukları">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/bus-interior.jpg`}
          alt="Yolcu otobüsü iç görünümü"
          label="46 Koltuklu Otobüs"
          sublabel="Asal numaralı koltuklar: 14 adet"
          className="col-span-4"
          imgClassName="object-cover"
        />

        <div className="col-span-8 flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 p-5 flex items-center justify-center shadow-sm">
            <div className="grid grid-cols-10 gap-2 w-full">
              {Array.from({ length: 46 }, (_, i) => i + 1).map((seat) => {
                const isPrime = primeSeats.has(seat);
                return (
                  <div
                    key={seat}
                    className="h-10 rounded-lg border text-[15px] font-black flex items-center justify-center transition-colors"
                    style={{
                      borderColor: showPrimes && isPrime ? '#2563EB' : '#CBD5E1',
                      backgroundColor: showPrimes && isPrime ? '#2563EB' : '#F8FAFC',
                      color: showPrimes && isPrime ? '#FFFFFF' : '#334155',
                    }}
                  >
                    {seat}
                  </div>
                );
              })}
            </div>
          </div>

          <CueReveal visible={showCounts}>
            <div className="rounded-2xl bg-blue-600 text-white px-6 py-3.5 flex items-center justify-between text-[20px] font-black">
              <span>İstenen (Asal Koltuk): 14</span>
              <span>Tüm Koltuklar: 46</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 39 — OTOBÜS PROBLEMININ ÇÖZÜMÜ (macro-focus) */
export function Scene39BusSeatSolution(props: PreviewSceneProps) {
  const showRaw = hasReachedCue(props, 'On dört bölü kırk altı kesrini elde ederiz.', 0.35);
  const showSimp = hasReachedCue(props, 'sonuç yirmi üçte yedi olur.', 0.68);
  useSceneSfx(showSimp, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="14/46 Kesrini Sadeleştirelim" title="14/46 Kesrini Sadeleştirelim" tag="Otobüs Problemi · Çözüm">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col items-center justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-blue-200 px-12 py-10 shadow-md flex items-center gap-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[16px] font-extrabold text-slate-600 uppercase">İlk Kesir</span>
            <FractionDisplay numerator={14} denominator={46} size="xl" />
          </div>

          <CueReveal visible={showRaw}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-blue-600" />
              <div className="flex flex-col items-center gap-2 px-6 py-3 rounded-2xl bg-blue-50 border border-blue-200">
                <span className="text-[15px] font-extrabold text-blue-800 uppercase">Sadeleştirme (÷ 2)</span>
                <FractionDisplay
                  numerator="14 ÷ 2"
                  denominator="46 ÷ 2"
                  size="lg"
                  color="text-blue-900"
                  barColor="bg-blue-900"
                />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSimp}>
            <div className="flex items-center gap-8">
              <ArrowRight className="w-8 h-8 text-emerald-600" />
              <div className="flex flex-col items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 text-white shadow-md">
                <span className="text-[15px] font-extrabold uppercase">Sonuç</span>
                <FractionDisplay numerator={7} denominator={23} size="xl" color="text-white" barColor="bg-white" />
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 40 — OLASILIK KAVRAMLARININ ÖZETİ (data-visualization) */
export function Scene40ProbabilityFinalSummary(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Deney,', fallbackProgress: 0.08 },
    { phrase: 'Olay,', fallbackProgress: 0.18 },
    { phrase: 'Çıktı,', fallbackProgress: 0.28 },
    { phrase: 'Olası durumlar', fallbackProgress: 0.38 },
    { phrase: 'Çıktı sayıları eşitse', fallbackProgress: 0.48 },
    { phrase: 'bir bölü n', fallbackProgress: 0.58 },
    { phrase: 'İmkânsız olayın', fallbackProgress: 0.68 },
    { phrase: 'olma ve olmama', fallbackProgress: 0.78 },
    { phrase: 'Basit olayın olasılığını', fallbackProgress: 0.88 },
  ]);

  useSceneSfx(stage >= 9, props.isPlaying, 'correct', 0.2);

  const items = [
    { title: 'Deney', desc: 'Sonucu gözlemleme eylemi', minStage: 0 },
    { title: 'Olay', desc: 'İstenen özel durum', minStage: 2 },
    { title: 'Çıktı', desc: 'Her bir sonuç', minStage: 3 },
    { title: 'Olası Durumlar', desc: 'Bütün çıktıların tamamı', minStage: 4 },
    { title: 'Eşit Olasılık', desc: 'Çıktı sayıları eşit', minStage: 5 },
    { title: 'Birim Olasılık', desc: 'Eşit şanslı: 1/n', minStage: 6 },
    { title: 'İmkânsız Olay', desc: 'Olasılık = 0', minStage: 7 },
    { title: 'Kesin Olay', desc: 'Olasılık = 1', minStage: 7 },
    { title: 'Olmama Olasılığı', desc: '1 − P(A)', minStage: 8 },
    { title: 'Basit Olay Olasılığı', desc: 'İstenen / Tüm Çıktılar', minStage: 9 },
  ];

  return (
    <MathStage ariaLabel="Öğrendiklerimizi Hatırlayalım" title="Öğrendiklerimizi Hatırlayalım" tag="Bütüncül Özet">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center">
        <div className="grid grid-cols-5 gap-4">
          {items.map((item) => {
            const visible = item.minStage === 0 || stage >= item.minStage;
            return (
              <CueReveal key={item.title} visible={visible}>
                <div className="h-[190px] rounded-2xl bg-white border-2 border-blue-200 p-4 flex flex-col justify-between shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[19px] font-black text-slate-900 leading-tight">{item.title}</div>
                    <div className="text-[15px] font-semibold text-slate-600 mt-1.5">{item.desc}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 41 — KAPANIŞ ETKİNLİĞİ (knowledge-challenge) */
export function Scene41ProbabilityClosingChallenge(props: PreviewSceneProps) {
  const showScenarios = hasReachedCue(props, 'İki farklı durumu düşün.', 0.25);
  const showThink =
    hasReachedCue(props, 'Hangisinde kazanma olasılığın daha fazladır?', 0.42) &&
    !hasReachedCue(props, 'İkinci durumda iki biletin bulunduğu için', 0.56);
  const thinkRem = cueRemainingSec(props, 'İkinci durumda iki biletin bulunduğu için', 0.56);
  const thinkProg = clamp01(1 - thinkRem / 4.0);
  const showAnswer = hasReachedCue(props, 'İkinci durumda iki biletin bulunduğu için', 0.56);
  const showFormula = hasReachedCue(props, 'Unutma, olasılık hesaplamalarında', 0.85);
  const barT = easeOutCubic(cueProgress(props, 'İkinci durumda iki biletin bulunduğu için', 0.56, 0.78, 1.2));

  useSceneSfx(showAnswer, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Kazanma Şansını Nasıl Artırırsın?" title="Kazanma Şansını Nasıl Artırırsın?" tag="Kapanış Etkinliği">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Scenario 1 */}
          <div className="rounded-3xl bg-white border-2 border-slate-300 p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <span className="px-4 py-1 rounded-full bg-slate-100 text-slate-800 text-[16px] font-black">
                1. Durum
              </span>
              <span className="text-[22px] font-black text-slate-900">1 / 100</span>
            </div>
            <div className="text-[22px] font-bold text-slate-800 mt-2">
              {showScenarios ? '1 Bilet · Toplam 100 Bilet' : 'İlk çekiliş senaryosu'}
            </div>
            <div className="h-5 rounded-full bg-slate-100 overflow-hidden mt-3">
              <div className="h-full bg-slate-500 rounded-full" style={{ width: '25%' }} />
            </div>
          </div>

          {/* Scenario 2 */}
          <div
            className="rounded-3xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm transition-all duration-500"
            style={{
              borderColor: showAnswer ? '#059669' : '#CBD5E1',
              backgroundColor: showAnswer ? '#ECFDF5' : '#FFFFFF',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-4 py-1 rounded-full bg-blue-100 text-blue-900 text-[16px] font-black">
                2. Durum
              </span>
              <span className="text-[22px] font-black text-emerald-900">2 / 100</span>
            </div>
            <div className="text-[22px] font-bold text-slate-900 mt-2">
              {showScenarios ? '2 Bilet · Toplam 100 Bilet' : 'İkinci çekiliş senaryosu'}
            </div>
            <div className="h-5 rounded-full bg-emerald-100 overflow-hidden mt-3">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                style={{ width: showAnswer ? `${Math.round(25 + 25 * barT)}%` : '25%' }}
              />
            </div>
          </div>
        </div>

        <CueReveal visible={showAnswer}>
          <div className="rounded-2xl bg-blue-600 text-white px-7 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3 text-[21px] font-black">
              <Sparkles className="w-6 h-6 shrink-0" />
              <span>
                {showFormula
                  ? 'P(A) = İstenen çıktı sayısı / Tüm çıktıların sayısı'
                  : '2 biletle istenen çıktı sayısı arttığı için kazanma olasılığı daha fazladır!'}
              </span>
            </div>
            <span className="px-4 py-1.5 rounded-xl bg-white text-blue-800 text-[18px] font-black shrink-0">
              2/100 &gt; 1/100
            </span>
          </div>
        </CueReveal>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill
              label="Düşün ve Cevabını Belirle"
              secondsLeft={Math.ceil(thinkRem)}
              progress={thinkProg}
            />
          )}
        </div>
      </div>
    </MathStage>
  );
}
