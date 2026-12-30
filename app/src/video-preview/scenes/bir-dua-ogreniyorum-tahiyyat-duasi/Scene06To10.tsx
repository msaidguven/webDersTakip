'use client';

import React from 'react';
import { BookOpenCheck, Globe2, Heart, Sparkles } from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  VideoStageFrame,
} from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ARABIC_FONT_STACK, TAHIYYAT_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 06 — SALİH KULLARA SELAM (spatial-transformation) */
export function TahiyyatScene06SalihServants(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Selam bize', fallbackProgress: 0.16 },
    { phrase: 'Allah\'ın salih kullarına', fallbackProgress: 0.36 },
    { phrase: 'yalnızca kendimiz için değil', fallbackProgress: 0.6 },
    { phrase: 'bütün salih kullar', fallbackProgress: 0.8 },
  ]);

  const ring1T = easeOutCubic(cueProgress(props, 'Selam bize', 0.14, 0.36, 0.9));
  const expandShow = hasReachedCue(props, 'Allah\'ın salih kullarına', 0.34);
  const pullbackT = easeInOutCubic(cueProgress(props, 'yalnızca kendimiz için değil', 0.56, 0.88, 0.9));
  const unifyShow = hasReachedCue(props, 'bütün salih kullar', 0.78);

  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Selamımız Herkese Ulaşır" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Selam Bize ve Salih Kullara</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Salih Kullara Selam"
      eyebrow="Evrensel Esenlik"
      title="Selamımız Herkese Ulaşır"
      rightTag="Yerde ve Gökte"
      caption={unifyShow ? 'Yalnızca kendimiz için değil, bütün salih kullar için esenlik dileriz' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl border border-teal-300 bg-white overflow-hidden shadow-sm">
        <CinematicCameraLayer
          progress={pullbackT}
          preset="zoom-out"
          zoomFrom={1.08}
          zoomTo={1.0}
          panYFrom={14}
          panYTo={-8}
          className="relative w-full h-full"
        >
          {/* Gökyüzü ve Yeryüzü SVG Kompozisyonu */}
          <ParallaxDepthLayer progress={progress} depth={-0.4} className="absolute inset-0">
            <svg viewBox="0 0 1168 448" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="sky-grad-tahiyyat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="65%" stopColor="#F0FDF4" />
                  <stop offset="100%" stopColor="#FEF3C7" />
                </linearGradient>
              </defs>
              <rect width="1168" height="448" fill="url(#sky-grad-tahiyyat)" />

              {/* Temsilî ışık/esenlik halkaları */}
              <circle
                cx="584"
                cy="310"
                r={r2(lerp(56, 110, ring1T))}
                fill="none"
                stroke="#0F766E"
                strokeWidth="3"
                opacity="0.7"
              />
              {expandShow && (
                <circle
                  cx="584"
                  cy="270"
                  r={r2(lerp(130, 210, pullbackT))}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                  opacity="0.7"
                />
              )}
              {unifyShow && (
                <circle
                  cx="584"
                  cy="230"
                  r="295"
                  fill="none"
                  stroke="#D97706"
                  strokeWidth="2.5"
                  opacity="0.55"
                />
              )}

              {/* Yeryüzü yayı */}
              <ellipse cx="584" cy="438" rx="640" ry="118" fill="#D1FAE5" stroke="#059669" strokeWidth="3" />
            </svg>
          </ParallaxDepthLayer>

          {/* Ön etiketler */}
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-6 px-8">
            <div
              className="px-6 py-2.5 rounded-full bg-white/95 border-2 border-sky-400 shadow-sm flex items-center gap-2.5"
              style={{ opacity: unifyShow ? 1 : 0.2 }}
            >
              <Sparkles className="w-5 h-5 text-sky-700" />
              <span className="text-[20px] font-black text-slate-900">
                Gökte ve Yerde Bütün Salih Kullar
              </span>
            </div>

            <div className="flex items-center gap-6">
              <div className="rounded-2xl bg-white/95 border-2 border-teal-600 px-6 py-4 shadow-md text-center">
                <div className="text-[24px] font-black text-teal-900">Selam Bize</div>
                <div className="text-[18px] font-semibold text-slate-700">Kendi esenliğimiz</div>
              </div>

              <div
                className="rounded-2xl bg-white/95 border-2 border-amber-500 px-6 py-4 shadow-md text-center"
                style={{
                  opacity: expandShow ? 1 : 0,
                  transform: `translateY(${expandShow ? 0 : 10}px)`,
                }}
              >
                <div className="text-[24px] font-black text-amber-900">Salih Kullara Selam</div>
                <div className="text-[18px] font-semibold text-slate-700">Bütün iyi kullar için dua</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[19px] font-extrabold text-emerald-950 bg-white/90 px-5 py-1.5 rounded-full border border-emerald-400">
              <Globe2 className="w-5 h-5 text-emerald-700" />
              <span>Esenlik ve Kardeşlik Çemberi</span>
            </div>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — TAHİYYAT DUASININ ARAPÇA OKUNUŞU: 4 BÖLÜM (macro-focus) */
export function TahiyyatScene07ArabicRecitation(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'İlk bölümde', fallbackProgress: 0.25 },
    { phrase: 'İkinci bölümde', fallbackProgress: 0.44 },
    { phrase: 'Üçüncü bölümde', fallbackProgress: 0.64 },
    { phrase: 'Son bölümde', fallbackProgress: 0.82 },
  ]);

  const p1 = true;
  const p2 = hasReachedCue(props, 'İkinci bölümde', 0.42);
  const p3 = hasReachedCue(props, 'Üçüncü bölümde', 0.62);
  const p4 = hasReachedCue(props, 'Son bölümde', 0.8);

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.14);

  const sections = [
    {
      num: '1. Bölüm',
      title: 'Allah’a Övgü',
      arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ',
      visible: p1,
      active: stage === 1,
    },
    {
      num: '2. Bölüm',
      title: 'Peygambere Selam',
      arabic: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
      visible: p2,
      active: stage === 2,
    },
    {
      num: '3. Bölüm',
      title: 'Salih Kullara Selam',
      arabic: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ',
      visible: p3,
      active: stage === 3,
    },
    {
      num: '4. Bölüm',
      title: 'Kelimeişehadet',
      arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
      visible: p4,
      active: stage >= 4,
    },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tahiyyat Duasını Tanıyalım" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex flex-col items-center justify-center p-6">
          <div dir="rtl" lang="ar" style={{ fontFamily: ARABIC_FONT_STACK }} className="text-[42px] font-bold text-slate-900 text-center leading-relaxed">
            التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ
          </div>
          <div className="text-[22px] font-extrabold text-teal-800 mt-3">Dört Anlamlı Bölüm</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tahiyyat Duasının Dört Bölümü"
      eyebrow="Duanın Yapısı"
      title="Tahiyyat Duasını Tanıyalım"
      rightTag="Dört Anlamlı Bölüm"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-2 grid-rows-2 gap-4 min-h-0 overflow-hidden">
        {sections.map((sec) => (
          <div
            key={sec.num}
            className="rounded-2xl border-2 p-5 flex flex-col justify-between bg-white shadow-sm min-h-0 overflow-hidden"
            style={{
              backgroundColor: sec.active ? '#FFFBEB' : '#FFFFFF',
              borderColor: sec.active ? TAHIYYAT_COLORS.goldBright : sec.visible ? '#CBD5E1' : '#E2E8F0',
              opacity: sec.visible ? 1 : 0,
              transform: `translateY(${sec.visible ? 0 : 10}px)`,
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-300 text-[18px] font-extrabold text-teal-900">
                {sec.num}
              </span>
              <span className="text-[20px] font-black text-amber-900">{sec.title}</span>
            </div>

            <div
              dir="rtl"
              lang="ar"
              style={{ fontFamily: ARABIC_FONT_STACK, unicodeBidi: 'plaintext' }}
              className="text-[31px] font-bold text-slate-900 text-center leading-[1.85] my-auto px-2"
            >
              {sec.arabic}
            </div>
          </div>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — TAHİYYAT DUASININ TAM OKUNUŞU (interface-simulation) */
export function TahiyyatScene08CompleteArabic(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Ettehiyyâtü lillâhi', fallbackProgress: 0.05 },
    { phrase: 'Esselâmü aleyke', fallbackProgress: 0.28 },
    { phrase: 'Esselâmu aleynâ', fallbackProgress: 0.52 },
    { phrase: 'Eşhedü ellâ ilâhe illallâh', fallbackProgress: 0.75 },
  ]);

  const lines = [
    {
      idx: 1,
      arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۚ',
      active: stage === 1,
      reached: true,
    },
    {
      idx: 2,
      arabic: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۚ',
      active: stage === 2,
      reached: stage >= 2,
    },
    {
      idx: 3,
      arabic: 'السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ ۚ',
      active: stage === 3,
      reached: stage >= 3,
    },
    {
      idx: 4,
      arabic: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
      active: stage >= 4,
      reached: stage >= 4,
    },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tahiyyat Duasının Tam Okunuşu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex items-center justify-center p-6">
          <div dir="rtl" lang="ar" style={{ fontFamily: ARABIC_FONT_STACK }} className="text-[36px] font-bold text-slate-900 text-center leading-loose">
            التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۚ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tahiyyat Duasının Tam Arapça Okunuşu"
      eyebrow="Tam Metin"
      title="Duanın Tamamını Tanıyalım"
      rightTag="Arapça Okunuş"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl bg-white border-2 border-amber-300 shadow-sm overflow-hidden">
        <CinematicCameraLayer
          progress={progress}
          preset="zoom-in"
          zoomFrom={1.0}
          zoomTo={1.03}
          className="relative w-full h-full flex flex-col justify-between p-6 gap-2.5"
        >
          {/* Üst ilerleme çubuğu (SVG) */}
          <div className="flex items-center gap-4 shrink-0">
            <BookOpenCheck className="w-6 h-6 text-teal-800 shrink-0" />
            <svg viewBox="0 0 800 16" className="flex-1 h-[16px]">
              <rect x="0" y="4" width="800" height="8" rx="4" fill="#E2E8F0" />
              <rect
                x="0"
                y="4"
                width={Math.min(800, Math.max(200, stage * 200))}
                height="8"
                rx="4"
                fill="#0F766E"
              />
            </svg>
          </div>

          {/* 4 Satır Tam Arapça Metin (temiz, büyük, harekeli RTL) */}
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
            {lines.map((line) => (
              <div
                key={line.idx}
                className="rounded-2xl border-2 px-6 py-3 flex items-center justify-end"
                style={{
                  backgroundColor: line.active ? '#FFFBEB' : '#FAF8F5',
                  borderColor: line.active ? TAHIYYAT_COLORS.goldBright : '#E2E8F0',
                  opacity: line.reached ? 1 : 0.45,
                }}
              >
                <div
                  dir="rtl"
                  lang="ar"
                  style={{ fontFamily: ARABIC_FONT_STACK, unicodeBidi: 'plaintext' }}
                  className="text-[36px] font-bold text-slate-900 leading-[1.8] text-right w-full"
                >
                  {line.arabic}
                </div>
              </div>
            ))}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — DUANIN TÜRKÇE ANLAMI: İLK BÖLÜM (data-visualization) */
export function TahiyyatScene09FirstMeaning(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'bütün selamların', fallbackProgress: 0.16 },
    { phrase: 'rahmetin', fallbackProgress: 0.36 },
    { phrase: 'güzelliklerin', fallbackProgress: 0.56 },
    { phrase: 'Allah\'a ait', fallbackProgress: 0.78 },
  ]);

  const s1 = hasReachedCue(props, 'bütün selamların', 0.15);
  const s2 = hasReachedCue(props, 'rahmetin', 0.35);
  const s3 = hasReachedCue(props, 'güzelliklerin', 0.55);
  const unify = hasReachedCue(props, 'Allah\'a ait', 0.76);
  const zoomT = easeOutCubic(cueProgress(props, 'Allah\'a ait', 0.76, 0.96, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.16);

  const pillars = [
    { label: 'Selam', desc: 'Saygı ve esenlik', show: s1, color: '#0F766E' },
    { label: 'Rahmet', desc: 'İbadet ve dua', show: s2, color: '#B45309' },
    { label: 'Güzellikler ve İyilikler', desc: 'Her güzel söz ve iş', show: s3, color: '#059669' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bütün Güzellikler Allah İçindir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6 text-center">
          <div className="text-[32px] font-black text-slate-900">
            “Selam, rahmet ve bütün güzellikler, iyilikler Allah içindir.”
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Duanın İlk Bölümünün Anlamı"
      eyebrow="1. Bölümün Anlamı"
      title="Bütün Güzellikler Allah İçindir"
      rightTag="Övgü ve Bağlılık"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={zoomT} preset="zoom-in" zoomFrom={1.0} zoomTo={1.03} className="relative flex-1 min-h-0 flex flex-col justify-between gap-4">
          {/* Üst Meal Kartı */}
          <div className="rounded-2xl bg-white border-2 border-teal-600 px-7 py-5 shadow-sm text-center shrink-0">
            <div className="text-[28px] font-black text-slate-900 leading-snug">
              “Selam, rahmet ve bütün güzellikler, iyilikler Allah içindir.”
            </div>
          </div>

          {/* Bağlantı oku SVG */}
          <svg viewBox="0 0 1168 48" className="w-full h-[42px] shrink-0">
            <AnimatedFlowLine x1={195} y1={40} x2={584} y2={8} progress={s1 ? 1 : 0} color="#0F766E" />
            <AnimatedFlowLine x1={584} y1={42} x2={584} y2={8} progress={s2 ? 1 : 0} color="#B45309" />
            <AnimatedFlowLine x1={973} y1={40} x2={584} y2={8} progress={s3 ? 1 : 0} color="#059669" />
          </svg>

          {/* 3 Anlam Öğesi */}
          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
            {pillars.map((p) => (
              <div
                key={p.label}
                className="rounded-2xl bg-white border-2 p-5 flex flex-col items-center justify-center text-center shadow-sm min-h-0"
                style={{
                  borderColor: unify ? TAHIYYAT_COLORS.teal : p.show ? p.color : '#E2E8F0',
                  opacity: p.show ? 1 : 0,
                  transform: `translateY(${p.show ? 0 : 12}px)`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-[22px] mb-3"
                  style={{ backgroundColor: p.color }}
                >
                  ✓
                </div>
                <div className="text-[24px] font-black text-slate-900">{p.label}</div>
                <div className="text-[19px] font-semibold text-slate-700 mt-1.5">{p.desc}</div>
              </div>
            ))}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — PEYGAMBERE SELAM VE RAHMET (before-after) */
export function TahiyyatScene10ProphetSalutation(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Hz. Peygamber\'e selam', fallbackProgress: 0.16 },
    { phrase: 'Allah\'ın rahmeti', fallbackProgress: 0.38 },
    { phrase: 'bereketi', fallbackProgress: 0.58 },
    { phrase: 'sevgi ve saygı', fallbackProgress: 0.8 },
  ]);

  const c1 = true;
  const c2 = hasReachedCue(props, 'Allah\'ın rahmeti', 0.36);
  const c3 = hasReachedCue(props, 'bereketi', 0.56);
  const loveShow = hasReachedCue(props, 'sevgi ve saygı', 0.78);

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  const cards = [
    { title: 'Selam', desc: 'Esenlik ve barış dileği', show: c1, color: '#0F766E' },
    { title: 'Rahmet', desc: 'Allah’ın merhameti ve şefkati', show: c2, color: '#B45309' },
    { title: 'Bereket', desc: 'İyilik ve hayrın artması', show: c3, color: '#059669' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Peygamberimize Selam" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-300 flex items-center justify-center p-6 text-center">
          <div className="text-[32px] font-black text-slate-900">
            “Ey Peygamber! Allah’ın rahmeti, bereketi ve selamı senin üzerine olsun.”
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Peygamberimize Selam ve Rahmet"
      eyebrow="2. Bölümün Anlamı"
      title="Peygamberimize Selam"
      rightTag="Sevgi ve Saygı"
      caption={loveShow ? 'Bu ifadeyle Peygamberimize duyduğumuz sevgi ve saygıyı dile getiririz' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={progress} preset="pan-left" panXFrom={-10} panXTo={10} className="relative flex-1 min-h-0 flex flex-col justify-between gap-4">
          {/* Meal Kartı */}
          <div className="rounded-2xl bg-white border-2 border-amber-500 px-7 py-4 shadow-sm text-center shrink-0">
            <div className="text-[26px] font-black text-slate-900 leading-snug">
              “Ey Peygamber! Allah’ın rahmeti, bereketi ve selamı senin üzerine olsun.”
            </div>
          </div>

          {/* 3 Anlam Vurgusu */}
          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
            {cards.map((card, i) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border-2 p-5 flex flex-col items-center justify-center text-center shadow-sm min-h-0"
                style={{
                  borderColor: card.show ? card.color : '#CBD5E1',
                  opacity: i === 0 ? 1 : card.show ? 1 : 0.3,
                  transform: `translateY(${i === 0 || card.show ? 0 : 8}px)`,
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-3"
                  style={{ backgroundColor: card.color }}
                >
                  <Heart className="w-7 h-7" />
                </div>
                <div className="text-[26px] font-black text-slate-900">{card.title}</div>
                <div className="text-[19px] font-semibold text-slate-700 mt-1.5">{card.desc}</div>
              </div>
            ))}
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}
