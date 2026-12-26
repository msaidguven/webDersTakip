'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  Scale,
  Snowflake,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FkdStage,
  PhotoCard,
  ThinkTimerPill,
  useFkdSfx,
} from './shared';

/** SAHNE 15 — ELMANIN DİLİMLENMESİ VE KARARMASI (before-after) */
export function FkdScene15AppleComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sliceShow = hasReachedCue(props, 'Elmayı dilimlediğimizde', 0.14);
  const physMark = hasReachedCue(props, 'dilimleme fiziksel değişimdir', 0.42);
  const brownShow = hasReachedCue(props, 'rengi kararır', 0.54);
  const chemMark = hasReachedCue(props, 'kimyasal değişim gerçekleşir', 0.72);
  const bothShow = hasReachedCue(props, 'önce fiziksel, ardından kimyasal', 0.86);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Aynı Elmada İki Farklı Değişim" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/fresh-apple.jpg`} alt="Dilimlenmiş elma" label="Dilimleme: Fiziksel" />
          <PhotoCard src={`${ASSET_BASE}/browned-apple.jpg`} alt="Kararmış elma" label="Kararma: Kimyasal" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Aynı Elmada İki Farklı Değişim"
      eyebrow="Karşılaştırma • Aynı Madde, İki Süreç"
      title="Aynı Elmada İki Farklı Değişim"
      tag="Dilimleme: Fiziksel • Kararma: Kimyasal"
      caption={bothShow ? 'Aynı madde üzerinde önce fiziksel, ardından kimyasal değişim gözlemlenebilir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/fresh-apple.jpg`}
            alt="Dilimlenmiş taze elma"
            label="1. Aşama: Dilimleme"
            sublabel={physMark ? 'Kimlik korunur → Fiziksel Değişim' : sliceShow ? 'Şekil ve boyut değişir' : 'Taze elma'}
            className={`w-full ${physMark ? 'border-2 border-sky-500' : ''}`}
          />
        </div>

        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <ArrowRight className="w-10 h-10 text-teal-600" />
          <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[15px] font-bold text-slate-700 text-center">
            Açıkta Kalınca
          </div>
        </div>

        <div className={`col-span-5 min-h-0 flex transition-opacity duration-500 ${brownShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/browned-apple.jpg`}
            alt="Kararmış elma"
            label="2. Aşama: Kararma"
            sublabel={chemMark ? 'Yapısı değişir → Kimyasal Değişim' : 'Renk zamanla kararır'}
            className={`w-full ${chemMark ? 'border-2 border-amber-500' : ''}`}
          />
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 16 — FİZİKSEL VE KİMYASAL DEĞİŞİMİN KARŞILAŞTIRILMASI (data-visualization) */
export function FkdScene16Comparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const physProps = hasReachedCue(props, 'Şekli, boyutu veya fiziksel hâli', 0.16);
  const physId = hasReachedCue(props, 'Kimliği korunur', 0.3);
  const chemProps = hasReachedCue(props, 'iç yapısı değişir', 0.44);
  const chemNew = hasReachedCue(props, 'Yeni maddeler oluşur', 0.56);
  const particleCompare = hasReachedCue(props, 'farklı tanecik yapıları', 0.72);
  const ruleShow = hasReachedCue(props, 'maddenin kimliğine bakmalıyız', 0.86);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="İki Değişim Arasındaki Fark" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 flex items-center justify-center text-[28px] font-black text-sky-900">
            Fiziksel: Kimlik Korunur
          </div>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 flex items-center justify-center text-[28px] font-black text-amber-900">
            Kimyasal: Yeni Madde Oluşur
          </div>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="İki Değişim Arasındaki Fark"
      eyebrow="Sistematik Karşılaştırma"
      title="İki Değişim Arasındaki Fark"
      tag="Fiziksel vs Kimyasal"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Sol: Fiziksel Değişim */}
          <div className="col-span-6 rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-5 flex flex-col gap-3 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[24px] font-black text-sky-900">Fiziksel Değişim</span>
              <Snowflake className="w-7 h-7 text-sky-600" />
            </div>
            <div className="h-[190px] shrink-0 overflow-hidden rounded-xl border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ASSET_BASE}/melting-ice-cubes.jpg`} alt="Eriyen buz" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2">
              <CueReveal visible={physProps}>
                <div className="px-4 py-2 rounded-xl bg-sky-50 text-[17px] font-bold text-sky-950">
                  • Şekil, boyut veya fiziksel hâl değişir
                </div>
              </CueReveal>
              <CueReveal visible={physId}>
                <div className="px-4 py-2 rounded-xl bg-emerald-50 text-[17px] font-bold text-emerald-950">
                  • Maddenin ve taneciklerin kimliği korunur
                </div>
              </CueReveal>
            </div>
          </div>

          {/* Sağ: Kimyasal Değişim */}
          <div className="col-span-6 rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-5 flex flex-col gap-3 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[24px] font-black text-amber-900">Kimyasal Değişim</span>
              <Flame className="w-7 h-7 text-amber-600" />
            </div>
            <div className="h-[190px] shrink-0 overflow-hidden rounded-xl border border-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${ASSET_BASE}/rusty-iron.jpg`} alt="Paslanmış demir" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2">
              <CueReveal visible={chemProps}>
                <div className="px-4 py-2 rounded-xl bg-amber-50 text-[17px] font-bold text-amber-950">
                  • Maddenin iç yapısı değişir
                </div>
              </CueReveal>
              <CueReveal visible={chemNew || particleCompare}>
                <div className="px-4 py-2 rounded-xl bg-rose-50 text-[17px] font-bold text-rose-950">
                  • Farklı tanecik yapıları ve yeni maddeler oluşur
                </div>
              </CueReveal>
            </div>
          </div>
        </div>

        <CueReveal visible={ruleShow} className="shrink-0">
          <div className="rounded-full bg-teal-600 text-white py-2.5 px-6 text-center text-[19px] font-extrabold shadow-sm flex items-center justify-center gap-2">
            <Scale className="w-5 h-5" />
            <span>Karar Ölçütü: Önce maddenin kimliğine bakmalıyız!</span>
          </div>
        </CueReveal>
      </div>
    </FkdStage>
  );
}

