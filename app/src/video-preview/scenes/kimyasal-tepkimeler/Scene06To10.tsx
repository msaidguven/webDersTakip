'use client';

import React from 'react';
import { ArrowRight, Flame, ShieldAlert, Sparkles, Wind } from 'lucide-react';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';
import { CinematicCameraLayer, VideoStageFrame } from '../../kit';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AtomSphere, CHEM_COLORS, CueReveal, H2OMolecule, r2, revealStyle } from './shared';

/**
 * SAHNE 06 — ESKİ BAĞLARIN KOPMASI (spatial-transformation)
 * Exact 4 H and 2 O atoms keep visible while old H-H and O=O bonds dissolve and atoms drift apart.
 */
export function Scene06BondBreaking(props: PreviewSceneProps) {
  const breakT = easeInOutCubic(cueProgress(props, 'kimyasal bağlar kopar', 0.14, 0.45, 1.8));
  const sepT = easeInOutCubic(cueProgress(props, 'yeniden konumlanır', 0.65, 0.92, 1.6));
  const showNoLoss = hasReachedCue(props, 'atomların yok olması', 0.36);

  const bondOpacity = r2(Math.max(0, 1 - breakT * 1.15));
  const hSep = lerp(24, 72, sepT);
  const oSep = lerp(34, 96, sepT);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Eski kimyasal bağların kopması ve atomların korunarak ayrılması"
      eyebrow="Bağ Değişimi • 1. Adım"
      title="Eski Bağların Kopması"
      rightTag="Atomlar Korunur"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[96px] flex flex-col gap-3">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1184 404" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Soft background lanes */}
            <rect x="64" y="42" width="1056" height="320" rx="28" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />

            {/* Top H2 pair */}
            <line
              x1={r2(280 - hSep)}
              y1="142"
              x2={r2(280 + hSep)}
              y2="142"
              stroke={breakT > 0.15 ? CHEM_COLORS.bondBroken : CHEM_COLORS.bond}
              strokeWidth="7"
              strokeDasharray={breakT > 0.15 ? '8 8' : undefined}
              opacity={bondOpacity}
            />
            <AtomSphere cx={280 - hSep} cy={142} r={28} element="H" showSymbol />
            <AtomSphere cx={280 + hSep} cy={142} r={28} element="H" showSymbol />

            {/* Bottom H2 pair */}
            <line
              x1={r2(280 - hSep)}
              y1="268"
              x2={r2(280 + hSep)}
              y2="268"
              stroke={breakT > 0.15 ? CHEM_COLORS.bondBroken : CHEM_COLORS.bond}
              strokeWidth="7"
              strokeDasharray={breakT > 0.15 ? '8 8' : undefined}
              opacity={bondOpacity}
            />
            <AtomSphere cx={280 - hSep} cy={268} r={28} element="H" showSymbol />
            <AtomSphere cx={280 + hSep} cy={268} r={28} element="H" showSymbol />

            {/* Right O2 pair */}
            <line
              x1={r2(840 - oSep)}
              y1="196"
              x2={r2(840 + oSep)}
              y2="196"
              stroke={breakT > 0.15 ? CHEM_COLORS.bondBroken : CHEM_COLORS.bond}
              strokeWidth="6"
              strokeDasharray={breakT > 0.15 ? '8 8' : undefined}
              opacity={bondOpacity}
            />
            <line
              x1={r2(840 - oSep)}
              y1="214"
              x2={r2(840 + oSep)}
              y2="214"
              stroke={breakT > 0.15 ? CHEM_COLORS.bondBroken : CHEM_COLORS.bond}
              strokeWidth="6"
              strokeDasharray={breakT > 0.15 ? '8 8' : undefined}
              opacity={bondOpacity}
            />
            <AtomSphere cx={840 - oSep} cy={205} r={36} element="O" showSymbol />
            <AtomSphere cx={840 + oSep} cy={205} r={36} element="O" showSymbol />

            {/* Cut indicator */}
            {breakT > 0.25 && (
              <g>
                <rect x="466" y="182" width="252" height="46" rx="23" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.5" />
                <text x="592" y="213" textAnchor="middle" fontSize="20" fontWeight="900" fill="#9F1239">
                  Eski bağlar kopuyor
                </text>
              </g>
            )}

            {/* Atom count footer inside SVG */}
            <text x="592" y="340" textAnchor="middle" fontSize="21" fontWeight="800" fill="#334155">
              4 Hidrojen (H) + 2 Oksijen (O) — Atom sayısı aynı!
            </text>
          </svg>
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="px-6 py-2.5 rounded-full bg-rose-100 border-2 border-rose-400 text-rose-950 font-black text-[21px]">
            BAĞLAR KOPAR
          </div>
          <CueReveal visible={showNoLoss}>
            <div className="px-6 py-2.5 rounded-full bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-black text-[21px]">
              Atomlar yok olmaz, yeniden konumlanır.
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 07 — YENİ BAĞLAR KURULUYOR (process-flow)
 * The 4 separated H and 2 separated O atoms move together and draw new green O-H bonds forming 2H2O.
 */
