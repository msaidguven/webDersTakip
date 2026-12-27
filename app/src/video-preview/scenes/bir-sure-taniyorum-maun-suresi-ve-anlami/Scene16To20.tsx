'use client';

import React from 'react';
import {
  CheckCircle2,
  Clock,
  Heart,
  HeartHandshake,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 16 — MAUN SURESİNİN BİZE ÖĞRETTİKLERİ (timeline-map) */
export function MaunScene16Ogrettikleri(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const lineT = easeInOutCubic(cueProgress(props, 'ahiret bilincimizi canlı tutmamız', 0.08, 0.35, 1.0));
  const show2 = hasReachedCue(props, 'yetimleri korumamızı ve yoksullara sahip çıkmamızı', 0.38);
  const show3 = hasReachedCue(props, 'ibadetlerimizi samimiyetle yerine getirmemiz', 0.7);

  useSceneSfx(show2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Maun Suresinin Bize Öğrettikleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Maun Suresinin 3 Temel Mesajı</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maun Suresinin Bize Öğrettikleri"
      eyebrow="16 • Bütüncül Bakış"
      title="Maun Suresinin Bize Öğrettikleri"
      rightTag="3 Temel Mesaj"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* 1. Ahiret Bilinci (t=0) */}
        <div className="min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
              1. Mesaj
            </span>
            <Clock className="w-6 h-6 text-teal-700" />
          </div>
          <div className="h-[190px] shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 my-2">
            <img src={`${ASSET_BASE}/quran-open-mushaf.jpg`} alt="Ahiret bilinci ve sorumluluk" className="w-full h-full object-contain" />
          </div>
          <div className="h-2 rounded-full bg-stone-200 overflow-hidden shrink-0">
            <div className="h-full bg-teal-700" style={{ width: `${Math.round(lineT * 100)}%` }} />
          </div>
          <div>
            <div className="text-[22px] font-black text-slate-900">Ahiret Bilinci</div>
            <div className="text-[15px] font-medium text-slate-600 mt-1">
              Sorumluluk bilincini canlı tutmak
            </div>
          </div>
        </div>

        {/* 2. Yetim ve Yoksulu Gözetmek */}
        <CueReveal visible={show2} className="min-h-0 flex">
          <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[14px] font-bold">
                2. Mesaj
              </span>
              <HeartHandshake className="w-6 h-6 text-amber-700" />
            </div>
            <div className="h-[190px] shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 my-2">
              <img src={`${ASSET_BASE}/orphan-support.jpg`} alt="Yetim ve yoksulu gözetmek" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Yetim ve Yoksulu Gözetmek</div>
              <div className="text-[15px] font-medium text-slate-600 mt-1">
                Korumak ve sahip çıkmak
              </div>
            </div>
          </div>
        </CueReveal>

        {/* 3. İbadetlerde Samimiyet */}
        <CueReveal visible={show3} className="min-h-0 flex">
          <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
                3. Mesaj
              </span>
              <Sparkles className="w-6 h-6 text-teal-700" />
            </div>
            <div className="h-[190px] shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 my-2">
              <img src={`${ASSET_BASE}/helping-needy.jpg`} alt="Samimiyet ve küçük iyilikler" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Samimiyet ve İyilik</div>
              <div className="text-[15px] font-medium text-slate-600 mt-1">
                Küçük iyilikleri engellememek
              </div>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — KONUNUN GENEL ÖZETİ (process-flow) */
export function MaunScene17GenelOzet(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const show1 = hasReachedCue(props, 'iyiliği desteklemeyi öğretir.', 0.2);
  const show2 = hasReachedCue(props, 'toplumsal sorumluluğumuzun bir parçasıdır.', 0.5);
  const show3 = hasReachedCue(props, 'ihlaslı olmalıyız.', 0.78);

  const arm1 = easeOutCubic(cueProgress(props, 'iyiliği desteklemeyi öğretir.', 0.14, 0.36, 0.9));
  const arm2 = easeOutCubic(cueProgress(props, 'toplumsal sorumluluğumuzun bir parçasıdır.', 0.44, 0.66, 0.9));
  const arm3 = easeOutCubic(cueProgress(props, 'ihlaslı olmalıyız.', 0.72, 0.94, 0.9));

  useSceneSfx(show3, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Konunun Genel Özeti" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[32px] font-black text-teal-900">Maun Suresi • Genel Özet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konunun Genel Özeti"
      eyebrow="17 • Kavram Ağı"
      title="Konunun Genel Özeti"
      rightTag="Bütüncül İlişki"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl bg-white border border-stone-300 shadow-lg p-6 overflow-hidden">
        {/* SVG Connector Lines from center (584, 248) */}
        <svg viewBox="0 0 1168 496" className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1="584"
            y1="248"
            x2={r2(lerp(584, 220, arm1))}
            y2={r2(lerp(248, 125, arm1))}
            stroke="#0F766E"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <line
            x1="584"
            y1="248"
            x2={r2(lerp(584, 948, arm2))}
            y2={r2(lerp(248, 125, arm2))}
            stroke="#B45309"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <line
            x1="584"
            y1="248"
            x2="584"
            y2={r2(lerp(248, 395, arm3))}
            stroke="#059669"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
        </svg>

        {/* Center Node (always visible at t=0) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-8 py-5 rounded-3xl bg-teal-700 text-white shadow-xl text-center border-4 border-white">
          <div className="text-[28px] font-black">Maun Suresi</div>
          <div className="text-[15px] font-bold text-teal-100">Merkez Mesaj</div>
        </div>

        {/* 1. Top-Left Node: Yardımlaşma */}
        <div
          className="absolute left-8 top-8 w-[330px] p-4 rounded-2xl bg-teal-50 border-2 border-teal-600 shadow-md transition-all duration-500"
          style={{
            opacity: show1 ? 1 : 0,
            transform: show1 ? 'translate(0, 0)' : 'translate(36px, 24px)',
          }}
        >
          <div className="flex items-center gap-3">
            <HeartHandshake className="w-7 h-7 text-teal-800 shrink-0" />
            <div>
              <div className="text-[20px] font-black text-teal-950">Yardımlaşma</div>
              <div className="text-[14px] font-semibold text-teal-800">Büyük küçük her iyiliği desteklemek</div>
            </div>
          </div>
        </div>

        {/* 2. Top-Right Node: Toplumsal Sorumluluk */}
        <div
          className="absolute right-8 top-8 w-[330px] p-4 rounded-2xl bg-amber-50 border-2 border-amber-600 shadow-md transition-all duration-500"
          style={{
            opacity: show2 ? 1 : 0,
            transform: show2 ? 'translate(0, 0)' : 'translate(-36px, 24px)',
          }}
        >
          <div className="flex items-center gap-3">
            <Users className="w-7 h-7 text-amber-800 shrink-0" />
            <div>
              <div className="text-[20px] font-black text-amber-950">Toplumsal Sorumluluk</div>
              <div className="text-[14px] font-semibold text-amber-800">Yetim ve yoksulları gözetmek</div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Node: Samimi İbadet */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-6 w-[380px] p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600 shadow-md transition-all duration-500"
          style={{
            opacity: show3 ? 1 : 0,
            transform: show3 ? 'translate(-50%, 0)' : 'translate(-50%, -24px)',
          }}
        >
          <div className="flex items-center gap-3 justify-center">
            <Sparkles className="w-7 h-7 text-emerald-800 shrink-0" />
            <div>
              <div className="text-[20px] font-black text-emerald-950">Samimi İbadet (İhlas)</div>
              <div className="text-[14px] font-semibold text-emerald-800">Gösterişten uzak durmak</div>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — KONTROL SORUSU 1: MAUN SURESİNİN ÖZELLİKLERİ (knowledge-challenge) */
export function MaunScene18KontrolSorusu1(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const optA = hasReachedCue(props, '107. suresidir', 0.18);
  const optB = hasReachedCue(props, '110. suresidir', 0.3);
  const optC = hasReachedCue(props, 'Medine döneminde', 0.42);
  const optD = hasReachedCue(props, 'son suresidir.', 0.54);
  const showThink = hasReachedCue(props, 'Biraz düşün.', 0.62) && !hasReachedCue(props, 'Doğru cevap A', 0.78);
  const thinkRem = cueRemainingSec(props, 'Doğru cevap A', 0.78);
  const thinkProg = clamp01(1 - thinkRem / 3.0);
  const revealAnswer = hasReachedCue(props, 'Doğru cevap A', 0.78);

  useSceneSfx(revealAnswer, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center p-6">
          <div className="text-[28px] font-black text-slate-900 text-center">
            Kontrol Sorusu 1: Maun Suresinin Özellikleri
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  const options = [
    { key: 'A', text: "Kur'an-ı Kerim'in 107. suresidir ve 7 ayetten oluşur.", visible: optA, correct: true },
    { key: 'B', text: "Kur'an-ı Kerim'in 110. suresidir ve 3 ayetten oluşur.", visible: optB, correct: false },
    { key: 'C', text: 'Medine döneminde indirilmiş 10 ayetlik bir suredir.', visible: optC, correct: false },
    { key: 'D', text: "Kur'an-ı Kerim'in son suresidir.", visible: optD, correct: false },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 1"
      eyebrow="18 • Bilgi Kontrolü"
      title="Kontrol Sorusu 1"
      rightTag="Surenin Özellikleri"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Question Card (always visible at t=0) */}
        <div className="rounded-2xl bg-white border-2 border-teal-700/80 shadow-md px-6 py-4 flex items-center gap-4 shrink-0">
          <HelpCircle className="w-8 h-8 text-teal-700 shrink-0" />
          <div className="text-[22px] font-black text-slate-900">
            Maun Suresi ile ilgili aşağıdaki bilgilerden hangisi doğrudur?
          </div>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          {options.map((opt) => {
            const isCorrectShown = revealAnswer && opt.correct;
            const isDimmed = revealAnswer && !opt.correct;
            return (
              <CueReveal key={opt.key} visible={opt.visible} className="flex min-h-0">
                <div
                  className={`w-full rounded-2xl border-2 p-4 flex items-center gap-4 shadow-sm transition-all duration-300 ${
                    isCorrectShown
                      ? 'bg-emerald-50 border-emerald-600 shadow-md'
                      : isDimmed
                        ? 'bg-stone-50 border-stone-200 opacity-50'
                        : 'bg-white border-stone-300'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl font-black text-[20px] flex items-center justify-center shrink-0 ${
                      isCorrectShown ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-slate-900'
                    }`}
                  >
                    {opt.key}
                  </div>
                  <div className="text-[18px] font-bold text-slate-900 leading-snug">{opt.text}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>

        {/* Bottom: ThinkTimer OR Answer Explanation */}
        <div className="h-[64px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Düşün" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
          {revealAnswer && (
            <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-600 px-6 py-3 flex items-center gap-3 shadow-sm">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
              <span className="text-[18px] font-bold text-emerald-950">
                Doğru Cevap A: 107. suredir, 7 ayetten oluşur ve Mekke döneminde indirilmiştir.
              </span>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — KONTROL SORUSU 2: RİYA VE İHLAS (before-after) */
export function MaunScene19KontrolSorusu2(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const optA = hasReachedCue(props, 'A: İhlas.', 0.25);
  const optB = hasReachedCue(props, 'B: Riya.', 0.32);
  const optC = hasReachedCue(props, 'C: Tevekkül.', 0.39);
  const optD = hasReachedCue(props, 'D: Sabır.', 0.46);
  const showThink = hasReachedCue(props, 'Düşün.', 0.52) && !hasReachedCue(props, 'Doğru cevap B', 0.66);
  const thinkRem = cueRemainingSec(props, 'Doğru cevap B', 0.66);
  const thinkProg = clamp01(1 - thinkRem / 3.0);
  const revealAnswer = hasReachedCue(props, 'Doğru cevap B', 0.66);

  useSceneSfx(revealAnswer, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 2" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center p-6">
          <div className="text-[28px] font-black text-slate-900 text-center">
            Kontrol Sorusu 2: Riya ve İhlas
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  const options = [
    { key: 'A', text: 'İhlas', visible: optA, correct: false },
    { key: 'B', text: 'Riya', visible: optB, correct: true },
    { key: 'C', text: 'Tevekkül', visible: optC, correct: false },
    { key: 'D', text: 'Sabır', visible: optD, correct: false },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 2"
      eyebrow="19 • Bilgi Kontrolü"
      title="Kontrol Sorusu 2"
      rightTag="Riya ve İhlas"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="rounded-2xl bg-white border-2 border-amber-600/80 shadow-md px-6 py-4 flex items-center gap-4 shrink-0">
          <HelpCircle className="w-8 h-8 text-amber-700 shrink-0" />
          <div className="text-[21px] font-black text-slate-900">
            Bir kişi yaptığı yardımı yalnızca insanların kendisini övmesi için gerçekleştiriyorsa bu davranış hangi kavramla açıklanır?
          </div>
        </div>

        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          {/* Left: 4 Options */}
          <div className="col-span-6 grid grid-cols-2 gap-3.5 min-h-0">
            {options.map((opt) => {
              const isCorrectShown = revealAnswer && opt.correct;
              const isDimmed = revealAnswer && !opt.correct;
              return (
                <CueReveal key={opt.key} visible={opt.visible} className="flex min-h-0">
                  <div
                    className={`w-full rounded-2xl border-2 p-4 flex items-center gap-3 shadow-sm transition-all duration-300 ${
                      isCorrectShown
                        ? 'bg-emerald-50 border-emerald-600 shadow-md'
                        : isDimmed
                          ? 'bg-stone-50 border-stone-200 opacity-50'
                          : 'bg-white border-stone-300'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl font-black text-[19px] flex items-center justify-center shrink-0 ${
                        isCorrectShown ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-slate-900'
                      }`}
                    >
                      {opt.key}
                    </div>
                    <div className="text-[20px] font-black text-slate-900">{opt.text}</div>
                  </div>
                </CueReveal>
              );
            })}
          </div>

          {/* Right: Before-After Riya vs İhlas comparison box */}
          <div
            className="col-span-6 rounded-2xl bg-white border-2 border-teal-700/80 p-5 shadow-md flex flex-col justify-center gap-3 transition-all duration-500"
            style={{ opacity: revealAnswer ? 1 : 0.35 }}
          >
            <div className="text-[18px] font-black text-slate-900">Kavram Karşılaştırması</div>
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
              <div className="text-[17px] font-black text-rose-950">Riya (Doğru Cevap B)</div>
              <div className="text-[15px] font-medium text-rose-800">
                İbadet ve iyilikleri Allah rızası yerine gösteriş amacıyla yapmak.
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200">
              <div className="text-[17px] font-black text-teal-950">İhlas</div>
              <div className="text-[15px] font-medium text-teal-800">
                Yalnızca Allah&apos;ın rızasını gözeterek samimiyetle davranmak.
              </div>
            </div>
          </div>
        </div>

        <div className="h-[56px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Düşün" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — KAPANIŞ: DÜŞÜN VE YORUMLA (interface-simulation) */
export function MaunScene20Kapanis(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const showThink = hasReachedCue(props, 'güveni nasıl etkiler?', 0.25) && !hasReachedCue(props, 'güven ve dayanışma güçlenir.', 0.5);
  const thinkRem = cueRemainingSec(props, 'güven ve dayanışma güçlenir.', 0.5);
  const thinkProg = clamp01(1 - thinkRem / 3.0);
  const showNetwork = hasReachedCue(props, 'güven ve dayanışma güçlenir.', 0.5);
  const showFinal = hasReachedCue(props, 'İyiliği önemse, samimiyeti koru.', 0.8);
  const pullBackT = easeInOutCubic(cueProgress(props, 'İyiliği önemse, samimiyeti koru.', 0.78, 0.98, 1.0));

  useSceneSfx(showFinal, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kapanış: İyiliği Önemse, Samimiyeti Koru" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img src={`${ASSET_BASE}/students-helping.jpg`} alt="Toplumsal dayanışma" className="w-full h-full object-contain bg-stone-50" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış: Düşün ve Yorumla"
      eyebrow="20 • Düşün ve Yorumla"
      title="Toplumsal Güven ve Dayanışma"
      rightTag="Kapanış"
    >
      <div
        className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4"
        style={{ transform: `scale(${r2(lerp(1.0, 0.98, pullBackT))})` }}
      >
        {/* Reflection Question (t=0) */}
        <div className="rounded-2xl bg-white border-2 border-teal-700/80 shadow-md px-6 py-3.5 flex items-center gap-4 shrink-0">
          <Sparkles className="w-7 h-7 text-teal-700 shrink-0" />
          <div className="text-[19px] font-black text-slate-900">
            Yetimlerin korunması ve günlük yardımlaşmanın yaygınlaşması, insanlar arasındaki güveni nasıl etkiler?
          </div>
        </div>

        {/* Visual Solidarity Network */}
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          <div className="min-h-0 rounded-2xl bg-white border border-stone-300 shadow-md p-4 flex flex-col overflow-hidden">
            <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-stone-200 bg-stone-50">
              <img src={`${ASSET_BASE}/students-helping.jpg`} alt="Arkadaşlık ve yardımlaşma" className="w-full h-full object-contain" />
            </div>
            <div className="mt-2.5 text-[18px] font-black text-slate-900 flex items-center gap-2 shrink-0">
              <HeartHandshake className="w-5 h-5 text-teal-700" />
              <span>Günlük Hayatta Destek</span>
            </div>
          </div>

          <CueReveal visible={showNetwork} className="min-h-0 flex">
            <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-md p-4 flex flex-col overflow-hidden">
              <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-stone-200">
                <img src={`${ASSET_BASE}/helping-needy.jpg`} alt="İhtiyaç sahibine destek" className="w-full h-full object-cover" />
              </div>
              <div className="mt-2.5 text-[18px] font-black text-slate-900 flex items-center gap-2 shrink-0">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <span>Güven ve Dayanışma Güçlenir</span>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Bottom: ThinkTimer or Final Message */}
        <div className="h-[64px] flex items-center justify-center shrink-0">
          {showThink && (
            <ThinkTimerPill label="Düşün" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
          )}
          {showFinal && (
            <div className="w-full rounded-2xl bg-teal-700 text-white px-6 py-3.5 shadow-lg flex items-center justify-center gap-3">
              <Heart className="w-6 h-6 text-amber-300 shrink-0" />
              <span className="text-[22px] font-black tracking-tight">
                Maun Suresi&apos;nin mesajı: İyiliği önemse, samimiyeti koru.
              </span>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
