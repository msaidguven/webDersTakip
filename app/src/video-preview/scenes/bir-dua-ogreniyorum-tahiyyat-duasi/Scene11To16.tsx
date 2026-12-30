'use client';

import React from 'react';
import { Award, CheckCircle2, HeartHandshake, Users } from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  ParallaxDepthLayer,
  VideoStageFrame,
} from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ARABIC_FONT_STACK, TAHIYYAT_COLORS, ThinkTimerPill, r2, useSceneSfx } from './shared';

/** SAHNE 11 — SALİH KULLARA SELAMIN ANLAMI (spatial-transformation) */
export function TahiyyatScene11GoodServantsMeaning(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'bize', fallbackProgress: 0.16 },
    { phrase: 'Allah\'ın iyi kullarının', fallbackProgress: 0.36 },
    { phrase: 'bütün iyi kullar', fallbackProgress: 0.6 },
    { phrase: 'kardeşliği, sevgiyi', fallbackProgress: 0.8 },
  ]);

  const othersShow = hasReachedCue(props, 'Allah\'ın iyi kullarının', 0.34);
  const expandT = easeOutCubic(cueProgress(props, 'bütün iyi kullar', 0.56, 0.85, 0.9));
  const badgesShow = hasReachedCue(props, 'kardeşliği, sevgiyi', 0.78);

  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.16);

  const ringPositions = [
    { x: 260, y: 120 },
    { x: 908, y: 120 },
    { x: 180, y: 270 },
    { x: 988, y: 270 },
    { x: 340, y: 375 },
    { x: 828, y: 375 },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Duamızda Başkaları da Var" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Selam • Kardeşlik • Sevgi</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Salih Kullara Selamın Anlamı"
      eyebrow="3. Bölümün Anlamı"
      title="Duamızda Başkaları da Var"
      rightTag="Birlik ve Kardeşlik"
      caption={badgesShow ? 'Dua bize kardeşliği, sevgiyi ve başkaları için iyilik dilemeyi hatırlatır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl bg-white border border-teal-300 overflow-hidden shadow-sm">
        <CinematicCameraLayer
          progress={expandT}
          preset="zoom-out"
          zoomFrom={1.08}
          zoomTo={1.0}
          className="relative w-full h-full"
        >
          {/* SVG bağlantı çizgileri */}
          <ParallaxDepthLayer progress={progress} depth={-0.3} className="absolute inset-0">
            <svg viewBox="0 0 1168 448" className="w-full h-full pointer-events-none">
              {ringPositions.map((pos, idx) => (
                <AnimatedFlowLine
                  key={idx}
                  x1={584}
                  y1={224}
                  x2={pos.x}
                  y2={pos.y}
                  progress={othersShow ? expandT : 0}
                  color={TAHIYYAT_COLORS.teal}
                  trackColor="#E2E8F0"
                />
              ))}
            </svg>
          </ParallaxDepthLayer>

          {/* Merkezdeki İlk Öğrenci Figürü (t=0'da net) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 rounded-3xl bg-teal-50 border-3 border-teal-700 px-8 py-5 shadow-md text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-teal-700 text-white flex items-center justify-center mb-2">
              <Users className="w-7 h-7" />
            </div>
            <div className="text-[24px] font-black text-slate-900">Önce Bize</div>
            <div className="text-[18px] font-semibold text-teal-900">“Selam bize...”</div>
          </div>

          {/* Çevredeki diğer iyi kulları temsil eden soyut siluetler */}
          {ringPositions.map((pos, idx) => (
            <div
              key={idx}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 rounded-2xl bg-white border-2 border-amber-400 px-4 py-2.5 shadow-sm flex items-center gap-2.5"
              style={{
                left: pos.x,
                top: pos.y,
                opacity: othersShow ? 1 : 0,
                transform: `translate(-50%, -50%) scale(${r2(othersShow ? 1 : 0.85)})`,
              }}
            >
              <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <span className="text-[18px] font-bold text-slate-900 whitespace-nowrap">Salih Kul</span>
            </div>
          ))}

          {/* Alt köşe rozetleri */}
          {badgesShow && (
            <div className="absolute bottom-4 left-6 right-6 z-20 flex items-center justify-center gap-4">
              {['Selam', 'Kardeşlik', 'Sevgi'].map((tag) => (
                <span
                  key={tag}
                  className="px-5 py-1.5 rounded-full bg-emerald-50 border-2 border-emerald-500 text-[19px] font-black text-emerald-950 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — KELİMEİŞEHADET (macro-focus) */
export function TahiyyatScene12Testimony(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kelimeişehadet', fallbackProgress: 0.1 },
    { phrase: 'Allah\'tan başka ilah olmadığına', fallbackProgress: 0.35 },
    { phrase: 'kulu ve elçisi', fallbackProgress: 0.62 },
    { phrase: 'inancımızı', fallbackProgress: 0.84 },
  ]);

  const part1 = hasReachedCue(props, 'Allah\'tan başka ilah olmadığına', 0.33);
  const part2 = hasReachedCue(props, 'kulu ve elçisi', 0.6);
  const unified = hasReachedCue(props, 'inancımızı', 0.82);
  const zoomT = easeInOutCubic(cueProgress(props, 'Allah\'tan başka ilah olmadığına', 0.33, 0.82, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'victory', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kelimeişehadet" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex flex-col items-center justify-center p-6 text-center">
          <div className="text-[28px] font-black text-teal-800">Kelimeişehadet</div>
          <div dir="rtl" lang="ar" style={{ fontFamily: ARABIC_FONT_STACK }} className="text-[38px] font-bold text-slate-900 mt-3 leading-relaxed">
            أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kelimeişehadet: İnanç Beyanı"
      eyebrow="4. Bölüm • Kelimeişehadet"
      title="Duanın Sonunda Bir İnanç Beyanı"
      rightTag="Tevhit ve Risalet"
      caption={unified ? 'Tahiyyat duası, inancımızı ifade eden kelimeişehadet ile tamamlanır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={zoomT} preset="zoom-in" zoomFrom={1.0} zoomTo={1.03} className="relative flex-1 min-h-0 flex flex-col justify-between gap-4">
          {/* Merkez Arapça Kelimeişehadet */}
          <div className="rounded-2xl bg-white border-2 border-amber-400 px-6 py-5 shadow-sm text-center shrink-0">
            <div className="text-[18px] font-extrabold uppercase tracking-wider text-amber-900 mb-1">
              Kelimeişehadet
            </div>
            <div
              dir="rtl"
              lang="ar"
              style={{ fontFamily: ARABIC_FONT_STACK, unicodeBidi: 'plaintext' }}
              className="text-[38px] font-bold text-slate-900 leading-[1.8]"
            >
              أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ
            </div>
          </div>

          {/* İki Anlam Aşaması */}
          <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
            <div
              className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-center shadow-sm min-h-0"
              style={{
                borderColor: part1 ? TAHIYYAT_COLORS.teal : '#CBD5E1',
                backgroundColor: part1 ? '#F0FDFA' : '#FFFFFF',
                opacity: part1 ? 1 : 0.45,
              }}
            >
              <div className="text-[20px] font-extrabold text-teal-800">1. Şahitlik</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">Allah’ın Birliği</div>
              <p className="text-[19px] font-semibold text-slate-700 mt-2">
                Allah’tan başka ilah olmadığına şahitlik ederiz.
              </p>
            </div>

            <div
              className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-center shadow-sm min-h-0"
              style={{
                borderColor: part2 ? TAHIYYAT_COLORS.goldBright : '#CBD5E1',
                backgroundColor: part2 ? '#FFFBEB' : '#FFFFFF',
                opacity: part2 ? 1 : 0.3,
              }}
            >
              <div className="text-[20px] font-extrabold text-amber-800">2. Şahitlik</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">Hz. Muhammed’in Elçiliği</div>
              <p className="text-[19px] font-semibold text-slate-700 mt-2">
                Hz. Muhammed’in Allah’ın kulu ve elçisi olduğunu kabul ederiz.
              </p>
            </div>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — DUANIN BAŞLANGICI VE SONUNUN KARŞILAŞTIRILMASI (before-after) */
export function TahiyyatScene13Comparison(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'başlangıcı ile sonunu', fallbackProgress: 0.1 },
    { phrase: 'İlk bölümde', fallbackProgress: 0.3 },
    { phrase: 'Son bölümde', fallbackProgress: 0.56 },
    { phrase: 'tamamlanır', fallbackProgress: 0.82 },
  ]);

  const arrowT = easeOutCubic(cueProgress(props, 'Son bölümde', 0.52, 0.72, 0.9));
  const rightActive = hasReachedCue(props, 'Son bölümde', 0.55);
  const bothActive = hasReachedCue(props, 'tamamlanır', 0.8);

  useSceneSfx(stage >= 3, props.isPlaying, 'tick', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Övgüden Şahitliğe" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[34px] font-black text-slate-900">Başlangıç: Övgü → Son: Şehadet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Duanın Başlangıcı ve Sonunun Karşılaştırılması"
      eyebrow="Anlam Karşılaştırması"
      title="Övgüden Şahitliğe"
      rightTag="Başlangıç → Son"
      caption={bothActive ? 'Tahiyyat duası Allah’a övgüyle başlayıp inanç beyanıyla tamamlanır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex items-center min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={progress} preset="pan-right" panXFrom={8} panXTo={-8} className="relative w-full h-full grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-center">
          {/* Sol: Başlangıç */}
          <div className="col-span-5 h-full rounded-2xl bg-white border-2 border-teal-600 p-7 flex flex-col justify-center shadow-sm">
            <span className="inline-block self-start px-4 py-1.5 rounded-full bg-teal-50 border border-teal-300 text-[18px] font-extrabold text-teal-900">
              Başlangıç: Övgü
            </span>
            <h3 className="text-[28px] font-black text-slate-900 mt-4">
              Allah’a Övgü ve İbadet
            </h3>
            <p className="text-[21px] font-semibold text-slate-700 mt-3 leading-relaxed">
              Bütün güzelliklerin, selamların ve ibadetlerin yalnızca Allah’a ait olduğu ifade edilir.
            </p>
          </div>

          {/* Orta Dönüşüm Oku */}
          <div className="col-span-2 flex flex-col items-center justify-center">
            <svg viewBox="0 0 140 56" className="w-full h-[52px]">
              <AnimatedFlowLine
                x1={14}
                y1={28}
                x2={122}
                y2={28}
                progress={arrowT}
                color={TAHIYYAT_COLORS.goldBright}
                trackColor="#CBD5E1"
                keepDotAtEnd
              />
            </svg>
            <span className="text-[18px] font-extrabold text-amber-900 mt-1">Akış</span>
          </div>

          {/* Sağ: Son (before-after kuralına göre sıra gelene kadar opacity-30 önizleme) */}
          <div
            className="col-span-5 h-full rounded-2xl bg-white border-2 p-7 flex flex-col justify-center shadow-sm"
            style={{
              borderColor: rightActive ? TAHIYYAT_COLORS.goldBright : '#CBD5E1',
              backgroundColor: rightActive ? '#FFFBEB' : '#FFFFFF',
              opacity: rightActive ? 1 : 0.3,
            }}
          >
            <span className="inline-block self-start px-4 py-1.5 rounded-full bg-amber-100 border border-amber-400 text-[18px] font-extrabold text-amber-950">
              Son: Şehadet
            </span>
            <h3 className="text-[28px] font-black text-slate-900 mt-4">
              Allah’ın Birliği ve Elçilik
            </h3>
            <p className="text-[21px] font-semibold text-slate-700 mt-3 leading-relaxed">
              Allah’tan başka ilah olmadığına ve Hz. Muhammed’in O’nun kulu ve elçisi olduğuna şahitlik edilir.
            </p>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — KONU ÖZETİ (process-flow) */
export function TahiyyatScene14Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'selam, ikram, ihsan', fallbackProgress: 0.16 },
    { phrase: 'oturuş bölümlerinde', fallbackProgress: 0.34 },
    { phrase: 'Peygamberimize selam', fallbackProgress: 0.5 },
    { phrase: 'Salih kullara', fallbackProgress: 0.68 },
    { phrase: 'Allah\'ın birliğine', fallbackProgress: 0.84 },
  ]);

  const c1 = true;
  const c2 = hasReachedCue(props, 'oturuş bölümlerinde', 0.32);
  const c3 = hasReachedCue(props, 'Peygamberimize selam', 0.48);
  const c4 = hasReachedCue(props, 'Salih kullara', 0.66);
  const c5 = hasReachedCue(props, 'Allah\'ın birliğine', 0.82);
  const zoomOutT = easeOutCubic(cueProgress(props, 'Allah\'ın birliğine', 0.82, 0.98, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.15);

  const items = [
    { title: 'Tahiyyat', desc: 'Selam, ikram, ihsan, hürmet ve ibadet anlamlarına gelir.', show: c1, color: '#0F766E' },
    { title: 'Oturuşta okunur', desc: 'Namazın oturuş (ka’de) bölümlerinde okunur.', show: c2, color: '#0369A1' },
    { title: 'Selam ve rahmet', desc: 'Allah’a övgü ve Peygamberimize rahmet dilekleri içerir.', show: c3, color: '#B45309' },
    { title: 'Salih kullara selam', desc: 'Bütün iyi kullar için esenlik dilenir.', show: c4, color: '#059669' },
    { title: 'Kelimeişehadet', desc: 'Allah’ın birliğine ve Hz. Muhammed’in elçiliğine şahitlik edilir.', show: c5, color: '#7C3AED' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Öğrendiklerimizi Hatırlayalım" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[32px] font-black text-slate-900">Tahiyyat • Oturuş • Selam • Kelimeişehadet</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konu Özeti"
      eyebrow="Konu Özeti"
      title="Öğrendiklerimizi Hatırlayalım"
      rightTag="5 Temel Bilgi"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
        <CinematicCameraLayer progress={zoomOutT} preset="zoom-out" zoomFrom={1.04} zoomTo={1.0} className="relative w-full h-full flex flex-col justify-center gap-3">
          {items.map((it, idx) => (
            <div
              key={it.title}
              className="rounded-2xl bg-white border-2 px-6 py-3.5 flex items-center justify-between gap-4 shadow-sm"
              style={{
                borderColor: it.show ? it.color : '#E2E8F0',
                opacity: it.show ? 1 : 0,
                transform: `translateX(${it.show ? 0 : -14}px)`,
              }}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="w-9 h-9 rounded-full text-white font-black text-[18px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: it.color }}
                >
                  {idx + 1}
                </span>
                <span className="text-[22px] font-black text-slate-900 w-[230px] shrink-0">
                  {it.title}
                </span>
                <span className="text-[20px] font-semibold text-slate-700 truncate">{it.desc}</span>
              </div>
              {it.show && <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: it.color }} />}
            </div>
          ))}
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — DÜŞÜN VE YORUMLA (knowledge-challenge) */
export function TahiyyatScene15Reflection(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'hayatımızla ilişkilendirelim', fallbackProgress: 0.08 },
    { phrase: 'duyduğumuz sevgiyi', fallbackProgress: 0.28 },
    { phrase: 'başkalarını da düşünmemizi', fallbackProgress: 0.48 },
    { phrase: 'nasıl güçlendirebilir?', fallbackProgress: 0.64 },
    { phrase: 'Kendi cevabını düşündükten sonra', fallbackProgress: 0.84 },
  ]);

  const noteShareT = easeOutCubic(cueProgress(props, 'duyduğumuz sevgiyi', 0.26, 0.5, 0.9));
  const secondStudentShow = hasReachedCue(props, 'başkalarını da düşünmemizi', 0.46);
  const questionShow = hasReachedCue(props, 'nasıl güçlendirebilir?', 0.62);
  const wrapShow = hasReachedCue(props, 'Kendi cevabını düşündükten sonra', 0.82);
  const remSec = cueRemainingSec(props, 'Kendi cevabını düşündükten sonra', 0.82);

  useSceneSfx(stage === 4, props.isPlaying, 'tick', 0.14);
  useSceneSfx(stage >= 5, props.isPlaying, 'victory', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bu Dua Hayatımıza Ne Katar?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6 text-center">
          <div className="text-[32px] font-black text-slate-900">
            Sevgi • Kardeşlik • Birliktelik
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Düşün ve Yorumla"
      eyebrow="Günlük Hayatla Bağlantı"
      title="Bu Dua Hayatımıza Ne Katar?"
      rightTag="Sevgi • Kardeşlik"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        {/* Üst görsel: Okul ortamında ders notu paylaşan iki temsilî öğrenci SVG */}
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          <div className="col-span-7 rounded-2xl bg-white border-2 border-teal-300 p-5 flex flex-col items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 560 250" className="w-full h-full">
              {/* Okul sırası */}
              <rect x="60" y="185" width="440" height="18" rx="8" fill="#E6DEC8" stroke="#B45309" strokeWidth="2.5" />
              {/* 1. Öğrenci (sol, yüzsüz sade figür) */}
              <circle cx="150" cy="82" r="22" fill="#0F766E" />
              <rect x="124" y="108" width="52" height="76" rx="16" fill="#0F766E" />
              {/* 2. Öğrenci (sağ, odaklanınca belirgin) */}
              <g opacity={secondStudentShow ? 1 : 0.45}>
                <circle cx="410" cy="82" r="22" fill="#D97706" />
                <rect x="384" y="108" width="52" height="76" rx="16" fill="#D97706" />
              </g>
              {/* Paylaşılan ders notu hareketi */}
              <g transform={`translate(${r2(lerp(188, 305, noteShareT))}, 136)`}>
                <rect x="0" y="0" width="64" height="44" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
                <text x="32" y="27" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
                  Not
                </text>
              </g>
              <AnimatedFlowLine x1={210} y1={110} x2={350} y2={110} progress={noteShareT} color="#059669" />
            </svg>
          </div>

          {/* Sağ: Kavramlar ve Soru */}
          <div className="col-span-5 flex flex-col justify-center gap-3.5 min-h-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              {['Sevgi', 'Kardeşlik', 'Birliktelik'].map((label) => (
                <span
                  key={label}
                  className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-400 text-[18px] font-extrabold text-amber-950"
                >
                  {label}
                </span>
              ))}
            </div>

            <div
              className="rounded-2xl bg-white border-2 p-5 shadow-sm"
              style={{
                borderColor: questionShow ? TAHIYYAT_COLORS.teal : '#CBD5E1',
                opacity: questionShow ? 1 : 0.3,
              }}
            >
              <div className="text-[18px] font-extrabold text-teal-800 uppercase tracking-wider">
                Düşünme Sorusu
              </div>
              <p className="text-[22px] font-black text-slate-900 mt-2 leading-snug">
                Bu dua, insanlar arasında sevgi ve kardeşlik duygularını nasıl güçlendirebilir?
              </p>
            </div>
          </div>
        </div>

        {/* Alt: 5 saniyelik düşünme sayacı */}
        <div className="h-[54px] shrink-0 flex items-center justify-center">
          {questionShow && !wrapShow ? (
            <ThinkTimerPill
              label="Düşün (5 sn)"
              secondsLeft={Math.min(5, Math.max(1, Math.ceil(remSec)))}
              progress={1 - Math.min(1, remSec / 5)}
            />
          ) : wrapShow ? (
            <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow-sm">
              Her selam, çevremizdekiler için bir iyilik ve esenlik dileğidir.
            </div>
          ) : (
            <div className="text-[18px] font-bold text-slate-700">
              Okul arkadaşlarımızla yardımlaşmak da kardeşliği güçlendirir.
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — KAPANIŞ VE ÖĞRENME KONTROLÜ (knowledge-challenge) */
export function TahiyyatScene16FinalCheck(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kendimizi deneyelim', fallbackProgress: 0.05 },
    { phrase: 'hangisi doğrudur', fallbackProgress: 0.16 },
    { phrase: 'birkaç saniyen var', fallbackProgress: 0.32 },
    { phrase: 'Doğru cevap C', fallbackProgress: 0.56 },
    { phrase: 'oturuş bölümlerinde okunur', fallbackProgress: 0.72 },
    { phrase: 'kelimeişehadet bulunur', fallbackProgress: 0.88 },
  ]);

  const optionsShow = hasReachedCue(props, 'hangisi doğrudur', 0.14);
  const timerActive = hasReachedCue(props, 'birkaç saniyen var', 0.3);
  const answerShow = hasReachedCue(props, 'Doğru cevap C', 0.55);
  const expShow = hasReachedCue(props, 'oturuş bölümlerinde okunur', 0.7);
  const remSec = cueRemainingSec(props, 'Doğru cevap C', 0.55);

  useSceneSfx(stage === 3, props.isPlaying, 'tick', 0.14);
  useSceneSfx(stage >= 4, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Namazın başında ayakta okunur.', correct: false },
    { key: 'B', text: 'Yalnızca kişinin kendisi için dua edilir.', correct: false },
    { key: 'C', text: 'Namazın oturuşlarında okunur ve sonunda kelimeişehadet bulunur.', correct: true },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kendini Dene!" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6 text-center">
          <div className="text-[32px] font-black text-slate-900">Kendini Dene! • Tahiyyat Duası</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kapanış ve Öğrenme Kontrolü"
      eyebrow="Öğrenme Kontrolü"
      title="Kendini Dene!"
      rightTag="DKAB.5.2.4"
      caption={expShow ? 'Tahiyyat duası oturuş bölümlerinde okunur ve kelimeişehadet ile tamamlanır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-3.5 min-h-0 overflow-hidden">
        {/* Soru */}
        <div className="rounded-2xl bg-white border-2 border-teal-600 px-6 py-4 shadow-sm shrink-0">
          <div className="text-[24px] font-black text-slate-900">
            Tahiyyat duasıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?
          </div>
        </div>

        {/* Seçenekler */}
        <div className="flex flex-col justify-center gap-3 flex-1 min-h-0">
          {options.map((opt) => {
            const isCorrect = answerShow && opt.correct;
            const isDim = answerShow && !opt.correct;
            return (
              <div
                key={opt.key}
                className="rounded-2xl border-2 px-6 py-3.5 flex items-center justify-between gap-4 shadow-sm"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : '#FFFFFF',
                  borderColor: isCorrect ? TAHIYYAT_COLORS.success : '#CBD5E1',
                  opacity: !optionsShow ? 0.35 : isDim ? 0.45 : 1,
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-10 h-10 rounded-full font-black text-[20px] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: isCorrect ? TAHIYYAT_COLORS.success : '#E2E8F0',
                      color: isCorrect ? '#FFFFFF' : '#0F172A',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[21px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />}
              </div>
            );
          })}
        </div>

        {/* Alt Sayaç / Doğru Cevap Bandı */}
        <div className="h-[52px] shrink-0 flex items-center justify-center">
          {timerActive && !answerShow ? (
            <ThinkTimerPill
              label="Düşün (5 sn)"
              secondsLeft={Math.min(5, Math.max(1, Math.ceil(remSec)))}
              progress={1 - Math.min(1, remSec / 5)}
            />
          ) : answerShow ? (
            <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow-sm flex items-center gap-2">
              <Award className="w-5 h-5 shrink-0" />
              <span>Doğru cevap: C — Oturuşlarda okunur ve sonunda kelimeişehadet bulunur.</span>
            </div>
          ) : (
            <div className="text-[18px] font-bold text-slate-700">Seçenekleri dikkatlice oku.</div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
