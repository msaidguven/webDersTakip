'use client';

import React from 'react';
import { ArrowRight, Flame, HelpCircle, Sparkles, Wind } from 'lucide-react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  VideoStageFrame,
} from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AtomLegend,
  AtomSphere,
  CHEM_COLORS,
  CueReveal,
  H2Molecule,
  H2OMolecule,
  O2Molecule,
  r2,
  revealStyle,
} from './shared';

/**
 * SAHNE 01 — İKİ GAZ, TEK GİZEM (scene-reveal / merak kancası)
 * Two clear gas flasks (H₂ and O₂) drift inward around a central mystery slot.
 */
export function Scene01Hook(props: PreviewSceneProps) {
  const showO2Focus = hasReachedCue(props, 'oksijen', 0.24);
  const showMystery = hasReachedCue(props, 'tamamen farklı özelliklere sahip', 0.42);
  const pMystery = cueProgress(props, 'tamamen farklı özelliklere sahip', 0.42, 0.56, 0.7);
  const approachT = easeInOutCubic(cueProgress(props, 'bir araya geldiğinde', 0.34, 0.62, 1.8));
  const zoomAtomT = cueProgress(props, 'atomlara ne oluyor', 0.78, 0.96, 1.4);

  const bob1 = Number((Math.sin(props.sceneTime * 1.9) * 5).toFixed(2));
  const bob2 = Number((Math.cos(props.sceneTime * 1.7 + 0.8) * 5).toFixed(2));
  const bob3 = Number((Math.sin(props.sceneTime * 2.1 + 1.5) * 4).toFixed(2));
  const leftShift = r2(lerp(0, 62, approachT));
  const rightShift = r2(lerp(0, -62, approachT));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Hidrojen ve oksijen gazlarının birleşerek suya dönüşme gizemi"
      eyebrow="8. Sınıf • Fen Bilimleri"
      title="İki Gaz, Tek Gizem"
      rightTag="Merak Sorusu"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={zoomAtomT}
        preset="zoom-in"
        zoomFrom={1}
        zoomTo={1.08}
        className="absolute left-[46px] right-[46px] top-[128px] bottom-[98px]"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <svg viewBox="0 0 1188 494" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Lab tabletop */}
            <rect x="30" y="408" width="1128" height="24" rx="12" fill="#CBD5E1" opacity="0.65" />
            <rect x="50" y="428" width="1088" height="8" rx="4" fill="#94A3B8" opacity="0.45" />

            {/* Left flask: H2 */}
            <g transform={`translate(${leftShift}, 0)`}>
              <rect
                x="110"
                y="90"
                width="260"
                height="310"
                rx="38"
                fill="#FFFFFF"
                fillOpacity="0.88"
                stroke="#0284C7"
                strokeWidth="3.5"
              />
              <rect x="195" y="54" width="90" height="42" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <rect x="180" y="42" width="120" height="18" rx="9" fill="#0284C7" />
              {/* Molecules inside */}
              <H2Molecule cx={200} cy={205 + bob1} scale={1.1} showSymbol />
              <H2Molecule cx={280} cy={285 + bob2} scale={1.05} showSymbol />
              <H2Molecule cx={195} cy={340 + bob3} scale={0.95} />
              <rect x="145" y="108" width="190" height="36" rx="18" fill="#E0F2FE" />
              <text x="240" y="133" textAnchor="middle" fontSize="20" fontWeight="900" fill="#0369A1">
                Hidrojen (H₂)
              </text>
            </g>

            {/* Right flask: O2 */}
            <g transform={`translate(${rightShift}, 0)`}>
              <rect
                x="818"
                y="90"
                width="260"
                height="310"
                rx="38"
                fill="#FFFFFF"
                fillOpacity="0.88"
                stroke={showO2Focus ? '#DC2626' : '#94A3B8'}
                strokeWidth="3.5"
              />
              <rect x="903" y="54" width="90" height="42" rx="10" fill="#FEE2E2" stroke={showO2Focus ? '#DC2626' : '#94A3B8'} strokeWidth="3" />
              <rect x="888" y="42" width="120" height="18" rx="9" fill={showO2Focus ? '#DC2626' : '#64748B'} />
              <O2Molecule cx={948} cy={230 + bob2} scale={1.15} showSymbol highlight={showO2Focus} />
              <O2Molecule cx={948} cy={330 + bob1} scale={0.9} />
              <rect x="853" y="108" width="190" height="36" rx="18" fill="#FEE2E2" />
              <text x="948" y="133" textAnchor="middle" fontSize="20" fontWeight="900" fill="#991B1B">
                Oksijen (O₂)
              </text>
            </g>

            {/* Center plus / mystery area */}
            <g opacity={showMystery ? 1 : r2(0.85)}>
              <circle
                cx="594"
                cy="245"
                r={r2(lerp(56, 78, easeOutCubic(pMystery)))}
                fill={showMystery ? '#CCFBF1' : '#FFFFFF'}
                stroke={showMystery ? '#0D9488' : '#94A3B8'}
                strokeWidth="4"
              />
              <text
                x="594"
                y={showMystery ? '265' : '262'}
                textAnchor="middle"
                fontSize={showMystery ? '66' : '54'}
                fontWeight="900"
                fill={showMystery ? '#0F766E' : '#475569'}
              >
                {showMystery ? '?' : '+'}
              </text>
            </g>
          </svg>

          {/* Bottom floating mystery prompt */}
          <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <div
              className="px-7 py-2.5 rounded-full bg-white/95 border-2 border-teal-500 shadow-md flex items-center gap-3 text-[24px] font-black text-slate-900"
              style={showMystery ? revealStyle(pMystery, 10) : { opacity: 1 }}
            >
              <HelpCircle className="w-6 h-6 text-teal-600 shrink-0" />
              <span>İki gaz nasıl suya dönüşür?</span>
            </div>
            <AtomLegend />
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 02 — REAKTİF VE ÜRÜN (before-after)
 * Left side: H2 + O2 (Reaktifler), center arrow draws in, right side previews then reveals 2H2O (Ürün).
 */