/** SAHNE 17 — KONU ÖZETİ (knowledge-challenge) */
export function FkdScene17Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const physTitle = hasReachedCue(props, 'Fiziksel değişimde maddenin kimliği korunur', 0.14);
  const physList = hasReachedCue(props, 'Erime, buharlaşma, donma', 0.28);
  const chemTitle = hasReachedCue(props, 'Kimyasal değişimde yeni maddeler oluşur', 0.44);
  const chemList = hasReachedCue(props, 'Paslanma, yanma, küflenme', 0.58);
  const indList = hasReachedCue(props, 'renk değişimi, gaz çıkışı', 0.74);
  const finalCriterion = hasReachedCue(props, 'kimliğinin değişip değişmediğidir', 0.88);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Akılda Kalması Gerekenler" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-teal-800">Konu Özeti • Fiziksel & Kimyasal</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Akılda Kalması Gerekenler"
      eyebrow="Konu Özeti"
      title="Akılda Kalması Gerekenler"
      tag="Sentez"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Sol: Fiziksel Özet */}
          <div className="col-span-6 rounded-2xl bg-white border-2 border-sky-300 p-6 flex flex-col justify-center gap-4 shadow-sm">
            <div className="text-[24px] font-black text-sky-900">Fiziksel Değişim</div>
            <CueReveal visible={physTitle}>
              <div className="px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[18px] font-bold text-sky-950">
                Maddenin kimliği korunur.
              </div>
            </CueReveal>
            <CueReveal visible={physList}>
              <div className="grid grid-cols-2 gap-2.5 text-[17px] font-bold text-slate-800">
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Erime</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Buharlaşma</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Donma</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Çözünme</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Kırılma</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Dilimlenme</div>
              </div>
            </CueReveal>
          </div>

          {/* Sağ: Kimyasal Özet */}
          <div className="col-span-6 rounded-2xl bg-white border-2 border-amber-300 p-6 flex flex-col justify-center gap-4 shadow-sm">
            <div className="text-[24px] font-black text-amber-900">Kimyasal Değişim</div>
            <CueReveal visible={chemTitle}>
              <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[18px] font-bold text-amber-950">
                Yeni maddeler oluşur.
              </div>
            </CueReveal>
            <CueReveal visible={chemList}>
              <div className="grid grid-cols-2 gap-2.5 text-[17px] font-bold text-slate-800">
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Paslanma</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Yanma</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Küflenme</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Çürüme</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Pişme</div>
                <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">• Mayalanma</div>
              </div>
            </CueReveal>
            <CueReveal visible={indList}>
              <div className="px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-[16px] font-bold text-rose-950">
                Belirtiler: Renk değişimi, gaz çıkışı, ısı veya ışık
              </div>
            </CueReveal>
          </div>
        </div>

        <CueReveal visible={finalCriterion} className="shrink-0">
          <div className="rounded-full bg-teal-600 text-white py-2.5 px-6 text-center text-[19px] font-extrabold shadow-sm">
            En önemli ölçüt: Maddenin kimliğinin değişip değişmediğidir!
          </div>
        </CueReveal>
      </div>
    </FkdStage>
  );
}