export function Scene07BondFormation(props: PreviewSceneProps) {
  const moveT = easeInOutCubic(cueProgress(props, 'yeni bağlantılar kurar', 0.14, 0.48, 1.8));
  const bondT = easeOutCubic(cueProgress(props, 'su moleküllerini oluşturur', 0.4, 0.68, 1.2));
  const showRearrange = hasReachedCue(props, 'yeniden düzenlenme', 0.72);

  // Molecule 1 target center (390, 200)
  const o1x = lerp(310, 390, moveT);
  const o1y = lerp(118, 178, moveT);
  const h1x = lerp(180, 316, moveT);
  const h1y = lerp(296, 250, moveT);
  const h2x = lerp(470, 464, moveT);
  const h2y = lerp(300, 250, moveT);

  // Molecule 2 target center (794, 200)
  const o2x = lerp(874, 794, moveT);
  const o2y = lerp(118, 178, moveT);
  const h3x = lerp(700, 720, moveT);
  const h3y = lerp(300, 250, moveT);
  const h4x = lerp(1004, 868, moveT);
  const h4y = lerp(296, 250, moveT);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yeni kimyasal bağların oluşumu ve iki su molekülünün meydana gelmesi"
      eyebrow="Bağ Değişimi • 2. Adım"
      title="Yeni Moleküller Oluşuyor"
      rightTag="2H₂O Bileşiği"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[132px] bottom-[96px] flex flex-col gap-3">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border-2 border-emerald-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1184 404" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Soft aura when molecules form */}
            <circle cx="390" cy="212" r="136" fill="#ECFDF5" opacity={r2(bondT)} />
            <circle cx="794" cy="212" r="136" fill="#ECFDF5" opacity={r2(bondT)} />

            {/* New O-H bonds */}
            {bondT > 0.05 && (
              <g opacity={r2(bondT)} stroke={CHEM_COLORS.bondNew} strokeWidth="9" strokeLinecap="round">
                <line x1={r2(o1x)} y1={r2(o1y)} x2={r2(h1x)} y2={r2(h1y)} />
                <line x1={r2(o1x)} y1={r2(o1y)} x2={r2(h2x)} y2={r2(h2y)} />
                <line x1={r2(o2x)} y1={r2(o2y)} x2={r2(h3x)} y2={r2(h3y)} />
                <line x1={r2(o2x)} y1={r2(o2y)} x2={r2(h4x)} y2={r2(h4y)} />
              </g>
            )}

            {/* Moving atoms */}
            <AtomSphere cx={h1x} cy={h1y} r={30} element="H" showSymbol />
            <AtomSphere cx={h2x} cy={h2y} r={30} element="H" showSymbol />
            <AtomSphere cx={o1x} cy={o1y} r={42} element="O" showSymbol />

            <AtomSphere cx={h3x} cy={h3y} r={30} element="H" showSymbol />
            <AtomSphere cx={h4x} cy={h4y} r={30} element="H" showSymbol />
            <AtomSphere cx={o2x} cy={o2y} r={42} element="O" showSymbol />

            {bondT > 0.5 && (
              <g>
                <text x="390" y="372" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065F46">
                  1. Su Molekülü (H₂O)
                </text>
                <text x="794" y="372" textAnchor="middle" fontSize="22" fontWeight="900" fill="#065F46">
                  2. Su Molekülü (H₂O)
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="px-6 py-2.5 rounded-full bg-rose-50 border border-rose-300 text-rose-900 font-black text-[20px]">
            ESKİ BAĞLAR KOPAR
          </div>
          <ArrowRight className="w-7 h-7 text-emerald-700" />
          <div className="px-6 py-2.5 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-950 font-black text-[20px]">
            YENİ BAĞLAR OLUŞUR
          </div>
          <CueReveal visible={showRearrange}>
            <div className="px-5 py-2.5 rounded-full bg-white border border-slate-300 text-slate-900 font-bold text-[19px]">
              Yeniden düzenlenme
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 08 — REAKTİF VE ÜRÜN AYNI DEĞİLDİR (before-after)
 */
export function Scene08PropertiesComparison(props: PreviewSceneProps) {
  const focusH2 = hasReachedCue(props, 'Hidrojen yanıcı', 0.18);
  const focusO2 = hasReachedCue(props, 'Oksijen yanmayı destekler', 0.36);
  const showWater = hasReachedCue(props, 'oluşan su', 0.54);
  const showDiff = hasReachedCue(props, 'reaktiflerden farklıdır', 0.8);
  const pWater = cueProgress(props, 'oluşan su', 0.54, 0.72, 0.8);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Hidrojen ve oksijenin özelliklerinin sudan farklı olması"
      eyebrow="Özellik Karşılaştırması"
      title="Yeni Maddenin Özellikleri"
      rightTag="Reaktifler ≠ Ürün"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[134px] bottom-[98px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_92px_1fr] grid-rows-[minmax(0,1fr)] items-center gap-4">
          {/* LEFT: REACTANTS */}
          <div className="h-[372px] rounded-3xl bg-white border-2 border-slate-200 shadow-sm p-6 flex flex-col gap-4 justify-center">
            <div className="text-center font-black text-[22px] text-slate-900">
              REAKTİFLER (Girenler)
            </div>

            <div
              className="p-4 rounded-2xl border-2 flex items-center gap-4"
              style={{
                backgroundColor: focusH2 ? '#FFF7ED' : '#F8FAFC',
                borderColor: focusH2 ? '#F59E0B' : '#CBD5E1',
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0">
                <Flame className="w-8 h-8 text-amber-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Hidrojen (H₂)</div>
                <div className="text-[19px] font-bold text-amber-900">Yanıcı bir gazdır</div>
              </div>
            </div>

            <div
              className="p-4 rounded-2xl border-2 flex items-center gap-4"
              style={{
                backgroundColor: focusO2 ? '#FEF2F2' : '#F8FAFC',
                borderColor: focusO2 ? '#EF4444' : '#CBD5E1',
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center shrink-0">
                <Wind className="w-8 h-8 text-red-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Oksijen (O₂)</div>
                <div className="text-[19px] font-bold text-red-900">Yanmayı destekler</div>
              </div>
            </div>
          </div>

          {/* ≠ / → symbol */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-teal-600 text-white font-black text-[34px] flex items-center justify-center shadow-md">
              {showDiff ? '≠' : '→'}
            </div>
            <span className="text-[18px] font-black text-teal-900 text-center">
              {showDiff ? 'Farklı' : 'Dönüşüm'}
            </span>
          </div>

          {/* RIGHT: PRODUCT */}
          <div
            className="h-[372px] rounded-3xl bg-white border-2 border-emerald-400 shadow-sm p-6 flex flex-col items-center justify-between"
            style={{ opacity: showWater ? 1 : 0.3 }}
          >
            <div className="text-center font-black text-[22px] text-emerald-900">
              ÜRÜN (Çıkan)
            </div>
            <svg viewBox="0 0 280 155" className="w-full h-[155px]">
              <H2OMolecule cx={140} cy={80} scale={1.25} showSymbol highlight={showWater} />
            </svg>
            <div className="w-full p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-center" style={showWater ? revealStyle(pWater, 8) : undefined}>
              <div className="text-[22px] font-black text-emerald-950">Su (H₂O)</div>
              <div className="text-[19px] font-bold text-emerald-800">
                İki gazın özelliklerini taşımaz!
              </div>
            </div>
          </div>
        </div>

        <CueReveal visible={showDiff} className="flex justify-center">
          <div className="px-8 py-2.5 rounded-full bg-teal-50 border-2 border-teal-500 text-teal-950 font-black text-[21px] flex items-center gap-2.5 shadow-sm">
            <Sparkles className="w-5 h-5 text-teal-700" />
            <span>Yeni madde, kendine özgü yeni özellikler</span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/**
 * SAHNE 09 — DEMİR NEDEN PASLANIR? (macro-focus with verified real photo)
 */
export function Scene09IronRusting(props: PreviewSceneProps) {
  const showOxygen = hasReachedCue(props, 'oksijenle tepkimeye', 0.42);
  const showOxide = hasReachedCue(props, 'demir oksit', 0.64);
  const showTag = hasReachedCue(props, 'kimyasal tepkimedir', 0.82);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Gerçek paslanmış demir yüzeyi ve demir oksit oluşum şeması"
      eyebrow="Günlük Yaşam Örneği"
      title="Günlük Hayatta Kimyasal Tepkime"
      rightTag="Paslanma"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[134px] bottom-[98px] grid grid-cols-[1.15fr_0.85fr] grid-rows-[minmax(0,1fr)] gap-6 items-center">
        {/* Real verified rusty iron photo */}
        <div className="h-full min-h-0 rounded-3xl bg-white border-2 border-amber-300 shadow-sm p-4 flex flex-col gap-2.5 overflow-hidden">
          <div className="flex items-center justify-between px-1">
            <span className="px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 font-black text-[18px]">
              Gerçek Paslanmış Demir Yüzeyi
            </span>
          </div>
          <div className="relative h-[340px] shrink-0 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1.0} zoomTo={1.07} className="w-full h-full">
              <img
                src={videoAssetUrl('kimyasal-tepkimeler/rusty-iron.jpg')}
                alt="Paslanmış demir metal yüzeyi"
                className="w-full h-full object-contain bg-slate-50"
              />
            </CinematicCameraLayer>
          </div>
          <div className="text-[14px] font-semibold text-slate-600 px-1 truncate">
            Kaynak: Wikimedia Commons — File:Rust old metal.jpg (Public domain, Georges Grondin)
          </div>
        </div>

        {/* Right: Reaction schema */}
        <div className="flex flex-col justify-center gap-4">
          <div className="p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <AtomSphereIcon color="bg-slate-600" label="Fe" />
              <div>
                <div className="text-[22px] font-black text-slate-900">Demir</div>
                <div className="text-[18px] font-semibold text-slate-600">Metal yüzey</div>
              </div>
            </div>

            <CueReveal visible={showOxygen}>
              <div className="flex items-center gap-3">
                <span className="text-[26px] font-black text-slate-500 w-10 text-center">+</span>
                <AtomSphereIcon color="bg-red-500" label="O₂" />
                <div>
                  <div className="text-[22px] font-black text-red-900">Oksijen</div>
                  <div className="text-[18px] font-semibold text-slate-600">Havadaki gaz</div>
                </div>
              </div>
            </CueReveal>

            <CueReveal visible={showOxide}>
              <div className="pt-3 border-t-2 border-dashed border-amber-300 flex items-center gap-3">
                <ArrowRight className="w-8 h-8 text-amber-700 shrink-0" />
                <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-400 flex-1">
                  <div className="text-[22px] font-black text-amber-950">Demir Oksit (Pas)</div>
                  <div className="text-[18px] font-bold text-amber-800">Yeni oluşan madde</div>
                </div>
              </div>
            </CueReveal>
          </div>

          <CueReveal visible={showTag}>
            <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-400 flex items-center gap-3 text-teal-950 font-black text-[20px]">
              <ShieldAlert className="w-6 h-6 text-teal-700 shrink-0" />
              <span>Paslanma da bir kimyasal tepkimedir.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

function AtomSphereIcon({ color, label }: { color: string; label: string }) {
  return (
    <div className={`w-12 h-12 rounded-full ${color} border-2 border-white shadow-sm flex items-center justify-center text-white font-black text-[18px] shrink-0`}>
      {label}
    </div>
  );
}

/**
 * SAHNE 10 — ATOMLAR KORUNUR (data-visualization)
 */
export function Scene10AtomConservation(props: PreviewSceneProps) {
  const showSymbols = hasReachedCue(props, 'hangi elementten', 0.25);
  const showCounts = hasReachedCue(props, 'kaç tane atom', 0.42);
  const showMatch = hasReachedCue(props, 'aynı sayıda atom', 0.62);
  const pMatch = cueProgress(props, 'aynı sayıda atom', 0.62, 0.8, 0.8);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tepkime öncesi ve sonrası atom sayısının ve türünün korunması"
      eyebrow="Korunum İlkesi"
      title="Atomlar Korunur"
      rightTag="Sayı ve Tür Aynı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute left-[48px] right-[48px] top-[134px] bottom-[98px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_100px_1fr] grid-rows-[minmax(0,1fr)] items-center gap-4">
          {/* BEFORE */}
          <div className="h-[360px] rounded-3xl bg-white border-2 border-sky-300 shadow-sm p-6 flex flex-col justify-between">
            <div className="text-center font-black text-[22px] text-sky-900">TEPKİME ÖNCESİ</div>
            <svg viewBox="0 0 380 210" className="w-full h-[210px]" preserveAspectRatio="xMidYMid meet">
              <rect x="20" y="18" width="160" height="132" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
              <AtomSphere cx={68} cy={58} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={132} cy={58} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={68} cy={112} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={132} cy={112} r={24} element="H" showSymbol={showSymbols} />
              <rect x="200" y="18" width="160" height="132" rx="22" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2.5" />
              <AtomSphere cx={248} cy={84} r={28} element="O" showSymbol={showSymbols} />
              <AtomSphere cx={312} cy={84} r={28} element="O" showSymbol={showSymbols} />
              {showCounts && (
                <>
                  <rect x="34" y="162" width="132" height="36" rx="18" fill="#E0F2FE" />
                  <text x="100" y="187" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0C4A6E">
                    4 H atomu
                  </text>
                  <rect x="214" y="162" width="132" height="36" rx="18" fill="#FEE2E2" />
                  <text x="280" y="187" textAnchor="middle" fontSize="19" fontWeight="900" fill="#7F1D1D">
                    2 O atomu
                  </text>
                </>
              )}
            </svg>
            <div className="text-center text-[19px] font-bold text-slate-600">2H₂ + O₂</div>
          </div>

          {/* CENTER EQUAL */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-emerald-600 text-white text-[34px] font-black flex items-center justify-center shadow-md">
              =
            </div>
            <span className="text-[18px] font-black text-emerald-900">Eşit</span>
          </div>

          {/* AFTER */}
          <div
            className="h-[360px] rounded-3xl bg-white border-2 border-emerald-400 shadow-sm p-6 flex flex-col justify-between"
            style={showMatch ? revealStyle(pMatch, 10) : { opacity: 0.35 }}
          >
            <div className="text-center font-black text-[22px] text-emerald-900">TEPKİME SONRASI</div>
            <svg viewBox="0 0 380 210" className="w-full h-[210px]" preserveAspectRatio="xMidYMid meet">
              <rect x="20" y="18" width="160" height="132" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
              <AtomSphere cx={68} cy={58} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={132} cy={58} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={68} cy={112} r={24} element="H" showSymbol={showSymbols} />
              <AtomSphere cx={132} cy={112} r={24} element="H" showSymbol={showSymbols} />
              <rect x="200" y="18" width="160" height="132" rx="22" fill="#FEF2F2" stroke="#FECACA" strokeWidth="2.5" />
              <AtomSphere cx={248} cy={84} r={28} element="O" showSymbol={showSymbols} />
              <AtomSphere cx={312} cy={84} r={28} element="O" showSymbol={showSymbols} />
              {showMatch && (
                <>
                  <rect x="34" y="162" width="132" height="36" rx="18" fill="#D1FAE5" />
                  <text x="100" y="187" textAnchor="middle" fontSize="19" fontWeight="900" fill="#064E3B">
                    ✓ 4 H atomu
                  </text>
                  <rect x="214" y="162" width="132" height="36" rx="18" fill="#D1FAE5" />
                  <text x="280" y="187" textAnchor="middle" fontSize="19" fontWeight="900" fill="#064E3B">
                    ✓ 2 O atomu
                  </text>
                </>
              )}
            </svg>
            <div className="text-center text-[19px] font-bold text-emerald-800">2H₂O</div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <div className="px-6 py-2.5 rounded-full bg-teal-50 border-2 border-teal-400 text-teal-950 font-black text-[20px]">
            ATOM SAYISI KORUNUR
          </div>
          <div className="px-6 py-2.5 rounded-full bg-sky-50 border-2 border-sky-400 text-sky-950 font-black text-[20px]">
            ATOM TÜRÜ KORUNUR
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