export function Scene02ReactantProduct(props: PreviewSceneProps) {
  const showReactantTag = hasReachedCue(props, 'başlangıçta bulunan maddelere reaktif', 0.12);
  const highlightReactants = hasReachedCue(props, 'giren maddelerdir', 0.28);
  const pArrow = easeOutCubic(cueProgress(props, 'yeni maddelere ise ürün', 0.44, 0.62, 0.8));
  const showProduct = hasReachedCue(props, 'yeni maddelere ise ürün', 0.44);
  const focusProduct = hasReachedCue(props, 'su ise üründür', 0.82);

  const bob = Number((Math.sin(props.sceneTime * 1.8) * 3.5).toFixed(2));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Reaktif ve ürün kavramlarının hidrojen, oksijen ve su üzerinden gösterimi"
      eyebrow="Kavram Keşfi"
      title="Başlangıç Maddeleri ve Yeni Ürün"
      rightTag="Reaktif → Ürün"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={props.progress}
        preset="pan-right"
        panXFrom={10}
        panXTo={-10}
        className="absolute left-[48px] right-[48px] top-[136px] bottom-[100px]"
      >
        <div className="w-full h-full grid grid-cols-[1fr_140px_1fr] grid-rows-[minmax(0,1fr)] items-center gap-4">
          {/* LEFT: REACTANTS (opacity 1 at t=0) */}
          <div
            className="h-[430px] rounded-3xl bg-white/95 border-2 shadow-sm p-6 flex flex-col justify-between overflow-hidden"
            style={{
              borderColor: highlightReactants && !focusProduct ? '#0284C7' : '#CBD5E1',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-full bg-sky-100 border border-sky-300 text-sky-900 font-black text-[20px]">
                {showReactantTag ? 'REAKTİF = GİRENLER' : 'BAŞLANGIÇ'}
              </span>
              <span className="text-[19px] font-bold text-slate-600">2H₂ + O₂</span>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center">
              <svg viewBox="0 0 420 260" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                <H2Molecule cx={105} cy={88 + bob} scale={1.15} showSymbol highlight={highlightReactants && !focusProduct} />
                <H2Molecule cx={105} cy={184 - bob} scale={1.15} showSymbol highlight={highlightReactants && !focusProduct} />
                <text x="195" y="145" textAnchor="middle" fontSize="34" fontWeight="900" fill="#64748B">+</text>
                <O2Molecule cx={305} cy={136 + bob} scale={1.2} showSymbol highlight={highlightReactants && !focusProduct} />
              </svg>
            </div>

            <div className="text-center text-[21px] font-extrabold text-slate-800 bg-slate-50 rounded-2xl py-2.5 border border-slate-200">
              Hidrojen gazı + Oksijen gazı
            </div>
          </div>

          {/* CENTER: REACTION ARROW */}
          <div className="flex flex-col items-center justify-center gap-3">
            <svg viewBox="0 0 130 60" className="w-full h-[60px]">
              <line x1="10" y1="30" x2="104" y2="30" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" strokeDasharray="8 8" />
              <line
                x1="10"
                y1="30"
                x2={r2(lerp(10, 104, pArrow))}
                y2="30"
                stroke="#0D9488"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <polygon
                points="98,14 124,30 98,46"
                fill={pArrow > 0.7 ? '#0D9488' : '#CBD5E1'}
              />
            </svg>
            <span className="text-[18px] font-black text-teal-800 text-center leading-tight">
              Kimyasal
              <br />
              Tepkime
            </span>
          </div>

          {/* RIGHT: PRODUCT (before-after soft preview opacity-30 until cue) */}
          <div
            className="h-[430px] rounded-3xl bg-white/95 border-2 shadow-sm p-6 flex flex-col justify-between overflow-hidden"
            style={{
              opacity: showProduct ? 1 : 0.3,
              borderColor: focusProduct ? '#059669' : '#CBD5E1',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 font-black text-[20px]">
                ÜRÜN = ÇIKANLAR
              </span>
              <span className="text-[19px] font-bold text-slate-600">2H₂O</span>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center">
              <svg viewBox="0 0 420 260" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                <H2OMolecule cx={130} cy={135 + bob} scale={1.25} showSymbol highlight={focusProduct} />
                <H2OMolecule cx={290} cy={135 - bob} scale={1.25} showSymbol highlight={focusProduct} />
              </svg>
            </div>

            <div className="text-center text-[21px] font-extrabold text-emerald-900 bg-emerald-50 rounded-2xl py-2.5 border border-emerald-200">
              Su (Yeni bileşik)
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 03 — BİLEŞİKLER NASIL OLUŞUR? (process-flow)
 * 2H2 and O2 physically travel toward the center reaction chamber and rearrange into 2H2O.
 */
export function Scene03CompoundFormation(props: PreviewSceneProps) {
  const showO2 = hasReachedCue(props, 'oksijen', 0.14);
  const convergeT = easeInOutCubic(cueProgress(props, 'kimyasal tepkimeye girdiğinde', 0.36, 0.56, 1.4));
  const formT = easeOutCubic(cueProgress(props, 'su oluşur', 0.54, 0.72, 1.1));
  const showCompoundBadge = hasReachedCue(props, 'yeni bir bileşiktir', 0.78);

  const showProducts = formT > 0.35;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Hidrojen ve oksijen elementlerinin birleşerek su bileşiğini oluşturması"
      eyebrow="Bileşik Oluşumu"
      title="İki Gazdan Suya"
      rightTag="Hidrojen + Oksijen → Su"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={formT}
        preset="perspective-shift"
        className="absolute left-[48px] right-[48px] top-[132px] bottom-[96px]"
      >
        <div className="w-full h-full flex flex-col items-center gap-3">
          <div className="relative w-full flex-1 min-h-0 rounded-3xl bg-white/95 border border-slate-200 shadow-sm overflow-hidden">
            <svg viewBox="0 0 1184 410" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Soft guide lane */}
              <rect x="44" y="160" width="1096" height="90" rx="45" fill="#F1F5F9" opacity="0.7" />
              <line x1="160" y1="205" x2="1024" y2="205" stroke="#94A3B8" strokeWidth="3" strokeDasharray="10 10" />

              {/* Center reaction ring */}
              <circle
                cx="592"
                cy="205"
                r={r2(lerp(90, 126, formT))}
                fill={showProducts ? '#ECFDF5' : '#E0F2FE'}
                stroke={showProducts ? '#059669' : '#0284C7'}
                strokeWidth="3.5"
                strokeDasharray={showProducts ? undefined : '10 8'}
              />

              {/* Reactant phase */}
              {!showProducts && (
                <>
                  <g transform={`translate(${r2(lerp(0, 290, convergeT))}, 0)`}>
                    <H2Molecule cx={210} cy={145} scale={1.15} showSymbol />
                    <H2Molecule cx={210} cy={265} scale={1.15} showSymbol />
                  </g>
                  <g transform={`translate(${r2(lerp(0, -290, convergeT))}, 0)`} opacity={showO2 ? 1 : 0.35}>
                    <O2Molecule cx={970} cy={205} scale={1.2} showSymbol highlight={showO2} />
                  </g>
                </>
              )}

              {/* Product phase: exactly 2 H2O molecules (4 H, 2 O) */}
              {showProducts && (
                <g opacity={r2(clampSafe((formT - 0.3) / 0.45))}>
                  <H2OMolecule cx={510} cy={205} scale={1.32} showSymbol highlight={showCompoundBadge} bondColor={CHEM_COLORS.bondNew} />
                  <H2OMolecule cx={674} cy={205} scale={1.32} showSymbol highlight={showCompoundBadge} bondColor={CHEM_COLORS.bondNew} />
                </g>
              )}

              {/* Stage badges inside SVG (clean non-overlapping corners) */}
              <rect x="64" y="28" width="260" height="44" rx="22" fill="#FFF7ED" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="194" y="57" textAnchor="middle" fontSize="20" fontWeight="900" fill="#92400E">
                H₂: Yanıcı gaz
              </text>

              <rect x="860" y="28" width="260" height="44" rx="22" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.5" opacity={showO2 ? 1 : 0.4} />
              <text x="990" y="57" textAnchor="middle" fontSize="20" fontWeight="900" fill="#991B1B" opacity={showO2 ? 1 : 0.4}>
                O₂: Yakıcı gaz
              </text>

              <text x="592" y="378" textAnchor="middle" fontSize="22" fontWeight="900" fill={showProducts ? '#065F46' : '#0369A1'}>
                {showProducts ? 'Yeni Bileşik: Su (2H₂O)' : 'Moleküller çarpışıyor ve birleşiyor'}
              </text>
            </svg>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-[20px] font-black text-slate-900">
              HİDROJEN + OKSİJEN → SU
            </div>
            <CueReveal visible={showCompoundBadge}>
              <div className="px-5 py-2 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-950 font-black text-[20px] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-700" />
                <span>Yeni özelliklere sahip bileşik</span>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

function clampSafe(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/**
 * SAHNE 04 — KİMYASAL TEPKİMENİN ANLAMI (data-visualization / 3-step pipeline)
 */
export function Scene04Definition(props: PreviewSceneProps) {
  const showStep2 = hasReachedCue(props, 'yalnızca maddelerin görünüşü değişmez', 0.36);
  const showStep3 = hasReachedCue(props, 'yeni bir kimyasal madde', 0.56);
  const showBanner = hasReachedCue(props, 'aynı madde değildir', 0.78);
  const p2 = cueProgress(props, 'yalnızca maddelerin görünüşü değişmez', 0.36, 0.5, 0.6);
  const p3 = cueProgress(props, 'yeni bir kimyasal madde', 0.56, 0.72, 0.6);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kimyasal tepkime tanımı: başlangıç maddeleri, dönüşüm ve yeni madde"
      eyebrow="Temel Tanım"
      title="Kimyasal Tepkimenin Anlamı"
      rightTag="Eski → Yeni Madde"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[140px] bottom-[98px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_54px_1fr_54px_1fr] grid-rows-[minmax(0,1fr)] items-center gap-2">
          {/* Step 1 — always opacity: 1 at t=0 */}
          <div className="h-[340px] rounded-3xl bg-white border-2 border-sky-300 shadow-sm p-6 flex flex-col items-center justify-between">
            <span className="px-4 py-1 rounded-full bg-sky-100 text-sky-900 font-black text-[19px]">
              1. Başlangıç
            </span>
            <svg viewBox="0 0 260 150" className="w-full h-[150px]">
              <H2Molecule cx={70} cy={55} scale={0.9} showSymbol />
              <H2Molecule cx={70} cy={112} scale={0.9} showSymbol />
              <O2Molecule cx={190} cy={82} scale={0.95} showSymbol />
            </svg>
            <div className="text-center font-extrabold text-[20px] text-slate-800">
              Eski özellikler kaybolur
            </div>
          </div>

          <div className="flex justify-center" style={revealStyle(p2, 0)}>
            <ArrowRight className="w-10 h-10 text-teal-600" />
          </div>

          {/* Step 2 */}
          <div
            className="h-[340px] rounded-3xl bg-white border-2 border-amber-300 shadow-sm p-6 flex flex-col items-center justify-between"
            style={showStep2 ? revealStyle(p2, 12) : { opacity: 0 }}
          >
            <span className="px-4 py-1 rounded-full bg-amber-100 text-amber-950 font-black text-[19px]">
              2. Dönüşüm
            </span>
            <div className="w-28 h-28 rounded-full bg-amber-50 border-4 border-dashed border-amber-500 flex items-center justify-center">
              <Flame className="w-12 h-12 text-amber-600" />
            </div>
            <div className="text-center font-extrabold text-[20px] text-slate-800">
              Yalnız görünüş değişmez
            </div>
          </div>

          <div className="flex justify-center" style={revealStyle(p3, 0)}>
            <ArrowRight className="w-10 h-10 text-emerald-600" />
          </div>

          {/* Step 3 */}
          <div
            className="h-[340px] rounded-3xl bg-white border-2 border-emerald-400 shadow-sm p-6 flex flex-col items-center justify-between"
            style={showStep3 ? revealStyle(p3, 12) : { opacity: 0 }}
          >
            <span className="px-4 py-1 rounded-full bg-emerald-100 text-emerald-950 font-black text-[19px]">
              3. Yeni Ürün
            </span>
            <svg viewBox="0 0 260 150" className="w-full h-[150px]">
              <H2OMolecule cx={82} cy={78} scale={0.95} showSymbol />
              <H2OMolecule cx={178} cy={78} scale={0.95} showSymbol />
            </svg>
            <div className="text-center font-extrabold text-[20px] text-emerald-900">
              Yeni kimyasal madde
            </div>
          </div>
        </div>

        <CueReveal visible={showBanner} className="flex justify-center">
          <div className="px-8 py-3 rounded-2xl bg-teal-50 border-2 border-teal-400 text-teal-950 text-[22px] font-black shadow-sm">
            Başlangıçtaki maddelerle oluşan ürün artık aynı madde değildir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 05 — MOLEKÜLLER VE ATOMLAR (macro-focus)
 * Macro zoom into a single H2O molecule revealing individual H/O atoms and chemical bonds.
 */
export function Scene05MolecularStructure(props: PreviewSceneProps) {
  const macroT = cueProgress(props, 'küçük bir dünyaya yaklaşalım', 0.08, 0.34, 1.3);
  const showAtomsLabel = hasReachedCue(props, 'atomlardan oluşur', 0.25);
  const highlightBonds = hasReachedCue(props, 'nasıl bağlandığıdır', 0.72);
  const showKeep = hasReachedCue(props, 'ortadan kaybolmaz', 0.56);

  const vib = Number((Math.sin(props.sceneTime * 3.0) * 2.5).toFixed(2));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Su molekülünün atomları ve kimyasal bağlarına makro odak"
      eyebrow="Mikroskobik Dünya"
      title="Moleküller ve Atomlar"
      rightTag="Atom → Molekül"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[96px] grid grid-cols-[1.25fr_0.9fr] grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Left interactive macro canvas */}
        <div className="relative h-full min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
          <ParallaxDepthLayer progress={macroT} depth={0.5} className="w-full h-full">
            <CinematicCameraLayer
              progress={macroT}
              preset="zoom-in"
              zoomFrom={0.94}
              zoomTo={1.08}
              className="absolute inset-0"
            >
              <svg viewBox="0 0 680 470" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                {/* Soft microscope ring */}
                <circle cx="340" cy="235" r="196" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="3" strokeDasharray="10 8" />
                {/* Bond highlight halos */}
                {highlightBonds && (
                  <>
                    <line x1="340" y1="205" x2="215" y2="302" stroke="#0D9488" strokeWidth="18" strokeLinecap="round" opacity="0.32" />
                    <line x1="340" y1="205" x2="465" y2="302" stroke="#0D9488" strokeWidth="18" strokeLinecap="round" opacity="0.32" />
                  </>
                )}
                {/* Chemical bonds */}
                <line x1="340" y1={r2(205 + vib)} x2="215" y2={r2(302 - vib)} stroke="#334155" strokeWidth="10" strokeLinecap="round" />
                <line x1="340" y1={r2(205 + vib)} x2="465" y2={r2(302 - vib)} stroke="#334155" strokeWidth="10" strokeLinecap="round" />

                {/* Atoms */}
                <AtomSphere cx={340} cy={205 + vib} r={62} element="O" showSymbol highlight={showAtomsLabel} />
                <AtomSphere cx={215} cy={302 - vib} r={44} element="H" showSymbol highlight={showAtomsLabel} />
                <AtomSphere cx={465} cy={302 - vib} r={44} element="H" showSymbol highlight={showAtomsLabel} />

                {/* Clean callouts */}
                <text x="340" y="96" textAnchor="middle" fontSize="24" fontWeight="900" fill="#991B1B">
                  Oksijen Atomu (1)
                </text>
                <text x="215" y="388" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0F172A">
                  Hidrojen (H)
                </text>
                <text x="465" y="388" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0F172A">
                  Hidrojen (H)
                </text>
                {highlightBonds && (
                  <g>
                    <rect x="255" y="250" width="170" height="40" rx="20" fill="#0D9488" />
                    <text x="340" y="277" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
                      Kimyasal Bağ
                    </text>
                  </g>
                )}
              </svg>
            </CinematicCameraLayer>
          </ParallaxDepthLayer>
        </div>

        {/* Right sequential key takeaways */}
        <div className="flex flex-col justify-center gap-4">
          <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 text-teal-800 font-black text-[22px]">
              <Wind className="w-6 h-6 text-teal-600" />
              <span>H₂O Molekülü</span>
            </div>
            <p className="mt-1.5 text-[20px] font-semibold text-slate-700">
              1 oksijen ve 2 hidrojen atomunun bağlanmasıyla oluşur.
            </p>
          </div>

          <CueReveal visible={showKeep}>
            <div className="p-5 rounded-2xl bg-sky-50 border-2 border-sky-300 shadow-sm">
              <div className="text-sky-900 font-black text-[22px]">Atomlar Korunur</div>
              <p className="mt-1.5 text-[20px] font-semibold text-slate-800">
                Kimyasal tepkimede atomların kendisi kaybolmaz.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={highlightBonds}>
            <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm">
              <div className="text-emerald-900 font-black text-[22px]">Bağların Düzeni Değişir</div>
              <p className="mt-1.5 text-[20px] font-semibold text-slate-800">
                Asıl değişim, atomların birbirine bağlanma biçimindedir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
