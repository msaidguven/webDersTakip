'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Lock, LockOpen, Scale, Sparkles } from 'lucide-react';
import { CinematicCameraLayer, VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AtomSphere,
  CueReveal,
  H2Molecule,
  H2OMolecule,
  O2Molecule,
  r2,
  revealStyle,
  ThinkTimerPill,
} from './shared';

/**
 * SAHNE 11 — KÜTLE NEDEN KORUNUR? (spatial-transformation)
 * Closed flask on a precision digital scale; inside, molecules convert to water while mass stays fixed at 36 g.
 */
export function Scene11MassConservation(props: PreviewSceneProps) {
  const reactT = easeInOutCubic(cueProgress(props, 'oluşan ürünlerin toplam kütlesine', 0.36, 0.62, 1.4));
  const showLaw = hasReachedCue(props, 'kütlenin korunumu kanunu', 0.58);
  const showProducts = reactT > 0.45;
  const bob = Number((Math.sin(props.sceneTime * 2.2) * 4).toFixed(2));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kapalı deney kabında tepkime boyunca hassas terazide toplam kütlenin sabit kalması"
      eyebrow="Kütlenin Korunumu"
      title="Kütlenin Korunumu Kanunu"
      rightTag="Kapalı Sistem"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[98px] grid grid-cols-[1.15fr_0.85fr] grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Precision scale + closed flask */}
        <div className="h-full min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-4 flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Flask body */}
            <rect x="170" y="66" width="260" height="214" rx="44" fill="#F0F9FF" stroke="#0284C7" strokeWidth="4" />
            {/* Neck + tight stopper */}
            <rect x="255" y="34" width="90" height="36" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
            <rect x="242" y="18" width="116" height="22" rx="10" fill="#0F766E" />
            <text x="300" y="34" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">
              KAPALI
            </text>

            {/* Molecules inside flask */}
            {!showProducts ? (
              <g>
                <H2Molecule cx={238} cy={145 + bob} scale={0.92} showSymbol />
                <H2Molecule cx={238} cy={222 - bob} scale={0.92} showSymbol />
                <O2Molecule cx={356} cy={184 + bob} scale={0.95} showSymbol />
              </g>
            ) : (
              <g>
                <H2OMolecule cx={245} cy={182 + bob} scale={1.08} showSymbol bondColor="#059669" />
                <H2OMolecule cx={355} cy={182 - bob} scale={1.08} showSymbol bondColor="#059669" />
              </g>
            )}

            {/* Scale pan */}
            <rect x="130" y="282" width="340" height="16" rx="8" fill="#64748B" />
            <rect x="276" y="298" width="48" height="24" fill="#94A3B8" />
            {/* Digital scale base */}
            <rect x="108" y="320" width="384" height="92" rx="22" fill="#E2E8F0" stroke="#64748B" strokeWidth="3.5" />
            <rect x="190" y="340" width="220" height="52" rx="12" fill="#0F172A" />
            <text x="300" y="376" textAnchor="middle" fontSize="32" fontWeight="900" fill="#34D399" fontFamily="monospace">
              36,0 g
            </text>
          </svg>
        </div>

        {/* Right explanation stack */}
        <div className="flex flex-col justify-center gap-4">
          <div className="p-5 rounded-2xl bg-sky-50 border-2 border-sky-300 shadow-sm">
            <div className="text-[21px] font-black text-sky-900">Tepkime Öncesi (Girenler)</div>
            <div className="mt-1 text-[20px] font-bold text-slate-800">
              4 g Hidrojen + 32 g Oksijen = 36 g
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm">
            <div className="text-[21px] font-black text-emerald-900">Tepkime Sonrası (Ürün)</div>
            <div className="mt-1 text-[20px] font-bold text-slate-800">
              {showProducts ? '36 g Su (2H₂O)' : 'Tepkime sürüyor...'}
            </div>
          </div>

          <CueReveal visible={showLaw}>
            <div className="p-5 rounded-2xl bg-teal-600 text-white shadow-md">
              <div className="flex items-center gap-2.5 text-[22px] font-black">
                <Scale className="w-6 h-6" />
                <span>Kütlenin Korunumu Kanunu</span>
              </div>
              <p className="mt-1.5 text-[19px] font-semibold text-teal-50">
                Kapalı sistemde toplam kütle değişmez.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 12 — 32 + 32 = 64 (data-visualization)
 */