/** SAHNE 18 — DÜŞÜN VE YORUMLA (knowledge-challenge) */
export function FkdScene18Reflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const q1Show = hasReachedCue(props, 'fiziksel mi yoksa kimyasal mı', 0.14);
  const q2Show = hasReachedCue(props, 'Yalnızca şeklin değişmesine mi', 0.45);
  const finalShow = hasReachedCue(props, 'maddenin kimliğini değerlendirmeliyiz', 0.82);

  const rem1 = cueRemainingSec(props, 'Yalnızca şeklin değişmesine mi', 0.45);
  const rem2 = cueRemainingSec(props, 'maddenin kimliğini değerlendirmeliyiz', 0.82);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Sen Nasıl Karar Verirdin?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-sky-800">Maddenin Kimliği Değişti mi?</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Sen Nasıl Karar Verirdin?"
      eyebrow="Düşün ve Yorumla"
      title="Sen Nasıl Karar Verirdin?"
      tag="Bilimsel Akıl Yürütme"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-5">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/fresh-apple.jpg`}
            alt="Dilimlenmiş elma"
            label="Örnek A: Dilimleme"
            sublabel="Şekli değişti, kimliği aynı"
            className="col-span-5 border-2 border-sky-200"
          />

          <div className="col-span-2 flex flex-col items-center justify-center gap-3">
            <HelpCircle className="w-14 h-14 text-teal-600" />
            <span className="text-[18px] font-black text-slate-800 text-center">Senin İpucun Ne?</span>
          </div>

          <PhotoCard
            src={`${ASSET_BASE}/rusty-iron.jpg`}
            alt="Paslı demir"
            label="Örnek B: Paslanma"
            sublabel="Yeni madde oluştu"
            className="col-span-5 border-2 border-amber-200"
          />
        </div>

        <div className="shrink-0 h-[64px] flex items-center justify-center gap-4">
          {q1Show && !q2Show && (
            <>
              <div className="px-5 py-2.5 rounded-full bg-white border-2 border-sky-400 text-[19px] font-extrabold text-slate-900">
                Fiziksel mi, kimyasal mı? En çok hangi ipucu yardımcı olur?
              </div>
              <ThinkTimerPill active={rem1 > 0.2} remainingSec={rem1} label="Düşün" />
            </>
          )}
          {q2Show && !finalShow && (
            <>
              <div className="px-5 py-2.5 rounded-full bg-white border-2 border-amber-400 text-[19px] font-extrabold text-slate-900">
                Yalnızca şekle mi, yeni madde oluşumuna mı bakarsın?
              </div>
              <ThinkTimerPill active={rem2 > 0.2} remainingSec={rem2} label="Düşün" />
            </>
          )}
          {finalShow && (
            <div className="px-7 py-2.5 rounded-full bg-teal-600 text-white text-[21px] font-black shadow-md">
              Maddenin kimliği değişti mi?
            </div>
          )}
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 19-1 — KONTROL SORUSU 1 (interface-simulation) */
export function FkdScene19Quiz1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stepExplain = hasReachedCue(props, 'Önce başlangıç maddesine', 0.42);
  const meltingT = easeInOutCubic(cueProgress(props, 'suya dönüşüyor', 0.5, 0.72, 1.0));
  const sameId = hasReachedCue(props, 'kimliği değişmemiştir', 0.74);
  const revealAnswer = hasReachedCue(props, 'B seçeneğidir', 0.86);

  const timerRem = cueRemainingSec(props, 'Önce başlangıç maddesine', 0.42);
  useFkdSfx(revealAnswer, props.isPlaying, 'correct', 0.18);

  const options = [
    { key: 'A', text: 'Kimyasal değişim' },
    { key: 'B', text: 'Fiziksel değişim' },
    { key: 'C', text: 'Yanma' },
    { key: 'D', text: 'Paslanma' },
  ];

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[28px] font-black text-sky-800">Soru 1: Buzun Erimesi</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Öğrendiklerini Test Et — Soru 1"
      eyebrow="Adım Adım Çözümlü Kontrol • Soru 1/3"
      title="Öğrendiklerini Test Et — Soru 1"
      tag="1. Hal değişimi"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 min-h-0 flex flex-col gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/melting-ice-cubes.jpg`}
            alt="Eriyen buz küpü"
            label="Gözlem: Buz → Sıvı Su"
            sublabel={sameId ? 'Her ikisi de sudur (Kimlik aynı)' : meltingT > 0.2 ? 'Buz eriyerek suya dönüşüyor' : 'Başlangıç maddesi: Buz'}
            className="flex-1 border-2 border-sky-200"
          />
          {!stepExplain && (
            <div className="shrink-0 flex justify-center">
              <ThinkTimerPill active={timerRem > 0.2} remainingSec={timerRem} label="Düşünme Süresi" />
            </div>
          )}
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-2.5">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 px-5 py-3 text-[20px] font-extrabold text-slate-900 leading-snug">
            Bir buz küpünün eriyerek suya dönüşmesi hangi değişim türüdür?
          </div>
          {options.map((opt) => {
            const isCorrect = opt.key === 'B';
            const highlight = revealAnswer && isCorrect;
            const dim = revealAnswer && !isCorrect;
            return (
              <div
                key={opt.key}
                className={`rounded-2xl border-2 px-5 py-3 flex items-center justify-between transition-all ${
                  highlight
                    ? 'bg-emerald-50 border-emerald-500 shadow-md'
                    : dim
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-[20px] font-black ${
                      highlight ? 'bg-emerald-600 text-white' : 'bg-sky-100 text-sky-900'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[20px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {highlight && <CheckCircle2 className="w-7 h-7 text-emerald-600" />}
              </div>
            );
          })}

          <CueReveal visible={sameId}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-5 py-2.5 text-[17px] font-bold text-sky-950">
              Çözüm: Hal değişimlerinde maddenin kimliği korunur → Fiziksel değişim (B).
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 19-2 — KONTROL SORUSU 2 (knowledge-challenge) */
export function FkdScene19Quiz2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stepExplain = hasReachedCue(props, 'Paslanma sırasında', 0.42);
  const newMatter = hasReachedCue(props, 'Yeni maddeler oluşur', 0.62);
  const idChanged = hasReachedCue(props, 'kimliği değişir', 0.74);
  const revealAnswer = hasReachedCue(props, 'C seçeneğidir', 0.86);

  const timerRem = cueRemainingSec(props, 'Paslanma sırasında', 0.42);
  useFkdSfx(revealAnswer, props.isPlaying, 'correct', 0.18);

  const options = [
    { key: 'A', text: 'Fiziksel değişim' },
    { key: 'B', text: 'Hal değişimi' },
    { key: 'C', text: 'Kimyasal değişim' },
    { key: 'D', text: 'Çözünme' },
  ];

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[28px] font-black text-amber-800">Soru 2: Demirin Paslanması</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Öğrendiklerini Test Et — Soru 2"
      eyebrow="Adım Adım Çözümlü Kontrol • Soru 2/3"
      title="Öğrendiklerini Test Et — Soru 2"
      tag="2. Paslanma"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 min-h-0 flex flex-col gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/rusty-iron.jpg`}
            alt="Paslanan demir"
            label="Gözlem: Demir + O₂ + Nem"
            sublabel={newMatter ? 'Pas adı verilen yeni madde oluştu' : stepExplain ? 'Oksijenle tepkimeye girer' : 'Demir yüzeyi'}
            className="flex-1 border-2 border-amber-200"
          />
          {!stepExplain && (
            <div className="shrink-0 flex justify-center">
              <ThinkTimerPill active={timerRem > 0.2} remainingSec={timerRem} label="Düşünme Süresi" />
            </div>
          )}
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-2.5">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3 text-[20px] font-extrabold text-slate-900 leading-snug">
            Demirin zamanla paslanması hangi değişime örnektir?
          </div>
          {options.map((opt) => {
            const isCorrect = opt.key === 'C';
            const highlight = revealAnswer && isCorrect;
            const dim = revealAnswer && !isCorrect;
            return (
              <div
                key={opt.key}
                className={`rounded-2xl border-2 px-5 py-3 flex items-center justify-between transition-all ${
                  highlight
                    ? 'bg-emerald-50 border-emerald-500 shadow-md'
                    : dim
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-[20px] font-black ${
                      highlight ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[20px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {highlight && <CheckCircle2 className="w-7 h-7 text-emerald-600" />}
              </div>
            );
          })}

          <CueReveal visible={idChanged}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-5 py-2.5 text-[17px] font-bold text-amber-950">
              Çözüm: Yeni madde oluşur ve demirin kimliği değişir → Kimyasal değişim (C).
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 19-3 — KONTROL SORUSU 3 (before-after) */
export function FkdScene19Quiz3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const checkMold = hasReachedCue(props, 'Ekmeğin küflenmesinde', 0.36);
  const checkEgg = hasReachedCue(props, 'Yumurtanın pişmesinde', 0.46);
  const checkPaper = hasReachedCue(props, 'kâğıdın yanmasında', 0.56);
  const checkSugar = hasReachedCue(props, 'Şekerin suda çözünmesinde', 0.72);
  const revealAnswer = hasReachedCue(props, 'D seçeneğidir', 0.86);

  const timerRem = cueRemainingSec(props, 'Ekmeğin küflenmesinde', 0.36);
  useFkdSfx(revealAnswer, props.isPlaying, 'correct', 0.18);

  const options = [
    { key: 'A', text: 'Ekmeğin küflenmesi', checked: checkMold, isPhys: false, img: 'moldy-bread.jpg' },
    { key: 'B', text: 'Yumurtanın pişmesi', checked: checkEgg, isPhys: false, img: 'cooked-egg.jpg' },
    { key: 'C', text: 'Kâğıdın yanması', checked: checkPaper, isPhys: false, img: 'burnt-paper.jpg' },
    { key: 'D', text: 'Şekerin suda çözünmesi', checked: checkSugar, isPhys: true, img: 'sugar-dissolving.jpg' },
  ];

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Kontrol Sorusu 3" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[28px] font-black text-teal-800">Soru 3: Hangisi Fiziksel?</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Öğrendiklerini Test Et — Soru 3"
      eyebrow="Adım Adım Çözümlü Kontrol • Soru 3/3"
      title="Aşağıdaki olaylardan hangisi fiziksel değişimdir?"
      tag="3. Çözünme"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
          {options.map((opt) => {
            const highlight = revealAnswer && opt.isPhys;
            const eliminated = opt.checked && !opt.isPhys;
            return (
              <div
                key={opt.key}
                className={`col-span-3 min-h-0 overflow-hidden rounded-2xl border-2 bg-white flex flex-col transition-all ${
                  highlight
                    ? 'border-emerald-500 ring-4 ring-emerald-200 shadow-md'
                    : eliminated
                      ? 'border-rose-300 opacity-70'
                      : 'border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex-1 min-h-0 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${ASSET_BASE}/${opt.img}`}
                    alt={opt.text}
                    className={`w-full h-full ${opt.key === 'D' ? 'object-contain' : 'object-cover'}`}
                  />
                </div>
                <div className="shrink-0 p-4 bg-white border-t border-slate-200 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-[16px] font-black ${
                        highlight ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {opt.key}
                    </span>
                    {eliminated && <XCircle className="w-5 h-5 text-rose-600" />}
                    {highlight && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                  </div>
                  <div className="text-[18px] font-extrabold text-slate-900 leading-snug">{opt.text}</div>
                  {opt.checked && (
                    <div className={`text-[14px] font-bold ${opt.isPhys ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {opt.isPhys ? 'Kimlik korunur → Fiziksel' : 'Yeni madde → Kimyasal'}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="shrink-0 h-[52px] flex items-center justify-center">
          {!checkMold && <ThinkTimerPill active={timerRem > 0.2} remainingSec={timerRem} label="Düşünme Süresi" />}
          {revealAnswer && (
            <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow-sm">
              Doğru Cevap: D — Şekerin suda çözünmesinde kimlik korunur!
            </div>
          )}
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 20 — KAPANIŞ VE ÖĞRENMENİN PEKİŞTİRİLMESİ (data-visualization) */
export function FkdScene20Ending(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const physShow = hasReachedCue(props, 'madde kimliğini korur', 0.22);
  const chemShow = hasReachedCue(props, 'yeni maddeler oluşur', 0.42);
  const dailyShow = hasReachedCue(props, 'çevremizdeki pek çok olayı', 0.62);
  const finalMsg = hasReachedCue(props, 'yalnızca görünüşüne değil, kimliğine', 0.8);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Maddenin Kimliğini Unutma!" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-teal-800">Önemli Olan Maddenin Kimliğidir!</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Maddenin Kimliğini Unutma!"
      eyebrow="Kapanış"
      title="Maddenin Kimliğini Unutma!"
      tag="Görünüş değişebilir • Önemli olan kimliktir"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-5">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/melting-ice-cubes.jpg`}
            alt="Eriyen buz küpleri"
            label="Fiziksel Değişim"
            sublabel={physShow ? 'Madde kimliğini korur' : 'Hal ve şekil değişimi'}
            className={`col-span-5 ${physShow ? 'border-2 border-sky-400' : ''}`}
          />

          <div className="col-span-2 flex flex-col items-center justify-center gap-3">
            <Sparkles className="w-12 h-12 text-teal-600" />
            <div className="text-[17px] font-black text-slate-800 text-center">
              {dailyShow ? 'Günlük Yaşam' : 'Temel Ayrım'}
            </div>
          </div>

          <PhotoCard
            src={`${ASSET_BASE}/rusty-iron.jpg`}
            alt="Paslanmış demir"
            label="Kimyasal Değişim"
            sublabel={chemShow ? 'Yeni maddeler oluşur' : 'İç yapı değişimi'}
            className={`col-span-5 ${chemShow ? 'border-2 border-amber-400' : ''}`}
          />
        </div>

        <CueReveal visible={finalMsg} className="shrink-0">
          <div className="rounded-2xl bg-teal-600 text-white py-3.5 px-8 text-center shadow-md">
            <div className="text-[22px] font-black">
              Görünüş değişebilir. Önemli olan maddenin kimliğidir!
            </div>
          </div>
        </CueReveal>
      </div>
    </FkdStage>
  );
}
