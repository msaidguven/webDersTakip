'use client';

import React from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CHEM_COLORS, ChemStage, CueReveal, ThinkTimerPill, useChemSfx } from './shared';

/** SAHNE 28 — KONTROL SORUSU 1: HANGİ BAĞ TÜRÜ? (knowledge-challenge) */
export function BagScene28Quiz1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showOptions = hasReachedCue(props, 'hangi bağ türünü', 0.35);
  const timerActive = hasReachedCue(props, 'düşünelim', 0.45);
  const revealAns = hasReachedCue(props, 'Doğru cevap B', 0.65);
  const timerRem = cueRemainingSec(props, 'Doğru cevap B', 0.65);

  useChemSfx(revealAns, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-sky-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          Soru 1: Hangi Bağ Türü?
        </div>
      </ChemStage>
    );
  }

  const options = [
    { key: 'A', text: 'İyonik bağ' },
    { key: 'B', text: 'Metalik bağ', correct: true },
    { key: 'C', text: 'Polar kovalent bağ' },
    { key: 'D', text: 'Apolar kovalent bağ' },
  ];

  return (
    <ChemStage
      ariaLabel="Kontrol Sorusu 1: Hangi Bağ Türü?"
      eyebrow="Değerlendirme • Kontrol Sorusu 1"
      title="Hangi Bağ Türü?"
      tag="KİM.9.2.1"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Soru ve Seçenekler */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-2.5 text-sky-700 font-bold text-[16px]">
              <HelpCircle className="w-5 h-5" /> Soru 1
            </div>
            <p className="mt-1.5 text-[21px] font-extrabold text-slate-900 leading-snug">
              Bir metal kristalinde pozitif yüklü iyonlar ve bütün kristal boyunca hareket edebilen
              elektronlar bulunmaktadır. Bu yapıyı bir arada tutan etkileşim hangisidir?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => {
              const isCorrect = revealAns && opt.correct;
              return (
                <CueReveal key={opt.key} visible={showOptions}>
                  <div
                    className={`rounded-2xl border-2 px-5 py-4 flex items-center justify-between transition-colors duration-300 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <span className="text-[19px] font-extrabold">
                      {opt.key}) {opt.text}
                    </span>
                    {isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" /> : null}
                  </div>
                </CueReveal>
              );
            })}
          </div>

          <div className="h-[52px] flex items-center">
            {timerActive && !revealAns ? (
              <ThinkTimerPill active remainingSec={timerRem} />
            ) : revealAns ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-2.5 text-[17px] font-bold text-emerald-950">
                Doğru Cevap B: Pozitif katyonlar ile serbest elektron denizi arasındaki elektrostatik çekim.
              </div>
            ) : null}
          </div>
        </div>

        {/* Sağ: Elektron Denizi Modeli */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 380 340" className="w-full h-full">
            <rect x={25} y={30} width={330} height={280} rx={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
            {[0, 1, 2].map((c) =>
              [0, 1].map((r) => {
                const cx = 95 + c * 95;
                const cy = 110 + r * 115;
                return (
                  <g key={`${c}-${r}`}>
                    <circle cx={cx} cy={cy} r={26} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
                    <text x={cx} y={cy + 7} textAnchor="middle" fontSize="18" fontWeight="900" fill="#9A3412">
                      M⁺
                    </text>
                  </g>
                );
              })
            )}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={75 + i * 45} cy={i % 2 === 0 ? 68 : 265} r={8} fill={CHEM_COLORS.electron} />
            ))}
          </svg>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 29 — KONTROL SORUSU 2: ELEKTRON TRANSFERİ (interface-simulation) */
export function BagScene29Quiz2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showOptions = hasReachedCue(props, 'elektron alan atom', 0.35);
  const timerActive = hasReachedCue(props, 'düşünelim', 0.52);
  const revealAns = hasReachedCue(props, 'Doğru cevap B', 0.72);
  const timerRem = cueRemainingSec(props, 'Doğru cevap B', 0.72);

  useChemSfx(revealAns, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          Soru 2: Elektron Transferi (Na⁺ ve Cl⁻)
        </div>
      </ChemStage>
    );
  }

  const options = [
    { key: 'A', text: 'Na⁻ ve Cl⁺' },
    { key: 'B', text: 'Na⁺ ve Cl⁻', correct: true },
    { key: 'C', text: 'Na⁺ ve Cl⁺' },
    { key: 'D', text: 'Na⁻ ve Cl⁻' },
  ];

  return (
    <ChemStage
      ariaLabel="Kontrol Sorusu 2: Elektron Transferi"
      eyebrow="Değerlendirme • Kontrol Sorusu 2"
      title="Elektron Transferi"
      tag="KİM.9.2.2"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-2.5 text-amber-700 font-bold text-[16px]">
              <HelpCircle className="w-5 h-5" /> Soru 2
            </div>
            <p className="mt-1.5 text-[21px] font-extrabold text-slate-900 leading-snug">
              Sodyum atomu bir elektron vererek klor atomuna aktarıyor. Bu süreç sonucunda hangi iyonlar oluşur?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => {
              const isCorrect = revealAns && opt.correct;
              return (
                <CueReveal key={opt.key} visible={showOptions}>
                  <div
                    className={`rounded-2xl border-2 px-5 py-4 flex items-center justify-between transition-colors duration-300 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <span className="text-[20px] font-extrabold">
                      {opt.key}) {opt.text}
                    </span>
                    {isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" /> : null}
                  </div>
                </CueReveal>
              );
            })}
          </div>

          <div className="h-[52px] flex items-center">
            {timerActive && !revealAns ? (
              <ThinkTimerPill active remainingSec={timerRem} />
            ) : revealAns ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-2.5 text-[17px] font-bold text-emerald-950">
                Doğru Cevap B: Elektron veren Na⁺ katyonuna, elektron alan Cl⁻ anyonuna dönüşür.
              </div>
            ) : null}
          </div>
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 380 320" className="w-full h-full">
            <circle cx={105} cy={160} r={54} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
            <text x={105} y={168} textAnchor="middle" fontSize="24" fontWeight="900" fill="#9A3412">
              {revealAns ? 'Na⁺' : 'Na'}
            </text>
            <circle cx={275} cy={160} r={54} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3} />
            <text x={275} y={168} textAnchor="middle" fontSize="24" fontWeight="900" fill="#1E40AF">
              {revealAns ? 'Cl⁻' : 'Cl'}
            </text>
            <path d="M 145 110 Q 190 65 235 110" fill="none" stroke="#0284C7" strokeWidth={3} />
            <circle cx={190} cy={88} r={11} fill={CHEM_COLORS.electron} />
            <text x={190} y={70} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
              1 e⁻ transferi
            </text>
          </svg>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 30 — KONTROL SORUSU 3: POLARLIK (data-visualization) */
