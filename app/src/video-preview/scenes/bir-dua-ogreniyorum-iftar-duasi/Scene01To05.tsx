'use client';

import React from 'react';
import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, Sun } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ARABIC_FONT_STACK, ASSET_BASE, IFTAR_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 01 — İFTAR ANİ: MERAK UYANDIRAN AÇILIŞ (before-after) */
export function IftarScene01Opening(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Bir an düşün!', fallbackProgress: 0.05 },
    { phrase: 'Akşam ezanı okundu', fallbackProgress: 0.28 },
    { phrase: 'bir bardak su var', fallbackProgress: 0.45 },
    { phrase: 'neden önce dua ediyoruz?', fallbackProgress: 0.68 },
  ]);

  const pushInT = easeInOutCubic(cueProgress(props, 'Bir an düşün!', 0.05, 0.35, 0.85));
  const sunsetT = easeInOutCubic(cueProgress(props, 'Akşam ezanı okundu', 0.25, 0.45, 0.85));
  const waterFocusT = easeInOutCubic(cueProgress(props, 'bir bardak su var', 0.44, 0.72, 0.85));
  const questionShow = hasReachedCue(props, 'neden önce dua ediyoruz?', 0.66);
  const titleBandT = easeOutCubic(segment(progress, 0.64, 0.86));

  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.18);

  const camScale = lerp(1.0, 1.12, pushInT) + waterFocusT * 0.04;
  const clipRadius = lerp(0, 100, waterFocusT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bir Dua Öğreniyorum: İftar Duası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img
            src={`${ASSET_BASE}/iftar-sofrasi.jpg`}
            alt="İftar sofrası"
            className="w-full h-full object-cover"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İftar Vakti — Merak Uyandıran Açılış"
      eyebrow="6. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="İftar Vakti"
      rightTag="DKAB.6.2.4 • 14. Hafta"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl overflow-hidden border border-amber-300/90 shadow-lg bg-white">
        {/* Katman 1: İlk karede (t=0) tam net iftar sofrası */}
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${r2(camScale)})`,
            transformOrigin: '50% 55%',
          }}
        >
          <img
            src={`${ASSET_BASE}/iftar-sofrasi.jpg`}
            alt="Akşam vakti kurulan iftar sofrası"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
        </div>

        {/* Katman 2: Akşam ezanı anında gün batımı atmosferi şeridi (clipPath ile) */}
        <div
          className="absolute top-0 left-0 right-0 h-[135px] overflow-hidden"
          style={{
            clipPath: `inset(0 ${r2(lerp(100, 0, sunsetT))}% 0 0)`,
          }}
        >
          <img
            src={`${ASSET_BASE}/ramazan-gun-batimi.jpg`}
            alt="Ramazan akşamı gün batımı"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 to-transparent" />
        </div>

        {/* Katman 3: Su bardağı ve hurma yakın plan açılımı (clipPath circle) */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `circle(${r2(clipRadius)}% at 50% 55%)`,
          }}
        >
          <img
            src={`${ASSET_BASE}/hurma-ve-su.jpg`}
            alt="İftar için bir bardak su ve hurma"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.1, 1.02, waterFocusT))})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
        </div>

        {/* Sol üst ilk kare rozeti */}
        <div className="absolute top-5 left-5 z-20 px-4 py-2 rounded-full bg-white/95 border border-amber-300 shadow-md flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-700" />
          <span className="text-[18px] font-bold text-slate-900">
            {waterFocusT > 0.35 ? 'Orucu Açma Anı' : 'Akşam Vakti • İftar Sofrası'}
          </span>
        </div>

        {/* Soru ve kısa başlık bandı */}
        <div
          className="absolute left-6 right-6 bottom-6 z-20 rounded-2xl bg-white/95 border-l-4 border-teal-700 px-6 py-4 shadow-xl flex items-center justify-between gap-4"
          style={{
            transform: `translateY(${r2(lerp(18, 0, titleBandT))}px)`,
          }}
        >
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
              {questionShow ? 'Bir Dua Öğreniyorum: İftar Duası' : 'Ünite: Ramazan ve Oruç'}
            </div>
            <div className="text-[28px] font-black text-slate-900 leading-tight mt-0.5">
              {questionShow
                ? 'Tam suyu içecekken neden önce dua ediyoruz?'
                : 'Bir Dua Öğreniyorum: İftar Duası'}
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-[17px] font-extrabold shrink-0">
            6. Sınıf • DKAB
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — İFTAR DUASI NEDİR? (macro-focus) */
export function IftarScene02Definition(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'orucun açıldığı vakittir', fallbackProgress: 0.1 },
    { phrase: 'yaptığımız duadır', fallbackProgress: 0.32 },
    { phrase: 'sadece bir söz söylemek değildir', fallbackProgress: 0.56 },
    { phrase: 'nimetlerin farkında', fallbackProgress: 0.78 },
  ]);

  const panT = easeInOutCubic(cueProgress(props, 'orucun açıldığı vakittir', 0.05, 0.45, 0.9));
  const defShow = hasReachedCue(props, 'yaptığımız duadır', 0.3);
  const shiftT = easeInOutCubic(cueProgress(props, 'sadece bir söz söylemek değildir', 0.52, 0.76, 0.9));
  const macroT = easeInOutCubic(cueProgress(props, 'nimetlerin farkında', 0.75, 0.96, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İftar Duası Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/hurma-ve-su.jpg`} alt="Hurma ve su" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İftar Duası Nedir?"
      eyebrow="Kavram Tanımı"
      title="İftar Duası Nedir?"
      rightTag="DKAB.6.2.4.a"
      caption={macroT > 0.25 ? 'Orucun ve bize verilen nimetlerin farkında olduğumuzu gösterir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Gerçek sofra fotoğrafı — t=0'dan itibaren net, yavaş pan + macro odak */}
        <div className="col-span-7 relative rounded-2xl overflow-hidden border border-amber-300 shadow-md bg-white min-h-0">
          <div
            className="absolute inset-0"
            style={{
              transform: `scale(${r2(lerp(1.04, 1.18, panT))}) translateX(${r2(lerp(0, -18, panT))}px)`,
              transformOrigin: '60% 55%',
            }}
          >
            <img
              src={`${ASSET_BASE}/iftar-sofrasi.jpg`}
              alt="İftar sofrası"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              clipPath: `inset(0 0 0 ${r2(lerp(100, 52, macroT))}%)`,
            }}
          >
            <img
              src={`${ASSET_BASE}/hurma-ve-su.jpg`}
              alt="Hurma ve su odağı"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 border border-amber-300 text-[16px] font-bold text-slate-900 shadow-sm">
            İftar Vakti • Sofradaki Nimetler
          </div>
        </div>

        {/* Sağ: Sade tanım ve bilinç kartları (sırayla açılır) */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-teal-600/80 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
              Tanım
            </div>
            <div className="text-[28px] font-black text-slate-900 leading-snug mt-1">
              Orucu açarken yapılan dua
            </div>
          </div>

          <div
            className="rounded-2xl bg-amber-50/95 border border-amber-300 p-5 shadow-sm transition-all duration-300"
            style={{
              opacity: defShow ? 1 : 0,
              transform: `translateY(${defShow ? 0 : 12}px) scale(${r2(lerp(1, 0.96, shiftT * 0.4))})`,
            }}
          >
            <div className="text-[15px] font-extrabold text-amber-900">Allah’a Yöneliş</div>
            <div className="text-[20px] font-bold text-slate-800 leading-snug mt-1">
              Orucumuzu açarken Rabbimize gönülden yöneliriz.
            </div>
          </div>

          <div
            className="rounded-2xl bg-teal-50/95 border border-teal-300 p-5 shadow-sm transition-all duration-300"
            style={{
              opacity: macroT > 0.15 ? 1 : 0,
              transform: `translateY(${macroT > 0.15 ? 0 : 12}px)`,
            }}
          >
            <div className="text-[15px] font-extrabold text-teal-900">Nimet Farkındalığı</div>
            <div className="text-[20px] font-bold text-slate-800 leading-snug mt-1">
              Sadece bir söz değil, şükrün ve bilincin ifadesidir.
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — İFTAR DUASI VE SÜNNET (timeline-map) */
export function IftarScene03Sunnah(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: "Hz. Peygamber'in sünnetleri", fallbackProgress: 0.12 },
    { phrase: 'iftar anında yaptığı duanın kabul edileceğini', fallbackProgress: 0.44 },
    { phrase: 'önemli bir zamandır', fallbackProgress: 0.74 },
  ]);

  const step1Show = true;
  const lineT = easeInOutCubic(cueProgress(props, 'iftar anında yaptığı duanın kabul edileceğini', 0.38, 0.72, 0.9));
  const step2Show = hasReachedCue(props, 'iftar anında yaptığı duanın kabul edileceğini', 0.42);
  const step3Show = hasReachedCue(props, 'önemli bir zamandır', 0.72);

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hz. Peygamber'in Sünneti" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/ramazan-gun-batimi.jpg`} alt="Ramazan akşamı" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  const steps = [
    {
      num: '1',
      title: 'Sünnet',
      desc: 'Hz. Peygamber’in iftar vaktinde dua etme sünneti',
      active: step1Show,
      color: IFTAR_COLORS.teal,
    },
    {
      num: '2',
      title: 'İftar Anında Dua',
      desc: 'Oruçlu kişinin iftar anındaki duası kabul edilir',
      active: step2Show,
      color: IFTAR_COLORS.gold,
    },
    {
      num: '3',
      title: 'Manevi Değer',
      desc: 'Allah’a yönelmek için kıymetli bir zaman dilimi',
      active: step3Show,
      color: IFTAR_COLORS.success,
    },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hz. Peygamber'in Sünneti"
      eyebrow="Peygamber Örnekliği"
      title="Hz. Peygamber'in Sünneti"
      rightTag="Ramazan → İftar → Dua"
      caption={step3Show ? 'İftar anı, dua etmek ve Allah’a yönelmek için özel bir zamandır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        {/* Üst arka plan şeridi: Gerçek gün batımı atmosferi */}
        <div className="relative h-[165px] shrink-0 rounded-2xl overflow-hidden border border-amber-300 shadow-sm">
          <img
            src={`${ASSET_BASE}/ramazan-gun-batimi.jpg`}
            alt="Ramazan akşamı gün batımı"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.02, 1.08, lineT))})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/25 to-transparent flex items-center px-7">
            <div className="flex items-center gap-3 bg-white/95 px-5 py-2.5 rounded-full shadow-md border border-amber-300">
              <Sun className="w-6 h-6 text-amber-700" />
              <span className="text-[20px] font-black text-slate-900">
                Ramazan → İftar Vakti → Dua
              </span>
            </div>
          </div>
        </div>

        {/* Alt: Soldan sağa ilerleyen zaman çizelgesi ve 3 adım */}
        <div className="relative flex-1 min-h-0 flex flex-col justify-center">
          <svg viewBox="0 0 1168 48" className="w-full h-[40px] shrink-0 pointer-events-none">
            <line x1="180" y1="24" x2="988" y2="24" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
            <line
              x1="180"
              y1="24"
              x2="988"
              y2="24"
              stroke={IFTAR_COLORS.teal}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="808"
              strokeDashoffset={r2(808 * (1 - lineT))}
            />
          </svg>

          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 mt-1">
            {steps.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-center transition-all duration-300 min-h-0"
                style={{
                  borderColor: st.active ? st.color : '#E2E8F0',
                  opacity: st.active ? 1 : 0,
                  transform: `translateY(${st.active ? 0 : 12}px)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-full text-white font-black text-[18px] flex items-center justify-center shrink-0"
                    style={{ backgroundColor: st.color }}
                  >
                    {st.num}
                  </span>
                  <span className="text-[22px] font-black text-slate-900">{st.title}</span>
                </div>
                <p className="text-[19px] font-semibold text-slate-700 leading-snug mt-3">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — İFTAR DUASININ ARAPÇA OKUNUŞU (interface-simulation) */
export function IftarScene04ArabicRecitation(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'iftar duasının okunuşunu', fallbackProgress: 0.05 },
    { phrase: 'Allâhümme leke sumtü', fallbackProgress: 0.22 },
    { phrase: 'Ve bike âmentü', fallbackProgress: 0.42 },
    { phrase: 'Ve aleyke tevekkeltü', fallbackProgress: 0.6 },
    { phrase: 'Ve alâ rızķike eftartü', fallbackProgress: 0.78 },
  ]);

  const p1 = true;
  const p2 = hasReachedCue(props, 'Ve bike âmentü', 0.4);
  const p3 = hasReachedCue(props, 'Ve aleyke tevekkeltü', 0.58);
  const p4 = hasReachedCue(props, 'Ve alâ rızķike eftartü', 0.76);

  const parts = [
    {
      idx: 1,
      arabic: 'اللَّهُمَّ لَكَ صُمْتُ',
      latin: 'Allâhümme leke sumtü',
      visible: p1,
      active: stage === 1,
    },
    {
      idx: 2,
      arabic: 'وَبِكَ آمَنْتُ',
      latin: 've bike âmentü',
      visible: p2,
      active: stage === 2,
    },
    {
      idx: 3,
      arabic: 'وَعَلَيْكَ تَوَكَّلْتُ',
      latin: 've aleyke tevekkeltü',
      visible: p3,
      active: stage === 3,
    },
    {
      idx: 4,
      arabic: 'وَعَلَى رِزْقِكَ أَفْطَرْتُ',
      latin: 've alâ rızķike eftartü',
      visible: p4,
      active: stage >= 4,
    },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İftar Duasını Öğrenelim" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex items-center justify-center p-6">
          <div dir="rtl" style={{ fontFamily: ARABIC_FONT_STACK }} className="text-[44px] font-bold text-slate-900 text-center">
            اللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İftar Duasının Arapça Okunuşu"
      eyebrow="Sesli Okuma Rehberi"
      title="İftar Duasını Öğrenelim"
      rightTag="4 Bölüm • Adım Adım"
      caption="Duayı dört bölüme ayırarak okumak ezberlemeyi kolaylaştırır"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol sütun: Gerçek hat sanatı görseli + aktif okuma durumu */}
        <div className="col-span-4 rounded-2xl bg-white border border-amber-300 shadow-sm p-4 flex flex-col gap-3 min-h-0 overflow-hidden">
          <div className="h-[220px] shrink-0 rounded-xl overflow-hidden border border-amber-200 bg-amber-50">
            <img
              src={`${ASSET_BASE}/arapca-hat-sanati.jpg`}
              alt="Arapça hat sanatı el yazması"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2 text-teal-800 font-extrabold text-[17px]">
            <BookOpenCheck className="w-5 h-5 shrink-0" />
            <span>Bölümlü Okuma Modu</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(25, stage * 25))}%` }}
            />
          </div>
          <p className="text-[17px] font-semibold text-slate-700 leading-snug">
            Her bölümü seslendirmeyle birlikte takip et.
          </p>
        </div>

        {/* Sağ sütun: 2x2 Arapça (RTL) + Türkçe okunuş kartları */}
        <div className="col-span-8 grid grid-cols-2 grid-rows-2 gap-4 min-h-0">
          {parts.map((part) => (
            <div
              key={part.idx}
              className="rounded-2xl border-2 p-5 flex flex-col justify-center items-center text-center shadow-sm transition-all duration-300 min-h-0"
              style={{
                backgroundColor: part.active ? '#FFFBEB' : '#FFFFFF',
                borderColor: part.active ? IFTAR_COLORS.goldBright : part.visible ? '#CBD5E1' : '#E2E8F0',
                opacity: part.visible ? 1 : 0,
                transform: `translateY(${part.visible ? 0 : 10}px)`,
              }}
            >
              <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-amber-800 mb-2">
                {part.idx}. Bölüm
              </div>
              <div
                dir="rtl"
                style={{ fontFamily: ARABIC_FONT_STACK }}
                className="text-[36px] font-bold text-slate-900 leading-relaxed"
              >
                {part.arabic}
              </div>
              <div className="text-[22px] font-extrabold text-teal-800 mt-2">
                {part.latin}
              </div>
            </div>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — DUANIN TÜRKÇE ANLAMI (process-flow) */
export function IftarScene05Translation(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Türkçe anlamını', fallbackProgress: 0.06 },
    { phrase: 'Senin rızan için oruç tuttum', fallbackProgress: 0.24 },
    { phrase: 'Sana inandım', fallbackProgress: 0.44 },
    { phrase: 'Sana güvendim', fallbackProgress: 0.6 },
    { phrase: 'Senin rızkınla orucumu açtım', fallbackProgress: 0.76 },
  ]);

  const t1 = true;
  const t2 = hasReachedCue(props, 'Sana inandım', 0.42);
  const t3 = hasReachedCue(props, 'Sana güvendim', 0.58);
  const t4 = hasReachedCue(props, 'Senin rızkınla orucumu açtım', 0.74);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);

  const lines = [
    { num: 1, tr: 'Allah’ım! Senin rızan için oruç tuttum.', ar: 'Allâhümme leke sumtü', show: t1, active: stage <= 2 },
    { num: 2, tr: 'Sana inandım.', ar: 've bike âmentü', show: t2, active: stage === 3 },
    { num: 3, tr: 'Sana güvendim.', ar: 've aleyke tevekkeltü', show: t3, active: stage === 4 },
    { num: 4, tr: 'Senin rızkınla orucumu açtım.', ar: 've alâ rızķike eftartü', show: t4, active: stage >= 5 },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Duamız Ne Anlama Geliyor?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[28px] font-black text-slate-900 text-center">
            Allah’ım! Senin rızan için oruç tuttum, sana inandım, sana güvendim.
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Duanın Türkçe Anlamı"
      eyebrow="Anlam Çözümleme"
      title="Duamız Ne Anlama Geliyor?"
      rightTag="DKAB.6.2.4.a"
      caption={t4 ? 'Bu kısa dua, oruç ibadetinin ardındaki temel düşünceleri anlatır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-3.5 min-h-0 overflow-hidden">
        {lines.map((item) => (
          <div
            key={item.num}
            className="rounded-2xl border-2 px-6 py-4 flex items-center justify-between gap-6 shadow-sm transition-all duration-300"
            style={{
              backgroundColor: item.active ? '#ECFDF5' : '#FFFFFF',
              borderColor: item.active ? IFTAR_COLORS.teal : '#CBD5E1',
              opacity: item.show ? 1 : 0,
              transform: `translateX(${item.show ? 0 : -16}px)`,
            }}
          >
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-teal-700 text-white font-black text-[18px] flex items-center justify-center shrink-0">
                {item.num}
              </span>
              <span className="text-[20px] font-bold text-slate-600">{item.ar}</span>
              <ArrowRight className="w-5 h-5 text-teal-700 shrink-0" />
              <span className="text-[26px] font-black text-slate-900">{item.tr}</span>
            </div>
            {item.show && <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0" />}
          </div>
        ))}
      </div>
    </VideoStageFrame>
  );
}
