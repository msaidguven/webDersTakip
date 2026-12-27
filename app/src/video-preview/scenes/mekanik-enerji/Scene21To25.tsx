'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  EnergyMeterBar,
  ME_EYEBROW,
  MekStage,
  r2,
  ThinkTimerPill,
  useMeSfx,
} from './shared';

/** SAHNE 21 — Kontrol Sorusu: Kinetik Enerji (knowledge-challenge) */
export function MekScene21QuizKinetic(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askEnded = hasReachedCue(props, 'Kinetik enerjisi nasıl değişir', 0.24);
  const step1 = hasReachedCue(props, 'Önce formülü hatırlayalım', 0.48);
  const step2 = hasReachedCue(props, 'hızın karesiyle orantılıdır', 0.62);
  const step3 = hasReachedCue(props, 'bir bölü iki çarpı bir bölü iki', 0.74);
  const step4 = hasReachedCue(props, 'dörtte birine düşer', 0.88);

  const remSec = askEnded && !step1 ? cueRemainingSec(props, 'Önce formülü hatırlayalım', 0.48) : 0;

  useMeSfx(step4, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Hız Değişirse Ne Olur?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-amber-800">v/2 → E_K = 1/4 E</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Hız Değişirse Ne Olur?"
      eyebrow={ME_EYEBROW}
      title="Hız Değişirse Ne Olur?"
      tag="Kontrol Sorusu 1"
      caption="E_K = İlk enerjinin 1/4’ü"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Soru ve fiziksel model */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[14px] font-extrabold">
              <HelpCircle className="w-4 h-4 text-amber-700" />
              Soru
            </span>
            <p className="text-[21px] font-black text-slate-900 leading-snug mt-3">
              Bir aracın hızı başlangıç değerinin yarısına düşürülürse kinetik enerjisi nasıl değişir?
            </p>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-3">
            <svg viewBox="0 0 460 130" className="w-full h-[115px]">
              <line x1="24" y1="98" x2="436" y2="98" stroke="#94A3B8" strokeWidth="4" />
              <rect x="64" y="54" width="68" height="40" rx="10" fill="#0284C7" />
              <text x="98" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">v</text>
              <line x1="140" y1="74" x2="215" y2="74" stroke="#0284C7" strokeWidth="4" />
              <polygon points="225,74 210,66 210,82" fill="#0284C7" />

              <rect x="275" y="54" width="68" height="40" rx="10" fill="#D97706" />
              <text x="309" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">v/2</text>
              <line x1="351" y1="74" x2="390" y2="74" stroke="#D97706" strokeWidth="4" />
              <polygon points="400,74 385,66 385,82" fill="#D97706" />
            </svg>
          </div>

          <div className="min-h-[48px] flex items-center justify-center">
            <ThinkTimerPill active={askEnded && !step1 && remSec > 0.1} remainingSec={remSec} />
          </div>
        </div>

        {/* Sağ: Adım adım çözüm */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3">
          <CueReveal visible={step1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">1. Formül</span>
              <span className="text-[20px] font-black text-slate-900">E_K = 1/2 · m · v²</span>
            </div>
          </CueReveal>

          <CueReveal visible={step2}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">2. Yeni Hız</span>
              <span className="text-[20px] font-black text-amber-800">v → v/2</span>
            </div>
          </CueReveal>

          <CueReveal visible={step3}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">3. Karesi Alınır</span>
              <span className="text-[20px] font-black text-sky-800">(1/2)² = 1/2 × 1/2 = 1/4</span>
            </div>
          </CueReveal>

          <CueReveal visible={step4}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Sonuç</div>
                <div className="text-[22px] font-black text-slate-900">E_K = İlk enerjinin 1/4’ü</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 22 — Kontrol Sorusu: Potansiyel Enerji (before-after) */
export function MekScene22QuizPotential(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askEnded = hasReachedCue(props, 'Potansiyel enerji nasıl değişir', 0.28);
  const step1 = hasReachedCue(props, 'Formülde yüksekliğin doğrudan çarpan', 0.54);
  const step2 = hasReachedCue(props, 'potansiyel enerji de iki katına çıkar', 0.78);

  const remSec = askEnded && !step1 ? cueRemainingSec(props, 'Formülde yüksekliğin doğrudan çarpan', 0.54) : 0;

  useMeSfx(step2, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Yükseklik Artarsa?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-900">h → 2h | E_P → 2E_P</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Yükseklik Artarsa?"
      eyebrow={ME_EYEBROW}
      title="Yükseklik Artarsa?"
      tag="Kontrol Sorusu 2"
      caption="Potansiyel enerji 2 katına çıkar."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-extrabold">
              <HelpCircle className="w-4 h-4 text-sky-700" />
              Soru
            </span>
            <p className="text-[21px] font-black text-slate-900 leading-snug mt-3">
              Kütlesi ve yer çekimi ivmesi sabit olan bir cismin yüksekliği iki katına çıkarılırsa potansiyel enerjisi nasıl değişir?
            </p>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-3">
            <svg viewBox="0 0 460 140" className="w-full h-[120px]">
              <line x1="24" y1="120" x2="436" y2="120" stroke="#94A3B8" strokeWidth="4" />
              <circle cx="135" cy="78" r="18" fill="#0284C7" />
              <line x1="135" y1="96" x2="135" y2="120" stroke="#0284C7" strokeWidth="3" />
              <text x="165" y="106" fill="#0369A1" fontSize="15" fontWeight="900">h</text>

              <circle cx="315" cy="36" r="18" fill="#059669" />
              <line x1="315" y1="54" x2="315" y2="120" stroke="#059669" strokeWidth="3" />
              <text x="345" y="88" fill="#047857" fontSize="15" fontWeight="900">2h</text>
            </svg>
          </div>

          <div className="min-h-[48px] flex items-center justify-center">
            <ThinkTimerPill active={askEnded && !step1 && remSec > 0.1} remainingSec={remSec} />
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={step1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Formül</span>
              <span className="text-[22px] font-black text-slate-900">E_P = m · g · h</span>
            </div>
          </CueReveal>

          <CueReveal visible={step1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Doğrudan Çarpan</span>
              <span className="text-[22px] font-black text-sky-800">h → 2h</span>
            </div>
          </CueReveal>

          <CueReveal visible={step2}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Sonuç • E_P → 2E_P</div>
                <div className="text-[22px] font-black text-slate-900">Potansiyel enerji 2 katına çıkar.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 23 — Kontrol Sorusu: İş-Kinetik Enerji (process-flow) */
export function MekScene23QuizWork(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askEnded = hasReachedCue(props, 'kinetik enerjisi nasıl değişir', 0.28);
  const step1 = hasReachedCue(props, 'İş-kinetik enerji ilkesine göre', 0.56);
  const step2 = hasReachedCue(props, 'kinetik enerji de artar', 0.8);

  const remSec = askEnded && !step1 ? cueRemainingSec(props, 'İş-kinetik enerji ilkesine göre', 0.56) : 0;

  useMeSfx(step2, props.isPlaying, 'correct', 0.18);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Net İşin Etkisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-teal-800">W_net &gt; 0 → ΔE_K &gt; 0</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Net İşin Etkisi"
      eyebrow={ME_EYEBROW}
      title="Net İşin Etkisi"
      tag="Kontrol Sorusu 3"
      caption="Kinetik enerji artar."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-teal-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-extrabold">
              <HelpCircle className="w-4 h-4 text-teal-700" />
              Soru
            </span>
            <p className="text-[21px] font-black text-slate-900 leading-snug mt-3">
              Bir cisme etki eden net kuvvet pozitif iş yaparsa, cismin kinetik enerjisi nasıl değişir?
            </p>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-teal-600 text-white font-black text-[18px]">F_net (Pozitif İş)</div>
            <ArrowRight className="w-7 h-7 text-teal-700" />
            <div className="px-4 py-2 rounded-xl bg-white border-2 border-teal-400 text-teal-900 font-black text-[18px]">
              {step2 ? 'E_K Artar' : 'E_K ?'}
            </div>
          </div>

          <div className="min-h-[48px] flex items-center justify-center">
            <ThinkTimerPill active={askEnded && !step1 && remSec > 0.1} remainingSec={remSec} />
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={step1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Bağıntı</span>
              <span className="text-[22px] font-black text-slate-900">W_net = ΔE_K</span>
            </div>
          </CueReveal>

          <CueReveal visible={step1}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 shadow-sm flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Koşul</span>
              <span className="text-[22px] font-black text-teal-800">W_net &gt; 0 → ΔE_K &gt; 0</span>
            </div>
          </CueReveal>

          <CueReveal visible={step2}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Sonuç</div>
                <div className="text-[22px] font-black text-slate-900">Kinetik enerji artar.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 24 — Kontrol Sorusu: Salıncak (data-visualization) */
export function MekScene24QuizSwing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askEnded = hasReachedCue(props, 'hangi enerji türü maksimumdur', 0.22);
  const swingT = easeInOutCubic(cueProgress(props, 'En alt noktada hızı maksimum', 0.56, 0.85, 1.4));
  const step1 = hasReachedCue(props, 'Bir salıncağın hareketini gözümüzde canlandıralım', 0.44);
  const step2 = hasReachedCue(props, 'kinetik enerjisi maksimumdur', 0.82);

  const remSec = askEnded && !step1 ? cueRemainingSec(props, 'Bir salıncağın hareketini gözümüzde canlandıralım', 0.44) : 0;

  useMeSfx(step2, props.isPlaying, 'correct', 0.18);

  const angleDeg = lerp(-30, 0, swingT);
  const rad = (angleDeg * Math.PI) / 180;
  const bobX = Number((160 + 115 * Math.sin(rad)).toFixed(2));
  const bobY = Number((24 + 115 * Math.cos(rad)).toFixed(2));

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Salıncağın En Alt Noktası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[26px] font-black text-emerald-800">Alt Nokta: Kinetik Enerji Maksimum</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Salıncağın En Alt Noktası"
      eyebrow={ME_EYEBROW}
      title="Salıncağın En Alt Noktası"
      tag="Kontrol Sorusu 4"
      caption="Kinetik enerji maksimumdur."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-emerald-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[14px] font-extrabold">
              <HelpCircle className="w-4 h-4 text-emerald-700" />
              Soru
            </span>
            <p className="text-[21px] font-black text-slate-900 leading-snug mt-3">
              Sürtünmesiz kabul edilen bir salıncağın en alt noktasında hangi enerji türü maksimumdur?
            </p>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-2">
            <svg viewBox="0 0 320 170" className="w-full h-[140px]">
              <line x1="70" y1="24" x2="250" y2="24" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
              <line x1="160" y1="24" x2={r2(bobX)} y2={r2(bobY)} stroke="#0F172A" strokeWidth="3.5" />
              <circle cx={r2(bobX)} cy={r2(bobY)} r="16" fill="#059669" />
              <text x="160" y="162" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="800">En Alt Nokta</text>
            </svg>
          </div>

          <div className="min-h-[48px] flex items-center justify-center">
            <ThinkTimerPill active={askEnded && !step1 && remSec > 0.1} remainingSec={remSec} />
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={step1}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
              <EnergyMeterBar label="Potansiyel Enerji (E_P)" valueRatio={lerp(0.92, 0.08, swingT)} valueText={swingT > 0.7 ? 'Minimum' : 'Azalıyor'} color="#0284C7" />
              <EnergyMeterBar label="Kinetik Enerji (E_K)" valueRatio={lerp(0.08, 0.96, swingT)} valueText={swingT > 0.7 ? 'Maksimum' : 'Artıyor'} color="#059669" />
            </div>
          </CueReveal>

          <CueReveal visible={step2}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Doğru Cevap</div>
                <div className="text-[22px] font-black text-slate-900">Kinetik enerji maksimumdur.</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 25 — Son Bir Soru (knowledge-challenge) */
export function MekScene25FinalChallenge(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askEnded = hasReachedCue(props, 'sonsuza kadar hareket edebilir miydi', 0.28);
  const showIdeal = hasReachedCue(props, 'İdeal modelde mekanik enerji korunur', 0.48);
  const showReal = hasReachedCue(props, 'hava direnci ve sürtünme gibi etkiler', 0.64);
  const showConclusion = hasReachedCue(props, 'sonsuza kadar hareket edemez', 0.8);

  const remSec = askEnded && !showIdeal ? cueRemainingSec(props, 'İdeal modelde mekanik enerji korunur', 0.48) : 0;

  useMeSfx(showConclusion, props.isPlaying, 'correct', 0.18);

  const trackT = easeInOutCubic(cueProgress(props, 'İdeal modelde mekanik enerji korunur', 0.45, 0.88, 3.0));
  const idealX = lerp(70, 520, trackT);
  const idealY = Number((74 + Math.sin(trackT * Math.PI) * 115).toFixed(2));

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Son Bir Soru" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[26px] font-black text-sky-900">Enerji korunur. Hareket her zaman sürmez.</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Son Bir Soru"
      eyebrow={ME_EYEBROW}
      title="Son Bir Soru"
      tag="Kapanış Etkinliği"
      caption="Enerji korunur. Hareket her zaman sürmez."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-bold">
              Tam Hız Treni Parkuru
            </span>
            <span className="text-[14px] font-bold text-slate-600">İdeal vs Gerçek Sistem</span>
          </div>

          <div className="flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 600 230" className="w-full h-full">
              <path
                d="M 55 74 C 180 74, 210 190, 295 190 C 380 190, 410 74, 535 74"
                fill="none"
                stroke="#0284C7"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx={r2(idealX)} cy={r2(idealY)} r="17" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
              <text x="85" y="50" fill="#0369A1" fontSize="13" fontWeight="800">Başlangıç Tepesi</text>
              <text x="295" y="216" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="800">En Alt Nokta (E_K Maks)</text>
              <text x="515" y="50" textAnchor="end" fill="#047857" fontSize="13" fontWeight="800">Karşı Tepe</text>
            </svg>
          </div>

          <div className="min-h-[48px] flex items-center justify-center">
            <ThinkTimerPill active={askEnded && !showIdeal && remSec > 0.1} remainingSec={remSec} label="Tahmin Et" />
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showIdeal} dimUntilVisible>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-emerald-950">1. İdeal Sürtünmesiz Model</div>
              <p className="text-[14px] text-slate-700 mt-1">Mekanik enerji korunur; tren aynı yüksekliğe geri çıkabilir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showReal}>
            <div className="rounded-2xl bg-rose-50 border border-rose-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-rose-950">2. Gerçek Sistem (Sürtünme)</div>
              <p className="text-[14px] text-slate-700 mt-1">Hava direnci ve sürtünme mekanik enerjinin bir kısmını ısıya dönüştürür.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showConclusion}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sky-900 font-black text-[17px]">
                <Sparkles className="w-5 h-5 text-sky-700 shrink-0" />
                Senin Sıran!
              </div>
              <p className="text-[14px] font-semibold text-slate-800 mt-1">
                Bu durumu enerji korunumu ilkesiyle kendi cümlelerinle açıkla.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}