export function BagScene30Quiz3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showOptions = hasReachedCue(props, 'mutlaka polar mıdır', 0.25);
  const timerActive = hasReachedCue(props, 'karar verelim', 0.42);
  const revealAns = hasReachedCue(props, 'Doğru cevap B', 0.58);
  const timerRem = cueRemainingSec(props, 'Doğru cevap B', 0.58);

  useChemSfx(revealAns, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          Soru 3: Bağ Polarlığı vs Molekül Polarlığı
        </div>
      </ChemStage>
    );
  }

  const options = [
    { key: 'A', text: 'Hayır, polar bağ varsa molekül mutlaka polardır.' },
    { key: 'B', text: 'Evet, simetrik geometride dipoller birbirini dengeleyebilir.', correct: true },
    { key: 'C', text: 'Hayır, dipol moment her zaman pozitiftir.' },
    { key: 'D', text: 'Evet, ancak yalnızca iyonik bileşiklerde.' },
  ];

  return (
    <ChemStage
      ariaLabel="Kontrol Sorusu 3: Polarlık"
      eyebrow="Değerlendirme • Kontrol Sorusu 3"
      title="Bağ Polarlığı ve Molekül Polarlığı"
      tag="KİM.9.2.3"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-[15px]">
              <HelpCircle className="w-5 h-5" /> Soru 3
            </div>
            <p className="mt-1 text-[20px] font-extrabold text-slate-900 leading-snug">
              Bir molekülde polar kovalent bağlar bulunmasına rağmen molekülün toplam dipol momenti
              sıfır olabilir mi?
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {options.map((opt) => {
              const isCorrect = revealAns && opt.correct;
              return (
                <CueReveal key={opt.key} visible={showOptions}>
                  <div
                    className={`rounded-xl border-2 px-4 py-3 flex items-center justify-between transition-colors duration-300 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <span className="text-[17px] font-bold">
                      {opt.key}) {opt.text}
                    </span>
                    {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : null}
                  </div>
                </CueReveal>
              );
            })}
          </div>

          <div className="h-[48px] flex items-center">
            {timerActive && !revealAns ? <ThinkTimerPill active remainingSec={timerRem} /> : null}
          </div>
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 380 300" className="w-full h-full">
            <line x1={75} y1={150} x2={305} y2={150} stroke="#475569" strokeWidth={7} />
            <circle cx={75} cy={150} r={26} fill="#DC2626" />
            <circle cx={190} cy={150} r={28} fill="#334155" />
            <circle cx={305} cy={150} r={26} fill="#DC2626" />
            <line x1={156} y1={105} x2={92} y2={105} stroke="#0284C7" strokeWidth={4} />
            <line x1={224} y1={105} x2={288} y2={105} stroke="#0284C7" strokeWidth={4} />
            <text x={190} y={230} textAnchor="middle" fontSize="16" fontWeight="800" fill="#065F46">
              {revealAns ? 'Simetrik Yapı: Toplam Dipol = 0' : 'Molekül Geometrisi ve Dipoller'}
            </text>
          </svg>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 31 — GENEL ÖZET VE KAPANIŞ (process-flow) */
export function BagScene31Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const metShow = hasReachedCue(props, 'metalik bağda', 0.14);
  const ionShow = hasReachedCue(props, 'iyonik bağda', 0.28);
  const covShow = hasReachedCue(props, 'kovalent bağda', 0.42);
  const lewisShow = hasReachedCue(props, 'Lewis gösterimleriyle', 0.56);
  const dubletShow = hasReachedCue(props, 'dublet ve oktet kurallarını', 0.66);
  const polarShow = hasReachedCue(props, 'molekül polarlığını ve dipol momenti', 0.76);
  const namingShow = hasReachedCue(props, 'sistematik adlandırma kurallarını', 0.86);

  useChemSfx(namingShow, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Genel Özet ve Kapanış" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[28px] font-black text-sky-900">
          Metalik • İyonik • Kovalent Bağlar Özeti
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Genel Özet ve Kapanış"
      eyebrow="Genel Özet • Kapanış"
      title="Kimyasal Bağlar Bütüncül Özet"
      tag="9. Sınıf Kimya"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden flex flex-col justify-center gap-4">
        <div className="grid grid-cols-3 gap-4">
          <CueReveal visible={metShow}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4 shadow-sm">
              <div className="text-[19px] font-black text-sky-950">Metalik Bağ</div>
              <p className="mt-1 text-[16px] text-sky-900">Pozitif katyonlar + serbest elektron denizi.</p>
            </div>
          </CueReveal>
          <CueReveal visible={ionShow}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 shadow-sm">
              <div className="text-[19px] font-black text-amber-950">İyonik Bağ</div>
              <p className="mt-1 text-[16px] text-amber-900">Elektron transferi + zıt yüklü iyon çekimi.</p>
            </div>
          </CueReveal>
          <CueReveal visible={covShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 shadow-sm">
              <div className="text-[19px] font-black text-emerald-950">Kovalent Bağ</div>
              <p className="mt-1 text-[16px] text-emerald-900">Ametaller arası ortak elektron çifti.</p>
            </div>
          </CueReveal>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <CueReveal visible={lewisShow}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">Lewis Yapısı</div>
              <p className="mt-1 text-[15px] text-slate-700">Valans elektronları nokta ile gösterilir.</p>
            </div>
          </CueReveal>
          <CueReveal visible={dubletShow}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">Dublet &amp; Oktet</div>
              <p className="mt-1 text-[15px] text-slate-700">Son katmanı 2 veya 8 elektrona tamamlama.</p>
            </div>
          </CueReveal>
          <CueReveal visible={polarShow}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">Polarlık &amp; Dipol</div>
              <p className="mt-1 text-[15px] text-slate-700">Bağ polarlığı ve molekül şekli birlikte incelenir.</p>
            </div>
          </CueReveal>
          <CueReveal visible={namingShow}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">Adlandırma</div>
              <p className="mt-1 text-[15px] text-slate-700">Romen rakamları ve Latince ön ek kuralları.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