export function Scene12SulfurExample(props: PreviewSceneProps) {
  const showO2 = hasReachedCue(props, 'otuz iki gram oksijen', 0.25);
  const mergeT = easeOutCubic(cueProgress(props, 'altmış dört gram eder', 0.56, 0.78, 1.0));
  const showSO2 = hasReachedCue(props, 'kükürt dioksit oluşur', 0.78);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="32 gram kükürt ile 32 gram oksijenin 64 gram kükürt dioksit oluşturması"
      eyebrow="Sayısal Uygulama"
      title="Kütlenin Korunumu Örneği"
      rightTag="32 g + 32 g = 64 g"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={mergeT}
        preset="zoom-in"
        zoomFrom={1}
        zoomTo={1.04}
        className="absolute left-[48px] right-[48px] top-[140px] bottom-[98px]"
      >
        <div className="w-full h-full flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-0 flex items-center justify-center gap-5">
            {/* 32 g Sulfur block (always opacity 1 at t=0) */}
            <div className="w-[260px] h-[270px] rounded-3xl bg-amber-50 border-3 border-amber-500 shadow-sm p-6 flex flex-col items-center justify-between">
              <div className="text-[22px] font-black text-amber-950">Kükürt</div>
              <svg viewBox="0 0 120 120" className="w-24 h-24">
                <AtomSphere cx={60} cy={60} r={44} element="S" showSymbol />
              </svg>
              <div className="px-5 py-1.5 rounded-full bg-amber-500 text-white font-black text-[26px]">
                32 g
              </div>
            </div>

            <div className="text-[44px] font-black text-slate-500">+</div>

            {/* 32 g Oxygen block */}
            <div
              className="w-[260px] h-[270px] rounded-3xl bg-red-50 border-3 border-red-400 shadow-sm p-6 flex flex-col items-center justify-between"
              style={{ opacity: showO2 ? 1 : 0.25 }}
            >
              <div className="text-[22px] font-black text-red-950">Oksijen</div>
              <svg viewBox="0 0 140 120" className="w-28 h-24">
                <O2Molecule cx={70} cy={60} scale={0.95} showSymbol />
              </svg>
              <div className="px-5 py-1.5 rounded-full bg-red-500 text-white font-black text-[26px]">
                32 g
              </div>
            </div>

            <ArrowRight className="w-12 h-12 text-teal-600 shrink-0" />

            {/* 64 g SO2 block */}
            <div
              className="w-[300px] h-[290px] rounded-3xl bg-emerald-50 border-3 border-emerald-500 shadow-md p-6 flex flex-col items-center justify-between"
              style={{
                opacity: mergeT > 0.1 ? r2(lerp(0.2, 1, mergeT)) : 0.25,
                transform: `scale(${r2(lerp(0.94, 1, mergeT))})`,
              }}
            >
              <div className="text-[22px] font-black text-emerald-950">
                {showSO2 ? 'Kükürt Dioksit' : 'Ürün'}
              </div>
              <div className="text-[54px] font-black text-emerald-700 leading-none">
                {mergeT > 0.15 ? '64 g' : '? g'}
              </div>
              <div className="px-4 py-1.5 rounded-full bg-emerald-600 text-white font-black text-[20px]">
                {showSO2 ? 'SO₂ Bileşiği' : '32 + 32'}
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="px-8 py-3 rounded-2xl bg-white border-2 border-slate-200 shadow-sm text-[26px] font-black text-slate-900">
              32 g + 32 g = <span className="text-emerald-700">{mergeT > 0.15 ? '64 g' : '?'}</span>
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 13 — EKSİK KÜTLEYİ BULALIM (knowledge-challenge)
 * Strict pauseAfterSec = 4s before subtraction and 55 g answer open!
 */
export function Scene13UnknownMass(props: PreviewSceneProps) {
  const showQuestion = hasReachedCue(props, 'kaç gram olmalı', 0.41);
  // Answer segment 6 starts ~20.56s / 27s = 0.761 (well after 4s pause ending at ~15.86s)
  const showSubtraction = hasReachedCue(props, 'Yetmişten on beşi çıkarırsak', 0.76);
  const showAnswer = hasReachedCue(props, 'elli beş buluruz', 0.84);
  const remainingSec = cueRemainingSec(props, 'Çünkü girenlerin toplam kütlesi', 0.59);
  const showTimer = showQuestion && !showSubtraction && remainingSec > 0.05 && remainingSec <= 4.3;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="15 gram A ve bilinmeyen B maddesi 70 gram bileşik oluşturduğunda B maddesinin kütlesini bulma sorusu"
      eyebrow="Sıra Sende"
      title="Bilinmeyen Kütleyi Hesapla"
      rightTag="Soru"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[134px] bottom-[98px] flex flex-col justify-between items-center gap-4">
        {/* Visual balance scale bar */}
        <svg viewBox="0 0 900 76" className="w-full max-w-[900px] h-[72px]" preserveAspectRatio="xMidYMid meet">
          <line x1="120" y1="30" x2="780" y2="30" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" />
          <polygon points="450,30 426,68 474,68" fill="#0F766E" />
          <rect x="130" y="6" width="260" height="40" rx="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <text x="260" y="33" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0C4A6E">
            Girenler: 15 g + {showAnswer ? '55 g' : '? g'}
          </text>
          <rect x="510" y="6" width="260" height="40" rx="20" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
          <text x="640" y="33" textAnchor="middle" fontSize="20" fontWeight="900" fill="#064E3B">
            Ürün: 70 g bileşik
          </text>
        </svg>

        {/* Equation row */}
        <div className="w-full grid grid-cols-[1fr_54px_1fr_54px_1fr] items-center gap-2 pt-3">
          <div className="h-[190px] rounded-3xl bg-white border-2 border-sky-400 shadow-sm flex flex-col items-center justify-center gap-2">
            <span className="text-[20px] font-black text-sky-800">A Maddesi</span>
            <span className="text-[52px] font-black text-slate-900 leading-none">15 g</span>
          </div>

          <div className="text-center text-[44px] font-black text-slate-500">+</div>

          <div
            className="h-[190px] rounded-3xl border-3 shadow-sm flex flex-col items-center justify-center gap-2"
            style={{
              backgroundColor: showAnswer ? '#ECFDF5' : '#FFFBEB',
              borderColor: showAnswer ? '#059669' : '#F59E0B',
            }}
          >
            <span className="text-[20px] font-black text-amber-900">B Maddesi</span>
            <span
              className="text-[52px] font-black leading-none"
              style={{ color: showAnswer ? '#047857' : '#B45309' }}
            >
              {showAnswer ? '55 g' : '? g'}
            </span>
          </div>

          <div className="flex justify-center">
            <ArrowRight className="w-11 h-11 text-teal-600" />
          </div>

          <div className="h-[190px] rounded-3xl bg-white border-2 border-teal-500 shadow-sm flex flex-col items-center justify-center gap-2">
            <span className="text-[20px] font-black text-teal-800">Bileşik (Ürün)</span>
            <span className="text-[52px] font-black text-slate-900 leading-none">70 g</span>
          </div>
        </div>

        {/* Prompt / timer / solution with generous vertical spacing */}
        <div className="min-h-[140px] flex flex-col items-center justify-center gap-4">
          <div className="text-[26px] font-black text-slate-900 text-center">
            B maddesinin kütlesi kaç gramdır?
          </div>

          {showTimer && <ThinkTimerPill remainingSec={remainingSec} label="Düşün" />}

          {showSubtraction && (
            <div className="flex items-center gap-4">
              <div className="px-7 py-3 rounded-2xl bg-white border-2 border-slate-300 shadow-sm text-[28px] font-black text-slate-900">
                70 − 15 = <span className="text-emerald-700">{showAnswer ? '55 g' : '?'}</span>
              </div>
              {showAnswer && (
                <div className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-black text-[24px] flex items-center gap-2 shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>B = 55 g</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 14 — AÇIK VE KAPALI KAP (before-after)
 * Open flask lets gas particles escape (scale reads lower), closed flask traps gas (scale stays constant).
 */
export function Scene14OpenClosed(props: PreviewSceneProps) {
  const escapeT = cueProgress(props, 'gaz çevreye kaçabilir', 0.34, 0.72, 2.2);
  const showDrop = hasReachedCue(props, 'kütle azalmış gibi', 0.48);
  const focusClosed = hasReachedCue(props, 'Kapalı kapta', 0.72);
  const openReading = showDrop ? (escapeT > 0.7 ? '84,0 g' : '92,0 g') : '100,0 g';

  const bounceY1 = Number((Math.sin(props.sceneTime * 2.5) * 20).toFixed(2));
  const bounceY2 = Number((Math.cos(props.sceneTime * 2.1) * 18).toFixed(2));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Gaz çıkışlı tepkimede açık ve kapalı kabın kütle ölçümü karşılaştırması"
      eyebrow="Önemli Ayrıntı"
      title="Gaz Çıkışı ve Kütle Ölçümü"
      rightTag="Açık vs. Kapalı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[98px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* LEFT: OPEN FLASK */}
        <div className="min-h-0 rounded-3xl bg-white border-2 border-amber-400 shadow-sm p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-950 font-black text-[19px]">
              <LockOpen className="w-5 h-5" />
              AÇIK KAP
            </span>
            <span className="text-[19px] font-bold text-amber-800">Gaz dışarı kaçabilir</span>
          </div>

          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 320" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Flask */}
              <rect x="125" y="100" width="210" height="122" rx="30" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
              <rect x="190" y="64" width="80" height="40" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
              <line x1="190" y1="64" x2="270" y2="64" stroke="#FFFBEB" strokeWidth="6" />

              {/* Escaping gas particles */}
              {[0, 1, 2, 3].map((i) => {
                const startX = 210 + i * 16;
                const startY = 135;
                const driftY = lerp(startY, 16 - i * 4, Math.min(1, escapeT * (0.85 + i * 0.1)));
                const driftX = startX + (i % 2 === 0 ? -1 : 1) * lerp(0, 48 + i * 14, escapeT);
                return (
                  <circle
                    key={i}
                    cx={r2(driftX)}
                    cy={r2(driftY)}
                    r="11"
                    fill="#F59E0B"
                    stroke="#92400E"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Scale */}
              <rect x="92" y="224" width="276" height="14" rx="7" fill="#64748B" />
              <rect x="78" y="242" width="304" height="64" rx="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
              <rect x="145" y="255" width="170" height="38" rx="10" fill="#0F172A" />
              <text x="230" y="283" textAnchor="middle" fontSize="24" fontWeight="900" fill={showDrop ? '#FBBF24' : '#34D399'} fontFamily="monospace">
                {openReading}
              </text>
            </svg>
          </div>

          <div className="text-center text-[19px] font-bold text-slate-800 bg-amber-50 rounded-2xl py-2 border border-amber-200">
            Kaçan gaz hesaba katılırsa toplam kütle korunur.
          </div>
        </div>

        {/* RIGHT: CLOSED FLASK */}
        <div
          className="min-h-0 rounded-3xl bg-white border-2 shadow-sm p-5 flex flex-col justify-between overflow-hidden"
          style={{ borderColor: focusClosed ? '#059669' : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-950 font-black text-[19px]">
              <Lock className="w-5 h-5" />
              KAPALI KAP
            </span>
            <span className="text-[19px] font-bold text-emerald-800">Gaz içeride kalır</span>
          </div>

          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 320" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              <rect x="125" y="100" width="210" height="122" rx="30" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
              <rect x="190" y="64" width="80" height="40" fill="#ECFDF5" stroke="#059669" strokeWidth="3.5" />
              <rect x="176" y="48" width="108" height="20" rx="8" fill="#059669" />

              {/* Trapped gas particles */}
              <circle cx={190} cy={r2(160 + bounceY1)} r="11" fill="#10B981" stroke="#065F46" strokeWidth="2" />
              <circle cx={230} cy={r2(140 - bounceY2)} r="11" fill="#10B981" stroke="#065F46" strokeWidth="2" />
              <circle cx={270} cy={r2(170 + bounceY2)} r="11" fill="#10B981" stroke="#065F46" strokeWidth="2" />
              <circle cx={215} cy={r2(185 - bounceY1)} r="11" fill="#10B981" stroke="#065F46" strokeWidth="2" />

              {/* Scale */}
              <rect x="92" y="224" width="276" height="14" rx="7" fill="#64748B" />
              <rect x="78" y="242" width="304" height="64" rx="16" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
              <rect x="145" y="255" width="170" height="38" rx="10" fill="#0F172A" />
              <text x="230" y="283" textAnchor="middle" fontSize="24" fontWeight="900" fill="#34D399" fontFamily="monospace">
                100,0 g
              </text>
            </svg>
          </div>

          <CueReveal visible={focusClosed}>
            <div className="text-center text-[19px] font-bold text-emerald-900 bg-emerald-50 rounded-2xl py-2 border border-emerald-200">
              Sistemin toplam kütlesi sabit kalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 15 — BİLGİLERİ BİRLEŞTİRELİM (knowledge-challenge & final synthesis)
 * Summary pills unlock sequentially, then final question with strict 4s pause before revealing answer.
 */
export function Scene15Summary(props: PreviewSceneProps) {
  const s2 = hasReachedCue(props, 'Eski bağlar kopar', 0.24);
  const s3 = hasReachedCue(props, 'atomların sayısı ve çeşidi korunur', 0.34);
  const s4 = hasReachedCue(props, 'toplam kütle de korunur', 0.42);
  const showQuiz = hasReachedCue(props, 'Şimdi son bir soru', 0.5);
  // Pause ends ~27.03s / 34s = 0.795
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.80);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap', 0.80);
  const showTimer = showQuiz && !showAnswer && remainingSec > 0.05 && remainingSec <= 4.3;

  const pAnswer = cueProgress(props, 'Doğru cevap', 0.80, 0.94, 0.8);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kimyasal tepkimeler konu özeti ve kapanış kontrol sorusu"
      eyebrow="Özet ve Kontrol"
      title="Kimyasal Tepkimeleri Hatırla"
      rightTag="Final"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* 4 sequential summary cards */}
        <div className="grid grid-cols-4 gap-4">
          <SummaryPill title="REAKTİF → ÜRÜN" desc="Yeni madde oluşur" visible={true} color="sky" />
          <SummaryPill title="BAĞLAR DEĞİŞİR" desc="Eski kopar, yeni kurulur" visible={s2} color="amber" />
          <SummaryPill title="ATOMLAR KORUNUR" desc="Sayı ve tür aynı" visible={s3} color="teal" />
          <SummaryPill title="KÜTLE KORUNUR" desc="Toplam kütle sabit" visible={s4} color="emerald" />
        </div>

        {/* Final challenge area */}
        <div className="flex-1 min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-6 flex items-center gap-6 overflow-hidden">
          {/* Left mini mass bar visual */}
          <div className="w-[340px] shrink-0 flex flex-col gap-3">
            <svg viewBox="0 0 320 96" className="w-full h-[88px]" preserveAspectRatio="xMidYMid meet">
              <H2Molecule cx={56} cy={34} scale={0.72} />
              <H2Molecule cx={56} cy={70} scale={0.72} />
              <O2Molecule cx={126} cy={52} scale={0.72} />
              <line x1="168" y1="52" x2="206" y2="52" stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
              <polygon points="200,40 218,52 200,64" fill="#0D9488" />
              <H2OMolecule cx={250} cy={52} scale={0.72} />
              <H2OMolecule cx={292} cy={52} scale={0.72} />
            </svg>
            <div className="text-[19px] font-black text-slate-800 text-center">
              Kapalı Kapta Tepkime
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
              <div>
                <div className="flex justify-between text-[18px] font-bold text-slate-700 mb-1">
                  <span>Girenler</span>
                  <span>{showAnswer ? 'Azalır ↓' : 'Tepkimede'}</span>
                </div>
                <div className="h-5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500"
                    style={{ width: showAnswer ? '35%' : '85%' }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[18px] font-bold text-slate-700 mb-1">
                  <span>Ürünler</span>
                  <span>{showAnswer ? 'Artar ↑' : '?'}</span>
                </div>
                <div className="h-5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: showAnswer ? '85%' : '15%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right question & delayed answer */}
          <div className="flex-1 flex flex-col justify-center gap-4">
            {!showQuiz ? (
              <div className="flex items-center gap-3 text-[24px] font-black text-teal-900">
                <Sparkles className="w-7 h-7 text-teal-600 shrink-0" />
                <span>2H₂ + O₂ → 2H₂O: Atom sayısı ve toplam kütle değişmez.</span>
              </div>
            ) : (
              <>
                <div className="text-[24px] font-black text-slate-900 leading-snug">
                  Kapalı bir kapta giren maddelerin kütlesi azalırken, <span className="text-teal-700">ürünlerin kütlesine ne olur?</span>
                </div>

                {showTimer && (
                  <div>
                    <ThinkTimerPill remainingSec={remainingSec} label="Düşün" />
                  </div>
                )}

                {showAnswer && (
                  <div
                    className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex items-center gap-3"
                    style={revealStyle(pAnswer, 10)}
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0" />
                    <div>
                      <div className="text-[23px] font-black text-emerald-950">
                        Ürünlerin kütlesi artar!
                      </div>
                      <div className="text-[19px] font-bold text-emerald-800">
                        Harcanan maddeler kadar ürün oluşur; toplam kütle sabit kalır.
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

function SummaryPill({
  title,
  desc,
  visible,
  color,
}: {
  title: string;
  desc: string;
  visible: boolean;
  color: 'sky' | 'amber' | 'teal' | 'emerald';
}) {
  const styles =
    color === 'sky'
      ? 'bg-sky-50 border-sky-300 text-sky-950'
      : color === 'amber'
        ? 'bg-amber-50 border-amber-300 text-amber-950'
        : color === 'teal'
          ? 'bg-teal-50 border-teal-300 text-teal-950'
          : 'bg-emerald-50 border-emerald-300 text-emerald-950';

  return (
    <div
      className={`p-4 rounded-2xl border-2 shadow-sm text-center ${styles}`}
      style={{
        opacity: visible ? 1 : 0.2,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 8px, 0)',
      }}
    >
      <div className="text-[20px] font-black">{title}</div>
      <div className="text-[18px] font-semibold text-slate-700 mt-1">{desc}</div>
    </div>
  );
}
