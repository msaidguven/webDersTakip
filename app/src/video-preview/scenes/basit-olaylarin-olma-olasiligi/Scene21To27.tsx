'use client';

import React from 'react';
import { AlertCircle, CheckCircle2, Search, XCircle } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  DieFace,
  FractionDisplay,
  MathStage,
  PhotoCard,
  r2,
  useSceneSfx,
} from './shared';

/** SAHNE 21 — ZAR ÖRNEĞİ (process-flow) */
export function Scene21DiceUnitProbability(props: PreviewSceneProps) {
  const showFive = hasReachedCue(props, 'Beş gelmesi yalnızca altı olası çıktıdan biridir.', 0.45);
  const showFraction = hasReachedCue(props, 'beş gelme olasılığı altıda birdir.', 0.72);
  useSceneSfx(showFive, props.isPlaying, 'pop', 0.18);
  useSceneSfx(showFraction, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Zar Atıldığında Beş Gelmesi" title="Zar Atıldığında Beş Gelmesi" tag="Örnek: 1/6">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/dice-six-sided.jpg`}
          alt="Altı yüzlü standart zar"
          label="Hilesiz Standart Zar"
          sublabel="6 eşit şanslı yüz"
          className="col-span-4"
          imgClassName="object-cover"
        />

        <div className="col-span-8 flex flex-col justify-center gap-6">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-700 mb-4">Zarın Bütün Yüzleri</div>
            <div className="grid grid-cols-6 gap-3 justify-items-center">
              {([1, 2, 3, 4, 5, 6] as const).map((v) => (
                <div key={v} className="flex flex-col items-center gap-1.5">
                  <DieFace
                    value={v}
                    size={70}
                    highlighted={showFive && v === 5}
                    dimmed={showFive && v !== 5}
                    accent="green"
                  />
                  <span className="text-[17px] font-black text-slate-800">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <CueReveal visible={showFraction}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-7 py-4 flex items-center justify-between shadow-sm">
              <div className="text-[22px] font-black text-emerald-950">
                5 Gelme Olasılığı (6 eşit yüzden biri)
              </div>
              <FractionDisplay numerator={1} denominator={6} size="lg" color="text-emerald-900" barColor="bg-emerald-900" />
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 22 — EN KÜÇÜK ÜÇ BASAMAKLI SAYI (before-after) */
export function Scene22SmallestThreeDigit(props: PreviewSceneProps) {
  const elim100 = hasReachedCue(props, 'sıfır rakamı tekrar ettiği için', 0.28);
  const elim101 = hasReachedCue(props, 'bir rakamı tekrar eder.', 0.52);
  const pick102 = hasReachedCue(props, 'en küçük sayı yüz ikidir.', 0.76);

  useSceneSfx(elim100, props.isPlaying, 'wrong', 0.16);
  useSceneSfx(elim101, props.isPlaying, 'wrong', 0.16);
  useSceneSfx(pick102, props.isPlaying, 'correct', 0.2);

  const candidates = [
    { num: '100', reason: '0 rakamı tekrar ediyor', eliminated: elim100, valid: false },
    { num: '101', reason: '1 rakamı tekrar ediyor', eliminated: elim101, valid: false },
    { num: '102', reason: 'Bütün rakamları farklı!', eliminated: false, valid: pick102 },
  ];

  return (
    <MathStage ariaLabel="Rakamları Farklı En Küçük Sayı" title="Rakamları Farklı En Küçük Sayı" tag="Ön Koşul Kontrolü">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 gap-6">
          {candidates.map((c) => (
            <div
              key={c.num}
              className="rounded-3xl bg-white border-2 p-7 flex flex-col items-center justify-between gap-4 shadow-sm transition-all duration-500"
              style={{
                borderColor: c.valid ? '#059669' : c.eliminated ? '#E11D48' : '#CBD5E1',
                backgroundColor: c.valid ? '#ECFDF5' : c.eliminated ? '#FFF1F2' : '#FFFFFF',
                opacity: c.eliminated ? 0.55 : 1,
                transform: c.valid ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <div className="text-[60px] font-black tracking-widest text-slate-900">{c.num}</div>
              <div className="flex items-center gap-2 text-[18px] font-bold">
                {c.valid && <CheckCircle2 className="w-6 h-6 text-emerald-700" />}
                {c.eliminated && <XCircle className="w-6 h-6 text-rose-700" />}
                <span className={c.valid ? 'text-emerald-900' : c.eliminated ? 'text-rose-900' : 'text-slate-600'}>
                  {c.reason}
                </span>
              </div>
            </div>
          ))}
        </div>

        <CueReveal visible={pick102}>
          <div className="rounded-2xl bg-emerald-600 text-white px-7 py-4 text-center text-[23px] font-black shadow-md">
            Rakamları farklı en küçük üç basamaklı doğal sayı: 102
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 23 — 102 SAYISINDA RAKAM SEÇİMİ (data-visualization) */
export function Scene23DigitSelection(props: PreviewSceneProps) {
  const split = hasReachedCue(props, 'bir, sıfır ve ikidir.', 0.25);
  const highlight2 = hasReachedCue(props, 'iki seçilme olasılığı üçte birdir.', 0.68);
  useSceneSfx(highlight2, props.isPlaying, 'correct', 0.18);

  const digits = ['1', '0', '2'];

  return (
    <MathStage ariaLabel="İki Rakamının Olasılığı" title="İki Rakamının Olasılığı" tag="Örnek: 1/3">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-7">
        <div className="flex items-center justify-center gap-8">
          {digits.map((d) => {
            const isTwo = d === '2' && highlight2;
            return (
              <div
                key={d}
                className="w-[180px] h-[200px] rounded-3xl bg-white border-2 flex flex-col items-center justify-center shadow-md transition-all duration-500"
                style={{
                  borderColor: isTwo ? '#2563EB' : '#CBD5E1',
                  backgroundColor: isTwo ? '#DBEAFE' : '#FFFFFF',
                  transform: split ? (isTwo ? 'translateY(-12px) scale(1.06)' : 'translateY(0px)') : 'scale(0.95)',
                }}
              >
                <span className={`text-[76px] font-black ${isTwo ? 'text-blue-800' : 'text-slate-900'}`}>{d}</span>
                <span className="text-[16px] font-bold text-slate-600 mt-1">
                  {isTwo ? 'İstenen (1/3)' : 'Eşit Şans'}
                </span>
              </div>
            );
          })}
        </div>

        <CueReveal visible={highlight2}>
          <div className="rounded-2xl bg-white border-2 border-blue-600 px-8 py-4 flex items-center justify-center gap-6 shadow-sm max-w-[740px] mx-auto">
            <span className="text-[22px] font-black text-slate-900">
              3 farklı rakam arasından 2 seçilme olasılığı:
            </span>
            <FractionDisplay numerator={1} denominator={3} size="lg" color="text-blue-800" barColor="bg-blue-800" />
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 24 — 25 ÖĞRENCİNİN ÇEKİLİŞİ (knowledge-challenge) */
export function Scene24StudentLottery(props: PreviewSceneProps) {
  const showPull = hasReachedCue(props, 'her öğrencinin seçilme şansı aynıdır.', 0.38);
  const showAns = hasReachedCue(props, 'yirmi beşte birdir.', 0.90);
  const pullT = easeOutCubic(cueProgress(props, 'her öğrencinin seçilme şansı aynıdır.', 0.35, 0.75, 1.3));
  useSceneSfx(showAns, props.isPlaying, 'correct', 0.18);

  return (
    <MathStage ariaLabel="Herkesin Şansı Eşit" title="Herkesin Şansı Eşit" tag="25 Öğrenci Çekilişi">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <PhotoCard
          src={`${ASSET_BASE}/raffle-tickets.jpg`}
          alt="Numaralandırılmış çekiliş kâğıtları"
          label="25 Eş Öğrenci Kâğıdı"
          sublabel="Torbada karıştırılmış eşit kâğıtlar"
          className="col-span-5"
          imgClassName="object-cover"
        />

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="grid grid-cols-5 gap-2.5">
              {Array.from({ length: 25 }).map((_, idx) => {
                const n = idx + 1;
                const isPulled = showPull && n === 14;
                return (
                  <div
                    key={n}
                    className="h-11 rounded-xl border font-black text-[18px] flex items-center justify-center transition-all duration-500"
                    style={{
                      borderColor: isPulled ? '#2563EB' : '#CBD5E1',
                      backgroundColor: isPulled ? '#2563EB' : '#F8FAFC',
                      color: isPulled ? '#FFFFFF' : '#1E293B',
                      transform: isPulled ? `translateY(${r2(lerp(0, -10, pullT))}px)` : 'none',
                    }}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>

          <CueReveal visible={showAns}>
            <div className="rounded-2xl bg-blue-600 text-white px-7 py-4 flex items-center justify-between shadow-md">
              <span className="text-[22px] font-black">Her öğrencinin seçilme olasılığı:</span>
              <FractionDisplay numerator={1} denominator={25} size="md" color="text-white" barColor="bg-white" />
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 25 — OLASILIĞIN SINIRLARI (spatial-transformation) */
export function Scene25ProbabilityRange(props: PreviewSceneProps) {
  const showEndpoints = hasReachedCue(props, 'Sıfır ve bir değerleri de bu aralığa dahildir.', 0.36);
  const showForbidden = hasReachedCue(props, 'negatif olamaz ve birden büyük olamaz.', 0.68);
  const fillT = easeOutCubic(cueProgress(props, 'sıfır ile bir arasında bulunur.', 0.1, 0.55, 1.4));
  useSceneSfx(showForbidden, props.isPlaying, 'pop', 0.18);

  return (
    <MathStage ariaLabel="Olasılık 0 ile 1 Arasındadır" title="Olasılık 0 ile 1 Arasındadır" tag="Bölüm E · Sınırlar">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-7">
        <div className="rounded-3xl bg-white border border-slate-200 p-10 shadow-sm">
          <div className="relative h-[130px] flex items-center">
            {/* Forbidden left (< 0) */}
            <div
              className="w-[180px] h-4 rounded-l-full transition-opacity duration-500"
              style={{ backgroundColor: showForbidden ? '#FDA4AF' : '#E2E8F0', opacity: showForbidden ? 1 : 0.4 }}
            />
            {/* Valid 0..1 */}
            <div className="flex-1 h-5 bg-slate-200 relative overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-500"
                style={{ width: `${Math.round(fillT * 100)}%` }}
              />
            </div>
            {/* Forbidden right (> 1) */}
            <div
              className="w-[180px] h-4 rounded-r-full transition-opacity duration-500"
              style={{ backgroundColor: showForbidden ? '#FDA4AF' : '#E2E8F0', opacity: showForbidden ? 1 : 0.4 }}
            />

            {/* 0 Marker */}
            <div className="absolute left-[168px] flex flex-col items-center">
              <div
                className="w-8 h-8 rounded-full border-4 transition-colors"
                style={{
                  borderColor: '#1D4ED8',
                  backgroundColor: showEndpoints ? '#1D4ED8' : '#FFFFFF',
                }}
              />
              <span className="mt-3 text-[28px] font-black text-slate-900">0</span>
            </div>

            {/* 1 Marker */}
            <div className="absolute right-[168px] flex flex-col items-center">
              <div
                className="w-8 h-8 rounded-full border-4 transition-colors"
                style={{
                  borderColor: '#1D4ED8',
                  backgroundColor: showEndpoints ? '#1D4ED8' : '#FFFFFF',
                }}
              />
              <span className="mt-3 text-[28px] font-black text-slate-900">1</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-5 text-center">
            <div className="text-[30px] font-black text-blue-900">0 ≤ P(A) ≤ 1</div>
            <div className="text-[17px] font-bold text-blue-800 mt-1">0 ve 1 değerleri dâhildir</div>
          </div>
          <CueReveal visible={showForbidden}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 text-center">
              <div className="text-[26px] font-black text-rose-900">Negatif veya &gt; 1 Olamaz</div>
              <div className="text-[17px] font-bold text-rose-800 mt-1">Olasılık bu aralığın dışına çıkmaz</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 26 — İMKÂNSIZ OLAY (macro-focus) */
export function Scene26ImpossibleEvent(props: PreviewSceneProps) {
  const showScan = hasReachedCue(props, 'yedi sayısı bulunmaz.', 0.38);
  const showZero = hasReachedCue(props, 'imkânsızdır ve olasılığı sıfırdır.', 0.7);
  useSceneSfx(showZero, props.isPlaying, 'wrong', 0.18);

  return (
    <MathStage ariaLabel="İmkânsız Olay" title="İmkânsız Olay" tag="Olasılık = 0">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-7 shadow-sm flex items-center justify-between gap-6">
          <div className="grid grid-cols-6 gap-3">
            {([1, 2, 3, 4, 5, 6] as const).map((v) => (
              <div key={v} className="flex flex-col items-center gap-1.5">
                <DieFace value={v} size={68} dimmed={showScan} />
                <span className="text-[16px] font-bold text-slate-700">{v}</span>
              </div>
            ))}
          </div>

          <div
            className="w-[220px] rounded-2xl border-2 p-5 flex flex-col items-center justify-center gap-2 transition-all"
            style={{
              borderColor: showScan ? '#E11D48' : '#CBD5E1',
              backgroundColor: showScan ? '#FFF1F2' : '#F8FAFC',
            }}
          >
            <Search className="w-8 h-8 text-rose-600" />
            <div className="text-[28px] font-black text-rose-900">7 Yüzü?</div>
            <div className="text-[16px] font-bold text-rose-800">Zarda bulunmaz!</div>
          </div>
        </div>

        <CueReveal visible={showZero}>
          <div className="rounded-2xl bg-rose-600 text-white px-8 py-5 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3 text-[24px] font-black">
              <AlertCircle className="w-7 h-7" />
              İmkânsız Olay: Gerçekleşme ihtimali hiç yoktur
            </div>
            <div className="px-6 py-2 rounded-xl bg-white text-rose-700 text-[28px] font-black">P(7) = 0</div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}

/** SAHNE 27 — KESİN OLAY (interface-simulation) */
export function Scene27CertainEvent(props: PreviewSceneProps) {
  const showAll = hasReachedCue(props, 'yediden küçük sayılar bulunur.', 0.35);
  const showOne = hasReachedCue(props, 'Kesin olayın olasılık değeri birdir.', 0.72);
  useSceneSfx(showOne, props.isPlaying, 'correct', 0.2);

  return (
    <MathStage ariaLabel="Kesin Olay" title="Kesin Olay" tag="Olasılık = 1">
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="rounded-3xl bg-white border-2 border-emerald-300 p-7 shadow-sm flex flex-col items-center gap-5">
          <div className="text-[21px] font-black text-emerald-950">
            Koşul: Zar atıldığında 7’den küçük bir sayma sayısı gelmesi
          </div>
          <div className="grid grid-cols-6 gap-5">
            {([1, 2, 3, 4, 5, 6] as const).map((v) => (
              <div key={v} className="flex flex-col items-center gap-2">
                <DieFace value={v} size={76} highlighted={showAll} accent="green" />
                <span className="text-[18px] font-black text-emerald-800">{v} &lt; 7 ✓</span>
              </div>
            ))}
          </div>
        </div>

        <CueReveal visible={showOne}>
          <div className="rounded-2xl bg-emerald-600 text-white px-8 py-5 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3 text-[24px] font-black">
              <CheckCircle2 className="w-7 h-7" />
              Kesin Olay: Her durumda mutlaka gerçekleşir
            </div>
            <div className="px-6 py-2 rounded-xl bg-white text-emerald-800 text-[28px] font-black">P = 1</div>
          </div>
        </CueReveal>
      </div>
    </MathStage>
  );
}
